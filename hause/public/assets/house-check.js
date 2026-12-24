/* The home check away from the model: one report for the owner, a viewing list for buyers, the walk before the drywall
   for people building, and a pick-the-problem list. All of it reads data/checks.json, written by the build. Answers
   stay in this browser and are never sent anywhere. */
(function () {
  const root = document.querySelector("[data-house-check]"); if (!root) return;
  const mode = root.dataset.houseCheck, esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const WHO = { now: "Do it today", pro: "Call a pro", you: "Do it yourself" }, ORDER = ["now", "pro", "you"];
  const get = (k, d) => { try { return JSON.parse(localStorage.getItem(k)) || d; } catch (e) { return d; } }, put = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { /* not kept, still works */ } };
  const W = {
    own: { key: "hause.checks", bad: "Fix first", none: "Nothing needs fixing so far.", yes: "Looks fine", no: "Not right", file: "My house check" },
    buy: { key: "hause.viewings", bad: "Ask about these before you make an offer", none: "Nothing worrying marked so far.", yes: "Looks fine", no: "Ask about it", file: "Viewing list" },
    drywall: { key: "hause.build", bad: "Have these fixed before the wall is closed", none: "Nothing marked to fix so far.", yes: "Done right", no: "Needs fixing", file: "Before the drywall" }
  }[mode];
  let sets = [], open = null, note = "";
  let all = mode === "problems" ? null : get(W.key, mode === "buy" ? { cur: 0, homes: [{ name: "House 1", a: {} }] } : {});
  if (mode === "buy" && (!Array.isArray(all.homes) || !all.homes.length)) all = { cur: 0, homes: [{ name: "House 1", a: {} }] };
  const store = () => (mode === "buy" ? all.homes[all.cur].a : all), ans = (s, x) => ((store()[s] || {})[x] || {}).a;
  const count = (s) => { const l = s.items.map((x) => ans(s.id, x.id)); return { n: l.length, done: l.filter((a) => a && a !== "skip").length, bad: l.filter((a) => a === "bad").length }; };
  const todo = () => sets.flatMap((s) => s.items.filter((x) => ans(s.id, x.id) === "bad").map((x) => ({ s, x }))).sort((a, b) => ORDER.indexOf(a.x.who) - ORDER.indexOf(b.x.who));
  const text = () => { const l = todo(); return [`${mode === "buy" ? all.homes[all.cur].name + ": " : ""}${W.file}`, "", l.length ? W.bad : W.none, ...l.map(({ s, x }, i) => `${i + 1}. ${x.t} (${s.name})\n   Found: ${x.bad}\n   ${WHO[x.who]}: ${x.fix}`), "", "A home check is a first look. It does not replace an inspection or a licensed trade."].join("\n"); };
  const item = (s, x) => { const a = ans(s.id, x.id); return `<li class="hc-i${a ? " is-" + a : ""}" id="hc-${s.id}-${x.id}"><h4>${esc(x.t)}</h4><p>${esc(x.how)}</p><div class="hc-a" role="group" aria-label="${esc(x.t)}">
    <button type="button" data-a="ok" data-s="${s.id}" data-x="${x.id}" aria-pressed="${a === "ok"}"><b>${W.yes}</b><span>${esc(x.good)}</span></button><button type="button" data-a="bad" data-s="${s.id}" data-x="${x.id}" aria-pressed="${a === "bad"}"><b>${W.no}</b><span>${esc(x.bad)}</span></button></div>
    ${a === "bad" ? `<p class="hc-fix"><i class="hc-w hc-w--${x.who}">${WHO[x.who]}</i> ${esc(x.fix)}</p>` : ""}${x.in3d ? `<a class="hc-3d" href="model.html#${s.id}~${x.id}">See where it is in 3D</a>` : ""}</li>`; };
  function draw(focus) {
    const n = sets.reduce((t, s) => t + s.items.length, 0), c = sets.map(count), done = c.reduce((t, k) => t + k.done, 0), l = todo(), min = sets.reduce((t, s) => t + s.min, 0);
    const next = sets.find((s) => count(s).done < s.items.length);
    root.innerHTML = `${mode === "buy" ? `<div class="hc-homes">${all.homes.map((h, i) => { const keep = all.cur; all.cur = i; const b = todo().length; all.cur = keep; return `<button type="button" data-home="${i}" aria-pressed="${i === all.cur}">${esc(h.name)}${b ? `<em>${b}</em>` : ""}</button>`; }).join("")}<button type="button" data-do="home">Add a house</button></div><label class="hc-name">Name or street for this house <input type="text" maxlength="60" value="${esc(all.homes[all.cur].name)}"></label>` : ""}
      <div class="hc-top"><div class="hc-n"><b>${done}</b> of ${n} checked<div class="hc-bar" role="img" aria-label="${done} of ${n} checked"><i style="width:${n ? done / n * 100 : 0}%"></i></div></div><div class="hc-n"><b>${l.length}</b> ${l.length === 1 ? "needs" : "need"} attention</div>
      ${next ? `<button type="button" class="hc-go" data-open="${next.id}">${done ? "Carry on" : "Start"}: ${esc(next.name)}</button>` : ""}</div>
      ${done || l.length ? `<section class="hc-todo"><h3>${l.length ? W.bad : W.none}</h3>${l.length ? `<ol>${l.map(({ s, x }) => `<li><b>${esc(x.t)}</b> <span>${esc(s.name)}</span><p><i class="hc-w hc-w--${x.who}">${WHO[x.who]}</i> ${esc(x.fix)}</p></li>`).join("")}</ol>` : ""}<div class="hc-do"><button type="button" data-do="copy">Copy the list</button><button type="button" data-do="print">Print</button><button type="button" data-do="clear">${note === "clear" ? "Tap again to clear everything" : "Clear answers"}</button></div></section>` : `<p class="hc-lead">Do one part at a time. All of it takes about ${min} minutes. Your answers stay on this device.</p>`}
      <div class="hc-sets">${sets.map((s, i) => `<section class="hc-s${open === s.id ? " is-open" : ""}"><h3><button type="button" data-set="${s.id}" aria-expanded="${open === s.id}"><span>${esc(s.name)}</span><small>${c[i].done === c[i].n ? "All checked" : c[i].done ? `${c[i].done} of ${c[i].n}` : `${c[i].n} ${c[i].n === 1 ? "look" : "looks"}, ${s.min} min`}${c[i].bad ? `<em>${c[i].bad} to fix</em>` : ""}</small></button></h3>${open === s.id ? `<p class="hc-lead">${esc(s.lead)}</p><ol class="hc-l">${s.items.map((x) => item(s, x)).join("")}</ol>` : ""}</section>`).join("")}</div>`;
    if (focus) { const f = root.querySelector(focus); if (f) f.focus({ preventScroll: true }); }
  }
  function problems(data) {
    let cur = 0; const show = () => { const p = data.problems[cur]; root.innerHTML = `<div class="hc-homes" role="group" aria-label="What is acting up?">${data.problems.map((q, i) => `<button type="button" data-p="${i}" aria-pressed="${i === cur}">${esc(q.name)}</button>`).join("")}</div><div class="p1-list hc-probs">${p.faults.map((f, i) => `<a href="model.html#${p.id}~f${i}">${f.now ? `<span class="p1-k hc-now">Act now</span>` : ""}<b>${esc(f.t)}</b><small>${f.now ? "What to do first" : "Find the cause, one look at a time"}</small></a>`).join("")}</div>`; };
    root.addEventListener("click", (e) => { const b = e.target.closest("[data-p]"); if (b) { cur = +b.dataset.p; show(); root.querySelector(`[data-p="${cur}"]`).focus({ preventScroll: true }); } }); show();
  }
  root.addEventListener("change", (e) => { if (mode === "buy" && e.target.matches(".hc-name input")) { all.homes[all.cur].name = e.target.value.trim() || `House ${all.cur + 1}`; put(W.key, all); draw(); } });
  root.addEventListener("click", (e) => {
    const b = e.target.closest("button"); if (!b || mode === "problems") return; const d = b.dataset; if (d.do !== "clear") note = "";
    if (d.a) { const m = store(), o = (m[d.s] = m[d.s] || {}); if ((o[d.x] || {}).a === d.a) delete o[d.x]; else o[d.x] = { a: d.a, d: Date.now() }; put(W.key, all); draw(`[data-s="${d.s}"][data-x="${d.x}"][data-a="${d.a}"]`); }
    else if (d.set || d.open) { const id = d.set || d.open; open = d.set && open === id ? null : id; draw(`[data-set="${id}"]`); const h = root.querySelector(`[data-set="${id}"]`), y = h.getBoundingClientRect().top; if (y < 70 || y > innerHeight * 0.6) scrollTo({ top: scrollY + y - 96, behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" }); }
    else if (d.home) { all.cur = +d.home; put(W.key, all); draw(`[data-home="${d.home}"]`); }
    else if (d.do === "home") { all.homes.push({ name: `House ${all.homes.length + 1}`, a: {} }); all.cur = all.homes.length - 1; open = null; put(W.key, all); draw(".hc-name input"); }
    else if (d.do === "print") print();
    else if (d.do === "copy") { const say = (t) => { b.textContent = t; }; if (navigator.clipboard) navigator.clipboard.writeText(text()).then(() => say("Copied"), () => say("Copying is blocked here. Try Print")); else say("Copying is blocked here. Try Print"); }
    else if (d.do === "clear") { if (note !== "clear") { note = "clear"; draw('[data-do="clear"]'); } else { note = ""; if (mode === "buy") all.homes[all.cur].a = {}; else all = {}; put(W.key, all); draw(".hc-go"); } }
  });
  fetch("data/checks.json").then((r) => { if (!r.ok) throw new Error(r.status); return r.json(); }).then((data) => {
    if (mode === "problems") { problems(data); return; }
    sets = data.checks.filter((s) => (mode === "drywall" ? s.off : !s.off)).map((s) => (mode === "buy" ? { ...s, items: s.items.filter((x) => x.buy), min: Math.max(1, Math.round(s.min * s.items.filter((x) => x.buy).length / s.items.length)) } : s)).filter((s) => s.items.length);
    if (mode === "drywall") open = sets[0].id; draw();
  }).catch(() => { root.innerHTML = `<p class="hc-lead">The list did not load. <a href="model.html">Open the 3D model</a>, where each part of the house has the same check.</p>`; });
})();
