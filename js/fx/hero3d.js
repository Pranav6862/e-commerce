/* ============================================================
   UTILE® — Hero 3D scene (Three.js)
   A slow constellation of "useful object" abstractions:
   torus (holder), capsule (frother), sphere, icosahedron.
   Mouse parallax + scroll push-through. Pauses off-screen.
   ============================================================ */

import * as THREE from 'three';

export function initHero(container) {
  if (!container) return { dispose() {} };

  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'high-performance' });
  } catch {
    container.innerHTML = '<div class="hero-fallback"></div>';
    return { dispose() {} };
  }

  renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
  renderer.setSize(container.offsetWidth, container.offsetHeight);
  container.appendChild(renderer.domElement);

  const scene = new THREE.Scene();
  scene.fog = new THREE.FogExp2(0x0b0b0d, 0.055);

  const camera = new THREE.PerspectiveCamera(
    42,
    container.offsetWidth / container.offsetHeight,
    0.1,
    100
  );
  camera.position.set(0, 0, 14);

  /* Lights */
  scene.add(new THREE.HemisphereLight(0xf4f1ea, 0x0b0b0d, 1.1));
  const key = new THREE.PointLight(0xff5a1f, 60, 40);
  key.position.set(6, 4, 6);
  scene.add(key);
  const rim = new THREE.PointLight(0x8ab6ff, 40, 40);
  rim.position.set(-7, -3, 4);
  scene.add(rim);
  const fill = new THREE.DirectionalLight(0xf4f1ea, 0.7);
  fill.position.set(0, 6, 8);
  scene.add(fill);

  /* Materials */
  const cream = new THREE.MeshStandardMaterial({ color: 0xf4f1ea, roughness: 0.28, metalness: 0.15 });
  const ember = new THREE.MeshStandardMaterial({ color: 0xff5a1f, roughness: 0.22, metalness: 0.35, emissive: 0x3d1404 });
  const steel = new THREE.MeshStandardMaterial({ color: 0x3a3a44, roughness: 0.35, metalness: 0.8 });
  const graphite = new THREE.MeshStandardMaterial({ color: 0x16161c, roughness: 0.5, metalness: 0.6 });

  const group = new THREE.Group();
  scene.add(group);

  const shapes = [
    { geo: new THREE.TorusGeometry(1.5, 0.42, 32, 90), mat: ember, pos: [-4.4, 1.1, -1], spin: [0.0035, 0.006] },
    { geo: new THREE.CapsuleGeometry(0.55, 1.6, 8, 24), mat: cream, pos: [3.9, 1.6, -2], spin: [0.004, 0.0025] },
    { geo: new THREE.SphereGeometry(1.05, 48, 48), mat: steel, pos: [4.6, -1.7, -3], spin: [0.002, 0.003] },
    { geo: new THREE.IcosahedronGeometry(1.1, 0), mat: graphite, pos: [-3.6, -1.9, -2.5], spin: [0.005, 0.004] },
    { geo: new THREE.TorusGeometry(0.8, 0.2, 24, 60), mat: steel, pos: [0.4, 2.9, -4], spin: [0.006, 0.003] },
    { geo: new THREE.CapsuleGeometry(0.34, 1.0, 8, 20), mat: cream, pos: [0.6, -2.8, -1.5], spin: [0.003, 0.005] },
    { geo: new THREE.BoxGeometry(1.3, 1.3, 1.3), mat: graphite, pos: [-0.8, 0.4, -5], spin: [0.004, 0.005] },
    { geo: new THREE.SphereGeometry(0.5, 32, 32), mat: ember, pos: [2.2, 0.4, -1.2], spin: [0.002, 0.004] },
  ];

  const meshes = shapes.map((s) => {
    const m = new THREE.Mesh(s.geo, s.mat);
    m.position.set(...s.pos);
    m.rotation.set(Math.random() * Math.PI, Math.random() * Math.PI, 0);
    m.userData.spin = s.spin;
    m.userData.baseY = s.pos[1];
    m.userData.phase = Math.random() * Math.PI * 2;
    group.add(m);
    return m;
  });

  /* Particle field */
  const particleCount = 220;
  const positions = new Float32Array(particleCount * 3);
  for (let i = 0; i < particleCount; i++) {
    positions[i * 3] = (Math.random() - 0.5) * 26;
    positions[i * 3 + 1] = (Math.random() - 0.5) * 16;
    positions[i * 3 + 2] = (Math.random() - 0.5) * 18 - 2;
  }
  const pGeo = new THREE.BufferGeometry();
  pGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  const pMat = new THREE.PointsMaterial({ color: 0xf4f1ea, size: 0.045, transparent: true, opacity: 0.5 });
  const particles = new THREE.Points(pGeo, pMat);
  scene.add(particles);

  /* Interaction state */
  const pointer = { x: 0, y: 0 };
  const onPointer = (e) => {
    pointer.x = (e.clientX / innerWidth) * 2 - 1;
    pointer.y = (e.clientY / innerHeight) * 2 - 1;
  };
  window.addEventListener('pointermove', onPointer, { passive: true });

  let scrollP = 0;
  const onScroll = () => {
    scrollP = Math.min(1, Math.max(0, scrollY / Math.max(1, innerHeight * 0.9)));
  };
  window.addEventListener('scroll', onScroll, { passive: true });

  /* Resize */
  const onResize = () => {
    const w = container.offsetWidth, h = container.offsetHeight;
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    renderer.setSize(w, h);
  };
  window.addEventListener('resize', onResize);

  /* Pause when off-screen */
  let running = true;
  const io = new IntersectionObserver(([entry]) => { running = entry.isIntersecting; }, { threshold: 0.02 });
  io.observe(container);

  const clock = new THREE.Clock();
  renderer.setAnimationLoop(() => {
    if (!running || document.hidden) return;
    const t = clock.getElapsedTime();

    group.rotation.y = t * 0.08;
    group.rotation.x = Math.sin(t * 0.12) * 0.08;
    group.position.y = -scrollP * 5;
    particles.rotation.y = t * 0.02;

    meshes.forEach((m) => {
      m.rotation.x += m.userData.spin[0];
      m.rotation.y += m.userData.spin[1];
      m.position.y = m.userData.baseY + Math.sin(t * 0.6 + m.userData.phase) * 0.35;
    });

    camera.position.x += (pointer.x * 1.4 - camera.position.x) * 0.04;
    camera.position.y += (-pointer.y * 0.9 - camera.position.y) * 0.04;
    camera.position.z = 14 - scrollP * 5.5; // push-through as the page leaves the hero
    camera.lookAt(0, 0, -2);

    renderer.render(scene, camera);
  });

  return {
    dispose() {
      renderer.setAnimationLoop(null);
      io.disconnect();
      window.removeEventListener('pointermove', onPointer);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onResize);
      shapes.forEach((s) => s.geo.dispose());
      [cream, ember, steel, graphite, pMat, pGeo].forEach((x) => x.dispose());
      renderer.dispose();
      renderer.domElement.remove();
    },
  };
}
