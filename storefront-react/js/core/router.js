/* ============================================================
   UTILE® — Router: hash routing with liquid scene transitions
   View handlers return an HTML string or { html, init }.
   ============================================================ */

const view = () => document.getElementById('view');
const overlay = () => document.querySelector('.liquid-overlay');

const routes = [];
let cleanups = [];
let firstLoad = true;
let navigating = false;

export function registerRoute(pattern, handler) {
  const keys = [];
  const regex = new RegExp(
    '^' +
      pattern.replace(/:[^/]+/g, (m) => { keys.push(m.slice(1)); return '([^/]+)'; }) +
      '$'
  );
  routes.push({ regex, keys, handler });
}

export function parseHash() {
  const raw = location.hash.replace(/^#/, '') || '/';
  const [path, queryStr] = raw.split('?');
  const query = Object.fromEntries(new URLSearchParams(queryStr || ''));
  return { path: path || '/', query, raw };
}

export function onCleanup(fn) { cleanups.push(fn); }

function runCleanups() {
  cleanups.forEach((fn) => { try { fn(); } catch (e) { console.warn('cleanup failed', e); } });
  cleanups = [];
  if (window.ScrollTrigger) ScrollTrigger.getAll().forEach((st) => st.kill());
  if (window.gsap) gsap.globalTimeline.clear();
}

export function go(hash) {
  if (location.hash === hash) return;
  location.hash = hash;
}

/* Re-render the current route in place (used when region/currency changes). */
export async function refreshRoute() {
  if (navigating) return;
  const { path, query, raw } = parseHash();
  const match = routes.find((r) => r.regex.test(path));
  const params = {};
  if (match) {
    const m = path.match(match.regex);
    match.keys.forEach((k, i) => { params[k] = decodeURIComponent(m[i + 1]); });
  }
  const handler = match ? match.handler : (ctx) => import('../views/pages.js').then((m) => m.notFound(ctx));
  const res = await handler({ ...params, query });
  const html = typeof res === 'string' ? res : res.html;
  const init = typeof res === 'string' ? null : res.init;
  runCleanups();
  const el = view();
  el.innerHTML = html;
  window.scrollTo(0, 0);
  el.scrollTop = 0;
  updateNav(raw);
  if (init) init(el);
}

async function handleRoute() {
  if (navigating) return;
  navigating = true;

  const { path, query, raw } = parseHash();
  const match = routes.find((r) => r.regex.test(path));
  const params = {};
  if (match) {
    const m = path.match(match.regex);
    match.keys.forEach((k, i) => { params[k] = decodeURIComponent(m[i + 1]); });
  }

  const handler = match ? match.handler : (ctx) => import('../views/pages.js').then((m) => m.notFound(ctx));
  const res = await handler({ ...params, query });
  const html = typeof res === 'string' ? res : res.html;
  const init = typeof res === 'string' ? null : res.init;

  if (!firstLoad) {
    overlay().classList.add('is-active');
    await new Promise((r) => setTimeout(r, 520)); // blob covers screen
  }

  runCleanups();
  const el = view();
  el.innerHTML = html;
  window.scrollTo(0, 0);
  el.scrollTop = 0;
  updateNav(raw);

  document.title = el.dataset.title
    ? `${el.dataset.title} — UTILE®`
    : 'UTILE® — Useful Objects, Chosen with Intent';

  if (init) init(el);

  if (!firstLoad) {
    await new Promise((r) => setTimeout(r, 700));
    overlay().classList.remove('is-active');
  } else {
    firstLoad = false;
    document.body.classList.add('is-ready');
  }
  navigating = false;
}

function updateNav(raw) {
  document.querySelectorAll('.main-nav a').forEach((a) => {
    const href = '#' + raw;
    a.classList.toggle('is-current', a.getAttribute('href') === href);
  });
}

export function bootRouter() {
  window.addEventListener('hashchange', handleRoute);

  document.addEventListener('click', (e) => {
    const a = e.target.closest('a[data-link]');
    if (!a) return;
    const href = a.getAttribute('href');
    if (!href || href.startsWith('http') || href.startsWith('mailto')) return;
    e.preventDefault();
    if (parseHash().raw === href.replace(/^#/, '')) return;
    go(href.replace(/^#/, ''));
  });

  handleRoute();
}
