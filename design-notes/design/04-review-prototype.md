# 04 — Independent prototype review

Reviewer: gpt-6.3-astra, read-only review of the cinematic prototype and supplied screenshots.

## Verdict

Keep the cinematic direction, but resolve the release and accessibility blockers before production. The visual concept works, while several pacing and responsive issues remain.

## Blockers

| Finding | Evidence and fix |
|---|---|
| Release information has two sources | `prototype/index.html` and `prototype/downloads.html` both contain version and installer details. Make `downloads.html` authoritative and derive enhanced homepage downloads from it. Keep ordinary links available without JavaScript. |
| Workflow content becomes inaccessible | Inactive steps use `visibility:hidden`. At 860 px and below, agent limits and inherited permissions disappear. Preserve a complete accessible list and use a stacked layout for narrow screens, reduced motion and graphics failures. |
| Clipboard failures announce success | Rejected clipboard requests call the success handler. Provide distinct failure feedback, manual-copy instructions and command-specific accessible names. |

## High priority

- **Mobile downloads:** the phone presentation offers Mac installers and displays two recommendation badges. Use a neutral desktop-download action for mobile and unknown systems. Test mobile browser identities separately from resized desktop browsers.
- **Product visibility:** the application drawing is below the first viewport at 1440, 768 and 375. The tablet has unused space, and phone particles sit behind copy. Shorten the hero and bring the product forward.
- **Cinematic storytelling:** slabs are restrained and anonymous. Joined work still appears separated in the sampled phone frame. Take back shows floating layers without a clear original-state reference. Add example project labels, align scene and text transitions, and hold the restored state long enough to read.
- **Motion and rendering:** rendering continues beyond the visible workflow. Reduced motion still changes the camera and geometry during scrolling. Suspend obscured rendering and provide static, discrete workflow states.

## Medium priority

- **Keyboard navigation:** close the menu after navigation or focus departure and restore focus to its trigger on Escape.
- **Installer disclosure:** the full unsigned notice follows five tall mobile rows. Move a short warning and checksums link above the installer list.
- **Weight:** scene measurement is 562,966 bytes raw and 141,054 bytes gzipped. Compressed delivery looks promising, but complete uncached transfer remains unmeasured.
- **Lower-page pacing:** Inside and Facts repeat the same composition and several statements. Give account and privacy information a distinct layout.

## Previous review and verification

B1 and most of B2 are resolved. Revised copy removes approval and overwrite guarantees. The illustration has an accurate accessible description and example caption. All five installer filenames and three command alternatives match the supplied brief. Static downloads work structurally without JavaScript. B3 remains open.

The recorded 37/37 checks passed, but testing used `file://`, granted clipboard permissions, sampled keyboard stops and checked only horizontal overflow at 768 px. Add hosted `/chat/` testing, complete keyboard traversal, screen-reader checks, clipboard rejection, graphics failure, moving-background contrast, 200% zoom and tablet screenshots below the hero.

Independent browser execution and live release verification remain open. No files were changed during the review.
