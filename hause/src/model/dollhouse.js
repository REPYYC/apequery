// The solid house, in the same place and to the same size as the x-ray. Closed, it stands on its street in the afternoon.
// With the front off, the walls, the roof slope and the ground that face the camera are taken away, and what is left
// shows how it is built: the layers of the wall and the roof, the framing, the ducts and pipes, and every machine. The
// roof and the siding can be swapped between common materials, and hail or rain can fall on them.
import * as THREE from "three";
import { X0, X1, Z0, Z1, YB, Y1, Y2, Y3, YR, WINDOWS } from "./shell.js";
import { explode, lift, GAP } from "./kit.js";
import { furnish } from "./furnish.js";
import { createBuilder, FACES } from "./house-build.js";
import { lot, wallThings, roofThings, windowUnit, DOORS, SLOPE } from "./house-yard.js";
import { MATS, material, applySurface, leafMaterial, glassMaterial, shade, skyDome, rnd, ready } from "./house-tex.js";
import { PARTS } from "./house-parts.js";

export const ROOFS = [
  { id: "asphalt", name: "Asphalt shingles", what: "The most common roof in Canada: a fibreglass mat coated in asphalt and mineral granules, nailed in overlapping courses over an underlayment.", hail: "Hail bruises the mat and knocks granules off, and the damage shows up as leaks later. Impact-rated (Class 4) shingles resist it better.", watch: "Curling or cupped shingles, bald spots, granules collecting in the eavestroughs, tabs lifted by wind." },
  { id: "metal", name: "Standing-seam metal", what: "Long steel panels joined by raised, locked seams, with the fasteners hidden. It sheds snow and rain quickly.", hail: "Large hail can dent it, usually without causing a leak. Some panels carry an impact rating; ask for it.", watch: "Sealant at chimneys, vents and other penetrations; loose screws on panels with exposed fasteners." },
  { id: "tile", name: "Concrete or clay tile", what: "Heavy interlocking tiles hung on battens. The roof framing has to be designed for the weight.", hail: "The tiles are tough, but large hail and foot traffic can crack single tiles, which then let water reach the underlayment.", watch: "Cracked or slipped tiles, and the flashings at walls and valleys." },
  { id: "shake", name: "Cedar shakes", what: "Split cedar laid in overlapping courses. It needs air moving under and around it to dry out between storms.", hail: "Hail can split shakes, especially as they age and dry out.", watch: "Splits, cupping, moss, and rot along the eaves. Untreated wood burns, which matters where wildfire is a risk." },
  { id: "flat", name: "Low-slope membrane", what: "Garages, additions and many infill houses have nearly flat roofs covered with one continuous membrane: torch-on modified bitumen, EPDM rubber or TPO.", hail: "Hail can puncture or bruise a membrane, especially where it is old or poorly supported.", watch: "Water ponding for days after rain, blisters, open seams, and blocked drains or scuppers." }
];
export const SIDINGS = [
  { id: "vinyl", name: "Vinyl", what: "Interlocking plastic panels hung loosely so they can move as the temperature changes. The house wrap behind them does the real waterproofing.", hail: "Hail cracks and punches holes in vinyl, most easily in deep cold when it is brittle.", watch: "Cracks, holes, loose or buckled panels, and gaps at corners and around windows." },
  { id: "fibre", name: "Fibre cement", what: "Boards made of cement, sand and wood fibre, painted. They resist fire, rot and insects.", hail: "Holds up well to hail; large stones can chip edges and paint.", watch: "Paint, and the caulking at butt joints and around windows." },
  { id: "stucco", name: "Stucco", what: "Cement plaster over wire lath and a water-resistive barrier, often over foam on newer houses.", hail: "Hail can chip or crack it, and cracks let water in behind.", watch: "Cracks, stains below windows, and missing flashing or sealant. Water trapped behind stucco can rot the sheathing out of sight." },
  { id: "brick", name: "Brick veneer", what: "One layer of brick standing in front of the wall, with an air gap behind it. Water soaks through brick, runs down the gap and drains out of small weep holes at the bottom.", hail: "Very hail resistant.", watch: "Weep holes kept open, mortar joints, and soil or mulch kept below them." },
  { id: "wood", name: "Wood", what: "Cedar or engineered wood boards, as lap siding or board and batten. Warm-looking and easy to repair one board at a time.", hail: "Hail dents soft wood and chips paint.", watch: "Paint or stain, and a gap between the siding and the soil so it can dry." },
  { id: "metal", name: "Metal", what: "Steel or aluminum panels. They do not burn and last a long time.", hail: "Large hail dents metal siding; the dents are cosmetic unless the coating cracks.", watch: "Dents, scratched coating and fasteners." }
];

const SIDE_TEX = { vinyl: "vinyl", fibre: "fibre", stucco: "stucco", brick: "brick", wood: "wood", metal: "metalside" };
const SIDE_SIZE = { vinyl: 1.2, fibre: 1.26, stucco: 1.6, brick: 1.2, wood: 1.28, metal: 1.6 }, ROOF_SIZE = { asphalt: 1.6, metal: 1.8, tile: 1.7, shake: 1.5, flat: 2.4 };
const HALF = { F: 5.08, B: 5.08, L: 4.08, R: 4.08 }, MID = Y2 - 0.07, LOW = Y1 - 0.3;
// what each kind of line in the x-ray is when you can touch it: [material, name]
const REAL = { supply: ["duct", "ducts"], cool: ["duct", "ducts"], ret: ["galv", "returnduct"], cold: ["pexc", "coldpipe"], hot: ["pexh", "hotpipe"], drain: ["abs", "drainpipe"], vent: ["abs", "drainpipe"], gas: ["gas", "gaspipe"], wire: ["cable", "wiring"], flue: ["galv", "flue"], pvc: ["pvc", "flue"], ground: ["copper", "wiring"] };
// which thing a plain surface belongs to, when nothing named is there
const PLAIN = { siding: "siding", roof: "shingles", ridge: "ridgevent", parge: "foundation", glass: "window", floor: "floor", blown: "attic", leaf: "tree", grass: null };

function structure(B) {
  // windows and doors, sorted by wall and storey, in the coordinates of that wall
  const face = ([p, at]) => (p === "z" ? (at > 0 ? "F" : "B") : at > 0 ? "R" : "L"), flip = { F: 1, B: -1, R: -1, L: 1 };
  const wins = WINDOWS.map((w) => ({ f: face(w), u: w[2] * flip[face(w)], y: w[3], hw: w[4], hh: w[5] })), rect = (a, b, c, d) => [[a, c], [b, c], [b, d], [a, d]];
  for (const f of ["F", "B", "L", "R"]) {
    const W = HALF[f], mine = wins.filter((w) => w.f === f);
    B.on("w" + f, f, () => {
      for (const [lv, y0, y1] of [[1, LOW, MID], [2, MID, Y3]]) B.lift(lv, () => {
        const holes = mine.filter((w) => w.y > y0 && w.y < y1).map((w) => rect(w.u - w.hw, w.u + w.hw, w.y - w.hh, w.y + w.hh)); if (lv === 1 && DOORS[f]) holes.push(rect(...DOORS[f]));
        B.sheet("siding", rect(-W, W, y0, y1), 0.08, { holes }); B.sheet("plaster", rect(-W + 0.16, W - 0.16, y0, y1), -0.08, { holes, back: true });
        // the cut ends of the wall show what it is made of
        for (const s of [-1, 1]) for (const [k, a, b] of [["siding", 0.066, 0.08], ["osb", 0.046, 0.066], ["insul", -0.062, 0.046], ["plaster", -0.08, -0.062]]) { const e = s * (W - 0.002); B.b(k, Math.min(e, e - s * 0.02), y0, a, Math.max(e, e - s * 0.02), y1, b); }
      });
      B.lift(1, () => { B.b("trim", -W, LOW - 0.02, 0.07, W, LOW + 0.06, 0.1); for (const s of [-1, 1]) B.b("trim", s * (W + 0.012) - (s > 0 ? 0.11 : 0), LOW, 0.07, s * (W + 0.012) + (s > 0 ? 0 : 0.11), MID, 0.095); }); B.lift(2, () => { B.b("trim", -W, MID - 0.07, 0.07, W, MID + 0.07, 0.1); for (const s of [-1, 1]) B.b("trim", s * (W + 0.012) - (s > 0 ? 0.11 : 0), MID, 0.07, s * (W + 0.012) + (s > 0 ? 0 : 0.11), Y3 - 0.05, 0.095); });
      // foundation, with its openings
      B.lift(0, () => B.slab("parge", rect(-W - 0.02, W + 0.02, YB - 0.1, LOW), -0.1, 0.1, { holes: mine.filter((w) => w.y < LOW).map((w) => rect(w.u - w.hw, w.u + w.hw, w.y - w.hh, w.y + w.hh)) }));
      mine.forEach((w) => windowUnit(B, w.u, w.y, w.hw, w.hh, w.y < LOW));
      if (f === "L" || f === "R") B.lift(3, () => { B.sheet("siding", [[-4.08, Y3], [4.08, Y3], [0, YR - 0.02]], 0.08); B.sheet("osb", [[-4.08, Y3], [4.08, Y3], [0, YR - 0.02]], 0.03, { back: true }); B.b("trim", -0.26, 7.35, 0.08, 0.26, 7.95, 0.11, 0.006); for (let i = 0; i < 8; i++) B.b("grey", -0.2, 7.42 + i * 0.06, 0.1, 0.2, 7.445 + i * 0.06, 0.125); });
    });
  }
  // plain surfaces get one dot each, where there is room for it
  B.on("wR", "R", () => { B.mark("siding", 0.9, 4.6, 0.08, 1.1, 4.8, 0.1); B.mark("foundation", -2.1, 0.08, 0.1, -1.9, 0.24, 0.12); }); B.on("wF", "F", () => B.mark("siding", -3.3, 3.35, 0.08, -3.1, 3.55, 0.1)); B.on("wL", "L", () => B.mark("foundation", 2.9, 0.08, 0.1, 3.1, 0.24, 0.12));
  B.on("rF", "RF", () => B.mark("shingles", -3.3, -2.9, 0.05, -3.1, -2.7, 0.07)); B.on("rB", "RB", () => B.mark("shingles", -3.4, -3.3, 0.05, -3.2, -3.1, 0.07)); B.on("in", null, () => { B.mark("floor", -1.1, Y1, 3.0, -0.95, Y1 + 0.03, 3.15); B.mark("floor", 1.9, Y1, 0.2, 2.1, Y1 + 0.03, 0.4); });
  // the corner where the wall comes off in layers, from the siding in to the studs, and what is buried beside the wall
  for (const f of ["F", "B"]) B.on("peel" + f, f, () => {
    const x0 = -5.08, P = B.part;
    for (const [lv, y0, y1] of [[1, LOW, MID], [2, MID, Y3]]) B.lift(lv, () => P("layers", () => {
      B.b("siding", x0, y0, 0.066, -4.84, y1, 0.082); B.b("wrap", x0, y0, 0.06, -4.58, y1, 0.066); B.b("osb", x0, y0, 0.045, -4.32, y1, 0.06); B.b("plaster", x0, y0, -0.08, -3.95, y1, -0.066); B.b("wrap", x0, y0, -0.066, -3.97, y1, -0.062);
      for (const u of [x0 + 0.02, -4.66, -4.26, -3.99]) B.b("stud", u, y0, -0.062, u + 0.038, y1, 0.045); for (const y of [y0, y1 - 0.076]) B.b("stud", x0, y, -0.062, -3.952, y + 0.038, 0.045); for (const [a, b] of [[-5.02, -4.66], [-4.62, -4.26], [-4.22, -3.99]]) B.b("insul", a, y0 + 0.04, -0.055, b, y1 - 0.08, 0.036, 0.03);
    }, { dot: lv === 1 }));
    B.lift(0, () => { P("foundation", () => { B.b("parge", x0 - 0.02, YB - 0.1, -0.1, -3.95, LOW, 0.1); B.b("felt", x0 - 0.02, YB - 0.1, 0.1, -4.2, -0.03, 0.106); B.b("conc", x0 - 0.15, YB - 0.32, -0.25, -3.95, YB - 0.1, 0.25); }); B.b("gravel", x0 - 0.02, YB - 0.3, 0.25, -3.95, YB + 0.1, 0.6, 0.06); B.c("blackf", -4.5, YB - 0.08, 0.42, 0.055, 1.2, { axis: "x" }); B.b("stud", x0, LOW - 0.02, -0.06, -3.95, LOW, 0.06); });
  });
  for (const f of ["RF", "RB"]) B.on("peel" + f, f, () => B.lift(3, () => B.part("deckwood", () => { const v = -SLOPE; B.b("roof", -5.6, v, 0.03, -4.95, 0, 0.05); B.b("felt", -5.6, v, 0.024, -4.35, 0, 0.03); B.b("ice", -5.6, v, 0.026, -3.95, v + 1.1, 0.032); B.b("ply", -5.6, v, 0.0, -3.45, 0, 0.024); B.b("trim", -5.6, v - 0.02, -0.16, -3.45, v, 0.02); })));

  // floors: boards over a panel over joists, with a hole for the stairs
  const flat = (g) => { g.rotateX(-Math.PI / 2); };
  B.on("in", null, () => {
    for (const [y, a, b] of [[Y1, 0.45, 2.9], [Y2, 1.12, 3.5]]) { const o = [[-4.92, -3.92], [4.92, -3.92], [4.92, 3.92], [-4.92, 3.92]], h = [[[-0.55, -b], [0.55, -b], [0.55, -a], [-0.55, -a]]]; const up = (d) => (g) => { flat(g); g.translate(0, y - d, 0); }; B.slab("floor", o, 0, 0.02, { holes: h, to: up(0.02), lv: y }); B.slab("osb", o, 0, 0.022, { holes: h, to: up(0.042), lv: y }); }
    B.part("joists", () => { for (const y of [Y1, Y2]) { for (let x = -4.88; x < 4.95; x += 0.4) { if (x > -0.6 && x < 0.6) { B.b("stud", x, y - 0.3, -3.92, x + 0.04, y - 0.042, y === Y1 ? 0.42 : 1.1, 0, y); continue; } B.b("stud", x, y - 0.3, -3.92, x + 0.04, y - 0.042, 3.92, 0, y); } for (const z of [-3.94, 3.9]) B.b("stud", -4.92, y - 0.3, z, 4.92, y - 0.042, z + 0.04, 0, y); } }, { dot: false });
    B.b("conc", -4.95, YB - 0.1, -3.95, 4.95, YB, 3.95); B.b("plaster", -4.95, Y3 - 0.06, -3.95, 4.95, Y3 - 0.03, 3.95, 0, Y2 + 1);
    for (const [x0, z0, x1, z1] of [[-4.9, 0, -0.66, 3.9], [1.1, 0, 4.9, 3.9], [-4.9, -3.9, 0.94, -0.26]]) B.b("carpet", x0, Y2, z0, x1, Y2 + 0.006, z1);
  });
  B.on("attic", null, () => B.lift(3, () => {
    B.part("attic", () => { const g = new THREE.BoxGeometry(9.8, 0.26, 7.8, 60, 1, 46), p = g.attributes.position; for (let i = 0; i < p.count; i++) if (p.getY(i) > 0) p.setY(i, 0.13 + 0.035 * Math.sin(p.getX(i) * 5.1 + 1.7 * Math.sin(p.getZ(i) * 3.3)) * Math.cos(p.getZ(i) * 4.3)); g.computeVertexNormals(); g.translate(0, Y3 + 0.13, 0); B.push("blown", g); });
    B.part("truss", () => { const bar = (x, z0, y0, z1, y1, h = 0.088) => { const l = Math.hypot(z1 - z0, y1 - y0), g = new THREE.BoxGeometry(0.038, h, l); g.rotateX(-Math.atan2(y1 - y0, z1 - z0)); g.translate(x, (y0 + y1) / 2, (z0 + z1) / 2); B.push("stud", g, { dims: [0.038, h, l] }); };
      for (let i = 0; i < 17; i++) { const x = -4.9 + i * 0.6125, top = (z) => YR - 0.07 - 0.6 * Math.abs(z); bar(x, -3.95, Y3 + 0.03, 3.95, Y3 + 0.03); for (const s of [1, -1]) { bar(x, 0, top(0), s * 4.55, top(4.55)); bar(x, s * 1.35, Y3 + 0.06, s * 2.2, top(2.2), 0.07); bar(x, s * 1.35, Y3 + 0.06, 0, top(0), 0.07); for (const [z, y] of [[1.35, Y3 + 0.06], [2.2, top(2.2)]]) B.b("galv", x - 0.022, y - 0.05, s * z - 0.08, x + 0.022, y + 0.05, s * z + 0.08); } } }, { dot: true });
  }));
}

export function createDollhouse(liftable, coarse) {
  const group = new THREE.Group(); group.visible = false;
  let G = null, B = null, parts = [], dome = null; const all = [], tmp = new THREE.Vector3(), eye = new THREE.Vector3(), ray = new THREE.Raycaster();
  // sides that can be taken away: what goes with each, its outward direction, and how far it has faded
  const SIDES = ["F", "B", "L", "R", "RF", "RB"].map((id) => ({ id, n: FACES[id].n, roof: !!FACES[id].roof, k: 1, away: false, sets: [], mats: [] })), side = (id) => SIDES.find((s) => s.id === id);
  let on = false, cutaway = true, glass = false, home = true, dirty = true, ghost = null, ghostOn = false, runs = null, kind = { roof: "asphalt", siding: "vinyl" };
  const OWN = { wF: "F", gF: "F", wB: "B", gB: "B", wL: "L", gL: "L", wR: "R", gR: "R", rF: "RF", rB: "RB", chim: "RB" };

  // built the first time it is asked for
  function ensure() {
    if (G) return; ready.fn = () => { dirty = true; }; B = createBuilder(group); const mine = {};
    const make = (k) => (k === "leaf" ? leafMaterial() : k === "glass" ? glassMaterial() : material(k));
    B.mat = (k) => { const q = k + "@" + (B.owner || ""); if (!mine[q]) { mine[q] = make(k); mine[q].userData.k = k; if (B.owner) side(B.owner).mats.push(mine[q]); all.push(mine[q]); } return mine[q]; };
    structure(B); B.on("in", null, () => furnish(B)); lot(B); wallThings(B); roofThings(B);
    G = {}; for (const name of Object.keys(B.sets)) { B.owner = OWN[name] || null; const keep = { ...B.sets }; for (const k of Object.keys(B.sets)) if (k !== name) delete B.sets[k]; Object.assign(G, B.finish((n, k) => k !== "glass" && k !== "curtain" && !(n === "far" && k !== "leaf" && !/^n/.test(k)))); Object.assign(B.sets, keep); delete B.sets[name]; }
    B.owner = null; for (const [n, s] of Object.entries(OWN)) if (G[n]) side(s).sets.push(G[n]);
    parts = B.parts.filter((p) => PARTS[p.id]).map((p, i) => { const c = p.box.getCenter(new THREE.Vector3()); return { ...p, i, at: [c.x, c.y, c.z], size: p.box.getSize(tmp).x * tmp.y * tmp.z, own: OWN[p.set] || null }; });
    dome = skyDome(false); group.add(dome); dome.userData.sky = true; if (runs) pipes(runs); if (kind.roof !== "asphalt") setRoof(kind.roof); if (kind.siding !== "vinyl") setSiding(kind.siding); show(true);
  }
  // the lines of the x-ray as real ducts, pipes and cables, up to where they leave the ground beside the house
  function pipes(list) {
    runs = list; if (!G) return; if (G.pipes) { G.pipes.traverse((o) => o.geometry && o.geometry.dispose()); group.remove(G.pipes); }
    const b2 = createBuilder(group); b2.mat = B.mat; const lim = (p) => Math.abs(p[0]) < 5.75 && Math.abs(p[2]) < 4.75 && p[1] > -2.75, seen = {};
    b2.on("pipes", null, () => list.forEach((r) => {
      const real = REAL[r.k]; if (!real) return; const cut = []; let cur = [];
      r.pts.forEach((p, i) => { if (lim(p)) { const q = r.pts[i - 1]; if (q && !lim(q) && !cur.length) cur.push(edge(p, q)); cur.push(p); } else if (cur.length) { cur.push(edge(cur[cur.length - 1], p)); cut.push(cur); cur = []; } }); if (cur.length) cut.push(cur);
      cut.forEach((pts) => { if (pts.length < 2) return; b2.part(real[1], () => { if (r.w) ductRun(b2, real[0], pts, r.w, r.h); else b2.tube(real[0], pts, r.k === "wire" ? 0.011 : r.r * (r.k === "drain" || r.k === "vent" ? 1 : r.k === "gas" ? 0.55 : 0.62), { seg: r.k === "wire" ? 5 : 10 }); }, { dot: !seen[real[1]] }); seen[real[1]] = true; });
    }));
    Object.assign(G, b2.finish(() => true)); if (G.pipes) parts = parts.filter((p) => p.set !== "pipes").concat(b2.parts.map((p, i) => { const c = p.box.getCenter(new THREE.Vector3()); return { ...p, i: 1000 + i, at: [c.x, c.y, c.z], size: p.box.getSize(tmp).x * tmp.y * tmp.z, own: null }; })); show(true);
  }
  const edge = (a, b) => { let t = 1; if (b[1] < -2.75) t = Math.min(t, (-2.75 - a[1]) / (b[1] - a[1])); for (const [i, m] of [[0, 5.75], [2, 4.75]]) if (Math.abs(b[i]) > m) t = Math.min(t, (Math.sign(b[i]) * m - a[i]) / (b[i] - a[i])); return a.map((v, i) => v + (b[i] - v) * Math.max(0, t)); };
  function ductRun(b2, k, pts, w, h) {
    for (let i = 1; i < pts.length; i++) { const a = pts[i - 1], c = pts[i], d = a.map((v, j) => Math.abs(c[j] - v)), ax = d.indexOf(Math.max(...d)), lo = a.map((v, j) => Math.min(v, c[j])), hi = a.map((v, j) => Math.max(v, c[j])); if (d[ax] < 0.02) continue; if (d.filter((v) => v > 0.05).length > 1) { b2.tube(k, [a, c], Math.min(w, h) / 2, { seg: 14 }); continue; }
      const e = [w / 2, h / 2, w / 2]; if (ax === 1) e[2] = h / 2; e[ax] = ax === 1 ? 0 : (ax === 0 ? 0 : 0); const q = 0.48, s = [0, 1, 2].map((j) => (j === ax ? 0 : e[j] * 2 * q)); b2.b(k, lo[0] - s[0], lo[1] - s[1], lo[2] - s[2], hi[0] + s[0], hi[1] + s[1], hi[2] + s[2], 0.004); // a seam every metre or so
      const n = Math.floor(d[ax] / 1.1); for (let m = 1; m <= n; m++) { const t = lo[ax] + d[ax] * m / (n + 1), x0 = lo.map((v, j) => (j === ax ? t - 0.014 : v - s[j] - 0.01)), x1 = hi.map((v, j) => (j === ax ? t + 0.014 : v + s[j] + 0.01)); b2.b("steel", ...x0, ...x1); } }
  }

  /* ---------------- weather on the house */
  const N = coarse ? 700 : 1500, wpos = new Float32Array(N * 3), wvel = new Float32Array(N);
  const wgeo = new THREE.BufferGeometry(); wgeo.setAttribute("position", new THREE.BufferAttribute(wpos, 3));
  const wmat = new THREE.PointsMaterial({ color: 0xeaf2fa, size: 0.1, sizeAttenuation: true, transparent: true, opacity: 0.95, depthWrite: false });
  const weather = new THREE.Points(wgeo, wmat); weather.visible = false; weather.frustumCulled = false; group.add(weather);
  let wkind = null;
  const roofAt = (x, z) => (Math.abs(x) <= 5.6 && Math.abs(z) <= 4.6 ? YR - 0.6 * Math.abs(z) + 0.12 : 0);
  const spawn = (i, top) => { wpos[i * 3] = (rnd() - 0.5) * 22; wpos[i * 3 + 1] = top ? 10 + rnd() * 8 : rnd() * 18; wpos[i * 3 + 2] = (rnd() - 0.5) * 22; wvel[i] = 0; };
  for (let i = 0; i < N; i++) spawn(i, false);

  // which sets are drawn just now
  const open = () => cutaway || glass;
  function show(force) {
    if (!G) return; const o = open(), any = SIDES.some((s) => s.away);
    for (const n of ["far", "gar"]) if (G[n]) G[n].visible = !o; if (dome) dome.visible = !o; if (G.base) G.base.visible = o && !glass;
    if (G.attic) G.attic.visible = o; if (G.mech) G.mech.visible = home && !glass; if (G.pipes) G.pipes.visible = home && !glass && o;
    for (const f of ["F", "B", "RF", "RB"]) if (G["peel" + f]) G["peel" + f].visible = cutaway && !glass && side(f).away;
    SIDES.forEach((s) => s.sets.forEach((g) => { const yard = g === G["g" + s.id]; g.visible = s.k > 0.01 && !(yard && glass); })); if (force) dirty = true; return any;
  }
  function paintMats() { all.forEach((m) => { if (m.userData.k === "glass") { m.opacity = glass ? 0.12 : 0.5; return; } const s = SIDES.find((q) => q.mats.includes(m)), k = (s ? s.k : 1) * (glass ? 0.2 : 1), t = k < 0.995; if (m.transparent !== t) { m.transparent = t; m.needsUpdate = true; } m.opacity = k; m.depthWrite = !glass && k > 0.5; }); }
  function update(camera, target, dt) {
    if (!on || !G) return;
    tmp.subVectors(camera.position, target).normalize(); eye.copy(camera.position); let moved = false;
    SIDES.forEach((s) => { const away = cutaway && tmp.dot(s.n) > (s.roof ? 0.45 : 0.28), goal = away ? 0 : 1; if (away !== s.away) { s.away = away; moved = true; } if (s.k !== goal) { s.k = Math.abs(goal - s.k) < 0.03 ? goal : s.k + (goal - s.k) * Math.min(1, dt * 9); moved = true; } });
    if (moved) { show(true); paintMats(); }
    if (wkind) {
      const hail = wkind === "hail", fall = hail ? 11 : 22;
      for (let i = 0; i < N; i++) {
        const k = i * 3; wvel[i] += dt * (hail ? 6 : 12);
        wpos[k + 1] -= (fall + wvel[i]) * dt; if (!hail) wpos[k] += dt * 1.2;
        const floor = roofAt(wpos[k], wpos[k + 2]);
        if (wpos[k + 1] <= floor) { if (hail && floor > 0 && wvel[i] > 0) { wvel[i] = -9; wpos[k + 1] = floor + 0.05; } else spawn(i, true); }
      }
      wgeo.attributes.position.needsUpdate = true;
    }
  }
  const swap = (name, s, size, relief, rough, metal) => all.filter((m) => m.userData.k === name).forEach((m) => { applySurface(m, s, size, relief); m.roughness = rough; m.metalness = metal; });
  function setRoof(id) { const k = ROOF_SIZE[id] ? id : "asphalt"; kind.roof = k; if (G) { swap("roof", k, ROOF_SIZE[k], k === "metal" ? 1 : 1.3, k === "metal" ? 0.4 : k === "tile" ? 0.7 : 0.94, k === "metal" ? 0.6 : 0); all.filter((m) => m.userData.k === "ridge").forEach((m) => m.color.setHex({ asphalt: 0x9a9b9f, metal: 0x5a6873, tile: 0xb0603e, shake: 0x9b7a58, flat: 0x8f9296 }[k])); dirty = true; } }
  function setSiding(id) { const k = SIDE_TEX[id] ? id : "vinyl"; kind.siding = k; if (G) { swap("siding", SIDE_TEX[k], SIDE_SIZE[k], k === "stucco" ? 1.4 : 1, { vinyl: 0.58, fibre: 0.75, stucco: 0.96, brick: 0.94, wood: 0.7, metal: 0.42 }[k], k === "metal" ? 0.5 : 0); dirty = true; } }
  function setWeather(w) { wkind = w || null; weather.visible = !!wkind; wmat.size = w === "rain" ? 0.05 : 0.1; wmat.color.set(w === "rain" ? 0x9fd0ff : 0xeaf2fa); }

  /* ---------------- pointing at things */
  const inv = new THREE.Vector3();
  // ok(point): is this spot drawn at all, with one storey picked or a slice taken off? With the floors pulled apart each
  // storey is tried in turn, with the ray lowered by as much as that storey has risen
  function hit(r, ok) {
    if (!on || !G || glass) return null; const list = []; let h = null; const up = explode.value > 0.001 ? [0, 1, 2, 3, 4] : [0];
    for (const [n, g] of Object.entries(G)) if (g.visible && n !== "far" && !(OWN[n] && side(OWN[n]).k < 0.5)) list.push(...g.children);
    for (const lv of up) {
      ray.set(tmp.copy(r.origin).setY(r.origin.y - lv * GAP * explode.value), r.direction); ray.near = 0; ray.far = 90;
      const c = ray.intersectObjects(list, false).find((q) => (up.length === 1 || Math.abs(q.object.geometry.attributes.aLv.getX(q.face.a) - lv) < 0.5) && (!ok || ok(q.point))); if (c && (!h || c.distance < h.distance)) h = c;
    }
    if (!h) return null; const p = h.point; let best = null; const set = Object.keys(G).find((n) => G[n] === h.object.parent);
    parts.forEach((q) => { if (q.set !== set && !(set === "in" && q.set === "mech") && !(set === "chim")) return; if (q.box.distanceToPoint(p) < 0.03 && (!best || q.size < best.size)) best = q; });
    if (!best) { const id = PLAIN[h.object.userData.k]; if (!id || (id === "siding" && set === "gar")) return null; best = { id, at: p.toArray(), box: new THREE.Box3(p.clone().subScalar(0.1), p.clone().addScalar(0.1)), plain: true }; }
    return { part: best, point: p.toArray(), d: h.distance };
  }
  // can this spot be seen from where the camera is? Tested against the walls, slopes, floors and ground still standing
  function clear(p, from, aim) {
    if (from && G) { // would it be seen from there? Work out which walls would be open
      const was = SIDES.map((s) => s.away), e = eye.clone(), v = {}; tmp.subVectors(from, aim).normalize(); SIDES.forEach((s) => { s.away = cutaway && tmp.dot(s.n) > (s.roof ? 0.45 : 0.28); }); eye.copy(from); const g = p.own ? null : G[p.set]; if (g) { v.was = g.visible; if (/^peel/.test(p.set)) g.visible = side(p.set.slice(4)).away; } const ok = clear(p); SIDES.forEach((s, i) => { s.away = was[i]; }); eye.copy(e); if (g) g.visible = v.was; return ok;
    }
    if (!on || !G || glass || explode.value > 0.02) return false; if (!G[p.set] || !G[p.set].visible) return false; if (p.own && side(p.own).away) return false;
    const a = p.at, d = tmp.set(a[0] - eye.x, a[1] - eye.y, a[2] - eye.z); if (p.side && FACES[p.side] && d.dot(FACES[p.side].n) > -0.12 * d.length()) return false;
    const cross = (n, k, test) => { const q = d.dot(n); if (Math.abs(q) < 1e-5) return false; const t = (k - eye.dot(n)) / q; if (t <= 0.001 || t >= 0.985) return false; inv.copy(eye).addScaledVector(d, t); return test(inv); }, m = 0.0;
    for (const s of SIDES) { if (s.away || s.id === p.own) continue; if (s.roof) { if (cross(s.n, YR * s.n.y, (q) => Math.abs(q.x) < 5.6 && (s.id === "RF" ? q.z > m && q.z < 4.62 : q.z < -m && q.z > -4.62))) return false; } else if (cross(s.n, Math.abs(s.n.x) * 5 + Math.abs(s.n.z) * 4, (q) => q.y > -3 && q.y < (s.n.x ? YR - 0.6 * Math.abs(q.z) : 6.4) && Math.abs(s.n.x ? q.z : q.x) < (s.n.x ? 4 : 5))) return false; }
    const up = UP; for (const y of [Y1 - 0.15, Y2 - 0.15, Y3]) if (Math.abs(a[1] - y) > 0.3 && cross(up, y, (q) => Math.abs(q.x) < 5 && Math.abs(q.z) < 4)) return false;
    return true;
  }
  const UP = new THREE.Vector3(0, 1, 0);

  /* ---------------- the x-ray of everything: the same shapes, lit only along their edges */
  function setGhost(v) {
    ghostOn = !!v; if (ghostOn) ensure(); if (!G) return;
    if (ghostOn && !ghost) {
      const m = liftable(new THREE.MeshBasicMaterial({ color: 0x6f9bc4, transparent: true, opacity: 1, blending: THREE.AdditiveBlending, depthWrite: false, toneMapped: false })), was = m.onBeforeCompile;
      m.onBeforeCompile = (sh, r) => { was(sh, r); sh.vertexShader = sh.vertexShader.replace("#include <common>", "#include <common>\nvarying float vF;").replace("#include <project_vertex>", "#include <project_vertex>\nvec3 gn = normalize(normalMatrix * normal), gv = normalize(-mvPosition.xyz); vF = pow(1.0 - abs(dot(gn, gv)), 2.2);"); sh.fragmentShader = sh.fragmentShader.replace("#include <common>", "#include <common>\nvarying float vF;").replace("#include <opaque_fragment>", "#include <opaque_fragment>\ngl_FragColor = vec4(diffuseColor.rgb * (0.016 + vF * 0.11), 1.0);"); }; m.customProgramCacheKey = () => "hause-ghost";
      ghost = new THREE.Group(); for (const n of ["in", "mech", "attic", "wF", "wB", "wL", "wR", "chim"]) if (G[n]) G[n].children.forEach((o) => { if (/siding|plaster|floor|osb|parge|conc|carpet|blown|curtain|leaf|rug/.test(o.userData.k)) return; const q = new THREE.Mesh(o.geometry, m); q.renderOrder = -1; ghost.add(q); }); ghost.visible = false;
    }
    if (ghost) ghost.visible = ghostOn;
  }
  const api = {
    group, update, setRoof, setSiding, setWeather, hit, clear, ensure, setGhost,
    setGlass(v) { if (glass === !!v) return; glass = !!v; if (G) { show(true); paintMats(); } },
    setOn(v) { on = !!v; if (on) ensure(); group.visible = on; if (on) { show(true); paintMats(); } },
    setCutaway(v) { cutaway = !!v; if (G) show(true); dirty = true; },
    setHome(v) { home = !!v; if (G) show(true); }, setRuns: pipes,
    get ghost() { return ghost; }, get parts() { return parts; }, get closed() { return on && !open(); }, get weather() { return wkind; }, get moving() { return ready.left > 0 || SIDES.some((s) => s.k > 0 && s.k < 1); },
    get on() { return on; }, get dirty() { const d = dirty; dirty = false; return d; }, settle() { dirty = true; }, lift,
    light(env) { all.forEach((m) => { if (m.userData.k === "glass" || m.metalness > 0.5) { m.envMap = env; m.envMapIntensity = m.userData.k === "glass" ? 1.15 : 0.9; m.needsUpdate = true; } }); }, shade
  };
  return api;
}
