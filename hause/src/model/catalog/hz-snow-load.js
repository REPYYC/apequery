// Hazard: heavy snow on the roof. What a winter's snow weighs and where that weight goes, how wind piles it deepest on
// one side and against a wall, the signs of a roof under strain, snow and ice sliding off over the door, vents buried
// in a drift beside the house, and how to clear it from the ground.
import { X0, Z1, YB, Y1, Y2, Y3, roofY, TONE, KIND, cabinet, tankBody } from "./common.js";
import { YR } from "../shell.js";

// red for the places no one should be while the roof is loaded: under the eaves, and up on the roof itself
if (!KIND.snowdanger) Object.assign(KIND, { snowdanger: { c: 0xff5a4a, n: "Danger: stay clear" } });

const E = 4.55, OX = 5.35, YE = roofY(E), HS = 0.36; // eave line, gable overhang, eave height, depth of the snow layer (straight up)
const top = (z) => roofY(z) + HS; // the snow surface over the main roof
const WHITE = 0xeef4fa, C = Y3 - 0.3, FW = Z1 - 0.04; // C: the upstairs ceiling; FW: just inside the front wall
const LX = [-4.4, 4.45], AX = [-3.0, 0.2, 3.2]; // truss lines the weight is followed down (clear of the windows); weight arrows
const sagY = (x) => YR - 0.5 * (1 - (x / OX) ** 2); // the ridge line of an overloaded roof, sagging in the middle
// the attached garage on the right, with a shed roof that is highest against the house wall
const GX0 = 5.0, GX1 = 8.6, GZ0 = -0.7, GZ1 = 4.0, GH = 2.6;
const gy = (x) => Y2 - 0.16 * (x - GX0);
// the drifts: on the sheltered slope just past the ridge [z, extra depth], and on the garage roof against the wall
const LEE = [[0, 0], [0.6, 0.44], [1.2, 0.62], [1.8, 0.62], [2.4, 0.46], [3.0, 0.22], [3.5, 0]];
const lee = (x) => LEE.map(([z, d]) => [x, top(z) + d, z]);
const gd = (x) => gy(x) + HS + Math.max(0, 0.6 * (1 - (x - GX0) / 2.4));
const load = (b, pts, st, r = 0.03) => b.pipe("load", pts, { r, st, speed: 0.45 });
// a weight arrow pointing down onto (x, y, z): a shaft and a chevron head
const arrow = (b, x, y, z, st, k = 1) => {
  load(b, [[x, y + 0.95 * k, z], [x, y + 0.04, z]], st, 0.028 * k);
  load(b, [[x - 0.17 * k, y + 0.28 * k, z], [x, y + 0.04, z], [x + 0.17 * k, y + 0.28 * k, z]], st, 0.028 * k);
};
// points round a circle centred on c, in the plane of the unit vectors u and v (a ring drawn as a pipe)
const ring = (c, r, u, v, n = 10) => Array.from({ length: n + 1 }, (_, i) => { const a = (i / n) * Math.PI * 2; return [0, 1, 2].map((k) => c[k] + (u[k] * Math.cos(a) + v[k] * Math.sin(a)) * r); });
// a person standing with their feet at f, both hands reaching to h
const person = (b, kind, f, h, o) => {
  const [x, y, z] = f;
  b.pipe(kind, [[x - 0.16, y, z], [x, y + 0.85, z], [x + 0.16, y, z]], o);
  b.pipe(kind, [[x, y + 0.85, z], [x, y + 1.48, z - 0.05]], o);
  b.pipe(kind, [[x - 0.2, y + 1.4, z - 0.05], h, [x + 0.2, y + 1.4, z - 0.05]], o);
  b.pipe(kind, ring([x, y + 1.66, z - 0.05], 0.12, [1, 0, 0], [0, 1, 0]), o);
};

const SNOW_LOAD = {
  steps: [
    { t: "Snow is heavy", d: "Fresh snow is light, but it settles and packs down, and a late-winter storm can add wet, heavy snow on top. Rain soaking into the pack makes it heavier still. The roof carries all of it, down the rafters to the outside walls and down the walls to the foundation and footings.", at: [0.5, 3.6, 0], dist: 21, az: 0.62, el: 0.3 },
    { t: "Drifts load one side", d: "Wind strips snow off the slope it hits and drops it just past the ridge, on the sheltered side. It also piles snow where a lower roof meets a taller wall, like this garage roof. A drift can be far deeper than the layer around it, and all of that weight lands on one side.", at: [2.4, 5.6, 1.2], dist: 16, az: 1.0, el: 0.3 },
    { t: "Signs a roof is overloaded", d: "A roof carrying too much usually warns you first. Watch for a ridge line that dips in the middle, new cracks in upstairs ceilings and above doors and windows, and upstairs doors that suddenly stick. If you hear creaking or popping from the attic, get everyone out of those rooms and call a professional.", at: [0.3, 6.5, 1.5], dist: 14, az: 0.12, el: 0.12 },
    { t: "Snow and ice sliding off", d: "On a mild or sunny day the snow pack can let go and slide off in one heavy slab, often with ice from the eaves. Over the front door and the walk, that is right where people stand. Treat the ground under the eaves as a danger zone until the roof has shed its load.", at: [1.4, 4.0, 4.6], dist: 15, az: -0.75, el: 0.28 },
    { inside: true, t: "Buried vents", d: "Snow drifting against the house can bury the side-wall vents of the furnace and water heater, and the ventilator's intake and exhaust hoods. With the exhaust blocked, carbon monoxide has nowhere to go and can back up into the house. Newer furnaces and water heaters shut themselves off, leaving the house without heat or hot water. Older equipment may keep running.", at: [-5.0, 0.0, -0.7], dist: 10, az: -1.45, el: 0.3 },
    { t: "Clearing it safely", d: "From the ground, a roof rake can pull snow off the lower edge of the roof, about a metre in. Stand well back from what falls, and dig the vents out by hand after every storm. If the roof itself needs clearing, hire a professional. No one should go up onto a snowy roof.", at: [-0.8, 4.0, 2.8], dist: 15, az: -0.42, el: 0.28 }
  ],
  build(b) {
    /* ---- the snow layer on both slopes, drawn at all times */
    [1, -1].forEach((s) => {
      b.heat([-OX, YR + HS, 0], [OX, YR + HS, 0], [OX, top(E), E * s], [-OX, top(E), E * s], 0, { color: KIND.snow.c, gain: 0.42 });
      b.heat([-OX, YE, E * s], [OX, YE, E * s], [OX, top(E), E * s], [-OX, top(E), E * s], 0, { color: KIND.snow.c, gain: 0.7 });
      [-OX, OX].forEach((x) => { b.heat([x, YR, 0], [x, YE, E * s], [x, top(E), E * s], [x, YR + HS, 0], 0, { color: KIND.snow.c, gain: 0.6 }); b.line([[x, top(E), E * s], [x, YR + HS, 0]], WHITE); });
      b.line([[-OX, top(E), E * s], [OX, top(E), E * s]], WHITE);
    });
    b.line([[-OX, YR + HS, 0], [OX, YR + HS, 0]], WHITE);
    // the two trusses the weight is followed through (outline only)
    LX.forEach((x) => { b.line([[x, Y3, -4], [x, Y3, 4]], 0x6a5a3a); b.line([[x, Y3, -4], [x, YR, 0], [x, Y3, 4]], 0x8a7448); });

    /* ---- the garage beside the house, its roof and its snow */
    b.box([(GX0 + GX1) / 2, GH / 2, (GZ0 + GZ1) / 2], [GX1 - GX0, GH, GZ1 - GZ0], 0x3a424c, { wire: true, edge: 0x8f9aa6, lv: 0 });
    const gr = [[GX0, gy(GX0), GZ0 - 0.2], [GX1 + 0.2, gy(GX1 + 0.2), GZ0 - 0.2], [GX1 + 0.2, gy(GX1 + 0.2), GZ1 + 0.2], [GX0, gy(GX0), GZ1 + 0.2]];
    b.line([...gr, gr[0]], 0x8f9aa6);
    // the end walls rise to meet the sloping roof; the overhead door
    [GZ0, GZ1].forEach((z) => b.line([[GX0, GH, z], [GX0, gy(GX0), z], [GX1, gy(GX1), z], [GX1, GH, z]], 0x8f9aa6));
    b.line([[5.4, 0, GZ1], [5.4, 2.15, GZ1], [8.2, 2.15, GZ1], [8.2, 0, GZ1]], 0x6b7785);
    const gs = gr.map(([x, y, z]) => [x, y + HS, z]);
    b.heat(...gs, 0, { color: KIND.snow.c, gain: 0.32 }); b.line([...gs, gs[0]], WHITE);

    /* ---- 0: snow falling onto both slopes, its weight on the roof, followed down to the footings */
    // bands of flakes that end on the snow surface, three down each slope
    [1, -1].forEach((s) => [0.75, 2.25, 3.75].forEach((z) => b.emit("snow", { at: [0, top(z) + 2.4, z * s], dir: [0.04, -1, 0], len: 2.4, spread: 0.1, n: 20, st: 0, speed: 0.2, size: 1.2, area: [10.4, 0, 1.5] })));
    [1, -1].forEach((s) => {
      AX.forEach((x) => arrow(b, x, top(2.2), 2.2 * s, 0));
      LX.forEach((x) => {
        load(b, [[x, YR, 0], [x, Y3, 4 * s]], 0);
        load(b, [[x, Y3, 4 * s], [x, YB - 0.25, 4 * s]], 0);
        b.emit("load", { at: [x, YB - 0.3, 4 * s], dir: [0, -1, 0], len: 0.8, spread: 0.2, n: 8, st: 0, speed: 0.3 });
      });
    });

    /* ---- 1: wind piles a drift just past the ridge, and against the house wall on the garage roof */
    const gust = { r: 0.018, st: 1, speed: 1.1 };
    [-2.8, 1.0].forEach((x) => b.pipe("wind", [[x, 7.0, -7.6], [x, 7.6, -5.3], [x, 8.45, -3.4], [x, 9.25, -1.7], [x, 9.75, -0.4], [x, 9.85, 0.6], [x, 9.7, 1.7], [x, 9.4, 2.8]], gust));
    b.pipe("wind", [[4.2, 7.0, -7.6], [4.4, 7.6, -5.3], [4.6, 8.45, -3.4], [4.9, 9.25, -1.7], [5.3, 9.5, -0.3], [5.75, 8.6, 0.9], [6.0, 6.6, 1.8], [6.1, gd(6.1) + 0.15, 2.4]], gust);
    b.emit("wind", { at: [-0.4, 9.2, -5.6], dir: [0.15, 0.25, 1], len: 5.6, spread: 0.18, n: 34, st: 1, speed: 0.5, size: 1.0, area: [9, 1.4, 0] });
    b.emit("snow", { at: [-0.4, 8.7, -2.4], dir: [0.12, 0.5, 1], len: 2.8, spread: 0.08, n: 30, st: 1, speed: 0.5, size: 0.9, area: [9.6, 0.2, 1.6], legend: false });
    b.emit("snow", { at: [0.2, 9.6, 0.2], dir: [0.1, -0.45, 1], len: 1.6, spread: 0.08, n: 26, st: 1, speed: 0.35, size: 0.9, area: [9.8, 0.1, 0.2], legend: false });
    b.emit("snow", { at: [5.8, 6.2, 2.3], dir: [0.4, -1, 0.05], len: 2.2, spread: 0.1, n: 20, st: 1, speed: 0.4, size: 0.9, area: [0.4, 1.2, 5.0], legend: false });
    // the lee drift as a light mesh: six ribs down the slope, three contours across it, its profile at both gable ends
    const dr = { r: 0.02, st: 1, speed: 0.1 }, edge = { r: 0.03, st: 1, speed: 0.1 };
    for (let k = 1; k < 7; k++) b.pipe("snow", lee(-OX + (k / 7) * 2 * OX), dr);
    [LEE[1], LEE[3], LEE[5]].forEach(([z, d]) => b.pipe("snow", [[-OX, top(z) + d, z], [OX, top(z) + d, z]], dr));
    [-OX, OX].forEach((x) => b.pipe("snow", [...lee(x), [x, top(0), 0]], edge));
    // the garage drift: a wedge against the house wall, three ribs between its two end profiles
    for (let k = 1; k < 4; k++) { const z = GZ0 - 0.2 + (k / 4) * (GZ1 - GZ0 + 0.4); b.pipe("snow", [[GX0 + 0.02, gd(GX0), z], [GX0 + 2.4, gd(GX0 + 2.4), z]], dr); }
    [0.8, 1.6].forEach((dx) => b.pipe("snow", [[GX0 + dx, gd(GX0 + dx), GZ0 - 0.2], [GX0 + dx, gd(GX0 + dx), GZ1 + 0.2]], dr));
    [GZ0 - 0.2, GZ1 + 0.2].forEach((z) => b.pipe("snow", [[GX0 + 0.02, gy(GX0) + HS, z], [GX0 + 0.02, gd(GX0), z], [GX0 + 2.4, gd(GX0 + 2.4), z]], edge));
    b.pipe("snow", [[GX0 + 0.02, gd(GX0), GZ0 - 0.2], [GX0 + 0.02, gd(GX0), GZ1 + 0.2]], edge);
    // the heavier load on the drifted side
    LX.forEach((x) => load(b, [[x, YR, 0], [x, Y3, 4], [x, YB - 0.25, 4]], 1, 0.055));
    AX.forEach((x) => arrow(b, x, top(1.5) + 0.62, 1.5, 1, 1.35));
    [0.9, 3.7].forEach((z) => arrow(b, 5.55, gd(5.55), z, 1, 1.25));

    /* ---- 2: the signs of a roof under strain */
    b.pipe("crack", Array.from({ length: 11 }, (_, i) => { const x = -OX + (i / 10) * 2 * OX; return [x, sagY(x), 0.02]; }), { r: 0.04, st: 2, speed: 0.3 });
    const crk = { r: 0.025, st: 2, speed: 0.6 };
    // cracks along the top of the front wall, where it meets the upstairs ceiling, joined by cracks up from the window corners
    [-1, 1].forEach((s) => {
      b.pipe("crack", [[4.7 * s, C - 0.04, FW], [4.1 * s, C - 0.17, FW], [3.5 * s, C - 0.05, FW], [2.9 * s, C - 0.18, FW], [2.3 * s, C - 0.06, FW], [1.78 * s, C, FW]], crk);
      b.pipe("crack", [[2.2 * s, Y2 + 2.15, FW], [1.98 * s, Y2 + 2.34, FW], [2.02 * s, Y2 + 2.46, FW], [1.78 * s, C, FW]], crk);
    });
    // an upstairs door between the windows: its frame, the door racked out of square and binding at the top, a crack up
    // from the corner of the frame
    b.line([[0.35, Y2, -0.18], [0.35, Y2 + 2.05, -0.18], [1.15, Y2 + 2.05, -0.18], [1.15, Y2, -0.18]], 0x8f9aa6);
    b.pipe("crack", [[0.38, Y2 + 0.03, -0.14], [0.38, Y2 + 2.02, -0.14], [1.12, Y2 + 1.87, -0.14], [1.12, Y2 + 0.03, -0.14]], { r: 0.032, st: 2, speed: 0.4 });
    b.emit("crack", { at: [0.42, Y2 + 2.02, -0.1], dir: [0, 1, 0], len: 0.14, spread: 0.12, n: 12, st: 2, speed: 0.8, size: 1.3 });
    b.pipe("crack", [[1.15, Y2 + 2.05, -0.16], [1.37, Y2 + 2.25, -0.16], [1.33, Y2 + 2.4, -0.16], [1.6, C - 0.02, -0.16]], crk);
    // creaking: along the sagging ridge, and where the trusses sit on the walls
    [[-3.6, sagY(-3.6) - 0.06, 0.1], [-0.6, sagY(-0.6) - 0.06, 0.1], [2.6, sagY(2.6) - 0.06, 0.1], [0.6, Y3 + 0.05, 4], [3.0, Y3 + 0.05, -4]].forEach((p) => b.emit("crack", { at: p, dir: [0, 1, 0], len: 0.4, spread: 0.32, n: 10, st: 2, speed: 0.6, size: 1.5 }));

    /* ---- 3: snow and ice letting go over the front door */
    const ice = { r: 0.035, st: 3, speed: 0 };
    b.pipe("snow", [[0.5, YE + 0.06, 4.6], [2.7, YE + 0.06, 4.6]], { r: 0.06, st: 3, speed: 0 });
    for (let x = 0.6; x <= 2.61; x += 0.25) { const h = 0.22 + (Math.abs(x * 13) % 4) * 0.09; b.pipe("snow", [[x, YE + 0.02, 4.62], [x, YE - h * 0.55, 4.62]], ice); b.pipe("snow", [[x, YE - h * 0.55, 4.62], [x, YE - h, 4.62]], { ...ice, r: 0.018 }); }
    const down = [0, -0.6, 1];
    [1.4, 2.6].forEach((z) => b.emit("snow", { at: [1.6, top(z + 0.4), z + 0.4], dir: down, len: 2.4, spread: 0.06, n: 26, st: 3, speed: 0.45, size: 1.3, area: [2.4, 0, 0.8], legend: false }));
    b.emit("snow", { at: [1.6, YE + 0.25, 4.7], dir: [0, -1, 0.2], len: 6.0, spread: 0.12, n: 40, st: 3, speed: 0.6, size: 1.5, area: [2.4, 0.1, 0.2] });
    b.emit("snow", { at: [1.6, 0.12, 5.4], dir: [0, 1, 0], len: 0.12, spread: 0.1, n: 24, st: 3, speed: 0.1, size: 1.1, area: [2.2, 0.1, 1.4], legend: false });
    // the danger zone on the ground below, hatched
    const zone = { r: 0.035, st: 3, speed: 0.5 };
    b.pipe("snowdanger", [[0.3, 0.03, 4.05], [0.3, 0.03, 6.3], [2.9, 0.03, 6.3], [2.9, 0.03, 4.05], [0.3, 0.03, 4.05]], zone);
    [[[0.3, 5.0], [1.6, 6.3]], [[0.3, 4.05], [2.55, 6.3]], [[1.25, 4.05], [2.9, 5.7]], [[2.2, 4.05], [2.9, 4.75]]].forEach(([a, c]) => b.pipe("snowdanger", [[a[0], 0.03, a[1]], [c[0], 0.03, c[1]]], { ...zone, r: 0.018 }));

    /* ---- 4: the furnace, the water heater and the ventilator, all venting through the left wall */
    // the furnace has shut itself off: no flame, no blower turning (its air path comes back once the vents are clear)
    cabinet({ ...b, fan() {} }, { type: "gas", st: { fire: false, air: 5 } });
    tankBody(b); b.box([-1.8, -0.6, -3.3], [0.3, 0.18, 0.3], TONE.steel);
    b.box([-4.3, 0.3, 0.4], [0.6, 0.34, 0.62], 0xb9beba);
    // the terminations outside: two plastic pipes for the furnace, one for the water heater, two hoods for the ventilator
    [[-1.45, 0.42], [-1.6, 0.42], [-2.6, 0.44]].forEach(([z, y]) => b.cyl([-5.17, y, z], 0.055, 0.34, TONE.pvc, { axis: "x", seg: 10 }));
    [-0.5, 1.3].forEach((z) => b.box([-5.13, 0.48, z], [0.26, 0.28, 0.34], 0x59636e));
    // the drift against the wall, over all of them
    const DZ0 = -3.2, DZ1 = 2.0, D1 = [X0, 0.95], D2 = [-6.0, 0.7], D3 = [-7.3, 0.02];
    [[D1, D2], [D2, D3]].forEach(([p, q]) => b.heat([p[0], p[1], DZ0], [p[0], p[1], DZ1], [q[0], q[1], DZ1], [q[0], q[1], DZ0], 0, { color: KIND.snow.c, gain: 0.34 }));
    [DZ0, DZ1].forEach((z) => { b.heat([X0, 0.02, z], [X0, D1[1], z], [D2[0], D2[1], z], [D2[0], 0.02, z], 0, { color: KIND.snow.c, gain: 0.45 }); b.heat([D2[0], 0.02, z], [D2[0], D2[1], z], [D3[0], 0.02, z], [D3[0], 0.02, z], 0, { color: KIND.snow.c, gain: 0.45 }); });
    [DZ0, DZ1].forEach((z) => b.line([[X0 - 0.02, D1[1], z], [D2[0], D2[1], z], [D3[0], D3[1], z]], WHITE));
    b.line([[X0 - 0.02, D1[1], DZ0], [X0 - 0.02, D1[1], DZ1]], WHITE); b.line([[D3[0], D3[1], DZ0], [D3[0], D3[1], DZ1]], WHITE);
    // the exhaust has nowhere to go and backs up toward the equipment; the intakes are starved
    b.pipe("pvc", [[-5.3, 0.42, -1.45], [-3.3, 0.42, -1.45], [-3.3, -0.9, -1.45], [-3.3, -0.9, -2.02]], { r: 0.055, st: 4, speed: 0.12 });
    b.pipe("co", [[-5.3, 0.42, -1.6], [-3.7, 0.42, -1.6], [-3.7, -0.9, -1.6], [-3.7, -0.9, -2.02]], { r: 0.055, st: 4, speed: 0.5 });
    b.pipe("co", [[-5.3, 0.44, -2.6], [-1.8, 0.44, -2.6], [-1.8, 0.44, -3.3], [-1.8, -0.5, -3.3]], { r: 0.05, st: 4, speed: 0.5 });
    b.pipe("pvc", [[-4.3, 0.36, 0.09], [-4.3, 0.36, -0.5], [-5.0, 0.48, -0.5]], { r: 0.06, st: 4, speed: 0.12 });
    b.pipe("pvc", [[-5.0, 0.48, 1.3], [-4.3, 0.36, 1.3], [-4.3, 0.36, 0.71]], { r: 0.06, st: 4, speed: 0.12 });
    b.emit("co", { at: [-3.5, -0.9, -1.95], dir: [0.4, 0.5, 0.7], len: 1.4, spread: 0.25, n: 20, st: 4, speed: 0.16, size: 1.4, area: [0.5, 0.6, 0.1] });
    b.emit("co", { at: [-1.8, -0.45, -3.2], dir: [0.3, 0.4, 0.7], len: 1.2, spread: 0.25, n: 14, st: 4, speed: 0.16, size: 1.4 });
    b.emit("co", { at: [-2.7, -1.0, -2.0], dir: [0.3, 0.2, 0.2], len: 0.6, spread: 0.5, n: 24, st: 4, speed: 0.05, size: 1.6, area: [3, 1.6, 2.6], legend: false });

    /* ---- 5: clearing it safely, from the ground */
    const ok = { r: 0.03, st: 5, speed: 0.5 };
    b.pipe("safe", [[-4.2, top(3.45) + 0.03, 3.45], [4.2, top(3.45) + 0.03, 3.45], [4.2, top(4.5) + 0.03, 4.5], [-4.2, top(4.5) + 0.03, 4.5], [-4.2, top(3.45) + 0.03, 3.45]], ok);
    // the rake: a long pole from the hands, over the eave, to a head a metre up the slope; the person holding it, standing
    // back from the edge of the roof
    const P = [-1.6, 0, 6.9], hands = [-1.6, 1.25, 6.6];
    b.pipe("safe", [hands, [-2.0, top(E) + 0.05, 4.6], [-2.1, top(3.75) + 0.05, 3.75]], { r: 0.03, st: 5, speed: 0.4 });
    b.pipe("safe", [[-2.5, top(3.75) + 0.06, 3.75], [-1.7, top(3.75) + 0.06, 3.75]], { r: 0.04, st: 5, speed: 0.4 });
    person(b, "safe", P, hands, { r: 0.026, st: 5, speed: 0.3 });
    b.emit("snow", { at: [-2.1, top(4.1), 4.1], dir: down, len: 0.7, spread: 0.06, n: 12, st: 5, speed: 0.5, size: 1.2, area: [0.8, 0, 0.5], legend: false });
    b.emit("snow", { at: [-2.1, YE + 0.2, 4.7], dir: [0, -1, 0.12], len: 6.0, spread: 0.12, n: 22, st: 5, speed: 0.55, size: 1.3, area: [0.8, 0.1, 0.2], legend: false });
    // no one goes up on the roof: a person on the snowy slope, crossed out
    const R = [1.0, top(3.0), 3.0], no = { r: 0.026, st: 5, speed: 0.3 };
    person(b, "snowdanger", R, [R[0], R[1] + 1.25, R[2] + 0.1], no);
    [-1, 1].forEach((s) => b.pipe("snowdanger", [[R[0] - 0.55 * s, R[1] + 0.05, R[2] + 0.06], [R[0] + 0.55 * s, R[1] + 1.85, R[2] + 0.06]], { ...no, r: 0.04 }));
    // the vents dug out by hand, breathing again
    [[-1.52, 0.42], [-2.6, 0.44], [-0.5, 0.48], [1.3, 0.48]].forEach(([z, y]) => b.pipe("safe", ring([-5.34, y, z], 0.3, [0, 0, 1], [0, 1, 0]), ok));
    [[-1.6, 0.42], [-2.6, 0.44], [-0.5, 0.48]].forEach(([z, y]) => b.emit("pvc", { at: [-5.36, y, z], dir: [-1, 0.5, 0], len: 1.3, spread: 0.18, n: 10, st: 5, speed: 0.4, size: 1.2 }));

    /* ---- labels: up to four a step, and the overview's links (st -1: shown before a step is chosen) */
    const L = {
      slopes: [0.6, top(4.2), 4.2], lee: [-2.6, top(2.8) + 0.3, 2.8], zone: [1.6, 0.05, 6.0], vents: [-5.3, 0.42, -1.5],
      // the overview frames the house smaller, so two of its links sit lower on the front slope, clear of the toolbar on a phone
      keySlopes: [3.0, top(4.2), 4.2], keyLee: [-2.2, top(3.45) + 0.03, 3.45]
    };
    b.label("Snow on both slopes", L.slopes, 0); b.label("Weight down the rafters", [-4.4, roofY(2.6), 2.6], 0); b.label("Into the walls and footings", [-4.4, YB + 0.9, 4], 0);
    b.label("Wind", [-2.8, 7.0, -7.6], 1); b.label("Lee-side drift", L.lee, 1); b.label("Drift against the wall", [5.5, gd(5.5) + 0.1, 3.4], 1); b.label("Heavier load on this side", [-4.4, Y1 + 1.6, 4], 1);
    b.label("Ridge sagging", [0.4, sagY(0.4), 0], 2); b.label("Cracks in walls and ceilings", [-3.5, C - 0.05, FW], 2); b.label("Door sticks at the top", [1.15, Y2 + 0.8, -0.18], 2); b.label("Creaking", [-3.6, sagY(-3.6) - 0.06, 0.1], 2);
    b.label("Snow sliding off", [1.6, top(2.9) + 0.15, 2.9], 3); b.label("Icicles over the door", [1.6, YE - 0.45, 4.62], 3); b.label("Front door", [1.6, Y1 + 1.2, Z1], 3); b.label("Danger zone", L.zone, 3);
    b.label("Buried vents", L.vents, 4); b.label("Exhaust backs up", [-3.3, -2.2, -2.85], 4); b.label("Snow drift", [-7.2, 0.03, 1.9], 4);
    b.label("Rake from the ground", [P[0] + 0.18, 0.8, P[2]], 5); b.label("Clear the lower edge only", [-3.4, top(4.0), 4.0], 5); b.label("Vents dug out by hand", [-5.34, 0.13, -1.5], 5); b.label("No one on the roof", [R[0] + 0.6, R[1] + 0.05, R[2] + 0.06], 5);
    b.label("Snow on both slopes", L.keySlopes, -1, { key: true }); b.label("Lee-side drift", L.keyLee, -1, { key: true }); b.label("Danger zone", L.zone, -1, { key: true }); b.label("Buried vents", L.vents, -1, { key: true });
  }
};

export const NEW_HAZARDS = [{
  id: "snow-load", name: "Heavy snow on the roof", risk: "weather", when: "Late winter and spring storms",
  icon: "M2 14 12 6l10 8M4.5 8.8 12 2.8l7.5 6M5 11.6V21h14v-9.4M5.5 3.5h.01M18.5 3.5h.01M8.5 1.6h.01M15.5 1.6h.01",
  blurb: "", signs: [], prevent: [], act: [],
  view: SNOW_LOAD
}];
