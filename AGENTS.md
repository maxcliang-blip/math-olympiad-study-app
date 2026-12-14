# AGENTS.md — math-olympiad-study-app

## How to run / verify

- **Start server:** `pm2 restart amc10tooly` (runs `server.js` on port 8081)
- **Check syntax:** `node --check app.js` and `node --check data-*.js` — app.js and all data files must pass before restarting
- **Reload after changes:** `./deploy.sh [msg]` (git add/commit/push + PM2 restart). Use only when there are git changes.
- **Live URL:** `https://hub.laxmiang.work.gd/math/` proxies to local Node server (PM2 `amc10tooly`)

## Architecture

- `server.js` — single-file Node HTTP server (port 8081). Entry point for PM2 app `amc10tooly`.
- `app.js` — frontend app logic. `SECTIONS` is declared as `let SECTIONS = [];` and populated at runtime by `data-loader.js`.
- `data-*.js` — topic-separated SECTIONS data (home, algebra, geometry, number-theory, combinatorics, probability, roadmap). `data-loader.js` merges them into the global `SECTIONS`.
- `index.html` — loads topic data files, then `data-loader.js`, then `app.js`. Auth modal HTML lives here (not in app.js).
- `cas.js` — CAS module, loaded before app scripts.
- Auth state is in-memory (`sessions` object) in server.js; tokens expire after 7 days.

## Auth & progress

- Auth endpoints (all in `server.js`): `/api/register`, `/api/login`, `/api/logout`, `/api/session` — Bearer token via `Authorization: Bearer <token>`.
- Progress endpoints (auth required): `/api/load`, `/api/save`.
- Users stored in `users.json` (ignored by git). Per-user progress in `progress_<username>.json` (ignored by git).
- `progress.json` (root-level, gitignored) is the legacy single-user file — not used by current code.

## Lean proof verification

- Endpoint: `/api/verify-proof` (POST, auth required). Body: `{ "proof": "..." }`.
- Runs `lake lean <file>` on `/home/opc/lean-project/olympiad` with `/home/opc/.elan/bin` on PATH.
- Temp `.lean` file written into the Olympiad project, `import Olympiad` prepended, then cleaned up (plus `.olean`).

## Deployment

- `./deploy.sh [message]` — commits all changes, pushes to `origin/main`, restarts PM2 `amc10tooly`, verifies `/math/` returns fresh HTML.
- If no git changes, skips commit/push but still restarts PM2.
- Hub `/math/` proxies to the local Node server; changes are live immediately after PM2 restart.

## Gotchas / conventions

- No build step, no test suite, no lint, no typecheck. Verify with `node --check` + manual browser/curl smoke test.
- `data.js` is moved to `legacy/data.js` (stale — do not edit or rely on it). Canonical data lives in `data-*.js` topic files.
- Legacy backups (`index.html.bak.*`) are in `legacy/`.
- `progress.json` is gitignored; per-user files (`progress_<username>.json`) are created on first save.
- `users.json` is gitignored; created on first registration.
- HTML responses have `Cache-Control: no-cache`; static assets are cached for 1 year.
- `__pycache__/` from Python scrape scripts is not in `.gitignore` — don't commit it.
- Raw HTML (auth modals) lives in `index.html`, not `app.js`. Don't embed HTML strings in `app.js`.
