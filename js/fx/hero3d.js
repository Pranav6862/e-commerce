/* A small pointer response for the illustrative hero, stopped when idle or offscreen. */
export function initHero(container) {
  if (!container) return { dispose() {} };
  const hero = container.closest('.hero');
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  let frame = 0, targetX = 0, targetY = 0, x = 0, y = 0, visible = true;
  function tick() {
    frame = 0;
    if (!visible || motion.matches || document.hidden) return;
    x += (targetX - x) * .09; y += (targetY - y) * .09;
    container.style.setProperty('--hero-x', `${x * 8}px`);
    container.style.setProperty('--hero-y', `${y * 6}px`);
    if (Math.abs(targetX - x) > .002 || Math.abs(targetY - y) > .002) frame = requestAnimationFrame(tick);
  }
  function schedule() { if (!frame && visible && !motion.matches && !document.hidden) frame = requestAnimationFrame(tick); }
  function pointer(event) {
    if (event.pointerType !== 'mouse' || motion.matches) return;
    const rect = hero.getBoundingClientRect();
    targetX = (event.clientX - rect.left) / rect.width * 2 - 1;
    targetY = (event.clientY - rect.top) / rect.height * 2 - 1;
    schedule();
  }
  function reset() { targetX = 0; targetY = 0; schedule(); }
  function updateMotion() {
    if (motion.matches) { cancelAnimationFrame(frame); frame = 0; x = y = targetX = targetY = 0; container.style.removeProperty('--hero-x'); container.style.removeProperty('--hero-y'); }
    else schedule();
  }
  const observer = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; if (visible) schedule(); else { cancelAnimationFrame(frame); frame = 0; } });
  observer.observe(hero);
  hero.addEventListener('pointermove', pointer, { passive: true });
  hero.addEventListener('pointerleave', reset);
  motion.addEventListener('change', updateMotion);
  document.addEventListener('visibilitychange', schedule);
  return { dispose() {
    cancelAnimationFrame(frame); observer.disconnect();
    hero.removeEventListener('pointermove', pointer); hero.removeEventListener('pointerleave', reset);
    motion.removeEventListener('change', updateMotion); document.removeEventListener('visibilitychange', schedule);
  }};
}
