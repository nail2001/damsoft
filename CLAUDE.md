# DAMSoft brand and website

DAMSoft makes games and apps. It presents itself as a brand only: no personal name anywhere.
Games: Odd Blocks Reborn (../oddblocksreborn), Powder Monkey (../powdermonkey), Space Magpie (../spacemagpie) and
Another School Day (../anotherschoolday).
Apps: Roll or Spin (../rollorspin).

## What is here
- `src/` - brand images as SVG in HTML pages (icon, Play header, itch.io background and banner) and `style.css`.
- `render.ps1` - renders `src/` into `play/` and `itch/` with headless Edge (Windows only, uses the Bahnschrift font).
- `play/` - Google Play developer page: rendered images and `developer-page.md` (texts entered by hand).
- `itch/` - itch.io profile: rendered images and `profile-page.md`.
- `web/` - rendered images for the games' web versions: `loading-logo.png`, shown while a game loads (each game keeps
  a copy as `web/damsoft-logo.png`: copy it again when it changes).
- `docs/` - the website, served by GitHub Pages from this folder. The home page has a simple card for each game
  (icon and name, which open the game's page; version, which opens its history; talk balloon; after a line, a play
  button that opens a new tab); each game's own page is `docs/<game>/index.html` (full
  description, screenshots, stores, privacy), with its privacy policy in `docs/<game>/privacy/`.
  `docs/about/` tells what the brand is and believes in; the home page links it at the bottom.

## Brand style (use it in every game and page)
- Abyss blue gradient `#14254F` (top) to `#03060D` (bottom).
- Off-white `#F4F7FF` for the mark and the name; soft blue `#9FB4E0` for secondary text and outlines.
- One accent, teal `#2DE1C2`, used sparingly.
- Bahnschrift: SemiBold for the name, Regular with wide letter spacing for small-caps lines.

## Website rules
- The site is public at https://nail2001.github.io/damsoft/: pushing `master` updates it. Push only when the user says so.
- Every page holds all three languages: English, Spanish and Catalan. `lang.js` picks the browser's language or the
  one in the link (`?lang=es`); Catalan falls back to Spanish on a page without it. Add new text in all three.
  The language buttons show flags (`docs/assets/flags/`, set in `style.css`); their names stay in the page for screen readers.
- Keep `docs/google0c0b8105a28638be.html`: Google uses it to check who owns the site.
- Powder Monkey on Google Play (`com.damsoft.seabattle`): keep the grey "Coming soon" button until the app is in
  DAMSoft's developer account, even if it is already public; then the official badge takes its place.
  The same goes for Space Magpie (`com.damsoft.spacemagpie`).
- Game icons in `docs/assets/` are copies of each game's 512 px store icon: copy them again when an icon changes.
- `docs/<game>/play/` is the game's web version, a copy of the game's `web/build/web-dist` (`gradlew :web:webDist` in
  the game's repo): replace the whole folder with each new version, the same build that goes to itch.io. The Play
  buttons open it in the page's language (`lang.js` adds `?lang=` to every link with `data-go`).
- Another School Day (../anotherschoolday): its icon is a copy of the game's `android/ic_launcher-web.png`. Its app on Google Play is also in
  the older account: keep its grey "Coming soon" button until it is in DAMSoft's.
- Roll or Spin (../rollorspin) is an app: its texts say "use", not "play". Its icon is a copy of `icon/icon-512.png`, its `play/` folder of
  `shared/build/web-dist` (`gradlew :shared:webDist`), and its `screens/` come from `store/pictures/<language>/wide-1` to `4`. It is out in the Microsoft Store,
  the Snap Store and itch.io; Google Play says "Coming soon" until it is in DAMSoft's account.
- The play button is a glass bubble without words on the cards (their text is `.unseen`, for screen readers). Its picture
  `docs/assets/play-bubble.webp` comes from `src/play-bubble.png`, made with Qwen-Image-2512 and its Lightning 4-step LoRA
  (seed 7101, on black, the black made transparent by its brightness); the movement is CSS.
- A game that isn't out yet can have a card and page marked as a pre-release, with a note (`.early`) in place of the stores.
- Maximum Complexity (../maximumcomplexity) has an alpha in `docs/maximumcomplexity/`, for a few people: nothing on the site links to it, its pages say `noindex`, and it isn't in the lists of
  games, until the user says that it is public. With each alpha: its number and texts, `versions/`, and its screenshots (`screens/`, from the game's driver, the same school in the three languages) when what they show has changed.
- `docs/<game>/versions/` is the game's version history: with each new version, add it on top with its date and what changes for
  the player, in the three languages, short and without technical details.
- Each game's card and page show its newest published version in small grey letters after its name (`.version`, in the three languages): change both when
  its `play/` folder gets a new version.
- Every time a new version of a game is published, go over the texts of its page too, in the three languages: what it says that one can do, what is still missing, and what is new.
- What a page has to warn of, such as that a game isn't for children, goes in a reddish frame (`.notice`).
- The home page has two sections: "New releases" (for about four weeks after a game's 1.0, newest on top) and "Latest
  updates" (the rest, by the date of their last published version, most recent first). Check both each time a game
  gets a new version.
- A game's page has its store description (`store/microsoft/<language>/description.txt` in the game's repo, without what
  is only about the Windows window) and its first four store screenshots, as `docs/<game>/screens/<language>-<n>.webp`
  (1280x720): update them when they change in the stores.
- A game's page has two columns: on the left, icon, name, play button with the "Stores" frame beside it, description, feedback frame and
  privacy; on the right, a panel with the small screenshots, which `docs/shots.js` opens big. On a phone the panel is a row under the stores.
- The line about Google's trademarks goes only on the pages that show or name Google Play's button: the games' own pages.
- Each game's page has a feedback box (comment, feature request or bug; `#feedback` opens the page at it, for the games' own buttons), and so has its card on the home page, under a talk balloon (`#tell` in
  `docs/index.html`: keep its texts like the other pages'); its messages go to a Google Sheet of DAMSoft's account: `feedback/README.md`.
  A new game needs its name in `GAMES` in `feedback/Code.gs` and the paragraph about messages in its privacy policy.
- When a game comes out on a new store, update the "Stores" frame of the game's page (official store badges in two columns with a line
  between: Google Play over Microsoft Store, then Snap Store over itch.io; a grey "Coming soon" button until the game
  is public there) and that game's privacy policy so it covers the new version.

## Working style
- Branch per change (`feature/<name>`, `fix/<name>`), merged into `master` with a message summarising it.
- Commit messages are plain sentences about what changed for the visitor, e.g.
  "Home page: Powder Monkey in the Snap Store, Odd Blocks coming soon to it".
