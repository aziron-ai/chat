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

The page always offers the newest public release of Aziron. When it loads, it asks GitHub for that release and fills in the version, the file names and the links, so a new release needs no change here. The release written in `index.html` is what the page shows if GitHub does not answer or JavaScript is off. Move it forward when a release is published: replace its version number everywhere in `index.html`.
