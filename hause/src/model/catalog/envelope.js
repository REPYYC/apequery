// The shell and the ground: where heat leaves (a heat map), radon, and the roof and attic.
import { AT, X0, X1, Z0, Z1, YB, Y1, Y2, Y3, roofY, KIND } from "./common.js";
import { YR, WINDOWS, winQuad } from "../shell.js";

/* ------------------------------------------------------------------ heat loss */
// heat value (0 cold surface, 1 hottest) for each part of the shell, and how many heat particles leave through it
function heatMap(b, v) {
  const n = (x, k = 22) => Math.max(0, Math.round(x * k));
  // stage 0: the ceiling under the attic
  b.heat([X0, Y3, Z0], [X1, Y3, Z0], [X1, Y3, Z1], [X0, Y3, Z1], v.attic);
  b.emit("heat", { at: [0, Y3 + 0.1, 0], dir: [0, 1, 0], len: 2.0, spread: 0.1, n: n(v.attic, 70), st: 0, speed: 0.22, size: 1.1, area: [9, 0, 7] });
  // stage 1: walls, storey by storey
  const walls = (y0, y1, val, st) => {
    b.heat([X0, y0, Z1], [X1, y0, Z1], [X1, y1, Z1], [X0, y1, Z1], val); b.heat([X0, y0, Z0], [X1, y0, Z0], [X1, y1, Z0], [X0, y1, Z0], val);
    b.heat([X0, y0, Z0], [X0, y0, Z1], [X0, y1, Z1], [X0, y1, Z0], val); b.heat([X1, y0, Z0], [X1, y0, Z1], [X1, y1, Z1], [X1, y1, Z0], val);
    const ym = (y0 + y1) / 2, h = y1 - y0, k = n(val, 16);
    b.emit("heat", { at: [0, ym, Z1 + 0.05], dir: [0, 0.3, 1], len: 1.3, spread: 0.08, n: k, st, speed: 0.2, area: [9, h, 0] }); b.emit("heat", { at: [0, ym, Z0 - 0.05], dir: [0, 0.3, -1], len: 1.3, spread: 0.08, n: k, st, speed: 0.2, area: [9, h, 0] });
    b.emit("heat", { at: [X1 + 0.05, ym, 0], dir: [1, 0.3, 0], len: 1.3, spread: 0.08, n: k, st, speed: 0.2, area: [0, h, 7] }); b.emit("heat", { at: [X0 - 0.05, ym, 0], dir: [-1, 0.3, 0], len: 1.3, spread: 0.08, n: k, st, speed: 0.2, area: [0, h, 7] });
  };
  walls(Y1, Y2, v.walls, 1); walls(Y2, Y3, v.walls, 1);
  // stage 2: windows and the door
  WINDOWS.forEach((w) => {
    const base = w[3] < Y1, q = winQuad(w, 0.03); b.heat(q[0], q[1], q[2], q[3], v.windows, { gain: 1.25 });
    const [plane, at, u, y] = w, s = Math.sign(at);
    b.emit("heat", { at: plane === "z" ? [u, y, at + s * 0.08] : [at + s * 0.08, y, u], dir: plane === "z" ? [0, 0.35, s] : [s, 0.35, 0], len: 1.7, spread: 0.1, n: n(v.windows, base ? 6 : 12), st: 2, speed: 0.26, size: 1.2, area: plane === "z" ? [w[4] * 1.6, w[5] * 1.6, 0] : [0, w[5] * 1.6, w[4] * 1.6] });
  });
  b.heat([1.15, Y1, Z1 + 0.03], [2.05, Y1, Z1 + 0.03], [2.05, Y1 + 2.1, Z1 + 0.03], [1.15, Y1 + 2.1, Z1 + 0.03], v.door, { gain: 1.2 });
  // stage 3: basement walls, the slab and the rim joist (the band where the floor frame sits on the foundation)
  const bw = (a, c, val, g) => b.heat([a[0], a[1], a[2]], [c[0], a[1], c[2]], [c[0], c[1], c[2]], [a[0], c[1], a[2]], val, { gain: g });
  [[[X0, YB, Z1], [X1, Y1 - 0.3, Z1]], [[X0, YB, Z0], [X1, Y1 - 0.3, Z0]], [[X0, YB, Z0], [X0, Y1 - 0.3, Z1]], [[X1, YB, Z0], [X1, Y1 - 0.3, Z1]]].forEach(([a, c]) => bw(a, c, v.basement, 1));
  [[[X0, Y1 - 0.3, Z1 + 0.02], [X1, Y1, Z1 + 0.02]], [[X0, Y1 - 0.3, Z0 - 0.02], [X1, Y1, Z0 - 0.02]], [[X0 - 0.02, Y1 - 0.3, Z0], [X0 - 0.02, Y1, Z1]], [[X1 + 0.02, Y1 - 0.3, Z0], [X1 + 0.02, Y1, Z1]]].forEach(([a, c]) => bw(a, c, v.rim, 1.2));
  b.heat([X0, YB, Z0], [X1, YB, Z0], [X1, YB, Z1], [X0, YB, Z1], v.slab);
  b.emit("heat", { at: [0, 0.3, Z1 + 0.05], dir: [0, 0.2, 1], len: 1.2, spread: 0.06, n: n(v.rim, 22), st: 3, speed: 0.22, area: [9.6, 0.3, 0] });
  b.emit("heat", { at: [X1 + 0.05, 0.3, 0], dir: [1, 0.2, 0], len: 1.2, spread: 0.06, n: n(v.rim, 18), st: 3, speed: 0.22, area: [0, 0.3, 7.6] });
  b.emit("heat", { at: [0, -1.2, Z1 + 0.05], dir: [0, 0, 1], len: 0.8, spread: 0.05, n: n(v.basement, 20), st: 3, speed: 0.14, size: 0.9, area: [9.6, 2, 0] });
  // stage 4: air leakage. Warm air escapes high, cold air is drawn in low.
  const k = v.leak;
  [[-2.5, Y3, 1.5], [2.4, Y3, -1.8], [0, Y3, 0.9], [-3.2, Y3, -2.2], [3, Y3, 2.4]].forEach((p) => b.emit("leak", { at: p, dir: [0, 1, 0], len: 1.8, spread: 0.18, n: n(k, 9), st: 4, speed: 0.4, size: 1.3 }));
  [[-3, Y1 - 0.15, 5.4, 0, 0, -1], [3, Y1 - 0.15, 5.4, 0, 0, -1], [6.4, Y1 - 0.15, 0, -1, 0, 0], [-6.4, Y1 - 0.15, -1, 1, 0, 0], [3.4, -0.15, 5.3, 0, 0, -1]].forEach(([x, y, z, dx, dy, dz]) => b.emit("fresh", { at: [x, y, z], dir: [dx, dy, dz], len: 1.4, spread: 0.1, n: n(k, 9), st: 4, speed: 0.35, size: 1.1, area: [dx ? 0 : 2.5, 0.1, dz ? 0 : 2.5] }));
  b.emit("leak", { at: [0, Y1 + 0.3, 0.5], dir: [0, 1, 0], len: 5.4, spread: 0.5, n: n(k, 16), st: 4, speed: 0.12, size: 1.0, area: [1.2, 0, 2.5], legend: false });
}
const ENV_STEPS = (last) => [
  { t: "The ceiling under the attic", d: "Warm air collects at the top of the house and pushes on the ceiling all winter. Attic insulation is the cheapest to add, because it is simply laid or blown on top of what is there.", at: [0, Y3, 0], dist: 19, az: 0.62, el: 0.5 },
  { t: "The walls", d: "Walls are the largest surface. Heat passes most easily through the wood studs, which insulate far less than the insulation between them. Adding more usually means working from the outside when the siding is replaced.", at: [0, 3.4, 1], dist: 23, az: 0.4, el: 0.25 },
  { t: "Windows and doors", d: "Even a good window insulates a small fraction as well as the wall around it, so glass shows up as the hottest patches. A second or third pane, a coating that reflects heat back in, and a tight frame each make a real difference.", at: [-1, 3.2, 4], dist: 16, az: 0.25, el: 0.2 },
  { t: "The basement and the rim joist", d: "Bare concrete conducts heat readily. The band where the wood floor frame sits on the foundation is thin and leaky and is one of the worst spots in an older house.", at: [0, -0.6, 4], dist: 15, az: 0.3, el: 0.15 },
  { t: "Air leaks and the stack effect", d: "Warm air is buoyant. It escapes through gaps at the top of the house, and that pulls cold air in through gaps at the bottom. In many older houses this moving air carries off as much heat as all the surfaces combined.", at: [0, 3, 0], dist: 25, az: 0.62, el: 0.3 },
  last
];

export const ENVELOPE = {
  id: "envelope", name: "Heat loss", group: "Shell", pick: "House",
  icon: "M10 4a2 2 0 0 1 4 0v9.5a4 4 0 1 1-4 0zM12 9v8",
  summary: "Every heating system is only replacing heat the house is losing. This is a heat map of where it goes: blue surfaces hold heat in, red ones let it out.",
  variants: [
    {
      id: "original", name: "1970s, as built", shell: 0.55,
      blurb: "A typical house of its time: thin attic insulation, two-by-four walls, early double-pane windows, a bare concrete basement and a great many small air leaks.",
      facts: [["Attic", "R-12 to R-20"], ["Walls", "R-8 to R-12"], ["Windows", "Double-pane, metal or wood frames"], ["Basement", "Bare concrete"], ["Air leakage", "6–10 air changes per hour at test pressure"]],
      steps: ENV_STEPS({ t: "Where to start", d: "In a house like this, sealing the air leaks and topping up the attic come first because they cost the least for what they save. The rim joist and basement walls come next. Windows usually come last: they are the most expensive way to save a unit of heat.", at: [0, 2.7, 0.2], dist: 25, az: 0.62, el: 0.32, st: 4 }),
      watch: ["Rooms that are cold near the floor and warm at the ceiling", "Frost or condensation on windows in winter", "Icicles and bare patches on the roof after snow", "A furnace that runs constantly in a cold snap"],
      build(b) { heatMap(b, { attic: 0.8, walls: 0.68, windows: 1, door: 0.86, basement: 0.88, rim: 1, slab: 0.5, leak: 1 }); labels(b); }
    },
    {
      id: "upgraded", name: "Upgraded", shell: 0.55,
      blurb: "The same house after the usual retrofits: air sealing, a deep layer of attic insulation, insulated basement walls and rim joist, and new triple-pane windows.",
      facts: [["Attic", "R-50 or more"], ["Walls", "R-12, or R-20 with exterior insulation"], ["Windows", "Triple-pane, coated, insulated frames"], ["Basement", "R-12 to R-20 walls"], ["Air leakage", "About 3 air changes per hour at test pressure"]],
      steps: ENV_STEPS({ t: "What changed, and what did not", d: "The attic, basement and air leaks improved the most. The walls barely changed, because adding to them means re-siding. A tighter house also holds moisture in, so it needs a ventilator running to stay healthy.", at: [0, 2.7, 0.2], dist: 25, az: 0.62, el: 0.32, st: 4 }),
      watch: ["Condensation on windows after air sealing: the house now needs planned ventilation", "Attic insulation blocking the soffit vents", "Basement insulation installed against a wall that still gets wet"],
      build(b) { heatMap(b, { attic: 0.26, walls: 0.52, windows: 0.7, door: 0.55, basement: 0.36, rim: 0.4, slab: 0.38, leak: 0.4 }); labels(b); }
    },
    {
      id: "high-performance", name: "High-performance new build", shell: 0.55,
      blurb: "A house designed around its shell: thick, continuous insulation on every side including under the slab, triple-pane windows and an airtight layer that is tested before the drywall goes on.",
      facts: [["Attic", "R-60 to R-80"], ["Walls", "R-30 to R-40"], ["Windows", "Triple-pane, coated, insulated frames"], ["Basement", "Insulated walls and under the slab"], ["Air leakage", "1 air change per hour or less at test pressure"]],
      steps: ENV_STEPS({ t: "A small heater is enough", d: "With this little heat escaping, the house needs a fraction of the heating equipment. The windows are now the weakest part of the shell, and a heat recovery ventilator is essential because almost no air gets in by accident.", at: [0, 2.7, 0.2], dist: 25, az: 0.62, el: 0.32, st: 4 }),
      watch: ["A ventilator that is switched off: this house depends on it", "Holes cut through the air barrier for later wiring or plumbing", "Overheating in summer from large unshaded windows"],
      build(b) { heatMap(b, { attic: 0.1, walls: 0.16, windows: 0.44, door: 0.3, basement: 0.14, rim: 0.14, slab: 0.1, leak: 0.12 }); labels(b); }
    }
  ]
};
function labels(b) {
  b.label("Ceiling", [0, Y3, 0], 0); b.label("Wall", [3, Y1 + 1.6, Z1], 1); b.label("Stud lines conduct heat", [-1, Y2 + 1.4, Z1], 1); b.label("Window", [-3, Y1 + 1.55, Z1], 2); b.label("Front door", [1.6, Y1 + 1.4, Z1], 2);
  b.label("Rim joist", [0, Y1 - 0.15, Z1], 3); b.label("Basement wall", [-2, -1.2, Z1], 3); b.label("Warm air leaks out high", [0, Y3 + 1.2, 0.9], 4); b.label("Cold air is pulled in low", [3, Y1 - 0.15, 4.6], 4);
  b.label("Windows", [-3, Y2 + 1.5, Z1], 0, { key: true }); b.label("Attic", [0, Y3 + 0.3, 0], 0, { key: true }); b.label("Rim joist", [3.5, Y1 - 0.15, Z1], 0, { key: true });
}

/* ------------------------------------------------------------------ radon */
// soil gas under and around the house, and the points where it gets in
const ENTRY = [[-4.8, YB, 3.8], [4.8, YB, -3.8], [4.4, YB, 0.6], [-2.9, YB, -1.8], [1.8, YB, 3.4], [0.5, YB, -0.5], [-4.8, YB, -1.5]];
function soilGas(b, { st = 0, enter = 1, room = 2, drawn = false }) {
  b.emit("radon", { at: [0, -5.2, 0], dir: [0, 1, 0], len: 2.6, spread: 0.2, n: 260, st, speed: 0.16, size: 1.9, area: [13, 1.2, 11] });
  // cracks in the slab and the joint where the slab meets the wall
  b.line([[0.5, YB + 0.01, -0.5], [1.2, YB + 0.01, 0.3], [0.9, YB + 0.01, 1.1], [1.7, YB + 0.01, 1.9]], 0xd98cff); b.line([[-1.5, YB + 0.01, 1.0], [-2.3, YB + 0.01, 1.6], [-2.1, YB + 0.01, 2.6]], 0xd98cff);
  b.cyl([4.4, YB - 0.3, 0.6], 0.3, 0.6, 0x27323a, { seg: 16 }); b.cyl([-2.9, YB + 0.01, -1.8], 0.1, 0.02, 0x59636e);
  if (!drawn) {
    ENTRY.forEach((p) => b.emit("radon", { at: [p[0], p[1] - 0.3, p[2]], dir: [0, 1, 0], len: 1.5, spread: 0.2, n: 12, st: enter, speed: 0.3, size: 2.0 }));
    b.emit("radon", { at: [0, YB + 1.4, 0], dir: [0.3, 0.15, 0.2], len: 1.2, spread: 0.5, n: 130, st: room, speed: 0.07, size: 2.0, area: [9.4, 2.4, 7.4] });
    b.emit("radon", { at: [0, Y1 + 0.2, 2], dir: [0, 1, 0], len: 2.2, spread: 0.4, n: 12, st: room, speed: 0.08, size: 1.0, area: [1, 0, 2.5], legend: false });
  }
}
export const RADON = {
  id: "radon", name: "Radon", group: "Shell", pick: "Basement",
  icon: "M12 12m-2 0a2 2 0 1 0 4 0a2 2 0 1 0-4 0M12 3v4M12 17v4M4.2 7.5l3.5 2M16.3 14.5l3.5 2M4.2 16.5l3.5-2M16.3 9.5l3.5-2",
  summary: "Radon is a radioactive gas that seeps out of the ground everywhere. Outdoors it blows away. A house can draw it in and hold it, and you cannot see or smell it.",
  variants: [
    {
      id: "unmitigated", name: "Without mitigation",
      blurb: "Any house in contact with the ground can have high radon: new or old, with or without a basement. The level depends on the soil under that one house and how the house breathes, so the house next door tells you nothing.",
      facts: [["Canadian guideline", "200 Bq/m³: act if a long-term test is above it"], ["Test", "At least 91 days, in the heating season"], ["Where", "The lowest level someone spends time on"], ["Health", "The leading cause of lung cancer in people who have never smoked"]],
      steps: [
        { t: "Radon comes from the ground", d: "Uranium is present in small amounts in ordinary soil and rock. As it decays it produces radon, a gas that moves up through the spaces between soil grains.", at: [0, -3.4, 2], dist: 18, az: 0.5, el: 0.12 },
        { t: "It gets in through gaps", d: "The gas enters wherever the house is open to the soil: the joint where the floor meets the wall, cracks in the slab, the sump pit, floor drains, and the holes where pipes pass through.", at: [1, -2.2, 1], dist: 14, az: 0.7, el: 0.45 },
        { t: "The house pulls it in and holds it", d: "In winter, warm air rising and leaking out of the top of the house leaves the basement at slightly lower pressure than the soil. That steady suction draws soil gas in, and closed windows keep it there.", at: [0, 0.5, 0], dist: 24, az: 0.62, el: 0.25 },
        { t: "Only a test tells you", d: "A small detector left on the lowest lived-in level for three months or more gives a reliable average, because levels swing from day to day. Short tests of a few days can mislead in either direction.", at: [0.3, -1.4, -1.0], dist: 8, az: 0.4 }
      ],
      watch: ["A house that has never had a long-term test", "A finished basement used as a bedroom or playroom", "An open sump pit or an untrapped floor drain", "A result above 200 Bq/m³: Health Canada advises fixing it within two years, sooner if it is much higher"],
      build(b) {
        soilGas(b, { st: 0, enter: 1, room: 2 });
        b.box([0.3, YB + 0.95, -1.0], [0.4, 0.04, 0.3], 0x4a525d); b.cyl([0.3, YB + 1.02, -1.0], 0.07, 0.1, 0xd9dcd6);
        b.label("Soil gas", [3, -4, 3], 0); b.label("Slab crack", [1.2, YB, 0.3], 1); b.label("Floor-wall joint", [-4.8, YB, 3.8], 1); b.label("Sump pit", [4.4, YB, 0.6], 1); b.label("Floor drain", [-2.9, YB, -1.8], 1);
        b.label("Radon collects in the basement", [2, -1.0, 2], 2); b.label("Warm air leaving the top pulls on the bottom", [0, Y3, 0], 2); b.label("Long-term detector", [0.3, YB + 1.02, -1.0], 3);
        b.label("Soil gas", [3, -4, 3], 0, { key: true }); b.label("Entry points in the slab", [1.2, YB, 0.3], 0, { key: true });
      }
    },
    {
      id: "mitigated", name: "With a mitigation system",
      blurb: "The standard fix is sub-slab depressurisation: a pipe through the basement floor and a small fan that runs all the time. It lowers the pressure under the slab so soil gas is drawn into the pipe instead of into the house.",
      facts: [["Typical result", "A reduction of 80% or more"], ["Fan", "Runs continuously on about as much power as a light bulb"], ["Installed in", "Usually less than a day"], ["Fan life", "About 10 years"], ["Afterwards", "Re-test to confirm, then every few years"]],
      steps: [
        { t: "A suction point under the slab", d: "The installer cores a hole through the basement floor and hollows out a small pit in the gravel beneath it. That pit is where the system draws from.", at: [0.6, -2.3, -3.0], dist: 7, az: 0.5, el: 0.3 },
        { t: "A fan that never stops", d: "A sealed pipe rises from the pit to a quiet inline fan. The fan keeps the gravel bed under the whole slab at lower pressure than the basement air.", at: [0.6, -0.6, -3.2], dist: 6.5, az: 0.4 },
        { t: "Soil gas is drawn to the pipe", d: "With the pressure reversed, air now leaks down through the slab's gaps rather than up, and soil gas from under the whole floor moves sideways to the suction point.", at: [0, -2.8, 0], dist: 17, az: 0.7, el: 0.35 },
        { t: "It is released outdoors", d: "The pipe carries the gas outside and releases it away from windows and doors, where it thins out in the open air within a few metres.", at: [0.6, 0.6, -4.6], dist: 8, az: 2.7 },
        { t: "Sealing helps the fan", d: "A sealed lid on the sump pit, sealant in the larger cracks and a trap in the floor drain close the easy paths, so the fan can hold suction under the slab with less effort.", at: [3, -2.2, 0.5], dist: 10, az: 0.9, el: 0.4 },
        { t: "A gauge, then a new test", d: "A simple liquid gauge on the pipe shows at a glance that the fan is pulling. The proof is a second long-term test after the system has run through part of a winter.", at: [0.6, -1.3, -3.2], dist: 5, az: 0.4 }
      ],
      watch: ["A gauge reading level on both sides: the fan has stopped", "A fan unplugged because it hums", "No follow-up test after installation", "A discharge point under a window or beside a door"],
      build(b) {
        soilGas(b, { st: 2, drawn: true });
        b.cyl([0.6, YB - 0.22, -3.2], 0.26, 0.4, 0x2a2430, { seg: 14 });
        b.pipe("radon", [[0.6, -2.5, -3.2], [0.6, -0.75, -3.2]], { r: 0.06, st: 1, speed: 0.6 });
        b.box([0.6, -0.55, -3.2], [0.34, 0.4, 0.34], 0xd9dcd6); b.fan([0.6, -0.33, -3.2], 0.13, "y", 14);
        b.pipe("radon", [[0.6, -0.35, -3.2], [0.6, 0.42, -3.2], [0.6, 0.42, -4.35]], { r: 0.06, st: 3, speed: 0.6 });
        b.box([0.6, 0.42, -4.25], [0.22, 0.22, 0.2], 0x59636e);
        b.emit("radon", { at: [0.6, 0.45, -4.4], dir: [0, 0.45, -1], len: 2.6, spread: 0.6, n: 26, st: 3, speed: 0.3, size: 1.3 });
        // gas under the slab moving sideways to the pit
        [[-4, 2.5], [4, 2.5], [-4, -1], [4, -2], [0, 3], [-2, -3.4], [3, -3.4], [0.6, 0]].forEach(([x, z]) => { const dx = 0.6 - x, dz = -3.2 - z, L = Math.hypot(dx, dz); b.emit("radon", { at: [x, YB - 0.25, z], dir: [dx, 0, dz], len: L * 0.85, spread: 0.12, n: Math.round(8 + L * 1.5), st: 2, speed: 0.22, size: 1.8 }); });
        b.box([4.4, YB + 0.03, 0.6], [0.7, 0.05, 0.7], 0xc6f24e, { glow: true }); b.line([[0.5, YB + 0.02, -0.5], [1.2, YB + 0.02, 0.3], [0.9, YB + 0.02, 1.1], [1.7, YB + 0.02, 1.9]], 0xc6f24e); b.line([[-1.5, YB + 0.02, 1.0], [-2.3, YB + 0.02, 1.6], [-2.1, YB + 0.02, 2.6]], 0xc6f24e);
        b.glow([0.6, -1.3, -3.12], [0.1, 0.24, 0.02], 0xff5a3c); b.box([0.6, -1.3, -3.13], [0.16, 0.32, 0.02], 0xd9dcd6, { edge: false });
        b.label("Suction pit", [0.6, YB, -3.2], 0); b.label("Fan", [0.6, -0.55, -3.2], 1); b.label("Sealed pipe", [0.6, -1.8, -3.2], 1); b.label("Gas moves to the pit", [-2, YB - 0.25, 0], 2); b.label("Released outdoors", [0.6, 0.42, -4.35], 3);
        b.label("Sealed sump lid", [4.4, YB, 0.6], 4); b.label("Sealed cracks", [1.2, YB, 0.3], 4); b.label("Pressure gauge", [0.6, -1.3, -3.12], 5);
        b.label("Radon fan", [0.6, -0.55, -3.2], 0, { key: true }); b.label("Vent to outdoors", [0.6, 0.42, -4.35], 0, { key: true });
      }
    }
  ]
};

/* ------------------------------------------------------------------ roof and attic */
const SL = Math.atan(0.6);
function atticBase(b, st) {
  // insulation on the attic floor, between the outside walls
  b.box([0, Y3 + 0.2, 0], [9.8, 0.36, 7.4], 0x6a5a2c, { edge: 0xd9b46a });
  b.line([[X0, Y3 + 0.01, Z0], [X1, Y3 + 0.01, Z0], [X1, Y3 + 0.01, Z1], [X0, Y3 + 0.01, Z1], [X0, Y3 + 0.01, Z0]], 0x7df9c0);
}
export const ROOF = {
  id: "roof", name: "Roof and attic", group: "Shell", pick: "Condition",
  icon: "M2 13 12 4l10 9M5 13h14M8 13v4M12 13v6M16 13v4",
  summary: "The attic is not part of the heated house. It is a cold, ventilated space whose job is to keep the roof dry from underneath, and it only works if the ceiling below it is sealed.",
  variants: [
    {
      id: "vented", name: "Working as designed",
      blurb: "Heat stays in the house because of the insulation and the air barrier at the ceiling. Outdoor air washes through the attic from the eaves to the peak, carrying off any moisture that does get in.",
      facts: [["Insulation", "About R-50 to R-60 in new homes"], ["Venting", "Roughly 1 unit of vent area per 300 of ceiling, split low and high"], ["Asphalt shingles", "15–25 years; less after hail"], ["Hail", "Class 4 impact-rated shingles resist it best"]],
      steps: [
        { t: "Insulation lies on the attic floor", d: "A deep layer of loose or batt insulation covers the ceiling of the rooms below. Its depth should be even all the way to the outside walls, which is the hardest place to reach.", at: [0, Y3 + 0.4, 0], dist: 17, az: 0.62, el: 0.42 },
        { t: "An air barrier underneath it", d: "Insulation slows heat but air passes straight through it. A sealed layer at the ceiling stops warm, damp house air from getting into the attic. Every light fixture, fan, pipe and hatch that goes through it is a possible leak.", at: [0, Y3 - 0.3, 0], dist: 15, az: 0.5, el: 0.25 },
        { t: "Cold air comes in at the eaves", d: "Vents in the soffit under the roof overhang let outdoor air in. Baffles hold the insulation back so the air has a clear channel up the underside of the roof.", at: [0, Y3 + 0.2, 4.2], dist: 11, az: 0.4, el: 0.2 },
        { t: "And leaves at the top", d: "The air rises along the roof deck and leaves through vents near the peak. That steady flow keeps the deck close to the outdoor temperature and dries off any moisture.", at: [0, YR - 0.4, 0], dist: 14, az: 0.62, el: 0.4 },
        { t: "Fans vent outside, never into the attic", d: "A bathroom fan moves litres of water vapour in a single shower. Its duct should be insulated and run all the way to a hood on the roof or wall. One that ends in the attic rains on the insulation.", at: [3, Y3 + 0.7, -2.6], dist: 9, az: 0.9, el: 0.3 }
      ],
      watch: ["Insulation pushed into the eaves, blocking the soffit vents", "A bath fan duct that ends in the attic or lies disconnected", "Dark stains on the underside of the roof deck", "Curling, cracked or bald shingles, and granules in the eavestroughs", "Dents on vents and flashing after hail: the shingles took the same hits"],
      build(b) {
        atticBase(b);
        [1, -1].forEach((s) => {
          for (let x = -4.2; x <= 4.3; x += 1.4) {
            b.pipe("fresh", [[x, roofY(4.5) - 0.12, 4.5 * s], [x, roofY(3.9) - 0.1, 3.9 * s], [x, YR - 0.22, 0.12 * s]], { r: 0.03, st: 2, speed: 0.7, to: "stale" });
            b.emit("fresh", { at: [x, roofY(4.5) - 0.9, 4.75 * s], dir: [0, 1, -0.25 * s], len: 0.8, spread: 0.08, n: 4, st: 2, speed: 0.4, size: 0.9 });
            b.box([x, roofY(3.75) - 0.2, 3.75 * s], [0.5, 0.02, 0.9], 0x4a6a8f, { rot: [SL * s, 0, 0], edge: 0x7aa8ff });
          }
          b.glow([0, roofY(4.52) - 0.08, 4.52 * s], [10.4, 0.02, 0.12], 0x7df9c0);
        });
        b.box([0, YR + 0.04, 0], [9.6, 0.08, 0.36], 0x39424d);
        b.emit("stale", { at: [0, YR + 0.1, 0], dir: [0.15, 1, 0], len: 1.3, spread: 0.12, n: 26, st: 3, speed: 0.35, size: 1.0, area: [9.4, 0, 0.2] });
        b.box([3.0, Y3 - 0.12, -2.6], [0.34, 0.2, 0.34], 0x4a525d);
        b.pipe("leak", [[3.0, Y3, -2.6], [3.0, Y3 + 0.6, -2.6], [3.0, roofY(-2.2) - 0.1, -2.2], [3.0, roofY(-2.2) + 0.12, -2.2]], { r: 0.07, st: 4, speed: 0.8 });
        b.box([3.0, roofY(-2.2) + 0.14, -2.2], [0.3, 0.14, 0.3], 0x59636e);
        b.emit("leak", { at: [3.0, roofY(-2.2) + 0.22, -2.2], dir: [0.2, 1, 0], len: 1.0, spread: 0.2, n: 9, st: 4, speed: 0.4 });
        b.label("Insulation", [-2, Y3 + 0.4, 1], 0); b.label("Air barrier at the ceiling", [2, Y3, 2], 1); b.label("Soffit vent", [0, roofY(4.52), 4.52], 2); b.label("Baffle", [1.4, roofY(3.75) - 0.2, 3.75], 2);
        b.label("Ridge vent", [-2, YR + 0.1, 0], 3); b.label("Air path under the roof deck", [-1.4, roofY(2), 2], 3); b.label("Bath fan duct to a roof hood", [3.0, roofY(-2.2) + 0.14, -2.2], 4);
        b.label("Ridge vent", [-2, YR + 0.1, 0], 0, { key: true }); b.label("Soffit vents", [0, roofY(4.52), 4.52], 0, { key: true }); b.label("Insulation", [-2, Y3 + 0.4, 1], 0, { key: true });
      }
    },
    {
      id: "ice-dam", name: "Ice dams and attic frost",
      blurb: "The two classic winter roof problems have the same cause: warm, damp house air getting into the attic. One shows up outside as ice at the eaves, the other inside as frost under the roof deck.",
      facts: [["Cause", "Air leaks through the ceiling, more than thin insulation"], ["Shows as", "Icicles, bare roof patches, ceiling stains in spring"], ["Fix order", "Seal the leaks, then insulate, then check the vents"], ["Backstop", "Waterproof membrane under the shingles at the eaves"]],
      steps: [
        { t: "Warm air leaks into the attic", d: "House air rises through gaps around ceiling lights, the attic hatch, plumbing stacks and the tops of interior walls. It brings heat and a great deal of water vapour with it.", at: [0, Y3 + 0.3, 0], dist: 16, az: 0.62, el: 0.4 },
        { t: "Snow melts from underneath", d: "The leaked heat warms the roof deck above freezing even on a cold day. The bottom of the snow pack melts and water runs down the shingles under the snow.", at: [0, roofY(1.5), 2], dist: 14, az: 0.4, el: 0.45 },
        { t: "It refreezes at the cold eave", d: "The overhang has no warm attic beneath it. When the meltwater reaches it, it freezes. Layer by layer it builds a ridge of ice with icicles hanging from it.", at: [0, roofY(4.4), 4.6], dist: 10, az: 0.35, el: 0.15 },
        { t: "Water backs up under the shingles", d: "More meltwater pools behind the ice ridge. Shingles shed running water but they are not sealed against standing water, so it works its way under them and into the wall and ceiling below.", at: [-1, Y3, 3.8], dist: 9, az: 0.3, el: 0.2 },
        { t: "Frost under the roof deck", d: "Meanwhile the water vapour in the leaked air freezes onto the cold underside of the roof. It can build up for weeks. When a warm spell arrives it melts all at once and drips through the ceiling, which gets mistaken for a roof leak.", at: [0, roofY(1.5) - 0.4, -1.5], dist: 12, az: 2.4, el: 0.1 },
        { t: "The fix is below the roof", d: "Chipping ice and heating cables treat the symptom. The cure is to seal the ceiling so warm air stays in the house, then bring the insulation up to depth and confirm the vents are clear.", at: [0, Y3, 0], dist: 20, az: 0.62, el: 0.35 }
      ],
      watch: ["Large icicles along the eaves, especially over one area", "Patches of bare roof while the neighbours' are still white", "Brown ceiling stains near outside walls in late winter", "Frost on nail tips when you look into the attic in a cold snap", "Dripping from ceiling fixtures during a chinook"],
      build(b) {
        atticBase(b);
        // leaks through the ceiling
        [[-2.5, 1.5], [2.4, -1.8], [0, 0.9], [-3.2, -2.2], [3, 2.4]].forEach(([x, z]) => { b.glow([x, Y3 + 0.02, z], [0.3, 0.02, 0.3], 0xffb38a); b.emit("leak", { at: [x, Y3 - 0.5, z], dir: [0, 1, 0], len: 2.0, spread: 0.2, n: 12, st: 0, speed: 0.35, size: 1.2 }); });
        [1, -1].forEach((s) => {
          // snow blanket, thinner where it has melted
          b.box([0, roofY(1.3) + 0.14, 1.3 * s], [10.4, 0.1, 2.9], 0x9fb0bf, { rot: [SL * s, 0, 0], edge: 0xdfe9f2 });
          b.box([0, roofY(3.7) + 0.2, 3.7 * s], [10.4, 0.24, 1.9], 0xc6d2dc, { rot: [SL * s, 0, 0], edge: 0xdfe9f2 });
          b.heat([-5.3, roofY(0.2) + 0.03, 0.2 * s], [5.3, roofY(0.2) + 0.03, 0.2 * s], [5.3, roofY(2.8) + 0.03, 2.8 * s], [-5.3, roofY(2.8) + 0.03, 2.8 * s], 0.86, { gain: 0.9 });
          for (let x = -4.5; x <= 4.6; x += 1.0) b.pipe("melt", [[x, roofY(0.5) + 0.05, 0.5 * s], [x, roofY(4.3) + 0.05, 4.3 * s]], { r: 0.016, st: 1, speed: 0.6 });
          // ice ridge and icicles at the eave
          b.box([0, roofY(4.45) + 0.14, 4.45 * s], [10.5, 0.26, 0.5], 0x8fd0ff, { rot: [SL * s, 0, 0], glow: true, edge: false });
          for (let x = -5; x <= 5; x += 0.55) b.cyl([x, roofY(4.7) - 0.22 - (Math.abs(x * 7) % 3) * 0.05, 4.72 * s], 0.0, 0.34 + (Math.abs(x * 7) % 3) * 0.1, 0x8fd0ff, { r2: 0.04, glow: true, edge: false, seg: 6 });
          b.pipe("melt", [[-1, roofY(4.2), 4.2 * s], [-1, roofY(3.95) - 0.05, 3.95 * s], [-1, Y3 + 0.4, 3.96 * s], [-1, Y2 + 1.6, 3.96 * s]], { r: 0.022, st: 3, speed: 0.4 });
          b.glow([-1, Y3 - 0.03, 3.6 * s], [1.3, 0.02, 0.6], 0x8a6a3a);
          // frost on the underside of the deck
          b.heat([-5, roofY(0.6) - 0.06, 0.6 * s], [5, roofY(0.6) - 0.06, 0.6 * s], [5, roofY(3.4) - 0.06, 3.4 * s], [-5, roofY(3.4) - 0.06, 3.4 * s], 0, { color: 0xdfe9f2, gain: 0.5 });
          b.emit("melt", { at: [0, roofY(2) - 0.15, 2 * s], dir: [0, -1, 0], len: 1.2, spread: 0.05, n: 26, st: 4, speed: 0.3, size: 0.9, area: [9, 0, 2.6] });
        });
        b.label("Leak at a ceiling light", [-2.5, Y3, 1.5], 0); b.label("Attic hatch", [0, Y3, 0.9], 0); b.label("Warm roof deck", [2, roofY(1.5), 1.5], 1); b.label("Meltwater under the snow", [-3.5, roofY(2.5), 2.5], 1);
        b.label("Ice dam", [2, roofY(4.45) + 0.2, 4.45], 2); b.label("Icicles", [-3, roofY(4.7) - 0.4, 4.72], 2); b.label("Water under the shingles", [-1, roofY(4.0), 4.0], 3); b.label("Stain at the ceiling edge", [-1, Y3, 3.6], 3);
        b.label("Frost on the deck", [2, roofY(2) - 0.1, -2], 4); b.label("Seal here first", [2.4, Y3, -1.8], 5);
        b.label("Ice dam", [2, roofY(4.45) + 0.2, 4.45], 0, { key: true }); b.label("Air leaks in the ceiling", [-2.5, Y3, 1.5], 0, { key: true });
      }
    }
  ]
};

export { heatMap, atticBase };
