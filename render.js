// uyarid.com — what the page says. Data in, HTML out: no document, no window.
//
// The browser uses it (app.js), and so does scripts/build-site.mjs, which
// writes the same HTML into index.html before the page goes online. That way
// the page is complete before any script has run, and for readers without one.

// Cloudflare keeps pictures for hours under their address. Raise this number
// whenever a file in assets/ is replaced, so visitors get the new one.
const ASSETS = "19";
const asset = (path) => `${path}?v=${ASSETS}`;

// How the known apps are presented. A repository that is not listed here
// still gets a download section as soon as it has a release with files.
//
// slides: the pictures of the app, one or two side by side per slide, as
//   <src>-light.webp and <src>-dark.webp (app.js picks the one of the page's
//   theme), plus <src>-thumb-light.webp / -thumb-dark.webp, 360 px wide, for
//   the strip of small pictures under the big one.
//   kind "window": a whole window with its own margin; without it a panel.
// languages: what the app is written in, where the one name GitHub gives (the
//   language with the most bytes) tells only half of it.
// line: the sentence of its colour block; more: a longer text, kept as data but not shown (one sentence per block).
// short: the line under its character on the first screen.
// Its colour and its character (an SVG symbol #c-<name> in index.html) are in
// style.css (.app[data-app="…"]) and index.html. An app without them gets a
// plain colour and its first letter.
const APPS = {
  roomy: {
    name: "Roomy",
    line: "See how your computer is doing, what fills its disk, and what should not be on it.",
    short: "Check up and clean up your computer",
    requires: "macOS 12 or later, Windows 10 and 11",
    license: "MIT licence",
    languages: ["Rust", "TypeScript"],
    downloads: [
      { os: "mac", label: "Mac", match: /\.dmg$/i },
      { os: "win", label: "Windows", match: /setup\.exe$/i },
    ],
    slides: [
      {
        label: "Health",
        caption: "How healthy your computer is, as one number out of 100, with every missing point named.",
        shots: [{ src: "assets/roomy/health", w: 1890, h: 1289, kind: "window" }],
      },
      {
        label: "Protection",
        caption: "One scan for malware and unwanted software, with the signatures your system already trusts.",
        shots: [{ src: "assets/roomy/protection", w: 1890, h: 1289, kind: "window" }],
      },
      {
        label: "Fix",
        caption: "One button fixes what the scan found. Every line says what will happen to it.",
        shots: [{ src: "assets/roomy/fix", w: 1890, h: 1289, kind: "window" }],
      },
      {
        label: "Storage",
        caption: "How much is free, what uses the rest, and where cleaning up pays off.",
        shots: [{ src: "assets/roomy/storage", w: 1890, h: 1289, kind: "window" }],
      },
      {
        label: "Cleanup",
        caption: "Caches, logs and old installers you can remove without missing them.",
        shots: [{ src: "assets/roomy/cleanup", w: 1890, h: 1289, kind: "window" }],
      },
      {
        label: "Delete",
        caption: "Tick what can go and carry on. Deleting runs in the background while a ring in the corner counts.",
        shots: [{ src: "assets/roomy/apps", w: 1890, h: 1289, kind: "window" }],
      },
      {
        label: "Bloat Scanner",
        caption: "Finds software nobody asked for and shows everything that starts by itself.",
        shots: [{ src: "assets/roomy/bloat", w: 1890, h: 1289, kind: "window" }],
      },
    ],
    install: [
      {
        title: "On a Mac",
        text: "Roomy is not notarised by Apple, so macOS asks before the first start. The easiest way is one line in Terminal. It downloads the latest version and puts it in Applications.",
        command: "curl -fsSL https://github.com/KorelUyar/roomy/releases/latest/download/install.sh | zsh",
        after: "With the .dmg instead: if macOS refuses to open Roomy, allow it under System Settings, Privacy & Security, Open Anyway.",
      },
      {
        title: "On Windows",
        text: "Windows shows “Windows protected your PC” because the installer is not signed. Choose More info, then Run anyway.",
      },
    ],
  },
  blanko: {
    name: "Blanko",
    line: "Fill in PDFs on your Mac, with an assistant that writes the answers into the PDF itself.",
    more: "On the lines, in the blanks, in the boxes and form fields. Not only into a chat.",
    short: "Fill in PDFs with an assistant",
    requires: "macOS 14 or later",
    needs: { text: "Needs an AI of your own: Claude Code or an Anthropic API key.", href: "https://github.com/KorelUyar/blanko#the-assistant-needs-one-of-these" },
    license: "MIT licence",
    downloads: [{ os: "mac", label: "Mac", match: /\.zip$/i }],
    slides: [
      {
        label: "Solve",
        caption: "Say “Solve this page” and the answers land on the sheet: on the lines, in the blanks, in the table, an X in the right box. The chat says what it did, and one click undoes it.",
        shots: [{ src: "assets/blanko/solve", w: 2640, h: 1720, kind: "window" }],
      },
      {
        label: "Forms",
        caption: "Real PDF forms fill in with a click and Tab. Or tell the assistant who the form is for, and it fills in the fields.",
        shots: [{ src: "assets/blanko/form", w: 2640, h: 1720, kind: "window" }],
      },
      {
        label: "Explain",
        caption: "Ask about a task and get it explained in the chat, with nothing written on the page.",
        shots: [{ src: "assets/blanko/explain", w: 2640, h: 1720, kind: "window" }],
      },
      {
        label: "Library",
        caption: "Every PDF on your Mac in one place, with folders, search and the ones you opened last. (Pictured with sample sheets.)",
        shots: [{ src: "assets/blanko/library", w: 2640, h: 1720, kind: "window" }],
      },
    ],
    install: [
      {
        title: "Installing",
        text: "Blanko is not notarised by Apple, so macOS asks before the first start. The easiest way is one line in Terminal. It downloads the latest version and puts it in Applications.",
        command: "curl --proto '=https' --tlsv1.2 -fsSL https://github.com/KorelUyar/blanko/releases/latest/download/install.sh | zsh",
        after: "By hand: unzip the download and move Blanko to Applications. If macOS refuses to open it, allow it under System Settings, Privacy & Security, Open Anyway.",
      },
      {
        title: "The assistant",
        text: "It runs through Claude Code on your Mac, with your own Claude login and nothing to set up, or through an Anthropic API key you enter in the app. With both, one steps in when the other cannot sign in.",
      },
      {
        title: "Good to know",
        text: "Blanko has no account and no server of its own. Only the page you ask about and the text of that PDF go to Claude. The assistant gets no access to your files, so text in a PDF cannot make it read anything on your Mac. Check the answers before you hand anything in.",
      },
    ],
  },
  stapel: {
    name: "Stapel",
    line: "Your Edubase school books in their own app: in folders, with your notes on the pages, and as PDFs.",
    short: "Your Edubase books, with folders and notes",
    requires: "macOS 12 or later, Windows 10 and 11, an Edubase account",
    license: "GPL-3.0 licence",
    downloads: [
      { os: "mac", label: "Mac", match: /\.zip$/i },
      { os: "win", label: "Windows", match: /setup\.exe$/i },
    ],
    slides: [
      {
        label: "Folders",
        caption: "Every book on your Edubase account. Make folders with your own names and colours and drag books into them. (Pictured with sample covers.)",
        shots: [{ src: "assets/stapel/library", w: 1890, h: 1290, kind: "window" }],
      },
      {
        label: "Read",
        caption: "A reader of its own: table of contents, search, bookmarks, one or two pages. It remembers where you stopped.",
        shots: [{ src: "assets/stapel/reader", w: 1890, h: 1290, kind: "window" }],
      },
      {
        label: "Notes",
        caption: "Write on the pages with pen, highlighter and typed text. What you mark is listed as text, chapter by chapter, and copies as a study sheet. Keep your notes in iCloud Drive or OneDrive, and every computer has them.",
        shots: [{ src: "assets/stapel/notes", w: 1890, h: 1290, kind: "window" }],
      },
      {
        label: "Chapters",
        caption: "Save a whole book, some chapters or a few pages as a PDF you can search, with the book’s table of contents and page numbers. Only books you have a licence for.",
        shots: [{ src: "assets/stapel/chapters", w: 1890, h: 1290, kind: "window" }],
      },
      {
        label: "Pick",
        caption: "Pick several books, or all of them, to move them into a folder or save them as PDF in one go.",
        shots: [{ src: "assets/stapel/select", w: 1890, h: 1290, kind: "window" }],
      },
      {
        label: "PDF",
        caption: "Save several books you have a licence for as PDFs in one go, sorted into your folders, with your notes printed in.",
        shots: [{ src: "assets/stapel/batch", w: 1890, h: 1290, kind: "window" }],
      },
      {
        label: "Sign in",
        caption: "Sign in once on Edubase’s own page, also with Office 365 or Edulog. The app never sees your password.",
        shots: [{ src: "assets/stapel/welcome", w: 1890, h: 1290, kind: "window" }],
      },
    ],
    install: [
      {
        title: "On a Mac",
        text: "Stapel is not notarised by Apple, so macOS asks before the first start. The easiest way is one line in Terminal. It downloads the latest version and puts it in Applications.",
        command: "curl -fsSL https://github.com/KorelUyar/stapel/releases/latest/download/install.sh | zsh",
        after: "By hand: unzip the download and move Stapel to Applications. If macOS refuses to open it, allow it under System Settings, Privacy & Security, Open Anyway.",
      },
      {
        title: "On Windows",
        text: "Windows shows “Windows protected your PC” because the installer is not signed. Choose More info, then Run anyway. Stapel installs for your user only and needs no administrator.",
      },
      {
        title: "Updates",
        text: "From version 1.2 on, Stapel tells you when there is a newer version and installs it with one click. Coming from 1.1, install it once more by hand.",
      },
      {
        title: "Good to know",
        text: "Stapel is not made by Edubase. The pages of a book are drawn by Edubase’s own reader with your account. Save as PDF only books you have a licence for, and keep the PDFs to yourself.",
      },
    ],
  },
  aced: {
    name: "Aced",
    line: "Know exactly what to do before your exam: your own book turned into short rounds, with the book beside it.",
    more: "Give it your book, worksheets and learning objectives in any format, and your own AI turns them into short rounds like a quiz: each round starts with a short explanation, then the questions, and after every answer you see why. The teacher’s own tasks first, then pairs to match, lists to type from memory and one exam question for each objective. Mistakes come back until they sit, a mock exam gives a grade, and a one-page summary sums it up. Share the whole path as one web page that plays in any browser.",
    short: "Know exactly what to do before your exam",
    requires: "macOS 13 or later",
    needs: { text: "Needs an AI of your own: Claude Code, an API key, or a model on your computer.", href: "https://github.com/KorelUyar/aced#your-data-and-the-ai" },
    license: "MIT licence",
    downloads: [{ os: "mac", label: "Mac", match: /\.zip$/i }],
    slides: [
      {
        label: "Plan",
        caption: "One screen per exam: how much is done, a short summary for each topic, and the exercises to solve right in the app, with the book open at their page.",
        shots: [{ src: "assets/aced/exam", w: 2720, h: 1720, kind: "window" }],
      },
      {
        label: "Formulas",
        caption: "The formulas the exam needs, large, by topic, each with a link to the page it comes from.",
        shots: [{ src: "assets/aced/formulas", w: 2720, h: 1720, kind: "window" }],
      },
      {
        label: "Helper",
        caption: "Ask where something is in your book. The answer names the pages, and they open beside it.",
        shots: [{ src: "assets/aced/helper", w: 2720, h: 1720, kind: "window" }],
      },
      {
        label: "Final exam",
        caption: "At the end, an exam on everything. You type only the results; it shows a grade estimate and puts weak topics back on your list.",
        shots: [{ src: "assets/aced/result", w: 2720, h: 1720, kind: "window" }],
      },
    ],
    install: [
      {
        title: "Installing",
        text: "Aced is not notarised by Apple, so macOS asks before the first start. The easiest way is one line in Terminal. It downloads the latest version and puts it in Applications.",
        command: "curl --proto '=https' --tlsv1.2 -fsSL https://github.com/KorelUyar/aced/releases/latest/download/install.sh | zsh",
        after: "By hand: unzip the download and move Aced to Applications. If macOS refuses to open it, allow it under System Settings, Privacy & Security, Open Anyway.",
      },
      {
        title: "Coming from Spurt",
        text: "Aced was called Spurt up to version 0.2. Installing Aced replaces Spurt, and your exams, ticks and books move over when Aced first starts. A saved API key has to be entered once more.",
      },
      {
        title: "Good to know",
        text: "Aced has no account and no server of its own. The AI is one you bring: Claude Code on your Mac, an Anthropic or OpenRouter key, or a model on your own computer. Your files stay on your Mac; only the pages a step needs go to the AI you chose. Screenshots, photos and short scans are read by that AI too: a picture of each of their pages goes to it once, so it can write down the exercises and formulas on them. When you share an exam, your friend starts at 0%: your ticks, results, answers and settings stay with you, and books stay out unless you add them. What you write in the book stays on your Mac.",
      },
    ],
  },
  tailbolt: {
    name: "Tailbolt",
    line: "AirDrop for your whole tailnet, the private network Tailscale builds between your devices. Any size, any device, including other people’s.",
    short: "Send files across your tailnet",
    requires: "macOS 14 or later, needs Tailscale",
    license: "MIT licence",
    downloads: [{ os: "mac", label: "Mac", match: /\.zip$/i }],
    slides: [
      {
        label: "Send",
        caption: "Drop files on the shelf and pick a device, your own or someone else’s.",
        shots: [
          { src: "assets/tailbolt/send-1", w: 960, h: 1092 },
          { src: "assets/tailbolt/send-2", w: 960, h: 1092 },
        ],
      },
      {
        label: "Receive",
        caption: "What arrives asks first. Devices you trust can skip the question.",
        shots: [
          { src: "assets/tailbolt/receive-1", w: 1106, h: 1299 },
          { src: "assets/tailbolt/receive-2", w: 1106, h: 1299 },
        ],
      },
      {
        label: "Menu bar",
        caption: "Devices, transfers and history in the menu bar. The rest is in Settings.",
        shots: [
          { src: "assets/tailbolt/menu-1", w: 1080, h: 1500 },
          { src: "assets/tailbolt/menu-2", w: 1800, h: 2145, kind: "window" },
        ],
      },
      {
        label: "Shortcuts",
        caption: "Open the shelf or send straight away with a keyboard shortcut.",
        shots: [{ src: "assets/tailbolt/shortcuts", w: 2160, h: 1800 }],
      },
    ],
    install: [
      {
        title: "Before you start",
        text: "Tailbolt needs the Tailscale app, signed in, and Tailbolt on every Mac that should receive files.",
      },
      {
        title: "Installing",
        text: "One line in Terminal downloads the latest version, puts it in Applications and starts it.",
        command: "curl -fsSL https://raw.githubusercontent.com/KorelUyar/tailbolt/main/scripts/install.sh | zsh",
        after: "By hand: unzip the download and move Tailbolt to Applications. If macOS refuses to open it, allow it under System Settings, Privacy & Security, Open Anyway.",
      },
    ],
  },
};

// The repository of Aced was called "spurt": until its rename has reached this page's data, the entry answers to the old name too.
APPS.spurt = APPS.aced;

// Small icons, drawn here so the page needs no icon font.
const ICON = {
  mac: '<svg class="i" viewBox="0 0 24 24" width="16" height="16" aria-hidden="true"><use href="#i-mac"/></svg>',
  win: '<svg class="i" viewBox="0 0 24 24" width="14" height="14" aria-hidden="true"><use href="#i-win"/></svg>',
  file: '<svg class="i" viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 4v11"/><path d="m7 10 5 5 5-5"/><path d="M5 20h14"/></svg>',
  gh: '<svg class="i" viewBox="0 0 24 24" width="16" height="16" aria-hidden="true"><use href="#i-gh"/></svg>',
  pause: '<svg class="pause" viewBox="0 0 24 24" width="14" height="14" fill="currentColor" aria-hidden="true"><rect x="6" y="5" width="4" height="14" rx="1"/><rect x="14" y="5" width="4" height="14" rx="1"/></svg>',
  play: '<svg class="play" viewBox="0 0 24 24" width="14" height="14" fill="currentColor" aria-hidden="true"><path d="M8 5.5v13a1 1 0 0 0 1.53.85l10.4-6.5a1 1 0 0 0 0-1.7L9.53 4.65A1 1 0 0 0 8 5.5Z"/></svg>',
};

// The apps that have a character drawn for them (symbols in index.html).
const CHARACTERS = ["roomy", "blanko", "stapel", "aced", "tailbolt"];

const esc = (s) =>
  String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);

/** Links only ever go to https pages. Anything else becomes "#". */
const safeUrl = (u) => (/^https:\/\//i.test(String(u ?? "")) ? String(u) : "#");

/** Text typed on GitHub, with the apostrophes a typesetter would use. */
const tidy = (s) =>
  String(s ?? "")
    .replace(/(\w)'(\w)/g, "$1’$2")
    .replace(/\s+—\s+(\w)/g, (_, c) => `: ${c}`);

/** "4.8 MB", with a space that does not break the line. */
function size(bytes) {
  if (!bytes) return "";
  const mb = bytes / 1e6;
  const text = mb >= 100 ? `${Math.round(mb)} MB` : mb >= 1 ? `${mb.toFixed(1)} MB` : `${Math.max(1, Math.round(bytes / 1e3))} KB`;
  return text.replace(" ", " ");
}

function ago(iso) {
  const days = Math.floor((Date.now() - new Date(iso).getTime()) / 864e5);
  const rtf = new Intl.RelativeTimeFormat("en", { numeric: "auto" });
  if (days < 1) return "today";
  if (days < 7) return rtf.format(-days, "day");
  if (days < 31) return rtf.format(-Math.floor(days / 7), "week");
  if (days < 365) return rtf.format(-Math.floor(days / 30.4), "month");
  return rtf.format(-Math.floor(days / 365), "year");
}

const date = (iso) => new Date(iso).toLocaleDateString("en", { year: "numeric", month: "long", day: "numeric", timeZone: "UTC" });

/** "Rust", "Rust and TypeScript", "Rust, Swift and TypeScript". */
const and = (list) => (list.length < 2 ? list.join("") : `${list.slice(0, -1).join(", ")} and ${list[list.length - 1]}`);

/** The name an app goes by on the page: its anchor, its colour and its character. */
function slugOf(repo) {
  const cfg = APPS[repo.name];
  const slug = (cfg?.name ?? repo.name).toLowerCase().replace(/[^a-z0-9-]/g, "-");
  // Never the same as a section of the page.
  return ["top", "apps", "open-source", "main"].includes(slug) ? `app-${slug}` : slug;
}

/** The download buttons of one app, the visitor's system first. */
function downloadsFor(repo, cfg, os) {
  const assets = repo.release?.assets ?? [];
  const out = [];
  if (cfg?.downloads) {
    for (const d of cfg.downloads) {
      const file = assets.find((a) => d.match.test(a.name));
      if (file) out.push({ os: d.os, label: d.label, asset: file });
    }
  } else {
    // Unknown app: guess the system from the file name.
    for (const file of assets) {
      const n = file.name.toLowerCase();
      if (/\.(sh|command|sig|txt|json|blockmap|yml)$/.test(n)) continue;
      const guess = /\.(dmg|pkg)$|mac|darwin/.test(n) ? "mac" : /\.(exe|msi)$|win/.test(n) ? "win" : "file";
      out.push({ os: guess, label: guess === "mac" ? "Mac" : guess === "win" ? "Windows" : file.name, asset: file });
    }
  }
  return out.sort((a, b) => (b.os === os) - (a.os === os));
}

/** The character of an app (or its first letter), as it stands on the first screen and in its block. */
function character(repo) {
  const slug = slugOf(repo);
  if (CHARACTERS.includes(slug)) return `<svg class="chr-art" viewBox="0 0 120 130" aria-hidden="true"><use href="#c-${slug}"/></svg>`;
  const name = APPS[repo.name]?.name ?? repo.name;
  return `<span class="chr-letter" aria-hidden="true">${esc(name[0].toUpperCase())}</span>`;
}

/** One picture. A click opens it at full size. Pictures not on screen yet get their address later (data-src). */
function picture(shot, alt, now) {
  const src = esc(asset(`${shot.src}-light.webp`));
  return `<a class="zoom ${shot.kind === "window" ? "window" : "panel"}" href="${src}" target="_blank" rel="noopener" aria-label="${esc(alt)}, open at full size"><img ${now ? "" : "data-"}src="${src}" width="${shot.w}" height="${shot.h}" alt="${esc(alt)}" decoding="async"${now ? ' loading="lazy"' : ""}></a>`;
}

/** Every picture of the app, small, under the big one. Without scripts each opens at full size. */
function strip(cfg, id) {
  const thumbs = cfg.slides
    .map((slide, i) => {
      const shot = slide.shots[0];
      const full = esc(asset(`${shot.src}-light.webp`));
      const small = esc(asset(`${shot.src}-thumb-light.webp`));
      return `<a class="thumb${i === 0 ? " on" : ""}" href="${full}" target="_blank" rel="noopener" data-i="${i}" aria-label="${esc(cfg.name)}, ${esc(slide.label)}, open at full size"><img src="${small}" width="360" height="${Math.round((360 * shot.h) / shot.w)}" alt="" loading="lazy" decoding="async"></a>`;
    })
    .join("");
  return `<div class="strip" id="${id}-strip">${thumbs}</div>`;
}

/** What the app does, line by line, next to the picture of the chosen line. */
function gallery(cfg, id) {
  if (!cfg?.slides?.length) return "";
  const many = cfg.slides.length > 1;
  const features = cfg.slides
    .map(
      (slide, i) =>
        `<button class="feature" type="button" role="tab" id="${id}-tab-${i}" aria-controls="${id}-slide-${i}" aria-selected="${i === 0}" tabindex="${i === 0 ? 0 : -1}"><span class="feature-name">${esc(slide.label)}</span><span class="feature-text" aria-hidden="true"><span>${esc(slide.caption)}</span></span><i class="feature-time" aria-hidden="true"></i></button>`,
    )
    .join("");
  const slides = cfg.slides
    .map((slide, i) => {
      const pictures = slide.shots
        .map((shot, k) => picture(shot, k === 0 ? `${cfg.name}, ${slide.label}: ${slide.caption}` : `${cfg.name}, ${slide.label}, second picture`, i === 0))
        .join("");
      return `<div class="slide${slide.shots.length > 1 ? " pair" : ""}${i === 0 ? " on" : ""}" id="${id}-slide-${i}" role="tabpanel" aria-labelledby="${id}-tab-${i}">${pictures}</div>`;
    })
    .join("");
  return `<div class="gallery" data-gallery>
      <div class="features" role="tablist" aria-orientation="vertical" aria-label="What ${esc(cfg.name)} does">${features}</div>
      <div class="stage"><div class="slides">${slides}</div>${many ? strip(cfg, id) : ""}${many ? `<button class="playpause" type="button" aria-label="Change pictures automatically" hidden>${ICON.pause}${ICON.play}</button>` : ""}</div>
    </div>`;
}

function installNotes(cfg) {
  if (!cfg?.install?.length) return "";
  const parts = cfg.install
    .map(
      (part) => `<div class="note">
          <h4>${esc(part.title)}</h4>
          <p>${esc(part.text)}</p>
          ${part.command ? `<div class="cmd"><code>${esc(part.command)}</code><button class="copy" type="button" data-copy="${esc(part.command)}">Copy</button></div>` : ""}
          ${part.after ? `<p>${esc(part.after)}</p>` : ""}
        </div>`,
    )
    .join("");
  return `<details class="install"><summary><span>How to install</span><svg class="i" viewBox="0 0 16 16" width="16" height="16" aria-hidden="true"><path d="M3.5 6 8 10.5 12.5 6" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg></summary><div class="notes">${parts}</div></details>`;
}

/** One colour block: who it is, what it does, how to get it, and its pictures. */
function appSection(repo, os) {
  const cfg = APPS[repo.name];
  const name = cfg?.name ?? repo.name;
  const id = slugOf(repo);
  const buttons = downloadsFor(repo, cfg, os)
    .map(
      (d) => `<a class="pill white get" data-os="${esc(d.os)}" href="${esc(safeUrl(d.asset.url))}" rel="noopener" aria-label="Download ${esc(name)} for ${esc(d.label)}${d.asset.size ? `, ${esc(size(d.asset.size))}` : ""}">${ICON[d.os] ?? ICON.file}<span class="get-os">Download for ${esc(d.label)}</span>${d.asset.size ? `<span class="get-size">· ${esc(size(d.asset.size))}</span>` : ""}</a>`,
    )
    .join("");
  const url = esc(safeUrl(repo.html_url));
  const rel = repo.release;
  const facts = [
    rel ? `Version ${esc(rel.tag.replace(/^v/, ""))}, released ${esc(date(rel.published_at))}.` : "",
    cfg?.requires ? `${esc(cfg.requires)}.` : "",
    cfg?.license ? `${esc(cfg.license)}.` : "",
  ]
    .filter(Boolean)
    .join(" ");

  return `<article class="app" data-app="${esc(id)}" id="${esc(id)}" aria-labelledby="${esc(id)}-name">
    <div class="app-top">
      <div class="app-intro">
        <div class="who"><button class="chr pal" type="button" aria-label="${esc(name)} waves">${character(repo)}</button><h3 id="${esc(id)}-name">${esc(name)}</h3></div>
        <p class="line">${esc(cfg?.line ?? tidy(repo.description))}</p>
      </div>
      <div class="app-get">
        <div class="dl">${buttons || `<p class="soon">The first release is on its way.</p>`}</div>
        ${cfg?.needs ? `<p class="needs">${esc(cfg.needs.text)} <a href="${esc(safeUrl(cfg.needs.href))}" rel="noopener">How to set up</a></p>` : ""}
        ${facts ? `<p class="facts">${facts}</p>` : ""}
        <p class="links"><a class="src" href="${url}" rel="noopener">${ICON.gh}Source on GitHub</a>${rel ? `<a class="src" href="${url}/releases" rel="noopener">All versions</a>` : ""}</p>
        ${installNotes(cfg)}
      </div>
    </div>
    ${gallery(cfg, id)}
  </article>`;
}

/** An app on the first screen: its character on a disc in its colour, its name and one line. A click goes to its block. */
function shelfItem(repo, i) {
  const cfg = APPS[repo.name];
  const id = slugOf(repo);
  return `<li data-app="${esc(id)}" class="d${Math.min(i, 9)}"><a class="nm" href="#${esc(id)}"><span class="stage-c" aria-hidden="true"><span class="disc"></span>${character(repo)}</span><span class="tx"><b>${esc(cfg?.name ?? repo.name)}</b><em>${esc(cfg?.short ?? tidy(repo.description))}</em></span></a></li>`;
}

/** One repository: its name, what it is, and a sentence about it. */
function repoRow(repo) {
  const stars = Number(repo.stars) || 0;
  const languages = APPS[repo.name]?.languages ?? (repo.language ? [repo.language] : []);
  const about = [
    languages.length ? `${esc(and(languages))}.` : "",
    repo.release ? `Version ${esc(repo.release.tag.replace(/^v/, ""))}.` : "",
    stars ? `${stars} ${stars === 1 ? "star" : "stars"}.` : "",
    `Updated ${esc(ago(repo.pushed_at))}.`,
  ]
    .filter(Boolean)
    .join(" ");
  return `<li><a class="repo" href="${esc(safeUrl(repo.html_url))}" rel="noopener"><span class="repo-name">${esc(repo.name)}</span>${(APPS[repo.name]?.line ?? repo.description) ? `<span class="repo-desc">${esc(APPS[repo.name]?.line ?? tidy(repo.description))}</span>` : ""}<span class="repo-about">${about}</span></a></li>`;
}

/** A short mark of a text: tells whether what is on the page is what would be drawn again. */
function fingerprint(text) {
  let h = 5381;
  for (let i = 0; i < text.length; i++) h = ((h << 5) + h + text.charCodeAt(i)) >>> 0;
  return h.toString(36);
}

/** The lists of the page as HTML: the shelf, the apps (known ones first), and every repository. */
function renderLists(data, os) {
  const repos = (data.repos ?? []).filter((r) => !r.fork && !r.archived);
  const known = Object.keys(APPS)
    .map((name) => repos.find((r) => r.name === name))
    .filter(Boolean);
  const others = repos.filter((r) => !APPS[r.name] && (r.release?.assets ?? []).length > 0);
  const apps = [...known, ...others];
  return {
    shelf: apps.map(shelfItem).join(""),
    apps: apps.map((r) => appSection(r, os)).join(""),
    repos: [...repos].sort((a, b) => b.pushed_at.localeCompare(a.pushed_at)).map(repoRow).join(""),
  };
}
