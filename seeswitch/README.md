# seeswitch/: the page of SeeSwitch

`PREVIEW=1 node seeswitch/build.mjs <out> [version]` writes the page to `<out>` (English) and `<out>/de/` (German). `scripts/build-site.mjs` runs it into `_site/seeswitch/`.

- **Going live:** put the address of the DMG and its size into `config.json` (`download`, `size`, `version`), then `node seeswitch/build.mjs --check`: it asks whether the file answers and has that size. While `download` is empty, `build-site.mjs` leaves out the page and the card on the home page, so no button can lead to a 404. `PREVIEW=1 node scripts/build-site.mjs <out>` shows both.
- `words.mjs`: every sentence in both languages. A missing one stops the build. `TO BE CONFIRMED` marks the measured numbers.
- `page.html`, `style.css`, `app.js`: markup, look, and the desktop you can try. No inline styles or scripts (Content-Security-Policy as on the front page).
- `icon.png`, `icon-dark.png` (256 px): the icon stands nowhere else on the page. The front page has its own copy, `assets/home/seeswitch.png` (512 px).
- **The desktop in the hero is drawn**, after the app's own measures (`Look.swift`, `Layout.swift`). Everything else in `img/` is the real interface with invented windows, made with the app's `lookbook` tool: `<still>-light/-dark.webp`, `s-…` for phones, `w-…` the invented windows alone, `i-…` app icons. A new look of the app means new stills.
- **Films:** `film.sh <folder>` makes them from the recordings (`<name>-light.mov`, `<name>-dark.mov`) into `film/`, as mp4 (H.264) and as `.av1.mp4`, which is smaller. The names are in `FILMS` in `build.mjs`; `<!-- RECORDING: … -->` in `page.html` says what each one shows. A film appears on the page as soon as it is there by day and by night. Until then, and with Reduce Motion or Save-Data, the still stands there alone. The recordings themselves stay out of the repository.
- Photos: Unsplash License, credited in the footer (the same ones as on the Rewarp page).
- `noindex`, like the Rewarp page.
