/* ============================================================
   UTILE® — Store: cart state, region state, money formatting
   ------------------------------------------------------------
   Cart persists to localStorage. In production this module is
   the single swap-point for a WooCommerce REST-backed cart —
   the API surface (add/remove/setQty/events) stays identical.
   ============================================================ */

import { REGIONS } from '../data/site.js';
import { getProduct } from '../data/products.js';

const CART_KEY = 'utile.cart.v1';
const REGION_KEY = 'utile.region';

const listeners = { cart: new Set(), region: new Set() };

function readCart() {
  try {
    const raw = localStorage.getItem(CART_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed.filter((i) => getProduct(i.id)) : [];
  } catch {
    return [];
  }
}

export const store = {
  cart: readCart(),
  region: (() => {
    const saved = localStorage.getItem(REGION_KEY);
    return saved && REGIONS[saved] ? saved : 'IN';
  })(),

  /* ---- events ---- */
  on(kind, fn) { listeners[kind].add(fn); return () => listeners[kind].delete(fn); },
  emit(kind) { listeners[kind].forEach((fn) => fn()); },

  /* ---- region ---- */
  regionCfg() { return REGIONS[this.region]; },
  isLiveRegion() { return REGIONS[this.region].live; },
  setRegion(code) {
    if (!REGIONS[code] || code === this.region) return;
    this.region = code;
    localStorage.setItem(REGION_KEY, code);
    this.emit('region');
    this.emit('cart'); // prices re-render
  },

  /* ---- money ---- */
  priceOf(product) {
    return product.prices[this.region] ?? product.prices.IN;
  },
  money(amount, region = this.region) {
    const cfg = REGIONS[region];
    return new Intl.NumberFormat(cfg.locale, {
      style: 'currency',
      currency: cfg.currency,
      maximumFractionDigits: cfg.currency === 'INR' ? 0 : 2,
    }).format(amount);
  },

  /* ---- cart ---- */
  add(id, qty = 1) {
    const line = this.cart.find((i) => i.id === id);
    if (line) line.qty = Math.min(line.qty + qty, 99);
    else this.cart.push({ id, qty });
    this.persist();
    this.emit('cart');
  },
  remove(id) {
    this.cart = this.cart.filter((i) => i.id !== id);
    this.persist();
    this.emit('cart');
  },
  setQty(id, qty) {
    if (qty <= 0) return this.remove(id);
    const line = this.cart.find((i) => i.id === id);
    if (line) line.qty = Math.min(qty, 99);
    this.persist();
    this.emit('cart');
  },
  clear() {
    this.cart = [];
    this.persist();
    this.emit('cart');
  },
  count() { return this.cart.reduce((n, i) => n + i.qty, 0); },
  lines() {
    return this.cart.map((i) => ({ ...i, product: getProduct(i.id) }));
  },
  subtotal() {
    return this.cart.reduce((sum, i) => sum + this.priceOf(getProduct(i.id)) * i.qty, 0);
  },
  shipping() {
    const cfg = this.regionCfg().shipping;
    if (this.subtotal() === 0) return 0;
    if (this.subtotal() >= cfg.freeAbove) return 0;
    return cfg.fee;
  },
  total() { return this.subtotal() + this.shipping(); },
  persist() { localStorage.setItem(CART_KEY, JSON.stringify(this.cart)); },
};
