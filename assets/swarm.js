// The Aziron mark as a cloud of particles. It is there from the first frame, out of focus, in its own colours;
// a bright front crosses it from left to right (the lower arc first) and each particle it reaches snaps into
// focus with a small spring. One band of light then crosses the finished mark.
// Used by index.html. gsap and ScrollTrigger are loaded by the page; three.js is loaded here, only when it is needed.
const root = document.documentElement;
const hero = document.querySelector('.hero');
const canvas = document.getElementById('gl');
const slot = document.getElementById('slot');
const ghost = slot.querySelector('.ghost');
const small = matchMedia('(max-width: 820px)');

const W = 4.3;            // size of the logo's square in scene units
const S = 240;            // the logo is read as S x S pixels
const FOV = 35, CAM = 9;
const VIS_H = 2 * Math.tan(FOV * Math.PI / 360) * CAM;

const DUR = 2;            // seconds for the sharpening front to cross the mark

// read the logo's pixels so every particle has a place and a colour in it
async function logoPixels() {
  try {
    const txt = await (await fetch(new URL('./aziron-mark.svg', import.meta.url))).text();
    const url = URL.createObjectURL(new Blob([txt.replace('<svg ', `<svg width="${S}" height="${S}" `)], { type: 'image/svg+xml' }));
    const img = new Image();
    img.src = url;
    await img.decode();
    const c = document.createElement('canvas');
    c.width = c.height = S;
    const x = c.getContext('2d', { willReadFrequently: true });
    x.drawImage(img, 0, 0, S, S);
    URL.revokeObjectURL(url);
    return x.getImageData(0, 0, S, S).data;
  } catch (e) { return null; }
}

async function start() {
  if (/[?&]nogl\b/.test(location.search)) throw new Error('3D is switched off by ?nogl in the address');

  const px = await logoPixels();
  const on = new Uint8Array(S * S);
  if (px) for (let i = 0; i < S * S; i++) on[i] = px[i * 4 + 3] > 140 ? 1 : 0;
  if (!on.includes(1)) for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) {   // plain triangle if the logo could not be read
    const v = (y / S - .16) / .66;
    if (v > 0 && v < 1 && Math.abs(x / S - .5) < v * .4) on[y * S + x] = 1;
  }
  const colour = q => px && px[q * 4 + 3] > 140 ? [px[q * 4], px[q * 4 + 1], px[q * 4 + 2]] : [36, 102, 232];

  // find the mark's separate shapes (the outer stroke and the lower arc)
  const comp = new Int32Array(S * S).fill(-1), parts = [];
  for (let s = 0; s < S * S; s++) if (on[s] && comp[s] < 0) {
    const id = parts.length, list = [s], stack = [s];
    comp[s] = id;
    while (stack.length) {
      const q = stack.pop(), x = q % S, y = (q / S) | 0;
      const near = [x > 0 ? q - 1 : -1, x < S - 1 ? q + 1 : -1, y > 0 ? q - S : -1, y < S - 1 ? q + S : -1];
      for (const r of near) if (r >= 0 && on[r] && comp[r] < 0) { comp[r] = id; list.push(r); stack.push(r); }
    }
    parts.push(list);
  }
  parts.sort((a, b) => b.length - a.length);
  const kept = parts.length > 1 && parts[1].length > parts[0].length * .05 ? parts.slice(0, 2) : parts.slice(0, 1);
  const meanY = l => l.reduce((t, q) => t + ((q / S) | 0), 0) / l.length;
  kept.sort((a, b) => meanY(b) - meanY(a));          // part 0 is the lower shape

  // for each pixel of the mark: which shape it is in, and how far along that shape it is from left to right
  const partOf = new Int8Array(S * S).fill(-1), rankOf = new Float32Array(S * S), all = [];
  kept.forEach((list, k) => {
    const byX = [...list].sort((a, b) => a % S - b % S);
    byX.forEach((q, r) => { partOf[q] = k; rankOf[q] = r / byX.length; all.push(q); });
  });

  const N = small.matches ? 7000 : 16000;
  const pos = new Float32Array(N * 3), from = new Float32Array(N * 3), col = new Float32Array(N * 3);
  const seed = new Float32Array(N), delay = new Float32Array(N);
  const box = { l: 9, r: -9, b: 9, t: -9 };   // where the finished mark really ends
    for (let i = 0; i < N; i++) {
    const q = all[(Math.random() * all.length) | 0];
    const tx = ((q % S + Math.random()) / S - .5) * W;
    const ty = -(((q / S | 0) + Math.random()) / S - .49) * W;
    box.l = Math.min(box.l, tx); box.r = Math.max(box.r, tx);
    box.b = Math.min(box.b, ty); box.t = Math.max(box.t, ty);
    pos.set([tx, ty, (Math.random() - .5) * .12], i * 3);
    const c = colour(q);
    col.set([c[0] / 255, c[1] / 255, c[2] / 255], i * 3);
    seed[i] = Math.random();
    // out of focus: a little off its place and well in front of or behind it
    from.set([tx + (Math.random() - .5) * .8, ty + (Math.random() - .5) * .8, (Math.random() - .5) * 4], i * 3);
    // the front runs along the lower arc first, then along the peak
    delay[i] = (partOf[q] === 0 ? rankOf[q] * .5 : .3 + rankOf[q] * .7) * .85 + seed[i] * .15;
  }
  // fit the mark into the free box the page keeps for it, and lay the still logo exactly under it
  const place = { s: 1, x: 0, y: 0 };
  const fit = () => {
    const w = hero.clientWidth, h = hero.clientHeight, k = h / VIS_H, visW = VIS_H * w / h;   // k: pixels per scene unit
    const hr = hero.getBoundingClientRect(), sr = slot.getBoundingClientRect();
    const sx = sr.left - hr.left, sy = sr.top - hr.top;
    const s = Math.max(.15, Math.min(1.3, sr.width / k / (box.r - box.l), sr.height / k / (box.t - box.b)));
    place.s = s;
    place.x = ((sx + sr.width / 2) / w - .5) * visW - (box.l + box.r) / 2 * s;
    place.y = (.5 - (sy + sr.height / 2) / h) * VIS_H - (box.b + box.t) / 2 * s;
    const side = W * s * k;
    const ox = (place.x / visW + .5) * w, oy = (.5 - place.y / VIS_H) * h;
    Object.assign(ghost.style, {
      left: `${ox - side / 2 - sx}px`, top: `${oy + side * .01 - side / 2 - sy}px`,
      right: 'auto', bottom: 'auto', width: `${side}px`, height: `${side}px`
    });
  };
  fit();
  root.classList.add('build');   // a faint logo holds the place while three.js loads

  const THREE = await import('./vendor/three.swarm.min.js');

  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  geo.setAttribute('aStart', new THREE.BufferAttribute(from, 3));
  geo.setAttribute('aColor', new THREE.BufferAttribute(col, 3));
  geo.setAttribute('aSeed', new THREE.BufferAttribute(seed, 1));
  geo.setAttribute('aDelay', new THREE.BufferAttribute(delay, 1));

  const u = {
    uTime: { value: 0 }, uProgress: { value: 0 }, uScatter: { value: 0 }, uAlpha: { value: 0 },
    uSize: { value: 40 }, uHover: { value: 0 }, uMouse: { value: new THREE.Vector2(99, 99) },
    uGlint: { value: -9 }     // a band of light that crosses the mark once it is finished
  };
  const mat = new THREE.ShaderMaterial({
    uniforms: u, transparent: true, depthWrite: false, depthTest: false, blending: THREE.AdditiveBlending,
    vertexShader: `
      uniform float uTime, uProgress, uScatter, uSize, uHover, uGlint;
      uniform vec2 uMouse;
      attribute vec3 aStart;
      attribute vec3 aColor;
      attribute float aSeed;
      attribute float aDelay;
      varying vec3 vColor;
      varying float vT;
      varying float vA;
      void main() {
        float p = clamp(uProgress * 3. - aDelay * 2., 0., 1.);
        float al = 1., sz = 1., glow = 0.;
        // p runs 0 to 1 for this particle; it lands a little past its place and settles back
        float t = p * p * (3. - 2. * p);
        float blur = 1. - t;
        float e = 1. - pow(1. - p, 3.) * cos(p * 5.5);
        vec3 pos = mix(aStart, position, e);
        sz = 1. + blur * 4.5;
        al = mix(1., .11, blur);
        glow = sin(p * 3.14159) * .45;
        float loose = 1. - t;
        pos += vec3(sin(uTime * 1.3 + aSeed * 40.), cos(uTime * 1.1 + aSeed * 63.), sin(uTime * .9 + aSeed * 21.)) * (.012 + loose * .06);
        // scrolling away sends the particles apart again
        vec3 away = normalize(vec3(position.xy, (aSeed - .5) * 2.) + 1e-4);
        pos += away * uScatter * (1.5 + aSeed * 7.);
        // the pointer pushes particles aside
        vec2 dm = pos.xy - uMouse;
        float f = smoothstep(.9, 0., length(dm)) * uHover * t;
        pos.xy += normalize(dm + 1e-4) * f * .5;
        pos.z += f * .5;
        vec4 mv = modelViewMatrix * vec4(pos, 1.);
        gl_Position = projectionMatrix * mv;
        float gl = exp(-pow((position.x + position.y * .35 - uGlint) * 2.4, 2.));
        gl_PointSize = uSize * (.55 + aSeed * .9) * sz * (1. + gl * .3) / -mv.z;
        vColor = aColor * (1. + glow * .8 + gl * 1.2);
        vT = t;
        vA = al;
      }`,
    fragmentShader: `
      uniform float uAlpha;
      varying vec3 vColor;
      varying float vT;
      varying float vA;
      void main() {
        float a = smoothstep(.5, .12, length(gl_PointCoord - .5));
        if (a < .01) discard;
        gl_FragColor = vec4(vColor * 1.1, a * uAlpha * vA * (.55 + vT * .4));
      }`
  });
  const points = new THREE.Points(geo, mat);
  points.frustumCulled = false;

  const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: false, powerPreference: 'high-performance' });
  renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
  const scene = new THREE.Scene();
  scene.add(points);
  const camera = new THREE.PerspectiveCamera(FOV, 1, .1, 100);
  camera.position.z = CAM;

  let visW = 1;
  const layout = () => {
    const w = hero.clientWidth, h = hero.clientHeight;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    visW = VIS_H * camera.aspect;
    fit();
    points.position.set(place.x, place.y, 0);
    points.scale.setScalar(place.s);
    u.uSize.value = renderer.domElement.height * .03 * place.s;
  };
  const ro = new ResizeObserver(layout);
  ro.observe(hero);
  ro.observe(slot);
  layout();

  // pointer: push particles and turn the mark a little (not while it is still arriving)
  const aim = { x: 0, y: 0, mx: 99, my: 99 }, turn = { k: 0 };
  hero.addEventListener('pointermove', e => {
    const r = canvas.getBoundingClientRect();
    const nx = (e.clientX - r.left) / r.width * 2 - 1, ny = -((e.clientY - r.top) / r.height * 2 - 1);
    aim.x = nx; aim.y = ny;
    aim.mx = (nx * visW / 2 - points.position.x) / points.scale.x;
    aim.my = (ny * VIS_H / 2 - points.position.y) / points.scale.x;
  });
  hero.addEventListener('pointerenter', () => gsap.to(u.uHover, { value: 1, duration: .5 }));
  hero.addEventListener('pointerleave', () => gsap.to(u.uHover, { value: 0, duration: .8 }));

  let raf = 0, last = 0, seen = true;
  const frame = now => {
    raf = requestAnimationFrame(frame);
    u.uTime.value += Math.min(.05, (now - last) / 1000);
    last = now;
    u.uMouse.value.x += (aim.mx - u.uMouse.value.x) * .12;
    u.uMouse.value.y += (aim.my - u.uMouse.value.y) * .12;
    points.rotation.y += (aim.x * .32 * turn.k - points.rotation.y) * .05;
    points.rotation.x += (-aim.y * .2 * turn.k - points.rotation.x) * .05;
    renderer.render(scene, camera);
  };
  const run = () => {
    cancelAnimationFrame(raf);
    if (seen && !document.hidden) { last = performance.now(); raf = requestAnimationFrame(frame); }
  };
  new IntersectionObserver(es => { seen = es[0].isIntersecting; run(); }).observe(hero);
  document.addEventListener('visibilitychange', run);

  // the arrival, then one band of light across the finished mark
  let tl;
  const play = () => {
    if (tl) tl.kill();
    root.classList.remove('build');
    u.uGlint.value = -9;
    gsap.to(turn, { k: 0, duration: .3, overwrite: true });
    tl = gsap.timeline({
      onComplete() {
        gsap.to(turn, { k: 1, duration: 1.2, overwrite: true });
      }
    });
    tl.fromTo(u.uAlpha, { value: 0 }, { value: 1, duration: .35, ease: 'power1.out' })
      .fromTo(u.uProgress, { value: 0 }, { value: 1, duration: DUR, ease: 'none' }, .1)
      .fromTo(u.uGlint, { value: -3.2 }, { value: 3.2, duration: .9, ease: 'power1.inOut' }, '-=.25');
  };
  play();

  gsap.to(u.uScatter, { value: 1, ease: 'none', scrollTrigger: { trigger: hero, start: 'top top', end: 'bottom top', scrub: .6 } });
}

// without motion or without 3D the page shows the still logo
if (!root.classList.contains('still')) start().catch(e => {
  console.warn('Swarm: 3D is not available, showing the still logo.', e);
  root.classList.remove('build');
  root.classList.add('still');
});
