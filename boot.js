// Runs before the first paint: tells the stylesheet that scripts work, so the
// pictures of an app may start out of sight and arrive when scrolled to.
document.documentElement.classList.add("js");
// If app.js never starts (blocked, failed to load), show everything anyway.
setTimeout(() => {
  if (!window.uyaridReady) document.documentElement.classList.remove("js");
}, 3000);

// Light or dark. Without a choice the system decides (style.css, light-dark()).
// A choice made with the button in the header is kept in this browser and put
// on the page here, before anything is drawn, so the wrong theme never flashes.
window.uyaridTheme = (theme) => {
  const root = document.documentElement;
  if (theme === "light" || theme === "dark") root.dataset.theme = theme;
  else delete root.dataset.theme;
  // the browser's own bars: one colour for the chosen theme, or one per system theme
  const colour = { light: "#ffffff", dark: "#15120f" };
  for (const meta of document.querySelectorAll('meta[name="theme-color"]')) {
    const own = meta.media.includes("dark") ? "dark" : "light";
    meta.content = colour[root.dataset.theme ?? own];
  }
};
try {
  window.uyaridTheme(localStorage.getItem("uyarid.theme"));
} catch {
  /* no storage: the system decides */
}

// Aced was called Spurt: a link to the old place on the page leads to the new one.
if (location.hash === "#spurt") {
  addEventListener("DOMContentLoaded", () => {
    if (!document.getElementById("spurt") && document.getElementById("aced")) location.replace("#aced");
  });
}
