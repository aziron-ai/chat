import sys
D = sys.argv[1]
def sub(path, a, b, all_=False):
    s = open(path, encoding="utf-8").read()
    if a not in s:
        print("MISSING:", a[:70]); return
    open(path, "w", encoding="utf-8").write(s.replace(a, b) if all_ else s.replace(a, b, 1))
sc = D + "/prototype/src/scene.js"
sub(sc, "MathUtils, Fog, BufferGeometry,", "MathUtils, Fog, CanvasTexture, BufferGeometry,")
sub(sc, "const pm = new PointsMaterial({ color: 0x9db0ff, size: 0.09,",
    "const dot = document.createElement('canvas'); dot.width = dot.height = 64;\n  const dc = dot.getContext('2d'); const gr = dc.createRadialGradient(32, 32, 0, 32, 32, 30);\n  gr.addColorStop(0, '#fff'); gr.addColorStop(0.5, '#fff'); gr.addColorStop(1, 'rgba(255,255,255,0)');\n  dc.fillStyle = gr; dc.fillRect(0, 0, 64, 64);\n  const pm = new PointsMaterial({ map: new CanvasTexture(dot), alphaTest: 0.02, color: 0x9db0ff, size: 0.075,")
sub(sc, "root.scale.setScalar(Math.max(appear, 0.001));", "root.scale.setScalar(Math.max(appear, 0.001) * 0.9);")
sub(sc, "a * 2.1 * spread", "a * 1.7 * spread")
sub(sc, "howPos.set(narrow ? 0 : -1.0 - q * 0.6, 4.4 - q * 1.6, narrow ? 14 : 10.6 - q * 1.2); howLook.set(narrow ? 0 : -2.0, 0.4, 0);",
    "howPos.set(narrow ? 0 : -1.4 - q * 0.6, 4.6 - q * 1.6, narrow ? 17 : 13.5 - q * 1.0); howLook.set(narrow ? 0 : -3.0, narrow ? -1.6 : 0.4, 0);")
st = D + "/prototype/parts/2-style.html"
sub(st, ".cmd code{font:14px/1.5 var(--mono);overflow-x:auto;white-space:nowrap;padding:4px 0}",
    ".cmd code{display:inline-block;max-width:100%;vertical-align:bottom;font:14px/1.5 var(--mono);overflow-x:auto;white-space:nowrap;padding:4px 0}")
sub(st, "@media (max-width:560px){.top .btn-sm{padding:0 12px;font-size:13px}.brand{font-size:17px}}",
    "@media (max-width:560px){.top .btn-sm{padding:0 10px;font-size:13px}.brand{font-size:16px;gap:8px}.top .wrap{gap:8px}}")
print("done")
