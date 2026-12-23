// Four more simulations for "What if?": a water line that lets go upstairs, a gas leak at night, a heater on a thin
// cord, and two years with radon. Same shape as whatif.js. The numbers are round and illustrative.
import { AT, YB, Y1, Y2, Y3, Z1, roofY, waterLines, gasLine, panel, fromPanel, cabinet } from "./common.js";
import { WHATIF } from "./whatif.js";
import { defaults, num, hour12, mix, W, D, tracker } from "./sim-kit.js";

/* ------------------------------------------------------------------ a water line lets go upstairs */
const LINE_LEVERS = [
  { id: "who", name: "Who is home", def: "work", opts: [["work", "Everyone out until 5:30"], ["home", "Someone is home"], ["off", "All out, main valve closed"]] },
  { id: "guard", name: "Leak protection", def: "none", opts: [["none", "None"], ["beep", "Alarm that beeps"], ["auto", "Automatic shut-off"]] },
  { id: "valve", name: "The main shut-off", def: "lost", opts: [["lost", "Nobody knows where it is"], ["known", "Labelled, and it turns"]] }
];
const LPM = 12, BURST = 1;
function runLine(L) {
  const dt = 0.05, T = 10, frames = [], events = [], once = tracker(events);
  const off = L.who === "off", auto = L.guard === "auto" && !off, find = L.valve === "lost" ? 20 / 60 : 1 / 60;
  const notice = off ? null : L.who === "work" ? 9.5 : BURST + (L.guard === "beep" ? 2 : 10) / 60;
  const shut = off ? BURST : auto ? BURST + 3 / 60 : notice + find;
  for (let i = 0; i <= Math.round(T / dt); i++) {
    const t = i * dt, on = t >= BURST, total = !on ? 0 : off ? 8 : (Math.min(t, shut) - BURST) * 60 * LPM, base = Math.max(0, total - 60) * 0.4 / 770, running = on && !off && t < shut;
    if (on) once("burst", i, "The thin line that feeds the upstairs toilet splits.", off ? "warn" : "bad");
    if (on && off) once("off", i, "The main valve is closed, so only the water left in the pipes drips out.", "ok");
    if (on && auto && t >= shut) once("auto", i, "The shut-off senses water that will not stop running and closes the main valve.", "ok");
    if (on && L.guard === "beep" && !off) once("beep", i, L.who === "work" ? "The leak alarm beeps. Nobody is there to hear it." : "The leak alarm beeps beside the toilet.", L.who === "work" ? "warn" : "info");
    if (total >= 60) once("floor", i, "Water has crossed the bathroom floor and is running down through the ceiling below.", "bad");
    if (total >= 300) once("sag", i, "The kitchen ceiling is stained and starting to sag.", "bad");
    if (total >= 900) once("fall", i, "Part of the kitchen ceiling comes down. Water spreads across the main floor.", "bad");
    if (base >= 0.5) once("base", i, "Water is running down the stairs and through the floor into the basement.", "bad");
    if (!auto && !off && t >= notice) once("see", i, L.who === "work" ? "The family comes home and hears water running." : "Someone finds the water.", "info");
    if (!auto && !off && t >= shut) once("shut", i, L.valve === "lost" ? "After about 20 minutes of searching, the main valve is found and closed." : "The main valve is closed within a minute.", "ok");
    frames.push({ t, v: { total, ceil: Math.min(100, total / 9), base }, running, ph: (!on ? "n" : running ? "r" : "s") + (total >= 60 ? "w" : "d") + (total >= 900 ? "f" : "k") + (base >= 0.5 ? "b" : "o") });
  }
  const end = frames[frames.length - 1].v.total;
  const tip = L.who === "work" && L.guard !== "auto" ? "Close the main valve when you leave for more than a day. For every other day, an automatic shut-off does it for you."
    : !off && L.guard === "none" ? "A simple alarm on the floor beside a toilet, washing machine or water heater costs little and speaks up early."
      : !off && !auto && L.valve === "lost" ? "Find the main valve today, put a tag on it and turn it once to be sure it moves." : "";
  const out = end < 60 ? { tone: "ok", title: "A mop and a new supply line", text: "About " + num(end) + " litres got out, and it stayed on the bathroom floor. Replace the line, dry the floor and check the ceiling below." }
    : end < 900 ? { tone: "warn", title: num(end) + " litres through the ceiling", text: "The kitchen ceiling and the bathroom floor need to be opened and dried within a day or two, before mould can start." }
      : { tone: "bad", title: num(end) + " litres on three floors", text: "The line ran for hours. Ceilings, floors, insulation and wiring on every level need to be dried or replaced, and the family may have to move out while it is done." };
  return { frames, events, out: { ...out, tip } };
}
const TOILET = [2.88, Y2 + 0.4, -3.5], MAIN = [-0.8, -1.9, 3.6];
const LINE = {
  id: "burst-line", name: "A water line lets go upstairs", shell: 0.7, frame: 0.18,
  blurb: "An ordinary weekday. At nine in the morning, the thin line behind an upstairs toilet splits. Set up the day, then run it and follow the water down.",
  facts: [["The part", "A flexible line about as thick as a finger"], ["How fast", "About 12 litres a minute, until someone stops it"], ["Watch", "How long the water runs, not how big the hole is"]],
  steps: [
    { t: "A small line under full pressure", d: "The water in your pipes pushes all day and all night, even when no tap is open. The flexible lines behind toilets, sinks and washing machines hold that push back. They wear out, and when one splits the water does not stop.", at: TOILET, dist: 7, az: 2.7, el: 0.3 },
    { t: "Water takes the stairs down", d: "It runs under the flooring, finds holes made for pipes and lights, and soaks the ceiling below. Drywall holds water until it is too heavy, then it falls.", at: [2.6, Y2 - 0.2, -2.6], dist: 9, az: 2.6, el: 0.15 },
    { t: "One valve stops all of it", d: "Every litre passes through the main shut-off first, usually where the pipe enters the basement. Closing it stops any leak in the house. An automatic valve sits in the same spot and closes on its own.", at: MAIN, dist: 7, az: 0.5, el: 0.3 }
  ],
  watch: ["Supply lines that are stiff, bulging or rusty at the ends", "Plastic nuts on toilet lines, which can crack", "A main valve that is stuck or hidden behind boxes", "A new stain on the ceiling below a bathroom", "The sound of water running when no tap is open"],
  build(b) {
    const f = LINE.sim.cur, L = LINE.sim.state, closed = L.who === "off" || (f.ph[0] === "s");
    waterLines(b, { cold: 0, hot: null, toTank: false });
    b.box(MAIN, [0.22, 0.22, 0.22], closed ? 0x5fe07a : 0xc93a2a);
    if (L.guard === "auto") b.glow([-0.8, -1.25, 3.6], [0.3, 0.22, 0.26], 0x5fe07a);
    b.box(TOILET, [0.42, 0.44, 0.6], 0xd9dcd6); b.box([2.88, Y2 + 0.75, -3.78], [0.44, 0.4, 0.2], 0xd9dcd6);
    if (L.guard === "beep") b.glow([3.4, Y2 + 0.08, -3.4], [0.2, 0.08, 0.2], f.running ? 0xff5a4d : 0x5fe07a);
    if (f.running) b.emit("cold", { at: [2.7, Y2 + 0.35, -3.72], dir: [-0.5, -0.1, 1], len: 1.6, spread: 0.4, n: 46, st: 0, speed: 1.1, size: 1.0, legend: false });
    if (f.running && f.ph[1] === "w") {
      b.emit("cold", { at: [2.6, Y2 - 0.1, -2.7], dir: [0, -1, 0], len: 2.6, spread: 0.05, n: 60, st: 0, speed: 0.8, size: 0.9, area: [2.6, 0, 1.8], legend: false });
      if (f.ph[3] === "b") b.emit("cold", { at: [1.4, Y1 - 0.1, -1.2], dir: [0, -1, 0], len: 2.6, spread: 0.05, n: 50, st: 0, speed: 0.8, size: 0.9, area: [3.6, 0, 3], legend: false });
    }
    if (f.ph[2] === "f") [[2.0, -2.2, 0.5], [2.9, -2.8, -0.4], [2.4, -1.7, 0.2]].forEach(([x, z, r]) => b.box([x, Y1 + 0.06, z + r * 0.2], [0.8, 0.07, 0.6], 0xb9b2a4));
    b.slab("up", [3.0, Y2 + 0.02, -2.6], [3.6, 0.001, 2.5], 0x3fa9ff, { opacity: 0 });
    b.slab("ceil", [2.6, Y2 - 0.06, -2.6], [3.2, 0.001, 2.4], 0x8a6a3a, { opacity: 0, hang: true });
    b.slab("main", [0, Y1 + 0.02, 0], [W, 0.001, D], 0x3fa9ff, { opacity: 0 });
    b.slab("base", [0, YB + 0.02, 0], [W, 0.001, D], 0x3fa9ff, { opacity: 0 });

    b.label(f.ph[0] === "n" ? "Toilet supply line" : "Split supply line", [2.7, Y2 + 0.35, -3.72], 0, { key: true }); b.label(closed ? "Main valve, closed" : "Main valve, open", MAIN, 0, { key: true });
    b.label("Kitchen ceiling", [2.6, Y2 - 0.12, -2.0], 0, { key: true }); if (L.guard !== "none") b.label(L.guard === "auto" ? "Automatic shut-off" : "Leak alarm", L.guard === "auto" ? [-0.8, -1.15, 3.6] : [3.4, Y2 + 0.15, -3.4], 0, { key: true });
    b.label("Through the ceiling", [2.6, Y2 - 0.2, -2.6], 1); b.label("Down to the basement", [1.4, Y1 - 0.2, -1.2], 1); b.label("Main shut-off", MAIN, 2); b.label("Water meter", [-0.8, -1.5, 3.6], 2);
  },
  sim: {
    hazards: ["leaks"], go: "Run the day", levers: LINE_LEVERS, state: defaults(LINE_LEVERS), best: { who: "off", guard: "auto", valve: "known" },
    cam: { at: [1.2, 1.4, -1], dist: 20, az: 2.45, el: 0.26 },
    clock: (t) => hour12(8 + t),
    gauges: [
      { id: "total", name: "Water out", max: 7000, fmt: (l) => (l < 1 ? "None" : num(l) + " L"), tone: (l) => (l < 60 ? "ok" : l < 900 ? "warn" : "bad") },
      { id: "ceil", name: "Kitchen ceiling", max: 100, fmt: (p) => (p < 7 ? "Dry" : p < 34 ? "Stained" : p < 100 ? "Sagging" : "Coming down"), tone: (p) => (p < 7 ? "ok" : p < 34 ? "warn" : "bad") },
      { id: "base", name: "Basement floor", max: 4, fmt: (c) => (c < 0.05 ? "Dry" : c < 1 ? "Wet" : c.toFixed(1) + " cm deep"), tone: (c) => (c < 0.05 ? "ok" : c < 0.5 ? "warn" : "bad") }
    ],
    chart: { id: "total", name: "Water out of the pipe", min: 0, max: 7000, lines: [[900, "Ceiling comes down"]] },
    run: runLine,
    paint(f, dyn) {
      const l = f.v.total;
      dyn("up", { h: Math.min(0.06, l / 3000 + 0.01), opacity: l < 1 ? 0 : 0.5 });
      dyn("ceil", { h: 0.04 + Math.min(0.3, l / 3000), opacity: l < 60 ? 0 : 0.3 + Math.min(0.4, l / 2000) });
      dyn("main", { h: Math.min(0.08, l / 40000 + 0.01), opacity: l < 900 ? 0 : 0.38 });
      dyn("base", { h: 0.01 + f.v.base * 0.06, opacity: f.v.base < 0.05 ? 0 : 0.45 });
    }
  }
};
LINE.sim.cur = runLine(LINE.sim.state).frames[0];

/* ------------------------------------------------------------------ a gas leak at night */
const GAS_LEVERS = [
  { id: "size", name: "The leak", def: "steady", opts: [["slow", "A slow seep"], ["steady", "A steady leak"]] },
  { id: "alarm", name: "Gas alarm near the bedrooms and stove", def: "none", opts: [["none", "None"], ["yes", "Plugged in"]] },
  { id: "act", name: "First thing they do", def: "light", opts: [["light", "Turn on a light to look"], ["windows", "Open windows, look for it"], ["leave", "Get everyone out, then call"]] }
];
const RISE = 45; // the minute the furnace next starts on its own
function runGas(L) {
  const dt = 0.25, T = 75, frames = [], events = [], once = tracker(events), rate = L.size === "steady" ? 0.16 : 0.06;
  const notice = L.alarm === "yes" ? Math.ceil(1 / rate) : 40, awake = notice + 1;
  const outAt = L.act === "leave" ? awake + 2 : L.act === "light" ? awake + 6 : awake + 12, shut = outAt + 20;
  let g = 0, blast = null, hurt = false;
  for (let i = 0; i <= Math.round(T / dt); i++) {
    const t = i * dt, open = L.act === "windows" && t >= awake + 1;
    if (i && blast == null) g = Math.max(0, g + ((t < shut ? rate : 0) - g * (open ? 0.12 : t >= shut ? 0.06 : 0)) * dt);
    const out = t >= outAt && !hurt;
    if (i === 1) once("start", i, "A worn fitting behind the stove starts to leak.", "warn");
    if (g >= 1) once("smell", i, L.alarm === "yes" ? "The gas alarm sounds, well before the gas can burn." : "The rotten egg smell is strong enough to notice. Everyone is asleep, and a smell does not wake people.", L.alarm === "yes" ? "ok" : "warn");
    if (g >= 5 && blast == null) once("band", i, "There is now enough gas in the air to explode. It only needs a spark.", "bad");
    if (t >= notice && blast == null) once("wake", i, L.alarm === "yes" ? "Everyone is awake." : "Someone gets up for a glass of water and smells it.", "info");
    if (t >= awake && blast == null) {
      if (L.act === "light") { once("light", i, g >= 5 ? "They reach for the light switch. A switch makes a tiny spark." : "They turn on a light. The switch sparks, but there is not enough gas to catch this time.", g >= 5 ? "bad" : "warn"); if (g >= 5 && !out) { blast = t; hurt = true; } }
      if (L.act === "windows") once("open", i, "They open windows and start looking for the leak. The gas thins out, but everyone is still in the house with it.", "warn");
      if (L.act === "leave") once("go", i, "They touch nothing, wake everyone and walk out, leaving the door open.", "ok");
    }
    if (blast == null && t >= RISE && t < RISE + dt && g >= 5) { blast = t; hurt = !out; }
    if (blast != null) once("blast", i, hurt ? "The gas explodes with people inside." : "The furnace starts on its own and the gas explodes. Everyone is outside, across the street.", "bad");
    if (blast == null && t >= outAt) once("call", i, "Everyone is outside. They call the gas emergency line from down the street.", "ok");
    if (blast == null && t >= shut) once("meter", i, "The gas is shut off at the meter outside. A worker checks the air before anyone goes back in.", "ok");
    if (blast != null) g = Math.max(0, g - 2 * dt);
    const state = hurt && blast != null ? 3 : t >= outAt ? 2 : t >= notice ? 1 : 0;
    frames.push({ t, v: { gas: g, who: state, valve: t < shut ? 1 : 0 }, blast: blast != null, ph: (blast != null ? "x" : g < 0.4 ? "a" : g < 5 ? "b" : "c") + state + (t < shut ? "o" : "s") + (open && blast == null ? "w" : "n") });
  }
  const top = Math.max(...frames.map((f) => f.v.gas));
  const tip = L.act !== "leave" ? "Touch no switches, plugs or phones indoors. Walk everyone out first, then call from well away from the house."
    : L.alarm === "none" ? "A plug-in gas alarm wakes people long before there is enough gas to explode. A nose does not work while you sleep." : "";
  const out = hurt ? { tone: "bad", title: "An explosion with the family inside", text: "The gas had been building for most of an hour. By then any spark could set it off: a light switch, a doorbell, a furnace." }
    : blast != null ? { tone: "warn", title: "The house is lost, and everyone is alive", text: "Leaving first and touching nothing saved them. Nobody could have known how much gas was in the air." }
      : L.act === "leave" ? { tone: "ok", title: "Everyone out, gas shut off", text: "The gas never had a spark and never had anyone near it. A gas worker fixes the fitting and the family is back in by morning." }
        : { tone: "warn", title: "They were lucky", text: "The gas reached about " + top.toFixed(1) + "% of the air and nothing set it off. They stayed inside with it for longer than they needed to, and they had no way to know how close it was." };
  return { frames, events, out: { ...out, tip } };
}
const RANGE = [3.2, Y1 + 0.45, -3.6];
const GAS = {
  id: "gas-leak", name: "A gas leak at night", shell: 0.7, frame: 0.15,
  blurb: "Everyone is asleep. Behind the kitchen stove, an old fitting starts to leak. Choose what happens next, then run it and watch how much gas is in the air.",
  facts: [["When it can explode", "Between about 5% and 15% gas in the air"], ["What sets it off", "Any spark, even a light switch"], ["Watch", "The amount of gas, and what people do first"]],
  steps: [
    { t: "Where a leak starts", d: "Gas pipes rarely fail in the middle. Leaks start at joints, old flexible connectors and worn valves, often behind a stove or dryer that has been moved.", at: RANGE, dist: 7, az: 2.7, el: 0.3 },
    { t: "Gas gathers at the ceiling", d: "Natural gas is lighter than air, so it rises and spreads along the ceiling, then up the stairs. The rotten egg smell is added on purpose. Some people cannot smell it, and nobody smells it asleep.", at: [0.6, Y2 - 0.4, -0.6], dist: 13, az: 2.4, el: 0.25 },
    { t: "Out first, then call", d: "Leave the lights, the windows and the leak alone. Walk everyone out and call the gas emergency line from down the street. The gas can be shut off at the meter outside by someone trained to do it.", at: AT.gasmeter, dist: 8, az: -2.4, el: 0.25 }
  ],
  watch: ["A smell of rotten eggs, even a faint one", "A hiss near a gas pipe or appliance", "An old, stiff or kinked connector behind the stove", "Dead grass in a line over a buried gas pipe", "A gas alarm that is unplugged or out of date"],
  build(b) {
    const f = GAS.sim.cur, L = GAS.sim.state, on = f.v.valve === 1, out = f.ph[1] === "2";
    cabinet(b, { type: "gas", st: { fire: false } });
    if (on) gasLine(b, 0, { all: true, street: true }); else { b.box([-5.3, 0.6, -3.7], [0.3, 0.36, 0.34], 0x5fe07a); }
    b.box(RANGE, [0.76, 0.9, 0.62], 0x39424d);
    if (!f.blast && on) b.emit("gas", { at: [3.2, Y1 + 0.6, -3.7], dir: [-0.2, 1, 0.3], len: 2.2, spread: 0.3, n: L.size === "steady" ? 46 : 18, st: 0, speed: 0.5, size: 1.1 });
    if (!f.blast && f.v.gas >= 0.4) b.emit("gas", { at: [0, Y2 - 0.35, 0], dir: [-1, 0, 0.3], len: 2.5, spread: 0.6, n: f.ph[0] === "c" ? 90 : 40, st: 0, speed: 0.12, size: 1.2, area: [8, 0.3, 6] });
    if (L.alarm === "yes") { const s = f.v.gas >= 1 && !f.blast, p = [1.9, Y2 - 0.35, -3.88]; if (s) b.glow(p, [0.3, 0.3, 0.12], 0xff5a4d); else b.box(p, [0.2, 0.2, 0.08], 0xd9dcd6); }
    [[-3.3, 2.2], [3.3, 2.2]].forEach(([x, z]) => { b.box([x, Y2 + 0.25, z], [1.4, 0.3, 1.9], 0x39424d); if (f.ph[1] === "0") b.box([x, Y2 + 0.5, z + 0.1], [0.5, 0.2, 1.3], 0x8a929c); });
    if (f.ph[3] === "w") { [-2.8, 0.6].forEach((x) => b.emit("fresh", { at: [x, Y1 + 1.5, Z1 + 1.0], dir: [0, 0, -1], len: 3, spread: 0.2, n: 16, st: 0, speed: 0.5, size: 1.0 })); }
    if (f.blast) { b.emit("fire", { at: [0.5, Y1 + 1.2, -1], dir: [0, 1, 0], len: 4.5, spread: 1.6, n: 110, st: 0, speed: 1.1, size: 1.7, area: [6, 1, 4] }); b.emit("smoke", { at: [0, Y2 + 1, 0], dir: [0, 1, 0], len: 5, spread: 1.0, n: 60, st: 0, speed: 0.5, size: 1.8, area: [6, 1, 4] }); }
    if (out) b.glow([1.5, 0.15, Z1 + 4.2], [0.9, 0.3, 0.4], 0x5fe07a);
    b.slab("gas", [0, Y2 - 0.1, 0], [W, 0.001, D], 0xffd84d, { opacity: 0, hang: true });

    b.label("Leaking fitting", [3.2, Y1 + 0.6, -3.7], 0, { key: true }); b.label(on ? "Gas meter" : "Gas shut off here", [-5.3, 0.95, -3.7], 0, { key: true });
    b.label(out ? "Everyone outside" : f.ph[1] === "0" ? "Asleep" : f.ph[1] === "3" ? "People inside" : "Awake", out ? [1.5, 0.5, Z1 + 4.2] : [-3.3, Y2 + 0.6, 2.2], 0, { key: true });
    if (L.alarm === "yes") b.label("Gas alarm", [1.9, Y2 - 0.35, -3.8], 0, { key: true });
    b.label("Stove connector", [3.2, Y1 + 0.3, -3.7], 0); b.label("Gas rides the ceiling", [0, Y2 - 0.3, -1], 1); b.label("Meter and its valve", [-5.3, 0.9, -3.7], 2);
  },
  sim: {
    hazards: ["gas-leak"], go: "Run the night", levers: GAS_LEVERS, state: defaults(GAS_LEVERS), best: { size: "slow", alarm: "yes", act: "leave" },
    cam: { at: [0.3, Y1 + 1, 0], dist: 21, az: 2.4, el: 0.28 },
    clock: (t) => "Minute " + Math.floor(t) + " of 75",
    gauges: [
      { id: "gas", name: "Gas in the air", max: 8, fmt: (g, f) => (f.blast ? "Exploded" : g < 0.1 ? "None" : g.toFixed(1) + "%"), tone: (g, f) => (f.blast ? "bad" : g < 1 ? "ok" : g < 5 ? "warn" : "bad") },
      { id: "who", name: "The family", max: 3, fmt: (w) => ["Asleep", "Awake, inside", "Outside, safe", "Caught inside"][w], tone: (w) => ["warn", "warn", "ok", "bad"][w] },
      { id: "valve", name: "Gas at the meter", max: 1, fmt: (o) => (o ? "On" : "Shut off"), tone: (o) => (o ? "warn" : "ok") }
    ],
    chart: { id: "gas", name: "Gas in the air", min: 0, max: 8, lines: [[1, "Alarm sounds, smell is clear"], [5, "Can explode"]] },
    run: runGas,
    paint(f, dyn) { dyn("gas", { h: Math.min(2.7, 0.2 + f.v.gas * 0.45), color: mix(0xffd84d, 0xff5a3a, f.v.gas / 6), opacity: f.blast || f.v.gas < 0.2 ? 0 : 0.08 + Math.min(0.3, f.v.gas * 0.045) }); }
  }
};
GAS.sim.cur = runGas(GAS.sim.state).frames[0];

/* ------------------------------------------------------------------ a heater on a thin cord */
const CORD_LEVERS = [
  { id: "cord", name: "The heater is plugged into", def: "thin", opts: [["thin", "A thin cord under the rug"], ["wall", "The wall, no cord"]] },
  { id: "extra", name: "On the same outlet", def: "yes", opts: [["yes", "A hair dryer too"], ["no", "Nothing else"]] },
  { id: "breaker", name: "The breaker", def: "big", opts: [["big", "Swapped for a bigger one"], ["right", "The right size"]] },
  { id: "near", name: "Blankets and curtains", def: "clear", opts: [["touch", "Touching the heater"], ["clear", "A metre away"]] }
];
function runCord(L) {
  const dt = 0.5, T = 90, frames = [], events = [], once = tracker(events), amps = 12.5 + (L.extra === "yes" ? 7.5 : 0), trips = L.breaker === "right" && amps > 15;
  const top = 20 + amps * amps * (L.cord === "thin" ? 0.75 : 0.1);
  let temp = 20, lit = null, off = false, fire = 0;
  for (let i = 0; i <= Math.round(T / dt); i++) {
    const t = i * dt;
    if (trips && t >= 4 && !off) { off = true; once("trip", i, "The breaker trips. It is built to switch off before the wire gets too hot.", "ok"); }
    if (i) temp += ((off ? 20 : top) - temp) * (1 - Math.exp(-dt / 30));
    if (i === 0) once("on", i, "The heater goes on in a cold bedroom.", "info");
    if (t >= 1 && amps > 15) once("over", i, "The outlet is now asked for 20 amps. The wire in the wall is meant for 15.", "warn");
    if (temp >= 70) once("soft", i, L.cord === "thin" ? "The cord under the rug is hot enough to soften its plastic cover. The rug holds the heat in." : "The plug is hot to the touch.", "bad");
    if (temp >= 130) once("scorch", i, "The rug is turning brown over the cord. There is a smell of hot plastic.", "bad");
    if (L.near === "touch" && !off && t >= 25 && lit == null) { lit = t; once("cloth", i, "The blanket against the heater chars, then catches fire.", "bad"); }
    if (temp >= 200 && lit == null) { lit = t; once("rug", i, "The rug catches fire along the cord.", "bad"); }
    if (lit != null) { fire = Math.min(100, Math.pow((t - lit) / 10, 2) * 100); if (fire >= 30) once("room", i, "The bed and curtains are burning. Smoke pours into the hall.", "bad"); if (fire >= 99) once("all", i, "The whole room is on fire.", "bad"); }
    frames.push({ t, v: { amps: off ? 0 : amps, temp, fire }, off, lit: lit != null, ph: (off ? "o" : "h") + (lit == null ? "n" : fire < 30 ? "s" : "r") + (temp >= 130 ? "b" : "c") });
  }
  const peak = Math.max(...frames.map((f) => f.v.temp));
  const tip = L.near === "touch" ? "Keep anything that can burn at least a metre from the heater, and switch it off when you leave the room or go to sleep."
    : L.cord === "thin" ? "Plug a heater straight into the wall. Cords and power bars are too thin for it, and a rug traps their heat."
      : L.breaker === "big" ? "Have an electrician put back the right breaker. A bigger one lets the wire in the wall overheat without switching off."
        : L.extra === "yes" ? "Give a heater its own outlet and its own circuit. If the breaker trips, something is asking for too much." : "";
  const out = lit != null ? { tone: "bad", title: "A bedroom fire", text: L.near === "touch" ? "The heater did what heaters do, against something that burns. Close the door behind you, get everyone out and call for help." : "The cord was the weak link, and nothing switched it off. Close the door behind you, get everyone out and call for help." }
    : off ? { tone: "warn", title: "The breaker did its job", text: "The room went dark and nothing burned. A breaker that trips is a warning. Unplug something before you turn it back on." }
      : peak >= 70 ? { tone: "warn", title: "A scorched cord and a near miss", text: "The cord reached about " + Math.round(peak / 10) * 10 + " °C under the rug. It has not caught fire tonight, but its cover is damaged and must not be used again." }
        : L.breaker === "big" ? { tone: "warn", title: "Warm tonight, and unprotected", text: "Nothing overheated this time. If the load grows, the oversized breaker will not switch off to protect the wire." }
          : { tone: "ok", title: "A warm room and a cool plug", text: "The wall outlet carried the heater easily and nothing was close enough to burn." };
  return { frames, events, out: { ...out, tip } };
}
const HEATER = [-3.0, Y2 + 0.3, 2.3], OUTLET = [-4.85, Y2 + 0.35, 3.0];
const CORD = {
  id: "heater-cord", name: "A heater on a thin cord", shell: 0.7, frame: 0.15,
  blurb: "A cold bedroom and a small electric heater. It is the hungriest thing most people ever plug in. Set up the outlet, then run an hour and a half and watch the cord.",
  facts: [["What a heater draws", "About 12.5 amps, nearly a full circuit"], ["What a breaker does", "Switches off before the wire overheats"], ["Watch", "The temperature of the cord, hidden under the rug"]],
  steps: [
    { t: "Thin wire, big load", d: "Electricity heats every wire it passes through. The thinner the wire and the bigger the load, the hotter it gets. A cord made for a lamp carries a lamp. A heater asks for about 20 times more.", at: [-3.9, Y2 + 0.3, 2.7], dist: 6, az: 0.5, el: 0.4 },
    { t: "The breaker guards the wire", d: "Each breaker is matched to the wire behind it. If too much flows, it switches off. Put in a bigger breaker and it no longer notices, so the wire becomes the weak point. The breaker cannot see a thin extension cord.", at: AT.panel, dist: 6, az: 1.2, el: 0.25 },
    { t: "Room to breathe", d: "The front of a heater is hot enough to char cloth in minutes. Keep a clear metre on every side, and never sleep with it running.", at: HEATER, dist: 6, az: 0.4, el: 0.35 }
  ],
  watch: ["A plug, cord or outlet that feels warm", "Lights that dim when something is switched on", "A breaker that trips again and again", "Brown marks around an outlet", "Cords under rugs or pinched behind furniture"],
  build(b) {
    const f = CORD.sim.cur, L = CORD.sim.state, thin = L.cord === "thin", live = !f.off;
    panel(b, { dim: f.off });
    if (live) b.wire("wire", fromPanel(-4.9, 3.0, Y2 + 0.35), { r: 0.03, st: 0, speed: 1.7 }); else b.line(fromPanel(-4.9, 3.0, Y2 + 0.35), 0x5a626d);
    b.glow([4.8, -0.76, 2.4], [0.03, 0.07, 0.16], f.off ? 0x5fe07a : L.breaker === "big" ? 0xff5a4d : 0xffc94a);
    b.box(OUTLET, [0.06, 0.24, 0.16], 0xd9dcd6);
    const at = thin ? HEATER : [-4.3, Y2 + 0.3, 3.0];
    b.box(at, [0.5, 0.55, 0.22], 0xcfd3d6); if (live) { b.glow([at[0], at[1], at[2] - 0.12], [0.4, 0.38, 0.02], 0xff7a2a); if (!f.lit) b.emit("supply", { at: [at[0], at[1], at[2] - 0.2], dir: [0, 0.4, -1], len: 1.4, spread: 0.3, n: 18, st: 0, speed: 0.4, size: 1.0 }); }
    if (thin) { const path = [[-4.85, Y2 + 0.33, 3.0], [-4.7, Y2 + 0.06, 3.0], [-3.8, Y2 + 0.06, 2.9], [-3.2, Y2 + 0.06, 2.5], [-3.0, Y2 + 0.12, 2.42]]; if (live) b.wire("wire", path, { r: 0.02, st: 0, speed: 1.7 }); else b.line(path, 0x5a626d); b.box([-3.8, Y2 + 0.03, 2.4], [2.0, 0.04, 1.7], f.ph[2] === "b" ? 0x4a3420 : 0x6a4a5a); }
    if (L.extra === "yes") b.box([-4.6, Y2 + 0.75, 3.35], [0.16, 0.2, 0.3], 0xd98cff);
    b.box([-3.3, Y2 + 0.28, 0.6], [1.9, 0.36, 1.4], 0x39424d); b.box([-3.3, Y2 + 0.5, 0.75], [1.7, 0.1, 1.1], 0x5a6a8a);
    if (L.near === "touch") b.box([at[0], Y2 + 0.32, at[2] - 0.5], [0.9, 0.4, 0.5], 0x5a6a8a);
    if (f.lit) {
      const big = f.ph[1] === "r", p = L.near === "touch" ? [at[0], Y2 + 0.4, at[2] - 0.4] : [-3.8, Y2 + 0.15, 2.6];
      b.emit("fire", { at: p, dir: [0, 1, 0], len: big ? 2.2 : 0.8, spread: big ? 1.0 : 0.25, n: big ? 80 : 26, st: 0, speed: 1.0, size: 1.5 });
      b.emit("smoke", { at: [p[0], p[1] + 1, p[2]], dir: [0.7, 0.6, -0.5], len: 3.2, spread: 0.7, n: big ? 70 : 30, st: 0, speed: 0.45, size: 1.6 });
    }
    b.slab("cord", [-3.85, Y2 + 0.05, 2.75], [1.9, 0.07, 0.5], 0xffc24d, { opacity: 0 });
    b.slab("smoke", [-3.25, Y3 - 0.1, 1.9], [3.4, 0.001, 4.0], 0x8f979f, { opacity: 0, hang: true });

    b.label("Heater", [at[0], at[1] + 0.35, at[2]], 0, { key: true }); b.label(thin ? "Thin cord under the rug" : "Plugged into the wall", thin ? [-3.9, Y2 + 0.1, 2.9] : OUTLET, 0, { key: true });
    b.label(f.off ? "Breaker, tripped" : L.breaker === "big" ? "Oversized breaker" : "Breaker", [4.8, -0.7, 2.4], 0, { key: true }); if (L.extra === "yes") b.label("Hair dryer", [-4.6, Y2 + 0.9, 3.35], 0, { key: true });
    b.label("Wire in the wall", [-4.9, Y1 + 1.6, 3.0], 1); b.label("Panel", AT.panel, 1); b.label("Keep a metre clear", [at[0], Y2 + 0.4, at[2] - 0.8], 2);
  },
  sim: {
    go: "Run the evening", levers: CORD_LEVERS, state: defaults(CORD_LEVERS), best: { cord: "wall", extra: "no", breaker: "right", near: "clear" },
    cam: { at: [-2.9, Y2 + 0.5, 1.9], dist: 10, az: -0.45, el: 0.42 },
    clock: (t) => "Minute " + Math.floor(t) + " of 90",
    gauges: [
      { id: "temp", name: "Cord and plug", min: 20, max: 330, fmt: (c) => Math.round(c / 5) * 5 + " °C", tone: (c) => (c < 60 ? "ok" : c < 130 ? "warn" : "bad") },
      { id: "amps", name: "Load on the circuit", max: 20, fmt: (a) => (a ? a + " of 15 amps" : "Switched off"), tone: (a) => (a <= 15 ? "ok" : "bad") },
      { id: "fire", name: "Fire", max: 100, fmt: (s, f) => (!f.lit ? "None" : s < 30 ? "Started" : s < 99 ? "Spreading" : "The whole room"), tone: (s, f) => (f.lit ? "bad" : "ok") }
    ],
    chart: { id: "temp", name: "Temperature of the cord", min: 20, max: 330, lines: [[70, "Plastic softens"], [200, "Rug can catch fire"]] },
    run: runCord,
    paint(f, dyn) {
      dyn("cord", { color: mix(0xffc24d, 0xff2a1a, (f.v.temp - 50) / 170), opacity: CORD.sim.state.cord !== "thin" || f.v.temp < 45 ? 0 : 0.25 + Math.min(0.55, (f.v.temp - 45) / 250) });
      dyn("smoke", { h: (f.v.fire / 100) * 2.4, opacity: f.v.fire < 5 ? 0 : 0.45 });
    }
  }
};
CORD.sim.cur = runCord(CORD.sim.state).frames[0];

/* ------------------------------------------------------------------ two years with radon */
const RADON_LEVERS = [
  { id: "soil", name: "Radon in the soil", def: "high", opts: [["low", "A little"], ["high", "A lot"]] },
  { id: "test", name: "Radon test", def: "no", opts: [["no", "Never done"], ["yes", "Three-month test"]] },
  { id: "fix", name: "If the result is high", def: "none", opts: [["none", "Put it off"], ["fan", "Fan and pipe installed"]] },
  { id: "seal", name: "Cracks and gaps in the floor", def: "open", opts: [["open", "Left open"], ["sealed", "Sealed"]] }
];
const MONTHS = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"], LIMIT = 200;
function runRadon(L) {
  const dt = 0.1, T = 24, frames = [], events = [], once = tracker(events), base = (L.soil === "high" ? 600 : 80) * (L.seal === "sealed" ? 0.8 : 1);
  let level = null, sum = 0;
  for (let i = 0; i <= Math.round(T / dt); i++) {
    const t = i * dt, fan = L.test === "yes" && L.fix === "fan" && L.soil === "high" && t >= 5, goal = base * (1 + 0.35 * Math.cos((2 * Math.PI * (t - 0.5)) / 12)) * (fan ? 0.1 : 1);
    level = level == null ? goal : level + (goal - level) * (1 - Math.exp(-dt / 0.15)); sum += level;
    if (i === 0) once("start", i, "Radon seeps up from the soil through cracks and gaps. It has no smell, no colour and no taste.", "info");
    if (L.test === "yes" && i === 1) once("kit", i, "A small test kit goes on a shelf in the lowest lived-in room.", "info");
    if (L.test === "yes" && t >= 4) once("result", i, L.soil === "high" ? "The result comes back: well above the level where Canadian guidance says to act." : "The result comes back below the level where Canadian guidance says to act.", L.soil === "high" ? "bad" : "ok");
    if (fan) once("fan", i, "A pipe through the floor and a quiet fan now pull the gas from under the house and blow it outside. The level drops within days.", "ok");
    if (L.test === "yes" && L.soil === "high" && !fan && t >= 8) once("later", i, "The repair is still on the list for later.", "warn");
    if (t >= 6) once("summer", i, "Open windows in summer let some of it out.", "info");
    if (t >= 11) once("winter", i, "Winter again. The windows are shut and warm air rising through the house draws in more soil gas.", fan || L.soil === "low" ? "info" : "warn");
    if (L.test === "no" && t >= 18) once("nosign", i, "A year and a half in. Nobody feels unwell, because radon gives no early signs.", "warn");
    const know = L.test === "no" || t < 4 ? 0 : fan ? 2 : L.soil === "high" ? 1 : 3;
    frames.push({ t, v: { level, up: level * 0.55, know }, fan, ph: (level < LIMIT ? "l" : "h") + know + (L.test === "yes" && t < 4 ? "k" : "n") });
  }
  const avg = sum / frames.length, last = frames[frames.length - 1].v.level;
  const tip = L.test === "no" ? "Test. It is a small kit left in place for three months over the heating season, and it is the only way to know."
    : L.soil === "high" && L.fix === "none" ? "Have a fan and pipe installed. It usually takes a day and can cut the level by more than 80%."
      : L.seal === "open" && L.soil === "high" ? "Sealing cracks and the sump lid helps the fan work better. On its own, sealing is rarely enough." : "";
  const out = L.soil === "high" && L.test === "no" ? { tone: "bad", title: "Two years of high radon, and no idea", text: "The basement averaged about " + num(avg / 10) + "0 becquerels, around " + (avg / LIMIT).toFixed(1) + " times the Canadian action level. Years of breathing radon raise the risk of lung cancer, more so for people who smoke." }
    : L.soil === "high" && L.fix === "none" ? { tone: "bad", title: "They know, and they are still breathing it", text: "Testing was the right first step. The level only falls when the gas is given another way out." }
      : L.soil === "high" ? { tone: "ok", title: "Found, fixed and staying low", text: "The level fell from about " + num(base / 10) + "0 to about " + num(last / 10) + "0 becquerels. Test again after the work, and every few years." }
        : L.test === "no" ? { tone: "warn", title: "Low this time, but nobody knows it", text: "This house happens to be fine. The one next door could be high. Nothing you can see, smell or feel tells them apart." }
          : { tone: "ok", title: "Tested, and low", text: "Now they know. Test again after major changes to the basement or the heating." };
  return { frames, events, out: { ...out, tip } };
}
const CRACKS = [[[-2.2, 0.4], [-0.4, 1.4]], [[1.0, -1.6], [2.8, -0.6]], [[-3.6, 2.6], [-2.0, 3.0]]], PX = 4.3, PZ = -0.6;
const RAD = {
  id: "radon", name: "Two years with radon", shell: 0.75, frame: 0.2,
  blurb: "Most of the dangers here happen in minutes. This one takes years and gives no sign. Set up the house, then run two years and watch what the family knows.",
  facts: [["What it is", "A gas made by the soil under every house, measured in becquerels per cubic metre of air"], ["How to tell", "Only a test can show it"], ["Watch", "The level in the basement, and what the family knows"]],
  steps: [
    { t: "Up from the soil", d: "Soil and rock give off radon all the time. Outdoors it blows away. Indoors it collects, most of all in the basement. Warm air rising in the house pulls soil gas in through cracks, drains and the sump pit.", at: [0, YB, 0.5], dist: 13, az: 0.6, el: 0.3 },
    { t: "A small kit, three months", d: "Leave it where people spend time on the lowest level, away from drafts. Winter is best, when windows stay shut. Two houses side by side can have very different results.", at: [-3.6, YB + 1.1, 1.4], dist: 7, az: 0.5, el: 0.3 },
    { t: "Give the gas an easier way out", d: "A sealed pipe goes through the basement floor. A fan pulls the gas from under the slab and sends it outside, so it never enters the house. The fan runs all the time.", at: [PX, Y1 + 0.4, PZ], dist: 13, az: 0.9, el: 0.25 }
  ],
  watch: ["No test result on file for your house", "Bedrooms or play areas in the basement", "Open cracks, floor drains or a sump pit with a loose lid", "A radon fan that has gone quiet", "A finished basement that has not been tested since the work"],
  build(b) {
    const f = RAD.sim.cur, L = RAD.sim.state, high = L.soil === "high", open = L.seal === "open";
    b.emit("radon", { at: [0, YB - 1.1, 0], dir: [0, 1, 0], len: 0.9, spread: 0.2, n: high ? 110 : 26, st: 0, speed: 0.16, size: 1.1, area: [9.4, 0.2, 7.4] });
    CRACKS.forEach(([p, q]) => {
      b.line([[p[0], YB + 0.02, p[1]], [(p[0] + q[0]) / 2 + 0.2, YB + 0.02, (p[1] + q[1]) / 2 - 0.2], [q[0], YB + 0.02, q[1]]], open ? 0xff8a5a : 0x5fe07a);
      if (!f.fan) b.emit("radon", { at: [(p[0] + q[0]) / 2, YB, (p[1] + q[1]) / 2], dir: [0, 1, 0], len: 1.9, spread: 0.35, n: (high ? 26 : 7) * (open ? 1 : 0.6) | 0, st: 0, speed: 0.22, size: 1.1 });
    });
    if (!f.fan && high) b.emit("radon", { at: [0, Y1 + 0.2, 0], dir: [0, 1, 0], len: 1.8, spread: 0.5, n: 24, st: 0, speed: 0.15, size: 0.9, area: [7, 0, 5] });
    if (L.test === "yes" && f.t < 4) b.glow([-3.6, YB + 1.1, 1.4], [0.24, 0.1, 0.24], 0x5fe07a);
    b.box([-3.6, YB + 0.95, 1.4], [0.7, 0.06, 0.4], 0x4a525d);
    if (f.fan) { b.pipe("radon", [[PX, YB - 0.35, PZ], [PX, roofY(PZ) + 0.7, PZ]], { r: 0.08, st: 0, speed: 0.9 }); b.cyl([PX, Y3 + 0.6, PZ], 0.2, 0.36, 0xd9dcd6); b.emit("radon", { at: [PX, roofY(PZ) + 0.75, PZ], dir: [0.3, 1, 0], len: 1.6, spread: 0.3, n: 26, st: 0, speed: 0.6, size: 1.1 }); }
    b.slab("base", [0, YB + 0.03, 0], [W, Y1 - YB - 0.2, D], 0xd98cff, { opacity: 0 });
    b.slab("main", [0, Y1 + 0.03, 0], [W, Y2 - Y1 - 0.2, D], 0xd98cff, { opacity: 0 });

    b.label(open ? "Cracks in the floor" : "Sealed cracks", [-1.2, YB + 0.05, 0.8], 0, { key: true }); b.label("Radon in the soil", [1.6, YB - 0.7, 3.4], 0, { key: true });
    if (L.test === "yes" && f.t < 4) b.label("Test kit", [-3.6, YB + 1.2, 1.4], 0, { key: true }); if (f.fan) { b.label("Fan", [PX, Y3 + 0.6, PZ], 0, { key: true }); b.label("Pipe from under the floor", [PX, YB + 0.9, PZ], 0, { key: true }); }
    b.label("In through the cracks", [1.9, YB + 0.1, -1.1], 0); b.label("A shelf at breathing height", [-3.6, YB + 1.1, 1.4], 1); b.label("The pipe goes up here", [PX, Y1 + 0.4, PZ], 2);
  },
  sim: {
    hazards: ["radon"], go: "Run two years", levers: RADON_LEVERS, state: defaults(RADON_LEVERS), best: { soil: "high", test: "yes", fix: "fan", seal: "sealed" },
    cam: { at: [0, 0.4, 0], dist: 21, az: 0.62, el: 0.24 },
    clock: (t) => { const m = Math.min(23, Math.floor(t)); return MONTHS[m % 12] + ", year " + (m < 12 ? 1 : 2); },
    gauges: [
      { id: "level", name: "Basement air", max: 850, fmt: (r) => num(r / 10) + "0 becquerels", tone: (r) => (r < 100 ? "ok" : r < LIMIT ? "warn" : "bad") },
      { id: "up", name: "Main floor air", max: 850, fmt: (r) => num(r / 10) + "0 becquerels", tone: (r) => (r < 100 ? "ok" : r < LIMIT ? "warn" : "bad") },
      { id: "know", name: "What the family knows", max: 3, fmt: (k) => ["Nothing yet", "It is high", "Fixed and low", "It is low"][k], tone: (k) => ["warn", "bad", "ok", "ok"][k] }
    ],
    chart: { id: "level", name: "Radon in the basement", min: 0, max: 850, lines: [[LIMIT, "Canadian action level"]] },
    run: runRadon,
    paint(f, dyn) { dyn("base", { opacity: Math.min(0.34, f.v.level / 2300) }); dyn("main", { opacity: Math.min(0.2, f.v.up / 2300) }); }
  }
};
RAD.sim.cur = runRadon(RAD.sim.state).frames[0];

WHATIF.variants.push(LINE, GAS, CORD, RAD);
