/* HAUSE.ca — home age clock. Pick the year the house was built (and, if you know them, the years things were last
   replaced) and every major system is drawn on one timeline: its current life, its usual replacement window, and where
   today falls. Era checks (asbestos, aluminum wiring, poly-B, clay sewer) follow from the year built. The due list
   becomes one request. Lifespans are typical ranges for planning, not predictions. No dependencies. */
(() => {
  "use strict";
  const $ = (s, r = document) => r.querySelector(s);
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const NOW = new Date().getFullYear();
  const LIVE = (() => { try { return new Set(JSON.parse($("#liveData").textContent)); } catch (e) { return null; } })();
  const chip = (d) => (!LIVE || LIVE.has(d) ? `<a class="chip" href="https://${d}/" rel="noopener">${d}</a>` : `<span class="chip chip--soon">${d}</span>`);
  const store = {
    get() { try { return JSON.parse(localStorage.getItem("hause.clock") || "null"); } catch (e) { return null; } },
    set(v) { try { localStorage.setItem("hause.clock", JSON.stringify(v)); } catch (e) { /* private mode */ } }
  };

  // key, name, typical life [min, max] in years (a function of the year built where the material changed),
  // cyclic = replaced on a schedule (otherwise assumed original until you say otherwise), request category, sites
  const SYSTEMS = [
    { key: "roof", name: "Asphalt roof", life: () => [15, 25], cyclic: true, cat: "roofing", note: "Hail takes years off a roof here; an impact-rated shingle lasts longer.", sites: ["calgaryroofers.ca", "roofingcostcalculator.ca"] },
    { key: "furnace", name: "Furnace", life: () => [15, 20], cyclic: true, cat: "hvac", note: "The install date is on the rating plate inside the door.", sites: ["replacefurnace.ca", "replaceyourfurnace.com"] },
    { key: "tank", name: "Water heater", life: () => [8, 12], cyclic: true, cat: "water-heaters", note: "Rust at the base or water in the pan means it is near the end.", sites: ["hotwatertank.ca", "tanklessinstallation.ca"] },
    { key: "paint", name: "Exterior paint", life: () => [7, 10], cyclic: true, cat: "painting", note: "South and west walls fade first.", sites: ["calgaryhomepainting.ca"] },
    { key: "windows", name: "Windows", life: () => [20, 30], cyclic: false, cat: "windows-doors", note: "Fogged glass means a failed seal; the frame may still be fine.", sites: ["replacewindows.ca"] },
    { key: "panel", name: "Electrical panel", life: () => [30, 40], cyclic: false, cat: "electrical", note: "A 60 or 100 A service is usually replaced sooner, when loads are added.", sites: ["electricalpanelupgrade.ca", "200amppanel.ca"] },
    { key: "sewer", name: "Sewer lateral", life: (b) => (b < 1980 ? [50, 60] : [80, 100]), cyclic: false, cat: "sewer", note: "Clay tile before 1980; PVC after. Roots find clay joints first.", sites: ["sewerscope.ca", "sewerreplacement.ca"] },
    { key: "deck", name: "Wood deck", life: () => [15, 20], cyclic: true, cat: "replacement", note: "Composite boards outlast wood on the same frame.", sites: ["compositedecking.ca"] }
  ];
  // checks that follow from the era the house was built in
  const ERAS = [
    { test: (b) => b < 1960, title: "Knob-and-tube or fuses", body: "Houses wired before about 1960 may still have original circuits behind newer walls. Insurers ask.", sites: ["oldhouses.ca", "housewiring.ca"], cat: "electrical" },
    { test: (b) => b >= 1965 && b <= 1978, title: "Aluminum branch wiring", body: "Common in houses wired from 1965 to 1978. Safe when the connections are remediated; a fire risk when they are not.", sites: ["aluminumwiring.ca", "electricalinspections.ca"], cat: "electrical" },
    { test: (b) => b >= 1978 && b <= 1997, title: "Polybutylene supply lines", body: "Grey poly-B pipe went into many homes from the late 1970s to the late 1990s. Fittings fail without warning, and insurers list it.", sites: ["polybutylene.ca"], cat: "plumbing" },
    { test: (b) => b < 1990, title: "Asbestos and vermiculite", body: "Textured ceilings, old floor tile, pipe wrap and vermiculite attic fill: test before you renovate, sand or drill.", sites: ["whatisasbestos.ca", "asbestostest.ca"], cat: "asbestos" },
    { test: (b) => b < 1980, title: "Clay sewer lateral", body: "Clay tile joints let roots in. A camera inspection shows how much life it has left.", sites: ["sewerscope.ca", "sewerroots.ca"], cat: "sewer" },
    { test: () => true, title: "Radon, at any age", body: "New or old, radon is the one thing only a test finds. 91 days in the heating season.", sites: ["radonlab.ca", "radondetectors.ca"], cat: "radon" }
  ];

  const saved = store.get() || {};
  const state = { built: Math.min(NOW - 1, Math.max(1900, +saved.built || 1978)), set: saved.set || {} };

  // the install year we assume when the visitor has not said: cyclic systems replaced at the middle of their life,
  // the others original
  function assumed(sys) {
    const [a, b] = sys.life(state.built), mid = (a + b) / 2, age = NOW - state.built;
    if (!sys.cyclic || age < a) return state.built;
    return state.built + Math.floor(age / mid) * mid | 0;
  }
  function row(sys) {
    const known = state.set[sys.key] != null && +state.set[sys.key] >= state.built, install = known ? +state.set[sys.key] : assumed(sys);
    const [a, b] = sys.life(state.built), age = NOW - install;
    let level, text;
    if (age >= b) { level = "past"; text = `Past its usual life (${age} yrs)`; }
    else if (age >= a) { level = "due"; text = `In its replacement window`; }
    else if (age >= a - 3) { level = "soon"; text = `Due in about ${a - age} yr${a - age === 1 ? "" : "s"}`; }
    else { level = "ok"; text = `Good for ${a - age}+ years`; }
    return { sys, install, known, a, b, age, level, text };
  }

  /* ---------------------------------------------------------------- markup */
  const sec = document.createElement("section");
  sec.className = "sec clock"; sec.id = "clock"; sec.setAttribute("aria-labelledby", "clock-title");
  sec.innerHTML = `<div class="wrap">
    <div class="head head--row"><div><p class="eyebrow"><span class="code">Home age clock</span> When each system is due</p><h2 id="clock-title">Every house keeps a schedule.</h2></div>
      <p class="lede">Tell HAUSE when the house was built. Each system lands on one timeline: its current life, its usual replacement window, and where today falls. Set the years you know; the rest are estimates.</p></div>
    <div class="clock__top">
      <label class="clock__built"><span>Year built</span><output id="clockYear">${state.built}</output><input id="clockBuilt" type="range" min="1900" max="${NOW - 1}" step="1" value="${state.built}" aria-describedby="clockAge"></label>
      <p class="clock__age" id="clockAge"></p>
      <div class="clock__sum" id="clockSum" aria-live="polite"></div>
    </div>
    <div class="clock__chart" id="clockChart" role="table" aria-label="System lifespans"></div>
    <p class="clock__legend" aria-hidden="true"><i class="k k--life"></i>Current life <i class="k k--win"></i>Usual replacement window <i class="k k--past"></i>Past it <i class="k k--now"></i>Today</p>
    <div class="clock__eras"><h3>Checks for a house of this age</h3><ul id="clockEras"></ul></div>
    <div class="clock__go"><button type="button" class="btn" id="clockSend">Send my due list ↗</button><button type="button" class="btn btn--ghost btn--sm" id="clockCopy">Copy the list</button><small>Typical lifespans for planning. Your pro's inspection is what counts.</small></div>
  </div>`;
  const before = $("#standard");
  if (!before) return;
  before.parentNode.insertBefore(sec, before);

  const chart = $("#clockChart", sec), eras = $("#clockEras", sec), sum = $("#clockSum", sec), ageEl = $("#clockAge", sec);
  const slider = $("#clockBuilt", sec), out = $("#clockYear", sec);

  // the timeline's span: from a little before the house (or 40 years back) to 15 years ahead
  const span = () => { const x0 = Math.min(state.built, NOW - 40) - 2, x1 = NOW + 15; return [x0, x1]; };
  const pct = (y) => { const [x0, x1] = span(); return Math.max(0, Math.min(100, ((y - x0) / (x1 - x0)) * 100)); };

  function yearOptions(sys, r) {
    const opts = [`<option value="">Not sure · ${r.known ? assumed(sys) : r.install}${sys.cyclic ? " est." : " original"}</option>`];
    for (let y = NOW; y >= state.built; y--) opts.push(`<option value="${y}"${r.known && r.install === y ? " selected" : ""}>${y === state.built ? `${y} · original` : y}</option>`);
    return opts.join("");
  }
  function axis() {
    const [x0, x1] = span(), step = x1 - x0 > 90 ? 20 : 10, first = Math.ceil(x0 / step) * step, ticks = [];
    // year ticks, leaving room around "Today"
    for (let y = first; y <= x1; y += step) if (Math.abs(y - NOW) > (x1 - x0) * 0.08) ticks.push(`<span style="left:${pct(y)}%">${y}</span>`);
    return `<div class="clock__axis" role="row" aria-hidden="true"><div class="clock__name"></div><div class="clock__track">${ticks.join("")}<span class="is-now" style="left:${pct(NOW)}%">Today</span></div><div class="clock__state"></div></div>`;
  }
  let built = false;
  function draw() {
    const rows = SYSTEMS.map(row);
    chart.innerHTML = axis() + rows.map((r) => {
      const s = r.sys, l = pct(r.install), w1 = pct(r.install + r.a) - l, w2 = pct(r.install + r.b) - pct(r.install + r.a), pastL = pct(r.install + r.b);
      return `<div class="clock__row is-${r.level}" role="row" data-key="${s.key}">
        <div class="clock__name" role="rowheader"><b>${esc(s.name)}</b><label><span class="sr">Last replaced</span><select data-set="${s.key}" aria-label="${esc(s.name)}: year last installed">${yearOptions(s, r)}</select></label></div>
        <div class="clock__track" role="cell" aria-label="${esc(`${s.name}: installed ${r.install}, usual life ${r.a} to ${r.b} years`)}">
          ${r.install > state.built ? `<i class="seg seg--prev" style="left:${pct(state.built)}%;width:${l - pct(state.built)}%"></i>` : ""}
          <i class="seg seg--life" style="left:${l}%;width:${built ? w1 : 0}%"></i>
          <i class="seg seg--win" style="left:${l + w1}%;width:${built ? w2 : 0}%"></i>
          ${r.level === "past" ? `<i class="seg seg--past" style="left:${pastL}%;width:${pct(NOW) - pastL}%"></i>` : ""}
          <i class="dot" style="left:${l}%" title="${r.install}${r.known ? "" : " (estimate)"}"></i>
          <i class="now" style="left:${pct(NOW)}%"></i>
        </div>
        <div class="clock__state" role="cell"><b>${esc(r.text)}</b><small>${esc(s.note)}</small><span class="clock__sites">${s.sites.map(chip).join("")}</span></div>
      </div>`;
    }).join("");
    const due = rows.filter((r) => r.level === "past" || r.level === "due"), soon = rows.filter((r) => r.level === "soon");
    sum.innerHTML = `<span class="n n--due"><b>${due.length}</b> due now</span><span class="n n--soon"><b>${soon.length}</b> within 3 years</span><span class="n"><b>${rows.length - due.length - soon.length}</b> fine for now</span>`;
    const age = NOW - state.built;
    ageEl.textContent = `${age} year${age === 1 ? "" : "s"} old. ${age >= 40 ? "Most original systems have been replaced at least once, or should have been." : age >= 20 ? "The first round of big replacements usually lands now." : "Young enough that maintenance matters more than replacement."}`;
    eras.innerHTML = ERAS.filter((e) => e.test(state.built)).map((e) => `<li><b>${esc(e.title)}</b><span>${esc(e.body)}</span><span class="clock__sites">${e.sites.map(chip).join("")}</span></li>`).join("");
    if (!built) {
      // grow the bars in once the section is in view
      const grow = () => { built = true; draw(); };
      if (reduce || !("IntersectionObserver" in window)) grow();
      else { const io = new IntersectionObserver((es) => { if (es.some((x) => x.isIntersecting)) { io.disconnect(); requestAnimationFrame(grow); } }, { threshold: 0 }); io.observe(chart); }
    }
    return rows;
  }
  draw();

  let raf = 0;
  slider.addEventListener("input", () => {
    state.built = +slider.value; out.textContent = state.built;
    // years set before the new build year no longer apply
    Object.keys(state.set).forEach((k) => { if (+state.set[k] < state.built) delete state.set[k]; });
    cancelAnimationFrame(raf); raf = requestAnimationFrame(() => { draw(); store.set(state); });
  });
  chart.addEventListener("change", (e) => {
    const s = e.target.closest("[data-set]"); if (!s) return;
    if (s.value) state.set[s.dataset.set] = +s.value; else delete state.set[s.dataset.set];
    store.set(state); draw();
    const again = chart.querySelector(`[data-set="${s.dataset.set}"]`); if (again) again.focus();
  });

  /* ------------------------------------------------------------- the list */
  function picked() {
    const rows = SYSTEMS.map(row).filter((r) => r.level !== "ok");
    const order = { past: 0, due: 1, soon: 2 };
    rows.sort((x, y) => order[x.level] - order[y.level] || y.age - x.age);
    return rows;
  }
  function listText() {
    const rows = picked(), e = ERAS.filter((x) => x.test(state.built));
    return `Home built ${state.built} (${NOW - state.built} years old)\n` +
      (rows.length ? rows.map((r) => `- ${r.sys.name}: ${r.text.toLowerCase()} (installed ${r.install}${r.known ? "" : ", estimated"})`).join("\n") : "- Nothing is past its usual life") +
      `\nChecks for its age: ${e.map((x) => x.title).join("; ")}`;
  }
  $("#clockSend", sec).addEventListener("click", () => {
    const rows = picked(), top = rows[0];
    const cat = top ? top.sys.cat : "inspection";
    const sel = $("#f-category"); if (sel) { sel.value = cat; sel.dispatchEvent(new Event("change", { bubbles: true })); }
    const urg = $("#f-urgency");
    if (urg) { const want = rows.some((r) => r.level === "past") ? "Within a month" : "Just a quote"; const o = Array.from(urg.options).find((x) => x.textContent === want); if (o) { urg.value = o.value || o.textContent; urg.dispatchEvent(new Event("change", { bubbles: true })); } }
    const msg = $("#f-message"); if (msg) { msg.value = `From the home age clock. Please quote or check:\n${listText()}`; msg.dispatchEvent(new Event("input", { bubbles: true })); }
    const req = $("#request");
    if (req) {
      window.scrollTo({ top: req.getBoundingClientRect().top + window.scrollY - 70, behavior: reduce ? "auto" : "smooth" });
      setTimeout(() => { if (window.HAUSE_FORM) window.HAUSE_FORM.focusNext(); }, reduce ? 50 : 900);
    }
  });
  const copyBtn = $("#clockCopy", sec);
  copyBtn.addEventListener("click", async () => {
    const t = listText() + "\n\nhttps://hause.ca/#clock";
    try { await navigator.clipboard.writeText(t); copyBtn.textContent = "Copied ✓"; } catch (e) { copyBtn.textContent = "Copy failed"; }
    setTimeout(() => { copyBtn.textContent = "Copy the list"; }, 1800);
  });

  window.HAUSE_CLOCK = { get: () => ({ built: state.built, rows: SYSTEMS.map(row).map((r) => ({ key: r.sys.key, install: r.install, level: r.level })) }) };
})();
