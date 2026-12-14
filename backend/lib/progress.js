/**
 * Progress logic shared between the Node server and Vercel API.
 *
 * Provides:
 *   - loadProgress(username) -> { sols, checkStates } or default
 *   - saveProgress(username, data) -> { ok: true }
 */

import { getProgress, saveProgress as dbSaveProgress } from './db.js';

/**
 * Load progress for a user.
 * Returns { sols, checkStates } (defaults to empty objects if no data).
 */
export function loadProgress(username) {
  return getProgress(username);
}

/**
 * Save progress for a user.
 * Returns { ok: true }.
 */
export function saveProgress(username, data) {
  dbSaveProgress(username, data);
  return { ok: true };
}
