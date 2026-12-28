const GH = 'https://github.com/KorelUyar/';
const APPLE = '<svg viewBox="0 0 170 170" aria-hidden="true"><path d="M150.4 130.3c-2.4 5.5-5.2 10.6-8.5 15.3-4.5 6.4-8.1 10.8-10.9 13.3-4.4 4-9 6-14 6.2-3.6 0-7.9-1-12.9-3.1-5-2.1-9.7-3.1-13.9-3.1-4.4 0-9.2 1-14.3 3.1-5.1 2.1-9.3 3.2-12.4 3.3-4.8.2-9.5-1.9-14.2-6.3-3-2.6-6.8-7.1-11.3-13.5-4.8-6.8-8.8-14.7-11.900-23.7C23.5 112 21.8 102.6 21.8 93.5c0-10.4 2.2-19.4 6.7-26.9 3.5-6 8.2-10.8 14.1-14.2 5.9-3.5 12.2-5.3 19.1-5.4 3.8 0 8.7 1.2 14.8 3.5 6.1 2.3 10 3.4 11.7 3.4 1.3 0 5.6-1.3 12.9-4 6.9-2.5 12.8-3.5 17.6-3.100 13 1.1 22.8 6.2 29.3 15.5-11.6 7.1-17.4 16.900-17.3 29.6.1 9.9 3.7 18.1 10.7 24.6 3.2 3 6.8 5.4 10.7 7.1-.9 2.5-1.8 4.9-2.7 7.2zM120.6 7.4c0 7.8-2.8 15-8.5 21.7-6.8 7.9-15 12.5-23.9 11.8-.1-.9-.2-1.9-.2-3 0-7.4 3.2-15.4 9-21.9 2.9-3.3 6.5-6 10.9-8.2 4.4-2.2 8.6-3.4 12.5-3.6.1 1.1.2 2.1.2 3.2z"/></svg>';
const WIN = '<svg viewBox="0 0 88 88" aria-hidden="true"><path d="M0 12.4 35.7 7.5v34.5H0zM40 6.9 87.3 0v41.6H40zM0 45.7h35.7v34.6L0 75.3zM40 46.2h47.3V88L40 81.3z"/></svg>';
const fn = (a, b, c = '') => `<span class="fn">${a}<em>${b}</em>${c}</span>`;
// SeeSwitch keeps its version and address in seeswitch/config.json; scripts/build-site.mjs writes them into the next line.
const SEESWITCH = { version: '', size: '', download: '' };
const SLIDELIGHT = { version: '', size: '', download: '' }; // the same, from slidelight/config.json
// One list. Swap an icon path here when the new icons are picked. An app without a download address is not shown.
const APPS = [
  { id: 'rewarp', name: 'Rewarp', icon: 'assets/home/rewarp.png', rw: true, ver: '0.1.7', size: '10.7 MB', wash: '#e8f0fd', acc: '#0a66f0',
    line: 'Rename a file in Finder, and it really becomes that file.',
    mac: GH + 'rewarp/releases/latest/download/Rewarp.dmg', page: 'https://rewarp.uyarid.com',
    feats: [
      [fn('letter', '.en', '.docx'), 'Translate by renaming', 'Add a language to the name and Word, PowerPoint or Excel keeps its layout.'],
      [`<span class="fn">Scans<s>to</s>Scans<em>.pdf</em></span>`, 'A folder becomes one PDF', 'Its pictures and PDFs, in Finder’s order.'],
      [`<span class="fn">holiday<em>.heic</em></span>`, 'Undo by renaming back', 'Changed your mind? The original comes back.'] ],
    shots: ['s/rw-translate.webp', { video: 's/rw-finder.mp4', poster: 's/rw-finder.webp' }, 's/rw-folder.webp'], pos: [-60, 40, 0] },
  { id: 'seeswitch', name: 'SeeSwitch', icon: 'assets/home/seeswitch.png', ver: SEESWITCH.version, size: SEESWITCH.size, wash: '#eff6df', acc: '#006a52',
    line: 'Press ⌘Tab and see your windows before you switch.',
    mac: SEESWITCH.download, page: 'https://seeswitch.uyarid.com', src: false,
    feats: [
      ['<span class="fn">⌘<em>Tab</em></span>', 'Windows, not only icons', 'Let go of ⌘ on the window you want.'],
      ['<div class="mini"><div><b>Pictures</b><span>above the row</span></div><div><b>Full size</b><span>where it is</span></div></div>', 'Three previews', 'Or icons only, as in Apple’s switcher.'],
      ['<div class="fld"><small>While you hold ⌘</small><span>lake</span></div>', 'Type to search', 'A few letters, and only what fits is left.'] ],
    shots: ['s/seeswitch-icons.webp', 's/seeswitch-thumbnails.webp', 's/seeswitch-full.webp'], pos: [-50, 50, 60] },
  { id: 'slidelight', name: 'Slidelight', icon: 'assets/home/slidelight.png', ver: SLIDELIGHT.version, size: SLIDELIGHT.size, wash: '#fdf1e6', acc: '#2f6fb5',
    line: 'Slide along the edges of your trackpad, tap its corners twice, and choose what happens.',
    mac: SLIDELIGHT.download, page: 'https://slidelight.uyarid.com', src: false,
    feats: [
      ['<div class="mini"><div><b>Right edge</b><span>volume</span></div><div><b>Top left corner</b><span>Mission Control</span></div></div>', 'Eight zones', 'Four edges to slide along, four corners to tap twice.'],
      ['<span class="fn">⌘<em>⇧4</em></span>', 'Any key you like', 'Also the ones macOS already uses.'],
      ['<div class="fld"><small>Top edge in Safari</small><span>Tabs</span></div>', 'Different in every app', 'It changes with the app in front, and back again.'] ],
    shots: ['s/slidelight-app.webp', 's/slidelight-main.webp', 's/slidelight-size.webp'], pos: [-45, 45, 90] },
  { id: 'roomy', name: 'Roomy', icon: 'assets/home/roomy.webp', ver: '0.4.3', size: '7.4 MB', wash: '#e6f2fc', acc: '#2a8ff7',
    line: 'See how your computer is doing, what fills its disk and what should not be on it.',
    mac: GH + 'roomy/releases/download/v0.4.3/Roomy-macOS.dmg', win: GH + 'roomy/releases/download/v0.4.3/Roomy-Windows-Setup.exe',
    feats: [
      ['<div class="ring"><i>71</i></div>', 'One number for the computer', 'A score out of 100, and the few things that pull it down.'],
      ['<div class="bar"><div><i data-v="width:46%"></i><i data-v="width:24%"></i></div><small>32.1 GB safe to remove</small></div>', 'Clean up what you won’t miss', 'Trash, caches, old downloads. Everything safe, in one go.'],
      ['<div class="mini"><div><b>iMovie</b><span>3.9 GB</span></div><div><b>GarageBand</b><span>1.1 GB</span></div></div>', 'Every app with its size', 'And when you last opened it.'] ],
    shots: ['s/roomy-cleanup-light.webp', 's/roomy-health-light.webp', 's/roomy-apps-light.webp'], pos: [-40, 50, 120] },
  { id: 'blanko', name: 'Blanko', icon: 'assets/home/blanko.webp', ver: '0.2.3', size: '2.1 MB', wash: '#e8ecfb', acc: '#2847d6', line: 'Fill in any PDF form. An assistant explains each field and writes the answer in.', mac: GH + 'blanko/releases/download/v0.2.3/Blanko.zip', feats: [
      ['<div class="fld"><small>Full name</small><span>Mia Keller</span></div>', 'Click a field and type', 'Every form field works, and Save keeps it a normal PDF.'],
      ['<div class="say">This asks for your birth date, written as day, month, year.</div>', 'An assistant for each field', 'It explains what a field wants, or solves the page and writes the answers in.'],
      ['<span class="fn">⌘<em>Z</em></span>', 'Undo and rotated pages', 'Take back any step. Sideways scans turn the right way.'] ], shots: ['s/blanko-form-light.webp', 's/blanko-solve-light.webp', 's/blanko-explain-light.webp'], pos: [30, 40, 240] },
  { id: 'stapel', name: 'Stapel', icon: 'assets/home/stapel.webp', ver: '1.3.3', size: '228.8 MB', wash: '#e5f1ec', acc: '#1d6b52', line: 'Your Edubase school books, downloaded and ready to read offline.', mac: GH + 'stapel/releases/download/v1.3.3/Stapel-macOS.zip', win: GH + 'stapel/releases/download/v1.3.3/Stapel-Windows-Setup.exe', feats: [
      ['<div class="books"><i data-v="background:#3f6fd8"></i><i data-v="background:#d9773a"></i><i data-v="background:#2f9a72"></i><small>4 books, offline</small></div>', 'Your books, offline', 'Every book on your Edubase account, ready without internet.'],
      ['<span class="fn">photosynthesis <em>uses light</em></span>', 'Write on the pages', 'Pen, highlighter and typed notes, backed up on your computer.'],
      ['<span class="fn">Chapters 3–5<em>.pdf</em></span>', 'Save as PDF', 'A whole book, some chapters or a range of pages.'] ], shots: ['s/stapel-library-light.webp', 's/stapel-reader-light.webp', 's/stapel-chapters-light.webp'], pos: [50, 50, 360] },
  { id: 'aced', name: 'Aced', icon: 'assets/home/aced.webp', ver: '0.8.3', size: '228.9 MB', wash: '#fcebe2', acc: '#d9531e', line: 'Practise for an exam with questions made from your own notes and books.', mac: GH + 'aced/releases/download/v0.8.3/Aced-macOS.zip', feats: [
      ['<div class="say">Which part of the cell makes energy?</div>', 'Questions from your notes', 'Drop in your notes or a book, and Aced asks you about them.'],
      ['<div class="say"><b>First the idea:</b> mitochondria turn food into energy.</div>', 'The explanation first', 'It explains a topic before it asks, so you learn and then practise.'],
      ['<div class="score"><b>5.5</b><small>of 6</small></div>', 'A score like the real exam', 'At the end you see your grade and what to look at again.'] ], shots: ['s/aced-exam-light.webp', 's/aced-helper-light.webp', 's/aced-result-light.webp'], pos: [-40, -30, 180] },
  { id: 'tailbolt', name: 'Tailbolt', icon: 'assets/home/tailbolt.webp', ver: '2.3.7', size: '4.8 MB', wash: '#ece8f9', acc: '#5a3fc0', line: 'Send files of any size to any device on your tailnet, even to friends.', mac: GH + 'tailbolt/releases/download/v2.3.7/Tailbolt.zip', feats: [
      ['<span class="fn">Vacation 2026 <em>18 GB</em></span>', 'Any size', 'Whole folders, many gigabytes, straight to the other device.'],
      ['<div class="mini"><div><b>Lena\u2019s MacBook</b><span>friend</span></div><div><b>home-server</b><span>yours</span></div></div>', 'To friends too', 'Send to anyone on your tailnet, with a short note.'],
      ['<div class="upd"><b>Tailbolt 2.4 is available</b><span>Update</span></div>', 'Updates itself', 'It checks GitHub once a day and offers the update in the menu.'] ], shots: ['s/tailbolt-send-1-light.webp', 's/tailbolt-receive-1-light.webp', 's/tailbolt-menu-1-light.webp'], pos: [40, -30, 300] },
].filter(a => a.mac);
APPS.forEach(a => a.feats.forEach(f => f[0] = f[0].replace('APPLEMARK', APPLE).replace('WINMARK', WIN)));
const small = matchMedia('(max-width: 860px)').matches, calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
document.getElementById('tiles').innerHTML = APPS.map((a, i) => { const [dx, dy, d] = a.pos, n = APPS.length, row = small ? Math.ceil(n / 2) : n, k = i % row, last = small && i >= row ? n - row : row, off = Math.abs(k - (last - 1) / 2), near = last % 2 ? 0 : .5, bend = (off * off - near * near) / (((last - 1) / 2) ** 2 - near * near || 1), y = Math.floor(i / row) * 118 + Math.floor(bend * (small ? 14 : 44));
  return `<a class="tile${a.rw ? ' rw' : ''}" href="#${a.id}" aria-label="${a.name}" data-v="--at:${k - (last - 1) / 2};--n:${row};--y:${y}px;--dx:${dx}px;--dy:${dy}px;--d:${d}ms"><img src="${a.icon}" alt=""></a>`; }).join('');
const shot = (a, s, i) => typeof s === 'string' ? `<img src="assets/home/${s}" alt="${a.name} screen ${i + 1}" loading="lazy" class="reveal" data-v="--dd:${i * .12}s">`
  : `<video class="reveal" data-v="--dd:${i * .12}s" src="assets/home/${s.video}" poster="assets/home/${s.poster}" muted playsinline preload="none" aria-label="${a.name} at work"></video>`;
document.getElementById('apps').innerHTML = APPS.map(a => `<section class="app" id="${a.id}" data-v="--wash:${a.wash};--acc:${a.acc}"><div class="panel">
  <div class="reveal"><div class="icw"><img class="${a.rw ? 'rw' : ''}" src="${a.icon}" alt=""></div><h2>${a.name}</h2><p class="line">${a.line}</p>
  <div class="acts"><a class="dl" href="${a.mac}">${APPLE}Download</a>${a.win ? `<a class="dl soft" href="${a.win}">${WIN}Download</a>` : ''}</div></div>
  ${a.feats.length ? `<div class="feats">${a.feats.map(([g, t, s], i) => `<div class="feat reveal" data-v="--dd:${i * .1}s"><div class="gl">${g}</div><b>${t}</b><span>${s}</span></div>`).join('')}</div>` : ''}
  <div class="shots${a.rw ? ' rw' : ''}">${a.shots.map((s, i) => shot(a, s, i)).join('')}</div>
  <p class="facts">Version ${a.ver}${a.size ? `, ${a.size}` : ""}${a.src === false ? '' : `. <a href="${GH + a.id}">Source on GitHub</a>`}${a.page ? `. <a href="${a.page}">More about ${a.name}</a>` : ''}</p>
</div></section>`).join('');
document.querySelectorAll('[data-v]').forEach(n => n.dataset.v.split(';').forEach(d => { const k = d.indexOf(':'); n.style.setProperty(d.slice(0, k).trim(), d.slice(k + 1).trim()); }));
requestAnimationFrame(() => requestAnimationFrame(() => document.getElementById('hero').classList.add('in')));
const io = new IntersectionObserver(es => es.forEach(e => { if (!e.isIntersecting) return; const n = e.target; n.classList.add('on'); io.unobserve(n);
  if (n.tagName === 'VIDEO' && !calm) setTimeout(() => n.play().catch(() => {}), 900); }), { rootMargin: '0px 0px -12% 0px' });
document.querySelectorAll('.reveal').forEach(n => calm ? n.classList.add('on') : io.observe(n));
