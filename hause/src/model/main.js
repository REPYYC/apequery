// HAUSE teaching model: an x-ray house whose systems can be switched on one at a time, with the type of equipment
// swappable and a step-by-step tour of how each one works. Bundled to public/assets/model.js (npm run build).
// The page works without WebGL too: the panel text is plain DOM, only the 3D view is skipped.
import * as THREE from "three";
import { OrbitControls } from "three/addons/controls/OrbitControls.js";
import { Solid, Flows, Emit, Panels, KIND } from "./kit.js";
import { createShell } from "./shell.js";
import { SYSTEMS } from "./catalog/index.js";
import { mountUI } from "./ui.js";

const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
const coarse = matchMedia("(pointer: coarse)").matches;
const ease = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
const cssColor = (name, fallback) => { const v = getComputedStyle(document.documentElement).getPropertyValue(name).trim(); return v || fallback; };

function createEngine(host, canvas, labelBox) {
  let renderer;
  try { renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: false, powerPreference: "high-performance" }); } catch (e) { return null; }
  if (!renderer.getContext()) return null;
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, coarse ? 1.75 : 2));
  const scene = new THREE.Scene(), camera = new THREE.PerspectiveCamera(34, 1, 0.1, 200);
  const setBackground = () => { scene.background = new THREE.Color(cssColor("--night", "#0b0c0e")); };
  setBackground(); window.addEventListener("hause:palette", () => requestAnimationFrame(setBackground));
  scene.add(new THREE.HemisphereLight(0xe6eef7, 0x2a3038, 1.9));
  const sun = new THREE.DirectionalLight(0xffffff, 2.2); sun.position.set(6, 12, 9); scene.add(sun);
  const shell = createShell(); scene.add(shell.group);

  const controls = new OrbitControls(camera, canvas);
  controls.enableDamping = true; controls.dampingFactor = 0.09; controls.enablePan = false; controls.rotateSpeed = 0.7; controls.zoomSpeed = 0.7;
  controls.minDistance = 3.5; controls.maxDistance = 46; controls.minPolarAngle = 0.25; controls.maxPolarAngle = Math.PI * 0.62;
  controls.autoRotateSpeed = 0.55;

  const uniforms = { uTime: { value: 0 }, uReveal: { value: 99 }, uFocus: { value: -1 }, uDim: { value: 0.3 }, uScale: { value: 60 } };
  const HOME = { target: [0, 2.7, 0.2], az: 0.62, el: 0.32, dist: 27.5 };
  let W = 1, H = 1, current = null, labels = [], marker = null, tween = null, reveal = null, fit = 1, visible = true, onUser = () => {};

  // ---- one system view, built from a variant's build(b)
  function build(variant) {
    const solid = new Solid(), flows = new Flows(), emit = new Emit(), panels = new Panels(), fans = [], labs = [], kinds = [];
    const note = (k, o) => { if (o && o.legend === false) return; if (!kinds.includes(k)) kinds.push(k); };
    let maxSt = 0; const seen = (st) => { if (st > maxSt) maxSt = st; return st || 0; };
    const b = {
      pipe(kind, pts, o = {}) { note(kind, o); if (o.to) note(o.to, o); flows.pipe(pts, o.r || 0.04, seen(o.st), o.speed == null ? 0.6 : o.speed, KIND[kind].c, o.to ? KIND[o.to].c : null); },
      duct(kind, pts, o = {}) { note(kind, o); if (o.to) note(o.to, o); flows.duct(pts, o.w || 0.4, o.h || 0.24, seen(o.st), o.speed == null ? 0.8 : o.speed, KIND[kind].c, o.to ? KIND[o.to].c : null); },
      wire(kind, pts, o = {}) { note(kind, o); flows.pipe(pts, o.r || 0.018, seen(o.st), o.speed == null ? 1.7 : o.speed, KIND[kind].c, null); },
      emit(kind, o) { note(kind, o); seen(o.st); emit.add({ ...o, color: KIND[kind].c }); },
      box(at, s, color, o) { solid.box(at, s, color, o); },
      cyl(at, r, h, color, o) { solid.cyl(at, r, h, color, o); },
      glow(at, s, color) { solid.box(at, s, color, { glow: true, edge: false }); },
      line(pts, color) { solid.line(pts, color); },
      heat(a, bb, c, d, v, o) { panels.quad(a, bb, c, d, v, o); },
      fan(at, r, axis = "y", speed = 9) { fans.push({ at, r, axis, speed }); },
      label(text, at, st = 0, o = {}) { labs.push({ text, at, st, key: !!o.key }); },
      note
    };
    variant.build(b);
    const group = new THREE.Group();
    group.add(solid.build());
    [flows.build(uniforms), emit.build(uniforms), panels.build()].forEach((m) => m && group.add(m));
    const fanMat = new THREE.MeshBasicMaterial({ color: 0xa9b4c0, transparent: true, opacity: 0.75, side: THREE.DoubleSide, toneMapped: false });
    const spinners = fans.map((f) => {
      const g = new THREE.Group(), blade = new THREE.PlaneGeometry(f.r * 0.9, f.r * 0.34);
      for (let i = 0; i < 3; i++) { const m = new THREE.Mesh(blade, fanMat); m.rotation.x = -Math.PI / 2; const p = new THREE.Group(); m.position.x = f.r * 0.5; p.add(m); p.rotation.y = (i * Math.PI * 2) / 3; g.add(p); }
      const ring = new THREE.LineLoop(new THREE.BufferGeometry().setFromPoints(Array.from({ length: 28 }, (_, i) => new THREE.Vector3(Math.cos((i / 28) * Math.PI * 2) * f.r, 0, Math.sin((i / 28) * Math.PI * 2) * f.r))), new THREE.LineBasicMaterial({ color: 0x8f9aa6, toneMapped: false }));
      g.add(ring);
      const holder = new THREE.Group(); holder.position.set(f.at[0], f.at[1], f.at[2]);
      if (f.axis === "x") holder.rotation.z = Math.PI / 2; if (f.axis === "z") holder.rotation.x = Math.PI / 2;
      holder.add(g); group.add(holder); return { g, speed: f.speed };
    });
    return { group, labels: labs, kinds, maxSt, spinners };
  }
  function dispose(group) { group.traverse((o) => { if (o.geometry) o.geometry.dispose(); if (o.material) o.material.dispose(); }); scene.remove(group); }

  // ---- labels and the step marker are DOM, positioned over the canvas every frame
  const v3 = new THREE.Vector3();
  function place(el, at) {
    v3.set(at[0], at[1], at[2]).project(camera);
    const on = v3.z < 1 && v3.x > -1.1 && v3.x < 1.1 && v3.y > -1.1 && v3.y < 1.1;
    el.style.opacity = on ? "" : "0";
    if (on) el.style.transform = `translate3d(${((v3.x + 1) / 2 * W).toFixed(1)}px, ${((1 - v3.y) / 2 * H).toFixed(1)}px, 0)`;
  }
  function setLabels(step) {
    labelBox.textContent = ""; labels = []; marker = null;
    if (!current) return;
    current.labels.filter((l) => (step == null ? l.key : l.st === step)).forEach((l) => {
      const el = document.createElement("span"); el.className = "mdl-label"; el.textContent = l.text; labelBox.appendChild(el); labels.push({ el, at: l.at });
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
    const goal = { target: to.target, az: from.az + daz, el: to.el, dist: to.dist };
    if (reduce || ms === 0) { apply(goal); tween = null; return; }
    tween = { from, to: goal, t0: performance.now(), ms };
  }
  const homePose = () => ({ target: HOME.target, az: HOME.az, el: HOME.el, dist: HOME.dist * fit });
  function focus(step) {
    if (!step || !step.at) { const h = homePose(); flyTo({ ...h, az: pose().az }); return; }
    const p = pose();
    const d = step.dist || 9, wide = d >= 16;
    flyTo({ target: step.at, az: step.az == null ? p.az : step.az, el: step.el == null ? Math.max(0.16, Math.min(0.5, p.el)) : step.el, dist: Math.min(controls.maxDistance, wide ? d * 1.2 * fit : d * 1.35 * Math.max(1, fit * 0.85) * (H < 420 ? 1.3 : 1)) });
  }

  // ---- public actions
  function select(variant) {
    if (current) dispose(current.group);
    current = build(variant); current.steps = variant.steps || [];
    scene.add(current.group);
    shell.setStrength(variant.shell == null ? 1 : variant.shell);
    uniforms.uFocus.value = -1;
    if (reduce) { uniforms.uReveal.value = 99; reveal = null; }
    else { uniforms.uReveal.value = 0; reveal = { from: 0, to: current.maxSt + 1, t0: performance.now(), ms: Math.min(3200, 900 + (current.maxSt + 1) * 420), done: 99 }; }
    setLabels(null); focus(null);
    return { kinds: current.kinds.map((k) => ({ id: k, name: KIND[k].n, color: "#" + KIND[k].c.toString(16).padStart(6, "0") })) };
  }
  function step(i) {
    if (!current) return;
    if (i == null) { uniforms.uFocus.value = -1; uniforms.uReveal.value = 99; reveal = null; setLabels(null); focus(null); return; }
    const s = current.steps[i]; if (!s) return;
    const st = s.st == null ? i : s.st;
    uniforms.uFocus.value = st;
    const now = uniforms.uReveal.value > 98 ? st : Math.min(uniforms.uReveal.value, st);
    if (reduce) { uniforms.uReveal.value = st + 1; reveal = null; } else { uniforms.uReveal.value = now; reveal = { from: now, to: st + 1, t0: performance.now(), ms: 1300, done: st + 1 }; }
    setLabels(i); focus(s);
  }
  function resize() {
    const r = host.getBoundingClientRect(); W = Math.max(1, Math.round(r.width)); H = Math.max(1, Math.round(r.height));
    renderer.setSize(W, H, false); camera.aspect = W / H; camera.updateProjectionMatrix();
    // keep the whole house in frame on narrow or short stages
    const nf = Math.max(1, 1.18 / camera.aspect) * (H < 420 ? 1.06 : 1);
    if (Math.abs(nf - fit) > 0.01) { const p = pose(); fit = nf; if (!tween) apply({ ...p, dist: Math.min(controls.maxDistance, p.dist) }); }
    uniforms.uScale.value = H * renderer.getPixelRatio() * 0.13;
  }
  let rt = 0; new ResizeObserver(() => { clearTimeout(rt); rt = setTimeout(resize, 60); }).observe(host);
  resize(); apply(homePose());
  controls.addEventListener("start", () => { tween = null; controls.autoRotate = false; onUser(); });
  new IntersectionObserver((es) => { visible = es[0].isIntersecting; }, { threshold: 0 }).observe(host);

  let time = 0, last = performance.now();
  function frame() {
    requestAnimationFrame(frame);
    const now = performance.now(), dt = Math.min(0.05, (now - last) / 1000); last = now;
    if (!visible || document.hidden) return;
    time += dt * (reduce ? 0.25 : 1); uniforms.uTime.value = time;
    if (reveal) { const t = Math.min(1, (now - reveal.t0) / reveal.ms); uniforms.uReveal.value = reveal.from + (reveal.to - reveal.from) * t; if (t >= 1) { uniforms.uReveal.value = reveal.done; reveal = null; } }
    if (tween) {
      const t = Math.min(1, (now - tween.t0) / tween.ms), k = ease(t), a = tween.from, z = tween.to;
      apply({ target: [a.target[0] + (z.target[0] - a.target[0]) * k, a.target[1] + (z.target[1] - a.target[1]) * k, a.target[2] + (z.target[2] - a.target[2]) * k], az: a.az + (z.az - a.az) * k, el: a.el + (z.el - a.el) * k, dist: a.dist + (z.dist - a.dist) * k });
      if (t >= 1) tween = null;
    } else controls.update();
    if (current) current.spinners.forEach((s) => { s.g.rotation.y += dt * s.speed * (reduce ? 0.2 : 1); });
    renderer.render(scene, camera);
    labels.forEach((l) => place(l.el, l.at)); if (marker) place(marker.el, marker.at);
  }
  requestAnimationFrame(frame);

  return {
    select, step,
    home() { flyTo(homePose()); },
    spin(on) { controls.autoRotate = !!on && !reduce; },
    showLabels(on) { labelBox.hidden = !on; },
    onUser(fn) { onUser = fn; },
    debug: { camera, controls, uniforms, scene, pose, renderer }
  };
}

function start() {
  const host = document.getElementById("mdlStage"), canvas = document.getElementById("mdlCanvas"), labelBox = document.getElementById("mdlLabels");
  if (!host) return;
  let engine = null;
  try { engine = createEngine(host, canvas, labelBox); } catch (e) { console.error(e); engine = null; }
  document.documentElement.classList.add(engine ? "has-model" : "no-model");
  window.HAUSE_MODEL = { engine, systems: SYSTEMS, ui: mountUI({ systems: SYSTEMS, engine, reduce }) };
}
if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start); else start();
