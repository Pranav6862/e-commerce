/* ============================================================
   UTILE® — Application bootstrap
   Header, region picker, cart drawer, global delegation, router
   ============================================================ */

import { gsap, ScrollTrigger, Lenis } from './core/gsap.js';
import { store } from './core/store.js';
import { REGIONS, CATEGORIES } from './data/site.js';
import { toast, burst, icon } from './core/ui.js';
import { initCursor } from './core/cursor.js';
import { registerRoute, bootRouter, refreshRoute, go } from './core/router.js';

import { render as home } from './views/home.js';
import { render as collection } from './views/collection.js';
import { render as product } from './views/product.js';
import { render as checkout } from './views/checkout.js';
import { about, shipping, returns, faq, privacy, terms, contact, journalIndex, journalArticle } from './views/pages.js';

gsap.registerPlugin(ScrollTrigger);

const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ---------------- Routes ---------------- */
registerRoute('/', home);
registerRoute('/shop', collection);
registerRoute('/product/:slug', product);
registerRoute('/checkout', checkout);
registerRoute('/journal', journalIndex);
registerRoute('/journal/:slug', journalArticle);
registerRoute('/about', about);
registerRoute('/contact', contact);
registerRoute('/shipping', shipping);
registerRoute('/returns', returns);
registerRoute('/faq', faq);
registerRoute('/privacy', privacy);
registerRoute('/terms', terms);

/* ---------------- Smooth scroll ---------------- */
let lenis = null;
if (!reduced && Lenis) {
  lenis = new Lenis({ lerp: 0.1, wheelMultiplier: 1.05 });
  lenis.on('scroll', ScrollTrigger.update);
  gsap.ticker.add((time) => lenis.raf(time * 1000));
  gsap.ticker.lagSmoothing(0);
}

/* ---------------- Header ---------------- */
const header = document.getElementById('siteHeader');
const onHeaderScroll = () => header.classList.toggle('is-scrolled', scrollY > 24);
window.addEventListener('scroll', onHeaderScroll, { passive: true });
onHeaderScroll();

/* ---------------- Mobile menu ---------------- */
const menuBtn = document.getElementById('menuBtn');
const mobileMenu = document.getElementById('mobileMenu');
function setMenu(open) {
  menuBtn.classList.toggle('is-open', open);
  mobileMenu.classList.toggle('is-open', open);
  menuBtn.setAttribute('aria-expanded', open);
  mobileMenu.setAttribute('aria-hidden', !open);
  document.body.style.overflow = open ? 'hidden' : '';
}
menuBtn.addEventListener('click', () => setMenu(!mobileMenu.classList.contains('is-open')));
mobileMenu.addEventListener('click', (e) => { if (e.target.closest('a')) setMenu(false); });

/* ---------------- Region picker ---------------- */
const regionBtn = document.getElementById('regionBtn');
const regionMenu = document.getElementById('regionMenu');
const regionFlag = document.getElementById('regionFlag');
const regionCurrency = document.getElementById('regionCurrency');

function renderRegionPicker() {
  regionFlag.textContent = store.regionCfg().flag;
  regionCurrency.textContent = store.regionCfg().symbol;
  regionMenu.innerHTML = Object.values(REGIONS).map((r) => `
    <button class="region-item ${r.code === store.region ? 'is-selected' : ''}" role="menuitem" data-region="${r.code}">
      <span class="r-flag">${r.flag}</span>
      <span class="r-name">${r.name} · ${r.currency}</span>
      <span class="r-note">${r.live ? 'Live' : 'Soon'}</span>
    </button>`).join('');
}
regionBtn.addEventListener('click', (e) => {
  e.stopPropagation();
  const open = regionMenu.classList.toggle('is-open');
  regionBtn.setAttribute('aria-expanded', open);
});
regionMenu.addEventListener('click', (e) => {
  const item = e.target.closest('[data-region]');
  if (!item) return;
  const code = item.dataset.region;
  regionMenu.classList.remove('is-open');
  if (code === store.region) return;
  store.setRegion(code);
  renderRegionPicker();
  renderCart();
  refreshRegionNote(code);
  refreshRoute();
});
document.addEventListener('click', (e) => {
  if (!e.target.closest('#regionPicker')) regionMenu.classList.remove('is-open');
});

function refreshRegionNote(code) {
  const r = REGIONS[code];
  toast(r.live ? `Showing prices in ${r.currency}` : `${r.name}: browsing in ${r.currency} — checkout opens soon`);
}

/* ---------------- Cart drawer ---------------- */
const cartBtn = document.getElementById('cartBtn');
const cartDrawer = document.getElementById('cartDrawer');
const drawerScrim = document.getElementById('drawerScrim');
const cartBody = document.getElementById('cartBody');
const cartFoot = document.getElementById('cartFoot');
const cartCount = document.getElementById('cartCount');
const cartHeadCount = document.getElementById('cartHeadCount');

function setCartOpen(open) {
  cartDrawer.classList.toggle('is-open', open);
  drawerScrim.classList.toggle('is-open', open);
  cartDrawer.setAttribute('aria-hidden', !open);
  document.body.style.overflow = open ? 'hidden' : '';
  if (open) renderCart();
}

function renderCart() {
  const count = store.count();
  cartCount.textContent = count;
  cartHeadCount.textContent = count ? `· ${count}` : '';
  cartCount.classList.remove('is-bump');
  void cartCount.offsetWidth;
  cartCount.classList.add('is-bump');

  if (count === 0) {
    cartBody.innerHTML = `
      <div class="cart-empty">
        <svg width="44" height="44" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.2" stroke-linecap="round"><path d="M6 7h12l1.5 13.5a1 1 0 0 1-1 1.1H5.5a1 1 0 0 1-1-1.1L6 7z"/><path d="M9 10V6a3 3 0 0 1 6 0v4"/></svg>
        <p>Your cart is empty.<br>The nine objects are waiting.</p>
        <a class="btn btn-ghost" href="#/shop" data-link>Browse the collection</a>
      </div>`;
    cartFoot.innerHTML = '';
    return;
  }

  const cfg = store.regionCfg();
  cartBody.innerHTML = store.lines().map(({ product: p, qty }) => `
    <div class="cart-item" data-id="${p.slug}">
      <img src="${p.imgs[0]}" alt="${p.name}">
      <div>
        <div class="ci-name">${p.name}</div>
        <div class="ci-meta">${CATEGORIES[p.cat].name}</div>
        <div class="ci-price">${store.money(store.priceOf(p))}</div>
      </div>
      <div class="ci-right">
        <button class="ci-remove" data-remove="${p.slug}">Remove</button>
        <div class="qty-stepper">
          <button data-dec="${p.slug}" aria-label="Decrease">−</button>
          <span>${qty}</span>
          <button data-inc="${p.slug}" aria-label="Increase">+</button>
        </div>
      </div>
    </div>`).join('');

  const subtotal = store.subtotal();
  const shipping = store.shipping();
  const progress = Math.min(1, subtotal / cfg.shipping.freeAbove);
  cartFoot.innerHTML = `
    <div class="ship-progress">
      <span>${shipping === 0 ? 'Free shipping unlocked' : `${store.money(cfg.shipping.freeAbove - subtotal)} away from free shipping`}</span>
      <span class="bar"><i style="width:${progress * 100}%"></i></span>
    </div>
    <div class="cart-total-row">
      <span class="label">Subtotal</span>
      <span class="value" id="cartTotal">${store.money(subtotal + shipping)}</span>
    </div>
    <a class="btn btn-primary" href="#/checkout" data-link id="checkoutLink">Go to checkout ${icon('arrow')}</a>
    <p class="cart-foot-note">${cfg.tax} · shipping ${shipping === 0 ? 'free' : store.money(shipping)} · delivery ${cfg.shipping.days[0]}–${cfg.shipping.days[1]} business days</p>`;
}

cartBtn.addEventListener('click', () => setCartOpen(true));
document.getElementById('cartClose').addEventListener('click', () => setCartOpen(false));
drawerScrim.addEventListener('click', () => setCartOpen(false));
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') { setCartOpen(false); setMenu(false); }

  // Checkout link inside drawer must close it — handled via delegation below
});

cartBody.addEventListener('click', (e) => {
  const inc = e.target.closest('[data-inc]');
  const dec = e.target.closest('[data-dec]');
  const rem = e.target.closest('[data-remove]');
  if (inc) {
    const line = store.lines().find((l) => l.id === inc.dataset.inc);
    if (line) store.setQty(line.id, line.qty + 1);
  }
  if (dec) {
    const line = store.lines().find((l) => l.id === dec.dataset.dec);
    if (line) store.setQty(line.id, line.qty - 1);
  }
  if (rem) store.remove(rem.dataset.remove);
});

store.on('cart', () => {
  if (cartDrawer.classList.contains('is-open')) renderCart();
  renderCartCountOnly();
});

function renderCartCountOnly() {
  cartCount.textContent = store.count();
  cartHeadCount.textContent = store.count() ? `· ${store.count()}` : '';
}

/* ---------------- Global delegation ---------------- */
document.addEventListener('click', (e) => {
  // Quick add buttons (product cards, related)
  const addBtn = e.target.closest('[data-add]');
  if (addBtn) {
    e.stopPropagation();
    e.preventDefault();
    store.add(addBtn.dataset.add, 1);
    burst(e.clientX, e.clientY);
    toast('Added to cart');
    return;
  }

  // Product cards navigate to PDP (unless a button inside was used)
  const card = e.target.closest('.product-card');
  if (card && !e.target.closest('button')) {
    go(`/product/${card.dataset.slug}`);
    return;
  }

  // Links inside the drawer close it (navigation continues via data-link)
  if (e.target.closest('#cartDrawer a[data-link]')) setCartOpen(false);
});

// Keyboard access for product cards
document.addEventListener('keydown', (e) => {
  if (e.key === 'Enter' && e.target.classList?.contains('product-card')) {
    go(`/product/${e.target.dataset.slug}`);
  }
});

/* ---------------- Footer year ---------------- */
document.getElementById('year').textContent = new Date().getFullYear();

/* ---------------- Boot ---------------- */
initCursor();
renderRegionPicker();
renderCartCountOnly();
bootRouter();
