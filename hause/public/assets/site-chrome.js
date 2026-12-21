/* Shared Phase 1 chrome: search forms, intention chips, mobile menu targets. */
(function () {
  "use strict";
  document.querySelectorAll("[data-hause-search]").forEach((form) => {
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const input = form.querySelector("input[type='search']");
      const q = (input && input.value || "").trim();
      const root = form.getAttribute("data-root") || "";
      location.href = root + "search.html?q=" + encodeURIComponent(q);
    });
  });
})();
