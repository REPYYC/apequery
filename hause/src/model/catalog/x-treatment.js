// Water supply view: a sediment filter and a softener on the main line, and a small drinking-water unit at the sink.
import { AT, YB, Y1, KIND, TONE, tankBody, waterLines } from "./common.js";
import { SUPPLY } from "./water.js";

const SOFT = [-2.5, -1.55, 3.45], BRINE = [-3.3, -1.75, 3.45], FILT = [-1.5, -1.1, 3.6];

SUPPLY.variants.push({
  id: "treatment", name: "Softener and filters",
  blurb: "Many houses treat the water where it comes in. A cartridge catches grit, a softener takes out the minerals that make scale, and a small unit under the sink polishes the water you drink. None of this makes unsafe water safe.",
  facts: [["Takes out", "Calcium and magnesium, the minerals that make water hard"], ["Does not take out", "Germs, lead or chlorine. A softener is not a safety device"], ["Salt", "About one bag every month or two for a family"], ["Cleans itself", "At night, by rinsing with salt water for an hour or two"], ["Upkeep", "Check the salt each month; resin lasts 10 to 20 years"]],
  steps: [
    { t: "What hard water is", d: "Rain picks up calcium and magnesium as it runs over rock on its way to the river. Calgary's water is moderately hard to hard, and it tends to be harder in winter. Hard water is safe to drink. The trouble is the scale it leaves in the water heater, the kettle and the shower head.", at: [-1.2, -1.2, 3.2], dist: 12, az: 0.35, el: 0.28 },
    { t: "First, a sediment filter", d: "A cartridge in a clear housing catches sand and rust before they reach valves and appliances. When the cartridge turns brown or the water pressure drops, it is time for a new one. Close the valves on each side before you open the housing.", at: FILT, dist: 4.5, az: 0.25, el: 0.2 },
    { inside: true, t: "Beads trade hardness for sodium", d: "The tall tank is full of tiny resin beads. As water runs down through them, calcium and magnesium stick to the beads and a small amount of sodium comes off in exchange. Soft water rises up the centre tube and goes on to the house.", at: [-2.5, -1.3, 3.45], dist: 5, az: 0.3, el: 0.2 },
    { inside: true, t: "At night it rinses itself with salt water", d: "After a set amount of water the beads are full. The valve on top draws salt water from the second tank and washes it through the beads, which pushes the hardness off again. The rinse water goes down the drain through an air gap, so drain water can never be pulled back into the softener.", at: [-2.9, -1.4, 3.2], dist: 5.5, az: 0.5, el: 0.25 },
    { t: "Outside taps skip the softener", d: "The line to the hose tap branches off before the softener. Softening water for the lawn wastes salt, and plants do not like the sodium. Some houses also leave the kitchen cold tap on untreated water for drinking.", at: [-0.9, 0.2, 0.2], dist: 14, az: 0.9, el: 0.4 },
    { t: "A small filter for drinking water", d: "A reverse osmosis unit under the sink pushes water through a very fine membrane. It takes out most dissolved minerals, including the sodium a softener adds, and it has its own small tap. It needs new filters about once a year. A well needs more than this: test well water every year, and expect an iron filter or an ultraviolet light as well.", at: [1.3, Y1 + 0.5, -3.4], dist: 5, az: 2.7, el: 0.25 }
  ],
  watch: ["A hard crust of salt in the brine tank with a hollow under it, so the softener runs but the water stays hard", "An empty brine tank", "Water running to the drain all day", "Low pressure through the whole house from a clogged sediment cartridge", "A drain hose pushed down into the floor drain with no air gap"],
  build(b) {
    // street main, service, shut-off and meter, drawn here in the untreated colour
    b.pipe("hard", [[-9.5, -2.7, 9.9], [9.5, -2.7, 9.9]], { r: 0.1, st: 0, speed: 0.3 });
    b.pipe("hard", [[-0.8, -2.7, 9.9], [-0.8, -2.7, 3.6], [-0.8, -1.1, 3.6], [-1.38, -1.1, 3.6]], { r: 0.04, st: 0, speed: 0.6 });
    b.box([-0.8, -1.9, 3.6], [0.12, 0.12, 0.12], 0xc93a2a); b.cyl([-0.8, -1.55, 3.6], 0.1, 0.14, TONE.steel, { axis: "z" });
    tankBody(b);
    b.cyl([-1.8, -2.05, -3.3], 0.26, 0.1, 0xd8d2c0, { glow: true, edge: false, seg: 14 }); // scale settled in the heater
    waterLines(b, { street: false, entry: false, hose: false, cold: 2, hot: 2 });
    // sediment filter: head, clear bowl and the cartridge inside it
    b.box(FILT, [0.26, 0.1, 0.2], 0x2b6cb0); b.cyl([-1.5, -1.38, 3.6], 0.1, 0.44, 0x6fa8c8, { seg: 14, edge: 0xbfe3ff });
    b.cyl([-1.5, -1.38, 3.6], 0.055, 0.36, 0xc8a86a, { glow: true, edge: false, seg: 10 });
    [-1.28, -1.72].forEach((x) => b.box([x, -1.1, 3.6], [0.07, 0.07, 0.07], 0xc93a2a));
    b.pipe("hard", [[-1.62, -1.1, 3.6], [-2.1, -1.1, 3.6], [-2.1, -0.78, 3.72], [-2.36, -0.78, 3.72]], { r: 0.035, st: 1, speed: 0.6 });
    // softener: resin tank, valve head and bypass
    b.cyl(SOFT, 0.2, 1.3, 0x24415e, { seg: 18 }); b.box([-2.5, -0.78, 3.45], [0.32, 0.24, 0.26], 0x1f2933); b.glow([-2.5, -0.74, 3.31], [0.2, 0.1, 0.012], 0x7df9c0);
    b.box([-2.5, -0.78, 3.72], [0.3, 0.09, 0.09], 0x59636e); b.box([-2.5, -0.7, 3.72], [0.1, 0.05, 0.05], 0xc93a2a);
    b.pipe("hard", [[-2.5, -0.92, 3.45], [-2.5, -2.08, 3.45]], { r: 0.13, st: 2, speed: 0.35, to: "cold", legend: false });
    b.pipe("cold", [[-2.5, -2.1, 3.45], [-2.5, -0.9, 3.45]], { r: 0.028, st: 2, speed: 0.7, legend: false });
    b.emit("sun", { at: [-2.5, -1.55, 3.45], dir: [0, -1, 0], len: 0.05, spread: 0.12, n: 60, st: 2, speed: 0.15, size: 0.5, area: [0.2, 1.0, 0.2], legend: false });
    // soft water on to the trunk
    b.pipe("cold", [[-2.64, -0.78, 3.72], [-2.9, -0.78, 3.72], [-2.9, 0.32, 3.72], [-2.9, 0.32, 3.0], [-0.8, 0.32, 3.0], [-0.8, 0.32, -3.0]], { r: 0.032, st: 2, speed: 0.6 });
    // brine tank, its salt, the float and the brine line
    b.box(BRINE, [0.5, 1.1, 0.5], 0x39424d); b.box([-3.3, -1.95, 3.45], [0.42, 0.6, 0.42], 0xe9ecef, { glow: true, edge: false });
    b.cyl([-3.12, -1.5, 3.3], 0.035, 0.7, 0xcfd3d6, { seg: 8 });
    b.pipe("brine", [[-3.12, -2.1, 3.3], [-3.12, -1.05, 3.3], [-2.66, -0.82, 3.36]], { r: 0.014, st: 3, speed: 0.5 });
    b.pipe("brine", [[-2.5, -0.92, 3.45], [-2.5, -2.05, 3.45]], { r: 0.1, st: 3, speed: 0.3, to: "drain", legend: false });
    // drain line to a standpipe, ending in the air above it
    b.pipe("drain", [[-2.5, -0.68, 3.32], [-2.5, -0.55, 3.0], [-2.5, -0.55, 2.5], [-2.5, -1.78, 2.5]], { r: 0.016, st: 3, speed: 0.5 });
    b.cyl([-2.5, -2.1, 2.5], 0.06, 0.4, 0x7a828c, { seg: 10 });
    b.emit("drain", { at: [-2.5, -1.78, 2.5], dir: [0, -1, 0], len: 0.14, spread: 0.01, n: 8, st: 3, speed: 0.9, size: 0.6 });
    // power cord
    b.glow([-2.2, -0.3, 3.9], [0.1, 0.14, 0.02], 0xd9dcd6); b.wire("wire", [[-2.2, -0.3, 3.88], [-2.3, -0.5, 3.7], [-2.42, -0.7, 3.5]], { st: 3, r: 0.01 });
    // the hose tap is fed from ahead of the softener
    b.pipe("hard", [[-1.1, -1.1, 3.6], [-1.1, 0.44, 3.6], [-1.1, 0.44, -3.45], [-0.2, 0.44, -3.45], [-0.2, 0.44, -4.12]], { r: 0.028, st: 4, speed: 0.6 });
    b.glow([-0.2, 0.44, -4.16], [0.1, 0.1, 0.08], KIND.hard.c);
    // reverse osmosis unit under the kitchen sink
    [0.86, 0.98, 1.1].forEach((x) => b.cyl([x, Y1 + 0.3, -3.5], 0.045, 0.3, 0xe9ecef, { seg: 10 }));
    b.cyl([0.98, Y1 + 0.5, -3.5], 0.04, 0.34, 0x7fb8d8, { axis: "x", seg: 10 });
    b.cyl([1.62, Y1 + 0.3, -3.45], 0.14, 0.34, 0xf2f4f0, { seg: 14 });
    b.pipe("cold", [[1.38, Y1 + 0.45, -3.78], [0.86, Y1 + 0.45, -3.7], [0.86, Y1 + 0.42, -3.5]], { r: 0.012, st: 5, speed: 0.5 });
    b.pipe("cold", [[1.1, Y1 + 0.5, -3.5], [1.62, Y1 + 0.5, -3.45], [1.62, Y1 + 0.95, -3.62], [1.62, Y1 + 1.12, -3.62], [1.62, Y1 + 1.12, -3.5]], { r: 0.012, st: 5, speed: 0.5 });
    b.glow([1.62, Y1 + 1.1, -3.46], [0.04, 0.04, 0.04], 0x7df9c0);
    b.pipe("drain", [[0.98, Y1 + 0.5, -3.5], [1.2, Y1 + 0.62, -3.62], [1.3, Y1 + 0.55, -3.68]], { r: 0.01, st: 5, speed: 0.4 });

    b.label("City water main", [3, -2.7, 9.9], 0); b.label("Main shut-off", [-0.8, -1.9, 3.6], 0); b.label("Scale settles in the water heater", [-1.8, -2.0, -3.3], 0);
    b.label("Sediment cartridge", [-1.5, -1.4, 3.6], 1); b.label("Valve each side", [-1.5, -1.0, 3.6], 1);
    b.label("Hard water in", [-2.1, -0.95, 3.66], 2); b.label("Resin beads", [-2.5, -1.5, 3.45], 2); b.label("Soft water up the centre tube", [-2.5, -1.95, 3.45], 2); b.label("Soft water to the house", [-2.9, 0.1, 3.72], 2);
    b.label("Salt", [-3.3, -1.9, 3.45], 3); b.label("Brine line", [-3.12, -1.1, 3.3], 3); b.label("Bypass valve", [-2.5, -0.68, 3.72], 3); b.label("Drain, with an air gap", [-2.5, -1.75, 2.5], 3); b.label("Float", [-3.12, -1.3, 3.3], 3);
    b.label("Branch taken before the softener", [-1.1, 0.44, 1.5], 4); b.label("Hose tap, untreated", [-0.2, 0.44, -4.16], 4);
    b.label("Filters and membrane", [0.98, Y1 + 0.5, -3.5], 5); b.label("Storage tank", [1.62, Y1 + 0.3, -3.45], 5); b.label("Its own tap", [1.62, Y1 + 1.12, -3.5], 5);
    b.label("Softener", [-2.5, -0.6, 3.45], 0, { key: true }); b.label("Brine tank", [-3.3, -1.1, 3.45], 0, { key: true }); b.label("Sediment filter", FILT, 0, { key: true }); b.label("Drinking-water unit", AT.kitchen, 0, { key: true });
  }
});
