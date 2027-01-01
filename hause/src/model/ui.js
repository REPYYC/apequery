import { mountCheck } from "./check.js";
import { mountSim } from "./sim.js";
import { mountMachine } from "./machine.js";
// The page around the 3D view: the lists of systems and guides, the type switcher, the "how it works" steps, the
// layers card, search, the legend, the comparison table and the glossary. It is plain DOM built from the catalog,
// so it reads the same with or without WebGL.
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const $ = (id) => document.getElementById(id);
const icon = (d) => `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${d}"/></svg>`;
const pad = (n) => String(n).padStart(2, "0");
const FIND = "M11 4a7 7 0 1 0 0 14 7 7 0 0 0 0-14zM20 20l-4-4", GUIDE = "M5 4h9l5 5v11H5zM14 4v5h5M8 13h8M8 17h5";

// what each troubleshooting tag means
const TAGS = { check: "Check it yourself", pro: "Call a pro", now: "Act now" };
// headings in the list of systems
const SGROUP = { Comfort: "Heating, cooling and air", Water: "Water", Power: "Power and fuel", Shell: "The building", Rooms: "Rooms and appliances", Outside: "Outside", Extras: "Extras and upgrades" };
// remembered per viewer: guide stops and calendar tasks ticked off (a convenience; the page works without it)
const store = {
  get(k) { try { return JSON.parse(localStorage.getItem("hause.model." + k)) || {}; } catch (e) { return {}; } },
  set(k, v) { try { localStorage.setItem("hause.model." + k, JSON.stringify(v)); } catch (e) { /* storage blocked */ } }
};

const TABS = [["systems", "Systems"], ["guides", "Guides"], ["hazards", "Hazards"]];
const HAZ = "M12 3 2 20h20zM12 9v5M12 17h.01", HOME = "M3 11 12 4l9 7M5 10v10h14V10";

export function mountUI({ systems, layers, levels, guides, groups = [], calendar = [], hazards = [], risks = {}, glossary, engine, reduce }) {
  const rail = $("mdlRail"), panel = $("mdlPanel"), legend = $("mdlLegend"), compare = $("mdlCompare");
  // mode "system": one system, one of its types, optionally one step. mode "guide": one guide, optionally one stop.
  // mode "hazard": one hazard and its demonstration, optionally one step of it
  const state = { mode: "system", tab: "systems", sys: 0, variant: 0, step: null, guide: 0, stop: null, hazard: 0, playing: false };
  let timer = 0, shown = null; // shown: the key of what the 3D view currently holds
  const cur = () => systems[state.sys], curV = () => (state.mode === "hazard" ? hazards[state.hazard].v : cur().variants[state.variant]);
  // a hazard's demonstration is its own view, or a view that a system already has ("system--type")
  hazards.forEach((h, i) => {
    if (typeof h.view === "string") { const [a, b2] = h.view.split("--"), s = systems.find((x) => x.id === a), v = s && (s.variants.find((x) => x.id === b2) || s.variants[0]); h.v = v; h.from = s && v ? s.name + (s.variants.length > 1 ? " · " + v.name : "") : ""; h.addr = h.view; }
    else { h.v = h.view; h.v.name = h.name; }
    h.key = "h" + i;
  });
  const smooth = reduce ? "auto" : "smooth";

  // a guide stop names a system, a type and a step title; resolve those to indexes once
  guides.forEach((g) => g.stops.forEach((s) => {
    s.si = Math.max(0, systems.findIndex((x) => x.id === s.sys)); s.vi = Math.max(0, systems[s.si].variants.findIndex((x) => x.id === s.v));
    s.ki = Math.max(0, systems[s.si].variants[s.vi].steps.findIndex((x) => x.t === s.t)); s.ok = systems[s.si].id === s.sys && systems[s.si].variants[s.vi].steps[s.ki].t === s.t;
  }));

  /* ------------------------------------------------------------------ rail */
  // folded groups in the list (desktop), remembered for the visit
  const folded = new Set();
  const head = (key, name, n, cls = "") => `<button type="button" class="mdl-railh is-fold${cls}" data-fold="${esc(key)}" aria-expanded="${!folded.has(key)}"><i aria-hidden="true"></i><span>${esc(name)}</span><em>${n}</em></button>`;
  const prog = (on) => (on && state.step != null ? `<i class="mdl-sys__p" style="--p:${((at() + 1) / count()) * 100}%"></i>` : "");
  function renderRail() {
    const tools = `<button type="button" class="mdl-sys mdl-sys--tool" data-act="find" aria-label="Search">${icon(FIND)}<span>Search</span></button>
      <span class="mdl-seg3" role="group" aria-label="Browse by">${TABS.map(([id, n]) => `<button type="button" class="mdl-sys mdl-sys--tab" data-tab="${id}" aria-pressed="${state.tab === id}">${n}</button>`).join("")}</span>`;
    const byRisk = Object.entries(risks).map(([rk, rn]) => head("r-" + rk, rn, hazards.filter((h) => h.risk === rk).length, " is-" + rk) + hazards.map((h, i) => (h.risk === rk ? `<button type="button" class="mdl-sys mdl-sys--guide mdl-sys--haz is-${rk}" data-h="${i}" data-grp="r-${rk}" aria-pressed="${state.mode === "hazard" && i === state.hazard}"${folded.has("r-" + rk) ? " hidden" : ""}>${icon(h.icon)}<span>${esc(h.name)}</span>${prog(state.mode === "hazard" && i === state.hazard)}</button>` : "")).join("")).join("");
    rail.innerHTML = tools + (state.tab === "hazards" ? byRisk : state.tab === "systems"
      ? systems.map((s, i) => (i && s.group !== systems[i - 1].group && SGROUP[s.group] ? head("s-" + s.group, SGROUP[s.group], systems.filter((x) => x.group === s.group).length, " is-g-" + s.group.toLowerCase()) : "") + `<button type="button" class="mdl-sys" data-i="${i}" data-grp="s-${esc(s.group)}" aria-pressed="${state.mode === "system" && i === state.sys}"${i && folded.has("s-" + s.group) ? " hidden" : ""}>${icon(s.icon)}<span>${esc(s.name)}</span><em>${s.variants.length > 1 ? s.variants.length : ""}</em>${prog(state.mode === "system" && i === state.sys)}</button>`).join("")
      : groups.map((gr) => head("g-" + gr.id, gr.name, guides.filter((g) => g.group === gr.id).length, " is-" + gr.id) + guides.map((g, i) => (g.group === gr.id ? `<button type="button" class="mdl-sys mdl-sys--guide${g.group === "wrong" ? " is-wrong" : g.group === "diy" ? " is-diy" : ""}" data-g="${i}" data-grp="g-${gr.id}" aria-pressed="${state.mode === "guide" && i === state.guide}"${folded.has("g-" + gr.id) ? " hidden" : ""}>${icon(g.icon)}<span>${esc(g.name)}</span>${prog(state.mode === "guide" && i === state.guide)}</button>` : "")).join("")).join(""));
    rail.setAttribute("aria-label", state.tab === "systems" ? "House systems" : state.tab === "guides" ? "Guides" : "Hazards");
    document.querySelectorAll("#mdlTabs button").forEach((b) => b.setAttribute("aria-selected", String(b.dataset.tab === state.tab)));
    const active = rail.querySelector('.mdl-sys[aria-pressed="true"]');
    if (active && rail.scrollWidth > rail.clientWidth) rail.scrollTo({ left: active.offsetLeft - rail.clientWidth / 2 + active.offsetWidth / 2, behavior: smooth });
  }
  function setTab(t) { state.tab = t; renderRail(); }
  rail.addEventListener("click", (e) => {
    const f = e.target.closest("[data-fold]");
    if (f) { const k = f.dataset.fold; if (folded.has(k)) folded.delete(k); else folded.add(k); f.setAttribute("aria-expanded", String(!folded.has(k))); rail.querySelectorAll(`[data-grp="${k}"]`).forEach((x) => { x.hidden = folded.has(k); }); return; }
    const b = e.target.closest(".mdl-sys"); if (!b) return;
    if (b.dataset.act === "find") openSearch(); else if (b.dataset.tab) setTab(b.dataset.tab);
    else if (b.dataset.g != null) openGuide(+b.dataset.g); else if (b.dataset.h != null) openHazard(+b.dataset.h); else go(+b.dataset.i, 0);
  });
  const tabs = $("mdlTabs"); if (tabs) tabs.addEventListener("click", (e) => { const b = e.target.closest("button"); if (b) setTab(b.dataset.tab); });

  /* ------------------------------------------------------------------ the 3D view follows the state */
  function show(si, vi) { showView(si + "/" + vi, systems[si].variants[vi]); }
  function showView(key, variant) {
    if (shown === key) return;
    shown = key; let kinds = [];
    if (engine) kinds = engine.select(variant).kinds;
    paintLegend(kinds);
    if (variant.sim && state.mode === "system") sim.ready(variant); else sim.off();
    if (variant.machine && state.mode === "system") machine.ready(variant); else machine.off();
  }
  // the colour key is also a filter: point at or tap a colour and everything else in the drawing dims
  const simFor = {}; systems.forEach((s) => s.variants.forEach((x, k) => { if (x.sim) (x.sim.hazards || []).forEach((id) => { (simFor[id] = simFor[id] || []).push([s.id + (k ? "--" + x.id : ""), x.name]); }); }));
  const sim = mountSim({ engine, panel, stage: $("mdlStage") });
  const machine = mountMachine({ engine, panel, stage: $("mdlStage"), reduce });
  // clicking an object in the drawing: inside a machine it explains the part, anywhere else it opens the machine
  if (engine) engine.onPart((p) => { if (p.go) jump(p.go); else machine.pick(p.id); });
  const say = document.createElement("p"); say.className = "mdl__say"; say.setAttribute("aria-live", "polite"); say.hidden = true; legend.parentNode.insertBefore(say, legend);
  let keyKinds = [], keyPick = null;
  const IDLE = "Tap a colour here, or a pipe in the drawing, to see only that.";
  function paintSay(id) {
    const k = keyKinds.find((x) => x.id === id);
    say.innerHTML = k ? `<b><i style="background:${k.color}"></i>${esc(k.name)}</b>${k.say ? " " + esc(k.say) : ""}` : IDLE;
    say.classList.toggle("is-idle", !k); say.hidden = legend.hidden || keyKinds.length < 2;
    say.style.setProperty("--key-h", legend.offsetHeight + "px");
  }
  if (window.ResizeObserver) new ResizeObserver(() => say.style.setProperty("--key-h", legend.offsetHeight + "px")).observe(legend); // the key grows and shrinks while a simulation runs
  function paintLegend(kinds) {
    keyKinds = kinds || []; keyPick = null;
    const many = keyKinds.length > 1 && !!engine;
    legend.innerHTML = keyKinds.map((k) => `<button type="button" data-k="${esc(k.id)}" aria-pressed="false"${many ? "" : " disabled"}><i style="background:${k.color}"></i>${esc(k.name)}</button>`).join("") + (many ? `<button type="button" class="mdl__legend-all" data-k="" hidden>Show everything</button>` : "");
    legend.hidden = !keyKinds.length; legend.classList.remove("has-pick");
    paintSay(null);
  }
  // a machine or a simulation redraws itself as it runs: the key follows what is in the drawing now, and keeps the pick
  if (engine) {
    const again = engine.rebuild;
    engine.rebuild = () => { const r = again(), was = keyPick, ids = (l) => l.map((k) => k.id).sort().join(); if (r && ids(r.kinds) !== ids(keyKinds)) { paintLegend(r.kinds); if (was && r.kinds.some((k) => k.id === was)) pickKind(was); } return r; };
  }
  function pickKind(id, at) {
    keyPick = id && (at || id !== keyPick) ? id : null;
    if (engine) engine.pick(keyPick, at);
    legend.querySelectorAll("[data-k]").forEach((b) => { if (b.dataset.k) b.setAttribute("aria-pressed", String(b.dataset.k === keyPick)); else b.hidden = !keyPick; });
    legend.classList.toggle("has-pick", !!keyPick); paintSay(keyPick);
  }
  legend.addEventListener("click", (e) => { const b = e.target.closest("[data-k]"); if (b && !b.disabled) pickKind(b.dataset.k || null); });
  // tapping a pipe, duct or wire in the drawing names it and picks its colour; tapping empty space lets go
  if (engine) engine.onPipe((h) => {
    if (h && keyKinds.length > 1 && keyKinds.some((k) => k.id === h.kind)) pickKind(h.kind, h.at);
    else if (!h && keyPick) pickKind(null);
  });
  // a mouse can preview a colour by pointing at it; leaving the key goes back to what was picked
  if (engine && matchMedia("(hover: hover)").matches) {
    legend.addEventListener("pointerover", (e) => { const b = e.target.closest("[data-k]"); if (b && b.dataset.k && !b.disabled) { engine.pick(b.dataset.k); paintSay(b.dataset.k); } });
    legend.addEventListener("pointerleave", () => { if (engine.picked() !== keyPick) engine.pick(keyPick); paintSay(keyPick); });
  }

  /* ------------------------------------------------------------------ playing through steps or stops */
  const count = () => (state.mode === "guide" ? guides[state.guide].stops.length : curV().steps.length);
  const at = () => (state.mode === "guide" ? state.stop : state.step);
  const move = (i, fromPlay, follow) => (state.mode === "guide" ? setStop(i, fromPlay, follow) : setStep(i, fromPlay, follow));
  function paintPlay() { const b = panel.querySelector(".mdl-play"); if (b) { b.setAttribute("aria-pressed", String(state.playing)); b.querySelector("span").textContent = state.playing ? "Pause" : "Play"; } }
  function stop() { state.playing = false; clearTimeout(timer); paintPlay(); }
  function play() {
    if (!count()) return;
    state.playing = true; paintPlay();
    const next = () => {
      const i = at() == null ? 0 : at() + 1;
      if (i >= count()) { stop(); return; }
      move(i, true);
      const on = panel.querySelector(".mdl-step.is-on .mdl-step__d");
      timer = setTimeout(next, 3400 + (on ? on.textContent.length : 120) * 42);
    };
    if (at() != null && at() >= count() - 1) { if (state.mode === "guide") state.stop = null; else state.step = null; }
    next();
  }

  /* ------------------------------------------------------------------ stepper on the stage */
  const stepper = $("mdlStepper"), stepN = $("mdlStepN"), stepT = $("mdlStepT");
  function paintStepper() {
    if (!stepper) return;
    const n = count(), i = at(), guide = state.mode === "guide";
    stepN.textContent = i == null ? `${guide ? "Guide" : "Tour"} · ${n} ${guide ? "stops" : "steps"}` : `${pad(i + 1)} / ${pad(n)}`;
    stepT.textContent = i == null ? "" : guide ? guides[state.guide].stops[i].t : curV().steps[i].t;
    stepper.querySelector('[data-d="-1"]').disabled = i == null;
    stepper.querySelector('[data-d="1"]').disabled = i != null && i >= n - 1;
    const p = rail.querySelector('.mdl-sys[aria-pressed="true"] .mdl-sys__p'), a = rail.querySelector('.mdl-sys[aria-pressed="true"]');
    if (a && i != null) { if (p) p.style.setProperty("--p", `${((i + 1) / n) * 100}%`); else a.insertAdjacentHTML("beforeend", prog(true)); } else if (p) p.remove();
    document.dispatchEvent(new CustomEvent("hause:state"));
  }
  if (stepper) stepper.addEventListener("click", (e) => {
    const b = e.target.closest("button[data-d]"); if (!b || b.disabled) return;
    const d = +b.dataset.d, i = at();
    move(d > 0 ? (i == null ? 0 : i + 1) : (i === 0 ? null : i - 1), false, true);
  });
  function paintSteps(i, fromPlay, follow) {
    panel.querySelectorAll(".mdl-step").forEach((li, k) => { const on = k === i; li.classList.toggle("is-on", on); li.classList.toggle("is-done", i != null && k < i); li.querySelector("button").setAttribute("aria-expanded", String(on)); });
    const over = panel.querySelector(".mdl-overview"); if (over) over.hidden = i == null;
    const on = panel.querySelector(".mdl-step.is-on");
    // keep the active step readable: inside the panel on desktop, under the pinned model on a phone
    if (on && (fromPlay || follow)) { const inner = panel.scrollHeight > panel.clientHeight + 4; on.scrollIntoView({ block: inner ? "nearest" : "start", behavior: smooth }); }
  }

  /* ------------------------------------------------------------------ system mode */
  const check = mountCheck({ engine, panel, reduce });
  function setStep(i, fromPlay, follow) {
    if (!fromPlay) stop();
    if (curV().machine && state.mode === "system") { state.step = null; if (i != null) machine.phase(i); return; }
    state.step = i; paintStepper(); paintSteps(i, fromPlay, follow);
    if (engine) engine.step(i);
  }
  const list = (title, items, cls) => (items && items.length ? `<details class="mdl-more"><summary>${title}<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 9l6 6 6-6"/></svg></summary><ul class="${cls}">${items.map((w) => `<li>${esc(w)}</li>`).join("")}</ul></details>` : "");
  const cta = `<div class="mdl-cta"><a class="btn" href="./#request">Get matched with a pro <span aria-hidden="true">↗</span></a>
      <p class="small">General education, drawn to explain the idea rather than to scale. Equipment, codes and layouts vary by house, so have a licensed pro confirm anything before you act on it.</p></div>`;
  const stepsHead = (label) => `<div class="mdl-steps-head"><h3 class="mdl-h">${label}</h3>
        <button type="button" class="mdl-overview" hidden>Show everything</button>
        <button type="button" class="mdl-play" aria-pressed="false"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 5v14l12-7z"/></svg><span>Play</span></button></div>`;
  function renderSystem() {
    const s = cur(), v = curV(), many = s.variants.length > 1;
    if (v.machine) {
      panel.innerHTML = `<p class="eyebrow"><span class="code">${pad(state.sys + 1)} / ${pad(systems.length)}</span> ${esc(s.group || "System")}</p>
        <h2 class="mdl-title"><span class="mdl-ico is-g-${esc((s.group || "overview").toLowerCase())}">${icon(s.icon)}</span>${esc(s.name)}</h2>
        ${many ? `<div class="mdl-variants mdl-mc__kin" role="group" aria-label="${esc(s.pick || "Type")}">${s.variants.map((x, i) => `<button type="button" class="mdl-var" data-i="${i}" aria-pressed="${i === state.variant}">${esc(x.name)}</button>`).join("")}</div>` : ""}
        ${check.html(s)}
        ${machine.html(v, s.variants)}
        <div class="mdl-mores">${list("Looking after it", s.care, "mdl-care")}${list("Questions to ask a pro", s.ask, "mdl-ask")}</div>${cta}`;
      panel.scrollTop = 0; sim.off(); machine.bind(v); check.bind(s); return;
    }
    panel.innerHTML = `
      <p class="eyebrow"><span class="code">${pad(state.sys + 1)} / ${pad(systems.length)}</span> ${esc(s.group || "System")}</p>
      ${v.home ? `<div class="mdl-intro">
        <h2 class="mdl-title">Inside the <i>house</i></h2>
        <p>${engine ? "Drag to rotate. Pick a label to open a room or take a machine apart." : "Pick a system to read how it works."}</p>
        ${engine ? '<button type="button" data-tour>Take the 2-minute tour →</button>' : ""}
        <a href="inspection.html">Plan an inspection ↗</a>
      </div>` : `<h2 class="mdl-title"><span class="mdl-ico is-g-${esc((s.group || "overview").toLowerCase())}">${icon(s.icon)}</span>${esc(s.name)}</h2>`}
      <p class="mdl-meta">${many ? `<span><b>${s.variants.length}</b> types</span>` : ""}<span><b>${v.steps.length}</b> steps</span></p>
      ${v.sim || v.home ? "" : `<p class="mdl-sum">${esc(s.summary)}</p>`}
      ${check.html(s)}
      ${many ? `<h3 class="mdl-h">${esc(s.pick || "Type")}</h3>
      <div class="mdl-variants" role="group" aria-label="${esc(s.pick || "Type")}">${s.variants.map((x, i) => `<button type="button" class="mdl-var" data-i="${i}" aria-pressed="${i === state.variant}">${esc(x.name)}</button>`).join("")}</div>` : ""}
      <div class="mdl-card">
        ${many ? `<h3>${esc(v.name)}</h3>` : ""}
        <p>${esc(v.blurb)}</p>
        ${v.facts && v.facts.length && !v.sim ? `<dl class="mdl-facts">${v.facts.map(([k, val]) => `<div><dt>${esc(k)}</dt><dd>${esc(val)}</dd></div>`).join("")}</dl>` : ""}
      </div>
      ${state.sys === 0 ? `<h3 class="mdl-h">Not sure where to start? Follow a guide</h3><div class="mdl-quick">${guides.slice(0, 5).map((g, i) => `<button type="button" data-g="${i}">${icon(g.icon)}<span>${esc(g.name)}</span></button>`).join("")}<button type="button" data-tab="guides">${icon(GUIDE)}<span>All ${guides.length} guides</span></button></div>` : ""}
      ${v.sim ? sim.html(v) : ""}
      ${stepsHead(v.sim ? "The parts in play" : "How it works")}
      <ol class="mdl-steps">${v.steps.map((x, i) => `<li class="mdl-step"><button type="button" data-i="${i}" aria-expanded="false"><b>${pad(i + 1)}</b><span><strong>${esc(x.t)}</strong><span class="mdl-step__d">${x.img ? `<img class="mdl-step__img" src="${esc(x.img)}" alt="${esc(x.alt || "")}" width="880" height="660" loading="lazy" decoding="async"><i class="mdl-step__cap">Illustration of a typical one. Yours may look different.</i>` : ""}${esc(x.d)}${x.tell ? `<span class="mdl-step__tell"><span class="mdl-step__tellh">How to tell</span>${esc(x.tell)}</span>` : ""}${x.inside ? `<i class="mdl-step__tag">Shown from the inside</i>` : ""}</span></span></button></li>`).join("")}</ol>
      ${v.watch && v.watch.length ? `<h3 class="mdl-h">Watch for</h3><ul class="mdl-watch">${v.watch.map((w) => `<li>${esc(w)}</li>`).join("")}</ul>` : ""}
      <div class="mdl-mores">${list("Looking after it", s.care, "mdl-care")}${list("Questions to ask a pro", s.ask, "mdl-ask")}</div>
      ${cta}`;
    panel.scrollTop = 0;
    if (v.sim) sim.bind(v); else sim.off();
    check.bind(s);
  }
  function go(si, vi, quiet) {
    stop(); state.mode = "system"; state.sys = si; state.variant = vi; state.step = null; state.stop = null;
    if (state.tab !== "systems") state.tab = "systems";
    renderRail(); renderSystem(); shown = null; show(si, vi); paintStepper();
    if (!quiet) { try { history.replaceState(null, "", "#" + cur().id + (state.variant ? "--" + curV().id : "")); } catch (e) { /* ignore */ } }
  }

  /* ------------------------------------------------------------------ hazard mode */
  const tickList = (key, items, cls) => { const done = store.get("prev")[key] || []; return `<ul class="${cls}">${items.map((x, i) => `<li${done.includes(i) ? ' class="is-ticked"' : ""}><input type="checkbox" id="pv-${key}-${i}" data-prev="${i}"${done.includes(i) ? " checked" : ""}><label for="pv-${key}-${i}">${esc(x.text)}</label>${x.go ? `<button type="button" data-go="${esc(x.go)}">See it</button>` : ""}</li>`).join("")}</ul>`; };
  // links to other hazards, guides or system views, by id or address
  function related(ids) {
    const out = (ids || []).map((id) => {
      const hz = hazards.find((x) => x.id === id); if (hz) return ["hazard-" + id, hz.name, "Hazard"];
      const g = guides.find((x) => x.id === id); if (g) return ["guide-" + id, g.name, "Guide"];
      const [a, b] = id.split("--"), sy = systems.find((x) => x.id === a); if (!sy) return null;
      const v = b && sy.variants.find((x) => x.id === b); return [id, sy.name + (v && sy.variants.length > 1 ? " · " + v.name : ""), "System"];
    }).filter(Boolean);
    return out.length ? `<h3 class="mdl-h">Related</h3><ul class="mdl-rel">${out.map(([go, n, k]) => `<li><button type="button" data-go="${esc(go)}"><em>${k}</em>${esc(n)}</button></li>`).join("")}</ul>` : "";
  }
  // where the text came from: publisher and a link, folded away
  const sources = (list) => (list && list.length ? `<details class="mdl-more mdl-src"><summary>Sources<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 9l6 6 6-6"/></svg></summary><ul>${list.map((x) => `<li><a href="${esc(x.url)}" rel="noopener" target="_blank">${esc(x.publisher || x.url)}</a></li>`).join("")}</ul></details>` : "");
  function renderHazard() {
    const h = hazards[state.hazard], v = h.v;
    panel.innerHTML = `
      <p class="eyebrow"><span class="code code--haz">Hazard</span> ${esc(risks[h.risk] || "")} · ${esc(h.when)}</p>
      <h2 class="mdl-title"><span class="mdl-ico is-${h.risk}">${icon(h.icon)}</span>${esc(h.name)}</h2>
      <p class="mdl-meta"><span><b>${h.signs.length}</b> warning signs</span><span><b>${h.prevent.length}</b> ways to prevent it</span><span><b>${v.steps.length}</b> steps</span></p>
      <p class="mdl-sum">${esc(h.blurb)}</p>
      ${(simFor[h.id] || []).map(([go, nm]) => `<button type="button" class="mdl-trysim" data-go="${esc(go)}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 5v14l12-7z"/></svg><span><b>Run it as a simulation</b>${esc(nm)}</span></button>`).join("")}
      <h3 class="mdl-h">Warning signs</h3>
      <ul class="mdl-watch">${h.signs.map((w) => `<li>${esc(w)}</li>`).join("")}</ul>
      ${stepsHead("How it happens")}
      ${h.from ? `<p class="small mdl-from">Shown with the ${esc(h.from)} view. <button type="button" data-go="${esc(h.addr)}">Open it</button></p>` : ""}
      <ol class="mdl-steps">${v.steps.map((x, i) => `<li class="mdl-step"><button type="button" data-i="${i}" aria-expanded="false"><b>${pad(i + 1)}</b><span><strong>${esc(x.t)}</strong><span class="mdl-step__d">${esc(x.d)}</span></span></button></li>`).join("")}</ol>
      <h3 class="mdl-h mdl-h--ok">Prevent it</h3>
      <p class="small">Tick each one off as you do it; your list stays on this device.</p>
      ${tickList(h.id, h.prevent, "mdl__cal mdl__cal--one")}
      <h3 class="mdl-h mdl-h--now">If it happens</h3>
      <ol class="mdl-act">${h.act.map((a) => `<li>${esc(a)}</li>`).join("")}</ol>
      ${h.call ? `<p class="mdl-call"><b>Who to call</b>${esc(h.call)}</p>` : ""}
      ${h.myths && h.myths.length ? `<h3 class="mdl-h">Myths and facts</h3><dl class="mdl-myths">${h.myths.map((m) => `<div><dt><i>Myth</i>${esc(m.myth)}</dt><dd><i>In fact</i>${esc(m.truth)}</dd></div>`).join("")}</dl>` : ""}
      ${related(h.related)}
      ${sources(h.sources)}
      ${cta}`;
    panel.scrollTop = 0;
  }
  function openHazard(hi, quiet) {
    stop(); state.mode = "hazard"; state.hazard = hi; state.step = null; state.stop = null; state.tab = "hazards";
    renderRail(); renderHazard(); showView(hazards[hi].key, hazards[hi].v); paintStepper();
    if (!quiet) { try { history.replaceState(null, "", "#hazard-" + hazards[hi].id); } catch (e) { /* ignore */ } }
  }

  /* ------------------------------------------------------------------ guide mode */
  function renderGuide() {
    const g = guides[state.guide], gr = groups.find((x) => x.id === g.group), done = store.get("done")[g.id] || [], tick = g.group !== "wrong", diy = g.group === "diy";
    panel.innerHTML = `
      <p class="eyebrow"><span class="code">Guide</span> ${esc(gr ? gr.name : "")} · ${esc(g.time)}</p>
      <h2 class="mdl-title mdl-title--guide"><span class="mdl-ico is-${g.group}">${icon(g.icon)}</span>${esc(g.name)}</h2>
      <p class="mdl-sum">${esc(g.blurb)}</p>
      ${g.group === "wrong" ? `<p class="mdl-tagkey">${Object.entries(TAGS).map(([k, n]) => `<span class="mdl-tag mdl-tag--${k}">${n}</span>`).join("")}</p>` : ""}
      ${diy ? `<dl class="mdl-diy"><div><dt>Time</dt><dd>${esc(g.time)}</dd></div>${g.often ? `<div><dt>How often</dt><dd>${esc(g.often)}</dd></div>` : ""}${g.tools && g.tools.length ? `<div class="is-wide"><dt>You need</dt><dd>${esc(g.tools.join(", "))}</dd></div>` : ""}</dl>
        ${g.safety && g.safety.length ? `<h3 class="mdl-h mdl-h--now">Safety first</h3><ul class="mdl-watch mdl-watch--safe">${g.safety.map((w) => `<li>${esc(w)}</li>`).join("")}</ul>` : ""}` : ""}
      ${stepsHead(g.group === "wrong" ? "Work down the list" : diy ? "Step by step" : "The stops")}
      ${tick ? `<p class="mdl-progress" id="mdlProgress"></p>` : ""}
      <ol class="mdl-steps${tick ? " mdl-steps--tick" : ""}">${g.stops.map((s, i) => { const sy = systems[s.si], v = sy.variants[s.vi], st = v.steps[s.ki]; return `<li class="mdl-step${done.includes(i) ? " is-ticked" : ""}">${tick ? `<input type="checkbox" class="mdl-tick" id="tick-${g.id}-${i}" data-tick="${i}"${done.includes(i) ? " checked" : ""} aria-label="Mark stop ${i + 1} as done">` : ""}<button type="button" data-i="${i}" aria-expanded="false"><b>${pad(i + 1)}</b><span><strong>${esc(s.title || st.t)}</strong><span class="mdl-step__from">${s.tag ? `<i class="mdl-tag mdl-tag--${s.tag}">${TAGS[s.tag]}</i>` : ""}${s.careful === true ? `<i class="mdl-tag mdl-tag--now">Take care</i>` : ""}${esc(sy.name)}${sy.variants.length > 1 ? " · " + esc(v.name) : ""}</span><span class="mdl-step__d">${s.do ? `<span class="mdl-step__do">${esc(s.do)}</span>${typeof s.careful === "string" ? `<span class="mdl-step__care">${esc(s.careful)}</span>` : ""}` : `<span class="mdl-step__why">${esc(s.why)}</span>${esc(st.d)}`}</span></span></button></li>`; }).join("")}</ol>
      ${diy && g.stopIf && g.stopIf.length ? `<h3 class="mdl-h mdl-h--now">Stop and call a pro if</h3><ul class="mdl-watch">${g.stopIf.map((w) => `<li>${esc(w)}</li>`).join("")}</ul>` : ""}
      ${related(g.related)}
      ${sources(g.sources)}
      <div class="mdl-guide-foot"><button type="button" class="mdl-open" hidden>Open this system <span aria-hidden="true">→</span></button><button type="button" data-tab="guides">All guides</button></div>
      ${cta}`;
    panel.scrollTop = 0; paintProgress();
  }
  function paintProgress() {
    const p = $("mdlProgress"); if (!p) return;
    const g = guides[state.guide], n = (store.get("done")[g.id] || []).length;
    p.innerHTML = `<i style="--p:${(n / g.stops.length) * 100}%"></i><span>${n ? `${n} of ${g.stops.length} done in your house` : "Tick each stop off as you find it in your own house"}</span>`;
  }
  function setStop(i, fromPlay, follow) {
    if (!fromPlay) stop();
    state.stop = i; const g = guides[state.guide];
    if (i != null) { const s = g.stops[i]; state.sys = s.si; state.variant = s.vi; show(s.si, s.vi); if (engine) engine.step(s.ki); }
    else if (engine) engine.step(null);
    const open = panel.querySelector(".mdl-open"); if (open) open.hidden = i == null;
    paintStepper(); paintSteps(i, fromPlay, follow);
  }
  function openGuide(gi, quiet, first) {
    stop(); state.mode = "guide"; state.guide = gi; state.stop = null; state.step = null; state.tab = "guides";
    renderRail(); renderGuide();
    const s0 = guides[gi].stops[0]; state.sys = s0.si; state.variant = s0.vi; show(s0.si, s0.vi); paintStepper();
    if (first !== false) setStop(0);
    if (!quiet) { try { history.replaceState(null, "", "#guide-" + guides[gi].id); } catch (e) { /* ignore */ } }
  }

  panel.addEventListener("change", (e) => {
    const pv = e.target.closest("[data-prev]");
    if (pv) { const id = hazards[state.hazard].id, all = store.get("prev"), l = new Set(all[id] || []); if (pv.checked) l.add(+pv.dataset.prev); else l.delete(+pv.dataset.prev); all[id] = [...l]; store.set("prev", all); pv.closest("li").classList.toggle("is-ticked", pv.checked); return; }
    const c = e.target.closest("[data-tick]"); if (!c) return;
    const g = guides[state.guide], all = store.get("done"), list = new Set(all[g.id] || []), i = +c.dataset.tick;
    if (c.checked) list.add(i); else list.delete(i);
    all[g.id] = [...list].sort((a, b) => a - b); store.set("done", all);
    c.closest(".mdl-step").classList.toggle("is-ticked", c.checked); paintProgress();
  });
  panel.addEventListener("click", (e) => {
    const q = e.target.closest("[data-g]"); if (q) { openGuide(+q.dataset.g); return; }
    const hz = e.target.closest("[data-h]"); if (hz) { openHazard(+hz.dataset.h); return; }
    const gl = e.target.closest("[data-go]"); if (gl) { jump(gl.dataset.go); return; }
    const tb = e.target.closest("[data-tab]"); if (tb) { setTab(tb.dataset.tab); const r = $("mdlRail"); if (r && panel.scrollHeight <= panel.clientHeight + 4) r.scrollIntoView({ block: "start", behavior: smooth }); return; }
    const v = e.target.closest(".mdl-var"); if (v) { go(state.sys, +v.dataset.i); return; }
    const st = e.target.closest(".mdl-step button"); if (st) { const i = +st.dataset.i; move(at() === i ? null : i); return; }
    if (e.target.closest(".mdl-play")) { if (state.playing) stop(); else play(); return; }
    if (e.target.closest(".mdl-overview")) { move(null); return; }
    if (e.target.closest(".mdl-open")) { const k = guides[state.guide].stops[state.stop], ki = k.ki; go(k.si, k.vi); setStep(ki); }
  });

  /* ------------------------------------------------------------------ stage tools and the layers card */
  const tools = $("mdlTools"), view = $("mdlView");
  const glassBox = $("mdlGlass");
  function setGlass(on) { if (engine) engine.setGlass(on); if (glassBox) glassBox.checked = on; const b = tools && tools.querySelector('[data-act="glass"]'); if (b) b.setAttribute("aria-pressed", String(on)); }
  function toggleView(on) { if (!view) return; view.hidden = !on; const b = tools && tools.querySelector('[data-act="view"]'); if (b) b.setAttribute("aria-expanded", String(on)); }
  if (tools && engine) {
    tools.addEventListener("click", (e) => {
      const b = e.target.closest("button"); if (!b) return;
      if (b.dataset.act === "home") { engine.home(); return; }
      if (b.dataset.act === "view") { toggleView(view.hidden); return; }
      const on = b.getAttribute("aria-pressed") !== "true"; b.setAttribute("aria-pressed", String(on));
      if (b.dataset.act === "spin") engine.spin(on);
      if (b.dataset.act === "labels") engine.showLabels(on);
      if (b.dataset.act === "glass") setGlass(on);
    });
    engine.onUser(() => { const b = tools.querySelector('[data-act="spin"]'); if (b) b.setAttribute("aria-pressed", "false"); const h = $("mdlHint"); if (h) h.classList.add("is-gone"); });
    engine.onLabel((l) => { if (l.go) { jump(l.go); panel.focus({ preventScroll: true }); return; } if (state.mode !== "system") return; if (l.part) { machine.pick(l.part); return; } const i = engine.stepForLabel(l); if (i >= 0) setStep(i, false, true); });
  }
  if (view && engine) {
    $("mdlLevels").innerHTML = levels.map((l, i) => `<button type="button" data-level="${l.id}" aria-pressed="${i === 0}">${esc(l.name)}</button>`).join("");
    $("mdlOverlays").innerHTML = layers.map((l) => `<button type="button" data-layer="${l.id}" aria-pressed="false"><i style="background:${l.color}"></i>${esc(l.name)}</button>`).join("");
    const slice = $("mdlSlice"), sliceOut = $("mdlSliceOut"), apart = $("mdlApart"), apartOut = $("mdlApartOut");
    apart.addEventListener("input", () => { const t = +apart.value / 100; engine.setApart(t, true); apartOut.textContent = t < 0.01 ? "Off" : Math.round(t * 100) + "%"; });
    view.addEventListener("click", (e) => {
      const lv = e.target.closest("[data-level]"); if (lv) { view.querySelectorAll("[data-level]").forEach((b) => b.setAttribute("aria-pressed", String(b === lv))); engine.setLevel(lv.dataset.level); return; }
      const ly = e.target.closest("[data-layer]"); if (ly) { const on = ly.getAttribute("aria-pressed") !== "true"; ly.setAttribute("aria-pressed", String(on)); engine.setOverlay(ly.dataset.layer, on); return; }
      if (e.target.closest('[data-act="close"]')) { toggleView(false); return; }
      if (e.target.closest('[data-act="clear"]')) {
        view.querySelectorAll("[data-level]").forEach((b, i) => b.setAttribute("aria-pressed", String(i === 0))); engine.setLevel("all");
        view.querySelectorAll('[data-layer][aria-pressed="true"]').forEach((b) => { b.setAttribute("aria-pressed", "false"); engine.setOverlay(b.dataset.layer, false); });
        slice.value = 0; engine.setSlice(0); sliceOut.textContent = "Off"; setGlass(false);
        apart.value = 0; engine.setApart(0); apartOut.textContent = "Off";
      }
    });
    slice.addEventListener("input", () => { const t = +slice.value / 100; engine.setSlice(t); sliceOut.textContent = t < 0.01 ? "Off" : Math.round(t * 100) + "%"; });
    glassBox.addEventListener("change", () => setGlass(glassBox.checked));
    // room names on the floors: remembered between visits
    const roomBoxEl = $("mdlRooms");
    if (roomBoxEl) {
      roomBoxEl.checked = store.get("look").rooms !== false; engine.setRooms(roomBoxEl.checked);
      roomBoxEl.addEventListener("change", () => { engine.setRooms(roomBoxEl.checked); store.set("look", { ...store.get("look"), rooms: roomBoxEl.checked }); });
    }
    // framing detail: remembered between visits
    const frameBox = $("mdlFrame");
    if (frameBox) {
      const saved = store.get("look").frame; frameBox.checked = saved !== false; engine.setFrame(frameBox.checked);
      frameBox.addEventListener("change", () => { engine.setFrame(frameBox.checked); store.set("look", { ...store.get("look"), frame: frameBox.checked }); });
    }
  }
  // phones and tablets: one button makes the drawing fill the screen, and gives it back
  const maxBtn = $("mdlMax");
  if (maxBtn && engine) {
    const setMax = (on) => { document.documentElement.classList.toggle("mdl-is-max", on); maxBtn.setAttribute("aria-pressed", String(on)); maxBtn.setAttribute("aria-label", on ? "Shrink the drawing and show the text" : "Make the drawing fill the screen"); if (on) window.scrollTo({ top: 0 }); };
    maxBtn.addEventListener("click", () => setMax(maxBtn.getAttribute("aria-pressed") !== "true"));
    document.addEventListener("keydown", (e) => { if (e.key === "Escape" && maxBtn.getAttribute("aria-pressed") === "true") setMax(false); });
    matchMedia("(max-width: 1000px)").addEventListener("change", (m) => { if (!m.matches) setMax(false); });
  }

  /* ------------------------------------------------------------------ search */
  const pal = $("mdlPal"), palIn = $("mdlPalIn"), palOut = $("mdlPalOut");
  const index = [];
  guides.forEach((g, i) => index.push({ kind: "Guide", title: g.name, sub: g.blurb, text: g.name + " " + g.blurb, run: () => openGuide(i) }));
  systems.forEach((s, si) => {
    index.push({ kind: "System", title: s.name, sub: s.summary, text: s.name + " " + s.summary, run: () => go(si, 0) });
    s.variants.forEach((v, vi) => {
      if (s.variants.length > 1) index.push({ kind: "Type", title: v.name, sub: s.name, text: v.name + " " + v.blurb, run: () => go(si, vi) });
      v.steps.forEach((st, ki) => index.push({ kind: "Step", title: st.t, sub: s.name + (s.variants.length > 1 ? " · " + v.name : ""), text: st.t + " " + st.d, run: () => { go(si, vi); setStep(ki, false, true); } }));
    });
  });
  systems.forEach((s, si) => s.variants.forEach((v, vi) => { const m = v.machine; if (!m) return;
    Object.entries(m.parts).forEach(([id, p]) => index.push({ kind: "Part", title: p.name, sub: (s.variants.length > 1 ? v.name + " " + s.name.toLowerCase() : s.name) + " · " + p.what, text: p.name + " " + p.what + " " + p.how + " " + p.fails, run: () => { go(si, vi); machine.pick(id); } }));
    m.faults.forEach((f, k) => index.push({ kind: "Problem", title: f.t, sub: (s.variants.length > 1 ? v.name + " " + s.name.toLowerCase() : s.name) + " · " + f.d, text: v.name + " " + s.name + " " + f.t + " " + f.d, run: () => { go(si, vi); machine.fault(k); } }));
  }));
  hazards.forEach((h, i) => index.push({ kind: "Hazard", title: h.name, sub: h.blurb, text: h.name + " " + h.blurb + " " + h.signs.join(" "), run: () => openHazard(i) }));
  glossary.forEach((t) => index.push({ kind: "Term", title: t.term, sub: t.text, text: t.term + " " + t.text, run: () => jump(t.go) }));
  index.forEach((x) => { x.lt = x.title.toLowerCase(); x.lx = x.text.toLowerCase(); });
  // other modules (the 3D lessons) add their own entries to the search
  function addSearch(items) { items.forEach((x) => { x.lt = x.title.toLowerCase(); x.lx = x.text.toLowerCase(); index.push(x); }); }
  function jump(addr) {
    if (!addr) return;
    const st = $("mdlStage"), up = () => { if (st) st.scrollIntoView({ block: "start", behavior: smooth }); };
    if (addr.startsWith("hazard-")) { const hi = hazards.findIndex((x) => x.id === addr.slice(7)); if (hi >= 0) { openHazard(hi); up(); } return; }
    if (addr.startsWith("guide-")) { const gi = guides.findIndex((x) => x.id === addr.slice(6)); if (gi >= 0) { openGuide(gi); up(); } return; }
    const [a, b] = addr.split("--"), si = systems.findIndex((s) => s.id === a); if (si < 0) return; go(si, Math.max(0, systems[si].variants.findIndex((v) => v.id === b))); up();
  }
  // open a system view by its address without touching the page address or scrolling
  function jumpTo(addr) { const [x, y] = String(addr || "").split("--"), si = systems.findIndex((q) => q.id === x); if (si >= 0) go(si, Math.max(0, systems[si].variants.findIndex((v) => v.id === y)), true); }
  let hits = [], sel = 0;
  function search(q) {
    const words = q.toLowerCase().split(/\s+/).filter(Boolean);
    if (!words.length) { hits = index.filter((x) => x.kind === "Guide").slice(0, 5).concat(index.filter((x) => x.kind === "Hazard").slice(0, 4), index.filter((x) => x.kind === "System").slice(1, 4), index.filter((x) => x.kind === "Lesson").slice(0, 3)); }
    else {
      const rank = { Guide: 3, System: 4, Type: 3, Step: 1, Term: 2, Hazard: 4, Lesson: 5, Part: 4, Problem: 5 }, seen = new Set();
      const score = (x, needAll) => {
        let s = 0, matched = 0;
        for (const w of words) {
          if (x.lt.startsWith(w)) { s += 9; matched++; }
          else if (x.lt.includes(w)) { s += 6; matched++; }
          else if (x.lx.includes(w)) { s += 2; matched++; }
          else if (needAll) return null;
        }
        return matched ? { x, s: s + rank[x.kind] } : null;
      };
      hits = index.map((x) => score(x, true)).filter(Boolean);
      if (!hits.length) hits = index.map((x) => score(x, false)).filter(Boolean);
      hits = hits.sort((a, b) => b.s - a.s).map((h) => h.x).filter((x) => { const k = x.kind + x.title; if (seen.has(k)) return false; seen.add(k); return true; }).slice(0, 14);
    }
    sel = 0;
    palOut.innerHTML = hits.length ? hits.map((x, i) => `<li role="option" id="mdlHit${i}" data-i="${i}" aria-selected="${i === 0}"><b>${esc(x.kind)}</b><span><strong>${esc(x.title)}</strong><em>${esc(x.sub.length > 110 ? x.sub.slice(0, 108) + "…" : x.sub)}</em></span></li>`).join("") : `<li class="mdl-pal__none">No model part matches “${esc(q)}”. <a href="search.html?q=${encodeURIComponent(q)}">Search the whole HAUSE site</a>.</li>`;
    palIn.setAttribute("aria-activedescendant", hits.length ? "mdlHit0" : "");
  }
  function pick(i) { const h = hits[i]; if (!h) return; closeSearch(); h.run(); }
  let lastFocus = null;
  function openSearch() { if (!pal) return; lastFocus = document.activeElement; pal.hidden = false; palIn.value = ""; search(""); palIn.focus(); }
  function closeSearch() { if (!pal || pal.hidden) return; pal.hidden = true; if (lastFocus && lastFocus.focus) lastFocus.focus(); }
  if (pal) {
    palIn.addEventListener("input", () => search(palIn.value));
    palIn.addEventListener("keydown", (e) => {
      if (e.key === "ArrowDown" || e.key === "ArrowUp") { if (!hits.length) return; sel = (sel + (e.key === "ArrowDown" ? 1 : hits.length - 1)) % hits.length; palOut.querySelectorAll("li").forEach((li, i) => li.setAttribute("aria-selected", String(i === sel))); palIn.setAttribute("aria-activedescendant", "mdlHit" + sel); const li = $("mdlHit" + sel); if (li) li.scrollIntoView({ block: "nearest" }); e.preventDefault(); }
      else if (e.key === "Enter") { pick(sel); e.preventDefault(); }
      else if (e.key === "Escape") { closeSearch(); e.preventDefault(); }
      else if (e.key === "Tab") e.preventDefault();
    });
    palOut.addEventListener("click", (e) => { const li = e.target.closest("li[data-i]"); if (li) pick(+li.dataset.i); });
    pal.addEventListener("click", (e) => { if (e.target === pal || e.target.closest('[data-act="close"]')) closeSearch(); });
    document.querySelectorAll("[data-find]").forEach((b) => b.addEventListener("click", openSearch));
  }

  /* ------------------------------------------------------------------ keys */
  document.addEventListener("keydown", (e) => {
    if (e.altKey || e.ctrlKey || e.metaKey) { if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k" && pal) { openSearch(); e.preventDefault(); } return; }
    if (/^(INPUT|TEXTAREA|SELECT|CANVAS)$/.test(e.target.tagName) || (pal && !pal.hidden)) return;
    if (e.key === "/") { openSearch(); e.preventDefault(); return; }
    if (e.key === "Escape" && view && !view.hidden) { toggleView(false); return; }
    const n = count(), i = at();
    if (e.key === "ArrowRight") { move(i == null ? 0 : Math.min(n - 1, i + 1), false, true); e.preventDefault(); }
    else if (e.key === "ArrowLeft") { move(i == null || i === 0 ? null : i - 1, false, true); e.preventDefault(); }
  });

  /* ------------------------------------------------------------------ below the model: guides, comparison, glossary */
  const toTop = () => { const st = document.querySelector(".mdl__app"); if (st) st.scrollIntoView({ block: "start", behavior: smooth }); };
  const cards = $("mdlGuides");
  if (cards) {
    cards.innerHTML = groups.map((gr) => `<li class="mdl__guides-h"><h3>${esc(gr.name)}</h3><p>${esc(gr.note)}</p></li>` + guides.map((g, i) => (g.group === gr.id ? `<li><button type="button" data-g="${i}"${g.group === "wrong" ? ' class="is-wrong"' : g.group === "diy" ? ' class="is-diy"' : ""}>${icon(g.icon)}<strong>${esc(g.name)}</strong><span>${esc(g.blurb)}</span><em>${esc(g.time)} →</em></button></li>` : "")).join("")).join("");
    cards.addEventListener("click", (e) => { const b = e.target.closest("[data-g]"); if (b) { openGuide(+b.dataset.g); toTop(); } });
  }
  if (compare) {
    const list = systems.filter((x) => x.compare), tabs = $("mdlCmpTabs"), title = $("cmp-title"), eyebrow = $("mdlCmpWhat");
    const NOTES = { heating: ["Ten ways to heat the <i>same</i> house.", "The same rooms, the same winter. What changes is the fuel, how the heat travels, and what else the system can do."], "hot-water": ["Five ways to make <i>hot water</i>.", "From the standard gas tank to a heat pump on top of one. They differ in fuel, in whether they store water, and in how they vent."], cooling: ["Three ways to <i>cool</i> it down.", "All three move heat out with the same refrigerant loop. What differs is what they share with the rest of the house."] };
    let shownCmp = 0;
    const draw = (k) => {
      shownCmp = k; const s = list[k], cols = s.compare, n = NOTES[s.id];
      if (title && n) title.innerHTML = n[0]; const lede = $("mdlCmpLede"); if (lede && n) lede.textContent = n[1] + " Pick a row to see it in the model.";
      if (eyebrow) eyebrow.textContent = s.name;
      if (tabs) tabs.querySelectorAll("button").forEach((b, i) => b.setAttribute("aria-selected", String(i === k)));
      compare.innerHTML = `<table><caption class="sr">${esc(s.name)} types compared</caption><thead><tr><th scope="col">Type</th>${cols.map((c) => `<th scope="col">${esc(c)}</th>`).join("")}</tr></thead><tbody>${s.variants.map((v, i) => `<tr><th scope="row"><button type="button" data-i="${i}">${esc(v.name)}</button></th>${cols.map((c) => `<td>${esc((v.facts.find((f) => f[0] === c) || ["", "–"])[1])}</td>`).join("")}</tr>`).join("")}</tbody></table>`;
    };
    if (tabs) { tabs.innerHTML = list.map((s, i) => `<button type="button" role="tab" aria-selected="${i === 0}">${esc(s.name)}</button>`).join(""); tabs.addEventListener("click", (e) => { const b = e.target.closest("button"); if (b) draw([...tabs.children].indexOf(b)); }); }
    if (list.length) draw(0);
    compare.addEventListener("click", (e) => { const b = e.target.closest("button"); if (!b) return; go(systems.indexOf(list[shownCmp]), +b.dataset.i); toTop(); });
  }

  /* ------------------------------------------------------------------ the care calendar */
  const cal = $("mdlCal"), calTabs = $("mdlCalTabs");
  if (cal && calendar.length) {
    const now = new Date().getMonth(), year = new Date().getFullYear();
    let season = Math.max(0, calendar.findIndex((c) => c.months.includes(now)));
    const draw = () => {
      const c = calendar[season], key = c.id + "-" + (c.id === "winter" && now <= 1 ? year - 1 : year), done = store.get("cal")[key] || [];
      calTabs.querySelectorAll("button").forEach((b, i) => b.setAttribute("aria-selected", String(i === season)));
      cal.innerHTML = c.tasks.map((x, i) => `<li${done.includes(i) ? ' class="is-ticked"' : ""}><input type="checkbox" id="cal-${c.id}-${i}" data-cal="${i}"${done.includes(i) ? " checked" : ""}><label for="cal-${c.id}-${i}">${esc(x.text)}</label>${x.go ? `<button type="button" data-go="${esc(x.go)}">See it</button>` : ""}</li>`).join("");
      const p = $("mdlCalProgress"); if (p) p.textContent = `${done.length} of ${c.tasks.length} done this ${c.name.toLowerCase()}`;
      cal.dataset.key = key;
    };
    calTabs.innerHTML = calendar.map((c, i) => `<button type="button" role="tab" aria-selected="${i === season}">${esc(c.name)}${c.months.includes(now) ? " <small>now</small>" : ""}</button>`).join("");
    calTabs.addEventListener("click", (e) => { const b = e.target.closest("button"); if (b) { season = [...calTabs.children].indexOf(b); draw(); } });
    cal.addEventListener("change", (e) => { const c = e.target.closest("[data-cal]"); if (!c) return; const all = store.get("cal"), k = cal.dataset.key, l = new Set(all[k] || []); if (c.checked) l.add(+c.dataset.cal); else l.delete(+c.dataset.cal); all[k] = [...l]; store.set("cal", all); draw(); });
    cal.addEventListener("click", (e) => { const b = e.target.closest("[data-go]"); if (b) jump(b.dataset.go); });
    draw();
  }
  const gl = $("mdlGloss"), glIn = $("mdlGlossIn");
  if (gl) {
    const draw = (q) => {
      const w = q.trim().toLowerCase(), rows = glossary.filter((t) => !w || t.term.toLowerCase().includes(w) || t.text.toLowerCase().includes(w));
      gl.innerHTML = rows.length ? rows.map((t) => `<div><dt>${esc(t.term)}</dt><dd>${esc(t.text)}${t.go ? ` <button type="button" data-go="${esc(t.go)}">See it in the model</button>` : ""}</dd></div>`).join("") : `<p class="small">No term matches “${esc(q)}”.</p>`;
    };
    draw("");
    if (glIn) glIn.addEventListener("input", () => draw(glIn.value));
    gl.addEventListener("click", (e) => { const b = e.target.closest("[data-go]"); if (b) jump(b.dataset.go); });
  }

  /* ------------------------------------------------------------------ start from the address, or the overview */
  // #heating--heat-pump opens a system and type; #guide-moved-in opens a guide
  // #heating~filter opens one check of a system; #fridge~f0 opens the first problem of a machine
  function fromHash(quiet) {
    const [h, more] = location.hash.replace(/^#/, "").split("~");
    if (h.startsWith("hazard-")) { const hi = hazards.findIndex((x) => x.id === h.slice(7)); if (hi >= 0) { openHazard(hi, quiet); return true; } }
    if (h.startsWith("guide-")) { const gi = guides.findIndex((g) => g.id === h.slice(6)); if (gi >= 0) { openGuide(gi, quiet); return true; } }
    const [a, b] = h.split(/--|\//), si = systems.findIndex((s) => s.id === a); if (si < 0) return false;
    go(si, Math.max(0, systems[si].variants.findIndex((v) => v.id === b)), quiet);
    if (more) setTimeout(() => { if (/^f\d+$/.test(more) && curV().machine) machine.fault(+more.slice(1)); else check.open(more); }, 60);
    return true;
  }
  if (!fromHash(true)) go(0, 0, true);
  window.addEventListener("hashchange", () => fromHash(true));
  // hazard cards below the model
  const hcards = $("mdlHazards");
  if (hcards) {
    hcards.innerHTML = Object.entries(risks).map(([rk, rn]) => `<li class="mdl__guides-h"><h3>${esc(rn)}</h3></li>` + hazards.map((h, i) => (h.risk === rk ? `<li><button type="button" data-h="${i}" class="is-${rk}">${icon(h.icon)}<strong>${esc(h.name)}</strong><span>${esc(h.blurb)}</span><em>${esc(h.when)} →</em></button></li>` : "")).join("")).join("");
    hcards.addEventListener("click", (e) => { const b = e.target.closest("[data-h]"); if (b) { openHazard(+b.dataset.h); toTop(); } });
  }
  // tab counts in the rail head
  document.querySelectorAll("#mdlTabs button").forEach((b) => { const n = { systems: systems.length, guides: guides.length, hazards: hazards.length }[b.dataset.tab]; if (n && !b.querySelector("em")) b.insertAdjacentHTML("beforeend", `<em>${n}</em>`); });
  // on a phone the long lists under the model start short and open on request
  for (const [id, keep, what] of [["mdlLessons", 4, "lessons"], ["mdlGuides", 6, "guides"], ["mdlHazards", 6, "hazards"], ["mdlGloss", 8, "words"]]) {
    const l = $(id), n = l ? l.children.length : 0; if (n <= keep + 2) continue; l.classList.add("is-short");
    const b = document.createElement("button"); b.type = "button"; b.className = "mdl-showall"; b.textContent = `Show all ${id === "mdlGloss" ? "" : n + " "}${what}`; const all = () => { const first = l.children[keep]; l.classList.remove("is-short"); b.remove(); return first; };
    b.addEventListener("click", () => { const f = all(), t = f && (f.querySelector("button, a") || f); if (t && t.focus) t.focus({ preventScroll: true }); }); l.after(b); if (id === "mdlGloss" && $("mdlGlossIn")) $("mdlGlossIn").addEventListener("input", all, { once: true });
  }
  return { check, sim, machine, paintLegend, go, jumpTo, addSearch, setStep, setStop, openGuide, openHazard, play, stop, state, openSearch, setGlass, setTab, count, at, guides, hazards, groups, risks, systems };
}
