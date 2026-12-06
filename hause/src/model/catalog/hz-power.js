// Power surges and outages. A surge comes from outside (lightning near the lines, the utility switching) or starts
// inside (big motors), comes in through the service and spreads along every circuit. Two layers stop it: a protector
// at the panel that sends it to ground, and protectors at the outlet. Then the opposite problem: the power goes out,
// what stops working, and a safe plan for it.
import { AT, YB, Y1, Y2, Y3, TONE, KIND, cabinet, tankBody, panel, PANEL_TOP } from "./common.js";
import { service } from "./power.js";

// one kind of our own: the parts that stop working when the power is out
if (!KIND.unpowered) Object.assign(KIND, { unpowered: { c: 0xff6a4d, n: "Stops in an outage" } });

const STRIKE = [-5.6, 7.95];            // where the lightning hits the boulevard (x, z), beside the buried line
const SPD = [4.91, -0.2, 2.12];         // whole-home surge protector, beside the panel
const ROD = [6.3, 2.12];                // ground rod outside, 1.3 m from the wall (x, z), its top just below grade
const TS = [4.9, -0.9, 1.75];           // transfer switch, beside the panel on the sump side
const INLET = [5.06, 0.45, 1.75];       // power inlet on the outside wall, above the transfer switch
const GEN = [10.62, 0.27, 2.75];        // portable generator: at least 6 m from every door and window
const OUT = [-2.33, Y1 + 0.3, -0.2];    // living-room outlet behind the TV and the desk
const BAR = [-2.33, Y1 + 0.03, 0.42];   // surge protector power bar on the floor
const PIT = [4.4, 0.6];                 // sump pit (x, z)
const C1 = Y2 - 0.06, C2 = Y3 - 0.06;   // main and upper ceilings, where the lighting runs
const closed = (pts) => [...pts, pts[0]];

export const NEW_HAZARDS = [{
  id: "power", name: "Power surges and outages", risk: "weather", when: "Storms, and any time",
  icon: "M2 13h5l2.5-9 3 16 2.5-7h7",
  blurb: "", signs: [], prevent: [], act: [],
  view: {
    steps: [
      { t: "Where surges come from", d: "A surge is a brief spike in voltage, well above the 120 or 240 volts the house runs on. Lightning striking near the power lines makes the biggest ones, and the spike runs along the lines to every house nearby. Smaller surges are far more common. They come from the utility switching its lines and from big motors in the house starting and stopping.", at: [2.0, 3.2, 5.0], dist: 24, az: 0.3, el: 0.16 },
      { t: "In through the service", d: "The surge takes the same path as your power. It comes along the service cable, through the meter and into the main panel, and from there it spreads out along every circuit to whatever is plugged in. Electronics, and the circuit boards in appliances, are the most easily damaged.", at: [4.0, 1.4, 3.0], dist: 14, az: 0.3, el: 0.2 },
      { t: "A whole-home surge protector at the panel", d: "An electrician can wire a surge protector into the main panel. When the voltage spikes, it gives the surge an easy path into the grounding conductor and down the ground rod into the earth, so most of it never reaches the circuits. It also protects what cannot go on a power bar, like the furnace, the range and the dryer.", at: [5.1, -1.1, 2.4], dist: 4.6, az: -1.0, el: 0.22 },
      { t: "Protection at the outlet", d: "Some of a surge still gets past the panel, and some starts inside the house. A surge protector power bar at the TV and the computer is the second layer. It needs a grounded, three-prong outlet to work properly, and it wears out as it absorbs surges, so replace it when its protection light goes out or after a nearby strike.", at: [-2.6, Y1 + 0.65, 0.2], dist: 5, az: -0.55, el: 0 },
      { t: "When the power goes out", d: "When the grid fails, everything electric stops at once. A gas furnace stops too, because its blower and igniter need power, and so does the sump pump, often in the storm that is filling the pit. The fridge starts to warm, and gas water heaters with a power vent or electronic controls stop heating.", at: [0.8, -0.2, -2.2], dist: 15, az: 0.62, el: 0.34 },
      { t: "Plan for outages", d: "Plan before it happens. A battery backup keeps the sump pump running, and flashlights are safer than candles. A portable generator runs outdoors only, at least 6 m from doors and windows and never in a garage, because its exhaust is carbon monoxide. It connects to the house only through a transfer switch installed by an electrician, never through an outlet.", at: [8.8, 0.0, 2.2], dist: 12, az: 0.95, el: 0.55 }
    ],
    build(b) {
      // ---- the house's own equipment, drawn throughout
      service(b, { st: 0, meter: 0 }); panel(b);
      cabinet(b, { type: "gas", st: { fire: false } }); tankBody(b);
      b.cyl([-1.8, -0.6, -3.3], 0.14, 0.18, TONE.steel, { seg: 12 }); // power-vent blower on the water heater
      b.box([-1.8, -1.95, -2.97], [0.16, 0.12, 0.07], 0x39424d); // its electronic gas control
      // the sump pit, open so the pump and the water show
      const ring = (y) => Array.from({ length: 17 }, (_, i) => [PIT[0] + Math.cos((i / 16) * Math.PI * 2) * 0.3, y, PIT[1] + Math.sin((i / 16) * Math.PI * 2) * 0.3]);
      b.line(ring(YB + 0.01), 0x8f9aa6); b.line(ring(YB - 0.76), 0x8f9aa6);
      [0, 4, 8, 12].forEach((i) => { const [x, , z] = ring(0)[i]; b.line([[x, YB, z], [x, YB - 0.76, z]], 0x8f9aa6); });
      b.cyl([PIT[0], YB - 0.58, PIT[1]], 0.11, 0.3, 0x3f8f5a, { seg: 10 });

      // ---- 0  where surges come from: lightning strikes the boulevard beside the buried line, the spike runs along it
      const bolt = [[-2.9, 11.8, 7.5], [-3.7, 10.6, 7.7], [-3.3, 9.5, 7.8], [-4.2, 8.1, 7.8], [-3.9, 6.8, 7.9], [-4.7, 5.4, 7.9], [-4.4, 4.0, 7.9], [-5.2, 2.6, 8.0], [-5.0, 1.3, 7.95], [STRIKE[0], 0.02, STRIKE[1]]];
      b.pipe("surge", bolt, { r: 0.06, st: 0, speed: 0 });
      b.wire("surge", [bolt[1], [-4.9, 9.8, 7.6], [-5.1, 8.8, 7.8], [-5.9, 8.1, 7.7]], { r: 0.025, st: 0, speed: 0 });
      b.emit("surge", { at: [STRIKE[0], 0.05, STRIKE[1]], dir: [0, 1, 0], len: 0.6, spread: 0.7, n: 22, st: 0, speed: 1.6, size: 1.6 });
      b.wire("surge", [[STRIKE[0], 0.02, STRIKE[1]], [STRIKE[0], -0.9, 7.2], [8.6, -0.9, 7.2], [8.6, 0, 7.2]], { r: 0.045, st: 0, speed: 2.4 });
      b.wire("surge", [[STRIKE[0], -0.9, 7.2], [-9.5, -0.9, 7.2]], { r: 0.045, st: 0, speed: 2.4 });
      b.emit("surge", { at: [STRIKE[0], -0.9, 7.2], dir: [1, 0, 0], len: 14.2, spread: 0.06, n: 32, st: 0, speed: 0.35, size: 1.3 });
      b.emit("surge", { at: [STRIKE[0], -0.9, 7.2], dir: [-1, 0, 0], len: 3.9, spread: 0.06, n: 8, st: 0, speed: 0.6, size: 1.2 });
      // switching on the grid, at the transformer; a big motor starting inside (the furnace blower)
      b.emit("surge", { at: [8.6, 0.8, 7.2], dir: [0, 1, 0], len: 0.6, spread: 0.45, n: 14, st: 0, speed: 1.1, size: 1.2 });
      b.emit("surge", { at: [-3.5, -1.9, -1.98], dir: [0, 1, 0], len: 0.5, spread: 0.3, n: 10, st: 0, speed: 0.9, size: 1.0 });

      // ---- 1  in along the service cable, through the meter and the panel, then out along every circuit
      [[[8.6, -0.9, 7.2], [0, 0, -1], 4.7, 9], [[8.6, -0.9, 2.5], [-1, 0, 0], 3.34, 7], [[5.26, -0.9, 2.5], [0, 1, 0], 2.4, 7], [[5.14, 1.3, 2.5], [0, -1, 0], 0.88, 4], [[4.9, 0.42, 2.5], [0, -1, 0], 0.87, 4]]
        .forEach(([at, dir, len, n]) => b.emit("surge", { at, dir, len, spread: 0.05, n, st: 1, speed: 0.75, size: 1.4 }));
      // one trunk along the basement ceiling, with a branch to each part of the house
      const trunk = [PANEL_TOP, [4.6, 0.42, 2.5], [4.6, 0.42, -3.92], [4.6, Y1 + 1.1, -3.92], [0.8, Y1 + 1.1, -3.92]];
      const branches = [
        trunk,
        [[4.6, 0.42, 1.0], [4.92, 0.42, 1.0], [4.92, YB + 0.45, 1.0], [4.72, YB + 0.02, 0.8], [4.5, YB - 0.42, 0.64]], // sump pump
        [[4.6, 0.42, -0.2], [OUT[0], 0.42, -0.2], [OUT[0], OUT[1], -0.2]],                                              // TV and computer
        [[4.6, 0.42, -2.0], [-3.25, 0.42, -2.0], [-3.25, -0.75, -2.0]],                                                // furnace
        [[4.6, 0.42, -3.3], [-1.62, 0.42, -3.3], [-1.62, -0.5, -3.3]],                                                 // water heater
        [PANEL_TOP, [4.93, 0.42, 2.3], [4.93, 0.42, 0.6], [4.93, C1, 0.6], [-2.6, C1, 0.6]],                          // lights, main floor
        [[4.93, C1, 0.6], [4.93, C2, 0.6], [-3.4, C2, 0.6]]                                                            // lights, upper floor
      ];
      branches.forEach((pts) => b.wire("surge", pts, { r: 0.013, st: 1, speed: 2.4 }));
      [[OUT[0], OUT[1], -0.16], [4.6, Y1 + 0.3, -3.88], [0.8, Y1 + 1.1, -3.9], [-3.25, -0.75, -1.98], [-1.62, -0.5, -3.3], [4.9, YB + 0.45, 1.0], [-2.6, C1, 0.6], [-3.4, C2, 0.6]]
        .forEach((at) => b.emit("surge", { at, dir: [0, 1, 0], len: 0.3, spread: 0.18, n: 6, st: 1, speed: 1.2, size: 1.1 }));
      b.box([OUT[0], OUT[1], -0.185], [0.08, 0.12, 0.03], 0xd9dcd6); b.box([4.95, YB + 0.45, 1.0], [0.03, 0.12, 0.08], 0xd9dcd6); b.box([0.8, Y1 + 1.1, -3.94], [0.08, 0.12, 0.03], 0xd9dcd6);
      [[-2.6, C1 - 0.02, 0.6], [-3.4, C2 - 0.02, 0.6]].forEach((p) => b.cyl(p, 0.13, 0.03, 0x8a9099, { seg: 10 })); // ceiling lights, off

      // ---- 2  the whole-home protector sends the surge to ground
      b.box(SPD, [0.1, 0.2, 0.15], 0x39424d); b.glow([4.853, -0.15, 2.12], [0.012, 0.04, 0.05], KIND.ground.c);
      b.cyl([ROD[0], -1.65, ROD[1]], 0.018, 2.5, TONE.copper, { seg: 8 }); b.box([ROD[0], -0.43, ROD[1]], [0.07, 0.06, 0.07], TONE.copper);
      [[[5.14, 1.3, 2.5], [0, -1, 0], 0.88, 4], [[4.9, 0.42, 2.5], [0, -1, 0], 0.87, 4]].forEach(([at, dir, len, n]) => b.emit("surge", { at, dir, len, spread: 0.04, n, st: 2, speed: 0.9, size: 1.3 }));
      b.wire("surge", [[4.9, -0.45, 2.33], [4.9, -0.38, 2.33], [4.9, -0.38, 2.12], [4.9, -0.3, 2.12]], { r: 0.03, st: 2, speed: 2.4 });
      b.wire("ground", [[4.96, -0.22, 2.12], [5.08, -0.22, 2.12], [5.08, -0.38, 2.12], [ROD[0], -0.38, ROD[1]], [ROD[0], -2.85, ROD[1]]], { r: 0.026, st: 2, speed: 1.4 });
      b.emit("surge", { at: [4.85, -0.2, 2.12], dir: [-1, 0.3, 0], len: 0.25, spread: 0.12, n: 8, st: 2, speed: 1.4, size: 1.1 });
      b.emit("surge", { at: [5.08, -0.38, 2.12], dir: [1, 0, 0], len: ROD[0] - 5.08, spread: 0.03, n: 6, st: 2, speed: 1.2, size: 1.2 });
      b.emit("surge", { at: [ROD[0], -0.5, ROD[1]], dir: [0, -1, 0], len: 2.3, spread: 0.04, n: 10, st: 2, speed: 0.8, size: 1.2 });
      [[1, -0.35, 0], [0.4, -0.35, 1], [0.4, -0.35, -1]].forEach((dir) => b.emit("surge", { at: [ROD[0], -1.9, ROD[1]], dir, len: 1.0, spread: 0.35, n: 9, st: 2, speed: 0.4, size: 1.0, area: [0, 1.5, 0] }));

      // ---- 3  the second layer: a protector power bar at the TV and the computer
      b.box([-3.2, Y1 + 0.25, 0.02], [1.5, 0.5, 0.36], 0x2b333c);
      b.box([-3.2, Y1 + 1.1, -0.1], [1.2, 0.68, 0.05], 0x15191e, { edge: 0x9fb0c2 }); b.box([-3.2, Y1 + 1.1, -0.072], [1.12, 0.6, 0.006], 0x1d3346, { edge: false });
      b.box([-3.2, Y1 + 0.62, -0.08], [0.08, 0.24, 0.05], 0x2b333c); b.box([-3.2, Y1 + 0.51, -0.05], [0.34, 0.02, 0.18], 0x2b333c);
      b.box([-1.85, Y1 + 0.38, 0.05], [0.72, 0.76, 0.5], 0x2b333c, { wire: true, edge: 0x8f9aa6 }); b.box([-1.85, Y1 + 0.75, 0.05], [0.72, 0.03, 0.5], 0x3a424c);
      b.box([-1.85, Y1 + 1.02, -0.06], [0.56, 0.34, 0.035], 0x15191e, { edge: 0x9fb0c2 }); b.box([-1.85, Y1 + 0.81, -0.05], [0.06, 0.1, 0.04], 0x2b333c);
      b.box([-1.66, Y1 + 0.22, 0.06], [0.2, 0.44, 0.42], 0x2b333c, { edge: 0x9fb0c2 });
      b.box(BAR, [0.42, 0.05, 0.09], 0xd9dcd6); b.glow([BAR[0] + 0.15, BAR[1] + 0.028, BAR[2]], [0.03, 0.006, 0.03], KIND.ground.c);
      b.wire("surge", [[OUT[0], OUT[1] - 0.03, -0.17], [OUT[0], Y1 + 0.02, -0.1], [OUT[0], Y1 + 0.02, BAR[2] - 0.045]], { r: 0.016, st: 3, speed: 2.4 });
      b.wire("wire", [[-2.48, Y1 + 0.03, BAR[2] - 0.045], [-2.4, Y1 + 0.02, 0.3], [-2.4, Y1 + 0.02, -0.18], [-2.4, Y1 + 0.55, -0.18], [-2.68, Y1 + 0.95, -0.13]], { r: 0.014, st: 3 });
      b.wire("wire", [[-2.18, Y1 + 0.03, BAR[2] - 0.045], [-1.9, Y1 + 0.02, 0.3], [-1.8, Y1 + 0.1, 0.15]], { r: 0.014, st: 3 });
      b.emit("surge", { at: [1.0, 0.42, -0.2], dir: [-1, 0, 0], len: 3.3, spread: 0.04, n: 6, st: 3, speed: 0.6, size: 1.2 });
      b.emit("surge", { at: [OUT[0], 0.42, -0.2], dir: [0, 1, 0], len: 0.45, spread: 0.03, n: 3, st: 3, speed: 0.9, size: 1.1 });
      b.emit("surge", { at: [OUT[0], OUT[1] - 0.04, -0.15], dir: [0, -0.4, 1], len: 0.6, spread: 0.03, n: 6, st: 3, speed: 0.9, size: 1.1 });
      b.emit("surge", { at: [BAR[0], BAR[1] + 0.04, BAR[2]], dir: [0, 1, 0], len: 0.22, spread: 0.14, n: 10, st: 3, speed: 1.3, size: 1.1 });

      // ---- 4  the power goes out: what stops
      const off = (pts) => b.wire("unpowered", closed(pts), { r: 0.024, st: 4, speed: 0.9 });
      off([[-3.87, -2.23, -1.99], [-3.13, -2.23, -1.99], [-3.13, -0.67, -1.99], [-3.87, -0.67, -1.99]]);
      off([[-2.15, -2.26, -2.95], [-1.45, -2.26, -2.95], [-1.45, -0.47, -2.95], [-2.15, -0.47, -2.95]]);
      off([[4.02, YB + 0.03, 0.22], [4.78, YB + 0.03, 0.22], [4.78, YB + 0.03, 0.98], [4.02, YB + 0.03, 0.98]]);
      off([[4.15, Y1 + 0.02, -3.2], [4.95, Y1 + 0.02, -3.2], [4.95, Y1 + 1.85, -3.2], [4.15, Y1 + 1.85, -3.2]]);
      b.emit("storm", { at: [PIT[0], YB - 0.45, PIT[1]], dir: [0, 1, 0], len: 0.42, spread: 0.05, n: 14, st: 4, speed: 0.22, size: 0.9, area: [0.4, 0, 0.4] });

      // ---- 5  the plan: battery backup on the sump, flashlights, a generator outdoors through a transfer switch
      b.box([4.62, YB + 0.16, 1.3], [0.36, 0.32, 0.24], 0x2b333c); b.glow([4.62, YB + 0.2, 1.425], [0.2, 0.05, 0.012], KIND.safe.c);
      b.wire("safe", [[4.55, YB + 0.32, 1.22], [4.55, YB + 0.05, 0.9], [4.42, YB - 0.42, 0.66]], { r: 0.02, st: 5 });
      b.pipe("storm", [[4.32, YB - 0.45, 0.45], [4.32, 0.38, 0.45], [5.6, 0.38, 0.45], [5.6, 0.12, 0.45], [7.3, 0.05, 0.45]], { r: 0.028, st: 5, speed: 0.9 });
      b.emit("storm", { at: [7.3, 0.05, 0.45], dir: [1, -0.05, 0.15], len: 0.9, spread: 0.2, n: 6, st: 5, speed: 0.5 });
      b.box(TS, [0.12, 0.46, 0.34], 0x39424d); b.glow([4.835, TS[1] + 0.07, TS[2]], [0.012, 0.16, 0.05], KIND.safe.c);
      b.box(INLET, [0.1, 0.16, 0.16], 0xb9beba);
      b.box(GEN, [0.64, 0.46, 0.46], 0x5b5a2e, { lv: 0 }); b.box([GEN[0], GEN[1] + 0.29, GEN[2]], [0.44, 0.12, 0.34], 0x45441f, { lv: 0 });
      b.box([GEN[0] - 0.325, GEN[1] + 0.02, GEN[2]], [0.012, 0.2, 0.26], 0x2b333c, { lv: 0 }); b.cyl([GEN[0] + 0.36, GEN[1] - 0.02, GEN[2] + 0.1], 0.05, 0.1, TONE.steel, { axis: "x", seg: 8, lv: 0 });
      b.pipe("safe", [[GEN[0] - 0.33, 0.3, GEN[2] - 0.05], [GEN[0] - 0.5, 0.04, GEN[2] - 0.1], [5.5, 0.04, INLET[2] + 0.05], [5.13, 0.2, INLET[2] + 0.02], [5.12, 0.38, INLET[2]]], { r: 0.025, st: 5, speed: 0.8 });
      b.wire("safe", [[5.01, INLET[1], INLET[2]], [4.93, INLET[1], INLET[2]], [4.93, TS[1] + 0.23, TS[2]]], { r: 0.026, st: 5 });
      b.wire("safe", [[4.9, TS[1], TS[2] + 0.17], [4.9, TS[1], 2.25]], { r: 0.026, st: 5 });
      b.emit("co", { at: [GEN[0] + 0.42, GEN[1] - 0.02, GEN[2] + 0.1], dir: [1, 0.5, 0.25], len: 1.6, spread: 0.3, n: 16, st: 5, speed: 0.3, size: 1.3 });
      // 6 m: a plain white measuring line, with end ticks, from the generator to the nearest window (kept out of the key)
      const W0 = [GEN[0] - 0.32, GEN[1] + 0.23, GEN[2] + 0.23], W1 = [4.35, Y1 + 0.85, 4.02], dash = 18, along = (t) => W0.map((v, k) => v + (W1[k] - v) * t);
      for (let i = 0; i < dash; i++) b.wire("snow", [along(i / dash), along((i + 0.55) / dash)], { r: 0.012, st: 5, speed: 0, legend: false });
      [W0, W1].forEach(([x, y, z]) => b.wire("snow", [[x, y - 0.14, z], [x, y + 0.14, z]], { r: 0.012, st: 5, speed: 0, legend: false }));
      // flashlights: one on the battery box, one on the kitchen island
      [[4.62, YB + 0.355, 1.3, [-1, 0.12, -0.25]], [3.15, Y1 + 0.935, -1.75, [-1, 0, 0.12]]].forEach(([x, y, z, dir]) => {
        b.cyl([x, y, z], 0.032, 0.2, 0x39424d, { axis: "x", seg: 8 }); b.cyl([x - 0.11, y, z], 0.04, 0.02, 0xd9dcd6, { axis: "x", seg: 8 });
        b.emit("safe", { at: [x - 0.12, y, z], dir, len: 1.4, spread: 0.2, n: 14, st: 5, speed: 0.5, size: 1.0 });
      });

      // ---- labels (the key labels sit outside every step, so step 0 shows only its own)
      b.label("Lightning strike", [-3.3, 9.5, 7.8], 0); b.label("Surge on the power line", [1.0, -0.9, 7.2], 0); b.label("Grid switching", [8.13, 0.76, 7.2], 0); b.label("Motors starting inside", [-3.5, -0.62, -2.0], 0);
      b.label("Service cable", [7.5, -0.9, 2.5], 1); b.label("Meter", AT.meter, 1); b.label("Main panel", AT.panel, 1); b.label("Out along every circuit", [0.4, C1, 0.6], 1);
      b.label("Whole-home surge protector", [4.86, -0.1, 2.12], 2); b.label("Grounding conductor", [5.7, -0.38, 2.12], 2); b.label("Ground rod", [ROD[0], -2.1, ROD[1]], 2); b.label("Surge into the earth", [ROD[0] + 0.9, -2.75, ROD[1]], 2);
      b.label("Surge protector power bar", [BAR[0], BAR[1] + 0.05, BAR[2]], 3); b.label("TV", [-3.2, Y1 + 1.46, -0.1], 3); b.label("Computer", [-1.85, Y1 + 1.2, -0.06], 3); b.label("What gets past the panel", [-1.2, 0.42, -0.2], 3);
      b.label("Furnace blower and igniter", [-3.5, -0.62, -1.99], 4); b.label("Water heater controls", [-1.8, -2.32, -2.95], 4); b.label("Sump pump", [PIT[0], YB + 0.05, PIT[1]], 4); b.label("Fridge", [4.55, Y1 + 1.9, -3.2], 4);
      b.label("Battery backup on the sump", [4.62, YB + 0.34, 1.3], 5); b.label("Flashlights, not candles", [3.15, Y1 + 0.95, -1.75], 5); b.label("Generator outside, 6 m away", [GEN[0] - 0.3, GEN[1] + 0.36, GEN[2]], 5); b.label("Transfer switch", [TS[0], TS[1] + 0.25, TS[2]], 5);
      [["Lightning strike", [-3.3, 9.5, 7.8]], ["Whole-home surge protector", [4.86, -0.1, 2.12]], ["Surge protector power bar", [BAR[0], BAR[1] + 0.05, BAR[2]]], ["Sump pump", [PIT[0], YB + 0.05, PIT[1]]]]
        .forEach(([text, at]) => b.label(text, at, -1, { key: true }));
    }
  }
}];
