// Aziron prototype: scroll-driven 3D scene.
// Particles gather into the logo triangle, the camera flies over the project, the slab splits into copies, joins, is checked, and is taken back.
import {
  WebGLRenderer, Scene, PerspectiveCamera, Group, BoxGeometry, EdgesGeometry, LineSegments,
  LineBasicMaterial, MeshStandardMaterial, Mesh, AmbientLight, DirectionalLight, PointLight,
  MathUtils, Fog, CanvasTexture, GridHelper, BufferGeometry, BufferAttribute, Points, PointsMaterial, Vector3,
} from 'three';

const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const ease = (t) => t * t * (3 - 2 * t);
const seg = (p, a, b) => ease(clamp((p - a) / (b - a)));
const lerp = MathUtils.lerp;

export function startScene(canvas, getProgress, reduced) {
  const renderer = new WebGLRenderer({ canvas, antialias: true, alpha: true });
  renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
  const scene = new Scene();
  scene.fog = new Fog(0x050816, 10, 26);
  const camera = new PerspectiveCamera(38, 1, 0.1, 60);
  scene.add(new AmbientLight(0x8da2ff, 0.55));
  const key = new DirectionalLight(0xffffff, 1.4); key.position.set(4, 7, 5); scene.add(key);
  const blue = new PointLight(0x3443f9, 40, 18); blue.position.set(-3, 2, 3); scene.add(blue);

  // Particles: random cloud <-> triangle
  const N = 2200;
  const from = new Float32Array(N * 3), to = new Float32Array(N * 3), cur = new Float32Array(N * 3), land2 = new Float32Array(N * 3);
  const A = [0, 2.1], B = [-2.0, -1.5], C = [2.0, -1.5];
  let seed = 7; const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
  for (let i = 0; i < N; i++) {
    const r = 5 + rnd() * 9, th = rnd() * 6.283, ph = Math.acos(2 * rnd() - 1);
    from[i * 3] = r * Math.sin(ph) * Math.cos(th); from[i * 3 + 1] = r * Math.sin(ph) * Math.sin(th); from[i * 3 + 2] = r * Math.cos(ph) - 2;
    let u = rnd(), v = rnd(); if (u + v > 1) { u = 1 - u; v = 1 - v; }
    let x = A[0] + u * (B[0] - A[0]) + v * (C[0] - A[0]);
    let y = A[1] + u * (B[1] - A[1]) + v * (C[1] - A[1]);
    // notch like the logo: carve the lower middle
    if (Math.abs(x) < 0.55 * (y + 1.5) / 3.6 + 0.15 && y < -0.2) { y = -1.5 + rnd() * 0.2; x = (rnd() - 0.5) * 4; }
    to[i * 3] = x; to[i * 3 + 1] = y; to[i * 3 + 2] = (rnd() - 0.5) * 0.5;
    land2[i * 3] = (rnd() - 0.5) * 4.2; land2[i * 3 + 1] = 0.1; land2[i * 3 + 2] = (rnd() - 0.5) * 2.8;
  }
  const pg = new BufferGeometry(); pg.setAttribute('position', new BufferAttribute(cur, 3));
  const dot = document.createElement('canvas'); dot.width = dot.height = 64;
  const dc = dot.getContext('2d'); const gr = dc.createRadialGradient(32, 32, 0, 32, 32, 30);
  gr.addColorStop(0, '#fff'); gr.addColorStop(0.5, '#fff'); gr.addColorStop(1, 'rgba(255,255,255,0)');
  dc.fillStyle = gr; dc.fillRect(0, 0, 64, 64);
  const pm = new PointsMaterial({ map: new CanvasTexture(dot), alphaTest: 0.02, color: 0x9db0ff, size: 0.075, transparent: true, opacity: 0.95, sizeAttenuation: true, depthWrite: false, fog: false });
  const pts = new Points(pg, pm); scene.add(pts);

  // Project slab and copies
  const root = new Group(); scene.add(root);
  const geo = new BoxGeometry(4.2, 0.16, 2.8);
  const edges = new EdgesGeometry(geo);
  const slabs = [];
  const cols = [0x3443f9, 0x2f7df6, 0x6a8bff];
  for (let i = 0; i < 4; i++) {
    const g = new Group();
    const m = new Mesh(geo, new MeshStandardMaterial({
      color: i === 0 ? 0x1b2447 : cols[i - 1], roughness: 0.35, metalness: 0.2, transparent: true, opacity: i === 0 ? 0.9 : 0.55,
    }));
    const l = new LineSegments(edges, new LineBasicMaterial({ color: 0xcfd8ff, transparent: true, opacity: 0.8 }));
    g.add(m, l);
    if (i > 0) {
      const pts2 = [];
      for (let k = 0; k < 3; k++) {
        const z = -0.8 + k * 0.8 + i * 0.1, x0 = -1.6 + i * 0.3, x1 = -0.3 + i * 0.5 + k * 0.25;
        pts2.push(x0, 0.09, z, x1, 0.09, z);
      }
      const cg = new BufferGeometry(); cg.setAttribute('position', new BufferAttribute(new Float32Array(pts2), 3));
      g.add(new LineSegments(cg, new LineBasicMaterial({ color: 0x9db0ff, transparent: true, opacity: 0.95 })));
    }
    root.add(g); slabs.push({ g, m, l });
  }
  const check = new Mesh(new BoxGeometry(4.3, 0.02, 2.9), new MeshStandardMaterial({
    color: 0x42c58a, emissive: 0x42c58a, emissiveIntensity: 0.8, transparent: true, opacity: 0,
  }));
  root.add(check);
  const scan = new Mesh(new BoxGeometry(0.06, 0.05, 3.1), new MeshStandardMaterial({ color: 0x42c58a, emissive: 0x42c58a, emissiveIntensity: 1.4, transparent: true, opacity: 0 }));
  root.add(scan);
  const grid = new GridHelper(40, 40, 0x2a3a8a, 0x16204f); grid.position.y = -1.3; grid.material.transparent = true; grid.material.opacity = 0; scene.add(grid);

  let narrow = false;
  function resize() {
    const w = canvas.clientWidth, h = canvas.clientHeight;
    renderer.setSize(w, h, false);
    camera.aspect = w / h; camera.updateProjectionMatrix();
    narrow = w < 861; scene.fog.near = narrow ? 18 : 10; scene.fog.far = narrow ? 44 : 26;
  }
  addEventListener('resize', resize); resize();

  const heroPos = new Vector3(), howPos = new Vector3(), heroLook = new Vector3(), howLook = new Vector3(), look = new Vector3();
  let shown = getProgress();
  let mx = 0, my = 0, px = 0, py = 0;
  if (!reduced) addEventListener('pointermove', (e) => { mx = e.clientX / innerWidth - 0.5; my = e.clientY / innerHeight - 0.5; });
  function frame(t) {
    const target = getProgress();
    shown += (target - shown) * (reduced ? 1 : 0.09);
    const p = shown;
    const gather = seg(p, 0.0, 0.07), land = seg(p, 0.13, 0.26);
    const form = gather;
    const tri = reduced ? 1 : form;
    for (let i = 0; i < N * 3; i++) {
      const k = i % 3 === 1 && !reduced ? Math.sin(t / 1400 + i) * 0.015 * (1 - tri) : 0;
      cur[i] = lerp(lerp(from[i], to[i], tri), land2[i], land) + k * (1 - land);
    }
    pg.attributes.position.needsUpdate = true;
    pts.position.set(lerp(narrow ? 0 : 3.4, 0, land), lerp(narrow ? 1.8 : 0.3, 0.2, land), 0);
    pts.scale.setScalar(lerp(narrow ? 0.62 : 1, narrow ? 0.66 : 0.78, land));
    pts.rotation.y = lerp(Math.sin(p * 9) * 0.35 + (reduced ? 0 : Math.sin(t / 3000) * 0.08), -0.5, land);
    pm.opacity = 0.95 * (narrow ? 0.4 : 1) * (1 - seg(p, 0.25, 0.32));
    pts.visible = pm.opacity > 0.01;

    const appear = seg(p, 0.18, 0.3);
    root.visible = appear > 0.01; root.scale.setScalar(Math.max(appear, 0.001) * (narrow ? 0.66 : 0.78));
    const q = clamp((p - 0.3) / 0.7);
    const split = seg(q, 0.0, 0.25), join = seg(q, 0.32, 0.55), chk = seg(q, 0.5, 0.7), back = seg(q, 0.72, 0.92);
    // Take back replays the story backwards: first the join is undone, then the split, ending on the original slab and framing.
    const sp = split * (1 - seg(back, 0.5, 0.92)), jn = join * (1 - seg(back, 0.0, 0.45));
    const cq = q * (1 - seg(back, 0.3, 0.95));
    const spread = sp * (1 - jn), present = seg(sp, 0, 0.25);
    slabs[0].g.position.set(0, 0, 0);
    for (let i = 1; i < 4; i++) {
      const g = slabs[i].g, a = i - 2, y0 = 0.17 + i * 0.006;
      g.position.set(a * (narrow ? 0.9 : 1.4) * spread, y0 + (0.25 + i * 0.62 - y0) * spread, a * -0.5 * spread);
      g.rotation.y = a * 0.22 * spread;
      const solo = i === 1 ? 1 : 1 - jn;
      slabs[i].m.material.opacity = (0.55 + (i === 1 ? 0.25 * jn : 0)) * present * solo;
      slabs[i].l.material.opacity = 0.8 * present * solo;
      g.children[2].material.opacity = 0.95 * present;
      g.visible = present > 0.01;
    }
    check.material.opacity = chk * (1 - seg(q, 0.7, 0.8)) * 0.55;
    check.position.y = 0.1 + 0.3 * chk;
    const sc = clamp((q - 0.5) / 0.2);
    scan.position.set(lerp(-2.3, 2.3, sc), 0.36, 0); scan.material.opacity = Math.sin(Math.PI * sc) * 0.95;
    root.rotation.y = lerp(-0.5, 0.45, cq) + (reduced ? 0 : Math.sin(t / 4000) * 0.04);

    heroPos.set(0, 0.3, narrow ? 13 : 11); heroLook.set(narrow ? 0 : 1.2, narrow ? 1.2 : 0.2, 0);
    howPos.set(narrow ? 0 : -1.4 - cq * 0.6, 4.6 - cq * 1.6, narrow ? 18 : 13.5 - cq * 1.0); howLook.set(narrow ? 0 : -2.6, narrow ? -2.0 : 0.4, 0);
    const c = seg(p, 0.14, 0.32);
    camera.position.lerpVectors(heroPos, howPos, c);
    px += (mx - px) * 0.05; py += (my - py) * 0.05;
    camera.position.x += px * 0.8; camera.position.y -= py * 0.5;
    look.lerpVectors(heroLook, howLook, c); camera.lookAt(look);
    blue.position.x = -3 + p * 6;
    grid.material.opacity = 0.55 * appear;
    renderer.render(scene, camera);
    if (!reduced) requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);
  if (reduced) addEventListener('scroll', () => requestAnimationFrame(frame), { passive: true });
  return renderer;
}
