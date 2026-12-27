// The toilet in a finished bathroom, side on. Layers: 1 the tank lid and the seat, 2 the toilet and what stands in the
// room, 3 tile, walls and floor.
import { counter, cabinet } from "./finish-kit.js";
import { pipe } from "./finish-mech.js";

const XW = -4, W = -3.2, FZ = 1.35;
export function toiletRoom(f, s) {
  const set = s.setup, old = set.kind === "old", dual = set.kind === "dual", bidet = set.seat === "bidet", top = old ? 8.4 : 7.4, tw = old ? 2.5 : 2.2, x1 = 7.6, xm = (XW + x1) / 2, w = x1 - XW;
  // the room: tiled wall behind the toilet, painted wall at the side, tile floor
  f.box(3, [xm, 5.6, W], [w, 11.2, 0.1], "wall", { name: "Painted drywall" }); f.box(3, [xm, -0.07, 0], [w, 0.12, 6.5], "tile", { name: "Tile floor" }); f.box(3, [XW - 0.06, 5.6, 0], [0.12, 11.2, 6.5], "wall", { name: "Painted drywall" }); f.box(3, [XW + 0.03, 3.0, 0], [0.08, 6.0, 6.4], "marble", { name: "Wall tile" }); f.box(3, [xm, 0.4, W + 0.1], [w, 0.8, 0.12], "white", { name: "Baseboard" });

  // the tank and its lid
  const t = { part: "lid", name: "Tank" }; f.box(2, [-2.85, (4.05 + top) / 2, 0], [1.9, top - 4.05, tw * 2], "ceramic", t);
  f.box(1, [-2.85, top + 0.12, 0], [2.12, 0.24, tw * 2 + 0.24], "ceramic", { part: "lid", name: "Tank lid", slide: [0, 1.6, 0] });
  if (dual) for (const [z, r] of [[-0.14, 0.26], [0.26, 0.16]]) f.cyl(1, [-2.85, top + 0.27, z], r, 0.08, "chrome", { part: "lid", name: z < 0 ? "Button for a big flush" : "Button for a small flush", slide: [0, 1.6, 0] });
  else { const h = { part: "chain", name: "Handle" }; f.cyl(2, [-1.82, top - 0.55, 1.6], 0.18, 0.16, "chrome", { ...h, axis: "x" }); f.box(2, [-1.68, top - 0.62, 1.2], [0.12, 0.17, 0.95], "chrome", h); }
  // the bowl
  const b = { part: "water", name: "Bowl" }; for (const [y0, y1, r, r2] of [[0.3, 0.9, 1.14, 1.12], [0.9, 1.5, 1.12, 1.26], [1.5, 2.2, 1.26, 1.5], [2.2, 2.9, 1.5, 1.76], [2.9, 3.5, 1.76, 1.92], [3.5, 3.95, 1.92, 1.95]]) f.cyl(2, [1.22, (y0 + y1) / 2, 0], r, y1 - y0 + 0.01, "ceramic", { ...b, r2, seg: 48 }); f.box(2, [-1.3, 3.5, 0], [4.4, 0.95, 2.6], "ceramic", b); f.box(2, [-0.35, 1.7, 0], [3.0, 3.3, 1.5], "ceramic", b);
  f.cyl(2, [1.22, 0.16, 0], 1.24, 0.32, "ceramic", { ...b, r2: 1.14, seg: 40 }); f.box(2, [-0.5, 0.16, 0], [2.9, 0.32, 2.2], "ceramic", b); for (const z of [-0.98, 0.98]) f.cyl(2, [-0.95, 0.4, z], 0.17, 0.18, "white", { part: "bolts", name: "Cap over a floor bolt", r2: 0.1 });
  f.cyl(2, [1.22, 3.965, 0], 1.42, 0.02, "cloth", { ...b, seg: 48 }); f.cyl(2, [1.22, 3.98, 0], 0.85, 0.02, "water", { part: "water", name: "Water in the bowl", seg: 40 });
  // seat and cover
  const q = { part: bidet ? "bidet" : "seat", name: bidet ? "Bidet seat" : "Seat", slide: [0, 1.6, 0] }; for (const [y, h] of [[4.08, 0.14], [4.26, 0.16]]) { f.cyl(1, [1.24, y, 0], 1.96, h, "white", { ...q, seg: 48 }); f.box(1, [0.0, y, 0], [2.4, h, 3.3], "white", q); }
  if (bidet) { f.box(1, [-1.2, 4.4, 0], [1.1, 0.72, 3.7], "white", q); f.box(1, [-0.8, 4.77, 1.5], [0.4, 0.03, 0.36], "led", q); f.box(2, [XW + 0.12, 2.9, -2.5], [0.08, 1.0, 0.66], "white", { part: "bidet", name: "GFCI outlet for the seat" }); pipe(f, [[XW + 0.2, 2.7, -2.5], [-2.6, 2.7, -2.5], [-2.6, 4.2, -2.3], [-1.3, 4.2, -1.9]], 0.05, "white", { part: "bidet", name: "Cord" }); }

  // valve, hose, leak alarm
  const v = { part: "valve", name: "Shut-off valve" }; f.cyl(2, [XW + 0.12, 1.6, FZ + 0.35], 0.34, 0.08, "chrome", { ...v, axis: "x" }); f.cyl(2, [XW + 0.45, 1.6, FZ + 0.35], 0.12, 0.6, "chrome", { ...v, axis: "x" }); f.cyl(2, [XW + 0.7, 1.6, FZ + 0.72], 0.27, 0.13, "chrome", { ...v, axis: "z" });
  pipe(f, [[XW + 0.7, 1.7, FZ + 0.35], [XW + 0.7, 2.8, FZ + 0.35], [-2.85, 2.8, FZ + 0.35], [-2.85, 2.8, FZ], [-2.85, 4.05, FZ]], 0.09, "steel", { part: "hose", name: "Supply hose" }); f.cyl(2, [-2.85, 3.85, FZ], 0.23, 0.26, set.line === "plastic" ? "cloth" : "chrome", { part: "hose", name: set.line === "plastic" ? "Plastic nut" : "Metal nut", seg: 8 });
  f.cyl(2, [-2.9, 0.1, 2.3], 0.34, 0.18, "white", { part: "sensor", name: "Leak alarm" }); f.cyl(2, [-2.9, 0.2, 2.3], 0.08, 0.02, set.seal === "rock" ? "red" : "led", { part: "sensor", name: "Leak alarm" });
  if (set.seal === "rock") { f.cyl(2, [0.4, 0.005, 0.7], 1.7, 0.02, "soil", { part: "floor", name: "Stain around the base", seg: 40 }); }
  if (set.seal === "low") f.box(2, [xm, 0.02, 0], [w, 0.06, 6.4], "hex", { part: "flange", name: "New tile on top of the old floor" });

  // the rest of the room: paper, a bin with a lid, towels, a small vanity
  const p = { name: "Paper holder" }; f.box(2, [2.4, 4.6, W + 0.3], [1.5, 0.1, 0.5], "chrome", p); f.cyl(2, [2.4, 4.2, W + 0.55], 0.5, 1.05, "cloth", { ...p, axis: "x" }); f.cyl(2, [2.4, 4.2, W + 0.55], 0.16, 1.2, "oak", { ...p, axis: "x" });
  if (set.down === "paper") { const n = { part: "bend", name: "Bin with a lid, for wipes and pads" }; f.cyl(2, [-2.7, 0.95, -2.5], 0.6, 1.8, "steel", n); f.cyl(2, [-2.7, 1.92, -2.5], 0.62, 0.16, "dark", n); } else f.box(2, [-2.75, top + 0.42, -1.2], [0.8, 0.34, 1.4], "skin", { part: "bend", name: "Wipes. They belong in a bin" });
  f.cyl(2, [0.6, 7.9, W + 0.35], 0.07, 3.6, "chrome", { name: "Towel bar", axis: "x" }); f.box(2, [0.6, 6.9, W + 0.35], [2.4, 2.1, 0.2], "cloth", { name: "Towel" });
  cabinet(f, { x: 5.85, w: 3.1, y0: 0, y1: 7.6, z0: W + 0.1, z1: 0.9, s: 1.2, name: "Vanity" }); counter(f, 4.2, 7.55, 7.8, W + 0.1, 1.15, { s: 1.2 }); f.cyl(2, [5.85, 7.98, -0.9], 1.15, 0.34, "ceramic", { name: "Sink", r2: 1.3, seg: 40 }); pipe(f, [[5.85, 7.8, -2.5], [5.85, 9.6, -2.5], [5.85, 9.6, -1.5], [5.85, 9.3, -1.5]], 0.12, "chrome", { name: "Tap" });
}
