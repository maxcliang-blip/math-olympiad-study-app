/**
 * Vercel serverless function: GET /api/load
 *
 * Uses shared lib modules (SQLite-backed) to stay in sync with the Node server.
 * Note: On Vercel, SQLite requires a persistent storage volume. Set DB_PATH
 * environment variable to point to a writable location.
 */

import { getAuthToken, requireAuth } from '../lib/auth.js';
import { loadProgress } from '../lib/progress.js';

export default async function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  if (req.method === 'OPTIONS') {
    return res.status(204).end();
  }

  if (req.method !== 'GET') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  try {
    const token = getAuthToken(req);
    const user = requireAuth(token);
    if (!user) {
      return res.status(401).json({ error: 'Authentication required' });
    }
    const data = loadProgress(user.username);
    return res.status(200).json(data);
  } catch (err) {
    console.error('Load error:', err);
    return res.status(500).json({ error: 'Failed to load' });
  }
}
