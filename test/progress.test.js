/**
 * Progress tests using Node's built-in test runner.
 *
 * Uses a temporary SQLite database to avoid interfering with the real app data.
 */

import { test, after } from 'node:test';
import assert from 'node:assert/strict';
import path from 'path';
import fs from 'fs';
import os from 'os';

// Use a temp DB for tests
const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), 'amc10tooly-progress-test-'));
process.env.DB_PATH = path.join(tmpDir, 'app.db');

// Import after setting DB_PATH
import { loadProgress, saveProgress } from '../backend/lib/progress.js';

test('loadProgress for new user returns empty defaults', () => {
  const data = loadProgress('newuser');
  assert.deepEqual(data, { sols: {}, checkStates: {} });
});

test('saveProgress stores data', () => {
  const result = saveProgress('testuser', {
    sols: { 'p1': true, 'p2': false },
    checkStates: { 'p1': 'correct' },
  });
  assert.equal(result.ok, true);
});

test('loadProgress returns saved data', () => {
  saveProgress('testuser2', {
    sols: { 'p1': true },
    checkStates: { 'p1': 'correct' },
  });
  const data = loadProgress('testuser2');
  assert.equal(data.sols.p1, true);
  assert.equal(data.checkStates.p1, 'correct');
});

test('saveProgress overwrites existing data', () => {
  saveProgress('overwriteuser', { sols: { 'a': true } });
  saveProgress('overwriteuser', { sols: { 'b': true } });
  const data = loadProgress('overwriteuser');
  assert.equal(data.sols.a, undefined);
  assert.equal(data.sols.b, true);
});

test('saveProgress with complex nested data', () => {
  const complex = {
    sols: { 'p1': true, 'p2': false, 'p3': true },
    checkStates: { 'p1': 'correct', 'p2': 'wrong', 'p3': 'correct' },
    userSolutions: { 'p1': 'x = 5' },
    mot: { xp: 100, streak: 5 },
  };
  saveProgress('complexuser', complex);
  const data = loadProgress('complexuser');
  assert.deepEqual(data, complex);
});

after(() => {
  try {
    fs.rmSync(tmpDir, { recursive: true, force: true });
  } catch {
    // ignore cleanup errors
  }
});
