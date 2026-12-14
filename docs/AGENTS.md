# AGENTS.md — math-olympiad-study-app

## How to run / verify

- **Start server:** `pm2 restart amc10tooly` (runs `backend/server.js` on port 8081)
- **Check syntax:** `node --check frontend/app.js` and `node --check frontend/data/*.js` — must pass before restarting
- **Reload after changes:** `./deploy/deploy.sh [msg]` (git add/commit/push + PM2 restart). Use only when there are git changes.
- **Live URL:** `https://hub.laxmiang.work.gd/math/` proxies to local Node server (PM2 `amc10tooly`)

## Directory structure

- `frontend/` — web assets served by the server
  - `index.html` — shell HTML; loads data, loader, app scripts; auth modal HTML lives here
  - `app.js` — frontend app logic (`let SECTIONS = [];` populated by `data-loader.js`)
  - `cas.js` — CAS module
  - `style.css`, `manifest.webmanifest`, `sw.js`
  - `data/` — topic-separated SECTIONS data files + `data-loader.js` (merges them into global `SECTIONS`)
  - `icons/` — PWA icons
  - `Inequalities/`, `Symmetric Polynomials/` — lesson markdown + LaTeX source
- `backend/` — Node HTTP server
  - `server.js` — single-file HTTP server (port 8081); serves `frontend/` as web root; `BASE_DIR` points to repo root
  - `api/` — `load.js`, `save.js` (API route modules)
  - `vercel.json` — Vercel config
- `data/` — source JSON data (`aops_*.json`) used by import scripts
- `scripts/` — Python scrape/import scripts
- `deploy/` — `deploy.sh` (git add/commit/push + PM2 restart)
- `docs/` — `AGENTS.md`, `Olympiad Mathematics Training Plan.md`
- `legacy/` — stale `data.js` and `index.html.bak.*` backups (do not edit)
- `users.json` — gitignored, created on first registration
- `progress.json` — gitignored, legacy single-user progress file
- `progress_<username>.json` — gitignored, per-user progress files

## Auth & progress

- Auth endpoints: `/api/register`, `/api/login`, `/api/logout`, `/api/session` — Bearer token via `Authorization: Bearer <token>`.
- Progress endpoints (auth required): `/api/load`, `/api/save`.
- Users stored in `users.json` (ignored by git). Per-user progress in `progress_<username>.json` (ignored by git).
- `progress.json` (root-level, gitignored) is the legacy single-user file — not used by current code.

## Lean proof verification

- Endpoint: `/api/verify-proof` (POST, auth required). Body: `{ "proof": "..." }`.
- Runs `lake lean <file>` on `/home/opc/lean-project/olympiad` with `/home/opc/.elan/bin` on PATH.
- Temp `.lean` file written into the Olympiad project, `import Olympiad` prepended, then cleaned up (plus `.olean`).

## Deployment

- `./deploy/deploy.sh [message]` — commits all changes, pushes to `origin/main`, restarts PM2 `amc10tooly`, verifies `/math/` returns fresh HTML.
- If no git changes, skips commit/push but still restarts PM2.
- Hub `/math/` proxies to the local Node server; changes are live immediately after PM2 restart.

## Gotchas / conventions

- No build step, no test suite, no lint, no typecheck. Verify with `node --check` + manual browser/curl smoke test.
- `legacy/data.js` is stale — do not edit or rely on it. Canonical data lives in `frontend/data/*.js`.
- Legacy backups (`index.html.bak.*`) are in `legacy/`.
- `progress.json` is gitignored; per-user files (`progress_<username>.json`) are created on first save.
- `users.json` is gitignored; created on first registration.
- HTML responses have `Cache-Control: no-cache`; static assets are cached for 1 year.
- `__pycache__/` from Python scrape scripts is not in `.gitignore` — don't commit it.
- Raw HTML (auth modals) lives in `frontend/index.html`, not `frontend/app.js`. Don't embed HTML strings in `app.js`.
