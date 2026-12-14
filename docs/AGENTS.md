# AGENTS.md — math-olympiad-study-app

## How to run / verify

- **Start server:** `pm2 restart amc10tooly` (runs `backend/server.js` on port 8081)
- **Syntax check:** `npm run check` — runs `node --check` on server.js, app.js, and data files
- **Lint:** `npm run lint` — ESLint on backend/ and test/
- **Tests:** `npm test` — Node built-in test runner (`node --test`) on test/
- **Full pre-deploy checks:** `npm run lint && npm test && npm run check`
- **Deploy:** `./deploy/deploy.sh [msg]` (runs lint + tests + check, then git commit/push + PM2 restart)
- **Live URL:** `https://hub.laxmiang.work.gd/math/` proxies to local Node server (PM2 `amc10tooly`)

## Directory structure

- `frontend/` — web assets served by the server
  - `index.html` — shell HTML; loads data, loader, app scripts; auth modal HTML lives here
  - `app.js` — frontend app logic (`let SECTIONS = [];` populated by `data-loader.js`)
  - `cas.js` — CAS module
  - `style.css`, `manifest.webmanifest`, `sw.js`
  - `data/` — topic-separated SECTIONS data files + `data-loader.js` (merges them into global `SECTIONS`)
  - `icons/` — PWA icons
  - `lessons/` — lesson markdown + LaTeX source (`Inequalities/`, `Symmetric Polynomials/`)
- `backend/` — Node HTTP server
  - `server.js` — single-file HTTP server (port 8081); serves `frontend/` as web root; `BASE_DIR` points to repo root
  - `lib/` — shared business logic (used by both Node server and Vercel API)
    - `db.js` — SQLite database (`node:sqlite`, zero dependency), users + progress tables
    - `auth.js` — auth (register/login/logout/session), rate limiting, token TTL (7 days)
    - `progress.js` — load/save user progress
  - `api/` — Vercel serverless functions (`load.js`, `save.js`) using shared lib
  - `vercel.json` — Vercel config
- `data/` — source JSON data (`aops_*.json`) used by import scripts
- `scripts/` — Python scrape/import scripts
- `deploy/` — `deploy.sh` (lint + test + check + git commit/push + PM2 restart)
- `docs/` — `AGENTS.md`, `Olympiad Mathematics Training Plan.md`
- `legacy/` — stale `data.js` and `index.html.bak.*` backups (do not edit)
- `test/` — Node built-in test runner tests (`auth.test.js`, `progress.test.js`)
- `app.db` — SQLite database (gitignored, created on first use)

## Auth & progress

- Auth endpoints: `/api/register`, `/api/login`, `/api/logout`, `/api/session` — Bearer token via `Authorization: Bearer <token>`.
- Progress endpoints (auth required): `/api/load`, `/api/save`.
- Users and progress stored in SQLite (`app.db`), atomic transactions, zero external dependency.
- Token TTL: 7 days. Expired sessions are cleaned up every 5 minutes.
- Rate limiting: 10 requests per minute per IP on `/api/register`, `/api/login`, `/api/verify-proof`.

## Lean proof verification

- Endpoint: `/api/verify-proof` (POST, auth required, rate limited). Body: `{ "proof": "..." }`.
- Runs `lake lean <file>` on `/home/opc/lean-project/olympiad` with `/home/opc/.elan/bin` on PATH.
- Temp `.lean` file written into the Olympiad project, `import Olympiad` prepended, then cleaned up (plus `.olean`).

## Deployment

- `./deploy/deploy.sh [message]` — runs lint + tests + syntax checks, then commits all changes, pushes to `origin/main`, restarts PM2 `amc10tooly`, verifies `/math/` returns fresh HTML.
- If any check fails, deploy aborts.
- If no git changes, skips commit/push but still restarts PM2.
- Hub `/math/` proxies to the local Node server; changes are live immediately after PM2 restart.

## Gotchas / conventions

- No build step. Uses Node's built-in `node:sqlite` (experimental, requires `--experimental-sqlite` flag).
- `npm test` requires `--experimental-sqlite` flag (set in package.json scripts).
- ESLint v9 flat config (`eslint.config.cjs`). Zero errors expected.
- `data.js` (legacy) is in `legacy/` — do not edit or rely on it. Canonical data lives in `frontend/data/*.js`.
- Legacy backups (`index.html.bak.*`) are in `legacy/`.
- HTML responses have `Cache-Control: no-cache`; static assets are cached for 1 year.
- `__pycache__/` from Python scrape scripts is gitignored.
- Raw HTML (auth modals) lives in `frontend/index.html`, not `frontend/app.js`. Don't embed HTML strings in `app.js`.
- Lessons live in `frontend/lessons/` (not top-level `frontend/`).
