// A machine taken apart: a view with `machine` gets five ways in. Watch it run, pick any part, follow how it is hooked
// up, swap one way of installing it for another, or start from what is wrong. Clicking a part in the drawing always
// lands on the same card, whichever of the five is open.
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const TABS = [["run", "How it runs"], ["parts", "Parts"], ["hook", "Hook-up"], ["setups", "Set-ups"], ["faults", "Problems"]];
const WHO = { you: "You can check this", pro: "Call a pro" };

export function mountMachine({ engine, panel, stage, reduce }) {
  let v = null, live = false, root = null, timer = 0, part = null, hook = 0, link = null, fault = null, lever = null, apart = 0, look = 0, found = false; // look: which likely cause is being checked
  const finish = () => window.HAUSE_MODEL && window.HAUSE_MODEL.finish, clad = () => !!(finish() && finish().closed);
  document.addEventListener("hause:finish", () => { const c = document.getElementById("mcFin"); if (c) c.checked = clad(); });
  const M = () => v.machine, S = () => v.machine.state;
  const hud = document.createElement("div"); hud.className = "mdl-simhud mdl-mc-hud"; hud.hidden = true; hud.setAttribute("aria-hidden", "true"); if (stage) stage.appendChild(hud);
  const name = (id) => M().parts[id].name;
  const partBtn = (id, cls = "") => `<button type="button" class="mdl-mc__chip${cls}" data-mp="${esc(id)}">${esc(name(id))}</button>`;

  /* ---- what is shown for each way in */
  const time = (m) => (M().clock ? M().clock(m) : m < 60 ? m + " min" : Math.floor(m / 60) + " h " + String(m % 60).padStart(2, "0"));
  function runTab() {
    const P = M().phases, i = S().phase, p = P[i];
    const bar = (n, val, max, unit) => `<div class="mdl-sim__g"><span>${n}</span><b>${val}${unit}</b><i><u style="width:${Math.max(1.5, Math.min(100, (parseFloat(val) || 0) / max * 100)).toFixed(1)}%"></u></i></div>`;
    return `<p class="mdl-mc__big">${esc(M().big)}</p>
      <dl class="mdl-facts">${M().facts.map(([k, x]) => `<div><dt>${esc(k)}</dt><dd>${esc(x)}</dd></div>`).join("")}</dl>
      <div class="mdl-steps-head"><h3 class="mdl-h">${esc(M().title)}</h3><button type="button" class="mdl-mc__play" data-mc="play" aria-pressed="${!!timer}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="${timer ? "M7 5h4v14H7zM13 5h4v14h-4z" : "M7 5v14l12-7z"}"/></svg><span>${timer ? "Pause" : "Play"}</span></button></div>
      <div class="mdl-mc__line" role="group" aria-label="Stages">${P.map((x, k) => `<button type="button" data-ph="${k}" aria-pressed="${k === i}" aria-label="${esc(x.t)}" title="${esc(x.t)}" class="${k < i ? "is-done" : ""}" style="flex-grow:${Math.max(9, x.min[1] - x.min[0])}">${k + 1}</button>`).join("")}</div>
      <div class="mdl-mc__card" aria-live="polite"><p class="mdl-mc__eye">Stage ${i + 1} of ${P.length} · ${time(p.min[0])} to ${time(p.min[1])}</p><h3>${esc(p.t)}</h3><p>${esc(p.d)}</p>
        <div class="mdl-sim__gauges">${M().gauges.map(([n, k, max, unit, none]) => bar(esc(n), !p[k] && none ? none : p[k], max, !p[k] && none ? "" : unit)).join("")}</div>
        <p class="mdl-mc__eye">Working now. Tap one to see it</p><div class="mdl-mc__chips">${p.on.map((x) => partBtn(x)).join("")}</div>
        <div class="mdl-mc__nav"><button type="button" data-ph="${i - 1}"${i ? "" : " disabled"}>Back</button><button type="button" data-ph="${i + 1}"${i < P.length - 1 ? "" : " disabled"}>Next${i < P.length - 1 ? ": " + esc(P[i + 1].t.toLowerCase()) : ""}</button></div></div>
      <p class="small">${esc(M().note)}</p>`;
  }
  function partCard(id) {
    const p = M().parts[id], all = shown(), k = all.indexOf(id), P = M().phases.filter((x) => x.on.includes(id));
    const bad = M().faults.map((f, n) => [f, n]).filter(([f]) => f.c.some((c) => c[0] === id));
    return `<div class="mdl-mc__card is-part"><p class="mdl-mc__eye">${esc(M().groups.find((g) => g[0] === p.g)[1])} · ${k + 1} of ${all.length}</p><h3>${esc(p.name)}</h3><p class="mdl-mc__what">${esc(p.what)}</p>
      <dl class="mdl-mc__dl"><div><dt>How it works</dt><dd>${esc(p.how)}</dd></div><div><dt>When it goes wrong</dt><dd>${esc(p.fails)}</dd></div><div class="is-${p.who}"><dt>What to do <i class="mdl-tag mdl-tag--${p.who === "you" ? "check" : "pro"}">${WHO[p.who]}</i></dt><dd>${esc(p.check)}</dd></div></dl>
      ${P.length ? `<p class="mdl-mc__eye">Works during</p><div class="mdl-mc__chips">${P.map((x) => `<button type="button" class="mdl-mc__chip" data-go-ph="${M().phases.indexOf(x)}">${esc(x.t)}</button>`).join("")}</div>` : ""}
      ${bad.length ? `<p class="mdl-mc__eye">A suspect when</p><div class="mdl-mc__chips">${bad.map(([f, n]) => `<button type="button" class="mdl-mc__chip" data-go-f="${n}">${esc(f.t)}</button>`).join("")}</div>` : ""}
      <div class="mdl-mc__nav"><button type="button" data-mp="${all[(k + all.length - 1) % all.length]}">Previous</button><button type="button" data-mc="allparts">Show all</button><button type="button" data-mp="${all[(k + 1) % all.length]}">Next</button></div></div>`;
  }
  // parts that this way of installing it has (an air gap or a disposer is only there when it is chosen)
  function shown() { const out = new Set(); if (engine) Object.keys(M().parts).forEach((id) => { if (engine.partAt(id)) out.add(id); }); return Object.keys(M().parts).filter((id) => !out.size || out.has(id) || id === part); }
  function partsTab() {
    const have = shown();
    return `${part ? partCard(part) : `<p class="mdl-mc__big">Tap any part in the drawing, or pick one from the list. The rest turns to glass so you can see where it sits.</p>`}
      <label class="mdl__slice mdl-mc__pull" for="mcPull"><span>Pull it apart</span><output for="mcPull">${Math.round(apart * 100)}%</output></label><input type="range" id="mcPull" min="0" max="100" step="1" value="${Math.round(apart * 100)}">
      ${v.finish ? `<label class="mdl__check mdl-mc__fin" for="mcFin"><input type="checkbox" id="mcFin"${clad() ? " checked" : ""}><span>Show the finished ${esc(M().room || "kitchen")} around it</span></label>` : ""}
      ${M().groups.map(([g, n]) => `<h3 class="mdl-h">${esc(n)}</h3><div class="mdl-mc__list">${have.filter((id) => M().parts[id].g === g).map((id) => `<button type="button" data-mp="${id}" aria-pressed="${id === part}"><b>${esc(name(id))}</b><span>${esc(M().parts[id].what)}</span></button>`).join("")}</div>`).join("")}`;
  }
  function hookTab() {
    const h = M().hooks[hook];
    return `<p class="mdl-mc__big">${esc(M().hookLead)}</p>
      <div class="mdl-variants" role="group" aria-label="Connection">${M().hooks.map((x, k) => `<button type="button" class="mdl-var2" data-hk="${k}" aria-pressed="${k === hook}">${esc(x.name)}</button>`).join("")}</div>
      <p>${esc(h.lead)}</p><h3 class="mdl-h">Follow it from end to end</h3>
      <ol class="mdl-mc__chain is-${h.kind}">${h.chain.map(([id, t, d], k) => `<li><button type="button" data-lk="${k}" aria-pressed="${k === link}"><b>${k + 1}</b><span><strong>${esc(t)}</strong><em>${esc(d)}</em></span></button>${k === link ? `<button type="button" class="mdl-mc__more" data-mp="${id}">More about this part: ${esc(name(id).toLowerCase())}</button>` : ""}</li>`).join("")}</ol>
      <p class="mdl-mc__off">${esc(h.off)}</p><h3 class="mdl-h">What is normal</h3><ul class="mdl-care mdl-mc__rules">${h.rules.map((r) => `<li>${esc(r)}</li>`).join("")}</ul>
      <p class="small">Rules differ by province and city. The installation manual and your local inspector have the final word.</p>`;
  }
  function setupTab() {
    return `<p class="mdl-mc__big">Not every ${esc(M().room || "kitchen")} is hooked up the same way. Change a choice and watch the drawing change. Which one looks like yours?</p>
      ${M().setups.map((l) => { const o = l.opts.find((x) => x.id === S().setup[l.id]); return `<div class="mdl-sim__lever mdl-mc__lever"><span id="mc-${l.id}">${esc(l.name)}</span><div class="mdl-sim__opts" role="group" aria-labelledby="mc-${l.id}">${l.opts.map((x) => `<button type="button" data-sl="${l.id}" data-so="${x.id}" aria-pressed="${x === o}">${esc(x.n)}</button>`).join("")}</div>
        <dl class="mdl-mc__pc${o.bad ? " is-bad" : ""}"><div><dt>Good</dt><dd>${esc(o.good)}</dd></div><div><dt>Watch for</dt><dd>${esc(o.watch)}</dd></div></dl></div>`; }).join("")}
      ${M().kinds ? `<h3 class="mdl-h">Other kinds you can buy</h3><dl class="mdl-mc__kinds">${M().kinds.map(([n, d]) => `<div><dt>${esc(n)}</dt><dd>${esc(d)}</dd></div>`).join("")}</dl>` : ""}`;
  }
  // work through a problem: each cause in turn, until one fits or they have all been ruled out
  function solve(f) {
    const n = f.c.length, past = f.c.slice(0, look), say = (t) => `<button type="button" class="mdl-mc__copy" data-mc="copy" data-say="${esc(t)}">Copy a note for the technician</button>`, clear = past.filter((c) => c[2] === "you").map((c) => name(c[0]).toLowerCase()).join(", ");
    const list = past.length ? `<ul class="mdl-mc__out">${past.map(([id]) => `<li>${esc(name(id))}</li>`).join("")}</ul>` : "";
    if (look >= n) return `${list}<div class="mdl-mc__look is-end"><h4>You have been through the whole list</h4><p>That still saves time. A technician who hears what you have ruled out can start in the right place.</p>${say(`My ${curName()} has this problem: ${f.t.toLowerCase()}. I have already looked at: ${f.c.map((c) => name(c[0]).toLowerCase()).join(", ")}. None of them was the cause.`)}<div class="mdl-mc__nav"><button type="button" data-lo="0">Start again</button></div></div>`;
    const [id, d, who] = f.c[look], p = M().parts[id];
    if (found) return `${list}<div class="mdl-mc__look is-found"><p class="mdl-mc__eye">Likely cause</p><h4>${esc(p.name)}</h4><p>${esc(p.fails)}</p><p class="mdl-mc__eye">What to do <i class="mdl-tag mdl-tag--${who === "you" ? "check" : "pro"}">${WHO[who]}</i></p><p>${esc(p.check)}</p>${who === "pro" ? say(`My ${curName()} has this problem: ${f.t.toLowerCase()}. I think it may be the ${p.name.toLowerCase()}.${clear ? ` I have already looked at: ${clear}.` : ""}`) : ""}<div class="mdl-mc__nav"><button type="button" data-mp="${id}">More about this part</button><button type="button" data-lo="${look + 1}">It was not that</button></div></div>`;
    return `${list}<div class="mdl-mc__look"><p class="mdl-mc__eye">Look ${look + 1} of ${n} <i class="mdl-tag mdl-tag--${who === "you" ? "check" : "pro"}">${WHO[who]}</i></p><h4>${esc(p.name)}</h4><p>${esc(d)}</p><p class="mdl-mc__hint">${esc(p.what)}</p><div class="mdl-mc__nav"><button type="button" class="is-next" data-mc="found">${who === "you" ? "Yes, that is it" : "This sounds like it"}</button><button type="button" data-lo="${look + 1}">No, next</button></div></div>`;
  }
  const curName = () => document.querySelector("#mdlPanel .mdl-title, .mdl-title") ? document.querySelector(".mdl-title").textContent.trim().toLowerCase() : "machine";
  function faultTab() {
    return `<p class="mdl-mc__big">Start from what you see. Then check one likely cause at a time, easiest first. The drawing shows you where each one is.</p>
      <div class="mdl-mc__faults">${M().faults.map((f, k) => `<div class="${k === fault ? "is-on" : ""}${f.now ? " is-now" : ""}"><button type="button" data-f="${k}" aria-expanded="${k === fault}">${esc(f.t)}</button>${k === fault ? `<div><p>${esc(f.d)}</p>${f.now ? `<ol>${f.c.map(([id, d, who]) => `<li><button type="button" data-mp="${id}">${esc(name(id))}</button> <i class="mdl-tag mdl-tag--${who === "you" ? "check" : "pro"}">${WHO[who]}</i><span>${esc(d)}</span></li>`).join("")}</ol>` : solve(f)}${f.sim ? f.sim.map(([go, nm]) => `<button type="button" class="mdl-trysim" data-go="${go}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 5v14l12-7z"/></svg><span><b>Run it as a simulation</b>${esc(nm)}</span></button>`).join("") : ""}</div>` : ""}</div>`).join("")}</div>
      <p class="small">${esc(M().faultNote)}</p>`;
  }
  const BODY = { run: runTab, parts: partsTab, hook: hookTab, setups: setupTab, faults: faultTab };
  const inner = () => `<div class="mdl-mc__tabs" role="tablist" aria-label="Ways to look at it">${TABS.map(([id, n]) => `<button type="button" role="tab" data-mt="${id}" aria-selected="${id === S().tab}">${n}</button>`).join("")}</div><div class="mdl-mc__body">${BODY[S().tab]()}</div>`;
  // changing to a sister machine keeps you on the same tab, so the two can be compared
  function html(nv, sisters = []) { if (nv !== v) { const tab = v && sisters.includes(v) ? S().tab : "run"; stop(); v = nv; reset(); S().tab = tab; } return `<div class="mdl-mc">${inner()}</div>`; }
  function reset() { part = link = fault = lever = null; hook = 0; apart = 0; const m = v.machine; Object.assign(m.state, { tab: "run", phase: 0 }); m.setups.forEach((l) => { m.state.setup[l.id] = l.opts[0].id; }); }

  /* ---- the drawing follows */
  function camera() {
    if (!engine || !live) return;
    const c = M().cam, t = S().tab, fly = (k) => engine.look(c[k]);
    if (t === "run") { engine.focusParts(null); engine.pull(0); fly(M().phases[S().phase].cam || "run"); }
    else if (t === "parts") { engine.pull(apart); if (part) engine.focusParts([part], { view: M().parts[part].view }); else { engine.focusParts(null); fly("parts"); } }
    else if (t === "hook") { const h = M().hooks[hook]; engine.pull(0); if (link != null) { const id = h.chain[link][0]; engine.focusParts([id], { view: M().parts[id].view }); } else { engine.focusParts(h.chain.map((x) => x[0]), { still: true }); { const k = h.pick ? h.pick(S()) : h.kind; if (k) engine.pick(k, null, h.to); } fly(h.id); } }
    else if (t === "setups") { engine.pull(0); if (lever) { const l = M().setups.find((x) => x.id === lever); engine.focusParts(l.opts.find((o) => o.id === S().setup[lever]).focus, { still: true }); { const k = typeof l.pick === "function" ? l.pick(S()) : l.pick; if (k) engine.pick(k, null, l.to); } fly(l.cam || "setups"); } else { engine.focusParts(null); fly("setups"); } }
    else { engine.pull(0); if (fault != null) { const f = M().faults[fault]; if (f.now || look >= f.c.length) { engine.focusParts(f.c.map((x) => x[0]), { still: true }); } else { const id = f.c[look][0]; engine.focusParts([id], { view: M().parts[id].view }); return; } } else engine.focusParts(null); fly("faults"); }
  }
  function draw({ build = false, to = null } = {}) {
    if (!v) return;
    // the shape of the drawing depends on the stage and on the set-up, so those are drawn again
    if (build && engine && live) { engine.rebuild(); }
    if (root) { const y = panel.scrollTop; root.innerHTML = inner(); panel.scrollTop = y; if (to) reveal(to); }
    paintHud(); camera();
  }
  function reveal(sel) {
    const el = root && root.querySelector(sel); if (!el) return;
    const own = panel.scrollHeight > panel.clientHeight + 4, r = el.getBoundingClientRect(), bar = own && sel !== ".mdl-mc__tabs" ? root.querySelector(".mdl-mc__tabs").offsetHeight : 0, head = $css("--bar-h") + $css("--strip"), top = (own ? panel.getBoundingClientRect().top : head + stage.offsetHeight) + bar;
    if (r.top < top || r.top > window.innerHeight - 260) (own ? panel : window).scrollBy({ top: r.top - top - 14, behavior: reduce ? "auto" : "smooth" });
  }
  function $css(n) { return parseFloat(getComputedStyle(document.querySelector(".mdl-page") || document.body).getPropertyValue(n)) || 0; }
  function paintHud() {
    hud.hidden = !live || S().tab !== "run"; if (hud.hidden) return;
    const p = M().phases[S().phase]; hud.innerHTML = `<b>${esc(time(p.min[0]))}</b><span>${S().phase + 1}. ${esc(p.t)} <em>${M().gauges.slice(0, 2).map(([n, k, , unit]) => `${M().hud ? esc(n) + " " : ""}${p[k]}${unit}`).join(" · ")}</em></span>`;
  }

  /* ---- moving around */
  // the other tabs describe the usual way of doing it, so a set-up that was tried out goes back when you leave
  const usual = () => M().setups.forEach((l) => { S().setup[l.id] = l.opts[0].id; });
  // a problem or a hook-up can belong to one kind only (an electric tank): the drawing changes to that kind
  // One likely cause can too: a charcoal pad is only in a hood with no duct.
  function fit(x) { const was = JSON.stringify(S().setup); usual(); if (x) Object.assign(S().setup, x.set, x.c && x.c[look] && x.c[look][3]); return JSON.stringify(S().setup) !== was; }
  function setTab(t) { stop(); const was = S().tab; S().tab = t; if (t !== "setups") usual(); part = link = fault = lever = null; draw({ build: was !== t, to: ".mdl-mc__tabs" }); }
  function pick(id) { if (!v || !live || !M().parts[id]) return; stop(); const was = S().tab; S().tab = "parts"; part = id;
    // a part that only one set-up has: switch to that set-up
    M().setups.forEach((l) => { const now = l.opts.find((o) => o.id === S().setup[l.id]), has = l.opts.find((o) => o.focus.includes(id)); if (engine && !engine.partAt(id) && has && !now.focus.includes(id)) S().setup[l.id] = has.id; });
    draw({ build: was !== "parts" || (engine && !engine.partAt(id)), to: ".is-part" }); }
  function phase(i, play) { if (!v) return; if (!play) stop(); const n = M().phases.length; S().tab = "run"; usual(); S().phase = Math.max(0, Math.min(n - 1, i)); draw({ build: true, to: play ? null : ".mdl-steps-head" }); }
  function showFault(k) { stop(); const was = S().tab; S().tab = "faults"; fault = k; look = 0; found = false; const other = fit(M().faults[k]); draw({ build: was !== "faults" || other, to: ".mdl-mc__faults .is-on" }); }
  function stop() { if (timer) { clearTimeout(timer); timer = 0; } }
  function next() { const n = M().phases.length, i = S().phase; if (i >= n - 1) { stop(); draw(); return; } timer = 1; phase(i + 1, true); timer = setTimeout(next, 5000 + M().phases[S().phase].d.length * 34); }
  function play() { if (timer) { stop(); draw(); return; } if (S().phase >= M().phases.length - 1) S().phase = 0; timer = setTimeout(next, 5000 + M().phases[S().phase].d.length * 34); draw({ build: true }); }

  panel.addEventListener("click", (e) => {
    if (!v || !root || !root.contains(e.target)) return;
    const b = e.target.closest("button"); if (!b || b.disabled) return; const d = b.dataset;
    if (d.mt) setTab(d.mt);
    else if (d.mp) pick(d.mp);
    else if (d.goPh != null) phase(+d.goPh);
    else if (d.goF != null) showFault(+d.goF);
    else if (d.ph != null) phase(+d.ph);
    else if (d.mc === "play") play();
    else if (d.mc === "allparts") { part = null; draw(); }
    else if (d.hk != null) { hook = +d.hk; link = null; draw({ build: fit(M().hooks[hook]) }); }
    else if (d.lk != null) { link = link === +d.lk ? null : +d.lk; draw(); }
    else if (d.sl) { lever = d.sl; S().setup[d.sl] = d.so; draw({ build: true }); }
    else if (d.f != null) { fault = fault === +d.f ? null : +d.f; look = 0; found = false; draw({ build: fit(M().faults[fault]) }); }
    else if (d.lo != null) { look = +d.lo; found = false; draw({ build: fit(M().faults[fault]), to: ".mdl-mc__faults .is-on" }); }
    else if (d.mc === "found") { found = true; draw({ to: ".mdl-mc__faults .is-on" }); }
    else if (d.mc === "copy") { const done = () => { b.textContent = "Copied"; }; if (navigator.clipboard) navigator.clipboard.writeText(d.say).then(done, () => { b.textContent = d.say; }); else b.textContent = d.say; return; }
    // the list was drawn again: give the keyboard its place back
    const key = Object.keys(d)[0], again = root.querySelector(`[data-${key.replace(/[A-Z]/g, (c) => "-" + c.toLowerCase())}="${d[key]}"]${d.so ? `[data-so="${d.so}"]` : ""}`); if (again) again.focus({ preventScroll: true });
  });
  panel.addEventListener("change", (e) => { if (v && e.target.id === "mcFin" && finish()) finish().to(e.target.checked ? 0 : 3, !part && !apart); });
  panel.addEventListener("input", (e) => { if (!v || e.target.id !== "mcPull") return; apart = +e.target.value / 100; root.querySelector(".mdl-mc__pull output").textContent = e.target.value + "%"; if (engine) engine.pull(apart); });

  function bind(nv) { v = nv; root = panel.querySelector(".mdl-mc"); }
  function ready(nv) { if (nv !== v) return; live = true; if (stage) stage.classList.add("is-machine"); paintHud(); camera(); }
  function off() { stop(); live = false; v = null; root = null; hud.hidden = true; if (stage) stage.classList.remove("is-machine"); }
  return { html, bind, ready, off, pick, phase, fault: showFault, tab: setTab, get state() { return v ? { ...S(), part, hook, link, fault, apart, playing: !!timer } : null; } };
}
