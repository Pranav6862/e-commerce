/* ============================================================
   UTILE® — Static & editorial views: policies, about, contact,
   journal index + article, 404
   ============================================================ */

import { POLICIES, JOURNAL } from '../data/site.js';
import { icon, initAccordion, toast } from '../core/ui.js';
import { kinetic } from '../fx/effects.js';

function pageShell(eyebrow, title, lede, bodyHTML) {
  return `
  <section class="page">
    <div class="container">
      <div class="page-hero">
        <span class="eyebrow">${eyebrow}</span>
        <h1 class="page-title" data-kinetic>${title}</h1>
        <p class="page-lede">${lede}</p>
      </div>
      ${bodyHTML}
    </div>
  </section>`;
}

function proseBody(body) {
  return `<div class="prose">${body.map((sec) => `
    <div>
      <h2>${sec.h}</h2>
      ${sec.p.map((p) => `<p style="margin-top:0.9rem">${p}</p>`).join('')}
    </div>`).join('')}
  </div>`;
}

/* ---------- Policy pages ---------- */
export function policyPage(key) {
  const cfg = POLICIES[key];
  if (!cfg) return notFound();
  let body;
  if (key === 'faq') {
    body = `<div class="prose">${cfg.body.map((sec) => `
      <div>
        <h2>${sec.h}</h2>
        <div class="faq-list" style="margin-top:1rem">${sec.faqs.map(({ q, a }) => `
          <div class="faq-item">
            <button class="faq-q" aria-expanded="false">${q}<span class="fx">+</span></button>
            <div class="faq-a"><p>${a}</p></div>
          </div>`).join('')}</div>
      </div>`).join('')}
    </div>`;
  } else {
    body = proseBody(cfg.body);
  }
  return {
    html: `<div data-title="${cfg.title}">${pageShell('UTILE®', cfg.title, cfg.lede, body)}</div>`,
    init(el) {
      kinetic(el.querySelector('[data-kinetic]'));
      initAccordion(el);
    },
  };
}

export const about = () => policyPage('about');
export const shipping = () => policyPage('shipping');
export const returns = () => policyPage('returns');
export const faq = () => policyPage('faq');
export const privacy = () => policyPage('privacy');
export const terms = () => policyPage('terms');

/* ---------- Contact ---------- */
export function contact() {
  return {
    html: `
    <div data-title="Contact">
      ${pageShell('Contact', 'Talk to a human.', 'Questions about an order, a product or a return — we read everything and reply within one business day.', `
        <div class="contact-grid">
          <div class="contact-info">
            <div class="contact-line"><span class="lbl">Email</span><span class="val">care@utile.example</span></div>
            <div class="contact-line"><span class="lbl">Orders &amp; returns</span><span class="val">Include your order number — UTL-000000</span></div>
            <div class="contact-line"><span class="lbl">Supplier enquiries</span><span class="val">supply@utile.example</span></div>
            <div class="contact-line"><span class="lbl">Response time</span><span class="val">Within 1 business day</span></div>
          </div>
          <form class="checkout-form" id="contactForm" novalidate>
            <div class="co-section">
              <h3><span class="step-num">1</span> Your details</h3>
              <div class="form-row">
                <div class="form-field"><label for="ctName">Name</label><input id="ctName" required placeholder="Your name"><span class="err">Required.</span></div>
                <div class="form-field"><label for="ctEmail">Email</label><input id="ctEmail" type="email" required placeholder="you@example.com"><span class="err">Enter a valid email.</span></div>
              </div>
              <div class="form-field"><label for="ctMsg">Message</label><textarea id="ctMsg" required placeholder="How can we help?"></textarea><span class="err">Tell us a little more.</span></div>
              <button class="btn btn-primary magnetic" data-magnetic="0.2" type="submit">Send message ${icon('arrow')}</button>
            </div>
          </form>
        </div>`)}
    </div>`,
    init(el) {
      kinetic(el.querySelector('[data-kinetic]'));
      el.querySelector('#contactForm').addEventListener('submit', (e) => {
        e.preventDefault();
        const form = e.target;
        let ok = true;
        form.querySelectorAll('[required]').forEach((input) => {
          const valid = input.type === 'email' ? /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(input.value) : input.value.trim().length > 1;
          input.closest('.form-field').classList.toggle('has-error', !valid);
          if (!valid) ok = false;
        });
        if (!ok) return toast('Please fix the highlighted fields');
        form.innerHTML = '<p class="serif-i" style="color:var(--ok);font-size:var(--step-1);padding:1rem">Message received — we reply within one business day.</p>';
      });
    },
  };
}

/* ---------- Journal index ---------- */
export function journalIndex() {
  const cards = JOURNAL.map((j) => `
    <a class="journal-card will-reveal" href="#/journal/${j.slug}" data-link>
      <div class="jc-media" style="height:260px"><img src="${j.image}" alt="${j.title}" loading="lazy"></div>
      <div class="jc-body">
        <span class="jc-date">${j.date}</span>
        <h3 style="font-size:var(--step-2)">${j.title}</h3>
        <p>${j.excerpt}</p>
        <span class="cat-cta" style="color:var(--ember);font-size:var(--step--1);letter-spacing:.14em;text-transform:uppercase;display:inline-flex;gap:.5rem;align-items:center;margin-top:.4rem">Read the note ${icon('arrow')}</span>
      </div>
    </a>`).join('');
  return {
    html: `
    <div data-title="Journal">
      ${pageShell('Journal', 'Field notes on useful things.', 'How we test, what we refuse to list, and how fulfilment actually works — written by the people who do it.', `
        <div class="journal-grid" style="margin-top:0">${cards}</div>`)}
    </div>`,
    init(el) {
      kinetic(el.querySelector('[data-kinetic]'));
    },
  };
}

/* ---------- Journal article ---------- */
export function journalArticle({ slug }) {
  const j = JOURNAL.find((x) => x.slug === slug);
  if (!j) return notFound({ slug });
  return {
    html: `
    <div data-title="${j.title}">
      <section class="page">
        <div class="container" style="max-width:760px">
          <nav class="breadcrumb">
            <a href="#/" data-link>Home</a><span class="sep">/</span>
            <a href="#/journal" data-link>Journal</a><span class="sep">/</span>
            <span class="muted">${j.title}</span>
          </nav>
          <span class="jc-date">${j.date}</span>
          <h1 class="page-title" data-kinetic style="font-size:var(--step-4);margin-top:0.8rem">${j.title}</h1>
          <div style="margin-block:2rem;border-radius:var(--radius);overflow:hidden">
            <img src="${j.image}" alt="${j.title}" style="width:100%;max-height:420px;object-fit:cover">
          </div>
          <div class="prose" style="margin-top:0">
            ${j.body.map((p, i) => `<p class="${i === 0 ? 'serif-i text-ember' : ''}" style="${i === 0 ? 'font-size:var(--step-2);line-height:1.4' : ''}">${p}</p>`).join('')}
          </div>
          <div style="margin-top:3rem"><a class="btn btn-ghost" href="#/journal" data-link>All field notes ${icon('arrow')}</a></div>
        </div>
      </section>
    </div>`,
    init(el) {
      kinetic(el.querySelector('[data-kinetic]'));
    },
  };
}

/* ---------- 404 ---------- */
export function notFound() {
  return {
    html: `
    <div data-title="Not found">
      <section class="page" style="min-height:70vh;display:flex;align-items:center">
        <div class="container" style="text-align:center">
          <span class="eyebrow" style="justify-content:center">404</span>
          <h1 class="page-title" data-kinetic>This shelf is empty.</h1>
          <p class="page-lede" style="margin-inline:auto">The page you are after does not exist — but nine useful objects do.</p>
          <div style="margin-top:2rem"><a class="btn btn-primary" href="#/shop" data-link>Browse the collection ${icon('arrow')}</a></div>
        </div>
      </section>
    </div>`,
    init(el) { kinetic(el.querySelector('[data-kinetic]')); },
  };
}
