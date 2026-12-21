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
