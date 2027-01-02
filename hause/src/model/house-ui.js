// The card for a thing in the solid house, and the list of everything in it. Tap something on the drawing, tap its dot,
// or pick it from the list: the camera goes to it and the card says what it does and what to look for.
import { PARTS, ZONES } from "./house-parts.js";
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const KEY = "hause.seen", read = () => { try { return new Set(JSON.parse(localStorage.getItem(KEY)) || []); } catch (e) { return new Set(); } };
const ids = Object.keys(PARTS), byZone = ZONES.map((z, i) => [z, ids.filter((id) => PARTS[id][1] === i)]), order = byZone.flatMap(([, l]) => l);
// these are on the outside, so the house has to be closed to see them
const OUTSIDE = new Set([...byZone[1][1], ...byZone[2][1], "shingles", "ridgevent", "stack", "fancap", "hoodcap", "chimney", "flashing", "solar", "gutter", "soffit"]);

export const houseList = () => `<section class="mdl-hl" aria-label="Everything in this house"></section>`;

export function mountHouse({ ui, engine, finish, reduce }) {
  const stage = document.getElementById("mdlStage"), panel = document.getElementById("mdlPanel"); if (!engine || !stage || !panel) return null;
  let seen = read(), now = null, openZone = -1;
  const card = document.createElement("div"); card.className = "mdl-part mdl-hc"; card.hidden = true; card.setAttribute("role", "dialog"); card.setAttribute("aria-label", "About this"); (matchMedia("(max-width: 1000px)").matches ? document.body : stage).appendChild(card); // on a phone it is a sheet at the bottom, so the picture stays clear
  const keep = (id) => { if (seen.has(id)) return; seen.add(id); try { localStorage.setItem(KEY, JSON.stringify([...seen])); } catch (e) { /* not kept, still works */ } };
  function list() {
    const root = panel.querySelector(".mdl-hl"); if (!root) return; const n = ids.filter((id) => seen.has(id)).length;
    root.innerHTML = `<p class="mdl-ck__eye">Everything in this house</p><h3>${n ? `${n} of ${ids.length} found` : `${ids.length} things to find`}</h3><p>Tap a dot on the house, or pick something here and the camera will take you to it.</p>
      ${byZone.map(([z, l], i) => `<details data-z="${i}"${i === openZone ? " open" : ""}><summary><span>${z}</span><i>${l.filter((id) => seen.has(id)).length}/${l.length}</i></summary><div class="mdl-mc__chips">${l.map((id) => `<button type="button" class="mdl-mc__chip${seen.has(id) ? " is-seen" : ""}" data-hp="${id}" aria-pressed="${now === id}">${esc(PARTS[id][0])}</button>`).join("")}</div></details>`).join("")}`;
  }
  function draw(id) {
    now = id; card.hidden = !id; stage.classList.toggle("has-card", !!id); if (!id) { list(); return; }
    keep(id); const [name, zone, what, look, go] = PARTS[id], k = order.indexOf(id); openZone = zone;
    card.innerHTML = `<button type="button" class="mdl-part__x" data-h="x" aria-label="Close">×</button><p class="eyebrow"><span class="code">${esc(ZONES[zone])}</span></p><h3>${esc(name)}</h3><p>${esc(what)}</p><p class="mdl-part__g"><b>What to look for</b> ${esc(look)}</p>
      <div class="mdl-hc__nav"><button type="button" class="mdl-part__go" data-h="go">${go.startsWith("hazard-") ? "What can go wrong" : "See how it works"} →</button><button type="button" data-h="next" data-id="${order[(k + 1) % order.length]}">Next</button></div>`;
    list();
  }
  const stopOf = (id) => (OUTSIDE.has(id) ? 0 : 1);
  function goTo(id) {
    if (!engine.doll.parts.length) return; const out = stopOf(id) === 0, stop = finish ? Math.round(finish.t * 3) : 0;
    if (finish && finish.mode === "house" && (out ? stop !== 0 : stop !== 1)) finish.to(out ? 0 : 1, false);
    requestAnimationFrame(() => engine.showHouse(id));
  }
  engine.onHouse((p) => draw(p ? p.id : null));
  card.addEventListener("click", (e) => { const b = e.target.closest("[data-h]"); if (!b) return; const a = b.dataset.h, id = now; if (a === "next") { goTo(b.dataset.id); return; } engine.pickHouse(null); if (a === "go") location.hash = PARTS[id][4]; });
  panel.addEventListener("click", (e) => { const b = e.target.closest("[data-hp]"); if (!b) return; goTo(b.dataset.hp); if (innerWidth <= 1000) stage.scrollIntoView({ block: "start", behavior: reduce ? "auto" : "smooth" }); });
  panel.addEventListener("toggle", (e) => { const d = e.target.closest && e.target.closest("details[data-z]"); if (d && d.open) openZone = +d.dataset.z; }, true);
  document.addEventListener("keydown", (e) => { if (e.key === "Escape" && now) engine.pickHouse(null); });
  // the panel is written again for every view
  new MutationObserver(() => { const r = panel.querySelector(".mdl-hl"); if (r && !r.firstChild) list(); if (!r && now) draw(null); }).observe(panel, { childList: true, subtree: true }); list();
  return { goTo, stopOf, parts: PARTS, order, get now() { return now; } };
}
