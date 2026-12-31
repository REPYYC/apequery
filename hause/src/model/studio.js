// Controls for looking harder at the model: camera presets, animation speed, the house's pipe materials, the
// outdoor temperature (the thermal camera reacts), inspect mode (every labelled part opens a card), a side-by-side
// compare of two types of the same system, and a card that says what changed when you swap types.
import { GLOSSARY } from "./catalog/glossary.js";
import { ROOFS, SIDINGS } from "./dollhouse.js";

const $ = (id) => document.getElementById(id);
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

const MATS = {
  supply: [
    ["pex", "PEX", "Flexible plastic, red for hot and blue for cold. Standard in new houses, often run from a manifold."],
    ["copper", "Copper", "Rigid and long-lasting, common from the 1950s on. In old runs, look for green crust at joints and pinhole leaks."],
    ["polyb", "Poly-B", "Grey polybutylene, common in houses built from the late 1970s to the mid 1990s. It tends to fail at the fittings, and insurers ask about it."],
    ["kitec", "Kitec", "Orange (hot) and blue (cold) plastic-aluminum pipe with brass fittings, put in some houses from the mid 1990s to about 2007. The fittings can corrode."],
    ["galv", "Galvanized", "Steel pipe common before about 1960. It rusts from the inside until the pressure drops and the threads leak."]
  ],
  drain: [
    ["abs", "Plastic", "Black plastic (ABS) drains with glued joints, standard in houses built since about the 1970s."],
    ["castiron", "Cast iron", "Heavy and quiet, common in older houses. It rusts and cracks along the bottom of horizontal runs; slow drains and a sewer smell are clues."]
  ]
};
const VIEWS = [["front", "Front"], ["back", "Back"], ["left", "Left"], ["right", "Right"], ["top", "Top"], ["basement", "Basement"], ["attic", "Attic"]];
const SPEEDS = [[0, "Pause"], [0.5, "½×"], [1, "1×"], [2, "2×"]];
const weatherNote = (t) => t <= -25 ? "Deep cold. The house loses heat fastest now, and the thermal camera shows where. A furnace runs long cycles. A cold-climate heat pump still heats but gives less, and backup heat may take over. Keep vents clear of snow."
  : t <= -10 ? "Cold. Heating runs often. Pipes in outside walls, crawlspaces and garages are at risk of freezing."
  : t <= 5 ? "Cool. Heat pumps work well in this range, and a furnace cycles gently."
  : t <= 18 ? "Mild. Little heating is needed: a good time to have the furnace or the air conditioner serviced."
  : "Warm. Cooling may run, and heat comes in through the roof and the windows instead of leaking out.";

export function mountStudio({ ui, engine }) {
  if (!ui || !engine) return null;
  const { systems, hazards, state } = ui, stage = $("mdlStage"), tools = $("mdlTools"), legend = $("mdlLegend");
  const view = () => (state.mode === "hazard" ? hazards[state.hazard].v : systems[state.sys].variants[state.variant]);

  /* ---------------------------------------------------------------- the controls sheet */
  tools.insertAdjacentHTML("beforeend", `<button type="button" data-st="inspect" aria-pressed="false" title="Show every part of this view, and click one to learn about it">Inspect</button><button type="button" data-st="compare" aria-pressed="false" title="Two types side by side">Compare</button><button type="button" data-st="doll" aria-pressed="false" title="A solid house with real materials, its near walls cut away">Dollhouse</button><button type="button" data-st="controls" aria-expanded="false" aria-controls="mdlStudio">Controls</button>`);
  const sheet = document.createElement("div");
  sheet.className = "mdl__view mdl-studio"; sheet.id = "mdlStudio"; sheet.hidden = true;
  const seg = (key, list, on) => `<div class="mdl__seg mdl-studio__seg" data-key="${key}">${list.map(([v, n]) => `<button type="button" data-v="${v}" aria-pressed="${String(v) === String(on)}">${n}</button>`).join("")}</div>`;
  const pipes = engine.pipes();
  sheet.innerHTML = `<div class="mdl__view-head"><b>Controls</b><button type="button" data-st="close" aria-label="Close controls">Close</button></div>
    <p class="mdl__view-h">Look</p>${seg("look", [["xray", "X-ray"], ["doll", "Dollhouse"], ["both", "Both"]], "xray")}
    <label class="mdl__check" for="mdlCut"><input type="checkbox" id="mdlCut" checked><span>Cut away the walls facing you</span></label>
    <p class="mdl__view-h">Roof</p>${seg("roof", ROOFS.map((r) => [r.id, r.name.split(" ")[0] === "Low-slope" ? "Flat" : r.name.split(" ")[0]]), "asphalt")}
    <p class="mdl__view-h">Siding</p>${seg("siding", SIDINGS.map((r) => [r.id, r.name]), "vinyl")}
    <p class="mdl__view-h">Weather on the house</p>${seg("weather", [["", "None"], ["hail", "Hail"], ["rain", "Rain"]], "")}
    <div class="mdl-mat" id="mdlMat"></div>
    <p class="mdl__view-h">Camera</p>${seg("view", VIEWS, "")}
    <p class="mdl__view-h">Show</p><div class="mdl__seg mdl-studio__seg" data-key="proxy"><button type="button" data-v="spin" aria-pressed="false">Spin</button><button type="button" data-v="labels" aria-pressed="true">Labels</button><button type="button" data-v="glass" aria-pressed="false">Inside the equipment</button></div>
    <p class="mdl__view-h">Animation speed</p>${seg("speed", SPEEDS, 1)}
    <p class="mdl__view-h">Water pipes in this house</p>${seg("supply", MATS.supply.map((m) => [m[0], m[1]]), pipes.supply)}<p class="mdl-studio__note" id="mdlMatS"></p>
    <p class="mdl__view-h">Drains</p>${seg("drain", MATS.drain.map((m) => [m[0], m[1]]), pipes.drain)}<p class="mdl-studio__note" id="mdlMatD"></p>
    <label class="mdl__slice" for="mdlTemp"><span>Outdoor temperature</span><output id="mdlTempOut" for="mdlTemp">Off</output></label>
    <input type="range" id="mdlTemp" min="-35" max="30" value="30" step="1"><p class="mdl-studio__note" id="mdlTempNote">Drag to see where the house loses heat on the thermal camera.</p>`;
  stage.appendChild(sheet);
  const note = (id, key, v) => { const m = MATS[key].find((x) => x[0] === v); $(id).textContent = m ? m[2] : ""; };
  note("mdlMatS", "supply", pipes.supply); note("mdlMatD", "drain", pipes.drain);
  const openSheet = (on) => { sheet.hidden = !on; tools.querySelector('[data-st="controls"]').setAttribute("aria-expanded", String(on)); };
  const legendFrom = (out) => { if (out && ui.paintLegend) ui.paintLegend(out.kinds); };
  sheet.addEventListener("click", (e) => {
    if (e.target.closest('[data-st="close"]')) { openSheet(false); return; }
    const b = e.target.closest("[data-v]"); if (!b) return;
    const key = b.parentElement.dataset.key, v = b.dataset.v;
    if (key === "proxy") { const t = tools.querySelector(`[data-act="${v}"]`); if (t) { t.click(); b.setAttribute("aria-pressed", t.getAttribute("aria-pressed")); } return; }
    if (key !== "view") b.parentElement.querySelectorAll("button").forEach((x) => x.setAttribute("aria-pressed", String(x === b)));
    if (key === "look") setLook(v);
    else if (key === "roof") { engine.doll.setRoof(v); look === "xray" && setLook("doll"); matCard("roof", v); }
    else if (key === "siding") { engine.doll.setSiding(v); look === "xray" && setLook("doll"); matCard("siding", v); }
    else if (key === "weather") { engine.doll.setWeather(v); if (v && look === "xray") setLook("doll"); if (v) { $("mdlCut").checked = false; engine.doll.setCutaway(false); } }
    else if (key === "view") engine.view(v);
    else if (key === "speed") engine.setSpeed(+v);
    else if (key === "supply") { legendFrom(engine.setPipes(v, null)); note("mdlMatS", "supply", v); }
    else if (key === "drain") { legendFrom(engine.setPipes(null, v)); note("mdlMatD", "drain", v); }
  });
  // the look, and a card on the material just chosen
  let look = "xray";
  function setLook(v, open) {
    look = v; engine.setLook(v); if (open != null) { $("mdlCut").checked = open; engine.doll.setCutaway(open); }
    sheet.querySelectorAll('[data-key="look"] button').forEach((x) => x.setAttribute("aria-pressed", String(x.dataset.v === v)));
    tools.querySelector('[data-st="doll"]').setAttribute("aria-pressed", String(v !== "xray"));
    stage.classList.toggle("is-doll", v !== "xray"); document.dispatchEvent(new CustomEvent("hause:look"));
  }
  function matCard(kind, id) {
    const m = (kind === "roof" ? ROOFS : SIDINGS).find((x) => x.id === id), box = $("mdlMat"); if (!m || !box) return;
    box.innerHTML = `<p class="eyebrow"><span class="code">${kind === "roof" ? "Roof" : "Siding"}</span> ${esc(m.name)}</p><p>${esc(m.what)}</p><p><b>Hail</b> ${esc(m.hail)}</p><p><b>Watch for</b> ${esc(m.watch)}</p>
      <p class="mdl-mat__go"><button type="button" data-go="${kind === "roof" ? "roof--roof-layers" : "structure--wall-layers"}">See the layers behind it →</button><button type="button" data-go="hazard-hail">Hail damage →</button></p>`;
  }
  $("mdlCut").addEventListener("change", (e) => { engine.doll.setCutaway(e.target.checked); document.dispatchEvent(new CustomEvent("hause:look")); });
  // 0 closed up, 1 the front cut away, 2 solid and x-ray together, 3 x-ray
  const lookStop = () => (look === "xray" ? 3 : look === "both" ? 2 : $("mdlCut").checked ? 1 : 0);
  sheet.addEventListener("click", (e) => { const g = e.target.closest("[data-go]"); if (g) { const a = g.dataset.go; location.hash = a; } });
  const temp = $("mdlTemp"), tOut = $("mdlTempOut");
  temp.addEventListener("input", () => {
    const t = +temp.value, k = Math.max(0, Math.min(1, (20 - t) / 55));
    engine.setOverlay("thermal", t < 30); engine.setOverlayGain(0.12 + 0.88 * k);
    const chip = document.querySelector('#mdlOverlays [data-layer="thermal"]'); if (chip) chip.setAttribute("aria-pressed", String(t < 30));
    tOut.textContent = t >= 30 ? "Off" : `${t} °C`; $("mdlTempNote").textContent = t >= 30 ? "Drag to see where the house loses heat on the thermal camera." : weatherNote(t);
  });

  /* ---------------------------------------------------------------- what changed when you swap types */
  const toast = document.createElement("div");
  toast.className = "mdl-diff"; toast.hidden = true; toast.setAttribute("role", "status"); stage.appendChild(toast);
  /* ---------------------------------------------------------------- inspect: every part is a button */
  const card = document.createElement("div");
  card.className = "mdl-part"; card.hidden = true; card.setAttribute("role", "dialog"); card.setAttribute("aria-label", "About this part");
  stage.appendChild(card);
  let inspecting = false;
  function about(l) {
    const v = view(), i = v.steps.findIndex((s, k) => engine.stepLabels(s.st == null ? k : s.st).includes(l.text)), st = i >= 0 ? v.steps[i] : null;
    const low = l.text.toLowerCase(), g = GLOSSARY.find((x) => low.includes(x.term.toLowerCase()) || x.term.toLowerCase().includes(low));
    card.innerHTML = `<button type="button" class="mdl-part__x" data-c="x" aria-label="Close">×</button><p class="eyebrow"><span class="code">Part</span> ${esc(v.name || "")}</p><h3>${esc(l.text)}</h3>
      ${g ? `<p class="mdl-part__g"><b>${esc(g.term)}</b> ${esc(g.text)}</p>` : ""}
      ${st ? `<p class="mdl-part__s"><b>Step ${i + 1}: ${esc(st.t)}</b> ${esc(st.d)}</p><button type="button" class="mdl-part__go" data-c="go" data-i="${i}">Show this step →</button>` : ""}`;
    card.hidden = false;
  }
  card.addEventListener("click", (e) => {
    const b = e.target.closest("[data-c]"); if (!b) return;
    if (b.dataset.c === "go") { setInspect(false); if (state.mode === "guide") ui.go(state.sys, state.variant); ui.setStep(+b.dataset.i, false, true); }
    card.hidden = true;
  });
  function setInspect(on) {
    inspecting = on; tools.querySelector('[data-st="inspect"]').setAttribute("aria-pressed", String(on));
    stage.classList.toggle("is-inspecting", on); engine.setInspect(on, about); if (!on) card.hidden = true; if (on) toast.hidden = true;
  }

  /* ---------------------------------------------------------------- compare two types side by side */
  const cmp = document.createElement("div");
  cmp.className = "mdl-cmp"; cmp.hidden = true; stage.appendChild(cmp);
  let cmpOn = false;
  function facts(v) { return new Map((v.facts || []).map((f) => [f[0], f[1]])); }
  function paintCmp(bi) {
    const s = systems[state.sys], a = s.variants[state.variant], b = s.variants[bi], fa = facts(a), fb = facts(b), keys = [...new Set([...fa.keys(), ...fb.keys()])];
    cmp.innerHTML = `<div class="mdl-cmp__top"><p><b>${esc(a.name)}</b></p><label><span class="sr">Compare with</span><select id="mdlCmpB">${s.variants.map((v, i) => (i === state.variant ? "" : `<option value="${i}"${i === bi ? " selected" : ""}>${esc(v.name)}</option>`)).join("")}</select></label><button type="button" data-c="close">Close</button></div>
      <table class="mdl-cmp__t">${keys.map((k) => `<tr class="${fa.get(k) !== fb.get(k) ? "is-diff" : ""}"><td>${esc(fa.get(k) || "–")}</td><th>${esc(k)}</th><td>${esc(fb.get(k) || "–")}</td></tr>`).join("")}</table>`;
    engine.compare(b);
  }
  function setCompare(on) {
    const s = systems[state.sys];
    if (on && (state.mode !== "system" || s.variants.length < 2)) { flash("Compare works on a system with more than one type, like Heating or Hot water."); return; }
    cmpOn = on; tools.querySelector('[data-st="compare"]').setAttribute("aria-pressed", String(on)); cmp.hidden = !on; stage.classList.toggle("is-comparing", on);
    if (on) { setInspect(false); toast.hidden = true; paintCmp(state.variant === 0 ? 1 : 0); } else engine.compare(null);
  }
  cmp.addEventListener("change", (e) => { if (e.target.id === "mdlCmpB") paintCmp(+e.target.value); });
  cmp.addEventListener("click", (e) => { if (e.target.closest('[data-c="close"]')) setCompare(false); });

  tools.addEventListener("click", (e) => {
    const b = e.target.closest("[data-st]"); if (!b) return;
    if (b.dataset.st === "controls") openSheet(sheet.hidden);
    if (b.dataset.st === "doll") { setLook(look === "xray" ? "doll" : "xray"); if (look !== "xray") openSheet(true); }
    if (b.dataset.st === "inspect") setInspect(!inspecting);
    if (b.dataset.st === "compare") setCompare(!cmpOn);
  });

  let hide = 0;
  function flash(html) { toast.innerHTML = html; toast.hidden = false; toast.classList.add("is-in"); clearTimeout(hide); hide = setTimeout(() => { toast.classList.remove("is-in"); setTimeout(() => { toast.hidden = true; }, 300); }, 9000); }
  toast.addEventListener("click", () => { toast.hidden = true; });
  let prev = null;
  const kindsNow = () => (legend ? [...legend.querySelectorAll("[data-k]")].filter((x) => x.dataset.k).map((x) => x.textContent) : []);
  document.addEventListener("hause:state", () => {
    const now = { mode: state.mode, sys: state.sys, variant: state.variant, hz: state.hazard };
    if (cmpOn && (now.mode !== "system" || !prev || now.sys !== prev.sys || now.variant !== prev.variant)) setCompare(false);
    if (inspecting && prev && (now.mode !== prev.mode || now.sys !== prev.sys || now.variant !== prev.variant || now.hz !== prev.hz)) setTimeout(() => engine.setInspect(true, about), 0);
    if (prev && now.mode === "system" && prev.mode === "system" && now.sys === prev.sys && now.variant !== prev.variant) {
      const s = systems[now.sys], a = s.variants[prev.variant], b = s.variants[now.variant], ka = prev.kinds, kb = kindsNow();
      const add = kb.filter((k) => !ka.includes(k)), rem = ka.filter((k) => !kb.includes(k));
      const fa = facts(a), fb = facts(b), ch = [...fb.keys()].filter((k) => fa.has(k) && fa.get(k) !== fb.get(k)).slice(0, 4);
      if (!(a.sim && b.sim) && (add.length || rem.length || ch.length)) flash(`<p class="eyebrow"><span class="code">What changed</span> ${esc(a.name)} → ${esc(b.name)}</p>
        ${add.length ? `<p class="mdl-diff__r is-add"><b>Adds</b>${add.map((k) => `<i>${esc(k)}</i>`).join("")}</p>` : ""}
        ${rem.length ? `<p class="mdl-diff__r is-rem"><b>Drops</b>${rem.map((k) => `<i>${esc(k)}</i>`).join("")}</p>` : ""}
        ${ch.length ? `<dl>${ch.map((k) => `<div><dt>${esc(k)}</dt><dd><s>${esc(fa.get(k))}</s> ${esc(fb.get(k))}</dd></div>`).join("")}</dl>` : ""}`);
    }
    prev = { ...now, kinds: kindsNow() };
  });
  prev = { mode: state.mode, sys: state.sys, variant: state.variant, hz: state.hazard, kinds: kindsNow() };
  return { setInspect, setCompare, openSheet, setLook, lookStop };
}
