# DAMSoft brand and website

DAMSoft makes games and apps. It presents itself as a brand only: no personal name anywhere.
Games: Odd Blocks Reborn (../oddblocksreborn), Powder Monkey (../powdermonkey), Space Magpie (../spacemagpie) and
Another School Day (../anotherschoolday).

## What is here
- `src/` - brand images as SVG in HTML pages (icon, Play header, itch.io background and banner) and `style.css`.
- `render.ps1` - renders `src/` into `play/` and `itch/` with headless Edge (Windows only, uses the Bahnschrift font).
- `play/` - Google Play developer page: rendered images and `developer-page.md` (texts entered by hand).
- `itch/` - itch.io profile: rendered images and `profile-page.md`.
- `web/` - rendered images for the games' web versions: `loading-logo.png`, shown while a game loads (each game keeps
  a copy as `web/damsoft-logo.png`: copy it again when it changes).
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
- Powder Monkey on Google Play (`com.damsoft.seabattle`): keep the grey "Coming soon" button until the app is in
  DAMSoft's developer account, even if it is already public; then the official badge takes its place.
  The same goes for Space Magpie (`com.damsoft.spacemagpie`).
- Game icons in `docs/assets/` are copies of each game's 512 px store icon: copy them again when an icon changes.
- `docs/<game>/play/` is the game's web version, a copy of the game's `web/build/web-dist` (`gradlew :web:webDist` in
  the game's repo): replace the whole folder with each new version, the same build that goes to itch.io. The home
  page's "Play in your browser" button opens it in the page's language (`lang.js` adds `?lang=`).
- Another School Day (../anotherschoolday): its icon is a copy of the game's `android/ic_launcher-web.png`. Its app on Google Play is also in
  the older account: keep its grey "Coming soon" button until it is in DAMSoft's.
- A game that isn't out yet can have a card marked as a pre-release, with a note (`.early`) in place of the stores.
- Each game's card shows its newest published version in small grey letters after its name (`.version`, in the three languages): change it when
  its `play/` folder gets a new version.
- Order of the games on the home page: new releases first (the ones tagged "New", for about four weeks after their
  1.0, newest on top), then the rest by the date of their last published version, most recent first. Check the order
  and the "New" tags each time a game gets a new version.
- When a game comes out on a new store, update the home page (official store badges in two columns with a line
  between: Google Play over Microsoft Store, then Snap Store over itch.io; a grey "Coming soon" button until the game
  is public there) and that game's privacy policy so it covers the new version.

## Working style
- Branch per change (`feature/<name>`, `fix/<name>`), merged into `master` with a message summarising it.
- Commit messages are plain sentences about what changed for the visitor, e.g.
  "Home page: Powder Monkey in the Snap Store, Odd Blocks coming soon to it".
