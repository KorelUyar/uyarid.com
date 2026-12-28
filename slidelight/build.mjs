// node slidelight/build.mjs <out> [version]: fills page.html in both languages (English at /, German at /de/). Name, version, size and download address live only in config.json.
//   PREVIEW=1  builds although there is no download address yet.   --check  asks whether the download answers and has the size config.json says.
import fs from "node:fs"; import path from "node:path"; import words from "./words.mjs";
const here = path.dirname(new URL(import.meta.url).pathname), read = f => fs.readFileSync(path.join(here, f), "utf8"), conf = JSON.parse(read("config.json"));
if (process.argv[2] === "--check") {
  if (!conf.download) { console.error("config.json has no download address."); process.exit(1); }
  const r = await fetch(conf.download, { method: "HEAD" }), mb = (r.headers.get("content-length") / 1e6).toFixed(1) + " MB";
  console.log(r.status, conf.download, mb); if (!r.ok || mb !== conf.size) { console.error(`config.json says ${conf.size || "nothing"}.`); process.exit(1); } process.exit(0);
}
const out = process.argv[2], v = process.argv[3] ?? Date.now().toString(36);
if (!out) { console.error("usage: node build.mjs <out> [version] | --check"); process.exit(1); }
if (!conf.download && !process.env.PREVIEW) { console.error(conf.name + ": config.json has no download address, so there is no page to publish."); process.exit(1); }
for (const [n, lang] of ["en", "de"].entries()) {
  const root = n ? "../" : "", dir = n ? path.join(out, lang) : out, plain = s => s.replace(/<[^>]+>/g, "").replaceAll('"', "&quot;");
  const t = k => { const x = words[k]?.[n]; if (!x) throw new Error(`words.mjs: ${k} has no ${lang}`); return x; };
  const fill = { ...conf, lang, root, v, download: conf.download || "#no-download-yet", icons: read("icons.svg").trim(), toEnglish: n ? "../" : "./", toGerman: n ? "./" : "de/", otherHref: n ? "../" : "de/", otherLang: n ? "en" : "de", otherName: n ? "English" : "Deutsch" };
  // A picture of the real window, by day and by night. A film lies over it as soon as it is there for both.
  const still = (_, k) => { const f = `${root}img/${k}-${lang}`; return `<picture><source media="(prefers-color-scheme: dark)" srcset="${f}-dark.webp?v={{v}}"><img src="${f}-light.webp?v={{v}}" width="820" height="700" alt="${plain(t(k + "Alt"))}" loading="lazy" decoding="async"></picture>`; };
  const film = (_, k) => `<div class="film"${["light", "dark"].every(d => fs.existsSync(path.join(here, "img", `${k}-${lang}-${d}.mp4`))) ? ` data-film="${root}img/${k}-${lang}"` : ""}>${still(_, k)}</div>`;
  let html = read("page.html").replace(/\{\{film\.(\w+)\}\}/g, film).replace(/\{\{still\.(\w+)\}\}/g, still).replace(/\{\{icon\.(\d+)\}\}/g, (_, s) => `<img src="${root}icon.png?v={{v}}" width="${s}" height="${s}" alt="">`)
    .replace(/(="[^"]*)\{\{t\.(\w+)\}\}/g, (_, a, k) => a + plain(t(k))).replace(/\{\{t\.(\w+)\}\}/g, (_, k) => t(k));
  for (const [k, x] of Object.entries(fill)) html = html.replaceAll(`{{${k}}}`, x);
  const left = html.match(/\{\{[^}]*\}\}/); if (left) throw new Error("not filled: " + left[0]);
  fs.mkdirSync(dir, { recursive: true }); fs.writeFileSync(path.join(dir, "index.html"), html.replace(/[ \t]*<!--[\s\S]*?-->\n?/g, ""));
}
for (const f of ["style.css", "app.js", "onest.woff2", "onest-OFL.txt", "icon.png"]) fs.copyFileSync(path.join(here, f), path.join(out, f));
fs.cpSync(path.join(here, "img"), path.join(out, "img"), { recursive: true });
