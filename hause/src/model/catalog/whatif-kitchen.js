// Three kitchen fires for "What if?", in one kitchen that can be seen finished or as an x-ray: oil in a pan, a fire
// behind an oven or microwave door, and the wrong burner turned on under a towel. One unit is 20 cm.
import { WHATIF } from "./whatif.js";
import { defaults, mix, tracker } from "./sim-kit.js";
import { cabinet, counter, front, hood, outlet, range } from "./finish-kit.js";

const XA = -7, XB = 7, ZB = -1.8, ZW = 5.4, TOP = 12, CT = 4.52, HOOD = 7.9;
const PAN = [-0.95, CT + 0.1, 0.72], MW = [4.5, CT + 0.95, -0.55], EDGE = 0xa88a62, STEEL = 0xb9c0c4, DARK = 0x2a3138, WHITE = 0xe4e7e6;
const OWN = { home: { target: [0, 5.4, 0.8], az: 0.42, el: 0.24, dist: 27 } };
const STOPS = ["Finished", "Range off", "Cabinets off", "See inside"];
const mmss = (t) => { const s = Math.round(t * 60); return "Minute " + Math.floor(s / 60) + ":" + String(s % 60).padStart(2, "0"); };
const pct = (p) => (p < 3 ? "Clear" : p < 99.5 ? Math.round(p) + "% smoke" : "Full of smoke");
const smokeGauge = (id, name) => ({ id, name, max: 100, fmt: pct, tone: (p) => (p < 12 ? "ok" : p < 45 ? "warn" : "bad") });

/* ------------------------------------------------------------------ the kitchen as an x-ray */
function xray(b, { mw = true, ovenOpen = false, door = null } = {}) {
  const w = 0x46525e, line = 0x6b7b8a;
  b.box([0, -0.06, (ZB + ZW) / 2], [XB - XA, 0.1, ZW - ZB], 0x2c343c, { wire: true, edge: 0x8a9aa8 }); b.slab("floor", [0, -0.1, (ZB + ZW) / 2], [XB - XA, 0.1, ZW - ZB], 0x5c7488, { opacity: 0.25 });
  for (let x = XA; x <= XB; x += 2) b.line([[x, 0, ZB], [x, TOP, ZB]], w);
  b.line([[XA, TOP, ZW], [XA, TOP, ZB], [XB, TOP, ZB]], line); b.line([[XA, 0, ZW], [XA, TOP, ZW]], line); b.line([[XB, 0, ZB], [XB, TOP, ZB]], line);
  if (door) { b.line([[XA, 0, 2.2], [XA, 10, 2.2], [XA, 10, 4.6], [XA, 0, 4.6]], 0xd9dcd6); if (door === "shut") b.box([XA, 5, 3.4], [0.16, 9.9, 2.3], 0x5fe07a, { wire: true, edge: 0x5fe07a }); else b.box([XA - 1.2, 5, 2.2], [2.3, 9.9, 0.16], 0x8a7078, { wire: true, edge: 0xc79aa6 }); }
  // cabinets either side, below and above, and the counter over them
  for (const x of [-4.48, 4.48]) { b.box([x, 2.2, -0.05], [5.0, 4.3, 3.2], EDGE, { wire: true, edge: EDGE }); b.box([x, CT - 0.08, 0], [5.05, 0.16, 3.4], WHITE); b.box([x, 9.1, -0.85], [5.0, 4.0, 1.8], EDGE, { wire: true, edge: EDGE }); }
  b.box([0, HOOD + 0.45, -0.3], [3.8, 0.9, 2.8], STEEL, { wire: true, edge: STEEL }); b.box([0, HOOD + 0.05, -0.2], [3.3, 0.08, 2.0], 0x59636e); b.box([0, 10.6, -1.0], [1.1, 3.3, 0.9], 0x59636e, { wire: true, edge: 0x8f9aa6 });
  // the range: outline, oven and four rings
  b.box([0, 2.25, -0.05], [3.86, 4.4, 3.3], STEEL, { wire: true, edge: STEEL }); b.box([0, 2.4, -0.1], [3.1, 2.3, 2.7], 0x8a9aa8, { wire: true, edge: 0x8a9aa8 }); for (const y of [2.0, 2.9]) b.box([0, y, -0.1], [3.0, 0.04, 2.5], 0x59636e, { wire: true, edge: 0x7d8894 });
  b.box([0, CT - 0.04, 0], [3.86, 0.1, 3.4], DARK); for (const [x, z, r] of [[-0.95, 0.72, 0.62], [0.95, 0.72, 0.5], [-0.95, -0.78, 0.45], [0.95, -0.78, 0.62]]) b.cyl([x, CT + 0.03, z], r, 0.03, 0x59636e, { seg: 26 });
  if (ovenOpen) b.box([0, 1.15, 2.9], [3.7, 0.18, 2.6], STEEL, { wire: true, edge: 0xffb347 }); else b.box([0, 2.45, 1.66], [3.7, 2.6, 0.16], STEEL, { wire: true, edge: STEEL });
  if (mw) b.box(MW, [2.5, 1.5, 1.9], STEEL, { wire: true, edge: STEEL });
}
// a fire is a few flames side by side, at different depths, with smoke rising off the top
const fireAt = (b, [x, y, z], h, w = 0.5, { smoke = true, n = 3 } = {}) => {
  for (let i = 0; i < n; i++) { const k = n < 2 ? 0 : i / (n - 1) - 0.5; b.flame([x + k * w * 1.5, y, z + (i % 2 ? 0.12 : -0.12) * w], h * (i === n >> 1 ? 1 : 0.68 + (i % 3) * 0.1), Math.max(0.7, w * 1.9), { seed: x + i * 2.3 + 11 }); }
  if (smoke) b.flame([x, y + h * 0.6, z - 0.1], h * 0.9 + 2.6, w * 2 + 1.6, { smoke: true, seed: x + 20 });
};
const smokeAt = (b, at, h, w = 1.6) => b.flame(at, h, w, { smoke: true, seed: at[0] + 31 });
// the smoke under the ceiling: it is drawn over the finished room as well
const cloud = (b, id = "smoke") => b.slab(id, [0, TOP - 0.05, (ZB + ZW) / 2 + 0.05], [XB - XA - 0.1, 0.01, ZW - ZB - 0.1], 0x6f757b, { opacity: 0, hang: true, over: true });
const layer = (p) => ({ h: 0.05 + (p / 100) * 9.5, opacity: p < 3 ? 0 : 0.16 + (p / 100) * 0.5, show: p >= 3 });

/* ------------------------------------------------------------------ the same kitchen, finished */
function solid(f, { mw = "shut", oven = "shut", door = null, glow = 0, charred = 0, unplugged = false } = {}) {
  const zm = (ZB + ZW) / 2, d = ZW - ZB, wall = { name: "Painted drywall" };
  f.box(3, [0, TOP / 2, ZB - 0.05], [XB - XA, TOP, 0.12], "wall", wall); f.box(3, [0, -0.05, zm], [XB - XA, 0.1, d], "floor", { name: "Finished floor" }); f.box(3, [0, (CT + 7.1) / 2, ZB + 0.05], [XB - XA, 7.1 - CT, 0.1], "tile", { name: "Tile backsplash" });
  if (!door) f.box(3, [XA - 0.06, TOP / 2, zm], [0.12, TOP, d], "wall", wall);
  else { f.box(3, [XA - 0.06, TOP / 2, 0.2], [0.12, TOP, 4.0], "wall", wall); f.box(3, [XA - 0.06, TOP / 2, 5.0], [0.12, TOP, 0.8], "wall", wall); f.box(3, [XA - 0.06, 11, 3.4], [0.12, 2, 2.4], "wall", wall); for (const z of [2.12, 4.68]) f.box(3, [XA + 0.02, 5, z], [0.16, 10, 0.2], "white", { name: "Door frame" }); f.box(3, [XA + 0.02, 10.1, 3.4], [0.16, 0.2, 2.76], "white", { name: "Door frame" });
    const D = { name: "Kitchen door" }; if (door === "shut") { f.box(3, [XA - 0.04, 5, 3.4], [0.16, 9.9, 2.34], "white", D); f.cyl(3, [XA + 0.16, 4.8, 4.3], 0.1, 0.2, "brass", { ...D, axis: "x" }); } else f.box(3, [XA - 1.2, 5, 2.24], [2.3, 9.9, 0.16], "white", D); }
  for (const x of [-4.48, 4.48]) { cabinet(f, { x, w: 5.0, y0: 0, y1: 4.35, z0: ZB + 0.05, z1: 1.45, n: 2, drawer: true }); counter(f, x - 2.53, x + 2.53, CT - 0.08, ZB + 0.05, 1.68); cabinet(f, { x, w: 5.0, y0: 7.1, y1: 11.2, z0: ZB + 0.05, z1: 0.05, n: 2, kick: false, upper: true }); }
  range(f, { zb: ZB + 0.1, zf: 1.5, fuel: "electric", parts: false, potAt: false, on: glow, doorOpen: oven === "open" }); hood(f, { y: HOOD, zb: ZB + 0.05, zf: 1.0, top: 11.2, parts: false }); outlet(f, 5.9, 5.6, ZB + 0.12);
  if (mw) { const o = { name: "Microwave" }, z1 = MW[2] + 0.95;
    f.box(1, [MW[0], MW[1], MW[2]], [2.5, 1.5, 1.9], "steel", o); f.box(1, [MW[0] + 0.98, MW[1], z1 + 0.03], [0.5, 1.4, 0.06], "black", o); f.box(1, [MW[0] + 0.98, MW[1] + 0.45, z1 + 0.07], [0.34, 0.16, 0.02], mw === "off" || unplugged ? "gap" : "led", o);
    if (mw === "open") { f.box(1, [MW[0] - 0.25, MW[1], z1 + 0.02], [1.85, 1.25, 0.05], "gap", o); f.box(1, [MW[0] - 1.22, MW[1], z1 + 0.95], [0.12, 1.4, 1.85], "black", { name: "Microwave door" }); } else { f.box(1, [MW[0] - 0.25, MW[1], z1 + 0.05], [1.9, 1.4, 0.1], "black", { name: "Microwave door" }); f.cyl(1, [MW[0] + 0.62, MW[1], z1 + 0.2], 0.05, 1.0, "chrome", { name: "Microwave door handle" }); }
    if (unplugged) { f.cyl(1, [6.3, CT + 0.06, 0.2], 0.05, 1.5, "dark", { name: "Cord, unplugged", axis: "z" }); f.box(1, [6.3, CT + 0.1, 1.0], [0.22, 0.18, 0.26], "dark", { name: "Plug" }); } else { f.box(1, [5.9, 5.74, ZB + 0.26], [0.2, 0.2, 0.2], "dark", { name: "Plug" }); } }
  if (charred) { f.box(2, [0, (CT + HOOD) / 2, ZB + 0.12], [charred > 1 ? 7 : 3.4, HOOD - CT, 0.03], "soot", { name: "Soot" }); f.box(1, [0, HOOD + 0.5, 1.06], [3.8, 0.9, 0.05], "soot", { name: "Soot" }); if (charred > 1) for (const x of [-4.48, 4.48]) f.box(2, [x, 9.1, 0.3], [5.0, 4.0, 0.04], "char", { name: "Burned cupboard doors" }); }
}
const skillet = (f, lid) => { const [x, y, z] = PAN, o = { name: "Frying pan" }; f.cyl(1, [x, y + 0.17, z], 0.62, 0.34, "iron", { ...o, r2: 0.74 }); f.cyl(1, [x, y + 0.33, z], 0.68, 0.03, "oil", { name: "Oil" }); f.box(1, [x - 1.35, y + 0.27, z + 0.35], [1.4, 0.1, 0.17], "dark", { ...o, rot: [0, 0.25, 0] }); if (lid) { f.cyl(1, [x, y + 0.42, z], 0.8, 0.13, "steel", { name: "Lid", r2: 0.6 }); f.cyl(1, [x, y + 0.56, z], 0.13, 0.16, "dark", { name: "Lid" }); } };

/* ------------------------------------------------------------------ 1. oil in a pan */
const SMOKES = 210, CATCHES = 410;
const OIL_LEVERS = [
  { id: "act", name: "What you do", def: "water", opts: [["none", "Nobody is there"], ["water", "Throw water on it"], ["carry", "Carry it to the sink"], ["ext", "Spray it from close up"], ["lid", "Burner off, lid on"]] },
  { id: "when", name: "When you act", def: "flame", opts: [["haze", "At the first smoke"], ["flame", "When it catches fire"], ["late", "A minute later"]] },
  { id: "lid", name: "Where the lid is", def: "far", opts: [["near", "Beside the stove"], ["far", "In a low cupboard"]] },
  { id: "filter", name: "Hood filter", def: "greasy", opts: [["clean", "Clean"], ["greasy", "Thick with grease"]] }
];
function runOil(L) {
  const dt = 1 / 30, T = 12, frames = [], events = [], once = tracker(events);
  let temp = 20, smoke = 0, h = 0, on = true, lit = null, haze = null, done = false, lid = false, hoodOn = false, cup = false, floor = false, hurt = false, left = false, near = false, burst = 0, wet = false;
  for (let i = 0; i <= Math.round(T / dt); i++) {
    const t = i * dt;
    temp += (on ? (580 - temp) / 5.5 : -(temp - 20) / 9) * (i ? dt : 0); if (lit != null && !lid) temp = Math.max(temp, CATCHES);
    if (!i) once("on", i, "Oil goes in the pan and the burner goes on high. The cook turns away.", "info");
    if (temp >= SMOKES && haze == null) { haze = t; once("haze", i, "The oil starts to smoke. This is the warning. It is not burning yet.", "warn"); }
    if (on && temp >= CATCHES && lit == null) { lit = t; once("lit", i, "The oil catches fire by itself. No flame had to touch it.", "bad"); }
    // the moment somebody acts
    const start = L.when === "haze" ? (haze == null ? null : haze + 0.4) : lit == null ? null : lit + (L.when === "flame" ? 0.1 : 1.2);
    const at = start == null ? null : start + (L.act === "lid" && lit != null && L.lid === "far" ? 0.6 : 0);
    if (L.act === "lid" && lit != null && L.lid === "far" && !done && t >= start) once("look", i, "Someone digs through a low cupboard for a lid while the flames grow.", "warn");
    if (L.act !== "none" && !done && at != null && t >= at) {
      done = true; const fire = lit != null;
      if (!fire) {
        on = L.act === "water";
        if (L.act === "water") { hurt = wet = true; burst = 0.5; lit = t; once("spit", i, "Water hits oil that is far hotter than boiling. It bursts into steam and throws oil on hands, face and burner. The oil on the burner lights.", "bad"); }
        else if (L.act === "carry") { hurt = true; once("slop", i, "The pan tips on the way. Oil at more than 200 degrees runs over a hand and the floor.", "bad"); }
        else once("safe", i, L.act === "lid" ? "The burner goes off and a lid goes on. It never catches fire." : "There is no fire to spray. Turning off the burner ends it.", "ok");
      } else if (L.act === "water") { hurt = wet = cup = true; burst = 1; h = 2.4; once("boom", i, "The water sinks under the oil, flashes to steam and throws burning oil across the room. The cupboards are on fire.", "bad"); }
      else if (L.act === "carry") { hurt = floor = true; once("drop", i, "The flames blow back over the arms. The pan drops, and burning oil runs across the floor.", "bad"); }
      else if (h > 1.05) { left = true; once("big", i, "It is too big now. Everyone gets out, closes the door behind them and calls 911 from outside.", "warn"); }
      else if (L.act === "ext") { near = true; on = false; lid = true; once("jet", i, "The jet hits the oil from close up. The fire goes out, but some burning oil lands on the counter.", "warn"); }
      else { on = false; lid = true; near = h > 0.6; once("lid", i, "A lid slides over the pan from the front and the burner goes off. The fire has no air.", "ok"); }
    }
    if (L.act === "none" && lit != null && t > lit + 3) once("alone", i, "Nobody has noticed. The kitchen door is still open.", "bad");
    const burning = lit != null && !lid;
    if (burning) { h = Math.min(2.4, h + (h ? 1.0 : 0) * dt); if (!h) h = 0.25; } else h = Math.max(0, h - 6 * dt);
    burst = Math.max(0, burst - dt);
    if (h >= (L.filter === "greasy" ? 0.7 : 1.3) && !hoodOn) { hoodOn = true; once("hood", i, L.filter === "greasy" ? "Flames touch the hood. The grease in the filter lights and carries the fire up the duct." : "Flames wrap around the hood.", "bad"); }
    if ((h >= 1.6 || (hoodOn && L.filter === "greasy" && lit != null && t > lit + 1.4)) && !cup) { cup = true; once("cup", i, "The cupboards beside the stove are burning.", "bad"); }
    const rate = (burning ? h * 13 : 0) + (cup ? 16 : 0) + (floor ? 14 : 0) + (hoodOn && lid ? 6 : 0);
    if (i) smoke = Math.max(0, Math.min(100, smoke + (rate + (temp > SMOKES && !burning && !lid ? 2.2 : 0) - (rate ? 0 : smoke * 0.18)) * dt));
    if (smoke >= 45) once("fill", i, "Smoke fills the top half of the kitchen and starts down the hall.", "bad");
    if (smoke >= 99) once("full", i, "The whole kitchen is on fire.", "bad");
    if (lid && t > at + 1.5) once("wait", i, "The lid stays on. Lifting it now would let air in, and the oil is still hot enough to light again.", "info");
    frames.push({ t, v: { temp, h, smoke }, lid, on, hoodOn, cup, floor, left, burst: burst > 0, wet,
      ph: [L.act, lid ? "l" : "", on ? 1 : 0, temp >= SMOKES ? 1 : 0, lit != null && !lid ? 1 + Math.min(4, Math.floor(h / 0.4)) : 0, hoodOn ? 1 : 0, cup ? 1 : 0, floor ? 1 : 0, burst > 0 ? 1 : 0, left ? 1 : 0, L.filter[0], done ? 1 : 0].join("") });
  }
  const end = frames[frames.length - 1], cool = " Hold a burn under cool running water for 20 minutes. No ice and no butter.";
  const tip = L.act === "water" ? "Never use water on oil. Turn off the burner, slide a lid on and leave it there until the pan is cold." + cool
    : L.act === "carry" ? "Leave the pan where it is. Turn off the burner and cover it." + cool
      : L.act === "none" ? "Stay in the kitchen while oil is heating. If you have to leave, turn the burner off first."
        : L.act === "ext" && lit != null ? "Fire services do not agree on this one. Several say never to spray burning oil, because the jet can spread it. A lid comes first. If you cannot use one, get out and call 911."
          : L.when !== "haze" ? "Smoke came first, minutes before the fire. Turning the burner down at the first smoke means there is never a fire." : L.lid === "far" ? "It worked this time without hurrying. Keep a lid that fits beside the stove, so that it always does." : "";
  const out = lit == null ? (hurt ? { tone: "bad", title: "No fire, but a bad burn", text: "Hot oil holds far more heat than boiling water, and it sticks to skin. The pan did not have to move." } : { tone: "ok", title: "There was never a fire", text: "The oil smoked and the heat went off in time. Let the pan cool where it is, with the lid on." })
    : L.act === "water" ? { tone: "bad", title: "One cup of water did this", text: "Water turns to about 1,700 times as much steam. Under burning oil, that works like an explosion. The kitchen is burning and the cook is hurt." }
      : L.act === "carry" ? { tone: "bad", title: "Now the floor is burning too", text: "The fire was in one pan. Now it is on the floor, between the cook and the way out." }
        : left ? { tone: "warn", title: "Everyone is out, the kitchen is lost", text: "One minute made it too big for a lid. Leaving was the right choice. The closed door slows the smoke down." }
          : lid && hoodOn ? { tone: "warn", title: "The pan is out, the hood is not", text: "The fire got into the grease above the stove, where nobody can see it. Get everyone out and call 911. It can burn on inside the duct." }
            : L.act === "ext" ? { tone: "warn", title: "Out this time, but it was a gamble", text: "The spray threw burning oil onto the counter. If the cupboards had caught, there would have been no second try." }
              : lid ? { tone: near ? "warn" : "ok", title: near ? "Out, but only just" : "Out in seconds", text: near ? "The flames had almost reached the hood while someone looked for a lid." : "The lid cut off the air. Leave it on until the pan is cold, and have the fire department check the hood and duct." }
                : { tone: "bad", title: "The kitchen is gone", text: "It took about " + Math.round(lit) + " minutes of heating, and then only a few more for the cupboards to catch." };
  if (end.v.smoke > 45 && L.act === "none") out.text += " Smoke is now moving through the rest of the house.";
  return { frames, events, out: { ...out, tip } };
}
// the pan cut open and drawn large, in front of the lower cupboards on the left
const BIG = [-4.6, 1.2, 3.6];
function bigPan(b, f, L) {
  const [x, y, z] = BIG, hot = f.v.temp, lit = f.v.h > 0.02;
  b.box([x, y, z], [3.6, 0.14, 1.3], 0x59636e); for (const e of [-1, 1]) b.box([x + e * 1.8, y + 0.7, z], [0.12, 1.5, 1.3], 0x59636e); b.line([[x + 1.9, y + 1.45, z], [PAN[0] - 0.5, PAN[1] + 0.1, PAN[2] + 0.4]], 0xc8f53c);
  if (f.on) for (let i = 0; i < 5; i++) b.glow([x - 1.3 + i * 0.65, y - 0.3, z], [0.34, 0.1, 0.8], 0xff5a2a);
  const w = f.wet, oy = y + 0.07 + (w ? 0.26 : 0); if (w) { b.box([x, y + 0.2, z], [3.44, 0.24, 1.2], 0x4aa8ff); b.emit("steam", { at: [x, y + 0.2, z + 0.65], dir: [0, 1, 0], len: 1.5, spread: 0.2, n: 90, st: 0, speed: 1.4, size: 1.6, area: [3, 0.1, 0.1] }); }
  b.box([x, oy + 0.33, z], [3.44, 0.62, 1.2], mix(0xe8c24a, 0xd9541e, (hot - 60) / 360));
  if (hot >= SMOKES && !f.lid && !lit) b.emit("smoke", { at: [x, oy + 0.7, z], dir: [0, 1, 0], len: 1.6, spread: 0.2, n: 50, st: 0, speed: 0.35, size: 1.3, area: [3, 0.1, 0.8] });
  if (lit) b.emit("fire", { at: [x, oy + 0.7, z], dir: [0, 1, 0], len: w ? 2.6 : 1.3, spread: w ? 0.8 : 0.15, n: w ? 170 : 130, st: 0, speed: 1.0, size: 1.7, area: [3.1, 0.05, 0.9] });
  if (f.lid && L.act !== "ext") b.box([x, y + 1.52, z], [4.0, 0.14, 1.5], WHITE);
  b.label("The pan, cut open", [x - 1.8, y + 1.45, z + 0.6], 0, { key: true }); b.label(w ? "Water under the oil" : hot < 60 ? "Oil, still cool" : lit ? "Vapour burns, not the liquid" : "Oil, about " + Math.round(hot / 10) * 10 + " °C", [x + 0.5, w ? y + 0.2 : oy + (lit ? 0.75 : 0.3), z + 0.7], 0, { key: true });
}
const OIL = {
  id: "oil-fire", name: "Kitchen: oil on fire", own: OWN,
  blurb: "A pan of oil heats on a burner while the cook looks away. Choose what somebody does, when they do it, and where the lid is. Then run twelve minutes. Slide to See inside to watch the pan cut open.",
  facts: [["It smokes", "At about 200 °C, minutes before it burns"], ["It catches fire by itself", "At a little over 400 °C, with no flame near it"], ["What puts it out", "A lid. It takes the air away"], ["Never", "Water, and never carry the pan"]],
  steps: [
    { t: "Smoke is the warning", d: "Oil does not boil like water. It keeps getting hotter. First it shimmers, then it smokes, and then it lights by itself. Turn the burner off at the first smoke and you will never have to fight a fire.", at: [PAN[0], PAN[1] + 0.6, PAN[2]], dist: 11, az: 0.35, el: 0.3 },
    { t: "Slide the lid, do not drop it", d: "Turn off the burner if you can reach it safely. Wear an oven mitt. Slide a lid or a baking sheet over the pan from the front, so that it is between you and the flames. Leave it on until the pan is cold. Lifting it early can start the fire again.", at: [PAN[0], PAN[1] + 0.5, PAN[2]], dist: 9, az: 0.1, el: 0.35 },
    { t: "Why water is the worst choice", d: "Water is heavier than oil, so it sinks. The pan is far hotter than boiling, so the water turns to steam at once and grows to about 1,700 times its size. The steam throws the burning oil out of the pan in small drops, and every drop burns.", at: [BIG[0], BIG[1] + 0.8, BIG[2]], dist: 11, az: 0.2, el: 0.15 },
    { t: "The fire above the stove", d: "Grease collects in the hood filter and the duct. If flames reach it, the fire can move up where you cannot see it. Wash the filter about once a month. After any stove fire, call the fire department, even if it looks out.", at: [0, HOOD + 0.4, 0.6], dist: 12, az: 0.5, el: 0.1 },
    { t: "When to stop trying", d: "If there is no lid at hand, if the flames reach the hood, or if you feel unsure, stop. Get everyone out, close the kitchen door behind you and call 911 from outside. A kitchen can be replaced.", at: [0, 6, 1], dist: 19, az: 0.5, el: 0.2 }
  ],
  watch: ["Oil that shimmers or smokes", "A pan on high while you do something else", "No lid within reach of the stove", "A hood filter that feels sticky", "Pan handles that stick out over the edge", "Loose sleeves near a burner"],
  build(b) {
    const f = OIL.sim.cur, L = OIL.sim.state, [x, y, z] = PAN, lit = f.v.h > 0.02 && !f.lid, h = Math.max(1.1, Math.min(6, f.v.h * 5));
    xray(b); if (f.on) b.cyl([x, CT + 0.05, z], 0.6, 0.04, 0xff5a2a, { glow: true, edge: false, seg: 26 });
    b.cyl([x, y + 0.17, z], 0.72, 0.34, 0x59636e, { wire: true, edge: WHITE, seg: 26 }); b.cyl([x, y + 0.14, z], 0.66, 0.2, mix(0xe8c24a, 0xd9541e, (f.v.temp - 60) / 360), { seg: 26, edge: false }); b.box([x - 1.35, y + 0.27, z + 0.35], [1.3, 0.09, 0.16], DARK);
    if (f.lid && L.act !== "ext") b.cyl([x, y + 0.42, z], 0.8, 0.13, WHITE, { seg: 26 }); else if (L.lid === "near") b.cyl([2.7, CT + 0.08, 0.9], 0.8, 0.12, 0x5fe07a, { seg: 26 }); else b.cyl([3.6, 0.9, 0.5], 0.8, 0.12, 0xffb347, { seg: 26 });
    if (lit) fireAt(b, [x, y + 0.32, z + 0.1], h, 0.55 + f.v.h * 0.25); else if (f.v.temp >= SMOKES && !f.lid) smokeAt(b, [x, y + 0.3, z + 0.2], 4.2, 3);
    if (f.burst) fireAt(b, [x, y + 0.4, z + 0.6], 7, 3.2, { n: 5 });
    if (f.hoodOn) { fireAt(b, [0, HOOD - 0.2, 1.1], 2.0, 0.9, { smoke: false }); if (L.filter === "greasy") b.pipe("fire", [[0, HOOD + 0.8, -1.0], [0, 12.4, -1.0]], { r: 0.3, st: 0, speed: 1.0, legend: false }); }
    if (f.cup) for (const e of [-4, 4]) fireAt(b, [e, 6.9, 0.6], 4.2, 2.2, { n: 4 });
    if (f.floor) { b.box([-1.2, 0.03, 3.2], [3.4, 0.05, 2.0], 0xd9541e); fireAt(b, [-1.2, 0.08, 3.4], 2.6, 1.3, { n: 4 }); }
    bigPan(b, f, L); cloud(b);
    b.label(f.lid ? "Fire out, lid stays on" : lit ? "Burning oil" : f.v.temp >= SMOKES ? "Smoking: turn it off now" : "Oil heating", [x, y + 0.9, z], 0, { key: true }); if (!f.lid || L.act === "ext") b.label(L.lid === "near" ? "Lid, within reach" : "Lid, too far away", L.lid === "near" ? [2.7, CT + 0.3, 0.9] : [3.6, 1.0, 0.6], 0, { key: true });
    b.label("Handle turned in", [x - 1.6, y + 0.4, z + 0.4], 1); b.label("Grease filter", [0, HOOD, 0.8], 3, { key: true }); b.label("Duct to the outside", [0, 11.4, -0.6], 3);
  },
  finish: { stops: STOPS, unit: 5, cam: { at: [0, 5.4, 0.8], dist: 24, az: 0.36, el: 0.2 }, open: () => ({ at: [-0.4, 5.6, 1], dist: 23, az: 0.36, el: 0.2 }), build(f) {
    const c = OIL.sim.cur, L = OIL.sim.state; solid(f, { glow: c.on ? 1 : 0, charred: c.cup ? 2 : c.hoodOn ? 1 : 0 }); skillet(f, c.lid && L.act !== "ext");
    if (!(c.lid && L.act !== "ext") && L.lid === "near") { f.cyl(1, [2.7, CT + 0.08, 0.9], 0.8, 0.13, "steel", { name: "Lid", r2: 0.6 }); f.cyl(1, [2.7, CT + 0.2, 0.9], 0.13, 0.16, "dark", { name: "Lid" }); }
    if (c.floor) f.cyl(1, [-1.2, 0.05, 3.3], 1.6, 0.05, "oil", { name: "Burning oil" });
  } },
  sim: {
    hazards: ["house-fire"], go: "Run twelve minutes", levers: OIL_LEVERS, state: defaults(OIL_LEVERS), best: { act: "lid", when: "haze", lid: "near", filter: "clean" }, cam: { at: [-0.6, 5.6, 1], dist: 21, az: 0.36, el: 0.2 }, clock: mmss,
    gauges: [{ id: "temp", name: "Oil", max: 580, fmt: (t) => Math.round(t / 5) * 5 + " °C", tone: (t) => (t < SMOKES ? "ok" : t < CATCHES - 40 ? "warn" : "bad") }, { id: "h", name: "Flames", max: 2.4, fmt: (h) => (h < 0.03 ? "None" : h.toFixed(1) + " m high"), tone: (h) => (h < 0.03 ? "ok" : h < 0.6 ? "warn" : "bad") }, smokeGauge("smoke", "Kitchen")],
    chart: { id: "temp", name: "Heat of the oil", min: 0, max: 580, lines: [[SMOKES, "It smokes"], [CATCHES, "It catches fire by itself"]] },
    run: runOil, paint(f, dyn) { dyn("smoke", layer(f.v.smoke)); }
  }
};
OIL.sim.cur = runOil(OIL.sim.state).frames[0];

/* ------------------------------------------------------------------ 2. a fire behind a door */
const DOOR_LEVERS = [
  { id: "where", name: "Where it burns", def: "oven", opts: [["oven", "In the oven"], ["micro", "In the microwave"]] },
  { id: "door", name: "The door", def: "open", opts: [["shut", "Stays shut until it is cold"], ["peek", "Opened after two minutes"], ["open", "Opened right away"]] },
  { id: "power", name: "The power", def: "on", opts: [["off", "Turned off"], ["on", "Left running"]] },
  { id: "fuel", name: "How much can burn", def: "lots", opts: [["little", "A small spill"], ["lots", "Old grease or a full bag"]] }
];
function runDoor(L) {
  const dt = 1 / 30, T = 10, frames = [], events = [], once = tracker(events), oven = L.where === "oven", thing = oven ? "oven" : "microwave";
  let air = 100, fire = 0, heat = 1, fuel = L.fuel === "lots" ? 95 : 32, smoke = 0, cup = false, open = false, blast = 0, was = false, again = false, outAt = null;
  for (let i = 0; i <= Math.round(T / dt); i++) {
    const t = i * dt, started = t >= 0.5, off = L.power === "off" && t >= 1, opened = (L.door === "open" && t >= 1.1) || (L.door === "peek" && t >= 3);
    if (!i) once("on", i, oven ? "Dinner goes in. There is spilled fat on the bottom of the oven." : "A bag of popcorn goes in for too long.", "info");
    if (started) once("start", i, "There are flames behind the glass.", "warn");
    if (off) once("off", i, oven ? "The oven is turned off. The door stays between the fire and the room for now." : "The microwave is stopped and unplugged.", "ok");
    if (opened && !open) { open = true; blast = 0.5; again = fire < 40; once("open", i, again ? "The door opens. Fresh air hits hot grease and smoke, and it flares up again." : "The door opens. Air rushes in and the flames jump out at face height.", "bad"); }
    if (i) {
      if (open) air = 100; else air = Math.max(8, Math.min(100, air - (fire / 100) * 95 * dt + (100 - air) * 0.035 * dt));
      heat = off && !open ? heat * Math.exp(-dt / 3.2) : off ? heat * Math.exp(-dt / 8) : 1;
      const want = started && fuel > 0 && heat > 0.12 ? (open ? 100 : Math.max(L.power === "on" ? 12 : 0, Math.min(100, (air - 22) * 1.5))) : 0;
      fire += (want - fire) * Math.min(1, 3.2 * dt); if (fire < 1.5 && !want) fire = 0;
      fuel = Math.max(0, fuel - (fire / 100) * 20 * dt); blast = Math.max(0, blast - dt);
      if (open && t > 5 && L.fuel === "lots" && !cup) { cup = true; once("cup", i, "The cupboards " + (oven ? "beside the range" : "above the microwave") + " are burning.", "bad"); }
      const rate = open ? fire * 0.14 + (cup ? 12 : 0) : fire * 0.03; smoke = Math.max(0, Math.min(100, smoke + (rate - (rate > 0.4 ? 0 : smoke * 0.1)) * dt));
    }
    if (!open && started && air < 45) once("air", i, "The fire is using up the air inside. The flames sink.", "ok");
    if (fire > 20) was = true;
    if (was && !fire && outAt == null) { outAt = t; once("out", i, open ? "The grease has burned away. The fire goes out by itself." : "The flames are out. The " + thing + " is still very hot, so the door stays shut.", open ? "warn" : "ok"); }
    if (!open && L.power === "on" && t > 4) once("smoulder", i, "The " + thing + " is still heating. The food keeps smouldering and smoke leaks out around the door.", "warn");
    if (smoke >= 45) once("fill", i, "Smoke fills the top half of the kitchen.", "bad");
    frames.push({ t, v: { fire, air, smoke }, open, off, cup, blast: blast > 0, started,
      ph: [L.where[0], open ? 1 : 0, off ? 1 : 0, cup ? 1 : 0, blast > 0 ? 1 : 0, fire < 2 ? 0 : fire < 30 ? 1 : fire < 70 ? 2 : 3, air > 60 ? 2 : air > 35 ? 1 : 0, L.fuel[0]].join("") });
  }
  const cool = "If your clothes catch fire, stop, drop to the floor, cover your face and roll.";
  const out = L.door === "shut" ? (L.power === "off" ? { tone: "ok", title: "The door put it out", text: "Nobody touched the fire. It used up the air inside and stopped. Leave the door shut until the " + thing + " is cold, then have it checked before you use it again." }
    : { tone: "warn", title: "Trapped, but still smouldering", text: "The door held the fire in. But the heat is still on, so it cannot finish. Smoke keeps leaking into the room." })
    : cup ? { tone: "bad", title: "Out of the box and into the kitchen", text: "The fire was shut in a metal box. Opening the door gave it air and let it reach the cupboards. Get everyone out, close the kitchen door and call 911." }
      : again && L.fuel === "little" ? { tone: "warn", title: "It flared up again", text: "The flames had gone, but the grease was still hot enough to burn. It only needed air. This time the spill was small." }
        : { tone: "bad", title: "Flames in the face", text: "The door was the only thing between the fire and the person in front of it. It burned out by itself, but it did not have to burn anyone." };
  const tip = L.door !== "shut" ? "Keep the door shut and turn it off. A closed door is the best tool you have here. " + cool : L.power === "on" ? (oven ? "Turn the oven off. If you cannot get close, turn off its breaker." : "Press stop and pull the plug, if you can reach it without leaning over the microwave.") + " If it does not go out, get everyone out and call 911."
    : L.fuel === "lots" ? "Wipe up spills once the oven is cool. Less grease means a smaller fire, or none." : "";
  return { frames, events, out: { ...out, tip } };
}
const DOORF = {
  id: "oven-fire", name: "Kitchen: oven or microwave fire", own: OWN,
  blurb: "There are flames behind the glass. Most people want to open the door and look. Choose what they do with the door and the power, then run ten minutes and watch the air inside.",
  facts: [["The rule", "Door shut, power off"], ["What puts it out", "It runs out of air by itself"], ["When to open it", "When it is completely cold"], ["Afterward", "Have it checked before you use it again"]],
  steps: [
    { t: "The door is your lid", d: "An oven and a microwave are metal boxes. With the door shut, a fire inside can only use the air that is already there. When most of that is gone, the flames sink and go out. You do not have to fight it. You have to leave it alone.", at: [0, 2.6, 1.4], dist: 13, az: 0.4, el: 0.15 },
    { t: "Take the heat away too", d: "Turn the oven off. If you cannot reach the controls, use its breaker. For a microwave, press stop and pull the plug if you can do it safely. While it is still heating, food and grease can keep smouldering even with very little air.", at: [5.4, 5.5, 0], dist: 12, az: 0.3, el: 0.2 },
    { t: "Why opening it is dangerous", d: "The box is full of hot smoke that can burn, and it is short of air. Open the door and the air rushes in. The flames jump out at the height of your face and your sleeves. The same thing can happen minutes after the flames have gone.", at: [0, 3, 2.6], dist: 13, az: 0.55, el: 0.2 },
    { t: "How it starts", d: "In an oven it is usually spilled fat, or paper or a towel left inside. In a microwave it is often food heated for too long, or metal such as foil, a spoon or a bag tie. Look inside before you turn on any oven, and stay in the kitchen when the microwave is running.", at: [MW[0], MW[1], MW[2]], dist: 11, az: 0.3, el: 0.2 }
  ],
  watch: ["Grease or crumbs on the oven floor", "Pans, paper or toys stored in the oven", "Foil, metal trim or a bag tie in the microwave", "Popcorn or potatoes left with nobody watching", "A microwave that sparks when it is empty"],
  build(b) {
    const f = DOORF.sim.cur, L = DOORF.sim.state, oven = L.where === "oven", at = oven ? [0, 1.4, 0] : [MW[0] - 0.25, MW[1] - 0.6, MW[2]], big = f.v.fire / 100;
    xray(b, { ovenOpen: oven && f.open });
    // the air left inside, as a blue block that shrinks, and the spill or the bag
    const s = oven ? [3.0, 2.1, 2.6] : [1.8, 1.3, 1.7]; b.slab("air", oven ? [0, 1.3, -0.1] : [MW[0] - 0.25, MW[1] - 0.65, MW[2]], s, 0x4aa8ff, { opacity: 0.3 });
    if (oven) { b.box([0, 1.28, 0.1], [L.fuel === "lots" ? 2.4 : 1.0, 0.07, L.fuel === "lots" ? 1.7 : 0.8], 0xb8792a); b.box([0, 2.25, -0.1], [1.7, 0.5, 1.4], 0x59636e); if (!f.off) for (const z of [-0.9, 0.7]) b.box([0, 1.14, z], [2.7, 0.07, 0.07], 0xff5a2a, { glow: true, edge: false }); }
    else { b.box([at[0], at[1] + 0.35, at[2]], [L.fuel === "lots" ? 1.2 : 0.7, 0.55, 0.8], 0xd9b98a); if (f.off) b.wire("wire", [[MW[0] + 1.2, MW[1] - 0.6, -1.3], [6.3, CT + 0.1, 0.2], [6.3, CT + 0.1, 1.0]], { speed: 0 }); else b.wire("wire", [[5.9, 5.7, ZB], [5.9, 5.7, -1.4], [MW[0] + 1.2, MW[1], -1.4]], {}); }
    if (f.open && !oven) b.box([MW[0] - 1.22, MW[1], MW[2] + 1.9], [0.12, 1.4, 1.85], DARK, { wire: true, edge: 0xffb347 });
    if (f.v.fire >= 2) {
      const front = oven ? 1.82 : MW[2] + 1.12, W = oven ? 1.0 : 0.6, tall = oven ? 0.9 + big * 1.2 : 0.6 + big * 0.7;
      if (!f.open) { b.flame([at[0], at[1] + (oven ? 0.2 : 0.05), front], tall, W * 2.1, { seed: 3 }); if (big > 0.3) for (const e of [-0.8, 0.8]) b.flame([at[0] + e * W * 0.6, at[1] + (oven ? 0.2 : 0.05), front], tall * 0.7, W * 1.3, { seed: 5 + e }); smokeAt(b, [at[0], oven ? 3.7 : MW[1] + 0.7, front], 2.6, 1.5); }
      else { fireAt(b, [at[0], at[1], front + 0.1], f.blast ? (oven ? 7 : 5) : tall * 1.7, f.blast ? (oven ? 1.6 : 1.0) : W, { n: f.blast ? 5 : 3 }); b.emit("roomair", { at: [at[0], at[1] + 0.2, at[2] + 6], dir: [0, 0, -1], len: 3.6, spread: 0.6, n: 60, st: 0, speed: 0.9, size: 1.2 }); }
    }
    if (f.cup) for (const e of oven ? [-4, 4] : [4.4]) fireAt(b, [e, 6.9, 0.6], 4.2, 2.2, { n: 4 });
    cloud(b);
    b.label(f.open ? "Air rushes in" : "Air left inside", f.open ? [at[0] - 0.6, at[1] + 0.3, at[2] + 4] : [at[0] - 1.2, at[1] + (oven ? 0.4 : 0.2), at[2] + 0.9], 0, { key: true }); b.label(f.open ? "Door open" : "Door shut", oven ? (f.open ? [1.4, 1.3, 3.6] : [1.6, 3.2, 1.8]) : [MW[0] - 1.2, MW[1] + 0.7, MW[2] + 1.6], 0, { key: true });
    b.label(oven ? (f.off ? "Oven off" : "Oven still on") : f.off ? "Unplugged" : "Still plugged in", oven ? [-1.3, 4.1, 1.8] : [f.off ? 6.3 : 5.9, f.off ? CT + 0.3 : 5.9, f.off ? 1.0 : -1.4], 1, { key: true }); b.label(oven ? "Spilled fat" : "Food, heated too long", [at[0] + 0.5, at[1] + 0.1, at[2] + 0.5], 3);
  },
  finish: { stops: STOPS, unit: 5, cam: { at: [0, 5.4, 0.8], dist: 24, az: 0.36, el: 0.2 }, open: () => ({ at: [-0.4, 5.6, 1], dist: 23, az: 0.36, el: 0.2 }), build(f) {
    const c = DOORF.sim.cur, L = DOORF.sim.state, oven = L.where === "oven";
    solid(f, { mw: !oven && c.open ? "open" : "shut", oven: oven && c.open ? "open" : "shut", unplugged: !oven && c.off, charred: c.cup ? 2 : 0 });
  } },
  sim: {
    hazards: ["house-fire"], go: "Run ten minutes", levers: DOOR_LEVERS, state: defaults(DOOR_LEVERS), best: { door: "shut", power: "off", fuel: "little" }, cam: { at: [1, 4.6, 1], dist: 21, az: 0.36, el: 0.2 }, clock: mmss,
    gauges: [{ id: "fire", name: "Fire", max: 100, fmt: (p) => (p < 2 ? "None" : p < 30 ? "Smouldering" : p < 70 ? "Small" : "Large"), tone: (p) => (p < 2 ? "ok" : p < 70 ? "warn" : "bad") }, { id: "air", name: "Air the fire can use", max: 100, fmt: (p) => Math.round(p) + "%", tone: (p) => (p < 45 ? "ok" : "warn") }, smokeGauge("smoke", "Kitchen")],
    chart: { id: "fire", name: "Size of the fire", min: 0, max: 100, lines: [[30, "Only smouldering below this"]] },
    run: runDoor, paint(f, dyn) { dyn("smoke", layer(f.v.smoke)); dyn("air", { h: (DOORF.sim.state.where === "oven" ? 2.1 : 1.3) * f.v.air / 100, opacity: f.open ? 0.1 : 0.32 }); }
  }
};
DOORF.sim.cur = runDoor(DOORF.sim.state).frames[0];

/* ------------------------------------------------------------------ 3. the wrong burner */
const TOWEL_LEVERS = [
  { id: "near", name: "On and near the stove", def: "stuff", opts: [["stuff", "A towel and a box"], ["clear", "Nothing that burns"]] },
  { id: "alarm", name: "Smoke alarm", def: "off", opts: [["ok", "Working, down the hall"], ["off", "Taken down"]] },
  { id: "act", name: "What you do", def: "open", opts: [["fight", "Try to put it out"], ["open", "Run, door left open"], ["shut", "Get out, door closed"]] }
];
function runTowel(L) {
  const dt = 1 / 30, T = 10, frames = [], events = [], once = tracker(events), stuff = L.near === "stuff";
  let fire = 0, smoke = 0, hall = 0, know = null, acted = false, out = false, shut = false, dead = false, stage = 0, small = false;
  for (let i = 0; i <= Math.round(T / dt); i++) {
    const t = i * dt;
    if (!i) once("on", i, "Someone turns on the wrong burner and goes to the next room.", "info");
    if (stuff && !dead) {
      if (t >= 1) once("brown", i, "The towel on the burner turns brown and starts to smoke.", "warn");
      if (t >= 2) { once("towel", i, "The towel is burning.", "bad"); stage = Math.max(stage, 1); fire = Math.min(100, Math.max(fire, 4) * (1 + 0.75 * dt)); }
      if (t >= 2.7) { once("box", i, "The cereal box beside it catches fire.", "bad"); stage = Math.max(stage, 2); }
      if (fire >= 26) { once("cup", i, "The cupboards are burning.", "bad"); stage = 3; }
      if (fire >= 95) { once("flash", i, "Everything in the kitchen is on fire at once.", "bad"); stage = 4; }
    }
    if (dead) fire = Math.max(0, fire - 60 * dt);
    if (i) { smoke = Math.max(0, Math.min(100, smoke + ((stuff && t >= 1 && !dead ? 3 : 0) + fire * 0.85 - (dead ? smoke * 0.2 : 0)) * dt)); hall = Math.max(0, Math.min(100, hall + ((shut ? 0.02 : 0.42) * Math.max(0, smoke - hall) - (dead ? hall * 0.1 : 0)) * dt)); }
    if (!stuff && t >= 6 && know == null) { know = t; once("glow", i, "Someone comes back, sees the burner glowing and turns it off.", "ok"); }
    if (stuff && know == null) {
      if (L.alarm === "ok" && hall >= 1.5) { know = t; once("alarm", i, "The smoke alarm sounds.", "warn"); }
      else if (hall >= 22) { know = t; once("smell", i, "Someone smells smoke. The hall is already hazy.", "bad"); }
    }
    if (stuff && know != null && !acted && t >= know + 0.4) {
      acted = true;
      if (L.act === "fight") { small = fire < 20; if (small) { dead = true; once("spray", i, "It is still small, and the way out is behind them. An extinguisher puts out the towel and the box.", "ok"); } else once("lose", i, "It is far too big. Turning to leave, they breathe in thick smoke.", "bad"); }
      else { out = true; shut = L.act === "shut"; once("leave", i, shut ? "Everyone gets out and closes the kitchen door on the way. They call 911 from outside." : "Everyone runs out. The kitchen door is left wide open.", shut ? "ok" : "warn"); }
    }
    if (hall >= 60) once("hall", i, "The hall is full of smoke. Nobody could walk out this way now.", "bad");
    if (shut && t > know + 3) once("hold", i, "The closed door is holding the smoke in the kitchen.", "ok");
    frames.push({ t, v: { smoke, hall, fire }, stage: dead ? 0 : stage, brown: stuff && t >= 1, dead, out, shut, hot: !(know != null && !stuff), alarm: L.alarm === "ok" && know != null && stuff,
      ph: [L.near[0], L.alarm, L.act[0], dead ? "d" : stage, t >= 1 ? 1 : 0, out ? 1 : 0, shut ? 1 : 0, know != null ? 1 : 0, hall >= 10 ? 1 : 0].join("") });
  }
  const cup = events.some((e) => /cupboards/.test(e.text)), late = events.some((e) => /smells smoke/.test(e.text));
  const outc = !stuff ? { tone: "ok", title: "A hot burner and nothing to burn", text: "The same mistake was made. With nothing on or near the stove, all that happened was a wasted few minutes of heat." }
    : L.act === "fight" ? (small ? { tone: "warn", title: "Out, with some luck", text: "The alarm sounded early, the fire was still small and there was a clear way out behind them. Take away any one of those and this ends badly." } : { tone: "bad", title: "They stayed too long", text: "By the time anyone knew, the cupboards were burning. No home extinguisher can stop a fire that size." })
      : L.act === "shut" ? { tone: "warn", title: "Everyone is out, and the house has a chance", text: "The kitchen is badly burned. The closed door kept most of the smoke and heat out of the rest of the house." }
        : { tone: "bad", title: "Out, but the whole house is filling", text: "The open door gave the fire air and let the smoke go everywhere. " + (late ? "They were only just in time." : "They got out because the alarm was early.") };
  const tip = !stuff ? "" : late ? "Never take a smoke alarm down because it sounds when you cook. Move it farther from the stove, or use one with a hush button." : L.act === "open" ? "Close the door behind you. It takes one second, and it slows smoke and fire more than anything else you can do on the way out." : cup || L.act === "fight" ? "Keep towels, boxes and wooden spoons at least a metre from the stove. Then a wrong knob is only a wrong knob." : "";
  return { frames, events, out: { ...outc, tip } };
}
const TOWEL = {
  id: "wrong-burner", name: "Kitchen: the wrong burner", own: OWN,
  blurb: "Someone turns the wrong knob. There is a towel on that burner and a cereal box beside it, and nobody is in the room. Choose what is near the stove, whether the alarm works and how people leave.",
  facts: [["Keep clear", "One metre around the stove"], ["Children and pets", "Keep them one metre away too"], ["On the way out", "Close the door behind you"], ["Then", "Call 911 from outside, and stay out"]],
  steps: [
    { t: "One metre, all the way around", d: "Towels, oven mitts, food boxes, wooden spoons, curtains and paper towel can all burn. A burner does not need a flame to light them. Keep the top of the stove empty, even when it is off, because a knob can be bumped.", at: [-0.6, CT + 0.6, 0.6], dist: 12, az: 0.35, el: 0.3 },
    { t: "An alarm that you leave up", d: "Many alarms are taken down because they sound when somebody makes toast. Then they are missing on the day of the fire. Put the alarm at least three metres from the stove, or choose one with a hush button.", at: [-8.6, 11, 3.4], dist: 14, az: 0.8, el: 0.05 },
    { t: "Should you fight it?", d: "Only if all of these are true. The fire is small and in one place. Everyone else is leaving. Your way out is behind you. You have the right extinguisher and you know how it works. If one is missing, go. Never use this on burning oil. That needs a lid.", at: [0, 5.5, 1.4], dist: 16, az: 0.4, el: 0.2 },
    { t: "Close the door", d: "A fire needs air, and an open door feeds it. A closed door slows it down and holds the smoke back. Close the kitchen door as you leave, then every other door on the way. Never go back in.", at: [XA, 5, 3.4], dist: 15, az: 0.9, el: 0.15 }
  ],
  watch: ["Anything stored on top of the stove", "A burner you cannot tell is on", "An alarm that has been taken down or has no battery", "An extinguisher kept beside the stove, where the fire is", "Knobs that a child, a pet or a hip can turn"],
  build(b) {
    const f = TOWEL.sim.cur, L = TOWEL.sim.state, stuff = L.near === "stuff", door = f.shut ? "shut" : "open";
    xray(b, { mw: false, door }); b.box([-8.6, -0.06, 3.4], [3.1, 0.1, 3.9], 0x2c343c, { wire: true, edge: 0x8a9aa8 }); b.line([[-10.1, 0, 5.3], [-10.1, TOP, 5.3], [-7, TOP, 5.3]], 0x6b7b8a); b.line([[-10.1, TOP, 5.3], [-10.1, TOP, 1.5], [-7, TOP, 1.5]], 0x6b7b8a);
    if (f.hot) b.cyl([PAN[0], CT + 0.06, PAN[2]], 0.6, 0.05, 0xff5a2a, { glow: true, edge: false, seg: 26 });
    if (stuff) { b.box([PAN[0], CT + 0.16, PAN[2] + 0.1], [1.5, 0.12, 1.1], f.stage || f.dead ? 0x3a2a22 : f.brown ? 0x8a6242 : 0xd9dcd6); b.box([0.75, CT + 0.95, 0.5], [1.1, 1.7, 0.4], f.stage >= 2 || f.dead ? 0x3a2a22 : 0xd9a441); }
    else { b.box([5.2, CT + 0.1, 0.4], [1.3, 0.14, 1.0], 0x5fe07a); b.line([[-0.95, CT + 0.2, 0.72], [4.6, CT + 0.2, 0.5]], 0x5fe07a); }
    if (f.brown && !f.stage && !f.dead) smokeAt(b, [PAN[0], CT + 0.2, PAN[2]], 3.4);
    if (f.stage) { fireAt(b, [PAN[0], CT + 0.15, PAN[2] + 0.3], 1.3 + f.stage * 0.7, 0.7 + f.stage * 0.1); if (f.stage >= 2) fireAt(b, [0.75, CT + 0.5, 0.75], 1.8 + f.stage * 0.5, 0.6); if (f.stage >= 3) for (const e of [-4, 4]) fireAt(b, [e, 6.9, 0.6], 4.2, 2.2, { n: 4 }); if (f.stage >= 4) for (const [x, z] of [[-4.6, 2.4], [0, 3], [4.5, 2.6]]) fireAt(b, [x, 0.05, z], 5.5, 2.2, { n: 4 }); }
    if (f.v.hall >= 10 && !f.shut) b.emit("smoke", { at: [-6, 9.4, 3.4], dir: [-1, 0.2, 0], len: 3.6, spread: 0.7, n: 60, st: 0, speed: 0.5, size: 1.7 });
    if (L.alarm === "ok") { if (f.alarm) b.glow([-8.6, TOP - 0.2, 3.4], [0.9, 0.2, 0.9], 0xff5a4d); else b.cyl([-8.6, TOP - 0.15, 3.4], 0.4, 0.2, WHITE, { seg: 18 }); } else b.cyl([-8.6, TOP - 0.05, 3.4], 0.4, 0.04, 0xffb347, { wire: true, edge: 0xffb347, seg: 18 });
    cloud(b); b.slab("hall", [-8.55, TOP - 0.05, 3.4], [2.95, 0.01, 3.8], 0x6f757b, { opacity: 0, hang: true, over: true });
    if (stuff) { b.label(f.dead ? "Fire out" : f.stage ? "Towel on fire" : f.brown ? "Towel starting to burn" : "Towel on the burner", [PAN[0], CT + 0.4, PAN[2] + 0.4], 0, { key: true }); b.label("Cereal box", [0.75, CT + 1.8, 0.7], 0, { key: true }); } else b.label("Towel, a metre away", [5.2, CT + 0.3, 0.6], 0, { key: true });
    b.label(L.alarm === "ok" ? (f.alarm ? "Alarm sounding" : "Smoke alarm") : "Alarm taken down", [-8.6, TOP - 0.3, 3.4], 1, { key: true }); b.label(f.shut ? "Door closed" : "Door open", [XA, 7, 3.4], 3, { key: true }); b.label("The way out", [-8.6, 1.2, 3.4], 2);
  },
  finish: { stops: STOPS, unit: 5, cam: { at: [-1, 5.4, 0.8], dist: 25, az: 0.42, el: 0.2 }, open: () => ({ at: [-2.4, 5.6, 1], dist: 28, az: 0.42, el: 0.2 }), build(f) {
    const c = TOWEL.sim.cur, L = TOWEL.sim.state, stuff = L.near === "stuff", burnt = c.stage || c.dead;
    solid(f, { mw: null, door: c.shut ? "shut" : "open", glow: c.hot ? 1 : 0, charred: c.stage >= 3 ? 2 : c.stage === 2 || c.dead ? 1 : 0 }); f.box(3, [-8.6, -0.05, 3.4], [3.1, 0.09, 3.9], "oak", { name: "Hall floor" });
    if (L.alarm === "ok") f.cyl(3, [-8.6, TOP - 0.1, 3.4], 0.42, 0.2, c.alarm ? "hot" : "white", { name: "Smoke alarm" });
    if (stuff) { const t = burnt ? "char" : c.brown ? "oak" : "cloth", o = { name: "Kitchen towel" }; f.box(1, [PAN[0], CT + 0.14, PAN[2] + 0.1], [1.5, 0.1, 1.1], t, o); f.box(1, [PAN[0] + 0.12, CT + 0.24, PAN[2] + 0.02], [1.2, 0.1, 0.8], t, o); f.box(1, [0.75, CT + 0.95, 0.5], [1.1, 1.7, 0.4], c.stage >= 2 || c.dead ? "char" : "red", { name: "Cereal box" }); if (!(c.stage >= 2 || c.dead)) f.box(1, [0.75, CT + 1.1, 0.71], [0.8, 0.7, 0.03], "light", { name: "Cereal box" }); }
    else { f.box(1, [5.2, CT + 0.06, 0.4], [1.3, 0.1, 1.0], "cloth", { name: "Kitchen towel" }); f.box(1, [5.2, CT + 0.16, 0.4], [1.2, 0.1, 0.7], "cloth", { name: "Kitchen towel" }); }
  } },
  sim: {
    hazards: ["house-fire"], go: "Run ten minutes", levers: TOWEL_LEVERS, state: defaults(TOWEL_LEVERS), best: { near: "clear", alarm: "ok", act: "shut" }, cam: { at: [-2.4, 5.6, 1], dist: 28, az: 0.42, el: 0.2 }, clock: mmss,
    gauges: [smokeGauge("smoke", "Kitchen"), smokeGauge("hall", "Hall, the way out"), { id: "fire", name: "Fire", max: 100, fmt: (p) => (p < 1 ? "None" : p < 20 ? "Small" : p < 60 ? "Spreading" : "The whole room"), tone: (p) => (p < 1 ? "ok" : p < 20 ? "warn" : "bad") }],
    chart: { id: "hall", name: "Smoke in the hall", min: 0, max: 100, lines: [[60, "Too thick to walk out"]] },
    run: runTowel, paint(f, dyn) { dyn("smoke", layer(f.v.smoke)); dyn("hall", layer(f.v.hall)); }
  }
};
TOWEL.sim.cur = runTowel(TOWEL.sim.state).frames[0];

WHATIF.variants.push(OIL, DOORF, TOWEL);
