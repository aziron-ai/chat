# The site: product page redesign

Written 2026-12-21. The owner accepted this design as the real site. It lives at the repository root (`index.html`, `assets/`) and replaces the cinematic prototype in `prototype/`, which is kept for reference.

## What changed and why

- **Logo graphic.** The particle triangle in the prototype did not look like the Aziron logo. `assets/aziron-mark.svg` (repository root) is a vector trace of `mock/assets/aziron-icon-128.png`: the rounded triangle, the gap, the light wave and the dark inner wave, with a transparent gap so it sits on any background. The hero uses it large and dimmed, so the whole first screen sits inside the "A"; nav, app window, data diagram, closing section and favicon use it at small sizes.
- **No three.js.** The scene (140 KB gzip) and the scroll-driven "How it works" story are gone. Motion is CSS only: the mark rises in, the app window flattens as you scroll, agent progress bars move. All of it stops under `prefers-reduced-motion`.
- **Product-site structure.** Hero with the app window, Parallel agents (with an Agents panel), Modes (Ask / Auto / Plan with a preview), Features grid, Your data (computer and server diagram), Download, closing call to action, footer.
- **Copy** uses only the facts in `../HANDOUT.md` section 2. Every example screen is marked as an illustration.

## Files (repository root)

```
.nojekyll                          GitHub Pages serves the files as they are
index.html                         the whole page: HTML, CSS, a small script (no build step)
assets/aziron-mark.svg             the logo as vector
assets/inter-latin-wght-normal.woff2, Inter-LICENSE.txt
```

## Weight (gzip -9 on disk, not yet measured over HTTP)

| File | gzip |
|---|---|
| index.html | about 15 KB |
| Inter woff2 | 48 KB |
| aziron-mark.svg | about 1 KB |
| First load | about 64 KB |

## Behaviour

- Platform suggestion: Mac gets "Download for Mac" (Apple silicon) and "Intel Mac" side by side; Windows gets the .exe; Linux gets AppImage and .deb; phones get "View desktop downloads". The suggested card moves to the top of Downloads. All five files always show.
- Without JavaScript: hero buttons lead to Downloads, every mode and every install command is visible, downloads are plain links.
- Tabs (modes, install commands) work with arrow keys, Home and End. Copy buttons say "Copied" only when the copy worked.

## Checked

Chrome (Playwright) at 1440, 768 and 375: no console errors, no failed requests, no sideways scroll. Keyboard tab switching. All five installer links with JavaScript off.

## Not done

- Screen reader, 200% zoom, light theme (owner question 11).
- `downloads.html` as the single release file is not wired in; release links are in `index.html`.
- Footer legal, privacy and support links (owner question 4).
