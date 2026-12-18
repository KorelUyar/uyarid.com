"use strict";
(() => {
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const calm = matchMedia("(prefers-reduced-motion: reduce)").matches, root = document.documentElement;
  const el = (tag, cls, text) => { const e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; };
  // Sizes as Finder writes them.
  const size = n => n < 1000 ? n + " bytes" : n < 999500 ? Math.round(n / 1000) + " KB" : (n / 1e6).toFixed(1).replace(/\.0$/, "") + " MB";
  root.classList.add("js");

  /* ---------- the ending: exactly the app's motion ---------- */
  function ending(box, text, full = true) {
    box.replaceChildren(el("span", "", text), Object.assign(el("span", "f", text), { ariaHidden: "true" }));
    box.style.width = ""; box.style.transition = ""; box.style.setProperty("--p", full ? "100%" : "0%");
  }
  // The old ending stays whole while the blue sweeps over it. At 97 % the new one takes its place in one step, and the field only ever shrinks to it.
  function sweep(box, from, to, ms, alive = () => true, tell = () => {}) {
    if (calm) { ending(box, to); tell(1); return Promise.resolve(true); }
    ending(box, from, false);
    return new Promise(done => {
      const t0 = performance.now();
      const tick = now => {
        if (!alive()) return done(false);
        const p = Math.min(1, (now - t0) / ms); tell(p);
        if (p < 1) { box.style.setProperty("--p", p * 100 + "%"); return requestAnimationFrame(tick); }
        const was = box.offsetWidth; ending(box, to); const is = box.offsetWidth;
        if (was > is) { box.style.width = was + "px"; box.offsetWidth; box.style.transition = "width .16s ease-out"; box.style.width = is + "px"; setTimeout(() => { box.style.width = box.style.transition = ""; }, 200); }
        done(true);
      };
      requestAnimationFrame(tick);
    });
  }

  /* ---------- hero ---------- */
  // Measured with the app's own engine on this photo (2240×1493).
  const SRC = 267425, DONE = { ".jpg": 501073, "+min.jpg": 187028, "+200kb.jpg": 197497, "+1mb.jpg": 561384, "+1080p.jpg": 319648, "+nometa.jpg": 524374, ".png": 2917427, "+1080p.png": 2028019, "+200kb.png": 140164, ".avif": 234075, "+min.avif": 81635, "+200kb.avif": 193030, "+1080p.avif": 141659, "+min.heic": 146960, "+200kb.heic": 199250, "+1080p.heic": 147508, ".tiff": 11799962, ".gif": 750860, ".bmp": 10033014, ".jp2": 729240, ".ico": 171939, ".icns": 345459, ".pdf": 546804 };
  const KIND = { jpg: "JPEG image", png: "PNG image", heic: "HEIF Image", avif: "AVIF image", tiff: "TIFF image", gif: "GIF image", bmp: "BMP image", jp2: "JPEG 2000 image", ico: "Windows icon", icns: "Apple icon image", pdf: "PDF document" };
  const KNOWN = "jpg png heic avif tiff gif bmp jp2 webp jxl psd ico icns svg mp4 mov m4v avi mpg m4a mp3 wav aiff flac caf aac ogg pdf txt rtf html doc docx odt".split(" ");
  const ALIAS = { jpeg: "jpg", tif: "tiff", heif: "heic", aif: "aiff", htm: "html" };
  const stage = $("#stage"), fname = $("#fname"), pop = $("#pop"), pend = $("#pend"), psub = $("#psub"), pbtn = $("#pbtn"), kind = $("#kind"), dims = $("#dims"), ptr = $("#ptr"), sx = $("#sx"), hint = $("#hint"), steps = $$("#steps li"), name = $("#name");
  const photo = { ext: "heic", bytes: SRC, wish: "" };
  let run = 0, mine = false, undoTo = null;
  const wait = (ms, id) => new Promise(r => setTimeout(() => r(id === run), ms));
  const step = n => steps.forEach((li, i) => li.classList.toggle("on", i === n));
  const show = flash => {
    name.textContent = "holiday." + photo.ext;
    kind.textContent = `${KIND[photo.ext]} - ${size(photo.bytes)}`;
    dims.textContent = photo.wish === "+min" ? "1792×1194" : photo.wish === "+1080p" ? "1620×1080" : "2240×1493";
    if (flash) { kind.classList.add("new"); clearTimeout(show.t); show.t = setTimeout(() => kind.classList.remove("new"), 2400); }
  };
  const field = node => { name.hidden = !!node; $$(".fld, input", fname).forEach(x => x.remove()); if (node) fname.append(node); };
  const open = on => { pop.classList.toggle("on", on); sx.classList.toggle("lit", on); pop.inert = !on; };
  const panel = (sub, btn) => { psub.textContent = sub; pbtn.textContent = btn || ""; pbtn.hidden = !btn; };
  const reset = () => { Object.assign(photo, { ext: "heic", bytes: SRC, wish: "" }); undoTo = null; show(); };

  // What the app does with a new name.
  async function rename(typed, id) {
    const alive = () => id === run, m = typed.trim().match(/^(.*?)((?:\+[a-z0-9.]+)*)\.([a-z0-9]{1,8})((?:\+[a-z0-9.]+)*)$/i);
    hint.textContent = "";
    if (!m) { show(); hint.textContent = `Without an ending ${$(".brand").textContent.trim()} does nothing. Try holiday.jpg.`; return; }
    const ext = ALIAS[m[3].toLowerCase()] || m[3].toLowerCase(), wish = (m[2] + m[4]).toLowerCase(), old = "." + photo.ext, next = wish + "." + ext;
    if (next === old) { show(); return; }
    if (ext === "heic" && !wish) {
      ending(pend, ".heic"); reset(); panel("Original is back"); open(true); kind.classList.add("new"); setTimeout(() => kind.classList.remove("new"), 2400);
      if (await wait(2600, id)) open(false);
      return;
    }
    if (!KNOWN.includes(ext)) { show(); hint.textContent = `It doesn’t know .${ext}, so it leaves the file alone.`; return; }
    const before = { ...photo };
    name.textContent = "holiday" + next;
    const fail = (words, e = ext) => { ending(pend, "." + e, false); undoTo = { ...before }; panel(words, "Name back"); open(true); };
    if (!KIND[ext] || /^(webp|jxl|psd|svg)$/.test(ext)) return fail(`HEIC can’t become ${ext.toUpperCase()}`);
    if (wish.includes("+nobg")) return fail("Nothing to cut out in this picture");
    const bytes = DONE[next];
    if (!bytes) { show(); hint.textContent = "The app can do that. This demo only shows sizes we measured, so try +min, +1080p or +200kb with .jpg."; return; }
    // With a wish the whole typed ending is swept, without one the old ending is.
    const from = wish ? next : old;
    panel("Converting", "Cancel"); ending(pend, from, false); open(true);
    if (!await wait(calm ? 0 : 420, id)) return;
    const ok = await sweep(pend, from, "." + ext, 1150, alive, p => { psub.textContent = p < 1 ? `Converting, ${Math.max(1, Math.min(99, Math.round(p * 100)))} %` : psub.textContent; });
    if (!ok) return;
    undoTo = { ...before };
    Object.assign(photo, { ext, bytes, wish });
    panel(`${size(before.bytes)}, now ${size(bytes)}`, "Undo"); show(true);
  }
  pbtn.addEventListener("click", async () => {
    const id = take(), what = pbtn.textContent;
    if (what === "Undo" && undoTo) { Object.assign(photo, undoTo); ending(pend, "." + photo.ext); show(true); panel(photo.ext === "heic" ? "Original is back" : "Taken back"); }
    else { show(); panel(what === "Cancel" ? "Cancelled" : "The name is back"); ending(pend, "." + photo.ext); }
    if (await wait(2000, id)) open(false);
  });

  // The visitor takes over: the demo stops for good.
  const take = () => { mine = true; ptr.style.opacity = 0; field(null); return ++run; };
  function edit() {
    const id = take(); open(false); show(); hint.textContent = ""; step(1);
    const input = el("input"); input.value = name.textContent; input.setAttribute("aria-label", "New name for the file"); input.spellcheck = false; input.autocapitalize = "off"; input.autocomplete = "off"; input.enterKeyHint = "done";
    const fit = () => { input.style.width = Math.max(110, Math.min(200, input.value.length * 9.4 + 14)) + "px"; };
    let closed = false;
    const close = save => { if (closed) return; closed = true; const v = input.value; step(save ? 2 : -1); field(null); if (save && id === run) rename(v, id); };
    input.addEventListener("input", fit);
    input.addEventListener("keydown", e => { if (e.key === "Enter") { e.preventDefault(); close(true); name.focus({ preventScroll: true }); } if (e.key === "Escape") { close(false); name.focus({ preventScroll: true }); } });
    input.addEventListener("blur", () => close(input.value !== name.textContent));
    field(input); fit(); input.focus({ preventScroll: true });
    input.setSelectionRange(0, Math.max(0, input.value.indexOf(".")));
  }
  name.addEventListener("click", edit);
  // Types a name the way a person would, from the old one to the new one.
  async function type(target, id) {
    const f = el("span", "fld"), draw = (a, b) => f.replaceChildren(a, el("u"), b); let cur = "holiday." + photo.ext;
    f.replaceChildren(el("i", "", "holiday"), "." + photo.ext); field(f);
    if (!await wait(520, id)) return false;
    let k = 0; while (k < cur.length && cur[k] === target[k]) k++;
    let e = 0; while (e < cur.length - k && cur[cur.length - 1 - e] === target[target.length - 1 - e]) e++;
    const tail = e ? cur.slice(cur.length - e) : "", head = cur.slice(0, k); let mid = cur.slice(k, cur.length - e);
    draw(head + mid, tail); if (!await wait(340, id)) return false;
    while (mid) { mid = mid.slice(0, -1); draw(head + mid, tail); if (!await wait(75, id)) return false; }
    const add = target.slice(k, target.length - e);
    for (let i = 1; i <= add.length; i++) { draw(head + add.slice(0, i), tail); if (!await wait(135, id)) return false; }
    return wait(420, id);
  }
  $("#try").addEventListener("click", async e => {
    const b = e.target.closest("button"); if (!b) return;
    const id = take(); open(false); reset(); hint.textContent = ""; step(1);
    if (stage.getBoundingClientRect().top < -80) stage.scrollIntoView({ block: "start" });
    if (!calm && !await type(b.dataset.n, id)) return;
    step(2); field(null); rename(b.dataset.n, id);
  });
  const point = (node, dx = .5, dy = .6) => { const a = stage.getBoundingClientRect(), r = node.getBoundingClientRect(); ptr.style.transform = `translate(${r.left - a.left + r.width * dx}px, ${r.top - a.top + r.height * dy}px)`; };
  async function demo() {
    const id = ++run, go = ms => wait(ms, id);
    reset(); open(false); step(-1); point($(".pv"), .72, .7); ptr.style.opacity = 1;
    if (!await go(1100)) return;
    for (const target of ["holiday.jpg"]) {
      ptr.style.opacity = 1; point(name, .55, .7); step(0); if (!await go(1000)) return;
      ptr.classList.add("down"); if (!await go(130)) return; ptr.classList.remove("down"); open(false);
      ptr.style.opacity = 0; step(1); if (!await type(target, id)) return;
      step(2); field(null); await rename(target, id);
      if (!await go(2600)) return;
    }
    open(false); played = true; again.hidden = false;
  }
  const again = $("#again"); let played = false;
  again.addEventListener("click", () => { mine = false; again.hidden = true; demo(); });
  reset(); open(false);
  if (calm) { rename("holiday.jpg", run); } else {
    let seen = false;
    new IntersectionObserver(([x]) => { if (mine) return; if (played) return; if (x.isIntersecting && !seen) { seen = true; setTimeout(() => mine || played || demo(), 700); } else if (!x.isIntersecting && seen) { seen = false; run++; field(null); ptr.style.opacity = 0; } }, { threshold: .35 }).observe(stage);
  }

  /* ---------- what it converts ---------- */
  $$(".mosaic article").forEach(a => {
    const { file, from } = a.dataset, start = +a.dataset.size, to = JSON.parse(a.dataset.to), vis = $(".vis", a);
    const what = el("div", "what"), nm = el("h3", "big-name"), box = el("span", "end"), sz = el("p", "size"), ends = el("div", "ends"); let now = "." + from, turn = 0;
    ending(box, now); nm.append(el("span", "", file), box); sz.textContent = size(start); sz.setAttribute("role", "status"); what.append(nm, sz);
    const buttons = [from, ...Object.keys(to)].map(x => { const b = el("button", "", "." + x); b.type = "button"; b.setAttribute("aria-pressed", x === from); b.setAttribute("aria-label", `${file} as ${x}`); b.addEventListener("click", () => pick(x, b)); ends.append(b); return b; });
    async function pick(x, b) {
      const id = ++turn, next = "." + x; if (next === now && b.ariaPressed === "true") return;
      buttons.forEach(y => y.setAttribute("aria-pressed", y === b)); sz.textContent = x === from ? "Original is back" : "Converting";
      if (x === from) ending(box, next); else if (!await sweep(box, now, next, 620, () => id === turn)) return;
      now = next; vis.classList.toggle("txt", x === "txt"); vis.classList.toggle("aud", !!vis.querySelector(".sw") && /^(m4a|mp3|wav|aiff|flac|caf)$/.test(x)); if (vis.dataset.now) vis.dataset.now = x;
      if (x !== from) sz.textContent = x === "mp4" ? `${size(to[x])}, no quality lost` : `${size(start)}, now ${size(to[x])}`;
      else setTimeout(() => { if (id === turn) sz.textContent = size(start); }, 1400);
    }
    a.append(what, ends); a.play = () => { const x = a.dataset.play || Object.keys(to)[0], b = buttons.find(y => y.textContent === "." + x) || buttons[1]; if (turn === 0) pick(x, b); };
  });

  /* ---------- wishes ---------- */
  const tabs = $$(".wl button"), wv = $("#wv"), gn = $("#gn"); let auto, touched = false, at = 0;
  function wish(i, focus) {
    at = i; tabs.forEach((t, k) => { t.setAttribute("aria-selected", k === i); t.tabIndex = k === i ? 0 : -1; }); if (focus) tabs[i].focus();
    const w = tabs[i].dataset.w; wv.classList.remove("go"); wv.offsetWidth; wv.dataset.on = w; wv.setAttribute("aria-labelledby", tabs[i].id); wv.classList.add("go");
    if (w === "5mb") {
      if (calm) { gn.textContent = "4.2 MB"; return; }
      const t0 = performance.now() + 350, tick = n => { const p = Math.max(0, Math.min(1, (n - t0) / 1500)), q = p < .5 ? 4 * p ** 3 : 1 - (-2 * p + 2) ** 3 / 2; gn.textContent = (56.3 - 52.1 * q).toFixed(1) + " MB"; if (p < 1 && at === i) requestAnimationFrame(tick); }; requestAnimationFrame(tick);
    }
  }
  tabs.forEach((t, i) => { t.addEventListener("click", () => { touched = true; clearInterval(auto); wish(i); }); t.addEventListener("keydown", e => { const d = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 }[e.key]; if (!d) return; e.preventDefault(); touched = true; clearInterval(auto); wish((i + d + tabs.length) % tabs.length, true); }); });

  /* ---------- undo in the menu ---------- */
  $("#menu")?.addEventListener("click", e => { const b = e.target.closest("button"); if (!b) return; const r = b.closest(".row"); $("b", r).textContent = r.dataset.old; $("div span", r).textContent = "Original is back"; r.classList.add("back"); });

  /* ---------- translation: the name gets .de, then the page gets its twin ---------- */
  const ts = $("#tstage");
  if (ts && !calm) { ts.dataset.step = "0"; let go = false;
    const play = () => { ts.dataset.step = "0"; setTimeout(() => ts.dataset.step = "1", 700); setTimeout(() => ts.dataset.step = "2", 1500); };
    new IntersectionObserver(([x], o) => { if (x.isIntersecting && !go) { go = true; o.disconnect(); play(); } }, { threshold: .45 }).observe(ts);
    ts.addEventListener("click", () => { if (ts.dataset.step === "2") play(); }); }
  $$(".fsrc span").forEach((n, i) => { n.style.setProperty("--k", i); [[-150, -60, -12], [-60, 70, 7], [50, -80, -5], [150, 40, 11]][i % 4].forEach((v, j) => n.style.setProperty(["--x", "--y", "--r"][j], v)); });

  /* ---------- things arrive once, when they are reached ---------- */
  /* headings rise word by word; cards unfold one after another */
  $$("main section h2").forEach(h => { if (h.closest(".hero") || h.closest(".sea")) return; let k = 0;
    const walk = n => [...n.childNodes].forEach(c => { if (c.nodeType === 3) { const f = document.createDocumentFragment(); c.textContent.split(/(\s+)/).forEach(t => { if (!t) return; if (/^\s+$/.test(t)) { f.append(t); return; } const w = document.createElement("span"); w.className = "wd"; const i = document.createElement("span"); i.textContent = t; i.style.setProperty("--k", k++); w.append(i); f.append(w); }); c.replaceWith(f); } else if (c.nodeType === 1) walk(c); });
    walk(h); h.classList.add("split"); });
  $$(".mosaic article").forEach((a, i) => { a.style.setProperty("--d", (i % 4) * 110 + "ms"); a.dataset.i = i; });
  $$(".ig ol li").forEach((l, i) => l.style.setProperty("--k", i));
  $$(".faq details").forEach((d, i) => d.style.setProperty("--k", i));
  const late = $$("h2.split, .mosaic article, .wgrid, .stx, .sst, .sea, .ig > *, .also > div, .faq details, .fst, .get > *, .tstage, .one, .ftx > p"); late.forEach(x => x.classList.add("late"));
  const io = new IntersectionObserver(xs => xs.forEach(x => {
    if (!x.isIntersecting) return; io.unobserve(x.target); x.target.classList.add("in");
    if (x.target.play && !calm) setTimeout(x.target.play, 800 + (+x.target.dataset.i || 0) * 450);
    if (x.target.matches(".wgrid")) { wish(0); if (!calm) { let n = 0; auto = setInterval(() => { if (touched) return; n++; wish(n % tabs.length); if (n >= tabs.length) clearInterval(auto); }, 4200); } }
  }), { threshold: .2 }); late.forEach(x => io.observe(x));
})();
