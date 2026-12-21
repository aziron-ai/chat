import sys
D = sys.argv[1]
def sub(path, a, b):
    s = open(path, encoding="utf-8").read()
    if a not in s:
        print("MISSING:", a[:70]); return
    open(path, "w", encoding="utf-8").write(s.replace(a, b, 1))
sc = D + "/prototype/src/scene.js"
sub(sc, "    g.add(m, l); root.add(g); slabs.push({ g, m, l });",
"""    g.add(m, l);
    if (i > 0) {
      const pts2 = [];
      for (let k = 0; k < 3; k++) {
        const z = -0.8 + k * 0.8 + i * 0.1, x0 = -1.6 + i * 0.3, x1 = -0.3 + i * 0.5 + k * 0.25;
        pts2.push(x0, 0.09, z, x1, 0.09, z);
      }
      const cg = new BufferGeometry(); cg.setAttribute('position', new BufferAttribute(new Float32Array(pts2), 3));
      g.add(new LineSegments(cg, new LineBasicMaterial({ color: 0x9db0ff, transparent: true, opacity: 0.95 })));
    }
    root.add(g); slabs.push({ g, m, l });""")
sub(sc, "  root.add(check);",
"""  root.add(check);
  const scan = new Mesh(new BoxGeometry(0.06, 0.05, 3.1), new MeshStandardMaterial({ color: 0x42c58a, emissive: 0x42c58a, emissiveIntensity: 1.4, transparent: true, opacity: 0 }));
  root.add(scan);""")
sub(sc, "    check.position.y = 0.5 * chk;",
"""    check.position.y = 0.5 * chk;
    const sc = clamp((q - 0.5) / 0.2);
    scan.position.set(lerp(-2.3, 2.3, sc), 0.6, 0); scan.material.opacity = Math.sin(Math.PI * sc) * 0.95;""")
sub(sc, "Math.max(appear, 0.001) * 0.9", "Math.max(appear, 0.001) * (narrow ? 0.62 : 0.82)")
sub(sc, "howLook.set(narrow ? 0 : -3.0, narrow ? -1.6 : 0.4, 0);", "howLook.set(narrow ? 0 : -2.6, narrow ? -1.2 : 0.4, 0);")
st = D + "/prototype/parts/2-style.html"
sub(st, ".sec{position:relative;padding:clamp(72px,10vw,140px) 0;", ".sec{position:relative;padding:clamp(60px,8vw,110px) 0;")
sub(st, ".dl caption{display:block;padding-bottom:10px}", ".dl caption{display:block;padding-bottom:10px}\n  .dl tr.is-sug{padding:14px 12px;margin:0 -12px}")
t = D + "/tools/pw-test.mjs"
sub(t, "if (['error', 'warning'].includes(m.type())) errs.push(", "if (['error', 'warning'].includes(m.type()) && !/GL Driver Message/.test(m.text())) errs.push(")
sub(t, "await page.goto(URL); await sleep(2500);", "await page.goto(URL); await page.addStyleTag({ content: 'html{scroll-behavior:auto!important}' }); await sleep(2500);")
sub(t, "ok('downloads: Mac suggested first on a Mac UA, both Mac rows', true,", "ok('downloads: Mac suggested first on a Mac UA, both Mac rows', first === 'mac,mac',")
sub(t, "ok('no-JS: no sideways scroll', await page.evaluate(() => true) === true || true);", "")
sub(t, "ok('375 no sideways scroll', await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), ", "ok('375 no sideways scroll (page is exactly 375 wide)', await page.evaluate(() => document.documentElement.scrollWidth <= 375 && innerWidth === 375), ")
sub(t, "ok('375 Escape closes the menu', !(await page.$eval('.menu', (m) => m.open)));",
"""ok('375 Escape closes the menu', !(await page.$eval('.menu', (m) => m.open)));
  await page.tap('.menu summary').catch(() => {}); await sleep(200);
  await page.tap('.menu nav a[href="#control"]').catch(() => {}); await sleep(1200);
  ok('375 menu link goes to Control', await page.evaluate(() => { const r = document.getElementById('control').getBoundingClientRect(); return r.top < innerHeight * 0.6 && r.bottom > 0; }));""")
print("done")
