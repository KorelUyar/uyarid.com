"use strict";
(() => {
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const calm = matchMedia("(prefers-reduced-motion: reduce)"), night = matchMedia("(prefers-color-scheme: dark)"), touch = matchMedia("(pointer: coarse)");
  const el = (tag, cls, text) => { const e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; };
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v)), round = Math.round;
  document.documentElement.classList.add("js");

  /* ---------- the small desktop you can try ---------- */
  const stage = $("#stage"), screen = $("#screen"), winBox = $("#wins"), over = $("#over"), cmd = $("#cmd"), tab = $("#tab"), say = $("#say"), front = $("#front"), ear = $("#ear"), names = $("#names").dataset;
  const APPS = { notes: names.notes, safari: "Safari", mail: "Mail", photos: names.photos };
  // Invented windows, the same ones as in the stills. Size in points, place as a part of the desktop (wide, phone).
  const WINS = {
    notes: { app: "notes", w: 780, h: 560, title: "Packing list", at: [.235, .42], sm: [.40, .30] },
    walks: { app: "safari", w: 940, h: 720, title: "Five walks along the lake", at: [.69, .52], sm: [.55, .56] },
    places: { app: "safari", w: 1080, h: 680, title: "Places near the lake", at: [.47, .40], sm: [.44, .40] },
    mail: { app: "mail", w: 1100, h: 680, title: "Inbox", at: [.72, .50], sm: [.56, .74] },
    photos: { app: "photos", w: 960, h: 640, title: "Summer", at: [.31, .64], sm: [.46, .80] },
  };
  const FIRST = ["notes", "walks", "places", "mail", "photos"];
  let mine = false, order = [...FIRST], W = 0, H = 0, small = false, open = false, tiles = [], sel = null;
  const file = n => `${stage.dataset.img}${n}.webp?v=${stage.dataset.v}`, pic = id => file(`w-${id}-${night.matches ? "dark" : "light"}`);
  const put = (n, x, y, w, h) => { const s = n.style; s.left = x + "px"; s.top = y + "px"; if (w != null) s.width = w + "px"; if (h != null) s.height = h + "px"; };
  const image = (src, cls) => { const i = el("img", cls); i.src = src; i.alt = ""; i.draggable = false; return i; };

  // The windows on the desktop
  const wins = {};
  for (const id of FIRST) { const n = el("div", "win"); n.append(image(pic(id))); winBox.append(n); wins[id] = n; }
  const here = () => order;
  function frame(id) {
    const w = WINS[id], k = Math.min((small ? .92 : .5) * W / 1176, .8 * (H - 32) / 720), ww = w.w * k, hh = w.h * k, [cx, cy] = small ? w.sm : w.at;
    return { x: clamp(cx * W - ww / 2, 10, W - ww - 10), y: clamp(32 + cy * (H - 32) - hh / 2, 42, H - hh - 14), w: ww, h: hh, r: 16 * k };
  }
  function drawWins() {
    for (const id of FIRST) { const n = wins[id], f = frame(id); put(n, f.x, f.y, f.w, f.h); n.style.borderRadius = f.r + "px"; n.style.zIndex = 20 - order.indexOf(id); }
    front.textContent = APPS[WINS[here()[0]].app];
  }

  // The switcher, by the app's own measures (Look.swift, Layout.swift)
  const measure = b => { const m = { b, side: round(b * .34), top: round(b * .27), plate: round(b * .125), miniH: round(b * .78), gap: round(b * .36) }; m.pitch = b + 2 * m.plate + round(b * .08); m.dots = b + m.plate + 4; m.name = m.dots + 8; m.high = m.top + m.name + 27; return m; };
  function arrange() {
    tiles = [];
    for (const id of here()) { const a = WINS[id].app, t = tiles.find(x => x.app === a); if (t) t.wins.push(id); else tiles.push({ app: a, wins: [id] }); }
  }
  let nodes = {};
  function build() {
    over.replaceChildren(); nodes = { tiles: {}, pics: {} };
    for (const k of ["pane", "pill"]) over.append(nodes[k] = el("div", "glass " + k));
    over.append(nodes.mini = el("div", "mini"), nodes.place = el("div", "place", names.desktop), nodes.plate = el("div", "plate"));
    nodes.mini.append(image(file("wall")));
    nodes.minis = {}; for (const id of here()) nodes.mini.append(nodes.minis[id] = image(pic(id)));
    for (const t of tiles) {
      const n = el("div", "tile"), d = el("div", "dots"); n.append(image(file("i-" + t.app)), d); t.wins.forEach(() => d.append(el("i"))); n.dataset.win = t.wins[0]; n.dataset.app = t.app;
      over.append(nodes.tiles[t.app] = n);
    }
    over.append(nodes.name = el("div", "name"));
  }
  function draw(moving) {
    over.classList.toggle("move", moving && !calm.matches);
    const tile = tiles.find(t => t.wins.includes(sel)), aspect = clamp(W / H, .6, 2.4), room = W - (small ? 20 : 64);
    const wide = m => 2 * m.side + round(m.miniH * aspect) + m.gap + tiles.length * m.pitch - (m.pitch - m.b);
    const m = [56, 52, 48, 44, 40, 36, 32, 28].map(measure).find(x => wide(x) <= room) || measure(28), rw = wide(m), mw = round(m.miniH * aspect);
    // Pictures: the chosen one large, the others of the same app beside it.
    const pad = small ? 12 : 18, gap = small ? 12 : 18, foot = 37, tallest = clamp(H - 32 - m.high - 10 - foot - pad - (small ? 24 : 44), 96, 260), inner = room - 2 * pad;
    const size = (id, h) => { const w = WINS[id], k = Math.min(h * 1.75 / w.w, h / w.h); return [round(w.w * k), round(w.h * k)]; };
    let h = tallest, big, beside, all; nodes.worst = inner;
    for (; h > 60; h -= 4) { big = size(sel, h); beside = tile.wins.map(id => id === sel ? big : size(id, h * .74)); all = beside.reduce((s, x) => s + x[0], 0) + gap * (tile.wins.length - 1); const worst = Math.max(...tile.wins.map(id => size(id, h)[0] + tile.wins.filter(x => x !== id).reduce((s, x) => s + size(x, h * .74)[0], 0))) + gap * (tile.wins.length - 1); if (worst <= inner) { all = Math.max(all, 0); nodes.worst = worst; break; } }
    const tall = Math.max(...tile.wins.map(id => size(id, h)[1])), paneW = Math.max(nodes.worst, 160) + 2 * pad, paneH = pad + tall + foot;
    // The row stands where it stands, whatever app is chosen: nothing jumps under a finger.
    const most = pad + tallest + foot, top = round(32 + (H - 32 - most - 10 - m.high) / 2 + most + 10), mid = W / 2, left = round(mid - rw / 2);
    put(nodes.pane, round(mid - paneW / 2), top - 10 - paneH, paneW, paneH);
    put(nodes.pill, left, top, rw, m.high); nodes.pill.style.borderRadius = round(m.b * .225) + m.top + "px";
    put(nodes.mini, left + m.side, top + m.top + (m.b - m.miniH) / 2, mw, m.miniH); nodes.mini.style.borderRadius = round(m.b * .125) + "px";
    const q = mw / W;
    for (const id in nodes.minis) { const f = frame(id), n = nodes.minis[id]; put(n, f.x * q, f.y * m.miniH / H, f.w * q, f.h * q); n.style.zIndex = id === sel ? 30 : 20 - order.indexOf(id); }
    const label = mw + 2 * m.side >= names.desktop.length * 7 + 20; nodes.place.hidden = !label;
    put(nodes.place, left + m.side - 16, top + m.top + m.name, mw + 32);
    tiles.forEach((t, i) => {
      const n = nodes.tiles[t.app], x = left + m.side + mw + m.gap + i * m.pitch, y = top + m.top, on = t === tile;
      put(n, x, y, m.b, m.b); n.lastChild.style.top = m.dots + "px";
      [...n.lastChild.children].forEach((d, k) => { d.className = on && t.wins[k] === sel ? (t.wins.length > 1 ? "on long" : "on") : ""; });
      if (!on) return;
      put(nodes.plate, x - m.plate, y - m.plate, m.b + 2 * m.plate, m.b + 2 * m.plate); nodes.plate.style.borderRadius = round(m.b * .225) + m.plate + "px";
      nodes.name.textContent = APPS[t.app]; put(nodes.name, x + m.b / 2, y + m.name);
    });
    let x = round(mid - all / 2);
    for (const id in nodes.pics) if (!tile.wins.includes(id)) { const p = nodes.pics[id]; delete nodes.pics[id]; p.classList.add("gone"); p.under.classList.add("gone"); setTimeout(() => { p.remove(); p.under.remove(); }, moving ? 120 : 0); }
    tile.wins.forEach((id, i) => {
      let p = nodes.pics[id]; const [w, hh] = beside[i], on = id === sel;
      if (!p) { p = nodes.pics[id] = el("div", "pic" + (moving ? " new" : "")); p.append(image(pic(id))); p.dataset.win = id; p.under = el("div", "title" + (moving ? " new" : ""), WINS[id].title); over.append(p, p.under); }
      put(p, x, top - 10 - foot - hh, w, hh); p.classList.toggle("on", on && tile.wins.length > 1); p.under.classList.toggle("on", on); // On a phone only the chosen picture has its title, as wide as it needs.
      const tw = small ? Math.min(paneW - 16, 210) : w + 8; put(p.under, small ? clamp(x + w / 2 - tw / 2, mid - paneW / 2 + 8, mid + paneW / 2 - 8 - tw) : x - 4, top - 10 - foot + 6, tw); p.under.hidden = small && !on;
      x += w + gap;
    });
  }

  // What the keys do, as in the app: the first press goes to the app used before this one, letting go switches.
  const tell = (k, app) => { say.textContent = say.dataset[k].replace("{app}", app || ""); };
  const lit = on => { cmd.classList.toggle("down", on); cmd.setAttribute("aria-pressed", on); };
  const show = moving => { over.classList.toggle("on", open); if (open) { draw(moving); if (mine) ear.textContent = `${APPS[WINS[sel].app]}, ${WINS[sel].title}`; } };
  function start(back) { arrange(); const mine = WINS[here()[0]].app, t = back ? tiles.at(-1) : tiles.find(x => x.app !== mine); sel = t.wins[0]; open = true; build(); show(false); }
  function step(by) { const i = tiles.findIndex(t => t.wins.includes(sel)); sel = tiles[(i + by + tiles.length) % tiles.length].wins[0]; show(true); }
  function stepWin(by) { const w = tiles.find(t => t.wins.includes(sel)).wins; sel = w[(w.indexOf(sel) + by + w.length) % w.length]; show(true); }
  function commit() { open = false; order = [sel, ...order.filter(x => x !== sel)]; show(); drawWins(); const n = wins[sel]; n.classList.remove("up"); n.offsetWidth; n.classList.add("up"); tell("done", APPS[WINS[sel].app]); }
  function cancel() { clearTimeout(timer); held = null; lit(false); if (open) { open = false; show(); tell("esc"); } else tell("start"); }

  let held = null, timer = 0, run = 0;   // held: who keeps ⌘ down (null, "press", "stick", "auto", "demo")
  function letGo() { clearTimeout(timer); held = null; lit(false); if (open) commit(); else tell("start"); }
  const later = ms => { clearTimeout(timer); if (held === "auto") timer = setTimeout(() => $(".glass:hover", over) || tab.classList.contains("down") ? later(900) : letGo(), ms); };
  function press(back) {
    take(); if (!held || held === "demo") held = "auto";
    lit(true); stepped = true; if (open) step(back ? -1 : 1); else start(back);
    tell("open"); tab.classList.add("down"); clearTimeout(press.t); press.t = setTimeout(() => { if (!repeat) tab.classList.remove("down"); }, 140); later(1700);
  }
  const take = () => { mine = true; run++; };

  // ⌘: hold it like the real one, or press it once to keep it down and once more to let go.
  let since = 0, stepped = false, skipUp = false, space = false, repeat = 0;
  function cmdDown() { take(); clearTimeout(timer); if (held === "stick" || held === "demo" || held === "auto") { letGo(); skipUp = true; return; } held = "press"; since = performance.now(); stepped = false; lit(true); tell("now"); }
  function cmdUp() { if (skipUp) { skipUp = false; return; } if (held !== "press") return; if (stepped || performance.now() - since > 500) letGo(); else held = "stick"; }
  cmd.addEventListener("pointerdown", e => { if (e.button) return; cmd.focus({ preventScroll: true }); cmd.setPointerCapture(e.pointerId); cmdDown(); });
  for (const x of ["pointerup", "pointercancel"]) cmd.addEventListener(x, cmdUp);
  cmd.addEventListener("click", e => { if (e.detail === 0) { cmdDown(); cmdUp(); } });
  tab.addEventListener("pointerdown", e => { if (e.button) return; e.preventDefault(); tab.setPointerCapture(e.pointerId); (held === "press" ? cmd : tab).focus({ preventScroll: true }); press(false); repeat = setTimeout(function on() { press(false); repeat = setTimeout(on, 620); }, 520); });
  for (const x of ["pointerup", "pointercancel"]) tab.addEventListener(x, () => { clearTimeout(repeat); repeat = 0; tab.classList.remove("down"); later(1300); });
  tab.addEventListener("click", e => { if (e.detail === 0) { press(false); later(2200); } });
  // Safari takes the focus off a button that is clicked; the keys should go on working after a click.
  for (const k of [cmd, tab]) k.addEventListener("mousedown", e => e.preventDefault());
  // Space on ⌘ is ⌘ itself. Tab belongs to the desktop only while Space is really held down, so the focus is never caught.
  cmd.addEventListener("keydown", e => {
    if (e.key === " " || e.key === "Enter") { e.preventDefault(); if (!e.repeat) { space = true; cmdDown(); } }
    else if (e.key === "Tab" && space) { e.preventDefault(); press(e.shiftKey); }
  });
  cmd.addEventListener("keyup", e => { if ((e.key === " " || e.key === "Enter") && space) { space = false; cmdUp(); } });
  cmd.addEventListener("blur", () => { if (space) { space = false; cancel(); } });
  $("#deck").addEventListener("keydown", e => {
    if (!open) return; const by = { ArrowRight: [step, 1], ArrowLeft: [step, -1], ArrowDown: [stepWin, 1], ArrowUp: [stepWin, -1] }[e.key];
    if (by) { e.preventDefault(); take(); if (held === "demo") held = "auto"; stepped = true; by[0](by[1]); later(2200); } else if (e.key === "Escape") { e.preventDefault(); take(); space = false; cancel(); }
  });
  // The mouse, as in the app: pointing chooses, a click switches.
  const under = e => e.target.closest("[data-win]");
  over.addEventListener("pointermove", e => { const n = under(e); if (!open || !n || e.pointerType === "touch" || (!e.movementX && !e.movementY)) return; const id = n.dataset.win, same = n.dataset.app && n.dataset.app === WINS[sel].app; if (id === sel || same) return; take(); sel = id; show(true); });
  over.addEventListener("click", e => { const n = under(e); if (!open || !n) return; take(); if (!(n.dataset.app && n.dataset.app === WINS[sel].app)) sel = n.dataset.win; letGo(); });

  // It shows itself once, then waits with the switcher open.
  const wait = (ms, id) => new Promise(r => setTimeout(() => r(id === run), ms));
  const tap = () => { tab.classList.add("down"); setTimeout(() => tab.classList.remove("down"), 170); };
  function rest() { held = "demo"; lit(true); if (!open) start(); while (WINS[sel].app !== "safari") step(1); tell("turn"); }
  async function demo() {
    const id = ++run, go = ms => wait(ms, id); played = true;
    if (!await go(700)) return; held = "demo"; lit(true);
    if (!await go(520)) return; tap(); start(); tell("open"); if (!await go(1500)) return;
    for (let i = 0; i < 2; i++) { tap(); step(1); if (!await go(1100)) return; }
    letGo(); if (!await go(2000)) return;
    held = "demo"; lit(true); if (!await go(480)) return; tap(); start(); if (!await go(700)) return; tap(); rest();
  }
  let played = false;
  function layout() { const r = screen.getBoundingClientRect(); if (!r.width) return; const was = small; W = round(r.width); H = round(r.height); small = W < 620; if (was !== small && open) { arrange(); if (!here().includes(sel)) sel = tiles[0].wins[0]; build(); } drawWins(); show(false); }
  new ResizeObserver(layout).observe(screen); layout();
  night.addEventListener("change", () => { for (const id of FIRST) wins[id].firstChild.src = pic(id); if (open) { build(); show(false); } });
  if (calm.matches) rest();
  else new IntersectionObserver(([x], o) => {
    if (mine) return o.disconnect();
    if (x.isIntersecting && !played) demo(); else if (!x.isIntersecting && played && held !== "demo") { run++; rest(); o.disconnect(); }
  }, { threshold: .3 }).observe(stage);

  /* ---------- films over the stills ---------- */
  // build.mjs writes data-film only where the files are there. The still is the picture before and after, and wherever no film may play:
  // with Reduce Motion or Save-Data, and on a phone in the three previews, whose stills stand upright there while the films lie down.
  const thrift = matchMedia("(prefers-reduced-data: reduce)"), phone = matchMedia("(max-width: 620px)");
  const KINDS = { "av1.mp4": 'video/mp4; codecs="av01.0.12M.08"', mp4: "video/mp4" };
  const ICONS = '<svg class="r" width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3.6 7.2 5.4 5.4A6.5 6.5 0 1 1 3.5 10M3.6 3.2v4h4"/></svg><svg class="s" width="20" height="20" viewBox="0 0 20 20" aria-hidden="true"><rect x="5" y="5" width="10" height="10" rx="2" fill="currentColor"/></svg>';
  function film(box) {
    const upright = !!box.closest("#shots"), button = el("button", "again"); let video = null, broken = false, end = () => {};
    const may = () => !broken && !calm.matches && !thrift.matches && !navigator.connection?.saveData && !(upright && phone.matches);
    const runs = on => { box.classList.toggle("runs", on); button.setAttribute("aria-label", on ? names.stop : names.again); if (!on) end(); };
    const offer = () => { if (!button.isConnected) box.append(button); };
    // Takes the film away and ends its download; the still is what is left.
    function drop() { const v = video; video = null; if (v) { v.pause(); v.remove(); v.replaceChildren(); v.load(); } runs(false); if (!may()) button.remove(); }
    // Fetched here and not before: when it is to play for the first time.
    function load() {
      const v = video = el("video"), fail = () => { if (v === video) { broken = true; drop(); } };
      v.muted = v.playsInline = v.disablePictureInPicture = true; v.setAttribute("muted", ""); v.setAttribute("playsinline", ""); v.setAttribute("aria-hidden", "true"); v.preload = "auto";
      for (const x of box.dataset.formats.split(" ")) { const s = el("source"); s.src = `${box.dataset.film}-${night.matches ? "dark" : "light"}.${x}?v=${stage.dataset.v}`; s.type = KINDS[x]; v.append(s); }
      v.lastChild.addEventListener("error", fail); v.addEventListener("error", fail);
      v.addEventListener("playing", () => { if (v === video && !v.paused) { runs(true); offer(); } });
      v.addEventListener("ended", () => { if (v === video) runs(false); });
      box.append(v);
    }
    const stop = () => { video?.pause(); runs(false); };
    // Resolves when the film has ended, was stopped or can't play. A browser that refuses to start it by itself leaves the button.
    function play() {
      if (!may()) return Promise.resolve();
      end(); if (!video) load(); const v = video; v.currentTime = 0;
      return new Promise(ok => { end = ok; v.play().catch(e => { if (v === video && e.name === "NotAllowedError") offer(); ok(); }); });
    }
    button.type = "button"; button.innerHTML = ICONS; runs(false);
    button.addEventListener("click", () => { if (box.classList.contains("runs")) stop(); else play(); });
    return { box, may, play, stop, drop };
  }
  const films = $$(".film").map(film);
  for (const m of [night, calm, phone, thrift]) m.addEventListener("change", () => films.forEach(f => f.drop()));
  // The two small ones play when they are reached, one after the other and never side by side.
  let turn = Promise.resolve();
  films.filter(f => f.box.closest(".mosaic")).forEach(f => {
    let near = false, done = false;
    new IntersectionObserver(([x]) => {
      near = x.intersectionRatio >= .6; if (!x.isIntersecting) f.stop();
      if (near && !done) turn = turn.then(() => { if (near && !done) { done = true; return f.play(); } });
    }, { threshold: [0, .6] }).observe(f.box);
  });

  /* ---------- the three previews ---------- */
  const tabs = $$(".tabs [role=tab]"), bar = $(".tabs"); let at = 2, chosen = false;
  function pick(i, focus) {
    at = i; tabs.forEach((t, k) => { t.setAttribute("aria-selected", k === i); t.tabIndex = k === i ? 0 : -1; $("#" + t.getAttribute("aria-controls")).classList.toggle("on", k === i); });
    bar.style.setProperty("--x", tabs[i].offsetLeft + "px"); bar.style.setProperty("--w", tabs[i].offsetWidth + "px"); if (focus) tabs[i].focus();
  }
  const reel = tabs.map(t => films.find(f => f.box.parentNode.id === t.getAttribute("aria-controls")));
  const roll = () => { reel.forEach((f, i) => { if (i !== at) f?.stop(); }); reel[at]?.play(); };
  tabs.forEach((t, i) => {
    t.addEventListener("click", () => { chosen = true; pick(i); roll(); });
    t.addEventListener("keydown", e => { const d = { ArrowRight: 1, ArrowLeft: -1, Home: -i, End: tabs.length - 1 - i }[e.key]; if (d == null) return; e.preventDefault(); chosen = true; pick((i + d + tabs.length) % tabs.length, true); roll(); });
  });
  pick(2); new ResizeObserver(() => pick(at)).observe(bar); document.fonts?.ready.then(() => pick(at));
  // The pictures are fetched before the section is reached and painted together with their panel, so that no empty one is shown.
  const stills = $$("#shots img"), ready = new Promise(ok => new IntersectionObserver(([x], o) => {
    if (!x.isIntersecting) return; o.disconnect();
    stills.forEach(i => { i.loading = "eager"; i.decoding = "sync"; });
    Promise.all(stills.map(i => i.decode().catch(() => {}))).then(ok);
  }, { rootMargin: "900px" }).observe($("#shots")));
  // When the section is reached, the film of the chosen preview plays once. Without films the stills are shown once, one after the other.
  if (!calm.matches) new IntersectionObserver(([x], o) => {
    if (!x.isIntersecting) return; o.disconnect(); if (chosen) return;
    if (reel.some(f => f?.may())) { reel[at]?.play(); return; }
    ready.then(() => [[0, 500], [1, 2700], [2, 5300]].forEach(([i, ms]) => setTimeout(() => { if (!chosen) pick(i); }, ms)));
  }, { threshold: .45 }).observe($("#shots"));

  // A link to the first start opens the answer too.
  const first = $("#first"), unfold = () => { first.open = true; };
  $$('a[href="#first"]').forEach(a => a.addEventListener("click", unfold)); if (location.hash === "#first") unfold();

  /* ---------- things arrive once, when they are reached ---------- */
  $$(".faq details").forEach((d, i) => d.style.setProperty("--k", i)); $$(".mosaic article").forEach((a, i) => a.style.setProperty("--k", i));
  const late = $$("main section:not(.hero) h2, .bar, .shots, .mosaic article, .more .one, .stx > :not(h2), .safe .vis, .get > :not(h2), .faq details"); late.forEach(x => x.classList.add("late"));
  const io = new IntersectionObserver(xs => xs.forEach(x => { if (x.isIntersecting) { io.unobserve(x.target); x.target.classList.add("in"); } }), { threshold: .15 }); late.forEach(x => io.observe(x));
})();
