import sys
d=sys.argv[1]
def sub(path,pairs):
    s=open(path,encoding='utf-8').read()
    for a,b in pairs:
        if a not in s: print('MISSING',path.split('/')[-1],':',a[:70]); continue
        s=s.replace(a,b)
    open(path,'w',encoding='utf-8').write(s)
sub(d+'/01-reference-notes.md',[
('own copies, joined and checked,\n  you approve, Take back.','separate copies, joined work,\n  checks, Take back.'),
])
sub(d+'/02-design.md',[
('3. `mock/shot-1440.png`, `shot-1440-full.png`, `shot-768.png`, `shot-375.png`, `shot-1440-dark.png`\n4. This file.','3. `mock/shot-1440.png`, `shot-1440-full.png`, `shot-768.png`, `shot-375.png`, `shot-320.png`, `shot-1440-dark.png`\n4. `03-review.md` (the second designer\'s review, word for word, of the design before the fixes below)\n5. This file. It has been corrected after the review. The `#how`, `#control` and `#download` links in the mock are placeholders: only the first screen is mocked.'),
('| 0 | Header | one row: logo, 3 text links, small filled button | left, button right |','| 0 | Header | one row: logo, 2 text links, small outlined button | left, button right |'),
('(nothing is centred except nothing: all text is\nleft aligned)','(align headings and paragraphs to the content grid; centre only labels inside buttons)'),
('one filled\nbutton per screen. About 5.5 screens at 1440, the pace of t3.codes.','one primary\naction per section. Target: about 5.5 screens at 1440, the pace of t3.codes (a target, not yet measured).'),
('- Lead: "Aziron Code is a coding agent that works in a folder on your computer. Agents that build at the same time each\n  get their own copy of the project. Aziron joins their work and runs the checks. If you don\'t like the result, Take\n  back returns the state from before."','- Lead: "Aziron brings the hosted dashboard and Aziron Code together in one desktop app. Aziron Code works in a folder on your computer. Aziron joins the agents\' work and runs checks. Take back returns the state from before."'),
('Caption: "Illustration. Drawn in HTML. The project, files and branch are invented."','Caption: "Illustration. The project, messages and timings are examples."'),
('- Screen reader text: "The Aziron window: a session list on the left, a conversation in the middle where a person asks for a bug fix and Aziron Code runs three one-line steps, and a message box with the Ask mode below." The drawing itself is `aria-hidden`.','- Screen reader text (linked with `aria-describedby`, placed before the caption): "Example Aziron Code session. A person asks for a date parsing fix. The first test run fails. After the change, the tests pass. The message box shows Ask mode." The drawing itself is `aria-hidden`.\n- Phone line in plain HTML under the buttons: "Aziron is a desktop app. These links are for your computer."'),
('| Surface | `#fff` | `oklch(0.25 0.03 265)` | product window and tables |','| Surface | `#fff` | `oklch(0.25 0.03 265)` | menus and tables; the product window drawing stays light in both schemes |'),
('Text measure 65ch maximum.','Text measure 65ch maximum on the page; the illustration\'s messages may use 68ch.'),
('Page gutters 40 px desktop, 28 px tablet, 20 px phone.','Page gutters are fluid: 4vw, between 20 and 40 px.'),
('- Inter variable','- Logo: `mock/assets/aziron-icon-128.png` is resized from the supplied 512 px `aziron-icon-512.png`; use only that mark.\n- Inter variable'),
('| 768 | 28 px gutters; hero stacks; drawing reflows to conversation and composer; keep the sidebar only if it leaves the conversation at least 440 px, otherwise hide both rails and sidebar.','| 768 | fluid gutters (about 31 px); hero stacks; drawing reflows to conversation and composer; both rails and the sidebar are hidden at 860 px and below.'),
('2. What exact destination and fallback should the "All files on the release page" link use if a platform asset is unavailable?','2. The release page URL is known. What fallback should the page use if a platform asset is unavailable?'),
('- [ ] Final second-designer review.','- [x] Second-designer review (gpt-6.3-astra): `03-review.md`. Verdict: ready to build after fixes. Fixes applied here and in the mock.\n- [x] Mock rebuilt after the review and screenshots re-taken, including 320 px.\n- [ ] Not yet tested: keyboard order, 200% zoom, reduced motion in a live browser.\n\n### Build notes for the real site\nAlso needed (from the brief): title and description, social share image (not loaded on first render), favicon, 404 page, README on updating the version, `.nojekyll`. Keep the private session screenshot and these notes out of the published site.'),
])
print('done')
