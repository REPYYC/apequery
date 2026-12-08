// Ways around the model: the Explore launcher (a map of everything in the model, with places to start), the trail
// over the 3D view (where you are, and every step as a dot you can jump to), a compass that keeps the street in
// view, and three tips on a first visit. Everything here reads the state the main UI publishes ("hause:state").
const $ = (id) => document.getElementById(id);
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const icon = (d) => `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${d}"/></svg>`;
const store = { get(k) { try { return localStorage.getItem("hause.model." + k); } catch (e) { return null; } }, set(k, v) { try { localStorage.setItem("hause.model." + k, v); } catch (e) { /* private window */ } } };

// where a newcomer can start: one card per intent
const STARTS = [
  { k: "tour", t: "See the whole house", d: "Five layers: air, water, power, fuel, and the room where they meet.", icon: "M3 11 12 4l9 7M5 10v10h14V10M9 20v-6h6v6", go: (ui) => { ui.go(0, 0); ui.setStep(0); } },
  { k: "wrong", t: "Something is wrong", d: "No heat, water on the floor, a breaker that trips: likely causes, most common first.", icon: "M12 3 2 20h20zM12 9v5M12 17h.01", go: (ui) => ui.setTab("guides"), tab: "guides", group: "wrong" },
  { k: "safe", t: "Keep it safe", d: "Floods, fire, carbon monoxide, radon: see each one happen, then how to stop it.", icon: "M12 3 4 6v6c0 5 3.5 8 8 9 4.5-1 8-4 8-9V6z", tab: "hazards" },
  { k: "diy", t: "Do it yourself", d: "Step-by-step jobs with simple tools, and the point where you stop and call a pro.", icon: "M14 6a4 4 0 0 0-5 5l-6 6 3 3 6-6a4 4 0 0 0 5-5l-3 3-3-3z", tab: "guides", group: "diy" }
];
const RISK_C = { water: "#58b7ff", fire: "#ff7a2a", weather: "#bfe3ff", structure: "#ffb347", health: "#ff6fae" };

export function mountNav({ ui, engine, reduce }) {
  if (!ui) return;
  const { systems, guides, hazards, groups, risks, state } = ui;
  const stage = $("mdlStage");

  /* ---------------------------------------------------------------- the Explore launcher */
  const ex = document.createElement("div");
  ex.className = "mdl-ex"; ex.id = "mdlEx"; ex.hidden = true;
  ex.setAttribute("role", "dialog"); ex.setAttribute("aria-modal", "true"); ex.setAttribute("aria-label", "Explore the model");
  const sysGroups = [];
  systems.forEach((s, i) => { const g = s.group || "Overview"; let e = sysGroups.find((x) => x.g === g); if (!e) { e = { g, items: [] }; sysGroups.push(e); } e.items.push([s, i]); });
  const GNAME = { Overview: "Start", Comfort: "Heating, cooling and air", Water: "Water", Power: "Power and fuel", Shell: "The building", Rooms: "Rooms and appliances", Outside: "Outside", Extras: "Extras and upgrades" };
  ex.innerHTML = `<div class="mdl-ex__box">
    <header class="mdl-ex__head"><div><p class="eyebrow"><span class="code">Explore</span> ${systems.length} systems · ${guides.length} guides · ${hazards.length} hazards</p><h2>What do you want to <i>see</i>?</h2></div>
      <button type="button" class="mdl-ex__find" data-x="find">${icon("M11 4a7 7 0 1 0 0 14 7 7 0 0 0 0-14zM20 20l-4-4")}<span>Search by part, symptom or word</span><kbd>/</kbd></button>
      <button type="button" class="mdl-ex__close" data-x="close" aria-label="Close">${icon("M6 6l12 12M18 6 6 18")}</button></header>
    <div class="mdl-ex__starts">${STARTS.map((s, i) => `<button type="button" class="mdl-ex__start is-${s.k}" data-start="${i}">${icon(s.icon)}<strong>${esc(s.t)}</strong><span>${esc(s.d)}</span><em>Start →</em></button>`).join("")}</div>
    <div class="mdl-ex__cols">
      <section class="mdl-ex__col" aria-labelledby="exS"><h3 id="exS"><b>${systems.length}</b> Systems <small>How each part of the house works, and every type of it</small></h3>
        ${sysGroups.map((e) => `<div class="mdl-ex__grp"><p>${esc(GNAME[e.g] || e.g)}</p><ul>${e.items.map(([s, i]) => `<li><button type="button" data-si="${i}">${icon(s.icon)}<span>${esc(s.name)}</span>${s.variants.length > 1 ? `<em>${s.variants.length} types</em>` : ""}</button></li>`).join("")}</ul></div>`).join("")}</section>
      <section class="mdl-ex__col" aria-labelledby="exG"><h3 id="exG"><b>${guides.length}</b> Guides <small>A question answered, one stop at a time</small></h3>
        ${groups.map((gr) => `<div class="mdl-ex__grp is-${gr.id}"><p>${esc(gr.name)}</p><ul>${guides.map((g, i) => (g.group === gr.id ? `<li><button type="button" data-gi="${i}">${icon(g.icon)}<span>${esc(g.name)}</span></button></li>` : "")).join("")}</ul></div>`).join("")}</section>
      <section class="mdl-ex__col" aria-labelledby="exH"><h3 id="exH"><b>${hazards.length}</b> Hazards <small>Watch it happen, then stop it happening</small></h3>
        ${Object.entries(risks).map(([rk, rn]) => `<div class="mdl-ex__grp" style="--rc:${RISK_C[rk] || "var(--ember)"}"><p>${esc(rn)}</p><ul>${hazards.map((h, i) => (h.risk === rk ? `<li><button type="button" data-hi="${i}">${icon(h.icon)}<span>${esc(h.name)}</span></button></li>` : "")).join("")}</ul></div>`).join("")}</section>
    </div></div>`;
  document.body.appendChild(ex);
  let lastFocus = null;
  const openEx = () => { lastFocus = document.activeElement; ex.hidden = false; document.documentElement.classList.add("mdl-ex-open"); requestAnimationFrame(() => ex.classList.add("is-in")); const f = ex.querySelector(".mdl-ex__start"); if (f) f.focus(); };
  const closeEx = () => { ex.classList.remove("is-in"); document.documentElement.classList.remove("mdl-ex-open"); setTimeout(() => { ex.hidden = true; }, reduce ? 0 : 220); if (lastFocus && lastFocus.focus) lastFocus.focus(); };
  const toStage = () => { if (stage && window.innerWidth < 1001) stage.scrollIntoView({ block: "start", behavior: reduce ? "auto" : "smooth" }); };
  ex.addEventListener("click", (e) => {
    if (e.target === ex) { closeEx(); return; }
    const b = e.target.closest("button"); if (!b) return;
    if (b.dataset.x === "close") { closeEx(); return; }
    if (b.dataset.x === "find") { closeEx(); ui.openSearch(); return; }
    if (b.dataset.start != null) {
      const s = STARTS[+b.dataset.start]; closeEx();
      if (s.go && !s.group) s.go(ui);
      else if (s.group) { const gi = guides.findIndex((g) => g.group === s.group); if (gi >= 0) ui.openGuide(gi); ui.setTab(s.tab); }
      else { ui.openHazard(0); ui.setTab(s.tab); }
      toStage(); return;
    }
    if (b.dataset.si != null) { closeEx(); ui.go(+b.dataset.si, 0); toStage(); return; }
    if (b.dataset.gi != null) { closeEx(); ui.openGuide(+b.dataset.gi); toStage(); return; }
    if (b.dataset.hi != null) { closeEx(); ui.openHazard(+b.dataset.hi); toStage(); }
  });
  ex.addEventListener("keydown", (e) => {
    if (e.key === "Escape") { e.preventDefault(); closeEx(); return; }
    if (e.key !== "Tab") return;
    const f = [...ex.querySelectorAll("button")].filter((x) => x.offsetParent), a = f[0], z = f[f.length - 1];
    if (e.shiftKey && document.activeElement === a) { e.preventDefault(); z.focus(); } else if (!e.shiftKey && document.activeElement === z) { e.preventDefault(); a.focus(); }
  });
  document.addEventListener("click", (e) => { if (e.target.closest("[data-explore]")) { e.preventDefault(); openEx(); } });
  document.addEventListener("keydown", (e) => { if ((e.key === "e" || e.key === "E") && !e.metaKey && !e.ctrlKey && !/input|textarea|select/i.test(document.activeElement.tagName) && ex.hidden) { const pal = $("mdlPal"); if (pal && !pal.hidden) return; openEx(); } });

  /* ---------------------------------------------------------------- the trail over the 3D view */
  const crumbs = $("mdlCrumbs"), dots = $("mdlDots");
  function where() {
    if (state.mode === "hazard") { const h = hazards[state.hazard]; return { kind: "Hazard", tab: "hazards", group: risks[h.risk] || "", name: h.name, steps: h.v.steps.map((x) => x.t), i: state.step }; }
    if (state.mode === "guide") { const g = guides[state.guide], gr = groups.find((x) => x.id === g.group); return { kind: "Guide", tab: "guides", group: gr ? gr.name : "", name: g.name, steps: g.stops.map((s) => s.title || s.t), i: state.stop }; }
    const s = systems[state.sys], v = s.variants[state.variant];
    return { kind: "System", tab: "systems", group: s.name, name: s.variants.length > 1 ? v.name : s.name, steps: v.steps.map((x) => x.t), i: state.step, one: s.variants.length < 2 };
  }
  function paint() {
    const w = where();
    if (crumbs) crumbs.innerHTML = `<button type="button" data-explore>${icon("M4 6h16M4 12h16M4 18h16")}<span>Explore</span></button>${w.one ? "" : `<i>/</i><button type="button" data-tab="${w.tab}">${esc(w.group)}</button>`}<i>/</i><b>${esc(w.name)}</b>`;
    if (dots) {
      const n = w.steps.length;
      dots.innerHTML = w.steps.map((t, k) => `<button type="button" data-k="${k}" class="${w.i != null && k < w.i ? "is-done" : ""}${k === w.i ? " is-on" : ""}" aria-label="Step ${k + 1}: ${esc(t)}" title="${esc(t)}"></button>`).join("");
      dots.style.setProperty("--n", n);
      dots.style.setProperty("--p", w.i == null ? 0 : (w.i + 1) / n);
    }
  }
  if (crumbs) crumbs.addEventListener("click", (e) => { const b = e.target.closest("[data-tab]"); if (b) { ui.setTab(b.dataset.tab); const r = $("mdlRail"); if (r && window.innerWidth < 1001) r.scrollIntoView({ block: "nearest" }); } });
  if (dots) dots.addEventListener("click", (e) => { const b = e.target.closest("[data-k]"); if (!b) return; const k = +b.dataset.k; if (state.mode === "guide") ui.setStop(k, false, true); else ui.setStep(k, false, true); });
  document.addEventListener("hause:state", paint);
  paint();

  /* ---------------------------------------------------------------- compass: which way is the street */
  const needle = $("mdlCompass");
  if (needle && engine && engine.debug && engine.debug.pose) {
    let last = 1e9;
    const tick = () => {
      const a = engine.debug.pose().az, deg = 180 + (a * 180) / Math.PI;
      if (Math.abs(deg - last) > 0.4) { needle.style.setProperty("--a", deg.toFixed(1) + "deg"); last = deg; }
      requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
    needle.addEventListener("click", () => engine.home());
  }

  /* ---------------------------------------------------------------- three tips on a first visit */
  if (!store.get("tips")) {
    const tips = [["Pick what to explore", "Open Explore for a map of every system, guide and hazard, or start with a question.", "M4 6h16M4 12h16M4 18h16"], ["Step through it", "Each step moves the camera and lights up the part it explains. Use the arrows, the dots, or press Play.", "M9 5l7 7-7 7"], ["Make it yours", "Drag to turn the house, pinch to zoom. Layers pulls the floors apart and shows one storey at a time.", "M12 3v18M3 12h18"]];
    const box = document.createElement("div");
    box.className = "mdl-tips"; box.setAttribute("role", "dialog"); box.setAttribute("aria-label", "How to use the model");
    let k = 0;
    const draw = () => { const t = tips[k]; box.innerHTML = `<p class="mdl-tips__n">${k + 1} / ${tips.length}</p>${icon(t[2])}<strong>${esc(t[0])}</strong><span>${esc(t[1])}</span><div><button type="button" data-t="skip">Skip</button><button type="button" data-t="next" class="is-main">${k < tips.length - 1 ? "Next" : "Start exploring"}</button></div>`; };
    const done = () => { store.set("tips", "1"); box.classList.remove("is-in"); setTimeout(() => box.remove(), 250); };
    draw(); (stage || document.body).appendChild(box); setTimeout(() => box.classList.add("is-in"), 900);
    box.addEventListener("click", (e) => { const b = e.target.closest("[data-t]"); if (!b) return; if (b.dataset.t === "skip" || k >= tips.length - 1) { done(); if (b.dataset.t === "next") openEx(); return; } k++; draw(); });
  }
  return { openExplore: openEx };
}
