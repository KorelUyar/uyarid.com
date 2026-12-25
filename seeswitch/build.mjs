// node seeswitch/build.mjs <out> [version]: fills page.html in both languages and puts the folder together (English at /, German at /de/).
// Name, version, size and download address live only in config.json; the words in words.mjs.
//   PREVIEW=1  builds although there is no download address yet (the button then leads to #no-download-yet).
//   node seeswitch/build.mjs --check  asks whether the download answers and has the size that config.json says.
import fs from "node:fs"; import path from "node:path"; import words from "./words.mjs";
const here = path.dirname(new URL(import.meta.url).pathname), read = f => fs.readFileSync(path.join(here, f), "utf8"), conf = JSON.parse(read("config.json"));

if (process.argv[2] === "--check") {
  if (!conf.download) { console.error("config.json has no download address."); process.exit(1); }
  const r = await fetch(conf.download, { method: "HEAD" }), mb = (r.headers.get("content-length") / 1e6).toFixed(1) + " MB";
  console.log(r.status, conf.download, mb);
  if (!r.ok) { console.error("The download does not answer."); process.exit(1); }
  if (mb !== conf.size) { console.error(`config.json says ${conf.size || "nothing"}, the file has ${mb}.`); process.exit(1); }
  process.exit(0);
}

const out = process.argv[2], v = process.argv[3] ?? Date.now().toString(36);
if (!out) { console.error("usage: node build.mjs <out> [version] | --check"); process.exit(1); }
if (!conf.download && !process.env.PREVIEW) { console.error("SeeSwitch: config.json has no download address, so there is no page to publish. PREVIEW=1 builds it anyway."); process.exit(1); }
if (!conf.download) console.warn("SeeSwitch: PREVIEW, the download button leads nowhere yet.");

// A still of the real interface: a wide one, one for phones, each by day and by night. Sizes in points.
const STILLS = { none: [1512, 982, "pNoneAlt", 1], thumbs: [1512, 982, "pThumbsAlt", 1], full: [1512, 982, "pFullAlt", 1], desktops: [1176, 348, "deskAlt", 1], search: [600, 470, "findAlt"], deeds: [600, 470, "deedAlt"], private: [600, 470, "privateAlt"] };

// The films over these stills, made by film.sh. One counts only when it is there by day and by night, and always as mp4 (H.264), which every browser plays.
// Until then the markup is the still alone, and nothing asks for a file that isn't there.
const FILMS = { none: "previews-none", thumbs: "previews-thumbnails", full: "previews-full", search: "search", deeds: "close" }, MODES = ["light", "dark"];
const formats = f => { const has = ["av1.mp4", "mp4"].filter(x => MODES.every(d => fs.existsSync(path.join(here, "film", `${f}-${d}.${x}`)))); return has.includes("mp4") ? has : []; };

for (const [n, lang] of ["en", "de"].entries()) {
  const root = n ? "../" : "", dir = n ? path.join(out, lang) : out;
  const t = k => { const x = words[k]?.[n]; if (!x) throw new Error(`words.mjs: ${k} has no ${lang}`); return x; };
  const plain = s => s.replace(/<[^>]+>/g, "").replaceAll('"', "&quot;");
  const still = (_, k) => {
    const [w, h, alt, phone] = STILLS[k], src = (s, d) => `${root}img/${s}${k}-${d}.webp?v={{v}}`;
    return `<picture>${phone ? `<source media="(max-width: 620px) and (prefers-color-scheme: dark)" srcset="${src("s-", "dark")}"><source media="(max-width: 620px)" srcset="${src("s-", "light")}">` : ""}`
      + `<source media="(prefers-color-scheme: dark)" srcset="${src("", "dark")}"><img src="${src("", "light")}" width="${w}" height="${h}" alt="${plain(t(alt))}" loading="lazy" decoding="async"></picture>`;
  };
  const film = (_, k) => { const f = FILMS[k], can = formats(f); return can.length ? `<div class="film" data-film="${root}film/${f}" data-formats="${can.join(" ")}">${still(_, k)}</div>` : still(_, k); };
  // The icon stands in icon.png and icon-dark.png only (256 px): a new icon is two new files.
  const icon = (_, s) => `<picture><source media="(prefers-color-scheme: dark)" srcset="${root}icon-dark.png?v={{v}}"><img src="${root}icon.png?v={{v}}" width="${s}" height="${s}" alt=""></picture>`;
  const fill = { ...conf, lang, root, v, download: conf.download || "#no-download-yet", status: read("status.svg").trim(), menus: t("menus").split(",").map(x => `<span>${x}</span>`).join(""),
    toEnglish: n ? "../" : "./", toGerman: n ? "./" : "de/", otherHref: n ? "../" : "de/", otherLang: n ? "en" : "de", otherName: n ? "English" : "Deutsch" };
  let html = read("page.html").replace(/\{\{film\.(\w+)\}\}/g, film).replace(/\{\{still\.(\w+)\}\}/g, still).replace(/\{\{icon\.(\d+)\}\}/g, icon)
    .replace(/(="[^"]*)\{\{t\.(\w+)\}\}/g, (_, a, k) => a + plain(t(k))).replace(/\{\{t\.(\w+)\}\}/g, (_, k) => t(k));
  for (const [k, x] of Object.entries(fill)) html = html.replaceAll(`{{${k}}}`, x);
  const left = html.match(/\{\{[^}]*\}\}/); if (left) throw new Error("not filled: " + left[0]);
  html = html.replace(/[ \t]*<!--[\s\S]*?-->\n?/g, "");   // notes to ourselves stay here
  fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(path.join(dir, "index.html"), html);
  console.log(`${dir} ${Math.round(html.length / 1024)} KB`);
}
for (const f of ["style.css", "app.js", "figtree.woff2", "icon.png", "icon-dark.png"]) fs.copyFileSync(path.join(here, f), path.join(out, f));
fs.cpSync(path.join(here, "img"), path.join(out, "img"), { recursive: true });
const ready = Object.values(FILMS).filter(f => formats(f).length);
if (ready.length) fs.mkdirSync(path.join(out, "film"), { recursive: true });
for (const f of ready) for (const x of formats(f)) for (const d of MODES) fs.copyFileSync(path.join(here, "film", `${f}-${d}.${x}`), path.join(out, "film", `${f}-${d}.${x}`));
console.log(`SeeSwitch films: ${ready.join(", ") || "none yet, the stills stand there"}`);
