# Math Olympiad Study App

A practice dashboard for math olympiad prep (AMC/AIME/USAJMO). Organized by topic — Algebra, Geometry, Number Theory, Combinatorics, Probability — with lessons, practice sets, AIME problems, mock exams, an AI tutor, and Lean 4 proof verification.

## Quick start

```bash
# Install deps
npm install

# Start the dev server (port 8081)
pm2 restart amc10tooly
# or: node backend/server.js

# Verify JS syntax before deploying
node --check backend/server.js
node --check frontend/app.js
node --check frontend/data/*.js

# Deploy (commit, push, restart PM2)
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
  Inequalities/, Symmetric Polynomials/   Lesson markdown + LaTeX
backend/          Node HTTP server
  server.js       Single-file server (port 8081); BASE_DIR = repo root
  api/            load.js, save.js (Vercel routes)
  vercel.json
data/             Source JSON (aops_*.json) for import scripts
scripts/          Python scrape/import scripts
deploy/           deploy.sh
docs/             AGENTS.md, training plan
legacy/           Stale backups (do not edit)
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

Auth uses `Authorization: Bearer <token>`. Users and progress are stored in gitignored JSON files (`users.json`, `progress_<username>.json`).

## Live

Hub `/math/` proxies to `http://localhost:8081` via nginx at `hub.laxmiang.work.gd`.

## Repo notes

- No build step, test suite, or linter. Verify with `node --check`.
- `data.js` (legacy) and `index.html.bak.*` live in `legacy/` — do not edit.
- Python `__pycache__/` is gitignored.
- Users/progress JSON files are gitignored.
