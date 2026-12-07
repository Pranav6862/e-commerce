/* ============================================================
   UTILE® — Product detail view
   ============================================================ */

import { store } from '../core/store.js';
import { getProduct, productsByCat } from '../data/products.js';
import { CATEGORIES } from '../data/site.js';
import { icon, productCard, demoStage, qtyStepper, initAccordion, toast, burst } from '../core/ui.js';
import { kinetic } from '../fx/effects.js';
import { gsap } from '../core/gsap.js';

export function render({ slug }) {
  const p = getProduct(slug);

  if (!p) {
    return import('./pages.js').then((m) => m.notFound({ slug }));
  }

  const cat = CATEGORIES[p.cat];
  const price = store.money(store.priceOf(p));
  const taxNote = store.regionCfg().tax === 'GST included' ? 'incl. GST' : 'tax calculated at checkout';
  const ship = store.regionCfg().shipping;
  const live = store.isLiveRegion();

  const features = p.features.map((f) => `
    <div class="feature-item">
      <span class="fi-icon">${icon(f.icon)}</span>
      <div><h4>${f.title}</h4><p>${f.text}</p></div>
    </div>`).join('');

  const specs = p.specs.map(([k, v]) => `
    <div class="spec-table-row"><dt>${k}</dt><dd>${v}</dd></div>`).join('');

  const faqs = p.faqs.map(({ q, a }) => `
    <div class="faq-item">
      <button class="faq-q" aria-expanded="false">${q}<span class="fx">+</span></button>
      <div class="faq-a"><p>${a}</p></div>
    </div>`).join('');

  const related = productsByCat(p.cat).filter((x) => x.slug !== p.slug).slice(0, 3);
  const relatedCards = related.map((r) => productCard(r).outerHTML).join('');

  const deliveryRows = live
    ? `
      <div class="de-row"><span>Dispatch</span><span class="val">1–2 business days</span></div>
      <div class="de-row"><span>Delivery estimate</span><span class="val ok">${ship.days[0]}–${ship.days[1]} business days</span></div>
      <div class="de-row"><span>Shipping</span><span class="val">${ship.fee === 0 ? 'Free' : `${store.money(ship.fee)} · free above ${store.money(ship.freeAbove)}`}</span></div>
      <div class="de-row"><span>Fulfilment</span><span class="val" style="font-weight:400">${ship.note}</span></div>`
    : `
      <div class="de-row"><span>Status</span><span class="val">Fulfilment setup in progress for this region</span></div>
      <div class="de-row"><span>Planning estimate</span><span class="val">${ship.days[0]}–${ship.days[1]} business days</span></div>
      <p class="co-note">International checkout activates once regional suppliers and compliance are confirmed. Leave your email and we will write before it opens.</p>
      <form class="de-waitlist" id="waitlistForm" style="display:flex;gap:.5rem">
        <input type="email" required placeholder="you@example.com" aria-label="Email for waitlist"
          style="flex:1;height:44px;border-radius:22px;border:1px solid var(--line);background:var(--ink-2);padding-inline:1rem;color:var(--cream);outline:none">
        <button class="btn btn-ghost" style="height:44px;padding-inline:1.1rem" type="submit">Notify me</button>
      </form>`;

  return {
    html: `
    <div data-title="${p.name}">
      <section class="pdp">
        <div class="container">
          <nav class="breadcrumb" aria-label="Breadcrumb">
            <a href="#/" data-link>Home</a><span class="sep">/</span>
            <a href="#/shop" data-link>Shop</a><span class="sep">/</span>
            <a href="#/shop?cat=${p.cat}" data-link>${cat.name}</a><span class="sep">/</span>
            <span class="muted">${p.name}</span>
          </nav>

          <div class="pdp-grid">
            <div class="pdp-gallery">
              <div class="pdp-main" id="pdpMain">
                <img id="pdpMainImg" src="${p.imgs[0]}" alt="${p.name} — product photograph" width="900" height="900">
                <div class="pc-sweep"></div>
              </div>
              <div class="pdp-thumbs">
                ${p.imgs.map((src, i) => `
                  <button class="pdp-thumb ${i === 0 ? 'is-active' : ''}" data-src="${src}" aria-label="View image ${i + 1}">
                    <img src="${src}" alt="" width="120" height="120">
                  </button>`).join('')}
              </div>
            </div>

            <div class="pdp-info">
              <span class="eyebrow" style="color:${cat.hue}">${cat.name}</span>
              <h1 class="pdp-title" data-kinetic>${p.name}</h1>
              <p class="pdp-tagline">${p.tagline}</p>
              <div class="pdp-price-row">
                <span class="pdp-price" id="pdpPrice">${price}</span>
                <span class="pdp-tax-note">${taxNote}</span>
              </div>
              <div class="pdp-buy">
                <div id="pdpQty"></div>
                <button class="btn btn-primary magnetic" data-magnetic="0.2" id="pdpAdd" style="gap:.5rem">
                  ${icon('box')} Add to cart
                </button>
              </div>
              <ul class="pdp-assurance">
                <li>${icon('truck')} Dispatch in 1–2 business days · delivery ${ship.days[0]}–${ship.days[1]} days</li>
                <li>${icon('shieldCheck')} 6-month replacement warranty against manufacturing defects</li>
                <li>${icon('return')} 14-day returns, unused and in original packaging</li>
              </ul>
              <p class="pdp-story" style="color:var(--cream-dim);line-height:1.75">${p.story}</p>
            </div>
          </div>

          <div id="demoMount"></div>

          <section class="section-tight">
            <span class="eyebrow">Why it earns its place</span>
            <div class="feature-list will-reveal-parent">${features}</div>
          </section>

          <section class="section-tight">
            <div class="section-head">
              <div>
                <span class="eyebrow">Details</span>
                <h2>Specifications &amp; box contents</h2>
              </div>
            </div>
            <dl class="spec-table">${specs}</dl>
            <p class="spec-note">In the box: ${p.includes} Specifications reflect supplier documentation for this product class and are re-verified against physical samples before any paid campaign runs.</p>
          </section>

          <section class="section-tight">
            <span class="eyebrow">Delivery</span>
            <div class="delivery-est">
              <h4>Shipping to ${store.regionCfg().name}</h4>
              ${deliveryRows}
            </div>
          </section>

          <section class="section-tight">
            <span class="eyebrow">Questions</span>
            <h2 style="font-size:var(--step-3);font-weight:300;margin-top:.8rem">Frequently asked</h2>
            <div class="faq-list">${faqs}</div>
          </section>

          ${related.length ? `
          <section class="related">
            <h2>More from ${cat.name}</h2>
            <div class="product-grid">${relatedCards}</div>
          </section>` : ''}
        </div>
      </section>
    </div>`,
    init(el) {
      kinetic(el.querySelector('[data-kinetic]'));

      /* Gallery */
      const mainImg = el.querySelector('#pdpMainImg');
      const main = el.querySelector('#pdpMain');
      el.querySelectorAll('.pdp-thumb').forEach((btn) => {
        btn.addEventListener('click', () => {
          el.querySelectorAll('.pdp-thumb').forEach((b) => b.classList.remove('is-active'));
          btn.classList.add('is-active');
          gsap.fromTo(mainImg, { opacity: 0.4, scale: 1.03 }, { opacity: 1, scale: 1, duration: 0.5, ease: 'power2.out' });
          mainImg.src = btn.dataset.src;
        });
      });

      /* 3D product tilt */
      const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
      const fine = matchMedia('(hover: hover) and (pointer: fine)').matches;
      if (!reduced && fine) {
        main.addEventListener('mousemove', (e) => {
          const r = main.getBoundingClientRect();
          const x = (e.clientX - r.left) / r.width - 0.5;
          const y = (e.clientY - r.top) / r.height - 0.5;
          gsap.to(mainImg, { rotateY: x * 9, rotateX: -y * 9, scale: 1.04, duration: 0.4, ease: 'power2.out' });
        });
        main.addEventListener('mouseleave', () => {
          gsap.to(mainImg, { rotateY: 0, rotateX: 0, scale: 1, duration: 0.8, ease: 'elastic.out(1, 0.5)' });
        });
      }

      /* Demo stage */
      el.querySelector('#demoMount').appendChild(demoStage(p));

      /* Features line-draw on scroll */
      gsap.fromTo(el.querySelectorAll('.fi-icon svg path, .fi-icon svg circle, .fi-icon svg line'),
        { strokeDasharray: 60, strokeDashoffset: 60 },
        {
          strokeDashoffset: 0, duration: 1.1, ease: 'power2.out', stagger: 0.08,
          scrollTrigger: { trigger: el.querySelector('.feature-list'), start: 'top 85%', once: true },
        });

      /* Buy */
      const stepper = qtyStepper(1);
      el.querySelector('#pdpQty').appendChild(stepper);
      const addBtn = el.querySelector('#pdpAdd');
      addBtn.addEventListener('click', (e) => {
        store.add(p.slug, stepper.getQty());
        burst(e.clientX, e.clientY);
        toast(`${p.name} added to cart`);
      });

      /* Waitlist (non-live regions) */
      const waitlist = el.querySelector('#waitlistForm');
      if (waitlist) {
        waitlist.addEventListener('submit', (e) => {
          e.preventDefault();
          waitlist.innerHTML = '<p class="serif-i" style="color:var(--ok);font-size:var(--step--1)">Noted — we will write before checkout opens in your region.</p>';
        });
      }

      initAccordion(el);

      /* Entrance */
      gsap.fromTo(el.querySelector('.pdp-gallery'), { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: 0.9, ease: 'power3.out' });
      gsap.fromTo(el.querySelector('.pdp-info'), { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: 0.9, delay: 0.12, ease: 'power3.out' });

      /* Related cards reveal */
      gsap.fromTo(el.querySelectorAll('.related .product-card'),
        { opacity: 0, y: 26 },
        { opacity: 1, y: 0, duration: 0.6, stagger: 0.06, ease: 'power3.out',
          scrollTrigger: { trigger: el.querySelector('.related'), start: 'top 88%', once: true } });

      if (window.ScrollTrigger) ScrollTrigger.refresh();
    },
  };
}
