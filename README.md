# DAMSoft brand

The look shared by all DAMSoft games and apps, starting with the Google Play developer page.

- `src/` – the images as SVG in HTML pages: `icon.html` (the D mark with its block), `header.html` (the developer
  page header), `itch-background.html` and `itch-banner.html` (the itch.io profile), and `style.css`.
- `play/` – the rendered images and the texts to enter on the developer page (`developer-page.md`).
- `itch/` – the same for the itch.io profile (`profile-page.md`).
- `render.ps1` – renders `src/` into `play/` and `itch/` with headless Edge (Windows: it uses Edge and the Bahnschrift font that
  comes with Windows, which is not copied here).

## Style

- Abyss blue gradient, `#14254F` at the top to `#03060D` at the bottom.
- Off-white `#F4F7FF` for the mark and the name, soft blue `#9FB4E0` for secondary text and outlines.
- One accent, the block's teal `#2DE1C2`, used sparingly.
- Bahnschrift: SemiBold for the name, Regular with wide letter spacing for small caps lines.

## Website

`docs/` is the DAMSoft website, served by GitHub Pages from that folder: a home page with every game and app, and each
game's own pages (`docs/<game>/privacy/` for its privacy policy). One page holds all its languages (English, Spanish and Catalan); `lang.js` shows the
one chosen, the browser's, or the one in the link (`?lang=es`), falling back from Catalan to Spanish on a page without it. Game icons in `docs/assets/` are copies of each
game's 512 px store icon: copy them again when a game's icon changes.
