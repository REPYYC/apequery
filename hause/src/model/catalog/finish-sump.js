// The corner of the basement with the sump pit, closed up, and the lawn outside. Layers: 1 the lid and the covers,
// 2 the pipe, the battery and the soil outside, 3 walls, floor and grass. The soil under the floor goes with the lid.
import { pipe } from "./finish-mech.js";

export function sumpRoom(f, s, { PB, R, PX, RX, W0, W1, UP, GY, X0, X1, Z }) {
  const set = s.setup, ped = set.kind === "ped", batt = set.safe === "batt", jet = set.safe === "jet", near = set.end === "near", open = set.top === "open", H = 11.7, mid = (X0 + W0) / 2, lawn = (x) => GY - Math.max(0, x - W1) * 0.11;
  // the room: a painted back wall, the bare foundation at the right and a concrete floor
  f.box(3, [mid, H / 2, -Z - 0.05], [W0 - X0, H, 0.08], "wall", { name: "Painted drywall" }); f.box(3, [mid, -0.05, 0], [W0 - X0, 0.08, Z * 2], "quartz", { name: "Concrete floor" }); f.box(3, [mid, 0.28, -Z + 0.06], [W0 - X0, 0.56, 0.12], "white", { name: "Baseboard" });
  f.box(3, [(W0 + W1) / 2, 4.9, 0], [W1 - W0, 13.6, Z * 2], "board", { name: "Foundation wall" }); f.box(3, [W1 - 0.2, 12.5, 0], [0.5, 1.6, Z * 2], "cloth", { name: "Siding" }); f.box(3, [W0 + 0.35, 12.5, 0], [0.7, 1.6, Z * 2], "oak", { name: "Wood on top of the wall" });
  // the soil, cut like a cake, with grass on top
  f.box(2, [(W1 + X1) / 2 + 0.02, (PB + GY - 1.3) / 2, 0], [X1 - W1, GY - 1.3 - PB, Z * 2], "soil", { part: "gravel", name: "Soil beside the house" }); f.box(3, [(W1 + X1) / 2 + 0.02, GY - 0.92, 0], [X1 - W1 + 0.04, 0.96, Z * 2 + 0.08], "plant", { name: "Lawn, sloping away", rot: [0, 0, -0.11] });
  f.box(1, [(X0 + W0) / 2, (PB - 0.1) / 2, 0], [W0 - X0, -PB - 0.1, Z * 2], "soil", { name: "Soil under the floor" }); f.box(1, [(W0 + W1) / 2, (PB - 1.9) / 2, 0], [W1 - W0, -1.9 - PB, Z * 2], "soil", { name: "Soil under the floor" });
  // the pit from above
  const lx = open ? -3.2 : 0, lz = open ? 1.0 : 0;
  f.cyl(3, [0, 0.0, 0], R + 0.06, 0.03, "gap", { part: "basin", name: "Pit", seg: 44 }); f.cyl(1, [lx, 0.1, lz], R + 0.2, 0.14, "dark", { part: "lid", name: open ? "Lid left off" : "Sealed lid", slide: [0, 1.6, 0], seg: 44 });
  for (let k = 0; k < 6; k++) { const a = k / 6 * Math.PI * 2 + 0.3; f.cyl(1, [lx + Math.cos(a) * (R + 0.04), 0.19, lz + Math.sin(a) * (R + 0.04)], 0.08, 0.05, "chrome", { part: "lid", name: "Lid screw", slide: [0, 1.6, 0], seg: 10 }); }
  if (open) f.cyl(2, [0, 0.03, 0], R, 0.02, "water", { part: "basin", name: "Open pit", seg: 44 });
  if (ped) { f.cyl(2, [PX, 1.1, 0], 0.13, 2.2, "chrome", { part: "motor", name: "Stand" }); f.cyl(2, [PX, 3.0, 0], 0.62, 1.4, "dark", { part: "motor", name: "Motor" }); f.cyl(2, [PX, 3.78, 0], 0.5, 0.18, "steel", { part: "motor", name: "Motor" }); }
  // the pipe out, its flap, the clamps and the cord
  pipe(f, [[RX, 0.1, 0], [RX, UP, 0], [W0, UP, 0]], 0.2, "white", { part: "riser", name: "Pipe going up" }); f.cyl(2, [RX, 1.5, 0], 0.36, 0.8, "black", { part: "check", name: "Check valve" }); for (const y of [1.06, 1.94]) f.cyl(2, [RX, y, 0], 0.29, 0.14, "chrome", { part: "check", name: "Clamp" });
  f.cyl(2, [W0 - 0.05, UP, 0], 0.46, 0.1, "white", { part: "exit", name: "Sealed ring", axis: "x" }); f.cyl(2, [W1 + 0.07, UP, 0], 0.46, 0.1, "white", { part: "exit", name: "Sealed ring", axis: "x" });
  const ox = -0.9, oz = -Z + 0.06; f.box(1, [ox, 6.4, oz], [0.46, 0.76, 0.07], "white", { part: "outlet", name: "Outlet for the pump only", slide: [0, 0, 1] }); f.box(1, [ox, 6.22, oz + 0.14], [0.22, 0.22, 0.2], "dark", { part: "cord", name: "Plug", slide: [0, 0, 1] }); pipe(f, [[ox, 6.1, oz + 0.2], [ox, 4.6, oz + 0.2], [RX - 0.3, 4.6, oz + 0.2], [RX - 0.3, 4.6, 0], [RX - 0.3, ped ? 3.4 : 0.1, 0]], 0.05, "dark", { part: "cord", name: "Cord" });
  // outside: frost fitting and hose
  const fx = W1 + 0.62; pipe(f, [[W1, UP, 0], [fx, UP, 0], [fx, lawn(6.3) + 0.2, 0]], 0.2, "white", { part: "exit", name: "Pipe outside" }); f.cyl(1, [fx, UP - 0.55, 0], 0.33, 0.6, "dark", { part: "relief", name: "Frost fitting", slide: [0, 0, 1.4] });
  const end = near ? 6.9 : 11.9, n = near ? 2 : 24; for (let k = 0; k < n; k++) { const t = k / Math.max(1, n - 1), x = fx + (end - fx) * t; f.cyl(2, [x, lawn(x) + 0.2, Math.sin(t * Math.PI) * 0.5], k % 2 ? 0.24 : 0.2, (end - fx) / n * 1.15, "dark", { part: "hose", name: "Hose on the lawn", axis: "x", seg: 14 }); }
  // backup and alarm
  if (batt) { f.box(2, [-3.4, 0.24, -1.3], [2.0, 0.2, 1.4], "oak", { name: "Stand" }); f.box(2, [-3.4, 0.95, -1.3], [1.7, 1.2, 1.1], "black", { part: "battery", name: "Battery box" }); f.box(1, [-3.4, 1.62, -1.3], [1.8, 0.14, 1.2], "dark", { part: "battery", name: "Battery box lid", slide: [0, 1.2, 0] }); f.box(1, [-3.4, 5.6, -Z + 0.18], [1.1, 1.4, 0.32], "white", { part: "charger", name: "Charger", slide: [0, 0, 1.2] }); f.box(1, [-3.4, 5.95, -Z + 0.36], [0.6, 0.24, 0.02], "led", { part: "charger", name: "Charger light", slide: [0, 0, 1.2] }); pipe(f, [[-3.0, 4.9, -Z + 0.2], [-3.0, 1.7, -Z + 0.2], [-3.0, 1.7, -1.3]], 0.05, "dark", { part: "charger", name: "Battery cable" }); pipe(f, [[-0.72, 0.1, 0], [-0.72, 2.7, 0], [RX, 2.7, 0]], 0.13, "white", { part: "bpump", name: "Pipe from the backup pump" }); }
  if (jet) { pipe(f, [[-4.2, H, -2.2], [-4.2, 3.4, -2.2], [-4.2, 3.4, 0], [RX, 3.4, 0]], 0.13, "brass", { part: "jet", name: "Water-powered backup" }); f.cyl(2, [-0.72, 3.4, 0], 0.32, 0.9, "brass", { part: "jet", name: "Water-powered backup", axis: "x" }); pipe(f, [[-0.72, 0.1, 0], [-0.72, 3.4, 0]], 0.12, "white", { part: "jet", name: "Suction pipe" }); }
  f.box(1, [2.7, 4.6, -Z + 0.12], [0.7, 0.9, 0.22], "white", { part: "alarm", name: "High-water alarm", slide: [0, 0, 1] }); f.cyl(1, [2.7, 4.78, -Z + 0.25], 0.12, 0.04, "led", { part: "alarm", name: "Alarm light", axis: "z", slide: [0, 0, 1] });
  // what people keep down here, off the floor
  for (const y of [7.6, 9.4]) f.box(2, [2.55, y, -Z + 0.62], [3.0, 0.12, 1.1], "oak", { name: "Shelf" }); for (const [x, y, w, h, m] of [[1.7, 7.66, 0.9, 0.9, "oak"], [2.9, 7.66, 1.1, 0.7, "cloth"], [1.9, 9.46, 1.2, 0.8, "door"], [3.3, 9.46, 0.8, 1.0, "oak"]]) f.box(2, [x, y + h / 2, -Z + 0.64], [w, h, 0.8], m, { name: "Storage box" });
  f.cyl(2, [-3.9, 0.55, 1.5], 0.55, 1.05, "red", { name: "Bucket for the test", r2: 0.68 });
}
