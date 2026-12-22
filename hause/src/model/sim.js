// Simulations: a view with `sim` can be set up with a few switches and then run against a clock. The whole run is
// worked out the moment a switch changes, so the slider can be dragged to any hour. The readouts, the chart and the
// list of what happened all read from the same frames the drawing does.
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const W = 300, H = 96, PADL = 4, PADR = 4, PADT = 8, PADB = 6;

export function mountSim({ engine, panel, stage }) {
  let v = null, liveV = null, res = null, best = null, i = 0, timer = null, lastPh = null, root = null;
  const hud = document.createElement("div"); hud.className = "mdl-simhud"; hud.hidden = true; hud.setAttribute("aria-hidden", "true");
  if (stage) stage.appendChild(hud);
  const S = () => v.sim, last = () => res.frames.length - 1;

  function compute() {
    const s = S();
    res = s.run(s.state); best = s.run({ ...s.state, ...s.best });
    i = Math.min(i, last()); s.cur = res.frames[i];
  }
  const isBest = () => Object.entries(S().best).every(([k, val]) => S().state[k] === val);

  function html(nv) {
    const s = nv.sim;
    return `<div class="mdl-sim">
      <div class="mdl-steps-head"><h3 class="mdl-h">Set it up</h3><button type="button" class="mdl-sim__reset" data-sim="reset">Reset</button></div>
      <div class="mdl-sim__levers">${s.levers.map((l) => `<div class="mdl-sim__lever"><span id="sl-${esc(l.id)}">${esc(l.name)}</span><div class="mdl-sim__opts" role="group" aria-labelledby="sl-${esc(l.id)}">${l.opts.map(([val, name]) => `<button type="button" data-lv="${esc(l.id)}" data-o="${esc(val)}" aria-pressed="false">${esc(name)}</button>`).join("")}</div></div>`).join("")}</div>
      <div class="mdl-sim__run">
        <button type="button" class="mdl-sim__play" data-sim="play" aria-pressed="false"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 5v14l12-7z"/></svg><span>${esc(s.go || "Run it")}</span></button>
        <output class="mdl-sim__clock" for="mdlSimT"></output>
      </div>
      <input type="range" class="mdl-sim__t" id="mdlSimT" min="0" max="1" value="0" step="1" aria-label="Time">
      <div class="mdl-sim__gauges">${s.gauges.map((g) => `<div class="mdl-sim__g" data-gid="${esc(g.id)}"><span>${esc(g.name)}</span><b></b><i><u></u></i></div>`).join("")}</div>
      <figure class="mdl-sim__chart"><svg viewBox="0 0 ${W} ${H}" preserveAspectRatio="none" role="img" aria-label="${esc(s.chart.name)} over time"></svg>
        <figcaption><span class="is-now">${esc(s.chart.name)}, your set-up</span><span class="is-best">With every protection</span></figcaption></figure>
      <h3 class="mdl-h">What happens</h3>
      <ol class="mdl-sim__log" aria-live="polite"></ol>
      <div class="mdl-sim__out" hidden></div>
      <button type="button" class="mdl-sim__best" data-sim="best">Try it with every protection</button>
      <p class="small mdl-sim__note">A simplified model with round numbers. It shows how the parts affect each other. It does not predict what will happen in your house.</p>
    </div>`;
  }

  const X = (k) => PADL + (k / Math.max(1, last())) * (W - PADL - PADR);
  const Y = (val) => { const c = S().chart, t = (val - c.min) / (c.max - c.min); return H - PADB - Math.max(0, Math.min(1, t)) * (H - PADT - PADB); };
  const path = (frames) => frames.map((f, k) => (k ? "L" : "M") + X(k).toFixed(1) + " " + Y(f.v[S().chart.id]).toFixed(1)).join("");

  function paintAll() {
    if (!root) return;
    const s = S();
    root.querySelectorAll("[data-lv]").forEach((b) => b.setAttribute("aria-pressed", String(String(s.state[b.dataset.lv]) === b.dataset.o)));
    const t = root.querySelector(".mdl-sim__t"); t.max = String(last());
    const lines = (s.chart.lines || []).map((l) => `<line class="is-mark" x1="0" x2="${W}" y1="${Y(l[0]).toFixed(1)}" y2="${Y(l[0]).toFixed(1)}"/><text x="${W - 3}" y="${(Y(l[0]) - 2.5).toFixed(1)}" text-anchor="end">${esc(l[1])}</text>`).join("");
    root.querySelector(".mdl-sim__chart svg").innerHTML = `${lines}<path class="is-best" d="${path(best.frames)}"/><path class="is-now" d="${path(res.frames)}"/><line class="is-cur" x1="0" x2="0" y1="0" y2="${H}"/><circle class="is-dot" r="3"/>`;
    root.querySelector(".mdl-sim__log").innerHTML = res.events.length ? res.events.map((e) => `<li class="is-${e.tone || "info"}" data-k="${e.i}" hidden><b>${esc(s.clock(res.frames[e.i].t))}</b>${esc(e.text)}</li>`).join("") + `<li class="is-none">Nothing has gone wrong yet.</li>` : `<li class="is-none is-quiet">Nothing goes wrong with this set-up.</li>`;
    const o = res.out; root.querySelector(".mdl-sim__out").innerHTML = `<b class="is-${o.tone}">${esc(o.title)}</b><p>${esc(o.text)}</p>${o.tip ? `<p class="mdl-sim__tip">${esc(o.tip)}</p>` : ""}`;
    root.querySelector(".mdl-sim__best").hidden = isBest();
    paint();
  }

  function paint() {
    const s = S(), f = res.frames[i]; s.cur = f;
    const clock = s.clock(f.t);
    if (root) {
      root.querySelector(".mdl-sim__clock").textContent = clock;
      root.querySelector(".mdl-sim__t").value = String(i);
      s.gauges.forEach((g) => {
        const el = root.querySelector(`[data-gid="${g.id}"]`), val = f.v[g.id], tone = g.tone ? g.tone(val, f) : "ok";
        el.className = "mdl-sim__g is-" + tone; el.querySelector("b").textContent = g.fmt(val, f);
        el.querySelector("u").style.width = Math.max(0, Math.min(100, ((val - (g.min || 0)) / (g.max - (g.min || 0))) * 100)).toFixed(1) + "%";
      });
      const cur = root.querySelector(".mdl-sim__chart .is-cur"), dot = root.querySelector(".mdl-sim__chart .is-dot");
      cur.setAttribute("x1", X(i).toFixed(1)); cur.setAttribute("x2", X(i).toFixed(1)); dot.setAttribute("cx", X(i).toFixed(1)); dot.setAttribute("cy", Y(f.v[s.chart.id]).toFixed(1));
      let shown = 0; root.querySelectorAll(".mdl-sim__log li[data-k]").forEach((li) => { const on = +li.dataset.k <= i; li.hidden = !on; if (on) shown++; });
      const none = root.querySelector(".mdl-sim__log .is-none:not(.is-quiet)"); if (none) none.hidden = shown > 0;
      root.querySelector(".mdl-sim__out").hidden = i < last();
    }
    const ev = res.events.filter((e) => e.i <= i).pop(), g0 = s.gauges[0];
    hud.innerHTML = `<b>${esc(clock)}</b><span class="is-${g0.tone ? g0.tone(f.v[g0.id], f) : "ok"}">${esc(g0.name)} <em>${esc(g0.fmt(f.v[g0.id], f))}</em></span>${ev ? `<i class="is-${ev.tone || "info"}">${esc(ev.text)}</i>` : ""}`;
    if (liveV === v && engine) {
      if (f.ph !== lastPh) { lastPh = f.ph; engine.rebuild(); }
      s.paint(f, engine.dyn);
    }
  }

  function paintPlay() {
    const b = root && root.querySelector(".mdl-sim__play"); if (!b) return;
    const on = !!timer; b.setAttribute("aria-pressed", String(on));
    b.querySelector("span").textContent = on ? "Pause" : i >= last() ? "Run it again" : i > 0 ? "Carry on" : (S().go || "Run it");
    b.querySelector("path").setAttribute("d", on ? "M7 5h4v14H7zM13 5h4v14h-4z" : "M7 5v14l12-7z");
  }
  function stop() { if (timer) { clearInterval(timer); timer = null; } paintPlay(); }
  function play() {
    if (!v) return;
    if (i >= last()) i = 0;
    const inc = Math.max(1, Math.round(last() / 200));
    timer = setInterval(() => { i = Math.min(last(), i + inc); paint(); if (i >= last()) { stop(); const o = root && root.querySelector(".mdl-sim__out"); if (o && panel.scrollHeight > panel.clientHeight + 4) o.scrollIntoView({ block: "nearest", behavior: "smooth" }); } }, 50);
    paintPlay();
  }

  // called when the panel has just been drawn for a view with a simulation
  function bind(nv) {
    stop();
    if (nv !== v || liveV !== nv) i = 0;
    v = nv; root = panel.querySelector(".mdl-sim"); compute(); paintAll(); paintPlay();
  }
  // called once the drawing shows this view
  function ready(nv) {
    if (!nv.sim || nv !== v) return;
    liveV = nv; lastPh = S().cur.ph; hud.hidden = false; S().paint(S().cur, engine.dyn);
    if (S().cam) engine.look(S().cam);
  }
  function off() { stop(); liveV = null; hud.hidden = true; }

  panel.addEventListener("click", (e) => {
    if (!v || !root || !root.contains(e.target)) return;
    const lv = e.target.closest("[data-lv]");
    if (lv) { const l = S().levers.find((x) => x.id === lv.dataset.lv), o = l.opts.find((x) => String(x[0]) === lv.dataset.o); S().state[l.id] = o[0]; compute(); paintAll(); paintPlay(); return; }
    const a = e.target.closest("[data-sim]"); if (!a) return;
    if (a.dataset.sim === "play") { if (timer) stop(); else play(); return; }
    stop();
    if (a.dataset.sim === "reset") { S().levers.forEach((l) => { S().state[l.id] = l.def; }); i = 0; }
    if (a.dataset.sim === "best") { Object.assign(S().state, S().best); i = 0; }
    compute(); paintAll(); paintPlay();
    if (a.dataset.sim === "best") play();
  });
  panel.addEventListener("input", (e) => {
    if (!v || !e.target.classList || !e.target.classList.contains("mdl-sim__t")) return;
    stop(); i = Math.max(0, Math.min(last(), +e.target.value)); paint(); paintPlay();
  });

  return { html, bind, ready, off, play, stop, seek(k) { stop(); i = Math.max(0, Math.min(last(), k)); paint(); paintPlay(); }, set(id, val) { S().state[id] = val; compute(); paintAll(); }, frames: () => res.frames.length, result: () => res };
}
