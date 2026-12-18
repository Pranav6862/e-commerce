/* ============================================================
   UTILE® — Custom cursor + magnetic hover
   Disabled on touch devices and for reduced-motion users.
   ============================================================ */

import { gsap } from './gsap.js';

const fine = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

let ring, dot, label, enabled = false;

export function initCursor() {
  if (!fine || reduced) return;
  enabled = true;
  const cursor = document.querySelector('.cursor');
  ring = cursor.querySelector('.cursor-ring');
  dot = cursor.querySelector('.cursor-dot');
  label = cursor.querySelector('.cursor-label');

  let mx = innerWidth / 2, my = innerHeight / 2;
  let rx = mx, ry = my;

  document.addEventListener('mousemove', (e) => {
    mx = e.clientX; my = e.clientY;
    gsap.set(dot, { x: mx, y: my });
  }, { passive: true });

  gsap.ticker.add(() => {
    rx += (mx - rx) * 0.16;
    ry += (my - ry) * 0.16;
    gsap.set(ring, { x: rx, y: ry });
  });

  document.addEventListener('mousedown', () => cursor.classList.add('is-active'));
  document.addEventListener('mouseup', () => cursor.classList.remove('is-active'));
  document.addEventListener('mouseleave', () => cursor.classList.add('is-hidden'));
  document.addEventListener('mouseenter', () => cursor.classList.remove('is-hidden'));

  // Delegate hover states
  document.addEventListener('mouseover', (e) => {
    const labelled = e.target.closest('[data-cursor]');
    const interactive = e.target.closest('a, button, .product-card, .faq-q, input, select, textarea, label');
    cursor.classList.toggle('is-label', !!labelled);
    cursor.classList.toggle('is-hover', !labelled && !!interactive);
    if (labelled) label.textContent = labelled.dataset.cursor;
  });

  initMagnetic();
}

function initMagnetic() {
  document.addEventListener('mousemove', (e) => {
    const el = e.target.closest('.magnetic');
    if (!el) return;
    const bounds = el.getBoundingClientRect();
    const x = e.clientX - bounds.left - bounds.width / 2;
    const y = e.clientY - bounds.top - bounds.height / 2;
    const strength = parseFloat(el.dataset.magnetic || '0.35');
    gsap.to(el, { x: x * strength, y: y * strength, duration: 0.5, ease: 'power3.out' });
  }, { passive: true });

  document.addEventListener('mouseout', (e) => {
    const el = e.target.closest('.magnetic');
    if (!el) return;
    gsap.to(el, { x: 0, y: 0, duration: 0.7, ease: 'elastic.out(1, 0.4)' });
  });
}
