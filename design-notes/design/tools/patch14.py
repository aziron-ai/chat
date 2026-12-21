import sys
D = sys.argv[1]
def sub(path, a, b):
    s = open(path, encoding="utf-8").read()
    if a not in s:
        print("MISSING:", a[:70]); return
    open(path, "w", encoding="utf-8").write(s.replace(a, b, 1))
sc = D + "/prototype/src/scene.js"
sub(sc, "s.position.set(a * 1.7 * spread,", "s.position.set(a * 1.4 * spread,")
sub(sc, "(narrow ? 0.62 : 0.82)", "(narrow ? 0.56 : 0.78)")
sub(sc, "check.material.opacity = chk * (1 - back) * 0.55;", "check.material.opacity = chk * (1 - seg(q, 0.7, 0.8)) * 0.55;")
sub(sc, "howLook.set(narrow ? 0 : -2.6, narrow ? -1.2 : 0.4, 0);", "howLook.set(narrow ? 0 : -2.6, narrow ? -2.0 : 0.4, 0);")
sub(sc, "narrow ? 17 : 13.5 - q * 1.0", "narrow ? 18 : 13.5 - q * 1.0")
sub(sc, "pm.opacity = 0.95 * (1 - seg(p, 0.2, 0.3));", "pm.opacity = 0.95 * (narrow ? 0.4 : 1) * (1 - seg(p, 0.2, 0.3));")
st = D + "/prototype/parts/2-style.html"
sub(st, ".dl tr.is-sug{padding:14px 12px;margin:0 -12px}",
    ".dl tr.is-sug{padding:14px 12px;margin:6px -12px;border-top:0;border-radius:10px;background:oklch(0.22 0.04 265)}\n  .dl tr.is-sug th,.dl tr.is-sug td{background:none}")
print("done")
