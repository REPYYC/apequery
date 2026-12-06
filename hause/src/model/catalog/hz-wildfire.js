// Wildfire embers and smoke: a wildfire reaches a city house long before its flames do. Embers ride the wind and
// land in dry fuel on and around the house, or are drawn into the attic through its vents; smoke gets in through
// every gap. The fixes shown: a 1.5 m non-combustible zone, metal mesh on the vents, and one clean-air room inside.
import { X0, X1, Z0, Z1, YB, Y1, Y2, Y3, YT, roofY, TONE, KIND } from "./common.js";

// dry fuel on and around the house: firewood, bark mulch, dead needles and leaves (a colour of this view's own)
if (!KIND.wildfuel) Object.assign(KIND, { wildfuel: { c: 0x8a6a42, n: "Dry fuel: wood, mulch, needles" } });

const SL = Math.atan(0.6);
const EY = roofY(4.55) - 0.05; // eavestroughs, along both eaves
const SOF = 6.0; // soffit: the underside of the roof overhang
const GV = [-5.05, 7.6, 0]; // gable vent, on the left gable, the side the wind comes from
const DK = { x0: -4.6, x1: -0.6, z0: Z0, z1: -6.2, y: 0.7 }; // back deck, off the dining room
const WP = { x0: 2.3, x1: 4.1, z0: -4.06, z1: -4.52 }; // woodpile against the back wall
const MV = { x0: 8.3, x1: 10.1, z0: -8.5, z1: -8.96 }; // the same woodpile, moved to the far corner of the lot
const BED = { x0: 0.7, x1: 2.1, z0: -4.05, z1: -4.85 }; // bark mulch bed under the kitchen window
const HOOD = [0.3, 0.42, -4.2], HRV = [-0.9, -0.35, -2.9]; // ventilator: fresh-air hood on the back wall, unit in the basement
const CONTROL = [-0.57, Y2 + 1.45, 1.0]; // the ventilator's wall control, in the upstairs hall by the bedroom door
const DRYER = [4.4, 0.42, -4.22], FAN = [4.0, Y3 - 0.12, -3.55], FANHOOD = [4.0, roofY(-3.55) + 0.1, -3.55]; // the bath fan sits over the tub
const CLEANER = [-1.45, Y2 + 0.3, 2.0]; // portable air cleaner in the front-left bedroom
const R = 1.5; // the non-combustible zone around the house
const INS = Y3 + 0.38; // top of the attic insulation

// a fixed scatter, so the bark chips and the debris land in the same places every time
let seed = 23;
const rnd = () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; };

// the back deck: boards on joists, a rim, three posts, a guard and a short stair to the yard
function deck(b) {
  const { x0, x1, z0, z1, y } = DK, xm = (x0 + x1) / 2, zm = (z0 + z1) / 2, w = x1 - x0, d = z0 - z1, WOOD = 0x5e4630, EDGE = 0xc39a68;
  b.box([xm, y - 0.018, zm], [w, 0.035, d], WOOD, { edge: EDGE });
  for (let z = z0 - 0.2; z > z1 + 0.1; z -= 0.2) b.line([[x0, y + 0.003, z], [x1, y + 0.003, z]], 0x8a6a48);
  b.box([xm, y - 0.115, z1 + 0.02], [w, 0.16, 0.04], WOOD, { edge: EDGE });
  [x0 + 0.02, x1 - 0.02].forEach((x) => b.box([x, y - 0.115, zm], [0.04, 0.16, d], WOOD, { edge: EDGE }));
  const ph = y - 0.195;
  [x0 + 0.1, xm, x1 - 0.1].forEach((x) => b.box([x, ph / 2, z1 + 0.1], [0.14, ph, 0.14], WOOD, { edge: EDGE }));
  const g = y + 0.9, s0 = -1.6, s1 = -0.8;
  b.line([[x0, g, z0], [x0, g, z1], [s0, g, z1]], EDGE); b.line([[s1, g, z1], [x1, g, z1], [x1, g, z0]], EDGE);
  [[x0, z1], [s0, z1], [s1, z1], [x1, z1], [x0, z0], [x1, z0]].forEach(([x, z]) => b.line([[x, y, z], [x, g, z]], EDGE));
  [s0, s1].forEach((x) => b.line([[x, y, z1], [x, 0, z1 - 0.95]], EDGE));
  for (let i = 1; i < 4; i++) { const t = i / 4; b.line([[s0, y * (1 - t), z1 - 0.95 * t], [s1, y * (1 - t), z1 - 0.95 * t]], EDGE); }
  // the patio door it opens from
  b.line([[-1.55, Y1, Z0 - 0.01], [-1.55, Y1 + 2.1, Z0 - 0.01], [-0.65, Y1 + 2.1, Z0 - 0.01], [-0.65, Y1, Z0 - 0.01]], 0x56606a);
}

// split logs stacked with their ends facing out, alternate rows offset
function pile(b, { x0, x1, z0, z1 }, st) {
  const n = Math.round((x1 - x0) / 0.2), dx = (x1 - x0) / n;
  for (let r = 0; r < 4; r++) for (let i = 0; i < n - (r % 2); i++) {
    const x = x0 + dx * (i + 0.5 + (r % 2) * 0.5), y = 0.085 + r * 0.155;
    b.pipe("wildfuel", [[x, y, z0], [x, y, z1]], { r: 0.075, st, speed: 0 });
  }
}

// short pieces lying on the ground in a rectangle: bark chips, dead leaves and twigs
function litter(b, x0, x1, z0, z1, n, len, r, st) {
  for (let i = 0; i < n; i++) {
    const x = x0 + rnd() * (x1 - x0), z = z0 + rnd() * (z1 - z0), a = rnd() * Math.PI, l = len * (0.6 + rnd() * 0.6);
    b.pipe("wildfuel", [[x - Math.cos(a) * l / 2, r + 0.005, z - Math.sin(a) * l / 2], [x + Math.cos(a) * l / 2, r + 0.005, z + Math.sin(a) * l / 2]], { r, st, speed: 0 });
  }
}

// a dry shrub: three stems from the root, and short twigs scattered through a rounded crown
function shrub(b, x, z, h, st) {
  [[0.12, 0.05], [-0.1, 0.1], [0.02, -0.12]].forEach(([dx, dz]) => b.pipe("wildfuel", [[x, 0.02, z], [x + dx, h * 0.55, z + dz]], { r: 0.014, st, speed: 0 }));
  for (let i = 0; i < 14; i++) {
    const a = rnd() * Math.PI * 2, u = Math.sqrt(rnd()), cx = x + Math.cos(a) * u * 0.36, cz = z + Math.sin(a) * u * 0.36, cy = h * (0.4 + 0.55 * rnd() * (1 - u * 0.5));
    const t = rnd() * Math.PI * 2, l = 0.12 + rnd() * 0.1;
    b.pipe("wildfuel", [[cx - Math.cos(t) * l / 2, cy - l * 0.3, cz - Math.sin(t) * l / 2], [cx + Math.cos(t) * l / 2, cy + l * 0.3, cz + Math.sin(t) * l / 2]], { r: 0.012, st, speed: 0 });
  }
}

// a closed loop of pipe
const loop = (b, kind, pts, o) => b.pipe(kind, [...pts, pts[0]], o);

const WILDFIRE = {
  steps: [
    { t: "Embers travel ahead of the fire", d: "Wind lifts burning bark, twigs and needles out of a wildfire and carries them far ahead of the flames, often a kilometre or more. Here they stream in from the back corner of the lot while the fire itself is still out of sight. Most houses lost to wildfire are lit by embers like these.", at: [-4.0, 5.0, -2.8], dist: 24, az: -1.0, el: 0.3 },
    { t: "Where embers catch", d: "An ember needs something dry to land in. On this house they glow in dead needles packed in the eavestrough, on and under the wooden deck, in a woodpile stacked against the back wall, and in bark mulch and dry shrubs at the foundation. Each small fire starts right against the house.", at: [0.4, 2.3, -4.6], dist: 13.5, az: -2.75, el: 0.22 },
    { t: "Through the vents into the attic", d: "Attic vents are there to let outdoor air in, and the wind blows embers in with it, through the gable vent and the soffit vents under the eaves. They settle on the insulation, out of sight. Non-combustible metal mesh with openings of about 3 mm over every vent keeps most of them out.", at: [-5.0, 7.3, -0.6], dist: 10, az: -1.62, el: 0.06 },
    { t: "The first 1.5 metres", d: "The green ring is the first 1.5 m around the house. Keep it free of anything that burns, with gravel or rock in place of bark mulch, no shrubs against the walls and nothing stored under the deck. Firewood goes well away, at least 10 m where the lot allows. An ember that lands here falls on stone.", at: [2.6, 0.5, -3.4], dist: 24, az: 2.85, el: 0.85 },
    { t: "Smoke gets in through every gap", d: "Smoke travels much farther than embers and can fill a city far from any fire. Its fine particles leak in around windows and doors, back through the dryer and bath fan vents, and through the ventilator's fresh-air intake, which draws outdoor air in on purpose.", at: [0.6, 2.7, -2.4], dist: 16.5, az: 2.6, el: 0.25 },
    { t: "A clean-air room inside", d: "Pick one room, usually a bedroom, to hold the cleanest air in the house. Shut its windows and door, run a portable air cleaner with a fine filter, and set the ventilator so it stops bringing outdoor air in. The cleaner keeps filtering the room while the smoke stays outside.", at: [-2.6, 4.5, 1.8], dist: 10.5, az: 2.0, el: 0.12 }
  ],
  build(b) {
    seed = 23;
    // ---- always there: the deck, the eavestroughs, the attic and its vents, the ventilator, the fans, the air cleaner
    deck(b);
    [1, -1].forEach((s) => b.box([0, EY, 4.62 * s], [10.7, 0.12, 0.14], 0x8a94a0, { wire: true, edge: 0xa9b4c0, lv: 3 }));
    [-3.6, -1.2, 1.2, 3.6].forEach((x) => [1, -1].forEach((s) => b.box([x, SOF, 4.3 * s], [0.5, 0.03, 0.2], 0x2a3037, { edge: 0xa9b4c0 })));
    // attic insulation, drawn light so the attic stays open to view
    b.box([0, Y3 + 0.2, 0], [9.8, 0.36, 7.4], 0x6a5a2c, { wire: true, edge: 0x8a7440, lv: 3 });
    b.heat([X0 + 0.1, INS, Z0 + 0.3], [X1 - 0.1, INS, Z0 + 0.3], [X1 - 0.1, INS, Z1 - 0.3], [X0 + 0.1, INS, Z1 - 0.3], 0, { color: 0xb0904a, gain: 0.42 });
    b.box(GV, [0.06, 0.44, 0.64], 0x2a3037, { edge: 0x9aa5b1 });
    for (let i = 0; i < 4; i++) b.line([[-5.09, 7.44 + i * 0.1, -0.28], [-5.09, 7.44 + i * 0.1, 0.28]], 0x8f9aa6);
    // the fix for the vent: non-combustible metal mesh, about 3 mm openings
    b.box([-5.12, 7.6, 0], [0.03, 0.54, 0.74], 0x000000, { wire: true, edge: KIND.safe.c });
    for (let k = 1; k < 7; k++) b.line([[-5.13, 7.33, -0.37 + k * 0.106], [-5.13, 7.87, -0.37 + k * 0.106]], 0x3f8a52);
    for (let k = 1; k < 5; k++) b.line([[-5.13, 7.33 + k * 0.108, -0.37], [-5.13, 7.33 + k * 0.108, 0.37]], 0x3f8a52);
    b.box(HOOD, [0.3, 0.26, 0.14], 0x59636e); b.box(HRV, [0.9, 0.55, 0.5], 0x2f3a44); b.glow([-1.6, Y1 + 0.01, -1.3], [0.3, 0.02, 0.2], 0x59636e);
    b.box(CONTROL, [0.03, 0.14, 0.1], 0xb9beba); b.glow([CONTROL[0] + 0.02, CONTROL[1] + 0.03, CONTROL[2]], [0.006, 0.03, 0.05], 0x7df9c0);
    b.box(DRYER, [0.22, 0.22, 0.1], TONE.steel);
    b.box(FAN, [0.34, 0.2, 0.34], 0x4a525d); b.box(FANHOOD, [0.3, 0.16, 0.3], TONE.steel, { rot: [-SL, 0, 0], lv: 3 });
    b.box(CLEANER, [0.36, 0.6, 0.36], TONE.white); b.glow([CLEANER[0] - 0.185, CLEANER[1] - 0.02, CLEANER[2]], [0.012, 0.44, 0.28], 0x8fa8b8);
    b.fan([CLEANER[0], CLEANER[1] + 0.31, CLEANER[2]], 0.13, "y", 10);
    b.box([-0.6, Y2 + 1.0, 0.2], [0.04, 2.0, 0.78], 0x000000, { wire: true, edge: 0x8f9aa6 }); // the bedroom door
    // the 1.5 m ring around the house, faint until its step
    [[X0 - R, Z1, X1 + R, Z1 + R], [X0 - R, Z0 - R, X1 + R, Z0], [X0 - R, Z0, X0, Z1], [X1, Z0, X1 + R, Z1]].forEach(([a, c, e, f]) =>
      b.heat([a, 0.012, c], [e, 0.012, c], [e, 0.012, f], [a, 0.012, f], 0, { color: KIND.safe.c, gain: 0.16 }));

    // ---- 0: wind and embers from a fire far off the back-left corner of the lot
    const WD = [0.72, -0.058, 0.69];
    [[-14, 9.5, -12.5], [-11.5, 7.8, -11.5], [-12.5, 5.6, -13.5], [-9.5, 9.0, -8.8], [-9.0, 6.2, -10.0], [-10.5, 3.6, -8.0], [-7.2, 7.4, -7.6], [-6.8, 4.2, -8.4]].forEach(([x, y, z]) =>
      b.pipe("wind", [[x, y, z], [x + WD[0] * 1.1, y + WD[1] * 1.1 + 0.12, z + WD[2] * 1.1], [x + WD[0] * 2.2, y + WD[1] * 2.2, z + WD[2] * 2.2]], { r: 0.014, st: 0, speed: 1.4 }));
    b.emit("wind", { at: [-13, 5.5, -12], dir: WD, len: 18, spread: 0.5, n: 30, st: 0, speed: 0.14, size: 1.2, area: [2, 6, 6] });
    b.emit("ember", { at: [-14, 10.5, -13], dir: [12, -2.9, 12], len: 17.2, spread: 0.7, n: 50, st: 0, speed: 0.16, size: 2.0, area: [1.2, 1.0, 1.2] });
    b.emit("ember", { at: [-14, 7.5, -15], dir: [12, -6.5, 9], len: 16.3, spread: 0.7, n: 40, st: 0, speed: 0.16, size: 2.0, area: [1.2, 1.0, 1.2] });
    b.emit("ember", { at: [-16, 8.5, -10], dir: [10, -7, 16], len: 20.1, spread: 0.9, n: 26, st: 0, speed: 0.15, size: 1.7, area: [1.2, 1.2, 1.2] });
    b.emit("ember", { at: [-1.5, 8.2, -3.5], dir: [0.3, -1, 0.35], len: 3, spread: 0.3, n: 20, st: 0, speed: 0.25, size: 1.4, area: [7, 0.5, 3] });

    // ---- 1: dry fuel against the house, and embers glowing in it
    b.duct("wildfuel", [[-5.25, EY - 0.025, -4.62], [5.25, EY - 0.025, -4.62]], { w: 0.1, h: 0.05, st: 1, speed: 0 });
    litter(b, DK.x0 + 0.3, DK.x1 - 0.3, -4.2, -5.4, 14, 0.3, 0.02, 1);
    pile(b, WP, 1);
    litter(b, BED.x0, BED.x1, BED.z1, BED.z0, 22, 0.18, 0.028, 1);
    shrub(b, 1.05, -4.5, 0.85, 1); shrub(b, 1.8, -4.4, 0.75, 1);
    b.emit("ember", { at: [0, EY + 0.6, -5.2], dir: [0, -0.8, 0.7], len: 0.75, spread: 0.1, n: 14, st: 1, speed: 0.3, size: 1.3, area: [9, 0.3, 0.3] });
    b.emit("ember", { at: [0, EY + 0.02, -4.62], dir: [0, 1, 0], len: 0.12, spread: 0.03, n: 16, st: 1, speed: 0.5, size: 1.3, area: [10, 0, 0.08] });
    b.emit("ember", { at: [-2.6, 0.72, -4.9], dir: [0, -1, 0], len: 0.65, spread: 0.05, n: 12, st: 1, speed: 0.3, size: 1.2, area: [3.4, 0, 1.4] });
    b.emit("ember", { at: [-2.6, 0.05, -4.8], dir: [0, 1, 0], len: 0.1, spread: 0.04, n: 10, st: 1, speed: 0.5, size: 1.2, area: [3.2, 0, 1.2] });
    b.emit("ember", { at: [3.2, 0.62, -4.3], dir: [0, -1, 0.2], len: 0.3, spread: 0.08, n: 12, st: 1, speed: 0.4, size: 1.2, area: [1.7, 0.4, 0.3] });
    b.emit("ember", { at: [1.4, 0.08, -4.45], dir: [0, 1, 0], len: 0.3, spread: 0.08, n: 10, st: 1, speed: 0.45, size: 1.1, area: [1.3, 0.3, 0.7] });

    // ---- 2: embers drawn in through the gable vent and the soffit vents, settling on the insulation
    b.emit("ember", { at: [-7.8, 7.15, -2.0], dir: [2.75, 0.45, 2.0], len: 3.4, spread: 0.12, n: 16, st: 2, speed: 0.35, size: 1.5, area: [0.3, 0.4, 0.4] });
    b.emit("ember", { at: [-4.9, 7.55, 0], dir: [1, -0.34, 0.3], len: 2.5, spread: 0.2, n: 16, st: 2, speed: 0.3, size: 1.4, area: [0, 0.3, 0.5] });
    [-3.6, -1.2, 1.2, 3.6].forEach((x) => b.emit("ember", { at: [x, 5.55, -4.75], dir: [0, 0.75, 1], len: 2.6, spread: 0.1, n: 7, st: 2, speed: 0.3, size: 1.3, area: [0.4, 0, 0.1] }));
    b.emit("ember", { at: [-1.5, INS + 0.03, -1.6], dir: [0, 1, 0], len: 0.12, spread: 0.06, n: 26, st: 2, speed: 0.35, size: 1.5, area: [6.5, 0, 3.6] });
    b.emit("smoke", { at: [-2.5, INS + 0.1, -1.5], dir: [0.1, 1, 0], len: 0.7, spread: 0.15, n: 10, st: 2, speed: 0.2, size: 1.8, area: [4, 0, 2.5], legend: false });

    // ---- 3: the first 1.5 m kept free of anything that burns; the woodpile moved away; nothing under the deck
    loop(b, "safe", [[X0 - R, 0.03, Z0 - R], [X1 + R, 0.03, Z0 - R], [X1 + R, 0.03, Z1 + R], [X0 - R, 0.03, Z1 + R]], { r: 0.035, st: 3, speed: 0 });
    loop(b, "safe", [[X0, 0.03, Z0], [X1, 0.03, Z0], [X1, 0.03, Z1], [X0, 0.03, Z1]], { r: 0.025, st: 3, speed: 0 });
    pile(b, MV, 3);
    b.pipe("safe", [[3.4, 0.35, -4.85], [8.7, 0.35, -8.2]], { r: 0.04, st: 3, speed: 0.8 });

    // ---- 4: smoke in the air all around, getting in through every gap
    b.emit("smoke", { at: [-3, 3.2, -7.4], dir: [1, 0.05, 0.6], len: 5, spread: 0.6, n: 44, st: 4, speed: 0.05, size: 2.8, area: [14, 5, 3.5] });
    b.emit("smoke", { at: [-7.2, 3.2, 0], dir: [0.6, 0.05, 1], len: 5, spread: 0.6, n: 16, st: 4, speed: 0.05, size: 2.8, area: [2.5, 5, 9] });
    const leak = (x0, x1, y0, y1, z) => loop(b, "smoke", [[x0, y0, z], [x1, y0, z], [x1, y1, z], [x0, y1, z]], { r: 0.022, st: 4, speed: 0.5 });
    leak(-3.85, -2.15, Y1 + 0.85, Y1 + 2.25, Z0 - 0.03); leak(-3.8, -2.2, Y2 + 0.85, Y2 + 2.15, Z0 - 0.03); leak(0.75, 1.85, Y1 + 1.35, Y1 + 2.25, Z0 - 0.03);
    leak(-1.55, -0.65, Y1, Y1 + 2.1, Z0 - 0.03); leak(1.15, 2.05, Y1, Y1 + 2.1, Z1 + 0.03);
    const jet = (at, dir, area) => b.emit("smoke", { at, dir, len: 1.7, spread: 0.05, n: 12, st: 4, speed: 0.3, size: 1.4, area });
    jet([-3, Y1 + 0.85, -4.85], [0, 0.05, 1], [1.6, 0, 0]); jet([-3, Y2 + 0.85, -4.85], [0, 0.05, 1], [1.5, 0, 0]);
    jet([1.3, Y1 + 1.35, -4.85], [0, 0.05, 1], [1.0, 0, 0]); jet([-0.65, Y1 + 1.05, -4.85], [0, 0, 1], [0, 2.0, 0]);
    jet([1.6, Y1 + 0.03, 4.85], [0, 0.05, -1], [0.9, 0, 0]);
    b.pipe("smoke", [[4.4, 0.42, -4.3], [4.4, 0.42, -3.9], [4.4, YB + 0.6, -3.9]], { r: 0.06, st: 4, speed: 0.4 });
    b.emit("smoke", { at: [4.4, YB + 0.7, -3.75], dir: [0, 0.5, 1], len: 1.0, spread: 0.2, n: 8, st: 4, speed: 0.25, size: 1.4 });
    b.pipe("smoke", [[FAN[0], FANHOOD[1] - 0.1, FAN[2]], [FAN[0], FAN[1] + 0.1, FAN[2]]], { r: 0.06, st: 4, speed: 0.4 });
    b.emit("smoke", { at: [FAN[0], FAN[1] - 0.18, FAN[2]], dir: [0, -1, 0], len: 1.4, spread: 0.3, n: 8, st: 4, speed: 0.25, size: 1.5 });
    b.emit("smoke", { at: [0.3, 0.9, -5.6], dir: [0, -0.3, 1], len: 1.3, spread: 0.25, n: 12, st: 4, speed: 0.4, size: 1.5 });
    b.pipe("smoke", [[0.3, 0.42, -4.3], [0.3, 0.42, -3.1], [0.3, -0.2, -3.1], [-0.45, -0.2, -3.1]], { r: 0.07, st: 4, speed: 0.7 });
    b.pipe("smoke", [[-1.35, -0.5, -2.8], [-1.6, -0.5, -2.8], [-1.6, -0.5, -1.3], [-1.6, Y1, -1.3]], { r: 0.07, st: 4, speed: 0.7 });
    b.emit("smoke", { at: [-1.6, Y1 + 0.05, -1.3], dir: [0, 1, 0], len: 1.2, spread: 0.25, n: 8, st: 4, speed: 0.3, size: 1.5 });
    b.emit("smoke", { at: [0, Y1 + 1.3, 0], dir: [0.2, 0.3, 0.2], len: 0.8, spread: 1, n: 20, st: 4, speed: 0.05, size: 2.2, area: [8, 2, 6] });

    // ---- 5: one bedroom made a clean-air room
    const o5 = { r: 0.025, st: 5, speed: 0.3 };
    loop(b, "safe", [[-3.8, Y2 + 0.85, 4.03], [-2.2, Y2 + 0.85, 4.03], [-2.2, Y2 + 2.15, 4.03], [-3.8, Y2 + 2.15, 4.03]], o5);
    loop(b, "safe", [[-5.03, Y2 + 0.85, -0.1], [-5.03, Y2 + 0.85, 1.3], [-5.03, Y2 + 2.15, 1.3], [-5.03, Y2 + 2.15, -0.1]], o5);
    loop(b, "safe", [[-0.58, Y2, -0.18], [-0.58, Y2 + 2.0, -0.18], [-0.58, Y2 + 2.0, 0.58], [-0.58, Y2, 0.58]], o5);
    loop(b, "safe", [[CONTROL[0] + 0.03, CONTROL[1] - 0.11, CONTROL[2] - 0.09], [CONTROL[0] + 0.03, CONTROL[1] + 0.11, CONTROL[2] - 0.09], [CONTROL[0] + 0.03, CONTROL[1] + 0.11, CONTROL[2] + 0.09], [CONTROL[0] + 0.03, CONTROL[1] - 0.11, CONTROL[2] + 0.09]], { r: 0.012, st: 5, speed: 0.3 });
    b.pipe("safe", [[0.3, 0.42, -3.78], [0.3, 0.42, -3.66]], { r: 0.12, st: 5, speed: 0 });
    loop(b, "safe", [[X0 + 0.04, Y2 + 0.02, -0.16], [-0.64, Y2 + 0.02, -0.16], [-0.64, Y2 + 0.02, Z1 - 0.04], [X0 + 0.04, Y2 + 0.02, Z1 - 0.04]], { r: 0.018, st: 5, speed: 0 });
    b.emit("fresh", { at: [CLEANER[0], CLEANER[1] + 0.35, CLEANER[2]], dir: [0, 1, 0], len: 1.2, spread: 0.25, n: 14, st: 5, speed: 0.45, size: 1.4 });
    b.emit("fresh", { at: [-2.8, Y2 + 1.2, 1.9], dir: [-0.4, 0.15, 0.2], len: 0.9, spread: 0.3, n: 30, st: 5, speed: 0.1, size: 1.5, area: [4.0, 1.8, 3.8] });
    b.emit("smoke", { at: [-3.0, Y2 + 1.4, 4.9], dir: [1, 0.1, 0], len: 1.4, spread: 0.2, n: 14, st: 5, speed: 0.1, size: 2.4, area: [4.0, 2.0, 0.6] });
    b.emit("smoke", { at: [-5.9, Y2 + 1.4, 1.9], dir: [0, 0.1, 1], len: 1.4, spread: 0.2, n: 14, st: 5, speed: 0.1, size: 2.4, area: [0.6, 2.0, 4.0] });

    // ---- labels
    b.label("From a fire kilometres away", [-8, 4.25, -10.5], 0); b.label("Embers on the wind", [-8, 9.05, -7], 0); b.label("Landing on the house", [-3.5, 7.6, -2.5], 0);
    b.label("Needles in the eavestrough", [1.5, EY, -4.62], 1); b.label("Wooden deck", [-1.2, 0.72, -6.2], 1); b.label("Woodpile against the wall", [3.9, 0.7, -4.5], 1); b.label("Bark mulch and dry shrubs", [2.0, 0.5, -4.5], 1);
    b.label("Embers through the gable vent", [-4.3, 7.3, 0.25], 2); b.label("Fix: 3 mm metal mesh", [-5.14, 7.87, -0.37], 2); b.label("Soffit vents", [-3.6, SOF, -4.3], 2); b.label("Embers on the insulation", [-4.2, INS, -2.9], 2);
    b.label("Non-combustible zone, 1.5 m", [5.75, 0.02, 1.0], 3); b.label("Gravel, no bark mulch", [4.6, 0.02, -4.95], 3); b.label("Clear under deck", [-0.9, 0.02, -4.9], 3); b.label("Woodpile moved far away", [10.1, 0.65, -8.7], 3);
    b.label("Gaps at windows and doors", [1.3, Y1 + 1.35, -4], 4); b.label("Dryer vent", [4.4, 0.42, -4.3], 4); b.label("Bath fan vent", FAN, 4); b.label("Ventilator intake", HOOD, 4);
    b.label("Clean-air room, door shut", [-0.6, Y2 + 2.0, 0.58], 5); b.label("Air cleaner with filter", [CLEANER[0], CLEANER[1] - 0.15, CLEANER[2]], 5); b.label("Windows shut", [-3, Y2 + 2.15, 4], 5); b.label("Ventilator: no outdoor air", CONTROL, 5);
    // overview only (st -1 keeps them off step 0); each links to the step with the same words
    b.label("Embers on the wind", [-5.6, 8.5, -4.6], -1, { key: true }); b.label("Embers through the gable vent", [-6.3, 7.3, -0.95], -1, { key: true });
    b.label("Clean-air room, door shut", [-3.0, Y2 + 1.1, 2.6], -1, { key: true }); b.label("Non-combustible zone, 1.5 m", [-5.75, 0.02, 2], -1, { key: true });
  }
};

export const NEW_HAZARDS = [{
  id: "wildfire", name: "Wildfire embers and smoke", risk: "fire", when: "Spring to autumn",
  icon: "M9 7c1.3 2.6 4.4 4.4 4.4 8.3a4.4 4.4 0 0 1-8.8 0c0-1.8.9-2.9 1.8-4 .3 1.5.9 2.2 1.8 2.2 0-2.2.2-4.2.8-6.5zM15 9.5c2 0 3-1.5 5.5-1.5M15.5 14c1.6 0 2.5-1 4.5-1M13 4.5h.01M17 4h.01M20.5 17.5h.01",
  blurb: "", signs: [], prevent: [], act: [],
  view: WILDFIRE
}];
