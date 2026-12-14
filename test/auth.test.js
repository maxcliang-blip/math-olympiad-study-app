/**
 * Authentication tests using Node's built-in test runner.
 *
 * Uses a temporary SQLite database to avoid interfering with the real app data.
 */

import { test, after } from 'node:test';
import assert from 'node:assert/strict';
import path from 'path';
import fs from 'fs';
import os from 'os';

// Use a temp DB for tests
const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), 'amc10tooly-test-'));
process.env.DB_PATH = path.join(tmpDir, 'app.db');

// Import after setting DB_PATH
import { register, login, logout, getCurrentUser, requireAuth, isRateLimited, clearRateLimit, sessions, cleanupExpiredSessions } from '../backend/lib/auth.js';

test('register a new user', async () => {
  const result = await register('alice', 'password123');
  assert.equal(result.ok, true);
  assert.equal(result.username, 'alice');
});

test('register duplicate user fails', async () => {
  const result = await register('alice', 'password123');
  assert.equal(result.ok, undefined);
  assert.equal(result.error, 'Username already taken');
  assert.equal(result.status, 409);
});

test('register missing fields fails', async () => {
  const result = await register('', 'password123');
  assert.equal(result.error, 'Username and password required');
});

test('login with correct credentials', async () => {
  await register('bob', 'password123');
  const result = await login('bob', 'password123');
  assert.equal(result.ok, true);
  assert.equal(result.username, 'bob');
  assert.ok(result.token);
  assert.ok(result.token.length > 10);
});

test('login with wrong password fails', async () => {
  await register('carol', 'password123');
  const result = await login('carol', 'wrongpassword');
  assert.equal(result.error, 'Invalid username or password');
  assert.equal(result.status, 401);
});

test('login with nonexistent user fails', async () => {
  const result = await login('nosuchuser', 'password123');
  assert.equal(result.error, 'Invalid username or password');
  assert.equal(result.status, 401);
});

test('login missing fields fails', async () => {
  const result = await login('', 'password123');
  assert.equal(result.error, 'Username and password required');
});

test('getCurrentUser with valid token', async () => {
  await register('dave', 'password123');
  const { token } = await login('dave', 'password123');
  const user = getCurrentUser(token);
  assert.ok(user);
  assert.equal(user.username, 'dave');
});

test('getCurrentUser with invalid token returns null', () => {
  const user = getCurrentUser('invalid-token');
  assert.equal(user, null);
});

test('getCurrentUser with no token returns null', () => {
  const user = getCurrentUser(null);
  assert.equal(user, null);
});

test('requireAuth throws on invalid token', () => {
  assert.throws(() => requireAuth('bad-token'), (err) => {
    return err.status === 401 && err.message === 'Authentication required';
  });
});

test('requireAuth returns user on valid token', async () => {
  await register('eve', 'password123');
  const { token } = await login('eve', 'password123');
  const user = requireAuth(token);
  assert.equal(user.username, 'eve');
});

test('logout invalidates token', async () => {
  await register('frank', 'password123');
  const { token } = await login('frank', 'password123');
  logout(token);
  const user = getCurrentUser(token);
  assert.equal(user, null);
});

test('rate limiting blocks after max requests', () => {
  clearRateLimit('127.0.0.1');
  for (let i = 0; i < 10; i++) {
    assert.equal(isRateLimited('127.0.0.1'), false);
  }
  assert.equal(isRateLimited('127.0.0.1'), true);
});

test('rate limit resets for different IP', () => {
  clearRateLimit('127.0.0.2');
  assert.equal(isRateLimited('127.0.0.2'), false);
});

test('session map is populated after login', async () => {
  await register('grace', 'password123');
  const { token } = await login('grace', 'password123');
  assert.ok(sessions.has(token));
  assert.equal(sessions.get(token).username, 'grace');
});

test('cleanup removes expired sessions', async () => {
  await register('heidi', 'password123');
  const { token } = await login('heidi', 'password123');
  // Manually expire the session
  sessions.get(token).expiresAt = Date.now() - 1000;
  cleanupExpiredSessions();
  assert.equal(sessions.has(token), false);
});

after(() => {
  try {
    fs.rmSync(tmpDir, { recursive: true, force: true });
  } catch {
    // ignore cleanup errors
  }
});
