import sys
D = sys.argv[1]
def sub(path, a, b):
    s = open(path, encoding="utf-8").read()
    if a not in s:
        print("MISSING:", a[:70]); return
    open(path, "w", encoding="utf-8").write(s.replace(a, b, 1))
t = D + "/tools/pw-test.mjs"
sub(t, "await page.goto(URL); await page.addStyleTag({ content: 'html{scroll-behavior:auto!important}' }); await sleep(2500);",
       "await page.goto(URL); await page.evaluate(() => { document.documentElement.style.scrollBehavior = 'auto'; }); await sleep(2500);")
sub(t, "  const page = await ctx.newPage();\n  const errs = [], hosts",
       "  ctx.setDefaultTimeout(10000);\n  const page = await ctx.newPage();\n  const errs = [], hosts")
sub(t, "\nasync function open(opts, w, h) {",
       "\nconst dog = setTimeout(() => { console.log('\\nTIMEOUT: test stopped after 300 s; ' + res.filter(Boolean).length + '/' + res.length + ' checks passed before that'); process.exit(2); }, 300000);\n\nasync function open(opts, w, h) {")
sub(t, "await browser.close();\nconsole.log(", "await browser.close(); clearTimeout(dog);\nconsole.log(")
sc = D + "/prototype/src/scene.js"
sub(sc, "    const spread = split * (1 - join) + back * 0.9;", "    const spread = split * (1 - join);")
sub(sc, "      slabs[i].m.material.opacity = 0.55 * (1 - 0.5 * join);",
        "      slabs[i].m.material.opacity = 0.55 * (1 - 0.5 * join) * (1 - back);\n      slabs[i].l.material.opacity = 0.8 * (1 - back);\n      if (s.children[2]) s.children[2].material.opacity = 0.95 * (1 - back);\n      s.position.y += back * (0.5 + i * 0.25); s.visible = back < 0.99;")
print("done")
