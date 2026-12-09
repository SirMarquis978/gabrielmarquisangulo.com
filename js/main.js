/* main.js — two small behaviours: the audience filter and autoplay courtesy.
   Everything works without JS; this only enhances. */

(function () {
  "use strict";

  /* --- Audience filter --------------------------------------------------- */
  var tags = document.querySelectorAll(".tag[data-filter]");
  var projects = document.querySelectorAll("#project-list .project");
  var empty = document.getElementById("filter-empty");

  function apply(filter) {
    var shown = 0;
    projects.forEach(function (p) {
      var list = (p.dataset.audience || "").split(/\s+/);
      var match = filter === "all" || list.indexOf(filter) !== -1;
      p.hidden = !match;
      if (match) shown++;
    });
    if (empty) empty.hidden = shown !== 0;
  }

  tags.forEach(function (tag) {
    tag.addEventListener("click", function () {
      tags.forEach(function (t) { t.setAttribute("aria-pressed", "false"); });
      tag.setAttribute("aria-pressed", "true");
      apply(tag.dataset.filter);
    });
  });

  /* --- Respect reduced motion on the looping cover videos ---------------- */
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    document.querySelectorAll("video[autoplay]").forEach(function (v) {
      v.removeAttribute("autoplay");
      v.removeAttribute("loop");
      v.pause();
      v.setAttribute("controls", "");
    });
  }
})();
