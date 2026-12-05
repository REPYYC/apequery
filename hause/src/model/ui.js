// The page around the 3D view: the list of systems, the type switcher, the "how it works" steps, the legend and
// the comparison table. It is plain DOM built from the catalog, so it reads the same with or without WebGL.
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const $ = (id) => document.getElementById(id);
const icon = (d) => `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${d}"/></svg>`;

export function mountUI({ systems, engine, reduce }) {
  const rail = $("mdlRail"), panel = $("mdlPanel"), legend = $("mdlLegend"), compare = $("mdlCompare");
  const state = { sys: 0, variant: 0, step: null, playing: false };
  let timer = 0;
  const cur = () => systems[state.sys], curV = () => cur().variants[state.variant];

  // ---- rail
  rail.innerHTML = systems.map((s, i) => `<button type="button" class="mdl-sys" data-i="${i}" aria-pressed="false">${icon(s.icon)}<span>${esc(s.name)}</span><em>${s.variants.length > 1 ? s.variants.length : ""}</em></button>`).join("");
  rail.addEventListener("click", (e) => { const b = e.target.closest(".mdl-sys"); if (b) go(+b.dataset.i, 0); });

  function stop() { state.playing = false; clearTimeout(timer); const b = panel.querySelector(".mdl-play"); if (b) { b.setAttribute("aria-pressed", "false"); b.querySelector("span").textContent = "Play"; } }
  function play() {
    const steps = curV().steps; if (!steps.length) return;
    state.playing = true; const b = panel.querySelector(".mdl-play"); if (b) { b.setAttribute("aria-pressed", "true"); b.querySelector("span").textContent = "Pause"; }
    const next = () => {
      const i = state.step == null ? 0 : state.step + 1;
      if (i >= steps.length) { stop(); return; }
      setStep(i, true);
      timer = setTimeout(next, 3400 + steps[i].d.length * 42);
    };
    if (state.step != null && state.step >= steps.length - 1) state.step = null;
    next();
  }

  const stepper = $("mdlStepper"), stepN = $("mdlStepN"), stepT = $("mdlStepT");
  function paintStepper() {
    if (!stepper) return;
    const steps = curV().steps, i = state.step, n = String(steps.length).padStart(2, "0");
    stepN.textContent = i == null ? `Tour · ${steps.length} steps` : `${String(i + 1).padStart(2, "0")} / ${n}`;
    stepT.textContent = i == null ? "" : steps[i].t;
    stepper.querySelector('[data-d="-1"]').disabled = i == null;
    stepper.querySelector('[data-d="1"]').disabled = i != null && i >= steps.length - 1;
  }
  if (stepper) stepper.addEventListener("click", (e) => {
    const b = e.target.closest("button"); if (!b || b.disabled) return;
    const d = +b.dataset.d, i = state.step;
    setStep(d > 0 ? (i == null ? 0 : i + 1) : (i === 0 ? null : i - 1), false, true);
  });

  function setStep(i, fromPlay, follow) {
    if (!fromPlay) stop();
    state.step = i; paintStepper();
    panel.querySelectorAll(".mdl-step").forEach((li, k) => { const on = k === i; li.classList.toggle("is-on", on); li.classList.toggle("is-done", i != null && k < i); li.querySelector("button").setAttribute("aria-expanded", String(on)); });
    const over = panel.querySelector(".mdl-overview"); if (over) over.hidden = i == null;
    if (engine) engine.step(i);
    const on = panel.querySelector(".mdl-step.is-on");
    // keep the active step readable: inside the panel on desktop, under the pinned model on a phone
    if (on && (fromPlay || follow)) { const inner = panel.scrollHeight > panel.clientHeight + 4; on.scrollIntoView({ block: inner ? "nearest" : "start", behavior: reduce ? "auto" : "smooth" }); }
  }

  function renderPanel() {
    const s = cur(), v = curV(), n = String(state.sys + 1).padStart(2, "0"), many = s.variants.length > 1;
    panel.innerHTML = `
      <p class="eyebrow"><span class="code">${n} / ${String(systems.length).padStart(2, "0")}</span> ${esc(s.group || "System")}</p>
      <h2 class="mdl-title">${esc(s.name)}</h2>
      <p class="mdl-sum">${esc(s.summary)}</p>
      ${many ? `<h3 class="mdl-h">${esc(s.pick || "Type")}</h3>
      <div class="mdl-variants" role="group" aria-label="${esc(s.pick || "Type")}">${s.variants.map((x, i) => `<button type="button" class="mdl-var" data-i="${i}" aria-pressed="${i === state.variant}">${esc(x.name)}</button>`).join("")}</div>` : ""}
      <div class="mdl-card">
        ${many ? `<h3>${esc(v.name)}</h3>` : ""}
        <p>${esc(v.blurb)}</p>
        ${v.facts && v.facts.length ? `<dl class="mdl-facts">${v.facts.map(([k, val]) => `<div><dt>${esc(k)}</dt><dd>${esc(val)}</dd></div>`).join("")}</dl>` : ""}
      </div>
      <div class="mdl-steps-head"><h3 class="mdl-h">How it works</h3>
        <button type="button" class="mdl-overview" hidden>Show everything</button>
        <button type="button" class="mdl-play" aria-pressed="false"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 5v14l12-7z"/></svg><span>Play</span></button></div>
      <ol class="mdl-steps">${v.steps.map((x, i) => `<li class="mdl-step"><button type="button" data-i="${i}" aria-expanded="false"><b>${String(i + 1).padStart(2, "0")}</b><span><strong>${esc(x.t)}</strong><span class="mdl-step__d">${esc(x.d)}</span></span></button></li>`).join("")}</ol>
      ${v.watch && v.watch.length ? `<h3 class="mdl-h">Watch for</h3><ul class="mdl-watch">${v.watch.map((w) => `<li>${esc(w)}</li>`).join("")}</ul>` : ""}
      <div class="mdl-cta"><a class="btn" href="./#request">Get matched with a pro <span aria-hidden="true">↗</span></a>
      <p class="small">General education, drawn to explain the idea rather than to scale. Equipment, codes and layouts vary by house, so have a licensed pro confirm anything before you act on it.</p></div>`;
    panel.scrollTop = 0;
  }
  panel.addEventListener("click", (e) => {
    const v = e.target.closest(".mdl-var"); if (v) { go(state.sys, +v.dataset.i); return; }
    const st = e.target.closest(".mdl-step button"); if (st) { const i = +st.dataset.i; setStep(state.step === i ? null : i); return; }
    if (e.target.closest(".mdl-play")) { if (state.playing) stop(); else play(); return; }
    if (e.target.closest(".mdl-overview")) setStep(null);
  });

  function go(si, vi, quiet) {
    stop(); state.sys = si; state.variant = vi; state.step = null;
    rail.querySelectorAll(".mdl-sys").forEach((b, i) => b.setAttribute("aria-pressed", String(i === si)));
    const active = rail.querySelector('.mdl-sys[aria-pressed="true"]');
    if (active && rail.scrollWidth > rail.clientWidth) rail.scrollTo({ left: active.offsetLeft - rail.clientWidth / 2 + active.offsetWidth / 2, behavior: reduce ? "auto" : "smooth" });
    renderPanel();
    let kinds = [];
    if (engine) kinds = engine.select(curV()).kinds;
    legend.innerHTML = kinds.map((k) => `<span><i style="background:${k.color}"></i>${esc(k.name)}</span>`).join("");
    legend.hidden = !kinds.length; paintStepper();
    if (!quiet) { try { history.replaceState(null, "", "#" + cur().id + (state.variant ? "--" + curV().id : "")); } catch (e) { /* ignore */ } }
  }

  // ---- stage tools
  const tools = $("mdlTools");
  if (tools && engine) {
    tools.addEventListener("click", (e) => {
      const b = e.target.closest("button"); if (!b) return;
      if (b.dataset.act === "home") { engine.home(); return; }
      const on = b.getAttribute("aria-pressed") !== "true"; b.setAttribute("aria-pressed", String(on));
      if (b.dataset.act === "spin") engine.spin(on);
      if (b.dataset.act === "labels") engine.showLabels(on);
    });
    engine.onUser(() => { const b = tools.querySelector('[data-act="spin"]'); if (b) b.setAttribute("aria-pressed", "false"); const h = $("mdlHint"); if (h) h.classList.add("is-gone"); });
  }
  document.addEventListener("keydown", (e) => {
    if (e.altKey || e.ctrlKey || e.metaKey || /^(INPUT|TEXTAREA|SELECT)$/.test(e.target.tagName)) return;
    const n = curV().steps.length;
    if (e.key === "ArrowRight") { setStep(state.step == null ? 0 : Math.min(n - 1, state.step + 1)); e.preventDefault(); }
    else if (e.key === "ArrowLeft") { setStep(state.step == null || state.step === 0 ? null : state.step - 1); e.preventDefault(); }
  });

  // ---- comparison table for the system that has the most types (heating)
  if (compare) {
    const s = systems.find((x) => x.compare);
    if (s) {
      const cols = s.compare;
      compare.innerHTML = `<table><caption class="sr">${esc(s.name)} types compared</caption><thead><tr><th scope="col">Type</th>${cols.map((c) => `<th scope="col">${esc(c)}</th>`).join("")}</tr></thead><tbody>${s.variants.map((v, i) => `<tr><th scope="row"><button type="button" data-i="${i}">${esc(v.name)}</button></th>${cols.map((c) => `<td>${esc((v.facts.find((f) => f[0] === c) || ["", "–"])[1])}</td>`).join("")}</tr>`).join("")}</tbody></table>`;
      compare.addEventListener("click", (e) => { const b = e.target.closest("button"); if (!b) return; go(systems.indexOf(s), +b.dataset.i); const st = $("mdlStage"); if (st) st.scrollIntoView({ block: "start", behavior: reduce ? "auto" : "smooth" }); });
    }
  }

  // ---- start from the address (#heating--heat-pump) or the first system
  function fromHash(quiet) {
    const [a, b] = location.hash.replace(/^#/, "").split(/--|\//);
    const si = systems.findIndex((s) => s.id === a); if (si < 0) return false;
    const vi = Math.max(0, systems[si].variants.findIndex((v) => v.id === b));
    go(si, vi, quiet); return true;
  }
  if (!fromHash(true)) go(0, 0, true);
  window.addEventListener("hashchange", () => fromHash(true));
  return { go, setStep, play, stop, state };
}
