'use server';
import { redirect } from 'next/navigation';
import { revalidatePath } from 'next/cache';
import { getCurrentUser, createSession, destroySession, hashPassword, verifyPassword } from '@/lib/auth';
import * as repo from '@/lib/repo';

const emailOk = (e) => /^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(e);

async function requireBaby() {
  const user = await getCurrentUser();
  if (!user) redirect('/welkom');
  const baby = repo.getBabyForUser(user.id);
  if (!baby) redirect('/onboarding');
  return { user, baby };
}

/* ---------------- Auth ---------------- */
export async function registerAction(_prev, formData) {
  const name = (formData.get('name') || '').toString().trim();
  const email = (formData.get('email') || '').toString().trim();
  const password = (formData.get('password') || '').toString();
  const invite = (formData.get('invite') || '').toString().trim();

  if (!name) return { error: 'Vul je naam in.' };
  if (!emailOk(email)) return { error: 'Vul een geldig e-mailadres in.' };
  if (password.length < 6) return { error: 'Kies een wachtwoord van minstens 6 tekens.' };
  if (repo.findUserByEmail(email)) return { error: 'Dit e-mailadres is al in gebruik. Log in.' };

  const userId = repo.insertUser({ name, email, passwordHash: hashPassword(password) });
  await createSession(userId);

  if (invite) {
    const babyId = repo.acceptInvite(invite, userId);
    if (babyId) redirect('/home');
  }
  redirect('/onboarding');
}

export async function loginAction(_prev, formData) {
  const email = (formData.get('email') || '').toString().trim();
  const password = (formData.get('password') || '').toString();

  const user = repo.findUserByEmail(email);
  if (!user || !verifyPassword(password, user.password_hash)) {
    return { error: 'E-mailadres of wachtwoord klopt niet.' };
  }
  await createSession(user.id);
  redirect(repo.getBabyForUser(user.id) ? '/home' : '/onboarding');
}

export async function logoutAction() {
  await destroySession();
  redirect('/welkom');
}

/* ---------------- Baby ---------------- */
export async function createBabyAction(_prev, formData) {
  const user = await getCurrentUser();
  if (!user) redirect('/welkom');

  const name = (formData.get('name') || '').toString().trim();
  const birthDate = (formData.get('birthDate') || '').toString();
  const gender = (formData.get('gender') || '').toString() || null;
  const riskFlag = (formData.get('riskFlag') || 'weet_niet').toString();
  const startSolids = (formData.get('startSolids') || '').toString() || null;
  const accepted = formData.get('disclaimer') === 'on';

  if (!name) return { error: 'Vul de naam of bijnaam van je kindje in.' };
  if (!birthDate) return { error: 'Vul de geboortedatum in — daarmee stemmen we de begeleiding af.' };
  if (!accepted) return { error: 'Vink even aan dat je weet dat dit begeleiding is, geen medisch advies.' };

  repo.createBaby(user.id, { name, birthDate, gender, riskFlag, startSolids });
  redirect('/home');
}

export async function acceptInviteAction(_prev, formData) {
  const user = await getCurrentUser();
  if (!user) redirect('/welkom');
  const code = (formData.get('code') || '').toString().trim();
  if (!code) return { error: 'Vul de code in die je van je partner kreeg.' };
  const babyId = repo.acceptInvite(code, user.id);
  if (!babyId) return { error: 'Deze code kennen we niet (meer). Vraag je partner om een nieuwe.' };
  redirect('/home');
}

export async function updateBabyAction(_prev, formData) {
  const { baby } = await requireBaby();
  const name = (formData.get('name') || '').toString().trim();
  const birthDate = (formData.get('birthDate') || '').toString();
  if (!name || !birthDate) return { error: 'Naam en geboortedatum zijn nodig.' };
  repo.updateBaby(baby.id, {
    name,
    birthDate,
    gender: (formData.get('gender') || '').toString() || null,
    riskFlag: (formData.get('riskFlag') || 'weet_niet').toString(),
    startSolids: (formData.get('startSolids') || '').toString() || null,
  });
  revalidatePath('/home');
  revalidatePath('/instellingen');
  return { ok: true };
}

/* ---------------- Hapje loggen ---------------- */
export async function logHapjeAction(_prev, formData) {
  const { user, baby } = await requireBaby();

  const foodId = (formData.get('foodId') || '').toString() || null;
  let foodName = (formData.get('foodName') || '').toString().trim();
  let allergenGroup = null;

  if (foodId) {
    const food = repo.getFood(foodId);
    if (food) {
      foodName = food.name;
      allergenGroup = food.allergen_group;
    }
  } else if (foodName) {
    // Vrije invoer: probeer toch een allergeen te herkennen uit de catalogus.
    const match = repo.searchFoods(foodName).find((f) => f.name.toLowerCase() === foodName.toLowerCase());
    if (match) allergenGroup = match.allergen_group;
  }
  if (!foodName) return { error: 'Kies of typ welk hapje je kindje proefde.' };

  const when = (formData.get('loggedAt') || '').toString();
  const loggedAt = when ? new Date(when).toISOString() : new Date().toISOString();

  const reaction = (formData.get('reaction') || 'geen').toString();
  const reactionKind = reaction === 'geen' ? null : (formData.get('reactionKind') || '').toString() || null;
  const reactionNote = reaction === 'geen' ? null : (formData.get('reactionNote') || '').toString().trim() || null;
  let photo = (formData.get('photo') || '').toString() || null;
  if (photo && photo.length > 2_000_000) photo = null; // veiligheidsklep tegen te grote foto's

  const before = allergenGroup ? repo.getAllergenStatuses(baby.id)[allergenGroup]?.status ?? 'nog_niet' : null;

  repo.addTasteLog(baby.id, user.id, { foodId, foodName, allergenGroup, loggedAt, reaction, reactionKind, reactionNote, photo });

  let milestone = null;
  if (allergenGroup && before === 'nog_niet') {
    milestone = repo.getAllergen(allergenGroup)?.name ?? null;
  }

  revalidatePath('/home');
  revalidatePath('/proeflijst');
  revalidatePath('/allergenen');
  return { ok: true, reaction, foodName, allergenGroup, milestone };
}

/* ---------------- Allergenen ---------------- */
export async function setAllergenStatusAction(formData) {
  const { baby } = await requireBaby();
  const key = (formData.get('key') || '').toString();
  const status = (formData.get('status') || '').toString();
  if (key && ['nog_niet', 'geintroduceerd', 'onderhouden'].includes(status)) {
    repo.setAllergenStatus(baby.id, key, status);
    revalidatePath('/allergenen');
    revalidatePath('/home');
  }
}

/* ---------------- Deelprofiel ---------------- */
export async function saveShareAction(_prev, formData) {
  const { baby } = await requireBaby();
  repo.upsertShareProfile(baby.id, {
    notes: (formData.get('notes') || '').toString().trim() || null,
    contact: (formData.get('contact') || '').toString().trim() || null,
  });
  revalidatePath('/delen');
  return { ok: true };
}

export async function toggleShareAction(formData) {
  const { baby } = await requireBaby();
  const enabled = formData.get('enabled') === 'on';
  repo.setShareEnabled(baby.id, enabled);
  revalidatePath('/delen');
}

/* ---------------- Partner / verzorgers ---------------- */
export async function createInviteAction() {
  const { user, baby } = await requireBaby();
  repo.createInvite(baby.id, user.id);
  revalidatePath('/instellingen');
}

export async function removeCaregiverAction(formData) {
  await requireBaby();
  const id = (formData.get('id') || '').toString();
  if (id) repo.removeCaregiver(id);
  revalidatePath('/instellingen');
}
