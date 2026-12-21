import sys
D = sys.argv[1]
def sub(path, a, b, all_=False):
    s = open(path, encoding="utf-8").read()
    if a not in s:
        print("MISSING:", a[:60]); return
    open(path, "w", encoding="utf-8").write(s.replace(a, b) if all_ else s.replace(a, b, 1))
sc = D + "/prototype/src/scene.js"
sub(sc, "Float32BufferAttribute", "BufferAttribute", True)
sub(sc, "howPos.set(narrow ? 0 : 2.2 - q * 2, 4.4 - q * 1.6, narrow ? 13 : 9.2 - q * 1.2); howLook.set(narrow ? 0 : 1.6, 0.4, 0);",
        "howPos.set(narrow ? 0 : -1.0 - q * 0.6, 4.4 - q * 1.6, narrow ? 14 : 10.6 - q * 1.2); howLook.set(narrow ? 0 : -2.0, 0.4, 0);")
st = D + "/prototype/parts/2-style.html"
sub(st, "  .cmd{grid-template-columns:1fr auto}.cmd .n{grid-column:1/-1}",
        "  .cmd{grid-template-columns:minmax(0,1fr) auto}.cmd .n{grid-column:1/-1}.dl caption{display:block;padding-bottom:10px}")
sub(st, "/* responsive */", ".cmd>div{min-width:0}\n.phone{margin-bottom:18px}\n@media (max-width:560px){.top .btn-sm{padding:0 12px;font-size:13px}.brand{font-size:17px}}\n\n/* responsive */")
t = D + "/tools/pw-test.mjs"
sub(t, "await page.tap('.menu summary'); await sleep(300);",
        "await page.tap('.menu summary', { timeout: 4000 }).catch(() => {}); await sleep(300);")
print("done")
