/* Home: the audience filter.
   Each .tag carries its own introduction in data-intro (verbatim from Figma)
   and its own data-filter, which selects which projects stay visible. */
(function () {
  "use strict";

  var tags = document.querySelectorAll(".tag[data-filter]");
  var projects = document.querySelectorAll("#project-list .project");
  var empty = document.getElementById("filter-empty");
  var intro = document.getElementById("hero-text");

  function apply(tag) {
    if (intro && tag.dataset.intro) {
      intro.textContent = tag.dataset.intro;
    }

    var filter = tag.dataset.filter;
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
      apply(tag);
    });
  });

  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    document.querySelectorAll("video[autoplay]").forEach(function (v) {
      v.removeAttribute("autoplay");
      v.removeAttribute("loop");
      v.pause();
      v.setAttribute("controls", "");
    });
  }
})();
