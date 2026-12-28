// The page is a trackpad. Its edges take a slide (mouse, trackpad or finger), its corners two taps, and each does the same as in the app, only to this page.
const $ = id => document.getElementById(id), body = document.body, root = document.documentElement, pad = $('pad'), desks = $('main'), rim = $('rim'), finger = $('finger'), say = $('say');
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches, clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
let sayTimer; const tell = t => { say.textContent = t; say.classList.add('on'); clearTimeout(sayTimer); sayTimer = setTimeout(() => say.classList.remove('on'), 1900); };

// A small tune, made here, so there is something to turn up. It starts only when somebody taps for it.
const tune = {
  steps: 128, beat: .23, at: 0, on: false, level: .3,
  chords: [[41, 60, 64, 69], [40, 59, 62, 67], [38, 57, 60, 65], [36, 55, 59, 64], [41, 60, 65, 69], [43, 59, 62, 69], [45, 60, 64, 67], [43, 58, 62, 65]],
  start() {
    if (!this.ctx) {
      const c = this.ctx = new (window.AudioContext || window.webkitAudioContext)(); this.out = c.createGain(); this.set(this.level);
      const f = c.createBiquadFilter(); f.type = 'lowpass'; f.frequency.value = 2600; const d = c.createDelay(1), w = c.createGain(); d.delayTime.value = this.beat * 3; w.gain.value = .28;
      this.bus = c.createGain(); this.bus.connect(f); f.connect(this.out); f.connect(d); d.connect(w); w.connect(d); w.connect(this.out); this.out.connect(c.destination);
    }
    this.ctx.resume(); this.on = true; $('stop').hidden = false; $('play').setAttribute('aria-pressed', true); this.next = this.ctx.currentTime + .06; this.timer = setInterval(() => this.fill(), 60);
  },
  stop() { this.on = false; clearInterval(this.timer); this.ctx?.suspend(); $('stop').hidden = true; $('play').setAttribute('aria-pressed', false); },
  set(v) { this.level = v; if (this.out) this.out.gain.setTargetAtTime(v * v * .9, this.ctx.currentTime, .02); },
  note(m, t, len, g, type) {
    const c = this.ctx, o = c.createOscillator(), e = c.createGain(); o.type = type; o.frequency.value = 440 * 2 ** ((m - 69) / 12);
    e.gain.setValueAtTime(0, t); e.gain.linearRampToValueAtTime(g, t + .012); e.gain.exponentialRampToValueAtTime(.0004, t + len); o.connect(e); e.connect(this.bus); o.start(t); o.stop(t + len + .05);
  },
  // iOS stops the sound in the background and doesn't always start it again. If it stays silent, the button must not say it plays.
  wake() { if (!this.on || this.ctx.state === 'running') return; this.ctx.resume().catch(() => {}); setTimeout(() => { if (this.on && !document.hidden && this.ctx.state !== 'running') this.stop(); }, 1000); },
  fill() {
    if (this.next < this.ctx.currentTime) this.next = this.ctx.currentTime + .06;     // timers slept: go on from here, not all missed notes at once
    while (this.next < this.ctx.currentTime + .2) {
      const s = this.at, ch = this.chords[Math.floor(s / 16) % 8], k = s % 16;
      if (k === 0) this.note(ch[0], this.next, 3, .34, 'sine');
      if (k === 10) this.note(ch[0] + 7, this.next, 1.4, .2, 'sine');
      if ([0, 3, 6, 8, 11, 14].includes(k)) this.note(ch[1 + (k * 5 + s) % 3] + (k === 6 || k === 14 ? 12 : 0), this.next, 1.1, .16, 'triangle');
      this.next += this.beat; this.at = (s + 1) % this.steps; show(edges.jump, this.at / this.steps);
    }
  },
};
const clockOf = f => { const s = Math.round(f * tune.steps * tune.beat); return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`; };

// What an edge does: `set` gets 0 to 1 and returns what the line at the bottom says.
const name = e => e.querySelector('em').textContent, room = () => root.scrollHeight - innerHeight;
const edges = {
  volume: { el: $('volume'), at: .3, set(v) { tune.set(v); return `${name(this.el)} ${Math.round(v * 100)} %`; } },
  light: { el: $('light'), at: matchMedia('(prefers-color-scheme: dark)').matches ? .12 : 1, set(v) { const n = 1 - v, dark = n * n * (3 - 2 * n); root.style.setProperty('--dark', dark); body.classList.toggle('is-night', dark > .5); return `${name(this.el)} ${Math.round(v * 100)} %`; } },
  jump: { el: $('jump'), at: 0, set(v) { tune.at = Math.round(v * (tune.steps - 1)); return tune.on ? `${clockOf(v)} / ${clockOf(1)}` : body.dataset.silent; } },
  move: { el: $('move'), at: 0, set(v) { scrollTo({ top: v * room(), behavior: 'instant' }); return desk().dataset.name; } },
};
const desk = () => [...desks.children].findLast(d => d.offsetTop <= scrollY + innerHeight / 2) ?? desks.firstElementChild;
function show(e, v) { e.at = v; e.el.style.setProperty('--at', v); e.el.setAttribute('aria-valuenow', Math.round(v * 100)); }
function turn(e, v) { v = clamp(v); show(e, v); tell(e.set(v)); }

let touched = false;
for (const e of Object.values(edges)) {
  const el = e.el, up = el.classList.contains('v'); show(e, e.at);
  let last = null, way = 0, live = false;
  const put = p => { const r = rim.getBoundingClientRect(), b = el.getBoundingClientRect(), t = up ? [el.classList.contains('right') ? b.right - 18 : b.left + 18, p.clientY] : [p.clientX, el.classList.contains('top') ? b.top + 18 : b.bottom - 18]; finger.style.translate = `${t[0] - r.left}px ${t[1] - r.top}px`; finger.classList.add('on'); };
  const begin = p => { touched = true; last = up ? p.clientY : p.clientX; way = 0; live = false; put(p); };
  const end = () => { last = null; live = false; el.classList.remove('on'); finger.classList.remove('on'); };
  el.addEventListener('pointerenter', p => p.pointerType !== 'touch' && begin(p));
  el.addEventListener('pointerdown', p => { el.setPointerCapture(p.pointerId); begin(p); p.preventDefault(); });
  el.addEventListener('pointermove', p => {
    if (last === null) return; put(p);
    const now = up ? p.clientY : p.clientX, d = (up ? last - now : now - last) / (up ? el.clientHeight : el.clientWidth); last = now; way += Math.abs(d);
    if (!live && way < .05) return;                        // crossing it isn't sliding along it
    live = true; el.classList.add('on'); turn(e, e.at + d * 1.15);
  });
  el.addEventListener('pointerleave', p => { if (!el.hasPointerCapture(p.pointerId)) end(); });
  el.addEventListener('pointerup', p => { if (p.pointerType === 'touch' || !el.matches(':hover')) end(); }); el.addEventListener('pointercancel', end);
  el.addEventListener('keydown', k => { const s = { ArrowUp: .05, ArrowRight: .05, ArrowDown: -.05, ArrowLeft: -.05, Home: -1, End: 1 }[k.key]; if (s) { k.preventDefault(); turn(e, e.at + s); } });
}
function scrolled() {
  show(edges.move, room() ? clamp(scrollY / room()) : 0); const away = scrollY > innerHeight * .35;
  rim.classList.toggle('away', away);
  const below = desk().id !== 'start'; rim.classList.toggle('below', below); body.classList.toggle('is-sky', !below); $('frame').classList.toggle('sky', !below); $('frame').classList.toggle('washed', desk().classList.contains('wash'));
}
addEventListener('scroll', scrolled, { passive: true }); scrolled(); edges.light.set(edges.light.at);

// A real small copy of a part of the page.
function mini(d) {
  const m = document.createElement('span'), c = d.cloneNode(true), w = innerWidth; m.className = 'mini'; c.inert = true; c.removeAttribute('id'); c.querySelectorAll('[id]').forEach(x => x.removeAttribute('id')); c.querySelectorAll('video').forEach(x => x.remove());
  c.style.cssText = `width:${w}px;min-height:0;height:${w / 1.55}px;overflow:hidden`; m.append(c);
  requestAnimationFrame(() => { c.style.transform = `scale(${m.clientWidth / w})`; }); return m;
}
let back;
const corners = {
  mission() {
    const o = $('over'); back = document.activeElement; o.replaceChildren(...[...desks.children].map(d => { const b = document.createElement('button'); b.type = 'button'; b.className = 'tile'; b.append(mini(d), d.dataset.name); b.onclick = () => { o.hidden = true; d.scrollIntoView({ behavior: 'instant' }); }; return b; }));
    o.hidden = false; o.firstChild.focus({ focusVisible: false });
  },
  play() { tune.on ? tune.stop() : tune.start(); },
  shot() { pad.classList.remove('flash'); void pad.offsetWidth; pad.classList.add('flash'); const m = mini(desk()); $('snap').replaceChildren(m); setTimeout(() => m.remove(), 3500); },
  lock() { back = document.activeElement; $('clock').textContent = new Date().toLocaleTimeString(document.documentElement.lang === 'de' ? 'de-CH' : 'en-GB', { hour: '2-digit', minute: '2-digit' }); body.classList.add('is-locked'); $('locked').hidden = false; $('locked').focus({ focusVisible: false }); },
};
for (const [id, act] of Object.entries(corners)) {
  const el = $(id); let t = 0;
  el.addEventListener('click', c => {
    touched = true;
    if (c.detail === 0 || c.timeStamp - t < 450) { t = 0; el.classList.remove('once'); return act(), c.detail && el.blur(); }     // keyboards and screen readers need only one
    t = c.timeStamp; el.classList.add('once'); setTimeout(() => { if (t === c.timeStamp) { el.classList.remove('once'); tell(body.dataset.once); } }, 450);
  });
}
const unlock = () => { $('locked').hidden = true; body.classList.remove('is-locked'); back?.focus({ focusVisible: false }); };
$('locked').addEventListener('click', unlock); $('over').addEventListener('click', e => { if (e.target === $('over')) $('over').hidden = true; });
addEventListener('keydown', k => { if (!$('locked').hidden) { k.preventDefault(); unlock(); } else if (k.key === 'Escape') $('over').hidden = true; }, true);
$('stop').addEventListener('click', () => tune.stop());
document.addEventListener('visibilitychange', () => document.hidden || tune.wake()); addEventListener('pageshow', () => tune.wake());

// Shows once how it's done, unless somebody was faster.
if (!calm) setTimeout(() => {
  if (touched || scrollY > 40) return; const e = edges.volume, b = e.el.getBoundingClientRect(), r = rim.getBoundingClientRect(), t0 = performance.now(); finger.classList.add('on'); e.el.classList.add('on');
  requestAnimationFrame(function go(t) {
    if (touched || scrollY > 40) { if (!touched) finger.classList.remove('on'); return e.el.classList.remove('on'); } const k = clamp((t - t0) / 2000), s = (1 - Math.cos(k * Math.PI * 3)) / 2 * .5 + .25 * k;
    finger.style.translate = `${b.right - 18 - r.left}px ${b.bottom - r.top - (.2 + s * .75) * b.height}px`; show(e, .3 + s * .6);
    if (k < 1) requestAnimationFrame(go); else setTimeout(() => { if (!touched) { finger.classList.remove('on'); e.el.classList.remove('on'); } }, 350);
  });
}, 1400);

// Press any key: it is shown large and lands in the next corner of the small trackpad. Nothing is kept from the browser except the space bar, which would scroll away.
const signs = { ' ': '␣', Enter: '↩', Tab: '⇥', Backspace: '⌫', Delete: '⌦', Escape: 'Esc', ArrowLeft: '←', ArrowRight: '→', ArrowUp: '↑', ArrowDown: '↓', Home: '↖', End: '↘', PageUp: '⇞', PageDown: '⇟', CapsLock: '⇪', Dead: '´', Meta: '⌘', Shift: '⇧', Alt: '⌥', Control: '⌃', AltGraph: '⌥' };
const spots = [...document.querySelectorAll('.toy > span')]; let turnOf = 0, alone = null, tried = false;
function land(list) {
  $('caps').replaceChildren(...list.map(x => { const c = document.createElement('span'); c.className = 'cap'; c.textContent = x; return c; }));
  spots[turnOf].textContent = list.join(''); turnOf = (turnOf + 1) % 4;
}
const seen = d => { const r = d.getBoundingClientRect(); return r.top < innerHeight * .55 && r.bottom > innerHeight * .45; };
const listens = () => seen($('keys')) && $('locked').hidden && $('over').hidden, mods = k => [k.ctrlKey && '⌃', k.altKey && '⌥', k.shiftKey && '⇧', k.metaKey && '⌘'].filter(Boolean);
addEventListener('keydown', k => {
  if (!listens() || k.repeat || k.target.closest?.('.edge, .corner')) return; tried = true;
  if (['Meta', 'Shift', 'Alt', 'Control', 'AltGraph'].includes(k.key)) { alone = k.key; return; }
  alone = null; if (k.key === ' ' && k.target === body) k.preventDefault();
  const letter = k.altKey && /^(Key|Digit)/.test(k.code) ? k.code.replace(/Key|Digit/, '') : k.key;
  land([...mods(k), signs[letter] ?? (letter.length === 1 ? letter.toUpperCase() : letter)]);
});
addEventListener('keyup', k => { if (alone === k.key && listens()) { land([signs[k.key]]); } alone = null; });
// Until somebody presses one, a few show what is possible.
const some = [['⌘', '⇥'], ['F5'], ['⇧', '⌘', '4'], ['⌥'], ['⌘', '␣'], ['§'], ['⌘', '⇥']]; let n = 0;
land(some[n++]); if (!calm) setInterval(() => { if (!tried && seen($('keys')) && !document.hidden) land(some[n++ % some.length]); }, 1700); else while (n < 4) land(some[n++]);

// The recording of the real window plays while it is in view. Without one, or with Reduce Motion or Save-Data, the picture stays.
const night = matchMedia('(prefers-color-scheme: dark)');
if (!calm && !navigator.connection?.saveData) for (const f of document.querySelectorAll('[data-film]')) {
  const v = document.createElement('video'); Object.assign(v, { muted: true, loop: true, playsInline: true, preload: 'none' }); v.setAttribute('aria-hidden', 'true');
  const pick = () => { v.src = `${f.dataset.film}-${night.matches ? 'dark' : 'light'}.mp4`; }; pick(); night.addEventListener('change', pick);
  v.addEventListener('playing', () => f.contains(v) || f.append(v), { once: true });
  new IntersectionObserver(([x]) => x.isIntersecting ? v.play().catch(() => {}) : v.pause(), { threshold: .3 }).observe(f);
}
