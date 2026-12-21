# 02 Design: Aziron marketing site

Status: design for review. Phase 1 mocked the first screen (`mock/index.html`). Phase 2 adds a full-page cinematic prototype (`prototype/index.html`). Section 9 describes it and replaces the "Light or dark" and "Motion" parts of section 4 and the layout of the hero and of How it works in section 2.
Name: always "Aziron" (the app) and "Aziron Code" (the coding agent). Never "Aziron Desktop".
Site: plain static HTML, CSS and a little JS on GitHub Pages under `/chat/`. Relative URLs only. No framework, no build step.

Files to look at, in this order:
1. `01-reference-notes.md` (what was taken from t3.codes, cursor.com, antigravity.google, and what was not)
2. `mock/index.html` (open in a browser; header, hero, product drawing; light and dark follow the system)
3. `mock/shot-1440.png`, `shot-1440-full.png`, `shot-768.png`, `shot-375.png`, `shot-320.png`, `shot-1024.png`, `shot-1440-dark.png`, `shot-1440-reduce.png` (all light except the dark one; "reduce" is reduced motion)
4. `03-review.md` (the second designer's review, word for word, of the design before the fixes below)
5. This file. It has been corrected after the review. The `#how`, `#control` and `#download` links in the mock are placeholders: only the first screen is mocked.

## 1. Concept

**Separate copies. Joined work. Checks. Take back.**

One idea carries the page. When several agents build at the same time, each works in its own copy of the project. Aziron joins their work and runs checks. "Take back" returns the state from before.

Why it is Aziron's own and not a generic "AI coding" page:
- It is a real feature (up to 6 agents at once by default, 12 at most).
- It turns a worry ("what will the agent do to my folder?") into a picture: copies, join, checks, take back.
- The control section is the same idea from the person's side: you choose how much Aziron asks (Ask, Auto, Plan).

The page shows the product early and large (the real window layout drawn in HTML), then explains the idea in four
steps, then control, then what is inside, then plain limits, then downloads.

Tone: short, plain, factual. No filler, no superlatives, no numbers except those in the allowed facts.

## 2. Page structure

| # | Section | Layout at 1440 | Alignment |
|---|---|---|---|
| 0 | Header | one row: logo, 2 text links, small outlined button | left, button right |
| 1 | Hero | headline left (7/12), text and buttons right (5/12), product drawing full width below | asymmetric |
| 2 | How it works `#how` | heading pinned left (position: sticky) while 4 numbered steps pass on the right, each with a small HTML diagram | text left, content right |
| 3 | Control `#control` | one wide dark panel with three mode rows (Ask, Auto, Plan), a plain two-column list under it | full-width band, left text |
| 4 | Inside `#inside` | two-column definition list: mono label, one sentence; no boxes | left, dense |
| 5 | Plain facts `#facts` | narrow heading column, wide column of 4 short paragraphs with thin rules | left |
| 6 | Downloads `#download` | heading left, one table right, commands under it | left/right |
| 7 | Footer | one line of links and the version | left |

Rules kept: no row of three equal cards; not everything centred (align headings and paragraphs to the content grid; centre only labels inside buttons); no gradients, no glow, no emoji, no stock art; sections separated by 1 px rules, not boxes; one primary
action per section. Target: about 5.5 screens at 1440, the pace of t3.codes (a target, not yet measured).

## 3. Sections with final copy

### 3.0 Header
- Logo (`aziron-icon-512.png` resized to 28 px; the only logo) and the word "Aziron".
- Links: "How it works" (#how), "Control" (#control).
- One small outlined "Download" button (#download); the filled button is the hero one. The duplicate "Downloads" text link is removed.
- Under 860 px the links move into a `<details>` with the summary "Menu" (no JS). The Download button stays visible
  beside it down to 375 px.
- First focusable item: skip link "Skip to content".

### 3.1 Hero
- H1: "Agents work in parallel. Each gets its own project copy."
- Lead: "Aziron brings the hosted dashboard and Aziron Code together in one desktop app. Aziron Code works in a folder on your computer. Aziron joins the agents' work and runs checks. Take back returns the state from before."
- Primary button: "Download for macOS (Apple silicon)". Second button: "Intel Mac". Labels may wrap on narrow phones; below 370 px "(Apple silicon)" goes on its own line. Both Mac chips are always together.
  JS only swaps the pair for the visitor's system: Windows gets "Download for Windows" and "Other systems"; Linux gets
  "Download for Linux (AppImage)" and "Debian package (.deb)". Without JS the Mac pair shows and the link below leads to all.
- Text link: "All platforms and install commands" (#download).
- Fine print: "Version 0.2.10. Requires an account on an Aziron server. The installers are not signed yet." (the last sentence links to the unsigned line in Downloads)
- Product drawing (section 8). Caption: "Illustration. The project, messages and timings are examples."
- Screen reader text (linked with `aria-describedby`, placed before the caption): "Example Aziron Code session. A person asks for a date parsing fix. The first test run fails. After the change, the tests pass. The message box shows Ask mode." The drawing itself is `aria-hidden`.
- Phone line in plain HTML under the buttons: "Aziron is a desktop app. These links are for your computer."

### 3.2 How it works (`#how`)
- H2: "Separate copies for parallel work."
- Pinned left text: "Agents working in parallel each get a separate project copy. Aziron joins their work and runs checks. Up to 6 agents can run at once by default, with a maximum of 12."
- Steps (number in mono, thin rule between steps, a small diagram of boxes and 1 px lines to the right of each; on a phone the diagram goes under the text):
  1. "Separate copies." "Agents building at the same time each get their own copy of the project." (diagram: one box "orbit-notes", two boxes under it "Parser" and "Tests")
  2. "Joined work." "Aziron joins the changes." (diagram: small boxes merging into one)
  3. "Checks." "Aziron runs checks." (diagram: one box, a line "checks", "exit 0" in mono)
  4. "Take back." "Take back restores the previous state." (diagram: the joined box returning to the earlier box, labelled "Take back")
- Diagrams are labelled "Example" and use the same invented project as the hero drawing; they do not claim these labels exist in the app.
- Closing line under the steps: "An agent never gets more rights than the one that started it."

### 3.3 Control (`#control`)
- H2: "You decide how much Aziron asks."
- Intro: "Choose how much Aziron may do."
- One dark panel (`#020617`, text `#e2e8f0`) with three rows separated by thin lines. Mode name in mono, one sentence:
  - `Ask`: "Asks before it changes files and before important commands."
  - `Auto`: "Asks only for new web sites and a few risky tools."
  - `Plan`: "Makes a plan and edits no files."
- Plain two-column list under the panel, no icons:
  - "Plans, to-do lists and questions to you are part of a session."
  - "Rewind covers changes made by Aziron's own file tools. It does not cover what a command did."
  - "Aziron follows AGENTS.md and CLAUDE.md in your project."
  - "The built-in browser can open localhost. In Ask mode, Aziron asks before opening other sites."

### 3.4 What is in the app (`#inside`)
- H2: "What is in the app."
- Definition list in two columns, mono label then one sentence, thin rule between rows:
  - `Sessions`: "Sessions are stored on your computer."
  - `Project tools`: "Supports Git, skills, command hooks and local MCP servers."
  - `Browser`: "A built-in browser."
  - `Terminals`: "Your own terminals are inside the app. The model cannot see them."
  - `Files`: "Reads Office and PDF files and web pages."
  - `Atlas`: "Atlas code intelligence is an optional download inside the app."
  - `Dashboard`: "The app also shows the hosted Aziron dashboard."

### 3.5 What you need to know (`#facts`)
- H2: "What you need to know."
- Four short paragraphs, each with a bold lead-in:
  - "You need an account." "You need an account on an Aziron server. Enter the server address when you sign in."
  - "Model requests go through the Aziron server." "Aziron sends model requests to the server you signed in to."
  - "Data on your computer." "Sessions are stored on your computer. The sign-in token is kept in the system password store."
  - "The installers are not signed yet." "macOS and Windows may show a warning. See Downloads."

### 3.6 Downloads (`#download`)
- H2: "Download Aziron."
- Lead: "Version 0.2.10. Available for macOS, Windows and Linux."
- Phone line, in plain HTML under the hero buttons and in this section: "Aziron is a desktop app. These links are for your computer."
- One real `<table>`, one row per file (columns: System, File, Download). JS adds the label "Suggested for you" to the visitor's group of rows and moves the group to the top (macOS: both Mac rows; Linux: both Linux rows; Windows: the one row; phones, tablets and unknown systems: default order, no suggestion). Apple silicon vs Intel is never guessed. All rows stay visible with or without JS. The table has a caption, column headers and row headers; each link's accessible name includes system and chip, e.g. "Download Aziron for macOS, Apple silicon (.dmg)".

  | System | File | Link text |
  |---|---|---|
  | macOS 13 or newer, Apple silicon | `Aziron-0.2.10-arm64.dmg` | "Download .dmg" |
  | macOS 13 or newer, Intel | `Aziron-0.2.10-x64.dmg` | "Download .dmg" |
  | Windows, x64 | `Aziron-Setup-0.2.10.exe` | "Download .exe" |
  | Linux, x64, AppImage | `Aziron-0.2.10-x86_64.AppImage` | "Download .AppImage" |
  | Linux, x64, Debian package | `aziron_0.2.10_amd64.deb` | "Download .deb" |

- Unsigned line (`id="unsigned"`, the target of the hero fine-print link), directly beside the table: "The installers aren't signed yet. On macOS, you may need System Settings > Privacy & Security > "Open Anyway". Windows may show a warning. See checksums.txt." ("checksums.txt" is the link.)
- Commands (code block, `#020617`; a copy button needs JS, the text is selectable without it):
  - `npx @aziron/aziron` "Installs and opens the app."
  - `brew install --cask aziron-ai/aziron/aziron` "Homebrew."
  - `pip install aziron` then `aziron-app install` "A launcher that downloads and verifies the installer."
- Link: "All files on the release page".
- Closing line, large (about 44 px at 1440): "Download Aziron." followed by one button "View all downloads" (so Intel Mac users see both Mac choices in the table above).
- File base: `https://github.com/aziron-ai/aziron/releases/download/v0.2.10/`. Release page: `https://github.com/aziron-ai/aziron/releases/tag/v0.2.10`.
- Checked on 2026-12-21: all five files, `checksums.txt` and the release page answer HTTP 200 and v0.2.10 is the latest release. The npm, Homebrew and pip commands were NOT run; the owner must confirm them.

### 3.7 Footer
"Aziron 0.2.10" and links "Release page", "checksums.txt", "What you need to know" (#facts). No social icons, no newsletter. Legal and contact links wait on the owner (Questions).

### 3.8 Release data and no-JS downloads (decision)
One file holds the release: `downloads.html`, a small complete page with the version, the five installer links, the release page, `checksums.txt` and the three commands. It works alone without JS. The home page links to it ("All platforms and install commands"). With JS, a few lines read that same local file and fill the hero buttons and the Downloads section on the home page; if that fails, the plain link stays. Updating a version means editing `downloads.html` only. The README describes this. Owner to confirm (Question 7).

## 4. Visual system

### Colour tokens

| Token | Light | Dark | Use |
|---|---|---|---|
| Background | `oklch(0.984 0.003 248)` | `oklch(0.2101 0.0318 264.6645)` | page |
| Text | `oklch(0.208 0.04 266)` | `oklch(0.9842 0.0034 247.8575)` | headings and body |
| Muted text | `oklch(0.46 0.035 262)` | `oklch(0.76 0.025 258)` | supporting copy |
| Surface | `#fff` | `oklch(0.25 0.03 265)` | menus and tables; the product window drawing stays light in both schemes |
| Border | `oklch(0.929 0.013 255)` | `oklch(0.33 0.03 265)` | separators and outlines |
| Primary | `oklch(0.511 0.262 269.3)` | `oklch(0.5461 0.2152 262.8809)` | main button, message bubble |
| Link | `#3443f9` | `#8fa0ff` | text links and focus outline |
| Success | `#056b40` | `#42c58a` | successful check label |
| Warning | `#93370d` | `#ff9b70` | warnings |
| Code | `#020617` / `#e2e8f0` | same | command block |

The shared OKLCH values above convert to about `#f8fafc` page, `#0f172a` text and `#3443f9` primary in light mode; dark page about `#111827`, text `#f8fafc`, primary `#2563eb`. Contrast measured with WCAG relative luminance: light body 17.04:1, muted 6.81:1, white on primary 6.32:1, link 6.05:1, success 6.30:1, warning 7.18:1; dark body 16.96:1, muted 8.27:1, white on primary 5.17:1, link 7.30:1. All text pairs exceed 4.5:1. The light border is decorative (1.18:1) and does not carry meaning by itself; controls have a stronger outline. The focus outline uses the link colour: 6.05:1 on the light page and 7.30:1 on the dark page (the review corrected the earlier dark figure). The secondary button and Menu borders use `oklch(0.63 0.03 260)` (about 3.3:1) so controls reach 3:1. Dark success `#42c58a` and dark warning `#ff9b70` must be applied in the dark scheme; the light values give only about 2.7:1 and 2.4:1 on the dark page.

### Type and space

- Logo: `mock/assets/aziron-icon-128.png` is resized from the supplied 512 px `aziron-icon-512.png`; use only that mark.
- Inter variable, Latin subset, self-hosted at `mock/assets/inter-latin-wght-normal.woff2`; SIL Open Font License 1.1 at `mock/assets/Inter-LICENSE.txt`. Carry both into the eventual site.
- Code uses system monospace: `ui-monospace, SFMono-Regular, Menlo, Consolas, monospace`.
- Body 16/25 px. Lead 18/28 px desktop, 16/25 px phone. H1 68/71 px at 1440, 38/40 px at 768, 34/35 px at 375; weight 650, tracking -0.032em. Section headings 42/1.1 desktop, 29/1.15 phone. Code 14/21 px. Text measure 65ch maximum on the page; the illustration's messages may use 68ch.
- Content maximum width 1200 px. Page gutters are fluid: 4vw, between 20 and 40 px. Section gaps 120 px desktop, 88 px tablet, 68 px phone.

### Light or dark

Replaced by section 9 (dark stage, light app window). Phase-1 text, kept for the record: Both. The public page follows `prefers-color-scheme`, without a script toggle or saved preference. Light is the reference and the mock's window stays light because it follows the supplied real session. Dark uses the product's dark page tokens for the surrounding site, with sufficient muted text and focus contrast. Users who choose a system theme get a consistent page without storing a preference.

### Motion

Replaced by section 9. Phase-1 text, kept for the record: Only the three tool rows, the final answer and the time line in the product illustration rise 6 px and fade in once, in sequence, finishing after about 1.6 seconds. This is one automatic entrance animation; there is no looping, parallax, video or animated headline. The animation exists only under `prefers-reduced-motion: no-preference`; reduced motion gets the final state immediately. All information remains visible without animation.

## 5. Responsive layout

| Width | Behaviour |
|---|---|
| 1440 | 1200 px content; asymmetric hero and full product window with both rails and session sidebar; four how-it-works steps use sticky heading and right-hand diagrams. |
| 768 | fluid gutters (about 31 px); hero stacks; drawing reflows to conversation and composer; both rails and the sidebar are hidden at 860 px and below. The steps become ordinary rows; no sticky heading. |
| 375 | 20 px gutters; compact brand, Download and Menu stay visible; hero copy precedes stacked download buttons; product window is cropped/reflowed to the conversation and composer at readable type size, not scaled to fit; each tool step has title and time on line one and command plus exit result on line two. Tables scroll only within their labelled container, with all rows present. |

Breakpoints: 1100 px (hero stacks, right rail hides, sidebar narrows), 860 px (header menu; sidebar and left rail hide), 560 px (phone reflow). The window grows with its content (minimum height, no fixed height). Gutters are fluid (4vw, 20 to 40 px). Below the hero: How it works loses its sticky heading at 860 px and stacks each diagram under its step at 560 px; Control rows stack name above sentence; Inside is one list with term above text; Facts one column; Downloads heading above the table, and at 560 px system and link stay together with the file name below; footer links wrap. Acceptance widths: 320, 360, 375, 560, 768, 860, 861, 1024, 1100, 1200, 1440, and 200% zoom. Do not hide a download or factual note at any width.

## 6. Accessibility and behaviour

Target WCAG 2.1 AA. Use semantic header, nav, main, section, headings, figure, table and footer. One H1, ordered H2s; provide a skip link; use real anchors and buttons; keyboard order follows the visual order; every control has a visible `:focus-visible` outline. The `<details>` menu works with keyboard and without JS. The illustration is labelled and its visual-only controls are hidden from assistive technology. Never rely on colour alone for tool success or failure: include words and exit status. Meet 4.5:1 text contrast and 3:1 non-text control/focus contrast. At 200% zoom, no text overlap or lost controls. Downloads remain usable without JavaScript.

No tracker, cookie, analytics, remote font, remote icon or other third-party request. Version, release links and install commands live in one file, `downloads.html` (section 3.8); the design mock does not implement it. Keep first-load payload under 500 KB; the current mock's local CSS, logo and font total about 73 KB by the screenshot helper.

## 7. Claims and open questions

### Claims check

- Say "available for macOS, Windows and Linux"; do not imply every platform was tested.
- Say installers are not signed yet. Do not say signed, notarized, verified or safe from warnings. The pip launcher is described only as downloading and verifying the installer, per the supplied fact.
- Say sessions are stored on the computer and model requests go through the Aziron server. Never promise that code never leaves the computer or that the app works offline.
- Do not add customer names/logos/quotes, benchmarks, prices, awards, dates, internal addresses, tickets or private project details.
- Keep the real session screenshot and its path private. The mock uses invented names and is labelled an illustration.

### Questions for the owner

1. Confirm the npm, Homebrew and pip commands, and whether their short explanatory labels are accurate. They were not run during this design pass.
2. The release page URL is known. What fallback should the page use if a platform asset is unavailable?
3. Confirm the copy "You need an account on an Aziron server. Enter the server address when you sign in." and "Aziron sends model requests to the server you signed in to." for public wording.
4. What legal, privacy, support and contact links should appear in the footer? No destinations were supplied.
5. Can the public page say what separate copies protect against? Nothing beyond "each gets its own copy" is claimed now.
6. Confirm that the account/server requirement and unsigned-installer guidance should appear beside the download links on mobile as written.
7. Release data: is `downloads.html` as the single release file (with JS enhancement of the home page) acceptable?
8. Is there an explicit approval action before joined changes enter the project, and what is its exact label? (Not claimed until confirmed.)
9. What protection against overwrites or conflicting changes is guaranteed, and which checks run with which results shown? (Not claimed until confirmed.)

## 8. Mock review checklist

- [x] `mock/index.html` opens directly from disk with no external requests.
- [x] Header, hero and the requested app-window drawing are HTML/CSS; the only image is the supplied logo.
- [x] Window shows title, left rail, Aziron Code session list, branch and changed lines, conversation, tool rows, branch/PR pill, composer and right rail.
- [x] Invented neutral project and file names; caption says it is an illustration.
- [x] Browser screenshots exist at 1440 and 375: `mock/shot-1440.png`, `mock/shot-375.png`.
- [x] Review screenshots also exist at 1440 full page, 768 and dark scheme.
- [x] Screenshot helper reported no page errors, no sideways overflow and only three local requests (about 74 KB) at 1440, 768, 375 and 320 px.
- [x] Second-designer review (gpt-6.3-astra): `03-review.md`. Verdict: ready to build after fixes. Fixes applied here and in the mock.
- [x] Mock rebuilt after the review and screenshots re-taken, including 320 px.
- [x] Reduced motion rendered in headless Chrome (`shot-1440-reduce.png`, taken 0.2 s after load: everything is visible at once).
- [ ] Not yet tested: keyboard order, screen reader, 200% zoom, and the widths 360, 560, 860, 861, 1100 and 1200 px.

### Build notes for the real site
Also needed (from the brief): title and description, social share image (not loaded on first render), favicon, 404 page, README on updating the version, `.nojekyll`. Keep the private session screenshot and these notes out of the published site.

## 9. Cinematic prototype (phase 2)

The owner saw the one-screen mock and asked for a full prototype with three.js animation and a cinematic look, closer in feel to t3.codes, cursor.com and antigravity.google. This section is the current design. Copy, facts, claims, downloads and accessibility rules of sections 3, 6 and 7 are unchanged.

### 9.1 Files

- `prototype/index.html`: the whole page (header, hero, app window, How it works, Control, Inside, What you need to know, Downloads, footer). Built from `prototype/parts/1-head.html`, `2-style.html`, `3-body.html`, `4-script.html` with `cat`. 44,222 bytes.
- `prototype/src/scene.js`: source of the 3D scene. `prototype/assets/scene.js`: the same, bundled with three.js 0.188.0 into one plain script (global `AzScene`, call `AzScene.startScene(canvas, getProgress, reduced)`). It is a plain script and not a module, because browsers block module scripts on a page opened from disk.
- `prototype/assets/three-LICENSE.txt`: the three.js licence (MIT). Carry it into the site with the bundle.
- Font and logo are read from `../mock/assets/`. The prototype makes no request to another site.

### 9.2 Dark stage, light app window (decision)

The page is dark only. The Aziron app window stays light.

Reasons:
1. The scene is made of light: points that gather into the triangle, translucent project copies, thin edges, one green check layer. These read on a dark ground and wash out on the light page colour.
2. The real product window is light. On a dark stage it is the brightest object on the page, so the eye goes to the product first. On a light page the window had to be separated with a border and a shadow only.
3. One scheme means the scene, the veil behind the text and all contrast values are tuned once. A light variant would need a second scene and a second set of checks for a page that people mostly see once.
4. Green is kept for checks and the warm colour for the unsigned notice. Both carry further on dark.

Cost: a visitor with a light system theme still gets a dark page, and there is no switch. The mock in `mock/` shows how a light page would look if the owner prefers it.

Colours: the product's dark tokens from section 4 (text, muted, primary, link `#8fa0ff`, success `#42c58a`, warning `#ff9b70`). The page background is `oklch(0.17 0.03 265)`, a little darker than the product's dark background, with the product value `oklch(0.2101 0.0318 264.66)` used for raised surfaces. Text on a darker ground has more contrast, so the dark ratios measured in section 4 are the lower limit here. Text that lies over the scene has a dark veil behind it (a plain left-to-right fade of the page colour, not a glow); its contrast over the moving scene still has to be measured in the browser.

No purple gradients, glow blobs or emoji. The only gradient is the veil.

### 9.3 Layout changes against section 2

- Header: fixed, blurred, one row. Links "How it works", "Control", "Inside"; outlined "Download" button; "Menu" under 860 px.
- Hero: a full first screen. Headline, lead, buttons and fine print in a 640 px column on the left; the particle triangle on the right (above the text on phones). H1 grows to 92 px at 1440.
- App window: directly under the hero, full content width, tilted back 26 degrees. It levels out as it scrolls into view.
- How it works: a tall section (430% of the screen height) with a pinned screen. Left: heading, lead, a thin progress line with four stops, and one step at a time ("01 / 04" in mono, step title, one sentence). Right and behind: the 3D project. The four small HTML diagrams of section 3.2 are replaced by the 3D scene.
- Control: heading pinned left, dark panel right with Ask / Auto / Plan as tabs. Each tab shows the sentence from section 3.3 and a small labelled example. Caption: "Illustration. The examples show the idea, not exact app text." The four plain statements follow in two columns.
- Inside, What you need to know: heading left, ruled list right, as in section 3.
- Downloads: table of all five files, the unsigned line under it with a warm left rule, three command rows with Copy buttons, release link, closing line with "View all downloads".
- These sections after How it works have a solid page background, so the scene does not show behind tables and commands.

### 9.4 The scene and its motion

One fixed full-screen canvas behind the content. One number drives everything: scroll progress from 0 to 1 (0 to 0.3 from the top of the page to How it works, 0.3 to 1 inside How it works).

1. Load: 2,200 points drift in from a cloud and form the Aziron triangle in about 1.8 seconds.
2. Scrolling past the hero: the triangle loosens and fades; the camera rises from eye level to a high angle; the project appears as one flat slab.
3. Separate copies: three translucent copies lift off the slab and spread.
4. Joined work: the copies come back together onto the slab.
5. Checks: one green layer rises through the joined project. Green appears nowhere else in the scene.
6. Take back: the copies separate again.

Other motion: the app window levels out with scroll; the step text and the progress line follow the same scroll value; blocks in the later sections rise 22 px and fade in once; the three tool rows in the window rise once (as in the mock). Nothing loops except a very slow sway of the scene (a few hundredths of a radian).

Limits kept: one canvas, shared geometry, pixel ratio capped at 2, no post-processing, no textures, no video, no animation library.

Ideas from the three gpt-6.3-astra idea rounds that are used: one continuous shot with the project as the main character; the progress line with four stops; the mono "01 / 04" counter; step text that moves 18 px and fades, no letter-by-letter animation; the mode switch with one example per mode; all downloads always visible with the notice beside them; commands shown together with Copy buttons.
Not built yet (next round, if the direction is accepted): the triangle's points landing on the slab instead of fading; thin blue change lines on each copy that stay on the joined surface; the check as a narrow green line crossing the project; Take back ending on the exact original slab and camera framing; the stage lifting from near-black to charcoal as the window levels; a closing shot with a small triangle above Downloads; step labels placed beside the 3D copies.

### 9.5 Reduced motion, no WebGL, no JavaScript

- `prefers-reduced-motion: reduce`: no animation loop. The triangle is shown already formed; the scene is drawn once and again only when the page is scrolled, as still pictures of each state. The window is level. Reveals and step transitions are off; all text is visible.
- No WebGL, or the scene script fails to load: the canvas stays empty and the page is complete without it (class `nogl` on the root for later styling).
- No JavaScript: the four steps are a plain numbered list, all three mode panels are shown one under the other, the download table and links work, commands can be selected by hand (Copy buttons are hidden), the "Menu" is a `<details>`.
- Downloads: the script only moves the visitor's rows to the top and labels them "Suggested for you". macOS gets both Mac rows; the chip is never guessed. Phones, tablets and unknown systems keep the default order.

### 9.6 Weight against the 500 KB budget

| Part | Bytes |
|---|---|
| `index.html` (styles and script inside) | 44,222 |
| Inter font | 48,368 |
| `assets/scene.js` (three.js 0.188.0 and the scene) | about 556,000 raw; 140,212 gzipped |

Raw, the scene script alone is over the budget. Compressed, as GitHub Pages serves text files, it is about 140 KB, and the page is about 250 KB in total (the logo and the compressed size of the HTML are not counted exactly). The script is added only after the `load` event, so text, window and downloads appear before it arrives. If the budget means raw bytes, the scene must be rewritten without three.js (plain WebGL for points and boxes) or dropped. See question 10.

### 9.7 What differs from the prototype skill's rules

- It is not one file in the project: the brief forbids writing in the `chat` repo, and the font, logo and scene script are local files beside it.
- There is no prototype bar (screen list, Light/Dark, Wide/Narrow): the page is one screen, dark only. The address keeps the section (`#how`, `#control`, `#inside`, `#facts`, `#download`, `#unsigned`); the chosen mode tab is not kept in the address.
- Download buttons are real links to the v0.2.10 files, so a click starts a real download.

### 9.8 Checks

- [x] Page assembled from its parts; bundle built (547.6 KB reported by esbuild).
- [ ] NOT yet opened in a browser. A first screenshot run at 1440 and 375 px was stopped before it produced a result, so nothing is known yet about: whether the scene draws, text contrast over the scene, sideways scroll, the phone layout, reduced motion, the tabs and Copy buttons in use.
- [ ] Not tested: keyboard order, screen reader, 200% zoom, in-between widths.

### 9.9 More questions for the owner (continuing section 7)

10. Does the 500 KB first-load budget count compressed transfer (then the three.js scene fits) or raw bytes (then it does not)?
11. Dark only, or should a light variant follow the system setting? Dark only is proposed in 9.2.
12. Should the hero buttons start the download directly (as in the prototype) or lead to the Downloads section first, where the unsigned notice is?

### 9.10 Status after Playwright testing (supersedes the older numbers in 9.1, 9.3, 9.4, 9.6 and 9.8)

**Tested in a real browser.** `tools/pw-test.mjs` drives the installed Chrome with Playwright and ran 37 checks. All 37 passed (full output: `prototype/pw-report.txt`).
- 1440 px: no console errors or warnings (WebGL driver notices from the test's own screenshots are filtered), only local requests, no sideways scroll.
- The headline and the How it works text sit on the left content edge. The 3D canvas draws. The app window levels out as you scroll.
- The four steps follow the scroll. Mode tabs work by click and by Arrow, Home and End keys.
- Downloads: five correct links, both Mac rows, the suggested system first. The notice names "Open Anyway", Windows and `checksums.txt`. The npm, Homebrew and pip commands are there, and Copy works.
- Keyboard: skip link first, every stop shows a focus ring.
- Without JavaScript: all steps, panels and rows are visible, and there is no sideways scroll.
- Reduced motion: the window is level, reveals are shown, no errors.
- Windows user agent: Windows is offered first.
- 375 px: no console errors, the page is exactly 375 px wide, the menu opens, closes with Escape and its link works.
- 768 px: no sideways scroll.

**Built in the scene:**
- Particles form the Aziron triangle.
- The camera flies over the project slab.
- The slab splits into three copies with blue change lines.
- The copies join.
- A green scan line and check layer pass over the joined project.
- Take back: the copies fade and lift away and the original slab stays.
- The app window tilts and levels with the scroll.

**Fixed after looking at the pictures:**
- The left copy no longer touches the lead text.
- The green layer fades out before Take back.
- The phone scene sits higher and inside the screen.
- The hero triangle is dimmed on phones.
- Suggested download rows on phones are one rounded block.
- The phone page was 401 px wide and is now exactly 375 px.

**Sizes:** `scene.js` is 548.7 KB raw (about 140 KB gzipped). The hero column is 720 px wide.

**Not built (ideas from the idea agents):**
- Particles landing on the slab.
- An exact Take back played backwards.
- The stage lighting lift and a reflection under the window.
- A closing particle triangle above the downloads.
- Labels projected next to the slabs and a small agent list.
- A prototype bar and tab state in the URL hash.

**Not tested:** screen readers, 200% zoom, in-between widths, and the contrast of text over the scene. The install commands were not run. Owner questions 1 to 12 are still open.

**Honest verdict:** the page is complete and working, but the look is still calmer and plainer than the three reference sites. The next step up is the unbuilt scene work above.

### 9.11 Status after patch 15 (supersedes 9.10 where they differ)

**Tested again in Chrome with Playwright: 37 of 37 checks pass** (`prototype/pw-report.txt`). No console errors, only local requests, no sideways scroll at 1440, 768 and 375 px. The phone page is exactly 375 px wide.

**Added in patch 15:**
- Particles leave the logo triangle and land on the project slab.
- A faint floor grid under the slabs gives the camera flight depth.
- The camera moves slightly with the pointer (off under reduced motion).
- The hero text reveals in sequence (off under reduced motion).
- Phones and tablets up to 860 px use the narrow scene layout. The phone slabs are larger.
- On phones the "Suggested for you" badge sits directly under the row title.

**Still not built:** exact Take back played backwards, the stage lighting lift and reflection under the window, the closing particle triangle above the downloads, projected labels and the agent list, a prototype bar, tab state in the URL hash.

**Not tested:** screen readers, 200% zoom, in-between widths, text contrast over the scene. The install commands were not run.

**Open:** `scene.js` is about 550 KB raw (about 140 KB gzipped). Owner questions 1 to 12 are unanswered.

**Honest verdict:** the page is complete, works and is clearly richer than before. It is still calmer than t3.codes, cursor.com and antigravity.google.


### 9.12 Current status after the owner’s decisions

This section supersedes earlier status statements in §§9.1, 9.4, 9.6, 9.8, 9.10 and 9.11 where they differ. The approved facts and copy rules in sections 3, 6 and 7 still apply.

**Built and checked:** the scene’s Take back is now a reverse replay: the copies separate, then collapse into the original slab while the camera returns close to its opening view. Six positions (q = 0.02, 0.28, 0.6, 0.8, 0.88 and 0.98) were inspected in Chrome at 1440 px. The run reported no console errors, failed requests or sideways scrolling.

**Decided, not built:** stage lighting lift and window reflection; closing triangle above Downloads; labels beside the slabs; `downloads.html` as the single release source read by the homepage with ordinary-link fallbacks; OS suggestions by platform group, including one shared label for both Mac choices. The homepage still has hard-coded release data.

**Review status:** section 8 records that the fixes from `03-review.md` were applied to sections 1 to 8 and to the mock in phase 1. Against the prototype, `04-review-prototype.md` finds B1 and most of B2 resolved (no approval step and no overwrite guarantee in the copy). B3 is decided (`downloads.html` is the one release file) but the homepage does not read it yet. S4 is decided (platform groups, both Mac choices together under one shared label, a neutral link for phones and unknown systems) but the prototype still shows two Mac labels and offers Mac buttons on phones. The other S items were not checked again one by one against the prototype in this pass. Remaining work is ordered in `06-implementation-plan.md`; the short version is in `HANDOVER.md`.

**Owner questions now decided:** 7 (`downloads.html` is the single release file), 8 (no approval step is claimed), 9 (no overwrite guarantee is claimed), 10 (the 500 KB budget counts transferred size). Open: 1 to 6, 11 and 12.

**Weight:** `prototype/assets/scene.js` is 563,034 raw bytes and 140,552 bytes with gzip -9 on disk. The rough compressed first-load sum is about 208 KB, including the HTML, font and logo. This is not an HTTP transfer measurement; verify over a local HTTP server before treating the owner’s transferred-size target as measured.

**Tests:** `tools/pw-how.mjs` checked the six 1440 positions above. The 37/37 full Playwright run in `prototype/pw-report.txt` predates the reverse-replay change. Retest at 768 and 375, reduced motion, keyboard and accessibility states before handoff.

**Still open:** labels, lighting and closing triangle; release-source wiring; platform grouping; accessibility fixes and full short Playwright runs at 1440, 768 and 375; HTTP transfer measurement; the unanswered owner questions in section 7 (items 1–6) and §9.9 (items 11–12).
