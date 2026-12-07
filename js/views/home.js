/* ============================================================
   UTILE® — Home view
   ============================================================ */

import { store } from '../core/store.js';
import { PRODUCTS, productsByCat } from '../data/products.js';
import { CATEGORIES, JOURNAL } from '../data/site.js';
import { productCard, icon } from '../core/ui.js';
import { kinetic, revealAll, manifestoScrub, pinHorizontal, initMarquee } from '../fx/effects.js';
import { onCleanup } from '../core/router.js';
import { gsap, ScrollTrigger } from '../core/gsap.js';

const catImages = {
  kitchen: 'assets/products/p-chopper-1.jpg',
  home: 'assets/products/p-pet-1.jpg',
  tech: 'assets/products/p-powerbank-1.jpg',
};

const MANIFESTO = [
  'We', 'keep', 'the', 'catalogue', 'small', '—', 'so', 'every', 'object',
  'has', 'to', 'earn', 'its', 'place.', 'Demand', 'data', 'opens', 'the',
  'door;', 'a', 'two-week', 'home', 'trial', 'decides', 'who', 'stays.',
];

export function render() {
  const freeShip = store.money(store.regionCfg().shipping.freeAbove);
  const cats = Object.values(CATEGORIES).map((c) => {
    const count = productsByCat(c.id).length;
    return `
      <a class="cat-tile will-reveal" href="#/shop?cat=${c.id}" data-link>
        <img src="${catImages[c.id]}" alt="${c.name} — category" loading="lazy">
        <div class="cat-tile-body">
          <span class="cat-count">${count} objects</span>
          <h3>${c.name}</h3>
          <span class="cat-cta">${c.blurb} ${icon('arrow')}</span>
        </div>
      </a>`;
  }).join('');

  const cards = PRODUCTS.map((p) => productCard(p).outerHTML).join('');

  const journal = JOURNAL.map((j) => `
    <a class="journal-card will-reveal" href="#/journal/${j.slug}" data-link>
      <div class="jc-media"><img src="${j.image}" alt="${j.title}" loading="lazy"></div>
      <div class="jc-body">
        <span class="jc-date">${j.date}</span>
        <h3>${j.title}</h3>
        <p>${j.excerpt}</p>
      </div>
    </a>`).join('');

  return {
    html: `
    <div data-title="">
      <section class="hero" id="hero">
        <div class="hero-canvas" id="heroCanvas"></div>
        <div class="hero-inner">
          <span class="eyebrow">Curated objects · Est. 2026</span>
          <h1 class="hero-title" data-kinetic>Useful things, chosen with intent.</h1>
          <p class="hero-sub">A small catalogue of kitchen, home and carry objects — each one tested in a real home for two weeks before it earns a listing.</p>
          <div class="hero-ctas">
            <a class="btn btn-primary magnetic" data-magnetic="0.3" href="#/shop" data-link>Shop the collection ${icon('arrow')}</a>
            <a class="btn btn-ghost magnetic" data-magnetic="0.3" href="#/about" data-link>Our standard</a>
          </div>
        </div>
        <div class="hero-meta">
          <span><strong>${freeShip}</strong> free shipping over</span>
          <span><strong>14-day</strong> returns</span>
          <span><strong>6-month</strong> warranty</span>
        </div>
        <div class="scroll-cue"><span>Scroll</span><span class="cue-line"></span></div>
      </section>

      <div class="marquee" aria-hidden="true">
        <div class="marquee-track">
          <span class="marquee-item">Tested before listed</span>
          <span class="marquee-item">Ships from vetted suppliers</span>
          <span class="marquee-item">14-day returns</span>
          <span class="marquee-item">6-month warranty</span>
          <span class="marquee-item">Free shipping over ${freeShip}</span>
        </div>
      </div>

      <section class="manifesto section">
        <div class="container">
          <span class="eyebrow">The standard</span>
          <p class="manifesto-text" id="manifestoText">${MANIFESTO.map((w) => `<span class="word">${w}</span>`).join(' ')}</p>
          <div class="manifesto-foot">
            <div class="manifesto-stat"><span class="num" data-count="9">0</span><span class="lbl">Objects in the first catalogue</span></div>
            <div class="manifesto-stat"><span class="num" data-count="3">0</span><span class="lbl">Categories, nothing random</span></div>
            <div class="manifesto-stat"><span class="num" data-count="2">0</span><span class="lbl">Weeks of home trials per product</span></div>
            <div class="manifesto-stat"><span class="num" data-count="0">0</span><span class="lbl">Invented claims, ever</span></div>
          </div>
        </div>
      </section>

      <section class="section-tight">
        <div class="container">
          <div class="section-head">
            <div>
              <span class="eyebrow">Categories</span>
              <h2>Three rooms of the same idea.</h2>
            </div>
            <a class="btn btn-ghost" href="#/shop" data-link>All objects ${icon('arrow')}</a>
          </div>
          <div class="cat-grid">${cats}</div>
        </div>
      </section>

      <section class="featured" id="featured">
        <div class="container">
          <div class="featured-head">
            <div>
              <span class="eyebrow">The collection</span>
              <h2>Nine objects. No filler.</h2>
            </div>
            <span class="featured-hint">Scroll to walk through ${icon('arrow')}</span>
          </div>
        </div>
        <div class="hscroll" id="featuredTrack">${cards}</div>
      </section>

      <section class="section">
        <div class="container">
          <div class="section-head">
            <div>
              <span class="eyebrow">Field notes</span>
              <h2>How we choose what sells.</h2>
            </div>
            <a class="btn btn-ghost" href="#/journal" data-link>All notes ${icon('arrow')}</a>
          </div>
          <div class="journal-grid">${journal}</div>
        </div>
      </section>

      <section class="newsletter">
        <div class="container">
          <span class="eyebrow" style="justify-content:center">Product notes, monthly</span>
          <h2>New objects, test results and the occasional supplier story.</h2>
          <form class="newsletter-form" id="newsletterForm">
            <input type="email" required placeholder="you@example.com" aria-label="Email address">
            <button class="btn btn-primary magnetic" data-magnetic="0.25" type="submit">Subscribe</button>
          </form>
          <p class="newsletter-note">One email a month. No spam, no invented discounts. Unsubscribe anytime.</p>
        </div>
      </section>
    </div>`,
    async init(el) {
      const hero = el.querySelector('#hero');
      const canvasWrap = el.querySelector('#heroCanvas');
      let heroApi = { dispose() {} };
      try {
        const { initHero } = await import('../fx/hero3d.js');
        heroApi = initHero(canvasWrap);
      } catch {
        canvasWrap.innerHTML = '<div class="hero-fallback"></div>';
      }
      onCleanup(() => heroApi.dispose());

      // Kinetic headline (with italic accent on "chosen")
      const title = el.querySelector('[data-kinetic]');
      kinetic(title);
      const chosenKw = [...title.querySelectorAll('.kw')].find((k) => k.textContent.trim() === 'chosen');
      if (chosenKw) chosenKw.querySelector('.kw-in').innerHTML = '<em class="ital">chosen</em>';

      // Hero intro choreography
      gsap.fromTo('.hero-inner .eyebrow', { opacity: 0, y: 18 }, { opacity: 1, y: 0, duration: 0.9, delay: 0.15, ease: 'power3.out' });
      gsap.fromTo('.hero-sub', { opacity: 0, y: 24 }, { opacity: 1, y: 0, duration: 0.9, delay: 0.55, ease: 'power3.out' });
      gsap.fromTo('.hero-ctas', { opacity: 0, y: 24 }, { opacity: 1, y: 0, duration: 0.9, delay: 0.7, ease: 'power3.out' });
      gsap.fromTo('.hero-meta', { opacity: 0 }, { opacity: 1, duration: 1, delay: 1 });

      // Push-through fade as hero exits
      gsap.to(hero.querySelector('.hero-inner'), {
        opacity: 0, y: -40, ease: 'none',
        scrollTrigger: { trigger: hero, start: 'top top', end: 'bottom 45%', scrub: true },
      });

      manifestoScrub(el.querySelector('#manifestoText'));
      el.querySelectorAll('[data-count]').forEach((n) => {
        const target = parseFloat(n.dataset.count);
        if (reduced()) { n.textContent = String(target); return; }
        const obj = { v: 0 };
        gsap.to(obj, {
          v: target, duration: 1.6, ease: 'power2.out',
          scrollTrigger: { trigger: n, start: 'top 92%', once: true },
          onUpdate: () => { n.textContent = Math.round(obj.v); },
        });
      });

      revealAll(el);
      initMarquee(el.querySelector('.marquee-track'));
      pinHorizontal(el.querySelector('#featured'), el.querySelector('#featuredTrack'));

      el.querySelector('#newsletterForm').addEventListener('submit', (e) => {
        e.preventDefault();
        const input = e.target.querySelector('input');
        if (!input.value.includes('@')) return;
        e.target.innerHTML = '<p class="serif-i" style="color:var(--ok);font-size:var(--step-1)">You are on the list. First note lands next month.</p>';
      });

      ScrollTrigger.refresh();
    },
  };
}

function reduced() {
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}
