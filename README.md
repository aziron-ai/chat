# Aziron website

The public page for Aziron: plain HTML, CSS and a little JavaScript, served by GitHub Pages under `/chat/`. No framework and no build step.

- `index.html`: the whole page.
- `assets/`: the Aziron mark (SVG) and the Inter font with its licence.
- `design-notes/`: design history, rules and facts. Start with `design-notes/design/SITE.md` and `design-notes/HANDOUT.md`.

Preview locally:

```sh
python3 -m http.server 8000
```

then open http://localhost:8000/.

Release links point to `https://github.com/aziron-ai/aziron/releases/download/v0.2.10/`. To release a new version, update the version number and the five file names in `index.html`.
