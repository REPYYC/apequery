// The finished bathrooms. Layers: 1 glass, doors and mirrors, 2 tile, floor and fixtures, 3 what is under the tile
// (waterproof skin where it gets wet, drywall where it does not, and the wood subfloor).
import { F, C } from "./room-kit.js";
import { cabinet, counter, outlet, sink, tap } from "./finish-kit.js";

const s = 0.33, STOPS = ["Finished", "Doors off", "Tile off", "See inside"], OUT = [0, 0, 0.7];
const mid = (a, b) => (a + b) / 2;

// back wall, left wall and floor. wet: [x0, x1, y1] tiled part of the back wall; side: [z0, z1, y1] tiled part of the left wall
function shell(f, { x0, x1, z, zf, wet, side, tile = "tile", floor = "marble", pan = null }) {
  const h = C - F, y = mid(F, C), base = { name: "Baseboard" };
  f.box(3, [mid(x0, x1), y, z + 0.02], [x1 - x0, h, 0.04], "wall", { name: "Drywall" }); f.box(3, [x0 - 0.02, y, mid(z, zf)], [0.04, h, zf - z], "wall", { name: "Drywall" });
  f.box(3, [mid(x0, x1), F - 0.012, mid(z, zf)], [x1 - x0, 0.02, zf - z], "oak", { name: "Wood subfloor" }); f.box(2, [mid(x0, x1), F + 0.05, mid(z, zf)], [x1 - x0, 0.03, zf - z], floor, { name: "Tile floor" });
  if (pan) { f.box(2, [mid(pan[0], pan[1]), F + 0.056, mid(pan[2], pan[3])], [pan[1] - pan[0], 0.03, pan[3] - pan[2]], "hex", { name: "Shower floor" }); f.box(3, [mid(pan[0], pan[1]), F - 0.004, mid(pan[2], pan[3])], [pan[1] - pan[0], 0.02, pan[3] - pan[2]], "skin", { name: "Waterproof membrane" }); }
  if (wet) { const [a, b, t] = wet; f.box(3, [mid(a, b), F + t / 2 - 0.03, z + 0.05], [b - a - 0.08, t - 0.06, 0.02], "skin", { name: "Waterproof membrane" }); f.box(2, [mid(a, b), F + t / 2, z + 0.08], [b - a, t, 0.04], tile, { name: "Wall tile" }); }
  if (side) { const [a, b, t] = side; f.box(3, [x0 + 0.01, F + t / 2 - 0.03, mid(a, b)], [0.02, t - 0.06, b - a - 0.08], "skin", { name: "Waterproof membrane" }); f.box(2, [x0 + 0.04, F + t / 2, mid(a, b)], [0.04, t, b - a], tile, { name: "Wall tile" }); }
  const bx = wet ? wet[1] : x0; f.box(2, [mid(bx, x1), F + 0.16, z + 0.06], [x1 - bx, 0.2, 0.04], "white", base); const bz = side ? side[1] : z; f.box(2, [x0 + 0.03, F + 0.16, mid(bz, zf)], [0.04, 0.2, zf - bz], "white", base);
}
function toilet(f, x, z, hung) {
  const o = { name: "Toilet", go: "toilet" }, y = F + 0.06;
  if (hung) { f.box(2, [x, F + 1.05, z + 0.16], [1.1, 2.1, 0.24], "tile", { name: "False wall that hides the tank" }); f.box(2, [x, F + 1.95, z + 0.3], [0.38, 0.24, 0.03], "chrome", { name: "Flush plate" }); f.cyl(2, [x, F + 0.5, z + 0.7], 0.22, 0.4, "ceramic", { ...o, r2: 0.35 }); f.box(2, [x, F + 0.56, z + 0.42], [0.5, 0.34, 0.4], "ceramic", o); }
  else { f.cyl(2, [x, y + 0.33, z + 0.64], 0.25, 0.66, "ceramic", { ...o, r2: 0.35 }); f.box(2, [x, y + 0.35, z + 0.36], [0.42, 0.62, 0.5], "ceramic", o); f.box(2, [x, F + 1.02, z + 0.25], [0.76, 0.74, 0.32], "ceramic", { ...o, name: "Toilet tank" }); f.box(2, [x, F + 1.42, z + 0.25], [0.82, 0.07, 0.38], "ceramic", { name: "Tank lid" }); f.cyl(2, [x, F + 1.47, z + 0.25], 0.06, 0.03, "chrome", { name: "Flush button" }); }
  f.cyl(2, [x, F + 0.76, z + 0.66], 0.37, 0.05, "white", { ...o, name: "Toilet seat" }); f.box(2, [x, F + 0.76, z + 0.42], [0.62, 0.05, 0.32], "white", { ...o, name: "Toilet seat" });
  f.box(2, [x + 0.72, F + 0.95, z + 0.16], [0.28, 0.04, 0.08], "chrome", { name: "Paper holder" }); f.cyl(2, [x + 0.72, F + 0.86, z + 0.2], 0.09, 0.22, "cloth", { name: "Paper holder", axis: "x" });
}
function vanity(f, x, z, w, sinks) {
  const z0 = z + 0.1, z1 = z + 0.86, T = F + 1.3; cabinet(f, { x, w: w - 0.02, y0: F + 0.065, y1: F + 1.24, z0, z1, n: 4, s, name: "Vanity" });
  const m = mid(sinks[0], sinks[1]), hole = (c) => [c - 0.32, c + 0.32, z + 0.3, z + 0.72]; counter(f, x - w / 2 - 0.05, m, T, z0, z1 + 0.08, { s, hole: hole(sinks[0]) }); counter(f, m, x + w / 2 + 0.05, T, z0, z1 + 0.08, { s, hole: hole(sinks[1]) });
  for (const c of sinks) { sink(f, c, T, z + 0.51, 0.64, 0.42, { s, mat: "ceramic" }); tap(f, c, T + 0.03, z + 0.21, { s, h: 1.1, reach: 0.8 }); f.box(1, [c, F + 2.75, z + 0.12], [1.0, 1.6, 0.05], "dark", { name: "Mirror", slide: OUT }); f.box(1, [c, F + 2.75, z + 0.15], [0.9, 1.5, 0.02], "mirror", { name: "Mirror", slide: OUT }); f.box(2, [c, F + 3.74, z + 0.14], [0.7, 0.1, 0.12], "light", { name: "Mirror light" }); }
}
const rail = (f, x0, x1, y, z, name = "Towel bar") => { f.cyl(2, [mid(x0, x1), y, z + 0.18], 0.022, x1 - x0, "chrome", { axis: "x", name }); for (const x of [x0, x1]) f.cyl(2, [x, y, z + 0.13], 0.022, 0.12, "chrome", { axis: "z", name }); f.box(2, [mid(x0, x1), y - 0.42, z + 0.18], [(x1 - x0) * 0.7, 0.88, 0.07], "cloth", { name: "Towel" }); };
const plant = (f, x, y, z, k = 1) => { f.cyl(2, [x, y + 0.14 * k, z], 0.13 * k, 0.28 * k, "ceramic", { name: "Plant pot", r2: 0.17 * k }); [[0, 0.6, 0], [0.12, 0.45, 0.06], [-0.12, 0.5, -0.05], [0.02, 0.4, 0.13], [-0.05, 0.42, 0.1]].forEach(([a, h, c]) => f.cyl(2, [x + a * k, y + (0.26 + h / 2) * k, z + c * k], 0.02 * k, h * k, "plant", { r2: 0.1 * k, seg: 7, name: "Plant" })); };
const dial = (f, x, y, z, r = 0.16) => { f.cyl(2, [x, y, z + 0.12], r, 0.03, "chrome", { axis: "z", name: "Shower control" }); f.cyl(2, [x, y, z + 0.18], r * 0.4, 0.1, "chrome", { axis: "z", name: "Shower control" }); f.box(2, [x, y + r * 0.45, z + 0.22], [0.04, r, 0.03], "chrome", { name: "Shower control" }); };
// a pane of glass standing across x or z
const pane = (f, a, b, n = "Shower glass") => f.box(1, [mid(a[0], b[0]), mid(a[1], b[1]), mid(a[2], b[2])], [Math.max(0.03, b[0] - a[0]), b[1] - a[1], Math.max(0.03, b[2] - a[2])], "glass", { name: n, slide: OUT });

/* ------------------------------------------------------------------ a family bathroom */
export const wholeFinish = { stops: STOPS, unit: 1.6, cam: { at: [0, 2.7, -0.7], dist: 14, az: 0.42, el: 0.3 }, build(f) {
  const z = -3, tub = { name: "Bathtub", go: "shower" }; shell(f, { x0: -4.2, x1: 4.2, z, zf: 3, wet: [-4.2, -1.25, 4.05], side: [-3, -1.4, 4.05] });
  // tub: an apron, a rim and a hollow basin
  f.box(2, [-2.76, F + 0.46, -1.42], [2.76, 0.84, 0.05], "ceramic", tub); f.box(2, [-1.38, F + 0.46, -2.16], [0.05, 0.84, 1.5], "ceramic", tub); for (const [x, zz, w, d] of [[-2.75, -1.52, 2.8, 0.22], [-2.75, -2.82, 2.8, 0.18], [-1.47, -2.17, 0.24, 1.2], [-4.06, -2.17, 0.2, 1.2]]) f.box(2, [x, F + 0.9, zz], [w, 0.06, d], "ceramic", tub); f.box(2, [-2.75, F + 0.88, -2.17], [2.4, 0.02, 1.12], "water", { name: "Bath water" });
  dial(f, -1.55, F + 2.0, z); f.cyl(2, [-1.55, F + 1.2, z + 0.24], 0.05, 0.3, "chrome", { axis: "z", name: "Tub spout" }); f.cyl(2, [-1.55, F + 3.62, z + 0.28], 0.025, 0.38, "chrome", { axis: "z", name: "Shower arm" }); f.cyl(2, [-1.62, F + 3.52, z + 0.48], 0.17, 0.07, "chrome", { r2: 0.07, name: "Shower head" });
  f.cyl(1, [-2.77, F + 4.0, -1.42], 0.025, 2.8, "chrome", { axis: "x", name: "Shower rod" }); for (let k = 0; k < 9; k++) f.cyl(1, [-4.08 + k * 0.11, F + 2.14, -1.42 + (k % 2 ? 0.05 : -0.05)], 0.075, 3.7, k % 2 ? "cloth" : "white", { seg: 12, name: "Shower curtain", slide: OUT });
  toilet(f, 0.4, z); vanity(f, 2.6, z, 2.7, [1.95, 3.25]); outlet(f, 4.05, F + 1.75, z + 0.06, s, "Protected outlet"); rail(f, -0.95, -0.15, F + 2.75, z);
  f.box(2, [-2.6, F + 0.08, -0.8], [1.6, 0.04, 0.8], "cloth", { name: "Bath mat" }); plant(f, 2.6, F + 1.33, z + 0.3, 0.7); f.cyl(2, [2.95, F + 1.46, z + 0.24], 0.06, 0.24, "white", { name: "Soap" });
} };

/* ------------------------------------------------------------------ steam shower */
export const steamFinish = { stops: STOPS, unit: 1.6, cam: { at: [0.2, 3.0, -1.2], dist: 13.6, az: 0.42, el: 0.2 }, build(f) {
  const z = -3, x0 = -1.8, x1 = 1.8, z1 = -0.6, hi = C - 0.05, lo = C - 0.5, a = -Math.atan(0.45 / 2.4), mar = "marble";
  shell(f, { x0: -4.2, x1: 4.2, z, zf: 3, wet: [x0, x1, lo - F], tile: mar, floor: "floor", pan: [x0, x1, z + 0.1, z1] });
  // the thick wall beside the shower: painted outside, tiled inside. Its layers are pulled apart behind it
  f.box(2, [-3.02, mid(F, C), -1.77], [2.36, C - F, 2.34], "wall", { name: "Painted wall" }); f.box(2, [x0 - 0.0, mid(F, C) - 0.03, -1.77], [0.05, C - F - 0.08, 2.32], mar, { name: "Wall tile" });
  f.box(2, [0, mid(lo, hi), mid(z, z1)], [3.6, 0.05, 2.44], mar, { rot: [a, 0, 0], name: "Sloped, tiled ceiling" }); f.box(3, [0, mid(lo, hi) + 0.05, mid(z, z1) - 0.03], [3.5, 0.03, 2.34], "skin", { rot: [a, 0, 0], name: "Vapour membrane" });
  f.box(2, [-1.34, F + 0.42, -1.77], [0.86, 0.78, 2.32], mar, { name: "Bench" }); f.box(2, [-1.33, F + 0.84, -1.77], [0.9, 0.06, 2.32], "oak", { name: "Bench seat" });
  // glass on two sides, up to the ceiling
  pane(f, [x0, F + 0.07, z1], [-0.62, hi, z1]); pane(f, [-0.58, F + 0.07, z1], [0.68, hi, z1], "Sealed glass door"); pane(f, [0.72, F + 0.07, z1], [x1, hi, z1]); pane(f, [x1, F + 0.07, z + 0.1], [x1, lo, z1]);
  for (const x of [x0, -0.6, 0.7, x1]) f.box(1, [x, mid(F, hi), z1], [0.035, hi - F, 0.05], "dark", { name: "Door seal", slide: OUT }); f.box(1, [0, hi, z1], [3.6, 0.05, 0.06], "dark", { name: "Door seal", slide: OUT }); f.cyl(1, [0.5, F + 1.9, z1 + 0.12], 0.028, 0.8, "dark", { name: "Door handle", slide: OUT });
  f.box(2, [1.0, F + 2.4, z + 0.12], [0.28, 0.4, 0.04], "black", { name: "Steam control" }); f.box(2, [1.0, F + 2.46, z + 0.145], [0.16, 0.1, 0.02], "led", { name: "Steam control" }); f.cyl(2, [1.5, F + 0.55, z + 0.13], 0.1, 0.08, "chrome", { axis: "z", name: "Steam head" }); f.cyl(2, [0.2, F + 3.72, z + 0.26], 0.025, 0.36, "chrome", { axis: "z", name: "Shower arm" }); f.cyl(2, [0.2, F + 3.66, z + 0.45], 0.21, 0.05, "chrome", { name: "Shower head" }); dial(f, 0.2, F + 2.2, z); f.box(2, [0.2, F + 0.08, -1.5], [0.26, 0.02, 0.26], "chrome", { name: "Drain" });
  cabinet(f, { x: 3.4, w: 1.5, y0: F + 0.065, y1: F + 1.92, z0: z + 0.1, z1: -1.92, s, name: "Cabinet for the steam generator" }); counter(f, 2.6, 4.2, F + 1.96, z + 0.1, -1.86, { s });
  for (let k = 0; k < 4; k++) f.box(2, [3.15, F + 2.07 + k * 0.13, -2.45], [0.62, 0.12, 0.5], k % 2 ? "white" : "cloth", { name: "Towels" }); plant(f, 3.85, F + 1.99, -2.45); rail(f, 2.5, 3.6, F + 3.6, z);
  f.box(2, [0, F + 0.08, 0.2], [1.5, 0.04, 0.9], "cloth", { name: "Bath mat" });
  f.emit("steam", { at: [0, F + 2.6, -1.8], dir: [-0.3, 0.2, 0.05], len: 0.8, spread: 0.3, n: 110, speed: 0.12, size: 2, area: [2.6, 2.4, 1.5] });
} };

/* ------------------------------------------------------------------ a large ensuite */
export const ensuiteFinish = { stops: STOPS, unit: 1.6, cam: { at: [0, 2.4, -0.4], dist: 15.8, az: 0.5, el: 0.36 }, build(f) {
  const z = -3.2, tub = { name: "Freestanding tub" }, mar = "marble"; shell(f, { x0: -4.8, x1: 4.8, z, zf: 3.2, wet: [-4.8, -1.7, C - F], side: [z, -0.5, C - F], tile: mar, pan: [-4.75, -2.02, z + 0.1, -0.8] });
  pane(f, [-2.0, F + 0.07, z + 0.1], [-2.0, C - 0.5, -0.8]); f.box(1, [-2.0, mid(F, C - 0.5), -0.8], [0.04, C - 0.5 - F, 0.04], "chrome", { name: "Shower glass", slide: OUT });
  f.cyl(2, [-3.4, C - 0.36, z + 0.65], 0.03, 1.2, "chrome", { axis: "z", name: "Shower arm" }); f.cyl(2, [-3.4, C - 0.43, -2.0], 0.4, 0.06, "chrome", { name: "Rain head" }); [1.5, 2.1, 2.7].forEach((h) => f.cyl(2, [-4.71, F + h, -2.0], 0.1, 0.06, "chrome", { axis: "x", name: "Body jet" })); [-3.8, -3.4, -3.0].forEach((x) => dial(f, x, F + 2.0, z, 0.12)); f.box(2, [-3.4, F + 0.075, z + 0.2], [2.4, 0.02, 0.12], "chrome", { name: "Line drain" });
  for (const x of [0, 1.3]) { f.cyl(2, [x, F + 0.52, 1.4], 0.6, 0.92, "ceramic", { ...tub, r2: 0.7, seg: 40 }); f.cyl(2, [x, F + 0.985, 1.4], 0.6, 0.02, "water", { name: "Bath water", seg: 40 }); }
  f.box(2, [0.65, F + 0.52, 1.4], [1.3, 0.92, 1.28], "ceramic", tub); for (const e of [-1, 1]) f.box(2, [0.65, F + 0.94, 1.4 + e * 0.65], [1.3, 0.08, 0.1], "ceramic", tub); f.box(2, [0.65, F + 0.984, 1.4], [1.3, 0.02, 1.2], "water", { name: "Bath water" });
  f.cyl(2, [2.3, F + 0.82, 1.4], 0.05, 1.5, "chrome", { name: "Floor-mounted tap" }); f.cyl(2, [2.0, F + 1.55, 1.4], 0.04, 0.66, "chrome", { axis: "x", name: "Floor-mounted tap" }); f.cyl(2, [1.7, F + 1.48, 1.4], 0.04, 0.14, "chrome", { name: "Floor-mounted tap" });
  vanity(f, -0.4, z, 2.6, [-1.05, 0.25]); toilet(f, 2.0, z, true);
  f.cyl(2, [3.4, F + 0.38, z + 0.6], 0.23, 0.62, "ceramic", { name: "Bidet", r2: 0.35 }); f.box(2, [3.4, F + 0.4, z + 0.33], [0.4, 0.56, 0.46], "ceramic", { name: "Bidet" }); f.cyl(2, [3.4, F + 0.7, z + 0.62], 0.27, 0.02, "water", { name: "Bidet" }); f.cyl(2, [3.4, F + 0.82, z + 0.28], 0.035, 0.26, "chrome", { name: "Bidet tap" }); rail(f, 3.95, 4.55, F + 2.1, z);
  [0, 1, 2, 3, 4, 5].forEach((k) => f.box(2, [-4.66, F + 1.3 + k * 0.3, 1.2], [0.06, 0.05, 1.0], "chrome", { name: "Heated towel rail" })); for (const zz of [0.7, 1.7]) f.box(2, [-4.68, F + 2.05, zz], [0.06, 1.8, 0.05], "chrome", { name: "Heated towel rail" }); f.box(2, [-4.6, F + 2.1, 1.2], [0.07, 1.0, 0.7], "cloth", { name: "Warm towel" });
  f.box(2, [0.65, F + 0.08, 2.55], [1.6, 0.04, 0.7], "cloth", { name: "Bath mat" }); plant(f, 4.25, F + 0.07, 2.2, 1.7); plant(f, -0.4, F + 1.33, z + 0.3, 0.7);
} };

/* ------------------------------------------------------------------ the shower wall, one layer at a time */
export const layersFinish = { stops: ["Finished", "Tile off", "Membrane off", "See inside"], hold: true, unit: 1.6, cam: { at: [0, 2.9, -1.0], dist: 11.4, az: 0.5, el: 0.26 }, build(f) {
  const z = -3, h = C - F, y = mid(F, C), L = -3.4, skin = (layer, dz, mat, name, lift) => { const t = 0.05; f.box(layer, [0, y + lift / 2, z + dz], [6.8, h - lift, t], mat, { name }); f.box(layer, [L + dz - 0.06, y + lift / 2, -1.35], [t, h - lift, 3.3], mat, { name }); f.box(layer, [0, F + lift, -1.35], [6.8, t, 3.3], mat, { name }); };
  skin(3, 0.1, "board", "Cement board", 0.05); skin(2, 0.22, "skin", "Waterproof membrane", 0.14); skin(1, 0.42, "tile", "Tile and grout", 0.26);
  f.box(1, [0, F + 0.3, -1.35], [6.75, 0.03, 3.26], "hex", { name: "Shower floor" }); f.box(1, [0, F + 0.18, 0.3], [6.8, 0.36, 0.2], "quartz", { name: "Curb" });
  // the membrane folds up at the edge and is patched around the drain
  f.box(2, [0, F + 0.2, 0.28], [6.8, 0.26, 0.1], "skin", { name: "Membrane turned up at the edge" }); f.cyl(2, [1.3, F + 0.17, -1.2], 0.42, 0.02, "cloth", { name: "Patch around the drain" }); f.cyl(2, [1.3, F + 0.19, -1.2], 0.22, 0.04, "chrome", { name: "Drain" }); f.cyl(1, [1.3, F + 0.33, -1.2], 0.2, 0.03, "chrome", { name: "Drain" });
  for (let k = 0; k < 9; k++) for (const yy of [0.6, 1.8, 3.0, 4.0]) f.cyl(3, [-2.8 + k * 0.7, F + yy, z + 0.13], 0.03, 0.02, "dark", { axis: "z", seg: 8, name: "Screw" }); for (const x of [-1.4, 1.0]) f.box(3, [x, y, z + 0.13], [0.16, h - 0.1, 0.012], "cloth", { name: "Tape over the joint" });
  // fittings, a shelf, and the glass
  f.cyl(1, [-1.5, F + 3.82, z + 0.68], 0.025, 0.5, "chrome", { axis: "z", name: "Shower arm" }); f.cyl(1, [-1.5, F + 3.74, z + 0.9], 0.22, 0.05, "chrome", { name: "Shower head" }); f.cyl(1, [-1.5, F + 2.1, z + 0.46], 0.17, 0.03, "chrome", { axis: "z", name: "Shower control" }); f.cyl(1, [-1.5, F + 2.1, z + 0.53], 0.06, 0.12, "chrome", { axis: "z", name: "Shower control" });
  const nx = 1.4, ny = F + 2.5, n = { name: "Shelf set into the wall" }; f.box(1, [nx, ny, z + 0.455], [1.2, 0.8, 0.02], "dark", n); for (const e of [-1, 1]) { f.box(1, [nx + e * 0.62, ny, z + 0.48], [0.06, 0.9, 0.08], "quartz", n); f.box(1, [nx, ny + e * 0.42, z + 0.48], [1.3, 0.06, 0.08], "quartz", n); } [-0.3, 0, 0.26].forEach((d, k) => f.cyl(1, [nx + d, ny - 0.18 + k * 0.03, z + 0.54], 0.075, 0.42 + k * 0.06, ["white", "plant", "brass"][k], { name: "Bottle" }));
  f.box(1, [-1.7, F + 2.3, 0.3], [3.4, 3.9, 0.03], "glass", { name: "Shower glass" }); f.box(1, [0, F + 2.3, 0.3], [0.04, 3.9, 0.05], "dark", { name: "Shower glass" });
  f.box(2, [0, F + 0.05, 1.0], [6.8, 0.04, 1.2], "floor", { name: "Bathroom floor" }); f.box(3, [0, F, 1.0], [6.8, 0.03, 1.2], "oak", { name: "Wood subfloor" });
} };
