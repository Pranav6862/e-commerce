/* ============================================================
   UTILE® — Checkout view: cart summary, validated form,
   regional payment methods, demo order confirmation.
   ------------------------------------------------------------
   Payment handling is a front-end demonstration: no card data
   leaves the browser. At launch this view is the integration
   point for the configured gateway / WooCommerce checkout.
   ============================================================ */

import { store } from '../core/store.js';
import { CATEGORIES } from '../data/site.js';
import { icon, toast } from '../core/ui.js';
import { gsap } from '../core/gsap.js';

export function render() {
  return {
    html: `<div data-title="Checkout" id="checkoutRoot">${checkoutHTML()}</div>`,
    init(el) { bind(el); },
  };
}

function checkoutHTML() {
  if (store.count() === 0) {
    return `
    <section class="checkout">
      <div class="container">
        <span class="eyebrow">Checkout</span>
        <h1 class="checkout-title">Your cart is empty.</h1>
        <p class="page-lede">Add an object or two first — the checkout will be here when you are.</p>
        <div style="margin-top:2rem"><a class="btn btn-primary" href="#/shop" data-link>Browse the collection ${icon('arrow')}</a></div>
      </div>
    </section>`;
  }

  const region = store.regionCfg();
  const lines = store.lines();
  const subtotal = store.subtotal();
  const shipping = store.shipping();
  const total = store.total();

  const items = lines.map(({ product: p, qty }) => `
    <div class="sum-item">
      <img src="${p.imgs[0]}" alt="${p.name}">
      <div><div class="si-name">${p.name}</div><div class="si-qty">Qty ${qty} · ${CATEGORIES[p.cat].name}</div></div>
      <span>${store.money(store.priceOf(p) * qty)}</span>
    </div>`).join('');

  const summaryCard = `
    <aside class="co-summary">
      <div class="summary-card">
        <h3>Order summary</h3>
        ${items}
        <div class="sum-row"><span>Subtotal</span><span id="sumSub">${store.money(subtotal)}</span></div>
        <div class="sum-row"><span>Shipping</span><span id="sumShip" class="${shipping === 0 ? 'free' : ''}">${shipping === 0 ? 'Free' : store.money(shipping)}</span></div>
        <div class="sum-row grand"><span>Total</span><span id="sumTotal">${store.money(total)}</span></div>
      </div>
      <p class="co-note">${region.tax}. Delivery estimate ${region.shipping.days[0]}–${region.shipping.days[1]} business days after dispatch. By ordering you agree to our <a href="#/terms" data-link style="color:var(--ember)">terms</a> and <a href="#/privacy" data-link style="color:var(--ember)">privacy policy</a>.</p>
    </aside>`;

  /* Non-live region: honest waitlist, no order form (avoids a nested form). */
  if (!region.live) {
    return `
    <section class="checkout">
      <div class="container">
        <span class="eyebrow">Checkout</span>
        <h1 class="checkout-title">Almost yours.</h1>
        <div class="checkout-grid" style="margin-top:2.5rem">
          <div class="co-section">
            <h3><span class="step-num">1</span> Checkout for ${region.name} opens soon</h3>
            <p class="co-note" style="color:var(--cream-dim);margin-bottom:1rem">We are confirming regional suppliers, couriers and compliance before taking orders in ${region.name}. Leave your email and we will write the moment checkout opens — your cart is saved.</p>
            <form id="coWaitlist" style="display:flex;gap:.5rem;flex-wrap:wrap">
              <input type="email" required placeholder="you@example.com" aria-label="Email"
                style="flex:1;min-width:220px;height:48px;border-radius:24px;border:1px solid var(--line);background:var(--ink-2);padding-inline:1.1rem;color:var(--cream);outline:none">
              <button class="btn btn-primary" style="height:48px" type="submit">Notify me</button>
            </form>
          </div>
          ${summaryCard}
        </div>
      </div>
    </section>`;
  }

  return `
  <section class="checkout">
    <div class="container">
      <span class="eyebrow">Checkout</span>
      <h1 class="checkout-title">Almost yours.</h1>
      <div class="checkout-grid" style="margin-top:2.5rem">
        <form class="checkout-form" id="checkoutForm" novalidate>
          <div class="co-section">
            <h3><span class="step-num">1</span> Contact</h3>
            <div class="form-row">
              <div class="form-field"><label for="coEmail">Email</label><input id="coEmail" type="email" required placeholder="you@example.com"><span class="err">Enter a valid email.</span></div>
              <div class="form-field"><label for="coPhone">Phone</label><input id="coPhone" type="tel" required placeholder="+91 98765 43210"><span class="err">Enter a valid phone.</span></div>
            </div>
          </div>
          <div class="co-section">
            <h3><span class="step-num">2</span> Delivery — ${region.name}</h3>
            <div class="form-row">
              <div class="form-field"><label for="coFirst">First name</label><input id="coFirst" required placeholder="Aarav"><span class="err">Required.</span></div>
              <div class="form-field"><label for="coLast">Last name</label><input id="coLast" required placeholder="Nair"><span class="err">Required.</span></div>
            </div>
            <div class="form-field"><label for="coAddr">Street address</label><input id="coAddr" required placeholder="Flat 4B, 12 Rosewood Lane"><span class="err">Required.</span></div>
            <div class="form-row">
              <div class="form-field"><label for="coCity">City</label><input id="coCity" required placeholder="Kannur"><span class="err">Required.</span></div>
              <div class="form-field"><label for="coPin">PIN / postcode</label><input id="coPin" required placeholder="670141"><span class="err">Required.</span></div>
            </div>
          </div>
          <div class="co-section">
            <h3><span class="step-num">3</span> Payment</h3>
            <div class="pay-methods" id="payMethods">
              ${region.payments.map((m, i) => `
                <label class="pay-method ${i === 0 ? 'is-selected' : ''}">
                  <input type="radio" name="pay" value="${m.id}" ${i === 0 ? 'checked' : ''}>
                  <span><span class="pm-name">${m.name}</span><br><span class="pm-note">${m.note}</span></span>
                  <span class="pm-icons">${m.icons.map((ic) => `<span>${ic}</span>`).join('')}</span>
                </label>`).join('')}
            </div>
            <p class="co-note">Demonstration checkout — no payment is processed and no card data leaves this page. At launch, payments are handled by the configured gateway.</p>
          </div>
          <button class="btn btn-primary place-order-btn magnetic" data-magnetic="0.15" id="placeOrder">
            Pay ${store.money(total)} ${icon('arrow')}
          </button>
        </form>
        ${summaryCard}
      </div>
    </div>
  </section>`;
}

function bind(el) {
  const form = el.querySelector('#checkoutForm');
  if (!form) {
    const wl = el.querySelector('#coWaitlist');
    if (wl) wl.addEventListener('submit', (e) => {
      e.preventDefault();
      wl.innerHTML = '<p class="serif-i" style="color:var(--ok);font-size:var(--step--1)">Noted — you will hear from us before checkout opens.</p>';
    });
    return;
  }

  el.querySelector('#payMethods')?.addEventListener('change', (e) => {
    el.querySelectorAll('.pay-method').forEach((m) => m.classList.toggle('is-selected', m.contains(e.target)));
  });

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    if (!validate(el, form)) {
      toast('Please fix the highlighted fields');
      return;
    }
    const btn = el.querySelector('#placeOrder');
    btn.disabled = true;
    btn.innerHTML = 'Processing…';
    gsap.to(btn, { opacity: 0.7, duration: 0.3 });

    setTimeout(() => {
      const orderNo = 'UTL-' + Math.floor(100000 + Math.random() * 900000);
      const email = el.querySelector('#coEmail').value;
      store.clear();
      showConfirmation(el, { orderNo, email });
    }, 1500);
  });
}

function validate(el, form) {
  let ok = true;
  const checks = [
    ['coEmail', (v) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)],
    ['coPhone', (v) => v.replace(/\D/g, '').length >= 8],
    ['coFirst', (v) => v.trim().length > 1],
    ['coLast', (v) => v.trim().length > 1],
    ['coAddr', (v) => v.trim().length > 5],
    ['coCity', (v) => v.trim().length > 1],
    ['coPin', (v) => v.trim().length >= 4],
  ];
  checks.forEach(([id, fn]) => {
    const input = form.querySelector('#' + id);
    const field = input.closest('.form-field');
    const valid = fn(input.value);
    field.classList.toggle('has-error', !valid);
    if (!valid) ok = false;
  });
  if (!ok) {
    const firstErr = el.querySelector('.form-field.has-error input');
    firstErr?.focus();
    gsap.fromTo(el.querySelector('.checkout-form'), { x: -6 }, { x: 0, duration: 0.5, ease: 'elastic.out(1, 0.3)' });
  }
  return ok;
}

function showConfirmation(el, { orderNo, email }) {
  const root = el.querySelector('#checkoutRoot');
  root.innerHTML = `
    <section class="confirm">
      <div class="check-ring">${icon('check')}</div>
      <span class="eyebrow" style="justify-content:center">Order confirmed</span>
      <h1>Thank you — it is on its way to the supplier.</h1>
      <div class="order-no">${orderNo}</div>
      <p>A confirmation is on its way to <strong style="color:var(--cream)">${email}</strong>. Dispatch takes 1–2 business days; your tracking link arrives by email once the courier has the parcel.</p>
      <p class="co-note">This preview stores orders locally for demonstration. Live orders are processed by the configured payment gateway and fulfilled by our regional supplier.</p>
      <div class="confirm-actions">
        <a class="btn btn-primary" href="#/shop" data-link>Keep browsing ${icon('arrow')}</a>
        <a class="btn btn-ghost" href="#/" data-link>Back home</a>
      </div>
    </section>`;
  window.scrollTo(0, 0);
  gsap.fromTo(root.querySelector('.confirm'), { opacity: 0, y: 24 }, { opacity: 1, y: 0, duration: 0.7, ease: 'power3.out' });
}
