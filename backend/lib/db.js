/**
 * Shared SQLite database module for the AMC10 Tooly app.
 *
 * Uses Node's built-in node:sqlite (zero external dependency).
 * Provides atomic transactions for users and progress data.
 */

import { DatabaseSync } from 'node:sqlite';
import path from 'path';

let db = null;
let dbPath = null;

export function getDb(customPath = null) {
  const effectivePath = customPath || process.env.DB_PATH || path.join(process.cwd(), 'app.db');
  if (!db || dbPath !== effectivePath) {
    if (db) {
      db.close();
    }
    dbPath = effectivePath;
    db = new DatabaseSync(effectivePath);
    initSchema();
  }
  return db;
}

export function closeDb() {
  if (db) {
    db.close();
    db = null;
    dbPath = null;
  }
}

function initSchema() {
  const d = getDb(dbPath);

  // Users table
  d.exec(`
    CREATE TABLE IF NOT EXISTS users (
      username TEXT PRIMARY KEY,
      password_hash TEXT NOT NULL,
      created_at INTEGER NOT NULL
    );
  `);

  // Progress table (one row per user)
  d.exec(`
    CREATE TABLE IF NOT EXISTS progress (
      username TEXT PRIMARY KEY,
      data TEXT NOT NULL DEFAULT '{}',
      updated_at INTEGER NOT NULL
    );
  `);

  // Index for cleanup queries
  d.exec(`
    CREATE INDEX IF NOT EXISTS idx_progress_username ON progress(username);
  `);

  // SRS cards table (spaced repetition)
  d.exec(`
    CREATE TABLE IF NOT EXISTS srs_cards (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      username TEXT NOT NULL,
      front TEXT NOT NULL,
      back TEXT NOT NULL,
      tags TEXT NOT NULL DEFAULT '[]',
      category TEXT NOT NULL DEFAULT '',
      ef REAL NOT NULL DEFAULT 2.5,
      interval INTEGER NOT NULL DEFAULT 0,
      repetitions INTEGER NOT NULL DEFAULT 0,
      next_review INTEGER NOT NULL DEFAULT 0,
      last_review INTEGER DEFAULT NULL,
      created_at INTEGER NOT NULL,
      UNIQUE(username, front)
    );
  `);

  // SRS review log
  d.exec(`
    CREATE TABLE IF NOT EXISTS srs_reviews (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      username TEXT NOT NULL,
      card_id INTEGER NOT NULL,
      quality INTEGER NOT NULL,
      reviewed_at INTEGER NOT NULL,
      FOREIGN KEY (card_id) REFERENCES srcards(id)
    );
  `);

  d.exec(`CREATE INDEX IF NOT EXISTS idx_srs_user ON srs_cards(username);`);
  d.exec(`CREATE INDEX IF NOT EXISTS idx_srs_next_review ON srs_cards(username, next_review);`);
  d.exec(`CREATE INDEX IF NOT EXISTS idx_srs_reviews_user ON srs_reviews(username, reviewed_at);`);
}

export function userExists(username) {
  const row = getDb().prepare(
    'SELECT 1 FROM users WHERE username = ?'
  ).get(username);
  return !!row;
}

export function getUser(username) {
  return getDb().prepare(
    'SELECT username, password_hash, created_at FROM users WHERE username = ?'
  ).get(username);
}

export function createUser(username, passwordHash) {
  const now = Date.now();
  return getDb().prepare(
    'INSERT INTO users (username, password_hash, created_at) VALUES (?, ?, ?)'
  ).run(username, passwordHash, now);
}

export function getProgress(username) {
  const row = getDb().prepare(
    'SELECT data FROM progress WHERE username = ?'
  ).get(username);
  if (!row) return { sols: {}, checkStates: {} };
  try {
    return JSON.parse(row.data);
  } catch {
    return { sols: {}, checkStates: {} };
  }
}

export function saveProgress(username, data) {
  const now = Date.now();
  const json = JSON.stringify(data);
  getDb().prepare(
    'INSERT INTO progress (username, data, updated_at) VALUES (?, ?, ?) ' +
    'ON CONFLICT(username) DO UPDATE SET data = excluded.data, updated_at = excluded.updated_at'
  ).run(username, json, now);
}

export function deleteUserData(username) {
  const d = getDb();
  d.exec('BEGIN TRANSACTION');
  try {
    d.prepare('DELETE FROM users WHERE username = ?').run(username);
    d.prepare('DELETE FROM progress WHERE username = ?').run(username);
    d.exec('COMMIT');
  } catch (e) {
    d.exec('ROLLBACK');
    throw e;
  }
}

export function getAllUsers() {
  return getDb().prepare('SELECT username, created_at FROM users').all();
}

// ===== SRS (Spaced Repetition) =====

export function getSrsCards(username, filter = 'due') {
  const d = getDb();
  const now = Date.now();
  let where = 'WHERE username = ?';
  const params = [username];

  if (filter === 'due') {
    where += ' AND next_review <= ?';
    params.push(now);
  } else if (filter === 'new') {
    where += ' AND repetitions = 0';
  } else if (filter === 'learning') {
    where += ' AND repetitions > 0 AND next_review <= ?';
    params.push(now);
  }

  return d.prepare(
    `SELECT * FROM srs_cards ${where} ORDER BY next_review ASC, id ASC`
  ).all(...params);
}

export function getSrsCard(id) {
  return getDb().prepare('SELECT * FROM srs_cards WHERE id = ?').get(id);
}

export function createSrsCard(username, front, back, tags = [], category = '') {
  const now = Date.now();
  return getDb().prepare(
    'INSERT INTO srs_cards (username, front, back, tags, category, ef, interval, repetitions, next_review, created_at) VALUES (?, ?, ?, ?, ?, 2.5, 0, 0, 0, ?)'
  ).run(username, front, back, JSON.stringify(tags), category, now);
}

export function deleteSrsCard(id) {
  return getDb().prepare('DELETE FROM srs_cards WHERE id = ?').run(id);
}

// SM-2 algorithm
function sm2(card, quality) {
  let ef = card.ef || 2.5;
  let interval = card.interval || 0;
  let reps = card.repetitions || 0;

  if (quality < 3) {
    interval = 1;
    reps = 0;
  } else {
    if (reps === 0) interval = 1;
    else if (reps === 1) interval = 6;
    else interval = Math.round(interval * ef);
    reps += 1;
  }

  ef = ef + (0.1 - (5 - quality) * (0.08 + (5 - quality) * 0.02));
  if (ef < 1.3) ef = 1.3;

  const now = Date.now();
  const nextReview = now + interval * 24 * 60 * 60 * 1000;

  return { ef, interval, repetitions: reps, next_review: nextReview, last_review: now };
}

export function recordSrsReview(username, cardId, quality) {
  const d = getDb();
  const card = d.prepare('SELECT * FROM srs_cards WHERE id = ?').get(cardId);
  if (!card || card.username !== username) {
    throw new Error('Card not found');
  }

  const result = sm2(card, quality);

  d.exec('BEGIN TRANSACTION');
  try {
    d.prepare(
      'UPDATE srs_cards SET ef = ?, interval = ?, repetitions = ?, next_review = ?, last_review = ? WHERE id = ?'
    ).run(result.ef, result.interval, result.repetitions, result.next_review, result.last_review, cardId);

    d.prepare(
      'INSERT INTO srs_reviews (username, card_id, quality, reviewed_at) VALUES (?, ?, ?, ?)'
    ).run(username, cardId, quality, result.last_review);

    d.exec('COMMIT');
  } catch (e) {
    d.exec('ROLLBACK');
    throw e;
  }

  return result;
}

export function getSrsStats(username) {
  const d = getDb();
  const now = Date.now();
  const all = d.prepare('SELECT * FROM srs_cards WHERE username = ?').all(username);
  const due = all.filter(c => c.next_review <= now);
  const learned = all.filter(c => c.repetitions > 0);
  const newCards = all.filter(c => c.repetitions === 0);

  return {
    total: all.length,
    due: due.length,
    learned: learned.length,
    new: newCards.length
  };
}
