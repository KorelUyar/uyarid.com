// Puts the site together the way it goes online.
//
//   node scripts/build-site.mjs _site [version]
//
// Copies the page and its files into the folder and writes the lists
// (shelf, apps, repositories) from data.json straight into index.html, using the
// same render.js the browser uses. The page is then complete before a script
// has run. `version` (the commit, on GitHub) is put into the addresses of the
// stylesheet and scripts, so nobody gets an old copy from a cache.

import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";
import { execFileSync } from "node:child_process";

const [out, version = "dev"] = process.argv.slice(2);
if (!out) {
  console.error("usage: build-site.mjs <folder> [version]");
  process.exit(1);
}
const root = path.resolve(path.dirname(new URL(import.meta.url).pathname), "..");
const read = (name) => fs.readFileSync(path.join(root, name), "utf8");

// render.js is a plain browser script: run it in a room of its own and take the two functions out.
const room = vm.createContext({ Intl, Date });
vm.runInContext(read("render.js"), room, { filename: "render.js" });
const { renderLists, fingerprint } = room;

const data = JSON.parse(read("data.json"));
// "other" asks for no system in particular: the downloads come in their usual
// order, which is also what a visitor on a Mac gets.
const lists = renderLists(data, "other");

const fill = (html, id, marker, content) => {
  const empty = `id="${id}"><!--${marker}--></`;
  if (!html.includes(empty)) throw new Error(`index.html: no place for the ${marker}`);
  return html.replace(empty, `id="${id}" data-print="${fingerprint(content)}">${content}</`);
};

let page = read("index.html");
// The home page since 2026-12-18 carries its own list (home.js) and has no places to fill;
// the fills stay for a page that still has them.
if (page.includes('id="shelf"')) page = fill(page, "shelf", "shelf", lists.shelf);
if (page.includes('id="app-list"')) page = fill(page, "app-list", "apps", lists.apps);
if (page.includes('id="repo-list"')) page = fill(page, "repo-list", "repositories", lists.repos);
page = page.replaceAll("__V__", version);

// Nothing is cleared first: the folder is given from outside, and a script that
// empties whatever it is pointed at is one typo away from a bad day.
fs.mkdirSync(out, { recursive: true });
fs.writeFileSync(path.join(out, "index.html"), page);
for (const name of ["home.css", "home-boot.js", "style.css", "boot.js", "render.js", "app.js", "data.json"]) fs.copyFileSync(path.join(root, name), path.join(out, name));
fs.cpSync(path.join(root, "assets"), path.join(out, "assets"), { recursive: true });

// The Rewarp page has its own folder and fills itself in (its name lives in rewarp/config.json).
execFileSync(process.execPath, [path.join(root, "rewarp/build.mjs"), path.join(out, "rewarp"), version], { stdio: "inherit" });

// SeeSwitch and Slidelight the same way (name, version and address live in <folder>/config.json), in English and German.
// Without a download address an app stays out completely, page and card, so that no button leads nowhere. PREVIEW=1 shows all.
let home = read("home.js"), named = "Rewarp, ";
for (const [folder, place] of [["seeswitch", "SEESWITCH"], ["slidelight", "SLIDELIGHT"]]) {
  const conf = JSON.parse(read(`${folder}/config.json`)), download = conf.download || (process.env.PREVIEW ? "#no-download-yet" : "");
  const empty = `const ${place} = { version: '', size: '', download: '' };`;
  if (!home.includes(empty)) throw new Error(`home.js: no place for ${conf.name}`);
  home = home.replace(empty, `const ${place} = ${JSON.stringify({ version: conf.version, size: conf.size, download })};`);
  if (!download) { console.warn(`${conf.name} left out: ${folder}/config.json has no download address yet.`); continue; }
  execFileSync(process.execPath, [path.join(root, `${folder}/build.mjs`), path.join(out, folder), version], { stdio: "inherit" });
  named += `${conf.name}, `;
}
fs.writeFileSync(path.join(out, "home.js"), home);
fs.writeFileSync(path.join(out, "index.html"), page.replace("Rewarp, Roomy, ", `${named}Roomy, `));

console.log(`${out}: ${data.repos.length} repositories, index.html ${Math.round(page.length / 1024)} KB`);
