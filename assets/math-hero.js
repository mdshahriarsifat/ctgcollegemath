/* ===== EDIT THESE ===== */
const POSTER_IMAGES = ['1.webp', '2.webp', '3.webp', '4.webp', '5.webp', '6.webp', '7.webp', '8.webp']; // files in images/posters/
const HEADING = 'Department of Mathematics';
const SUBTITLE = 'Chittagong College';
/* ====================== */
import * as THREE from 'https://cdn.jsdelivr.net/npm/three@0.160.0/build/three.module.min.js';

const hero = document.querySelector('.math-hero');
hero.querySelector('.math-hero__title').textContent = HEADING;
hero.querySelector('.math-hero__subtitle').textContent = SUBTITLE;
const canvas = hero.querySelector('canvas');

const COLS = 11, ROWS = 10, STEP_X = 1.14, STEP_Y = 1.64, SPEED = 0.28; // units per second
const TINTS = ['#1e3a6e', '#0f5c3a', '#4c2a85', '#6b3b12', '#0f4f63', '#6e1f3a'];

// Draws a rounded 2:3 card: the image (cropped to cover) or a gradient placeholder.
function paint(ctx, img, tint) {
  ctx.clearRect(0, 0, 320, 480);
  ctx.save(); ctx.beginPath();
  ctx.moveTo(28, 0); ctx.arcTo(320, 0, 320, 480, 28); ctx.arcTo(320, 480, 0, 480, 28);
  ctx.arcTo(0, 480, 0, 0, 28); ctx.arcTo(0, 0, 320, 0, 28); ctx.clip();
  if (img) {
    const s = Math.max(320 / img.width, 480 / img.height);
    ctx.drawImage(img, (320 - img.width * s) / 2, (480 - img.height * s) / 2, img.width * s, img.height * s);
  } else {
    const g = ctx.createLinearGradient(0, 0, 320, 480);
    g.addColorStop(0, tint); g.addColorStop(1, '#0b1020');
    ctx.fillStyle = g; ctx.fillRect(0, 0, 320, 480);
  }
  ctx.restore();
}

function makeMaterial(tint) {
  const c = document.createElement('canvas'); c.width = 320; c.height = 480;
  const ctx = c.getContext('2d'); paint(ctx, null, tint);
  const map = new THREE.CanvasTexture(c); map.colorSpace = THREE.SRGBColorSpace; map.anisotropy = 4;
  return { ctx, map, mat: new THREE.MeshLambertMaterial({ map, transparent: true }) };
}

function start() {
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.75));
  const scene = new THREE.Scene(), camera = new THREE.PerspectiveCamera(45, 1, 0.1, 100);
  scene.add(new THREE.AmbientLight(0xffffff, 2));
  const light = new THREE.PointLight(0xffffff, 9, 0, 1.1); scene.add(light);
  const wall = new THREE.Group(); wall.rotation.x = -0.95; scene.add(wall);

  // Show placeholders first; replace with each real image as it loads.
  const loaded = [], placeholders = TINTS.map(makeMaterial), cards = [];
  const geometry = new THREE.PlaneGeometry(1, 1.5);
  for (let r = 0; r < ROWS; r++) for (let c = 0; c < COLS; c++) {
    const slot = r * 4 + c;
    const mesh = new THREE.Mesh(geometry, placeholders[slot % placeholders.length].mat);
    mesh.position.x = (c - (COLS - 1) / 2) * STEP_X;
    cards.push({ mesh, row: r, slot }); wall.add(mesh);
  }
  POSTER_IMAGES.forEach((name, i) => {
    const img = new Image();
    img.onload = () => {
      const card = makeMaterial(TINTS[0]); paint(card.ctx, img); card.map.needsUpdate = true;
      loaded[i] = card.mat;
      const have = loaded.filter(Boolean); // cycle whatever exists across the grid
      cards.forEach(k => { k.mesh.material = have[k.slot % have.length]; });
      draw();
    };
    img.src = `images/posters/${name}`; // a missing file simply keeps the placeholder
  });

  let offset = 0, last = 0, frame = 0, visible = true;
  const still = window.matchMedia('(prefers-reduced-motion: reduce)');
  function draw() {
    const span = ROWS * STEP_Y;
    cards.forEach(k => { k.mesh.position.y = ((k.row * STEP_Y + offset) % span) - 2 * STEP_Y; });
    renderer.render(scene, camera);
  }
  function tick(now) {
    offset += Math.min((now - (last || now)) / 1000, 0.05) * SPEED; last = now;
    draw(); frame = requestAnimationFrame(tick);
  }
  function run() {
    cancelAnimationFrame(frame); last = 0;
    if (visible && !still.matches) frame = requestAnimationFrame(tick); else draw();
  }
  function resize() {
    const w = canvas.clientWidth, h = canvas.clientHeight;
    renderer.setSize(w, h, false); camera.aspect = w / h;
    const half = Math.tan(THREE.MathUtils.degToRad(22.5));
    const distance = Math.min(8 / (2 * half * camera.aspect), 11); // about 7 cards across
    camera.position.z = distance; wall.position.y = -distance * half;
    light.position.set(0, -distance * half * 0.4, 2.5);
    camera.updateProjectionMatrix(); draw();
  }
  new ResizeObserver(resize).observe(canvas);
  new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; run(); }).observe(hero);
  still.addEventListener('change', run);
  resize(); run();
  canvas.classList.add('math-hero--ready');
}
try { start(); } catch (error) { console.warn('Hero wall unavailable:', error); }
