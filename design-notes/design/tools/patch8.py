import sys
p = sys.argv[1]
s = open(p, encoding="utf-8").read()
if "## 9. Cinematic prototype" in s:
    print("ALREADY PATCHED"); sys.exit(0)
pairs = [
 ("Status: design for review. Only the first screen exists as a mock (`mock/index.html`).",
  "Status: design for review. Phase 1 mocked the first screen (`mock/index.html`). Phase 2 adds a full-page cinematic prototype (`prototype/index.html`). Section 9 describes it and replaces the \"Light or dark\" and \"Motion\" parts of section 4 and the layout of the hero and of How it works in section 2."),
 ("### Light or dark\n\nBoth. The public page",
  "### Light or dark\n\nReplaced by section 9 (dark stage, light app window). Phase-1 text, kept for the record: Both. The public page"),
 ("### Motion\n\nOnly the three tool rows",
  "### Motion\n\nReplaced by section 9. Phase-1 text, kept for the record: Only the three tool rows"),
]
for a, b in pairs:
    if a in s:
        s = s.replace(a, b, 1)
    else:
        print("MISSING:", a[:50])
s = s.rstrip("\n") + "\n\n" + open(sys.argv[2], encoding="utf-8").read()
open(p, "w", encoding="utf-8").write(s)
print("patched", len(s))
