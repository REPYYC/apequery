(function () {
  "use strict";
  const $ = (s, r = document) => r.querySelector(s);
  const params = new URLSearchParams(location.search);
  const q = params.get("q") || "";
  const input = $("#searchQ");
  const out = $("#searchOut");
  const banner = $("#safetyBanner");
  const note = $("#searchNote");
  if (input) input.value = q;

  function prefix() {
    return location.pathname.includes("/learn/") ? "../" : "";
  }
  function href(h) {
    if (!h) return prefix() || "./";
    if (/^https?:/.test(h) || h.startsWith("#") || h.startsWith("./")) return h;
    return prefix() + h;
  }
  function esc(s) {
    return String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  }

  function renderBanner(em) {
    if (!banner) return;
    if (!em) { banner.hidden = true; banner.innerHTML = ""; return; }
    banner.hidden = false;
    banner.innerHTML = `<p class="p1-k">Immediate safety</p><h2>${esc(em.title)}</h2><ol>${em.steps.map((s) => `<li>${esc(s)}</li>`).join("")}</ol><p>${esc(em.utility)} <a href="tel:911">Call 911</a></p>`;
  }

  function render(index) {
    const engine = window.HAUSE_SEARCH;
    if (!engine) return;
    const result = engine.search(q, index);
    renderBanner(result.emergency);
    if (note) {
      note.textContent = result.fallback
        ? "Nothing matched those exact words, so here are the best places to start."
        : (q ? `${result.results.length} places to look for “${q}”.` : "Try a symptom, a part of the house, or a question.");
    }
    if (!out) return;
    out.innerHTML = result.results.map((it) => `<a class="search-hit${it.img ? " search-hit--img" : ""}" href="${esc(href(it.href))}">${it.img ? `<img src="${esc(href(it.img))}" alt="" width="112" height="70" loading="lazy">` : ""}<span class="p1-k">${esc(it.kind)}</span><b>${esc(it.title)}</b><small>${esc(it.sub || "")}</small></a>`).join("");
  }

  fetch((prefix() || "") + "data/search-index.json")
    .then((r) => r.json())
    .then(render)
    .catch(() => render([]));

  const form = $("#searchForm");
  if (form) form.addEventListener("submit", (e) => {
    e.preventDefault();
    const next = (input && input.value || "").trim();
    location.href = prefix() + "search.html?q=" + encodeURIComponent(next);
  });
})();
