/* ============================================================
   UTILE® — Home view
   ============================================================ */

import { store } from '../core/store.js';
import { PRODUCTS, productsByCat } from '../data/products.js';
import { CATEGORIES, JOURNAL } from '../data/site.js';
import { productCard, icon } from '../core/ui.js';
import {
  revealAll, manifestoScrub, pinHorizontal,
  depthWalkthrough, categoryLayers,
} from '../fx/effects.js';
import { onCleanup } from '../core/router.js';
import { gsap, ScrollTrigger } from '../core/gsap.js';

const catImages = {
  kitchen: 'assets/products/p-chopper-1.jpg',
  home: 'assets/products/p-pet-1.jpg',
  tech: 'assets/products/p-powerbank-1.jpg',
};

const MANIFESTO = [
  'Fewer', 'things,', 'more', 'thought.', 'Explore', 'a', 'small', 'collection',
  'of', 'objects', 'for', 'the', 'rhythms', 'of', 'everyday', 'life.'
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
        <div class="hero-atmosphere" aria-hidden="true"></div>
        <div class="hero-canvas" id="heroCanvas" aria-hidden="true"><div class="hero-art"></div></div>
        <div class="hero-inner">
          <h1 class="hero-title">Useful things, chosen with intent.</h1>
          <p class="hero-sub">Thoughtful objects for the kitchen, home and everyday life. A small collection, with room to discover.</p>
          <div class="hero-ctas">
            <a class="btn btn-primary magnetic" data-magnetic="0.2" href="#/shop" data-link>Shop all objects</a>
          </div>
        </div>
        <div class="hero-bottom"><nav class="hero-categories" aria-label="Shop by category"><a href="#/shop?cat=kitchen" data-link>Kitchen</a><a href="#/shop?cat=home" data-link>Home & cleaning</a><a href="#/shop?cat=tech" data-link>Electronics</a></nav><span class="hero-scroll">Scroll to explore</span></div>
      </section>
      <div class="archive-bridge" aria-hidden="true"><span>Useful in everyday life</span></div>

      <section class="manifesto section">
        <div class="container">
          <div class="manifesto-stage">
            <span class="eyebrow">The standard</span>
            <p class="manifesto-text" id="manifestoText">${MANIFESTO.map((w) => `<span class="word">${w}</span>`).join(' ')}</p>
            <div class="manifesto-foot">
              <div class="manifesto-stat"><span class="num" data-count="9">0</span><span class="lbl">Objects in the first catalogue</span></div>
              <div class="manifesto-stat"><span class="num" data-count="3">0</span><span class="lbl">Categories, nothing random</span></div>

            </div>
          </div>
        </div>
      </section>

      <section class="section-tight">
        <div class="container">
          <div class="section-head">
            <div>
              <h2>Explore by category.</h2>
            </div>
            <a class="btn btn-ghost" href="#/shop" data-link>All objects ${icon('arrow')}</a>
          </div>
          <div class="cat-grid">${cats}</div>
        </div>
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

      <section class="featured finale" id="featured">
        <div class="container">
          <div class="featured-head">
            <div>
              <span class="eyebrow">The collection</span>
              <h2>Nine objects. No filler.</h2>
            </div>
            <div class="featured-actions">
              <span class="featured-hint">Scroll to walk through ${icon('arrow')}</span>
              <a class="btn btn-ghost" href="#/shop" data-link>Shop all nine ${icon('arrow')}</a>
            </div>
          </div>
        </div>
        <div class="hscroll" id="featuredTrack">${cards}</div>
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
        // The still artwork remains visible if interaction cannot initialise.
      }
      onCleanup(() => heroApi.dispose());

      // One restrained entrance; essential content remains visible without animation.
      if (!reduced() && window.gsap) {
        const intro = gsap.fromTo(hero.querySelector('.hero-inner'),
          { y: 16 }, { y: 0, duration: .65, ease: 'power3.out' });
        onCleanup(() => intro.kill());
      }

      // The gallery and typography leave at different speeds, revealing the archive below.
      if (!reduced()) {
        const transition = gsap.timeline({ scrollTrigger: { trigger: hero, start: 'top top', end: 'bottom top', scrub: true } });
        transition.to(hero.querySelector('.hero-inner'), { yPercent: -8, ease: 'none' }, 0)
          .to(hero.querySelector('.hero-canvas'), { yPercent: 12, scale: 1.08, opacity: .3, ease: 'none' }, 0)
          .fromTo(el.querySelector('.archive-bridge'), { clipPath: 'inset(45% 0 0 0)' }, { clipPath: 'inset(0% 0 0 0)', ease: 'none' }, .15);
        onCleanup(() => { transition.scrollTrigger?.kill(); transition.kill(); });
      }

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


      /* Collection walkthrough: pinned horizontal scroll + depth */
      pinHorizontal(el.querySelector('#featured'), el.querySelector('#featuredTrack'));
      const depth = depthWalkthrough(el.querySelector('#featuredTrack'));
      onCleanup(() => depth.destroy());

      /* Categories: parallax layers + 3D tilt */
      const cats = categoryLayers(el.querySelector('.cat-grid'));
      onCleanup(() => cats.destroy());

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
