# suffix/: the page of Suffix (working name)

`node suffix/build.mjs <out> [version]` fills `page.html` from `config.json` and writes the page to `<out>`; `scripts/build-site.mjs` runs it into `_site/suffix/`. The app's name, version, size and download link live only in `config.json`.

- `page.html`: the content. `{{name}}` and the other config keys, `{{i.<icon>}}` from `icons.json`, `{{wall}}` (the drawn wallpaper, `wall.svg`) and `{{wave}}` (the lecture's sound, `peaks.json`).
- `style.css`, `app.js`: look and motion. No inline styles or scripts: the page has the same Content-Security-Policy as the front page.
- Every size on the page was measured with the app's engine (`suffix-cli convert`) on the files shown. Change a number only with a new measurement.
- Photos: Unsplash License, credited in the footer.
- Not linked from the front page yet, and `noindex`: it goes public only on Korel's go.
