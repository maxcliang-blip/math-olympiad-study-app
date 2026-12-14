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
