// "What if?": three simulations. Each has a few switches, a clock, and a small model with round numbers that works
// out the whole run at once: run(levers) returns a frame for every tick, the things that happened, and how it ended.
// build(b) draws the house as it is at the current frame (sim.cur); paint(frame, dyn) moves the see-through slabs.
// The numbers are illustrative. They are chosen to show how the parts affect each other, not to predict a real house.
import { AT, X0, X1, Z0, Z1, YB, Y1, Y2, Y3, roofY, cabinet, tankBody, waterLines } from "./common.js";

const defaults = (levers) => Object.fromEntries(levers.map((l) => [l.id, l.def]));
const num = (n) => Math.round(n).toLocaleString("en-CA");
const hour12 = (h) => { const m = Math.round(h * 60), hh = Math.floor(m / 60) % 24, mm = m % 60, ap = hh < 12 ? "am" : "pm"; return ((hh + 11) % 12) + 1 + ":" + String(mm).padStart(2, "0") + " " + ap; };
const mix = (a, b, t) => { const k = Math.max(0, Math.min(1, t)), ch = (s) => Math.round(((a >> s) & 255) + (((b >> s) & 255) - ((a >> s) & 255)) * k); return (ch(16) << 16) | (ch(8) << 8) | ch(0); };
const FLOORS = [["basement", YB], ["main", Y1], ["upper", Y2]];
const W = X1 - X0 - 0.1, D = Z1 - Z0 - 0.1;

/* ------------------------------------------------------------------ a storm against the basement */
const PIT = [4.4, YB, 0.6], DRAIN = [1.5, YB, 1.5];
const STORM_LEVERS = [
  { id: "rain", name: "The storm", def: "burst", opts: [["steady", "Steady rain"], ["burst", "Cloudburst"]] },
  { id: "spouts", name: "Downspouts", def: "wall", opts: [["wall", "End at the wall"], ["far", "Carried 2 m away"]] },
  { id: "pump", name: "Sump pump", def: "ok", opts: [["ok", "Working"], ["dead", "Seized"]] },
  { id: "power", name: "Power", def: "out", opts: [["on", "Stays on"], ["out", "Fails in hour 3"]] },
  { id: "backup", name: "Battery backup pump", def: "no", opts: [["no", "None"], ["yes", "Fitted"]] },
  { id: "valve", name: "Backwater valve", def: "no", opts: [["no", "None"], ["yes", "Fitted"]] }
];
function runStorm(L) {
  const dt = 0.05, T = 12, frames = [], events = [];
  let pit = 0, floor = 0, batt = 360, sewage = false, was = {};
  const say = (i, text, tone) => events.push({ i, text, tone });
  const once = (key, i, text, tone) => { if (!was[key]) { was[key] = 1; say(i, text, tone); } };
  for (let i = 0; i <= Math.round(T / dt); i++) {
    const t = i * dt, rain = t < 2 ? t / 2 : t < 8 ? 1 : Math.max(0.25, 1 - (t - 8) * 0.19);
    const q = (L.rain === "burst" ? 55 : 22) * (L.spouts === "wall" ? 1.5 : 1) * rain;
    const power = !(L.power === "out" && t >= 3), main = L.pump === "ok" && power;
    const back = !main && L.backup === "yes" && batt > 0, cap = main ? 150 : back ? 90 : 0;
    const out = Math.min(cap, q + pit / (dt * 60));
    pit += (q - out) * dt * 60; if (back) batt = Math.max(0, batt - (out / 90) * dt * 60);
    if (pit > 60) { floor += pit - 60; pit = 60; } if (pit < 0) pit = 0;
    const sewer = L.rain === "burst" && t >= 4 && t <= 8;
    if (sewer && L.valve === "no") { floor += 20 * dt * 60; sewage = true; }
    const depth = Math.min(60, floor / 800);
    if (!power) once("power", i, "The power goes out across the neighbourhood.", "warn");
    if (L.pump === "dead" && t >= 0.5) once("dead", i, "The pump hums but does not move water. It has seized.", "bad");
    if (!power && L.pump === "ok" && L.backup === "no") once("stop", i, "The sump pump stops. Nothing is emptying the pit now.", "bad");
    if (back) once("back", i, "The battery backup pump takes over.", "ok");
    if (L.backup === "yes" && !main && batt <= 0) once("flat", i, "The backup battery runs flat.", "bad");
    if (sewer && L.valve === "no") once("sewer", i, "The street sewer is full. Sewage pushes up through the floor drain.", "bad");
    if (sewer && L.valve === "yes") once("held", i, "The street sewer is full. The backwater valve closes and holds it back.", "ok");
    if (pit >= 60 && cap < q) once("over", i, "The pit is full and overflows onto the floor.", "bad");
    if (depth >= 2) once("d2", i, "Water is across the whole floor. Carpet and baseboards are soaked.", "bad");
    if (depth >= 12) once("d12", i, "Water reaches the burners of the furnace and the water heater.", "bad");
    if (depth >= 30) once("d30", i, "Water reaches the wall outlets. The basement is not safe to enter.", "bad");
    frames.push({ t, v: { depth, pit: (pit / 60) * 100, batt: (batt / 360) * 100 }, pump: main ? "main" : back ? "backup" : "off", power, sewer, sewage, rain, wet: depth > 0.05,
      ph: [main ? "m" : back ? "b" : "o", power ? 1 : 0, sewer ? 1 : 0, depth > 0.05 ? 1 : 0].join("") });
  }
  const d = frames[frames.length - 1].v.depth;
  const tip = L.pump === "dead" ? "Test the pump every spring by pouring a bucket of water into the pit. A seized pump gives no warning."
    : L.power === "out" && L.backup === "no" ? "Storms that flood basements often cut the power too. A battery backup pump covers that gap."
      : sewage ? "A backwater valve on the main drain stops the street sewer from pushing back into the house."
        : L.spouts === "wall" && d > 0 ? "Downspouts that end at the wall put roof water straight back at the foundation. Carrying them 2 m away cuts what the pump has to move."
          : d > 0 ? "A bigger battery, or a backup that runs on water pressure, keeps going through a long outage." : "";
  const out = d < 0.05 ? { tone: "ok", title: "The basement stays dry", text: "The water that reached the foundation was pumped away as fast as it arrived, and nothing came back up the drain." }
    : d < 2 ? { tone: "warn", title: "A wet floor", text: "About " + d.toFixed(1) + " cm of water. Stored boxes and the bottom of the carpet are wet. Dry it within two days to stop mould." }
      : d < 12 ? { tone: "bad", title: "A flooded basement", text: "About " + Math.round(d) + " cm of water. Flooring, baseboards and the bottom of the drywall have to come out." + (sewage ? " Part of it is sewage, so everything it touched is contaminated." : "") }
        : { tone: "bad", title: "Deep water", text: "About " + Math.round(d) + " cm of water. The furnace, the water heater and anything stored on the floor are damaged, on top of the flooring and walls." + (sewage ? " Part of it is sewage, so everything it touched is contaminated." : "") };
  return { frames, events, out: { ...out, tip } };
}
const STORM = {
  id: "storm", name: "A storm against the basement", shell: 0.7, frame: 0.15,
  blurb: "Twelve hours of rain. Set up the house, then run the storm and watch the basement. Change one thing at a time to see what each part is worth.",
  facts: [["What you control", "Downspouts, the pump, a backup, a backwater valve"], ["What you do not", "How hard it rains, and whether the power stays on"], ["Watch", "The water on the basement floor"]],
  steps: [
    { t: "Where the water comes from", d: "Rain that lands on the roof runs to the downspouts. If they end at the wall, that water soaks into the ground beside the foundation. Pipes around the footing, called weeping tile, collect it and lead it to the sump pit.", at: [0, 0.5, 0], dist: 19, az: 0.7, el: 0.3 },
    { t: "The pit and the pump", d: "The sump pit is a small well in the basement floor. When it fills, a float switch starts the pump, and the pump sends the water outside. It only works while it has power and while it is not jammed.", at: PIT, dist: 7, az: 0.9, el: 0.35 },
    { t: "What a backup pump does", d: "A backup pump sits in the same pit and runs on a battery. It is smaller than the main pump, and the battery lasts hours, not days. It buys time during an outage.", at: [4.6, YB + 0.3, 0.9], dist: 6, az: 1.2, el: 0.3 },
    { t: "The street can push back", d: "In a cloudburst the street sewer can fill faster than it drains. Water then looks for the lowest opening, which is often a basement floor drain. A backwater valve is a flap on the main drain that closes when flow reverses.", at: DRAIN, dist: 8, az: 0.5, el: 0.4 }
  ],
  watch: ["A pump that has not been tested since last spring", "Downspouts that end at the foundation", "A pit with no backup pump and no alarm", "A basement floor drain with no backwater valve"],
  build(b) {
    const f = STORM.sim.cur, L = STORM.sim.state, far = L.spouts === "far";
    cabinet(b, { type: "gas", st: { fire: false } }); tankBody(b);
    b.emit("storm", { at: [0, roofY(0) + 2.4, 0], dir: [0.1, -1, 0], len: 2.2, spread: 0.1, n: Math.round((L.rain === "burst" ? 90 : 40) * Math.max(0.3, f.rain)), st: 0, speed: 1.2, size: 0.9, area: [13, 0, 11] });
    // downspouts at the two street corners
    [X0 - 0.12, X1 + 0.12].forEach((x) => {
      const s = x < 0 ? -1 : 1;
      b.pipe("storm", [[x, Y3 - 0.1, Z1 + 0.12], [x, 0.25, Z1 + 0.12], ...(far ? [[x + s * 0.3, 0.08, Z1 + 0.4], [x + s * 0.5, 0.05, Z1 + 2.2]] : [[x, 0.08, Z1 + 0.3]])], { r: 0.05, st: 0, speed: 1.1 });
      if (far) b.emit("storm", { at: [x + s * 0.5, 0.05, Z1 + 2.3], dir: [s * 0.3, 0, 1], len: 1.0, spread: 0.3, n: 8, st: 0, speed: 0.5 });
      else b.emit("storm", { at: [x, 0, Z1 + 0.3], dir: [0, -1, -0.12], len: 2.1, spread: 0.1, n: 14, st: 0, speed: 0.5 });
    });
    // weeping tile around the footing, leading to the pit
    b.pipe("storm", [[X0 + 0.1, YB - 0.12, Z1 - 0.1], [X1 - 0.1, YB - 0.12, Z1 - 0.1], [X1 - 0.1, YB - 0.12, 0.6], [PIT[0] + 0.2, YB - 0.12, 0.6]], { r: 0.05, st: 0, speed: 0.5 });
    b.pipe("storm", [[X0 + 0.1, YB - 0.12, Z1 - 0.1], [X0 + 0.1, YB - 0.12, Z0 + 0.1], [X1 - 0.1, YB - 0.12, Z0 + 0.1], [X1 - 0.1, YB - 0.12, 0.6]], { r: 0.05, st: 0, speed: 0.5 });
    // pit, pump, discharge
    b.cyl([PIT[0], YB - 0.25, PIT[2]], 0.3, 0.6, 0x2c333b, { seg: 16 });
    b.glow([PIT[0], YB + 0.16, PIT[2]], [0.2, 0.2, 0.2], f.pump === "off" ? 0xff5a4d : 0x5fe07a);
    if (f.pump !== "off") {
      b.pipe("storm", [[PIT[0], YB - 0.2, PIT[2]], [PIT[0], 0.3, PIT[2]], [5.3, 0.3, 0.6], [5.45, 0.1, 0.6], [7.4, 0.02, 0.6]], { r: f.pump === "main" ? 0.05 : 0.035, st: 0, speed: 1.2 });
      b.emit("storm", { at: [7.4, 0.05, 0.6], dir: [1, -0.1, 0.15], len: 1.0, spread: 0.2, n: 14, st: 0, speed: 0.5 });
    }
    if (L.backup === "yes") b.box([4.75, YB + 0.2, 1.15], [0.3, 0.4, 0.3], f.pump === "backup" ? 0x5fe07a : 0x4a525d);
    // panel
    b.box(AT.panel, [0.12, 0.7, 0.45], 0x4a525d); b.glow([AT.panel[0] - 0.1, AT.panel[1] + 0.45, AT.panel[2]], [0.06, 0.08, 0.08], f.power ? 0x5fe07a : 0xff5a4d);
    // main drain to the street, the floor drain, and the valve
    b.pipe("drain", f.sewer ? [[2.3, YB - 0.45, 7.5], [2.3, YB - 0.35, 1.5], [2.3, YB - 0.3, -3.6]] : [[2.3, YB - 0.3, -3.6], [2.3, YB - 0.35, 1.5], [2.3, YB - 0.45, 7.5]], { r: 0.07, st: 0, speed: f.sewer ? 0.9 : 0.3 });
    b.pipe("drain", [[DRAIN[0], YB - 0.05, DRAIN[2]], [DRAIN[0], YB - 0.34, DRAIN[2]], [2.3, YB - 0.35, DRAIN[2]]], { r: 0.045, st: 0, speed: 0.2 });
    b.cyl([DRAIN[0], YB + 0.01, DRAIN[2]], 0.14, 0.02, 0x8a929c, { seg: 14 });
    if (L.valve === "yes") b.glow([2.3, YB - 0.38, 3.2], [0.3, 0.26, 0.36], f.sewer ? 0x5fe07a : 0x6a727c);
    if (f.sewer && L.valve === "no") b.emit("drain", { at: [DRAIN[0], YB + 0.02, DRAIN[2]], dir: [0, 1, 0], len: 0.5, spread: 0.6, n: 22, st: 0, speed: 0.5, size: 1.2 });
    b.slab("water", [0, YB, 0], [W, 0.001, D], 0x3a9bff, { opacity: 0 });

    b.label("Sump pit and pump", [PIT[0], YB + 0.3, PIT[2]], 0, { key: true }); b.label(far ? "Downspout, carried away" : "Downspout, ends at the wall", [X1 + 0.12, 0.3, Z1 + 0.2], 0, { key: true });
    b.label("Floor drain", DRAIN, 0, { key: true }); b.label("Power panel", AT.panel, 0, { key: true });
    if (L.valve === "yes") b.label("Backwater valve", [2.3, YB - 0.3, 3.2], 0, { key: true });
    b.label("Weeping tile", [0, YB - 0.1, Z1 - 0.1], 0); b.label("Roof water", [X0 - 0.12, 2.5, Z1 + 0.12], 0);
    b.label("Float switch", [PIT[0], YB + 0.05, PIT[2]], 1); b.label("Discharge pipe", [PIT[0], -0.6, PIT[2]], 1);
    b.label(L.backup === "yes" ? "Backup battery" : "No backup here", [4.75, YB + 0.45, 1.15], 2);
    b.label("Floor drain", DRAIN, 3); b.label("To the street sewer", [2.3, YB - 0.4, 5.5], 3);
  },
  sim: {
    hazards: ["basement-flood", "sewer-backup"], go: "Run the storm", levers: STORM_LEVERS, state: defaults(STORM_LEVERS), best: { spouts: "far", pump: "ok", backup: "yes", valve: "yes" },
    cam: { at: [1.5, YB + 1.2, 0.5], dist: 15, az: 0.75, el: 0.34 },
    clock: (t) => "Hour " + Math.floor(t) + " of 12",
    gauges: [
      { id: "depth", name: "Water on the floor", max: 60, fmt: (d) => (d < 0.05 ? "Dry" : (d < 10 ? d.toFixed(1) : Math.round(d)) + " cm"), tone: (d) => (d < 0.05 ? "ok" : d < 2 ? "warn" : "bad") },
      { id: "pit", name: "Sump pit", max: 100, fmt: (p, f) => (p >= 99.5 ? "Full" : Math.round(p) + "% full") + (f.pump === "main" ? ", pump running" : f.pump === "backup" ? ", backup running" : ", pump stopped"), tone: (p, f) => (p >= 99.5 ? "bad" : f.pump === "off" ? "warn" : "ok") },
      { id: "batt", name: "Backup battery", max: 100, fmt: (p) => (STORM.sim.state.backup === "yes" ? Math.round(p) + "%" : "None fitted"), tone: (p) => (STORM.sim.state.backup !== "yes" ? "off" : p <= 0 ? "bad" : p < 30 ? "warn" : "ok") }
    ],
    chart: { id: "depth", name: "Water on the floor", min: 0, max: 60, lines: [[12, "Furnace burners"], [30, "Wall outlets"]] },
    run: runStorm,
    paint(f, dyn) { dyn("water", { h: f.v.depth / 100, opacity: f.v.depth < 0.05 ? 0 : 0.46, color: f.sewage ? 0x6f7a55 : 0x3a9bff }); }
  }
};
STORM.sim.cur = runStorm(STORM.sim.state).frames[0];

/* ------------------------------------------------------------------ carbon monoxide overnight */
const CO_LEVERS = [
  { id: "src", name: "The fault", def: "big", opts: [["small", "Water heater spills a little"], ["big", "Furnace vent blocked"]] },
  { id: "alarms", name: "Carbon monoxide alarms", def: "none", opts: [["none", "None"], ["bed", "Bedroom floor only"], ["all", "Every floor"]] },
  { id: "act", name: "When an alarm sounds", def: "leave", opts: [["leave", "Everyone gets out"], ["ignore", "Silence it, back to bed"]] }
];
function runCo(L) {
  const dt = 1 / 60, T = 8, kx = 0.8, air = 0.35, S = L.src === "big" ? 350 : 60, frames = [], events = [], was = {};
  const once = (key, i, text, tone) => { if (!was[key]) { was[key] = 1; events.push({ i, text, tone }); } };
  let c = [0, 0, 0], heard = [0, 0, 0], alarm = false, left = false, dose = 0;
  const has = [L.alarms === "all", L.alarms === "all", L.alarms !== "none"];
  for (let i = 0; i <= Math.round(T / dt); i++) {
    const t = i * dt;
    if (i) {
      const [b0, m, u] = c;
      c = [b0 + (S - kx * (b0 - m) - air * b0) * dt, m + (kx * (b0 - m) - kx * (m - u) - air * m) * dt, u + (kx * (m - u) - air * u) * dt];
      // an alarm sounds sooner the higher the level: minutes at high levels, an hour or more near the bottom of its range
      c.forEach((p, k) => { heard[k] = p >= 400 ? heard[k] + dt / 0.1 : p >= 150 ? heard[k] + dt / 0.4 : p >= 70 ? heard[k] + dt / 2 : Math.max(0, heard[k] - dt); });
      if (!left) dose += c[2] * dt;
    }
    const k = [0, 1, 2].find((z) => has[z] && heard[z] >= 1);
    if (k != null && !alarm) { alarm = true; once("alarm", i, "The alarm " + ["in the basement", "on the main floor", "on the bedroom floor"][k] + " sounds.", "warn"); if (L.act === "leave") { left = true; once("left", i, "Everyone gets out and calls for help from outside.", "ok"); } else once("ignored", i, "Someone silences it and goes back to bed. The gas keeps building.", "bad"); }
    if (c[0] >= 70) once("b70", i, "The basement is past the level where an alarm would start counting.", L.alarms === "all" ? "info" : "warn");
    if (!left && dose >= 100) once("d1", i, "Headache and tiredness would start now. People asleep do not notice.", "warn");
    if (!left && dose >= 400) once("d2", i, "Dizziness, nausea and confusion. People asleep may not wake up.", "bad");
    if (!left && dose >= 900) once("d3", i, "Life-threatening. Anyone still inside needs emergency help now.", "bad");
    frames.push({ t, v: { upper: c[2], main: c[1], basement: c[0] }, alarm, left, dose, ph: (alarm ? "a" : "q") + (left ? "l" : "i") });
  }
  const end = frames[frames.length - 1], d = end.dose;
  const tip = L.alarms === "none" ? "You cannot see or smell carbon monoxide. An alarm is the only warning there is."
    : L.act === "ignore" && end.alarm ? "An alarm that sounds is never a false alarm until someone with a meter has checked. Get out first, then call."
      : L.alarms === "bed" && d >= 100 ? "The gas starts in the basement and takes time to reach the bedrooms. An alarm on every floor, basement included, sounds much sooner."
        : !end.alarm && d >= 60 ? "A slow leak can stay under the level that sets off an alarm. Headaches that clear up when you leave the house are a reason to have fuel-burning appliances checked." : "";
  const out = end.left && d < 100 ? { tone: "ok", title: "Everyone is out and well", text: "The alarm sounded while levels upstairs were still low. The house stays empty until the fault is found and fixed." }
    : end.left ? { tone: "warn", title: "Out, but not before breathing some of it", text: "People left when the alarm sounded, but the gas had already been upstairs for a while. Anyone with a headache or nausea should be seen by a doctor." }
      : d >= 900 ? { tone: "bad", title: "A life-threatening night", text: "The bedrooms sat at a high level for hours. This is how people die in their sleep from carbon monoxide." }
        : d >= 400 ? { tone: "bad", title: "Serious poisoning", text: "By morning everyone upstairs is dizzy, sick and confused, and may be too unwell to work out why." }
          : d >= 100 ? { tone: "warn", title: "A morning that feels like the flu", text: "Everyone wakes with a headache and no energy. It gets better at work or school and comes back at home, night after night, until someone finds the cause." }
            : { tone: "warn", title: "Nothing noticed, nothing fixed", text: "Levels stayed low upstairs this time. The fault is still there, and it can get worse without warning." };
  return { frames, events, out: { ...out, tip } };
}
const FURN = [-3.5, -0.9, -2.3], ALARM_AT = [[1.2, Y1 - 0.12, 1.0], [1.2, Y2 - 0.12, 1.0], [1.2, Y3 - 0.12, 1.0]];
const CO = {
  id: "co", name: "Carbon monoxide overnight", shell: 0.7, frame: 0.15,
  blurb: "It is ten at night and everyone is going to bed upstairs. Something in the basement has started putting carbon monoxide into the house. Choose the fault and the alarms, then run the night.",
  facts: [["The gas", "No colour, no smell, no taste"], ["Where it starts", "Wherever fuel is burned, usually the basement"], ["Watch", "The level on the bedroom floor"]],
  steps: [
    { t: "Where it comes from", d: "A furnace or water heater makes carbon monoxide when it burns fuel. Normally all of it goes up the vent. If the vent is blocked, or the appliance is damaged, some of it spills into the room.", at: FURN, dist: 8, az: 0.6, el: 0.3 },
    { t: "How it spreads", d: "The gas mixes with the air and moves wherever air moves: up the stairs, through the ducts, under doors. The basement fills first. The bedrooms follow an hour or two behind.", at: [0, Y1 + 1, 0], dist: 19, az: 0.7, el: 0.3 },
    { t: "What an alarm does", d: "An alarm measures the level and how long it has lasted. At a high level it sounds within minutes. Near the bottom of its range it can take an hour or more. It can only measure the air where it is mounted.", at: ALARM_AT[2], dist: 8, az: 0.5, el: 0.2 }
  ],
  watch: ["No alarm on a floor where fuel is burned or people sleep", "An alarm older than the date printed on it", "Headaches at home that clear up when you go out", "Soot or scorch marks around a furnace or water heater", "A vent pipe outside that is blocked by snow, ice or a nest"],
  build(b) {
    const f = CO.sim.cur, L = CO.sim.state, big = L.src === "big";
    cabinet(b, { type: "gas" }); tankBody(b);
    b.pipe("flue", [[-1.8, -0.5, -3.3], [-1.8, 0.1, -3.3], [AT.chimney[0], 0.3, AT.chimney[2]], [AT.chimney[0], Y3 - 0.4, AT.chimney[2]]], { r: 0.07, st: 0, speed: big ? 0.05 : 0.5 });
    if (big) b.glow([AT.chimney[0], Y3 - 0.3, AT.chimney[2]], [0.3, 0.2, 0.3], 0xff5a4d);
    const src = big ? FURN : [-1.8, -0.6, -3.3];
    b.glow([src[0], src[1] + 0.5, src[2]], [0.25, 0.08, 0.25], 0xff6fae);
    b.emit("co", { at: [src[0], src[1] + 0.5, src[2]], dir: [0.5, 0.6, 0.6], len: 2.6, spread: 0.7, n: big ? 46 : 14, st: 0, speed: 0.3, size: 1.3 });
    b.emit("co", { at: [0.8, YB + 0.6, 1.6], dir: [0, 1, -0.1], len: 6.5, spread: 0.3, n: big ? 30 : 10, st: 0, speed: 0.25, size: 1.2 });
    // beds upstairs
    [[-3.2, 2.4], [3.0, 2.4], [-3.2, -2.4]].forEach(([x, z]) => { b.box([x, Y2 + 0.25, z], [1.4, 0.3, 1.9], 0x39424d); if (!f.left) b.box([x, Y2 + 0.5, z + 0.1], [0.5, 0.2, 1.3], 0x8a929c); });
    const has = [L.alarms === "all", L.alarms === "all", L.alarms !== "none"];
    ALARM_AT.forEach((p, k) => { if (has[k]) { if (f.alarm) b.glow(p, [0.3, 0.1, 0.3], 0xff5a4d); else b.cyl(p, 0.13, 0.06, 0xd9dcd6, { seg: 14 }); } });
    FLOORS.forEach(([id, y]) => b.slab(id, [0, y + 0.02, 0], [W, 2.76, D], 0xff6fae, { opacity: 0 }));

    b.label(big ? "Blocked vent" : "Vent drawing poorly", [AT.chimney[0], Y3 - 0.3, AT.chimney[2]], 0, { key: true }); b.label(big ? "Furnace spilling exhaust" : "Water heater spilling a little", [src[0], src[1] + 0.6, src[2]], 0, { key: true });
    b.label(f.left ? "Beds empty" : "People asleep", [-3.2, Y2 + 0.6, 2.4], 0, { key: true });
    ALARM_AT.forEach((p, k) => { if (has[k]) b.label(f.alarm ? "Alarm sounding" : "Alarm", p, 0, { key: true }); });
    b.label("Up the stairs", [0.8, Y1 + 0.5, 1.5], 1); b.label("Bedrooms", [3.0, Y2 + 0.6, 2.4], 1); b.label("Measures the air here only", ALARM_AT[2], 2);
  },
  sim: {
    hazards: ["carbon-monoxide"], go: "Run the night", levers: CO_LEVERS, state: defaults(CO_LEVERS), best: { alarms: "all", act: "leave" },
    cam: { at: [0, Y1 + 0.8, 0], dist: 19, az: 0.7, el: 0.28 },
    clock: (t) => hour12(22 + t),
    gauges: [["upper", "Bedroom floor"], ["main", "Main floor"], ["basement", "Basement"]].map(([id, name]) => ({ id, name, max: 500, fmt: (p) => Math.round(p) + " ppm", tone: (p) => (p < 30 ? "ok" : p < 100 ? "warn" : "bad") })),
    chart: { id: "upper", name: "Level on the bedroom floor", min: 0, max: 260, lines: [[70, "An alarm starts counting"], [150, "An alarm sounds within the hour"]] },
    run: runCo,
    paint(f, dyn) { FLOORS.forEach(([id]) => dyn(id, { opacity: Math.min(0.34, (f.v[id] / 450) * 0.34) })); }
  }
};
CO.sim.cur = runCo(CO.sim.state).frames[0];

/* ------------------------------------------------------------------ a winter weekend with no heat */
const COLD_LEVERS = [
  { id: "out", name: "Outdoors", def: -25, opts: [[-10, "-10 °C"], [-25, "-25 °C"], [-35, "-35 °C"]] },
  { id: "shell", name: "The house", def: "old", opts: [["old", "Older and leaky"], ["tight", "Well insulated and sealed"]] },
  { id: "water", name: "Before leaving", def: "on", opts: [["on", "Nothing"], ["drip", "Taps left dripping"], ["off", "Water off and drained"]] },
  { id: "alert", name: "Low-temperature alert", def: "none", opts: [["none", "None"], ["phone", "Texts a neighbour at 10 °C"]] }
];
const DAYS = ["Friday", "Saturday", "Sunday", "Monday"];
const coldClock = (t) => { const h = 18 + t; return DAYS[Math.floor(h / 24)] + " " + hour12(h % 24); };
function runCold(L) {
  const dt = 0.25, T = 60, tau = L.shell === "old" ? 22 : 55, frames = [], events = [], was = {};
  const once = (key, i, text, tone) => { if (!was[key]) { was[key] = 1; events.push({ i, text, tone }); } };
  let tin = 21, iced = 0, burst = false, leak = 0, alertAt = null, back = false, shut = false;
  for (let i = 0; i <= Math.round(T / dt); i++) {
    const t = i * dt;
    if (i) tin += (back ? (21 - tin) / 6 : -(tin - L.out) / tau) * dt;
    const pipe = tin - 0.16 * (tin - L.out), frozen = L.water !== "off" && pipe < (L.water === "drip" ? -5 : 0);
    if (i === 0) once("quit", i, "The furnace quits an hour after everyone leaves for the weekend.", "warn");
    if (tin < 10 && L.alert === "phone" && alertAt == null) { alertAt = t; once("alert", i, "The house drops to 10 °C. The alert texts a neighbour.", "ok"); }
    if (alertAt != null && t >= alertAt + 3 && !back) { back = true; once("back", i, "The neighbour arrives, gets heat going and calls for a repair." + (burst ? " They shut the water off at the main valve." : ""), "ok"); if (burst) shut = true; }
    if (frozen) { iced += dt; once("ice", i, "Ice starts to form in the pipes that run through the outside walls.", "warn"); } else if (iced > 0 && !burst) { iced = Math.max(0, iced - dt * 2); if (iced === 0 && was.ice && back) once("thaw", i, "The pipes thaw without splitting. Caught in time.", "ok"); }
    if (tin < 0) once("zero", i, "It is below freezing indoors. Toilets, traps and anything else holding water can crack.", "bad");
    if (iced >= 5 && !burst) { burst = true; once("burst", i, "A frozen pipe splits. Water runs into the wall and down through the ceiling below.", "bad"); }
    if (burst && !shut && i) leak += 8 * 60 * dt;
    if (leak >= 5000) once("l5", i, "Ceilings are down and the floors are soaked on two levels.", "bad");
    frames.push({ t, v: { tin, pipe, leak }, burst, frozen: iced > 0, back, ph: (iced > 0 ? "f" : "n") + (burst && !shut ? "b" : "o") + (back ? "h" : "c") });
  }
  const end = frames[frames.length - 1], low = Math.min(...frames.map((f) => f.v.tin));
  const tip = burst && L.alert === "none" ? "A low-temperature alert, or someone who checks the house every day, turns a weekend of running water into a phone call."
    : burst ? "If the house will be empty in deep cold, shut the water off at the main valve and open the taps to drain the lines."
      : L.water === "drip" && end.frozen ? "Dripping taps slow freezing down. They do not stop it once the house itself is cold." : "";
  const out = !burst && low > 8 ? { tone: "ok", title: "Cold, but nothing damaged", text: "The house lost heat slowly enough, or help came soon enough, that no pipe got near freezing." }
    : !burst && L.water === "off" ? { tone: "warn", title: "A frozen house with dry pipes", text: "It got down to " + Math.round(low) + " °C indoors, but the lines were empty, so there was nothing to split. Traps and toilets still need antifreeze for a long absence." }
      : !burst ? { tone: "warn", title: "A close call", text: "It got down to " + Math.round(low) + " °C indoors. No pipe split this time. A few more hours, or a colder night, and one would have." }
        : { tone: "bad", title: num(end.v.leak) + " litres through the house", text: "A split pipe ran " + (shut ? "until the neighbour shut the water off." : "until Monday morning.") + " Ceilings, floors, insulation and wiring below it are all wet." };
  return { frames, events, out: { ...out, tip } };
}
const BURST = [-4.7, Y2 + 0.5, 1.6];
const COLD = {
  id: "no-heat", name: "A winter weekend with no heat", shell: 0.7, frame: 0.15,
  blurb: "The family leaves on Friday evening. An hour later the furnace quits. Choose how cold it is, what kind of house it is and what was done before leaving, then run the weekend.",
  facts: [["First to freeze", "Pipes in outside walls, the garage and the crawl space"], ["What does the damage", "Water running from a split pipe, for as long as nobody is home"], ["Watch", "The indoor temperature, then the coldest pipe"]],
  steps: [
    { t: "A house is a warm box that leaks", d: "With the furnace off, heat keeps leaving through the walls, roof, windows and gaps. An older, leaky house cools in hours. A well insulated, well sealed house takes days to lose the same heat.", at: [0, Y1 + 1, 0], dist: 20, az: 0.7, el: 0.3 },
    { t: "Pipes in outside walls go first", d: "Water lines that run through an outside wall sit colder than the room. They can reach freezing while the middle of the house is still a few degrees above it.", at: BURST, dist: 8, az: -0.9, el: 0.25 },
    { t: "Ice splits the pipe, water does the damage", d: "Ice takes up more room than water. As a plug of ice grows, pressure builds until the pipe splits. From then on water runs at full pressure until someone shuts it off.", at: [-3.5, Y1 + 1.2, 1.6], dist: 10, az: -0.7, el: 0.3 }
  ],
  watch: ["Leaving in winter with nobody checking the house", "Not knowing where the main water valve is", "Water lines in outside walls, garages or crawl spaces", "A furnace that has not been serviced before winter"],
  build(b) {
    const f = COLD.sim.cur, L = COLD.sim.state;
    cabinet(b, { type: "gas", st: { fire: false } }); tankBody(b);
    if (L.water !== "off") waterLines(b, { cold: 0, hot: 0 });
    else b.glow([AT.meter[0] - 0.5, YB + 0.5, 3.4], [0.2, 0.2, 0.2], 0x5fe07a);
    b.pipe("cold", [[-3.6, Y1 - 0.2, 1.6], [-4.7, Y1 - 0.2, 1.6], [-4.7, Y2 + 0.9, 1.6]], { r: 0.035, st: 0, speed: L.water === "off" ? 0 : 0.3, legend: L.water !== "off" });
    if (f.frozen && !f.burst) b.glow(BURST, [0.16, 0.5, 0.16], 0xdfe9f2);
    if (f.burst) {
      b.glow(BURST, [0.2, 0.2, 0.2], 0xff5a4d);
      if (f.ph[1] === "b") { b.emit("cold", { at: BURST, dir: [1, -0.4, 0], len: 1.4, spread: 0.5, n: 30, st: 0, speed: 0.9, size: 1.1 }); b.emit("cold", { at: [-4.0, Y2 - 0.05, 1.6], dir: [0, -1, 0], len: 5.2, spread: 0.25, n: 40, st: 0, speed: 0.9, size: 1.0 }); }
    }
    b.emit("heat", { at: [0, Y3 + 0.2, 0], dir: [0, 1, 0], len: 1.8, spread: 0.2, n: f.back ? 6 : L.shell === "old" ? 36 : 12, st: 0, speed: 0.3, size: 1.2, area: [8, 0, 6] });
    if (f.back) b.emit("supply", { at: [-3.5, 0.2, -2.3], dir: [0.4, 1, 0.3], len: 3, spread: 0.5, n: 30, st: 0, speed: 0.5, size: 1.2 });
    b.emit("cool", { at: [0, roofY(0) + 2.2, 0], dir: [0.4, -1, 0], len: 2.0, spread: 0.3, n: 40, st: 0, speed: 0.25, size: 0.9, area: [15, 0, 12], legend: false });
    FLOORS.forEach(([id, y]) => b.slab(id, [0, y + 0.02, 0], [W, 2.76, D], 0xff8a4d, { opacity: 0.1 }));
    b.slab("leak", [0, YB, 0], [W, 0.001, D], 0x3a9bff, { opacity: 0 });

    b.label(f.back ? "Heat back on" : "Furnace off", [-3.5, 0.1, -2.3], 0, { key: true });
    b.label(f.burst ? "Split pipe" : f.frozen ? "Ice in the pipe" : "Pipe in an outside wall", BURST, 0, { key: true });
    b.label(L.water === "off" ? "Main valve shut, lines drained" : "Main water valve", [AT.meter[0] - 0.5, YB + 0.7, 3.4], 0, { key: true });
    b.label("Heat leaving", [0, Y3 + 1.2, 0], 0); b.label("Coldest spot", BURST, 1); b.label("Water runs down inside the wall", [-4.0, Y1 + 1.5, 1.6], 2);
  },
  sim: {
    hazards: ["frozen-pipes"], go: "Run the weekend", levers: COLD_LEVERS, state: defaults(COLD_LEVERS), best: { shell: "tight", water: "off", alert: "phone" },
    cam: { at: [-0.5, Y1 + 0.8, 0], dist: 19, az: -0.75, el: 0.28 },
    clock: coldClock,
    gauges: [
      { id: "tin", name: "Indoors", min: -35, max: 22, fmt: (c) => Math.round(c) + " °C", tone: (c) => (c > 12 ? "ok" : c > 3 ? "warn" : "bad") },
      { id: "pipe", name: "Coldest pipe", min: -35, max: 22, fmt: (c, f) => (COLD.sim.state.water === "off" ? "Empty" : Math.round(c) + " °C" + (f.burst ? ", split" : f.frozen ? ", freezing" : "")), tone: (c, f) => (COLD.sim.state.water === "off" ? "off" : f.burst ? "bad" : c > 4 ? "ok" : c > 0 ? "warn" : "bad") },
      { id: "leak", name: "Water lost", max: 22000, fmt: (l) => (l < 1 ? "None" : num(l) + " L"), tone: (l) => (l < 1 ? "ok" : "bad") }
    ],
    chart: { id: "tin", name: "Indoor temperature", min: -35, max: 22, lines: [[0, "Freezing"], [10, "Alert level"]] },
    run: runCold,
    paint(f, dyn) {
      const c = mix(0x4da3ff, 0xff8a4d, (f.v.tin + 5) / 26);
      FLOORS.forEach(([id]) => dyn(id, { color: c, opacity: 0.13 }));
      dyn("leak", { h: Math.min(0.3, f.v.leak / 80000), opacity: f.v.leak < 1 ? 0 : 0.44 });
    }
  }
};
COLD.sim.cur = runCold(COLD.sim.state).frames[0];

export const WHATIF = {
  id: "whatif", name: "What if?", group: "Overview", pick: "Scenario",
  icon: "M12 3v3M12 18v3M3 12h3M18 12h3M5.6 5.6l2.1 2.1M16.3 16.3l2.1 2.1M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8z",
  summary: "Simulations you can run. Set up the house, start the clock and watch what happens. Then change one thing and run it again to see what that one part is worth.",
  variants: [STORM, CO, COLD]
};
