const http = require('http');
const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');
const bcrypt = require('bcryptjs');

const PORT = 8081;
const BASE_DIR = path.join(__dirname, '..'); // repo root
const DATA_FILE = path.join(BASE_DIR, 'progress.json');
const USERS_FILE = path.join(BASE_DIR, 'users.json');
const LEAN_PROJECT = '/home/opc/lean-project/olympiad';
const LEAN_BIN = '/home/opc/.elan/bin/lean';
const LAKE_BIN = '/home/opc/.elan/bin/lake';

const SESSION_SECRET = 'amc10tooly-secret-change-me';
const sessions = {}; // token -> { username, expiresAt }

function ensureUsersFile() {
  if (!fs.existsSync(USERS_FILE)) {
    fs.writeFileSync(USERS_FILE, JSON.stringify({ users: {} }, null, 2));
  }
}

function readUsers() {
  ensureUsersFile();
  return JSON.parse(fs.readFileSync(USERS_FILE, 'utf8'));
}

function writeUsers(users) {
  fs.writeFileSync(USERS_FILE, JSON.stringify(users, null, 2));
}

function generateToken() {
  return Math.random().toString(36).substring(2) + Date.now().toString(36);
}

function getAuthToken(req) {
  const auth = req.headers['authorization'];
  if (auth && auth.startsWith('Bearer ')) {
    return auth.slice(7);
  }
  return null;
}

function getCurrentUser(req) {
  const token = getAuthToken(req);
  if (!token || !sessions[token]) return null;
  const session = sessions[token];
  if (Date.now() > session.expiresAt) {
    delete sessions[token];
    return null;
  }
  return session.username;
}

function requireAuth(req, res) {
  const user = getCurrentUser(req);
  if (!user) {
    res.writeHead(401, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify({ error: 'Authentication required' }));
    return null;
  }
  return user;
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

function serveFile(res, filePath) {
  const ext = path.extname(filePath);
  fs.readFile(filePath, (err, data) => {
    if (err) {
      res.writeHead(404);
      res.end('Not found');
      return;
    }
    res.writeHead(200, { 'Content-Type': MIME[ext] || 'text/plain' });
    res.end(data);
  });
}

const server = http.createServer((req, res) => {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  if (req.method === 'OPTIONS') {
    res.writeHead(204);
    res.end();
    return;
  }

  // ===== Auth routes =====
  if (req.method === 'POST' && req.url === '/api/register') {
    let body = '';
    req.on('data', chunk => body += chunk);
    req.on('end', () => {
      try {
        const { username, password } = JSON.parse(body || '{}');
        if (!username || !password) {
          res.writeHead(400, { 'Content-Type': 'application/json' });
          res.end(JSON.stringify({ error: 'Username and password required' }));
          return;
        }
        const users = readUsers();
        if (users.users[username]) {
          res.writeHead(409, { 'Content-Type': 'application/json' });
          res.end(JSON.stringify({ error: 'Username already taken' }));
          return;
        }
        const hashed = bcrypt.hashSync(password, 10);
        users.users[username] = { password: hashed, createdAt: Date.now() };
        writeUsers(users);
        res.writeHead(200, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ ok: true, username }));
      } catch (e) {
        res.writeHead(500, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ error: e.message || 'Register failed' }));
      }
    });
    return;
  }

  if (req.method === 'POST' && req.url === '/api/login') {
    let body = '';
    req.on('data', chunk => body += chunk);
    req.on('end', () => {
      try {
        const { username, password } = JSON.parse(body || '{}');
        if (!username || !password) {
          res.writeHead(400, { 'Content-Type': 'application/json' });
          res.end(JSON.stringify({ error: 'Username and password required' }));
          return;
        }
        const users = readUsers();
        const user = users.users[username];
        if (!user || !bcrypt.compareSync(password, user.password)) {
          res.writeHead(401, { 'Content-Type': 'application/json' });
          res.end(JSON.stringify({ error: 'Invalid username or password' }));
          return;
        }
        const token = generateToken();
        sessions[token] = { username, expiresAt: Date.now() + 7 * 24 * 60 * 60 * 1000 }; // 7 days
        res.writeHead(200, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ ok: true, username, token }));
      } catch (e) {
        res.writeHead(500, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ error: e.message || 'Login failed' }));
      }
    });
    return;
  }

  if (req.method === 'POST' && req.url === '/api/logout') {
    let body = '';
    req.on('data', chunk => body += chunk);
    req.on('end', () => {
      try {
        const { token } = JSON.parse(body || '{}');
        if (token && sessions[token]) delete sessions[token];
        res.writeHead(200, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ ok: true }));
      } catch (e) {
        res.writeHead(500, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ error: e.message || 'Logout failed' }));
      }
    });
    return;
  }

  if (req.method === 'GET' && req.url === '/api/session') {
    const user = getCurrentUser(req);
    res.writeHead(200, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify({ authenticated: !!user, username: user || null }));
    return;
  }

  // ===== Progress routes (auth required) =====
  if (req.method === 'GET' && req.url === '/api/load') {
    const user = requireAuth(req, res);
    if (!user) return;
    const userDataFile = path.join(BASE_DIR, 'progress_' + user + '.json');
    fs.readFile(userDataFile, 'utf8', (err, data) => {
      if (err) {
        res.writeHead(200, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ sols: {}, checkStates: {} }));
        return;
      }
      res.writeHead(200, { 'Content-Type': 'application/json' });
      res.end(data);
    });
    return;
  }

  if (req.method === 'POST' && req.url === '/api/save') {
    const user = requireAuth(req, res);
    if (!user) return;
    let body = '';
    req.on('data', chunk => body += chunk);
    req.on('end', () => {
      const userDataFile = path.join(BASE_DIR, 'progress_' + user + '.json');
      fs.writeFile(userDataFile, body, 'utf8', (err) => {
        if (err) {
          res.writeHead(500, { 'Content-Type': 'application/json' });
          res.end(JSON.stringify({ error: 'Error saving' }));
          return;
        }
        res.writeHead(200, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ ok: true }));
      });
    });
    return;
  }

  // ===== Lean proof verification =====
  if (req.method === 'POST' && req.url === '/api/verify-proof') {
    let body = '';
    req.on('data', chunk => body += chunk);
    req.on('end', () => {
      try {
        const { proof } = JSON.parse(body || '{}');
        if (!proof || typeof proof !== 'string') {
          res.writeHead(400, { 'Content-Type': 'application/json' });
          res.end(JSON.stringify({ success: false, error: 'No proof provided' }));
          return;
        }

        // Write the Lean code to a file inside the Olympiad project so
        // `lake lean` can find it with proper include paths (prelude, mathlib, etc.)
        const tempFileName = 'UserProof_' + Date.now() + '.lean';
        const tempFilePath = 'Olympiad/' + tempFileName; // relative to project root
        const tempFileAbs = path.join(LEAN_PROJECT, tempFilePath);
        // Prepend import Olympiad so students can use custom lemmas from Olympiad.Helpers
        const fullProof = 'import Olympiad\n\n' + proof;
        fs.writeFileSync(tempFileAbs, fullProof, 'utf8');

        const env = { ...process.env, PATH: process.env.PATH + ':/home/opc/.elan/bin' };
        let result;
        try {
          // `lake lean <file>` elaborates a Lean file in Lake's context,
          // which sets up the correct include paths automatically.
          result = execSync(LAKE_BIN + ' lean ' + tempFilePath, {
            cwd: LEAN_PROJECT,
            env,
            encoding: 'utf8',
            timeout: 60000,
            maxBuffer: 10 * 1024 * 1024,
          });
          // Lake lean exited 0 = compiled without errors
          res.writeHead(200, { 'Content-Type': 'application/json' });
          res.end(JSON.stringify({
            success: true,
            errors: [],
            output: result || 'Proof compiles cleanly.',
            hasSorries: /sorry/i.test(result || ''),
          }));
        } catch (e) {
          // Lake lean exited non-zero = type-checking errors
          const stderr = e.stderr || '';
          const stdout = e.stdout || '';
          const allOutput = stdout + '\n' + stderr;

          // Parse Lean error lines: file.lean:line:col: error: message
          const errorRegex = /([^\n]+\.lean):(\d+):(\d+):\s*(error|warning):\s*([^\n]*)/gi;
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

          // Also catch bare error lines without file:line:col
          const lines = allOutput.split('\n');
          for (const line of lines) {
            if ((line.includes('error') || line.includes('Error')) && !errors.some(e => e.message === line.trim())) {
              errors.push({ file: tempFilePath, line: 0, col: 0, severity: 'error', message: line.trim() });
            }
          }

          res.writeHead(200, { 'Content-Type': 'application/json' });
          res.end(JSON.stringify({
            success: errors.length === 0,
            errors: errors.slice(0, 20),
            output: allOutput,
            hasSorries: /sorry/i.test(allOutput),
          }));
        } finally {
          // Clean up temp file
          try { fs.unlinkSync(tempFileAbs); } catch (e) {}
          // Also remove any .olean file that may have been generated
          try { fs.unlinkSync(tempFileAbs.replace('.lean', '.olean')); } catch (e) {}
        }
      } catch (e) {
        res.writeHead(500, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ success: false, error: e.message || 'Verification failed' }));
      }
    });
    return;
  }

  // ===== Lean status endpoint =====
  if (req.method === 'GET' && req.url === '/api/lean-status') {
    const env = { ...process.env, PATH: process.env.PATH + ':/home/opc/.elan/bin' };
    try {
      const leanVer = execSync(LEAN_BIN + ' --version', { env, encoding: 'utf8', timeout: 10000 }).trim();
      const lakeVer = execSync(LAKE_BIN + ' --version', { env, encoding: 'utf8', timeout: 10000 }).trim();
      res.writeHead(200, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({
        available: true,
        lean: leanVer,
        lake: lakeVer,
        project: LEAN_PROJECT,
      }));
    } catch (e) {
      res.writeHead(200, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({ available: false, error: e.message || 'Lean not available' }));
    }
    return;
  }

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

server.listen(PORT, '0.0.0.0', () => {
  console.log('Server running on http://0.0.0.0:' + PORT);
});
