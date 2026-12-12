// uyarid.com — what the page does: keeps the two lists up to date and runs
// the pictures of each app. What the lists say is in render.js.
//
// The page arrives complete (scripts/build-site.mjs writes the lists into
// index.html). Here it is compared with data.json and then with the GitHub
// API, and only redrawn where something changed.

const USER = "KorelUyar";
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

function visitorOS() {
  const p = (navigator.userAgentData?.platform || navigator.platform || "").toLowerCase();
  const ua = navigator.userAgent.toLowerCase();
  if (/iphone|ipad|android/.test(ua)) return "mobile";
  if (p.includes("mac")) return "mac";
  if (p.includes("win")) return "win";
  return "other";
}

// -------------------------------------------------------------------- theme
// Light or dark (boot.js has already put a stored choice on the page). The
// pictures come in both, so the screenshots match the page.

const systemDark = window.matchMedia("(prefers-color-scheme: dark)");
const isDark = () => (document.documentElement.dataset.theme ?? (systemDark.matches ? "dark" : "light")) === "dark";
const themed = (url) => (isDark() ? url.replace("-light.webp", "-dark.webp") : url.replace("-dark.webp", "-light.webp"));

function paintTheme() {
  document.querySelector(".theme")?.setAttribute("aria-pressed", String(isDark()));
  for (const img of document.querySelectorAll(".app img[src]")) {
    const src = themed(img.getAttribute("src"));
    if (src !== img.getAttribute("src")) img.src = src;
  }
  for (const node of document.querySelectorAll(".app [data-src]")) node.dataset.src = themed(node.dataset.src);
  for (const link of document.querySelectorAll(".app a.zoom, .app a.thumb")) link.href = themed(link.getAttribute("href"));
}
document.querySelector(".theme")?.addEventListener("click", () => {
  const next = isDark() ? "light" : "dark";
  window.uyaridTheme?.(next);
  try {
    localStorage.setItem("uyarid.theme", next);
  } catch {
    /* no storage: it holds for this visit */
  }
  paintTheme();
});
systemDark.addEventListener("change", paintTheme);
paintTheme();

// ------------------------------------------------------------------ gallery
// Per app: a list of what there is to see, the big picture of the chosen
// line, and every picture small underneath. While the block is on screen the
// pictures change by themselves, every few seconds, round and round, and the
// chosen line follows. Off screen they wait. Choosing a line or a small
// picture, an arrow key or a swipe takes over for good; the button stops and
// starts it. A pointer resting on the page changes nothing.

const observers = "IntersectionObserver" in window;

// while a gallery is not on screen it waits
const viewing = observers
  ? new IntersectionObserver(
      (entries) => {
        for (const entry of entries) entry.target.classList.toggle("away", !entry.isIntersecting);
      },
      { threshold: 0.35 },
    )
  : null;

// A colour block arrives the first time it comes into view (see "arrival" in
// style.css): its character pops onto its disc and the picture rises, once.
const arriving = observers
  ? new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          entry.target.classList.add("in");
          arriving.unobserve(entry.target);
        }
      },
      { rootMargin: "0px 0px -12% 0px" },
    )
  : null;

function startGallery(el) {
  const slides = [...el.querySelectorAll(".slide")];
  const tabs = [...el.querySelectorAll(".feature")];
  const thumbs = [...el.querySelectorAll(".thumb")];
  const toggle = el.querySelector(".playpause");
  const stage = el.querySelector(".stage");
  let current = 0;

  /** Gives the pictures of a slide their addresses, once. */
  const load = (i) => {
    const slide = slides[(i + slides.length) % slides.length];
    for (const node of slide.querySelectorAll("[data-src]")) {
      node.src = themed(node.dataset.src);
      node.removeAttribute("data-src");
    }
  };

  /** dir: 1 the new picture comes from the right, -1 from the left. */
  const show = (i, dir = 1) => {
    const next = (i + slides.length) % slides.length;
    load(next);
    if (next !== current) {
      const incoming = slides[next];
      const outgoing = slides[current];
      incoming.classList.add("pre");
      incoming.style.setProperty("--x", `${36 * dir}px`);
      void incoming.offsetWidth; // start from that side, then move
      incoming.classList.remove("pre");
      incoming.style.removeProperty("--x");
      outgoing.style.setProperty("--x", `${-36 * dir}px`);
    }
    slides.forEach((slide, k) => slide.classList.toggle("on", k === next));
    thumbs.forEach((thumb, k) => thumb.classList.toggle("on", k === next));
    tabs.forEach((tab, k) => {
      tab.setAttribute("aria-selected", String(k === next));
      tab.tabIndex = k === next ? 0 : -1;
    });
    current = next;
    load(next + 1); // so the following picture is there when its turn comes
  };
  const go = (i, dir) => {
    setPlaying(false);
    show(i, dir ?? (i >= current ? 1 : -1));
  };

  const playing = () => el.classList.contains("playing");
  const setPlaying = (on) => {
    el.classList.toggle("playing", on);
    toggle?.setAttribute("aria-label", on ? "Stop changing pictures" : "Change pictures automatically");
  };

  tabs.forEach((tab, i) => {
    tab.addEventListener("click", () => go(i));
    // The line under the chosen name has run to its end: the next picture,
    // after the last one the first again.
    tab.addEventListener("animationend", (e) => {
      if (e.animationName !== "fill" || !playing() || i !== current) return;
      show(current + 1, 1);
    });
    tab.addEventListener("keydown", (e) => {
      const to = { ArrowDown: current + 1, ArrowRight: current + 1, ArrowUp: current - 1, ArrowLeft: current - 1, Home: 0, End: slides.length - 1 }[e.key];
      if (to === undefined) return;
      e.preventDefault();
      go(to, to < current ? -1 : 1);
      tabs[current].focus();
    });
  });
  // The small pictures are for the pointer; the lines above are the way by keyboard.
  thumbs.forEach((thumb, i) => {
    thumb.tabIndex = -1;
    thumb.setAttribute("aria-hidden", "true");
    thumb.addEventListener("click", (e) => {
      e.preventDefault();
      go(i);
    });
  });
  toggle?.addEventListener("click", () => setPlaying(!playing()));
  if (toggle) toggle.hidden = false;

  // It stops as soon as someone operates it by keyboard.
  el.addEventListener("focusin", (e) => {
    if (e.target !== toggle && !e.target.closest(".thumb")) setPlaying(false);
  });

  // swipe on touch screens (a swipe must not also count as a tap on the picture)
  let downX = null;
  let swiped = 0;
  stage.addEventListener("pointerdown", (e) => (downX = e.pointerType === "mouse" ? null : e.clientX));
  stage.addEventListener("pointerup", (e) => {
    if (downX === null) return;
    const dx = e.clientX - downX;
    downX = null;
    if (Math.abs(dx) < 40) return;
    swiped = Date.now();
    go(current + (dx < 0 ? 1 : -1), dx < 0 ? 1 : -1);
  });
  stage.addEventListener("click", (e) => {
    if (Date.now() - swiped < 500) e.preventDefault();
    else if (e.target.closest(".zoom")) setPlaying(false);
  });

  show(0);
  if (viewing) viewing.observe(el);
  setPlaying(slides.length > 1 && !reduceMotion);
}

document.addEventListener("visibilitychange", () => {
  for (const el of document.querySelectorAll("[data-gallery]")) el.classList.toggle("hold", document.hidden);
});

// A tap makes a character hop once, then it rests again.
document.addEventListener("click", (e) => {
  const c = e.target instanceof Element ? e.target.closest(".chr") : null;
  if (!c) return;
  c.classList.remove("boing");
  void c.offsetWidth;
  c.classList.add("boing");
});
document.addEventListener("animationend", (e) => {
  if (e.animationName === "boing") e.target.closest(".chr")?.classList.remove("boing");
});

// A download button says so when it has been pressed.
document.addEventListener("click", (e) => {
  const button = e.target instanceof Element ? e.target.closest(".dl a.get") : null;
  const label = button?.querySelector(".get-os");
  if (!label || button.classList.contains("going")) return;
  const text = label.textContent;
  button.style.minWidth = `${button.offsetWidth}px`; // the shorter word must not shrink the button
  label.textContent = "Downloading…";
  button.classList.add("going");
  setTimeout(() => {
    label.textContent = text;
    button.classList.remove("going");
    button.style.minWidth = "";
  }, 2200);
});

document.addEventListener("click", async (e) => {
  const button = e.target instanceof Element ? e.target.closest("[data-copy]") : null;
  if (!button) return;
  try {
    await navigator.clipboard.writeText(button.dataset.copy);
    button.textContent = "Copied";
  } catch {
    button.textContent = "Select and copy";
  }
  setTimeout(() => (button.textContent = "Copy"), 1800);
});

// ------------------------------------------------------------------- render

const shelf = document.getElementById("shelf");
const appList = document.getElementById("app-list");
const repoList = document.getElementById("repo-list");
// What is on the page right now, as marks (see fingerprint in render.js). A
// page that came with its lists written in carries them as data-print.
const drawn = { shelf: shelf.dataset.print ?? "", apps: appList.dataset.print ?? "", repos: repoList.dataset.print ?? "" };
let started = false;

function startGalleries() {
  started = true;
  paintTheme();
  for (const el of appList.querySelectorAll("[data-gallery]")) startGallery(el);
  for (const el of appList.querySelectorAll(".app")) {
    if (arriving && !reduceMotion) arriving.observe(el);
    else el.classList.add("in");
  }
}

// The page came with its apps written in: their pictures work at once, whatever
// happens to the data afterwards.
if (drawn.apps) startGalleries();
// boot.js waits for this before it lets anything start out of sight.
window.uyaridReady = true;

function render(data) {
  const html = renderLists(data, visitorOS());

  const onShelf = fingerprint(html.shelf);
  if (onShelf !== drawn.shelf) {
    drawn.shelf = onShelf;
    shelf.innerHTML = html.shelf;
  }

  // Fresh numbers usually say the same as what is there. Only what changed is
  // drawn again, so a picture someone is looking at is not reset under them.
  const apps = fingerprint(html.apps);
  if (apps !== drawn.apps) {
    drawn.apps = apps;
    appList.innerHTML = html.apps;
    started = false;
  }
  if (!started) startGalleries();

  const repos = fingerprint(html.repos);
  if (repos !== drawn.repos) {
    drawn.repos = repos;
    repoList.innerHTML = html.repos;
  }
}

// --------------------------------------------------------------------- data

async function gh(path) {
  const res = await fetch(`https://api.github.com${path}`, { headers: { accept: "application/vnd.github+json" } });
  if (res.status === 404) return null;
  if (!res.ok) throw new Error(`GitHub ${res.status}`);
  return res.json();
}

/** The newest published release, or null. (Listing avoids a 404 for repositories without one.) */
async function latestRelease(repo) {
  const list = (await gh(`/repos/${USER}/${encodeURIComponent(repo)}/releases?per_page=5`)) ?? [];
  return list.find((r) => !r.draft && !r.prerelease) ?? null;
}

/** Same shape as data.json, straight from the public GitHub API. */
async function live() {
  const list = await gh(`/users/${USER}/repos?type=owner&sort=pushed&per_page=100`);
  const repos = await Promise.all(
    list
      .filter((r) => !r.private)
      .map(async (r) => {
        const rel = r.fork ? null : await latestRelease(r.name).catch(() => undefined);
        return {
          name: r.name,
          description: r.description,
          language: r.language,
          stars: r.stargazers_count,
          pushed_at: r.pushed_at,
          html_url: r.html_url,
          fork: r.fork,
          archived: r.archived,
          release: rel
            ? {
                tag: rel.tag_name,
                published_at: rel.published_at,
                assets: rel.assets.map((a) => ({ name: a.name, size: a.size, url: a.browser_download_url })),
              }
            : rel === undefined
              ? undefined
              : null,
        };
      }),
  );
  return { generated: new Date().toISOString(), repos };
}

const CACHE_KEY = "uyarid.data.v2";
const CACHE_MINUTES = 15;

async function main() {
  let shown = null;

  // The snapshot the site was published with. It is asked for every time (a
  // small file from this site), because it is what says how old "old" is.
  let baked = null;
  try {
    baked = await (await fetch("data.json", { cache: "no-cache" })).json();
  } catch {
    /* first deploy: no snapshot yet */
  }

  // What this browser fetched from GitHub a few minutes ago saves asking
  // again, but only while it is newer than the snapshot. A copy from before
  // the site was last published would put an old version back on the page
  // right after a release.
  try {
    const cached = JSON.parse(localStorage.getItem(CACHE_KEY) || "null");
    const taken = cached && Array.isArray(cached.repos) ? new Date(cached.generated).getTime() : NaN;
    const young = Date.now() - taken < CACHE_MINUTES * 6e4;
    const current = !baked || taken >= new Date(baked.generated).getTime();
    if (young && current) {
      render((shown = cached));
      return;
    }
  } catch {
    /* no storage */
  }

  if (baked) render((shown = baked));

  try {
    const fresh = await live();
    // A release lookup that failed keeps the value we already had.
    for (const repo of fresh.repos) {
      if (repo.release === undefined) repo.release = shown?.repos.find((r) => r.name === repo.name)?.release ?? null;
    }
    render(fresh);
    try {
      localStorage.setItem(CACHE_KEY, JSON.stringify(fresh));
    } catch {
      /* no storage */
    }
  } catch (error) {
    // Rate limited or offline: the snapshot is good enough.
    if (!shown && !drawn.apps) {
      appList.innerHTML = `<p class="soon wrap">Could not load the list. See <a href="https://github.com/${USER}">github.com/${USER}</a>.</p>`;
    }
    console.info("live refresh skipped:", error.message);
  }
}

main();
