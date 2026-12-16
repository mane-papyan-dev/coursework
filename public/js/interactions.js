/* interactions.js — pointer glow on cards + click ripple on buttons. No dependencies. */
(function () {
  "use strict";

  var CARDS = ".metric, .panel, .summary-card";
  var BUTTONS = ".neo-action, .secondary-action, .row-action, .wh-btn";

  // Spotlight position follows the pointer inside a card
  document.addEventListener("pointermove", function (e) {
    var card = e.target.closest && e.target.closest(CARDS);
    if (!card) return;
    var r = card.getBoundingClientRect();
    card.style.setProperty("--mx", e.clientX - r.left + "px");
    card.style.setProperty("--my", e.clientY - r.top + "px");
  }, { passive: true });

  // Ripple on button click
  document.addEventListener("pointerdown", function (e) {
    var btn = e.target.closest && e.target.closest(BUTTONS);
    if (!btn || btn.disabled) return;
    var r = btn.getBoundingClientRect();
    var size = Math.max(r.width, r.height);
    var dot = document.createElement("span");
    dot.className = "ripple";
    dot.style.width = dot.style.height = size + "px";
    dot.style.left = e.clientX - r.left - size / 2 + "px";
    dot.style.top = e.clientY - r.top - size / 2 + "px";
    btn.appendChild(dot);
    setTimeout(function () { dot.remove(); }, 600);
  });
})();
