// Overland flooding: water running across the lot from the street and the back lane, into the basement through its
// lowest openings and up the floor drain; what that means for the wiring and the gas appliances; and what protects a
// house. Adds a side door at grade on the right wall (a common side entry with a landing inside): its threshold is one
// of the low openings water finds. Key labels use step -1 so they show in the overview only, not on the first step.
import { X0, X1, Z0, Z1, YB, TONE, KIND, panel, PANEL_TOP, tankBody, gasLine } from "./common.js";

const FY = 0.22, WY = YB + 0.6; // the flood's surface outside, about 20 cm over the lawn; the water in the basement
const DZ = 1.45; // centre of the side door on the right wall
// the protections start a hair past step 5, so the start of each one leaves no sliver on screen while step 4 is shown
const S5 = 5.01;

const FLOOD = {
  steps: [
    { t: "Water comes across the ground", d: "Overland flooding is water running across the land: rain falling faster than the storm sewers can take it, or snowmelt running over frozen ground. Here it comes off the street and the back lane and spreads across the lot toward the house, where it pools against the walls.", at: [0.5, 0.8, 1.4], dist: 23.5, az: 0.42, el: 0.55 },
    { t: "It finds the lowest openings", d: "Water runs to the lowest way in. It overflows the window wells and pours through the basement windows, runs over the threshold of a side door at grade and down into the basement, and pushes through cracks in the foundation wall.", at: [4.8, -0.6, 0.8], dist: 11.5, az: 0.75, el: 0.25 },
    { t: "The basement fills from every direction", d: "Water pours in at the windows, the door and the cracks at once, and the level rises across the whole floor. The same storm overloads the city sewer, so sewage comes up through the floor drain too. Floodwater mixed with sewage carries bacteria, so anything porous it soaks is usually thrown out.", at: [0.2, -1.6, 0.2], dist: 13, az: 0.62, el: 0.55 },
    { t: "Water and electricity", d: "Outlets, the furnace's wiring and the electrical panel sit in or just above the water, and water touching live wiring can carry current. Shut the power off at the panel only if you can reach it standing on a dry floor. Otherwise stay out of the basement and call the electric utility to cut the power.", at: [1.0, -1.1, 0.55], dist: 13.3, az: -1.45, el: 0.35 },
    { inside: true, t: "Gas appliances after a flood", d: "The furnace and water heater stand on the basement floor. Water and silt get into the water heater's burner and gas valve and the furnace's blower and controls, and the damage cannot be seen. Leave them off until a licensed technician has inspected them; the controls are usually replaced, sometimes the whole unit.", at: [-2.6, -1.5, -2.8], dist: 7, az: 0.45, el: 0.25 },
    { t: "What protects a house", d: "Ground that slopes away from the walls and covers on the window wells keep shallow water out. A backwater valve stops the sewer pushing up the floor drain, and a sump pump with a battery backup keeps running when the power fails. The furnace, water heater and panel sit above the likely water line, and valuables are stored up high.", at: [1.5, -0.9, 0.0], dist: 17, az: 0.62, el: 0.45 }
  ],
  build(b) {
    const water = KIND.storm.c;
    // ---- 0 the flood on the lot: deepest along the street and the lane it comes from, and against the walls
    const sheet = (x0, z0, x1, z1, g) => b.heat([x0, FY, z0], [x1, FY, z0], [x1, FY, z1], [x0, FY, z1], 0, { color: water, gain: g });
    sheet(-11, 8.4, 11, 11.5, 0.75); sheet(-11, 5.2, 11, 8.4, 0.42); sheet(-11, -9.5, 11, -8.5, 0.75); sheet(-11, -8.5, 11, -5.2, 0.42);
    sheet(-11, -5.2, -6.2, 5.2, 0.42); sheet(6.2, -5.2, 11, 5.2, 0.42);
    sheet(-6.2, Z1, 6.2, 5.2, 0.7); sheet(-6.2, -5.2, 6.2, Z0, 0.7); sheet(-6.2, Z0, X0, Z1, 0.7); sheet(X1, Z0, 6.2, Z1, 0.7);
    // where it runs: off the street and the lane, toward the walls and the openings
    const run = (pts) => b.pipe("storm", pts.map(([x, z]) => [x, FY + 0.02, z]), { r: 0.026, st: 0, speed: 0.5 });
    [[-9, -4.2], [-4.6, -2.0], [-0.4, 0.3], [4.4, 3.4]].forEach(([x0, x1]) => run([[x0, 10.8], [x1, Z1 + 0.6]]));
    [[-9, -4.0], [-3.2, -1.4], [2.6, 1.4]].forEach(([x0, x1]) => run([[x0, -9.3], [x1, Z0 - 0.35]]));
    run([[10.5, -9.3], [7.6, -5.2], [5.62, -2.2]]); run([[10.5, 10.8], [7.8, 5.0], [5.4, DZ]]);
    b.emit("storm", { at: [0, FY + 0.05, 9.0], dir: [0, 0, -1], len: 4.6, spread: 0.08, n: 56, st: 0, speed: 0.3, size: 1.5, area: [21, 0, 0.8] });
    b.emit("storm", { at: [0, FY + 0.05, -8.9], dir: [0, 0, 1], len: 4.6, spread: 0.08, n: 56, st: 0, speed: 0.3, size: 1.5, area: [21, 0, 0.8] });

    // ---- 1 the lowest openings: two window wells, the side door at grade, a crack in the front wall
    b.box([3.4, -0.25, 4.28], [1.3, 0.74, 0.56], 0x3a424c, { wire: true, edge: 0x8f9aa6 });
    b.box([5.28, -0.25, -2.2], [0.56, 0.74, 1.3], 0x3a424c, { wire: true, edge: 0x8f9aa6 });
    b.pipe("storm", [[3.4, FY, 5.0], [3.4, 0.14, 4.56], [3.4, -0.3, 4.3], [3.4, -0.3, 3.92], [3.4, YB + 0.03, 3.5]], { r: 0.05, st: 1, speed: 0.7 });
    b.emit("storm", { at: [3.4, -0.32, 3.9], dir: [0, -1, -0.2], len: 1.9, spread: 0.06, n: 14, st: 1, speed: 0.6, size: 1.1, area: [0.9, 0, 0] });
    b.pipe("storm", [[5.9, FY, -2.2], [5.56, 0.14, -2.2], [5.3, -0.3, -2.2], [4.92, -0.3, -2.2], [4.5, YB + 0.03, -2.2]], { r: 0.05, st: 1, speed: 0.7 });
    b.emit("storm", { at: [4.9, -0.32, -2.2], dir: [-0.2, -1, 0], len: 1.9, spread: 0.06, n: 14, st: 1, speed: 0.6, size: 1.1, area: [0, 0, 0.9] });
    // the side door: over the threshold onto the landing, then down to the basement floor
    b.box([X1, 1.17, DZ], [0.05, 2.1, 0.9], 0x4a525d, { wire: true, edge: 0x9aa5b1 }); b.box([X1 + 0.03, 0.11, DZ], [0.18, 0.03, 0.96], TONE.steel, { edge: false });
    b.pipe("storm", [[5.8, FY, DZ], [5.08, 0.16, DZ], [4.6, 0.12, DZ], [4.6, YB + 0.03, DZ - 0.25]], { r: 0.05, st: 1, speed: 0.7 });
    b.emit("storm", { at: [5.5, 0.18, DZ], dir: [-1, -0.05, 0], len: 1.0, spread: 0.05, n: 12, st: 1, speed: 0.5, size: 1.1, area: [0, 0, 0.8] });
    // a shrinkage crack in the front wall, with wet soil pushing water through it
    b.line([[2.42, -0.05, Z1 + 0.01], [2.35, -0.7, Z1 + 0.01], [2.47, -1.4, Z1 + 0.01], [2.39, -2.25, Z1 + 0.01]], 0x9fd8ff);
    b.emit("storm", { at: [1.9, -0.1, 4.45], dir: [0, -1, 0], len: 1.3, spread: 0.06, n: 12, st: 1, speed: 0.35, size: 1.0, area: [1.5, 0, 0.25] });
    b.emit("storm", { at: [2.42, -1.2, 4.45], dir: [0, 0, -1], len: 0.7, spread: 0.04, n: 10, st: 1, speed: 0.3, size: 1.0, area: [0.12, 1.7, 0] });
    b.pipe("storm", [[2.42, -1.3, 3.97], [2.39, YB + 0.03, 3.95], [2.3, YB + 0.03, 3.3]], { r: 0.02, st: 1, speed: 0.3 });

    // ---- 2 the basement filling: water at about 0.6 m, spreading from each way in, and sewage up the floor drain
    b.heat([X0 + 0.05, WY, Z0 + 0.05], [X1 - 0.05, WY, Z0 + 0.05], [X1 - 0.05, WY, Z1 - 0.05], [X0 + 0.05, WY, Z1 - 0.05], 0, { color: water, gain: 0.5 });
    b.pipe("storm", [[X0 + 0.06, WY, Z0 + 0.06], [X1 - 0.06, WY, Z0 + 0.06], [X1 - 0.06, WY, Z1 - 0.06], [X0 + 0.06, WY, Z1 - 0.06], [X0 + 0.06, WY, Z0 + 0.06]], { r: 0.025, st: 2, speed: 0.3 });
    b.emit("storm", { at: [0, YB + 0.05, 0], dir: [0, 1, 0], len: 0.55, spread: 0.05, n: 56, st: 2, speed: 0.14, size: 1.1, area: [9.4, 0, 7.4] });
    [[3.4, 3.5, 0, -1], [4.5, -2.2, -1, 0], [4.6, DZ - 0.25, -1, 0], [2.3, 3.3, 0, -1]].forEach(([x, z, dx, dz]) => b.emit("storm", { at: [x, YB + 0.08, z], dir: [dx, 0.1, dz], len: 2.2, spread: 0.5, n: 10, st: 2, speed: 0.3, size: 1.1 }));
    b.cyl([-2.9, YB + 0.01, -1.8], 0.1, 0.02, 0x59636e);
    b.pipe("storm", [[-9.5, -3.2, 9.0], [9.5, -3.2, 9.0]], { r: 0.16, st: 2, speed: 0.9 });
    b.pipe("drain", [[1.8, -3.15, 9.0], [1.8, -2.84, 3.9], [1.8, -2.75, 1.5], [-2.9, -2.6, -1.8], [-2.9, YB + 0.05, -1.8]], { r: 0.045, st: 2, speed: 0.6 });
    b.emit("drain", { at: [-2.9, YB + 0.05, -1.8], dir: [0, 1, 0], len: 0.7, spread: 0.2, n: 20, st: 2, speed: 0.5, size: 1.2 });

    // ---- 3 wiring in the water: outlets and the furnace's circuit; the utility can cut the power at the meter
    panel(b);
    b.cyl([5.14, 1.5, 2.5], 0.15, 0.14, 0xb9beba, { axis: "x", seg: 12 }); b.box([5.08, 1.25, 2.5], [0.1, 0.3, 0.24], TONE.steel);
    b.wire("wire", [[5.3, -0.9, 8.4], [5.3, -0.9, 2.5], [5.3, 1.25, 2.5], [5.14, 1.25, 2.5]], { st: 3, r: 0.03 });
    b.wire("wire", [[5.14, 1.3, 2.5], [5.14, 0.42, 2.5], [4.9, 0.42, 2.5], [4.9, -0.45, 2.5]], { st: 3, r: 0.03 });
    [[2.4, YB + 0.35, Z1 - 0.04, [0.09, 0.13, 0.03]], [X1 - 0.04, YB + 0.35, -0.5, [0.03, 0.13, 0.09]]].forEach(([x, y, z, s]) => b.glow([x, y, z], s, KIND.wire.c));
    b.wire("wire", [PANEL_TOP, [4.6, 0.42, 2.5], [4.6, 0.42, 3.9], [2.4, 0.42, 3.9], [2.4, YB + 0.35, 3.9]], { st: 3 });
    b.wire("wire", [PANEL_TOP, [4.6, 0.42, 2.5], [4.6, 0.42, -0.5], [4.93, 0.42, -0.5], [4.93, YB + 0.35, -0.5]], { st: 3 });
    b.wire("wire", [PANEL_TOP, [4.6, 0.42, 2.5], [4.6, 0.42, -1.95], [-3.25, 0.42, -1.95], [-3.25, -1.75, -1.95], [-3.25, -1.75, -2.05]], { st: 3 });
    b.emit("surge", { at: [2.4, YB + 0.35, 3.85], dir: [0, 0, -1], len: 0.8, spread: 0.35, n: 12, st: 3, speed: 0.7, size: 1.1 });
    b.emit("surge", { at: [4.85, YB + 0.35, -0.5], dir: [-1, 0, 0], len: 0.8, spread: 0.35, n: 12, st: 3, speed: 0.7, size: 1.1 });
    b.emit("surge", { at: [-3.25, -1.85, -1.9], dir: [0, 0, 1], len: 0.7, spread: 0.3, n: 10, st: 3, speed: 0.7, size: 1.1 });

    // ---- 4 the gas appliances, switched off: burners, valves and controls below the waterline, tagged until checked
    b.box([-3.5, -1.45, -2.4], [0.62, 1.5, 0.75], TONE.body); b.box([-3.5, -0.18, -2.4], [0.56, 1.04, 0.66], TONE.steel);
    b.line([[-3.81, -1.72, -2.02], [-3.19, -1.72, -2.02]]); b.glow([-3.5, -1.98, -2.02], [0.36, 0.2, 0.012], 0x33414f);
    [-3.68, -3.5, -3.32].forEach((x) => b.cyl([x, -1.27, -2.2], 0.03, 0.26, 0xc0703a, { axis: "z", glow: true, edge: false, seg: 8 }));
    b.cyl([-3.5, -1.95, -2.4], 0.2, 0.34, 0x59636e, { axis: "x", seg: 12 }); b.box([-3.27, -1.75, -2.06], [0.14, 0.1, 0.02], 0x2f7f5a, { glow: true, edge: false });
    tankBody(b); b.cyl([-1.8, -2.12, -3.3], 0.2, 0.03, 0xc0703a, { glow: true, edge: false, seg: 12 }); b.box([-1.8, -1.95, -3.64], [0.16, 0.16, 0.1], 0x39424d);
    gasLine(b, 4, { tank: true });
    b.emit("storm", { at: [-1.8, -2.15, -3.3], dir: [0, 1, 0], len: 0.4, spread: 0.12, n: 10, st: 4, speed: 0.2, size: 0.9, legend: false });
    b.emit("storm", { at: [-3.5, -2.1, -2.4], dir: [0, 1, 0], len: 0.4, spread: 0.15, n: 10, st: 4, speed: 0.2, size: 0.9, legend: false });
    [[-3.3, -1.0, -2.0], [-1.8, -1.0, -2.98]].forEach(([x, y, z]) => b.duct("hot", [[x, y + 0.09, z], [x, y - 0.09, z]], { w: 0.01, h: 0.12, st: 4, speed: 0, legend: false }));

    // ---- 5 what protects it, in green
    // ground sloped away from the walls: a contour at the foot of the wall, a lower one 1.8 m out, hatching downhill
    const ring = (o, y) => b.pipe("safe", [[X0 - o, y, Z0 - o], [X1 + o, y, Z0 - o], [X1 + o, y, Z1 + o], [X0 - o, y, Z1 + o], [X0 - o, y, Z0 - o]], { r: 0.025, st: S5, speed: 0.4 });
    ring(0.08, 0.26); ring(1.8, 0.04);
    const fall = (x, z, dx, dz) => b.pipe("safe", [[x, 0.26, z], [x + dx * 1.72, 0.04, z + dz * 1.72]], { r: 0.02, st: S5, speed: 0.6 });
    [-4.2, -2.8, -1.4, 0.1, 4.4].forEach((x) => fall(x, Z1 + 0.08, 0, 1)); [-4.2, -2.8, -1.4, 0, 1.4, 2.8, 4.2].forEach((x) => fall(x, Z0 - 0.08, 0, -1));
    [-3.4, -0.7, 2.4].forEach((z) => fall(X1 + 0.08, z, 1, 0)); [-3.1, -1.55, 0, 1.55, 3.1].forEach((z) => fall(X0 - 0.08, z, -1, 0));
    [[0, Z1 + 0.3, 0, 1, 9, 0], [0, Z0 - 0.3, 0, -1, 9, 0], [X1 + 0.3, 0, 1, 0, 0, 7], [X0 - 0.3, 0, -1, 0, 0, 7]].forEach(([x, z, dx, dz, ax, az]) =>
      b.emit("storm", { at: [x, 0.26, z], dir: [dx, -0.12, dz], len: 1.6, spread: 0.04, n: 10, st: S5, speed: 0.4, size: 1.0, area: [ax, 0, az], legend: false }));
    // covers on the window wells
    b.duct("safe", [[2.7, 0.16, 4.3], [4.1, 0.16, 4.3]], { w: 0.66, h: 0.05, st: S5, speed: 0.3 });
    b.duct("safe", [[5.28, 0.16, -2.9], [5.28, 0.16, -1.5]], { w: 0.66, h: 0.05, st: S5, speed: 0.3 });
    // a backwater valve in the main drain, with its access riser to the floor
    b.duct("safe", [[1.8, -2.76, 2.72], [1.8, -2.76, 3.28]], { w: 0.34, h: 0.3, st: S5, speed: 0.4 });
    b.duct("safe", [[1.8, -2.6, 3.0], [1.8, YB + 0.02, 3.0]], { w: 0.26, h: 0.26, st: S5, speed: 0.4 });
    // the sump: pit and pump, its discharge well out on the lot, and a battery backup above the water
    b.cyl([4.4, YB - 0.38, 0.6], 0.3, 0.76, 0x27323a, { seg: 16 }); b.cyl([4.4, YB - 0.5, 0.6], 0.12, 0.3, 0x3f8f5a, { seg: 10 });
    b.pipe("storm", [[4.4, YB - 0.36, 0.6], [4.4, 0.42, 0.6], [5.6, 0.42, 0.6], [5.6, 0.15, 0.6], [7.8, 0.08, 0.6]], { r: 0.04, st: S5, speed: 0.9 });
    b.emit("storm", { at: [7.8, 0.08, 0.6], dir: [1, -0.05, 0.2], len: 1.4, spread: 0.3, n: 12, st: S5, speed: 0.5, legend: false });
    b.duct("safe", [[4.82, YB + 0.8, 0.2], [4.82, YB + 1.14, 0.2]], { w: 0.26, h: 0.3, st: S5, speed: 0.3 });
    b.wire("safe", [[4.82, YB + 0.8, 0.2], [4.55, YB + 0.2, 0.45], [4.42, YB - 0.36, 0.6]], { st: S5 });
    // the furnace and water heater on stands, the panel above the line, and valuables on a high shelf
    b.duct("safe", [[-3.5, YB, -2.4], [-3.5, YB + 0.7, -2.4]], { w: 0.9, h: 0.78, st: S5, speed: 0.3 });
    b.duct("safe", [[-1.8, YB, -3.3], [-1.8, YB + 0.7, -3.3]], { w: 0.76, h: 0.76, st: S5, speed: 0.3 });
    b.duct("safe", [[4.98, -1.45, 2.5], [4.98, -0.35, 2.5]], { w: 0.7, h: 0.03, st: S5, speed: 0.3 });
    b.duct("safe", [[X0 + 0.23, -0.9, -3.4], [X0 + 0.23, -0.9, -2.2]], { w: 0.42, h: 0.03, st: S5, speed: 0.2 });
    [-3.1, -2.5].forEach((z) => b.duct("safe", [[X0 + 0.23, -0.885, z], [X0 + 0.23, -0.6, z]], { w: 0.4, h: 0.34, st: S5, speed: 0.2 }));

    // ---- labels
    b.label("Flood water", [-6.5, FY, 6.6], 0); b.label("Off the street", [-2.5, FY, 10], 0); b.label("Off the back lane", [-3, FY, -8.8], 0); b.label("Pooling at the walls", [-2.5, FY, Z1 + 0.4], 0);
    b.label("Front window well", [3.4, 0.2, 4.5], 1); b.label("Side window well", [5.45, 0.2, -2.2], 1); b.label("Side door threshold", [X1 + 0.05, 0.25, DZ], 1); b.label("Foundation crack", [2.42, -1.0, Z1], 1);
    b.label("Water rising inside", [-1.5, WY, 1.8], 2); b.label("Floor drain backing up", [-2.9, YB, -1.8], 2); b.label("Sewer pushing back", [0.6, -2.72, 0.7], 2);
    b.label("Electrical panel", [4.85, -0.45, 2.5], 3); b.label("Only from a dry floor", [4.7, YB + 0.05, 2.5], 3); b.label("Outlets under water", [X1 - 0.04, YB + 0.35, -0.5], 3); b.label("Call the utility", [5.14, 1.65, 2.5], 3);
    b.label("Burner and gas valve flooded", [-1.8, -2.05, -3.0], 4); b.label("Blower and controls flooded", [-3.5, -1.95, -2.02], 4); b.label("Off until a technician checks", [-3.3, -0.9, -2.0], 4);
    b.label("Sloped ground, well covers", [3.4, 0.2, 4.6], 5); b.label("Backwater valve", [1.8, -2.6, 3.0], 5); b.label("Sump pump, battery backup", [4.4, YB + 0.2, 0.6], 5); b.label("Equipment and valuables raised", [-3.6, -0.6, -2.6], 5);
    b.label("Flood water", [-6.5, FY, 6.6], -1, { key: true }); b.label("Front window well", [3.4, 0.2, 4.5], -1, { key: true }); b.label("Floor drain backing up", [-2.9, YB, -1.8], -1, { key: true }); b.label("Electrical panel", [4.85, -1.35, 2.5], -1, { key: true });
  }
};

export const NEW_HAZARDS = [{
  id: "overland-flood", name: "Overland flooding", risk: "water", when: "Spring melt and summer storms",
  icon: "M4 11 12 4.5l8 6.5M6.5 9.5V16M17.5 9.5V16M2 17.5c1.7 1.2 3.3 1.2 5 0s3.3-1.2 5 0 3.3 1.2 5 0 3.3-1.2 5 0M2 21c1.7 1.2 3.3 1.2 5 0s3.3-1.2 5 0 3.3 1.2 5 0 3.3-1.2 5 0",
  blurb: "", signs: [], prevent: [], act: [],
  view: FLOOD
}];
