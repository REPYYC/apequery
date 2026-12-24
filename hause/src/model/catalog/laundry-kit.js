// The laundry room: the finished washer and dryer, the room around them, and the see-through outline of the machine
// next door. One unit is about 20 cm; the wall is at W, machines stand from BK to FR.
import { counter, cabinet, panelDoor, tap } from "./finish-kit.js";
import { ring } from "./furnace.js";

export const W = -3, BK = -2.2, FR = 1.6, X = 1.7, TOP = 5.0, PITCH = 3.8;
const off = { slide: [0, 0, 1.8] }, up = { slide: [0, 0.9, 0] };

// studs, floor and the outline of the machine beside this one
export function studs(b, x0, x1) {
  b.slab("floor", [(x0 + x1) / 2, -0.12, 0], [x1 - x0, 0.1, 6], 0x2c343c, { opacity: 0.6 }); for (let x = x0; x <= x1 + 0.01; x += 1.2) b.line([[x, 0, W], [x, 10.8, W]], 0x3a4550); b.line([[x0, 10.8, W], [x1, 10.8, W]], 0x3a4550);
}
export function neighbour(b, x, id, name) {
  b.part(id, () => { b.box([x, 2.65, (BK + FR) / 2], [X * 2, 4.7, FR - BK], 0x6b7684, { wire: true, edge: 0x6b7684 }); ring(b, [x, 2.85, FR + 0.05], 1.0, 0x8a96a2, "z"); ring(b, [x, 2.85, FR + 0.05], 0.8, 0x6b7684, "z"); b.box([x, 4.6, FR + 0.03], [2.9, 0.5, 0.05], 0x39424d, { wire: true, edge: 0x6b7684 }); }, { name, go: id });
}
// the breaker panel: which slots are lit, one or two
export function breakers(b, x, y, two) {
  b.box([x, y, W + 0.12], [1.1, 1.9, 0.22], 0x39424d); for (let k = 0; k < 5; k++) for (const e of [-0.22, 0.22]) { const hot = e < 0 && (k === 1 || (two && k === 2)); b.box([x + e, y + 0.6 - k * 0.28, W + 0.26], [0.34, 0.2, 0.06], hot ? 0xffc94a : 0x6b7684, hot ? { glow: true } : {}); }
}

// a closed machine: casing on layer 2, front, door and controls on layer 1. m names the parts, or go opens its own view
function body(f, x, { go, name, m = {}, round = "black", topLoad = false }) {
  const P = (k, n, q = {}) => ({ ...(go ? { go, name } : { ...(m[k] ? { part: m[k] } : {}), name: n }), ...q }), zm = (BK + FR) / 2, d = FR - BK;
  for (const e of [-1, 1]) f.box(2, [x + e * (X - 0.03), 2.65, zm], [0.06, 4.7, d], "white", P("side", name)); f.box(2, [x, 2.65, BK + 0.03], [X * 2 - 0.12, 4.7, 0.05], "steel", P("side", name));
  for (const e of [-1.35, 1.35]) f.cyl(2, [x + e, 0.15, FR - 0.35], 0.14, 0.3, "dark", P("feet", "Levelling foot"));
  if (topLoad) {
    f.box(1, [x, 2.65, FR + 0.02], [X * 2, 4.7, 0.08], "white", P("side", name, off)); f.box(1, [x, TOP + 0.03, zm + 0.35], [X * 2, 0.08, d - 0.7], "white", P("side", name, up)); f.box(1, [x, TOP + 0.12, zm + 0.45], [2.5, 0.1, 2.4], "black", P("door", "Lid", up)); f.box(1, [x, TOP + 0.4, BK + 0.4], [X * 2, 0.85, 0.7], "white", P("board", "Controls", up)); f.box(1, [x, TOP + 0.45, BK + 0.77], [2.7, 0.44, 0.04], "black", P("board", "Controls", up)); f.cyl(1, [x + 0.8, TOP + 0.45, BK + 0.85], 0.2, 0.16, "chrome", P("board", "Dial", { ...up, axis: "z" })); return;
  }
  f.box(2, [x, TOP + 0.02, zm], [X * 2, 0.06, d], "white", P("side", name));
  f.box(1, [x, 2.45, FR + 0.02], [X * 2, 4.3, 0.08], "white", P("side", name, off)); f.box(1, [x, 4.6, FR + 0.05], [X * 2, 0.66, 0.14], "white", P("board", "Controls", off));
  f.cyl(1, [x, 2.85, FR + 0.12], 1.12, 0.16, "chrome", P("door", "Door", { ...off, axis: "z", seg: 48 })); f.cyl(1, [x, 2.85, FR + 0.2], 0.96, 0.1, "dark", P("door", "Door", { ...off, axis: "z", seg: 48 })); f.cyl(1, [x, 2.85, FR + 0.27], 0.78, 0.08, round, P("door", "Door glass", { ...off, axis: "z", seg: 48, r2: 0.7 })); f.box(1, [x + 0.93, 2.85, FR + 0.3], [0.12, 0.5, 0.12], "chrome", P("door", "Door handle", off));
  f.box(1, [x + 0.55, 4.6, FR + 0.13], [1.5, 0.4, 0.03], "black", P("board", "Controls", off)); f.box(1, [x + 0.75, 4.62, FR + 0.15], [0.4, 0.14, 0.02], "led", P("board", "Time left", off)); f.cyl(1, [x - 0.02, 4.6, FR + 0.2], 0.2, 0.18, "chrome", P("board", "Dial", { ...off, axis: "z" }));
}
export function washerOutside(f, x, { go, topLoad = false } = {}) {
  body(f, x, { go, name: "Washer", topLoad, m: { side: "case", door: "door", board: "board", feet: "feet" } }); const o = go ? { go, name: "Washer" } : {};
  if (!topLoad) { f.box(1, [x - 1.1, 4.6, FR + 0.14], [0.95, 0.42, 0.05], "white", { ...(go ? {} : { part: "soap" }), name: "Soap drawer", ...off, ...o }); f.box(1, [x + 1.05, 0.72, FR + 0.08], [0.66, 0.5, 0.05], "white", { ...(go ? {} : { part: "filter" }), name: "Flap over the pump filter", ...off, ...o }); }
}
export function dryerOutside(f, x, { go } = {}) { body(f, x, { go, name: "Dryer", m: { side: "case", door: "door", board: "board", feet: "feet" } }); }

// the room itself, with cupboards above and a counter over the pair
export function laundryRoom(f, x0, x1, { cx0, cx1, top = true, panelX }) {
  const m = (x0 + x1) / 2, w = x1 - x0;
  f.box(3, [m, 5.4, W + 0.02], [w, 10.8, 0.08], "wall", { name: "Painted drywall" }); f.box(3, [m, -0.03, 0], [w, 0.06, 6.0], "hex", { name: "Tile floor" }); f.box(3, [m, 0.28, W + 0.12], [w, 0.56, 0.12], "white", { name: "Baseboard" }); f.box(3, [(cx0 + cx1) / 2, 6.35, W + 0.08], [cx1 - cx0, 2.3, 0.06], "tile", { name: "Wall tile" });
  for (let i = 0; i < 2; i++) { const c = (cx1 - cx0) / 2; cabinet(f, { x: cx0 + c * (i + 0.5), w: c, y0: 7.6, y1: 10.4, z0: W + 0.1, z1: -1.3, kick: false, upper: true }); }
  if (top) { counter(f, cx0, cx1, 5.24, W + 0.1, FR + 0.15); for (let k = 0; k < 3; k++) f.box(2, [cx1 - 1.0, 5.44 + k * 0.2, -0.6], [1.3, 0.18, 1.0], k % 2 ? "door" : "cloth", { name: "Folded towels" }); f.cyl(2, [cx1 - 2.3, 5.78, -1.4], 0.24, 0.86, "sky", { name: "Detergent" }); f.cyl(2, [cx1 - 2.3, 6.28, -1.4], 0.13, 0.16, "white", { name: "Detergent" }); }
  panelDoor(f, panelX, 6.0, W + 0.14, 0.9);
}
export function basket(f, x, z) { f.cyl(2, [x, 0.8, z], 0.62, 1.5, "oak", { name: "Laundry basket", r2: 0.78 }); f.cyl(2, [x, 1.6, z], 0.7, 0.24, "cloth", { name: "Laundry", r2: 0.45 }); }
export function tubSink(f, x, o = {}) { f.box(2, [x, 3.5, -1.75], [1.8, 1.5, 2.1], "white", { name: "Laundry sink", ...o }); f.box(2, [x, 4.27, -1.7], [1.5, 0.04, 1.6], "dark", { name: "Laundry sink", ...o }); for (const e of [-0.75, 0.75]) f.box(2, [x + e, 1.4, -0.85], [0.14, 2.8, 0.14], "white", { name: "Laundry sink" }); tap(f, x, 4.25, -2.65, { h: 1.1 }); }
