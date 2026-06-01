// Server-side opslag via Node's ingebouwde SQLite (node:sqlite).
// Alle data leeft hier — de browser krijgt hooguit een cache. iOS Safari mag de
// proeflijst dus nooit kwijtraken.
import { DatabaseSync } from 'node:sqlite';
import fs from 'node:fs';
import path from 'node:path';
import { ALLERGENS, FOODS } from './seed-data.js';

const DB_DIR = path.join(process.cwd(), 'data');
const DB_PATH = path.join(DB_DIR, 'proefpad.db');

function migrate(db) {
  db.exec(`
    CREATE TABLE IF NOT EXISTS users (
      id            TEXT PRIMARY KEY,
      email         TEXT UNIQUE NOT NULL,
      name          TEXT NOT NULL,
      password_hash TEXT NOT NULL,
      created_at    TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS sessions (
      token      TEXT PRIMARY KEY,
      user_id    TEXT NOT NULL,
      created_at TEXT NOT NULL,
      expires_at TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS babies (
      id           TEXT PRIMARY KEY,
      name         TEXT NOT NULL,
      birth_date   TEXT NOT NULL,
      gender       TEXT,
      risk_flag    TEXT NOT NULL DEFAULT 'weet_niet',
      start_solids TEXT,
      created_at   TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS caregivers (
      id         TEXT PRIMARY KEY,
      user_id    TEXT NOT NULL,
      baby_id    TEXT NOT NULL,
      role       TEXT NOT NULL DEFAULT 'ouder',
      created_at TEXT NOT NULL,
      UNIQUE (user_id, baby_id)
    );

    CREATE TABLE IF NOT EXISTS invites (
      code        TEXT PRIMARY KEY,
      baby_id     TEXT NOT NULL,
      created_by  TEXT NOT NULL,
      created_at  TEXT NOT NULL,
      accepted_by TEXT
    );

    CREATE TABLE IF NOT EXISTS allergens (
      key         TEXT PRIMARY KEY,
      name        TEXT NOT NULL,
      sort        INTEGER NOT NULL,
      intro       TEXT NOT NULL,
      maintenance TEXT NOT NULL,
      examples    TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS food_items (
      id              TEXT PRIMARY KEY,
      name            TEXT NOT NULL,
      category        TEXT NOT NULL,
      is_allergen     INTEGER NOT NULL DEFAULT 0,
      allergen_group  TEXT,
      age_min         INTEGER NOT NULL DEFAULT 6,
      prep            TEXT NOT NULL,
      emoji           TEXT
    );

    CREATE TABLE IF NOT EXISTS taste_logs (
      id             TEXT PRIMARY KEY,
      baby_id        TEXT NOT NULL,
      food_id        TEXT,
      food_name      TEXT NOT NULL,
      allergen_group TEXT,
      logged_at      TEXT NOT NULL,
      reaction       TEXT NOT NULL DEFAULT 'geen',
      reaction_kind  TEXT,
      reaction_note  TEXT,
      photo          TEXT,
      created_by     TEXT NOT NULL,
      created_at     TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS allergen_status (
      baby_id       TEXT NOT NULL,
      allergen_key  TEXT NOT NULL,
      status        TEXT NOT NULL DEFAULT 'nog_niet',
      last_given_at TEXT,
      PRIMARY KEY (baby_id, allergen_key)
    );

    CREATE TABLE IF NOT EXISTS share_profiles (
      baby_id           TEXT PRIMARY KEY,
      free_notes        TEXT,
      emergency_contact TEXT,
      link_token        TEXT UNIQUE,
      enabled           INTEGER NOT NULL DEFAULT 0,
      updated_at        TEXT NOT NULL
    );

    CREATE INDEX IF NOT EXISTS idx_logs_baby ON taste_logs (baby_id, logged_at);
    CREATE INDEX IF NOT EXISTS idx_caregivers_user ON caregivers (user_id);
  `);
}

function seed(db) {
  const count = db.prepare('SELECT COUNT(*) AS n FROM food_items').get().n;
  if (count > 0) return;

  db.exec('BEGIN');
  try {
    const insA = db.prepare(
      'INSERT INTO allergens (key, name, sort, intro, maintenance, examples) VALUES (?, ?, ?, ?, ?, ?)'
    );
    for (const a of ALLERGENS) insA.run(a.key, a.name, a.sort, a.intro, a.maintenance, a.examples);

    const insF = db.prepare(
      'INSERT INTO food_items (id, name, category, is_allergen, allergen_group, age_min, prep, emoji) VALUES (?, ?, ?, ?, ?, ?, ?, ?)'
    );
    for (const f of FOODS) {
      insF.run(
        f.id,
        f.name,
        f.category,
        f.allergen ? 1 : 0,
        f.allergen ?? null,
        f.age ?? 6,
        f.prep,
        f.emoji ?? null
      );
    }
    db.exec('COMMIT');
  } catch (err) {
    db.exec('ROLLBACK');
    throw err;
  }
}

function createDb() {
  if (!fs.existsSync(DB_DIR)) fs.mkdirSync(DB_DIR, { recursive: true });
  const db = new DatabaseSync(DB_PATH);
  db.exec('PRAGMA journal_mode = WAL;');
  db.exec('PRAGMA foreign_keys = ON;');
  migrate(db);
  seed(db);
  return db;
}

// Eén verbinding, ook na hot-reloads in dev.
const globalForDb = globalThis;
export const db = globalForDb.__proefpadDb ?? (globalForDb.__proefpadDb = createDb());
