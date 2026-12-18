/* ============================================================
   Re-export globally-loaded animation libraries (classic scripts).
   If the CDN is unreachable, a minimal no-op shim keeps the site
   fully renderable — content first, motion as enhancement.
   ============================================================ */

const realGsap = window.gsap;

if (realGsap) {
  var gsap = realGsap;
  var ScrollTrigger = window.ScrollTrigger;
  var Lenis = window.Lenis;
} else {
  const noop = () => {};
  const tickerish = { add: noop, remove: noop, lagSmoothing: noop };
  var gsap = new Proxy(
    { registerPlugin: noop, ticker: tickerish, utils: { wrap: () => noop }, globalTimeline: { clear: noop } },
    {
      get(target, prop) {
        if (prop in target) return target[prop];
        // Any tween/setter call returns a chainable no-op.
        return () => chain;
      },
    }
  );
  const chain = new Proxy(function () {}, {
    get: () => () => chain,
    apply: () => chain,
  });
  var ScrollTrigger = undefined;
  var Lenis = undefined;
}

export { gsap, ScrollTrigger, Lenis };
