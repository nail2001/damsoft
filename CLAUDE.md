# DAMSoft brand and website

DAMSoft makes games and apps. It presents itself as a brand only: no personal name anywhere.
Games: Odd Blocks Reborn (../oddblocksreborn) and Powder Monkey (../powdermonkey).

## What is here
- `src/` - brand images as SVG in HTML pages (icon, Play header, itch.io background and banner) and `style.css`.
- `render.ps1` - renders `src/` into `play/` and `itch/` with headless Edge (Windows only, uses the Bahnschrift font).
- `play/` - Google Play developer page: rendered images and `developer-page.md` (texts entered by hand).
- `itch/` - itch.io profile: rendered images and `profile-page.md`.
- `docs/` - the website, served by GitHub Pages from this folder. Home page with every game and app, and each game's
  pages under `docs/<game>/` (privacy policy in `docs/<game>/privacy/`).

## Brand style (use it in every game and page)
- Abyss blue gradient `#14254F` (top) to `#03060D` (bottom).
- Off-white `#F4F7FF` for the mark and the name; soft blue `#9FB4E0` for secondary text and outlines.
- One accent, teal `#2DE1C2`, used sparingly.
- Bahnschrift: SemiBold for the name, Regular with wide letter spacing for small-caps lines.

## Website rules
- The site is public at https://nail2001.github.io/damsoft/: pushing `master` updates it. Push only when the user says so.
- Every page holds all three languages: English, Spanish and Catalan. `lang.js` picks the browser's language or the
  one in the link (`?lang=es`); Catalan falls back to Spanish on a page without it. Add new text in all three.
- Keep `docs/google0c0b8105a28638be.html`: Google uses it to check who owns the site.
- Powder Monkey's testers page (`docs/powdermonkey/testers/`) goes away when the game is public on Google Play, and the
  official badge takes the place of the home page's "Coming soon to Google Play / Join as a tester!" button.
- Game icons in `docs/assets/` are copies of each game's 512 px store icon: copy them again when an icon changes.
- When a game comes out on a new store, update the home page (official store badges in two columns with a line
  between: Google Play over Microsoft Store, then Snap Store over itch.io; a grey "Coming soon" button until the game
  is public there) and that game's privacy policy so it covers the new version.

## Working style
- Branch per change (`feature/<name>`, `fix/<name>`), merged into `master` with a message summarising it.
- Commit messages are plain sentences about what changed for the visitor, e.g.
  "Home page: Powder Monkey in the Snap Store, Odd Blocks coming soon to it".
