// Lithium battery fires: where the batteries are in a house, why charging is the risky time, how one failing cell
// sets off the next, what a burning e-bike parked by the front door does to the way out, a safer place to charge,
// and what to do if one catches fire.
import { X1, Z1, YB, Y1, Y2, Y3, TONE, KIND, panel, fromPanel } from "./common.js";

// added for this view: lithium-ion packs and the charge stored in them
if (!KIND.liion) Object.assign(KIND, { liion: { c: 0x62e6ff, n: "Lithium-ion battery" } });

/* ------------------------------------------------------------------ an e-bike, side-on */
const R = 0.28; // wheel radius, about a 22-inch wheel
// points relative to the rear axle, [along the bike, up]: front axle, bottom bracket, seat tube top, head tube top and
// bottom, the low step-through tube (tt to tl), seat stay top, seat post top, handlebar
const BK = { fa: [0.88, 0], bb: [0.4, -0.06], st: [0.26, 0.54], ht: [0.76, 0.59], hb: [0.81, 0.39], tt: [0.775, 0.53], tl: [0.325, 0.26], ss: [0.288, 0.42], sp: [0.24, 0.64], bar: [0.71, 0.73] };
const DT = Math.atan2(0.45, 0.41), DU = [Math.cos(DT), Math.sin(DT)], DN = [-Math.sin(DT), Math.cos(DT)]; // down tube, and its upper side
const pt = (x0, z, p) => [x0 + p[0], Y1 + R + p[1], z];
// a point on the battery pack that rides on the down tube: k along the pack (+ toward the head tube), off out from the tube
const onPack = (x0, z, k = 0, off = 0.068) => [x0 + 0.605 + DU[0] * k + DN[0] * off, Y1 + R + 0.165 + DU[1] * k + DN[1] * off, z];
const ring = (c, r, n = 24) => Array.from({ length: n + 1 }, (_, i) => { const a = (i / n) * Math.PI * 2; return [c[0] + Math.cos(a) * r, c[1] + Math.sin(a) * r, c[2]]; });

function eBike(b, x0, z) {
  const P = (p) => pt(x0, z, p);
  const tube = (p, q, t = 0.034) => { const A = P(p), B = P(q), dx = B[0] - A[0], dy = B[1] - A[1]; b.box([(A[0] + B[0]) / 2, (A[1] + B[1]) / 2, z], [Math.hypot(dx, dy), t, t], 0x39424d, { rot: [0, 0, Math.atan2(dy, dx)], edge: 0xb9c2cc }); };
  [[0, 0], BK.fa].forEach((w) => {
    const c = P(w); b.line(ring(c, R), 0xb9c2cc); b.line(ring(c, R - 0.05), 0x6b7785);
    for (let i = 0; i < 6; i++) { const a = (i * Math.PI) / 3; b.line([[c[0] + Math.cos(a) * 0.05, c[1] + Math.sin(a) * 0.05, z], [c[0] + Math.cos(a) * (R - 0.05), c[1] + Math.sin(a) * (R - 0.05), z]], 0x4f5a66); }
  });
  tube([0, 0], BK.bb); tube([0, 0], BK.ss); tube(BK.bb, BK.st); tube(BK.bb, BK.hb, 0.05); tube(BK.hb, BK.ht, 0.05); tube(BK.hb, BK.fa); tube(BK.tt, BK.tl); tube(BK.st, BK.sp, 0.026); tube(BK.ht, BK.bar, 0.03);
  b.box(P([0.225, 0.665]), [0.26, 0.05, 0.13], 0x2a3037, { edge: 0xb9c2cc });
  b.box(P(BK.bar), [0.035, 0.035, 0.58], 0x39424d, { edge: 0xb9c2cc });
  b.cyl(P([0, 0]), 0.08, 0.07, 0x2a3037, { axis: "z", seg: 12 }); // hub motor
  b.line([P([0.36, -0.04]), P([0.22, -R])], 0x9aa5b1); // kickstand
  b.box(onPack(x0, z), [0.44, 0.11, 0.12], 0x1c2229, { rot: [0, 0, DT], edge: KIND.liion.c });
}
// the same bike as an outline that only appears from step st: where it should be parked and charged instead
function ghostBike(b, x0, z, st) {
  const P = (p) => pt(x0, z, p), o = { r: 0.014, st, speed: 0.25 };
  [[0, 0], BK.fa].forEach((w) => b.pipe("safe", ring(P(w), R, 18), o));
  b.pipe("safe", [P(BK.fa), P(BK.hb), P(BK.bb), P([0, 0]), P(BK.ss)], o);
  b.pipe("safe", [P(BK.bb), P(BK.st), P(BK.sp)], o); b.pipe("safe", [P(BK.tl), P(BK.tt)], o); b.pipe("safe", [P(BK.hb), P(BK.ht), P(BK.bar)], o);
  b.pipe("safe", [onPack(x0, z, -0.21), onPack(x0, z, 0.21)], { r: 0.055, st, speed: 0.25 });
}

const BX = 1.24, BZ = 3.4; // the e-bike in the front hall: rear axle x, and the line it is parked on, just inside the door
const OUT = [2.6, Y1 + 0.35, 3.93]; // hall outlet on the front wall, right of the door
const CH = [2.2, Y1 + 0.04, 3.68]; // its charger, on the floor
const SX = -4.6, SZ = -3.45; // the safer spot: the back corner of the main floor, far from both doors and the stairs
const ALARM = [-4.0, Y2 - 0.33, -3.1];
const SCH = [-4.7, Y1 + 0.04, -2.8]; // the charger that came with it, on the floor by an outlet on the side wall
const SHELF = [-3.2, 3.76]; // basement shelf of tool batteries against the front wall: centre x, z
const SD = 0.8; // side door in the right wall, centred at this z
const MEET = [7.0, 0.03, 6.2]; // meeting place on the front lawn, well clear of the house

const VIEW = {
  steps: [
    { t: "Where batteries live in a house", d: "Lithium-ion batteries now power a lot of the house: an e-bike or e-scooter in the hall, power tool packs on a basement shelf, laptops and phones beside the bed. They pack a lot of energy into a small space. Most never cause trouble, but a damaged or poorly made one can fail without warning.", at: [1.0, 1.3, 1.0], dist: 17, az: 0.62, el: 0.3 },
    { t: "Charging is when most fires start", d: "Many battery fires start while the battery is charging or just after. Current flows from the outlet through the charger into the pack, and the cells warm as they fill. A charger that does not match, a pack that was dropped or got wet, or charging in a hot spot can push a cell past its limit.", at: [1.9, Y1 + 0.55, 3.5], dist: 4.3, az: 0.35, el: 0.2 },
    { inside: true, t: "Thermal runaway", d: "A cell that overheats starts to break down and makes its own heat faster than it can lose it. It vents hot, flammable and toxic gas, then bursts into flame, and the heat sets off the cell beside it. The fire moves cell by cell in jets of flame, and it can flare up again after it seems to be out.", at: [1.75, Y1 + 0.22, BZ], dist: 2.6, az: 0.3, el: 0.15 },
    { t: "Blocking the way out", d: "This bike is parked by the front door, the main way out. A battery fire can grow in seconds, and its smoke rises up the open stairwell to the bedrooms. The way down the stairs now leads into the fire. Keep e-bikes and scooters away from doors and stairs, and make sure every bedroom has a second way out.", at: [1.0, Y2 - 0.2, 2.4], dist: 11, az: 0.55, el: 0.22 },
    { t: "Safer charging", d: "Charge it away from the doors and stairs you would escape by, on a hard floor, in a room with a working smoke alarm. Use only the charger that came with it, plug it straight into the wall, and unplug it when it is full. Stop using any battery that is swollen, dented or damaged.", at: [-2.8, Y1 + 0.8, -1.8], dist: 7.5, az: -2.35, el: 0.42 },
    { t: "If one catches fire", d: "If a battery hisses, pops, smokes or catches fire, get everyone out at once, by a door away from the fire. Close the door behind you to hold back the smoke, and call 911 from outside. Do not try to put it out with a garden hose indoors. A battery fire can keep burning and flare up again, so leave it to firefighters.", at: [4.1, Y1 + 0.3, 2.3], dist: 12, az: 0.9, el: 0.32 }
  ],
  build(b) {
    // ---- where the batteries are: the e-bike in the hall, tool packs in the basement, a laptop and a phone upstairs
    eBike(b, BX, BZ);
    panel(b, { dim: true });
    const [sx, sz] = SHELF;
    [[-0.55, -0.16], [0.55, -0.16], [-0.55, 0.16], [0.55, 0.16]].forEach(([dx, dz]) => b.box([sx + dx, YB + 0.9, sz + dz], [0.03, 1.8, 0.03], TONE.steel, { edge: 0x8f9aa6 }));
    [0.45, 0.95, 1.45].forEach((y) => b.box([sx, YB + y, sz], [1.14, 0.03, 0.36], TONE.steel, { edge: 0x8f9aa6 }));
    [-0.32, -0.12].forEach((dx) => b.box([sx + dx, YB + 1.015, sz], [0.16, 0.1, 0.12], 0x1c2229, { edge: KIND.liion.c }));
    b.box([sx + 0.28, YB + 1.0, sz], [0.22, 0.07, 0.16], TONE.body, { edge: 0x8f9aa6 }); b.box([sx + 0.28, YB + 1.085, sz], [0.16, 0.1, 0.12], 0x1c2229, { edge: KIND.liion.c });
    b.box([2.55, Y2 + 0.515, 2.05], [0.34, 0.02, 0.24], 0x4a525d, { edge: 0xb9c2cc }); b.box([2.55, Y2 + 0.63, 1.9], [0.34, 0.22, 0.012], 0x2a3037, { rot: [-0.3, 0, 0], edge: 0xb9c2cc }); b.glow([2.55, Y2 + 0.53, 2.08], [0.22, 0.006, 0.1], KIND.liion.c);
    b.box([-2.3, Y2 + 0.25, 2.75], [0.4, 0.5, 0.4], TONE.body, { edge: 0x8f9aa6 }); b.glow([-2.3, Y2 + 0.51, 2.75], [0.08, 0.012, 0.15], KIND.liion.c);
    [[onPack(BX, BZ), [0.32, 0.32, 0.14]], [[sx, YB + 1.05, sz], [0.7, 0.12, 0.12]], [[2.55, Y2 + 0.6, 2.0], [0.32, 0.12, 0.22]], [[-2.3, Y2 + 0.56, 2.75], [0.12, 0.06, 0.14]]].forEach(([p, a]) => b.emit("liion", { at: p, dir: [0, 1, 0], len: 0.35, spread: 0.1, n: 10, st: 0, speed: 0.25, size: 1.1, area: a }));

    // ---- charging: current from the panel to the hall outlet, through the charger on the floor and into the pack
    b.glow(OUT, [0.07, 0.11, 0.02], KIND.wire.c);
    b.box(CH, [0.2, 0.08, 0.11], TONE.body, { edge: 0x9aa5b1 }); b.glow([CH[0] - 0.11, CH[1] + 0.02, CH[2]], [0.02, 0.02, 0.05], 0xff5a3c);
    b.wire("wire", fromPanel(2.6, 3.9, Y1 + 0.35), { st: 1 });
    b.wire("wire", [[2.6, Y1 + 0.32, 3.95], [2.6, Y1 + 0.05, 3.92], [CH[0] + 0.1, CH[1], CH[2] + 0.04]], { st: 1 });
    b.wire("wire", [[CH[0] - 0.1, CH[1], CH[2]], [1.85, Y1 + 0.03, 3.6], [1.72, Y1 + 0.15, 3.52], onPack(BX, BZ + 0.065, -0.16, 0.04)], { st: 1, speed: 1.2 });
    b.pipe("wire", [onPack(BX, BZ, -0.22), onPack(BX, BZ, 0.22)], { r: 0.085, st: 1, speed: 0.3, to: "fire", legend: false });
    b.emit("supply", { at: onPack(BX, BZ, 0, 0.12), dir: [0, 1, 0], len: 0.35, spread: 0.06, n: 10, st: 1, speed: 0.3, size: 0.8, area: [0.26, 0.2, 0.1], legend: false });

    // ---- thermal runaway, seen through the pack: the top cell overheats and sets off the next one down
    for (let i = 0; i < 6; i++) b.cyl(onPack(BX, BZ, 0.175 - i * 0.07, 0.068), 0.03, 0.1, [0xff3a1a, 0xff7a2a, 0xc9822a][i] || 0x4a525d, { axis: "z", seg: 8, glow: i < 3, edge: i < 3 ? false : 0x8f9aa6 });
    b.pipe("fire", [onPack(BX, BZ, 0.175, 0.068), onPack(BX, BZ, 0.035, 0.068)], { r: 0.014, st: 2, speed: 1.4, legend: false });
    b.emit("fire", { at: onPack(BX, BZ, 0.24, 0.08), dir: [-0.3, 1, 0.25], len: 0.7, spread: 0.05, n: 18, st: 2, speed: 1.2, size: 0.85 });
    b.emit("fire", { at: onPack(BX, BZ + 0.02, -0.23, 0.04), dir: [-1, -0.05, 0.3], len: 0.8, spread: 0.05, n: 18, st: 2, speed: 1.3, size: 0.85 });
    b.emit("smoke", { at: onPack(BX, BZ, 0.02, 0.16), dir: [0.05, 1, 0.1], len: 1.0, spread: 0.2, n: 24, st: 2, speed: 0.35, size: 1.1 });

    // ---- the bike by the front door: the fire spreads, smoke climbs the open stairwell, and the way down leads into it
    b.emit("fire", { at: [1.7, Y1 + 0.5, 3.4], dir: [0, 1, 0], len: 1.3, spread: 0.2, n: 50, st: 3, speed: 0.6, size: 1.7, area: [1.4, 0.6, 0.5] });
    b.emit("smoke", { at: [1.7, Y1 + 1.2, 3.3], dir: [0, 1, 0], len: 1.8, spread: 0.3, n: 24, st: 3, speed: 0.25, size: 1.8, area: [1.0, 0, 0.5] });
    b.emit("smoke", { at: [1.4, Y2 - 0.45, 3.0], dir: [-1, 0.1, -0.3], len: 1.5, spread: 0.3, n: 22, st: 3, speed: 0.2, size: 1.9 });
    b.emit("smoke", { at: [0, Y1 + 2.1, 2.0], dir: [0, 1, 0.15], len: 3.0, spread: 0.2, n: 55, st: 3, speed: 0.2, size: 2.0, area: [0.8, 0.5, 2.2] });
    b.emit("smoke", { at: [0.5, Y3 - 0.45, 2.0], dir: [0, 0, -1], len: 0.2, spread: 1.2, n: 45, st: 3, speed: 0.1, size: 2.0, area: [6, 0.15, 3.2] });
    b.pipe("exit", [[1.6, Y2 + 0.25, 2.2], [1.0, Y2 + 0.25, 3.7], [0, Y2 + 0.25, 3.7], [0, Y2 + 0.25, 3.4], [0, Y1 + 0.25, 0.5], [0.75, Y1 + 0.25, 0.45], [1.2, Y1 + 0.25, 1.6], [1.45, Y1 + 0.25, 2.75]], { r: 0.04, st: 3, speed: 0.9, to: "fire" });
    b.pipe("exit", [[2.9, Y2 + 0.25, 3.25], [3.0, Y2 + 1.05, 3.85], [3.0, Y2 + 1.05, 4.6]], { r: 0.04, st: 3, speed: 0.9 });
    b.pipe("exit", [[2.2, Y2 + 0.85, Z1 + 0.02], [3.8, Y2 + 0.85, Z1 + 0.02], [3.8, Y2 + 2.15, Z1 + 0.02], [2.2, Y2 + 2.15, Z1 + 0.02], [2.2, Y2 + 0.85, Z1 + 0.02]], { r: 0.02, st: 3, speed: 0.5 });

    // ---- the safer setup: a back room with a hard floor and a smoke alarm, the charger that came with it, into the wall
    b.heat([SX - 0.35, Y1 + 0.012, -3.95], [SX + 1.4, Y1 + 0.012, -3.95], [SX + 1.4, Y1 + 0.012, -2.55], [SX - 0.35, Y1 + 0.012, -2.55], 0, { color: 0x9aa3ad, gain: 0.5 });
    b.cyl(ALARM, 0.15, 0.05, 0xf2f4f0, { glow: true, edge: false, seg: 14 }); b.cyl([ALARM[0], ALARM[1] - 0.035, ALARM[2]], 0.035, 0.02, 0xff4a3a, { glow: true, edge: false, seg: 8 });
    b.glow([-4.93, Y1 + 0.35, SCH[2]], [0.02, 0.11, 0.07], KIND.wire.c);
    b.box(SCH, [0.11, 0.08, 0.2], TONE.body, { edge: 0x9aa5b1 });
    ghostBike(b, SX, SZ, 4);
    b.pipe("safe", [[-4.94, Y1 + 0.32, SCH[2]], [-4.9, Y1 + 0.05, SCH[2]], [SCH[0] - 0.06, SCH[1], SCH[2]]], { r: 0.016, st: 4, speed: 1.2 });
    b.pipe("safe", [[SCH[0] + 0.04, SCH[1], SCH[2] - 0.1], [-4.25, Y1 + 0.03, -3.25], onPack(SX, SZ + 0.065, -0.16, 0.04)], { r: 0.016, st: 4, speed: 1.2 });
    b.emit("safe", { at: [ALARM[0], ALARM[1] - 0.1, ALARM[2]], dir: [0, -1, 0], len: 0.7, spread: 0.3, n: 12, st: 4, speed: 0.25, size: 1.0 });

    // ---- if one catches fire: out the side door, closed behind you, and call from outside; no garden hose indoors
    b.box([X1 + 0.02, Y1 + 1.05, SD], [0.05, 2.08, 0.88], 0x2f3a44, { edge: 0x9aa5b1 });
    b.box([X1 + 0.45, Y1 / 2, SD], [0.9, Y1, 1.2], 0x3a424c, { wire: true, edge: 0x8f9aa6 });
    b.cyl([X1 + 0.2, 0.3, 2.0], 0.18, 0.1, 0x3f5a46, { axis: "x", seg: 12 }); b.glow([X1 + 0.03, 0.5, 2.0], [0.05, 0.06, 0.06], 0x9aa5b1);
    b.pipe("exit", [[-2.6, Y1 + 0.25, 0.3], [0.9, Y1 + 0.25, 0.3], [4.6, Y1 + 0.25, SD], [5.5, Y1 + 0.25, SD], [6.1, 0.2, SD], [7.0, 0.15, 1.8], [MEET[0], 0.15, MEET[2] - 0.5]], { r: 0.045, st: 5, speed: 0.9 });
    b.pipe("exit", ring([MEET[0], MEET[2], 0], 0.5, 16).map(([x, z]) => [x, MEET[1], z]), { r: 0.03, st: 5, speed: 0.4 });

    b.label("E-bike in the front hall", pt(BX, BZ, [BK.fa[0], 0.02 - R]), 0); b.label("Tool batteries", [sx - 0.2, YB + 1.15, sz], 0); b.label("Laptop", [2.55, Y2 + 0.75, 1.9], 0); b.label("Phone by the bed", [-2.3, Y2 + 0.55, 2.75], 0);
    b.label("Hall outlet", [OUT[0], OUT[1] + 0.1, OUT[2]], 1); b.label("Charger", CH, 1); b.label("Pack warming up", onPack(BX, BZ, 0.12, 0.14), 1);
    b.label("Spreads cell to cell", onPack(BX, BZ, 0.175, 0.068), 2); b.label("Jets of flame", [1.0, Y1 + 0.42, 3.48], 2); b.label("Toxic gas venting", [1.82, onPack(BX, BZ)[1] + 0.45, BZ + 0.05], 2);
    b.label("Front door blocked by fire", [1.7, Y1 + 1.5, 3.4], 3); b.label("Smoke up the stairwell", [-0.45, Y2 + 0.7, 2.6], 3); b.label("Way out 2: the window", [3.0, Y2 + 2.15, Z1], 3);
    b.label("Hard floor, away from exits", pt(SX, SZ, [0.23, 0.7]), 4); b.label("Working smoke alarm", ALARM, 4); b.label("Its own charger", SCH, 4); b.label("Not by the front door", [1.7, Y1 + 1.3, 3.4], 4);
    b.label("Out the side door", [2.8, Y1 + 0.3, 0.55], 5); b.label("Close the door behind you", [X1, Y1 + 2.05, SD + 0.44], 5); b.label("Call 911 from outside", MEET, 5); b.label("No garden hose indoors", [X1 + 0.2, 0.5, 2.0], 5);
    // overview only (no step shows them): each links to the step that shows that part
    b.label("E-bike battery", onPack(BX, BZ), -1, { key: true }); b.label("Front door", [1.3, Y1 + 2.4, Z1], -1, { key: true }); b.label("Tool batteries", [sx - 0.2, YB + 1.15, sz], -1, { key: true }); b.label("Side door", [X1, Y1 + 2.05, SD], -1, { key: true });
  }
};

export const NEW_HAZARDS = [{
  id: "battery-fire", name: "Lithium battery fires", risk: "fire", when: "Any time, mostly while charging",
  icon: "M3 13h15v8H3zM18 15.5h2.5v3H18M10.5 2.5c.9 1.8 3 3 3 5.7a3 3 0 0 1-6 0c0-1.2.6-1.98 1.2-2.7.24 1.02.6 1.5 1.2 1.5 0-1.5.18-2.88.6-4.5z",
  blurb: "", signs: [], prevent: [], act: [],
  view: VIEW
}];
