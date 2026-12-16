/**
 * AMC10 Tooly — Node HTTP server.
 *
 * Serves the frontend SPA and provides auth/progress/Lean verification APIs.
 * Core business logic lives in backend/lib/ (shared with Vercel API functions).
 */

import http from 'http';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { execFile, execSync } from 'child_process';
import { promisify } from 'util';

const execFileAsync = promisify(execFile);
import {
  register,
  login,
  logout,
  getAuthToken,
  getCurrentUser,
  requireAuth,
  isRateLimited,
} from './lib/auth.js';
import { loadProgress, saveProgress } from './lib/progress.js';
import { closeDb, getSrsCards, createSrsCard, deleteSrsCard, recordSrsReview, getSrsStats } from './lib/db.js';

const PORT = 8081;
const BASE_DIR = path.dirname(fileURLToPath(import.meta.url)) + '/..'; // repo root
const API_PREFIX = '/math';
const LEAN_PROJECT = '/home/opc/lean-project/olympiad';
const LEAN_BIN = '/home/opc/.elan/bin/lean';
const LAKE_BIN = '/home/opc/.elan/bin/lake';

// Sandbox resource limits for Lean proof verification
const SANDBOX_LIMITS = {
  cpuTime: 60,
  maxFileSize: 1024,
  maxOpenFiles: 64,
  // maxMemory intentionally omitted: Lean needs large virtual memory for
  // thread stacks. CPU time (60s) limit still prevents DoS.
  // maxProcesses intentionally omitted: ulimit -u is shared with all
  // opc user processes (Chrome, Node, etc.), leaving too few for Lean.
};

function buildSandboxedCommand(cmd) {
  // systemd-run --scope provides true namespace + resource isolation
  const systemdRunCmd = [
    'systemd-run', '--scope', '--quiet',
    `--property=CPUQuota=${SANDBOX_LIMITS.cpuTime * 100}%`,
    `--property=MemoryMax=${SANDBOX_LIMITS.maxMemory}K`,
    '--property=PrivateTmp=yes',
    '--property=ProtectSystem=strict',
    `--property=ReadWritePaths=${LEAN_PROJECT}`,
    '--property=NoNewPrivileges=true',
    cmd,
  ];

  // Fallback: ulimit-based shell wrapping
  const ulimitCmd = [
    `ulimit -t ${SANDBOX_LIMITS.cpuTime}`,
    `ulimit -f ${SANDBOX_LIMITS.maxFileSize}`,
    `ulimit -n ${SANDBOX_LIMITS.maxOpenFiles}`,
    cmd,
  ].join(' && ');

  return { systemdRunCmd, ulimitCmd };
}

const MIME = {
  '.html': 'text/html',
  '.css': 'text/css',
  '.js': 'application/javascript',
  '.json': 'application/json',
  '.webmanifest': 'application/manifest+json',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.svg': 'image/svg+xml',
};

function sendJson(res, status, body) {
  res.writeHead(status, {
    'Content-Type': 'application/json',
    'Access-Control-Allow-Origin': '*',
  });
  res.end(JSON.stringify(body));
}

function readBody(req) {
  return new Promise((resolve, reject) => {
    let body = '';
    req.on('data', (chunk) => {
      body += chunk;
    });
    req.on('end', () => resolve(body));
    req.on('error', reject);
  });
}

/** Strip the /math proxy prefix for API route matching. */
function apiPath(url) {
  return url.startsWith(API_PREFIX + '/') ? url.slice(API_PREFIX.length) : url;
}

function serveFile(res, filePath) {
  const ext = path.extname(filePath);
  fs.readFile(filePath, (err, data) => {
    if (err) {
      res.writeHead(404);
      res.end('Not found');
      return;
    }
    res.writeHead(200, {
      'Content-Type': MIME[ext] || 'text/plain',
      'Access-Control-Allow-Origin': '*',
    });
    res.end(data);
  });
}

const server = http.createServer(async (req, res) => {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  if (req.method === 'OPTIONS') {
    res.writeHead(204);
    res.end();
    return;
  }

  const ip = req.socket.remoteAddress || 'unknown';

  // ===== Auth routes =====
  if (req.method === 'POST' && apiPath(req.url) === '/api/register') {
    if (isRateLimited(ip)) {
      return sendJson(res, 429, { error: 'Too many requests. Try again later.' });
    }
    try {
      const body = JSON.parse(await readBody(req) || '{}');
      const result = await register(body.username, body.password);
      if (result.error) {
        return sendJson(res, result.status || 500, { error: result.error });
      }
      return sendJson(res, 200, { ok: true, username: result.username });
    } catch (e) {
      return sendJson(res, 500, { error: e.message || 'Register failed' });
    }
  }

  if (req.method === 'POST' && apiPath(req.url) === '/api/login') {
    if (isRateLimited(ip)) {
      return sendJson(res, 429, { error: 'Too many requests. Try again later.' });
    }
    try {
      const body = JSON.parse(await readBody(req) || '{}');
      const result = await login(body.username, body.password);
      if (result.error) {
        return sendJson(res, result.status || 500, { error: result.error });
      }
      return sendJson(res, 200, {
        ok: true,
        username: result.username,
        token: result.token,
      });
    } catch (e) {
      return sendJson(res, 500, { error: e.message || 'Login failed' });
    }
  }

  if (req.method === 'POST' && apiPath(req.url) === '/api/logout') {
    try {
      const body = JSON.parse(await readBody(req) || '{}');
      logout(body.token);
      return sendJson(res, 200, { ok: true });
    } catch (e) {
      return sendJson(res, 500, { error: e.message || 'Logout failed' });
    }
  }

  if (req.method === 'GET' && apiPath(req.url) === '/api/session') {
    const token = getAuthToken(req);
    const user = getCurrentUser(token);
    return sendJson(res, 200, {
      authenticated: !!user,
      username: user ? user.username : null,
    });
  }

  // ===== Progress routes (auth required) =====
  if (req.method === 'GET' && apiPath(req.url) === '/api/load') {
    const token = getAuthToken(req);
    const user = requireAuth(token);
    if (!user) {
      return sendJson(res, 401, { error: 'Authentication required' });
    }
    try {
      const data = loadProgress(user.username);
      return sendJson(res, 200, data);
    } catch (e) {
      return sendJson(res, 500, { error: e.message || 'Load failed' });
    }
  }

  if (req.method === 'POST' && apiPath(req.url) === '/api/save') {
    const token = getAuthToken(req);
    const user = requireAuth(token);
    if (!user) {
      return sendJson(res, 401, { error: 'Authentication required' });
    }
    try {
      const body = JSON.parse(await readBody(req) || '{}');
      const result = saveProgress(user.username, body);
      return sendJson(res, 200, result);
    } catch (e) {
      return sendJson(res, 500, { error: e.message || 'Save failed' });
    }
  }

  // ===== SRS (Spaced Repetition) =====
  if (req.method === 'GET' && apiPath(req.url.split('?')[0]) === '/api/srs/cards') {
    const token = getAuthToken(req);
    const user = requireAuth(token);
    if (!user) {
      return sendJson(res, 401, { error: 'Authentication required' });
    }
    try {
      const filter = (req.url.split('?')[1] || '').split('&').find(p => p.startsWith('filter='))?.split('=')[1] || 'due';
      const cards = getSrsCards(user.username, filter);
      return sendJson(res, 200, cards);
    } catch (e) {
      return sendJson(res, 500, { error: e.message || 'Failed to load cards' });
    }
  }

  if (req.method === 'POST' && apiPath(req.url) === '/api/srs/cards') {
    const token = getAuthToken(req);
    const user = requireAuth(token);
    if (!user) {
      return sendJson(res, 401, { error: 'Authentication required' });
    }
    try {
      const body = JSON.parse(await readBody(req) || '{}');
      const { front, back, tags = [], category = '' } = body;
      if (!front || !back) {
        return sendJson(res, 400, { error: 'front and back required' });
      }
      createSrsCard(user.username, front, back, tags, category);
      return sendJson(res, 200, { ok: true });
    } catch (e) {
      return sendJson(res, 500, { error: e.message || 'Failed to create card' });
    }
  }

  if (req.method === 'POST' && apiPath(req.url) === '/api/srs/review') {
    const token = getAuthToken(req);
    const user = requireAuth(token);
    if (!user) {
      return sendJson(res, 401, { error: 'Authentication required' });
    }
    try {
      const body = JSON.parse(await readBody(req) || '{}');
      const { cardId, quality } = body;
      if (!cardId || quality === undefined || quality < 0 || quality > 5) {
        return sendJson(res, 400, { error: 'cardId and quality (0-5) required' });
      }
      const result = recordSrsReview(user.username, cardId, quality);
      return sendJson(res, 200, result);
    } catch (e) {
      return sendJson(res, 500, { error: e.message || 'Review failed' });
    }
  }

  if (req.method === 'GET' && apiPath(req.url) === '/api/srs/stats') {
    const token = getAuthToken(req);
    const user = requireAuth(token);
    if (!user) {
      return sendJson(res, 401, { error: 'Authentication required' });
    }
    try {
      const stats = getSrsStats(user.username);
      return sendJson(res, 200, stats);
    } catch (e) {
      return sendJson(res, 500, { error: e.message || 'Failed to load stats' });
    }
  }

  if (req.method === 'DELETE' && apiPath(req.url) === '/api/srs/card') {
    const token = getAuthToken(req);
    const user = requireAuth(token);
    if (!user) {
      return sendJson(res, 401, { error: 'Authentication required' });
    }
    try {
      const body = JSON.parse(await readBody(req) || '{}');
      const { cardId } = body;
      if (!cardId) {
        return sendJson(res, 400, { error: 'cardId required' });
      }
      deleteSrsCard(cardId);
      return sendJson(res, 200, { ok: true });
    } catch (e) {
      return sendJson(res, 500, { error: e.message || 'Delete failed' });
    }
  }

  // ===== Lean proof verification (auth required, rate limited) =====
  if (req.method === 'POST' && apiPath(req.url) === '/api/verify-proof') {
    if (isRateLimited(ip)) {
      return sendJson(res, 429, { error: 'Too many requests. Try again later.' });
    }
    const token = getAuthToken(req);
    const user = requireAuth(token);
    if (!user) {
      return sendJson(res, 401, { error: 'Authentication required' });
    }

    try {
      const body = JSON.parse(await readBody(req) || '{}');
      const { proof } = body;
      if (!proof || typeof proof !== 'string') {
        return sendJson(res, 400, {
          success: false,
          error: 'No proof provided',
        });
      }

      const tempFileName = `UserProof_${Date.now()}.lean`;
      const tempFileAbs = path.join(LEAN_PROJECT, tempFileName);
      const fullProof = 'import Olympiad\n\n' + proof;
      fs.writeFileSync(tempFileAbs, fullProof, 'utf8');

      const env = {
        ...process.env,
        PATH: process.env.PATH + ':/home/opc/.elan/bin',
      };

      try {
        const { systemdRunCmd, ulimitCmd } = buildSandboxedCommand(
          LAKE_BIN + ' lean ' + tempFileName,
        );
        let result;
        try {
          const { stdout } = await execFileAsync(
            '/bin/bash',
            ['-c', systemdRunCmd],
            {
              cwd: LEAN_PROJECT,
              env,
              encoding: 'utf8',
              timeout: 60000,
              maxBuffer: 10 * 1024 * 1024,
            },
          );
          result = stdout;
        } catch {
          // systemd-run failed (likely permissions), fall back to ulimit-only
          const { stdout } = await execFileAsync(
            '/bin/bash',
            ['-c', ulimitCmd],
            {
              cwd: LEAN_PROJECT,
              env,
              encoding: 'utf8',
              timeout: 60000,
              maxBuffer: 10 * 1024 * 1024,
            },
          );
          result = stdout;
        }
        return sendJson(res, 200, {
          success: true,
          errors: [],
          output: result || 'Proof compiles cleanly.',
          hasSorries: /sorry/i.test(result || ''),
        });
      } catch (e) {
        const stderr = e.stderr || '';
        const stdout = e.stdout || '';
        const allOutput = stdout + '\n' + stderr;

        const errorRegex =
          /([^\n]+\.lean):(\d+):(\d+):\s*(error|warning):\s*([^\n]*)/gi;
        const errors = [];
        let match;
        while ((match = errorRegex.exec(allOutput)) !== null) {
          errors.push({
            file: match[1].replace(/^Olympiad\//, ''),
            line: parseInt(match[2], 10),
            col: parseInt(match[3], 10),
            severity: match[4],
            message: match[5].trim(),
          });
        }

        const lines = allOutput.split('\n');
        for (const line of lines) {
          if (
            (line.includes('error') || line.includes('Error')) &&
            !errors.some((ev) => ev.message === line.trim())
          ) {
            errors.push({
              file: tempFileName,
              line: 0,
              col: 0,
              severity: 'error',
              message: line.trim(),
            });
          }
        }

        return sendJson(res, 200, {
          success: errors.length === 0,
          errors: errors.slice(0, 20),
          output: allOutput,
          hasSorries: /sorry/i.test(allOutput),
        });
      } finally {
        try {
          fs.unlinkSync(tempFileAbs);
        } catch {
          // ignore cleanup errors
        }
        try {
          fs.unlinkSync(tempFileAbs.replace('.lean', '.olean'));
        } catch {
          // ignore cleanup errors
        }
      }
    } catch (e) {
      return sendJson(res, 500, { success: false, error: e.message || 'Verification failed' });
    }
  }

  // ===== Lean goal endpoint =====
  if (req.method === 'POST' && apiPath(req.url) === '/api/lean-goal') {
    let body = '';
    req.on('data', chunk => body += chunk);
    req.on('end', async () => {
      try {
        const { code } = JSON.parse(body || '{}');
        if (!code || typeof code !== 'string') {
          return sendJson(res, 400, { error: 'No code provided' });
        }
        const tempFileName = 'UserProof_goal_' + Date.now() + '.lean';
        const tempFileAbs = path.join(LEAN_PROJECT, tempFileName);
        fs.writeFileSync(tempFileAbs, code, 'utf8');

        const env = { ...process.env, PATH: process.env.PATH + ':/home/opc/.elan/bin' };
        try {
          const result = execSync(withResourceLimits(LAKE_BIN + ' lean ' + tempFileName), {
            cwd: LEAN_PROJECT,
            env,
            encoding: 'utf8',
            timeout: 60000,
            maxBuffer: 10 * 1024 * 1024,
          });
          return sendJson(res, 200, {
            success: true,
            errors: [],
            output: result || 'Proof compiles cleanly.',
            goals: []
          });
        } catch (e) {
          const stderr = e.stderr || '';
          const stdout = e.stdout || '';
          const allOutput = stdout + '\n' + stderr;

          const errorRegex =
            /([^\n]+\.lean):(\d+):(\d+):\s*(error|warning):\s*([^\n]*)/gi;
          const errors = [];
          let match;
          while ((match = errorRegex.exec(allOutput)) !== null) {
            errors.push({
              file: match[1].replace(/^Olympiad\//, ''),
              line: parseInt(match[2], 10),
              col: parseInt(match[3], 10),
              severity: match[4],
              message: match[5].trim(),
            });
          }

          return sendJson(res, 200, {
            success: errors.length === 0,
            errors: errors.slice(0, 20),
            output: allOutput,
            goals: errors.map(e => ({ line: e.line, col: e.col, message: e.message }))
          });
        } finally {
          try { fs.unlinkSync(tempFileAbs); } catch {}
          try { fs.unlinkSync(tempFileAbs.replace('.lean', '.olean')); } catch {}
        }
      } catch (e) {
        return sendJson(res, 500, { error: e.message || 'Lean goal check failed' });
      }
    });
    return;
  }

  // ===== Lean tactic hint endpoint =====
  if (req.method === 'POST' && apiPath(req.url) === '/api/lean-tactic-hint') {
    let body = '';
    req.on('data', chunk => body += chunk);
    req.on('end', async () => {
      try {
        const { code, goal } = JSON.parse(body || '{}');
        if (!code || typeof code !== 'string') {
          return sendJson(res, 400, { error: 'No code provided' });
        }

        const hintPrompt = `You are a Lean 4 proof assistant expert. The user is working on this Lean 4 code:

\`\`\`lean
${code}
\`\`\`

Current goal: ${goal || '(no specific goal — general proof advice requested)'}

Suggest the next tactic to try. Give a concise answer with just the tactic code and a brief explanation. Suggest tactics like: simp, omega, induction, by_contra, cases, have, intro, exact, apply, etc.

Format:
TACTIC: <tactic code>
EXPLANATION: <brief explanation>`;

        try {
          const resp = await fetch(CHAT_API, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              model: 'auto/best-reasoning',
              messages: [
                { role: 'system', content: 'You are a Lean 4 proof assistant expert. Give concise tactic suggestions.' },
                { role: 'user', content: hintPrompt }
              ],
              stream: false
            })
          });
          if (!resp.ok) throw new Error('HTTP ' + resp.status);
          const data = await resp.json();
          const aiReply = data.choices?.[0]?.message?.content || 'No response from AI';
          return sendJson(res, 200, { hint: aiReply });
        } catch (e) {
          return sendJson(res, 500, { error: e.message || 'Hint generation failed' });
        }
      } catch (e) {
        return sendJson(res, 500, { error: e.message || 'Lean hint failed' });
      }
    });
    return;
  }

  // ===== Lean status endpoint =====
  if (req.method === 'GET' && apiPath(req.url) === '/api/lean-status') {
    const env = {
      ...process.env,
      PATH: process.env.PATH + ':/home/opc/.elan/bin',
    };
    try {
      const leanVer = execSync(LEAN_BIN + ' --version', {
        env,
        encoding: 'utf8',
        timeout: 10000,
      }).trim();
      const lakeVer = execSync(LAKE_BIN + ' --version', {
        env,
        encoding: 'utf8',
        timeout: 10000,
      }).trim();
      return sendJson(res, 200, {
        available: true,
        lean: leanVer,
        lake: lakeVer,
        project: LEAN_PROJECT,
      });
    } catch (e) {
      return sendJson(res, 200, {
        available: false,
        error: e.message || 'Lean not available',
      });
    }
  }

  // ===== Static file serving =====
  let filePath = new URL(req.url, 'http://x').pathname;
  if (filePath === '/') filePath = '/index.html';
  const resolved = path.normalize(path.join(BASE_DIR, 'frontend', filePath));
  if (!resolved.startsWith(path.join(BASE_DIR, 'frontend', path.sep))) {
    res.writeHead(403);
    res.end('Forbidden');
    return;
  }
  // No cache for HTML so pushes are instant; long cache for static assets
  if (filePath.endsWith('.html')) {
    res.setHeader('Cache-Control', 'no-cache, no-store, must-revalidate');
    res.setHeader('Pragma', 'no-cache');
    res.setHeader('Expires', '0');
  } else {
    res.setHeader('Cache-Control', 'public, max-age=31536000, immutable');
  }
  serveFile(res, resolved);
});

// Graceful shutdown
process.on('SIGTERM', () => {
  server.close(() => {
    closeDb();
    process.exit(0);
  });
});
process.on('SIGINT', () => {
  server.close(() => {
    closeDb();
    process.exit(0);
  });
});

server.listen(PORT, '0.0.0.0', () => {
  console.log('Server running on http://0.0.0.0:' + PORT);
});
