/**
 * Authentication logic shared between the Node server and Vercel API.
 *
 * Provides:
 *   - register(username, passwordHash) -> { ok, username } or { error }
 *   - login(username, password) -> { ok, username, token } or { error }
 *   - logout(token) -> { ok }
 *   - getCurrentUser(token) -> { username } or null
 *   - requireAuth(token) -> { username } or throws 401
 */

import bcrypt from 'bcryptjs';
import {
  userExists,
  getUser,
  createUser,
} from './db.js';

const SESSION_SECRET = 'amc10tooly-secret-change-me';
const TOKEN_TTL_MS = 7 * 24 * 60 * 60 * 1000; // 7 days

// In-memory session store: token -> { username, expiresAt }
const sessions = new Map();

// Rate limiting: ip -> { count, resetTime }
const rateLimitMap = new Map();

const RATE_LIMIT_WINDOW_MS = 60 * 1000; // 1 minute
const RATE_LIMIT_MAX_REQUESTS = 10; // 10 requests per window

export function getAuthToken(req) {
  const auth = req.headers.authorization;
  if (auth && auth.startsWith('Bearer ')) {
    return auth.slice(7);
  }
  return null;
}

export function generateToken() {
  return (
    Math.random().toString(36).substring(2) +
    Date.now().toString(36) +
    Math.random().toString(36).substring(2)
  );
}

export function isRateLimited(ip) {
  const now = Date.now();
  const entry = rateLimitMap.get(ip);

  if (!entry || now > entry.resetTime) {
    rateLimitMap.set(ip, { count: 1, resetTime: now + RATE_LIMIT_WINDOW_MS });
    return false;
  }

  if (entry.count >= RATE_LIMIT_MAX_REQUESTS) {
    return true;
  }

  entry.count++;
  return false;
}

export function clearRateLimit(ip) {
  rateLimitMap.delete(ip);
}

export function getSessions() {
  return sessions;
}

export function cleanupExpiredSessions() {
  const now = Date.now();
  for (const [token, session] of sessions.entries()) {
    if (now > session.expiresAt) {
      sessions.delete(token);
    }
  }
}

// Run cleanup every 5 minutes (unref so it doesn't keep the process alive)
const cleanupInterval = setInterval(cleanupExpiredSessions, 5 * 60 * 1000);
cleanupInterval.unref();

/**
 * Register a new user.
 * Returns { ok: true, username } or { error: '...' }
 */
export async function register(username, password) {
  if (!username || !password) {
    return { error: 'Username and password required', status: 400 };
  }

  if (userExists(username)) {
    return { error: 'Username already taken', status: 409 };
  }

  const hashed = await bcrypt.hash(password, 10);
  createUser(username, hashed);

  return { ok: true, username };
}

/**
 * Log in a user.
 * Returns { ok: true, username, token } or { error: '...' }
 */
export async function login(username, password) {
  if (!username || !password) {
    return { error: 'Username and password required', status: 400 };
  }

  const user = getUser(username);
  if (!user) {
    return { error: 'Invalid username or password', status: 401 };
  }

  const valid = await bcrypt.compare(password, user.password_hash);
  if (!valid) {
    return { error: 'Invalid username or password', status: 401 };
  }

  const token = generateToken();
  sessions.set(token, {
    username,
    expiresAt: Date.now() + TOKEN_TTL_MS,
  });

  return { ok: true, username, token };
}

/**
 * Log out a user by invalidating their token.
 */
export function logout(token) {
  if (token) {
    sessions.delete(token);
  }
  return { ok: true };
}

/**
 * Get the current authenticated user from a token.
 * Returns { username } or null.
 */
export function getCurrentUser(token) {
  if (!token) return null;
  const session = sessions.get(token);
  if (!session) return null;
  if (Date.now() > session.expiresAt) {
    sessions.delete(token);
    return null;
  }
  return { username: session.username };
}

/**
 * Require authentication. Throws a 401 error if not authenticated.
 */
export function requireAuth(token) {
  const user = getCurrentUser(token);
  if (!user) {
    const err = new Error('Authentication required');
    err.status = 401;
    throw err;
  }
  return user;
}

export { SESSION_SECRET, TOKEN_TTL_MS, sessions };
