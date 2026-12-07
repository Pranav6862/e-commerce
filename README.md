# UTILE® — Curated dropshipping storefront

A distinctive, immersive e-commerce front-end for a curated catalogue of useful
objects (kitchen · home & cleaning · tech & carry), built to be conversion-focused,
honest about its data, and architecturally ready for regional dropshipping.

---

## 1. Architecture decision (important)

**The workspace was empty** — no existing WordPress, WooCommerce, theme, hosting
or deployment configuration was found, and the sandbox has no PHP/MySQL runtime.
Rather than installing a stack that cannot be run, tested or hosted here, this
build delivers:

- A **complete, working storefront** (home, collection, product, cart, checkout,
  journal, policies) as a fast static/front-end application.
- A **clean domain data layer** (`js/data/`, `js/core/store.js`) that mirrors the
  WooCommerce domain model (products, prices, cart lines, shipping rules, regions)
  and is the single swap-point for a WooCommerce REST-backed implementation.

The build deliberately keeps commerce logic (cart math, totals, shipping rules,
order confirmation) in one small module so moving to WooCommerce server-side
rendering later does not require redesigning the experience.

**Swap point:** `js/core/store.js` — replace `localStorage` persistence with
`fetch()` calls to `/wp-json/wc/store/...` and keep the same API surface
(`add / remove / setQty / on('cart')`). Product data maps 1:1 to WooCommerce
products (`slug`, `prices`, `images`, `specs`).

## 2. Run it

```bash
cd /home/user
python3 -m http.server 8080 --bind 0.0.0.0     # or: npm start
# open http://localhost:8080
```

CDN dependencies (loaded with graceful fallbacks): GSAP + ScrollTrigger,
Lenis (smooth scroll), Three.js (hero), Google Fonts.

## 3. What's inside

```
index.html            Shell: header, region picker, cart drawer, overlays, SEO meta
css/tokens.css        Design tokens (colour, type scale, space, motion)
css/base.css          Header, cursor, liquid overlay, buttons, drawer, toasts, footer
css/views.css         Home, collection, PDP, checkout, pages, demo stages, responsive
js/data/site.js       Regions, shipping/tax/payment config, categories, journal, policies
js/data/products.js   The 9-product catalogue (see provenance note below)
js/core/store.js      Cart + region state, money formatting, pub/sub
js/core/router.js     Hash router with liquid scene transitions
js/core/ui.js         Icons, product cards, toasts, particle bursts, demo stages
js/core/cursor.js     Custom cursor + magnetic hover
js/fx/effects.js      Kinetic type, reveals, count-up, marquee, horizontal walkthrough
js/fx/hero3d.js       Three.js hero scene (pauses off-screen, disposes on route change)
js/views/*.js         Home, collection, product, checkout, pages
```

## 4. Data provenance (read before publishing)

| Data | Status |
|---|---|
| Product selection | The 9 candidates approved in the brief (3 kitchen, 3 home, 3 tech) |
| Prices | **Placeholder retail figures per region** — set explicitly per region, never auto-converted; pending supplier quotations |
| Specifications | Supplier-listing class figures, labelled on-site as pending sample verification |
| Imagery | Placeholder product photography from public marketplace listings — replace with licensed supplier/brand assets at launch |
| Delivery estimates | Planning figures from `site.js`; international regions are `live: false` until fulfilment is confirmed |
| Reviews / stock / sales counters | **None — deliberately.** No fake social proof anywhere |
| Checkout | Front-end demonstration; no card data leaves the browser. Payment section is the gateway integration point |

## 5. Regional commerce architecture

- Four region profiles (IN, US, UK, EU) in `js/data/site.js`: currency, locale
  formatting, tax label, shipping fee/free-threshold/delivery window, payment
  methods, `live` flag.
- India is live; US/UK/EU browse with honest "checkout opens soon" states and
  waitlist capture — no region is advertised until fulfilment exists.
- Switching region re-renders prices, cart, delivery estimates and checkout.

## 6. Interaction map (effect → purpose)

| Effect | Where |
|---|---|
| Kinetic typography | Hero headline, page titles |
| Three.js scene + scroll push-through | Home hero |
| Liquid route transition | Every view change |
| Horizontal walkthrough (pinned) / snap scroll | Home collection, mobile fallback |
| Scroll-scrubbed word reveal | Manifesto |
| Count-up | Catalogue stats |
| Light sweep / 3D tilt / thumbnails | Product gallery |
| Per-product CSS demonstration | PDP "How it works" stage |
| Line-draw icons | PDP features |
| Particle burst + pop-in toast | Add to cart |
| Magnetic buttons, custom cursor | Global CTAs / product cards |
| Overshoot / smooth state transitions | Cart drawer, accordions |
| Clip-path mobile menu | Mobile nav |

Reduced-motion and WebGL/CDN failures degrade to a fully readable static site.

## 7. Testing performed

- `node --check` on all 16 JS modules.
- Headless data + store test: catalogue integrity (9 products, images on disk,
  4-region prices, categories/demos valid), cart math, region price switching,
  currency formatting, lookups.
- Headless render test of every view (home, collection, all 9 PDPs, checkout
  empty state, 7 policy pages, journal index + article, 404).
- Static server smoke test (200s for HTML/CSS/JS/images).

**Not yet performed (needs a real browser + live backend):** Lighthouse/INP
measurements, real payment gateway test, WooCommerce order sync, courier API
estimates, accessibility audit, device-lab visual pass.

## 8. Before launch — checklist

1. Replace placeholder imagery with licensed supplier assets; add real alt text.
2. Verify every spec against physical samples (charger watts, vacuum suction, capacities).
3. Replace placeholder prices with supplier-quoted regional price lists.
4. Confirm international fulfilment + compliance (BIS/WPC, battery shipping docs).
5. Connect checkout to the payment gateway; enable live regions.
6. Point `care@utile.example` at a real support channel; add analytics.
7. Run Lighthouse + a full purchase journey on mobile.
