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

  function setTheme(theme, persist) {
    root.setAttribute("data-theme", theme);
    if (persist) {
      try { localStorage.setItem(KEY, theme); } catch (e) {}
    }
  }

  setTheme(saved() || systemTheme(), false);

  document.addEventListener("click", function (e) {
    var btn = e.target.closest && e.target.closest(".theme-toggle");
    if (!btn) return;
    setTheme(root.getAttribute("data-theme") === "light" ? "dark" : "light", true);
  });

  window.setTheme = function (theme) { setTheme(theme, true); };
})();
