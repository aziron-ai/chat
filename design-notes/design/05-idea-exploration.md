# 05 Idea exploration: Aziron marketing site

Status: record of every idea gathered for the cinematic prototype, where it came from, and what happened to it.
Written 2026-12-21. Companion files: `02-design.md` (the design), `06-implementation-plan.md` (what is left to do), `../HANDOUT.md` (how to pick the work up).

Legend: **Built** = in `prototype/` and seen in a browser. **Partly** = in the files but wrong or unchecked. **Open** = decided, not built. **Rejected** = not used, with the reason.

## 1. Where the ideas came from

| Source | What it gave |
|---|---|
| The brief (`PROMPT.md`) | The concept, the allowed facts, the forbidden claims, the product colours, the 500 KB budget. |
| t3.codes, cursor.com, antigravity.google (studied live at 1440 and 375) | Quality and pacing only. Notes in `01-reference-notes.md`. |
| The owner | "Use three.js animations, cinematic design." Three effects chosen from the reel that could not be opened: a 3D object reacts to scroll, the camera flies through a scene, particles form shapes. Dark stage with a light app window. |
| gpt-6.3-astra, idea round "Cinematic ideas" | Eight scene ideas, section 3. |
| gpt-6.3-astra, idea round "Step choreography ideas" | Six ideas for the text beside the scene, section 4. |
| gpt-6.3-astra, idea round "Download and closing ideas" | Six ideas for Control, Downloads and the ending, section 5. |
| gpt-6.3-astra, two reviews | `03-review.md` (design, B1 to B3, S1 to S12, N1 to N6) and `04-review-prototype.md` (prototype). |
| skills.sh (offered by the owner) | Not used. The session record shows no page of that site was read, so nothing in the design is attributed to it. See section 8. |
| The Facebook reel | Could not be opened (sign-in wall, video). The owner named the three effects instead. |

## 2. The concept that was kept

**Separate copies. Joined work. Checks. Take back.**

One idea carries the page, and it is a real feature: agents that build at the same time each get their own copy of the project, Aziron joins their work and runs checks, and Take back returns the state from before. The 3D scene shows exactly these four states and nothing else, so the animation explains the product instead of decorating it.

Concepts considered and dropped:

| Concept | Why dropped |
|---|---|
| "You approve the result" as a fifth step | No approval action is among the allowed facts (review B1). Removed from all copy. |
| "Copies protect your project from overwrites" | No such guarantee is among the allowed facts (review B2). The page only says each agent gets its own copy. |
| A generic "AI coding agent" page with feature cards | Not Aziron's own; three equal cards are ruled out by the brief. |
| A light page following the system theme (phase 1 mock) | Replaced after the owner asked for a cinematic look. The scene is made of light and washes out on a light ground. The mock stays in `mock/` as the light alternative. |

## 3. Scene ideas (round "Cinematic ideas")

Guiding line from the round: one continuous shot, with the project as the main character; every movement explains what Aziron does.

| # | Idea | State | Notes |
|---|---|---|---|
| 1 | The logo becomes the project: the particle triangle tips over and its points land on the first slab | Built | Done on the CPU with three position buffers (`from`, `to`, `land2`), not a vertex shader. Simpler, and 2,200 points are cheap. |
| 2 | Tension before the split: hold the slab, brighten the edges, separate three copies with a stagger, camera drifts sideways | Partly | The split and the camera drift are built. The edge brightening and the stagger are not. |
| 3 | Joining feels precise: each copy carries its own thin blue change lines, which stay visible together on the joined surface | Partly | The lines exist on each copy. After the join they overlap rather than sit side by side on one surface. |
| 4 | Checks as a moving inspection light: a narrow green line crosses the joined project | Built | A green scan bar plus a thin check layer. Green appears nowhere else in the scene. |
| 5 | Take back unmistakably reversible: replay the join backwards, collapse into the original slab, return near the first camera framing | Built at 1440 | The reverse replay was checked across six scroll positions. The last two frames return to almost the opening framing; 768, 375 and reduced-motion checks remain open. |
| 6 | Typography directs the scene: one phrase per step, timed to the action, 12 to 18 px rise, no letter-by-letter animation | Built | Step text moves 18 px and fades. |
| 7 | The app window as a lighting change: the stage lifts from near-black to charcoal as the window levels, with a faint reflection under it | Open | Owner asked for it. CSS only, no extra render. |
| 8 | A quiet return to the triangle: a smaller particle triangle above the download choices, then everything settles | Open | Owner asked for it. Needs the canvas to show through above Downloads, which is opaque today. |

Guardrails from the round, all kept: one canvas, shared geometry, pixel ratio capped at 2, no post-processing, no textures beyond one tiny generated dot, no video, no animation library, static pictures for reduced motion.

## 4. Text and step ideas (round "Step choreography ideas")

Guiding line: the text column is quiet and precise, like an instrument panel beside the scene. The 3D motion carries the drama.

| # | Idea | State | Notes |
|---|---|---|---|
| 1 | A thin progress rail with four stops that fills with the scroll | Built | `.prog`, driven by `--q`. |
| 2 | A mechanical counter "01 / 04" in monospace | Built | Static per step; the sliding digit is not built and not needed. |
| 3 | Masked headline reveals that reverse when scrolling back | Partly | Fade and rise are built. No clipping mask. Inactive steps are hidden with `visibility:hidden`, which the prototype review marks as a blocker for assistive technology. |
| 4 | A miniature agent list ("Agent 1 / Own copy") that converges into "Joined work" | Open, low priority | Fits the facts, but adds a second diagram next to the 3D one. Build only if the labels of idea 5 are not enough. |
| 5 | Labels anchored to the slabs with `Vector3.project()` | Open | Owner asked for it. Example names "Parser" and "Tests" from the invented project `orbit-notes`; `aria-hidden`, because the step text already says it. |
| 6 | A reversible last step: "Before -> Joined work", the arrow turns round | Open | Small; pairs with the reworked Take back. |

## 5. Control, downloads and closing ideas (round "Download and closing ideas")

| # | Idea | State | Notes |
|---|---|---|---|
| 1 | A physical mode switch: Ask, Auto, Plan as a segmented control with tab semantics, Ask first | Built | Real tabs, arrow keys, Home and End. |
| 2 | The same task shown three ways | Built, with a change | The round described Ask as "pauses for approval". The page uses the allowed wording only: Ask "asks before it changes files and before important commands". Examples are captioned as illustrations. |
| 3 | A departure board: five permanent rows grouped by system, the detected system first | Built, to be corrected | Works, but the Mac group shows two badges, and phones still get Mac buttons in the hero. Platform groups per review S4 are in the plan. No platform icons were added: the brief allows one logo only. |
| 4 | Trust beside the action: a permanent plain unsigned notice with `checksums.txt` | Built | Warm left rule, no shield, not dismissible. On phones it should also appear in short form above the list. |
| 5 | A working terminal shelf: npm, Homebrew and pip together, selectable, with Copy buttons | Built, to be corrected | A failed copy currently announces success; all three buttons are named "Copy". |
| 6 | Let the stage settle at the footer and stop rendering | Open | Merged with scene idea 8. Stopping the render loop is also a review finding. |

Art direction from this round that was **not** taken: "graphite, warm white, muted amber". The page uses Aziron's own dark tokens and blue primary; the warm colour is kept for the unsigned notice only.

## 6. Ideas from the reference sites

Taken as quality and pacing, never as content (details in `01-reference-notes.md`):

- Show the product in the first screens, large, as the brightest thing on the page.
- One idea per screen, short sentences, a lot of quiet space between them.
- A pinned section where scrolling plays one story, with a visible position marker.
- Real commands the visitor can copy, shown as terminal text.
- Downloads that are plain and always complete.

Not taken: any text, code, image or layout; customer logos and quotes; numbers and benchmarks; purple gradients and glow; autoplay video.

## 7. Ideas of my own that were added

| Idea | State |
|---|---|
| The app window drawn in HTML and CSS, tilted back and levelling out with the scroll (`--lv`) | Built |
| A faint floor grid so the camera flight has depth | Built |
| Slight camera movement with the pointer, off under reduced motion | Built |
| One scroll number `p` from 0 to 1 driving scene, steps, rail and window | Built |
| The scene script loaded only after the `load` event, so text and downloads never wait for it | Built |
| `downloads.html` as the single release file that also works alone without JavaScript | Partly: the file exists, the main page does not read it yet |
| A distinct layout for "What you need to know" so it stops repeating "Inside" | Open |

## 8. Rejected or parked, with reasons

| Idea | Decision | Reason |
|---|---|---|
| Vertex-shader morphing of particles | Rejected | CPU interpolation is fast enough and keeps the source short. |
| Post-processing (bloom, depth of field) | Rejected | Weight, and it produces the glow look the brief rules out. |
| An animation library | Rejected | Weight; one scroll value and `smoothstep` are enough. |
| A second render of the app window inside WebGL | Rejected | The HTML drawing is sharper, accessible and free. |
| Platform icons in the download rows | Rejected | Only the Aziron logo may be used. |
| Letter-by-letter headline animation | Rejected | Hard to read; all three idea rounds advise against it. |
| Rewind icons, glitch effects for Take back | Rejected | Take back must look calm and exact. |
| A light variant of the page | Parked | Owner question 11. The phase 1 mock shows it. |
| Prototype bar (screen list, Light/Dark, Wide/Narrow) | Parked | The page is one screen and dark only. |
| Mode tab kept in the address | Parked | Small; not needed for the decision. |
| Design skills from skills.sh | Not done | Offered by the owner; the site was not read in this session. If wanted, read it first and record here what is taken. |

## 9. What the reviews changed in the ideas

- `03-review.md`: no approve step and no overwrite guarantee (B1, B2); platform groups for the system suggestion and both Mac choices together (S4); release data in one place (B3).
- `04-review-prototype.md`: keep the cinematic direction. Before production: one release source, all workflow content reachable, honest clipboard feedback. Then: neutral download action on phones, product higher on the first screen, labels and a readable restored state for Take back, rendering that stops, discrete still states for reduced motion.

Both are folded into `06-implementation-plan.md`.
