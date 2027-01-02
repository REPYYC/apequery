// The Finished to See-inside control on the drawing. In a room or a machine it takes the finishes off layer by layer;
// on the whole house it moves between the closed-up house, the cutaway dollhouse and the x-ray.
const HOUSE = ["Finished", "Front off", "Both", "X-ray"];
export function mountFinish({ engine, studio, reduce }) {
  const stage = document.getElementById("mdlStage"); if (!engine || !stage) return null;
  const box = document.createElement("div"); box.className = "mdl-fin"; box.setAttribute("role", "group"); box.setAttribute("aria-label", "How much of the finished room to show"); stage.appendChild(box);
  let mode = null, home = false, picked = null, t = 1, chosen = null, raf = 0, wait = 0, stops = [], touched = false;
  for (const k of ["pointerdown", "keydown", "wheel"]) document.addEventListener(k, () => { touched = true; }, { passive: true, capture: true });
  const near = () => Math.round(t * 3);
  function html() {
    box.innerHTML = `<input type="range" class="mdl-fin__r" min="0" max="3" step="${mode === "house" ? 1 : 0.01}" value="${t * 3}" aria-label="From finished to open"><div class="mdl-fin__s">${stops.map((n, i) => `<button type="button" data-fin="${i}" aria-pressed="${i === near()}">${n}</button>`).join("")}</div>`;
    paint();
  }
  const shut = () => stage.classList.toggle("is-shut", mode === "house" && t < 0.1);
  function paint() {
    shut();
    const r = box.querySelector("input"); if (!r) return; if (Math.abs(+r.value - t * 3) > 0.005) r.value = t * 3; r.setAttribute("aria-valuetext", stops[near()]); r.style.setProperty("--p", t * 100 + "%");
    box.querySelectorAll("button").forEach((b, i) => b.setAttribute("aria-pressed", String(i === near()))); document.dispatchEvent(new CustomEvent("hause:finish", { detail: { t, mode } }));
  }
  const halt = () => { cancelAnimationFrame(raf); clearTimeout(wait); raf = wait = 0; };
  function set(v) { t = Math.max(0, Math.min(1, v)); if (mode === "room") engine.setFinish(t); paint(); }
  function run(to, ms = 750) {
    halt(); if (reduce || mode !== "room") { set(to); return; }
    const a = t, t0 = performance.now(), d = Math.max(250, ms * Math.abs(to - a)); const go = (now) => { const k = Math.min(1, Math.max(0, (now - t0) / d)); set(a + (to - a) * (k * k * (3 - 2 * k))); raf = k < 1 ? requestAnimationFrame(go) : 0; }; raf = requestAnimationFrame(go);
  }
  function to(i, frame = true) {
    halt();
    if (mode === "house") { t = i / 3; const was = studio.lookStop(); studio.setLook(["doll", "doll", "both", "xray"][i], i !== 0); paint(); if (home && frame && (was === 0) !== (i === 0)) engine.home(); return; }
    chosen = i / 3; if (frame) engine.lookFinished(i < 3); run(i / 3, 1500);
  }
  // asking for the closed-up room lets go of whatever was picked out, or the room would stay see-through around it
  const letGo = () => { engine.focusParts(null); engine.pick(null); };
  box.addEventListener("click", (e) => { const b = e.target.closest("[data-fin]"); if (b) { if (mode === "house") picked = +b.dataset.fin; else if (+b.dataset.fin < 3) letGo(); to(+b.dataset.fin); } });
  box.addEventListener("input", (e) => { if (mode === "house") { picked = +e.target.value; to(picked); return; } halt(); if (t > 0.98 || chosen == null) letGo(); if (t > 0.98) engine.lookFinished(true); chosen = +e.target.value / 3; set(chosen); });
  // a new view: a machine opens in front of you the first time, a room stays as you would see it at home; then both
  // keep whatever you chose
  engine.onView((finish, own, machine, variant) => {
    halt(); requestAnimationFrame(() => engine.setInset()); const was = mode; mode = finish ? "room" : own ? null : "house"; box.hidden = !mode; shut(); if (!mode) return;
    if (mode === "house") { // the whole house opens like a dollhouse, a single system as the x-ray, until the visitor picks a look
      home = !!variant.home; if (picked == null) { const w = home ? "doll" : "xray"; if (studio.lookStop() !== (home ? 1 : 3)) studio.setLook(w, true); }
      stops = HOUSE; t = studio.lookStop() / 3; html(); return; }
    stops = finish.stops; if (chosen != null) t = chosen; else t = reduce && machine ? 1 : 0; html(); set(t); touched = false;
    // stand back far enough to see the finished room, once the view has set its own camera
    if (t < 0.98) setTimeout(() => { if (mode === "room" && t < 0.98 && !touched) engine.lookFinished(true); }, 40);
    if (chosen == null && !reduce && machine) wait = setTimeout(() => { if (!touched) engine.lookFinished(false); run(1, 2300); }, was === "room" ? 500 : 1000);
  });
  // choosing a part or moving on ends the opening; what is picked out always shows through the finishes
  engine.onReach(() => { if (mode === "house") { if (home && studio.lookStop() <= 1) studio.setLook("both", true); return; } if (chosen == null && t < 1) { halt(); set(1); } });
  document.addEventListener("hause:look", () => { if (mode === "house") { t = studio.lookStop() / 3; paint(); } });
  engine.announce();
  return { to, get t() { return t; }, get mode() { return mode; }, get closed() { return mode === "room" && t < 0.98; } };
}
