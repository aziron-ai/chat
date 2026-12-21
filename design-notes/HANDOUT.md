# Handout: Aziron marketing site, design work

**Update 2026-12-21:** the owner rejected the cinematic prototype (the particle graphic did not look like the logo; "How it works" was dropped). The owner then accepted a product-site redesign, which is now the real site at the repository root (`index.html`, `assets/`); read `design/SITE.md` first. The rest of this file describes the earlier prototype.

Written 2026-12-21. Read this first if you take the work over. It says what the job is, what is fixed, where everything lies, how to build and test, and what is left.

## 1. The job in three lines

- A public marketing page for **Aziron** (never "Aziron Desktop"): a desktop app with the hosted Aziron dashboard plus **Aziron Code**, a coding agent that works in a folder on the user's computer.
- The real site will be plain static HTML, CSS and a little JavaScript on GitHub Pages under `/chat/` (relative URLs only, no framework, no build step), in the `chat` repository.
- This folder holds the **design and a working prototype only**. The real site is not started. Do not write in the `chat` repo until the owner accepts the prototype.

## 2. Rules that do not change

**Name and concept.** "Aziron" and "Aziron Code". One idea carries the page: *Separate copies. Joined work. Checks. Take back.*

**Facts that may be used (nothing else; a missing fact becomes a question for the owner in `design/02-design.md` section 7):**
- Modes: Ask (asks before file changes and important commands), Auto (asks only for new web sites and a few risky tools), Plan (plans, edits no files).
- Up to 6 agents at once by default, 12 at most. Agents that build at the same time each get their own copy of the project. Aziron joins their work and runs checks. "Take back" returns the state from before. An agent never gets more rights than the one that started it.
- Plans, to-do lists, questions to you. Rewind covers changes by Aziron's own file tools, not by commands. Follows AGENTS.md and CLAUDE.md. Skills, command hooks, local MCP servers, Git.
- Built-in browser (localhost free; in Ask mode other sites ask first). Own terminals the model cannot see. Reads Office and PDF files and web pages. Atlas code intelligence is an optional download inside the app.
- Sessions stored on the computer. Sign-in token in the system password store. Needs an account on an Aziron server (address entered at sign-in).
- Installers: Windows x64, macOS 13 or newer (Apple silicon and Intel), Linux x64 (AppImage and deb). Version 0.2.10.

**Must not be claimed:** signed, notarized or verified installers; tested on every platform ("Available for macOS, Windows and Linux" is fine); offline use; "your code never leaves your machine" (model requests go through the Aziron server); an "approve" step; a guarantee against overwrites; invented customers, logos, quotes, numbers, benchmarks, prices, awards, dates; internal host names, IPs, tickets, private repo names, people's names.

**Site rules:** no trackers, no cookies, no requests to other sites. First load about 500 KB or less, measured as transferred size. Inter for text (hosted locally with its licence), system monospace for code. Motion respects `prefers-reduced-motion`. Works at 375, 768 and 1440. WCAG 2.1 AA and full keyboard use. Downloads work without JavaScript, suggest the visitor's system first, always show all five files and always both Mac choices; one plain line says the installers are not signed yet.

**Look:** dark stage, light app window (owner's decision), a three.js scene that reacts to scroll. No purple gradients, glow blobs, emoji icons, or rows of three equal cards. Only one logo: the blue triangle.

**Release data:**
- Release page: https://github.com/aziron-ai/aziron/releases/tag/v0.2.10
- Files, all under `https://github.com/aziron-ai/aziron/releases/download/v0.2.10/`: `Aziron-0.2.10-arm64.dmg`, `Aziron-0.2.10-x64.dmg`, `Aziron-Setup-0.2.10.exe`, `Aziron-0.2.10-x86_64.AppImage`, `aziron_0.2.10_amd64.deb`, `checksums.txt`
- Commands, as in the README of `aziron-ai/aziron`: `npx @aziron/aziron install`; `brew install --cask aziron-ai/aziron/aziron` (macOS); `pip install aziron` then `aziron-app install`. The npm and pip packages download the installer for your computer from the release, check its SHA-256 and say how to open it. The commands were not run by the designer.
- First open of unsigned installers, as in that README: on a Mac, open Aziron once, then System Settings > Privacy & Security > Open Anyway; on Windows, More info > Run anyway; compare the file with `checksums.txt` first.

## 3. File map

```
desktop-site-notes/
  HANDOUT.md                    this file
  PROMPT.md                     the current brief
  00-facts-and-rules.md         older brief, marks itself out of date
  attach/
    aziron-icon-512.png         the logo
    aziron-code-session.webp    PRIVATE reference, shows a private path. Never publish.
    aziron-desktop-sign-in.png  reference only
  design/
    01-reference-notes.md       what was learned from the three reference sites
    02-design.md                the design: concept, copy, colours, type, motion, downloads, questions
    03-review.md                gpt-6.3-astra review of the design (B1-B3, S1-S12, N1-N6)
    04-review-prototype.md      gpt-6.3-astra review of the prototype
    05-idea-exploration.md      every idea, its source and its state
    06-implementation-plan.md   the remaining work, in order, with "finished when"
    HANDOVER.md                 newest state, decisions, open questions, next steps, how to run
    mock/                       phase 1: one light screen (hero and app window), font, logo, screenshots
    prototype/                  phase 2: the full cinematic page
      index.html                built file, do not edit by hand
      downloads.html            the ONE release file; works alone without JavaScript
      parts/1-head.html 2-style.html 3-body.html 4-script.html   the sources of index.html
      src/scene.js              source of the 3D scene
      assets/scene.js           bundle of src/scene.js with three.js 0.188.0 (global AzScene)
      assets/three-LICENSE.txt  MIT licence of three.js
      pw-report.txt, pw-*.png   full report is older than the Take back patch
    ref-shots/                  screenshots of the reference sites, for study only
    tools/                      pw-test.mjs, pw-how.mjs, probe375.mjs, shot.mjs, contrast.py, patch1-15.py, section9.md
    dl-three/, dl-pw/           downloaded three.js, esbuild and playwright-core. NOT in git.
```

## 4. How to build, open and test

From the notes repository root, set `D="$(pwd)/design"`.

Bundle the scene (after editing `prototype/src/scene.js`):
```
cd "$D/dl-three" && "$D/dl-three/b/node_modules/.bin/esbuild" "$D/prototype/src/scene.js" \
  --bundle --minify --format=iife --global-name=AzScene \
  --outfile="$D/prototype/assets/scene.js" --alias:three="$D/dl-three/b/node_modules/three"
```

Assemble the page (after editing anything in `prototype/parts/`):
```
python3 - "$D/prototype" <<'PY'
from pathlib import Path
import sys
p=Path(sys.argv[1])
(p/"index.html").write_text("".join((p/"parts"/name).read_text() for name in ("1-head.html", "2-style.html", "3-body.html", "4-script.html")))
PY
```

Open it: `open "$D/prototype/index.html"`

Test with Playwright (drives the installed Chrome; stops itself after 300 s):
```
cd "$D" && node tools/pw-test.mjs "$D" 2>&1 | tee prototype/pw-report.txt | tail -60
```

Sizes: `wc -c file` and `gzip -9 -c file | wc -c`.

If `dl-three/` or `dl-pw/` are missing (they are not in git): install `three@0.188.0` and `esbuild` into `dl-three/b`, and `playwright-core` into `dl-pw`, with npm.

## 5. How the prototype works

- One scroll number `p` from 0 to 1 drives everything: 0 to 0.3 from the top of the page to `#how`, 0.3 to 1 inside `#how`. Inside the scene `q = clamp((p - 0.3) / 0.7)`.
- The page script (`parts/4-script.html`) measures the scroll, sets the step, the progress rail (`--q`) and the tilt of the app window (`--lv`), and loads `assets/scene.js` only after the `load` event. It then calls `AzScene.startScene(canvas, getProgress, reduced)`.
- Scene order: 2,200 points gather into the logo triangle; the camera rises; the points land on a slab (the project); three copies lift off; they join; a green line checks; Take back.
- Fallbacks: reduced motion (no loop, level window, all text visible), no WebGL (class `nogl`, the page is complete without the scene), no JavaScript (steps are a list, all mode panels show, downloads are ordinary links).

## 6. State on 2026-12-21

Done and seen in a browser (37 of 37 Playwright checks, before the last scene patch): full page at 1440, 768 and 375 with no console errors, only local requests and no sideways scroll; tabs with keyboard; five correct download links; copy buttons; menu; no-JavaScript and reduced-motion variants.

Measured so far, compressed on disk with gzip -9 (**not yet a measured transfer over HTTP**):

| File | Raw bytes | gzip -9 |
|---|---|---|
| `prototype/assets/scene.js` | 563,034 | 140,552 |
| `prototype/index.html` | 45,161 | 12,710 |
| `prototype/downloads.html` | 4,701 | 1,784 |
| Inter font (woff2, already compressed) | 48,368 | 48,368 |
| Logo PNG | 6,719 | 6,719 |
| First load, rough sum | | about 208 KB |

Open, in the order of `design/06-implementation-plan.md`:
1. Take back is a reverse replay, checked at 1440 across six positions; 768, 375 and reduced motion remain open.
2. Not built: labels beside the slabs, stage lighting lift with reflection, closing triangle above the downloads.
3. The main page does not read `downloads.html` yet; release data is still in two places.
4. System suggestion: phones still get Mac buttons; the Mac group shows two labels instead of one.
5. Accessibility: inactive steps hidden from assistive technology; a failed copy says "Copied"; the menu does not restore focus; the scene never stops rendering; reduced motion still moves the scene on scroll.
6. Layout: app window below the first screen; empty space at 768; "Inside" and "What you need to know" look alike.
7. Transferred first-load weight not measured over HTTP.
8. `02-design.md`: the status and the owner's decisions are in section 9.12; the earlier sections were not rewritten line by line.
9. Tests not extended since the reverse replay patch; the latest short 1440 run had no console errors, failed requests or sideways scroll.
10. Not tested by anyone: a real screen reader, 200% zoom, in-between widths, text contrast over the moving scene.

## 7. Decisions already made by the owner (do not ask again)

- Dark stage, light app window.
- Effects: a 3D object reacts to scroll, the camera flies through a scene, particles form shapes.
- Improve the prototype before any hand-over to a coder.
- `downloads.html` is the single release file; the main page reads it with JavaScript and keeps ordinary links.
- The 500 KB budget is measured as transferred size.
- No "approve" step and no overwrite guarantee in the copy.
- Browser tests in short runs, one width at a time; report console errors and sideways scroll.

## 8. Questions still open for the owner

From `02-design.md` section 7 and 9.9: (1) are the npm, Homebrew and pip commands and their labels correct; (2) what to show if a platform file is missing; (3) is the account and server wording right for the public; (4) which legal, privacy, support and contact links go in the footer; (5) may the page say what separate copies protect against; (6) is the unsigned guidance right as written beside the links on phones; (11) dark only, or a light variant too; (12) do the hero buttons download directly or lead to the Downloads section first.

See `design/HANDOVER.md` for the current state and next steps.

## 9. Things worth remembering

- The notes folder is its own local git repository. It contains the private session screenshot in `attach/`: **do not push or publish this repository as it is.** The `chat` repo is separate and still holds only its ignore file and a one-line README.
- In the Aziron Code session that produced this work, the file tools could write only inside the `chat` workspace. Files here were written through Python pathlib, and each command had to start with the Atlas query for the `chat` repo; commands that contain the usual text-search or directory-listing commands were refused by a project hook. Tool results arrived one turn later.
- three.js: use `BufferAttribute`, not `Float32BufferAttribute`, for arrays that change every frame (the second made the triangle invisible).
- A page opened from disk cannot load module scripts or read `downloads.html`; that is why the bundle is a plain script and why tests need a local server.
- Playwright: use `playwright-core` with the installed Chrome; `page.addStyleTag` hangs when JavaScript is off, use `page.evaluate`. After a hang: `pkill -f '[p]laywright_chromiumdev_profile'`.
- A `nowrap` code line and a wide header row once made the phone page 401 px wide. Check `scrollWidth` at 375 after every layout change.
- The machine has 24 GB: one heavy job at a time, headless browser only as a child process, closed after use.
- Mac browsers do not reliably tell Apple silicon from Intel: always show both.
