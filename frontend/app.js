
const K = window.katex;
const opts = { throwOnError: false };
const inline = tex => K.renderToString(tex, opts);
const display = tex => K.renderToString(tex, Object.assign({}, opts, { displayMode: true }));

function R(s) {
  s = s.replace(/\\\[(.*?)\\\]/gs, (_, t) => display(t));
  s = s.replace(/\\\((.*?)\\\)/g, (_, t) => inline(t));
  // MATH-dataset delimiters: $$...$$ display first, then $...$ inline
  s = s.replace(/\$\$(.*?)\$\$/gs, (_, t) => display(t));
  s = s.replace(/\$(.*?)\$/g, (_, t) => inline(t));
  return s;
}

// Normalize a string for answer comparison (canonical form)
function norm(s) {
  let t = String(s).toLowerCase()
    .replace(/\s+/g, '')
    .replace(/\\sqrt\{([^{}]+)\}/g, 'sqrt($1)')
    .replace(/√/g, 'sqrt')
    .replace(/∛/g, 'cbrt')
    .replace(/\\frac\{([^{}]+)\}\{([^{}]+)\}/g, '($1)/($2)')
    .replace(/\\frac([0-9a-zA-Z])([0-9a-zA-Z])/g, '$1/$2')
    .replace(/\\frac([0-9a-zA-Z])\{([^{}]+)\}/g, '$1/($2)')
    .replace(/\\frac\{([^{}]+)\}([0-9a-zA-Z])/g, '($1)/$2')
    .replace(/\\cdot/g, '*')
    .replace(/×/g, '*')
    .replace(/÷/g, '/')
    .replace(/π/g, 'pi')
    .replace(/≤/g, '<=')
    .replace(/≥/g, '>=')
    .replace(/[−–]/g, '-')
    .replace(/[⁰¹²³⁴⁵⁶⁷⁸⁹]/g, m => '^' + '⁰¹²³⁴⁵⁶⁷⁸⁹'.indexOf(m))
    .replace(/\\/g, '')
    .replace(/[{}\\]/g, '')
    .replace(/sqrt\(([0-9a-z]+)\)/g, 'sqrt$1')
    .replace(/cbrt\(([0-9a-z]+)\)/g, 'cbrt$1');
  // Strip parens from (A)/(B) pattern produced by fraction conversion
  t = t.replace(/^\(([^()]+)\)\/\(([^()]+)\)$/, '$1/$2');
  // Strip parens from A/(B) and (A)/B patterns
  t = t.replace(/^([^()]+)\/\(([^()]+)\)$/, '$1/$2');
  t = t.replace(/^\(([^()]+)\)\/([^()]+)$/, '$1/$2');
  // strip one redundant balanced outer paren pair: ((3+√5)/2,...) -> (3+√5)/2,...
  const m = t.match(/^\((.*)\)$/);
  if (m) {
    let d = 0, ok = true;
    for (let k = 0; k < m[1].length; k++) {
      const c = m[1][k];
      if (c === '(') d++;
      else if (c === ')') { d--; if (d < 0) { ok = false; break; } }
    }
    if (ok && d === 0) t = m[1];
  }
  return t;
}

// Safe numeric evaluator: + - * / ^ ( ) decimals, pi, e, sqrt, cbrt,
// implicit multiplication (2sqrt3, 3pi, 2(3), (1/2)(1/3)).
// Returns a number, or null if the string is not a valid arithmetic expression.
function parseNum(str) {
  const s = str;
  let i = 0;
  function bad() { throw new Error('bad'); }
  function peek() { return s[i]; }
  function skip() { while (i < s.length && s[i] === ' ') i++; }
  function num() {
    skip();
    let j = i;
    while (j < s.length && /[0-9.]/.test(s[j])) j++;
    if (j === i) bad();
    const v = parseFloat(s.slice(i, j));
    if (isNaN(v)) bad();
    i = j;
    return v;
  }
  function atom() {
    skip();
    if (peek() === '(') {
      i++;
      const v = expr();
      skip();
      if (peek() !== ')') bad();
      i++;
      return v;
    }
    if (s.startsWith('pi', i)) { i += 2; return Math.PI; }
    if (s[i] === 'e' && !/[a-z0-9]/.test(s[i + 1] || '')) { i++; return Math.E; }
    if (s.startsWith('sqrt', i)) {
      i += 4;
      if (peek() === '(') {
        i++;
        const v = expr();
        skip();
        if (peek() !== ')') bad();
        i++;
        return Math.sqrt(v);
      }
      return Math.sqrt(num());
    }
    if (s.startsWith('cbrt', i)) {
      i += 4;
      if (peek() === '(') {
        i++;
        const v = expr();
        skip();
        if (peek() !== ')') bad();
        i++;
        return Math.cbrt(v);
      }
      return Math.cbrt(num());
    }
    return num();
  }
  function postfix() {
    const v = atom();
    skip();
    if (peek() === '^') {
      i++;
      return Math.pow(v, unary());
    }
    return v;
  }
  function unary() {
    skip();
    if (peek() === '-') { i++; return -unary(); }
    if (peek() === '+') { i++; return unary(); }
    return postfix();
  }
  function term() {
    let v = unary();
    for (;;) {
      skip();
      const c = peek();
      if (c === '*') { i++; v *= unary(); }
      else if (c === '/') { i++; v /= unary(); }
      else if (c === undefined || c === ')' || c === '^') break;
      else if (/[0-9(]/.test(c) || s.startsWith('pi', i) || s.startsWith('sqrt', i) || s.startsWith('cbrt', i) || (c === 'e' && !/[a-z0-9]/.test(s[i + 1] || ''))) {
        v *= unary(); // implicit multiplication
      } else break;
    }
    return v;
  }
  function expr() {
    let v = term();
    for (;;) {
      skip();
      const c = peek();
      if (c === '+') { i++; v += term(); }
      else if (c === '-') { i++; v -= term(); }
      else break;
    }
    return v;
  }
  try {
    const v = expr();
    skip();
    return i === s.length ? v : null;
  } catch (e) { return null; }
}

function matchAns(userAns, storedAns) {
  const u = norm(userAns);
  // Fallback variant for caretless powers ("s2-2p" -> "s^2-2p", "ps2" -> "ps^2").
  // sqrt/cbrt names are shielded with placeholders first so "sqrt5"/"cbrt3"
  // are never rewritten. Unicode superscripts (s²) are already canonicalized
  // to s^2 inside norm().
  const u2 = u.replace(/sqrt/g, '\u0001').replace(/cbrt/g, '\u0002')
              .replace(/([a-z])(\d)/g, '$1^$2')
              .replace(/\u0001/g, 'sqrt').replace(/\u0002/g, 'cbrt');
  const alts = storedAns.split('|');
  for (let a of alts) {
    const n = norm(a);
    if (u === n || u2 === n) return true;
    // Numeric equivalence: accept any mathematically-equal form (fractions,
    // radicals, pi, decimals, exponents, implicit multiplication). Tolerance
    // scales with how precisely the user typed a decimal (2dp => ±0.005).
    const uv = parseNum(u), av = parseNum(n);
    if (uv !== null && av !== null) {
      const dot = u.lastIndexOf('.');
      const dp = dot === -1 ? 0 : u.length - dot - 1;
      const tol = dp >= 1 ? Math.max(1e-9, Math.pow(10, -dp)) : 1e-9;
      if (Math.abs(uv - av) <= tol) return true;
    }
  }
  return false;
}

// State
let cur = "home";
let sols = JSON.parse(localStorage.getItem("msol") || "{}");
let openSols = {};
let hintStates = {};
let userSolutions = JSON.parse(localStorage.getItem("msolutions") || "{}");
let checkStates = JSON.parse(localStorage.getItem("mcheck") || "{}");

// ===== Auth state ====
let authToken = localStorage.getItem("math_token") || "";
let authUser = localStorage.getItem("math_user") || "";

async function apiFetch(url, method, body) {
  const opts = { method, headers: { "Content-Type": "application/json" } };
  if (authToken) opts.headers["Authorization"] = "Bearer " + authToken;
  if (body) opts.body = JSON.stringify(body);
  const r = await fetch(url, opts);
  if (r.status === 401) {
    authToken = "";
    authUser = "";
    localStorage.removeItem("math_token");
    localStorage.removeItem("math_user");
    render();
    return null;
  }
  return r.json();
}

async function login(username, password) {
  const r = await fetch(API_BASE + "/api/login", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ username, password }),
  });
  if (!r.ok) return false;
  const data = await r.json();
  if (data.ok) {
    authToken = data.token;
    authUser = data.username;
    localStorage.setItem("math_token", data.token);
    localStorage.setItem("math_user", data.username);
    render();
    return true;
  }
  return false;
}

async function register(username, password) {
  const r = await fetch(API_BASE + "/api/register", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ username, password }),
  });
  if (!r.ok) {
    const j = await r.json().catch(() => ({ error: "Registration failed" }));
    return j.error || "Registration failed";
  }
  return null;
}

async function logout() {
  await fetch(API_BASE + "/api/logout", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ token: authToken }) });
  authToken = "";
  authUser = "";
  localStorage.removeItem("math_token");
  localStorage.removeItem("math_user");
  render();
}

async function doLogin() {
  const u = document.getElementById('login-user').value;
  const p = document.getElementById('login-pass').value;
  const ok = await login(u, p);
  if (ok) {
    closeAuthModal();
    render();
  } else {
    document.getElementById('login-err').textContent = 'Invalid username or password';
  }
}

async function doRegister() {
  const u = document.getElementById('reg-user').value;
  const p = document.getElementById('reg-pass').value;
  const p2 = document.getElementById('reg-pass2').value;
  if (!u || !p || !p2) { document.getElementById('reg-err').textContent = 'Fill all fields'; return; }
  if (p !== p2) { document.getElementById('reg-err').textContent = 'Passwords do not match'; return; }
  const err = await register(u, p);
  if (err) {
    document.getElementById('reg-err').textContent = err;
  } else {
    closeAuthModal();
    showLogin();
  }
}

function showLogin() {
  document.getElementById('auth-modal').style.display = 'flex';
  document.getElementById('auth-modal-register').style.display = 'none';
}
function showRegister() {
  document.getElementById('auth-modal').style.display = 'none';
  document.getElementById('auth-modal-register').style.display = 'flex';
}

async function apiLoad() {
  const r = await fetch(API_BASE + "/api/load", {
    headers: authToken ? { "Authorization": "Bearer " + authToken } : {},
  });
  if (!r.ok) return { sols: {}, checkStates: {} };
  return r.json();
}

async function apiSave(data) {
  const r = await fetch(API_BASE + "/api/save", {
    method: "POST",
    headers: { "Content-Type": "application/json", "Authorization": authToken ? "Bearer " + authToken : "" },
    body: JSON.stringify(data),
  });
  return r.ok;
}
let userAns = JSON.parse(localStorage.getItem("mans") || "{}");
let userLeanAns = JSON.parse(localStorage.getItem("mlans") || "{}");
let userLeanVerified = JSON.parse(localStorage.getItem("mlv") || "{}");
function saveUserLeanAns(sid, pid, text) {
  userLeanAns[key(sid, pid)] = text;
  try { localStorage.setItem("mlans", JSON.stringify(userLeanAns)); } catch (e) {}
}
function saveUserLeanVerified(sid, pid, verified) {
  userLeanVerified[key(sid, pid)] = verified;
  try { localStorage.setItem("mlv", JSON.stringify(userLeanVerified)); } catch (e) {}
}
function saveUserAns() { try { localStorage.setItem("mans", JSON.stringify(userAns)); } catch (e) {} }

// ===== Motivation system =====
const BADGES = [
  { id: "first", name: "First Blood", desc: "Solve your first problem", icon: "\u2726", test: () => mot.totalSolved >= 1 },
  { id: "ten", name: "Getting Started", desc: "Solve 10 problems", icon: "\u2605", test: () => mot.totalSolved >= 10 },
  { id: "fifty", name: "Half Century", desc: "Solve 50 problems", icon: "\u2605", test: () => mot.totalSolved >= 50 },
  { id: "hundred", name: "Century", desc: "Solve 100 problems", icon: "\u2605", test: () => mot.totalSolved >= 100 },
  { id: "twofifty", name: "Marathoner", desc: "Solve 250 problems", icon: "\u2605", test: () => mot.totalSolved >= 250 },
  { id: "day5", name: "Daily Grind", desc: "Solve 5 problems in one day", icon: "\u25C6", test: () => (mot.bestDay || 0) >= 5 },
  { id: "day20", name: "Machine", desc: "Solve 20 problems in one day", icon: "\u25C6", test: () => (mot.bestDay || 0) >= 20 },
  { id: "streak3", name: "On Fire", desc: "Keep a 3-day streak", icon: "\u25B2", test: () => (mot.bestStreak || 0) >= 3 },
  { id: "streak7", name: "Unstoppable", desc: "Keep a 7-day streak", icon: "\u25B2", test: () => (mot.bestStreak || 0) >= 7 },
  { id: "streak14", name: "Disciplined", desc: "Keep a 14-day streak", icon: "\u25B2", test: () => (mot.bestStreak || 0) >= 14 },
  { id: "streak30", name: "Legendary", desc: "Keep a 30-day streak", icon: "\u25B2", test: () => (mot.bestStreak || 0) >= 30 },
  { id: "perfect", name: "Perfectionist", desc: "Complete every problem in a practice set", icon: "\u272A", test: () => SECTIONS.some(s => s.type === "prac" && s.levels.every(l => l.probs.every(p => sols[s.id + "-" + p[0]]))) },
  { id: "level5", name: "Rising Star", desc: "Reach level 5", icon: "\u2729", test: () => levelInfo(mot.xp).level >= 5 },
  { id: "level10", name: "Expert", desc: "Reach level 10", icon: "\u2729", test: () => levelInfo(mot.xp).level >= 10 },
  { id: "level20", name: "Master", desc: "Reach level 20", icon: "\u2729", test: () => levelInfo(mot.xp).level >= 20 }
];
const DEFAULT_MOT = { xp: 0, lastSolvedDay: "", streak: 0, bestStreak: 0, bestDay: 0, todaySolved: 0, totalSolved: 0, goal: 5, badges: [], byDay: {} };
let mot = Object.assign({}, DEFAULT_MOT, JSON.parse(localStorage.getItem("mmot") || "{}"));

function dayStr(d) { return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0"); }
function todayStr() { return dayStr(new Date()); }
function levelInfo(xp) {
  let level = 1, rem = xp;
  while (rem >= 100 * level) { rem -= 100 * level; level++; }
  return { level: level, cur: rem, next: 100 * level };
}
function xpFor(levelIndex) { return 10 + 5 * levelIndex; }
function saveMot() { localStorage.setItem("mmot", JSON.stringify(mot)); }
function refreshDay() {
  const t = todayStr();
  if (mot.lastSolvedDay && mot.lastSolvedDay !== t) {
    const y = new Date(); y.setDate(y.getDate() - 1);
    if (mot.lastSolvedDay !== dayStr(y)) mot.streak = 0;
  }
  if (mot.lastSolvedDay !== t) mot.todaySolved = 0;
}
function recordSolve() {
  const t = todayStr();
  if (mot.lastSolvedDay !== t) {
    const y = new Date(); y.setDate(y.getDate() - 1);
    mot.streak = (mot.lastSolvedDay === dayStr(y)) ? mot.streak + 1 : 1;
    mot.lastSolvedDay = t;
    mot.todaySolved = 0;
  }
  mot.todaySolved++;
  mot.totalSolved++;
  mot.byDay[t] = (mot.byDay[t] || 0) + 1;
  if (mot.streak > mot.bestStreak) mot.bestStreak = mot.streak;
  if (mot.todaySolved > mot.bestDay) mot.bestDay = mot.todaySolved;
  saveMot();
}
function awardCorrect(sid, pid, sec) {
  const before = levelInfo(mot.xp);
  const li = sec.levels.findIndex(l => l.probs.some(p => p[0] === pid));
  const gain = xpFor(li);
  recordSolve();
  mot.xp += gain;
  saveMot();
  const after = levelInfo(mot.xp);
  if (after.level > before.level) {
    burstConfetti();
    toast("Level " + after.level + " reached!", "level");
  } else {
    toast("+" + gain + " XP", "xp");
  }
  maybeBadges(true);
}
function maybeBadges(announce) {
  const earned = BADGES.filter(b => mot.badges.indexOf(b.id) === -1 && b.test());
  if (earned.length) {
    earned.forEach(b => mot.badges.push(b.id));
    saveMot();
    if (announce) {
      burstConfetti();
      earned.forEach(b => toast("Badge unlocked: " + b.name, "badge"));
    }
  }
  return earned;
}

// UI: toasts, confetti, badge modal, motivation bar
function ensureShell() {
  if (!document.getElementById("toast-wrap")) { const w = document.createElement("div"); w.id = "toast-wrap"; document.body.appendChild(w); }
  if (!document.getElementById("badge-modal")) { const m = document.createElement("div"); m.id = "badge-modal"; document.body.appendChild(m); }
}
function toast(msg, kind) {
  ensureShell();
  const t = document.createElement("div");
  t.className = "toast " + (kind || "");
  t.textContent = msg;
  document.getElementById("toast-wrap").appendChild(t);
  setTimeout(() => { t.classList.add("out"); setTimeout(() => t.remove(), 320); }, 2200);
}
function burstConfetti() {
  let cv = document.getElementById("confetti-canvas");
  if (!cv) { cv = document.createElement("canvas"); cv.id = "confetti-canvas"; document.body.appendChild(cv); }
  const ctx = cv.getContext("2d");
  cv.width = window.innerWidth; cv.height = window.innerHeight;
  const colors = ["#4361ee", "#2d9f5e", "#f9a825", "#e74c3c", "#8e44ad", "#16a085"];
  const parts = [];
  for (let i = 0; i < 140; i++) {
    parts.push({
      x: Math.random() * cv.width, y: -20 - Math.random() * cv.height * 0.5,
      vx: (Math.random() - 0.5) * 3, vy: 2 + Math.random() * 4,
      w: 6 + Math.random() * 6, h: 8 + Math.random() * 8,
      r: Math.random() * Math.PI, vr: (Math.random() - 0.5) * 0.3,
      c: colors[i % colors.length]
    });
  }
  let frame = 0;
  function step() {
    ctx.clearRect(0, 0, cv.width, cv.height);
    parts.forEach(p => {
      p.x += p.vx; p.y += p.vy; p.vy += 0.05; p.r += p.vr;
      ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.r);
      ctx.fillStyle = p.c; ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
      ctx.restore();
    });
    frame++;
    if (frame < 160 && parts.some(p => p.y < cv.height + 40)) requestAnimationFrame(step);
    else { ctx.clearRect(0, 0, cv.width, cv.height); cv.remove(); }
  }
  step();
}

const ICONS = {
  star: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2l2.9 6.3 6.9.7-5.2 4.6 1.5 6.8-6.1-3.6-6.1 3.6 1.5-6.8L2.2 9l6.9-.7z"/></svg>',
  flame: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2C13 6 9.5 7.5 9.5 11a2.5 2.5 0 0 0 5 0c0-1.2-.5-2.2-1.1-3.2.6 1 2.4 1.9 3.6 1.2 1 2 2.5 4.5 2.5 8a7 7 0 0 1-14 0c0-5 4-7.5 7-15z"/></svg>',
  target: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1.6" fill="currentColor" stroke="none"/></svg>',
  trophy: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M5 3h14v2h3v3c0 2.8-1.7 5-4.3 5.7A7 7 0 0 1 13 16.9V19h4v2H7v-2h4v-2.1a7 7 0 0 1-4.7-3.2C3.7 13 2 10.8 2 8V5h3zm0 2v3c0 1.5.8 2.6 2 3.2V5zm14 0v3c0 1.5-.8 2.6-2 3.2V5z"/></svg>'
};

function motBar() {
  refreshDay();
  const li = levelInfo(mot.xp);
  const pct = Math.min(100, Math.round(li.cur / li.next * 100));
  const gpct = Math.min(100, Math.round(mot.todaySolved / mot.goal * 100));
  const ringC = 2 * Math.PI * 16;
  return '<div class="mot-bar">'
    + '<div class="mot-seg mot-level" title="' + li.cur + '/' + li.next + ' XP to level ' + (li.level + 1) + '">'
    + '<span class="mot-icon mot-icon-gold">' + ICONS.star + '</span>'
    + '<div class="mot-level-meta"><span class="mot-level-num">Level ' + li.level + '</span>'
    + '<div class="mot-xpbar"><div class="mot-xpfill" style="width:' + pct + '%"></div></div></div></div>'
    + '<div class="mot-sep"></div>'
    + '<div class="mot-seg mot-streak" title="' + mot.streak + '-day streak (best ' + mot.bestStreak + ')">'
    + '<span class="mot-icon mot-icon-fire">' + ICONS.flame + '</span>'
    + '<div class="mot-level-meta"><span class="mot-stat">' + mot.streak + '</span><span class="mot-stat-label">day streak</span></div></div>'
    + '<div class="mot-sep"></div>'
    + '<div class="mot-seg mot-goal" onclick="cycleGoal()" title="Daily goal: ' + mot.goal + ' — click to change">'
    + '<span class="mot-goal-ring"><svg viewBox="0 0 40 40"><circle cx="20" cy="20" r="16" fill="none" stroke="#e0e0e0" stroke-width="4"/><circle cx="20" cy="20" r="16" fill="none" stroke="var(--green)" stroke-width="4" stroke-linecap="round" stroke-dasharray="' + ringC + '" stroke-dashoffset="' + (ringC * (1 - gpct / 100)) + '" transform="rotate(-90 20 20)"/></svg>'
    + '<span class="mot-ring-label">' + mot.todaySolved + '/' + mot.goal + '</span></span>'
    + '<div class="mot-level-meta"><span class="mot-stat-label">today</span></div></div>'
    + '<div class="mot-sep"></div>'
    + '<div class="mot-seg mot-badges" onclick="openBadges()" title="Achievements">'
    + '<span class="mot-icon mot-icon-trophy">' + ICONS.trophy + '</span>'
    + '<div class="mot-level-meta"><span class="mot-stat">' + mot.badges.length + '</span><span class="mot-stat-label">badges</span></div></div>'
    + '</div>';
}

function openBadges() {
  ensureShell();
  const m = document.getElementById("badge-modal");
  let html = '<div class="badge-modal-card">';
  html += '<div class="badge-modal-head"><h3>Achievements</h3><button class="btn" onclick="closeBadges()">&#10005;</button></div>';
  html += '<div class="badge-grid">';
  BADGES.forEach(b => {
    const earned = mot.badges.indexOf(b.id) !== -1;
    html += '<div class="badge-card' + (earned ? ' earned' : '') + '">';
    html += '<div class="badge-icon">' + b.icon + '</div>';
    html += '<div class="badge-name">' + b.name + '</div>';
    html += '<div class="badge-desc">' + b.desc + '</div>';
    html += '<div class="badge-state">' + (earned ? 'Unlocked' : 'Locked') + '</div>';
    html += '</div>';
  });
  html += '</div>';
  const days = [];
  for (let i = 6; i >= 0; i--) { const d = new Date(); d.setDate(d.getDate() - i); days.push(dayStr(d)); }
  const max = Math.max(1, ...days.map(d => mot.byDay[d] || 0));
  html += '<div class="week-title">Last 7 days</div><div class="week-bars">';
  days.forEach(d => {
    const c = mot.byDay[d] || 0;
    html += '<div class="week-col"><div class="week-bar" style="height:' + (c / max * 48 + 4) + 'px" title="' + d + ': ' + c + ' solved"></div><div class="week-day">' + d.slice(8) + '</div></div>';
  });
  html += '</div>';
  html += '<div class="badge-stats">'
    + '<span>' + mot.totalSolved + ' problems solved</span>'
    + '<span>Best streak: ' + mot.bestStreak + '</span>'
    + '<span>Best day: ' + mot.bestDay + '</span>'
    + '<span>' + mot.xp + ' XP total</span></div>';
  html += '</div>';
  m.innerHTML = html;
  m.style.display = 'flex';
  m.onclick = function(e) { if (e.target === m) closeBadges(); };
}
function closeBadges() { document.getElementById("badge-modal").style.display = 'none'; }
function cycleGoal() {
  const g = [3, 5, 10, 20];
  const i = g.indexOf(mot.goal);
  mot.goal = g[(i + 1) % g.length];
  saveMot();
  render();
}

const API_BASE = '/math';

// Try to load progress from server
async function syncLoad() {
  try {
    const r = await fetch(API_BASE + '/api/load', { signal: AbortSignal.timeout(5000) });
    if (!r.ok) return;
    const data = await r.json();
    if (data.sols) { sols = Object.assign({}, data.sols, sols); localStorage.setItem("msol", JSON.stringify(sols)); }
    if (data.checkStates) { checkStates = Object.assign({}, data.checkStates, checkStates); localStorage.setItem("mcheck", JSON.stringify(checkStates)); }
    if (data.userSolutions) { userSolutions = Object.assign({}, data.userSolutions, userSolutions); localStorage.setItem("msolutions", JSON.stringify(userSolutions)); }
    if (data.mot) {
      const srv = Object.assign({}, DEFAULT_MOT, data.mot);
      const loc = Object.assign({}, DEFAULT_MOT, mot);
      const numKeys = ['xp','streak','bestStreak','bestDay','todaySolved','totalSolved'];
      for (const k of numKeys) loc[k] = Math.max(loc[k] || 0, srv[k] || 0);
      loc.byDay = Object.assign({}, srv.byDay, loc.byDay);
      mot = loc;
      localStorage.setItem("mmot", JSON.stringify(mot));
    }
    refreshDay();
    maybeBadges(false);
    render();
    syncSave(); // push merged union back so both origins stay in sync
  } catch(e) { /* server not available, use local */ }
}

// Save progress to server
function syncSave() {
  const data = JSON.stringify({ sols, checkStates, userSolutions, mot });
  fetch(API_BASE + '/api/save', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: data, signal: AbortSignal.timeout(5000) }).catch(() => {});
}

function key(s, p) { return s + "-" + p; }
function done(s, p) { return !!sols[key(s, p)]; }

function toggle(s, p) {
  const k = key(s, p);
  sols[k] = !sols[k];
  localStorage.setItem("msol", JSON.stringify(sols));
  if (sols[k]) maybeBadges(true);
  syncSave();
  render();
}

function checkAns(sid, pid, ansStr) {
  const k = key(sid, pid);
  const sec = SECTIONS.find(s => s.id === sid);
  for (const l of sec.levels) {
    for (const p of l.probs) {
      if (p[0] === pid) {
        // Use CAS-enhanced matching for algebraic equivalence
        const correct = (window.CAS && window.CAS.matchWithCAS) 
          ? window.CAS.matchWithCAS(ansStr, p[3])
          : matchAns(ansStr, p[3]);
        checkStates[k] = correct ? "correct" : "wrong";
        if (correct) {
          const first = !sols[k];
          sols[k] = true;
          localStorage.setItem("msol", JSON.stringify(sols));
          if (first) awardCorrect(sid, pid, sec);
        }
        localStorage.setItem("mcheck", JSON.stringify(checkStates));
        syncSave();
        render();
        return;
      }
    }
  }
}

// ===== Lean proof verification =====
async function verifyLean(sid, pid) {
  const solKey = key(sid, pid);
  const ta = document.getElementById('lean-ta-' + solKey);
  const status = document.getElementById('lean-status-' + solKey);
  const errDiv = document.getElementById('lean-errors-' + solKey);
  const okDiv = document.getElementById('lean-success-' + solKey);
  const code = (ta && ta.value) || '';
  if (!code.trim()) {
    status.textContent = 'Enter Lean code first.';
    return;
  }
  saveUserLeanAns(sid, pid, code);
  status.textContent = 'Verifying with Lean...';
  status.style.color = 'var(--blue)';
  errDiv.style.display = 'none';
  okDiv.style.display = 'none';
  try {
    const resp = await fetch(API_BASE + '/api/verify-proof', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ proof: code }),
    });
    const data = await resp.json();
    if (data.success) {
      if (data.hasSorries) {
        status.textContent = 'Compiles, but contains `sorry` (incomplete proof).';
        status.style.color = 'var(--gold)';
        saveUserLeanVerified(sid, pid, 'sorry');
      } else {
        status.textContent = '&#10003; Verified — proof is complete and correct!';
        status.style.color = 'var(--green)';
        saveUserLeanVerified(sid, pid, 'verified');
      }
      okDiv.innerHTML = '<strong>Lean says:</strong> ' + (data.output || 'No output.').replace(/\n/g, '<br>');
      okDiv.style.display = 'block';
    } else {
      status.textContent = data.errors.length + ' error(s) found.';
      status.style.color = 'var(--red)';
      errDiv.innerHTML = '<strong>Lean error(s):</strong><br>' + data.errors.map(e => 'Line ' + e.line + ': ' + e.message).join('<br>') + '<br><br><details>' + (data.output || '').replace(/\n/g, '<br>') + '</details>';
      errDiv.style.display = 'block';
      saveUserLeanVerified(sid, pid, 'error');
    }
  } catch (e) {
    status.textContent = 'Verification failed — is the server reachable?';
    status.style.color = 'var(--red)';
    errDiv.innerHTML = '<strong>Error:</strong> ' + (e.message || 'Unknown error');
    errDiv.style.display = 'block';
    saveUserLeanVerified(sid, pid, 'error');
  }
}

function insertLeanTemplate(solKey) {
  const ta = document.getElementById('lean-ta-' + solKey);
  if (!ta) return;
  const template = 'import Olympiad\n\ntheorem my_proof : True := by\n  sorry\n';
  if (!ta.value.trim()) {
    ta.value = template;
    ta.dispatchEvent(new Event('input'));
  }
}

function render() {
  deriveTopicProgress(); // fresh roadmap statuses for sidebar group counts + main
  // Sidebar
  let side = '<div class="sidebar-header"><div class="titles"><h1>Math Olympiad</h1><p>Study App</p></div><button class="theme-btn" onclick="toggleCompact()" title="Toggle compact mode">&#10530;</button><button class="theme-btn" id="theme-btn" onclick="toggleTheme()" title="Toggle light/dark theme">' + (document.documentElement.getAttribute("data-theme") === "midnight" ? "&#9728;&#65039;" : "&#127769;") + '</button></div>';
  side += '<div class="sidebar-actions"><button class="btn export-btn" onclick="exportProgress()">Export</button><button class="btn import-btn" onclick="document.getElementById(\'importFile\').click()">Import</button><input type="file" id="importFile" accept=".json" style="display:none" onchange="importProgress(this)"></div>';
  const curSec = SECTIONS.find(s => s.id === cur);
  if (curSec) side += '<div class="mobile-cur">Now: ' + curSec.title.replace(/ — (Lesson|Practice)$/i, "") + '</div>';
  let lastGroup = "";
  let i = 0;
  while (i < SECTIONS.length) {
    const sec = SECTIONS[i];
    if (sec.group === undefined || sec.group !== lastGroup) {
      if (lastGroup) side += '</div></div></div>';
      const gname = sec.group || 'Uncategorized';
      const collapsed = isGroupCollapsed(gname);
      let gd = 0, gt = 0;
      SECTIONS.forEach(sx => {
        if (sx.group !== gname) return;
        if (sx.type === "prac") sx.levels.forEach(l => l.probs.forEach(p => { gt++; if (done(sx.id, p[0])) gd++; }));
        else if (sx.type === "topics") sx.topics.forEach(c => c.items.forEach(it => { gt++; if (it.status === "done") gd++; }));
      });
      side += '<div class="nav-group' + (collapsed ? ' collapsed' : '') + '">';
      side += '<button class="nav-label" onclick="toggleGroup(\'' + gname + '\')"><span class="nav-label-icon">' + (GRP_ICONS[gname] || "\u2022") + '</span><span class="nav-label-text">' + gname + '</span><span class="nav-label-count">' + gd + '/' + gt + '</span><span class="nav-chev">&#9662;</span></button>';
      side += '<div class="nav-body"><div class="nav-inner">';
      lastGroup = gname;
    }
    // Pair a lesson with the practice section that follows it.
    const next = SECTIONS[i + 1];
    if (sec.type === "lesson" && next && next.type === "prac") {
      const ltitle = sec.title.replace(/ — Lesson$/i, "");
      side += '<div class="nav-item' + (cur === sec.id ? " active" : "") + '" onclick="go(\'' + sec.id + '\')"><span class="nav-ico ico-book">\uD83D\uDCD6</span>' + ltitle + '</div>';
      let t = 0, d = 0;
      next.levels.forEach(l => l.probs.forEach(p => { t++; if (done(next.id, p[0])) d++; }));
      const pcls = d === t && t > 0 ? " done" : "";
      side += '<div class="nav-item sub' + (cur === next.id ? " active" : "") + '" onclick="go(\'' + next.id + '\')"><span class="nav-ico ico-pen">\u270F\uFE0F</span>Practice <span class="count' + pcls + '">' + d + '/' + t + '</span></div>';
      i += 2;
      continue;
    }
    // Standalone AIME practice sections get their own sublabel.
    if (sec.type === "prac" && sec.id.indexOf("aime-") === 0) {
      side += '<div class="nav-sublabel">AIME</div>';
    }
    let ptitle = sec.title;
    if (sec.type === "prac") ptitle = sec.title.replace(/ — Practice$/i, "");
    side += '<div class="nav-item' + (cur === sec.id ? " active" : "") + '" onclick="go(\'' + sec.id + '\')">';
    if (sec.type === "lesson") side += '<span class="nav-ico ico-book">\uD83D\uDCD6</span>';
    else if (sec.type === "prac") side += '<span class="nav-ico ico-pen">\u270F\uFE0F</span>';
    else if (sec.type === "topics") side += '<span class="nav-ico">\uD83D\uDDFA\uFE0F</span>';
    else if (sec.type === "mock" || sec.type === "mockamc") side += '<span class="nav-ico ico-pen">\u23F1\uFE0F</span>';
    else if (sec.type === "chat") side += '<span class="nav-ico">\uD83D\uDCAC</span>';
    else if (sec.type === "lean-proof") side += '<span class="nav-ico">\uD83D\uDD27</span>';
    else if (sec.type === "home") side += '<span class="nav-ico">\uD83C\uDFE0</span>';
    else if (sec.type === "lean-proof") side += '<span class="nav-ico">\uD83D\uDD27</span>';
    side += ptitle;
    if (sec.type === "prac") {
      let t = 0, d = 0;
      sec.levels.forEach(l => l.probs.forEach(p => { t++; if (done(sec.id, p[0])) d++; }));
      const pcls = d === t && t > 0 ? " done" : "";
      side += ' <span class="count' + pcls + '">' + d + '/' + t + '</span>';
    }
    side += '</div>';
    i += 1;
  }
  side += '</div></div></div>';
  document.getElementById("sidebar").innerHTML = side;

  // Topbar: active link + progress
  const TOPBAR_PARENT = {
    // Algebra hub children
    'sym-practice': 'alg', 'aime-sym': 'alg', 'ineq-practice': 'alg', 'aime-ineq': 'alg', 'ineq2-practice': 'alg',
    'seq-practice': 'alg', 'fe-practice': 'alg', 'fe2-practice': 'alg', 'log-practice': 'alg', 'cx-practice': 'alg',
    'intp-practice': 'alg', 'poly-practice': 'alg', 'vieta-practice': 'alg', 'aime-vieta': 'alg',
    'algebra-level-1': 'alg', 'algebra-level-2': 'alg', 'algebra-level-3': 'alg', 'algebra-level-4': 'alg', 'algebra-level-5': 'alg',
    // Geometry hub children
    'geo1-practice': 'geo', 'geo2-practice': 'geo', 'geo3-practice': 'geo', 'geo4-practice': 'geo', 'geo5-practice': 'geo',
    'geo6-prac': 'geo', 'geo7-prac': 'geo', 'geo8-prac': 'geo', 'geo9-prac': 'geo', 'coord-practice': 'geo',
    'lemma-practice': 'geo', 'geo3d-practice': 'geo', 'geometry-level-1': 'geo', 'geometry-level-2': 'geo',
    'geometry-level-3': 'geo', 'geometry-level-4': 'geo', 'geometry-level-5': 'geo',
    // NT hub children
    'nt1-practice': 'nt', 'nt2-practice': 'nt', 'nt3-practice': 'nt', 'nt4-practice': 'nt', 'nt5-practice': 'nt',
    'nt6-practice': 'nt', 'nt7-practice': 'nt', 'nt8-practice': 'nt', 'order-practice': 'nt', 'aime-nt': 'nt',
    'number-theory-level-1': 'nt', 'number-theory-level-2': 'nt', 'number-theory-level-3': 'nt', 'number-theory-level-4': 'nt', 'number-theory-level-5': 'nt',
    // Comb hub children
    'comb1-practice': 'comb', 'comb2-practice': 'comb', 'comb3-practice': 'comb', 'comb4-practice': 'comb', 'comb5-practice': 'comb', 'comb6-practice': 'comb',
    'counting-and-probability-level-1': 'comb', 'counting-and-probability-level-2': 'comb', 'counting-and-probability-level-3': 'comb', 'counting-and-probability-level-4': 'comb', 'counting-and-probability-level-5': 'comb',
  };
  const nav = document.getElementById('topbar-nav');
  if (nav) {
    const activeSection = TOPBAR_PARENT[cur] || cur;
    nav.querySelectorAll('.topbar-link').forEach(a => {
      a.classList.toggle('active', a.dataset.section === activeSection);
    });
  }
  const prog = document.getElementById('topbar-progress');
  if (prog) {
    const sec = SECTIONS.find(s => s.id === cur);
    if (sec && sec.type === 'prac') {
      let dn = 0, total = 0;
      sec.levels.forEach(l => l.probs.forEach(p => { total++; if (done(sec.id, p[0])) dn++; }));
      prog.textContent = dn + '/' + total;
    } else if (sec && sec.type === 'topics') {
      let dn = 0, total = 0;
      sec.topics.forEach(c => c.items.forEach(it => { total++; if (it.status === 'done') dn++; }));
      prog.textContent = dn + '/' + total;
    } else {
      prog.textContent = '';
    }
  }


  const sec = SECTIONS.find(s => s.id === cur);
  const main = document.getElementById("main");
  if (!sec) {
    console.error('SECTION not found:', cur, 'Available sections:', SECTIONS.map(s => s.id));
    if (cur !== 'home') {
      cur = 'home';
      render();
      return;
    }
    main.innerHTML = '<h2>Error</h2><p>SECTIONS data not loaded properly. Please refresh the page.</p>';
    return;
  }
  if (sec.type === "lesson") renderLesson(main, sec);
  else if (sec.type === "topics") renderTopics(main, sec);
  else if (sec.type === "mock") renderMock(main, sec);
  else if (sec.type === "mockamc") renderMockAMC(main, sec);
  else if (sec.type === "chat") renderChat(main, sec);
  else if (sec.type === "lean-proof") renderSRS(main, sec);
  else if (sec.type === "home") renderHome(main, sec);
  else if (sec.type === "hub") renderHub(main, sec);
  else renderPrac(main, sec);
  main.innerHTML = motBar() + main.innerHTML;
  updateThemeBtn();
  renderAuthBar();
}

function renderHub(main, sec) {
  let html = '<h2>' + sec.title + ' Hub</h2><p class="subtitle">' + (sec.sub || '') + '</p>';
  html += '<div class="hub-grid">';
  sec.hub.forEach(id => {
    const sx = SECTIONS.find(s => s.id === id);
    if (!sx) return;
    let total = 0, doneN = 0;
    if (sx.type === 'prac') { sx.levels.forEach(l => l.probs.forEach(p => { total++; if (done(sx.id, p[0])) doneN++; })); }
    else if (sx.type === 'topics') { sx.topics.forEach(c => c.items.forEach(it => { total++; if (it.status === 'done') doneN++; })); }
    const pct = total ? Math.round(doneN/total*100) : 0;
    html += '<button class="hub-card" onclick="go(\'' + sx.id + '\')">';
    html += '<div class="hub-card-t">' + sx.title + '</div>';
    html += '<div class="hub-card-sub">' + (sx.sub || '') + '</div>';
    html += '<div class="hub-card-prog"><div class="hub-card-fill" style="width:' + pct + '%"></div></div>';
    html += '<div class="hub-card-meta">' + doneN + '/' + total + ' done</div>';
    html += '</button>';
  });
  html += '</div>';
  main.innerHTML = html;
}

function renderPrac(main, sec) {
  let t = 0, d = 0;
  sec.levels.forEach(l => l.probs.forEach(p => { t++; if (done(sec.id, p[0])) d++; }));
  const filt = secFilter[sec.id] || "all";
  let w = 0;
  sec.levels.forEach(l => (l.probs || []).forEach(p => { if (checkStates[key(sec.id, p[0])] === "wrong") w++; }));
  let html = '<h2>' + sec.title + '</h2><p class="subtitle">' + sec.sub + '</p>';
  html += '<div class="progress"><div class="progress-fill" style="width:' + (t ? (d/t*100) : 0) + '%"></div></div>';
  html += '<div class="filter-bar">';
  [["all", "All"], ["solved", "Solved"], ["unsolved", "Unsolved"], ["wrong", "Wrong"]].forEach(pair => {
    const k = pair[0], label = pair[1];
    let n = k === "all" ? t : k === "solved" ? d : k === "unsolved" ? t - d : w;
    html += '<button class="filter-pill' + (filt === k ? ' active' : '') + '" onclick="setSecFilter(\'' + sec.id + '\',\'' + k + '\')">' + label + ' ' + n + '</button>';
  });
  html += '</div>';
  sec.levels.forEach(l => {
    const lk = sec.id + '|' + l.n;
    const collapsed = sec.collapsible && !!lvlCollapsed[lk];
    const lprobs = filt === "all" ? l.probs : l.probs.filter(p => filt === "solved" ? done(sec.id, p[0]) : filt === "wrong" ? checkStates[key(sec.id, p[0])] === "wrong" : !done(sec.id, p[0]));
    const ld = lprobs.filter(p => done(sec.id, p[0])).length;
    if (!lprobs.length) return; // empty under the active filter — skip the tier
    if (sec.collapsible) {
      html += '<div class="lvl-group' + (collapsed ? ' collapsed' : '') + '">';
      html += '<button class="lvl-drop" data-lk="' + lk + '" onclick="toggleLvlDrop(\'' + lk + '\')">';
      html += '<span class="lvl-chev">&#9660;</span>' + R(l.n);
      html += '<span class="lvl-count' + (ld === lprobs.length ? ' done' : '') + '">' + (filt === "all" ? ld + '/' + lprobs.length : lprobs.length + ' shown') + '</span>';
      html += '</button><div class="lvl-body"><div class="lvl-inner">';
    } else {
      html += '<div class="lvl"><span class="lvl-badge">Level ' + (sec.levels.indexOf(l) + 1) + '</span>' + R(l.n) + '<span class="lvl-count">' + (filt === "all" ? '<span class="done-n">' + ld + '</span>/' + lprobs.length + ' solved' : lprobs.length + ' shown') + '</span></div>';
    }
    lprobs.forEach(p => {
      const sid = sec.id, pid = p[0], solved = done(sid, pid), open = !!openSols[key(sid, pid)];
      const ck = checkStates[key(sid, pid)] || "";
      const hints = p[4] || [];
      const hk = key(sid, pid);
      const hintLevel = hintStates[hk] || 0;
      html += '<div class="card' + (solved ? ' solved' : '') + '"><div class="card-top">';
      html += '<div class="num' + (solved ? ' done' : '') + '">' + (solved ? '&#10003;' : pid) + '</div>';
      html += '<div class="card-body"><p>' + R(p[1]) + '</p>';

      // Answer input row
      html += '<div class="ans-row">';
      html += '<input class="ans-input' + (ck === "correct" ? ' correct' : ck === "wrong" ? ' wrong' : '') + '" type="text" id="input-' + key(sid, pid) + '" placeholder="Your answer..." oninput="userAns[\'' + sid + '-' + pid + '\']=this.value;saveUserAns()" onkeydown="if(event.key===\'Enter\')checkAns(\'' + sid + '\',' + pid + ',this.value)" value="' + esc(userAns[key(sid, pid)] || '') + '">';
      html += '<button class="btn btn-primary" onclick="checkAns(\'' + sid + '\',' + pid + ',document.getElementById(\'input-' + key(sid, pid) + '\').value)">Check</button>';
      html += '<span class="enter-hint">press &#8629; Enter</span>';
      if (ck === "correct") html += '<span class="ans-feedback correct">&#10003; Correct!</span>';
      else if (ck === "wrong") html += '<span class="ans-feedback wrong">&#10007; Incorrect — try again</span>';
      html += '</div>';

      html += '<span class="tag' + (solved ? ' done' : '') + '">' + (solved ? 'Solved' : 'Unsolved') + '</span>';
      if (p[5]) html += '<span class="src-tag">' + p[5] + '</span>';
      if (p[6] != null) html += '<span class="diff-tag">Difficulty ' + Number(p[6]).toFixed(2) + '</span>';
      html += '</div><div class="acts" onclick="event.stopPropagation()">';
      if (hints.length) html += '<button class="hint-btn" onclick="showHint(\'' + sid + '\',' + pid + ',' + (hintLevel + 1) + ')"' + (hintLevel >= hints.length ? ' disabled' : '') + '>Hint ' + (hintLevel || 0) + '/' + hints.length + '</button>';
      html += '<button class="btn btn-ai" onclick="aiHelp(\'' + sid + '\',' + pid + ')" title="Ask the AI tutor about this problem">&#129302; AI Help</button>';
      html += '<button class="btn" onclick="toggleSol(\'' + sid + '\',' + pid + ')">' + (open ? 'Hide' : 'Show') + ' Solution</button>';
      html += '</div></div>';
      if (hints.length && hintLevel > 0) {
        html += '<div class="hints">';
        for (let i = 0; i < hintLevel && i < hints.length; i++) {
          html += '<div class="hint-item"><div class="hint-label">Hint ' + (i+1) + '</div>' + R(hints[i]) + '</div>';
        }
        html += '</div>';
      }
      if (p[1].toLowerCase().includes('prove')) {
        const solKey = key(sid, pid);
        const savedSol = userSolutions[solKey] || '';
        html += '<div class="sol-write">';
        html += '<div class="sol-write-label">Your Solution</div>';
        html += '<textarea class="sol-textarea" id="sol-ta-' + solKey + '" placeholder="Write your proof here... Use \\( \\) for inline LaTeX" oninput="saveUserSolution(\'' + sid + '\',' + pid + ',this.value);renderPreview(\'' + sid + '\',' + pid + ')">' + savedSol.replace(/</g,'&lt;').replace(/>/g,'&gt;') + '</textarea>';
        html += '<div class="latex-toolbar">';
        ['\\(','\\)','\\[','\\]','\\frac{}{}','\\sqrt{}','\\sum','\\prod','\\int','\\infty','\\le','\\ge','\\neq','\\approx','\\pm','\\times','\\cdot','\\alpha','\\beta','\\gamma','\\theta','\\phi','\\psi','\\omega','\\pi','\\sigma','\\Delta','\\nabla','\\forall','\\exists','\\in','\\subset','\\cup','\\cap','\\Rightarrow','\\Leftrightarrow','\\rightarrow','\\leftarrow','\\text{}','\\textbf{}','\\textit{}','\\mathbb{R}','\\mathbb{Z}','\\mathbb{N}','\\mathbb{Q}','\\mathbb{C}'].forEach(sym => {
          html += '<button class="latex-btn" onclick="insertLatex(\'' + sid + '\',' + pid + ',\'' + sym.replace(/\\/g,'\\\\') + '\')">' + sym.replace(/\\\\/g,'\\') + '</button>';
        });
        html += '</div>';
        html += '<div class="sol-preview" id="sol-prev-' + solKey + '">';
        if (savedSol) html += R(savedSol);
        else html += '<span style="color:var(--muted)">Your solution will appear here...</span>';
        html += '</div>';
        // ===== Lean formal proof verification =====
        html += '<div class="lean-write" style="margin-top:14px;padding-top:10px;border-top:1px solid var(--border)">';
        html += '<div class="sol-write-label" style="color:var(--purple)">Lean Formal Proof (optional)</div>';
        html += '<textarea class="sol-textarea" id="lean-ta-' + solKey + '" placeholder="Enter Lean 4 code... e.g. theorem my_theorem : True := by trivial" oninput="saveUserLeanAns(\'' + sid + '\',' + pid + ',this.value)">' + (userLeanAns[solKey] || '').replace(/</g,'&lt;').replace(/>/g,'&gt;') + '</textarea>';
        // Show saved verification status if any
        const savedLean = userLeanVerified[solKey];
        if (savedLean === 'verified') {
          html += '<div class="ans-row" style="margin-top:6px">';
          html += '<span id="lean-status-' + solKey + '" style="margin-left:10px;font-size:12px;font-weight:600;color:var(--green)">&#10003; Previously verified</span>';
          html += '</div>';
        } else if (savedLean === 'sorry') {
          html += '<div class="ans-row" style="margin-top:6px">';
          html += '<span id="lean-status-' + solKey + '" style="margin-left:10px;font-size:12px;font-weight:600;color:var(--gold)">&#129302; Previously compiled with `sorry`</span>';
          html += '</div>';
        } else if (savedLean === 'error') {
          html += '<div class="ans-row" style="margin-top:6px">';
          html += '<span id="lean-status-' + solKey + '" style="margin-left:10px;font-size:12px;font-weight:600;color:var(--red)">&#10007; Previous attempt had errors</span>';
          html += '</div>';
        } else {
          html += '<div class="ans-row" style="margin-top:6px">';
          html += '<span id="lean-status-' + solKey + '" style="margin-left:10px;font-size:12px;font-weight:600"></span>';
          html += '</div>';
        }
        html += '<div id="lean-errors-' + solKey + '" style="margin-top:6px;font-size:12px;max-height:200px;overflow-y:auto;background:var(--red-bg);color:var(--red);padding:8px;border-radius:6px;display:none"></div>';
        html += '<div id="lean-success-' + solKey + '" style="margin-top:6px;font-size:12px;background:var(--green-bg);color:var(--green);padding:8px;border-radius:6px;display:none"></div>';
        html += '<div class="ans-row" style="margin-top:6px">';
        html += '<button class="btn btn-primary" onclick="verifyLean(\'' + sid + '\',' + pid + ')">&#128269; Verify with Lean</button>';
        html += '<button class="btn btn-ghost" onclick="insertLeanTemplate(\'' + solKey + '\')">Template</button>';
        html += '</div>';
        html += '</div>';
        html += '</div>';
      }
      if (open) html += '<div class="sol"><div class="sol-label">Solution</div>' + R(p[2]) + '</div>';
      html += '</div>';
    });
    if (sec.collapsible) html += '</div></div></div>';
  });
  main.innerHTML = html;
}

function renderLesson(main, sec) {
  let html = '<h2>' + sec.title + '</h2><p class="subtitle">' + sec.sub + '</p>';
  sec.sections.forEach(s => {
    html += '<div class="lesson"><h3>' + R(s.h) + '</h3>';
    s.c.forEach(item => {
      if (item.t === "p") html += '<p>' + R(item.v) + '</p>';
      else if (item.t === "d") html += K.renderToString(item.v, Object.assign({}, opts, { displayMode: true }));
      else if (item.t === "h4") html += '<h4>' + R(item.v) + '</h4>';
      else if (item.t === "ex") html += '<div class="ex"><div class="ex-title">' + item.title + '</div>' + R(item.v) + '</div>';
      else if (item.t === "table") {
        html += '<table><thead><tr>';
        item.headers.forEach(h => html += '<th>' + h + '</th>');
        html += '</tr></thead><tbody>';
        item.rows.forEach(r => { html += '<tr>'; r.forEach(c => html += '<td>' + R(c) + '</td>'); html += '</tr>'; });
        html += '</tbody></table>';
      }
      else if (item.t === "ul") { html += '<ul>'; item.v.forEach(x => html += '<li>' + R(x) + '</li>'); html += '</ul>'; }
    });
    html += '</div>';
  });
  main.innerHTML = html;
}

function topicSolved(sets) {
  let solved = 0, total = 0;
  for (const sid of sets || []) {
    const sec = SECTIONS.find(x => x.id === sid);
    if (!sec || sec.type !== "prac") continue;
    for (const l of sec.levels || []) {
      for (const p of l.probs || []) {
        if (!p) continue;
        total++;
        if (sols[key(sid, p[0])]) solved++;
      }
    }
  }
  return { solved, total };
}

// Derive roadmap status from real solve progress. Items the user has manually
// toggled (item.override) keep their manual status; everything else reflects
// the actual solved/total across the topic's linked practice sets.
function deriveTopicProgress() {
  SECTIONS.filter(s => s.type === "topics").forEach(sec => {
    sec.topics.forEach(cat => cat.items.forEach(item => {
      const st = topicSolved(item.sets);
      item._solved = st.solved; item._total = st.total;
      if (item.override) return;
      item.status = st.total > 0 && st.solved >= st.total ? "done"
                  : st.solved > 0 ? "progress" : "todo";
    }));
  });
}

function renderTopics(main, sec) {
  deriveTopicProgress();
  let total = 0, doneCount = 0;
  sec.topics.forEach(cat => cat.items.forEach(item => {
    total++;
    if (item.status === "done") doneCount++;
  }));
  let html = '<h2>' + sec.title + '</h2><p class="subtitle">' + sec.sub + '</p>';
  html += '<div class="topic-progress"><div class="topic-progress-bar"><div class="topic-progress-fill" style="width:' + (total ? (doneCount/total*100) : 0) + '%"></div></div>';
  html += '<div class="topic-summary">' + doneCount + ' / ' + total + ' topics completed (' + Math.round(doneCount/total*100) + '%) — status follows your solved problems</div></div>';
  sec.topics.forEach(cat => {
    html += '<div class="topic-cat">' + cat.cat + '</div>';
    cat.items.forEach((item, i) => {
      const isDone = item.status === "done";
      const pct = item._total ? Math.round(item._solved / item._total * 100) : 0;
      html += '<div class="topic-item">';
      html += '<div class="topic-check' + (isDone ? ' done' : '') + '" onclick="toggleTopic(\'' + sec.id + '\',' + sec.topics.indexOf(cat) + ',' + i + ')" title="' + (item.override ? 'Manual status — click to change' : 'Auto from solves — click to override') + '">' + (isDone ? '&#10003;' : '') + '</div>';
      html += '<div class="topic-body"><div class="topic-name' + (isDone ? ' done' : '') + '">' + item.name + '</div>';
      html += '<div class="topic-notes">' + item.notes + '</div>';
      if (item.sets && item.sets.length) html += '<a class="topic-link" onclick="go(\'' + item.sets[0] + '\')">Practice \u2192</a>';
      if (item._total > 0) {
        html += '<div class="topic-minibar"><div class="topic-minibar-fill" style="width:' + pct + '%"></div></div>';
        html += '<div class="topic-num">' + item._solved + '/' + item._total + ' solved' + (item.override ? ' (manual)' : '') + '</div>';
      }
      html += '</div></div>';
    });
  });
  main.innerHTML = html;
}

function toggleTopic(secId, catIdx, itemIdx) {
  const sec = SECTIONS.find(s => s.id === secId);
  const item = sec.topics[catIdx].items[itemIdx];
  // Manual override: flips the EFFECTIVE status; stored so derived progress
  // doesn't fight the user's own assessment.
  const cur = item.status === "done" ? "todo" : "done";
  item.status = cur;
  item.override = true;
  localStorage.setItem("mtopics", JSON.stringify(getTopicStates()));
  render();
}

function getTopicStates() {
  const states = {};
  SECTIONS.filter(s => s.type === "topics").forEach(sec => {
    states[sec.id] = sec.topics.map(cat => cat.items.map(item => item.status));
  });
  return states;
}

function loadTopicStates() {
  const saved = JSON.parse(localStorage.getItem("mtopics") || "{}");
  SECTIONS.filter(s => s.type === "topics").forEach(sec => {
    if (saved[sec.id]) {
      sec.topics.forEach((cat, ci) => {
        cat.items.forEach((item, ii) => {
          if (saved[sec.id][ci] && saved[sec.id][ci][ii]) {
            item.status = saved[sec.id][ci][ii];
            item.override = true; // manual choice beats derived progress
          }
        });
      });
    }
  });
}

function toggleSol(s, p) {
  const k = key(s, p);
  openSols[k] = !openSols[k];
  render();
}

function showHint(s, p, n) {
  const k = key(s, p);
  if (!hintStates[k]) hintStates[k] = 0;
  if (hintStates[k] < n) hintStates[k] = n;
  render();
}

function saveUserSolution(s, p, text) {
  const k = key(s, p);
  userSolutions[k] = text;
  localStorage.setItem("msolutions", JSON.stringify(userSolutions));
}

function insertLatex(s, p, latex) {
  const ta = document.getElementById('sol-ta-' + key(s, p));
  if (!ta) return;
  const start = ta.selectionStart, end = ta.selectionEnd;
  const val = ta.value;
  ta.value = val.slice(0, start) + latex + val.slice(end);
  ta.selectionStart = ta.selectionEnd = start + latex.length;
  ta.focus();
  saveUserSolution(s, p, ta.value);
  renderPreview(s, p);
}

function renderPreview(s, p) {
  const ta = document.getElementById('sol-ta-' + key(s, p));
  const prev = document.getElementById('sol-prev-' + key(s, p));
  if (!ta || !prev) return;
  const text = ta.value;
  if (!text.trim()) { prev.innerHTML = '<span style="color:var(--muted)">Your solution will appear here...</span>'; return; }
  prev.innerHTML = R(text);
}

function go(id) { cur = id; openSols = {}; closeNav(); if (id !== "home") { try { localStorage.setItem("math_last", id); } catch (e) {} } render(); }

// Mobile drawer: slide the sidebar in/out with a dimming overlay.
function toggleNav() {
  const sb = document.getElementById('sidebar');
  const ov = document.querySelector('.nav-overlay');
  if (!sb || !ov) return;
  const open = sb.classList.toggle('nav-open');
  ov.classList.toggle('show', open);
  const btn = document.querySelector('.nav-toggle');
  if (btn) btn.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
}
function closeNav() {
  const sb = document.getElementById('sidebar');
  const ov = document.querySelector('.nav-overlay');
  if (!sb || !ov) return;
  if (sb.classList.contains('nav-open')) sb.classList.remove('nav-open');
  if (ov.classList.contains('show')) ov.classList.remove('show');
}

function exportProgress() {
  const data = { sols: sols, checkStates: checkStates, userSolutions: userSolutions, userAns: userAns, userLeanAns: userLeanAns, userLeanVerified: userLeanVerified, mot: mot };
  const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = 'math-progress-' + new Date().toISOString().slice(0, 10) + '.json';
  a.click();
  URL.revokeObjectURL(a.href);
}

function importProgress(input) {
  const file = input.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = function(e) {
    try {
      const data = JSON.parse(e.target.result);
      if (data.sols) { sols = data.sols; localStorage.setItem("msol", JSON.stringify(sols)); }
      if (data.checkStates) { checkStates = data.checkStates; localStorage.setItem("mcheck", JSON.stringify(checkStates)); }
      if (data.userSolutions) { userSolutions = data.userSolutions; localStorage.setItem("msolutions", JSON.stringify(userSolutions)); }
      if (data.userAns) { userAns = data.userAns; localStorage.setItem("mans", JSON.stringify(userAns)); }
      if (data.userLeanAns) { userLeanAns = data.userLeanAns; localStorage.setItem("mlans", JSON.stringify(userLeanAns)); }
      if (data.userLeanVerified) { userLeanVerified = data.userLeanVerified; localStorage.setItem("mlv", JSON.stringify(userLeanVerified)); }
      if (data.mot) { mot = Object.assign({}, DEFAULT_MOT, data.mot); localStorage.setItem("mmot", JSON.stringify(mot)); }
      refreshDay();
      maybeBadges(false);
      syncSave();
loadTopicStates();
syncLoad().then(() => render());
    } catch(err) {
      alert("Invalid progress file.");
    }
  };
  reader.readAsText(file);
  input.value = '';
}


// ===== Sidebar groups =====
const GRP_ICONS = { "Roadmap": "\uD83D\uDDFA\uFE0F", "Algebra": "\u2211", "Number Theory": "\uD83D\uDD22", "Combinatorics": "\uD83C\uDFB2", "Geometry": "\uD83D\uDCD0", "Mock Exam": "\u23F1\uFE0F" };
let navCollapsed = {};
try { navCollapsed = JSON.parse(localStorage.getItem("math_nav") || "{}"); } catch (e) {}
function isGroupCollapsed(name) {
  if (SECTIONS.some(sx => sx.group === name && sx.id === cur)) return false;
  return !!navCollapsed[name];
}
function toggleGroup(name) {
  if (navCollapsed[name]) delete navCollapsed[name];
  else navCollapsed[name] = true;
  localStorage.setItem("math_nav", JSON.stringify(navCollapsed));
  // Toggle the class in place so the grid-rows transition actually animates
  // (render() would rebuild the DOM and snap instead of transitioning).
  const group = [].slice.call(document.querySelectorAll(".nav-group")).find(g => {
    const t = g.querySelector(".nav-label-text"); return t && t.textContent === name;
  });
  if (group) group.classList.toggle("collapsed", !!navCollapsed[name]);
}

// ===== Collapsible level groups (competition dropdowns in comp section) =====
let lvlCollapsed = {};
try { lvlCollapsed = JSON.parse(localStorage.getItem("math_lvls") || "{}"); } catch (e) {}
function toggleLvlDrop(lk) {
  if (lvlCollapsed[lk]) delete lvlCollapsed[lk];
  else lvlCollapsed[lk] = true;
  localStorage.setItem("math_lvls", JSON.stringify(lvlCollapsed));
  // Toggle in place so the grid-rows transition animates.
  const group = [].slice.call(document.querySelectorAll(".lvl-group")).find(g => {
    const b = g.querySelector(".lvl-drop");
    return b && b.getAttribute("data-lk") === lk;
  });
  if (group) group.classList.toggle("collapsed", !!lvlCollapsed[lk]);
}

// ===== Per-section problem filter (all / solved / unsolved) =====
let secFilter = {};
try { secFilter = JSON.parse(localStorage.getItem("math_filter") || "{}"); } catch (e) {}
function setSecFilter(sid, v) {
  secFilter[sid] = v;
  localStorage.setItem("math_filter", JSON.stringify(secFilter));
  render();
}

// ===== Compact mode (body.compact) =====
function toggleCompact() {
  document.body.classList.toggle("compact");
  const ui = JSON.parse(localStorage.getItem("math_ui") || "{}");
  ui.compact = document.body.classList.contains("compact");
  localStorage.setItem("math_ui", JSON.stringify(ui));
  render();
}
function applyCompact() {
  let ui = {};
  try { ui = JSON.parse(localStorage.getItem("math_ui") || "{}"); } catch (e) {}
  if (ui.compact) document.body.classList.add("compact");
}

// ===== AIME Mock Exam engine =====
const MOCK_LEN = 15;
const MOCK_MS = 3 * 60 * 60 * 1000; // 3 hours
let mock = JSON.parse(localStorage.getItem("mmock") || "{}");
if (!mock.amc) mock.amc = 110;
if (!mock.cutoff) mock.cutoff = 340;
if (mock.cutoff === 216) mock.cutoff = 340; // v2.58: correct cutoff (was 216)
if (!mock.history) mock.history = [];
let mockSolOpen = {};
function mockSave() { localStorage.setItem("mmock", JSON.stringify(mock)); }
function mockBand(nm, prompt) {
  // Difficulty bands mirroring a real AIME: 1 = #1-5 (easy), 2 = #6-10 (mid), 3 = #11-15 (hard)
  if (/AIME 1-3|AIME 1-5/.test(nm)) return 1;
  if (/AIME 3-8/.test(nm)) return 2;
  if (/AIME-Style/.test(nm)) return 2;
  if (/AIME 10|USAJMO/.test(nm)) return 3;
  if (/Challenge/.test(nm)) return 2;
  // Real AIME problems (aime-* sets): use the problem number when it's in the prompt
  const m = prompt.match(/#\s*(\d+)/);
  if (m) { const n = +m[1]; return n <= 5 ? 1 : n <= 10 ? 2 : 3; }
  return 2; // unmarked real AIME problems sit mid-exam on average
}
function mockPool() {
  const pool = { 1: [], 2: [], 3: [] };
  for (const sec of SECTIONS) {
    if (sec.type !== "prac") continue;
    const real = sec.id.indexOf("aime-") === 0;
    for (const l of sec.levels || []) {
      const nm = l.n || "";
      if (!real && !/AIME|Challenge/.test(nm)) continue; // AIME tiers + real AIME sets only
      for (const p of l.probs || []) {
        if (!p) continue;
        const b = mockBand(nm, p[1]);
        if (b) pool[b].push({ sid: sec.id, pid: p[0], prompt: p[1], sol: p[2], ans: p[3], band: b });
      }
    }
  }
  return pool;
}
function mockShuffle(a) {
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}
function startMock() {
  const pool = mockPool();
  // Stratified draw: 5 easy (#1-5) + 5 mid (#6-10) + 5 hard (#11-15), like the real exam.
  // If the hard band is thin, top it up from the mid band so the exam is always 15.
  const bands = [pool[1], pool[2], pool[3]];
  const picked = [];
  for (let bi = 0; bi < 3; bi++) {
    if (bi < 2 || bands[2].length >= 5) {
      picked.push.apply(picked, mockShuffle(bands[bi].slice()).slice(0, 5));
    } else {
      // Hard band is thin: take ALL hard problems first, then top up the
      // remaining slots from the mid band (never lets the shuffle drop them).
      picked.push.apply(picked, bands[2].slice());
      picked.push.apply(picked, mockShuffle(bands[1].slice()).slice(0, 5 - bands[2].length));
    }
  }
  const seen = {}, probs = [];
  for (const p of picked) {
    const k = p.sid + "|" + p.pid;
    if (seen[k]) continue;
    seen[k] = 1;
    probs.push(Object.assign({}, p));
    if (probs.length === MOCK_LEN) break;
  }
  // Rare collision in the fill slots (same problem drawn twice across bands):
  // top up from the mid band until the exam is complete.
  for (const p of mockShuffle(bands[1].slice())) {
    if (probs.length === MOCK_LEN) break;
    const k = p.sid + "|" + p.pid;
    if (seen[k]) continue;
    seen[k] = 1;
    probs.push(Object.assign({}, p, { band: 2 }));
  }
  probs.sort((x, y) => x.band - y.band); // difficulty ramp: easy → mid → hard
  mock.active = { start: Date.now(), probs, answers: {}, submitted: false, score: null };
  mockSolOpen = {};
  mockSave();
  render();
}
function mockRemaining() {
  if (!mock.active) return 0;
  return Math.max(0, MOCK_MS - (Date.now() - mock.active.start));
}
function fmtTime(ms) {
  const s = Math.floor(ms / 1000);
  const h = Math.floor(s / 3600), m = Math.floor((s % 3600) / 60), sec = s % 60;
  return h + ":" + String(m).padStart(2, "0") + ":" + String(sec).padStart(2, "0");
}
function mockAns(i, val) {
  if (!mock.active || mock.active.submitted) return;
  mock.active.answers[i] = val.trim();
  mockSave();
  const el = document.getElementById("m-status-" + i);
  if (el) el.textContent = val.trim() ? "Answered" : "Blank";
  if (el) el.className = "mock-status" + (val.trim() ? " answered" : "");
}
function submitMock(auto) {
  if (!mock.active || mock.active.submitted) return;
  const a = mock.active;
  let score = 0;
  a.probs.forEach((p, i) => {
    const u = a.answers[i] || "";
    if (u && matchAns(u, p.ans)) score++;
  });
  a.submitted = true;
  a.score = score;
  const index = mock.amc + 20 * score;
  mock.history.unshift({
    date: new Date().toISOString().slice(0, 10),
    time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
    score, amc: mock.amc, cutoff: mock.cutoff, index, pass: index >= mock.cutoff, auto: !!auto
  });
  mock.history = mock.history.slice(0, 40);
  mockSave();
  render();
}
function abandonMock() {
  if (mock.active && !mock.active.submitted && !confirm("Abandon this mock exam? Progress will be lost.")) return;
  delete mock.active;
  mockSave();
  render();
}
function renderMock(main, sec) {
  let html = '<h2>' + sec.title + '</h2><p class="subtitle">' + sec.sub + '</p>';
  if (!mock.active) {
    // Adopt the best AMC mock score if the AMC input is still the untouched default.
    if (mock.amc === 110 && amc.history && amc.history.length) {
      mock.amc = Math.max.apply(null, amc.history.map(h => h.score));
    }
    html += '<div class="mock-hero"><h3>Take a timed AIME</h3>';
    html += '<p>15 problems drawn from the AIME tiers across all topics. 3-hour countdown, auto-submit at zero.</p>';
    html += '<p>Projected USAJMO index = AMC 10 score + 20 &times; AIME score. The cutoff varies by year — adjust it to the current cycle.</p><p class="mock-note">Full-range exam: 5 easy (AIME #1-5), 5 mid (#6-10), 5 hard (#11-15) — drawn from the AIME tiers across all topics plus real AIME problems, presented in increasing difficulty like the real test. The hard band draws from real AIME problems (e.g. 2016 AIME II #15) and tops up from the mid band when thin.</p></div>';
    html += '<div class="mock-row">';
    html += '<div class="mock-field"><label>Your AMC 10 score (0-150)</label><input id="mock-amc" type="number" min="0" max="150" value="' + mock.amc + '"></div>';
    html += '<div class="mock-field"><label>USAJMO cutoff</label><input id="mock-cutoff" type="number" min="0" max="450" value="' + mock.cutoff + '"></div>';
    html += '</div>';
    html += '<button class="btn btn-primary" onclick="mock.amc=Math.min(150,Math.max(0,+document.getElementById(\'mock-amc\').value||0));mock.cutoff=Math.min(450,Math.max(0,+document.getElementById(\'mock-cutoff\').value||0));mockSave();startMock()">Start Mock Exam</button> ';
    html += '<button class="btn" onclick="mock.amc=Math.min(150,Math.max(0,+document.getElementById(\'mock-amc\').value||0));mock.cutoff=Math.min(450,Math.max(0,+document.getElementById(\'mock-cutoff\').value||0));mockSave();render()">Save Settings</button>';
    const best = mock.history.length ? Math.max.apply(null, mock.history.map(h => h.score)) : null;
    html += '<div class="mock-stat-grid">';
    html += '<div class="mock-stat"><div class="v">' + mock.history.length + '</div><div class="k">mocks taken</div></div>';
    html += '<div class="mock-stat"><div class="v">' + (best === null ? "&ndash;" : best + "/15") + '</div><div class="k">best score</div></div>';
    const recent = mock.history[0];
    html += '<div class="mock-stat"><div class="v">' + (recent ? recent.index : "&ndash;") + '</div><div class="k">last projected index</div></div>';
    html += '</div>';
    if (mock.history.length) {
      html += '<h3 style="margin-top:18px">History</h3><table class="mock-hist"><tr><th>Date</th><th>Score</th><th>AMC</th><th>Cutoff</th><th>Index</th><th>Result</th></tr>';
      mock.history.forEach((h, hi) => {
        html += '<tr><td>' + h.date + ' ' + h.time + (h.auto ? ' (auto)' : '') + '</td><td>' + h.score + '/15</td><td>' + h.amc + '</td><td>' + h.cutoff + '</td><td>' + h.index + '</td><td class="' + (h.pass ? 'pass' : 'fail') + '">' + (h.pass ? 'Qualify' : 'Missed') + '</td><td><button class="mock-discard" onclick="if(confirm(\'Discard this attempt?\')){mock.history.splice(' + hi + ',1);mockSave();render();}" title="Discard this attempt">&#10005;</button></td></tr>';
      });
      html += '</table>';
    }
    main.innerHTML = html;
    return;
  }
  const a = mock.active;
  if (!a.submitted) {
    const rem = mockRemaining();
    const warn = rem < 30 * 60 * 1000;
    html += '<div class="mock-timer' + (warn ? ' warn' : '') + '"><span>Time left</span><span class="t" id="mock-t">' + fmtTime(rem) + '</span><span style="flex:1"></span>';
    html += '<button class="btn btn-primary" onclick="submitMock(false)">Submit Exam</button>';
    html += '<button class="btn" onclick="abandonMock()">Abandon</button></div>';
    html += '<div class="mock-grid">';
    a.probs.forEach((p, i) => {
      const ans = a.answers[i] || "";
      html += '<div class="mock-prob"><div class="mock-prob-head"><span class="mock-num">' + (i + 1) + '.</span><span class="mock-status' + (ans ? ' answered' : '') + '" id="m-status-' + i + '">' + (ans ? 'Answered' : 'Blank') + '</span></div>';
      html += '<p style="margin:0 0 6px">' + R(p.prompt) + '</p>';
      html += '<input class="ans-input mock-ans" type="text" placeholder="Answer" value="' + ans + '" oninput="mockAns(' + i + ',this.value)">';
      html += '</div>';
    });
    html += '</div><p style="margin-top:14px"><button class="btn btn-primary" onclick="submitMock(false)">Submit Exam</button></p>';
    main.innerHTML = html;
    return;
  }
  // Results
  const index = mock.amc + 20 * a.score;
  const pass = index >= mock.cutoff;
  html += '<div class="mock-stat-grid">';
  html += '<div class="mock-stat"><div class="v">' + a.score + '/15</div><div class="k">AIME score</div></div>';
  html += '<div class="mock-stat"><div class="v">' + mock.amc + '</div><div class="k">AMC 10</div></div>';
  html += '<div class="mock-stat"><div class="v">' + index + '</div><div class="k">projected index (AMC + 20&times;AIME)</div></div>';
  html += '<div class="mock-stat"><div class="v">' + mock.cutoff + '</div><div class="k">cutoff</div></div>';
  html += '</div>';
  html += '<div class="mock-verdict ' + (pass ? 'pass' : 'fail') + '">' + (pass ? '&#10003; On pace to qualify for USAJMO' : '&#10007; Need ' + (mock.cutoff - index) + ' more points — AIME is the lever (20 pts each)') + '</div>';
  html += '<div class="mock-row"><button class="btn btn-primary" onclick="startMock()">New Mock</button><button class="btn" onclick="delete mock.active;mockSave();render()">Back to Home</button></div>';
  a.probs.forEach((p, i) => {
    const u = a.answers[i] || "";
    const ok = u && matchAns(u, p.ans);
    const sk = 'mocksol-' + i;
    html += '<div class="card" style="margin-top:10px"><div class="card-top">';
    html += '<div class="num' + (ok ? ' done' : '') + '">' + (ok ? '&#10003;' : '&#10007;') + '</div>';
    html += '<div class="card-body"><p>' + R(p.prompt) + '</p>';
    html += '<p style="color:var(--muted);font-size:13px">Your answer: <b>' + (u || '&mdash; blank') + '</b> &nbsp;|&nbsp; Expected: <b>' + R(p.ans.split('|')[0]) + '</b></p>';
    html += '<button class="btn" onclick="mockSolOpen[' + i + ']=!mockSolOpen[' + i + '];renderMock(document.getElementById(\'main\'),SECTIONS.find(x=>x.id===\'aime-mock\'))">' + (mockSolOpen[i] ? 'Hide' : 'Show') + ' Solution</button>';
    if (mockSolOpen[i]) html += '<div class="hints" style="margin-top:8px"><div class="hint-item">' + R(p.sol || "No solution text.") + '</div></div>';
    html += '</div></div></div>';
  });
  main.innerHTML = html;
}
// ===== AMC 10/12 Mock Exam engine =====
const AMC_LEN = 25;
const AMC_MS = 75 * 60 * 1000; // 75 minutes
let amc = JSON.parse(localStorage.getItem("mamc") || "{}");
if (!amc.cutoff) amc.cutoff = 340;
if (amc.cutoff === 216) amc.cutoff = 340; // v2.58: correct cutoff (was 216)
if (!amc.history) amc.history = [];
let amcSolOpen = {};
function amcSave() { localStorage.setItem("mamc", JSON.stringify(amc)); }
function amcBestAime() {
  // best AIME mock score from the AIME mock history, for the index projection
  let best = 0;
  (mock.history || []).forEach(h => { if (h.score > best) best = h.score; });
  return best;
}
function amcBand(nm) {
  // AMC bands: #1-10 easy, #11-18 mid, #19-25 hard
  if (/Level 1[:\s]|Level 2[:\s]/.test(nm)) return 1;
  if (/Level 3[:\s]|Level 4[:\s]|AIME-Style/.test(nm)) return 2;
  if (/Level 5|Level 6|Challenge|AIME|USAJMO/.test(nm)) return 3;
  return null;
}
function amcPool() {
  const pool = { 1: [], 2: [], 3: [] };
  for (const sec of SECTIONS) {
    if (sec.type !== "prac" || sec.id === "comp") continue; // comp = HMMT/PUMaC (no AMC-style tier names)
    const real = sec.id.indexOf("aime-") === 0;
    for (const l of sec.levels || []) {
      const nm = l.n || "";
      let b = amcBand(nm);
      if (b === null && real) b = 3; // real AIME problems → AMC hard band
      if (!b) continue;
      for (const p of l.probs || []) {
        if (!p) continue;
        pool[b].push({ sid: sec.id, pid: p[0], prompt: p[1], sol: p[2], ans: p[3], band: b });
      }
    }
  }
  return pool;
}
function amcShuffle(a) {
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}
function startMockAMC() {
  const pool = amcPool();
  // 10 easy + 8 mid + 7 hard, like a real AMC 10/12
  const want = [10, 8, 7];
  const picked = [];
  for (let bi = 0; bi < 3; bi++) {
    if (pool[bi + 1].length >= want[bi]) {
      picked.push.apply(picked, amcShuffle(pool[bi + 1].slice()).slice(0, want[bi]));
    } else {
      picked.push.apply(picked, pool[bi + 1].slice()); // thin band: take all of it
    }
  }
  const seen = {}, probs = [];
  for (const p of picked) {
    const k = p.sid + "|" + p.pid;
    if (seen[k]) continue;
    seen[k] = 1;
    probs.push(Object.assign({}, p));
    if (probs.length === AMC_LEN) break;
  }
  for (const p of amcShuffle(pool[2].slice())) { // top up from mid band
    if (probs.length === AMC_LEN) break;
    const k = p.sid + "|" + p.pid;
    if (seen[k]) continue;
    seen[k] = 1;
    probs.push(Object.assign({}, p, { band: 2 }));
  }
  probs.sort((x, y) => x.band - y.band); // difficulty ramp
  amc.active = { start: Date.now(), probs, answers: {}, submitted: false, score: null, right: 0, wrong: 0, blank: 0 };
  amcSolOpen = {};
  amcSave();
  render();
}
function amcRemaining() {
  if (!amc.active) return 0;
  return Math.max(0, AMC_MS - (Date.now() - amc.active.start));
}
function amcAns(i, val) {
  if (!amc.active || amc.active.submitted) return;
  amc.active.answers[i] = val;
  amcSave();
  const el = document.getElementById("amc-status-" + i);
  if (el) el.textContent = val.trim() ? "Answered" : "Blank";
  if (el) el.className = "mock-status" + (val.trim() ? " answered" : "");
}
function submitMockAMC(auto) {
  if (!amc.active || amc.active.submitted) return;
  const a = amc.active;
  let right = 0, wrong = 0, blank = 0;
  a.probs.forEach((p, i) => {
    const u = a.answers[i] || "";
    if (!u.trim()) { blank++; return; }
    if (matchAns(u, p.ans)) right++; else wrong++;
  });
  a.submitted = true;
  a.right = right; a.wrong = wrong; a.blank = blank;
  a.score = 6 * right + 1.5 * blank; // AMC scoring: 6 right / 1.5 blank / 0 wrong
  if (!amc.aime) amc.aime = amcBestAime() || 0;
  const index = a.score + 20 * amc.aime;
  amc.history.unshift({
    date: new Date().toISOString().slice(0, 10),
    time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
    right, wrong, blank, score: a.score, aime: amc.aime, cutoff: amc.cutoff, index, pass: index >= amc.cutoff, auto: !!auto
  });
  amc.history = amc.history.slice(0, 40);
  amcSave();
  render();
}
function abandonMockAMC() {
  if (amc.active && !amc.active.submitted && !confirm("Abandon this mock exam? Progress will be lost.")) return;
  delete amc.active;
  amcSave();
  render();
}
function amcCalcScore() {
  const r = Math.min(25, Math.max(0, +document.getElementById("cal-r").value || 0));
  const b = Math.min(25, Math.max(0, +document.getElementById("cal-b").value || 0));
  const w = Math.min(25, Math.max(0, +document.getElementById("cal-w").value || 0));
  const score = 6 * r + 1.5 * b;
  document.getElementById("cal-score").textContent = score;
  const idx = score + 20 * (amc.aime || amcBestAime());
  document.getElementById("cal-idx").textContent = idx;
}
function renderMockAMC(main, sec) {
  let html = '<h2>' + sec.title + '</h2><p class="subtitle">' + sec.sub + '</p>';
  if (!amc.active) {
    const bestAime = amcBestAime();
    if (!amc.aime && bestAime) amc.aime = bestAime;
    html += '<div class="mock-hero"><h3>Take a timed AMC 10/12</h3>';
    html += '<p>25 problems, 75-minute countdown, auto-submit at zero. Scoring: +6 correct, +1.5 blank, +0 wrong (max 150).</p>';
    html += '<p>Projected USAJMO index = AMC score + 20 &times; AIME score. AIME is taken from your best AIME mock below — adjust it if you took the real thing.</p></div>';
    html += '<div class="mock-row">';
    html += '<div class="mock-field"><label>Your AIME score (0-15)</label><input id="amc-aime" type="number" min="0" max="15" step="1" value="' + (amc.aime || 0) + '"></div>';
    html += '<div class="mock-field"><label>USAJMO cutoff</label><input id="amc-cutoff" type="number" min="0" max="450" value="' + amc.cutoff + '"></div>';
    html += '</div>';
    html += '<button class="btn btn-primary" onclick="amc.aime=Math.min(15,Math.max(0,+document.getElementById(\'amc-aime\').value||0));amc.cutoff=Math.min(450,Math.max(0,+document.getElementById(\'amc-cutoff\').value||0));amcSave();startMockAMC()">Start Mock Exam</button> ';
    html += '<button class="btn" onclick="amc.aime=Math.min(15,Math.max(0,+document.getElementById(\'amc-aime\').value||0));amc.cutoff=Math.min(450,Math.max(0,+document.getElementById(\'amc-cutoff\').value||0));amcSave();render()">Save Settings</button>';
    html += '<div class="mock-hero" style="margin-top:18px"><h3>Quick estimate</h3><p>No timer needed — plug in how you think you did.</p>';
    html += '<div class="mock-row">';
    html += '<div class="mock-field"><label>Correct</label><input id="cal-r" type="number" min="0" max="25" oninput="amcCalcScore()"></div>';
    html += '<div class="mock-field"><label>Blank</label><input id="cal-b" type="number" min="0" max="25" oninput="amcCalcScore()"></div>';
    html += '<div class="mock-field"><label>Wrong</label><input id="cal-w" type="number" min="0" max="25" oninput="amcCalcScore()"></div>';
    html += '</div>';
    html += '<div class="mock-stat-grid"><div class="mock-stat"><div class="v" id="cal-score">&mdash;</div><div class="k">estimated AMC score</div></div>';
    html += '<div class="mock-stat"><div class="v" id="cal-idx">&mdash;</div><div class="k">projected index (AMC + 20&times;AIME)</div></div></div></div>';
    const best = amc.history.length ? Math.max.apply(null, amc.history.map(h => h.score)) : null;
    html += '<div class="mock-stat-grid">';
    html += '<div class="mock-stat"><div class="v">' + amc.history.length + '</div><div class="k">mocks taken</div></div>';
    html += '<div class="mock-stat"><div class="v">' + (best != null ? best : '&mdash;') + '</div><div class="k">best AMC score</div></div>';
    html += '<div class="mock-stat"><div class="v">' + (bestAime || '&mdash;') + '/15</div><div class="k">best AIME mock</div></div>';
    html += '<div class="mock-stat"><div class="v">' + amc.cutoff + '</div><div class="k">cutoff</div></div>';
    html += '</div>';
    html += '<div class="home-actions"><button class="btn btn-ai" onclick="aiEstimate()">&#129302; AI Score Estimate</button></div>';
    if (amc.history.length) {
      html += '<div class="mock-hist"><div class="mock-hist-row h"><span>DATE</span><span>R/W/BLANK</span><span>AMC</span><span>AIME</span><span>INDEX</span><span>RESULT</span></div>';
      amc.history.forEach((h, hi) => {
        html += '<div class="mock-hist-row' + (h.pass ? ' pass' : ' fail') + '"><span>' + h.date + ' ' + h.time + '</span><span>' + h.right + '/' + h.wrong + '/' + h.blank + '</span><span>' + h.score + '</span><span>' + h.aime + '</span><span>' + h.index + '</span><span>' + (h.pass ? 'PASS' : 'miss') + (h.auto ? ' (auto)' : '') + '</span><button class="mock-discard" onclick="if(confirm(\'Discard this attempt?\')){amc.history.splice(' + hi + ',1);amcSave();render();}" title="Discard this attempt">&#10005;</button></div>';
      });
      html += '</div>';
    }
    main.innerHTML = html;
    return;
  }
  const a = amc.active;
  if (!a.submitted) {
    const rem = amcRemaining();
    const warn = rem < 15 * 60 * 1000;
    html += '<div class="mock-timer' + (warn ? ' warn' : '') + '"><span>Time left</span><span class="t" id="amc-t">' + fmtTime(rem) + '</span><span style="flex:1"></span>';
    html += '<button class="btn btn-primary" onclick="submitMockAMC(false)">Submit Exam</button>';
    html += '<button class="btn" onclick="abandonMockAMC()">Abandon</button></div>';
    html += '<div class="mock-grid">';
    a.probs.forEach((p, i) => {
      const ans = a.answers[i] || "";
      html += '<div class="mock-prob"><div class="mock-prob-head"><span class="mock-num">' + (i + 1) + '.</span><span class="mock-status' + (ans ? ' answered' : '') + '" id="amc-status-' + i + '">' + (ans ? 'Answered' : 'Blank') + '</span></div>';
      html += '<p style="margin:0 0 6px">' + R(p.prompt) + '</p>';
      html += '<input class="ans-input mock-ans" type="text" placeholder="Answer" value="' + ans + '" oninput="amcAns(' + i + ',this.value)">';
      html += '</div>';
    });
    html += '</div><p style="margin-top:14px"><button class="btn btn-primary" onclick="submitMockAMC(false)">Submit Exam</button></p>';
    main.innerHTML = html;
    return;
  }
  // Results
  const aimeUsed = amc.aime || 0;
  const pass = a.score + 20 * aimeUsed >= amc.cutoff;
  html += '<div class="mock-stat-grid">';
  html += '<div class="mock-stat"><div class="v">' + a.score + '/150</div><div class="k">AMC score (6r + 1.5b)</div></div>';
  html += '<div class="mock-stat"><div class="v">' + a.right + ' / ' + a.wrong + ' / ' + a.blank + '</div><div class="k">right / wrong / blank</div></div>';
  html += '<div class="mock-stat"><div class="v">' + aimeUsed + '/15</div><div class="k">AIME used</div></div>';
  html += '<div class="mock-stat"><div class="v">' + (a.score + 20 * aimeUsed) + '</div><div class="k">projected index</div></div>';
  html += '</div>';
  html += '<div class="mock-verdict ' + (pass ? 'pass' : 'fail') + '">' + (pass ? '&#10003; On pace to qualify for USAJMO' : '&#10007; Need ' + Math.max(0, amc.cutoff - (a.score + 20 * aimeUsed)) + ' more points — AIME is the lever (20 pts each)') + '</div>';
  html += '<div class="mock-row"><button class="btn btn-primary" onclick="startMockAMC()">New Mock</button><button class="btn" onclick="delete amc.active;amcSave();render()">Back to Home</button></div>';
  a.probs.forEach((p, i) => {
    const u = a.answers[i] || "";
    const ok = u && matchAns(u, p.ans);
    html += '<div class="card" style="margin-top:10px"><div class="card-top">';
    html += '<div class="num' + (ok ? ' done' : '') + '">' + (ok ? '&#10003;' : '&#10007;') + '</div>';
    html += '<div class="card-body"><p>' + R(p.prompt) + '</p>';
    html += '<p style="color:var(--muted);font-size:13px">Your answer: <b>' + (u || '&mdash; blank') + '</b> &nbsp;|&nbsp; Expected: <b>' + R(p.ans.split('|')[0]) + '</b></p>';
    html += '<button class="btn" onclick="amcSolOpen[' + i + ']=!amcSolOpen[' + i + '];renderMockAMC(document.getElementById(\'main\'),SECTIONS.find(x=>x.id===\'amc-mock\'))">' + (amcSolOpen[i] ? 'Hide' : 'Show') + ' Solution</button>';
    if (amcSolOpen[i]) html += '<div class="sol" style="padding:12px 0 0;border:none">' + R(p.sol) + '</div>';
    html += '</div></div></div>';
  });
  main.innerHTML = html;
}
// ===== Home dashboard =====
function renderHome(main, sec) {
  refreshDay();
  const li = levelInfo(mot.xp);
  const pct = Math.min(100, Math.round(li.cur / li.next * 100));
  const gpct = Math.min(100, Math.round(mot.todaySolved / mot.goal * 100));
  const totalSolved = Object.keys(sols).length;
  let html = '<h2>' + sec.title + '</h2><p class="subtitle">' + sec.sub + '</p>';
  let last = null;
  try { last = localStorage.getItem("math_last"); } catch (e) {}
  const lastSec = last ? SECTIONS.find(x => x.id === last) : null;
  const d = new Date();
  const dateLine = d.toLocaleDateString([], { weekday: "long", month: "long", day: "numeric" });
  html += '<div class="home-hero"><div><div class="home-hello">Welcome back</div><div class="home-date">' + dateLine + (mot.streak > 1 ? ' &mdash; ' + mot.streak + '-day streak &#128293;' : '') + '</div></div>';
  html += '<div class="home-hero-cta">' + (lastSec ? '<button class="btn btn-primary" onclick="go(\'' + lastSec.id + '\')">Continue: ' + esc(lastSec.title) + '</button>' : '<button class="btn btn-primary" onclick="go(\'roadmap\')">Start the Roadmap</button>') + '</div></div>';
  html += '<div class="home-stats">';
  html += '<div class="home-stat"><div class="home-stat-v">' + totalSolved + '</div><div class="home-stat-k">problems solved</div></div>';
  html += '<div class="home-stat"><div class="home-stat-v">' + li.level + '</div><div class="home-stat-k">level &middot; <span class="home-xp">' + li.cur + '/' + li.next + ' XP</span></div><div class="home-bar"><div class="home-fill" style="width:' + pct + '%"></div></div></div>';
  html += '<div class="home-stat"><div class="home-stat-v">' + mot.streak + '</div><div class="home-stat-k">day streak (best ' + mot.bestStreak + ')</div></div>';
  html += '<div class="home-stat"><div class="home-stat-v">' + mot.todaySolved + '/' + mot.goal + '</div><div class="home-stat-k">today &middot; click goal to change</div><div class="home-bar"><div class="home-fill green" style="width:' + gpct + '%"></div></div></div>';
  html += '<div class="home-stat"><div class="home-stat-v">' + mot.badges.length + '/' + BADGES.length + '</div><div class="home-stat-k">badges</div></div>';
  html += '<div class="home-stat"><div class="home-stat-v">' + mot.bestDay + '</div><div class="home-stat-k">best day</div></div>';
  html += '</div>';
  const bestAMC = amc.history.length ? Math.max.apply(null, amc.history.map(h => h.score)) : null;
  const bestAIME = mock.history.length ? Math.max.apply(null, mock.history.map(h => h.score)) : null;
  const cutoff = mock.cutoff || 340;
  html += '<div class="home-cols">';
  html += '<div class="home-card"><div class="home-card-t">USAJMO projection</div>';
  if (bestAMC != null && bestAIME != null) {
    const index = bestAMC + 20 * bestAIME;
    const pass = index >= cutoff;
    html += '<div class="home-proj"><span class="home-proj-v">' + index + '</span><span class="home-proj-k">index = AMC ' + bestAMC + ' + 20&times;AIME ' + bestAIME + ' (best mocks) vs cutoff ' + cutoff + '</span></div>';
    html += '<div class="mock-verdict ' + (pass ? 'pass' : 'fail') + '">' + (pass ? '&#10003; On pace for USAJMO' : '&#10007; ' + (cutoff - index) + ' points to go — AIME is the lever (20 pts each)') + '</div>';
  } else if (bestAMC != null) {
    html += '<div class="home-proj"><span class="home-proj-v">' + bestAMC + '</span><span class="home-proj-k">best AMC mock — needs a real AIME score to project</span></div>';
    html += '<div class="mock-verdict fail">&#10007; No qualifying AIME mock yet — each AIME point is worth 20 index points, take one for real</div>';
  } else if (bestAIME != null) {
    html += '<div class="home-proj"><span class="home-proj-v">' + bestAIME + '</span><span class="home-proj-k">best AIME mock (/15) — needs an AMC score to project</span></div>';
    html += '<div class="mock-verdict fail">&#10007; No AMC mock yet — take one to complete the projection</div>';
  } else {
    html += '<p class="home-muted">No mock scores yet — take a timed exam to see where you stand.</p>';
  }
  html += '<div class="home-actions"><button class="btn" onclick="go(\'amc-mock\')">AMC 10/12 Mock</button><button class="btn" onclick="go(\'aime-mock\')">AIME Mock</button><button class="btn btn-ai" onclick="aiEstimate()">&#129302; AI Estimate</button></div></div>';
  deriveTopicProgress();
  const todos = [];
  SECTIONS.filter(s => s.type === "topics").forEach(s => s.topics.forEach(cat => cat.items.forEach(item => {
    if (item.status !== "done") todos.push(item);
  })));
  html += '<div class="home-card"><div class="home-card-t">Next up' + (todos.length ? ' <span class="home-card-n">' + todos.length + ' topics to go</span>' : '') + '</div>';
  if (!todos.length) {
    html += '<p class="home-muted">&#10003; Roadmap complete — amazing. Keep sharpening with practice sets and mocks.</p>';
  } else {
    todos.slice(0, 3).forEach(item => {
      const p = item._total ? Math.round(item._solved / item._total * 100) : 0;
      html += '<div class="home-topic"><div class="home-topic-meta"><span class="home-topic-n">' + esc(item.name) + '</span><span class="home-topic-p">' + item._solved + '/' + item._total + '</span></div><div class="home-bar"><div class="home-fill" style="width:' + p + '%"></div></div></div>';
    });
    html += '<div class="home-actions"><button class="btn" onclick="go(\'roadmap\')">Open Roadmap</button></div>';
  }
  html += '</div></div>';
  // Pinned AI estimate card
  if (mest.history.length) {
    const e = mest.history[0];
    const prev = mest.history[1];
    const c = mock.cutoff || 340;
    const mid = e.index[0] + (e.index[1] - e.index[0]) / 2;
    let trend = "";
    if (prev) {
      const pm = prev.index[0] + (prev.index[1] - prev.index[0]) / 2;
      trend = mid > pm ? ' <span style="color:var(--green)">&#9650;</span>' : mid < pm ? ' <span style="color:var(--danger)">&#9660;</span>' : '';
    }
    html += '<div class="home-card"><div class="home-card-t">AI score estimate <span class="home-card-n">' + e.date + (mest.history.length > 1 ? ' &middot; ' + mest.history.length + ' estimates' : '') + '</span></div>';
    html += '<div class="home-stats" style="margin-bottom:8px">';
    html += '<div class="home-stat"><div class="home-stat-v" style="font-size:20px">' + e.amc[0] + '&ndash;' + e.amc[1] + '</div><div class="home-stat-k">AMC 10/12' + (e.amc_central != null ? ' &middot; central ' + e.amc_central : '') + '</div></div>';
    html += '<div class="home-stat"><div class="home-stat-v" style="font-size:20px">' + e.aime[0] + '&ndash;' + e.aime[1] + '</div><div class="home-stat-k">AIME' + (e.aime_central != null ? ' &middot; central ' + e.aime_central : '') + '</div></div>';
    html += '<div class="home-stat"><div class="home-stat-v" style="font-size:20px">' + e.index[0] + '&ndash;' + e.index[1] + ' <span style="font-size:13px;color:var(--muted)">vs ' + c + '</span>' + trend + '</div><div class="home-stat-k">USAJMO index</div></div>';
    html += '</div>';
    if (e.levers.length) {
      html += '<div class="home-levers">';
      e.levers.forEach((l, i) => { html += '<div class="home-lever"><span class="home-lever-n">' + (i + 1) + '</span> ' + esc(l) + '</div>'; });
      html += '</div>';
    }
    html += '<div class="home-actions"><button class="btn btn-ai" onclick="aiEstimate()">&#8635; Re-run estimate</button></div></div>';
  }
  let jump = null, jumpLeft = 0;
  for (const s of SECTIONS) {
    if (s.type !== "prac") continue;
    let u = 0;
    (s.levels || []).forEach(l => (l.probs || []).forEach(p => { if (!done(s.id, p[0])) u++; }));
    if (u > 0) { jump = s; jumpLeft = u; break; }
  }
  html += '<div class="home-card"><div class="home-card-t">Jump back in</div>';
  html += '<div class="home-actions">';
  if (jump) html += '<button class="btn btn-primary" onclick="go(\'' + jump.id + '\')">' + esc(jump.title) + ' &mdash; ' + jumpLeft + ' left</button>';
  html += '<button class="btn" onclick="go(\'ai-tutor\')">Ask the AI Tutor</button>';
  html += '<button class="btn" onclick="go(\'comp\')">Competition Problems</button>';
  html += '</div></div>';
  main.innerHTML = html;
}

// ===== SRS (Spaced Repetition) Flashcards =====
let srsState = { cards: [], idx: 0, showingBack: false, filter: 'due', stats: {} };

function renderSRS(main, sec) {
  if (!srsState.cards || !srsState.cards.length) {
    srsState.cards = [];
    srsState.idx = 0;
    main.innerHTML = '<h2>' + sec.title + '</h2><p class="subtitle">' + (sec.sub || '') + '</p><div class="srs-empty">Loading cards...</div>';
    (async () => {
      srsState.cards = await fetchSrsCards('due');
      srsState.stats = await fetchSrsStats();
      render();
    })();
    return;
  }
  const filter = srsState.filter || 'due';
  const now = Date.now();
  let displayCards = srsState.cards;
  if (filter === 'due') displayCards = srsState.cards.filter(c => c.next_review <= now);
  else if (filter === 'new') displayCards = srsState.cards.filter(c => c.repetitions === 0);
  else if (filter === 'learning') displayCards = srsState.cards.filter(c => c.repetitions > 0 && c.next_review <= now);
  const curCard = displayCards[srsState.idx % displayCards.length];
  let html = '<h2>' + sec.title + '</h2><p class="subtitle">' + (sec.sub || '') + '</p>';
  html += '<div class="srs-stats-row">';
  html += '<span class="srs-stat">Due: <b>' + (srsState.stats.due || 0) + '</b></span>';
  html += '<span class="srs-stat">New: <b>' + (srsState.stats.new || 0) + '</b></span>';
  html += '<span class="srs-stat">Learned: <b>' + (srsState.stats.learned || 0) + '</b></span>';
  html += '<span class="srs-stat">Total: <b>' + (srsState.stats.total || 0) + '</b></span>';
  html += '</div>';
  html += '<div class="srs-filter-bar">';
  ['due', 'new', 'learning', 'all'].forEach(f => {
    html += '<button class="srs-filter-pill' + (f === filter ? ' active' : '') + '" onclick="setSrsFilter(\'' + f + '\')">' + f.charAt(0).toUpperCase() + f.slice(1) + '</button>';
  });
  html += '</div>';
  if (!curCard) {
    html += '<div class="srs-empty">No cards for filter: <b>' + filter + '</b>. Add some flashcards or switch filters.</div>';
    html += '<div class="srs-actions"><button class="btn btn-primary" onclick="addSrsCardForm()">+ Add Flashcard</button></div>';
    main.innerHTML = html;
    return;
  }
  const isDone = srsState.showingBack;
  const reps = curCard.repetitions || 0;
  const interval = curCard.interval || 0;
  const ef = (curCard.ef || 2.5).toFixed(2);
  html += '<div class="srs-card-wrapper">';
  html += '<div class="srs-card' + (isDone ? ' flipped' : '') + '">';
  html += '<div class="srs-card-face srs-card-front">';
  html += '<div class="srs-card-q">' + R(curCard.front) + '</div>';
  html += '<div class="srs-card-meta"><span class="srs-badge">EF: ' + ef + '</span><span class="srs-badge">Interval: ' + interval + 'd</span><span class="srs-badge">Reps: ' + reps + '</span></div>';
  html += '</div>';
  html += '<div class="srs-card-face srs-card-back" style="display:' + (isDone ? 'block' : 'none') + '">';
  html += '<div class="srs-card-a">' + R(curCard.back) + '</div>';
  html += '</div>';
  html += '</div>';
  if (!isDone) {
    html += '<div class="srs-flip-hint">Click card or press Space to flip</div>';
  }
  if (isDone) {
    html += '<div class="srs-rate-bar">';
    const qualityLabels = ['0 - Again', '1 - Hard', '2 - Good', '3 - Easy', '4 - Perfect', '5 - Easy'];
    [0,1,2,3,4,5].forEach(q => {
      html += '<button class="srs-rate-btn srs-q' + q + '" onclick="rateSrsCard(' + q + ')">' + qualityLabels[q] + '</button>';
    });
    html += '</div>';
  } else {
    html += '<div class="srs-flip-actions"><button class="btn btn-primary" onclick="flipSrsCard()">Show Answer</button></div>';
  }
  html += '<div class="srs-nav">';
  html += '<button class="btn" onclick="prevSrsCard()">&#9664; Prev</button>';
  html += '<span class="srs-card-counter">' + (srsState.idx % displayCards.length + 1) + ' / ' + displayCards.length + '</span>';
  html += '<button class="btn" onclick="nextSrsCard()">Next &#9654;</button>';
  html += '</div>';
  html += '<div class="srs-actions"><button class="btn btn-primary" onclick="addSrsCardForm()">+ Add Flashcard</button></div>';
  main.innerHTML = html;
  setTimeout(() => {
    const ta = document.getElementById('srs-new-front');
    if (ta) ta.focus();
  }, 100);
}

function renderSRSBlank(main, sec, msg) {
  let html = '<h2>' + sec.title + '</h2><p class="subtitle">' + (sec.sub || '') + '</p>';
  html += '<div class="srs-empty">' + msg + '</div>';
  html += '<div class="srs-actions"><button class="btn btn-primary" onclick="addSrsCardForm()">+ Add Flashcard</button></div>';
  main.innerHTML = html;
}

async function fetchSrsCards(filter) {
  try {
    const resp = await fetch(API_BASE + '/api/srs/cards?filter=' + filter, { headers: { 'Authorization': 'Bearer ' + (authToken || '') } });
    const cards = await resp.json();
    srsState.cards = cards;
    srsState.idx = 0;
    return cards;
  } catch (e) { return []; }
}

async function fetchSrsStats() {
  try {
    const resp = await fetch(API_BASE + '/api/srs/stats', { headers: { 'Authorization': 'Bearer ' + (authToken || '') } });
    return await resp.json();
  } catch (e) { return { total: 0, due: 0, learned: 0, new: 0 }; }
}

function getSrsStatsSync() { return srsState.stats; }

function setSrsFilter(f) { srsState.filter = f; srsState.idx = 0; render(); }

async function addSrsCardForm() {
  const main = document.getElementById('main');
  let html = '<h2>Add Flashcard</h2>';
  html += '<div class="proof-pane-left">';
  html += '<div class="proof-header">New Flashcard</div>';
  html += '<label>Front (question/lemma):</label>';
  html += '<textarea id="srs-new-front" rows="4" placeholder="e.g. AM-GM inequality: For non-negative reals..."></textarea>';
  html += '<label style="margin-top:10px">Back (answer/proof):</label>';
  html += '<textarea id="srs-new-back" rows="6" placeholder="AM-GM: (a+b)/2 &gt;= sqrt(ab), equality when a=b"></textarea>';
  html += '<label style="margin-top:10px">Tags (comma-separated):</label>';
  html += '<input type="text" id="srs-new-tags" placeholder="algebra, inequality, am-gm">';
  html += '<label style="margin-top:10px">Category:</label>';
  html += '<input type="text" id="srs-new-category" placeholder="e.g. Algebra">';
  html += '<div class="srs-btn-row" style="margin-top:12px">';
  html += '<button class="btn btn-primary" onclick="saveSrsCard()">Save Card</button>';
  html += '<button class="btn" onclick="renderSRS(document.getElementById(\'main\'), document.querySelector(\'.nav-item.active\'))">Cancel</button>';
  html += '</div></div></div>';
  main.innerHTML = html;
}

async function saveSrsCard() {
  const front = document.getElementById('srs-new-front').value.trim();
  const back = document.getElementById('srs-new-back').value.trim();
  const tags = (document.getElementById('srs-new-tags').value || '').split(',').map(t => t.trim()).filter(t => t);
  const category = document.getElementById('srs-new-category').value.trim();
  if (!front || !back) { alert('Front and back required'); return; }
  try {
    await fetch(API_BASE + '/api/srs/cards', {
      method: 'POST', headers: { 'Content-Type': 'application/json', 'Authorization': 'Bearer ' + (authToken || '') },
      body: JSON.stringify({ front, back, tags, category })
    });
    srsState.cards = await fetchSrsCards(srsState.filter || 'due');
    srsState.idx = 0;
    render();
  } catch (e) { alert('Save failed: ' + e.message); }
}

async function rateSrsCard(q) {
  const cards = srsState.cards.filter(c => c.next_review <= Date.now() || c.repetitions === 0);
  const card = cards[srsState.idx % cards.length];
  if (!card) return;
  try {
    const result = await fetch(API_BASE + '/api/srs/review', {
      method: 'POST', headers: { 'Content-Type': 'application/json', 'Authorization': 'Bearer ' + (authToken || '') },
      body: JSON.stringify({ cardId: card.id, quality: q })
    });
    const data = await result.json();
    srsState.idx++;
    render();
  } catch (e) { alert('Review failed: ' + e.message); }
}

function flipSrsCard() { srsState.showingBack = !srsState.showingBack; render(); }

function prevSrsCard() { srsState.idx = (srsState.idx - 1 + srsState.cards.length) % srsState.cards.length; srsState.showingBack = false; render(); }

function nextSrsCard() { srsState.idx = (srsState.idx + 1) % srsState.cards.length; srsState.showingBack = false; render(); }

// ===== Boot (after all state declarations) =====
let mest = { history: [] };
try { mest = JSON.parse(localStorage.getItem("mest") || "{}"); } catch (e) {}
if (!mest.history) mest.history = [];
applyCompact();
render();
renderAuthBar();
ensureShell();
refreshDay();
maybeBadges(false);
syncLoad().then(() => {
  render();
  renderAuthBar();
  (async () => {
    srsState.cards = await fetchSrsCards('due');
    srsState.stats = await fetchSrsStats();
    render();
  })();
});
const CHAT_API = "https://hub.laxmiang.work.gd/omniroute/v1/chat/completions";
const CHAT_MODELS = [
  ["auto/coding:free", "Free (best)"],
  ["auto/best-free", "Free (chat)"],
  ["auto/best-reasoning", "Paid (smartest)"],
  ["nvidia/nemotron-3.5-super-120b-a12b", "Nemotron 3.5 Super 120B"]
];
const CHAT_SYSTEM = "You are a patient math tutor helping a student prepare for AMC 10, AMC 12, AIME, and USAJMO (their qualification index is AMC 10 score + 20 x AIME score, cutoff ~340). HARD RULES: NEVER give the final answer to a practice problem directly. Always respond with hints, leading questions, and the next step only — never the full solution and never the final answer. If the student asks for the answer outright, politely decline and offer the next hint instead. The student must reach the answer themselves; your job is to coach. Use LaTeX math with \\( ... \\) for inline and \\[ ... \\] for display math. Keep answers focused and not overly long.";
let chat = { msgs: [], model: "auto/coding:free" };
try { chat = JSON.parse(localStorage.getItem("mchat") || "{}"); } catch (e) {}
if (!chat.msgs) chat.msgs = [];
if (!chat.model || chat.model === "auto/best-reasoning" || chat.model === "auto/best-free") chat.model = "auto/coding:free"; // default: free model
let chatBusy = false;
let chatAbort = null;
let aiCtx = null; // { sid, pid, title, prompt } — active problem context for the tutor
function chatSave() {
  localStorage.setItem("mchat", JSON.stringify({ msgs: chat.msgs.slice(-60), model: chat.model }));
}
function chatR(s) {
  try { return R(s); } catch (e) { return esc(s); }
}
function esc(s) {
  return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}
function renderChat(main, sec) {
  let html = '<h2>' + sec.title + '</h2><p class="subtitle">' + sec.sub + '</p>';
  html += '<div class="chat-box" id="chat-box">';
  if (!chat.msgs.length) {
    html += '<div class="chat-empty">Ask for a hint, an explanation, or a strategy. Try: "Walk me through AM-GM for this problem: find the minimum of x + 1/x for x &gt; 0."</div>';
  } else {
    chat.msgs.forEach(m => {
      html += '<div class="chat-msg ' + m.role + '"><div class="chat-bubble">' + (m.role === "user" ? esc(m.content) : chatR(m.content)) + '</div></div>';
    });
  }
  html += '<div id="chat-stream"></div>';
  html += '</div>';
  html += '<div class="chat-input-row">';
  if (aiCtx) {
    const preview = aiCtx.prompt.replace(/\\[\[()\]]/g, "").slice(0, 90);
    html += '<div class="chat-ctx" title="' + esc(aiCtx.prompt) + '"><span class="chat-ctx-tag">&#129302; ' + esc(aiCtx.title) + '</span> ' + esc(preview) + (aiCtx.prompt.length > 90 ? '…' : '') + ' <button class="chat-ctx-x" onclick="aiCtx=null;render()" title="Drop this problem">&#10005;</button></div>';
  }
  html += '<textarea id="chat-in" rows="2" placeholder="Ask the AI tutor..." onkeydown="if(event.key===\'Enter\'&&!event.shiftKey){event.preventDefault();sendChat()}"></textarea>';
  html += '<button class="btn btn-primary" id="chat-send" onclick="sendChat()">Send</button>';
  html += '<button class="btn" onclick="clearChat()">Clear</button>';
  html += '<select id="chat-model" class="chat-model" onchange="chat.model=this.value;chatSave()">';
  CHAT_MODELS.forEach(cm => {
    html += '<option value="' + cm[0] + '"' + (chat.model === cm[0] ? ' selected' : '') + '>' + cm[1] + '</option>';
  });
  html += '</select>';
  html += '</div>';
  main.innerHTML = html;
  const box = document.getElementById("chat-box");
  if (box) box.scrollTop = box.scrollHeight;
}
function clearChat() {
  chat.msgs = [];
  aiCtx = null;
  chatSave();
  render();
}
function aiHelp(sid, pid) {
  // Jump to the AI tutor with this problem in context.
  const sec = SECTIONS.find(x => x.id === sid);
  if (!sec) return;
  let prompt = "", ans = "";
  for (const l of sec.levels || []) {
    const p = (l.probs || []).find(q => q && q[0] === pid);
    if (p) { prompt = p[1]; ans = String(p[3] || "").split("|")[0]; break; }
  }
  aiCtx = { sid, pid, title: sec.title.replace(/ — (Lesson|Practice)$/i, ""), prompt, ans };
  go("ai-tutor");
}
function aiEstimate() {
  // Ask the AI tutor to estimate AMC/AIME/USAJMO scores from real practice stats.
  let correct = 0, wrong = 0;
  Object.keys(checkStates).forEach(k => { if (checkStates[k] === "correct") correct++; else wrong++; });
  const acc = (correct + wrong) ? Math.round(correct / (correct + wrong) * 100) : null;
  const bestAMC = amc.history.length ? Math.max.apply(null, amc.history.map(h => h.score)) : null;
  const bestAIME = mock.history.length ? Math.max.apply(null, mock.history.map(h => h.score)) : null;
  deriveTopicProgress();
  let topicsDone = 0, topicsTotal = 0;
  SECTIONS.filter(s => s.type === "topics").forEach(s => s.topics.forEach(cat => cat.items.forEach(item => { topicsTotal++; if (item.status === "done") topicsDone++; })));
  let compSolved = 0;
  SECTIONS.filter(s => s.type === "prac").forEach(s => (s.levels || []).forEach(l => (l.probs || []).forEach(p => { if (sols[s.id + "-" + p[0]]) compSolved++; })));
  // Difficulty bands: easy <5, mid 5-7, hard 7+ (uses problem difficulty p[6] where rated)
  const diffMap = {};
  SECTIONS.filter(s => s.type === "prac").forEach(s => (s.levels || []).forEach(l => (l.probs || []).forEach(p => { diffMap[s.id + "-" + p[0]] = p[6]; })));
  const bands = { easy: [0, 0], mid: [0, 0], hard: [0, 0] };
  Object.keys(checkStates).forEach(k => {
    const d = diffMap[k];
    if (d == null) return;
    const b = d < 5 ? "easy" : d < 7 ? "mid" : "hard";
    bands[b][1]++;
    if (checkStates[k] === "correct") bands[b][0]++;
  });
  const diffLabel = { easy: "(<5)", mid: "(5-7)", hard: "(7+)" };
  const diffLine = Object.keys(bands).filter(b => bands[b][1] > 0).map(b => b + diffLabel[b] + " " + bands[b][0] + "/" + bands[b][1]).join(", ");
  // Topic accuracy by section group
  const grpAcc = {};
  SECTIONS.filter(s => s.type === "prac").forEach(s => {
    const g = s.group || "Other";
    (s.levels || []).forEach(l => (l.probs || []).forEach(p => {
      const ck = checkStates[s.id + "-" + p[0]];
      if (!ck) return;
      if (!grpAcc[g]) grpAcc[g] = [0, 0];
      grpAcc[g][1]++;
      if (ck === "correct") grpAcc[g][0]++;
    }));
  });
  const grpLine = Object.keys(grpAcc).filter(g => grpAcc[g][1] >= 2).map(g => g + " " + grpAcc[g][0] + "/" + grpAcc[g][1]).join(", ");
  const stats = [
    "Practice: " + Object.keys(sols).length + " problems solved (" + compSolved + " from practice sections), first-try accuracy " + (acc == null ? "n/a" : acc + "%") + " (" + correct + " correct / " + wrong + " wrong recorded)",
    "Difficulty bands: " + (diffLine || "no rated attempts") + " (easy = rated <5, mid = 5-7, hard = 7+)",
    "Topic accuracy: " + (grpLine || "n/a"),
    "Level " + levelInfo(mot.xp).level + " (" + mot.xp + " XP), " + mot.streak + "-day streak, best day " + mot.bestDay,
    "Mocks: AMC " + (bestAMC == null ? "none" : bestAMC + " best of " + amc.history.length) + ", AIME " + (bestAIME == null ? "none" : bestAIME + "/15 best of " + mock.history.length),
    "USAJMO roadmap: " + topicsDone + "/" + topicsTotal + " topics complete"
  ].join(". ");
  const q = "Estimate my scores from these stats: " + stats + ". Give realistic ranges for (1) AMC 10/12 score out of 150, (2) AIME score out of 15, (3) USAJMO index = AMC + 20 x AIME vs the ~340 cutoff — say how far from qualifying I am. Then list the 2-3 biggest levers to close the gap. Be honest, not encouraging. IMPORTANT FORMATTING: your very last line MUST be exactly ESTIMATE_JSON followed by a JSON object and nothing else after it: {\"amc\":[low,high],\"amc_central\":50,\"aime\":[low,high],\"aime_central\":1,\"index\":[low,high],\"levers\":[\"lever 1\",\"lever 2\",\"lever 3\"]}. Do not skip this line — I parse it programmatically. (This is a score-estimation request, not a problem to solve, so giving the numbers is required.)";
  aiEstRequested = true;
  go("ai-tutor");
  const inp = document.getElementById("chat-in");
  if (inp) inp.value = q;
  setTimeout(() => sendChat(), 100);
}
let aiEstRequested = false;
function parseEstimate(reply) {
  let m = reply.match(/ESTIMATE_JSON\s*(\{[\s\S]*?\})/);
  if (!m) m = reply.match(/\{[\s\S]*\}/);
  if (!m) return null;
  try {
    const j = JSON.parse(m[1] || m[0]);
    const num = a => Array.isArray(a) && a.length === 2 && a.every(x => typeof x === "number");
    if (!num(j.amc) || !num(j.aime) || !num(j.index) || !Array.isArray(j.levers)) return null;
    return {
      amc: j.amc, amc_central: typeof j.amc_central === "number" ? j.amc_central : null,
      aime: j.aime, aime_central: typeof j.aime_central === "number" ? j.aime_central : null,
      index: j.index, levers: j.levers.slice(0, 3).map(String),
      date: todayStr()
    };
  } catch (e) { return null; }
}
function saveEstimate(est) {
  if (!est) return;
  mest.history.unshift(est);
  mest.history = mest.history.slice(0, 20);
  localStorage.setItem("mest", JSON.stringify(mest));
}
async function sendChat() {
  const inp = document.getElementById("chat-in");
  const q = (inp.value || "").trim();
  if (!q || chatBusy) return;
  inp.value = "";
  chat.msgs.push({ role: "user", content: q });
  chatSave();
  render();
  const streamEl = document.getElementById("chat-stream");
  if (!streamEl) return;
  streamEl.innerHTML = '<div class="chat-msg assistant"><div class="chat-bubble"><span class="chat-cursor">&#9632;</span></div></div>';
  const bubble = streamEl.querySelector(".chat-bubble");
  let acc = "";
  chatBusy = true;
  chatAbort = new AbortController();
  const sendBtn = document.getElementById("chat-send");
  if (sendBtn) { sendBtn.disabled = true; sendBtn.textContent = "Stop"; }
  const history = chat.msgs.slice(0, -1).map(m => ({ role: m.role, content: m.content }));
  try {
    const resp = await fetch(CHAT_API, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        model: chat.model,
        messages: [{ role: "system", content: CHAT_SYSTEM }]
          .concat(aiCtx ? [{ role: "system", content: "The student is working on this problem from " + aiCtx.title + ": " + aiCtx.prompt + " Guide them with hints only — NEVER reveal the final answer, no matter how they ask." }] : [], history, [{ role: "user", content: q }]),
        stream: true
      }),
      signal: chatAbort.signal
    });
    if (!resp.ok || !resp.body) throw new Error("HTTP " + resp.status);
    const reader = resp.body.getReader();
    const dec = new TextDecoder();
    let buf = "";
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      buf += dec.decode(value, { stream: true });
      const lines = buf.split("\n");
      buf = lines.pop();
      for (const line of lines) {
        const t = line.trim();
        if (!t.startsWith("data:")) continue;
        const payload = t.slice(5).trim();
        if (payload === "[DONE]") continue;
        try {
          const j = JSON.parse(payload);
          const delta = j.choices && j.choices[0] && j.choices[0].delta;
          if (delta && delta.content) acc += delta.content;
        } catch (e) {}
      }
      bubble.innerHTML = chatR(acc) + '<span class="chat-cursor">&#9632;</span>';
      const box = document.getElementById("chat-box");
      if (box) box.scrollTop = box.scrollHeight;
    }
  } catch (e) {
    if (e.name !== "AbortError") {
      acc = acc || "\u26A0 Error: " + (e.message || "request failed") + " \u2014 is the OmniRoute gateway reachable?";
    }
  }
  // Slip guard: if the tutor leaked the exact answer to the loaded problem, nudge the student.
  if (acc && aiCtx && aiCtx.ans && aiCtx.ans.length >= 3 && acc.indexOf(aiCtx.ans) !== -1) {
    acc += '<span class="chat-nudge">&#9888; The answer slipped out — try to reach it yourself! Ask for the next hint instead.</span>';
  }
  // Pinned estimate: if this reply came from aiEstimate and carries ESTIMATE_JSON, save + notify.
  if (acc && aiEstRequested) {
    const est = parseEstimate(acc);
    if (est) {
      aiEstRequested = false;
      saveEstimate(est);
      toast("Estimate pinned on Home", "xp");
    }
  }
  bubble.innerHTML = acc ? chatR(acc) : "";
  if (acc) {
    chat.msgs.push({ role: "assistant", content: acc });
    chatSave();
  }
  chatBusy = false;
  chatAbort = null;
  if (sendBtn) { sendBtn.disabled = false; sendBtn.textContent = "Send"; }
  const box = document.getElementById("chat-box");
  if (box) box.scrollTop = box.scrollHeight;
}
function stopChat() {
  if (chatAbort) { chatAbort.abort(); chatAbort = null; }
}

// ===== Lean 4 Proof Sketcher =====
function renderProof(main, sec) {
  const saved = localStorage.getItem('lean-proof-code-' + sec.id) || '';
  let html = '<h2>' + sec.title + '</h2><p class="subtitle">' + (sec.sub || '') + '</p>';
  html += '<div class="proof-split">';
  html += '<div class="proof-pane-left">';
  html += '<div class="proof-header">Lean 4 Code</h3>';
  html += '<textarea id="lean-proof-code" rows="20" spellcheck="false" placeholder="import Olympiad\n\ntheorem my_proof : True := by\n  sorry\n">' + esc(saved) + '</textarea>';
  html += '<div class="proof-btn-row">';
  html += '<button class="btn btn-primary" onclick="getLeanGoal()">Get Goals</button>';
  html += '<button class="btn" onclick="getLeanTacticHint()">AI Tactic Hint</button>';
  html += '<button class="btn" onclick="clearProof()">Clear</button>';
  html += '</div>';
  html += '<div id="lean-goal-output"></div>';
  html += '<div id="lean-hint-output"></div>';
  html += '</div>';
  html += '<div class="proof-pane-right">';
  html += '<div class="proof-header">Current Goals</h3>';
  html += '<div id="lean-goals"></div>';
  html += '</div>';
  html += '</div>';
  html += '</div>';
  main.innerHTML = html;

  const ta = document.getElementById('lean-proof-code');
  if (ta) ta.addEventListener('input', function() {
    localStorage.setItem('lean-proof-code-' + sec.id, this.value);
  });
}

async function getLeanGoal() {
  const ta = document.getElementById('lean-proof-code');
  const goalEl = document.getElementById('lean-goals');
  if (!ta || !ta.value.trim()) {
    if (goalEl) goalEl.innerHTML = '<p class="error">Enter Lean code first.</p>';
    return;
  }
  const goEl = document.getElementById('lean-goal-output');
  if (goEl) goEl.innerHTML = '<div class="loading">Checking with Lean...</div>';
  try {
    const resp = await fetch(API_BASE + '/api/lean-goal', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ code: ta.value })
    });
    const data = await resp.json();
    if (data.success && data.errors.length === 0) {
      if (goalEl) goalEl.innerHTML = '<p class="success">✓ No errors — proof compiles cleanly.</p>';
      if (goEl) goEl.innerHTML = '';
    } else {
      let html = '';
      if (data.errors && data.errors.length) {
        data.errors.forEach(e => {
          html += '<div class="goal-error"><span class="err-line">L' + e.line + ':' + e.col + '</span>' + esc(e.message) + '</div>';
        });
      }
      if (goalEl) goalEl.innerHTML = html || '<p>No goals detected.</p>';
      if (goEl) goEl.innerHTML = '<div class="loading">Raw output: <pre>' + esc(data.output || '') + '</pre></div>';
    }
  } catch (e) {
    if (goalEl) goalEl.innerHTML = '<p class="error">Error: ' + esc(e.message || 'Unknown error') + '</p>';
  }
}

async function getLeanTacticHint() {
  const ta = document.getElementById('lean-proof-code');
  const goalEl = document.getElementById('lean-goals');
  if (!ta || !ta.value.trim()) return;
  const goalText = goalEl ? goalEl.textContent.replace(/\s+/g, ' ').trim() : '';
  const hintEl = document.getElementById('lean-hint-output');
  if (hintEl) hintEl.innerHTML = '<div class="loading">Asking AI for tactic hint...</div>';
  try {
    const resp = await fetch(API_BASE + '/api/lean-tactic-hint', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ code: ta.value, goal: goalText })
    });
    const data = await resp.json();
    if (hintEl) hintEl.innerHTML = '<div class="hint-box">' + esc(data.hint || 'No hint available') + '</div>';
  } catch (e) {
    if (hintEl) hintEl.innerHTML = '<p class="error">Hint error: ' + esc(e.message || 'Unknown error') + '</p>';
  }
}

function clearProof() {
  const ta = document.getElementById('lean-proof-code');
  if (ta) {
    ta.value = '';
    localStorage.setItem('lean-proof-code-' + (document.getElementById('main') ? '' : ''), '');
  }
  const goalEl = document.getElementById('lean-goals');
  if (goalEl) goalEl.innerHTML = '';
  const hintEl = document.getElementById('lean-hint-output');
  if (hintEl) hintEl.innerHTML = '';
  const goEl = document.getElementById('lean-goal-output');
  if (goEl) goEl.innerHTML = '';
}

// ===== Boot (after all state declarations) =====
applyCompact();
render();
renderAuthBar();
ensureShell();
refreshDay();
maybeBadges(false);
syncLoad().then(() => {
  render();
  renderAuthBar();
});

// timer tick
setInterval(() => {
  if (mock.active && !mock.active.submitted) {
    const el = document.getElementById("mock-t");
    if (el) el.textContent = fmtTime(mockRemaining());
    if (mockRemaining() <= 0) submitMock(true);
  }
  if (amc.active && !amc.active.submitted) {
    const el = document.getElementById("amc-t");
    if (el) el.textContent = fmtTime(amcRemaining());
    if (amcRemaining() <= 0) submitMockAMC(true);
  }
}, 1000);

function updateThemeBtn() {
  const dark = document.documentElement.getAttribute("data-theme") === "midnight";
  const b = document.getElementById("theme-btn"); if (b) b.textContent = dark ? "\u2600\ufe0f" : "\uD83C\uDF19";
  const m = document.querySelector(".mobile-theme"); if (m) m.textContent = dark ? "\u2600\ufe0f" : "\uD83C\uDF19";
}
function toggleTheme() {
  const dark = document.documentElement.getAttribute("data-theme") === "midnight";
  if (dark) document.documentElement.removeAttribute("data-theme");
  else document.documentElement.setAttribute("data-theme", "midnight");
  let u = {};
  try { u = JSON.parse(localStorage.getItem("math_ui") || "{}"); } catch (e) {}
  u.theme = dark ? "light" : "midnight";
  localStorage.setItem("math_ui", JSON.stringify(u));
  updateThemeBtn();
}

function renderAuthBar() {
  const b = document.getElementById('auth-topbar');
  if (!b) return;
  if (authToken && authUser) {
    b.innerHTML = '<span style="color:var(--muted);font-size:12px;margin-right:6px;">' + esc(authUser) + '</span>' +
      '<button class="btn btn-ghost" onclick="logout()">Sign out</button>';
  } else {
    b.innerHTML = '<button class="btn btn-primary" onclick="showLoginModal()">Sign in</button>' +
      '<button class="btn" onclick="showLoginModal()">Sign up</button>';
  }
}

function escHtml(s) {
  return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
}

function showLoginModal() {
  const m = document.getElementById('auth-modal');
  if (!m) return;
  m.style.display = 'flex';
}

function closeAuthModal() {
  const m = document.getElementById('auth-modal');
  if (!m) return;
  m.style.display = 'none';
}

// PWA: register service worker (relative path works on hub /math/ and GH Pages)
if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('sw.js').catch((err) => {
      console.warn('SW registration failed (offline/install may be unavailable):', err);
    });
  });
}


