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
  // lesson library filter chips
  document.querySelectorAll(".shelf__filter").forEach((bar) => {
    const cards = bar.parentNode.querySelectorAll(".shelf__card");
    bar.addEventListener("click", (e) => {
      const b = e.target.closest("button[data-kind]"); if (!b) return;
      bar.querySelectorAll("button").forEach((x) => { const on = x === b; x.classList.toggle("is-on", on); x.setAttribute("aria-pressed", String(on)); });
      cards.forEach((c) => { c.hidden = !!b.dataset.kind && c.dataset.kind !== b.dataset.kind; });
    });
  });
})();
