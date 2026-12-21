import sys
D = sys.argv[1]
def sub(path, a, b):
    s = open(path, encoding="utf-8").read()
    if a not in s:
        print("MISSING:", a[:70]); return
    open(path, "w", encoding="utf-8").write(s.replace(a, b, 1))
sc = D + "/prototype/src/scene.js"
sub(sc, "Fog, CanvasTexture,", "Fog, CanvasTexture, GridHelper,")
sub(sc, "cur = new Float32Array(N * 3);", "cur = new Float32Array(N * 3), land2 = new Float32Array(N * 3);")
sub(sc, "to[i * 3 + 2] = (rnd() - 0.5) * 0.5;", "to[i * 3 + 2] = (rnd() - 0.5) * 0.5;\n    land2[i * 3] = (rnd() - 0.5) * 4.2; land2[i * 3 + 1] = 0.1; land2[i * 3 + 2] = (rnd() - 0.5) * 2.8;")
sub(sc, "root.add(scan);", "root.add(scan);\n  const grid = new GridHelper(40, 40, 0x2a3a8a, 0x16204f); grid.position.y = -1.3; grid.material.transparent = true; grid.material.opacity = 0; scene.add(grid);")
sub(sc, "narrow = w < 700;", "narrow = w < 861; scene.fog.near = narrow ? 18 : 10; scene.fog.far = narrow ? 44 : 26;")
sub(sc, "const gather = seg(p, 0.0, 0.07) , dissolve = seg(p, 0.13, 0.22);", "const gather = seg(p, 0.0, 0.07), land = seg(p, 0.13, 0.26);")
sub(sc, "const form = reduced ? 1 - dissolve : gather * (1 - dissolve);", "const form = gather;")
sub(sc, "cur[i] = lerp(from[i], to[i], tri) + k;", "cur[i] = lerp(lerp(from[i], to[i], tri), land2[i], land) + k * (1 - land);")
sub(sc, "pts.position.set(narrow ? 0 : 3.4, narrow ? 1.8 : 0.3, 0);", "pts.position.set(lerp(narrow ? 0 : 3.4, 0, land), lerp(narrow ? 1.8 : 0.3, 0.2, land), 0);")
sub(sc, "pts.scale.setScalar(narrow ? 0.62 : 1);", "pts.scale.setScalar(lerp(narrow ? 0.62 : 1, narrow ? 0.66 : 0.78, land));")
sub(sc, "pts.rotation.y = Math.sin(p * 9) * 0.35 + (reduced ? 0 : Math.sin(t / 3000) * 0.08);", "pts.rotation.y = lerp(Math.sin(p * 9) * 0.35 + (reduced ? 0 : Math.sin(t / 3000) * 0.08), -0.5, land);")
sub(sc, "(1 - seg(p, 0.2, 0.3));", "(1 - seg(p, 0.25, 0.32));")
sub(sc, "(narrow ? 0.56 : 0.78)", "(narrow ? 0.66 : 0.78)")
sub(sc, "s.position.set(a * 1.4 * spread,", "s.position.set(a * (narrow ? 0.9 : 1.4) * spread,")
sub(sc, "blue.position.x = -3 + p * 6;", "blue.position.x = -3 + p * 6;\n    grid.material.opacity = 0.55 * appear;")
sub(sc, "let shown = getProgress();", "let shown = getProgress();\n  let mx = 0, my = 0, px = 0, py = 0;\n  if (!reduced) addEventListener('pointermove', (e) => { mx = e.clientX / innerWidth - 0.5; my = e.clientY / innerHeight - 0.5; });")
sub(sc, "camera.position.lerpVectors(heroPos, howPos, c);", "camera.position.lerpVectors(heroPos, howPos, c);\n    px += (mx - px) * 0.05; py += (my - py) * 0.05;\n    camera.position.x += px * 0.8; camera.position.y -= py * 0.5;")
st = D + "/prototype/parts/2-style.html"
sub(st, ".dl tr.is-sug th,.dl tr.is-sug td{background:none}", ".dl tr.is-sug th,.dl tr.is-sug td{background:none}\n  .dl tr.is-sug .sug{display:block;width:max-content;margin:6px 0 0}")
sub(st, "@keyframes rise{from{opacity:0;transform:translateY(6px)}to{opacity:1;transform:none}}",
    "@keyframes rise{from{opacity:0;transform:translateY(6px)}to{opacity:1;transform:none}}\n  .hero .eyebrow,.hero h1,.hero .lead,.hero .cta,.hero .more,.hero .fine{animation:heroin .9s cubic-bezier(.2,.7,.2,1) both}\n  .hero h1{animation-delay:.12s}.hero .lead{animation-delay:.28s}.hero .cta{animation-delay:.42s}.hero .more{animation-delay:.52s}.hero .fine{animation-delay:.6s}\n  @keyframes heroin{from{opacity:0;transform:translateY(18px)}to{opacity:1;transform:none}}")
print("done")
