// The shower and tub in a finished bathroom. Layers: 1 the curtain or the glass, 2 the tub and the fixtures, 3 tile, walls and floor.
import { pipe } from "./finish-mech.js";

const W = -3.9, ZB = -1.85, H = 12;
export function showerRoom(f, s) {
  const set = s.setup, walk = set.kind === "walk", two = set.mixer === "two", thermo = set.mixer === "thermo", panel = set.wall === "panel", split = set.joint === "split", glass = set.screen === "glass", cup = set.hold === "cup", x1 = 6.4, zf = 4, base = walk ? 0.45 : 2.4, wx = (W + 3.9) / 2, wall = panel ? "white" : "tile";
  // walls and floor
  f.box(3, [(W + x1) / 2, H / 2, ZB - 0.08], [x1 - W, H, 0.12], "wall", { name: "Painted drywall" }); f.box(3, [W - 0.08, H / 2, (ZB + zf) / 2], [0.12, H, zf - ZB], "wall", { name: "Painted drywall" }); f.box(3, [(W + x1) / 2, -0.05, (ZB + zf) / 2], [x1 - W, 0.08, zf - ZB], "hex", { part: "floor", name: "Tile floor" });
  const t = { part: "tile", name: panel ? "One-piece wall panel" : "Wall tile" }; f.box(3, [wx, (base + 10.8) / 2, ZB + 0.02], [3.9 - W, 10.8 - base, 0.1], wall, t); f.box(3, [W + 0.02, (base + 10.8) / 2, -0.02], [0.1, 10.8 - base, 3.66], wall, t); f.box(3, [5.2, 0.4, ZB + 0.04], [2.4, 0.8, 0.1], "white", { name: "Baseboard" }); f.box(3, [W + 0.04, 0.4, 2.9], [0.1, 0.8, 2.1], "white", { name: "Baseboard" });
  if (!panel) { f.box(3, [-1.6, 6.5, ZB + 0.09], [2.0, 1.6, 0.04], "dark", { name: "Shelf set into the wall" }); f.box(2, [-1.6, 5.74, ZB + 0.18], [2.0, 0.08, 0.26], "marble", { name: "Shelf set into the wall" }); } else f.box(2, [-1.6, 5.74, ZB + 0.24], [2.0, 0.1, 0.36], "white", { name: "Shelf" });
  for (const [x, h, m] of [[-2.2, 0.8, "white"], [-1.75, 0.65, "oak"], [-1.3, 0.9, "cloth"]]) f.cyl(2, [x, 5.78 + h / 2, ZB + 0.26], 0.13, h, m, { name: "Shampoo" });
  f.box(2, [wx, base + 0.03, ZB + 0.12], [3.86 - W, 0.09, 0.1], split ? "dark" : "white", { part: "caulk", name: split ? "Split joint" : "Soft joint" }); f.box(2, [W + 0.12, base + 0.03, 0], [0.1, 0.09, 3.5], split ? "dark" : "white", { part: "caulk", name: split ? "Split joint" : "Soft joint" });

  if (!walk) {
    const o = { part: "tub", name: "Tub" }; f.box(2, [-0.05, 1.16, 1.76], [7.64, 2.32, 0.1], "ceramic", o); for (const [x, z, w, d] of [[-0.05, 1.6, 7.64, 0.42], [-0.05, -1.58, 7.64, 0.46], [-3.6, 0, 0.56, 2.9], [3.46, 0, 0.64, 2.9]]) f.box(2, [x, 2.32, z], [w, 0.14, d], "ceramic", o);
    f.box(2, [-0.05, 0.5, 0], [6.5, 0.1, 2.8], "ceramic", o); f.box(2, [-0.05, 1.4, -1.36], [6.5, 1.8, 0.06], "ceramic", o); f.box(2, [-3.32, 1.4, 0], [0.06, 1.8, 2.8], "ceramic", o); f.box(2, [3.14, 1.4, 0], [0.06, 1.8, 2.8], "ceramic", o); f.box(2, [3.76, 1.16, 0], [0.08, 2.3, 3.5], "ceramic", o);
    f.cyl(2, [-3.26, 1.8, 0], 0.27, 0.07, "chrome", { part: "over", name: "Overflow plate", axis: "x" }); f.cyl(2, [-2.9, 0.62, 0], 0.24, 0.1, "chrome", { part: "stopper", name: "Stopper" });
  } else {
    f.box(2, [-0.05, 0.36, 1.78], [7.64, 0.74, 0.44], "marble", { part: "tub", name: "Low edge" }); f.box(2, [-0.05, 0.32, -0.1], [7.6, 0.14, 3.4], "hex", { part: "pan", name: "Sloped shower floor" }); f.cyl(2, [-2.9, 0.41, 0], 0.28, 0.05, "chrome", { part: "hair", name: "Drain" });
    f.box(2, [3.0, 1.35, -0.9], [1.4, 1.9, 1.7], "marble", { name: "Bench" });
  }
  // handle, spout and head on the left wall
  const l = { part: "limit", name: two ? "Hot and cold handles" : "Shower handle", axis: "x" }; if (two) for (const z of [-0.6, 0.6]) { f.cyl(2, [W + 0.12, 5, z], 0.25, 0.08, "chrome", l); f.cyl(2, [W + 0.32, 5, z], 0.08, 0.36, "chrome", l); for (const r of [0, Math.PI / 2]) f.box(2, [W + 0.5, 5, z], [0.12, 0.12, 0.54], "chrome", { ...l, rot: [r, 0, 0] }); }
  else { f.cyl(2, [W + 0.12, 5, 0], 0.56, 0.07, "chrome", l); f.cyl(2, [W + 0.3, 5, 0], 0.18, 0.3, "chrome", l); f.box(2, [W + 0.42, 4.76, 0], [0.12, 0.6, 0.14], "chrome", l); if (thermo) { f.cyl(2, [W + 0.24, 6.2, 0], 0.26, 0.32, "chrome", { ...l, name: "Temperature dial" }); f.box(2, [W + 0.41, 6.2, 0], [0.03, 0.12, 0.24], "led", { ...l, name: "Temperature dial" }); } }
  if (!walk) { f.cyl(2, [W + 0.5, 3.35, 0], 0.2, 0.96, "chrome", { part: "spout", name: "Tub spout", axis: "x" }); f.cyl(2, [W + 0.88, 3.2, 0], 0.14, 0.24, "chrome", { part: "spout", name: "Tub spout" }); f.cyl(2, [W + 0.74, 3.74, 0], 0.08, 0.36, "chrome", { part: "divert", name: "Shower knob" }); }
  f.cyl(2, [W + 1.26, 9.46, 0], 0.5, 0.14, "chrome", { part: "head", name: "Shower head", rot: [0, 0, 0.5], seg: 36 }); f.cyl(2, [W + 0.1, 10.2, 0], 0.22, 0.06, "chrome", { part: "riser", name: "Shower arm", axis: "x" }); pipe(f, [[W + 0.1, 10.2, 0], [W + 0.75, 10.2, 0], [W + 1.18, 9.62, 0]], 0.08, "chrome", { part: "riser", name: "Shower arm" });
  // grab bar
  const b = { part: "bar", name: cup ? "Suction handle" : "Grab bar" }; for (const x of cup ? [2.95, 1.65] : [3.4, 1.2]) { f.cyl(2, [x, 5.2, ZB + 0.26], 0.08, 0.38, cup ? "white" : "chrome", { ...b, axis: "z" }); f.cyl(2, [x, 5.2, ZB + 0.11], cup ? 0.36 : 0.25, 0.08, cup ? "dark" : "chrome", { ...b, axis: "z" }); } f.cyl(2, [2.3, 5.2, ZB + 0.44], 0.09, cup ? 1.5 : 2.3, cup ? "white" : "chrome", { ...b, axis: "x" });

  // curtain or glass
  const out = { part: "screen", slide: [0, 0, 2.4] }; if (glass) { const y0 = walk ? 0.75 : 2.4; f.box(1, [-1.9, y0 + 3.75, 1.66], [3.9, 7.5, 0.07], "glass", { ...out, name: "Glass panel" }); f.box(1, [0.06, y0 + 3.75, 1.66], [0.08, 7.5, 0.12], "chrome", { ...out, name: "Glass panel" }); f.box(1, [-1.9, y0 + 0.04, 1.66], [3.9, 0.1, 0.14], "chrome", { ...out, name: "Glass panel" }); }
  else { for (let k = 0; k < 13; k++) f.cyl(1, [1.75 + k * 0.165, 6.15, 1.7 + (k % 2 ? 0.1 : -0.1)], 0.14, 8.4, k % 2 ? "cloth" : "white", { ...out, name: "Shower curtain", seg: 12 }); f.cyl(1, [-0.05, 10.4, 1.7], 0.07, 7.7, "chrome", { ...out, name: "Curtain rod", axis: "x" }); }
  // the rest of the room
  f.box(2, [-0.9, 0.04, 2.9], [3.4, 0.1, 1.6], "cloth", { name: "Bath mat" }); f.cyl(2, [5.2, 7.2, ZB + 0.3], 0.06, 1.8, "chrome", { name: "Towel bar", axis: "x" }); f.box(2, [5.2, 5.9, ZB + 0.3], [1.4, 2.7, 0.16], "cloth", { name: "Towel" }); f.box(2, [5.2, 1.5, -0.6], [1.5, 0.14, 1.5], "oak", { name: "Stool" }); for (const x of [4.6, 5.8]) for (const z of [-1.2, 0]) f.box(2, [x, 0.72, z], [0.12, 1.44, 0.12], "oak", { name: "Stool" }); f.cyl(2, [5.2, 1.9, -0.6], 0.36, 0.64, "ceramic", { name: "Plant pot", r2: 0.42 }); for (let k = 0; k < 9; k++) { const g = k * 2.4; f.cyl(2, [5.2 + Math.cos(g) * 0.3, 2.6 + (k % 3) * 0.2, -0.6 + Math.sin(g) * 0.3], 0.07, 0.95, "plant", { name: "Plant", r2: 0.02, rot: [Math.sin(g) * 0.5, 0, -Math.cos(g) * 0.5] }); }
}
