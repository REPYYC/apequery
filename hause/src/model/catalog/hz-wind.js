// Hazard: wind damage, in a chinook or a summer storm. Wind flowing over and around a house pulls outward hardest at
// its edges and corners: the roof's corners, eaves, ridge and gable edges, and the corners of the walls. The story:
// where that pull is strongest, shingles unsealing and tearing off, siding, soffits and flashing, a limb over the roof
// breaking, loose things in the yard thrown at the windows, and what to do once the storm has passed.
// The wind blows from the back of the lot toward the street, so the back yard and the big tree are upwind.
import { X0, Z0, Y1, Y2, Y3, roofY, TONE, KIND } from "./common.js";
import { YR } from "../shell.js";

// pieces torn loose: shingle tabs, siding, broken parts (a colour of this view's own)
if (!KIND.winddebris) Object.assign(KIND, { winddebris: { c: 0xe2d2ae, n: "Torn shingles and siding" } });

const SL = Math.atan(0.6), CS = Math.cos(SL), SN = Math.sin(SL);
const E = 4.55, OX = 5.35, YE = roofY(E); // eave line, gable overhang, eave height
// a point on the back slope: s metres up the slope from the eave, d metres out from the surface
const back = (x, s, d = 0) => [x, YE + s * SN + CS * d, -E + s * CS - SN * d];
const DOWN = [0, -SN, -CS], OUT = [0, CS, -SN]; // down the back slope, and out of it
const add = (p, v, k = 1) => [p[0] + v[0] * k, p[1] + v[1] * k, p[2] + v[2] * k];
const tilt = (u, v, a) => [0, 1, 2].map((k) => u[k] * Math.cos(a) + v[k] * Math.sin(a));
// points round a circle centred on c, in the plane of the unit vectors u and v
const ring = (c, r, u, v, n = 12) => Array.from({ length: n + 1 }, (_, i) => { const a = (i / n) * Math.PI * 2; return [0, 1, 2].map((k) => c[k] + (u[k] * Math.cos(a) + v[k] * Math.sin(a)) * r); });
const loop = (pts) => [...pts, pts[0]];
const unit = (v) => { const l = Math.hypot(v[0], v[1], v[2]); return v.map((x) => x / l); };

/* ---- the big tree at the back-left of the lot, upwind of the house */
const WOOD = KIND.root.c, WOOD_E = 0xc9a070, LEAF = 0x6f9a5a;
const TRUNK = [-7.5, 0, -6.5], FORK = [-7.45, 5.0, -6.55];
const BRK = [-6.3, 6.9, -5.5], MID = [-4.5, 8.05, -4.0], TIP = [-3.0, 8.4, -2.8]; // the limb over the roof: where it breaks, its middle, its tip
const FALLEN = [[-6.0, 5.45, -5.65], [-4.9, 6.12, -4.55], [-3.3, 7.18, -2.9]]; // the same limb afterwards: hanging off the eave, on the eave, up the slope
// a tapered round limb from A to B
function limb(b, A, B, r, r2) {
  const d = [B[0] - A[0], B[1] - A[1], B[2] - A[2]], h = Math.hypot(d[0], d[1], d[2]);
  b.cyl([(A[0] + B[0]) / 2, (A[1] + B[1]) / 2, (A[2] + B[2]) / 2], r, h, WOOD, { r2, seg: 8, rot: [0, Math.atan2(d[2], -d[0]), Math.acos(d[1] / h)], edge: WOOD_E, lv: 0 });
}
// the leafy crown, drawn as an open outline so the yard behind it stays visible
function crown(b, c, rx, ry, rz) {
  const N = 18, path = (f) => Array.from({ length: N + 1 }, (_, i) => f((i / N) * Math.PI * 2));
  [-0.55, 0, 0.55].forEach((k) => { const s = Math.sqrt(1 - k * k); b.line(path((a) => [c[0] + Math.cos(a) * rx * s, c[1] + k * ry, c[2] + Math.sin(a) * rz * s]), LEAF); });
  [0, Math.PI / 3, (2 * Math.PI) / 3].forEach((t) => b.line(path((a) => [c[0] + Math.cos(a) * Math.cos(t) * rx, c[1] + Math.sin(a) * ry, c[2] + Math.cos(a) * Math.sin(t) * rz]), LEAF));
}
function tree(b) {
  limb(b, TRUNK, FORK, 0.34, 0.26);
  limb(b, [-7.46, 4.6, -6.53], BRK, 0.2, 0.15); limb(b, BRK, MID, 0.15, 0.1); limb(b, MID, TIP, 0.1, 0.04);
  limb(b, MID, [-4.1, 8.75, -4.5], 0.05, 0.02);
  [[-9.6, 8.3, -7.6], [-7.0, 9.8, -8.6], [-8.8, 10.4, -5.6], [-7.7, 11.6, -7.0]].forEach((p) => limb(b, FORK, p, 0.2, 0.07));
  crown(b, [-7.9, 9.5, -7.0], 3.0, 2.5, 2.6);
}

/* ---- the back yard: a patio set, a trampoline, the bins out at the lane, a power pole */
const PATIO = [-2.6, -6.6], TR = [1.35, -7.2], TRR = 1.45, BINS = [[4.6, 0x3f5a46], [5.4, 0x35506e]], POLE = [-4.4, -9.15];
function yard(b) {
  const o = { lv: 0 }, [px, pz] = PATIO;
  b.cyl([px, 0.72, pz], 0.48, 0.04, TONE.white, { seg: 12, ...o }); b.cyl([px, 0.36, pz], 0.035, 0.7, TONE.steel, { seg: 6, ...o });
  b.cyl([px, 1.55, pz], 0.02, 1.6, TONE.steel, { seg: 6, ...o }); b.cyl([px, 2.25, pz], 1.05, 0.4, 0xc9c0a8, { r2: 0.05, seg: 8, ...o });
  [-1, 1].forEach((s) => {
    const x = px + s * 0.78; b.box([x, 0.45, pz], [0.46, 0.05, 0.46], TONE.white, o); b.box([x + s * 0.21, 0.74, pz], [0.05, 0.52, 0.46], TONE.white, o);
    [[-0.2, -0.2], [0.2, -0.2], [0.2, 0.2], [-0.2, 0.2]].forEach(([dx, dz]) => b.line([[x + dx, 0.43, pz + dz], [x + dx, 0, pz + dz]], TONE.edge));
  });
  b.cyl([TR[0], 0.86, TR[1]], TRR - 0.12, 0.02, 0x2a3037, { seg: 16, edge: 0x59636e, ...o });
  b.line(ring([TR[0], 0.88, TR[1]], TRR, [1, 0, 0], [0, 0, 1], 20), TONE.edge);
  [0.4, 2.0, 3.5, 5.1].forEach((a) => { const x = TR[0] + Math.cos(a) * TRR, z = TR[1] + Math.sin(a) * TRR; b.line([[x, 0.88, z], [x, 0, z]], TONE.edge); });
  BINS.forEach(([x, c]) => { b.box([x, 0.52, -8.9], [0.6, 1.0, 0.7], c, o); b.box([x, 1.05, -8.92], [0.64, 0.05, 0.76], c, o); });
  b.box([POLE[0], 4.5, POLE[1]], [0.24, 9.0, 0.24], 0x5e4a36, { edge: 0x8a6a48, ...o }); b.box([POLE[0], 8.7, POLE[1]], [0.1, 0.1, 0.8], 0x5e4a36, { edge: 0x8a6a48, ...o });
  [-9.5, -8.8].forEach((z) => b.line([[POLE[0], 8.76, z], [-7.7, 8.5, z], [-11, 8.62, z]], 0x8f9aa6));
}

/* ---- the roof corner at the back right: shingle courses, their sealant strips, the ridge cap */
const CE = 0.34, XS = 2.75; // course exposure (drawn larger than life), left end of the patch
const TORN = [[0, 4.45, 4.9], [1, 4.72, 5.17]]; // tabs already torn off: course, from x, to x
const LIFTED = [[0, 4.2, 0.55], [0, 5.12, 0.95], [1, 4.45, 0.45], [2, 5.05, 0.32]]; // tabs lifting: course, centre x, angle
const dC = (i) => 0.03 + 0.014 * i; // height of course i off the deck
function shingles(b) {
  const R = { rot: [-SL, 0, 0], lv: 3 }, top = 5 * CE + 0.12;
  b.box(back((XS + OX) / 2, top / 2, 0.012), [OX - XS, 0.01, top], 0x4f6a86, { ...R, edge: 0x6f88a3 }); // underlayment
  for (let i = 0; i < 5; i++) {
    const s0 = i * CE, s1 = (i + 1) * CE + 0.12, d = dC(i), col = i % 2 ? 0x4a525d : 0x3f4650;
    let xa = XS;
    [...TORN.filter((t) => t[0] === i).map((t) => [t[1], t[2]]), [OX, OX]].forEach(([g0, g1]) => {
      if (g0 > xa + 0.01) b.box(back((xa + g0) / 2, (s0 + s1) / 2, d), [g0 - xa, 0.02, s1 - s0], col, { ...R, edge: 0x8f9aa6 });
      xa = g1;
    });
    for (let x = XS + 0.25 + (i % 2) * 0.25; x < OX - 0.05; x += 0.5) b.line([back(x, s0, d + 0.012), back(x, s0 + CE, d + 0.012)], 0x8f9aa6);
    if (i > 0) b.box(back((XS + OX) / 2, s0 - 0.03, dC(i - 1) + 0.013), [OX - XS, 0.008, 0.035], 0xffc861, { ...R, glow: true, edge: false });
  }
  b.box([(XS + OX) / 2, YR + 0.05, 0], [OX - XS, 0.05, 0.46], 0x39424d, { edge: 0x8f9aa6, lv: 3 });
}

/* ---- the left side: siding at the back corner, the soffit above it, the chimney */
const CH = [-2.7, -2.1, -0.5, 0.1], CT = 9.6; // chimney: x from, x to, z from, z to; top
const BRICK = 0x8a4a36, BRICK_E = 0xc27c62, METAL = 0xb9c2cc;
const rect = (r, y) => [[r[0], y, r[2]], [r[1], y, r[2]], [r[1], y, r[3]], [r[0], y, r[3]]];
function prism(b, r, y0, y1, face, edge, gain) {
  const a = rect(r, y0), c = rect(r, y1);
  for (let i = 0; i < 4; i++) { const j = (i + 1) % 4; b.heat(a[i], a[j], c[j], c[i], 0, { color: face, gain }); b.line([a[i], c[i]], edge); }
  b.line(loop(a), edge); b.line(loop(c), edge);
}
function sides(b) {
  // lap siding wrapping the back-left corner, and the corner trim
  for (let y = 0.95; y < 6.2; y += 0.3) { b.line([[X0 - 0.015, y, Z0], [X0 - 0.015, y, -1.9]], 0x6b7785); b.line([[X0, y, Z0 - 0.015], [-3.3, y, Z0 - 0.015]], 0x6b7785); }
  b.box([X0 - 0.04, 3.5, Z0 - 0.04], [0.09, 5.8, 0.09], TONE.white, { lv: 1 });
  // the soffit under the back eave, one panel already missing
  [[-5.0, -4.7], [-4.2, -2.4]].forEach(([x0, x1]) => b.box([(x0 + x1) / 2, YE - 0.04, -4.275], [x1 - x0, 0.02, 0.52], 0x59636e, { edge: 0x8f9aa6, lv: 3 }));
  // the chimney, its crown and the flashing where it meets the roof
  prism(b, CH, Y3, CT, BRICK, BRICK_E, 0.35);
  [8.95, 9.25].forEach((y) => b.line(loop(rect(CH, y)), 0x5a3a2e));
  b.box([-2.4, CT + 0.04, -0.2], [0.74, 0.08, 0.74], 0x6b7785, { edge: METAL, lv: 3 });
  b.box([-2.4, roofY(0.5) + 0.1, -0.512], [0.62, 0.16, 0.012], METAL, { edge: 0xdfe6ee, lv: 3 });
  [-2.712, -2.088].forEach((x) => b.box([x, roofY(0.25) + 0.1, -0.25], [0.012, 0.16, 0.58], METAL, { rot: [-SL, 0, 0], edge: 0xdfe6ee, lv: 3 }));
}

const WIND = {
  steps: [
    { t: "Wind pulls at edges and corners", d: "Wind does more than push on the wall it hits. As it speeds up over the roof and around the corners, it pulls outward on them, like suction. The pull is strongest at the roof corners, then along the eaves, the ridge and the gable edges. That is where wind damage almost always starts.", at: [0, 5.2, -0.5], dist: 19, az: -1.15, el: 0.42 },
    { t: "Shingles lift and tear", d: "Each shingle is held by nails and by a strip of sealant that bonds its lower edge to the row below. Gusts at the eaves and the ridge can break that bond. Once a tab lifts, the wind gets under it, bends it back and tears it off, and the row beneath is exposed to the next gust and the rain.", at: [4.4, 7.3, -2.6], dist: 8, az: 2.3, el: 0.55 },
    { t: "Siding, soffits and flashing", d: "Vinyl siding unlocks at the corners first and peels back panel by panel. Wind pressing on the eaves can pop soffit panels up into the attic, and then it pushes on the roof from inside as well. The metal flashing around a chimney can lift at its edges and let rain in behind it.", at: [-4.3, 5.4, -2.0], dist: 11, az: -1.35, el: 0.22 },
    { t: "Trees and branches", d: "A large limb reaching over the roof is a load waiting to fall. Strong gusts break branches at weak joints, and a heavy one can crush the eavestrough, crack shingles or punch through the roof edge. Trees with dead wood, cracks or a heavy lean toward the house are the most likely to fail.", at: [-5.4, 6.4, -4.8], dist: 12, az: 3.0, el: 0.3 },
    { t: "Loose things become projectiles", d: "A strong gust can pick up anything left loose in the yard: patio umbrellas and chairs, garbage bins and their lids, even a trampoline. Carried at speed, they break windows and dent siding. Tie down or put away what you can when a wind warning is issued.", at: [1.2, 1.8, -6.0], dist: 16, az: 2.75, el: 0.32 },
    { t: "After the storm", d: "Look the house over from the ground, never from a ladder: missing or lifted shingles, torn siding, bent flashing. Shingle pieces in the yard are a clue. Stay at least 10 m from any downed power line and call the utility. Photograph the damage before anything is repaired, for your insurer.", at: [1.6, 2.6, -5.6], dist: 19, az: 2.85, el: 0.42 }
  ],
  build(b) {
    tree(b); yard(b); shingles(b); sides(b);

    /* ---- 0: wind streaming over and around the house; the pull at the roof's edges and corners */
    const lay = [ // profiles over the roof, [z, y], lowest first
      [[-12, 4.6], [-8.5, 4.9], [-6.2, 5.7], [-4.8, 6.9], [-3, 8.35], [-1, 9.45], [1, 9.55], [3, 9.05], [5.2, 8.0], [8, 6.7], [11, 5.8]],
      [[-12, 6.4], [-8, 6.7], [-5.5, 7.6], [-3.5, 8.8], [-1, 10.1], [1.5, 10.45], [4, 10.0], [7, 8.9], [11, 7.9]],
      [[-12, 8.4], [-7, 8.7], [-3.5, 9.9], [0, 11.0], [4, 10.8], [8, 10.0], [11, 9.4]]
    ];
    const gust = { r: 0.022, st: 0, speed: 1.2 };
    [[0, -3.6], [0, 0], [0, 3.6], [1, -1.8], [1, 1.8], [2, 0]].forEach(([k, x]) => b.pipe("wind", lay[k].map(([z, y]) => [x, y, z]), gust));
    // around the side walls, bowing out where the flow leaves the back corners
    [-1, 1].forEach((sx) => [2.4, 4.6].forEach((y) => b.pipe("wind", [[-12, 0], [-7.5, 0.05], [-4.6, 0.75], [-2, 0.95], [1.5, 0.75], [5, 0.3], [9.5, -0.1]].map(([z, dx]) => [sx * (5.9 + dx), y, z]), gust)));
    b.emit("wind", { at: [0, 5.6, -10.0], dir: [0, 0.1, 1], len: 4.4, spread: 0.2, n: 26, st: 0, speed: 0.35, size: 1.1, area: [12, 6, 0] });
    b.emit("wind", { at: [0, 10.4, -2.6], dir: [0, 0.02, 1], len: 5.4, spread: 0.25, n: 22, st: 0, speed: 0.4, size: 1.1, area: [10.5, 1.3, 0] });
    b.emit("wind", { at: [0, 8.6, 5.2], dir: [0, -0.35, 1], len: 5.2, spread: 0.25, n: 18, st: 0, speed: 0.35, size: 1.1, area: [11, 1.8, 0] });
    [-1, 1].forEach((sx) => b.emit("wind", { at: [sx * 6.7, 3.4, -3.0], dir: [0, 0, 1], len: 7, spread: 0.2, n: 9, st: 0, speed: 0.4, size: 1.0, area: [0.3, 3.0, 0] }));
    // the pull: along the eaves, the ridge and the gable edges, and most of all at the corners
    const edge = { r: 0.045, st: 0, speed: 0.7 };
    [1, -1].forEach((s) => b.pipe("uplift", [[-OX, YE, E * s], [OX, YE, E * s]], edge));
    b.pipe("uplift", [[-OX, YR, 0], [OX, YR, 0]], edge);
    [-OX, OX].forEach((x) => [1, -1].forEach((s) => b.pipe("uplift", [[x, YE, E * s], [x, YR, 0]], edge)));
    const C = 1.3, zc = E - C * CS;
    [-1, 1].forEach((sx) => [1, -1].forEach((sz) => {
      const p = (x, z) => [x, roofY(z) + 0.04, z], x0 = sx * OX, x1 = sx * (OX - C), z0 = sz * E, z1 = sz * zc;
      b.pipe("uplift", loop([p(x0, z0), p(x1, z0), p(x1, z1), p(x0, z1)]), { r: 0.035, st: 0, speed: 0.7 });
      const c = p(sx * (OX - C / 2), sz * (E + zc) / 2), t = [c[0], c[1] + 1.55, c[2]], w = 0.28, o = { r: 0.035, st: 0, speed: 0.8 };
      b.pipe("uplift", [[c[0], c[1] + 0.1, c[2]], t], o);
      b.pipe("uplift", [[c[0] - w, t[1] - 0.34, c[2]], t, [c[0] + w, t[1] - 0.34, c[2]]], o);
      b.pipe("uplift", [[c[0], t[1] - 0.34, c[2] - w], t, [c[0], t[1] - 0.34, c[2] + w]], o);
      b.emit("uplift", { at: c, dir: [0, 1, 0], len: 1.4, spread: 0.15, n: 9, st: 0, speed: 0.5, size: 1.2, area: [1.0, 0, 0.8] });
    }));
    [1, -1].forEach((s) => b.emit("uplift", { at: [0, YE + 0.1, E * s], dir: [0, 1, 0], len: 0.9, spread: 0.1, n: 8, st: 0, speed: 0.45, size: 1.0, area: [8, 0, 0.3] }));
    b.emit("uplift", { at: [0, YR + 0.1, 0], dir: [0, 1, 0], len: 0.9, spread: 0.1, n: 8, st: 0, speed: 0.45, size: 1.0, area: [8, 0, 0.3] });
    [-OX, OX].forEach((x) => [1, -1].forEach((s) => b.emit("uplift", { at: [x, roofY(2.3) + 0.1, 2.3 * s], dir: [0, 1, 0], len: 0.8, spread: 0.1, n: 4, st: 0, speed: 0.45, size: 1.0, area: [0.2, 0, 1.6] })));

    /* ---- 1: tabs at the eave corner and the ridge caps lifting; torn pieces carried off */
    LIFTED.forEach(([i, x, a]) => { const h = back(x, (i + 1) * CE, dC(i) + 0.01); b.duct("uplift", [h, add(h, tilt(DOWN, OUT, a), CE)], { w: 0.42, h: 0.014, st: 1, speed: 0 }); });
    [[4.7, 0.38], [5.12, 0.62]].forEach(([x, a]) => { const h = [x, YR + 0.08, 0]; b.duct("uplift", [h, add(h, unit([Math.cos(a), Math.sin(a), 0]), 0.42)], { w: 0.44, h: 0.014, st: 1, speed: 0 }); });
    [[[4.7, 7.25, -3.6], [0.3, 0.6, 0.74]], [[4.4, 8.5, -2.1], [0.8, 0.2, -0.56]], [[5.9, 6.9, -3.0], [0.2, -0.5, 0.84]]].forEach(([p, v]) => b.duct("winddebris", [p, add(p, unit(v), 0.36)], { w: 0.4, h: 0.014, st: 1, speed: 0 }));
    b.emit("winddebris", { at: back(4.7, 0.2, 0.15), dir: [0.12, 0.62, 1], len: 4.0, spread: 0.22, n: 14, st: 1, speed: 0.45, size: 1.4 });
    b.emit("wind", { at: [4.2, 5.3, -6.8], dir: [0, 0.45, 1], len: 3.2, spread: 0.12, n: 12, st: 1, speed: 0.5, size: 1.0, area: [2.2, 0.6, 0] });
    b.emit("uplift", { at: [4.9, YR + 0.2, 0], dir: [0, 1, 0.2], len: 0.8, spread: 0.1, n: 6, st: 1, speed: 0.5, size: 1.0, area: [0.8, 0, 0.2] });

    /* ---- 2: siding peeling back from the corner, a soffit panel pushed in, the chimney flashing lifting */
    [3.25, 3.55, 3.85].forEach((y, k) => b.duct("uplift", [[X0 - 0.02, y, -2.6], [X0 - 0.1, y + 0.02, -3.35], [X0 - 0.42 - 0.12 * k, y + 0.06, -3.95], [X0 - 0.95 - 0.2 * k, y + 0.12, -4.25]], { w: 0.014, h: 0.26, st: 2, speed: 0 }));
    b.duct("winddebris", [[-6.6, 4.8, -2.4], [-6.95, 5.2, -1.3]], { w: 0.014, h: 0.26, st: 2, speed: 0 });
    b.emit("winddebris", { at: [X0 - 0.5, 3.6, -4.1], dir: [-0.35, 0.3, 1], len: 3.6, spread: 0.2, n: 12, st: 2, speed: 0.45, size: 1.3 });
    b.emit("wind", { at: [X0 - 0.4, 3.4, -7.0], dir: [-0.12, 0, 1], len: 3.4, spread: 0.12, n: 10, st: 2, speed: 0.5, size: 1.0, area: [0.3, 3.0, 0] });
    b.duct("uplift", [[-4.45, YE - 0.03, -4.5], [-4.45, 6.42, -3.72]], { w: 0.5, h: 0.014, st: 2, speed: 0 });
    b.emit("wind", { at: [-4.45, 5.3, -4.35], dir: [0, 1, 0.45], len: 1.5, spread: 0.1, n: 10, st: 2, speed: 0.5, size: 1.0 });
    b.emit("wind", { at: [-3.6, 6.9, -3.0], dir: [0.4, 0.5, 1], len: 2.2, spread: 0.4, n: 10, st: 2, speed: 0.3, size: 1.0 });
    b.emit("uplift", { at: [-3.2, roofY(2.4) - 0.5, -2.4], dir: [0, 1, 0], len: 0.4, spread: 0.15, n: 8, st: 2, speed: 0.4, size: 1.0, area: [1.6, 0, 1.0] });
    b.duct("uplift", [[-2.4, 8.68, -0.52], [-2.4, 8.74, -0.9]], { w: 0.62, h: 0.012, st: 2, speed: 0 });
    b.duct("uplift", [[-2.72, 8.75, -0.25], [-2.98, 8.97, -0.3]], { w: 0.5, h: 0.012, st: 2, speed: 0 });
    b.emit("wind", { at: [-2.4, 8.6, -1.4], dir: [0, 0.1, 1], len: 0.8, spread: 0.08, n: 6, st: 2, speed: 0.5, size: 0.9 });

    /* ---- 3: the limb breaks at a weak joint and drops onto the roof edge */
    b.pipe("crack", [add(BRK, [-0.12, -0.16, -0.05]), add(BRK, [0.02, 0.16, 0.1]), add(BRK, [0.1, -0.12, -0.08]), add(BRK, [0.18, 0.14, 0.06])], { r: 0.025, st: 3, speed: 0.6 });
    b.emit("crack", { at: BRK, dir: [0, 1, 0], len: 0.3, spread: 0.25, n: 10, st: 3, speed: 0.7, size: 1.3 });
    b.pipe("root", FALLEN, { r: 0.075, st: 3, speed: 0.2 });
    b.pipe("root", [add(FALLEN[2], [-0.5, 0.0, -0.5], 0.0), [-3.6, 7.4, -2.4]], { r: 0.03, st: 3, speed: 0.2 });
    b.pipe("root", [[-4.2, 6.5, -3.9], [-3.7, 6.75, -4.6]], { r: 0.03, st: 3, speed: 0.2 });
    b.pipe("crack", [[-5.25, YE + 0.02, -4.62], [-4.95, YE - 0.12, -4.64], [-4.65, YE + 0.03, -4.62], [-4.4, YE - 0.1, -4.64]], { r: 0.025, st: 3, speed: 0.6 });
    b.emit("root", { at: [-4.6, 7.9, -4.0], dir: [0, -1, -0.1], len: 1.4, spread: 0.15, n: 12, st: 3, speed: 0.5, size: 1.3, area: [2.4, 0.2, 1.8] });
    b.emit("root", { at: [-7.9, 9.4, -7.0], dir: [0.05, -0.2, 1], len: 6.5, spread: 0.35, n: 22, st: 3, speed: 0.3, size: 1.2, area: [4.5, 3.5, 3.5] });
    b.emit("wind", { at: [-7.0, 7.5, -10.5], dir: [0, 0, 1], len: 8, spread: 0.2, n: 16, st: 3, speed: 0.4, size: 1.0, area: [6, 6, 0] });

    /* ---- 4: the patio umbrella and chairs, the trampoline and the bin lids, carried toward the windows */
    const fly = { r: 0.022, st: 4, speed: 0.15 }, path = { r: 0.014, st: 4, speed: 1.3 };
    const um = [-2.85, 2.95, -5.4], uu = unit([1, 0, 0]), uv = unit([0, 0.55, 0.83]);
    b.pipe("wind", ring(um, 0.85, uu, uv, 8), fly); b.pipe("wind", [um, add(um, unit([0.1, -0.6, -0.8]), 1.3)], fly);
    const ch = [-2.1, 1.55, -5.0]; b.pipe("wind", [add(ch, [-0.25, 0.2, -0.2]), add(ch, [0.2, 0.05, -0.32]), add(ch, [0.3, -0.25, 0.1]), add(ch, [-0.15, -0.1, 0.25]), add(ch, [-0.25, 0.2, -0.2])], fly);
    b.pipe("wind", [add(ch, [0.3, -0.25, 0.1]), add(ch, [0.42, 0.25, 0.42])], fly);
    b.pipe("wind", ring([TR[0], 2.3, -5.75], 1.3, [1, 0, 0], unit([0, 0.87, 0.5]), 14), fly);
    [[5.5, 1.9, -6.2], [5.65, 2.25, -3.5]].forEach((p, k) => b.pipe("wind", loop([add(p, [-0.3, 0.05 - 0.1 * k, -0.3]), add(p, [0.3, -0.05, -0.32]), add(p, [0.3, 0.1 * k, 0.32]), add(p, [-0.3, 0.12, 0.3])]), fly));
    b.pipe("wind", [[PATIO[0], 2.4, PATIO[1]], [-2.75, 2.9, -5.6], [-2.85, 2.4, -4.15]], path);
    b.pipe("wind", [[TR[0], 1.0, TR[1]], [TR[0], 2.0, -6.2], [1.3, 2.4, -4.15]], path);
    b.pipe("wind", [[5.0, 1.15, -8.9], [5.5, 1.9, -6.2], [5.65, 2.2, -3.5], [5.12, 2.2, -1.7]], path);
    [[-2.85, 2.3, -4.02, 0], [1.3, 2.45, -4.02, 0], [5.02, 2.2, -1.6, 1]].forEach(([x, y, z, side]) => {
      [0, 1.3, 2.4, 3.6, 5.0].forEach((a, k) => { const l = 0.28 + (k % 2) * 0.14, dx = Math.cos(a) * l, dy = Math.sin(a) * l; b.pipe("crack", [[x, y, z], side ? [x, y + dy, z + dx] : [x + dx, y + dy, z]], { r: 0.014, st: 4, speed: 0.8 }); });
    });
    b.emit("wind", { at: [0, 1.6, -9.2], dir: [0, 0.05, 1], len: 4.6, spread: 0.2, n: 24, st: 4, speed: 0.4, size: 1.0, area: [14, 2.6, 0] });
    [[[PATIO[0], 2.4, PATIO[1]], [-0.2, 0, 2.4]], [[TR[0], 1.2, TR[1]], [0, 1.2, 3.0]], [[5.0, 1.2, -8.9], [0.4, 1.0, 7.0]]].forEach(([at, v]) => b.emit("wind", { at, dir: v, len: Math.hypot(...v), spread: 0.25, n: 10, st: 4, speed: 0.4, size: 2.0 }));

    /* ---- 5: after the storm, from the ground */
    const P = [7.6, 0, -7.6], fig = { r: 0.03, st: 5, speed: 0.3 };
    b.pipe("safe", [[P[0] - 0.13, 0, P[2] - 0.08], [P[0], 0.85, P[2]], [P[0] + 0.13, 0, P[2] + 0.08]], fig);
    b.pipe("safe", [[P[0], 0.85, P[2]], [P[0], 1.42, P[2]]], fig);
    const phone = [P[0] - 0.22, 1.46, P[2] + 0.2];
    b.pipe("safe", [[P[0] + 0.12, 1.3, P[2] + 0.16], phone, [P[0] - 0.18, 1.3, P[2] - 0.12]], fig);
    b.pipe("safe", ring([P[0], 1.63, P[2]], 0.11, [0, 0, 1], [0, 1, 0], 10), fig);
    b.pipe("safe", [add(phone, [0, -0.06, 0]), add(phone, [0, 0.06, 0])], { r: 0.05, st: 5, speed: 0 });
    const frame = [back(3.9, 0.04, 0.1), back(OX + 0.05, 0.04, 0.1), back(OX + 0.05, 1.3, 0.1), back(3.9, 1.3, 0.1)], thin = { r: 0.012, st: 5, speed: 0.6 };
    b.pipe("safe", loop(frame), { r: 0.025, st: 5, speed: 0.4 });
    frame.forEach((q) => b.pipe("safe", [phone, q], thin));
    // shingle pieces that came down in the yard, ringed for checking
    [[6.2, -3.0, 0.4], [7.0, -4.1, 1.3], [6.5, -5.0, 2.2], [7.6, -2.6, 0.9], [5.9, -4.4, 2.8]].forEach(([x, z, a]) => b.duct("winddebris", [[x, 0.03, z], [x + Math.cos(a) * 0.34, 0.03, z + Math.sin(a) * 0.34]], { w: 0.3, h: 0.012, st: 5, speed: 0 }));
    b.pipe("safe", ring([6.75, 0.04, -3.8], 1.0, [1.2, 0, 0], [0, 0, 1.75], 16), { r: 0.02, st: 5, speed: 0.4 });
    // the line the tree brought down, live on the ground; the ground around it can be live too
    const end = [-6.3, 0.04, -8.2];
    b.pipe("wire", [[POLE[0], 8.76, POLE[1]], [-4.5, 6.0, -8.95], [-4.6, 2.2, -8.75], [-4.75, 0.04, -8.6], [-5.6, 0.04, -8.45], end], { r: 0.03, st: 5, speed: 1.6 });
    b.emit("wire", { at: end, dir: [0, 1, 0], len: 0.45, spread: 0.25, n: 12, st: 5, speed: 0.9, size: 1.2 });
    b.pipe("wire", ring([-5.3, 0.04, -8.35], 1.35, [1, 0, 0], [0, 0, 1], 16), { r: 0.022, st: 5, speed: 0.6 });

    /* ---- labels */
    b.label("Wind", [0, 5.6, -7.5], 0); b.label("Corners pull hardest", [-4.85, roofY(4.15) + 0.05, 4.15], 0); b.label("Eaves and gable edges", [-OX, roofY(2.3), -2.3], 0); b.label("Along the ridge", [1.5, YR + 0.05, 0], 0);
    b.label("Tabs lifting at the eave", back(4.2, 0.4, 0.2), 1); b.label("Sealant strip", back(3.3, 2 * CE - 0.03, 0.06), 1); b.label("Torn off and carried away", [4.4, 8.5, -2.1], 1); b.label("Ridge caps lifting", [5.0, YR + 0.4, 0], 1);
    b.label("Siding peeling at the corner", [X0 - 0.5, 3.95, -3.95], 2); b.label("Soffit panel pushed in", [-4.45, 6.25, -4.1], 2); b.label("Wind pushes up from inside", [-3.2, roofY(2.4) - 0.3, -2.4], 2); b.label("Flashing lifting", [-2.4, 8.78, -0.9], 2);
    b.label("Branch over the roof", [-4.2, 8.15, -3.7], 3); b.label("Breaks at a weak joint", BRK, 3); b.label("Lands on the roof edge", FALLEN[1], 3);
    b.label("Patio umbrella and chairs", um, 4); b.label("Trampoline lifted", [TR[0], 3.4, -5.6], 4); b.label("Bin lids", [5.6, 2.3, -6.0], 4); b.label("Windows in the path", [1.3, 2.45, -4.02], 4);
    b.label("Look from the ground", [P[0], 1.8, P[2]], 5); b.label("Photograph the damage", frame[2], 5); b.label("Shingle pieces in the yard", [6.3, 0.05, -2.9], 5); b.label("Downed line: call the utility", [-4.6, 2.2, -8.75], 5);
    // overview only (st -1 keeps them off step 0); each links to the step with the same words
    b.label("Corners pull hardest", [OX - 0.5, roofY(4.15) + 0.05, 4.15], -1, { key: true }); b.label("Tabs lifting at the eave", back(4.6, 0.4, 0.2), -1, { key: true });
    b.label("Branch over the roof", [-4.2, 8.15, -3.7], -1, { key: true }); b.label("Trampoline lifted", [TR[0], 0.9, TR[1]], -1, { key: true });
  }
};

export const NEW_HAZARDS = [{
  id: "wind", name: "Wind damage", risk: "weather", when: "Chinooks and summer storms",
  icon: "M2 14.5 10 8l8 6.5M4.5 12.6V21h11v-8.4M13 5.5h5.5a2.2 2.2 0 1 0-2.2-2.2M15.5 9.5h4.5a2.2 2.2 0 1 1-2.2 2.2",
  blurb: "", signs: [], prevent: [], act: [],
  view: WIND
}];
