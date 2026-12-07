/* ============================================================
   UTILE® — Shared UI builders: icons, cards, toast, burst, demo
   ============================================================ */

import { store } from './store.js';
import { CATEGORIES, REGIONS } from '../data/site.js';

export const ICONS = {
  blade:  '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"><circle cx="12" cy="12" r="2.6"/><path d="M12 4v3.4M12 16.6V20M4 12h3.4M16.6 12H20M6.3 6.3l2.4 2.4M15.3 15.3l2.4 2.4M17.7 6.3l-2.4 2.4M8.7 15.3l-2.4 2.4"/></svg>',
  usb:    '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><rect x="7" y="9" width="10" height="11" rx="2.5"/><path d="M10 9V5.5M14 9V5.5M10 5.5h4M12 13v3"/></svg>',
  drop:   '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"><path d="M12 3.5c3.2 4 5.5 6.8 5.5 9.7a5.5 5.5 0 1 1-11 0c0-2.9 2.3-5.7 5.5-9.7z"/></svg>',
  weight: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="6" r="2.4"/><path d="M8.5 8.5h7L18 20H6L8.5 8.5z"/></svg>',
  shield: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"><path d="M12 3l7 2.8v6.1c0 4.4-2.9 7.4-7 9.1-4.1-1.7-7-4.7-7-9.1V5.8L12 3z"/><path d="M9 11.5l2.2 2.2 4-4"/></svg>',
  spark:  '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"><path d="M12 4v5M12 15v5M4 12h5M15 12h5M6.2 6.2l2.6 2.6M15.2 15.2l2.6 2.6M17.8 6.2l-2.6 2.6M8.8 15.2l-2.6 2.6"/></svg>',
  magnet: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M5 4h5v7a2 2 0 0 0 4 0V4h5v7a7 7 0 0 1-14 0V4z"/></svg>',
  battery:'<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"><rect x="3" y="8" width="15" height="8" rx="2"/><path d="M21 11v2M7.5 11v2M11.5 11v2"/></svg>',
  brush:  '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"><path d="M14.5 3.5l6 6-7.8 7.8a2.4 2.4 0 0 1-3.4 0l-2.6-2.6a2.4 2.4 0 0 1 0-3.4l7.8-7.8z"/><path d="M8.5 10.5l5 5"/></svg>',
  wind:   '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M3 8h8.5a2.75 2.75 0 1 0-2.75-2.75M3 12.5h13.5a2.75 2.75 0 1 1-2.75 2.75M3 17h6"/></svg>',
  box:    '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"><path d="M3.5 7.5L12 3.5l8.5 4v8L12 20.5l-8.5-5v-8z"/><path d="M3.5 7.5L12 11.5l8.5-4M12 11.5v9"/></svg>',
  heat:   '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"><path d="M12 3.5s5.2 4.6 5.2 9.2a5.2 5.2 0 0 1-10.4 0c0-2 1-3.6 1-3.6s.6 1.4 1.6 1.4c-.2-3.2 2.6-7 2.6-7z"/></svg>',
  truck:  '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M3 7h10.5v9.5H3zM13.5 10h3.8l3.2 3.2v3.3h-7"/><circle cx="7" cy="18" r="1.7"/><circle cx="16.8" cy="18" r="1.7"/></svg>',
  arrow:  '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 12h15M13 6l6 6-6 6"/></svg>',
  check:  '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 12.5l5.5 5.5L20 6.5"/></svg>',
  return: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M4 9h10.5a5 5 0 0 1 0 10H8M4 9l4-4M4 9l4 4"/></svg>',
  shieldCheck: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"><path d="M12 3l7 2.8v6.1c0 4.4-2.9 7.4-7 9.1-4.1-1.7-7-4.7-7-9.1V5.8L12 3z"/></svg>',
};

export function icon(name) { return ICONS[name] || ICONS.spark; }

/* ---------- Product card ---------- */
export function productCard(p) {
  const cat = CATEGORIES[p.cat];
  const price = store.money(store.priceOf(p));
  const taxNote = store.regionCfg().tax === 'GST included' ? 'incl. GST' : '+ tax';
  const el = document.createElement('article');
  el.className = 'product-card will-reveal';
  el.dataset.slug = p.slug;
  el.setAttribute('role', 'link');
  el.setAttribute('tabindex', '0');
  el.setAttribute('aria-label', `${p.name} — ${price}`);
  el.setAttribute('data-cursor', 'View');
  el.innerHTML = `
    <div class="pc-media">
      <img src="${p.imgs[0]}" alt="${p.name} — product photograph" loading="lazy" width="600" height="600">
      <div class="pc-sweep"></div>
      <button class="pc-quick" data-add="${p.slug}" aria-label="Quick add ${p.name} to cart">
        <svg width="13" height="13" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M12 5v14M5 12h14"/></svg>
        Quick add
      </button>
    </div>
    <div class="pc-body">
      <div class="pc-cat" style="color:${cat.hue}">${cat.name}</div>
      <h3 class="pc-name">${p.name}</h3>
      <div class="pc-price"><span class="now">${price}</span><span class="muted">${taxNote}</span></div>
    </div>`;
  return el;
}

/* ---------- Toast ---------- */
export function toast(msg) {
  const stack = document.getElementById('toastStack');
  const el = document.createElement('div');
  el.className = 'toast';
  el.innerHTML = `<span class="toast-dot"></span><span>${msg}</span>`;
  stack.appendChild(el);
  setTimeout(() => el.remove(), 3000);
}

/* ---------- Particle burst (add-to-cart) ---------- */
export function burst(x, y) {
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduced) return;
  const colors = ['#ff5a1f', '#f4f1ea', '#8ab6ff', '#ffb59a'];
  for (let i = 0; i < 12; i++) {
    const p = document.createElement('span');
    p.className = 'burst-p';
    p.style.background = colors[i % colors.length];
    p.style.left = `${x}px`;
    p.style.top = `${y}px`;
    document.body.appendChild(p);
    const angle = (Math.PI * 2 * i) / 12 + Math.random() * 0.5;
    const dist = 46 + Math.random() * 64;
    gsap.to(p, {
      x: Math.cos(angle) * dist,
      y: Math.sin(angle) * dist - 18,
      scale: 0.2,
      opacity: 0,
      duration: 0.7 + Math.random() * 0.35,
      ease: 'power3.out',
      onComplete: () => p.remove(),
    });
  }
}

/* ---------- Quantity stepper ---------- */
export function qtyStepper(initial = 1, onChange) {
  const el = document.createElement('div');
  el.className = 'qty-stepper';
  el.innerHTML = `<button type="button" data-dec aria-label="Decrease quantity">−</button><span>${initial}</span><button type="button" data-inc aria-label="Increase quantity">+</button>`;
  let qty = initial;
  const label = el.querySelector('span');
  el.querySelector('[data-dec]').addEventListener('click', () => { if (qty > 1) { qty--; label.textContent = qty; onChange?.(qty); } });
  el.querySelector('[data-inc]').addEventListener('click', () => { if (qty < 99) { qty++; label.textContent = qty; onChange?.(qty); } });
  el.getQty = () => qty;
  return el;
}

/* ---------- FAQ accordion ---------- */
export function initAccordion(root) {
  root.querySelectorAll('.faq-item').forEach((item) => {
    const q = item.querySelector('.faq-q');
    const a = item.querySelector('.faq-a');
    q.addEventListener('click', () => {
      const open = item.classList.toggle('is-open');
      q.setAttribute('aria-expanded', open);
      gsap.to(a, { height: open ? a.scrollHeight : 0, duration: 0.45, ease: 'power3.out' });
    });
  });
}

/* ---------- Product demo stage ---------- */
export function demoStage(p) {
  const wrap = document.createElement('div');
  wrap.className = 'demo-stage';
  wrap.innerHTML = `
    <div class="demo-head">
      <h3>How it works</h3>
      <span class="demo-tag">Illustrative demonstration</span>
    </div>
    <div class="demo-canvas demo-${p.demo}" data-demo="${p.demo}">${demoInner(p.demo)}</div>
    <p class="demo-caption">${demoCaption(p)}</p>`;
  initDemoDynamics(wrap.querySelector('.demo-canvas'));
  return wrap;
}

function demoInner(key) {
  switch (key) {
    case 'whisk': return `<span class="whisk-waves"></span><span class="whisk-waves"></span><span class="whisk-waves"></span><div class="whisk-head"></div>`;
    case 'charge': return `<div class="ring"><svg viewBox="0 0 190 190"><circle class="track" cx="95" cy="95" r="90" fill="none" stroke-width="5"/><circle class="prog" cx="95" cy="95" r="90" fill="none" stroke-width="5"/></svg><span class="pct">72<small>%</small></span></div>`;
    case 'vacuum': return `<div class="particles"></div><div class="nozzle"></div>`;
    case 'shaver': return `<div class="fabric"></div><div class="lint-field"></div><div class="drum"></div>`;
    case 'chop': return `<div class="bowl"><div class="bits"></div><div class="blade"></div><div class="blade b2"></div></div>`;
    case 'holder': return `<div class="field"><div class="rings"><i></i><i></i><i></i></div><div class="phone"></div><div class="base"></div></div>`;
    case 'tripod': return `<div class="legs"><i></i><i></i><i></i></div><div class="stick"></div>`;
    case 'fur': return `<div class="cloth"></div><div class="brush"></div>`;
    case 'airfryer': return `<div class="basket"><div class="air"></div><div class="cups"><i class="cup"></i><i class="cup"></i><i class="cup"></i></div></div>`;
    default: return '';
  }
}

function demoCaption(p) {
  const map = {
    chop: 'Two lid presses mince a full onion — the blade lifts out for a tap-rinse.',
    whisk: 'The coil spins up to a dense foam in hot or cold milk, in about 20 seconds.',
    airfryer: 'Cups, rack and pan share the basket so the fryer roasts, bakes and reheats.',
    pet: 'Each pass lifts fur into the brush; a dip in the base strips it off — no refills.',
    shaver: 'The mesh floats flat on the knit; only pills rising through the holes get trimmed.',
    vacuum: 'Boost mode pulls crumbs and sand out of seat crevices for about 25 minutes a charge.',
    powerbank: 'The magnetic ring aligns the coil, holds the phone flush, and tops up to two charges.',
    holder: 'Aim the phone near the dash and the magnet array does the rest — one hand, one second.',
    selfie: 'Fills with light, extends to full height, and folds back to a pocket wand.',
  };
  return map[p.demo] || '';
}

/* Dynamic particles inside demos */
function initDemoDynamics(canvas) {
  const key = canvas.dataset.demo;
  const rand = (min, max) => min + Math.random() * (max - min);

  if (key === 'vacuum') {
    const field = canvas.querySelector('.particles');
    for (let i = 0; i < 14; i++) {
      const d = document.createElement('span');
      d.className = 'dot';
      d.style.left = '50%';
      d.style.bottom = '80px';
      d.style.setProperty('--sx', `${rand(-140, 140)}px`);
      d.style.setProperty('--sy', `${rand(-40, 120)}px`);
      d.style.animationDelay = `${rand(0, 2.2)}s`;
      field.appendChild(d);
    }
  }
  if (key === 'shaver') {
    const field = canvas.querySelector('.lint-field');
    for (let i = 0; i < 9; i++) {
      const d = document.createElement('span');
      d.className = 'lint';
      d.style.left = `${rand(8, 88)}%`;
      d.style.top = `${rand(20, 70)}%`;
      d.style.animationDelay = `${rand(0, 3)}s`;
      field.appendChild(d);
    }
  }
  if (key === 'fur') {
    const cloth = canvas.querySelector('.cloth');
    for (let i = 0; i < 26; i++) {
      const h = document.createElement('span');
      h.className = 'hair';
      h.style.left = `${rand(2, 92)}%`;
      h.style.top = `${rand(2, 90)}%`;
      h.style.transform = `rotate(${rand(0, 180)}deg)`;
      cloth.appendChild(h);
    }
  }
  if (key === 'airfryer') {
    const air = canvas.querySelector('.air');
    for (let i = 0; i < 8; i++) {
      const s = document.createElement('i');
      s.style.left = `${rand(10, 90)}%`;
      s.style.bottom = '50px';
      s.style.animationDelay = `${rand(0, 1.8)}s`;
      air.appendChild(s);
    }
  }
  if (key === 'chop') {
    const bits = canvas.querySelector('.bits');
    for (let i = 0; i < 8; i++) {
      const b = document.createElement('span');
      b.className = 'bit';
      b.style.left = `${rand(20, 80)}%`;
      b.style.bottom = '18px';
      b.style.setProperty('--tx', `${rand(-30, 30)}px`);
      b.style.animationDelay = `${rand(0, 0.9)}s`;
      bits.appendChild(b);
    }
  }
}

/* ---------- Price label helper ---------- */
export function priceLabel(p) {
  return store.money(store.priceOf(p));
}

export { REGIONS };
