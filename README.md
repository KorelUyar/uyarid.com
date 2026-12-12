# uyarid.com

The public front page of [uyarid.com](https://uyarid.com): the apps of
[KorelUyar](https://github.com/KorelUyar) with their downloads and pictures, and every public
repository below.

Plain HTML, CSS and JavaScript. No dependencies.

**How it gets online:** a push to `main` publishes the page with GitHub Pages
(`.github/workflows/deploy.yml`, also every six hours for fresh data). uyarid.com is served from
that Pages site through a caching proxy, so a change is live about ten minutes after the push.

**What it loads:** only its own files and the public GitHub API. The font is served from
`assets/fonts/`, there are no trackers and no third-party scripts, and a Content-Security-Policy in
`index.html` enforces that.

- `index.html`, `style.css` — the page and its look.
- `boot.js` — one line that runs before the first paint and tells the stylesheet that scripts
  work (only then may an app's pictures start out of sight, to arrive when scrolled to).
- `render.js` — what the page says: turns the data into the HTML of the shelf, the apps and the
  repository list. No document, no window, so it runs in the browser and in Node alike.
- `app.js` — what the page does: runs the pictures of each app, and redraws a list when fresh
  data says something else than what is there.
- `data.json` — snapshot of repositories and latest releases, written by `scripts/build-data.mjs`.
- `scripts/build-site.mjs` — puts the site together the way it goes online: it writes the lists
  into `index.html` with `render.js`. The page is complete before any script has run, and for
  readers without one.
- `assets/` — the pictures of each app (`assets/<app>/`) and the fonts. The characters are SVG
  symbols at the top of `index.html`.

A new repository shows up by itself. A repository with a GitHub Release that has files attached
gets a colour block with its downloads. An entry in `APPS` in `render.js` gives it a sentence,
install notes and its pictures; its colour goes into `style.css` (`[data-app="…"]`) and its
character into `index.html` (`<symbol id="c-…">`, listed in `CHARACTERS`). Without them it gets a
dark block and its first letter.

## The design

A download page in the language of family.co, with Cosmos's real pictures and mymind's calm small
type: a white ground, one container width, Plus Jakarta Sans for headings and buttons, Nunito Sans
for text.

1. **The first screen**: «Five apps. Free and open source.», one sentence, a black and a soft-grey
   pill, and a row of characters. Each character is drawn from its app's icon and stands on a disc
   in the app's colour; a tap jumps to its block.
2. **One colour block per app**, all in the same form: the character on a white disc and the name,
   the sentence, white download pills per system (with the file size), version, date,
   requirements and licence in one sentence, «Source on GitHub», «All versions» and «How to
   install». Below, what the app does, line by line, next to the picture of the chosen line.
3. **Open source**: every public repository on the white ground, newest first, each with a
   sentence about it.

Colours: Roomy `#3D8BFF` and Aced `#FF6A1F` with ink text, Blanko `#1A2B7A`, Stapel `#1E7F55` and
Tailbolt `#6E45E2` with white text (all WCAG AA). One orange, `#FF4F21`, for focus rings and the
underline on hover. The pictures sit on a white panel inside their block.

**Motion** springs in and then rests:

- the opening: the headline lines rise, the lede and pills fade in, the characters pop onto their
  discs, once;
- a colour block arriving the first time it is scrolled to: its character pops onto its disc and
  the picture panel rises;
- the picture changing with the list: a calm crossfade, and the sentence under the chosen line
  opens. It goes through the pictures once by itself, six seconds each (a line fills under the
  chosen name), then rests. Choosing a line or the pause button stops it.

Besides that, a character hops when hovered or tapped and a pill gives under the finger.

**Not here, on purpose:** shadows, gradients and glows, animated backgrounds, anything that follows
the pointer, anything tied to the scroll position, endless loops, tilted screenshots, all-caps
labels. With "reduce motion" the page stands still, and without scripts it is complete: every line
shows what it does, and nothing starts hidden unless `boot.js` and `app.js` are running.

## Pictures

A slide of an app is one picture or two side by side (`shots` in `APPS`), as `<name>-light.webp`.
(The page is light only; the `-dark` pictures of the earlier design are in the git history.)

- Roomy: made with Roomy's own `scripts/shots.mjs` (sample data), once in light and once with
  `--dark`, resized to 2000 px (`sips -Z 2000`) and trimmed (`--trim`), which also centres the
  window in its picture.
- Tailbolt: made with its snapshot tool at three times the size and without the backdrop:
  `TAILBOLT_DEMO=1 TAILBOLT_SNAPSHOT_SCALE=3 TAILBOLT_SNAPSHOT_BACKDROP=clear Tailbolt --snapshot <dir> <files…>`
- `scripts/webp.cjs` converts them (`--trim` for panels without a backdrop, `--pad-height` so two
  pictures of different height share one scale, `--crop-height` and `--round` for the menu).
- Raise `ASSETS` in `render.js` whenever a picture is replaced, or visitors keep the old one.

## Working on it

```sh
node scripts/build-data.mjs > data.json     # refresh the snapshot
python3 -m http.server 4180                 # quick preview at http://localhost:4180 (lists drawn by script)
node scripts/build-site.mjs /tmp/site       # the site as it goes online; serve that folder to check it
```

Two optional helpers need [Playwright](https://playwright.dev) (not a dependency of the site):
`scripts/shots.cjs` takes screenshots of the whole page (`--dark`, `--mobile`, `--webkit`,
`--reduce`, `--url https://uyarid.com/` for the live page) and `scripts/webp.cjs` converts
pictures.
