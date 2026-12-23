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

  /* Icons are files in images/icons. Themed ones come as name.svg (dark) and name-light.svg (light).
     icon() builds an <img> for JS-made icons; paintIcons() swaps the files when the theme changes. */
  var ICONS = document.currentScript.src.replace(/js\/theme\.js.*$/, "images/icons/");

  function icon(name, cls) {
    var light = root.getAttribute("data-theme") === "light";
    return '<img class="themed ' + (cls || "") + '" src="' + ICONS + name + (light ? "-light" : "") + '.svg" alt="" aria-hidden="true">';
  }
  window.icon = icon;

  function paintIcons() {
    var light = root.getAttribute("data-theme") === "light";
    var imgs = document.querySelectorAll("img.themed");
    for (var i = 0; i < imgs.length; i++) {
      var src = imgs[i].getAttribute("src").replace("-light.svg", ".svg");
      imgs[i].setAttribute("src", light ? src.replace(".svg", "-light.svg") : src);
    }
  }

  function switchHtml() {
    return '<span class="tt-track"><span class="tt-knob">' + icon("sun", "tt-sun") + icon("moon", "tt-moon") + '</span></span>';
  }

  /* Renders the switch once and keeps its accessibility state in sync */
  function updateIcons(theme) {
    var btns = document.querySelectorAll(".theme-toggle");
    for (var i = 0; i < btns.length; i++) {
      if (!btns[i].querySelector(".tt-knob")) btns[i].innerHTML = switchHtml();
      btns[i].setAttribute("role", "switch");
      btns[i].setAttribute("aria-checked", theme === "dark" ? "true" : "false");
      btns[i].setAttribute("aria-label", "Dark theme");
    }
  }

  function setTheme(theme, persist) {
    root.setAttribute("data-theme", theme);
    updateIcons(theme);
    paintIcons();
    if (persist) {
      try { localStorage.setItem(KEY, theme); } catch (e) {}
    }
  }

  /* login / register / forgot-password always follow the computer's theme */
  var AUTH = /(login|register|forgot-password)\.html$/.test(location.pathname);
  setTheme(AUTH ? systemTheme() : saved() || systemTheme(), false);
  if (AUTH && window.matchMedia) {
    window.matchMedia("(prefers-color-scheme: light)").addEventListener("change", function () { setTheme(systemTheme(), false); });
  }

  document.addEventListener("DOMContentLoaded", function () {
    updateIcons(root.getAttribute("data-theme"));
    paintIcons();
  });

  document.addEventListener("click", function (e) {
    var btn = e.target.closest && e.target.closest(".theme-toggle");
    if (!btn) return;
    setTheme(root.getAttribute("data-theme") === "light" ? "dark" : "light", true);
  });

  window.setTheme = function (theme) { setTheme(theme, true); };
})();
