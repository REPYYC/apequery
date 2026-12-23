// Three more simulations for "What if?": an ice dam over a cold week, a dryer that runs hot, and a pan fire with
// the family asleep upstairs. Same shape as whatif.js. The numbers are round and illustrative.
import { X0, X1, Z0, Z1, YB, Y1, Y2, Y3, roofY, cabinet } from "./common.js";
import { WHATIF } from "./whatif.js";

const defaults = (levers) => Object.fromEntries(levers.map((l) => [l.id, l.def]));
const num = (n) => Math.round(n).toLocaleString("en-CA");
const hour12 = (h) => { const m = Math.round(h * 60), hh = Math.floor(m / 60) % 24, mm = m % 60, ap = hh < 12 ? "am" : "pm"; return ((hh + 11) % 12) + 1 + ":" + String(mm).padStart(2, "0") + " " + ap; };
const mix = (a, b, t) => { const k = Math.max(0, Math.min(1, t)), ch = (s) => Math.round(((a >> s) & 255) + (((b >> s) & 255) - ((a >> s) & 255)) * k); return (ch(16) << 16) | (ch(8) << 8) | ch(0); };
const W = X1 - X0 - 0.1, D = Z1 - Z0 - 0.1;
const tracker = (events) => { const was = {}; return (key, i, text, tone) => { if (!was[key]) { was[key] = 1; events.push({ i, text, tone }); } }; };

/* ------------------------------------------------------------------ an ice dam over a cold week */
const ICE_LEVERS = [
  { id: "ins", name: "Attic insulation", def: "thin", opts: [["thin", "Thin and patchy"], ["deep", "Deep and even"]] },
  { id: "leaks", name: "Top-floor ceiling", def: "leaky", opts: [["leaky", "Leaky: hatch, pot lights"], ["sealed", "Air sealed"]] },
  { id: "vent", name: "Attic vents", def: "blocked", opts: [["blocked", "Blocked at the eaves"], ["clear", "Clear"]] },
  { id: "membrane", name: "Under the shingles at the eaves", def: "no", opts: [["no", "Felt paper only"], ["yes", "Ice and water membrane"]] },
  { id: "rake", name: "After each snowfall", def: "no", opts: [["no", "Snow left on the roof"], ["yes", "Lower metre raked off"]] }
];
const WEEK = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday", "Monday"];
function runIce(L) {
  const dt = 0.5, T = 168, frames = [], events = [], once = tracker(events);
  const a = ((L.ins === "thin" ? 0.3 : 0.1) + (L.leaks === "leaky" ? 0.18 : 0.03)) * (L.vent === "clear" ? 0.65 : 1), limit = L.membrane === "yes" ? 25 : 8;
  let dam = 0, leak = 0;
  for (let i = 0; i <= Math.round(T / dt); i++) {
    const t = i * dt, out = -8 + 6 * Math.sin((2 * Math.PI * (t - 9)) / 24), attic = out + (21 - out) * a, melt = Math.max(0, attic);
    if (i) { dam = Math.min(40, dam + 0.06 * melt * dt * (L.rake === "yes" ? 0.35 : 1)); if (dam > limit && melt > 0) leak += (dam - limit) * 0.06 * dt; }
    if (melt > 0) once("melt", i, "The attic is above freezing. Snow on the upper roof starts to melt from underneath.", "warn");
    if (dam >= 1) once("ridge", i, "Meltwater reaches the cold eaves and freezes. A ridge of ice starts to build.", "warn");
    if (dam >= 4) once("icicles", i, "Long icicles hang from the eavestrough. The ice dam is growing behind them.", "warn");
    if (dam >= 8) once("pond", i, L.membrane === "yes" ? "Water pools behind the ice. The membrane under the shingles keeps it out for now." : "Water pools behind the ice and backs up under the shingles.", L.membrane === "yes" ? "info" : "bad");
    if (dam >= 25 && L.membrane === "yes") once("past", i, "The pool is now higher up the roof than the membrane reaches.", "bad");
    if (leak >= 1) once("in", i, "Water runs down inside the outside wall.", "bad");
    if (leak >= 25) once("stain", i, "A stain spreads across the ceiling below the eaves. The insulation in the wall is soaked.", "bad");
    frames.push({ t, v: { attic, dam, leak }, out, melting: melt > 0, leaking: leak > 0 && dam > limit && melt > 0, ph: (melt > 0 ? "m" : "c") + (dam >= 1 ? "d" : "n") + (leak > 0 && dam > limit && melt > 0 ? "l" : "o") });
  }
  const end = frames[frames.length - 1].v;
  const tip = L.leaks === "leaky" ? "Start with the ceiling. Sealing the attic hatch, pot lights and pipe holes stops warm house air from heating the attic."
    : L.ins === "thin" ? "More attic insulation, laid evenly right out to the eaves, keeps the heat in the rooms and the roof cold."
      : L.vent === "blocked" && end.dam >= 1 ? "Clear the vents at the eaves so outdoor air can wash through the attic and carry stray heat away."
        : end.dam >= 1 ? "Raking the lower metre of snow after a storm takes away the meltwater that feeds the ice." : "";
  const out = end.dam < 1 ? { tone: "ok", title: "A cold roof and an even blanket of snow", text: "The attic stayed below freezing all week, so the snow did not melt from underneath and nothing froze at the eaves." }
    : end.leak < 1 ? { tone: "warn", title: "An ice dam, " + Math.round(end.dam) + " cm thick", text: "No water got indoors this week. The weight is pulling on the eavestrough, and the next mild spell will add to it." }
      : { tone: "bad", title: num(end.leak) + " litres into the wall", text: "Water backed up behind a " + Math.round(end.dam) + " cm ice dam and ran down inside the wall. Wet insulation, stained ceilings and peeling paint follow, and mould if it stays wet." };
  return { frames, events, out: { ...out, tip } };
}
const SLOPE = Math.atan(0.6);
const ICE = {
  id: "ice-dam", name: "An ice dam over a cold week", shell: 0.75, frame: 0.2,
  blurb: "A week of cold weather with snow on the roof. Set up the attic, then run the week and watch the eaves. An ice dam is made by heat from the house, not by the weather alone.",
  facts: [["The cause", "A warm attic melts the snow from underneath"], ["Where it freezes", "At the eaves, which hang out past the warm house"], ["Watch", "The attic temperature, then the ice at the eaves"]],
  steps: [
    { t: "Heat that should have stayed indoors", d: "Warm air leaks up through gaps in the top-floor ceiling, and heat passes through thin insulation. Both warm the attic. When the attic goes above freezing, the snow on the roof melts from the bottom.", at: [0, Y3 + 0.6, 0], dist: 14, az: 2.6, el: 0.35 },
    { t: "Why it freezes at the edge", d: "The eaves stick out past the walls, so there is no warm attic under them. Meltwater running down the roof reaches that cold edge and freezes. Each mild hour adds another layer.", at: [0, Y3 + 0.2, Z0 - 0.2], dist: 9, az: 2.9, el: 0.25 },
    { t: "How the water gets in", d: "Shingles shed water that runs downhill. They are not sealed against water that pools and backs uphill. Once a pool forms behind the ice, it finds the gaps between shingles and soaks through to the roof deck and the wall.", at: [0, Y3 - 0.4, Z0 + 0.3], dist: 8, az: 2.7, el: 0.15 }
  ],
  watch: ["Icicles along the eaves, thicker in some spots than others", "Bare patches on a snowy roof while the neighbours stay white", "Water stains at the top of an outside wall", "Frost or damp insulation in the attic", "Vents at the eaves covered by insulation"],
  build(b) {
    const f = ICE.sim.cur, L = ICE.sim.state, deep = L.ins === "deep";
    b.box([0, Y3 + (deep ? 0.2 : 0.06), 0], [W, deep ? 0.4 : 0.12, D], deep ? 0xd9b6c4 : 0x8a7078);
    if (!deep) [[-2.5, 1.4], [1.8, -2.0], [3.3, 2.2]].forEach(([x, z]) => b.glow([x, Y3 + 0.14, z], [1.2, 0.02, 1.0], 0xff6a3d));
    b.emit("heat", { at: [0, Y3 + 0.1, 0], dir: [0, 1, 0], len: 1.5, spread: 0.2, n: deep ? 6 : 34, st: 0, speed: 0.3, size: 1.1, area: [8, 0, 5] });
    [[0, 0.9, "Attic hatch"], [-2.5, 1.5, "Pot light"], [2.4, -1.8, "Pipe hole"]].forEach(([x, z]) => {
      if (L.leaks === "leaky") { b.glow([x, Y3 + 0.02, z], [0.3, 0.02, 0.3], 0xffb38a); b.emit("leak", { at: [x, Y3 - 0.4, z], dir: [0, 1, 0], len: 1.9, spread: 0.2, n: 12, st: 0, speed: 0.35, size: 1.2 }); }
      else b.glow([x, Y3 + 0.02, z], [0.3, 0.02, 0.3], 0x5fe07a);
    });
    if (L.vent === "clear") [-3, 0, 3].forEach((x) => [1, -1].forEach((s) => b.emit("attic", { at: [x, Y3 + 0.1, s * 4.15], dir: [0, 0.6, -s], len: 3.6, spread: 0.1, n: 9, st: 0, speed: 0.4, size: 0.8 })));
    else [1, -1].forEach((s) => b.box([0, Y3 + 0.2, s * 3.7], [W, 0.3, 0.5], 0x8a7078));
    // snow on both slopes, raked back from the eaves or not
    const lo = L.rake === "yes" ? 3.0 : 4.25;
    [1, -1].forEach((s) => b.heat([-5.2, roofY(0.1) + 0.22, 0.1 * s], [5.2, roofY(0.1) + 0.22, 0.1 * s], [5.2, roofY(lo) + 0.22, lo * s], [-5.2, roofY(lo) + 0.22, lo * s], 0, { color: 0xdfe9f2, gain: 0.5 }));
    if (f.melting) [1, -1].forEach((s) => b.emit("melt", { at: [0, roofY(0.8) + 0.08, 0.8 * s], dir: [0, -0.6, s], len: 3.6, spread: 0.02, n: 46, st: 0, speed: 0.5, size: 0.9, area: [9.6, 0, 0.1] }));
    if (L.membrane === "yes") [1, -1].forEach((s) => b.heat([-5.2, roofY(3.0) + 0.04, 3.0 * s], [5.2, roofY(3.0) + 0.04, 3.0 * s], [5.2, roofY(4.25) + 0.04, 4.25 * s], [-5.2, roofY(4.25) + 0.04, 4.25 * s], 0, { color: 0x5fe07a, gain: 0.5 }));
    if (f.leaking) { b.emit("melt", { at: [0, Y3 - 0.05, Z0 + 0.12], dir: [0, -1, 0], len: 2.6, spread: 0.03, n: 40, st: 0, speed: 0.5, size: 0.9, area: [8.5, 0, 0.05] }); b.heat([-4, Y3 - 0.03, Z0 + 0.1], [4, Y3 - 0.03, Z0 + 0.1], [4, Y3 - 0.03, Z0 + 1.3], [-4, Y3 - 0.03, Z0 + 1.3], 0, { color: 0x8a6a3a, gain: 1.3 }); }
    b.slab("attic", [0, Y3 + 0.45, 0], [W, 0.8, 3.2], 0x4da3ff, { opacity: 0.12 });
    [1, -1].forEach((s) => b.slab("dam" + s, [0, Y3 + 0.02, s * 4.3], [10.5, 0.001, 0.55], 0xbfe6ff, { opacity: 0 }));

    b.label(deep ? "Deep insulation" : "Thin insulation, bare spots", [-2.5, Y3 + 0.3, 1.4], 0, { key: true }); b.label("Snow on the roof", [2, roofY(2) + 0.3, 2], 0, { key: true });
    b.label(f.v.dam >= 1 ? "Ice dam" : "Cold eaves", [3, Y3 + 0.3, Z0 - 0.3], 0, { key: true }); b.label(L.leaks === "leaky" ? "Warm air leaking up" : "Sealed", [0, Y3 + 0.05, 0.9], 0, { key: true });
    if (L.membrane === "yes") b.label("Membrane under the shingles", [-3, roofY(3.6) + 0.1, 3.6], 0, { key: true });
    b.label("Heat through the ceiling", [1.8, Y3 + 0.5, -2.0], 0); b.label("No warm attic under here", [0, Y3 + 0.15, Z0 - 0.25], 1); b.label("Water backs up under the shingles", [0, Y3 + 0.5, Z0 + 0.6], 2);
  },
  sim: {
    hazards: ["ice-dams"], go: "Run the week", levers: ICE_LEVERS, state: defaults(ICE_LEVERS), best: { ins: "deep", leaks: "sealed", vent: "clear", membrane: "yes", rake: "yes" },
    cam: { at: [0, Y3 + 0.3, -1], dist: 15, az: 2.6, el: 0.3 },
    clock: (t) => WEEK[Math.floor(t / 24)] + " " + hour12(t % 24),
    gauges: [
      { id: "attic", name: "Attic", min: -15, max: 10, fmt: (c) => (Math.abs(c) < 0.5 ? "0" : Math.round(c)) + " °C", tone: (c) => (c <= 0 ? "ok" : c < 2 ? "warn" : "bad") },
      { id: "dam", name: "Ice at the eaves", max: 40, fmt: (d) => (d < 1 ? "None" : Math.round(d) + " cm thick"), tone: (d) => (d < 1 ? "ok" : d < 8 ? "warn" : "bad") },
      { id: "leak", name: "Water into the wall", max: 200, fmt: (l) => (l < 1 ? "None" : num(l) + " L"), tone: (l) => (l < 1 ? "ok" : "bad") }
    ],
    chart: { id: "dam", name: "Ice at the eaves", min: 0, max: 40, lines: [[8, "Water pools behind it"], [25, "Higher than the membrane"]] },
    run: runIce,
    paint(f, dyn) {
      dyn("attic", { color: mix(0x4da3ff, 0xff8a4d, (f.v.attic + 6) / 12), opacity: 0.15 });
      [1, -1].forEach((s) => dyn("dam" + s, { h: (f.v.dam / 100) * 1.6, opacity: f.v.dam < 1 ? 0 : 0.75 }));
    }
  }
};
ICE.sim.cur = runIce(ICE.sim.state).frames[0];

/* ------------------------------------------------------------------ a dryer that runs hot */
const DRY_LEVERS = [
  { id: "screen", name: "Lint screen", def: "clog", opts: [["clean", "Cleaned every load"], ["clog", "Rarely cleaned"]] },
  { id: "duct", name: "Duct to the outside", def: "foil", opts: [["rigid", "Short, smooth metal"], ["foil", "Long, crushed foil"]] },
  { id: "swept", name: "Inside the duct", def: "no", opts: [["yes", "Cleaned this year"], ["no", "Never cleaned"]] },
  { id: "who", name: "While it runs", def: "away", opts: [["near", "Someone awake nearby"], ["away", "Everyone asleep or out"]] }
];
const flowOf = (L) => (L.screen === "clog" ? 0.6 : 1) * (L.duct === "foil" ? 0.65 : 1) * (L.swept === "no" ? 0.6 : 1);
function runDryer(L) {
  const dt = 0.25, T = 60, frames = [], events = [], once = tracker(events), flow = flowOf(L), top = 120 + (1 / flow - 1) * 45;
  let lit = null, fire = 0, caught = false;
  for (let i = 0; i <= Math.round(T / dt); i++) {
    const t = i * dt, temp = lit == null ? 60 + (top - 60) * (1 - Math.exp(-t / 8)) : caught ? Math.max(40, 225 - (t - lit - 2) * 12) : 225 + Math.min(60, (t - lit) * 12);
    if (t >= 1 && flow < 0.95) once("slow", i, "Less air is getting through. The drum is hotter and the clothes are drying more slowly.", "warn");
    if (temp >= 165 && top < 230) once("limit", i, "The high-limit switch cuts the heat, then lets it back on. It will do this all through the load.", "warn");
    if (temp >= 165 && top >= 230) once("worn", i, "The high-limit switch should cut the heat here. After tripping on every load for years, it has stuck.", "bad");
    if (lit == null && top >= 230 && temp >= 225) { lit = t; once("lit", i, "Lint packed around the heater starts to smoulder, then catches.", "bad"); }
    if (lit != null) {
      if (L.who === "near" && t >= lit + 2 && !caught) { caught = true; once("caught", i, "Someone smells it, stops the dryer, keeps its door shut and calls for help.", "ok"); }
      fire = caught ? Math.min(fire, 10) : Math.min(100, Math.pow((t - lit) / 9, 2) * 100); if (caught && fire < 10) fire = Math.min(10, Math.pow(2 / 9, 2) * 100);
      if (!caught && t >= lit + 3) once("duct", i, "Fire runs along the lint in the duct. Thin foil burns through and lets it into the wall.", "bad");
      if (!caught && fire >= 45) once("room", i, "Flames are out of the dryer. The laundry room is filling with smoke.", "bad");
      if (!caught && fire >= 99) once("gone", i, "The whole room is burning and the fire is moving into the floor above.", "bad");
    }
    if (lit == null && t >= 45 / flow && flow >= 0.95) once("done", i, "The load is dry. The dryer shuts off.", "ok");
    frames.push({ t, v: { temp, flow: flow * 100, fire }, lit: lit != null, caught, ph: (lit == null ? "n" : caught ? "c" : fire < 45 ? "s" : "r") });
  }
  const mins = Math.round(45 / flow);
  const tip = L.screen === "clog" ? "Pull the lint screen and clear it before every load. It is the single biggest thing."
    : L.duct === "foil" ? "Replace foil or plastic duct with smooth metal, as short and straight as the room allows. Foil sags, crushes and catches lint."
      : L.swept === "no" ? "Have the duct brushed out about once a year, from the dryer to the hood outside." : "";
  const out = lit != null && !caught ? { tone: "bad", title: "A house fire that started in the dryer", text: "Nobody was there to catch it. Never run the dryer while you sleep or after you have left the house." }
    : lit != null ? { tone: "warn", title: "A scorched dryer and a close call", text: "The fire stayed inside the dryer because someone was near enough to smell it. The dryer and the duct are finished." }
      : flow < 0.95 ? { tone: "warn", title: "No fire today, but it ran hot", text: "This load took about " + mins + " minutes instead of 45, and the heater ran far hotter than it was built to. Every load like this bakes more lint and wears the safety switch." }
        : { tone: "ok", title: "A dry load in 45 minutes", text: "Air moved freely, the heater stayed in its normal range and the lint went outside or onto the screen." };
  return { frames, events, out: { ...out, tip } };
}
const DRYER = [4.4, YB + 0.45, -3.4];
const DRY = {
  id: "dryer", name: "A dryer that runs hot", shell: 0.7, frame: 0.15,
  blurb: "One load of laundry, one hour. A dryer is a heater with a fan. Choke the air and the heat has nowhere to go. Set up the dryer and its duct, then run the load.",
  facts: [["What a dryer needs", "A clear path for hot, damp, linty air to get outside"], ["What lint is", "Fine fibre that burns easily"], ["Watch", "The temperature at the heater"]],
  steps: [
    { t: "Air in, heat, air out", d: "The dryer pulls in room air, heats it, tumbles it through the wet clothes and blows it outside through the duct. The moving air is what carries the heat away from the heater.", at: DRYER, dist: 7, az: 2.4, el: 0.3 },
    { t: "Where the lint goes", d: "The screen catches most of the lint. The rest goes into the duct. Smooth metal lets it pass. Ridges, sags and crushed spots in foil duct catch it, and each load adds more.", at: [4.4, -0.6, -3.9], dist: 6, az: 2.2, el: 0.2 },
    { t: "What happens when the air slows", d: "With less air, the heater gets hotter and the clothes take longer. A safety switch cuts the heat when it gets too hot. It is a backup. It is not meant to work on every load.", at: [4.4, YB + 0.5, -3.4], dist: 5, az: 2.6, el: 0.25 }
  ],
  watch: ["Loads that take longer than they used to", "A dryer top or laundry room that feels hot", "A burning smell while it runs", "The flaps on the outside hood barely opening", "Foil or plastic duct behind the dryer"],
  build(b) {
    const f = DRY.sim.cur, L = DRY.sim.state, flow = flowOf(L), foil = L.duct === "foil";
    cabinet(b, { type: "gas", st: { fire: false } });
    b.box(DRYER, [0.7, 0.9, 0.68], 0xd9dcd6); b.box([DRYER[0] - 0.75, DRYER[1], DRYER[2]], [0.7, 0.9, 0.68], 0xcfd3d6);
    b.glow([DRYER[0], DRYER[1] + 0.4, DRYER[2] + 0.36], [0.5, 0.06, 0.02], L.screen === "clog" ? 0xc9a27a : 0x5fe07a);
    const path = foil ? [[4.4, YB + 0.3, -3.76], [4.75, YB + 0.25, -3.85], [4.2, YB + 0.9, -3.9], [4.75, -1.0, -3.92], [4.25, -0.5, -3.9], [4.6, 0.1, -3.94], [4.4, 0.42, -3.94], [4.4, 0.42, -4.2]]
      : [[4.4, YB + 0.3, -3.76], [4.4, YB + 0.3, -3.94], [4.4, 0.42, -3.94], [4.4, 0.42, -4.2]];
    b.pipe(f.lit && !f.caught ? "fire" : "stale", path, { r: foil ? 0.07 : 0.065, st: 0, speed: 0.2 + flow * 0.9 });
    if (L.swept === "no") path.slice(1, -1).forEach((p) => b.glow(p, [0.16, 0.12, 0.16], 0xc9a27a));
    b.box([4.4, 0.42, -4.14], [0.3, 0.26, 0.14], 0xd9dcd6);
    b.emit("stale", { at: [4.4, 0.38, -4.28], dir: [0, 0.15, -1], len: 1.3, spread: 0.2, n: Math.max(2, Math.round(18 * flow)), st: 0, speed: 0.2 + flow * 0.4, size: 1.1 });
    b.emit("stale", { at: [DRYER[0], DRYER[1], DRYER[2] + 1.2], dir: [0, 0, -1], len: 0.9, spread: 0.3, n: Math.max(2, Math.round(10 * flow)), st: 0, speed: 0.3, size: 0.8, legend: false });
    if (f.lit) {
      b.emit("fire", { at: [DRYER[0], DRYER[1] - 0.2, DRYER[2] - 0.2], dir: [0, 1, 0], len: f.ph === "r" ? 2.2 : 0.7, spread: f.ph === "r" ? 0.9 : 0.25, n: f.ph === "r" ? 60 : f.caught ? 8 : 24, st: 0, speed: 0.9, size: 1.4 });
      b.emit("smoke", { at: [DRYER[0], DRYER[1] + 0.5, DRYER[2]], dir: [-0.4, 1, 0.5], len: 2.4, spread: 0.7, n: f.caught ? 10 : 40, st: 0, speed: 0.4, size: 1.5 });
    }
    b.slab("heater", [DRYER[0], DRYER[1] - 0.44, DRYER[2]], [0.66, 0.86, 0.64], 0xff8a4d, { opacity: 0.2 });
    b.slab("smoke", [0, Y1 - 0.1, 0], [W, 0.001, D], 0x9aa2ac, { opacity: 0, hang: true });

    b.label("Dryer", [DRYER[0], DRYER[1] + 0.55, DRYER[2]], 0, { key: true }); b.label(L.screen === "clog" ? "Lint screen, clogged" : "Lint screen, clean", [DRYER[0], DRYER[1] + 0.4, DRYER[2] + 0.4], 0, { key: true });
    b.label(foil ? "Long foil duct, crushed" : "Short metal duct", [4.5, -0.8, -3.92], 0, { key: true }); b.label("Hood outside", [4.4, 0.6, -4.2], 0, { key: true });
    if (L.swept === "no") b.label("Lint in the duct", path[2], 1); b.label("Out through the wall", [4.4, 0.42, -4.0], 1); b.label("Heater and safety switch", [DRYER[0], DRYER[1] - 0.2, DRYER[2] - 0.2], 2);
  },
  sim: {
    go: "Run the load", levers: DRY_LEVERS, state: defaults(DRY_LEVERS), best: { screen: "clean", duct: "rigid", swept: "yes", who: "near" },
    cam: { at: [4.0, YB + 1.0, -3.2], dist: 9, az: 2.45, el: 0.3 },
    clock: (t) => "Minute " + Math.floor(t) + " of 60",
    gauges: [
      { id: "temp", name: "At the heater", min: 40, max: 290, fmt: (c) => Math.round(c / 5) * 5 + " °C", tone: (c) => (c < 150 ? "ok" : c < 200 ? "warn" : "bad") },
      { id: "flow", name: "Air getting through", max: 100, fmt: (p) => Math.round(p) + "%", tone: (p) => (p > 90 ? "ok" : p > 45 ? "warn" : "bad") },
      { id: "fire", name: "Fire", max: 100, fmt: (s, f) => (!f.lit ? "None" : f.caught ? "Held inside the dryer" : s < 45 ? "Lint burning in the dryer" : s < 99 ? "Out of the dryer" : "The whole room"), tone: (s, f) => (!f.lit ? "ok" : f.caught ? "warn" : "bad") }
    ],
    chart: { id: "temp", name: "Temperature at the heater", min: 40, max: 290, lines: [[165, "Safety switch cuts in"], [225, "Lint can catch"]] },
    run: runDryer,
    paint(f, dyn) {
      dyn("heater", { color: mix(0xffc24d, 0xff3a2a, (f.v.temp - 100) / 150), opacity: 0.12 + Math.min(0.5, Math.max(0, (f.v.temp - 60) / 400)) });
      dyn("smoke", { h: (f.v.fire / 100) * 2.4, opacity: f.v.fire < 12 ? 0 : 0.4 });
    }
  }
};
DRY.sim.cur = runDryer(DRY.sim.state).frames[0];

/* ------------------------------------------------------------------ a pan fire with the family asleep */
const PAN_LEVERS = [
  { id: "react", name: "At the stove", def: "none", opts: [["none", "Nobody is there"], ["lid", "Lid on, burner off"], ["water", "Water thrown on it"]] },
  { id: "alarms", name: "Smoke alarms", def: "one", opts: [["none", "None working"], ["one", "One, in the upstairs hall"], ["all", "Every floor, linked"]] },
  { id: "doors", name: "Bedroom doors", def: "open", opts: [["open", "Open"], ["closed", "Closed"]] }
];
const mmss = (t) => "Minute " + Math.floor(t) + ":" + String(Math.round((t % 1) * 60) % 60).padStart(2, "0");
function runPan(L) {
  const dt = 1 / 30, T = 8, frames = [], events = [], once = tracker(events), off = L.react === "water" ? 1.5 : 0;
  let m = 0, u = 0, bed = 0, woke = null, out = null, trapped = false, alarm = false;
  for (let i = 0; i <= Math.round(T / dt); i++) {
    const t = i * dt, dead = L.react === "lid" && t >= 0.3, q = dead ? 0 : Math.pow(t + off, 2);
    if (i) { m = Math.min(100, m + 3 * q * dt); u = Math.min(100, u + 0.9 * Math.max(0, m - 20) * dt); bed = Math.min(100, bed + (L.doors === "open" ? 0.8 : 0.06) * Math.max(0, u - bed) * dt); }
    if (i === 0) once("start", i, "Oil in a pan on the stove catches fire.", "warn");
    if (L.react === "lid" && t >= 0.3) once("lid", i, "A lid slides over the pan and the burner goes off. With no air, the fire is out.", "ok");
    if (L.react === "water" && t >= 0.1) once("water", i, "Water hits the burning oil and it erupts. Flames reach the cupboards at once.", "bad");
    if (!dead && q >= 2.2) once("cup", i, "The cupboards above the stove are burning.", "bad");
    if (m >= 20) once("layer", i, "Smoke has filled the top of the main floor and is pouring up the stairs.", "bad");
    const hears = (L.alarms === "all" && m >= 5) || (L.alarms === "one" && u >= 8);
    if (hears && !alarm) { alarm = true; once("alarm", i, L.alarms === "all" ? "The kitchen alarm senses smoke and every alarm in the house sounds." : "Smoke reaches the alarm in the upstairs hall and it sounds.", "warn"); }
    if (woke == null && !dead && (alarm || bed >= 25)) { woke = t; once("woke", i, alarm ? "Everyone wakes up." : "Coughing wakes someone up. The bedrooms are already smoky.", alarm ? "info" : "bad"); }
    if (woke != null && out == null && !trapped && t >= woke + 1.5) {
      if (m < 70 && u < 70) { out = t; once("out", i, "Everyone is down the stairs, out the front door and at the meeting spot.", "ok"); }
      else { trapped = true; once("trap", i, "The stairs are full of smoke and too hot to use. Nobody can get down.", "bad"); if (L.doors === "closed") once("shut", i, "They shut the bedroom door, block the gap under it and go to the window.", "info"); }
    }
    if (m >= 99) once("flash", i, "The whole main floor is burning.", "bad");
    frames.push({ t, v: { hall: u, main: m, bed }, fire: dead ? 0 : q, alarm, awake: woke != null, out: out != null, trapped, dead,
      ph: (dead ? "x" : q < 2.2 ? "a" : q < 12 ? "b" : "c") + (alarm ? "a" : "q") + (out != null ? "o" : trapped ? "t" : woke != null ? "w" : "s") });
  }
  const end = frames[frames.length - 1];
  const tip = L.react === "water" ? "Never put water on burning oil. Slide a lid over the pan, turn off the burner and leave it alone."
    : L.react === "lid" ? "" : L.alarms !== "all" ? "Linked alarms on every floor sound together the moment the first one senses smoke. In this run that is worth nearly two minutes."
      : L.doors === "open" ? "Sleeping with bedroom doors closed keeps smoke out of the room for precious minutes if the stairs are ever cut off." : "";
  const res = L.react === "lid" ? { tone: "ok", title: "Out in seconds", text: "A lid and a switched-off burner ended it before it left the pan. Leave the lid on until the pan is cold." }
    : end.out ? { tone: "ok", title: "Everyone is out, about " + Math.round(frames.find((f) => f.out).t * 2) / 2 + " minutes in", text: "The kitchen is lost and the house is badly damaged, but the alarm sounded while the stairs could still be used. Nobody goes back in." }
      : end.trapped && L.doors === "closed" ? { tone: "warn", title: "Trapped upstairs behind a closed door", text: "The way down was gone by the time everyone was awake. The closed door is holding the smoke back for now while they wait at the window for firefighters." }
        : end.trapped ? { tone: "bad", title: "Trapped upstairs in the smoke", text: "By the time everyone was awake, the stairs could not be used, and the open bedroom doors let the smoke straight in." }
          : { tone: "bad", title: "Still asleep", text: "Nothing has woken anyone. Smoke, not flame, is what kills in most house fires, and it does not wake people up." };
  return { frames, events, out: { ...res, tip } };
}
const STOVE = [3.2, Y1 + 0.45, -3.6], STAIR = [0.8, Y1 + 0.3, 1.6], HALL_ALARM = [0.8, Y3 - 0.12, 0.4], BEDS = [[-3.3, 2.2], [3.3, 2.2], [-3.3, -2.2]];
const PAN = {
  id: "pan-fire", name: "A pan fire, family asleep", shell: 0.7, frame: 0.15,
  blurb: "It is late. A pan of oil has been left on a hot burner and the family is asleep upstairs. You have eight minutes. Choose what happens at the stove, the alarms and the bedroom doors, then run it.",
  facts: [["How fast", "A kitchen fire can fill a floor with smoke in a few minutes"], ["What kills", "Smoke, long before flame"], ["Watch", "The smoke in the upstairs hall, which is the way out"]],
  steps: [
    { t: "A fire needs air", d: "Burning oil goes out when it cannot get air. A lid or a baking sheet slid over the pan does that. Water does the opposite: it sinks under the oil, turns to steam and throws burning oil across the kitchen.", at: STOVE, dist: 7, az: 2.7, el: 0.3 },
    { t: "Smoke goes up, then spreads", d: "Hot smoke rises to the ceiling, spreads across it and thickens downward. An open stairway is a chimney. It carries smoke to the upstairs hall well before any flame gets there.", at: STAIR, dist: 12, az: 0.6, el: 0.3 },
    { t: "Minutes are bought two ways", d: "An alarm near the fire sounds sooner than one near the bedrooms. If they are linked, the first one to sense smoke sets off all of them. A closed bedroom door keeps most of the smoke out of the room.", at: [0.8, Y2 + 1.2, 0.4], dist: 11, az: 0.5, el: 0.35 }
  ],
  watch: ["Cooking left alone, even for a minute", "No lid within reach of the stove", "Smoke alarms that are missing, silent or more than ten years old", "No agreed way out and no meeting spot outside", "Bedroom doors left open at night"],
  build(b) {
    const f = PAN.sim.cur, L = PAN.sim.state, stage = f.ph[0];
    b.box(STOVE, [0.76, 0.9, 0.62], 0x39424d); b.box([STOVE[0], STOVE[1] + 0.5, STOVE[2]], [0.3, 0.06, 0.3], 0x8a929c);
    b.box([STOVE[0], Y1 + 1.9, STOVE[2] - 0.1], [2.4, 0.7, 0.4], 0x5a4a3a);
    if (stage !== "x") {
      const big = stage === "c", mid = stage === "b";
      b.emit("fire", { at: [STOVE[0], STOVE[1] + 0.55, STOVE[2]], dir: [0, 1, 0.1], len: big ? 2.2 : mid ? 1.5 : 0.7, spread: big ? 1.2 : mid ? 0.5 : 0.15, n: big ? 70 : mid ? 40 : 16, st: 0, speed: 1.0, size: 1.5 });
      b.emit("smoke", { at: [STOVE[0], Y1 + 1.6, STOVE[2]], dir: [-0.6, 0.5, 0.8], len: 4.5, spread: 0.8, n: big ? 70 : mid ? 40 : 16, st: 0, speed: 0.45, size: 1.6 });
      if (f.v.main >= 20) b.emit("smoke", { at: [STAIR[0], Y1 + 1.6, STAIR[2]], dir: [0, 1, -0.2], len: 3.6, spread: 0.4, n: 44, st: 0, speed: 0.5, size: 1.5 });
    } else b.box([STOVE[0], STOVE[1] + 0.56, STOVE[2]], [0.34, 0.03, 0.34], 0xd9dcd6);
    const sounding = f.alarm, mk = (p) => { if (sounding) b.glow(p, [0.3, 0.1, 0.3], 0xff5a4d); else b.cyl(p, 0.13, 0.06, 0xd9dcd6, { seg: 14 }); };
    if (L.alarms !== "none") mk(HALL_ALARM);
    if (L.alarms === "all") { mk([1.6, Y2 - 0.12, -1.6]); mk([0.8, Y1 - 0.12, 0.4]); }
    BEDS.forEach(([x, z]) => { b.box([x, Y2 + 0.25, z], [1.4, 0.3, 1.9], 0x39424d); if (!f.awake) b.box([x, Y2 + 0.5, z + 0.1], [0.5, 0.2, 1.3], 0x8a929c); });
    // bedroom walls along the hall, with doors that are open or shut
    [-1.5, 1.5].forEach((x) => { b.box([x, Y2 + 1.35, -2.6], [0.06, 2.7, 2.6], 0x4a525d); b.box([x, Y2 + 1.35, 3.0], [0.06, 2.7, 1.8], 0x4a525d); b.box(L.doors === "closed" ? [x, Y2 + 1.0, 1.0] : [x + (x < 0 ? -0.45 : 0.45), Y2 + 1.0, 0.55], L.doors === "closed" ? [0.05, 2.0, 0.9] : [0.9, 2.0, 0.05], L.doors === "closed" ? 0x5fe07a : 0x8a7078); });
    if (f.out) b.glow([1.5, 0.15, Z1 + 3.2], [0.9, 0.3, 0.4], 0x5fe07a);
    b.slab("main", [0, Y2 - 0.1, 0], [W, 0.001, D], 0x8f979f, { opacity: 0, hang: true });
    b.slab("hall", [0, Y3 - 0.1, 0.2], [2.9, 0.001, D], 0x8f979f, { opacity: 0, hang: true });
    [-3.25, 3.25].forEach((x, k) => b.slab("bed" + k, [x, Y3 - 0.1, 0], [3.4, 0.001, D], 0x8f979f, { opacity: 0, hang: true }));

    b.label(stage === "x" ? "Lid on, fire out" : "Pan fire", [STOVE[0], STOVE[1] + 0.7, STOVE[2]], 0, { key: true }); b.label("Stairs: the way out", [STAIR[0], Y1 + 1.2, STAIR[2]], 0, { key: true });
    b.label(f.out ? "Beds empty" : f.awake ? "Awake" : "Asleep", [-3.3, Y2 + 0.6, 2.2], 0, { key: true }); b.label(L.doors === "closed" ? "Bedroom door, closed" : "Bedroom door, open", [1.6, Y2 + 1.6, 0.9], 0, { key: true });
    if (L.alarms !== "none") b.label(sounding ? "Alarm sounding" : "Smoke alarm", HALL_ALARM, 0, { key: true });
    if (f.out) b.label("Meeting spot", [1.5, 0.4, Z1 + 3.2], 0, { key: true });
    b.label("Cupboards", [STOVE[0], Y1 + 2.2, STOVE[2]], 0); b.label("Smoke rides the ceiling", [0, Y2 - 0.3, -1], 1); b.label("Upstairs hall", [0.2, Y2 + 0.4, 0.2], 2);
  },
  sim: {
    hazards: ["house-fire"], go: "Run it", levers: PAN_LEVERS, state: defaults(PAN_LEVERS), best: { react: "lid", alarms: "all", doors: "closed" },
    cam: { at: [0.5, Y2, 0], dist: 20, az: 2.3, el: 0.3 },
    clock: mmss,
    gauges: [["hall", "Upstairs hall"], ["main", "Main floor"], ["bed", "Bedrooms"]].map(([id, name]) => ({ id, name, max: 100, fmt: (p) => (p < 3 ? "Clear" : p < 99.5 ? Math.round(p) + "% smoke" : "Full of smoke"), tone: (p) => (p < 15 ? "ok" : p < 50 ? "warn" : "bad") })),
    chart: { id: "hall", name: "Smoke in the upstairs hall", min: 0, max: 100, lines: [[70, "Stairs cannot be used"]] },
    run: runPan,
    paint(f, dyn) {
      const lay = (p) => ({ h: (p / 100) * 2.6, opacity: p < 3 ? 0 : 0.2 + (p / 100) * 0.3 });
      dyn("main", lay(f.v.main)); dyn("hall", lay(f.v.hall)); dyn("bed0", lay(f.v.bed)); dyn("bed1", lay(f.v.bed));
    }
  }
};
PAN.sim.cur = runPan(PAN.sim.state).frames[0];

WHATIF.variants.push(ICE, DRY, PAN);
