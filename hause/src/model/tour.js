// A short guided walk for someone who has never seen the model. It drives the same views everyone else uses, one
// plain idea at a time, and steps aside the moment the viewer goes somewhere on their own.
import { TOUR, TOUR_NEXT } from "./tour-stops.js";
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const HOUSE = `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 11 12 4l9 7M5 10v10h14V10M9 20v-6h6v6"/></svg>`;
const TICK = `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12l5 5L20 7"/></svg>`;

export function mountTour({ ui, engine, reduce, store, openExplore }) {
  const stage = document.getElementById("mdlStage"), canvas = document.getElementById("mdlCanvas");
  if (!ui || !engine || !stage) return { start() {}, end() {} };
  const { systems, state } = ui, small = matchMedia("(max-width: 1000px)"), root = document.documentElement;
  const stops = TOUR.map((s) => { const si = systems.findIndex((x) => x.id === s.sys), vi = systems[si].variants.findIndex((x) => x.id === s.v); return { ...s, si, vi, k: s.step ? systems[si].variants[vi].steps.findIndex((x) => x.t === s.step) : null }; });
  const box = document.createElement("section"); box.className = "mdl-tour"; box.hidden = true;
  let at = -1, mode = "", moving = false, watch = 0, back = null; // mode: "", "ask" (the invitation), "on" (walking), "end" (where next)

  // the card takes the place of the explanation: beside the drawing, or below it on a phone, so it never covers what
  // it is talking about. Only the invitation sits over the drawing.
  const app = document.querySelector(".mdl__app");
  const place = () => { const home = small.matches ? document.body : mode === "ask" ? stage : app; if (box.parentNode !== home) home.appendChild(box); };
  small.addEventListener("change", () => { if (mode) place(); });
  const show = (m, html) => {
    mode = m; place(); box.hidden = false; box.className = "mdl-tour is-" + m; box.innerHTML = html; box.scrollTop = 0;
    box.setAttribute("aria-label", m === "ask" ? "Welcome" : "Guided tour");
    root.classList.toggle("is-touring", m === "on" || m === "end");
    if (m !== "ask") { const h = box.querySelector("h2"); if (h) h.focus({ preventScroll: true }); }
  };
  const seen = () => store.set("tour", "1");
  function end() {
    if (!mode) return;
    const inside = box.contains(document.activeElement);
    cancelAnimationFrame(watch); mode = ""; at = -1; box.hidden = true; box.innerHTML = ""; root.classList.remove("is-touring"); seen();
    if (inside) { if (back && back.isConnected && back.offsetParent) back.focus({ preventScroll: true }); else canvas.focus({ preventScroll: true }); }
  }
  function did() {
    const s = stops[at], p = box.querySelector(".mdl-tour__try"); if (!p || p.classList.contains("is-done")) return;
    p.classList.add("is-done"); p.querySelector("span").textContent = s.did;
  }
  // notice when the viewer has turned the house themselves
  function watchTurn() {
    cancelAnimationFrame(watch);
    let from = null;
    const down = () => { from = engine.debug.pose().az; };
    canvas.addEventListener("pointerdown", down); canvas.addEventListener("keydown", down);
    const tick = () => {
      if (mode !== "on" || stops[at].act !== "turn") { canvas.removeEventListener("pointerdown", down); canvas.removeEventListener("keydown", down); return; }
      if (from != null && Math.abs(engine.debug.pose().az - from) > 0.12) { did(); from = null; }
      watch = requestAnimationFrame(tick);
    };
    watch = requestAnimationFrame(tick);
  }
  function stop(i) {
    at = i; const s = stops[i], last = i === stops.length - 1;
    moving = true;
    if (state.mode !== "system" || state.sys !== s.si || state.variant !== s.vi) ui.go(s.si, s.vi, true);
    // the tour talks about what runs behind the walls, so it needs the see-through house
    const look = window.HAUSE_MODEL && window.HAUSE_MODEL.finish; if (look && look.mode === "house" && look.t < 1) look.to(3);
    ui.setStep(s.k);
    moving = false;
    show("on", `<div class="mdl-tour__bar" role="progressbar" aria-label="Tour progress" aria-valuemin="1" aria-valuemax="${stops.length}" aria-valuenow="${i + 1}">${stops.map((_, k) => `<i class="${k <= i ? "is-on" : ""}"></i>`).join("")}</div>
      <button type="button" class="mdl-tour__x" data-tr="end">End tour</button>
      <h2 tabindex="-1">${esc(s.t)}</h2>
      ${s.img ? `<img src="${s.img}" alt="${esc(s.alt)}" width="880" height="660">` : ""}
      <p>${esc(s.d)}</p>
      ${s.ask ? `<p class="mdl-tour__try" aria-live="polite">${TICK}<span>${esc(s.ask)}</span></p>` : ""}
      ${s.home ? `<p class="mdl-tour__home"><b>At your house</b> ${esc(s.home)}</p>` : ""}
      <div class="mdl-tour__btns">${i ? `<button type="button" data-tr="back">Back</button>` : ""}${s.act === "run" ? `<button type="button" class="is-main" data-tr="run">Start the storm</button><button type="button" data-tr="next">Finish</button>` : `<button type="button" class="is-main" data-tr="next">${last ? "Finish" : "Next"}</button>`}</div>`);
    if (s.act === "turn") watchTurn();
  }
  function finish() {
    if (ui.sim) ui.sim.stop();
    seen();
    show("end", `<button type="button" class="mdl-tour__x" data-tr="end">Close</button><h2 tabindex="-1">You know your way around</h2>
      <p>Air, water, power and gas: that is most of a house. Where would you like to go next?</p>
      <ul class="mdl-tour__next">${TOUR_NEXT.map((n) => `<li><button type="button" data-to="${n.id}"><strong>${esc(n.t)}</strong><span>${esc(n.d)}</span></button></li>`).join("")}</ul>
      <div class="mdl-tour__btns"><button type="button" data-tr="again">Take it again</button></div>`);
  }
  function toStage() { app.scrollIntoView({ block: "start", behavior: reduce ? "auto" : "smooth" }); }
  function start() {
    if (mode !== "ask") back = document.activeElement;
    const st = window.HAUSE_MODEL && window.HAUSE_MODEL.studio; if (st && stage.classList.contains("is-comparing")) st.setCompare(false);
    if (location.hash) { try { history.replaceState(null, "", location.pathname + location.search); } catch (e) { /* ignore */ } }
    toStage(); stop(0);
  }
  function invite() {
    show("ask", `<div class="mdl-tour__hi">${HOUSE}<h2 tabindex="-1">New here? Start with a short tour</h2></div>
      <p>See what is hidden in the walls of a house, in plain words. It takes about two minutes.</p>
      <div class="mdl-tour__btns"><button type="button" data-tr="end">No thanks</button><button type="button" class="is-main" data-tr="start">Take the tour</button></div>`);
  }

  box.addEventListener("click", (e) => {
    const b = e.target.closest("button"); if (!b) return;
    const a = b.dataset.tr, to = b.dataset.to;
    if (a === "start") start();
    else if (a === "again") stop(0);
    else if (a === "end") end();
    else if (a === "back") stop(at - 1);
    else if (a === "next") { if (at >= stops.length - 1) finish(); else stop(at + 1); }
    else if (a === "run") { ui.sim.seek(0); ui.sim.play(); did(); b.textContent = "Run it again"; }
    else if (to) {
      end();
      if (to === "mine" || to === "all") { openExplore(); if (to === "mine") { const y = document.getElementById("mineYear"); if (y) y.focus(); } return; }
      const n = TOUR_NEXT.find((x) => x.id === to), gi = n.go ? ui.guides.findIndex((g) => "guide-" + g.id === n.go) : ui.guides.findIndex((g) => g.group === to);
      if (gi >= 0) ui.openGuide(gi); toStage();
    }
  });
  // going anywhere else in the model ends the tour; it never pulls the viewer back
  document.addEventListener("hause:state", () => {
    if (moving || !mode) return;
    if (mode === "ask" || mode === "end") { end(); return; }
    const s = stops[at]; if (state.mode !== "system" || state.sys !== s.si || state.variant !== s.vi || state.step !== s.k) end();
  });
  document.addEventListener("keydown", (e) => {
    if (!mode || e.altKey || e.ctrlKey || e.metaKey || root.classList.contains("mdl-ex-open") || /^(INPUT|TEXTAREA|SELECT|CANVAS)$/.test(e.target.tagName)) return;
    if (e.key === "Escape") end();
    else if (mode === "on" && e.key === "ArrowRight") { if (at >= stops.length - 1) finish(); else stop(at + 1); }
    else if (mode === "on" && e.key === "ArrowLeft") { if (at) stop(at - 1); }
    else return;
    e.preventDefault(); e.stopPropagation();
  }, true);
  document.addEventListener("click", (e) => { if (e.target.closest("[data-tour]")) { e.preventDefault(); start(); } });
  window.addEventListener("hashchange", () => { if (location.hash === "#tour") start(); });

  // model.html#tour starts it; otherwise offer it once, and never over a link that asked for something specific
  if (location.hash === "#tour") start();
  else if (!location.hash && !store.get("tour") && !store.get("tips")) setTimeout(() => { if (!mode && state.mode === "system" && state.sys === 0 && state.step == null && !root.classList.contains("mdl-ex-open")) invite(); }, 900);
  return { start, end, stops, at: () => at, mode: () => mode };
}
