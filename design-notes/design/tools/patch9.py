import sys
D = sys.argv[1]
def sub(path, a, b):
    s = open(path, encoding="utf-8").read()
    if a not in s:
        print("MISSING:", a[:60]); return
    open(path, "w", encoding="utf-8").write(s.replace(a, b, 1))
sub(D + "/prototype/parts/1-head.html", ".hero .in{max-width:640px}", ".hero .in{max-width:720px}")
sub(D + "/prototype/parts/2-style.html", "/* responsive */", ".hero>.wrap,.how-in>.wrap{width:100%}\n\n/* responsive */")
sub(D + "/prototype/src/scene.js", "size: 0.05, transparent: true, opacity: 0.95, sizeAttenuation: true, depthWrite: false", "size: 0.09, transparent: true, opacity: 0.95, sizeAttenuation: true, depthWrite: false, fog: false")
print("done")
