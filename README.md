# Math Olympiad Study App

A practice dashboard for math olympiad prep (AMC/AIME/USAJMO). Organized by topic — Algebra, Geometry, Number Theory, Combinatorics, Probability — with lessons, practice sets, AIME problems, mock exams, an AI tutor, and Lean 4 proof verification.

## Quick start

```bash
# Install deps
npm install

# Start the dev server (port 8081)
pm2 restart amc10tooly
# or: node --experimental-sqlite backend/server.js

# Run all pre-deploy checks (lint + tests + syntax)
npm run lint && npm test && npm run check

# Or individually:
npm run lint      # ESLint
npm test          # Node built-in test runner
npm run check     # node --check on all JS files

# Deploy (lint + test + check + git commit/push + PM2 restart)
./deploy/deploy.sh "your message"
```

## Project layout

```
frontend/         Web assets served by the server
  index.html      Shell HTML; loads data, loader, app scripts
  app.js          Frontend app logic (let SECTIONS = [])
  style.css, cas.js, sw.js, manifest.webmanifest
  data/           Topic-separated SECTIONS data files + data-loader.js
  icons/          PWA icons
  lessons/        Lesson markdown + LaTeX source (Inequalities/, Symmetric Polynomials/)
backend/          Node HTTP server
  server.js       Single-file server (port 8081); BASE_DIR = repo root
  lib/            Shared business logic (Node server + Vercel API)
    db.js         SQLite database (node:sqlite, zero dependency)
    auth.js       Auth + rate limiting + token TTL
    progress.js   Load/save user progress
  api/            Vercel serverless functions (load.js, save.js)
  vercel.json
data/             Source JSON data (aops_*.json) for import scripts
scripts/          Python scrape/import scripts
deploy/           deploy.sh (lint + test + check + deploy)
docs/             AGENTS.md, training plan
legacy/           Stale backups (do not edit)
test/             Node built-in test runner tests
app.db            SQLite database (gitignored)
```

## API

| Endpoint | Method | Auth | Description |
|---|---|---|---|
| `/api/register` | POST | No | Create user |
| `/api/login` | POST | No | Get Bearer token |
| `/api/logout` | POST | Yes | Invalidate token |
| `/api/session` | GET | Yes | Check session |
| `/api/load` | GET | Yes | Load user progress |
| `/api/save` | POST | Yes | Save user progress |
| `/api/verify-proof` | POST | Yes | Lean 4 proof verification |

Auth uses `Authorization: Bearer <token>`. Users and progress stored in SQLite (`app.db`, gitignored) with atomic transactions. Token TTL: 7 days. Rate limiting: 10 requests/minute/IP on auth and verify-proof endpoints.

## Live

Hub `/math/` proxies to `http://localhost:8081` via nginx at `hub.laxmiang.work.gd`.

## Repo notes

- No build step. Uses Node's built-in `node:sqlite` (experimental, requires `--experimental-sqlite` flag).
- ESLint v9 flat config (`eslint.config.cjs`). Zero errors expected.
- `npm test` uses Node's built-in test runner (`node --test`).
- `data.js` (legacy) and `index.html.bak.*` live in `legacy/` — do not edit.
- Python `__pycache__/` is gitignored.
- Raw HTML (auth modals) lives in `frontend/index.html`, not `frontend/app.js`.
- Lessons live in `frontend/lessons/`.
