// Alle databasetoegang op één plek. Server-only.
import { randomUUID, randomBytes } from 'node:crypto';
import { db } from './db.js';
import { monthsOld } from './age.js';

const RANK = { geen: 0, mild: 1, opvallend: 2 };
const now = () => new Date().toISOString();

/* ---------- Gebruikers ---------- */
export function findUserByEmail(email) {
  return db.prepare('SELECT * FROM users WHERE email = ?').get(email.toLowerCase()) ?? null;
}
export function insertUser({ name, email, passwordHash }) {
  const id = randomUUID();
  db.prepare(
    'INSERT INTO users (id, email, name, password_hash, created_at) VALUES (?, ?, ?, ?, ?)'
  ).run(id, email.toLowerCase(), name, passwordHash, now());
  return id;
}

/* ---------- Baby & verzorgers ---------- */
export function createBaby(userId, data) {
  const id = randomUUID();
  db.prepare(
    'INSERT INTO babies (id, name, birth_date, gender, risk_flag, start_solids, created_at) VALUES (?, ?, ?, ?, ?, ?, ?)'
  ).run(id, data.name, data.birthDate, data.gender ?? null, data.riskFlag ?? 'weet_niet', data.startSolids ?? null, now());
  db.prepare(
    'INSERT INTO caregivers (id, user_id, baby_id, role, created_at) VALUES (?, ?, ?, ?, ?)'
  ).run(randomUUID(), userId, id, 'ouder', now());
  const ins = db.prepare('INSERT OR IGNORE INTO allergen_status (baby_id, allergen_key, status) VALUES (?, ?, ?)');
  for (const a of listAllergens()) ins.run(id, a.key, 'nog_niet');
  return id;
}

export function getBabyForUser(userId) {
  const r = db
    .prepare(
      `SELECT b.* FROM babies b JOIN caregivers c ON c.baby_id = b.id
       WHERE c.user_id = ? ORDER BY c.created_at ASC LIMIT 1`
    )
    .get(userId);
  return r ? { ...r } : null;
}

export function getBabyById(id) {
  const r = db.prepare('SELECT * FROM babies WHERE id = ?').get(id);
  return r ? { ...r } : null;
}

export function userRole(userId, babyId) {
  const row = db.prepare('SELECT role FROM caregivers WHERE user_id = ? AND baby_id = ?').get(userId, babyId);
  return row?.role ?? null;
}

export function updateBaby(id, data) {
  db.prepare(
    'UPDATE babies SET name = ?, birth_date = ?, gender = ?, risk_flag = ?, start_solids = ? WHERE id = ?'
  ).run(data.name, data.birthDate, data.gender ?? null, data.riskFlag ?? 'weet_niet', data.startSolids ?? null, id);
}

export function listCaregivers(babyId) {
  return db
    .prepare(
      `SELECT c.id, c.role, u.name, u.email FROM caregivers c
       JOIN users u ON u.id = c.user_id WHERE c.baby_id = ? ORDER BY c.created_at`
    )
    .all(babyId);
}
export function removeCaregiver(id) {
  db.prepare('DELETE FROM caregivers WHERE id = ? AND role != ?').run(id, 'ouder');
}

/* ---------- Uitnodigingen (partner-meekijken) ---------- */
export function createInvite(babyId, userId) {
  const code = randomBytes(4).toString('hex').toUpperCase();
  db.prepare('INSERT INTO invites (code, baby_id, created_by, created_at) VALUES (?, ?, ?, ?)').run(
    code, babyId, userId, now()
  );
  return code;
}
export function pendingInvite(babyId) {
  return db.prepare('SELECT * FROM invites WHERE baby_id = ? AND accepted_by IS NULL ORDER BY created_at DESC LIMIT 1').get(babyId) ?? null;
}
export function acceptInvite(code, userId) {
  const inv = db.prepare('SELECT * FROM invites WHERE code = ? AND accepted_by IS NULL').get(code.trim().toUpperCase());
  if (!inv) return null;
  db.prepare('INSERT OR IGNORE INTO caregivers (id, user_id, baby_id, role, created_at) VALUES (?, ?, ?, ?, ?)').run(
    randomUUID(), userId, inv.baby_id, 'partner', now()
  );
  db.prepare('UPDATE invites SET accepted_by = ? WHERE code = ?').run(userId, inv.code);
  return inv.baby_id;
}

/* ---------- Catalogus ----------
   node:sqlite levert rijen met een null-prototype; die spreiden we naar gewone
   objecten zodat ze veilig naar client-componenten geserialiseerd kunnen worden. */
const plain = (r) => (r ? { ...r } : null);
const plainAll = (rows) => rows.map((r) => ({ ...r }));

export function listFoods() {
  return plainAll(db.prepare('SELECT * FROM food_items ORDER BY category, name').all());
}
export function getFood(id) {
  return plain(db.prepare('SELECT * FROM food_items WHERE id = ?').get(id));
}
export function searchFoods(q) {
  const like = '%' + q.toLowerCase().trim() + '%';
  return plainAll(db.prepare('SELECT * FROM food_items WHERE lower(name) LIKE ? ORDER BY name LIMIT 40').all(like));
}
export function listAllergens() {
  return plainAll(db.prepare('SELECT * FROM allergens ORDER BY sort').all());
}
export function getAllergen(key) {
  return plain(db.prepare('SELECT * FROM allergens WHERE key = ?').get(key));
}

/* ---------- Hapjes loggen ---------- */
export function addTasteLog(babyId, userId, data) {
  const id = randomUUID();
  db.prepare(
    `INSERT INTO taste_logs
     (id, baby_id, food_id, food_name, allergen_group, logged_at, reaction, reaction_kind, reaction_note, photo, created_by, created_at)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`
  ).run(
    id, babyId, data.foodId ?? null, data.foodName, data.allergenGroup ?? null, data.loggedAt,
    data.reaction, data.reactionKind ?? null, data.reactionNote ?? null, data.photo ?? null, userId, now()
  );

  if (data.allergenGroup) {
    const cur = db.prepare('SELECT status FROM allergen_status WHERE baby_id = ? AND allergen_key = ?').get(babyId, data.allergenGroup);
    if (!cur) {
      db.prepare('INSERT INTO allergen_status (baby_id, allergen_key, status, last_given_at) VALUES (?, ?, ?, ?)').run(
        babyId, data.allergenGroup, 'geintroduceerd', data.loggedAt
      );
    } else {
      const next = cur.status === 'nog_niet' ? 'geintroduceerd' : cur.status;
      db.prepare('UPDATE allergen_status SET status = ?, last_given_at = ? WHERE baby_id = ? AND allergen_key = ?').run(
        next, data.loggedAt, babyId, data.allergenGroup
      );
    }
  }
  return id;
}

export function recentLogs(babyId, limit = 3) {
  return db.prepare('SELECT * FROM taste_logs WHERE baby_id = ? ORDER BY logged_at DESC LIMIT ?').all(babyId, limit);
}

export function logsForFood(babyId, foodId, foodName) {
  if (foodId) return db.prepare('SELECT * FROM taste_logs WHERE baby_id = ? AND food_id = ? ORDER BY logged_at DESC').all(babyId, foodId);
  return db.prepare('SELECT * FROM taste_logs WHERE baby_id = ? AND food_name = ? ORDER BY logged_at DESC').all(babyId, foodName);
}

// Proeflijst: per voedingsmiddel samengevat (eerste keer, aantal, ergste reactie).
export function getTastedFoods(babyId) {
  const logs = db.prepare('SELECT * FROM taste_logs WHERE baby_id = ? ORDER BY logged_at ASC').all(babyId);
  const map = new Map();
  for (const l of logs) {
    const key = l.food_id || 'vrij:' + l.food_name.toLowerCase();
    let e = map.get(key);
    if (!e) {
      e = { key, foodId: l.food_id, name: l.food_name, allergenGroup: l.allergen_group, isAllergen: !!l.allergen_group, count: 0, firstAt: l.logged_at, lastAt: l.logged_at, worst: 'geen', hasReaction: false, emoji: null };
      map.set(key, e);
    }
    e.count += 1;
    e.lastAt = l.logged_at;
    if (RANK[l.reaction] > RANK[e.worst]) e.worst = l.reaction;
    if (l.reaction !== 'geen') e.hasReaction = true;
  }
  // emoji's uit de catalogus aanvullen
  for (const e of map.values()) {
    if (e.foodId) {
      const f = getFood(e.foodId);
      if (f) e.emoji = f.emoji;
    }
  }
  return [...map.values()].sort((a, b) => new Date(b.lastAt) - new Date(a.lastAt));
}

/* ---------- Allergenen ---------- */
export function listAllergensWithStatus(babyId) {
  return plainAll(
    db
      .prepare(
        `SELECT a.*, COALESCE(s.status, 'nog_niet') AS status, s.last_given_at AS last_given_at
         FROM allergens a LEFT JOIN allergen_status s ON s.allergen_key = a.key AND s.baby_id = ?
         ORDER BY a.sort`
      )
      .all(babyId)
  );
}
export function getAllergenStatuses(babyId) {
  const rows = db.prepare('SELECT allergen_key, status, last_given_at FROM allergen_status WHERE baby_id = ?').all(babyId);
  const map = {};
  for (const r of rows) map[r.allergen_key] = { status: r.status, last_given_at: r.last_given_at };
  return map;
}
export function setAllergenStatus(babyId, key, status) {
  const ex = db.prepare('SELECT 1 FROM allergen_status WHERE baby_id = ? AND allergen_key = ?').get(babyId, key);
  if (ex) db.prepare('UPDATE allergen_status SET status = ? WHERE baby_id = ? AND allergen_key = ?').run(status, babyId, key);
  else db.prepare('INSERT INTO allergen_status (baby_id, allergen_key, status) VALUES (?, ?, ?)').run(babyId, key, status);
}

/* ---------- Deelprofiel ---------- */
export function getShareProfile(babyId) {
  return db.prepare('SELECT * FROM share_profiles WHERE baby_id = ?').get(babyId) ?? null;
}
export function upsertShareProfile(babyId, { notes, contact }) {
  const ex = getShareProfile(babyId);
  if (ex) db.prepare('UPDATE share_profiles SET free_notes = ?, emergency_contact = ?, updated_at = ? WHERE baby_id = ?').run(notes ?? null, contact ?? null, now(), babyId);
  else db.prepare('INSERT INTO share_profiles (baby_id, free_notes, emergency_contact, enabled, updated_at) VALUES (?, ?, ?, 0, ?)').run(babyId, notes ?? null, contact ?? null, now());
}
export function setShareEnabled(babyId, enabled) {
  let p = getShareProfile(babyId);
  if (!p) {
    db.prepare('INSERT INTO share_profiles (baby_id, enabled, updated_at) VALUES (?, 0, ?)').run(babyId, now());
    p = getShareProfile(babyId);
  }
  let token = p.link_token;
  if (enabled && !token) token = randomBytes(9).toString('base64url');
  db.prepare('UPDATE share_profiles SET enabled = ?, link_token = ?, updated_at = ? WHERE baby_id = ?').run(enabled ? 1 : 0, token, now(), babyId);
  return token;
}
export function getShareByToken(token) {
  return db.prepare('SELECT * FROM share_profiles WHERE link_token = ? AND enabled = 1').get(token) ?? null;
}

/* ---------- Voortgang & suggestie ---------- */
export function progress(babyId) {
  const tastedCount = getTastedFoods(babyId).length;
  const introduced = db.prepare("SELECT COUNT(*) AS n FROM allergen_status WHERE baby_id = ? AND status != 'nog_niet'").get(babyId).n;
  const total = db.prepare('SELECT COUNT(*) AS n FROM allergens').get().n;
  return { tastedCount, allergensIntroduced: introduced, allergensTotal: total };
}

function minAgeForAllergen(key, foods) {
  const ages = foods.filter((f) => f.allergen_group === key).map((f) => f.age_min);
  return ages.length ? Math.min(...ages) : 6;
}

// De "volgende stap"-kaart: leeftijd + wat al gelogd is.
export function suggestNextStep(baby, tasted, statuses) {
  const months = monthsOld(baby.birth_date);
  const tastedIds = new Set(tasted.filter((t) => t.foodId).map((t) => t.foodId));
  const foods = listFoods();

  if (months < 4) {
    return {
      kind: 'wachten',
      title: 'Nog even samen oefenen',
      body:
        'Rond 4 tot 6 maanden begint het pad meestal. Tot die tijd vooral samen aan tafel oefenen en meekijken — geen haast.',
    };
  }

  for (const a of listAllergens()) {
    const st = statuses[a.key]?.status ?? 'nog_niet';
    if (st !== 'nog_niet') continue;
    if (months < minAgeForAllergen(a.key, foods)) continue;
    const food =
      foods.find((f) => f.allergen_group === a.key && !tastedIds.has(f.id) && f.age_min <= months) ||
      foods.find((f) => f.allergen_group === a.key);
    return { kind: 'allergeen', allergen: a, food, title: `Tijd voor ${a.name}?`, body: a.intro };
  }

  const order = ['groente', 'fruit', 'granen', 'eiwit', 'zuivel', 'peulvrucht', 'vlees', 'vet'];
  const candidates = foods
    .filter((f) => !tastedIds.has(f.id) && f.age_min <= months)
    .sort((a, b) => order.indexOf(a.category) - order.indexOf(b.category) || a.age_min - b.age_min);
  if (candidates.length) {
    const food = candidates[0];
    return { kind: 'voedingsmiddel', food, title: `Probeer eens ${food.name}`, body: food.prep };
  }

  return {
    kind: 'klaar',
    title: 'Wat een pad al!',
    body: 'Je kindje heeft een mooie variatie geproefd. Blijf gerust herhalen en variëren — dat houdt smaken vertrouwd.',
  };
}
