// Scalds from hot water: a tank kept hot enough to limit bacteria, that same water reaching the bathroom taps, and the
// parts that make a hot tank safe to live with: a mixing valve on the heater, a shower valve that holds its
// temperature, the relief valve and its pipe, and an expansion tank on the cold line.
import { YB, Y2, TONE, KIND, tankBody } from "./common.js";

// added for this view: steam rising off water hot enough to scald
if (!KIND.steam) Object.assign(KIND, { steam: { c: 0xe6edf3, n: "Steam" } });

const BRASS = 0xb8963e, CHROME = 0xc9d0d6;
const TX = -1.8, TZ = -3.3, TOP = -0.7; // the tank: centre x and z, top of its shell
const HX = -1.94, CX = -1.66; // hot outlet and cold inlet on the tank top
const MV = [-1.94, -0.35, -3.1]; // thermostatic mixing valve, on the hot outlet
const RUN = 0.26, CRUN = 0.32; // hot and cold runs under the main floor
const UH = Y2 - 0.15, UC = Y2 - 0.1; // hot and cold runs in the upper floor, below the bathroom
const SV = [4.97, Y2 + 1.0, -3.55]; // shower valve, in the end wall of the tub
const VF = [1.6, Y2 + 0.85, -3.86]; // vanity faucet, where it sits on the counter
// the relief valve sits on the front-right of the tank near its top; its pipe runs down beside the tank
const RA = (40 * Math.PI) / 180, rad = (r, y) => [TX + r * Math.cos(RA), y, TZ + r * Math.sin(RA)];
const TP = rad(0.335, -0.86), DP = rad(0.375, -0.86), DEND = rad(0.375, YB + 0.15);
const XT = [-1.38, -0.02, -2.75]; // expansion tank, hung from the cold line

// a straight length of pipe that is there on every step (the fittings around the heater); flows are drawn over it
function stub(b, a, c, r = 0.02, color = TONE.copper) {
  const d = [c[0] - a[0], c[1] - a[1], c[2] - a[2]], axis = Math.abs(d[0]) > 1e-6 ? "x" : Math.abs(d[2]) > 1e-6 ? "z" : "y";
  b.cyl([(a[0] + c[0]) / 2, (a[1] + c[1]) / 2, (a[2] + c[2]) / 2], r, Math.hypot(d[0], d[1], d[2]), color, { axis, seg: 8, edge: false });
}
const stubs = (b, pts, r, color) => pts.slice(1).forEach((p, i) => stub(b, pts[i], p, r, color));

const VIEW = {
  steps: [
    { inside: true, t: "Hot enough to limit bacteria in the tank", d: "The thermostat keeps the water in the tank at about 60 °C. That is hot enough to keep Legionella and other bacteria from multiplying in the stored water, which is why the tank should not be turned down below this. The catch is that water this hot burns skin.", at: [TX + 0.15, -1.35, TZ + 0.1], dist: 4.2, az: -0.6, el: 0.2 },
    { t: "Too hot at the tap", d: "With nothing in between, 60 °C water runs straight from the tank to the tub and the bathroom sink. Water this hot can scald a young child in seconds, before they can pull away. Older adults, with thinner skin and slower reactions, are hurt the same way.", at: [2.2, 1.6, -3.4], dist: 12.5, az: 0.15, el: 0.2 },
    { t: "A mixing valve tempers it", d: "A thermostatic mixing valve on top of the heater blends cold water into the hot as it leaves. The tank stays at 60 °C, but the water that goes on to the taps leaves at a set temperature of no more than about 49 °C. A good one also cuts the hot flow if the cold supply fails.", at: [MV[0] + 0.1, MV[1] - 0.05, MV[2]], dist: 2.8, az: -0.6, el: 0.2 },
    { t: "Showers that hold their temperature", d: "A flushing toilet pulls cold water away from the shower, and an old valve then turns suddenly hot. A pressure-balancing or thermostatic shower valve senses the change and holds back hot water to match, so the temperature stays steady. Its limit stop sets how far the handle can turn toward hot.", at: [4.3, Y2 + 1.05, -3.55], dist: 4.4, az: -0.6, el: 0.2 },
    { t: "The relief valve is a safety device", d: "The temperature and pressure relief valve opens if the water in the tank gets close to boiling or the pressure climbs too high, so the tank cannot burst. Its pipe carries any scalding release down to about 15 cm above the floor, away from people. Never cap, plug or remove it.", at: [DP[0], -1.3, DP[2]], dist: 4.5, az: 0.75, el: 0.12 },
    { inside: true, t: "Expansion and pressure", d: "Water expands as it heats. If a check valve or pressure-reducing valve on the main stops it flowing back to the street, the pressure climbs each time the heater runs. A small expansion tank on the cold line holds a cushion of air that absorbs it. A relief valve that drips after the heater runs is a sign it is missing or worn out.", at: [-1.45, -0.5, -2.9], dist: 3.6, az: -0.6, el: 0.2 }
  ],
  build(b) {
    // ---- 0 the tank: an electric heater, thermostat at 60 °C, full of hot water
    tankBody(b, TONE.white, { inside: "elec", st: 0 });
    b.emit("hot", { at: [TX, -1.45, TZ], dir: [0, 1, 0], len: 0.2, spread: 0.05, n: 30, st: 0, speed: 0.12, size: 1.0, area: [0.42, 1.3, 0.42] });
    [-1.05, -1.85].forEach((y) => b.box([TX, y, TZ + 0.315], [0.16, 0.16, 0.03], 0x39424d)); // element access covers
    b.cyl([TX, -1.05, TZ + 0.335], 0.035, 0.012, KIND.hot.c, { axis: "z", glow: true, edge: false, seg: 10 }); // thermostat dial
    b.box([TX, TOP + 0.04, TZ - 0.16], [0.1, 0.08, 0.08], 0x39424d); b.line([[TX, TOP + 0.08, TZ - 0.16], [TX, CRUN, TZ - 0.16]], 0x8f9aa6); // power to the elements
    // cold from the main (shut-off, meter, pressure-reducing valve) along the basement ceiling and into the tank
    b.pipe("cold", [[-0.8, -2.45, 3.6], [-0.8, CRUN, 3.6], [-0.8, CRUN, -3.0], [CX, CRUN, -3.0], [CX, CRUN, TZ], [CX, TOP, TZ]], { r: 0.032, st: 0, speed: 0.6 });
    b.box([-0.8, -1.9, 3.6], [0.12, 0.12, 0.12], 0xc93a2a); b.cyl([-0.8, -1.55, 3.6], 0.1, 0.14, TONE.steel, { axis: "z" });
    b.box([-0.8, -1.1, 3.6], [0.09, 0.14, 0.09], BRASS); b.cyl([-0.8, -1.1, 3.47], 0.06, 0.14, BRASS, { axis: "z", r2: 0.03, seg: 10 });

    // fittings on the heater, there on every step: hot outlet up to the mixing valve, its cold branch, its outlet
    stubs(b, [[HX, TOP, TZ], [HX, -0.52, TZ], [HX, -0.52, MV[2]], [HX, MV[1] - 0.09, MV[2]]]);
    stubs(b, [[CX, MV[1], TZ], [CX, MV[1], MV[2]], [HX + 0.05, MV[1], MV[2]]], 0.016);
    stub(b, [HX, MV[1] + 0.09, MV[2]], [HX, RUN, MV[2]]);
    b.cyl(MV, 0.05, 0.18, BRASS, { seg: 12 });
    b.cyl([MV[0], MV[1], MV[2] + 0.075], 0.035, 0.05, 0x39424d, { axis: "z", seg: 10 }); // adjusting cap
    b.cyl([MV[0], MV[1], MV[2] + 0.103], 0.026, 0.006, KIND.warm.c, { axis: "z", glow: true, edge: false, seg: 10 });

    // ---- 1 hot water straight from the tank to the tub and the bathroom sink
    const riser = [[HX, TOP, TZ], [HX, -0.52, TZ], [HX, -0.52, MV[2]], [HX, RUN, MV[2]], [2.18, RUN, MV[2]], [2.18, RUN, -3.86], [2.18, UH, -3.86]];
    const toTub = [[2.18, UH, -3.86], [4.97, UH, -3.86], [4.97, UH, -3.6], [4.97, SV[1] - 0.07, -3.6]], toSink = [[2.18, UH, -3.86], [VF[0], UH, -3.86], [VF[0], VF[1], -3.86]];
    b.pipe("hot", riser, { r: 0.03, st: 1, speed: 0.6 }); b.pipe("hot", toTub, { r: 0.03, st: 1, speed: 0.6 }); b.pipe("hot", toSink, { r: 0.03, st: 1, speed: 0.6 });
    b.pipe("hot", [[SV[0], SV[1] - 0.07, SV[2]], [SV[0], Y2 + 0.68, SV[2]], [4.88, Y2 + 0.68, SV[2]]], { r: 0.022, st: 1, speed: 0.8 });
    // the tub spout and the faucet, and the water coming out of them, steaming
    b.box([4.9, Y2 + 0.68, SV[2]], [0.12, 0.035, 0.05], CHROME);
    b.cyl([VF[0], VF[1] + 0.06, VF[2]], 0.022, 0.12, CHROME, { seg: 8 }); b.box([VF[0], VF[1] + 0.115, VF[2] + 0.06], [0.03, 0.025, 0.13], CHROME);
    b.emit("hot", { at: [4.84, Y2 + 0.66, SV[2]], dir: [-0.15, -1, 0], len: 0.3, spread: 0.03, n: 14, st: 1, speed: 0.9, size: 0.9 });
    b.emit("hot", { at: [VF[0], VF[1] + 0.1, VF[2] + 0.12], dir: [0, -1, 0], len: 0.14, spread: 0.02, n: 8, st: 1, speed: 0.9, size: 0.8 });
    b.emit("steam", { at: [4.2, Y2 + 0.5, SV[2]], dir: [0, 1, 0], len: 0.9, spread: 0.15, n: 16, st: 1, speed: 0.22, size: 1.4, area: [1.1, 0, 0.5] });
    b.emit("steam", { at: [VF[0], VF[1] + 0.05, VF[2] + 0.2], dir: [0, 1, 0], len: 0.6, spread: 0.1, n: 8, st: 1, speed: 0.22, size: 1.2, area: [0.3, 0, 0.2] });

    // ---- 2 the mixing valve: hot and cold in, tempered water out to the same pipes
    b.pipe("hot", [[HX, TOP, TZ], [HX, -0.52, TZ], [HX, -0.52, MV[2]], [HX, MV[1] - 0.09, MV[2]]], { r: 0.036, st: 2, speed: 0.6 });
    b.pipe("cold", [[CX, MV[1], TZ], [CX, MV[1], MV[2]], [HX + 0.05, MV[1], MV[2]]], { r: 0.028, st: 2, speed: 0.6 });
    b.pipe("warm", [[HX, MV[1] + 0.09, MV[2]], [HX, RUN, MV[2]], [2.18, RUN, MV[2]], [2.18, RUN, -3.86], [2.18, UH, -3.86]], { r: 0.036, st: 2, speed: 0.6 });
    b.pipe("warm", toTub, { r: 0.036, st: 2, speed: 0.6 }); b.pipe("warm", toSink, { r: 0.036, st: 2, speed: 0.6 });

    // ---- 3 the shower: valve in the end wall, cold to it and to the toilet, a steady spray
    b.box([SV[0] + 0.015, SV[1], SV[2]], [0.05, 0.13, 0.13], BRASS);
    b.cyl([4.952, SV[1], SV[2]], 0.085, 0.012, CHROME, { axis: "x", seg: 14 }); // trim plate
    b.box([4.93, SV[1] + 0.02, SV[2]], [0.03, 0.025, 0.13], CHROME, { rot: [0.5, 0, 0] }); // lever handle
    b.cyl([4.944, SV[1], SV[2]], 0.03, 0.006, KIND.warm.c, { axis: "x", glow: true, edge: false, seg: 10 });
    stub(b, [4.98, Y2 + 1.97, SV[2]], [4.86, Y2 + 1.97, SV[2]], 0.012, TONE.steel); b.cyl([4.84, Y2 + 1.96, SV[2]], 0.06, 0.05, CHROME, { axis: "x", r2: 0.02, seg: 10 });
    b.pipe("cold", [[-0.8, CRUN, -3.0], [2.05, CRUN, -3.0], [2.05, CRUN, -3.78], [2.05, UC, -3.78], [4.9, UC, -3.78], [4.9, UC, -3.5], [4.97, UC, -3.5], [4.97, SV[1] - 0.07, -3.5]], { r: 0.03, st: 3, speed: 0.6 });
    b.pipe("cold", [[2.75, UC, -3.78], [2.75, Y2 + 0.46, -3.82]], { r: 0.022, st: 3, speed: 1.2 });
    b.emit("cold", { at: [2.88, Y2 + 0.6, -3.85], dir: [0, 1, 0], len: 0.12, spread: 0.04, n: 10, st: 3, speed: 0.5, size: 0.9, area: [0.36, 0.2, 0.12], legend: false });
    b.pipe("warm", [[SV[0], SV[1] + 0.07, SV[2]], [SV[0], Y2 + 1.97, SV[2]], [4.86, Y2 + 1.97, SV[2]]], { r: 0.02, st: 3, speed: 0.7 });
    b.emit("warm", { at: [4.8, Y2 + 1.93, SV[2]], dir: [-0.4, -1, 0], len: 1.35, spread: 0.1, n: 30, st: 3, speed: 0.8, size: 0.9, area: [0.02, 0, 0.1] });

    // ---- 4 the relief valve and its discharge pipe, open to just above the floor
    b.box(TP, [0.075, 0.075, 0.075], 0xd9a441, { rot: [0, -RA, 0], glow: true, edge: 0xffe08a });
    b.box([TP[0], TP[1] + 0.05, TP[2]], [0.07, 0.012, 0.025], 0xd9a441, { rot: [0, -RA, 0], glow: true, edge: false }); // test lever
    b.line([TP, rad(0.18, -0.9)], 0xc9d0d6); // the probe that reaches into the hottest water
    stub(b, DP, DEND, 0.018);
    b.pipe("hot", [TP, DP, DEND], { r: 0.024, st: 4, speed: 1.1 });
    b.emit("hot", { at: [DEND[0], DEND[1] - 0.02, DEND[2]], dir: [0, -1, 0], len: 0.13, spread: 0.03, n: 12, st: 4, speed: 1.0, size: 0.9 });
    b.emit("steam", { at: [DEND[0], YB + 0.04, DEND[2]], dir: [0, 1, 0.2], len: 0.6, spread: 0.12, n: 8, st: 4, speed: 0.25, size: 0.8 });

    // ---- 5 the expansion tank: water pushed back up the cold line as the tank heats, into an air cushion
    b.cyl(XT, 0.12, 0.36, 0x4f6f8f, { seg: 16 });
    b.cyl([XT[0], XT[1] + 0.205, XT[2]], 0.12, 0.05, 0x4f6f8f, { r2: 0.04, seg: 16 }); b.cyl([XT[0], XT[1] - 0.205, XT[2]], 0.04, 0.05, 0x4f6f8f, { r2: 0.12, seg: 16 });
    b.cyl([XT[0], XT[1] - 0.24, XT[2]], 0.012, 0.03, BRASS, { seg: 6 }); // air valve
    b.cyl(XT, 0.112, 0.008, 0x9fb3c8, { glow: true, edge: false, seg: 16 }); // the diaphragm between water and air
    stubs(b, [[XT[0], CRUN, -3.0], [XT[0], CRUN, XT[2]], [XT[0], XT[1] + 0.23, XT[2]]], 0.016);
    b.emit("hot", { at: [TX, -1.45, TZ], dir: [0, 1, 0], len: 0.15, spread: 0.08, n: 16, st: 5, speed: 0.3, size: 1.1, area: [0.4, 1.2, 0.4], legend: false });
    b.pipe("cold", [[CX, TOP, TZ], [CX, CRUN, TZ], [CX, CRUN, -3.0], [XT[0], CRUN, -3.0], [XT[0], CRUN, XT[2]], [XT[0], XT[1] + 0.23, XT[2]]], { r: 0.036, st: 5, speed: 0.5 });
    b.emit("cold", { at: [XT[0], XT[1] + 0.1, XT[2]], dir: [0, -1, 0], len: 0.08, spread: 0.03, n: 12, st: 5, speed: 0.3, size: 0.9, area: [0.18, 0.04, 0.18], legend: false });

    // ---- labels
    b.label("Thermostat set to 60 °C", [TX, -1.05, TZ + 0.33], 0); b.label("Stored hot water, 60 °C", [TX - 0.1, -1.55, TZ], 0); b.label("Keeps Legionella from growing", [TX - 0.1, -1.95, TZ], 0);
    b.label("60 °C at the tub", [4.0, Y2 + 0.45, SV[2]], 1); b.label("60 °C at the sink", [VF[0], Y2 + 0.25, VF[2]], 1); b.label("Straight from the tank", [0.2, RUN, MV[2]], 1); b.label("Scalds a child in seconds", [2.18, 2.4, -3.86], 1);
    b.label("Mixing valve", MV, 2); b.label("Hot in, 60 °C", [HX, -0.6, TZ], 2); b.label("Cold in", [CX, -0.05, TZ], 2); b.label("To the taps, 49 °C or less", [HX + 0.3, RUN, MV[2]], 2);
    b.label("Pressure-balancing valve", [4.95, SV[1], SV[2]], 3); b.label("A flush pulls cold away", [2.88, Y2 + 0.85, -3.85], 3); b.label("Shower stays steady", [4.62, Y2 + 1.65, SV[2]], 3);
    b.label("Relief valve", TP, 4); b.label("Never cap or plug it", [DP[0], -1.7, DP[2]], 4); b.label("Open end, 15 cm above the floor", DEND, 4);
    b.label("Expansion tank", [XT[0], XT[1] + 0.12, XT[2]], 5); b.label("Air cushion", [XT[0], XT[1] - 0.12, XT[2]], 5); b.label("Water expands as it heats", [TX, -1.4, TZ + 0.3], 5); b.label("Relief valve drips without it", TP, 5);
    // overview only (no step shows them): each links to the step that shows that part
    b.label("Water heater", [TX - 0.3, -2.2, TZ], -1, { key: true }); b.label("Mixing valve", MV, -1, { key: true }); b.label("Shower valve", SV, -1, { key: true });
  }
};

export const NEW_HAZARDS = [{
  id: "scalds", name: "Scalds from hot water", risk: "health", when: "Any time",
  icon: "M3 8h8a4 4 0 0 1 4 4v1M7 8V5M4.5 5h5M15 15c1 1.4 1.8 2.4 1.8 3.4a1.8 1.8 0 0 1-3.6 0c0-1 .8-2 1.8-3.4zM19.5 3c-1 1.2 1 2.2 0 3.4s1 2.2 0 3.4",
  blurb: "", signs: [], prevent: [], act: [],
  view: VIEW
}];
