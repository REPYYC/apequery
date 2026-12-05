// Shared pieces of the teaching model: where things sit in the house, and builders for the parts several systems
// have in common (the duct network, the furnace cabinet, the outdoor unit, the water lines, the panel).
// Every builder takes the build context `b` (see main.js) and the step number(s) its parts belong to.
import { X0, X1, Z0, Z1, YB, Y1, Y2, Y3, roofY, YT, YU } from "../shell.js";
import { TONE, KIND } from "../kit.js";

export { X0, X1, Z0, Z1, YB, Y1, Y2, Y3, roofY, YT, YU, TONE, KIND };

// anchor points used for camera focus and labels
export const AT = {
  house: [0, 2.6, 0],
  mech: [-3.0, -1.2, -2.6],
  furnace: [-3.5, -1.3, -2.2],
  plenum: [-3.5, -0.1, -2.4],
  stat: [-0.62, Y1 + 1.45, 1.6],
  filter: [-3.0, -1.95, -2.4],
  outdoor: [-5.95, 0.6, -2.6],
  tank: [-1.8, -1.3, -3.3],
  chimney: [-2.4, roofY(0.2) + 0.9, -0.2],
  sidevent: [-5.3, 0.42, -1.5],
  panel: [4.85, -0.9, 2.5],
  meter: [5.14, 1.5, 2.5],
  gasmeter: [-5.3, 0.55, -3.7],
  watermain: [-0.8, -1.6, 3.6],
  stack: [2.3, 2.0, -3.8],
  kitchen: [1.3, Y1 + 0.9, -3.6],
  bath: [3.0, Y2 + 0.6, -3.4],
  laundry: [3.6, YB + 0.9, -3.5],
  sump: [4.4, YB, 0.6],
  cleanout: [1.8, YB, 3.3],
  street: [1.0, -2.6, 9.0],
  attic: [0, Y3 + 0.8, 0],
  upperhall: [-0.6, Y2 + 0.5, 1.2],
  mainhall: [-0.6, Y1 + 0.5, 1.2]
};

/* ------------------------------------------------------------------ forced air */
// registers: [x, floor y, z]
export const REGS_MAIN = [[-2.9, Y1, 3.55], [3.3, Y1, 3.55], [2.2, Y1, -3.1], [-1.9, Y1, -3.55]];
export const REGS_UP = [[-3.2, Y2, 3.55], [3.0, Y2, 3.55], [-3.2, Y2, -3.55], [3.4, Y2, -2.2]];

// supply trunk, branches, risers, registers; then the return side back to the filter. kind: "supply" | "cool"
export function ductwork(b, { kind = "supply", sup = 0, ret = 1, puffs = true } = {}) {
  const o = { st: sup, speed: 0.9 }, br = { r: 0.085, st: sup, speed: 0.9 };
  b.duct(kind, [[-3.22, YT, -2.4], [4.0, YT, -2.4]], { w: 0.5, h: 0.24, ...o });
  b.pipe(kind, [[-2.9, YT, -2.2], [-2.9, YT, 3.55], [-2.9, Y1, 3.55]], br);
  b.pipe(kind, [[3.3, YT, -2.2], [3.3, YT, 3.55], [3.3, Y1, 3.55]], br);
  b.pipe(kind, [[2.2, YT, -2.6], [2.2, YT, -3.1], [2.2, Y1, -3.1]], br);
  b.pipe(kind, [[-1.9, YT, -2.6], [-1.9, YT, -3.55], [-1.9, Y1, -3.55]], br);
  // riser in the centre wall, then the upper-floor trunk and its branches
  b.duct(kind, [[0.5, YT, -2.2], [0.5, YT, -0.2], [0.5, YU, -0.2]], { w: 0.34, h: 0.16, ...o });
  b.duct(kind, [[0.5, YU, -0.2], [-3.2, YU, -0.2]], { w: 0.34, h: 0.16, ...o });
  b.duct(kind, [[0.5, YU, -0.2], [3.4, YU, -0.2]], { w: 0.34, h: 0.16, ...o });
  b.pipe(kind, [[-3.2, YU, -0.2], [-3.2, YU, 3.55], [-3.2, Y2, 3.55]], br);
  b.pipe(kind, [[3.0, YU, -0.2], [3.0, YU, 3.55], [3.0, Y2, 3.55]], br);
  b.pipe(kind, [[-3.2, YU, -0.2], [-3.2, YU, -3.55], [-3.2, Y2, -3.55]], br);
  b.pipe(kind, [[3.4, YU, -0.2], [3.4, YU, -2.2], [3.4, Y2, -2.2]], br);
  [...REGS_MAIN, ...REGS_UP].forEach(([x, y, z]) => {
    b.glow([x, y + 0.02, z], [0.42, 0.03, 0.16], KIND[kind].c);
    if (puffs) b.emit(kind, { at: [x, y + 0.05, z], dir: [0, 1, 0], len: 1.5, spread: 0.22, n: 9, st: sup, speed: 0.32, size: 1.1 });
  });
  // return: hall grilles on both floors, down the stair wall, back along the basement ceiling to the filter
  const ro = { w: 0.5, h: 0.24, st: ret, speed: 0.8 };
  b.duct("ret", [[-0.6, Y2 + 0.5, 1.2], [-0.6, YT, 1.2]], { w: 0.4, h: 0.14, st: ret, speed: 0.8 });
  b.duct("ret", [[-0.6, YT, 1.2], [-0.6, YT, -1.3], [-2.6, YT, -1.3], [-2.6, -1.95, -1.3], [-2.6, -1.95, -2.4], [-3.17, -1.95, -2.4]], ro);
  [Y1, Y2].forEach((y) => {
    b.glow([-0.6, y + 0.5, 1.2], [0.04, 0.4, 0.7], KIND.ret.c);
    b.emit("ret", { at: [-2.0, y + 0.5, 1.2], dir: [1, 0, 0], len: 1.35, spread: 0.2, n: 9, st: ret, speed: 0.4, size: 1.0 });
  });
  b.glow([-3.14, -1.95, -2.4], [0.05, 0.5, 0.62], 0xe9f2d0);
}

// the cabinet in the mechanical room. type: "gas" | "elec" | "ah" (heat-pump air handler) | "geo"; coil adds the A-coil box.
// he: a condensing furnace (second heat exchanger). st: stages for the parts inside { fire, hx, air }, seen when the
// cabinet is turned to glass.
export function cabinet(b, { type = "gas", coil = false, he = true, st = {} } = {}) {
  const fire = st.fire || 0, hx = st.hx == null ? fire : st.hx, air = st.air || 0;
  b.box([-3.5, -1.45, -2.4], [0.62, 1.5, 0.75], type === "geo" ? 0x27323a : TONE.body);
  b.line([[-3.81, -1.72, -2.02], [-3.19, -1.72, -2.02]]); // blower compartment line
  b.glow([-3.5, -1.98, -2.02], [0.36, 0.2, 0.012], 0x33414f); // blower door
  if (coil) { b.box([-3.5, -0.47, -2.4], [0.64, 0.46, 0.77], 0x39424d); b.box([-3.5, 0.05, -2.4], [0.56, 0.58, 0.66], TONE.steel); }
  else b.box([-3.5, -0.18, -2.4], [0.56, 1.04, 0.66], TONE.steel);
  if (type === "gas") { b.glow([-3.5, -1.2, -2.02], [0.42, 0.07, 0.014], 0xff8a2a); b.glow([-3.5, -1.3, -2.02], [0.42, 0.03, 0.014], 0x4aa3ff); }
  if (type === "elec" || type === "ah") [0, 1, 2].forEach((i) => b.glow([-3.5, -1.02 - i * 0.12, -2.02], [0.42, 0.035, 0.014], type === "ah" ? 0x8a3a1a : 0xff5a2a));
  if (type === "geo") { b.glow([-3.5, -1.2, -2.02], [0.3, 0.3, 0.014], 0x1f5f52); b.cyl([-3.5, -1.2, -2.0], 0.12, 0.04, 0x5fe0a0, { axis: "z", glow: true }); }
  // ---- inside the cabinet
  // blower wheel at the bottom, and the path of the air up through the cabinet
  b.cyl([-3.5, -1.95, -2.4], 0.2, 0.34, 0x59636e, { axis: "x", seg: 14 }); b.fan([-3.5, -1.95, -2.2], 0.17, "z", 16);
  b.pipe("ret", [[-3.22, -1.95, -2.4], [-3.5, -1.95, -2.4], [-3.5, -1.62, -2.4], [-3.5, -0.74, -2.4]], { r: 0.1, st: air, speed: 0.9, to: "supply", legend: false });
  if (type === "gas" && st.fire !== false) {
    [-3.68, -3.5, -3.32].forEach((x) => {
      b.cyl([x, -1.27, -2.2], 0.03, 0.26, 0xff8a2a, { axis: "z", glow: true, edge: false, seg: 8 });
      // one tube of the primary heat exchanger per burner
      b.pipe("flue", [[x, -1.27, -2.1], [x, -1.27, -2.66], [x, -1.06, -2.66], [x, -1.06, -2.16], [x, -0.86, -2.16], [x, -0.86, -2.62]], { r: 0.034, st: fire, speed: 0.9, legend: false });
    });
    if (he) {
      // secondary heat exchanger down the back, the inducer fan, then out to the vent; condensate to the trap
      b.box([-3.5, -1.12, -2.72], [0.5, 0.42, 0.06], 0x5c7a86, { edge: 0x9fd8ff });
      b.pipe("flue", [[-3.5, -0.86, -2.62], [-3.5, -0.9, -2.72], [-3.5, -1.36, -2.72]], { r: 0.045, st: hx, speed: 0.7, to: "pvc", legend: false });
      b.cyl([-3.62, -1.46, -2.6], 0.08, 0.08, 0x59636e, { axis: "z", seg: 12 });
      b.pipe("pvc", [[-3.5, -1.36, -2.72], [-3.62, -1.46, -2.6], [-3.7, -1.46, -2.3], [-3.7, -0.9, -2.3], [-3.7, -0.9, -2.03]], { r: 0.04, st: hx, speed: 0.7, legend: false });
      b.pipe("melt", [[-3.4, -1.34, -2.72], [-3.4, -1.9, -2.6], [-3.5, -2.0, -2.1]], { r: 0.014, st: hx, speed: 0.4, legend: false });
    } else b.pipe("flue", [[-3.5, -0.86, -2.62], [-3.5, -0.95, -2.3], [-3.5, -0.95, -2.03]], { r: 0.05, st: hx, speed: 0.8, legend: false });
  }
  if (type === "elec" || type === "ah") [0, 1, 2].forEach((i) => b.cyl([-3.5, -1.0 - i * 0.14, -2.4], 0.025, 0.5, type === "ah" ? 0x8a3a1a : 0xff5a2a, { axis: "x", glow: true, edge: false, seg: 8 }));
  if (type === "geo") {
    b.cyl([-3.62, -1.25, -2.55], 0.13, 0.36, 0x1b2026, { seg: 14 });
    b.pipe("loopin", [[-3.8, -1.72, -2.75], [-3.3, -1.72, -2.75], [-3.3, -1.5, -2.75], [-3.3, -1.5, -2.25], [-3.3, -1.72, -2.25], [-3.8, -1.9, -2.6]], { r: 0.03, st: fire, speed: 0.5, to: "loopout", legend: false });
    b.pipe("hotgas", [[-3.62, -1.07, -2.55], [-3.62, -0.9, -2.4], [-3.4, -0.84, -2.4]], { r: 0.022, st: fire, speed: 0.8, legend: false });
  }
  if (coil) {
    // the A-shaped coil that sits in the air stream above the furnace or air handler
    b.box([-3.63, -0.47, -2.4], [0.035, 0.44, 0.66], 0x4f86a8, { rot: [0, 0, -0.5], edge: 0x9fd8ff });
    b.box([-3.37, -0.47, -2.4], [0.035, 0.44, 0.66], 0x4f86a8, { rot: [0, 0, 0.5], edge: 0x9fd8ff });
  }
}

// thermostat on the hall wall and its low-voltage wire to the equipment
export function thermostat(b, st = 0, to = [-3.5, -1.0, -2.02]) {
  b.glow(AT.stat, [0.03, 0.2, 0.26], KIND.ctrl.c);
  b.wire("ctrl", [AT.stat, [-0.62, 0.38, 1.6], [-0.62, 0.38, -1.0], [to[0], 0.38, -1.0], [to[0], 0.38, to[2] + 0.02], to], { st });
}

// gas meter on the back-left corner and the branch to the furnace (and, when asked, the rest of the house)
export function gasLine(b, st = 0, { all = false, street = false, tank = false, svc = st, meter = st, furnace = true } = {}) {
  b.box([-5.3, 0.6, -3.7], [0.3, 0.36, 0.34], TONE.steel); b.cyl([-5.3, 0.88, -3.7], 0.09, 0.1, 0x7a828c);
  const o = { r: 0.035, st, speed: 0.5 };
  if (street) {
    b.pipe("gas", [[-9.5, -1.0, 9.4], [9.5, -1.0, 9.4]], { r: 0.09, st: svc, speed: 0.35 });
    b.pipe("gas", [[-5.6, -1.0, 9.4], [-5.6, -1.0, -3.7], [-5.6, 0.4, -3.7], [-5.45, 0.4, -3.7]], { r: 0.04, st: svc, speed: 0.5 });
  }
  b.pipe("gas", [[-5.15, 0.45, -3.7], [-3.95, 0.45, -3.7]], { ...o, st: meter });
  if (furnace) b.pipe("gas", [[-3.95, 0.45, -3.7], [-3.95, -1.3, -3.7], [-3.95, -1.3, -2.5], [-3.81, -1.3, -2.5]], o);
  if (all || tank) { b.pipe("gas", [[-3.95, 0.45, -3.7], [-1.8, 0.45, -3.7]], o); b.pipe("gas", [[-1.8, 0.45, -3.7], [-1.8, -1.95, -3.7], [-1.8, -1.95, -3.58]], o); }
  if (all) {
    b.pipe("gas", [[-1.8, 0.45, -3.7], [3.2, 0.45, -3.7], [3.2, Y1 + 0.5, -3.7]], o);
    b.pipe("gas", [[-4.8, 0.45, -3.7], [-4.8, 0.45, 2.1], [-4.8, Y1 + 0.25, 2.1]], o);
  }
}

// the outdoor unit beside the house and its refrigerant line set. mode: "heat" | "cool"; to: where the lines end indoors
export function outdoorUnit(b, { st = 0, lines = st, liquid = lines, mode = "heat", to = [-3.81, -0.47, -2.5] } = {}) {
  b.box([-5.95, 0.03, -2.6], [1.25, 0.06, 1.25], 0x3a3f45, { edge: false });
  b.box([-5.95, 0.53, -2.6], [0.95, 0.94, 0.95], 0x2a3037);
  for (let i = 0; i < 6; i++) b.line([[-6.43, 0.18 + i * 0.14, -2.12], [-5.47, 0.18 + i * 0.14, -2.12]], 0x5c6672);
  b.fan([-5.95, 1.02, -2.6], 0.38, "y");
  const heat = mode === "heat";
  // inside the unit: the compressor, and the coil that wraps three sides
  b.cyl([-5.8, 0.34, -2.75], 0.15, 0.42, 0x15191e, { seg: 14 }); b.cyl([-5.8, 0.57, -2.75], 0.16, 0.03, KIND.hotgas.c, { glow: true, edge: false, seg: 14 });
  b.pipe(heat ? "coldgas" : "hotgas", [[-6.38, 0.2, -2.16], [-6.38, 0.2, -3.04], [-5.52, 0.2, -3.04], [-5.52, 0.55, -3.04], [-6.38, 0.55, -3.04], [-6.38, 0.55, -2.16], [-6.38, 0.88, -2.16], [-6.38, 0.88, -3.04], [-5.52, 0.88, -3.04]], { r: 0.02, st, speed: 0.7, legend: false });
  b.emit(heat ? "cool" : "supply", { at: [-5.95, 1.05, -2.6], dir: [0, 1, 0], len: 1.6, spread: 0.3, n: 16, st, speed: 0.45, size: 1.2 });
  b.emit("fresh", { at: [-7.2, 0.55, -2.6], dir: [1, 0, 0], len: 0.8, spread: 0.25, n: 8, st, speed: 0.5, size: 0.9 });
  if (lines == null) return;
  // big line (gas) and small line (liquid) through the rim, across the ceiling and down to the indoor coil
  const path = (dz, dy) => [[-5.47, 0.45 + dy, -2.5 + dz], [-4.4, 0.45 + dy, -2.5 + dz], [-4.4, to[1] + dy, -2.5 + dz], [to[0], to[1] + dy, to[2] + dz]];
  const big = path(0, 0), small = path(0.1, -0.06);
  if (heat) { b.pipe("hotgas", big, { r: 0.04, st: lines, speed: 0.8 }); b.pipe("liquid", small.slice().reverse(), { r: 0.022, st: liquid, speed: 0.6 }); }
  else { b.pipe("coldgas", big.slice().reverse(), { r: 0.04, st: lines, speed: 0.8 }); b.pipe("liquid", small, { r: 0.022, st: liquid, speed: 0.6 }); }
}

// condensate line from the cabinet to the floor drain
export function condensate(b, st = 0) {
  b.cyl([-2.9, YB + 0.01, -1.8], 0.1, 0.02, 0x59636e);
  b.pipe("drain", [[-3.5, -2.0, -2.02], [-3.5, -2.24, -1.9], [-2.9, -2.24, -1.8]], { r: 0.02, st, speed: 0.3 });
}

/* ------------------------------------------------------------------ electrical */
export const PANEL_TOP = [4.85, -0.45, 2.5];
// the main panel on the basement wall; o.sub draws the breaker rows brighter
export function panel(b, o = {}) {
  b.box([4.9, -0.9, 2.5], [0.14, 0.9, 0.5], 0x2c333b);
  for (let i = 0; i < 7; i++) { b.glow([4.82, -0.56 - i * 0.1, 2.4], [0.012, 0.05, 0.14], o.dim ? 0x4f4630 : 0xffc94a); b.glow([4.82, -0.56 - i * 0.1, 2.6], [0.012, 0.05, 0.14], o.dim ? 0x4f4630 : 0xffc94a); }
}
// route a cable from the panel along the basement ceiling to (x, z) and then up or down to y
export const fromPanel = (x, z, y) => [PANEL_TOP, [4.6, 0.42, 2.5], [4.6, 0.42, z], [x, 0.42, z], [x, y, z]];

/* ------------------------------------------------------------------ water */
// water service from the street, the cold trunk and (optionally) the hot side from the heater to every fixture
export function waterLines(b, { cold = 0, hot = 1, svc = cold, hoseSt = cold, street = true, hose = true, tankTop = -0.7, toTank = true, entry = true } = {}) {
  const c = { r: 0.032, st: cold, speed: 0.6 }, h = { r: 0.03, st: hot, speed: 0.6 };
  if (street) {
    b.pipe("cold", [[-9.5, -2.7, 9.9], [9.5, -2.7, 9.9]], { r: 0.1, st: svc, speed: 0.3 });
    b.pipe("cold", [[-0.8, -2.7, 9.9], [-0.8, -2.7, 3.6], [-0.8, -1.25, 3.6]], { r: 0.04, st: svc, speed: 0.6 });
    b.box([-0.8, -1.9, 3.6], [0.12, 0.12, 0.12], 0xc93a2a); // main shut-off
    b.cyl([-0.8, -1.55, 3.6], 0.1, 0.14, TONE.steel, { axis: "z" }); // meter
  }
  if (cold != null) {
    if (entry) b.pipe("cold", [[-0.8, -1.25, 3.6], [-0.8, 0.32, 3.6], [-0.8, 0.32, -3.0]], c);
    if (toTank) b.pipe("cold", [[-0.8, 0.32, -3.0], [-1.66, 0.32, -3.0], [-1.66, 0.32, -3.3], [-1.66, tankTop, -3.3]], c);
    // to the wet wall, then up: kitchen sink, then the bathroom above
    b.pipe("cold", [[-0.8, 0.32, -3.0], [2.05, 0.32, -3.0], [2.05, 0.32, -3.78], [2.05, Y2 + 0.3, -3.78]], c);
    b.pipe("cold", [[2.05, Y1 + 0.45, -3.78], [1.38, Y1 + 0.45, -3.78], [1.38, Y1 + 0.95, -3.7]], c);
    b.pipe("cold", [[2.05, Y2 + 0.3, -3.78], [4.9, Y2 + 0.3, -3.78], [4.9, Y2 + 0.75, -3.78]], c);
    b.pipe("cold", [[2.05, Y2 + 0.3, -3.78], [1.68, Y2 + 0.3, -3.78], [1.68, Y2 + 0.9, -3.72]], c);
    b.pipe("cold", [[2.88, Y2 + 0.3, -3.78], [2.88, Y2 + 0.55, -3.78]], c);
    b.pipe("cold", [[2.05, 0.32, -3.0], [3.5, 0.32, -3.0], [3.5, 0.32, -3.85], [3.5, YB + 1.15, -3.85]], c);
    if (hose) { b.pipe("cold", [[-0.2, 0.32, -3.0], [-0.2, 0.32, -4.12]], { ...c, st: hoseSt }); b.glow([-0.2, 0.32, -4.16], [0.1, 0.1, 0.08], KIND.cold.c); }
  }
  if (hot != null) {
    b.pipe("hot", [[-1.94, tankTop, -3.3], [-1.94, 0.26, -3.3], [-1.94, 0.26, -3.15], [2.18, 0.26, -3.15], [2.18, 0.26, -3.84], [2.18, Y2 + 0.24, -3.84]], h);
    b.pipe("hot", [[2.18, Y1 + 0.38, -3.84], [1.22, Y1 + 0.38, -3.84], [1.22, Y1 + 0.95, -3.7]], h);
    b.pipe("hot", [[2.18, Y2 + 0.24, -3.84], [4.78, Y2 + 0.24, -3.84], [4.78, Y2 + 0.75, -3.84]], h);
    b.pipe("hot", [[2.18, Y2 + 0.24, -3.84], [1.52, Y2 + 0.24, -3.84], [1.52, Y2 + 0.9, -3.72]], h);
    b.pipe("hot", [[2.18, 0.26, -3.15], [3.66, 0.26, -3.15], [3.66, 0.26, -3.9], [3.66, YB + 1.15, -3.9]], h);
  }
}

// the storage tank in the mechanical room (centre -1.8, -3.3). o.inside: "gas" | "elec" | "plain" draws what is in
// the tank (seen when it is turned to glass); o.st: stage for those parts
export function tankBody(b, color = TONE.white, o = {}) {
  const top = o.top == null ? -0.7 : o.top, st = o.st || 0;
  b.cyl([-1.8, -1.45, -3.3], 0.3, 1.5, color, { seg: 20 });
  b.cyl([-1.8, -2.24, -3.3], 0.34, 0.06, 0x3a3f45, { seg: 20, edge: false });
  if (!o.inside) return;
  // dip tube: cold water is delivered to the bottom; hot water is drawn from the top
  b.pipe("cold", [[-1.66, top, -3.3], [-1.66, -2.0, -3.3]], { r: 0.022, st, speed: 0.6, legend: false });
  b.pipe("hot", [[-1.94, -0.95, -3.3], [-1.94, top, -3.3]], { r: 0.022, st, speed: 0.6, legend: false });
  b.emit("hot", { at: [-1.8, -1.9, -3.3], dir: [0, 1, 0], len: 1.1, spread: 0.12, n: 12, st, speed: 0.25, size: 0.8, legend: false });
  b.line([[-1.8, -0.72, -3.18], [-1.8, -1.75, -3.18]], 0xc9d0d6); // anode rod
  if (o.inside === "gas") {
    b.cyl([-1.8, -2.12, -3.3], 0.2, 0.03, 0xff8a2a, { glow: true, edge: false, seg: 14 });
    b.pipe("flue", [[-1.8, -2.08, -3.3], [-1.8, -0.72, -3.3]], { r: 0.05, st, speed: 0.6, legend: false });
  }
  if (o.inside === "elec") [-1.05, -1.85].forEach((y) => b.cyl([-1.8, y, -3.2], 0.02, 0.36, 0xff5a2a, { axis: "z", glow: true, edge: false, seg: 8 }));
}

/* ------------------------------------------------------------------ ductless */
export const HEADS = [[-4.86, Y1 + 2.35, 0.6], [-4.86, Y2 + 2.3, 2.2], [-4.86, Y2 + 2.3, -2.2]];
// wall-mounted indoor heads and their line sets. mode: "heat" | "cool"; stages for the lines and for the room air
export function ductlessHeads(b, { mode = "heat", lines = 1, air = 2 } = {}) {
  const heat = mode === "heat";
  HEADS.forEach(([x, y, z], i) => {
    b.box([x, y, z], [0.24, 0.3, 0.95], 0xb9beba); b.glow([x + 0.13, y - 0.12, z], [0.012, 0.03, 0.8], 0x39424d);
    const run = [[-5.5, 0.85 + i * 0.07, -2.6], [-5.12 - i * 0.05, 0.85 + i * 0.07, -2.6], [-5.12 - i * 0.05, y, -2.6], [-5.12 - i * 0.05, y, z], [-4.98, y, z]];
    const small = run.map(([px, py, pz]) => [px, py - 0.07, pz + 0.05]);
    if (heat) { b.pipe("hotgas", run, { r: 0.032, st: lines, speed: 0.8 }); b.pipe("liquid", small.reverse(), { r: 0.018, st: lines, speed: 0.6 }); }
    else { b.pipe("liquid", small, { r: 0.018, st: lines, speed: 0.6 }); b.pipe("coldgas", run.slice().reverse(), { r: 0.032, st: lines, speed: 0.8 }); }
    b.emit(heat ? "supply" : "cool", { at: [x + 0.15, y - 0.15, z], dir: [1, -0.32, 0], len: 2.6, spread: 0.3, n: 16, st: air, speed: 0.3, size: 1.2, area: [0, 0, 0.7] });
    b.emit("ret", { at: [x + 1.1, y + 0.5, z], dir: [-1, -0.25, 0], len: 0.95, spread: 0.1, n: 5, st: air, speed: 0.3, size: 0.8, area: [0, 0, 0.7] });
  });
}
