// node build.mjs <out>: fills page.html from config.json (the name lives only there) and puts the folder together.
import fs from "node:fs"; import path from "node:path";
const here = path.dirname(new URL(import.meta.url).pathname), out = process.argv[2], v = process.argv[3] ?? Date.now().toString(36);
if (!out) { console.error("usage: node build.mjs <out> [version]"); process.exit(1); }
// DOCS=1 adds the Documents beat (draft until the app keeps pictures and tables; then set "docs": true in config.json).
const read = f => fs.readFileSync(path.join(here, f), "utf8"), conf = JSON.parse(read("config.json"));
const rough = read("icons.json"), icons = JSON.parse(rough);
const svg = d => `<svg viewBox="0 0 24 24" aria-hidden="true">${d}</svg>`;
const peaks = JSON.parse(read("peaks.json"));
const wave = `<svg viewBox="0 0 ${peaks.length * 8} 200" role="img" aria-label="Sound wave of a lecture" preserveAspectRatio="none">` + peaks.map((p, i) => { const h = Math.max(6, p * 1.7); return `<rect x="${i * 8 + 1.5}" y="${(100 - h / 2).toFixed(1)}" width="5" height="${h.toFixed(1)}" rx="2.5"/>`; }).join("") + "</svg>";
let n = 0, k = 0;
// The app's menu bar mark; every copy gets its own mask id.
const mark = () => { k++; return read("mark.svg").trim().replace("<svg ", `<svg class="sy" width="18" height="18" `).replace('id="k"', `id="mk${k}"`).replace("url(#k)", `url(#mk${k})`); };
const wall = () => { n++; return read("wall.svg").replace(/ID/g, "w" + n); };
const real = conf.docs === true, docs = process.env.DOCS === "1" || real; delete conf.docs;
const pick = s => s.replace(/\{\{#docs\}\}([\s\S]*?)\{\{\/docs\}\}/g, docs ? "$1" : "").replace(/\{\{\^docs\}\}([\s\S]*?)\{\{\/docs\}\}/g, docs ? "" : "$1");
let html = pick(read("page.html")).replace(/\{\{wall\}\}/g, wall).replace("{{wave}}", wave).replace(/\{\{mark\}\}/g, mark).replaceAll("{{status}}", read("status.svg").trim()).replace(/\{\{i\.(\w+)\}\}/g, (_, k) => { if (!icons[k]) throw new Error("icon " + k); return svg(icons[k]); }).replaceAll("{{v}}", v);
for (const [k, x] of Object.entries(conf)) html = html.replaceAll(`{{${k}}}`, x);
if (docs && !real) html = html.replace("<div class=\"pvp\">", "<div class=\"pvp\"><strong class=\"fake\">Placeholder, not made by the app</strong>");
const left = html.match(/\{\{[^}]*\}\}/); if (left) throw new Error("not filled: " + left[0]);
fs.mkdirSync(out, { recursive: true });
fs.writeFileSync(path.join(out, "index.html"), html);
for (const f of ["style.css", "app.js", "figtree.woff2", "icon.png"]) fs.copyFileSync(path.join(here, f), path.join(out, f));
fs.cpSync(path.join(here, "img"), path.join(out, "img"), { recursive: true });
if (docs) fs.cpSync(path.join(here, "docs"), path.join(out, "img"), { recursive: true });
console.log(out, Math.round(html.length / 1024) + " KB");
