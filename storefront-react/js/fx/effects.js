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

/* ---------- Particle morph: ring → sphere → scatter (brand moment) ---------- */
export function particleMorph(canvas, { count = 420 } = {}) {
  const ctx = canvas.getContext('2d');
  const isReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const rand = (a, b) => a + Math.random() * (b - a);
  const smooth = (x) => x * x * (3 - 2 * x);

  let W = 0, H = 0, dpr = 1;
  let progress = 0;
  let raf = null;
  let visible = true;
  let running = false;

  /* Target shapes in normalised space */
  const ring = [], sphere = [], scatter = [];
  for (let i = 0; i < count; i++) {
    const a = (i / count) * Math.PI * 2;
    ring.push([Math.cos(a) * rand(0.58, 0.66), Math.sin(a) * rand(0.55, 0.63)]);
    const k = i + 0.5;
    const phi = Math.acos(1 - (2 * k) / count);
    const theta = Math.PI * (1 + Math.sqrt(5)) * k;
    sphere.push([Math.sin(phi) * Math.cos(theta) * 0.66, Math.sin(phi) * Math.sin(theta) * 0.66]);
    const sa = Math.random() * Math.PI * 2;
    const sr = rand(0.35, 0.95);
    scatter.push([Math.cos(sa) * sr, Math.sin(sa) * sr]);
  }
  const current = ring.map(([x, y]) => [x, y]);
  const sizes = Array.from({ length: count }, () => rand(0.8, 2.1));
  const emberIdx = new Set(Array.from({ length: Math.floor(count / 6) }, () => Math.floor(Math.random() * count)));

  function resize() {
    const rect = canvas.parentElement.getBoundingClientRect();
    dpr = Math.min(devicePixelRatio || 1, 2);
    W = Math.max(1, Math.floor(rect.width * dpr));
    H = Math.max(1, Math.floor(rect.height * dpr));
    canvas.width = W;
    canvas.height = H;
  }

  function frame() {
    raf = requestAnimationFrame(frame);
    if (!visible) return;
    const cx = W / 2, cy = H / 2;
    const scale = Math.min(W, H) * 0.36;

    let A = ring, B = sphere, k = 0;
    if (progress < 0.5) { A = ring; B = sphere; k = smooth(progress / 0.5); }
    else { A = sphere; B = scatter; k = smooth((progress - 0.5) / 0.5); }

    ctx.clearRect(0, 0, W, H);
    ctx.globalCompositeOperation = 'lighter';
    for (let i = 0; i < count; i++) {
      const tx = A[i][0] + (B[i][0] - A[i][0]) * k;
      const ty = A[i][1] + (B[i][1] - A[i][1]) * k;
      const c = current[i];
      c[0] += (tx - c[0]) * 0.07;
      c[1] += (ty - c[1]) * 0.07;
      const x = cx + c[0] * scale;
      const y = cy + c[1] * scale;
      const r = sizes[i] * dpr;
      ctx.beginPath();
      ctx.fillStyle = emberIdx.has(i) ? 'rgba(255,90,31,0.85)' : 'rgba(244,241,234,0.55)';
      ctx.arc(x, y, r, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  function start() {
    if (running) return;
    running = true;
    resize();
    if (isReduced) {
      /* Static single frame: the ring */
      progress = 0;
      const cx = W / 2, cy = H / 2, scale = Math.min(W, H) * 0.36;
      ctx.clearRect(0, 0, W, H);
      ctx.globalCompositeOperation = 'lighter';
      for (let i = 0; i < count; i++) {
        ctx.beginPath();
        ctx.fillStyle = emberIdx.has(i) ? 'rgba(255,90,31,0.8)' : 'rgba(244,241,234,0.5)';
        ctx.arc(cx + ring[i][0] * scale, cy + ring[i][1] * scale, sizes[i] * dpr, 0, Math.PI * 2);
        ctx.fill();
      }
      return;
    }
    frame();
  }

  function stop() {
    running = false;
    if (raf) cancelAnimationFrame(raf);
    raf = null;
  }

  /* Scroll drive */
  const trigger = canvas.closest('section') || canvas.parentElement;
  const st = ScrollTrigger.create({
    trigger,
    start: 'top 85%',
    end: 'bottom 15%',
    scrub: 0.6,
    onUpdate: (self) => { progress = self.progress; },
  });

  const io = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    if (visible && !running) start();
    if (!visible && running && !isReduced) { /* keep loop cheap */ }
  }, { threshold: 0.02 });
  io.observe(canvas);

  window.addEventListener('resize', resize);
  start();

  return {
    destroy() {
      stop();
      st.kill();
      io.disconnect();
      window.removeEventListener('resize', resize);
    },
  };
}

/* ---------- Depth in the collection walkthrough ---------- */
export function depthWalkthrough(track) {
  if (reduced || !track) return { destroy() {} };
  const cards = [...track.children];
  if (!cards.length) return { destroy() {} };
  let ticking = false;

  function update() {
    ticking = false;
    const vw = innerWidth;
    for (const card of cards) {
      const r = card.getBoundingClientRect();
      if (r.right < -200 || r.left > vw + 200) continue;
      const d = (r.left + r.width / 2 - vw / 2) / vw; // -0.5 … 0.5
      const ad = Math.min(1, Math.abs(d) * 2);
      const media = card.querySelector('.pc-media');
      if (media) {
        const scale = 1 - ad * 0.16;
        const rot = d * 16;
        media.style.transform = `scale(${scale.toFixed(3)}) rotateY(${rot.toFixed(2)}deg)`;
      }
      card.style.opacity = (1 - ad * 0.32).toFixed(3);
    }
  }

  function onScroll() {
    if (!ticking) { ticking = true; requestAnimationFrame(update); }
  }

  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onScroll);
  update();

  return {
    destroy() {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      cards.forEach((card) => {
        card.style.opacity = '';
        const media = card.querySelector('.pc-media');
        if (media) media.style.transform = '';
      });
    },
  };
}

/* ---------- Category tiles: parallax layers + 3D tilt ---------- */
export function categoryLayers(scope) {
  const cleanups = [];
  scope.querySelectorAll('.cat-tile').forEach((tile) => {
    const img = tile.querySelector('img');

    /* Scroll parallax on the image layer (scale keeps edges covered) */
    if (img && !reduced) {
      gsap.fromTo(img, { y: -26, scale: 1.15 }, {
        y: 26, scale: 1.15, ease: 'none',
        scrollTrigger: { trigger: tile, start: 'top 95%', end: 'bottom 5%', scrub: true },
      });
    }

    /* Pointer tilt (CSS 3D) */
    const onMove = (e) => {
      const r = tile.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - 0.5;
      const y = (e.clientY - r.top) / r.height - 0.5;
      tile.style.setProperty('--ry', `${(x * 7).toFixed(2)}deg`);
      tile.style.setProperty('--rx', `${(-y * 7).toFixed(2)}deg`);
    };
    const onLeave = () => {
      tile.style.setProperty('--rx', '0deg');
      tile.style.setProperty('--ry', '0deg');
    };
    tile.addEventListener('mousemove', onMove);
    tile.addEventListener('mouseleave', onLeave);
    cleanups.push(() => {
      tile.removeEventListener('mousemove', onMove);
      tile.removeEventListener('mouseleave', onLeave);
    });
  });
  return { destroy() { cleanups.forEach((fn) => fn()); } };
}
