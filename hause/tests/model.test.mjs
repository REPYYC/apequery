// Every view in the house model is built here against a recording stand-in for the drawing kit, so a bad
// coordinate, an unknown flow kind or a label pointing past the last step fails the build instead of the page.
import test from "node:test";
import assert from "node:assert/strict";
import { SYSTEMS } from "../src/model/catalog/index.js";
import { TOUR, TOUR_NEXT } from "../src/model/tour-stops.js";
import { GUIDES } from "../src/model/catalog/guides.js";
import { existsSync, readFileSync } from "node:fs";
import { KIND } from "../src/model/kit.js";
import { createShell, X0, X1, Z0, Z1, YB, YR } from "../src/model/shell.js";

const isPt = (p) => Array.isArray(p) && p.length === 3 && p.every((n) => typeof n === "number" && Number.isFinite(n));
const near = (p) => Math.abs(p[0]) < 40 && Math.abs(p[2]) < 40 && p[1] > -12 && p[1] < 30;

function record(v) {
  const calls = [], bad = [], parts = new Map();
  const pt = (what, p) => { if (!isPt(p)) bad.push(`${what}: not a point ${JSON.stringify(p)}`); else if (!near(p)) bad.push(`${what}: far from the house ${JSON.stringify(p)}`); };
  const kind = (what, k) => { if (!KIND[k]) bad.push(`${what}: unknown kind ${k}`); };
  const st = (what, o) => { const s = o && typeof o.st === "number" ? o.st : 0; if (s < 0 || s >= Math.max(1, v.steps.length)) bad.push(`${what}: stage ${s} is past the last step`); };
  const b = new Proxy({}, {
    get(_, name) {
      return (...a) => {
        calls.push(name);
        if (name === "part") { if (parts.has(a[0])) bad.push("part drawn twice: " + a[0]); parts.set(a[0], a[2] || {}); if (typeof a[1] !== "function") bad.push("part: nothing to draw"); else a[1](); return {}; }
        if (name === "pipe" || name === "duct" || name === "wire") { kind(name, a[0]); if (!Array.isArray(a[1]) || a[1].length < 2) bad.push(`${name}: needs two points or more`); else a[1].forEach((p) => pt(name, p)); st(name, a[2]); }
        else if (name === "emit") { kind(name, a[0]); pt(name, a[1].at); if (a[1].dir) { if (!isPt(a[1].dir)) bad.push("emit: bad dir"); } st(name, a[1]); }
        else if (name === "box" || name === "glow") { pt(name, a[0]); if (!isPt(a[1]) || a[1].some((n) => n <= 0)) bad.push(`${name}: bad size ${JSON.stringify(a[1])}`); }
        else if (name === "cyl") { pt(name, a[0]); const r2 = a[4] && a[4].r2; if (!(a[1] >= 0) || !(a[1] > 0 || r2 > 0) || !(a[2] > 0)) bad.push("cyl: bad radius or height"); }
        else if (name === "line") { if (!Array.isArray(a[0]) || a[0].length < 2) bad.push("line: needs two points"); else a[0].forEach((p) => pt(name, p)); }
        else if (name === "heat") a.slice(0, 4).forEach((p) => pt(name, p));
        else if (name === "label") { if (typeof a[0] !== "string" || !a[0].trim()) bad.push("label: empty text"); pt("label " + a[0], a[1]); if (typeof a[2] !== "number" || a[2] < 0 || a[2] >= Math.max(1, v.steps.length)) bad.push(`label ${a[0]}: step ${a[2]} does not exist`); }
        else if (name === "fan") pt(name, a[0]);
        return {};
      };
    }
  });
  return { b, calls, bad, parts };
}

const views = SYSTEMS.flatMap((s) => s.variants.map((v) => ({ s, v })));

test("every system and view has a unique id", () => {
  const ids = SYSTEMS.map((s) => s.id); assert.equal(new Set(ids).size, ids.length);
  for (const s of SYSTEMS) { const vs = s.variants.map((v) => v.id); assert.equal(new Set(vs).size, vs.length, s.id); }
});

test("every view has a name, a blurb, facts and steps with a camera", () => {
  for (const { s, v } of views) {
    const id = `${s.id}--${v.id}`;
    assert.ok(v.name && v.blurb, id + " name and blurb");
    assert.ok(Array.isArray(v.steps) && v.steps.length >= 3, id + " steps");
    for (const [i, k] of v.steps.entries()) {
      assert.ok(k.t && k.d, `${id} step ${i} text`);
      if (k.at) { assert.ok(isPt(k.at) && near(k.at), `${id} step ${i} camera target`); assert.ok(k.dist == null || (k.dist > 1 && k.dist < 60), `${id} step ${i} distance`); assert.ok(k.el == null || (k.el > -0.6 && k.el < 1.56), `${id} step ${i} tilt`); }
    }
    if (v.facts) for (const f of v.facts) assert.ok(Array.isArray(f) && f.length === 2 && f[0] && f[1], id + " fact");
  }
});

test("every view builds with finite coordinates, known flow kinds and labels on real steps", () => {
  const problems = []; const seen = new Set();
  for (const { s, v } of views) {
    const { b, calls, bad } = record(v);
    try { v.build(b); } catch (e) { problems.push(`${s.id}--${v.id}: build threw ${e.message}`); continue; }
    if (!calls.length) problems.push(`${s.id}--${v.id}: draws nothing`);
    bad.forEach((m) => { const k = `${s.id}--${v.id}: ${m}`; if (!seen.has(k)) { seen.add(k); problems.push(k); } });
  }
  assert.deepEqual(problems.slice(0, 25), []);
});

test("views in a system that is compared side by side share its fact labels", () => {
  for (const s of SYSTEMS) {
    if (!s.compare) continue;
    for (const v of s.variants) { const have = (v.facts || []).map((f) => f[0]); for (const k of s.compare) assert.ok(have.includes(k), `${s.id}--${v.id} is missing the fact ${k}`); }
  }
});

test("the house shell draws an outline and a framing set, all inside the lot", () => {
  const sh = createShell();
  assert.ok(sh.segments.outline > 200, "outline segments"); assert.ok(sh.segments.framing > 400, "framing segments");
  for (const part of [sh.lines, sh.frame]) {
    const p = part.geometry.getAttribute("position"), lv = part.geometry.getAttribute("aLv");
    assert.equal(p.count, lv.count);
    for (let i = 0; i < p.count; i++) { assert.ok(Number.isFinite(p.getX(i) + p.getY(i) + p.getZ(i))); assert.ok(p.getY(i) >= YB - 0.3 && p.getY(i) <= YR + 0.01); assert.ok([0, 1, 2, 3].includes(Math.round(lv.getX(i)))); }
  }
  assert.ok(X1 > X0 && Z1 > Z0);
  sh.setFrame(false); assert.equal(sh.frame.visible, false); sh.setFrame(true, 0.8); assert.equal(sh.frame.visible, true);
});

test("overview door labels point at distinct cutaways", () => {
  const doors = [];
  const b = new Proxy({}, { get: (_, method) => (...args) => {
    if (method === "label" && args[3]?.key) doors.push(args[3].go);
    return {};
  } });
  SYSTEMS[0].variants[0].build(b);
  assert.deepEqual(doors, ["bathroom", "kitchen", "furnace", "panel"]);
  for (const id of doors) assert.ok(SYSTEMS.some(s => s.id === id && s.variants.length), id);
});

// the colour key doubles as a filter, and says one plain sentence about the colour that is picked
test("every colour in the whole-house view has a plain sentence to go with it", () => {
  const seen = new Set(), b = new Proxy({}, { get: (_, name) => (...a) => { if (name === "pipe" || name === "duct" || name === "wire" || name === "emit") { seen.add(a[0]); if (a[1] && a[1].to) seen.add(a[1].to); if (a[2] && a[2].to) seen.add(a[2].to); } return {}; } });
  SYSTEMS[0].variants[0].build(b);
  assert.ok(seen.size >= 6, "the whole-house view should carry several kinds");
  for (const k of seen) assert.ok(KIND[k] && KIND[k].d, `kind ${k} has no description`);
  for (const [k, v] of Object.entries(KIND)) if (v.d) { assert.ok(/[.]$/.test(v.d), `${k}: description should end with a period`); assert.ok(!/["!]/.test(v.d) && !v.d.includes("—"), `${k}: plain punctuation only`); }
});

test("every simulation runs, ends well with every protection and badly without", () => {
  const sims = views.filter(({ v }) => v.sim);
  assert.ok(sims.length >= 3, "three simulations");
  for (const { v } of sims) {
    const s = v.sim, base = Object.fromEntries(s.levers.map((l) => [l.id, l.def]));
    for (const l of s.levers) assert.ok(l.opts.some((o) => o[0] === l.def), `${v.id}: ${l.id} default is one of its options`);
    const worst = s.run(base), best = s.run({ ...base, ...s.best });
    assert.equal(best.out.tone, "ok", `${v.id}: every protection ends well`);
    assert.notEqual(worst.out.tone, "ok", `${v.id}: the default set-up goes wrong`);
    // every combination of switches gives finite readouts, events in order and an outcome
    const combos = s.levers.reduce((acc, l) => acc.flatMap((c) => l.opts.map((o) => ({ ...c, [l.id]: o[0] }))), [{}]);
    for (const c of combos) {
      const r = s.run(c);
      assert.ok(r.frames.length > 50 && r.out.title && r.out.text, `${v.id}: a full run`);
      for (const f of r.frames) for (const g of s.gauges) { assert.ok(Number.isFinite(f.v[g.id]), `${v.id}: ${g.id} is a number`); assert.ok(typeof g.fmt(f.v[g.id], f) === "string"); }
      for (const [k, e] of r.events.entries()) { assert.ok(e.i >= 0 && e.i < r.frames.length && e.text); if (k) assert.ok(e.i >= r.events[k - 1].i, `${v.id}: events in order`); assert.ok(!/["!]|—/.test(e.text), `${v.id}: plain punctuation`); }
      assert.ok(typeof s.clock(r.frames[r.frames.length - 1].t) === "string");
    }
  }
});

test("every stop of the first-visit tour opens a real view, in short plain sentences", () => {
  TOUR.forEach((s) => {
    const sys = SYSTEMS.find((x) => x.id === s.sys), v = sys && sys.variants.find((x) => x.id === s.v);
    assert.ok(v, `${s.t}: no view ${s.sys} ${s.v}`);
    if (s.step) assert.ok(v.steps.some((x) => x.t === s.step), `${s.t}: no step ${s.step}`);
    if (s.act === "run") assert.ok(v.sim, `${s.t}: nothing to run`);
    if (s.img) { assert.ok(s.alt, `${s.t}: picture without a description`); assert.ok(existsSync(new URL("../public/" + s.img, import.meta.url)), `${s.t}: missing ${s.img}`); }
    for (const text of [s.t, s.d, s.ask, s.did, s.home].filter(Boolean)) {
      assert.doesNotMatch(text, /[!"\u2014]/, text);
      text.split(/[.?]\s/).forEach((x) => assert.ok(x.split(/\s+/).length <= 24, `long sentence: ${x}`));
    }
  });
  TOUR_NEXT.forEach((n) => { if (n.go) assert.ok(GUIDES.some((g) => "guide-" + g.id === n.go), `${n.t}: no ${n.go}`); });
});

test("a view that draws its own building says where the camera starts", () => {
  const mine = views.filter(({ v }) => v.own);
  assert.ok(mine.length >= 9);
  for (const { s, v } of mine) { const h = v.own.home; assert.ok(h && isPt(h.target) && near(h.target) && h.dist > 5 && h.dist <= 46 && Number.isFinite(h.az) && Number.isFinite(h.el), `${s.id}--${v.id}`); }
});

test("a machine taken apart: every part is drawn, and every link in the panel leads to one", () => {
  for (const s of SYSTEMS) for (const v of s.variants) {
    const m = v.machine; if (!m) continue;
    const known = (where, id) => assert.ok(m.parts[id], `${v.id}: ${where} points at ${id}, which is not a part`);
    for (const p of m.phases) { p.on.forEach((id) => known("phase " + p.id, id)); assert.ok(p.min[1] > p.min[0]); }
    for (const h of m.hooks) { h.chain.forEach((c) => known("hook-up " + h.id, c[0])); assert.ok(m.cam[h.id], `${h.id} has a camera`); }
    for (const l of m.setups) l.opts.forEach((o) => o.focus.forEach((id) => known("set-up " + o.id, id)));
    for (const f of m.faults) f.c.forEach((c) => { known("problem " + f.t, c[0]); assert.ok(["you", "pro"].includes(c[2])); });
    for (const k of ["title", "note", "hookLead", "faultNote", "big"]) assert.ok(m[k], `${v.id} has no ${k}`);
    for (const p of m.phases) for (const g of m.gauges) assert.equal(typeof p[g[1]], "number", `${v.id} ${p.id} ${g[0]}`);
    const groups = new Set(m.groups.map((g) => g[0]));
    for (const [id, p] of Object.entries(m.parts)) { assert.ok(groups.has(p.g), id); for (const k of ["name", "what", "how", "fails", "check", "who"]) assert.ok(p[k], `${id} has no ${k}`); }
    // draw every stage, every tab and every set-up
    const before = JSON.stringify(m.state), drawn = new Set();
    const go = (what) => { const r = record(v); v.build(r.b); assert.deepEqual(r.bad, [], what); r.parts.forEach((o, id) => { if (o.go) return; known("the drawing", id); drawn.add(id); }); return r; };
    m.phases.forEach((_, i) => { m.state.tab = "run"; m.state.phase = i; go("phase " + i); });
    for (const t of ["parts", "hook", "setups", "faults"]) { m.state.tab = t; go(t); }
    for (const l of m.setups) for (const o of l.opts) { m.state.setup[l.id] = o.id; const r = go(o.id); o.focus.forEach((id) => assert.ok(r.parts.has(id), `${o.id} does not draw ${id}`)); m.state.setup[l.id] = l.opts[0].id; }
    for (const [tab, x, ids] of [...m.hooks.map((h) => ["hook", h, h.chain.map((c) => c[0])]), ...m.faults.flatMap((f) => f.c.map((c) => ["faults", { t: f.t, set: { ...f.set, ...c[3] } }, [c[0]]]))]) { m.state.tab = tab; m.setups.forEach((l) => { m.state.setup[l.id] = l.opts[0].id; }); for (const [k, o] of Object.entries(x.set || {})) { assert.ok(m.setups.find((l) => l.id === k).opts.some((q) => q.id === o), `${v.id}: ${k} ${o}`); m.state.setup[k] = o; } const r = go(x.t || x.name); ids.forEach((id) => assert.ok(r.parts.has(id), `${v.id}, ${x.t || x.name}: ${id} is not in the drawing`)); }
    Object.assign(m.state, JSON.parse(before));
    assert.deepEqual(Object.keys(m.parts).filter((id) => !drawn.has(id)), [], "parts that are never drawn");
  }
});

test("a click on an object in a room opens a view that exists", () => {
  const all = new Set(SYSTEMS.flatMap((s) => [s.id, ...s.variants.map((v) => s.id + "--" + v.id)])); let n = 0;
  for (const s of SYSTEMS) for (const v of s.variants) { const r = record(v); v.build(r.b); r.parts.forEach((o) => { if (o.go) { n++; assert.ok(all.has(o.go), `${v.id}: ${o.go}`); } }); }
  assert.ok(n >= 5);
});

test("a finished room is drawn from real materials, in layers, and its pieces lead somewhere", async () => {
  const all = new Set(SYSTEMS.flatMap((s) => [s.id, ...s.variants.map((v) => s.id + "--" + v.id)]));
  const skin = readFileSync(new URL("../src/model/skin.js", import.meta.url), "utf8"), mats = new Set([...skin.slice(skin.indexOf("const MATS"), skin.indexOf("export const MATERIALS")).matchAll(/([a-z]+): \[/g)].map((m) => m[1]));
  let rooms = 0;
  for (const s of SYSTEMS) for (const v of s.variants) {
    if (!v.finish) continue; rooms++; assert.equal(v.finish.stops.length, 4);
    const run = (what) => {
      const used = new Set(), fine = (a) => Array.isArray(a) && a.length === 3 && a.every(Number.isFinite);
      const add = (layer, at, mat, o = {}) => { used.add(layer); assert.ok(fine(at), `${v.id} ${what}: bad point`); assert.ok(mats.has(mat), `${v.id} ${what}: no material ${mat}`); if (o.part) assert.ok(v.machine.parts[o.part], `${v.id}: ${o.part} is not a part`); if (o.go) assert.ok(all.has(o.go), o.go); };
      v.finish.build({ box: (l, at, size, m, o) => { add(l, at, m, o); assert.ok(fine(size) && size.every((n) => n > 0), `${v.id} ${what}: bad size ${size} ${JSON.stringify(o)}`); }, cyl: (l, at, r, h, m, o) => { add(l, at, m, o); assert.ok(r > 0 && h > 0); }, ring: (l, at, r, t, m, o) => add(l, at, m, o), emit: (k) => assert.ok(KIND[k]) });
      assert.deepEqual([...used].sort(), [1, 2, 3], `${v.id} ${what}: layers`);
    };
    run("as it opens"); const m = v.machine; if (!m) continue; const before = JSON.stringify(m.state);
    m.phases.forEach((_, i) => { m.state.tab = "run"; m.state.phase = i; run("phase " + i); });
    for (const l of m.setups) for (const o of l.opts) { m.state.tab = "setups"; m.state.setup[l.id] = o.id; run(o.id); m.state.setup[l.id] = l.opts[0].id; } Object.assign(m.state, JSON.parse(before));
  }
  assert.ok(rooms >= 10);
});
