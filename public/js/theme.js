/* theme.js — dark/light switch.
   Load in <head> WITHOUT defer so the theme is set before first paint:
     <script src="js/theme.js"></script>
   Any element with class "theme-toggle" toggles the theme. */
(function () {
  var KEY = "neo-theme";
  var root = document.documentElement;

  function systemTheme() {
    return window.matchMedia && window.matchMedia("(prefers-color-scheme: light)").matches
      ? "light"
      : "dark";
  }

  function saved() {
    try { return localStorage.getItem(KEY); } catch (e) { return null; }
  }

  var SUN = '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>';
  var MOON = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/></svg>';

  /* dark theme -> sun (switch to light); light theme -> moon (switch to dark) */
  function updateIcons(theme) {
    var btns = document.querySelectorAll(".theme-toggle");
    for (var i = 0; i < btns.length; i++) {
      btns[i].innerHTML = theme === "light" ? MOON : SUN;
      btns[i].setAttribute("aria-label", theme === "light" ? "Switch to dark theme" : "Switch to light theme");
    }
  }

  function setTheme(theme, persist) {
    root.setAttribute("data-theme", theme);
    updateIcons(theme);
    if (persist) {
      try { localStorage.setItem(KEY, theme); } catch (e) {}
    }
  }

  setTheme(saved() || systemTheme(), false);

  document.addEventListener("DOMContentLoaded", function () {
    updateIcons(root.getAttribute("data-theme"));
  });

  document.addEventListener("click", function (e) {
    var btn = e.target.closest && e.target.closest(".theme-toggle");
    if (!btn) return;
    setTheme(root.getAttribute("data-theme") === "light" ? "dark" : "light", true);
  });

  window.setTheme = function (theme) { setTheme(theme, true); };
})();
