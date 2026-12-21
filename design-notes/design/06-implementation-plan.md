# 06 Implementation plan: finishing the Aziron prototype

Status: plan, written 2026-12-21. It covers the owner's five-job decision and the findings of both reviews. It is a plan for the **prototype in this notes folder**. Nothing here is built in the `chat` repo, and the real site is not started until the owner accepts the prototype.

Read with: `02-design.md` (design), `05-idea-exploration.md` (ideas and their state), `04-review-prototype.md` (latest review), `../HANDOUT.md` (how to build and test).

## 0. Where things stand

| Job from the owner | State |
|---|---|
| 1. More cinematic prototype: Take back backwards, lighting lift, closing triangle, slab labels | Take back reverse replay built and checked at 1440; the other three are not built. |
| 2. Scene script inside the 500 KB first load, measured as transferred size | Scene bundle is 563,034 raw / 140,552 gzip -9 on disk. Rough first-load sum is about 208 KB gzip on disk; HTTP transfer is not measured. |
| 3. `downloads.html` as the one release file; main page reads it; `02-design.md` updated with B1 to B3 and S1 to S12 | Standalone file exists; homepage integration and design update remain open. |
| 4. gpt-6.3-astra ideas and review | Three idea rounds and one prototype review done (`04-review-prototype.md`). A second review after the fixes is optional. |
| 5. Playwright at 1440, 768, 375 | Take back scene checked at 1440 across six positions: no console errors, failed requests or sideways scroll. Full suite 37/37 predates the patch; 768 and 375 retests remain open. |

## 1. Order of work

Each step ends with a rebuild and a short look in the browser. One width per run, runs kept short.

### Step 1. Take back as a true reverse replay (job 1) — done at 1440
File: `prototype/src/scene.js`.
- Replace the `reverseSplit` / `reverseJoin` block. During `back` (q from 0.72 to 0.95) drive one value `r` from 0 to 1 and feed the same formulas the forward pass uses with time running backwards: first un-join (join 1 -> 0, the copies rise apart again with their change lines), then un-split (split 1 -> 0, the copies settle into the original slab).
- Opacity must be continuous at the moment `back` starts (today it jumps from 0.275 to 0.55).
- Camera terms that depend on `q` and `root.rotation.y` return to their q = 0 values by the end of `back`.
- Hold the restored state from q = 0.95 to 1 so it can be read.
- Fade the change lines out as the copies land, so the original slab is clean.
Done: reverse replay screenshots at q = 0.02, 0.28, 0.6, 0.8, 0.88 and 0.98 were inspected at 1440. The restored slab and camera nearly match the opening. Exact matching and other widths remain open.

### Step 2. Labels beside the slabs (job 1)
Files: `src/scene.js`, `parts/3-body.html`, `parts/2-style.html`.
- Three small HTML labels in a layer over the canvas, `aria-hidden="true"`, positioned each frame from `Vector3.project()`. Text: "orbit-notes" on the base slab; "Copy 1 · Parser", "Copy 2 · Tests", "Copy 3" on the copies; "Joined work" after the join; "Before" on the restored slab.
- `startScene` gets a fourth argument, a callback that receives the projected points; the page script moves the labels with `transform`.
- Fade labels before slabs overlap; hide on widths under 560 px if they collide with the step text.
Finished when: no label overlaps text at 1440, 768 and 375, and the scene still reads with labels off.

### Step 3. Stage lighting lift and reflection (job 1)
Files: `parts/2-style.html`, `parts/4-script.html`.
- A `--lift` value equal to `--lv` on the root. The stage background goes from the page colour to a slightly lighter charcoal as the window levels. No coloured halo.
- A faint reflection under the window: one pseudo-element with a vertical fade and a perspective-matched skew, opacity tied to `--lv`.
Finished when: visible in the 1440 screenshot at the window position, no sideways scroll, contrast of the caption still at least 4.5:1.

### Step 4. Closing triangle above the downloads (job 1)
Files: `src/scene.js`, `parts/2-style.html`, `parts/3-body.html`, `parts/4-script.html`.
- Give the closing block (`.end`, "Download Aziron.") a transparent band so the fixed canvas shows there; everything else below How it works stays opaque.
- A second progress value `e` (0 to 1) from an IntersectionObserver or scroll position of `.end`. When `e` > 0 the scene draws only the particle triangle, smaller, to the right of the closing line (above it on phones), gathering once and then holding still.
- Rendering stops when the scene is hidden behind opaque sections and when the closing triangle has settled (see step 6).
Finished when: screenshots at the closing block show the small triangle at all three widths, the unsigned notice stays visible above it, and the download table is not covered.

### Step 5. One release source (job 3, review blocker 1)
Files: `prototype/downloads.html`, `parts/3-body.html`, `parts/4-script.html`.
- `downloads.html`: add stable hooks. `data-version="0.2.10"` on `main`; each installer `li` gets `data-group` (kept) and `data-file` (`mac-arm64`, `mac-x64`, `win-x64`, `linux-appimage`, `linux-deb`); the checksums link `id="checksums"`; the release link `id="release"`; each command block `data-cmd="npm|brew|pip"`. Use Inter and the page tokens so both pages look like one site.
- Main page, with JavaScript: `fetch('downloads.html')`, parse with `DOMParser`, then fill the version text, the five table links, the hero buttons, the checksums and release links and the three commands from it. On any failure do nothing: the ordinary links already in the HTML stay.
- Main page, without JavaScript: the hero has the two Mac links and "All platforms and install commands" leading to `downloads.html`.
- Remove the hard-coded `base` string from the script.
Finished when: changing the version in a copy of `downloads.html` changes every version, link and command on the main page in a served test, and with JavaScript off every download still works.

### Step 6. System suggestion by platform group (review S4, high findings)
File: `parts/4-script.html`, `parts/2-style.html`.
- Groups: mac (both rows, **one** shared label "Suggested for you" on the group), win (one row), linux (both rows), phone or tablet ("View desktop downloads" in the hero, no installer button), unknown ("View all downloads"). The Mac chip is never guessed.
- On phones a short form of the unsigned line and the `checksums.txt` link sit above the installer list as well.
Finished when: tests with a Mac, Windows, Linux, iPhone and Android user agent each show the expected hero action and at most one suggestion label.

### Step 7. Accessibility and behaviour fixes (review blockers 2 and 3, medium findings)
Files: `parts/2-style.html`, `parts/3-body.html`, `parts/4-script.html`, `src/scene.js`.
- Steps: all four steps stay in the accessibility tree (no `visibility:hidden`); at 860 px and below they are a plain stacked list, and the How lead (agent limits) and the note (inherited rights) are shown.
- Clipboard: success and failure are different. On failure the button says "Select and copy" and the live region says "Could not copy. Select the command and copy it by hand." Buttons are named "Copy npm command", "Copy Homebrew command", "Copy pip commands".
- Menu: closes after a link is followed and when focus leaves it; Escape closes it and returns focus to "Menu".
- Rendering: the loop stops when the canvas is covered and resumes on scroll.
- Reduced motion: four still states chosen by the step index, no camera travel while scrolling.
Finished when: full keyboard traversal passes, a rejected clipboard call shows the failure text, and with reduced motion two screenshots inside the same step are identical.

### Step 8. Layout polish (high and medium findings)
Files: `parts/2-style.html`, `parts/3-body.html`.
- Hero shorter so the top edge of the app window is inside the first screen at 1440 and 768; less empty space at 768.
- Phone: particles do not sit behind the copy; slabs brighter.
- "What you need to know" gets its own composition (for example two wide statements over two narrow ones) so it does not repeat "Inside".
Finished when: the three first-screen screenshots show part of the window, and the two lower sections are visibly different.

### Step 9. Weight, measured as transferred size (job 2)
- three.js is already imported by name and minified by esbuild; tree-shaking leaves about 563 KB raw because the renderer itself is most of the library. Raw size cannot go much lower with three.js.
- Measure the real transfer: serve `prototype/` with a small local server that sends gzip, load the page once with an empty cache in Playwright, and add up the response sizes on the wire for first load (HTML, font, logo, scene script).
- Record the number in `02-design.md` section 9.12 and in the handout. Target: about 500 KB or less. Expected: about 210 KB.
- If the owner later wants raw bytes under 500 KB: rewrite the scene in plain WebGL (points and boxes only). Not planned now.
Finished when: one measured total is written down with the method.

### Step 10. Design document (job 3)
File: `02-design.md`, plus `01-reference-notes.md` line 84.
- 3.1: hero actions by platform group. 3.6: one shared Mac label, short unsigned line above the list on phones. 3.8: `downloads.html` is decided, with the hooks of step 5.
- Section 7: mark questions 7, 8, 9 as decided (one release file; no approve step; no overwrite guarantee). 9.9: question 10 decided (transferred size).
- New 9.12: status after this plan, the measured weight, test results, and which of B1 to B3 and S1 to S12 are closed, each with one line.
- Mark 9.1, 9.3, 9.4, 9.6 and 9.8 as superseded where they are.
- Remove the approval claim in `01-reference-notes.md`.
Finished when: a reader can review the prototype from `02-design.md` alone and finds no "approve" and no overwrite promise anywhere in the notes.

### Step 11. Tests (job 5)
File: `tools/pw-test.mjs`.
- Start a local HTTP server as a child process for the run and stop it afterwards (needed for the `downloads.html` read and the weight number).
- Per width (1440, 768, 375), as separate short runs: console errors, failed requests, requests to other hosts, sideways scroll, full keyboard traversal, reduced motion, screenshots of hero, window, each of the four steps, restored state, Control, Downloads, closing block.
- Extra: `downloads.html` with and without JavaScript; clipboard rejection; WebGL off; Windows, Linux, iPhone, Android user agents.
- Screenshots and `pw-report.txt` go to `prototype/`.
Finished when: every check passes at the three widths and each screenshot has been looked at.

### Step 12. Second review and close (job 4)
- Optional: gpt-6.3-astra reviews the improved prototype from the files and screenshots; its text replaces or extends `04-review-prototype.md`.
- Commit the work in the notes repository. Open the prototype for the owner. Short report: summary, measured weight, file paths, what was checked, what is open. Ask: use this design, or change something?

## 2. What is deliberately not in this plan

- Building the real site in the `chat` repo.
- A light theme, a prototype bar, the mode tab in the address.
- Running the npm, Homebrew and pip commands (owner question 1).
- Screen reader testing with a real screen reader and 200% zoom: listed as untested until someone does them.

## 3. Risks

| Risk | Handling |
|---|---|
| Reading `downloads.html` fails when the page is opened from disk | Expected; the ordinary links stay. Tests use the local server. |
| The closing triangle shows the canvas through text | Only one transparent band, veil behind the text, contrast checked. |
| Labels collide on phones | Hide them under 560 px; the step text carries the meaning. |
| Long browser runs get stopped | One width per run, few scroll positions, watchdog in the script. |
| Private material leaks | `attach/aziron-code-session.webp` is reference only. The notes repository is local and must not be pushed or published as it is. |
