# Handover: Aziron marketing site, design and prototype

Updated 2026-12-21. This file describes the design and the working prototype in this notes repository. The real site has not been started. Paths below are relative to the notes repository root unless they start with `prototype/` or `tools/`, which are inside `design/`.

Read with: `02-design.md` (the design; section 9.12 is the newest status), `06-implementation-plan.md` (remaining work in order, each step with "finished when"), `05-idea-exploration.md` (every idea and its state), `03-review.md` and `04-review-prototype.md` (the two gpt-6.3-astra reviews, saved unchanged), `../HANDOUT.md` (the brief in short, the facts that may be used, the claims that must not be made).

## 1. State

- **Design:** `02-design.md`. Concept: *Separate copies. Joined work. Checks. Take back.* Final copy, colours, type, downloads rules, accessibility rules and the questions for the owner are in sections 1 to 8; the cinematic prototype is section 9.
- **Phase 1 mock:** `mock/index.html`, one light screen (header, hero, the app window drawn in HTML and CSS). Kept as the light alternative. It also holds the font, its licence and the logo that the prototype loads from `../mock/assets/`.
- **Phase 2 prototype:** `prototype/index.html`, the whole page on a dark stage with a three.js scene driven by the scroll position. `prototype/downloads.html` is a standalone downloads page that works without JavaScript.
- **Built in the scene:** 2,200 points form the logo triangle, land on a slab (the project), three copies lift off with blue change lines, they join, a green line checks the joined project, and Take back plays the join and the split backwards until only the original slab is left in nearly the opening camera framing.
- **Checked last:** the scene at 1440 x 900 in Chrome at six scroll positions (q = 0.02, 0.28, 0.6, 0.8, 0.88, 0.98) with `tools/pw-how.mjs`. No console errors, no failed requests, page width 1440 of 1440. All six pictures (`prototype/pw-1440-how-*.jpg`) were looked at.
- **Older check:** the full run of `tools/pw-test.mjs` (37 of 37 checks at 1440, 768 and 375, output in `prototype/pw-report.txt`) was made before the Take back change and opened the page from disk.
- **Weight, compressed on disk with gzip -9 (not a measured transfer over HTTP):**

| File | Raw bytes | gzip -9 |
|---|---|---|
| `prototype/assets/scene.js` (three.js 0.188.0 and the scene) | 563,034 | 140,552 |
| `prototype/index.html` | 45,161 | 12,710 |
| Inter font (woff2, already compressed) | 48,368 | 48,368 |
| Logo PNG | 6,719 | 6,719 |
| First load, sum | | about 208 KB |
| `prototype/downloads.html`, if read as well | 4,701 | 1,784 |

- **Known small fault:** at q = 0.28 the step text already says "02 / 04 Joined work." while the scene still shows the copies apart (the join in the scene runs from q 0.32 to 0.55). Text and scene thresholds need to be aligned.
- `01-reference-notes.md` ends with a description of the phase 1 light page; section 9 of `02-design.md` replaces it.

## 2. Decisions (made by the owner; do not ask again)

- Dark stage, light Aziron app window. Reasons in `02-design.md` section 9.2.
- Effects: a 3D object reacts to scroll, the camera flies through a scene, particles form shapes.
- Improve the prototype before anything is handed to a coder.
- No "approve" step and no guarantee against overwrites anywhere in the copy.
- `downloads.html` is the ONE file with the version, the five installer links, the checksums link, the release page link and the npm, Homebrew and pip commands. It works alone without JavaScript. The main page links to it and, with JavaScript, reads it to fill the hero and the download section. Ordinary links stay as the fallback.
- System suggestion by platform group: Mac shows both choices together under one shared label (the chip is never guessed); Windows one row; Linux both formats; phones and tablets get "View desktop downloads"; unknown systems get "View all downloads". All five files are always shown.
- The 500 KB first-load budget counts transferred size.
- Browser tests in short runs, one width at a time; report console errors and sideways scrolling.

## 3. Open questions for the owner

Numbers as in `02-design.md` (section 7 and 9.9). Questions 7 to 10 are decided, see above.

1. Are the npm, Homebrew and pip commands and their short labels correct? They were not run.
2. What should the page show if a platform file is missing from the release?
3. Is the wording about the account and the server right for the public?
4. Which legal, privacy, support and contact links go in the footer?
5. May the page say what separate copies protect against? Today it only says each agent gets its own copy.
6. Is the unsigned-installer guidance right as written beside the links on phones?
11. Dark only, or a light variant that follows the system setting as well?
12. Do the hero buttons start the download directly, or lead to the Downloads section first?

## 4. Next steps

Decided but **not built**. Order and details are steps 2 to 12 of `06-implementation-plan.md` (step 1, Take back, is done at 1440).

1. Labels beside the slabs.
2. Stage lighting lift with a faint reflection under the app window.
3. Closing particle triangle above the downloads.
4. The main page reads `downloads.html` (stable hooks in that file, shared font and colours, no hard-coded address in the script).
5. System suggestion by platform group (today: two labels on the Mac rows, and phones still get Mac buttons).
6. Accessibility and behaviour: all four steps reachable for assistive technology, the How it works lead and note visible at 860 px and below, a failed copy must not say "Copied", copy buttons named per command, the menu closes and returns focus, rendering stops when the scene is covered, still pictures per step under reduced motion.
7. Layout: app window inside the first screen, less empty space at 768, brighter slabs on phones, a different layout for "What you need to know".
8. Measure the first-load transfer over HTTP with an empty cache and write the number into `02-design.md`.
9. Extend `tools/pw-test.mjs` (local server, 1440, 768 and 375 as separate short runs, keyboard, reduced motion, failed requests) and run it again. Check Take back at 768 and 375.
10. Optional second review by gpt-6.3-astra.
11. Never tested by anyone: a real screen reader, 200% zoom, in-between widths, text contrast over the moving scene.

Do not start the real site in the `chat` repository until the owner accepts the prototype.

## 5. How to run the prototype and the tests

Run from the notes repository root and set the design folder once:

```sh
D="$(pwd)/design"
```

Open the prototype: `open "$D/prototype/index.html"` (macOS). It opens from disk; no server is needed today.

`prototype/index.html` is built from four parts. After changing a file in `prototype/parts/`, assemble it:

```sh
python3 - "$D/prototype" <<'PY'
from pathlib import Path
import sys
p = Path(sys.argv[1])
parts = ('1-head.html', '2-style.html', '3-body.html', '4-script.html')
(p / 'index.html').write_text(''.join((p / 'parts' / n).read_text() for n in parts))
PY
```

After changing `prototype/src/scene.js`, bundle it again:

```sh
cd "$D/dl-three" && "$D/dl-three/b/node_modules/.bin/esbuild" "$D/prototype/src/scene.js" \
  --bundle --minify --format=iife --global-name=AzScene \
  --outfile="$D/prototype/assets/scene.js" --alias:three="$D/dl-three/b/node_modules/three"
```

Short scene check, one width per run (saves `prototype/pw-<width>-<tag>-<q>.jpg`, prints the active step, the page width, console errors and failed requests; stops itself after 90 s):

```sh
cd "$D" && node tools/pw-how.mjs "$D" 1440 900 how 0.02,0.28,0.6,0.8,0.88,0.98
```

Arguments: design folder, width, height, tag for the file names, scroll positions inside How it works (0 to 1), and optionally `reduce` for reduced motion. Widths under 500 px use phone emulation.

Full test (37 checks; stops itself after 300 s):

```sh
cd "$D" && node tools/pw-test.mjs "$D" 2>&1 | tee prototype/pw-report.txt | tail -60
```

If a run hangs: `pkill -f '[p]laywright_chromiumdev_profile'`.

Sizes: `wc -c <file>` and `gzip -9 -c <file> | wc -c`.

**Missing folders.** `design/dl-three/` and `design/dl-pw/` are not in git. Install with npm: `three@0.188.0` and `esbuild` into `dl-three/b`, `playwright-core` into `dl-pw`. The tests drive the installed Chrome through `playwright-core`; no browser is downloaded.

**How the prototype works.** One scroll number `p` from 0 to 1 drives everything: 0 to 0.3 from the top of the page to `#how`, 0.3 to 1 inside it; the scene uses `q = clamp((p - 0.3) / 0.7)`. The page script (`parts/4-script.html`) sets the active step, the progress rail (`--q`) and the tilt of the app window (`--lv`), loads `assets/scene.js` only after the `load` event and calls `AzScene.startScene(canvas, getProgress, reduced)`. Fallbacks: reduced motion, no WebGL (class `nogl`), no JavaScript.

## 6. Things to know before touching it

- This notes folder is its own local git repository with no remote. `attach/aziron-code-session.webp` is a private reference picture that shows a private path, and the owner's two brief files (`PROMPT.md`, `00-facts-and-rules.md`) name local folders. **Do not push or publish this repository as it is.**
- Nothing of this work was written in the `chat` repository.
- three.js: use `BufferAttribute`, not `Float32BufferAttribute`, for arrays that change every frame.
- A page opened from disk cannot load module scripts or read `downloads.html`. That is why the bundle is a plain script, and why the tests will need a local server once the main page reads `downloads.html`.
- Playwright: `page.addStyleTag` hangs when JavaScript is off; use `page.evaluate`.
- A code line that could not wrap and a wide header row once made the phone page 401 px wide. Check the page width at 375 after every layout change.
- Keep browser runs short: one width per run, few scroll positions.
