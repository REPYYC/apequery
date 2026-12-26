// The sink in a finished kitchen. Layers: 1 doors and the front of the dishwasher, 2 cabinets, counter, sink, tap and the
// pipes under it, 3 walls and floor.
import { cabinet, counter, outlet, panelDoor, shell, windowOn } from "./finish-kit.js";
import { pipe } from "./finish-mech.js";

const W = -2.1, L = -1.05, R = 1.0, Z = -0.2, T = 4.54, D = 1.55;
export function sinkRoom(f, s) {
  const set = s.setup, z = W + 0.1, zf = 1.05, dis = set.waste === "disposer", drip = set.leak === "drip";
  shell(f, { x0: -5.65, x1: 5.75, y1: 9.6, z: W + 0.07, zf: 3.2, tile: [-5.6, 5.7, T, 6.4] });
  // cabinets, the dishwasher next door, and the counter with a hole for two bowls
  cabinet(f, { x: 0, w: 4.5, y0: 0, y1: 4.33, z0: z, z1: zf, name: "Sink cabinet" }); cabinet(f, { x: -3.93, w: 3.3, y0: 0, y1: 4.33, z0: z, z1: zf, drawer: true, name: "Cabinet" });
  const o = { go: "dishwasher", name: "Dishwasher", slide: [0, 0, 1.8] }; f.box(1, [3.85, 2.5, zf + 0.08], [2.94, 3.3, 0.18], "steel", o); f.box(1, [3.85, 4.22, zf + 0.07], [2.94, 0.18, 0.16], "black", o); f.cyl(1, [3.85, 3.75, zf + 0.42], 0.07, 2.3, "chrome", { ...o, axis: "x" }); for (const e of [-1, 1]) f.box(1, [3.85 + e, 3.75, zf + 0.28], [0.1, 0.1, 0.26], "chrome", o); f.box(1, [3.85, 0.42, zf - 0.4], [2.94, 0.8, 0.08], "dark", o);
  for (const e of [-1, 1]) f.box(2, [3.85 + e * 1.45, 2.35, -0.5], [0.05, 3.9, 2.9], "steel", { go: "dishwasher", name: "Dishwasher" });
  counter(f, -5.6, 5.45, T - 0.1, z, zf + 0.2, { hole: [-1.98, 1.93, -1.13, 0.73] });
  for (const x of [L, R]) { const q = { part: "bowl", name: "Bowl" }; f.box(2, [x, 3.53, Z], [1.85, 0.05, 1.85], "steel", q); for (const e of [-1, 1]) { f.box(2, [x + e * 0.92, 4.0, Z], [0.05, 0.96, 1.85], "steel", q); f.box(2, [x, 4.0, Z + e * 0.92], [1.85, 0.96, 0.05], "steel", q); } f.cyl(2, [x, 3.57, Z], 0.24, 0.04, dis && x === L ? "black" : "chrome", { part: dis && x === L ? "disposer" : "strainer", name: dis && x === L ? "Opening of the disposer" : "Basket strainer" }); }
  if (set.pipe === "fat") for (const x of [L, R]) f.box(2, [x, 4.05, Z], [1.78, 0.03, 1.78], "soil", { part: "stack", name: "Water that will not go down" });
  // the tap
  const t = { part: "tap", name: "Tap" }; f.cyl(2, [0, T + 0.05, -1.45], 0.25, 0.1, "chrome", t); pipe(f, [[0, T, -1.45], [0, T + 1.95, -1.45], [0.8, T + 1.95, -0.35], [0.8, T + 1.5, -0.35]], 0.12, "chrome", t); f.cyl(2, [0.8, T + 1.42, -0.35], 0.13, 0.1, "dark", { part: "aerator", name: "Aerator" }); f.cyl(2, [0.42, T + 0.55, -1.45], 0.05, 0.6, "chrome", { ...t, axis: "x" });
  if (set.filter !== "none") pipe(f, [[-1.0, T, -1.6], [-1.0, T + 1.0, -1.6], [-1.0, T + 1.0, -1.15]], 0.055, "chrome", { part: "mini", name: "Small tap for filtered water" });

  // what you see when the doors open
  if (dis) { const q = { part: "disposer", name: "Disposer" }; f.cyl(2, [L, 2.55, Z], 0.47, 1.1, "dark", q); f.cyl(2, [L, 3.24, Z], 0.3, 0.34, "chrome", q); f.cyl(2, [L, 1.97, Z + 0.22], 0.09, 0.08, "red", { part: "reset", name: "Reset button" }); outlet(f, 0.1, 2.95, W + 0.24, 1, "Outlet in the cabinet"); }
  const w = { part: "tee", name: "Slip joints" }, tr = { part: "trap", name: set.trap === "p" ? "Trap" : set.trap === "s" ? "S-shaped trap" : "Bendy drain hose" }, nut = (at, q, r = 0.2) => f.cyl(2, at, r, 0.16, "cloth", { ...q, seg: 10 });
  pipe(f, dis ? [[L + 0.45, 2.62, Z], [-0.2, 2.6, Z], [0.3, 2.4, Z], [R, 2.2, Z]] : [[L, 3.5, Z], [L, 2.72, Z], [-0.7, 2.55, Z], [0.3, 2.45, Z], [R, 2.2, Z]], 0.14, "white", w); pipe(f, [[R, 3.5, Z], [R, 1.75, Z]], 0.14, "white", w); for (const y of [3.2, 2.75, 1.85]) nut([R, y, Z], w);
  if (set.trap === "p") { pipe(f, [[R, 1.75, Z], [R, 1.12, Z], [R + 0.16, 0.95, Z], [D - 0.16, 0.95, Z], [D, 1.12, Z], [D, 1.66, Z], [D, 1.58, W + 0.15]], 0.15, "white", tr); nut([R, 1.4, Z], tr); nut([D, 1.36, Z], tr); }
  else if (set.trap === "s") pipe(f, [[R, 1.75, Z], [R, 1.12, Z], [R + 0.14, 0.98, Z], [1.32, 0.98, Z], [1.44, 1.15, Z], [1.44, 1.62, Z], [1.58, 1.78, Z], [1.74, 1.78, Z], [1.86, 1.62, Z], [1.86, 0.5, Z]], 0.15, "white", tr);
  else { pipe(f, [[R, 1.75, Z], [R + 0.02, 0.9, Z], [1.25, 0.62, Z], [1.48, 0.95, Z], [D, 1.6, Z - 0.1], [D, 1.58, W + 0.15]], 0.15, "cloth", tr); for (let k = 0; k < 6; k++) for (const [x, y] of [[R + 0.01, 1.7 - k * 0.14], [1.5 + k * 0.01, 1.0 + k * 0.1]]) f.cyl(2, [x, y, Z], 0.19, 0.05, "white", tr); }
  if (set.trap !== "s") f.cyl(2, [D, 1.58, W + 0.2], 0.3, 0.06, "chrome", { part: "arm", name: "Pipe into the wall", axis: "z" });
  const ax = set.trap === "s" ? 1.65 : D, az = set.trap === "s" ? Z : -1.5; if (set.vent === "aav") { pipe(f, [[ax, 1.7, az], [ax, 2.95, az]], 0.1, "white", { part: "aav", name: "Air valve" }); f.cyl(2, [ax, 3.12, az], 0.21, 0.4, "white", { part: "aav", name: "Air valve" }); }
  for (const [x, e, m, n] of [[-0.5, -0.1, "red", "Hot valve"], [0.75, 0.1, "chrome", "Cold valve"]]) { f.box(2, [x, 1.7, W + 0.38], [0.24, 0.26, 0.3], "brass", { part: "valves", name: n }); f.cyl(2, [x, 1.7, W + 0.6], 0.18, 0.1, m, { part: "valves", name: n, axis: "z" }); pipe(f, [[x, 1.8, W + 0.38], [x, 2.5, W + 0.45], [e * 2, 3.7, -1.5], [e, 4.4, -1.45]], 0.055, "steel", { part: "lines", name: "Supply hose" }); }
  pipe(f, [[0.05, 4.4, -1.45], [0.1, 3.0, -1.4], [0.24, 2.3, -1.35], [0.42, 2.3, -1.35], [0.5, 3.0, -1.4], [0.12, 4.4, -1.45]], 0.05, "dark", { part: "spray", name: "Pull-down hose" }); f.cyl(2, [0.33, 2.3, -1.35], 0.17, 0.34, "iron", { part: "spray", name: "Weight that pulls the hose back" });
  const h = { part: "hose", name: "Dishwasher hose" }; pipe(f, set.hose === "low" ? [[2.2, 0.7, -1.1], [1.95, 0.72, -1.0], [1.5, 2.8, -0.5], [R + 0.1, 2.9, Z]] : [[2.2, 0.7, -1.1], [2.02, 0.85, -1.1], [2.0, 3.9, -1.0], [1.85, 4.22, -0.8], [1.6, 4.0, -0.5], [1.45, 3.1, Z - 0.1], [R + 0.1, 2.9, Z]], 0.085, "iron", h);
  if (set.filter === "carbon") { f.cyl(2, [-1.75, 2.35, W + 0.5], 0.23, 1.3, "white", { part: "filter", name: "Filter cartridge" }); f.cyl(2, [-1.75, 3.08, W + 0.5], 0.27, 0.2, "skin", { part: "filter", name: "Filter cartridge" }); }
  if (set.filter === "ro") { for (const x of [-1.95, -1.6, -1.25]) { f.cyl(2, [x, 2.35, W + 0.5], 0.16, 1.3, "white", { part: "filter", name: "Filter cartridge" }); f.cyl(2, [x, 3.08, W + 0.5], 0.17, 0.2, "skin", { part: "filter", name: "Filter cartridge" }); } f.cyl(2, [-1.7, 1.05, -1.2], 0.44, 1.1, "ceramic", { part: "filter", name: "Tank of filtered water" }); f.cyl(2, [-1.7, 1.68, -1.2], 0.44, 0.18, "ceramic", { part: "filter", name: "Tank of filtered water", r2: 0.12 }); }
  if (drip) { f.box(2, [1.0, 0.605, 0], [1.9, 0.02, 1.4], "soil", { part: "floor", name: "Swollen, stained wood" }); f.box(2, [1.0, 0.62, 0.05], [0.9, 0.02, 0.7], "water", { part: "floor", name: "Puddle" }); } else { f.cyl(2, [0.3, 0.66, 0.45], 0.2, 0.12, "white", { part: "sensor", name: "Leak alarm" }); f.cyl(2, [0.3, 0.73, 0.45], 0.05, 0.02, "led", { part: "sensor", name: "Leak alarm" }); }

  // above the counter
  windowOn(f, 0, 7.75, W + 0.12, 3.8, 2.3); cabinet(f, { x: 3.85, w: 3.0, y0: 6.6, y1: 9.4, z0: z, z1: -0.4, kick: false, upper: true, name: "Wall cabinet" }); panelDoor(f, -4.6, 7.55, W + 0.3); outlet(f, 2.7, 5.6, W + 0.18);
  if (dis) { f.box(3, [-2.5, 5.7, W + 0.18], [0.44, 0.66, 0.05], "white", { part: "sw", name: "Switch for the disposer" }); f.box(3, [-2.5, 5.7, W + 0.23], [0.16, 0.3, 0.05], "cloth", { part: "sw", name: "Switch for the disposer" }); }
  f.cyl(2, [-2.35, T + 0.32, -1.3], 0.13, 0.62, "skin", { name: "Dish soap" }); f.cyl(2, [-2.35, T + 0.7, -1.3], 0.05, 0.16, "white", { name: "Dish soap" }); f.box(2, [-3.3, T + 0.09, -0.6], [1.5, 0.12, 1.1], "oak", { name: "Cutting board" }); f.box(2, [2.35, T + 0.08, -0.9], [0.5, 0.14, 0.34], "plant", { name: "Sponge" });
}
