// The kitchen: the hungriest room in the house for power, and the one where most home fires start. Like the bathroom,
// these views draw their own room with nothing of the house around it.
import { KIND } from "./common.js";
import { KITCHEN_STOPS, cabinet, counter, front, hood as closedHood, outlet as plate, range as closedRange, shell, sink, tap, windowOn } from "./finish-kit.js";
import { F, C, WHITE, GLASS, TILE, WOOD, own, room, trap } from "./room-kit.js";

const STEEL = 0xb9c0c4, DARK = 0x2a3138, EDGE = 0xa88a62, H = 1.45; // H: counter height above the floor

// a base cabinet with see-through sides, and its counter
function base(b, x, z, w, { d = 1.0, top = true, id = "" } = {}) {
  b.box([x, F + H / 2, z + d / 2], [w, H, d], 0x5a4a3a, { wire: true, edge: EDGE }); b.slab("base" + id + x, [x, F, z + d / 2], [w, H, d], WOOD, { opacity: 0.13 });
  if (top) b.box([x, F + H + 0.04, z + d / 2 + 0.03], [w, 0.08, d + 0.08], WHITE);
}
const upper = (b, x, z, w) => { b.box([x, F + 3.05, z + 0.28], [w, 1.3, 0.56], 0x5a4a3a, { wire: true, edge: EDGE }); b.slab("up" + x, [x, F + 2.4, z + 0.28], [w, 1.3, 0.56], WOOD, { opacity: 0.13 }); };
// a range: body, oven window, four burners. o.ghost: outline only, so the inside can be drawn
function range(b, x, z, { ghost = false, burners = "gas" } = {}) {
  b.box([x, F + H / 2, z + 0.52], [1.2, H, 1.0], STEEL, ghost ? { wire: true, edge: STEEL } : {}); if (!ghost) b.box([x, F + 0.7, z + 1.03], [0.85, 0.55, 0.03], DARK, { edge: GLASS });
  if (ghost) b.slab("top" + x, [x, F + H, z + 0.52], [1.2, 0.05, 1.0], GLASS, { opacity: 0.2 }); b.box([x, F + H + 0.03, z + 0.52], [1.2, 0.05, 1.0], DARK, ghost ? { wire: true, edge: GLASS } : {}); b.box([x, F + 1.32, z + 1.05], [1.0, 0.06, 0.06], WHITE);
  for (const dx of [-0.29, 0.29]) for (const dz of [0.28, 0.76]) if (!ghost) b.cyl([x + dx, F + H + 0.07, z + dz], 0.17, 0.03, burners === "gas" ? 0x59636e : 0x4a5560, { seg: 18 });
}
const pot = (b, x, y, z, r = 0.22, h = 0.26) => { b.cyl([x, y + h / 2, z], r, h, STEEL, { seg: 20 }); b.box([x + r + 0.2, y + h * 0.75, z], [0.4, 0.05, 0.06], DARK); };
const outlet = (b, x, y, z) => { b.box([x, y, z + 0.03], [0.18, 0.3, 0.04], WHITE); b.glow([x, y, z + 0.06], [0.05, 0.05, 0.02], 0x5fe07a); };

/* ------------------------------------------------------------------ everything in one room */
const WHOLE = {
  id: "whole", name: "Everything in one room", own: own(18, 0.5, 0.36, [0, 2.7, -0.4]),
  blurb: "A full kitchen with a sink, dishwasher, fridge, gas range, hood and island, all drawn at once. Click the dishwasher, fridge, sink, range or hood to open it up. No other room brings together water, drains, gas, heavy power and moving air like this one.",
  facts: [["Water", "Hot and cold to the sink, hot to the dishwasher, cold to the fridge"], ["Drains", "Sink and dishwasher share one trap"], ["Power", "Several circuits of its own, more than any other room"], ["Fuel", "Gas to the range, in many homes"], ["Biggest risk", "Cooking left alone on the stove"]],
  steps: [
    { t: "Water comes to one place", d: "Hot and cold rise to the sink. A small branch feeds the dishwasher, usually from the hot side, and a thin line runs to the fridge for ice and water. That thin line is easy to forget and hard to see. Look behind the fridge for drips when you clean there.", at: [-0.9, F + 0.9, -2.8], dist: 10, az: 0.4, el: 0.25 },
    { t: "One drain does two jobs", d: "The dishwasher pumps its dirty water into the sink drain, above the trap. If the sink is slow, the dishwasher will be slow too, or dirty water will show up in the sink. You are looking from behind the wall here.", at: [-0.5, F + 0.8, -2.7], dist: 6, az: 2.75, el: 0.15 },
    { t: "Many circuits, for a reason", d: "A kettle or a toaster can use almost all that one circuit can give. So the counter outlets are split between circuits, and the fridge and dishwasher often get their own. If a breaker trips when the kettle and toaster run together, plug one of them in further along.", at: [0.8, F + 2.2, -2.8], dist: 12, az: 0.35, el: 0.2 },
    { t: "The range has its own supply", d: "A gas range has a gas pipe with a valve behind or beside it, and an ordinary outlet for the clock and spark. An electric range has a thick cable and a very large plug instead. Either way, a small bracket at the back should stop it from tipping if a child climbs on the oven door.", at: [2.4, F + 0.8, -2.6], dist: 8, az: 0.5, el: 0.2 },
    { t: "Air goes up and out", d: "Cooking makes steam, grease and fine smoke, and a gas flame adds its own exhaust. The hood should carry all of it outdoors. Turn it on before you start and leave it on for ten minutes after.", at: [2.4, F + 3.4, -2.4], dist: 10, az: 0.5, el: 0.15 },
    { t: "An island is an outpost", d: "Everything an island needs comes up through the floor: power for the outlets, and water and a drain if it has a sink. That is why moving a sink to an island costs so much more than moving a cabinet.", at: [-0.2, F + 0.4, 1.2], dist: 10, az: 0.5, el: 0.25 },
    { t: "Know three things before you cook", d: "Where the lid for each pan is. Where the fire extinguisher is, near the way out and not beside the stove. And where the gas or the breaker shuts off. If oil catches fire, slide a lid over it and turn off the heat. Never use water.", at: [-0.9, F + 1.3, -0.4], dist: 14.5, az: 0.3, el: 0.4 }
  ],
  watch: ["A swollen or stained cabinet floor under the sink", "An outlet or plug that feels warm", "A fridge that never stops humming", "A yellow, lazy gas flame instead of a crisp blue one", "Grease dripping from the hood"],
  build(b) {
    const z = -3, zc = z - 0.08; room(b, -4.4, 4.4, z, 3);
    // the run along the wall: fridge, sink, dishwasher, range
    b.part("fridge", () => { b.box([-3.55, F + 1.75, z + 0.6], [1.4, 3.5, 1.15], STEEL); b.box([-3.55, F + 2.2, z + 1.19], [1.36, 0.03, 0.02], DARK); b.box([-3.0, F + 2.7, z + 1.23], [0.05, 0.7, 0.06], WHITE); b.box([-3.0, F + 1.6, z + 1.23], [0.05, 0.7, 0.06], WHITE); }, { name: "Fridge", go: "kitchen--fridge-dishwasher" });
    base(b, -2.2, z, 1.2); base(b, -0.9, z, 1.4); base(b, 1.3, z, 0.9); base(b, 3.55, z, 1.05); upper(b, -2.3, z, 1.2); upper(b, 1.1, z, 1.3); upper(b, 3.6, z, 1.1);
    b.part("dishwasher", () => { b.box([0.35, F + 0.7, z + 0.5], [0.96, 1.36, 0.96], STEEL); b.box([0.35, F + H + 0.04, z + 0.53], [0.98, 0.08, 1.08], WHITE); b.box([0.35, F + 1.2, z + 1.0], [0.7, 0.05, 0.06], WHITE); }, { name: "Dishwasher", go: "dishwasher" });
    b.part("sink", () => { b.box([-0.9, F + H + 0.06, z + 0.55], [1.0, 0.05, 0.66], 0x8fb8d0); b.cyl([-0.9, F + H + 0.35, z + 0.16], 0.035, 0.6, STEEL); b.box([-0.9, F + H + 0.64, z + 0.34], [0.05, 0.05, 0.4], STEEL); }, { name: "Sink", go: "kitchen--under-the-sink" }); b.emit("cold", { at: [-0.9, F + H + 0.6, z + 0.52], dir: [0, -1, 0], len: 0.5, spread: 0.02, n: 14, st: 0, speed: 0.9, size: 0.6, legend: false });
    b.line([[-1.6, F + 2.3, z], [-0.2, F + 2.3, z], [-0.2, F + 3.7, z], [-1.6, F + 3.7, z], [-1.6, F + 2.3, z]], GLASS);
    b.part("range", () => { range(b, 2.4, z, { ghost: true }); pot(b, 2.12, F + H + 0.1, z + 0.76); }, { name: "Range", go: "range--gas" });
    // water
    b.pipe("cold", [[-1.1, -0.4, zc], [-1.1, F + 0.75, zc], [-1.1, F + 0.75, z + 0.16], [-1.0, F + H, z + 0.16]], { r: 0.035, st: 0, speed: 0.6 }); b.pipe("hot", [[-0.7, -0.4, zc], [-0.7, F + 0.75, zc], [-0.7, F + 0.75, z + 0.16], [-0.8, F + H, z + 0.16]], { r: 0.035, st: 0, speed: 0.6 });
    b.pipe("hot", [[-0.7, F + 0.75, z + 0.16], [-0.4, F + 0.45, z + 0.2], [-0.4, F + 0.15, z + 0.25], [0.3, F + 0.15, z + 0.3]], { r: 0.022, st: 0, speed: 0.6 }); b.pipe("cold", [[-1.1, F + 0.75, zc], [-1.5, F + 0.55, zc], [-3.4, F + 0.55, zc], [-3.4, F + 1.0, zc]], { r: 0.016, st: 0, speed: 0.6 });
    [[-1.1, F + 0.75, z + 0.18], [-0.7, F + 0.75, z + 0.18]].forEach((p) => b.cyl(p, 0.07, 0.1, 0xc93a2a, { axis: "z" }));
    // drain
    trap(b, -0.9, F + 1.35, z + 0.55, 1, 0.06); b.pipe("drain", [[-0.66, F + 1.05, z + 0.25], [-0.66, F + 1.0, zc], [-0.3, F + 0.95, zc], [-0.3, -1.2, zc]], { r: 0.07, st: 1, speed: 0.5 }); b.pipe("vent", [[-0.3, F + 0.95, zc], [-0.3, C + 1.0, zc]], { r: 0.05, st: 1, speed: 0.35 });
    b.pipe("drain", [[0.35, F + 0.2, z + 0.4], [-0.1, F + 0.2, z + 0.35], [-0.1, F + 1.32, z + 0.35], [-0.4, F + 1.32, z + 0.45], [-0.88, F + 1.22, z + 0.54]], { r: 0.028, st: 1, speed: 0.8 });
    // power
    [[-2.2, 0.0], [1.3, 0.08], [3.55, 0.16]].forEach(([x, k]) => { b.wire("wire", [[-4.6, C + 0.3 + k, zc], [x, C + 0.3 + k, zc], [x, F + 2.0, zc]], { st: 2 }); outlet(b, x, F + 2.0, z); });
    b.wire("wire", [[-4.6, C + 0.22, zc], [-3.8, C + 0.22, zc], [-3.8, F + 0.9, zc]], { st: 2 }); b.wire("wire", [[1.3, C + 0.38, zc], [0.62, C + 0.38, zc], [0.62, F + 0.4, zc]], { st: 2 }); b.box([1.3, F + 2.32, z + 0.3], [0.9, 0.05, 0.1], 0xffe6b0, { glow: true });
    // gas and the bracket
    b.pipe("gas", [[4.6, -0.2, zc], [2.75, -0.2, zc], [2.75, F + 0.8, zc], [2.75, F + 0.8, z + 0.1], [2.12, F + 1.25, z + 0.5], [2.12, F + H + 0.02, z + 0.76]], { r: 0.035, st: 3, speed: 0.5 }); b.box([2.75, F + 0.8, z + 0.02], [0.16, 0.12, 0.12], 0xc93a2a); b.box([1.95, F + 0.08, z + 0.1], [0.2, 0.14, 0.16], 0xffb347); b.emit("fire", { at: [2.12, F + H + 0.08, z + 0.76], dir: [0, 1, 0], len: 0.14, spread: 0.5, n: 14, st: 3, speed: 0.8, size: 0.7, legend: false });
    // hood
    b.part("hood", () => { b.box([2.4, F + 3.0, z + 0.45], [1.25, 0.24, 0.9], STEEL); b.box([2.4, F + 3.3, z + 0.32], [0.7, 0.4, 0.6], STEEL); }, { name: "Hood", go: "hood" }); b.duct("stale", [[2.4, F + 3.5, z + 0.3], [2.4, C + 0.7, z + 0.3], [2.4, C + 0.7, z - 1.0]], { w: 0.32, h: 0.32, st: 4, speed: 0.8 }); b.emit("steam", { at: [2.12, F + H + 0.4, z + 0.7], dir: [0.12, 1, -0.12], len: 1.2, spread: 0.14, n: 40, st: 4, speed: 0.5, size: 1.2 });
    // island
    base(b, -0.2, 0.7, 3.4, { d: 1.2, id: "i" }); b.wire("wire", [[-4.6, F - 0.2, 1.2], [1.2, F - 0.2, 1.2], [1.2, F + 1.0, 1.2]], { st: 5 }); outlet(b, 1.2, F + 1.05, 1.9); [-1.3, -0.2, 0.9].forEach((x) => { b.cyl([x, F + 0.95, 2.4], 0.26, 0.08, WOOD); b.cyl([x, F + 0.46, 2.4], 0.04, 0.9, STEEL); b.line([[x, C, 1.3], [x, C - 1.0, 1.3]], STEEL); b.cyl([x, C - 1.05, 1.3], 0.18, 0.16, 0xffe6b0, { glow: true }); });
    b.box([-4.2, F + 1.5, 2.2], [0.24, 0.6, 0.24], 0xc93a2a); b.cyl([-4.2, F + 1.86, 2.2], 0.06, 0.14, DARK); b.emit("exit", { at: [2.4, F + 0.1, -0.7], dir: [-1, 0, 0], len: 5.6, spread: 0.02, n: 30, st: 6, speed: 0.35 }); b.emit("exit", { at: [-3.2, F + 0.1, -0.7], dir: [0, 0, 1], len: 3.6, spread: 0.02, n: 20, st: 6, speed: 0.35 });

    b.label("Hot and cold valves", [-0.7, F + 0.75, z + 0.3], 0); b.label("To the fridge", [-2.7, F + 0.55, zc], 0); b.label("Shared trap", [-0.8, F + 0.95, z + 0.55], 1); b.label("Dishwasher drain hose", [-0.1, F + 1.32, z + 0.4], 1); b.label("Counter outlets, separate circuits", [1.3, F + 2.1, z], 2); b.label("Fridge circuit", [-3.8, F + 3.8, zc], 2);
    b.label("Gas valve", [2.75, F + 0.84, z + 0.05], 3); b.label("Bracket stops it tipping", [1.95, F + 0.1, z + 0.2], 3); b.label("Hood", [2.4, F + 3.1, z + 0.9], 4); b.label("Duct to the outside", [2.4, C + 0.7, z - 0.5], 4); b.label("Power through the floor", [0.4, F - 0.2, 1.2], 5); b.label("Extinguisher by the way out", [-4.2, F + 1.9, 2.2], 6); b.label("Lid within reach", [2.12, F + H + 0.4, z + 0.8], 6);
    b.label("Fridge", [-3.55, F + 3.3, z + 1.2], 0, { key: "only", go: "kitchen--fridge-dishwasher" }); b.label("Sink", [-0.9, F + H + 0.1, z + 0.8], 0, { key: "only", go: "kitchen--under-the-sink" }); b.label("Dishwasher", [0.35, F + 0.9, z + 1.0], 0, { key: "only", go: "dishwasher" }); b.label("Hood", [2.4, F + 2.9, z + 0.9], 0, { key: "only", go: "hood" }); b.label("Island", [-0.6, F + H + 0.1, 1.9], 0, { key: "only" });
  }
};

// the same kitchen, finished
WHOLE.finish = { stops: KITCHEN_STOPS, unit: 1.6, cam: { at: [0, 2.9, -0.8], dist: 13.6, az: 0.42, el: 0.3 }, build(f) {
  const s = 0.33, z = -2.94, zf = -1.99, y = F + 0.02, T = F + H + 0.05, sl = [0, 0, 0.6];
  shell(f, { x0: -4.4, x1: 4.42, y0: y, y1: C, z: -2.98, zf: 3, tile: [-2.8, 4.1, F + H, F + 2.42], s, left: true });
  [[-2.2, 1.2], [1.3, 0.9], [3.55, 1.05]].forEach(([x, w]) => cabinet(f, { x, w: w - 0.01, y0: y, y1: F + H, z0: z, z1: zf, drawer: true, s })); cabinet(f, { x: -0.9, w: 1.38, y0: y, y1: F + H, z0: z, z1: zf, s, name: "Sink cabinet" });
  counter(f, -2.82, 1.78, T, z, zf + 0.09, { s, hole: [-1.4, -0.4, -2.78, -2.12] }); counter(f, 3.02, 4.1, T, z, zf + 0.09, { s }); sink(f, -0.9, T, -2.45, 1.0, 0.66, { s, go: "kitchen--under-the-sink" }); tap(f, -0.9, T + 0.03, -2.85, { s, h: 1.7, reach: 1.1 });
  [[-2.3, 1.2], [1.1, 1.3], [3.6, 1.1]].forEach(([x, w]) => cabinet(f, { x, w, y0: F + 2.4, y1: F + 3.72, z0: z, z1: -2.4, s, kick: false, upper: true })); windowOn(f, -0.9, F + 3.0, -2.95, 1.35, 1.3, s);
  // fridge, dishwasher, range, hood
  const fr = { name: "Fridge", go: "kitchen--fridge-dishwasher" }; f.box(1, [-3.55, F + 1.77, -2.42], [1.42, 3.5, 1.04], "steel", fr); f.box(1, [-3.55, F + 2.42, -1.85], [1.42, 2.2, 0.1], "steel", { ...fr, slide: sl }); f.box(1, [-3.55, F + 0.68, -1.85], [1.42, 1.2, 0.1], "steel", { ...fr, slide: sl }); f.box(1, [-3.55, F + 1.77, -2.42], [1.38, 3.46, 1.08], "gap", fr); for (const [a, h] of [[2.4, 1.3], [0.95, 0.5]]) f.cyl(1, [-2.98, F + a, -1.72], 0.03, h, "chrome", { ...fr, slide: sl });
  const dw = { name: "Dishwasher", go: "dishwasher", slide: sl }; f.box(1, [0.31, F + 0.82, zf + 0.03], [0.98, 1.1, 0.07], "steel", dw); f.box(1, [0.31, F + 1.4, zf + 0.03], [0.98, 0.07, 0.07], "black", dw); f.cyl(1, [0.31, F + 1.24, zf + 0.14], 0.024, 0.8, "chrome", { ...dw, axis: "x" }); f.box(1, [0.31, F + 0.14, zf - 0.13], [0.98, 0.22, 0.03], "dark", dw);
  closedRange(f, { x: 2.4, y, zb: z, zf: zf - 0.02, s: 0.324, fuel: "gas", go: "range--gas", parts: false, on: 2, steam: true, potAt: [2.12, -2.24] }); closedHood(f, { x: 2.4, y: F + 2.72, zb: z, zf: -2.05, s: 0.33, top: F + 3.72, go: "hood", parts: false, cab: 1.64 });
  // island and stools
  cabinet(f, { x: -0.2, w: 3.38, y0: y, y1: F + H, z0: 0.72, z1: 1.5, n: 4, s, name: "Island" }); counter(f, -1.95, 1.55, T, 0.62, 2.06, { s });
  [-1.3, -0.2, 0.9].forEach((x) => { const o = { name: "Stool" }; f.cyl(2, [x, F + 0.95, 2.45], 0.25, 0.08, "oak", o); f.cyl(2, [x, F + 0.48, 2.45], 0.035, 0.9, "dark", o); f.cyl(2, [x, F + 0.05, 2.45], 0.2, 0.04, "dark", o); const l = { name: "Pendant light" }; f.cyl(3, [x, C - 0.45, 1.3], 0.012, 0.9, "dark", l); f.cyl(3, [x, C - 1.0, 1.3], 0.2, 0.26, "dark", { ...l, r2: 0.05 }); f.cyl(3, [x, C - 1.14, 1.3], 0.1, 0.05, "light", l); });
  [-2.2, 1.3, 3.55].forEach((x) => plate(f, x, F + 2.0, -2.89, s)); f.cyl(3, [-4.2, F + 1.5, 2.2], 0.1, 0.55, "red", { name: "Fire extinguisher" }); f.cyl(3, [-4.2, F + 1.84, 2.2], 0.04, 0.14, "dark", { name: "Fire extinguisher" });
  f.cyl(2, [-0.4, T + 0.08, 1.35], 0.3, 0.1, "ceramic", { r2: 0.36, name: "Fruit bowl" }); [[-0.5, 0], [-0.32, 0.08], [-0.38, -0.12]].forEach(([x, d], k) => f.cyl(2, [x, T + 0.18, 1.35 + d], 0.09, 0.15, k ? "red" : "plant", { r2: 0.05, name: "Fruit bowl" }));
} };

/* ------------------------------------------------------------------ gas, electric coil and glass, induction */
const X = [-3.1, 0, 3.1];
const COOK = {
  id: "ways-to-cook", name: "Gas, electric or induction", own: own(16, 0.4, 0.36, [0, 2.4, -0.6]),
  blurb: "Three ranges side by side, cut open. They look alike from the front, but each heats the pan in its own way. That changes how fast it cooks, how much heat ends up in your kitchen, and what the house needs behind the wall.",
  facts: [["Gas", "About 4 in every 10 units of heat reach the food"], ["Electric glass top", "About 7 in 10"], ["Induction", "About 8 or 9 in 10"], ["Switching from gas", "Usually needs a new heavy circuit, so check the panel first"], ["All three", "Use the hood every time"]],
  steps: [
    { t: "Gas: a flame under the pan", d: "Gas mixes with air and burns at the ring. Much of the heat slips past the sides of the pan and into the room. You can see what you are doing and change it in an instant. A real flame should be blue and steady. We draw it orange so it stands out.", at: [X[0], F + 1.5, -1.0], dist: 5, az: 0.35, el: 0.22 },
    { t: "Gas makes exhaust too", d: "Burning gas gives off water vapour, carbon dioxide and some gases that bother the lungs, in the same room you breathe in. The oven does this as well. Run the hood, or open a window if it does not vent outside. Never use the oven to heat your home.", at: [X[0], F + 2.2, -1.0], dist: 8, az: 0.45, el: 0.2 },
    { t: "Electric: a hot wire under glass", d: "Electricity heats a coil until it glows. The coil heats the glass, and the glass heats the pan. It takes a while to warm up and stays hot after you turn it off. Watch for the light that says the glass is still hot.", at: [X[1], F + 1.5, -1.0], dist: 5, az: 0.35, el: 0.22 },
    { t: "Induction: the pan heats itself", d: "A copper coil makes a fast-changing magnetic field. The field makes the bottom of an iron or steel pan heat up by itself. The glass is only warmed by the pan, so spills do not burn on. If a fridge magnet sticks to the bottom of a pan, it will work.", at: [X[2], F + 1.5, -1.0], dist: 5, az: 0.35, el: 0.22 },
    { t: "What the wall has to provide", d: "Gas needs a pipe, a valve and a small outlet. Electric and induction need a heavy cable and a large breaker of their own. If you are changing from gas, ask an electrician whether your panel has room before you buy.", at: [0, F + 0.7, -2.0], dist: 13, az: 0.35, el: 0.15 },
    { t: "Which one is safest?", d: "None of them makes it safe to walk away. Induction has no flame, and it stops when you lift the pan, which removes two common causes of fire. Oil can still overheat and catch fire on any of them. If you have a pacemaker, ask your doctor how far to stand from an induction top.", at: [0, F + 1.8, -1.0], dist: 13, az: 0.4, el: 0.35 }
  ],
  watch: ["A gas flame that is yellow or lifts off the ring", "A gas smell when everything is off: leave, then call from outside", "A crack in a glass top, which means stop using it", "A burner that is stuck on high", "A plug or outlet behind the range that looks browned"],
  build(b) {
    const z = -1.5; room(b, -4.8, 4.8, -2, 2);
    X.forEach((x, i) => { b.part("r" + i, () => range(b, x, z, { ghost: true, burners: i ? "glass" : "gas" }), { name: ["Gas range", "Electric range", "Induction range"][i], go: "range--" + ["gas", "electric", "induction"][i] }); pot(b, x, F + H + (i ? 0.1 : 0.22), z + 0.55, 0.36, 0.34); b.box([x, F + 0.6, z + 0.5], [0.95, 0.7, 0.8], 0x39424d, { wire: true, edge: 0x8a9aa8 }); b.box([x, F + 0.6, z + 0.5], [0.9, 0.02, 0.76], STEEL); });
    // gas
    const [g, e, n] = X, zc = -2.08;
    b.pipe("gas", [[g - 1.9, F + 0.3, zc], [g + 0.4, F + 0.3, zc], [g + 0.4, F + 0.3, z], [g + 0.4, F + 1.28, z + 0.2], [g, F + 1.28, z + 0.55], [g, F + H + 0.06, z + 0.55]], { r: 0.035, st: 0, speed: 0.6 }); b.box([g + 0.4, F + 0.3, zc + 0.06], [0.16, 0.12, 0.12], 0xc93a2a);
    for (let k = 0; k < 10; k++) { const a = k / 10 * Math.PI * 2; b.emit("fire", { at: [g + 0.2 * Math.cos(a), F + H + 0.1, z + 0.55 + 0.2 * Math.sin(a)], dir: [0.5 * Math.cos(a), 1, 0.5 * Math.sin(a)], len: 0.16, spread: 0.1, n: 5, st: 0, speed: 0.9, size: 0.7 }); }
    b.emit("heat", { at: [g, F + H + 0.2, z + 0.55], dir: [0, 1, 0], len: 1.1, spread: 0.5, n: 50, st: 0, speed: 0.5, size: 1.1, area: [1.0, 0, 0.9], legend: false }); b.emit("flue", { at: [g, F + H + 0.7, z + 0.55], dir: [0.15, 0.7, 0.2], len: 2.2, spread: 0.5, n: 60, st: 1, speed: 0.3, size: 1.3 });
    // electric
    const coil = (x, y, r0, turns) => { const p = []; for (let k = 0; k <= turns * 14; k++) { const a = k / 14 * Math.PI * 2, r = 0.05 + (r0 - 0.05) * k / (turns * 14); p.push([x + r * Math.cos(a), y, z + 0.55 + r * Math.sin(a)]); } return p; };
    b.wire("wire", [[e + 0.35, C + 0.2, zc], [e + 0.35, F + 0.4, zc], [e + 0.35, F + 0.4, z], [e + 0.35, F + 1.2, z + 0.3], [e, F + 1.25, z + 0.55]], { st: 2, r: 0.035 }); b.pipe("heat", coil(e, F + H - 0.05, 0.34, 4), { r: 0.018, st: 2, speed: 0.5, legend: false }); b.emit("heat", { at: [e, F + H, z + 0.55], dir: [0, 1, 0], len: 0.5, spread: 0.25, n: 40, st: 2, speed: 0.35, size: 1.0, area: [0.7, 0, 0.7], legend: false }); b.glow([e - 0.45, F + H + 0.06, z + 0.95], [0.12, 0.02, 0.05], 0xff5a3c);
    // induction
    b.wire("wire", [[n + 0.35, C + 0.2, zc], [n + 0.35, F + 0.4, zc], [n + 0.35, F + 0.4, z], [n + 0.35, F + 1.1, z + 0.3]], { st: 3, r: 0.035 }); b.box([n + 0.3, F + 1.15, z + 0.3], [0.4, 0.1, 0.3], 0x2f7a4a); b.pipe("copperh", coil(n, F + H - 0.08, 0.34, 6), { r: 0.014, st: 3, speed: 0.4, legend: false });
    for (let k = 0; k < 6; k++) { const a = k / 6 * Math.PI * 2, c = Math.cos(a), s = Math.sin(a), P = (r, y) => [n + r * c, F + H + y, z + 0.55 + r * s]; b.pipe("magnet", [P(0.08, -0.2), P(0.08, 0.12), P(0.2, 0.2), P(0.34, 0.12), P(0.36, -0.12), P(0.2, -0.22), P(0.08, -0.2)], { r: 0.01, st: 3, speed: 0.9 }); }
    b.cyl([n, F + H + 0.12, z + 0.55], 0.35, 0.03, 0xff5a3c, { glow: true, edge: false, seg: 20 });
    // plugs
    b.box([g - 0.35, F + 0.55, -1.95], [0.16, 0.26, 0.05], WHITE); [e, n].forEach((x) => b.box([x + 0.35, F + 0.5, -1.93], [0.42, 0.42, 0.1], 0x39424d, { edge: KIND.wire.c }));

    b.label("Burning ring", [g + 0.24, F + H + 0.12, z + 0.6], 0); b.label("Heat lost past the pan", [g - 0.5, F + H + 0.8, z + 0.55], 0); b.label("Exhaust rises into the room", [g + 0.3, F + 3.3, z + 0.8], 1); b.label("Glowing coil", [e + 0.34, F + H - 0.05, z + 0.55], 2); b.label("Still-hot light", [e - 0.45, F + H + 0.08, z + 0.95], 2); b.label("Copper coil", [n - 0.3, F + H - 0.1, z + 0.75], 3); b.label("Pan bottom gets hot", [n + 0.33, F + H + 0.14, z + 0.6], 3);
    b.label("Gas valve", [g + 0.4, F + 0.32, zc + 0.1], 4); b.label("Large plug, own circuit", [e + 0.35, F + 0.6, -1.88], 4); b.label("Same here", [n + 0.35, F + 0.6, -1.88], 4); b.label("Open flame", [g, F + H + 0.15, z + 0.8], 5); b.label("Glass stays hot", [e, F + H + 0.08, z + 0.9], 5); b.label("Stops with no pan", [n, F + H + 0.15, z + 0.8], 5);
    b.label("Gas", [g, F + 2.0, z + 0.55], 0, { key: "only" }); b.label("Electric glass top", [e, F + 1.95, z + 0.55], 0, { key: "only" }); b.label("Induction", [n, F + 1.95, z + 0.55], 0, { key: "only" });
  }
};

/* ------------------------------------------------------------------ two hoods */
const HOOD = {
  id: "range-hood", name: "Range hoods: out or around", own: own(17, 0.35, 0.22, [0, 3.2, -0.8]),
  blurb: "Two hoods that look the same and do very different things. The one on the left sends cooking air outdoors. The one on the right passes it through a filter and blows it back at your face. Hold a hand above the hood while it runs, and you will know which you have.",
  facts: [["Ducted hood", "Removes smoke, steam, grease and gas exhaust"], ["Recirculating hood", "Catches some grease and smell, and nothing else"], ["Best height", "Check the hood's manual; often 60 to 75 cm above the cooktop"], ["Clean the mesh", "About once a month"], ["Strong hoods", "Need a way for new air to come in"]],
  steps: [
    { t: "Out: gone for good", d: "The fan pulls cooking air through a metal mesh that catches grease, then pushes it up a smooth metal duct to a cap outside. The cap has a flap that shuts when the fan stops, so cold air and birds stay out.", at: [-2.2, F + 3.8, -1.6], dist: 10, az: 0.35, el: 0.15 },
    { t: "Around: back in the room", d: "This hood has no duct. A charcoal pad takes out some of the smell. Steam, heat and most of the fine smoke come straight back out of the front. If yours is like this, open a window when you fry, and change the charcoal two to four times a year.", at: [2.2, F + 3.4, -1.4], dist: 9, az: 0.45, el: 0.2 },
    { t: "Use the back burners", d: "A hood only catches what drifts under it. Steam from a front burner often slips past the edge. Cooking on the back burners can make a weak hood work much better, and it keeps handles away from small children.", at: [-2.2, F + 2.0, -1.2], dist: 8, az: 0.7, el: 0.25 },
    { t: "Grease is fuel", d: "Grease that is not caught in the mesh ends up in the hood and the duct. If a pan flares up, that grease can catch fire too. Wash the mesh in hot soapy water, or put it in the dishwasher if the manual allows it.", at: [-2.2, F + 2.95, -1.4], dist: 6.5, az: 0.4, el: -0.1 },
    { t: "Air out means air in", d: "A powerful hood can pull more air out than a tight house lets in. The house then sucks air down the nearest opening, and that can be the chimney of a water heater. Strong hoods need a fresh-air inlet that opens with the fan. Ask before you install a big one.", at: [0.8, F + 2.6, -1.0], dist: 15.5, az: 0.4, el: 0.2 }
  ],
  watch: ["A hood that blows air back at you", "Grease dripping from the mesh", "A flap outside that is stuck open or shut, or full of lint", "A smell of exhaust near the water heater while the hood runs", "Bendy, ribbed duct, which traps grease"],
  build(b) {
    const z = -2.4; room(b, -4.8, 4.8, z, 2.4);
    [-2.2, 2.2].forEach((x, i) => { base(b, x - 1.1, z, 1.0, { id: "h" }); base(b, x + 1.1, z, 1.0, { id: "h" }); range(b, x, z); pot(b, x - 0.29, F + H + 0.1, z + 0.76); pot(b, x + 0.29, F + H + 0.1, z + 0.28, 0.18, 0.22);
      b.box([x, F + 3.12, z + 0.45], [1.3, 0.3, 0.92], STEEL, { wire: true, edge: STEEL }); b.slab("hood" + i, [x, F + 2.97, z + 0.45], [1.3, 0.3, 0.92], STEEL, { opacity: 0.2 }); b.box([x, F + 2.97, z + 0.45], [1.1, 0.04, 0.74], 0x8a9298); for (let k = -4; k <= 4; k++) b.line([[x + k * 0.13, F + 2.94, z + 0.08], [x + k * 0.13, F + 2.94, z + 0.82]], 0xe4e7e6);
      b.box([x, F + 3.52, z + 0.35], [0.7, 0.5, 0.64], STEEL, { wire: true, edge: STEEL }); b.fan([x, F + 3.36, z + 0.35], 0.26, "y", { color: 0xc6f24e, rps: 1.6 }); });
    // out
    b.duct("stale", [[-2.2, F + 3.75, z + 0.35], [-2.2, C + 0.9, z + 0.35], [-2.2, C + 0.9, z - 1.3]], { w: 0.36, h: 0.36, st: 0, speed: 0.9 }); b.box([-2.2, C + 0.9, z - 1.4], [0.6, 0.6, 0.12], 0x59636e); b.emit("stale", { at: [-2.2, C + 0.85, z - 1.5], dir: [0, -0.1, -1], len: 1.4, spread: 0.3, n: 34, st: 0, speed: 0.5, size: 1.3 });
    b.emit("steam", { at: [-1.91, F + H + 0.35, z + 0.28], dir: [-0.12, 1, 0.08], len: 1.15, spread: 0.12, n: 40, st: 0, speed: 0.55, size: 1.2 });
    // around
    b.emit("steam", { at: [2.49, F + H + 0.35, z + 0.28], dir: [-0.12, 1, 0.08], len: 1.15, spread: 0.12, n: 40, st: 1, speed: 0.55, size: 1.2, legend: false }); b.box([2.2, F + 3.2, z + 0.45], [1.0, 0.08, 0.66], 0x1c2024); b.emit("steam", { at: [2.2, F + 3.5, z + 0.75], dir: [0, -0.15, 1], len: 2.6, spread: 0.35, n: 90, st: 1, speed: 0.35, size: 1.7, area: [0.8, 0.2, 0], legend: false });
    // slips past the front edge
    b.emit("steam", { at: [-2.49, F + H + 0.4, z + 0.8], dir: [-0.05, 1, 0.42], len: 2.6, spread: 0.2, n: 50, st: 2, speed: 0.4, size: 1.4, legend: false });
    // grease on the mesh and in the duct
    for (let k = 0; k < 26; k++) b.glow([-2.2 + ((k * 37) % 100 - 50) / 100, F + 2.92, z + 0.12 + ((k * 53) % 66) / 100], [0.04, 0.02, 0.04], 0xffb347);
    // makeup air, and the chimney that would be used instead
    b.duct("fresh", [[0, F + 3.9, z - 1.3], [0, F + 3.9, z - 0.05]], { w: 0.4, h: 0.3, st: 4, speed: 0.8 }); b.box([0, F + 3.9, z - 0.6], [0.5, 0.42, 0.14], 0xc6f24e, { wire: true, edge: 0xc6f24e }); b.emit("fresh", { at: [0, F + 3.8, z + 0.05], dir: [-0.5, -0.25, 1], len: 2.6, spread: 0.3, n: 50, st: 4, speed: 0.4, size: 1.2 }); b.cyl([4.3, F + 0.95, 0.9], 0.34, 1.7, WHITE, { seg: 18 }); b.pipe("flue", [[4.3, C + 1.0, 0.9], [4.3, F + 1.95, 0.9]], { r: 0.1, st: 4, speed: 0.6 }); b.emit("flue", { at: [4.3, F + 1.95, 0.9], dir: [-1, -0.2, 0.2], len: 1.8, spread: 0.4, n: 34, st: 4, speed: 0.35, size: 1.3 });

    b.label("Fan", [-2.2, F + 3.45, z + 0.65], 0); b.label("Smooth metal duct", [-2.2, C + 0.5, z + 0.5], 0); b.label("Cap with a flap", [-2.2, C + 1.2, z - 1.4], 0); b.label("Charcoal pad", [2.6, F + 3.22, z + 0.75], 1); b.label("Steam comes back", [2.2, F + 3.2, z + 2.6], 1); b.label("Back burner: caught", [-1.9, F + H + 0.5, z + 0.28], 2); b.label("Front burner: slips past", [-2.55, F + 3.2, z + 1.6], 2); b.label("Greasy mesh", [-2.2, F + 2.92, z + 0.8], 3);
    b.label("Fresh-air inlet", [0, F + 4.1, z - 0.2], 4); b.label("Exhaust drawn in", [4.3, F + 2.3, 0.9], 4);
    b.label("Sends it outside", [-2.2, C + 0.5, z + 0.5], 0, { key: "only" }); b.label("Blows it back", [2.2, F + 3.4, z + 1.6], 0, { key: "only" }); b.label("Fresh-air inlet", [0, F + 4.1, z - 0.2], 0, { key: "only" });
  }
};

/* ------------------------------------------------------------------ under the sink */
const SINK = {
  id: "under-the-sink", name: "Under the sink", own: own(13, 0.35, 0.16, [0.2, 2.6, 0]),
  blurb: "Open the doors and this is what you see: two valves, a drain with a bend, and often a disposer, a filter and the dishwasher's hoses. It is the best place in the house to learn plumbing, and the place where small leaks hide the longest.",
  facts: [["Valves", "Hot on the left, cold on the right, as you face it"], ["The bend", "Always holds water, to block sewer gas"], ["Look inside", "Once a month, with a flashlight and a dry tissue"], ["Most common leak", "A loose slip nut on the drain"], ["Never pour in", "Cooking fat or oil"]],
  steps: [
    { t: "The two valves that matter", d: "Turn both clockwise to stop the water to this tap. Try them now, while nothing is wrong. If a valve will not turn, do not force it. Have it replaced, and use the main shut-off until then.", at: [-0.1, F + 1.0, -0.7], dist: 6, az: 0.2, el: 0.12 },
    { t: "The bend is a cup of water", d: "The trap holds water so that sewer gas cannot come up. It also catches rings and grit. The nuts are often hand-tight, so you can open it yourself: put a bucket under it first.", at: [0.5, F + 0.9, 0], dist: 5.5, az: 0.3, el: 0.1 },
    { t: "What a disposer does", d: "A motor spins a plate that throws food against a rough ring until it is small enough to wash away. Run cold water before, during and after. Some cities do not allow them, and they are a poor match for a septic tank. If it hums but does not turn, switch it off and press the red button underneath.", at: [-0.7, F + 1.3, 0], dist: 5.5, az: 0.35, el: 0.12 },
    { t: "The dishwasher's high loop", d: "The hose from the dishwasher should climb to the top of the cabinet before it drops to the drain. Without that loop, dirty sink water can run back into the clean dishes.", at: [1.4, F + 1.3, -0.2], dist: 6.5, az: 0.3, el: 0.15 },
    { t: "A water filter", d: "A filter on the cold line feeds its own small tap. It only helps if you change the cartridge on time. An old one can be worse than none. Write the date on it with a marker.", at: [1.3, F + 1.5, -0.5], dist: 7.5, az: 0.15, el: 0.12 },
    { t: "Find a leak before it finds you", d: "Wipe every joint with a dry tissue, then look for a wet spot. Fill the sink, let it all go at once and check again. Many leaks only show when a lot of water runs. A small leak sensor on the cabinet floor watches for you.", at: [0.2, F + 0.3, 0.1], dist: 7, az: 0.35, el: 0.3 },
    { t: "Fat goes in the bin", d: "Hot fat pours like water, then turns solid in the pipe a few metres away. Everything else sticks to it. Let it cool in a tin and throw it out. Chemical drain cleaners are hard on pipes and dangerous to whoever opens the trap next.", at: [0.9, F + 0.7, -0.8], dist: 6.5, az: 0.5, el: 0.12 }
  ],
  watch: ["A musty smell when you open the doors", "A cabinet floor that is swollen, stained or soft", "Green or white crust on a valve", "Braided hoses that are rusty or bulging", "Gurgling after the sink empties"],
  build(b) {
    const z = -1.1; room(b, -3.2, 3.2, z, 1.6);
    b.box([0, F + 1.14, z + 1.0], [4.2, 2.28, 1.9], 0x5a4a3a, { wire: true, edge: EDGE }); b.slab("cabfloor", [0, F + 0.02, z + 1.0], [4.2, 0.06, 1.9], WOOD, { opacity: 0.5 });
    const T = F + H + 0.25, R = T + 0.63; b.box([-1.75, R, z + 1.0], [0.8, 0.1, 2.0], WHITE); b.box([1.75, R, z + 1.0], [0.8, 0.1, 2.0], WHITE); b.box([0, R, z + 0.12], [2.8, 0.1, 0.26], WHITE); b.box([0, R, z + 1.9], [2.8, 0.1, 0.2], WHITE);
    // two bowls
    [-0.7, 0.5].forEach((x, i) => { b.box([x, T + 0.3, z + 1.0], [1.1, 0.7, 1.3], STEEL, { wire: true, edge: STEEL }); b.slab("bowl" + i, [x, T - 0.04, z + 1.0], [1.1, 0.7, 1.3], STEEL, { opacity: 0.2 }); b.slab("water" + i, [x, T - 0.02, z + 1.0], [1.04, 0.2, 1.24], KIND.cold.c, { opacity: 0.35 }); });
    b.cyl([-0.1, R + 0.5, z + 0.12], 0.05, 1.0, STEEL); b.box([-0.1, R + 1.0, z + 0.5], [0.08, 0.08, 0.8], STEEL); b.emit("cold", { at: [-0.1, R + 0.95, z + 0.86], dir: [0.35, -1, 0.05], len: 1.4, spread: 0.02, n: 26, st: 0, speed: 0.9, size: 0.7, legend: false });
    // valves and risers
    [["hot", -0.35], ["cold", 0.15]].forEach(([k, x]) => { b.pipe(k, [[x, -0.5, z - 0.08], [x, F + 0.8, z - 0.08], [x, F + 0.8, z + 0.2], [x, F + 1.2, z + 0.22], [x < 0 ? -0.16 : -0.04, R, z + 0.14]], { r: 0.035, st: 0, speed: 0.6 }); b.box([x, F + 0.8, z + 0.2], [0.14, 0.14, 0.14], STEEL); b.cyl([x, F + 0.8, z + 0.34], 0.1, 0.07, 0xc93a2a, { axis: "z" }); });
    // disposer under the left bowl
    b.cyl([-0.7, F + 1.15, z + 1.0], 0.34, 0.7, 0x59636e, { seg: 22 }); b.cyl([-0.7, F + 1.55, z + 1.0], 0.2, 0.14, STEEL); b.cyl([-0.7, F + 0.78, z + 1.0], 0.07, 0.04, 0xff5a3c, { glow: true, edge: false }); b.fan([-0.7, F + 1.52, z + 1.0], 0.2, "y", { color: 0xc6f24e, rps: 2 }); b.wire("wire", [[-1.9, F + 1.0, z - 0.05], [-1.5, F + 0.9, z + 0.4], [-0.95, F + 1.0, z + 0.9]], { st: 2 }); b.box([-1.9, F + 1.0, z + 0.03], [0.2, 0.32, 0.05], WHITE);
    // drain: both bowls to one trap, out through the wall
    b.pipe("drain", [[-0.4, F + 1.05, z + 1.0], [0.0, F + 1.0, z + 1.0], [0.5, F + 0.95, z + 1.0]], { r: 0.075, st: 1, speed: 0.5 }); b.pipe("drain", [[0.5, T - 0.05, z + 1.0], [0.5, F + 0.65, z + 1.0], [0.62, F + 0.45, z + 1.0], [0.82, F + 0.45, z + 1.0], [0.94, F + 0.65, z + 1.0], [0.94, F + 0.8, z + 0.85], [0.94, F + 0.78, z - 0.1], [0.94, -0.8, z - 0.1]], { r: 0.075, st: 1, speed: 0.5 }); b.pipe("vent", [[0.94, F + 0.78, z - 0.1], [0.94, F + 4.0, z - 0.1]], { r: 0.055, st: 1, speed: 0.35 });
    [[0.5, F + 0.78, z + 1.0], [0.94, F + 0.7, z + 0.98], [0.5, F + 1.18, z + 1.0]].forEach((p) => b.cyl(p, 0.11, 0.08, WHITE, { seg: 10 }));
    // dishwasher next door, its supply and its high loop
    b.box([2.75, F + 1.12, z + 1.0], [0.85, 2.2, 1.6], STEEL, { wire: true, edge: STEEL }); b.slab("dw", [2.75, F + 0.02, z + 1.0], [0.85, 2.2, 1.6], STEEL, { opacity: 0.18 }); b.pipe("drain", [[2.6, F + 0.2, z + 0.7], [2.0, F + 0.2, z + 0.6], [1.95, F + 2.1, z + 0.6], [1.5, F + 2.12, z + 0.7], [1.15, F + 1.5, z + 0.9], [0.55, F + 1.3, z + 1.0]], { r: 0.035, st: 3, speed: 0.8 }); b.pipe("hot", [[-0.35, F + 0.8, z + 0.26], [-0.1, F + 0.25, z + 0.35], [1.8, F + 0.15, z + 0.4], [2.6, F + 0.15, z + 0.5]], { r: 0.022, st: 3, speed: 0.6 });
    // filter
    b.cyl([1.45, F + 0.75, z + 0.25], 0.17, 0.85, 0xe4f0f4, { seg: 18 }); b.cyl([1.45, F + 1.22, z + 0.25], 0.2, 0.12, 0x2f6fb0); b.pipe("cold", [[0.15, F + 0.95, z + 0.24], [0.6, F + 1.24, z + 0.2], [1.3, F + 1.22, z + 0.25]], { r: 0.018, st: 4, speed: 0.6 }); b.pipe("cold", [[1.6, F + 1.22, z + 0.25], [1.72, F + 1.4, z + 0.2], [1.2, T + 0.1, z + 0.12], [1.2, R + 0.3, z + 0.12]], { r: 0.018, st: 4, speed: 0.6 }); b.cyl([1.2, R + 0.3, z + 0.12], 0.03, 0.55, STEEL); b.box([1.2, R + 0.57, z + 0.24], [0.05, 0.05, 0.28], STEEL);
    // a drip, a puddle and a sensor
    b.emit("cold", { at: [0.5, F + 0.72, z + 1.08], dir: [0, -1, 0], len: 0.62, spread: 0.02, n: 6, st: 5, speed: 0.6, size: 1.2, legend: false }); b.slab("puddle", [0.5, F + 0.08, z + 1.1], [0.8, 0.02, 0.5], KIND.cold.c, { opacity: 0.55 }); b.cyl([-0.1, F + 0.12, z + 1.3], 0.13, 0.08, WHITE); b.glow([-0.1, F + 0.17, z + 1.3], [0.05, 0.02, 0.05], 0xff5a3c);
    // fat hardening in the pipe
    [0.35, 0.1, -0.2, -0.5].forEach((y, k) => b.cyl([0.94 + (k % 2 ? 0.04 : -0.04), F + y - 0.1, z - 0.1], 0.1, 0.2, 0xf2ead0, { seg: 9, edge: false }));

    b.label("Hot valve", [-0.35, F + 0.8, z + 0.38], 0); b.label("Cold valve", [0.15, F + 0.72, z + 0.38], 0); b.label("Trap", [0.72, F + 0.42, z + 1.0], 1); b.label("Slip nut", [0.5, F + 0.8, z + 1.1], 1); b.label("Vent", [0.94, F + 2.7, z - 0.1], 1); b.label("Disposer", [-0.7, F + 1.2, z + 1.34], 2); b.label("Reset button underneath", [-0.7, F + 0.76, z + 1.0], 2); b.label("High loop", [1.75, F + 2.12, z + 0.65], 3); b.label("Hot to the dishwasher", [1.6, F + 0.16, z + 0.4], 3);
    b.label("Filter cartridge", [1.45, F + 0.7, z + 0.42], 4); b.label("Its own small tap", [1.2, R + 0.57, z + 0.3], 4); b.label("Drip", [0.5, F + 0.4, z + 1.1], 5); b.label("Leak sensor", [-0.1, F + 0.18, z + 1.3], 5); b.label("Hardened fat", [0.94, F + 0.0, z - 0.1], 6);
    b.label("Valves", [-0.35, F + 0.8, z + 0.38], 0, { key: "only" }); b.label("Trap", [0.72, F + 0.42, z + 1.0], 0, { key: "only" }); b.label("Disposer", [-0.95, F + 1.5, z + 1.2], 0, { key: "only" }); b.label("Filter", [1.45, F + 0.9, z + 0.42], 0, { key: "only" }); b.label("Dishwasher", [2.75, F + 1.9, z + 1.8], 0, { key: "only" });
  }
};

/* ------------------------------------------------------------------ inside the fridge and the dishwasher */
const INSIDE = {
  id: "fridge-dishwasher", name: "Inside a fridge and dishwasher", own: own(14, 0.45, 0.28, [0, 2.7, -0.3]),
  blurb: "Two machines most people never look into. The fridge does not make cold. It moves heat out of the box and into your kitchen. The dishwasher is not filled like a bath. It sprays the same few litres of hot water over and over.",
  facts: [["Fridge temperature", "4 °C or colder"], ["Freezer temperature", "−18 °C"], ["Fridge care", "Clean the coils once or twice a year"], ["Dishwasher water", "About 10 to 15 litres a load, often less than washing by hand"], ["Dishwasher care", "Rinse the filter every month"]],
  steps: [
    { t: "The fridge pump squeezes", d: "At the bottom is a small pump called a compressor. It squeezes a gas, which makes the gas hot. This is the hum you hear. It works on the same idea as an air conditioner.", at: [-1.9, F + 0.4, -1.6], dist: 6.5, az: 2.7, el: 0.2 },
    { t: "Heat leaves through the coils", d: "The hot gas runs through thin pipes at the back or underneath and gives its heat to your kitchen. Dust on those pipes works like a blanket. Unplug the fridge and brush or vacuum them once or twice a year.", at: [-1.9, F + 1.8, -1.6], dist: 8, az: 2.6, el: 0.2 },
    { t: "Cold is made in the freezer", d: "The liquid passes through a tiny opening, spreads out and turns icy cold. A fan blows air across these cold pipes, and a small flap lets some of it down into the fridge. Do not block the vents with food, or one shelf will freeze while another gets warm.", at: [-1.9, F + 2.8, -0.6], dist: 7, az: 0.4, el: 0.2 },
    { t: "The door seal keeps it in", d: "Close the door on a slip of paper. If the paper slides out easily, the seal is worn or dirty. Wash it with warm soapy water first. A bad seal makes the pump run all day.", at: [-1.4, F + 1.6, 0.2], dist: 7, az: 0.7, el: 0.2 },
    { t: "The dishwasher sprays, it does not soak", d: "Water collects in the bottom, where a heater warms it. A pump drives it up through spinning arms, and the jets make the arms turn. A tall plate can stop an arm. Give each one a spin by hand before you start.", at: [2.0, F + 1.2, -0.4], dist: 7, az: 0.4, el: 0.25 },
    { t: "Clean the filter you forgot about", d: "Under the bottom arm there is a filter that catches food. If dishes come out gritty or the inside smells, this is usually why. Most twist out and rinse clean under the tap in a minute.", at: [2.0, F + 0.35, -0.4], dist: 5.5, az: 0.4, el: 0.45 },
    { t: "Out through the hose", d: "At the end a second pump sends the dirty water up the hose and into the sink drain. If water is left in the bottom, check for a kink in the hose, a blocked filter or a slow sink before you call anyone.", at: [2.6, F + 0.9, -1.3], dist: 7.5, az: -0.6, el: 0.2 }
  ],
  watch: ["A fridge that runs without a break", "Water under the fridge, often a blocked drain inside", "Food at the back of a shelf that freezes", "Water left in the bottom of the dishwasher", "Damp or swollen flooring in front of the dishwasher"],
  build(b) {
    room(b, -4, 4, -2, 2); const x = -1.9, zb = -1.35, zf = 0.15;
    // fridge, see-through
    b.box([x, F + 1.8, (zb + zf) / 2], [1.8, 3.4, zf - zb], STEEL, { wire: true, edge: STEEL }); b.slab("fr", [x, F + 0.1, (zb + zf) / 2], [1.8, 3.4, zf - zb], STEEL, { opacity: 0.12 }); b.slab("fz", [x, F + 2.4, (zb + zf) / 2 + 0.06], [1.6, 1.0, 1.2], 0x9fd8ff, { opacity: 0.14 }); b.box([x, F + 2.35, (zb + zf) / 2], [1.7, 0.08, 1.4], STEEL);
    [0.95, 1.4, 1.85].forEach((h) => b.box([x, F + h, -0.5], [1.55, 0.03, 1.05], GLASS)); b.box([x, F + 2.85, -0.5], [1.55, 0.03, 1.0], GLASS); [[-0.4, 1.12, 0x7fbf4f], [0.1, 1.12, 0xff8a5a], [0.45, 1.58, 0xe4e7e6], [-0.3, 1.58, 0xc9a27a], [0.0, 2.03, 0xffd84d]].forEach(([dx, h, c]) => b.box([x + dx, F + h, -0.4], [0.3, 0.3, 0.3], c)); b.box([x - 0.3, F + 0.55, -0.45], [0.7, 0.5, 0.9], GLASS, { wire: true, edge: GLASS }); b.box([x + 0.42, F + 0.55, -0.45], [0.7, 0.5, 0.9], GLASS, { wire: true, edge: GLASS });
    // the door, open
    b.box([x + 1.45, F + 1.2, zf + 0.6], [0.12, 2.2, 1.6], STEEL, { rot: [0, 0.7, 0], wire: true, edge: STEEL }); b.line([[x - 0.88, F + 0.14, zf], [x + 0.88, F + 0.14, zf], [x + 0.88, F + 2.32, zf], [x - 0.88, F + 2.32, zf], [x - 0.88, F + 0.14, zf]], 0xc6f24e);
    // refrigeration loop
    b.cyl([x + 0.45, F + 0.32, zb - 0.02], 0.26, 0.4, 0x39424d, { seg: 20 }); const back = zb - 0.12, coil = [[x + 0.45, F + 0.55, back], [x + 0.7, F + 0.7, back]]; for (let k = 0; k < 9; k++) { const y = F + 0.75 + k * 0.17; coil.push(k % 2 ? [x - 0.7, y, back] : [x + 0.7, y, back], k % 2 ? [x - 0.7, y + 0.17, back] : [x + 0.7, y + 0.17, back]); }
    b.pipe("hotgas", coil, { r: 0.028, st: 0, speed: 0.6 }); b.emit("heat", { at: [x, F + 1.5, back - 0.06], dir: [0, 0.8, -0.6], len: 1.2, spread: 0.2, n: 70, st: 1, speed: 0.35, size: 1.2, area: [1.4, 1.5, 0], legend: false });
    const top = coil[coil.length - 1]; b.pipe("liquid", [top, [x + 0.8, top[1], back], [x + 0.8, F + 2.6, back], [x + 0.6, F + 2.6, zb + 0.14]], { r: 0.014, st: 1, speed: 0.8 });
    const ev = [[x + 0.6, F + 2.6, zb + 0.14]]; for (let k = 0; k < 5; k++) { const y = F + 2.6 + k * 0.13; ev.push(k % 2 ? [x + 0.6, y, zb + 0.14] : [x - 0.6, y, zb + 0.14], k % 2 ? [x + 0.6, y + 0.13, zb + 0.14] : [x - 0.6, y + 0.13, zb + 0.14]); } b.pipe("coldgas", ev, { r: 0.026, st: 2, speed: 0.6 }); const te = ev[ev.length - 1]; b.pipe("coldgas", [te, [x - 0.8, te[1], back], [x - 0.8, F + 0.45, back], [x + 0.25, F + 0.4, back]], { r: 0.022, st: 0, speed: 0.6 });
    b.fan([x, F + 2.95, zb + 0.3], 0.2, "z", { color: 0x9fd8ff, rps: 1.4 }); b.emit("cool", { at: [x, F + 2.9, zb + 0.35], dir: [0, 0, 1], len: 1.0, spread: 0.35, n: 34, st: 2, speed: 0.4 }); b.emit("cool", { at: [x - 0.5, F + 2.2, zb + 0.3], dir: [0.15, -1, 0.35], len: 1.6, spread: 0.2, n: 44, st: 2, speed: 0.35 }); b.box([x - 0.5, F + 2.35, zb + 0.3], [0.3, 0.12, 0.2], 0xc6f24e);
    b.emit("cool", { at: [x + 0.8, F + 0.3, zf + 0.05], dir: [0.3, -0.15, 1], len: 1.0, spread: 0.3, n: 20, st: 3, speed: 0.3, legend: false });
    // dishwasher
    const d = 2.0, D0 = -1.2, D1 = 0.3; b.box([d, F + 1.0, (D0 + D1) / 2], [1.6, 2.0, D1 - D0], STEEL, { wire: true, edge: STEEL }); b.slab("dw", [d, F + 0.05, (D0 + D1) / 2], [1.6, 2.0, D1 - D0], STEEL, { opacity: 0.12 }); b.box([d, F + 0.16, D1 + 0.85], [1.55, 0.1, 1.6], STEEL); b.slab("sump", [d, F + 0.16, (D0 + D1) / 2], [1.5, 0.16, D1 - D0 - 0.1], KIND.hot.c, { opacity: 0.32 });
    [0.62, 1.38].forEach((h) => { b.box([d, F + h, -0.45], [1.4, 0.03, 1.3], 0x9aa4ad, { wire: true, edge: 0x9aa4ad }); }); for (let k = 0; k < 7; k++) b.cyl([d - 0.55 + k * 0.18, F + 0.92, -0.65], 0.25, 0.03, 0xf4f6f5, { axis: "x", seg: 20 }); for (let k = 0; k < 5; k++) b.cyl([d - 0.5 + k * 0.25, F + 1.55, -0.35], 0.09, 0.24, GLASS, { seg: 14 });
    [0.48, 1.24].forEach((h) => { b.fan([d, F + h, -0.45], 0.6, "y", { color: 0xc6f24e, rps: 0.5 }); b.emit("hot", { at: [d, F + h + 0.04, -0.45], dir: [0, 1, 0], len: 0.62, spread: 0.3, n: 60, st: 4, speed: 0.8, size: 0.7, area: [1.1, 0, 1.0] }); }); b.pipe("hot", [[d - 0.5, F + 0.24, -1.0], [d - 0.5, F + 1.2, -1.12], [d, F + 1.22, -0.45]], { r: 0.03, st: 4, speed: 0.8 }); b.box([d + 0.35, F + 0.2, -0.45], [0.6, 0.04, 0.7], 0xff5a2a, { glow: true, wire: true, edge: 0xff5a2a });
    b.cyl([d - 0.1, F + 0.26, -0.45], 0.2, 0.22, 0xe4e7e6, { seg: 18 }); b.cyl([d - 0.1, F + 0.38, -0.45], 0.21, 0.03, 0xc6f24e, { seg: 18, glow: true });
    b.box([d + 0.5, F - 0.02, -1.0], [0.34, 0.22, 0.3], 0x39424d); b.pipe("drain", [[d + 0.5, F + 0.05, -1.05], [d + 0.95, F + 0.15, -1.2], [d + 0.95, F + 2.1, -1.5], [d + 1.4, F + 2.1, -1.6], [d + 1.4, F + 1.2, -1.8], [d + 1.4, -0.4, -1.95]], { r: 0.04, st: 6, speed: 0.8 });

    b.label("Compressor", [x + 0.45, F + 0.35, zb - 0.2], 0); b.label("Dusty coils waste power", [x, F + 1.6, back], 1); b.label("Cold pipes", [x + 0.5, F + 3.0, zb + 0.16], 2); b.label("Fan", [x, F + 2.95, zb + 0.35], 2); b.label("Flap lets cold air down", [x - 0.5, F + 2.35, zb + 0.4], 2); b.label("Door seal", [x + 0.88, F + 1.5, zf], 3); b.label("Spinning arms", [d - 0.5, F + 1.26, -0.2], 4); b.label("Heater", [d + 0.6, F + 0.22, -0.2], 4);
    b.label("Filter twists out", [d - 0.1, F + 0.42, -0.3], 5); b.label("Drain pump", [d + 0.5, F + 0.05, -1.0], 6); b.label("Hose climbs, then drops", [d + 1.15, F + 2.1, -1.55], 6);
    b.label("Freezer", [x, F + 3.1, zf], 0, { key: "only" }); b.label("Fridge", [x - 0.3, F + 1.7, zf], 0, { key: "only" }); b.label("Dishwasher: every part", [d, F + 1.9, D1], 0, { key: "only", go: "dishwasher" }); b.label("Filter", [d - 0.1, F + 0.42, -0.3], 0, { key: "only" });
  }
};

export const KITCHEN = {
  id: "kitchen", name: "The kitchen", group: "Rooms", pick: "Kitchen",
  icon: "M4 21V9h16v12zM4 13h16M8 6h.01M12 6h.01M16 6h.01M4 9V3h16v6M8 16.5h8",
  summary: "Water, drains, gas, heavy power and moving air, all in one room. See a whole kitchen at once, three ways to cook, two kinds of hood, what is under the sink, and the inside of a fridge and dishwasher.",
  care: ["Wash the hood's mesh every month", "Look under the sink with a flashlight every month", "Rinse the dishwasher filter every month", "Brush or vacuum the fridge coils once or twice a year", "Press the test button on protected outlets once a month"],
  ask: ["Does my hood vent outdoors, and where does it come out?", "Is there room in my panel for an electric or induction range?", "Which counter outlets share a circuit?", "Is the bracket that stops the range tipping installed?", "What would it take to move the sink?"],
  variants: [WHOLE, COOK, HOOD, SINK, INSIDE]
};
