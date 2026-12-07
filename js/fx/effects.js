/* ============================================================
   UTILE® — Effects: kinetic type, reveals, count-up, marquee,
   horizontal walkthrough, scroll-scrubbed manifesto
   ============================================================ */

import { gsap, ScrollTrigger } from '../core/gsap.js';

const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const desktop = window.matchMedia('(min-width: 901px)').matches;

/* ---------- Kinetic typography ---------- */
export function kinetic(el, { stagger = 0.05, prefix = false } = {}) {
  if (!el) return;
  const text = el.textContent.trim();
  el.textContent = '';
  el.setAttribute('aria-label', text);

  const frag = document.createDocumentFragment();
  text.split(' ').forEach((word, i, arr) => {
    const w = document.createElement('span');
    w.className = 'kw';
    const inner = document.createElement('span');
    inner.className = 'kw-in';
    inner.textContent = prefix && i === 0 ? word : word;
    w.appendChild(inner);
    frag.appendChild(w);
    if (i < arr.length - 1) frag.appendChild(document.createTextNode(' '));
  });
  el.appendChild(frag);

  if (reduced) {
    gsap.set(el.querySelectorAll('.kw-in'), { yPercent: 0 });
    return;
  }
  gsap.fromTo(
    el.querySelectorAll('.kw-in'),
    { yPercent: 130, rotate: 5, opacity: 0 },
    { yPercent: 0, rotate: 0, opacity: 1, duration: 0.9, ease: 'power4.out', stagger }
  );
}

/* ---------- Scroll reveals ---------- */
export function revealAll(container) {
  const items = container.querySelectorAll('.will-reveal');
  if (reduced) {
    items.forEach((el) => { el.style.opacity = 1; el.style.transform = 'none'; });
    return;
  }
  items.forEach((el, i) => {
    gsap.fromTo(
      el,
      { opacity: 0, y: 34 },
      {
        opacity: 1, y: 0, duration: 0.85, ease: 'power3.out',
        delay: (i % 3) * 0.06,
        scrollTrigger: { trigger: el, start: 'top 88%', once: true },
      }
    );
  });
}

/* ---------- Count-up ---------- */
export function countUp(el) {
  const target = parseFloat(el.dataset.count);
  const decimals = parseInt(el.dataset.decimals || '0', 10);
  const suffix = el.dataset.suffix || '';
  const format = (v) => v.toLocaleString('en-IN', { minimumFractionDigits: decimals, maximumFractionDigits: decimals }) + suffix;
  if (reduced) { el.textContent = format(target); return; }
  const obj = { v: 0 };
  gsap.to(obj, {
    v: target, duration: 1.6, ease: 'power2.out',
    scrollTrigger: { trigger: el, start: 'top 90%', once: true },
    onUpdate: () => { el.textContent = format(obj.v); },
  });
}

/* ---------- Marquee (seamless, CSS-driven) ---------- */
export function initMarquee(track) {
  const container = track.parentElement;
  let guard = 0;
  while (track.scrollWidth < container.offsetWidth * 2 && guard < 6) {
    track.innerHTML += track.innerHTML;
    guard++;
  }
}

/* ---------- Horizontal walkthrough (desktop pin) ---------- */
export function pinHorizontal(section, track) {
  if (!desktop || reduced) {
    // Native horizontal snap-scrolling fallback (tablet / mobile)
    section.classList.add('is-snap');
    track.classList.add('hscroll-snap');
    track.style.width = '100%';
    track.style.overflowX = 'auto';
    track.style.paddingBottom = '1.2rem';
    track.style.flexWrap = 'nowrap';
    return null;
  }
  const getDist = () => Math.max(0, track.scrollWidth - window.innerWidth + 120);
  const tween = gsap.to(track, {
    x: () => -getDist(),
    ease: 'none',
    scrollTrigger: {
      trigger: section,
      start: 'top top',
      end: () => `+=${getDist()}`,
      scrub: 1,
      pin: true,
      invalidateOnRefresh: true,
      anticipatePin: 1,
    },
  });
  return tween;
}

/* ---------- Scroll-scrubbed word-by-word manifesto ---------- */
export function manifestoScrub(el) {
  if (reduced) {
    el.querySelectorAll('.word').forEach((w) => w.classList.add('lit'));
    return;
  }
  gsap.to(el.querySelectorAll('.word'), {
    opacity: 1, stagger: 0.12, ease: 'none',
    scrollTrigger: { trigger: el, start: 'top 78%', end: 'bottom 32%', scrub: true },
  });
}

/* ---------- Clip-path mask reveal for section heads ---------- */
export function maskReveal(el) {
  if (!el || reduced) return;
  gsap.fromTo(
    el,
    { clipPath: 'inset(0 0 100% 0)' },
    {
      clipPath: 'inset(0 0 0% 0)', duration: 1.1, ease: 'power4.out',
      scrollTrigger: { trigger: el, start: 'top 85%', once: true },
    }
  );
}

/* ---------- Light sweep on hero title (periodic) ---------- */
export function periodicSweep(el) {
  if (reduced || !el) return;
  gsap.to(el, {
    backgroundPosition: '220% center',
    duration: 2.6, ease: 'power2.inOut', repeat: -1, repeatDelay: 3.2,
  });
}
