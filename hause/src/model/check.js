// "Check yours" on the model page: short looks at the visitor's own house, one at a time, each tied to a numbered dot
// on the drawing. Answers stay on this device and add up to one list on the owner's page (own.html).
import { CHECKS } from "./catalog/checks.js";
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
export const WHO = { you: ["Do it yourself", "check"], pro: ["Call a pro", "pro"], now: ["Do it today", "now"] };
const KEY = "hause.checks";
const read = () => { try { return JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) { return {}; } };
const write = (v) => { try { localStorage.setItem(KEY, JSON.stringify(v)); } catch (e) { /* storage blocked: the check still works, it is just not kept */ } };

export function mountCheck({ engine, panel, reduce }) {
  let sys = null, root = null, at = null, on = false, mem = read();
  const spec = () => CHECKS[sys.id], items = () => spec().items, ans = (id) => ((mem[sys.id] || {})[id] || {}).a;
  const counts = () => { const l = items().map((x) => ans(x.id)); return { done: l.filter(Boolean).length, bad: l.filter((x) => x === "bad").length, skip: l.filter((x) => x === "skip").length }; };
  const dots = () => `<div class="mdl-ck__dots">${items().map((x, i) => `<button type="button" data-ck="${i}" class="is-${ans(x.id) || "open"}" aria-current="${on && i === at}" aria-label="Check ${i + 1}: ${esc(x.t)}${ans(x.id) ? ", answered" : ""}">${i + 1}</button>`).join("")}</div>`;
  const tag = (w) => `<i class="mdl-tag mdl-tag--${WHO[w][1]}">${WHO[w][0]}</i>`;
  function body() {
    const n = items().length, c = counts();
    if (!on) return `<div class="mdl-ck__top"><div><p class="mdl-ck__eye">Check yours</p><h3>${c.done === n ? "All checked" : c.done ? `${c.done} of ${n} checked` : `${n} quick looks, about ${spec().min} minutes`}${c.bad ? ` · ${c.bad} to fix` : ""}</h3></div><button type="button" class="mdl-ck__go" data-ckgo="start">${c.done === n ? "See results" : c.done ? "Carry on" : "Start"}</button></div>${dots()}`;
    if (at === n) {
      const todo = items().filter((x) => ans(x.id) === "bad").sort((a, b) => ["now", "pro", "you"].indexOf(a.who) - ["now", "pro", "you"].indexOf(b.who)), unsure = items().filter((x) => !ans(x.id) || ans(x.id) === "skip");
      return `<div class="mdl-ck__top"><p class="mdl-ck__eye">Your results · ${esc(sys.name)}</p><button type="button" class="mdl-ck__x" data-ckgo="close">Close</button></div>${dots()}
        <h3>${todo.length ? `${todo.length} ${todo.length === 1 ? "thing" : "things"} to deal with` : unsure.length ? "Nothing wrong so far" : "All good here"}</h3>
        ${todo.length ? `<ol class="mdl-ck__todo">${todo.map((x) => `<li><b>${esc(x.t)}</b> ${tag(x.who)}<p>${esc(x.fix)}</p></li>`).join("")}</ol>` : `<p>${unsure.length ? "" : "Come back in six months, or after a storm or a renovation."}</p>`}
        ${unsure.length ? `<p class="mdl-ck__eye">Still to look at</p><div class="mdl-mc__chips">${unsure.map((x) => `<button type="button" class="mdl-mc__chip" data-ck="${items().indexOf(x)}">${esc(x.t)}</button>`).join("")}</div>` : ""}
        <p><a class="mdl-ck__all" href="own.html#check">See the list for your whole house</a></p>`;
    }
    const x = items()[at], a = ans(x.id);
    return `<div class="mdl-ck__top"><p class="mdl-ck__eye">Check yours · ${at + 1} of ${n}</p><button type="button" class="mdl-ck__x" data-ckgo="close">Close</button></div>${dots()}
      <h3>${esc(x.t)}</h3><p class="mdl-ck__how">${esc(x.how)}</p>
      <div class="mdl-ck__ans" role="group" aria-label="What did you find?"><button type="button" class="is-ok" data-cka="ok" aria-pressed="${a === "ok"}"><b>Looks fine</b><span>${esc(x.good)}</span></button><button type="button" class="is-bad" data-cka="bad" aria-pressed="${a === "bad"}"><b>Not right</b><span>${esc(x.bad)}</span></button></div>
      <div class="mdl-ck__say" aria-live="polite">${a === "bad" ? `<p class="mdl-ck__eye">What to do ${tag(x.who)}</p><p>${esc(x.fix)}</p>` : a === "ok" ? "<p>Good. Nothing to do here.</p>" : a === "skip" ? "<p>Saved for later. It stays on your list.</p>" : ""}</div>
      <div class="mdl-mc__nav"><button type="button" data-ckgo="prev"${at ? "" : " disabled"}>Back</button>${a && a !== "skip" ? "" : `<button type="button" data-cka="skip">Not sure yet</button>`}<button type="button" class="${a ? "is-next" : ""}" data-ckgo="next">${at === n - 1 ? "See results" : "Next"}</button></div>`;
  }
  const html = (s) => (CHECKS[s.id] ? `<section class="mdl-ck" aria-label="Check your own house"></section>` : "");
  function pins() {
    if (!engine) return; if (!sys) { engine.setPins(null); return; }
    engine.setPins(items().map((x, i) => ({ key: x.at, name: x.t, cls: `is-${ans(x.id) || "open"}${on && i === at ? " is-on" : ""}` })), (i) => open(i));
  }
  function draw(jump) {
    if (!root) return; root.classList.toggle("is-on", on); root.innerHTML = body(); pins(); document.documentElement.classList.toggle("is-checking", on);
    // a shorter card can leave the page scrolled past it
    if (!jump && on) { const r = root.getBoundingClientRect(), st = document.getElementById("mdlStage").getBoundingClientRect(), low = innerWidth <= 1000 ? st.bottom : 0; if (r.top < low - 30 || r.top > innerHeight * 0.8) root.scrollIntoView({ block: "start" }); }
    if (jump) { root.scrollIntoView({ block: "start", behavior: reduce ? "auto" : "smooth" }); }
  }
  function show() {
    if (!engine || at == null || at >= items().length) return; const F = window.HAUSE_MODEL && window.HAUSE_MODEL.finish;
    // a finished room stays closed for this: you are looking at what you can see at home. Parts are picked out of a machine.
    if (F && F.mode === "house" && F.t < 0.6) F.to(2);
    const m = window.HAUSE_MODEL.ui && window.HAUSE_MODEL.ui.machine; if (F && F.mode === "room" && !(m && m.state)) F.to(0, false);
    setTimeout(() => engine.lookPin(at), 30);
  }
  function open(i) { const fresh = !on; on = true; at = i; draw(fresh); show(); }
  function first() { const i = items().findIndex((x) => !ans(x.id)); return i < 0 ? items().length : i; }
  function bind(s) {
    root = panel.querySelector(".mdl-ck"); sys = root ? s : null; on = false; at = null; mem = read(); document.documentElement.classList.remove("is-checking"); if (!root) { pins(); return; }
    draw();
    root.addEventListener("click", (e) => {
      const b = e.target.closest("button"); if (!b) return; e.stopPropagation(); const d = b.dataset, n = items().length; let focus = null;
      if (d.ck) { open(+d.ck); focus = `[data-ck="${d.ck}"]`; }
      else if (d.cka) { const x = items()[at]; mem = read(); (mem[sys.id] = mem[sys.id] || {})[x.id] = { a: d.cka, d: Date.now() }; write(mem); if (d.cka === "skip") { at = Math.min(n, at + 1); draw(); show(); focus = "h3"; } else { draw(); focus = `[data-cka="${d.cka}"]`; } }
      else if (d.ckgo === "start") { open(first()); focus = "[data-ckgo=next]"; }
      else if (d.ckgo === "close") { on = false; at = null; draw(); if (engine) { const F = window.HAUSE_MODEL.finish; if (F && F.closed) F.to(0); else if (!window.HAUSE_MODEL.ui.machine.state) engine.home(); } focus = "[data-ckgo=start]"; }
      else if (d.ckgo === "prev") { at = Math.max(0, at - 1); draw(); show(); focus = "[data-ckgo=next]"; }
      else if (d.ckgo === "next") { at = Math.min(n, at + 1); draw(); show(); focus = "button"; }
      const f = focus && root.querySelector(focus); if (f && f.focus) f.focus({ preventScroll: true });
    });
  }
  return { html, bind, open: (id) => { if (!sys) return; const i = items().findIndex((x) => x.id === id); if (i >= 0) open(i); }, off() { sys = root = null; on = false; document.documentElement.classList.remove("is-checking"); pins(); }, get on() { return on; } };
}
