// The furnace room and the utility room with everything closed up. Layers: 1 doors and covers, 2 cabinets, tanks, ducts
// and pipes, 3 walls and floor.
import { panelDoor, tap } from "./finish-kit.js";

const W = -3;
// painted wall, concrete floor and the way the room is trimmed
export function room(f, x0, x1, left) {
  const m = (x0 + x1) / 2, w = x1 - x0; f.box(3, [m, 5.4, W + 0.02], [w, 10.8, 0.08], "wall", { name: "Painted drywall" }); f.box(3, [m, -0.03, 0.3], [w, 0.06, 6.6], "quartz", { name: "Concrete floor" }); f.box(3, [m, 0.28, W + 0.12], [w, 0.56, 0.12], "white", { name: "Baseboard" });
  if (left) { f.box(3, [x0 - 0.04, 5.4, 0.3], [0.08, 10.8, 6.6], "wall", { name: "Outside wall" }); f.box(3, [x0 + 0.05, 0.28, 0.3], [0.1, 0.56, 6.6], "white", { name: "Baseboard" }); }
}
// a pipe that turns square corners
export function pipe(f, pts, r, mat, o = {}) {
  for (let i = 1; i < pts.length; i++) { const a = pts[i - 1], c = pts[i], k = [0, 1, 2].reduce((m, j) => (Math.abs(c[j] - a[j]) > Math.abs(c[m] - a[m]) ? j : m), 0), L = Math.abs(c[k] - a[k]); if (L < 0.01) continue; f.cyl(2, [(a[0] + c[0]) / 2, (a[1] + c[1]) / 2, (a[2] + c[2]) / 2], r, L + r * 0.9, mat, { ...o, axis: "xyz"[k], seg: 20 }); if (i > 1) f.cyl(2, a, r * 1.25, r * 2.5, mat, { ...o, axis: "xyz"[k], seg: 20 }); }
}
function tank(f, x, z, { o, elec = false, y1 = 8.0, r = 1.41 }) {
  const P = (part, name, q = {}) => ({ ...(o ? { go: o } : { part }), name, ...q }), front = { slide: [0, 0, 1.8] };
  f.cyl(2, [x, (0.55 + y1) / 2, z], r, y1 - 0.55, "white", P("jacket", "Water heater", { seg: 48 })); f.cyl(2, [x, y1 + 0.05, z], r * 1.01, 0.12, "dark", P("jacket", "Water heater", { seg: 48 })); f.cyl(2, [x, 0.5, z], r * 1.01, 0.12, "dark", P("jacket", "Water heater", { seg: 48 }));
  f.box(1, [x, 5.0, z + r + 0.01], [0.9, 1.3, 0.05], "cloth", P("jacket", "Label with the date", front)); f.box(1, [x, 5.42, z + r + 0.04], [0.9, 0.3, 0.02], "red", P("jacket", "Label with the date", front));
  if (elec) for (const y of [6.4, 2.9]) f.box(1, [x, y, z + r], [0.8, 1.3, 0.16], "cloth", P("tstat", "Thermostat cover", front));
  else f.box(1, [x - 0.1, 1.15, z + r - 0.02], [1.3, 0.7, 0.14], "cloth", P("burner", "Burner cover", front));
}
const DUCT = "steel";

export function furnaceRoom(f, s) {
  const set = s.setup, mid = set.kind === "mid", coil = set.add !== "none", y1 = coil ? 7 : 5.2, off = { slide: [0, 0, 1.8] }, D = 1.72;
  room(f, -6.6, 7.4, true);
  // the cabinet: thin sides, and two doors that lift off
  f.box(2, [0, 0.1, -0.1], [3.0, 0.18, 3.9], "dark", { part: "shell", name: "Base" });
  for (const e of [-1, 1]) f.box(2, [e * 1.33, 2.7, -0.1], [0.05, 5.0, 3.6], "cloth", { part: "shell", name: "Furnace" }); f.box(2, [0, 2.7, -1.88], [2.7, 5.0, 0.05], "cloth", { part: "shell", name: "Furnace" }); f.box(2, [0, 5.18, -0.1], [2.7, 0.06, 3.6], "cloth", { part: "shell", name: "Furnace" });
  f.box(1, [0, 1.37, D], [2.68, 2.26, 0.1], "cloth", { part: "door", name: "Fan door", ...off }); f.box(1, [0, 3.86, D], [2.68, 2.6, 0.1], "cloth", { part: "door", name: "Burner door", ...off });
  f.box(1, [0, 2.2, D + 0.06], [0.9, 0.16, 0.05], "dark", { part: "door", name: "Door handle", ...off }); f.box(1, [0.7, 3.62, D + 0.06], [0.44, 0.34, 0.03], "black", { part: "burner", name: "Window to the flame", ...off }); f.box(1, [-0.2, 2.02 - 0.5, D + 0.06], [0.2, 0.2, 0.03], "black", { part: "board", name: "Window to the status light", ...off }); f.box(1, [-0.2, 1.52, D + 0.08], [0.06, 0.06, 0.02], "led", { part: "board", name: "Status light", ...off });
  for (let k = 0; k < 5; k++) f.box(1, [-0.55, 4.3 + k * 0.13, D + 0.055], [1.0, 0.04, 0.02], "dark", { part: "door", name: "Burner door", ...off });
  // what stands on it, and the ducts
  if (coil) { f.box(2, [0, 6.1, -0.2], [2.7, 1.74, 3.3], DUCT, { part: "coil", name: "Cooling coil case" }); f.box(2, [0, 6.1, 1.47], [2.2, 1.3, 0.05], "cloth", { part: "coil", name: "Cooling coil case" }); pipe(f, [[1.35, 5.75, 0.9], [2.2, 5.75, 0.9], [2.2, 5.75, W + 0.3], [7.3, 5.75, W + 0.3]], 0.13, "iron", { part: "coil", name: "Cooling line" }); }
  f.box(2, [0, (y1 + 8.4) / 2, -0.2], [2.7, 8.4 - y1, 3.3], DUCT, { part: "plenum", name: "Supply duct" }); f.box(2, [3.0, 9.1, -0.6], [8.7, 1.4, 2.4], DUCT, { part: "plenum", name: "Supply duct" }); for (const x of [1.6, 3.6, 5.6]) f.box(2, [x, 9.1, -0.6], [0.09, 1.5, 2.5], DUCT, { part: "plenum", name: "Duct joint" }); for (const x of [2.8, 5.2]) f.cyl(2, [x, 10.25, 0.0], 0.3, 1.0, DUCT, { part: "plenum", name: "Branch to a room" });
  f.box(2, [-2.7, 5.5, -0.3], [1.5, 10.5, 2.8], DUCT, { part: "ret", name: "Return duct" }); f.box(2, [-1.65, 1.4, -0.3], [0.62, 2.3, 2.84], DUCT, { part: "ret", name: "Return duct" }); f.box(1, [-1.65, 1.4, 1.14], [0.5, 2.1, 0.06], set.filter === "none" ? "gap" : "cloth", { part: set.filter === "none" ? "ret" : "filter", name: set.filter === "none" ? "Empty filter slot" : "Filter slot", ...off });
  if (set.add === "both") { f.box(1, [-2.55, 7.6, 1.42], [1.05, 1.35, 0.6], "dark", { part: "humid", name: "Humidifier", ...off }); f.cyl(1, [-2.55, 7.75, 1.74], 0.2, 0.05, "white", { part: "humid", name: "Humidity dial", axis: "z", ...off }); }
  // exhaust and air
  if (mid) { pipe(f, [[1.3, 3.1, 1.35], [1.9, 3.1, 1.35], [1.9, 10.8, 1.35]], 0.24, DUCT, { part: "vent", name: "Metal exhaust pipe" }); }
  else { pipe(f, [[1.3, 3.1, 1.35], [1.9, 3.1, 1.35], [1.9, 10.1, 1.35], [-6.6, 10.1, 1.5]], 0.18, "white", { part: "vent", name: "Exhaust pipe" }); pipe(f, [[1.0, 5.2, 2.0], [1.0, 9.5, 2.0], [1.0, 9.5, 2.3], [-6.6, 9.5, 2.3]], 0.18, "white", { part: "intake", name: "Air pipe in" }); if (set.drain === "pump") { f.box(2, [2.7, 0.42, 1.6], [1.1, 0.6, 0.6], "dark", { part: "pump", name: "Drain pump" }); f.box(2, [2.55, 0.86, 1.6], [0.5, 0.28, 0.4], "cloth", { part: "pump", name: "Drain pump" }); } else pipe(f, [[1.35, 1.45, 1.4], [3.0, 1.45, 1.8], [3.0, 0.2, 1.8]], 0.06, "white", { part: "drain", name: "Drain hose" }); }
  f.cyl(2, [3.0, 0.02, 1.8], 0.42, 0.05, "chrome", { name: "Floor drain" });
  // gas, power and the thermostat
  pipe(f, [[2.5, 10.8, 0.75], [2.5, 3.5, 0.75]], 0.1, "steel", { part: "gasline", name: "Gas pipe" }); pipe(f, [[2.5, 4.3, 0.75], [1.35, 4.3, 0.75]], 0.1, "steel", { part: "gasline", name: "Gas pipe" }); f.box(2, [2.5, 6.0, 0.75], [0.3, 0.4, 0.3], "brass", { part: "gasoff", name: "Gas shut-off" }); f.box(2, [2.5, 6.12, 0.96], [0.14, 0.75, 0.07], "red", { part: "gasoff", name: "Gas shut-off" });
  panelDoor(f, -5.2, 5.4, W + 0.12); f.cyl(2, [-5.2, 8.7, W + 0.14], 0.08, 4.4, "steel", { part: "breaker", name: "Wire in a metal tube" });
  f.box(2, [-3.05, 5.6, 1.14], [0.46, 0.68, 0.06], "red", { part: "switch", name: "Furnace switch" }); f.box(2, [-3.05, 5.66, 1.2], [0.13, 0.26, 0.08], "white", { part: "switch", name: "Furnace switch" }); f.cyl(2, [-3.05, 8.3, 1.18], 0.06, 4.8, "steel", { part: "switch", name: "Wire in a metal tube" });
  // the water heater beside it
  tank(f, 5.4, -0.9, { o: "water-heater", y1: 7.6 }); const q = { go: "water-heater", name: "Water heater" }; for (const [x, m] of [[4.8, "brass"], [6.0, "brass"]]) f.cyl(2, [x, 8.0, -0.9], 0.1, 0.8, m, q); f.box(1, [5.6, 2.0, 0.68], [0.6, 0.7, 0.34], "dark", { ...q, ...off }); f.cyl(1, [5.6, 2.1, 0.88], 0.18, 0.1, "red", { ...q, ...off, axis: "z" });
}

export function tankRoom(f, s) {
  const set = s.setup, elec = set.kind === "elec", fan = set.kind === "fan", Z = -0.6, hy = 9.4, off = { slide: [0, 0, 1.8] }, y = "jacket";
  room(f, -5.2, 5.2, false); tank(f, 0, Z, { elec });
  if (set.pan === "yes") { f.cyl(2, [0, 0.1, Z], 1.85, 0.16, "steel", { part: "pan", name: "Pan", seg: 44 }); f.cyl(2, [1.3, 0.24, 0.9], 0.2, 0.12, "white", { part: "pan", name: "Leak alarm" }); } for (let k = 0; k < 3; k++) { const a = k / 3 * Math.PI * 2 + 0.5; f.cyl(2, [Math.cos(a), 0.3, Z + Math.sin(a)], 0.09, 0.44, "dark", { part: y, name: "Feet" }); }
  f.cyl(2, [-2.6, 0.02, 1.4], 0.42, 0.05, "chrome", { name: "Floor drain" });
  // water in and out
  pipe(f, [[5.2, hy, Z], [0.62, hy, Z], [0.62, 8.0, Z]], 0.11, "brass", { part: "coldoff", name: "Cold water pipe" }); f.box(2, [1.4, hy + 0.2, Z], [0.8, 0.09, 0.18], "red", { part: "coldoff", name: "Cold shut-off" });
  pipe(f, [[-0.62, 8.0, Z], [-0.62, hy, Z], [-4.0, hy, Z], [-4.0, hy, W + 0.3], [-4.0, 5.3, W + 0.3]], 0.11, "brass", { part: "hotline", name: "Hot water pipe" }); if (set.mix === "yes") { f.box(2, [-1.9, hy, Z], [0.5, 0.46, 0.46], "chrome", { part: "mix", name: "Mixing valve" }); f.cyl(2, [-1.9, hy + 0.34, Z], 0.16, 0.24, "dark", { part: "mix", name: "Mixing valve" }); }
  if (set.exp === "yes") { f.cyl(2, [2.5, 8.45, Z], 0.48, 0.95, "water", { part: "exp", name: "Expansion tank", seg: 36 }); f.cyl(2, [2.5, 9.02, Z], 0.48, 0.2, "water", { part: "exp", name: "Expansion tank", r2: 0.14, seg: 36 }); f.cyl(2, [2.5, 9.24, Z], 0.08, 0.3, "brass", { part: "exp", name: "Expansion tank" }); }
  f.box(2, [1.7, 7.35, Z], [0.3, 0.56, 0.3], "brass", { part: "relief", name: "Relief valve" }); f.box(2, [1.7, 7.68, Z + 0.12], [0.09, 0.06, 0.55], "chrome", { part: "relief", name: "Relief valve" }); f.cyl(2, [1.7, 3.8, Z], 0.1, 6.6, "brass", { part: "relpipe", name: "Relief pipe" });
  f.cyl(1, [-0.75, 2.0, Z + 1.42], 0.11, 0.4, "brass", { part: "drainv", name: "Drain valve", axis: "z", ...off });
  // heat
  if (!elec) {
    f.box(1, [0.3, 2.1, 1.05], [0.75, 0.85, 0.5], "dark", { part: "control", name: "Gas control", ...off }); f.cyl(1, [0.3, 2.2, 1.35], 0.24, 0.14, "red", { part: "control", name: "Heat dial", axis: "z", ...off }); f.box(1, [-0.1, 1.2, Z + 1.5], [0.4, 0.24, 0.02], "black", { part: "pilot", name: "Window to the flame", ...off });
    pipe(f, [[2.3, 10.8, 0.7], [2.3, 1.35, 0.7]], 0.1, "steel", { part: "gasoff", name: "Gas pipe" }); pipe(f, [[2.3, 2.1, 0.9], [0.7, 2.1, 1.05]], 0.09, "steel", { part: "gasoff", name: "Gas pipe" }); f.box(2, [2.3, 4.4, 0.7], [0.3, 0.4, 0.3], "brass", { part: "gasoff", name: "Gas shut-off" }); f.box(2, [2.3, 4.52, 0.92], [0.14, 0.75, 0.07], "red", { part: "gasoff", name: "Gas shut-off" });
    if (fan) { f.box(2, [0, 8.4, Z], [1.35, 0.62, 1.15], "dark", { part: "pvfan", name: "Vent fan" }); f.cyl(2, [0, 8.4, Z + 0.64], 0.4, 0.2, "iron", { part: "pvfan", name: "Vent fan", axis: "z" }); pipe(f, [[0, 8.7, Z], [0, 10.2, Z], [5.2, 10.2, Z]], 0.2, "white", { part: "vent", name: "Exhaust pipe" }); }
    else { f.cyl(2, [0, 8.55, Z], 0.64, 0.34, "steel", { part: "hood", name: "Draft hood", r2: 0.28 }); for (let k = 0; k < 4; k++) { const a = k * 1.57 + 0.78; f.box(2, [Math.cos(a) * 0.52, 8.25, Z + Math.sin(a) * 0.52], [0.06, 0.36, 0.06], "steel", { part: "hood", name: "Draft hood" }); } f.cyl(2, [0, 9.3, Z], 0.26, 1.3, "steel", { part: "vent", name: "Exhaust pipe" }); f.cyl(2, [1.8, 10.2, Z], 0.26, 3.7, "steel", { part: "vent", name: "Exhaust pipe", rot: [0, 0, -Math.PI / 2 + 0.165] }); f.cyl(2, [3.6, 10.6, Z], 0.27, 0.6, "steel", { part: "vent", name: "Exhaust pipe" }); }
  } else { panelDoor(f, 3.6, 5.8, W + 0.12); pipe(f, [[3.4, 6.9, W + 0.16], [3.4, 10.4, W + 0.16]], 0.08, "steel", { part: "breaker", name: "Wire in a metal tube" }); pipe(f, [[0.3, 10.8, Z + 0.4], [0.3, 8.1, Z + 0.4]], 0.09, "steel", { part: "tstat", name: "Wire in a metal tube" }); }
  // a laundry sink, to have a tap in the room
  const c = -4.0; f.box(2, [c, 2.1, -1.75], [1.9, 4.1, 2.1], "door", { name: "Laundry sink cabinet" }); f.box(1, [c, 2.1, -0.66], [1.8, 3.9, 0.08], "door", { name: "Cabinet door", ...off }); f.cyl(1, [c + 0.7, 2.9, -0.5], 0.04, 0.9, "brass", { name: "Cabinet door", ...off }); f.box(2, [c, 4.22, -1.75], [2.0, 0.16, 2.2], "ceramic", { name: "Laundry sink" }); f.box(2, [c, 4.31, -1.6], [1.5, 0.03, 1.4], "dark", { name: "Laundry sink" }); tap(f, c, 4.3, -2.55, { h: 1.0 });
}
