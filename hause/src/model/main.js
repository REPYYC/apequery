// HAUSE teaching model: an x-ray house whose systems can be switched on one at a time, with the type of equipment
// swappable and a step-by-step tour of how each one works. Bundled to public/assets/model.js (npm run build).
// The page works without WebGL too: the panel text is plain DOM, only the 3D view is skipped.
//
// What the engine does beyond drawing one system:
//   glass      equipment bodies turn translucent so the parts inside them show (a step can ask for it, or the viewer)
//   levels     one storey at a time, by clipping everything above and below it
//   slice      a vertical cut that moves from the street side to the back, like a section drawing
//   overlays   other systems drawn dimly behind the one being studied
//   quality    the drawing resolution follows the frame rate, so slow devices stay smooth and fast ones stay sharp
import * as THREE from "three";
import { OrbitControls } from "three/addons/controls/OrbitControls.js";
import { Solid, Flows, Emit, Panels, KIND, GAP, explode, levelOf, lift, liftable, flame } from "./kit.js";
import { createShell, YB, Y1, Y2, Y3, X0, Z1 } from "./shell.js";
import { SYSTEMS, LAYERS, HAZARDS, HAZARD_RISKS } from "./catalog/index.js";
import { GUIDES, GUIDE_GROUPS, CALENDAR } from "./catalog/guides.js";
import { GLOSSARY } from "./catalog/glossary.js";
import { mountUI } from "./ui.js";
import { mountNav } from "./nav.js";
import { mountStudio } from "./studio.js";
import { mountLessons } from "./lessons.js";
import { createDollhouse } from "./dollhouse.js";
import { createStill } from "./still.js";
import { skyLight, shade, SUN } from "./house-tex.js";
import { PARTS } from "./house-parts.js";
import { FACES } from "./house-build.js";
import { mountHouse } from "./house-ui.js";
import { createSkin, roomLight, backdrop } from "./skin.js";
import { mountFinish } from "./finish.js";

const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
const coarse = matchMedia("(pointer: coarse)").matches;
const ease = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
const cssColor = (name, fallback) => { const v = getComputedStyle(document.documentElement).getPropertyValue(name).trim(); return v || fallback; };

// storeys, as the band of height that stays visible: [low, high, where the camera looks]
export const LEVELS = [
  { id: "all", name: "Whole house" },
  { id: "roof", name: "Roof and attic", band: [Y3 - 0.06, 99], look: Y3 + 0.6 },
  { id: "upper", name: "Upper floor", band: [Y2 - 0.5, Y3 - 0.07], look: Y2 + 0.4 },
  { id: "main", name: "Main floor", band: [Y1 - 0.04, Y2 - 0.5], look: Y1 + 0.4 },
  { id: "basement", name: "Basement", band: [YB - 0.3, Y1 - 0.05], look: YB + 0.6 },
  { id: "ground", name: "Below ground", band: [-99, 0.02], look: -2.2 }
];

// room names drawn on the floors, and a tag for each storey at the front left corner
const ROOMS = [
  ["Mechanical room", [-3.1, YB + 0.05, -2.7]], ["Laundry", [4.0, YB + 0.05, -2.5]],
  ["Kitchen", [2.6, Y1 + 0.05, -2.6]], ["Dining", [-3.0, Y1 + 0.05, -2.0]], ["Living room", [-2.8, Y1 + 0.05, 2.1]],
  ["Bathroom", [3.0, Y2 + 0.05, -2.8]], ["Bedroom", [-3.6, Y2 + 0.05, 2.1]], ["Bedroom", [2.8, Y2 + 0.05, 2.2]], ["Bedroom", [-3.7, Y2 + 0.05, -2.3]],
  ["Attic", [0, Y3 + 0.5, 0]]
];
const FLOORS = [["Basement", -1.0], ["Main floor", (Y1 + Y2) / 2], ["Upper floor", (Y2 + Y3) / 2], ["Attic", Y3 + 1.0]].map(([n, y]) => [n, [X0 - 0.5, y, Z1 + 0.5]]);
const KIDS = Object.keys(KIND), kidOf = (k) => KIDS.indexOf(k);

function createEngine(host, canvas, labelBox) {
  let renderer;
  try { renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: false, powerPreference: "high-performance" }); } catch (e) { return null; }
  if (!renderer.getContext()) return null;
  const maxRatio = Math.min(window.devicePixelRatio || 1, coarse ? 1.75 : 2);
  let ratio = maxRatio;
  renderer.setPixelRatio(ratio);
  const scene = new THREE.Scene(), camera = new THREE.PerspectiveCamera(34, 1, 0.2, 420);
  const setBackground = () => { scene.background = new THREE.Color(cssColor("--night", "#0b0c0e")); };
  setBackground(); window.addEventListener("hause:palette", () => requestAnimationFrame(setBackground));
  renderer.toneMapping = THREE.NeutralToneMapping;
  const sky = new THREE.HemisphereLight(0xe6eef7, 0x2a3038, 1.9); scene.add(sky);
  const sun = new THREE.DirectionalLight(0xffffff, 2.2); sun.position.set(6, 12, 9); scene.add(sun);
  // finished rooms cast shadows; the map is drawn again only when something about them changes
  renderer.shadowMap.enabled = true; renderer.shadowMap.autoUpdate = false; renderer.shadowMap.type = THREE.PCFShadowMap;
  { const c = sun.shadow.camera; c.left = c.bottom = -14; c.right = c.top = 14; c.near = 1; c.far = 60; sun.shadow.mapSize.set(coarse ? 1024 : 2048, coarse ? 1024 : 2048); sun.shadow.bias = -0.0006; sun.shadow.normalBias = 0.03; }
  const shell = createShell(liftable); scene.add(shell.group);
  const doll = createDollhouse(liftable, coarse); scene.add(doll.group);
  const still = createStill({ renderer, scene, camera, sun, sky, shade });

  const controls = new OrbitControls(camera, canvas);
  controls.enableDamping = true; controls.dampingFactor = 0.09; controls.enablePan = false; controls.rotateSpeed = 0.7; controls.zoomSpeed = 0.7;
  controls.minDistance = 3.5; controls.maxDistance = 46; controls.minPolarAngle = 0.2; controls.maxPolarAngle = Math.PI * 0.62;
  controls.autoRotateSpeed = 0.55;

  const uniforms = { uTime: { value: 0 }, uReveal: { value: 99 }, uFocus: { value: -1 }, uDim: { value: 0.3 }, uScale: { value: 60 }, uGain: { value: 1 }, uPick: { value: -1 }, uAlso: { value: -1 }, uExplode: explode };
  // overlays share the clock and the point scale, but are always fully drawn and dimmed
  const overlayUniforms = { uTime: uniforms.uTime, uScale: uniforms.uScale, uExplode: explode, uReveal: { value: 99 }, uFocus: { value: -1 }, uDim: { value: 0.3 }, uGain: { value: 0.34 }, uPick: { value: -1 }, uAlso: { value: -1 } };
  const HOME = { target: [0, 2.7, 0.2], az: 0.62, el: 0.32, dist: 27.5 };
  let W = 1, H = 1, current = null, labels = [], marker = null, tween = null, reveal = null, fit = 1, visible = true, lost = false;
  let onUser = () => {}, onLabel = () => {};
  const state = { glassUser: false, glassStep: false, level: "all", slice: 0, step: null, apart: 0 };
  let apartTween = null;
  const overlays = new Map();

  // ---- pipe materials: the same plumbing drawn in another material (water lines and drains)
  const pipes = { supply: "pex", drain: "abs" };
  const PIPE_MAP = {
    copper: { cold: "copperc", hot: "copperh" }, polyb: { cold: "polyb", hot: "polyb" }, kitec: { cold: "kitecb", hot: "kitec" },
    galv: { cold: "galv", hot: "galv" }, castiron: { drain: "castiron", vent: "castiron" }
  };
  const remap = (k) => (PIPE_MAP[pipes.supply] && PIPE_MAP[pipes.supply][k]) || (PIPE_MAP[pipes.drain] && PIPE_MAP[pipes.drain][k]) || k;
  let speedMul = 1, inspect = false, onInspect = null, cmp = null;

  // ---- one system view, built from a variant's build(b)
  function build(variant, uni, quiet) {
    let solid = new Solid(), part = null; const main = solid, parts = []; const flows = new Flows(), emit = new Emit(), panels = new Panels(), fans = [], labs = [], cards = [], kinds = [], runs = [], slabs = [];
    const note = (k, o) => { if (o && o.legend === false) return; if (!kinds.includes(k)) kinds.push(k); };
    let maxSt = 0; const seen = (st) => { if (st > maxSt) maxSt = st; return st || 0; };
    const b = {
      pipe(kind, pts, o = {}) { kind = remap(kind); note(kind, o); if (o.to) note(o.to, o); runs.push({ k: kind, pts, r: o.r || 0.04, st: o.st || 0, part: part && part.id }); flows.kid = kidOf(kind); flows.kid2 = o.to ? kidOf(o.to) : flows.kid; flows.pipe(pts, o.r || 0.04, seen(o.st), o.speed == null ? 0.6 : o.speed, KIND[kind].c, o.to ? KIND[o.to].c : null); },
      duct(kind, pts, o = {}) { note(kind, o); if (o.to) note(o.to, o); runs.push({ k: kind, pts, w: o.w || 0.4, h: o.h || 0.24, r: Math.max(o.w || 0.4, o.h || 0.24) / 2, st: o.st || 0, part: part && part.id }); flows.kid = kidOf(kind); flows.kid2 = o.to ? kidOf(o.to) : flows.kid; flows.duct(pts, o.w || 0.4, o.h || 0.24, seen(o.st), o.speed == null ? 0.8 : o.speed, KIND[kind].c, o.to ? KIND[o.to].c : null); },
      wire(kind, pts, o = {}) { note(kind, o); runs.push({ k: kind, pts, r: o.r || 0.018, st: o.st || 0, part: part && part.id }); flows.kid = flows.kid2 = kidOf(kind); flows.pipe(pts, o.r || 0.018, seen(o.st), o.speed == null ? 1.7 : o.speed, KIND[kind].c, null); },
      emit(kind, o) { if (quiet) return; note(kind, o); seen(o.st); emit.add({ ...o, color: KIND[kind].c, kid: kidOf(kind) }); },
      // fire (or smoke) that moves; it is drawn over the x-ray and the finished room alike
      flame(at, h, w, o = {}) { if (quiet) return; note(o.smoke ? "smoke" : "fire", o); cards.push([at, h, w, { seed: cards.length + 1, ...o }]); },
      box(at, s, color, o) { solid.box(at, s, color, o); },
      cyl(at, r, h, color, o) { solid.cyl(at, r, h, color, o); },
      glow(at, s, color) { solid.box(at, s, color, { glow: true, edge: false }); },
      line(pts, color) { solid.line(pts, color); },
      heat(a, bb, c, d, v, o) { panels.quad(a, bb, c, d, v, o); },
      fan(at, r, axis = "y", speed = 9) { if (!quiet) fans.push({ at, r, axis, speed }); },
      label(text, at, st = 0, o = {}) { labs.push({ text, at, st, key: o.key || false, part: o.part || null, go: o.go || null }); },
      // a see-through block a simulation can resize, recolour and fade while it runs: at is the centre of its base,
      // or of its top when it hangs from a ceiling (hang: true)
      slab(id, at, s, color, o = {}) { slabs.push({ id, at, s, color, o, part }); },
      // everything drawn inside fn belongs to one named part, which can be pointed at, picked out from the rest and
      // pulled away from it. o: { name, out: [x,y,z] when pulled apart, shell: true for a case you look through,
      // spin: { at, speed, axis } to turn about an upright axle, or one along z, go: the view a click opens }
      part(id, fn, o = {}) { part = { id, o, solid: new Solid() }; solid = part.solid; parts.push(part); fn(); solid = main; part = null; },
      note
    };
    variant.build(b);
    const group = new THREE.Group(), body = main.build();
    group.add(body);
    [flows.build(uni), emit.build(uni), panels.build()].forEach((m) => m && group.add(m));
    const fanMat = new THREE.MeshBasicMaterial({ color: 0xa9b4c0, transparent: true, opacity: 0.75, side: THREE.DoubleSide, toneMapped: false });
    const rise = (f) => lift(f.at[1], f.at[2]);
    const ringMat = new THREE.LineBasicMaterial({ color: 0x8f9aa6, toneMapped: false });
    const spinners = fans.map((f) => {
      const g = new THREE.Group(), blade = new THREE.PlaneGeometry(f.r * 0.9, f.r * 0.34);
      for (let i = 0; i < 3; i++) { const m = new THREE.Mesh(blade, fanMat); m.rotation.x = -Math.PI / 2; const p = new THREE.Group(); m.position.x = f.r * 0.5; p.add(m); p.rotation.y = (i * Math.PI * 2) / 3; g.add(p); }
      g.add(new THREE.LineLoop(new THREE.BufferGeometry().setFromPoints(Array.from({ length: 28 }, (_, i) => new THREE.Vector3(Math.cos((i / 28) * Math.PI * 2) * f.r, 0, Math.sin((i / 28) * Math.PI * 2) * f.r))), ringMat));
      const holder = new THREE.Group(); holder.position.set(f.at[0], rise(f), f.at[2]);
      if (f.axis === "x") holder.rotation.z = Math.PI / 2; if (f.axis === "z") holder.rotation.x = Math.PI / 2;
      holder.add(g); group.add(holder); return { g, speed: f.speed, holder, f };
    });
    const dyn = {}, over = new THREE.Group(); group.add(over); // over: slabs that also show on top of a finished room, such as smoke
    cards.forEach((c) => over.add(flame(uni, ...c)));
    slabs.forEach((d) => {
      const m = new THREE.Mesh(new THREE.BoxGeometry(1, 1, 1), new THREE.MeshBasicMaterial({ color: d.color, transparent: true, opacity: d.o.opacity == null ? 0.3 : d.o.opacity, depthWrite: false, toneMapped: false }));
      const h = Math.max(0.001, d.s[1]); m.scale.set(d.s[0], h, d.s[2]); m.position.set(d.at[0], d.at[1] + (d.o.hang ? -h / 2 : h / 2), d.at[2]); m.renderOrder = 3; m.visible = m.material.opacity > 0.002; if (d.part) (d.part.slabs = d.part.slabs || []).push(m); else (d.o.over ? over : group).add(m); dyn[d.id] = { m, d };
    });
    parts.forEach((p) => {
      p.group = new THREE.Group(); const inner = p.solid.build(); (p.slabs || []).forEach((m) => inner.add(m));
      if (p.o.spin) { const a = p.o.spin.at, turn = new THREE.Group(), z = p.o.spin.axis === "z", hold = new THREE.Group(); hold.position.set(a[0], a[1], a[2]); if (z) { hold.rotation.x = Math.PI / 2; inner.rotation.x = -Math.PI / 2; inner.position.set(-a[0], -a[2], a[1]); } else inner.position.set(-a[0], -a[1], -a[2]); hold.add(turn); turn.add(inner); p.group.add(hold); if (p.o.spin.speed) spinners.push({ g: turn, speed: p.o.spin.speed, holder: hold, f: { at: a } }); } else p.group.add(inner);
      p.box = new THREE.Box3().setFromObject(p.group); p.kinds = []; p.meshes = []; p.solidMeshes = [];
      runs.forEach((r) => { if (r.part === p.id) { r.pts.forEach((q) => p.box.expandByPoint(new THREE.Vector3(q[0], q[1], q[2]))); if (!p.kinds.includes(r.k)) p.kinds.push(r.k); } });
      p.group.traverse((m) => { if (m.material) { m.userData.base = { opacity: m.material.opacity, transparent: m.material.transparent, depthWrite: m.material.depthWrite }; p.meshes.push(m); if (m.isMesh && !(p.slabs || []).includes(m)) p.solidMeshes.push(m); } });
      group.add(p.group);
    });
    return { group, body: body.userData.body || null, labels: labs, kinds, maxSt, spinners, runs, dyn, parts, over: over.children.length ? over : null };
  }
  function dispose(group) { group.traverse((o) => { if (o.geometry) o.geometry.dispose(); if (o.material) o.material.dispose(); }); scene.remove(group); }

  // ---- glass: equipment bodies go translucent so the parts drawn inside them can be seen
  function paintGlass() {
    const on = state.glassUser || state.glassStep, m = current && current.body && current.body.material;
    if (!m || m.userData.glass === on) return;
    m.userData.glass = on; m.transparent = on; m.opacity = on ? 0.13 : 1; m.depthWrite = !on; m.needsUpdate = true;
    current.body.renderOrder = on ? 2 : 0;
  }

  // ---- levels and the slice are three clipping planes
  const planeLo = new THREE.Plane(new THREE.Vector3(0, 1, 0), 0), planeHi = new THREE.Plane(new THREE.Vector3(0, -1, 0), 0), planeZ = new THREE.Plane(new THREE.Vector3(0, 0, -1), 0);
  let clip = { lo: -99, hi: 99, z: 99 };
  function paintClip() {
    const lv = LEVELS.find((l) => l.id === state.level), planes = [];
    clip = { lo: -99, hi: 99, z: 99 };
    if (current && current.variant && current.variant.own) { renderer.clippingPlanes = []; return; }
    if (lv && lv.band) {
      // the band is in resting heights; when the floors are apart the storey it selects has risen by its own lift
      const up = explode.value * GAP * levelOf((Math.max(lv.band[0], -3) + Math.min(lv.band[1], 9)) / 2);
      clip.lo = lv.band[0]; clip.hi = lv.band[1];
      if (clip.lo > -90) { planeLo.constant = -(clip.lo + up - (up ? 0.4 : 0)); planes.push(planeLo); } if (clip.hi < 90) { planeHi.constant = clip.hi + up + (up ? 0.4 : 0); planes.push(planeHi); }
    }
    if (state.slice > 0.001) { clip.z = 4.7 - state.slice * 8.9; planeZ.constant = clip.z; planes.push(planeZ); }
    renderer.clippingPlanes = planes;
  }

  // ---- labels and the step marker are DOM, positioned over the canvas every frame
  const v3 = new THREE.Vector3();
  // room names and storey tags: quiet words on the drawing, so a viewer knows where in the house they are looking
  const roomBox = document.createElement("div"); roomBox.className = "mdl__labels mdl__rooms"; roomBox.setAttribute("aria-hidden", "true"); host.insertBefore(roomBox, labelBox);
  const rooms = [...ROOMS.map((r) => [...r, "mdl-room"]), ...FLOORS.map((r) => [...r, "mdl-room is-floor"])].map(([text, at, cls]) => { const el = document.createElement("span"); el.className = cls; const b2 = document.createElement("b"); b2.textContent = text; el.appendChild(b2); roomBox.appendChild(el); return { el, at }; });
  let roomsOn = true, look = "xray";
  // a view can draw its own room or building (variant.own): the house, its room names and its floors step aside
  const own = () => (current && current.variant && current.variant.own) || null;
  // the whole house drawn solid: real pipes and machines take the place of the glowing lines
  const atHome = () => !!(current && current.variant && current.variant.home), solo = () => doll.on && look === "doll" && atHome();
  const paintOwn = () => { const o = !!own(); doll.setHome(atHome()); if (current && !current.variant.finish) current.group.visible = o || !(look === "doll" && atHome());
    const gh = !o && look === "xray" && atHome(); doll.setGhost(gh); if (doll.ghost && !doll.ghost.parent) scene.add(doll.ghost); shell.group.visible = !o && look !== "doll"; doll.setOn(!o && look !== "xray"); overlays.forEach((x) => { x.group.visible = !o; }); host.classList.toggle("is-own", o); apartTween = null; explode.value = o ? 0 : state.apart; paintClip(); };
  const paintRooms = () => { const s = current && state.step != null ? current.steps[state.step] : null; host.classList.toggle("is-solo", solo()); roomBox.hidden = !roomsOn || !!cmp || !!own() || doll.closed || !!(s && s.at && (s.dist || 9) < 16); };
  // ---- naming a pipe by pointing at it: the runs of the view are tested in screen space, so it works with the
  // floors pulled apart and forgives a finger that lands near a thin wire rather than on it
  const tagBox = document.createElement("div"); tagBox.className = "mdl__labels mdl__tapbox"; tagBox.setAttribute("aria-hidden", "true"); host.appendChild(tagBox);
  const tagEl = document.createElement("span"); tagEl.className = "mdl-tapname"; tagEl.hidden = true; tagBox.appendChild(tagEl);
  let tag = null, pinned = null, onPipe = () => {};
  function showName(text, at, hover) { tag = { at }; tagEl.hidden = false; tagEl.classList.toggle("is-hover", !!hover); tagEl.textContent = ""; const dot = document.createElement("i"); dot.style.background = "var(--ember)"; tagEl.append(dot, text); }
  function showTag(k, at, hover) {
    tag = k && at ? { at } : null; tagEl.hidden = !tag; if (!tag) return;
    tagEl.classList.toggle("is-hover", !!hover); tagEl.textContent = "";
    const dot = document.createElement("i"); dot.style.background = "#" + KIND[k].c.toString(16).padStart(6, "0"); tagEl.append(dot, KIND[k].n);
  }
  const hA = new THREE.Vector3(), hB = new THREE.Vector3(), hM = new THREE.Vector3();
  function hit(px, py) {
    if (!current || cmp) return null;
    const tol = coarse ? 20 : 9, unit = H / (2 * Math.tan((camera.fov * Math.PI) / 360)); let best = null;
    for (const run of current.runs) {
      if (run.st > uniforms.uReveal.value) continue;
      for (let i = 1; i < run.pts.length; i++) {
        const p = run.pts[i - 1], q = run.pts[i];
        hA.set(p[0], lift(p[1], p[2]), p[2]).project(camera); hB.set(q[0], lift(q[1], q[2]), q[2]).project(camera);
        if (hA.z > 1 || hB.z > 1) continue;
        const ax = (hA.x + 1) / 2 * W, ay = (1 - hA.y) / 2 * H, dx = (hB.x + 1) / 2 * W - ax, dy = (1 - hB.y) / 2 * H - ay, len = dx * dx + dy * dy;
        const t = len ? Math.max(0, Math.min(1, ((px - ax) * dx + (py - ay) * dy) / len)) : 0;
        const at = [p[0] + (q[0] - p[0]) * t, p[1] + (q[1] - p[1]) * t, p[2] + (q[2] - p[2]) * t];
        if (at[1] < clip.lo - 0.05 || at[1] > clip.hi + 0.05 || at[2] > clip.z + 0.05) continue;
        const thick = run.r * unit / Math.max(1, hM.set(at[0], lift(at[1], at[2]), at[2]).distanceTo(camera.position));
        const d = Math.max(0, Math.hypot(px - ax - dx * t, py - ay - dy * t) - thick), z = hA.z + (hB.z - hA.z) * t;
        if (d > tol) continue;
        if (!best || d < best.d - 2 || (Math.abs(d - best.d) <= 2 && z < best.z)) best = { d, z, kind: run.k, at, part: run.part };
      }
    }
    return best;
  }
  // ---- naming a part by pointing at it. What is solid under the pointer wins, then a hose or wire, then a part that is
  // only an outline, and last a case that is there to be looked through
  const ray = new THREE.Raycaster(), ndc = new THREE.Vector2(), hitAt = new THREE.Vector3(), moved = new THREE.Box3();
  let onPart = () => {}, focused = null, pull = 0;
  // the part of the drawing that controls do not cover: [top, bottom] in pixels. The picture is centred in it.
  let inset = [0, 0];
  function setInset() {
    const f = host.querySelector(".mdl-fin"), phone = innerWidth <= 1000, r = host.getBoundingClientRect(), b = phone && f && !f.hidden && f.offsetHeight ? Math.max(0, r.bottom - f.getBoundingClientRect().top) : phone ? 74 : 0;
    inset = phone && H > 240 ? [46, Math.min(b, H * 0.45)] : [0, 0];
    // beside a panel, a finished room moves left a little, out from under the slider
    const aside = !phone && f && !f.hidden && current && current.variant.finish ? Math.min(60, W * 0.08) : 0;
    if (inset[1] || aside) camera.setViewOffset(W, H, aside, (inset[1] - inset[0]) / 2, W, H); else camera.clearViewOffset();
  }
  // stand exactly far enough back that all of a finished room fits in what is left
  function frameSkin(az, el) {
    const box = skin.box, c = box.getCenter(new THREE.Vector3()), keep = pose(), pts = []; for (const x of [box.min.x, box.max.x]) for (const y of [box.min.y, box.max.y]) for (const z of [box.min.z, box.max.z]) pts.push(new THREE.Vector3(x, y, z));
    const tan = Math.tan(camera.fov * Math.PI / 360), side = innerWidth <= 1000 ? 0.95 : 0.8, uh = (H - inset[0] - inset[1]) / H * (innerWidth <= 1000 ? 0.98 : 0.9);
    const f = new THREE.Vector3(Math.sin(az) * Math.cos(el), Math.sin(el), Math.cos(az) * Math.cos(el)), rt = new THREE.Vector3(Math.cos(az), 0, -Math.sin(az)), up = new THREE.Vector3().crossVectors(f, rt);
    let target = c.clone(), d = 10;
    // two passes: find the distance, then slide sideways so the near corner does not push the room off centre
    for (let n = 0; n < 4; n++) {
      d = 0; pts.forEach((p) => { const q = p.clone().sub(target), z = q.dot(f); d = Math.max(d, z + Math.abs(q.dot(rt)) / (tan * camera.aspect * side), z + Math.abs(q.dot(up)) / (tan * uh)); });
      let l = 9, r = -9, t = -9, b = 9; pts.forEach((p) => { const q = p.clone().sub(target), z = d - q.dot(f), x = q.dot(rt) / z, y = q.dot(up) / z; l = Math.min(l, x); r = Math.max(r, x); b = Math.min(b, y); t = Math.max(t, y); });
      target.addScaledVector(rt, (l + r) / 2 * d * 0.9).addScaledVector(up, (t + b) / 2 * d * 0.9);
    }
    return { target: target.toArray(), az, el, dist: d, from: keep };
  }
  let skin = null, bare = 1, onView = () => {}, onReach = () => {};
  // the finishes over the x-ray: what is picked out, or pulled apart, shows through them as if they were glass
  // the light on the house: a bright afternoon when it is drawn solid, dim behind the x-ray
  let scene0 = "";
  const PLAN = { street: { N: coarse ? 54 : 84, suns: coarse ? 16 : 24, dome: 2.3, fill: 0.44 }, studio: { N: coarse ? 48 : 72, suns: coarse ? 14 : 20, dome: 2.3, fill: 0.55 } }, haze = new THREE.Fog(0xc9cdc8, 48, 175);
  function day() {
    if (skin) return; const on = doll.on && look === "doll", street = on && doll.closed; scene0 = on ? (street ? "street" : "studio") : ""; still.reset(); if (current && !current.variant.finish && !own()) current.group.visible = !(on && (street || atHome())); // nothing glows through a closed house
    if (on) { const env = skyLight(renderer, !street); if (scene.environment !== env) { scene.environment = env; doll.light(env); } } else scene.environment = null;
    scene.environmentIntensity = street ? 0.66 : 0.6; host.classList.toggle("is-real", on); scene.fog = street ? haze : null;
    sky.color.setHex(street ? 0xc9daf0 : on ? 0xf1eee8 : 0xe6eef7); sky.groundColor.setHex(on ? 0x8a8468 : 0x2a3038); sky.intensity = street ? 1.15 : on ? 1.7 : 1.9; sun.intensity = street ? 5.2 : on ? 3.7 : 2.2; sun.color.setHex(street ? 0xffe3c0 : on ? 0xfff0dc : 0xffffff); sun.position.set(...(street ? SUN : on ? [-9, 17, 15] : [6, 12, 9]));
    if (street) scene.background = null; else if (on) scene.background = backdrop(); else setBackground(); renderer.shadowMap.needsUpdate = true; controls.maxPolarAngle = street ? Math.PI * 0.5 - 0.03 : Math.PI * 0.62;
  }
  function paintSkin() {
    if (!skin) return; const ghost = bare < 0.98 && (!!focused || pull > 0.02); skin.set(bare, ghost);
    const hid = skin.closed || (current.variant.finish.hold && bare < 0.7 && !ghost); current.group.visible = !hid || !!current.over; if (current.over) current.group.children.forEach((c) => { c.visible = c === current.over || !hid; }); host.classList.toggle("is-finished", skin.closed); host.classList.toggle("is-clad", bare < 0.98 && !ghost); renderer.shadowMap.needsUpdate = true;
    // daylight while it is closed, the darker x-ray room once it is open
    const lit = ghost ? 0 : Math.max(0, Math.min(1, (1 - bare) * 1.6)); sky.intensity = 1.9 - 1.45 * lit; sun.intensity = 2.2 + 0.35 * lit; sun.color.setHex(lit > 0.5 ? 0xfff1dc : 0xffffff); if (lit > 0.5) scene.background = backdrop(); else setBackground();
  }
  function dressRoom(variant) {
    if (variant.finish || variant.own) { scene.environment = null; scene.fog = null; sky.color.setHex(0xe6eef7); sky.groundColor.setHex(0x2a3038); controls.maxPolarAngle = Math.PI * 0.62; }
    if (skin) { dispose(skin.group); skin = null; } host.classList.remove("is-finished", "is-clad"); sun.castShadow = true;
    if (variant.finish) { sun.position.set(7, 17, 12); try { skin = createSkin(variant, uniforms, roomLight(renderer)); scene.add(skin.group); } catch (e) { console.error("[model] finishes failed to build:", variant.id, e); } paintSkin(); } else { sun.position.set(6, 12, 9); day(); }
  }
  const partOf = (id) => (current ? current.parts.find((p) => p.id === id) : null);
  const outOf = (p) => (p && p.o.out ? p.o.out.map((n) => n * pull) : [0, 0, 0]);
  const middle = (p) => { p.box.getCenter(hitAt); const o = outOf(p); return [hitAt.x + o[0], hitAt.y + o[1], hitAt.z + o[2]]; };
  const topOf = (p) => { const m = middle(p); return [m[0], p.box.max.y + outOf(p)[1], m[2]]; };
  function hitPart(px, py) {
    if (solo()) { ndc.set(px / W * 2 - 1, 1 - py / H * 2); ray.setFromCamera(ndc, camera); const h = doll.hit(ray.ray, (q) => q.y >= clip.lo && q.y <= clip.hi && q.z <= clip.z); return h ? { id: h.part.id, o: { name: PARTS[h.part.id][0] }, box: h.part.plain ? new THREE.Box3(new THREE.Vector3(...h.point), new THREE.Vector3(...h.point)) : h.part.box, kinds: [], house: h } : null; }
    if (!current || cmp || !current.parts.length) return null;
    const pipe = hit(px, py), r = coarse ? 13 : 5;
    for (const [dx, dy] of [[0, 0], [r, 0], [-r, 0], [0, r], [0, -r]]) {
      ndc.set((px + dx) / W * 2 - 1, 1 - (py + dy) / H * 2); ray.setFromCamera(ndc, camera);
      let near = null;
      current.parts.forEach((p) => { if (p.o.shell) return; const h = ray.intersectObjects(p.solidMeshes, false)[0]; if (h && (!near || h.distance < near.d)) near = { d: h.distance, p, z: hitAt.copy(h.point).project(camera).z }; });
      const s = skin && skin.hit(ray.ray);
      if (s && (skin.closed || !near || s.d < near.d) && !(pipe && !skin.closed && pipe.z < hitAt.copy(ray.ray.origin).addScaledVector(ray.ray.direction, s.d).project(camera).z)) return s.id || s.name ? { id: s.id, o: { name: s.name, go: s.go }, box: s.box, kinds: [] } : null;
      if (near) return pipe && pipe.d < 3 && pipe.z < near.z ? (pipe.part ? partOf(pipe.part) : null) : near.p;
      if (pipe && !(dx || dy)) return pipe.part ? partOf(pipe.part) : null;
    }
    ndc.set(px / W * 2 - 1, 1 - py / H * 2); ray.setFromCamera(ndc, camera);
    let best = null;
    current.parts.forEach((p) => { if (p.kinds.length && !p.solidMeshes.length) return; const o = outOf(p); moved.copy(p.box).translate(hitAt.set(o[0], o[1], o[2])); if (!ray.ray.intersectBox(moved, hitAt)) return; moved.getSize(hitAt); const size = hitAt.x * hitAt.y * hitAt.z + (p.o.shell ? 1e6 : 0); if (!best || size < best.size) best = { size, p }; });
    return best && best.p;
  }
  // pick out some parts: the rest turn to glass
  function paintParts() {
    if (!current) return;
    current.parts.forEach((p) => {
      const on = !focused || focused.includes(p.id), strong = !!focused && on, o = outOf(p); p.group.position.set(o[0], o[1], o[2]);
      p.meshes.forEach((m) => {
        const b = m.userData.base, mat = m.material; mat.opacity = on ? b.opacity : b.opacity * (m.isMesh ? 0.07 : 0.2); mat.transparent = on ? b.transparent : true; mat.depthWrite = on ? b.depthWrite : false; mat.needsUpdate = true;
        if (mat.emissive) mat.emissive.setHex(strong ? 0x2c3a0c : 0);
      });
    });
    // the starting names step aside once something has been picked out
    labels.forEach((l) => { if (l.part) l.el.style.display = focused ? "none" : ""; }); paintSkin();
    // the lines follow: a hose or cord that is picked out stays lit, everything else dims
    uniforms.uAlso.value = -1; if (focused) { const k = [...new Set(current.parts.filter((p) => focused.includes(p.id)).flatMap((p) => p.kinds))]; uniforms.uPick.value = k.length ? kidOf(k[0]) : 900; }
    else uniforms.uPick.value = pull > 0.02 ? 900 : -1;
  }
  const local = (e) => { const r = host.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top]; };
  let down = null, hoverQueued = false;
  const pinnedPart = () => { const p = focused && focused.length === 1 && partOf(focused[0]); if (p) showName(p.o.name || p.id, topOf(p), false); return !!p; };
  canvas.addEventListener("pointerdown", (e) => { down = { x: e.clientX, y: e.clientY, t: performance.now() }; });
  canvas.addEventListener("pointerup", (e) => {
    const d = down; down = null;
    if (!d || Math.hypot(e.clientX - d.x, e.clientY - d.y) > 6 || performance.now() - d.t > 600) return;
    const [x, y] = local(e), p = hitPart(x, y), h = hit(x, y);
    if (p && p.house) { pickHouse(p.house.part, p.house.point); return; } if (solo()) { pickHouse(null); return; }
    if (p) { onPart({ id: p.id, name: p.o.name || p.id, go: p.o.go || null }); return; }
    onPipe(h ? { kind: h.kind, at: h.at } : null);
  });
  let lastHover = 0;
  canvas.addEventListener("pointermove", (e) => {
    if (e.pointerType !== "mouse" || e.buttons || hoverQueued || (solo() && performance.now() - lastHover < 70)) return; lastHover = performance.now();
    hoverQueued = true;
    requestAnimationFrame(() => {
      hoverQueued = false; const [x, y] = local(e), p = hitPart(x, y), h = p || solo() ? null : hit(x, y);
      canvas.style.cursor = h || p ? "pointer" : "";
      if (p) showName((p.o.go ? p.o.name + ": open it up" : p.o.name) || p.id, topOf(p), true); else if (h && !solo()) showTag(h.kind, h.at, true); else if (pinnedPart()) return; else if (pinned) showTag(pinned.kind, pinned.at, false); else showTag(null);
    });
  });
  canvas.addEventListener("pointerleave", () => { canvas.style.cursor = ""; if (pinnedPart()) return; if (pinned) showTag(pinned.kind, pinned.at, false); else showTag(null); });
  // the framing detail: the viewer's switch, times how much of it this view wants, less while one colour is picked out
  const frameState = { on: true, k: 1, view: 1 };
  const paintFrame = () => shell.setFrame(frameState.on, frameState.k * frameState.view * (uniforms.uPick.value >= 0 ? 0.5 : 1));
  function place(el, at) {
    v3.set(at[0], lift(at[1], at[2]), at[2]).project(camera);
    const on = v3.z < 1 && v3.x > -1.1 && v3.x < 1.1 && v3.y > -1.1 && v3.y < 1.1 && at[1] >= clip.lo - 0.4 && at[1] <= clip.hi + 0.4 && at[2] <= clip.z + 0.3;
    el.style.opacity = on ? "" : "0"; el.style.pointerEvents = on ? "" : "none";
    if (on) el.style.transform = `translate3d(${((v3.x + 1) / 2 * W).toFixed(1)}px, ${((1 - v3.y) / 2 * H).toFixed(1)}px, 0)`;
  }
  // numbered dots on the drawing, for the checks. Each is named after a finished thing, a part or a label.
  const pinBox = document.createElement("div"); pinBox.className = "mdl-pins"; host.appendChild(pinBox);
  let pins = [], pinsOf = null;
  function anchor(n) {
    if (!current || !n) return null; const s = skin && skin.find(n); if (s) return s; const p = partOf(n); if (p) return middle(p);
    const l = current.labels.find((x) => x.text === n); return l ? l.at : null;
  }
  function aimPins() { pinsOf = current; pins.forEach((p) => { p.at = anchor(p.key); p.el.hidden = !p.at; });
    // two dots on nearly the same spot are moved apart so both can be read
    const gap = current && current.variant.finish ? current.variant.finish.unit * 0.28 : 0.35; pins.forEach((p, i) => { if (!p.at) return; for (let n = 0; n < 4 && pins.slice(0, i).some((q) => q.at && Math.hypot(...q.at.map((v, k) => v - p.at[k])) < gap); n++) p.at = [p.at[0] - gap, p.at[1], p.at[2]]; }); }
  function setPins(list, fn) {
    pinBox.textContent = ""; pinsOf = null; host.classList.toggle("has-pins", !!(list && list.length));
    pins = (list || []).map((d, i) => { const el = document.createElement("button"); el.type = "button"; el.className = "mdl-pin" + (d.cls ? " " + d.cls : ""); el.innerHTML = `<b>${i + 1}</b>`; el.setAttribute("aria-label", `Check ${i + 1}: ${d.name}`); el.addEventListener("click", () => fn(i)); pinBox.appendChild(el); return { el, key: d.key, at: null }; });
  }
  // small dots on the things in the solid house that can be seen from here. Each opens its card
  const dotBox = document.createElement("div"); dotBox.className = "mdl-dots"; host.appendChild(dotBox);
  let dots = [], onHouse = () => {}, dotAt = 0, held = null;
  function pickHouse(p, at) { held = p ? { id: p.id, i: p.i, at: at || p.at } : null; if (held) showName(PARTS[p.id][0], held.at, false); else showTag(null); dotAt = 0; onHouse(held); }
  function paintDots(now) {
    const on = solo() && !tween && !cmp && explode.value < 0.02; dotBox.hidden = !on; if (!on) return;
    if (dots.length !== doll.parts.length) { dotBox.textContent = ""; dots = doll.parts.map((p) => { if (p.o && p.o.dot === false) return { p }; const el = document.createElement("button"); el.type = "button"; el.tabIndex = -1; el.className = "mdl-dot"; el.setAttribute("aria-label", PARTS[p.id][0]); el.addEventListener("click", () => pickHouse(p)); el.addEventListener("pointerenter", (e) => { if (e.pointerType === "mouse") showName(PARTS[p.id][0], p.at, true); }); el.addEventListener("pointerleave", () => { if (held) showName(PARTS[held.id][0], held.at, false); else showTag(null); }); dotBox.appendChild(el); return { p, el, on: false }; }); }
    if (now - dotAt > 160) {
      dotAt = now; const placed = [], gap = coarse ? 34 : 26; let list = dots.filter((d) => d.el);
      list.forEach((d) => { d.on = doll.clear(d.p); if (!d.on) return; v3.set(...d.p.at).project(camera); d.x = (v3.x + 1) / 2 * W; d.y = (1 - v3.y) / 2 * H; d.z = v3.z; });
      list.sort((a, b) => (b.p.id === (held && held.id)) - (a.p.id === (held && held.id)) || (a.z || 0) - (b.z || 0)).forEach((d) => { if (d.on && placed.some((q) => Math.hypot(q.x - d.x, q.y - d.y) < gap || (q.p.id === d.p.id && Math.hypot(q.x - d.x, q.y - d.y) < 190))) d.on = false; if (d.on) placed.push(d); d.el.classList.toggle("is-on", d.on); d.el.classList.toggle("is-held", !!held && d.p.id === held.id); });
    }
    dots.forEach((d) => { if (d.el && d.on) place(d.el, d.p.at); });
  }
  // stand where this thing can be seen
  function showHouse(id) {
    const list = doll.parts.filter((p) => p.id === id); if (!list.length) return false; const aim = new THREE.Vector3(), from = new THREE.Vector3(); let best = null;
    for (const p of list) { const r = p.box.getSize(new THREE.Vector3()).length(), dist = Math.max(5.5, Math.min(19, r * 1.5 + 4.2)) * Math.max(1, fit * 0.8), base = p.side && FACES[p.side] ? { F: 0.35, B: Math.PI - 0.35, R: Math.PI / 2 - 0.35, L: -Math.PI / 2 + 0.35, RF: 0.4, RB: Math.PI - 0.4 }[p.side] : HOME.az;
      for (const [a, el] of [[0, 0.3], [0, 0.55], [0.5, 0.35], [-0.5, 0.35], [-1.25, 0.35], [1.25, 0.35], [1.9, 0.4], [2.6, 0.4], [-2, 0.4], [3.1, 0.4], [0, 0.85], [1.6, 0.85], [3.1, 0.85], [-1.6, 0.85]]) { const e = p.side === "RF" || p.side === "RB" ? Math.max(0.5, el) : el, az = base + a; aim.set(...p.at); from.set(Math.sin(az) * Math.cos(e), Math.sin(e), Math.cos(az) * Math.cos(e)).multiplyScalar(dist).add(aim); if (from.y < (doll.closed ? 0.5 : -1.7)) continue; if (doll.clear(p, from, aim)) { best = { p, az, el: e, dist }; break; } } if (best) break; }
    const b2 = best || { p: list[0], az: HOME.az, el: 0.4, dist: 14 }; flyTo({ target: b2.p.at.slice(), az: b2.az, el: b2.el, dist: b2.dist }, 1300); pickHouse(b2.p); return !!best;
  }
  function setLabels(step) {
    labelBox.textContent = ""; labels = []; marker = null;
    if (!current || (solo() && step == null && !inspect)) return;
    const seen = new Set(), all = inspect ? current.labels.filter((l) => { if (seen.has(l.text)) return false; seen.add(l.text); return true; }) : null;
    (all || current.labels.filter((l) => (step == null ? l.key : l.st === step && l.key !== "only"))).forEach((l) => {
      const link = inspect || step == null;
      const el = document.createElement(link ? "button" : "span"); el.className = "mdl-label" + (link ? " is-link" : "") + (inspect ? " is-inspect" : ""); el.textContent = l.text;
      if (link) { el.type = "button"; el.tabIndex = -1; if (l.go) el.classList.add("is-door"); el.addEventListener("click", () => (inspect && onInspect ? onInspect(l) : onLabel(l))); }
      labelBox.appendChild(el); labels.push({ el, at: l.at, part: l.part });
    });
    if (step != null && current.steps[step] && current.steps[step].at) {
      const el = document.createElement("i"); el.className = "mdl-marker"; labelBox.appendChild(el); marker = { el, at: current.steps[step].at };
    }
  }

  // ---- camera
  const sph = new THREE.Spherical(), off = new THREE.Vector3();
  function pose() { off.subVectors(camera.position, controls.target); sph.setFromVector3(off); return { target: controls.target.toArray(), az: sph.theta, el: Math.PI / 2 - sph.phi, dist: sph.radius }; }
  function apply(p) { controls.target.set(p.target[0], p.target[1], p.target[2]); sph.set(p.dist, Math.PI / 2 - p.el, p.az); off.setFromSpherical(sph); camera.position.copy(controls.target).add(off); camera.lookAt(controls.target); }
  function flyTo(to, ms = 1100) {
    const from = pose(); let daz = to.az - from.az; daz = ((daz + Math.PI) % (Math.PI * 2) + Math.PI * 2) % (Math.PI * 2) - Math.PI;
    const goal = { target: to.target, az: from.az + daz, el: to.el, dist: Math.min(controls.maxDistance, Math.max(controls.minDistance, to.dist)) };
    if (reduce || ms === 0) { apply(goal); tween = null; return; }
    tween = { from, to: goal, t0: performance.now(), ms };
  }
  const homePose = () => {
    const o = own(); if (o) return { ...o.home, dist: o.home.dist * fit };
    const lv = LEVELS.find((l) => l.id === state.level);
    const t = state.apart;
    if (lv && lv.band) return { target: [0, lift(lv.look), 0], az: HOME.az, el: 0.95, dist: 25 * fit };
    if (doll.closed && atHome() && !t) return { target: [0.5, 3.15, 0.3], az: HOME.az, el: 0.175, dist: 25 * Math.max(1, fit * 0.93) };
    return { target: [HOME.target[0], HOME.target[1] + t * GAP * 1.5, HOME.target[2]], az: HOME.az, el: HOME.el + t * 0.05, dist: HOME.dist * fit * (1 + t * 0.42) };
  };
  function focus(step) {
    if (!step || !step.at) { const h = homePose(); flyTo({ ...h, az: pose().az }); return; }
    const p = pose(), d = step.dist || 9, wide = d >= 16;
    flyTo({ target: [step.at[0], lift(step.at[1], step.at[2]), step.at[2]], az: step.az == null ? p.az : step.az, el: step.el == null ? Math.max(0.16, Math.min(0.5, p.el)) : step.el, dist: wide ? d * 1.2 * fit : d * 1.35 * Math.max(1, fit * 0.85) * (H < 420 ? 1.3 : 1) });
  }

  // ---- public actions
  function select(variant, quick) {
    if (current) dispose(current.group);
    try { current = build(variant, uniforms, false); }
    catch (err) { console.error("[model] view failed to build:", variant && variant.id, err); current = build({ id: "empty", steps: [], build() {} }, uniforms, false); host.dispatchEvent(new CustomEvent("mdl:buildfail", { bubbles: true, detail: { id: variant && variant.id } })); }
    current.steps = variant.steps || []; current.variant = variant;
    if (cmp) { dispose(cmp.group); cmp = null; labelBox.hidden = false; }
    scene.add(current.group); focused = null; dressRoom(variant);
    shell.setStrength(variant.shell == null ? 1 : variant.shell); held = null; if (variant.home) doll.setRuns(current.runs); paintOwn(); day();
    uniforms.uPick.value = uniforms.uAlso.value = -1; pinned = null; focused = null; showTag(null); if (!quick) pull = 0; else if (pull) paintParts(); frameState.view = variant.frame == null ? 1 : variant.frame; paintFrame();
    uniforms.uFocus.value = -1; state.step = null; state.glassStep = false; paintGlass();
    if (reduce || quick) { uniforms.uReveal.value = 99; reveal = null; }
    else { uniforms.uReveal.value = 0; reveal = { from: 0, to: current.maxSt + 1, t0: performance.now(), ms: Math.min(3200, 900 + (current.maxSt + 1) * 420), done: 99 }; }
    setLabels(null); if (!quick) focus(null); paintRooms(); paintSkin(); if (!quick) onView(variant.finish || null, !!variant.own, !!variant.machine, variant);
    return { kinds: current.kinds.map((k) => ({ id: k, name: KIND[k].n, say: KIND[k].d || "", color: "#" + KIND[k].c.toString(16).padStart(6, "0") })) };
  }
  function step(i) {
    if (!current) return; if (i != null && solo()) onReach();
    state.step = i; paintRooms();
    if (i == null) { uniforms.uFocus.value = -1; uniforms.uReveal.value = 99; reveal = null; state.glassStep = false; paintGlass(); setLabels(null); focus(null); return; }
    const s = current.steps[i]; if (!s) return;
    const st = s.st == null ? i : s.st;
    uniforms.uFocus.value = st;
    const now = uniforms.uReveal.value > 98 ? st : Math.min(uniforms.uReveal.value, st);
    if (reduce) { uniforms.uReveal.value = st + 1; reveal = null; } else { uniforms.uReveal.value = now; reveal = { from: now, to: st + 1, t0: performance.now(), ms: 1300, done: st + 1 }; }
    state.glassStep = !!s.inside; paintGlass();
    setLabels(i); focus(s);
  }
  // which step a label belongs to: the step that shows a label with the same words, else the step nearest to it
  function stepForLabel(l) {
    if (!current) return -1;
    const stOf = (s, i) => (s.st == null ? i : s.st), same = current.labels.find((x) => !x.key && x.text === l.text);
    if (same) { const i = current.steps.findIndex((s, k) => stOf(s, k) === same.st); if (i >= 0) return i; }
    let best = -1, bd = 1e9;
    current.steps.forEach((s, i) => { if (!s.at || (s.dist || 9) >= 16) return; const d = Math.hypot(s.at[0] - l.at[0], s.at[1] - l.at[1], s.at[2] - l.at[2]); if (d < bd) { bd = d; best = i; } });
    return best;
  }
  function setOverlay(id, on) {
    const had = overlays.get(id);
    if (had) { dispose(had.group); overlays.delete(id); }
    const layer = LAYERS.find((l) => l.id === id);
    if (on && layer) {
      const o = build(layer, overlayUniforms, true); o.group.renderOrder = -1;
      // flat colour panels (the thermal layer) are drawn lighter as a background
      o.group.traverse((m) => { if (m.isMesh && m.material && m.material.opacity === 0.5) m.material.opacity = 0.24; });
      o.group.visible = !own(); scene.add(o.group); overlays.set(id, o);
    }
  }

  function resize() {
    const r = host.getBoundingClientRect(); W = Math.max(1, Math.round(r.width)); H = Math.max(1, Math.round(r.height));
    renderer.setPixelRatio(ratio); renderer.setSize(W, H, false); camera.aspect = W / H; camera.updateProjectionMatrix();
    // keep the whole house in frame on narrow or short stages
    const nf = Math.max(1, 1.18 / camera.aspect) * (H < 420 ? 1.06 : 1);
    if (Math.abs(nf - fit) > 0.01) { const p = pose(); fit = nf; if (!tween) apply({ ...p, dist: Math.min(controls.maxDistance, p.dist) }); }
    uniforms.uScale.value = H * ratio * 0.13; setInset();
  }
  let rt = 0; new ResizeObserver(() => { clearTimeout(rt); rt = setTimeout(resize, 60); }).observe(host);
  resize(); apply(homePose());
  controls.addEventListener("start", () => { tween = null; controls.autoRotate = false; onUser(); });
  new IntersectionObserver((es) => { visible = es[0].isIntersecting; }, { threshold: 0 }).observe(host);
  // a phone can take the graphics context away when the tab is in the background; say so, then carry on when it returns
  canvas.addEventListener("webglcontextlost", (e) => { e.preventDefault(); lost = true; host.classList.add("is-lost"); });
  canvas.addEventListener("webglcontextrestored", () => { lost = false; host.classList.remove("is-lost"); resize(); paintClip(); });
  window.addEventListener("orientationchange", () => setTimeout(resize, 250));
  window.addEventListener("pageshow", (e) => { if (e.persisted) resize(); });
  // keyboard: with the drawing focused, arrows turn and tilt it, plus and minus zoom, Home resets
  canvas.addEventListener("keydown", (e) => {
    const p = pose(), k = e.key; let hit = true;
    if (k === "ArrowLeft") p.az -= 0.14; else if (k === "ArrowRight") p.az += 0.14; else if (k === "ArrowUp") p.el = Math.min(1.3, p.el + 0.08); else if (k === "ArrowDown") p.el = Math.max(-0.3, p.el - 0.08);
    else if (k === "+" || k === "=") p.dist = Math.max(controls.minDistance, p.dist * 0.88); else if (k === "-" || k === "_") p.dist = Math.min(controls.maxDistance, p.dist / 0.88);
    else if (k === "Home") { flyTo(homePose()); e.preventDefault(); e.stopPropagation(); return; } else hit = false;
    if (hit) { tween = null; controls.autoRotate = false; apply(p); e.preventDefault(); e.stopPropagation(); onUser(); }
  });

  // ---- frame loop, with the resolution following the frame rate
  let time = 0, last = performance.now(), acc = 0, count = 0, calm = 0;
  let pace = 0.02, forced = false; // the recent frame time, and a switch for tests
  let paused = false; // a lesson is open over the model
  function tune(raw) {
    if (raw > 0.25) return; // a pause (tab switch), not a slow frame
    acc += raw; count++; if (!still.count) pace += (raw - pace) * 0.1;
    if (count < 45) return;
    const avg = acc / count; acc = 0; count = 0;
    if (avg > 0.03 && ratio > 0.76) { ratio = Math.max(0.75, ratio - 0.25); calm = 0; resize(); }
    else if (avg < 0.0135 && ratio < maxRatio) { if (++calm >= 4) { ratio = Math.min(maxRatio, ratio + 0.25); calm = 0; resize(); } }
    else calm = 0;
  }
  function frame() {
    requestAnimationFrame(frame);
    const now = performance.now(), raw = (now - last) / 1000, dt = Math.min(0.05, raw); last = now;
    if (!visible || document.hidden || lost || paused) return;
    tune(raw);
    time = (time + dt * (reduce ? 0.25 : 1) * speedMul) % 3600; uniforms.uTime.value = time;
    if (reveal) { const t = Math.min(1, (now - reveal.t0) / reveal.ms); uniforms.uReveal.value = reveal.from + (reveal.to - reveal.from) * t; if (t >= 1) { uniforms.uReveal.value = reveal.done; reveal = null; } }
    if (tween) {
      const t = Math.min(1, (now - tween.t0) / tween.ms), k = ease(t), a = tween.from, z = tween.to;
      apply({ target: [a.target[0] + (z.target[0] - a.target[0]) * k, a.target[1] + (z.target[1] - a.target[1]) * k, a.target[2] + (z.target[2] - a.target[2]) * k], az: a.az + (z.az - a.az) * k, el: a.el + (z.el - a.el) * k, dist: a.dist + (z.dist - a.dist) * k });
      if (t >= 1) tween = null;
    } else controls.update();
    if (apartTween) {
      const t = Math.min(1, (now - apartTween.t0) / apartTween.ms); explode.value = apartTween.from + (apartTween.to - apartTween.from) * ease(t);
      if (t >= 1) apartTween = null;
      paintClip(); if (current) current.spinners.forEach((s) => { s.holder.position.y = lift(s.f.at[1], s.f.at[2]); });
    }
    if (current) current.spinners.forEach((s) => { s.g.rotation.y += dt * s.speed * (reduce ? 0.2 : 1); });
    doll.update(camera, controls.target, dt); let busy = false; if (doll.on) { if (doll.dirty) { renderer.shadowMap.needsUpdate = true; busy = true; } if (!skin && look === "doll" && scene0 !== (doll.closed ? "street" : "studio")) { day(); paintRooms(); busy = true; } }
    if (cmp && current) {
      const w = Math.floor(W / 2), a0 = camera.aspect;
      camera.aspect = w / H; camera.updateProjectionMatrix(); renderer.setScissorTest(true);
      [[0, current.group, cmp.group], [w, cmp.group, current.group]].forEach(([x, on, off]) => { on.visible = true; off.visible = false; renderer.setViewport(x, 0, w, H); renderer.setScissor(x, 0, w, H); renderer.render(scene, camera); });
      current.group.visible = true; cmp.group.visible = false; renderer.setScissorTest(false); renderer.setViewport(0, 0, W, H); camera.aspect = a0; camera.updateProjectionMatrix();
    } else if (solo()) still.draw(busy || !!tween || !!apartTween || doll.moving || !!doll.weather, PLAN[scene0] || PLAN.studio, pace < 0.05 || forced); else renderer.render(scene, camera);
    paintDots(now);
    labels.forEach((l) => { const o = l.part && pull ? outOf(partOf(l.part)) : null; place(l.el, o ? [l.at[0] + o[0], l.at[1] + o[1], l.at[2] + o[2]] : l.at); }); if (marker) place(marker.el, marker.at);
    if (!roomBox.hidden) rooms.forEach((l) => place(l.el, l.at));
    if (tag) place(tagEl, tag.at);
    if (pins.length && pinsOf !== current) aimPins(); pins.forEach((p) => { if (p.at) place(p.el, p.at); });
  }
  requestAnimationFrame(frame);

  return {
    select, step, stepForLabel, setOverlay,
    // simulations: build the same view again in place, move the camera, and change a slab while the clock runs
    rebuild() { return current ? select(current.variant, true) : null; },
    look(p) { focus(p); },
    dyn(id, o) {
      const e = current && current.dyn[id]; if (!e) return;
      if (o.h != null) { const h = Math.max(0.001, o.h); e.m.scale.y = h; e.m.position.y = e.d.at[1] + (e.d.o.hang ? -h / 2 : h / 2); }
      if (o.opacity != null) e.m.material.opacity = o.opacity;
      if (o.color != null) e.m.material.color.setHex(o.color);
      e.m.visible = o.show !== false && e.m.material.opacity > 0.002;
    },
    home() { flyTo(homePose()); },
    setPaused(on) { paused = !!on; },
    spin(on) { controls.autoRotate = !!on && !reduce; },
    showLabels(on) { labelBox.hidden = !on; },
    setGlass(on) { state.glassUser = !!on; paintGlass(); },
    setLevel(id) { state.level = id; paintClip(); const h = homePose(); flyTo({ ...h, az: pose().az }); },
    setSlice(t) { state.slice = Math.max(0, Math.min(1, t)); paintClip(); },
    // pull the storeys apart (0 closed, 1 fully open); the camera backs away to keep them all in view
    setApart(t, quick) {
      state.apart = Math.max(0, Math.min(1, t));
      if (reduce || quick) { explode.value = state.apart; apartTween = null; paintClip(); if (current) current.spinners.forEach((s) => { s.holder.position.y = lift(s.f.at[1], s.f.at[2]); }); }
      else apartTween = { from: explode.value, to: state.apart, t0: performance.now(), ms: 700 };
      if (state.step == null) { const h = homePose(); flyTo({ ...h, az: pose().az }, quick ? 0 : 900); }
    },
    onUser(fn) { onUser = fn; }, onLabel(fn) { onLabel = fn; },
    // inspect: every labelled part of the view becomes a button that calls fn(label)
    setInspect(on, fn) { inspect = !!on; onInspect = fn || null; setLabels(state.step); },
    stepLabels(i) { return current ? current.labels.filter((l) => l.st === i).map((l) => l.text) : []; },
    // the same plumbing in another material: supply pex|copper|polyb|kitec|galv, drain abs|castiron
    setPipes(supply, drain) {
      if (supply) pipes.supply = supply; if (drain) pipes.drain = drain;
      if (!current) return null; const st = state.step, v = current.variant, out = select(v); if (st != null) step(st); return out;
    },
    pipes() { return { ...pipes }; },
    // a second house beside the first, built from another type, seen from the same camera (null to close)
    compare(variant) {
      if (cmp) { dispose(cmp.group); cmp = null; }
      if (variant && current) { cmp = build(variant, uniforms, true); cmp.group.visible = false; scene.add(cmp.group); labelBox.hidden = true; uniforms.uReveal.value = 99; reveal = null; }
      else labelBox.hidden = false;
      paintRooms();
    },
    comparing() { return !!cmp; },
    // camera presets
    view(name) {
      const h = homePose(), P = { front: { az: 0, el: 0.22 }, back: { az: Math.PI, el: 0.22 }, left: { az: -Math.PI / 2, el: 0.24 }, right: { az: Math.PI / 2, el: 0.24 }, top: { az: 0.001, el: 1.45 },
        basement: { target: [0, -1.2, 0], dist: 15, el: 0.22 }, attic: { target: [0, 7.3, 0], dist: 15, el: 0.32 } }[name];
      if (P) flyTo({ ...h, az: pose().az, ...P, target: P.target ? [P.target[0], lift(P.target[1], 0), P.target[2]] : h.target });
    },
    setSpeed(m) { speedMul = Math.max(0, Math.min(3, m)); },
    // the look: x-ray lines, the solid dollhouse, or both together
    setLook(v) { look = v; doll.setGlass(v === "both"); paintOwn(); day(); if (held) pickHouse(null); setLabels(state.step); paintRooms(); },
    // the framing detail (studs, joists, trusses, foundation) on or off
    setFrame(on) { frameState.on = !!on; frameState.k = coarse ? 0.8 : 1; paintFrame(); },
    // pick one kind of line out of the view (its id in KIND) and dim the rest; null shows everything again
    // `at` (a point on the pipe that was tapped) pins a name tag there
    // to: light every kind from id up to this one, for things that change on the way, such as refrigerant
    pick(id, at, to) { if (id != null && solo()) onReach(); uniforms.uPick.value = id == null ? -1 : kidOf(id); uniforms.uAlso.value = to ? kidOf(to) : -1; pinned = id != null && at ? { kind: id, at } : null; showTag(pinned && pinned.kind, pinned && pinned.at, false); paintFrame(); },
    onPipe(fn) { onPipe = fn; }, hit,
    // named parts: what a click on one does, picking some out (null shows them all), and pulling them away from each other
    onPart(fn) { onPart = fn; },
    setPins, lookPin(i) { const p = pins[i]; if (pinsOf !== current) aimPins(); if (!p || !p.at) return false; const u = current.variant.finish ? current.variant.finish.unit : 1.6; const o = { at: p.at, dist: skin ? Math.min(15.5, Math.max(5, u * 2.7)) : 11, el: 0.25 };
      if (skin && skin.closed) {
        const ray = new THREE.Raycaster(), to = new THREE.Vector3(...p.at), base = current.variant.finish.cam.az; let best = null; skin.group.updateMatrixWorld(true);
        for (const el of [0.22, 0.42, 0.65, 0.9]) for (const da of [0, 0.3, -0.3, 0.6, -0.6, 0.95, -0.95]) { if (best) break; const d = new THREE.Vector3(Math.sin(base + da) * Math.cos(el), Math.sin(el), Math.cos(base + da) * Math.cos(el)); ray.set(to.clone().addScaledVector(d, o.dist * 1.4), d.clone().negate()); ray.far = o.dist * 1.4 - 0.12 * u; if (!ray.intersectObjects(skin.group.children.filter((m) => m.visible && !(m.material.userData || {}).pad && m.material.opacity > 0.3), false).length) best = { el, az: base + da }; }
        if (best) Object.assign(o, best);
      }
      // something on an outside wall is looked at from outside
      if (!skin && !own()) { const [x, , z] = p.at; if (Math.abs(x) > 4.95 && Math.abs(x) - 5 >= Math.abs(z) - 4) o.az = x > 0 ? 1.25 : -1.25; else if (Math.abs(x) > 4.6 && Math.abs(x) < 4.95) o.az = x > 0 ? -0.7 : 0.7; else if (Math.abs(z) > 3.95) o.az = z > 0 ? 0.3 : Math.PI - 0.3; }
      focus(o); return true; },
    // finished rooms: 0 closed up, 1 open
    onView(fn) { onView = fn; }, onReach(fn) { onReach = fn; }, announce() { if (current) onView(current.variant.finish || null, !!current.variant.own, !!current.variant.machine, current.variant); },
    setFinish(t) { bare = t; paintSkin(); }, setInset,
    lookFinished(on) { const f = current && current.variant.finish; if (!f || !f.cam) return; setInset(); if (on && skin) flyTo(frameSkin(f.cam.az, Math.max(0.16, f.cam.el))); else focus(on ? f.cam : f.open ? f.open() : null); }, hitPart: (x, y) => { const p = hitPart(x, y); return p && p.id; },
    focusParts(ids, o = {}) {
      focused = ids && ids.length ? ids : null; if (focused) onReach(); paintParts(); if (!pinnedPart()) showTag(null);
      if (!focused || o.still) return;
      const box = new THREE.Box3(), list = current.parts.filter((p) => focused.includes(p.id)); if (!list.length) return;
      list.forEach((p) => { const a = outOf(p); moved.copy(p.box).translate(hitAt.set(a[0], a[1], a[2])); box.union(moved); });
      const c = box.getCenter(new THREE.Vector3()), size = box.getSize(new THREE.Vector3()).length(), v = o.view || {};
      focus({ at: [c.x, c.y, c.z], dist: v.dist || Math.max(6.5, Math.min(20, size * 1.9 + 4)), az: v.az, el: v.el });
    },
    pull(t) { pull = Math.max(0, Math.min(1, t)); if (pull) onReach(); paintParts(); pinnedPart(); },
    partAt(id) { const p = partOf(id); if (!p) return null; const m = middle(p); v3.set(m[0], m[1], m[2]).project(camera); return [(v3.x + 1) / 2 * W, (1 - v3.y) / 2 * H]; },
    picked() { return uniforms.uPick.value < 0 ? null : KIDS[uniforms.uPick.value]; },
    setRooms(on) { roomsOn = !!on; paintRooms(); },
    frameCount() { return shell.segments; },
    doll, showHouse, pickHouse, onHouse(fn) { onHouse = fn; }, photo() { if (solo()) { doll.update(camera, controls.target, 9); day(); still.photo(PLAN[scene0]); return true; } return false; }, force(v) { forced = !!v; }, stillDone: () => still.done,
    // how strongly background layers (such as the thermal camera) are drawn
    setOverlayGain(g) { overlayUniforms.uGain.value = Math.max(0.1, Math.min(1, g)); },
    debug: { get runs() { return current && current.runs; }, still, sky, sun, PLAN, day, camera, controls, uniforms, scene, pose, renderer, state, ratio: () => ratio, overlays }
  };
}

function start() {
  const host = document.getElementById("mdlStage"), canvas = document.getElementById("mdlCanvas"), labelBox = document.getElementById("mdlLabels");
  if (!host) return;
  let engine = null;
  try { engine = createEngine(host, canvas, labelBox); } catch (e) { console.error(e); engine = null; }
  document.documentElement.classList.add(engine ? "has-model" : "no-model");
  window.HAUSE_MODEL = { engine, systems: SYSTEMS, guides: GUIDES, hazards: HAZARDS, ui: mountUI({ systems: SYSTEMS, layers: LAYERS, levels: LEVELS, guides: GUIDES, groups: GUIDE_GROUPS, calendar: CALENDAR, hazards: HAZARDS, risks: HAZARD_RISKS, glossary: GLOSSARY, engine, reduce }) };
  window.HAUSE_MODEL.nav = mountNav({ ui: window.HAUSE_MODEL.ui, engine, reduce });
  window.HAUSE_MODEL.studio = mountStudio({ ui: window.HAUSE_MODEL.ui, engine });
  window.HAUSE_MODEL.finish = mountFinish({ engine, studio: window.HAUSE_MODEL.studio, reduce });
  window.HAUSE_MODEL.house = mountHouse({ ui: window.HAUSE_MODEL.ui, engine, finish: window.HAUSE_MODEL.finish, reduce });
  window.HAUSE_MODEL.lessons = mountLessons({ ui: window.HAUSE_MODEL.ui, engine });
}
if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start); else start();
