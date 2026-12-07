/* ============================================================
   UTILE® — Collection view: filters, sorting, product grid
   ============================================================ */

import { store } from '../core/store.js';
import { PRODUCTS, productsByCat } from '../data/products.js';
import { CATEGORIES } from '../data/site.js';
import { productCard, icon } from '../core/ui.js';
import { kinetic } from '../fx/effects.js';
import { gsap } from '../core/gsap.js';

const SORTS = {
  featured: (a, b) => 0,
  'price-asc': (a, b) => store.priceOf(a) - store.priceOf(b),
  'price-desc': (a, b) => store.priceOf(b) - store.priceOf(a),
  name: (a, b) => a.name.localeCompare(b.name),
};

export function render({ query }) {
  const cat = CATEGORIES[query.cat] ? query.cat : null;
  const catName = cat ? CATEGORIES[cat].name : 'Every object';
  const catBlurb = cat
    ? CATEGORIES[cat].blurb
    : 'The whole catalogue — kitchen, home and carry, held to the same standard.';

  const chips = [
    { id: null, name: 'All' },
    ...Object.values(CATEGORIES).map((c) => ({ id: c.id, name: c.name })),
  ].map((c) => `
    <button class="chip ${cat === c.id ? 'is-active' : ''}" data-cat="${c.id ?? ''}">${c.name}</button>
  `).join('');

  return {
    html: `
    <div data-title="${catName}">
      <section class="collection-head">
        <div class="container">
          <span class="eyebrow">The collection</span>
          <h1 class="collection-title" data-kinetic>${catName}</h1>
          <p class="collection-sub">${catBlurb}</p>
          <div class="collection-bar">
            <div class="filter-chips" id="filterChips">${chips}</div>
            <div style="display:flex;gap:1rem;align-items:center">
              <span class="collection-count" id="collectionCount"></span>
              <select class="sort-select" id="sortSelect" aria-label="Sort products">
                <option value="featured">Featured</option>
                <option value="price-asc">Price · low to high</option>
                <option value="price-desc">Price · high to low</option>
                <option value="name">Name · A to Z</option>
              </select>
            </div>
          </div>
        </div>
      </section>
      <section>
        <div class="container">
          <div class="product-grid" id="productGrid"></div>
        </div>
      </section>
    </div>`,
    init(el) {
      kinetic(el.querySelector('[data-kinetic]'));
      const grid = el.querySelector('#productGrid');
      const count = el.querySelector('#collectionCount');
      let activeCat = cat;
      let activeSort = 'featured';

      function draw() {
        const list = [...productsByCat(activeCat)].sort(SORTS[activeSort]);
        count.textContent = `${list.length} object${list.length === 1 ? '' : 's'}`;
        grid.innerHTML = '';
        list.forEach((p) => grid.appendChild(productCard(p)));
        gsap.fromTo(
          grid.children,
          { opacity: 0, y: 26 },
          { opacity: 1, y: 0, duration: 0.6, ease: 'power3.out', stagger: 0.05, overwrite: true }
        );
      }

      el.querySelector('#filterChips').addEventListener('click', (e) => {
        const chip = e.target.closest('.chip');
        if (!chip) return;
        activeCat = chip.dataset.cat || null;
        el.querySelectorAll('.chip').forEach((c) => c.classList.toggle('is-active', c === chip));
        draw();
      });

      el.querySelector('#sortSelect').addEventListener('change', (e) => {
        activeSort = e.target.value;
        draw();
      });

      draw();
    },
  };
}
