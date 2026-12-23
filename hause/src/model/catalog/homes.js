// Other kinds of homes. The rest of the model is one detached two-storey house; these draw a building of their own.
// Lime marks what belongs to one household. Everything in grey is shared, or belongs to a neighbour.
import { KIND } from "./common.js";

const LIME = 0xc6f24e, GREY = 0x6b7b8a, DIM = 0x3c4752, STEEL = 0xb9c0c4, WOOD = 0x8a6a48, GLASS = 0x9fd8ff, FIREWALL = 0xffb347;
const own = (target, dist, az = 0.6, el = 0.3) => ({ home: { target, az, el, dist } });

const frame = (b, [x0, x1], [y0, y1], [z0, z1], edge = GREY) => b.box([(x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2], [x1 - x0, y1 - y0, z1 - z0], edge, { wire: true, edge });
const fill = (b, id, [x0, x1], [y0, y1], [z0, z1], color, opacity) => b.slab(id, [(x0 + x1) / 2, y0, (z0 + z1) / 2], [x1 - x0, y1 - y0, z1 - z0], color, { opacity });
const ground = (b, x, z, y = 0) => { b.line([[-x, y, -z], [x, y, -z], [x, y, z], [-x, y, z], [-x, y, -z]], DIM); for (let k = -x + 2; k < x; k += 2) b.line([[k, y, -z], [k, y, z]], 0x1e252c); };
const wall = (b, x0, z0, x1, z1, y, h, color = 0x9fb0c2, gain = 0.2) => { b.heat([x0, y, z0], [x1, y, z1], [x1, y + h, z1], [x0, y + h, z0], 0, { color, gain }); b.line([[x0, y, z0], [x1, y, z1], [x1, y + h, z1], [x0, y + h, z0], [x0, y, z0]], GREY); };
const pane = (b, x, y, z, w, h, side = "z") => { const o = side === "z" ? [[x - w / 2, y, z], [x + w / 2, y, z], [x + w / 2, y + h, z], [x - w / 2, y + h, z]] : [[x, y, z - w / 2], [x, y, z + w / 2], [x, y + h, z + w / 2], [x, y + h, z - w / 2]]; b.line([...o, o[0]], GLASS); };
const bed = (b, x, y, z) => { b.box([x, y + 0.22, z], [1.3, 0.34, 1.7], 0x5a6a86); b.box([x, y + 0.45, z - 0.65], [1.1, 0.12, 0.35], 0xc9d0d6); };
const sofa = (b, x, y, z) => { b.box([x, y + 0.22, z], [1.9, 0.4, 0.75], 0x4c5a55); b.box([x, y + 0.55, z - 0.3], [1.9, 0.5, 0.18], 0x4c5a55); };
const counter = (b, x, y, z, w) => { b.box([x, y + 0.42, z], [w, 0.84, 0.6], 0x5a4a3a); b.box([x, y + 0.87, z], [w, 0.06, 0.64], 0xc9d0d6); };
const furnace = (b, x, y, z) => { b.box([x, y + 0.75, z], [0.6, 1.5, 0.6], STEEL); b.glow([x, y + 0.45, z + 0.31], [0.3, 0.1, 0.02], KIND.fire.c); };
const tank = (b, x, y, z) => b.cyl([x, y + 0.65, z], 0.26, 1.3, 0xe4e7e6, { seg: 18 });
const gable = (b, x0, x1, y, z, h, color = GREY) => { b.line([[x0, y, -z], [x0, y + h, 0], [x0, y, z]], color); b.line([[x1, y, -z], [x1, y + h, 0], [x1, y, z]], color); b.line([[x0, y + h, 0], [x1, y + h, 0]], color); b.line([[x0, y, z], [x1, y, z]], color); b.line([[x0, y, -z], [x1, y, -z]], color); };
const steps = (b, x, z, y0, y1, run, w = 0.8) => { const n = 9; for (let i = 0; i < n; i++) b.box([x, y0 + (y1 - y0) * (i + 0.5) / n, z - run / 2 + run * (i + 0.5) / n], [w, 0.05, Math.abs(run) / n], WOOD, { edge: false }); };
const alarm = (b, x, y, z) => { b.cyl([x, y, z], 0.13, 0.06, 0xe4e7e6); b.glow([x + 0.05, y - 0.04, z], [0.05, 0.03, 0.05], 0x5fe07a); };

/* ------------------------------------------------------------------ townhouse */
const TOWN = {
  id: "townhouse", name: "Townhouse", own: own([0, 4.4, 0], 27, 0.55, 0.26),
  blurb: "Three tall, narrow homes that share their side walls. The one in lime is yours. Inside, it works much like a small house, with its own furnace and shut-offs. The walls, the roof and the pipes in the ground are where you and your neighbours meet.",
  facts: [["Neighbours", "On one or both sides, none above or below"], ["Heating", "Usually your own furnace and water heater"], ["Water shut-off", "Usually your own, near the front or in the garage"], ["Roof and outside walls", "Often shared through a condo board, sometimes yours"], ["Best question", "Which parts am I responsible for, in writing?"]],
  steps: [
    { t: "Your own front door, two shared walls", d: "You go up instead of out: garage and entry at the bottom, living space in the middle, bedrooms on top. An end unit has an extra outside wall, so it gets more light and loses more heat.", at: [0, 4.4, 0], dist: 24, az: 0.6, el: 0.22 },
    { t: "The wall between you", d: "The shared wall is really two walls with a gap. It is built to hold back a fire long enough for everyone to get out, and it runs all the way up to the roof. Do not cut into it for a TV, a speaker or a new outlet without asking. Every hole weakens it.", at: [2.2, 6.0, 1.5], dist: 14, az: 0.75, el: 0.25 },
    { t: "Your own machines, in a small space", d: "The furnace and water heater often share a closet beside the garage. Keep storage out of it. They need clear air around them, and someone has to be able to reach every side to fix them.", at: [-0.9, 0.9, -2.6], dist: 9, az: 0.45, el: 0.25 },
    { t: "Heat climbs three floors", d: "Warm air rises up the open stairs. The top floor bakes in July while the entry stays cool. Set the fan to run longer, close a few lower vents a little in summer, and ask about a second thermostat if it never evens out.", at: [0.8, 5.0, 0], dist: 19, az: 0.8, el: 0.2 },
    { t: "Bedrooms over a garage", d: "Car exhaust holds carbon monoxide, which you cannot see or smell. The garage ceiling has to be sealed, and the door into the house should close by itself. Put an alarm on every floor, near the bedrooms. Never leave a car running inside, even with the big door open.", at: [0, 1.6, 2.4], dist: 11, az: 0.35, el: 0.15 },
    { t: "One roof, three owners", d: "A leak over your neighbour can come out in your ceiling. In many rows a condo board looks after the whole roof. In others each owner has a strip. Find out which before you buy, and before you call a roofer.", at: [0, 9.8, 0], dist: 17, az: 0.6, el: 0.5 },
    { t: "What is under the ground", d: "Each home usually has its own water line and valve. The sewer pipes may join before they reach the street, so a blockage outside can back up into more than one home. If your lowest drain gurgles when you have not used any water, tell your neighbours.", at: [0, -0.6, 3.5], dist: 16, az: 0.5, el: 0.12 }
  ],
  watch: ["Noise through the shared wall that is suddenly louder, which can mean a gap has opened", "Water marks along the top of a shared wall", "A garage door into the house that does not close by itself", "Low spots by the front step where water sits against the wall", "A top floor that is always much hotter than the rest"],
  build(b) {
    ground(b, 11, 8); const X = [-6.6, -2.2, 2.2, 6.6], F = [0, 2.9, 5.8, 8.7];
    for (let u = 0; u < 3; u++) { const me = u === 1, c = me ? LIME : GREY; for (let f = 0; f < 3; f++) frame(b, [X[u] + 0.12, X[u + 1] - 0.12], [F[f], F[f + 1]], [-4, 4], c); gable(b, X[u], X[u + 1], F[3], 4, 1.9, c); const m = (X[u] + X[u + 1]) / 2;
      pane(b, m - 0.7, 0.05, 4.02, 2.3, 2.1); b.line([[m + 1.0, 0, 4.02], [m + 1.0, 2.1, 4.02], [m + 1.8, 2.1, 4.02], [m + 1.8, 0, 4.02]], WOOD); pane(b, m, 3.7, 4.02, 2.8, 1.5); pane(b, m - 0.95, 6.8, 4.02, 1.1, 1.2); pane(b, m + 0.95, 6.8, 4.02, 1.1, 1.2); }
    fill(b, "mine", [-2.05, 2.05], [0.02, 8.68], [-3.95, 3.95], LIME, 0.035);
    [-2.2, 2.2].forEach((x, i) => { fill(b, "pw" + i, [x - 0.13, x + 0.13], [0, 10.6], [-0.9, 0.9], FIREWALL, 0.09); fill(b, "pv" + i, [x - 0.13, x + 0.13], [0, 8.9], [-4, 4], FIREWALL, 0.07); [-0.09, 0.09].forEach((d) => { for (let k = -3.8; k < 4; k += 1.3) b.line([[x + d, 0, k], [x + d, 8.7, k]], 0x5e451e); }); });
    // inside the middle home
    furnace(b, -1.5, 0, -3.2); tank(b, -0.6, 0, -3.2); wall(b, -2.05, -2.4, 0.1, -2.4, 0, 2.2);
    b.box([-0.65, 0.5, 1.4], [1.5, 0.6, 3.2], 0x55606a); b.box([-0.65, 0.98, 1.2], [1.25, 0.45, 1.6], 0x39424d);
    sofa(b, -0.8, 2.9, 1.4); counter(b, -0.6, 2.9, -3.5, 2.6); bed(b, -0.9, 5.8, 2.2); bed(b, -0.9, 5.8, -2.6);
    steps(b, 1.5, 0.3, 0, 2.9, 3.0); steps(b, 1.5, -0.4, 2.9, 5.8, -3.0);
    // air: up the back, out at each floor; heat drifting up the stairs
    b.duct("supply", [[-1.5, 1.5, -3.2], [-1.5, 2.7, -3.2], [-1.5, 2.7, -3.75], [-1.5, 5.95, -3.75]], { w: 0.3, h: 0.3, st: 2, speed: 0.7 }); [3.1, 6.0].forEach((y) => b.emit("supply", { at: [-1.5, y, -3.5], dir: [0.3, 0.4, 1], len: 2.6, spread: 0.3, n: 26, st: 2, speed: 0.35 }));
    b.emit("heat", { at: [1.5, 0.8, 0], dir: [0, 1, 0], len: 7.2, spread: 0.07, n: 70, st: 3, speed: 0.22, size: 1.4, area: [0.8, 0, 2.2], legend: false }); b.emit("heat", { at: [0, 8.1, 0], dir: [0.2, 0.05, 0.1], len: 1.4, spread: 0.6, n: 44, st: 3, speed: 0.1, size: 1.6, area: [3.4, 0.5, 6], legend: false });
    b.emit("co", { at: [-0.65, 0.3, 3.2], dir: [0, 0.5, -0.5], len: 2.0, spread: 0.4, n: 40, st: 4, speed: 0.25, size: 1.2 }); fill(b, "lid", [-2.05, 2.05], [2.8, 2.9], [-2.4, 3.95], FIREWALL, 0.3);
    [2.75, 5.65, 8.5].forEach((y) => alarm(b, 0.6, y, 0.4));
    // rain across the whole roof
    [-1, 1].forEach((s) => b.emit("storm", { at: [0, 10.55, 0.1 * s], dir: [0, -0.46, s], len: 4.2, spread: 0.02, n: 70, st: 5, speed: 0.35, size: 0.9, area: [13, 0, 0] })); b.pipe("storm", [[-6.6, 8.6, 4.15], [6.7, 8.5, 4.15], [6.75, 0.1, 4.15]], { r: 0.06, st: 5, speed: 0.7 });
    // underground
    [-4.4, 0, 4.4].forEach((x, i) => { b.pipe("cold", [[x + 0.5, -1.0, 8], [x + 0.5, -1.0, 3.4], [x + 0.5, 0.7, 3.4]], { r: 0.045, st: 6, speed: 0.7 }); b.pipe("drain", [[x - 0.6, 0.2, -3.2], [x - 0.6, -0.7, -3.2], [x - 0.6, -1.3, 5.2]], { r: 0.08, st: 6, speed: 0.5 }); if (i !== 1) b.box([x + 0.5, 0.75, 3.4], [0.16, 0.16, 0.16], 0x59636e); });
    b.box([0.5, 0.75, 3.4], [0.2, 0.2, 0.2], 0xc93a2a); b.pipe("drain", [[-5, -1.3, 5.2], [3.8, -1.45, 5.2], [6, -1.5, 5.2], [6, -1.7, 8]], { r: 0.11, st: 6, speed: 0.5 });

    b.label("Your home", [0, 7.6, 4], 0); b.label("End unit", [6.6, 5.5, 0], 0); b.label("Fire-rated shared wall", [2.2, 7.4, 2.4], 1); b.label("Runs up to the roof", [2.2, 10.5, 0], 1); b.label("Furnace", [-1.5, 1.5, -3.1], 2); b.label("Water heater", [-0.6, 1.3, -3.1], 2);
    b.label("Hottest floor", [0, 8.2, 1], 3); b.label("Coolest floor", [0.6, 0.6, -1], 3); b.label("Sealed garage ceiling", [-0.6, 2.85, 2.6], 4); b.label("Alarm on every floor", [0.6, 5.6, 0.4], 4); b.label("Shared roof", [-3.6, 9.8, 1.6], 5); b.label("Shared gutter", [4.6, 8.55, 4.15], 5); b.label("Your water shut-off", [0.5, 0.85, 3.4], 6); b.label("Sewer pipes join here", [-0.6, -1.4, 5.2], 6);
    b.label("Your home", [0, 7.6, 4], 0, { key: "only" }); b.label("Shared wall", [2.2, 6.0, 2.4], 0, { key: "only" }); b.label("Neighbour", [-4.4, 5, 4], 0, { key: "only" }); b.label("Garage", [-0.7, 1.4, 3], 0, { key: "only" });
  }
};

/* ------------------------------------------------------------------ apartment building */
const BLOCK = {
  id: "apartment-building", name: "Apartment building", own: own([0, 5.0, 0], 34, 0.6, 0.2),
  blurb: "Five floors of homes above a parkade. The lime box is one apartment. Its heat, hot water and fresh air may all be made somewhere else in the building and sent to it through pipes and shafts that everyone shares.",
  facts: [["Neighbours", "On every side, above and below"], ["Heating", "Often one boiler for the whole building"], ["Water shut-off", "Small ones in your unit; the main ones are the building's"], ["Roof and outside walls", "The building looks after them"], ["Best question", "Who do I call at 2 in the morning if water is coming in?"]],
  steps: [
    { t: "One building, many homes", d: "Homes line both sides of a hallway. Lifts and pipe shafts run up through the middle, with stairs at both ends. Kitchens and bathrooms are stacked above each other so they can share the same pipes.", at: [0, 5.4, 0], dist: 31, az: 0.65, el: 0.18 },
    { t: "One boiler heats everyone", d: "Boilers in the plant room make hot water for heating and for taps. Pumps push it up to every floor and back again. If your heat is out, ask a neighbour first. If theirs is out too, it is the building's boiler and not your thermostat.", at: [-3.0, 1.5, -1.5], dist: 24, az: 0.4, el: 0.15 },
    { t: "Water has to be pushed up", d: "Street pressure only reaches so far up a tall building. A booster pump lifts it the rest of the way. In a power cut, homes on the upper floors may lose water as well as lights, so keep a few bottles on hand.", at: [-1.8, 3.0, -2.5], dist: 24, az: 0.35, el: 0.15 },
    { t: "Everyone's drains join", d: "Your sink drains into a tall pipe that also carries water from the homes above. Grease and wipes from any floor can block it, and the water then comes up in the lowest homes first. Only water, waste and toilet paper should go down.", at: [3.4, 3.4, -2.4], dist: 24, az: 0.5, el: 0.15 },
    { t: "The hallway is kept full of air", d: "A unit on the roof blows fresh air into every hallway. The air slips in under your door, which also keeps cooking smells and smoke from drifting between homes. Do not seal the gap under your door. It was put there on purpose.", at: [0, 8.0, 0], dist: 24, az: 0.75, el: 0.22 },
    { t: "Built to give you time in a fire", d: "Sprinklers cool a fire while it is small. Each home is a fire-rated box, so your own door is one of the most important parts. Keep it closed. Use the stairs, never the lift. Learn your building's plan now: some ask you to leave, others to stay put.", at: [2.5, 6.4, 1.5], dist: 20, az: 0.7, el: 0.2 },
    { t: "Meters, parkade and power", d: "Many buildings have a wall of meters, one for each home. Your own small panel is inside your unit. In the parkade, fans clear car exhaust when sensors pick it up. If you hear the fans, they are doing their job. If the alarm sounds, get out.", at: [2.0, -0.6, 0.5], dist: 20, az: 0.5, el: 0.1 }
  ],
  watch: ["Water stains on a ceiling: tell the building right away, not next week", "Gurgling in the lowest homes' drains", "A hallway that smells of smoke or exhaust", "A front door that does not close and latch by itself", "Sprinkler heads that are painted, bent or used as hooks"],
  build(b) {
    ground(b, 11, 8); const H = 2.4, N = 5, X = 6.4, Z = 4, C = 0.75;
    frame(b, [-7.6, 7.6], [-2.8, 0], [-5, 5], DIM); b.box([0, -2.85, 0], [15.2, 0.1, 10], 0x232a31);
    for (let f = 0; f < N; f++) { const y = f * H; frame(b, [-X, X], [y, y + H], [-Z, Z], GREY); fill(b, "hall" + f, [-X, X], [y + 0.01, y + 0.05], [-C, C], 0x8aa2bd, 0.28);
      b.line([[-X, y, C], [X, y, C]], DIM); b.line([[-X, y, -C], [X, y, -C]], DIM); [-1.6, 1.6].forEach((x) => { b.line([[x, y, C], [x, y, Z], [x, y + H, Z], [x, y + H, C]], DIM); b.line([[x, y, -C], [x, y, -Z], [x, y + H, -Z]], DIM); });
      [-4, 0, 4].forEach((x) => { pane(b, x, y + 0.6, Z + 0.02, 2.4, 1.3); pane(b, x, y + 0.6, -Z - 0.02, 2.4, 1.3); }); }
    b.box([0, N * H + 0.05, 0], [2 * X + 0.2, 0.1, 2 * Z + 0.2], 0x2c343c, { wire: true, edge: STEEL });
    // one home
    const y3 = 2 * H; frame(b, [1.65, X - 0.05], [y3 + 0.05, y3 + H - 0.05], [C + 0.05, Z - 0.05], LIME); fill(b, "mine", [1.65, X - 0.05], [y3 + 0.06, y3 + H - 0.06], [C + 0.05, Z - 0.05], LIME, 0.12); bed(b, 5.3, y3 + 0.05, 2.9); sofa(b, 3.0, y3 + 0.05, 2.9); counter(b, 3.0, y3 + 0.05, 1.2, 1.7);
    // core: lift and stairs
    frame(b, [-0.7, 0.7], [-2.8, N * H + 0.6], [-2.3, -C], 0x8c9cff); b.box([0, H * 1 + 0.95, -1.5], [1.1, 1.8, 1.2], 0x55606a);
    for (let f = -1; f < N; f++) [-5.9, 5.9].forEach((x) => steps(b, x, -2.2, Math.max(-2.8, f * H), (f + 1) * H, (f % 2 ? 1 : -1) * 2.2, 0.7));
    // plant room
    [[-5.4, 0], [-4.4, 1]].forEach(([x, k]) => { b.box([x, -2.05, -3.4], [0.75, 1.4, 0.8], STEEL); b.glow([x, -2.4, -2.98], [0.4, 0.14, 0.02], KIND.fire.c); b.pipe("flue", [[x, -1.35, -3.6], [x, -0.4, -3.6], [-6.6 - k * 0.0, -0.4, -4.3 - k * 0.2], [-6.6, N * H + 1.4, -4.3 - k * 0.2]], { r: 0.08, st: 1, speed: 0.6 }); });
    const top = (N - 1) * H + 0.4; b.pipe("hot", [[-4.0, -1.8, -3.0], [-3.0, -1.8, -3.0], [-3.0, top, -3.0], [-2.6, top, -3.0]], { r: 0.08, st: 1, speed: 0.7 }); b.pipe("warm", [[-2.6, top, -3.0], [-2.6, -2.2, -3.0], [-4.0, -2.2, -3.0]], { r: 0.07, st: 1, speed: 0.6 }); b.cyl([-3.5, -1.8, -3.0], 0.2, 0.3, 0xc93a2a, { axis: "x" });
    for (let f = 0; f < N; f++) { const y = f * H + 0.35; b.pipe("hot", [[-3.0, y, -3.0], [-3.0, y, 3.4], [-5.6, y, 3.4]], { r: 0.035, st: 1, speed: 0.6 }); b.pipe("hot", [[-3.0, y, 0.5], [2.6, y, 0.5], [2.6, y, 3.6], [5.9, y, 3.6]], { r: 0.035, st: 1, speed: 0.6 }); }
    // cold with booster
    b.box([-1.7, -2.35, -3.4], [0.8, 0.5, 0.5], 0x2f6fb0); b.pipe("cold", [[-1.7, -2.4, -8], [-1.7, -2.4, -3.7]], { r: 0.09, st: 2, speed: 0.6 }); b.pipe("cold", [[-1.7, -2.1, -3.4], [-1.7, top + 0.4, -3.4]], { r: 0.08, st: 2, speed: 0.9 }); for (let f = 0; f < N; f++) { const y = f * H + 0.6; b.pipe("cold", [[-1.7, y, -3.4], [-1.7, y, 0.4], [3.0, y, 0.4], [3.0, y, 1.2]], { r: 0.03, st: 2, speed: 0.6 }); }
    // drain stack and vent
    b.pipe("drain", [[3.6, top, 0.95], [3.6, -1.0, 0.95], [3.6, -1.4, -3.0], [3.6, -2.5, -8]], { r: 0.11, st: 3, speed: 0.6 }); b.pipe("vent", [[3.6, top, 0.95], [3.6, N * H + 1.1, 0.95]], { r: 0.09, st: 3, speed: 0.4 }); for (let f = 0; f < N; f++) b.pipe("drain", [[2.4, f * H + 0.5, 1.1], [3.0, f * H + 0.25, 1.1], [3.6, f * H + 0.1, 0.95]], { r: 0.05, st: 3, speed: 0.5 });
    // hallway air
    const ry = N * H; b.box([-3.6, ry + 0.75, 0], [2.0, 1.1, 1.3], STEEL); b.emit("fresh", { at: [-6.2, ry + 0.8, 0], dir: [1, 0, 0], len: 1.5, spread: 0.2, n: 20, st: 4, speed: 0.5 }); b.duct("fresh", [[-3.6, ry + 0.2, 0], [-3.6, 1.6, 0]], { w: 0.4, h: 0.4, st: 4, speed: 0.7 });
    for (let f = 0; f < N; f++) [-1, 1].forEach((s) => b.emit("fresh", { at: [-3.6, f * H + 1.6, 0], dir: [s, -0.12, 0], len: s > 0 ? 9 : 2.4, spread: 0.05, n: s > 0 ? 34 : 12, st: 4, speed: 0.18, size: 1.1 })); b.emit("fresh", { at: [2.4, y3 + 0.12, 0.5], dir: [0.2, 0.15, 1], len: 2.4, spread: 0.25, n: 26, st: 4, speed: 0.3 });
    // sprinklers
    b.pipe("sprinkler", [[-5.2, -2.3, -4.6], [-5.2, -2.3, -0.6], [-5.2, ry - 0.2, -0.6]], { r: 0.08, st: 5, speed: 0.4 }); for (let f = 0; f < N; f++) { const y = f * H + H - 0.18; b.pipe("sprinkler", [[-5.2, y, -0.6], [5.6, y, -0.6]], { r: 0.035, st: 5, speed: 0.4 }); [-3.6, 0.8, 4].forEach((x) => { b.pipe("sprinkler", [[x, y, -0.6], [x, y, 2.6]], { r: 0.025, st: 5, speed: 0.4 }); b.cyl([x, y - 0.06, 2.6], 0.07, 0.08, 0xc93a2a); }); }
    b.emit("exit", { at: [2.2, y3 + 0.5, 0.6], dir: [1, 0, -0.35], len: 3.8, spread: 0.03, n: 22, st: 5, speed: 0.4 }); b.emit("exit", { at: [5.9, y3 + 0.3, -1.6], dir: [0, -1, 0], len: 4.8, spread: 0.06, n: 26, st: 5, speed: 0.35 });
    // meters and parkade
    for (let i = 0; i < 10; i++) { b.box([1.5 + (i % 5) * 0.4, -1.1 - Math.floor(i / 5) * 0.6, 4.7], [0.3, 0.45, 0.14], i === 7 ? LIME : 0x6b7b8a); } b.wire("wire", [[8, -2.3, 7.5], [2.3, -2.3, 7.5], [2.3, -2.0, 4.8]], { st: 6, r: 0.04 }); b.wire("wire", [[2.3, -1.6, 4.6], [1.4, -1.6, 4.4], [1.4, y3 + 1.4, 0.6], [1.8, y3 + 1.4, 1.0]], { st: 6 }); b.box([1.8, y3 + 1.4, 1.05], [0.3, 0.45, 0.1], LIME);
    [-3.6, -1.4, 5.2].forEach((x) => { b.box([x, -2.35, 1.8], [1.4, 0.5, 2.8], 0x4a5560); b.box([x, -1.95, 1.7], [1.2, 0.4, 1.4], 0x353e47); }); b.fan([7.4, -1.1, -2], 0.5, "x", { color: 0x9aa4ad, rps: 0.7 }); b.emit("stale", { at: [4.0, -1.6, -2], dir: [1, 0.12, 0], len: 3.4, spread: 0.12, n: 30, st: 6, speed: 0.4 });

    b.label("One home", [4, y3 + 1.6, 4], 0); b.label("Lift", [0, 9, -1.5], 0); b.label("Stairs at both ends", [5.9, 9.6, -2.2], 0); b.label("Boilers", [-4.9, -1.3, -3.2], 1); b.label("Hot water up, cooler water back", [-2.9, 7.5, -3.0], 1); b.label("Booster pump", [-1.7, -2.1, -3.4], 2); b.label("Cold riser", [-1.7, 8.4, -3.4], 2); b.label("Shared drain stack", [3.6, 7.0, 0.95], 3); b.label("Out to the sewer", [3.6, -2.2, -6], 3);
    b.label("Air unit on the roof", [-3.6, ry + 1.3, 0], 4); b.label("Air slips under your door", [2.4, y3 + 0.15, 0.7], 4); b.label("Sprinkler", [4, y3 + H - 0.3, 2.6], 5); b.label("Way out: the stairs", [5.9, y3 - 1.4, -1.6], 5); b.label("Your meter", [2.3, -1.6, 4.8], 6); b.label("Your panel", [1.8, y3 + 1.5, 1.1], 6); b.label("Exhaust fan", [7.4, -1.0, -2], 6);
    b.label("One home", [4, y3 + 1.6, 4], 0, { key: "only" }); b.label("Hallway", [-1.5, H * 3 + 0.1, 0], 0, { key: "only" }); b.label("Boilers", [-4.9, -1.3, -3.2], 0, { key: "only" }); b.label("Air unit", [-3.6, ry + 1.3, 0], 0, { key: "only" }); b.label("Parkade", [5.2, -1.7, 2.6], 0, { key: "only" });
  }
};

/* ------------------------------------------------------------------ one condo, close up */
const CONDO = {
  id: "condo", name: "Inside a condo", own: own([0, 1.2, 0], 22, 0.55, 0.62),
  blurb: "One home from the building, opened up from above. It has one bedroom, one bathroom and a balcony. You own the space and most of what is in it. The pipes in the walls, the windows and the balcony often belong to everyone.",
  facts: [["Neighbours", "On every side, above and below"], ["Heating", "A fan unit in your ceiling, fed by the building's water"], ["Water shut-off", "In a closet or behind a small wall panel in your unit"], ["Roof and outside walls", "The building looks after them, windows included in many places"], ["Best question", "What does the building's insurance cover, and what must mine cover?"]],
  steps: [
    { t: "Where your home stops", d: "In many condos you own everything from the paint inward. The structure, the hallway side of the door and the pipes that serve other homes are shared. The exact line is in your building's documents, and it differs from one building to the next. Read yours before you renovate.", at: [0, 1.0, 0], dist: 20, az: 0.55, el: 0.75 },
    { t: "Find your water shut-off today", d: "It is often in the laundry closet, under the kitchen sink or behind a small panel. Water that gets away from you ends up in the home below, and you may have to pay for the damage. Turn off the valve when you go on holiday.", at: [-3.2, 0.7, -2.6], dist: 6.5, az: 0.25, el: 0.4 },
    { t: "Heating and cooling from a ceiling box", d: "A fan coil is a fan blowing over a small radiator. The building sends it hot water in winter and chilled water in summer. Many buildings switch between them only twice a year, so you may not get cooling in a warm April. The filter is usually your job, every three months or so.", at: [-0.2, 2.6, -1.0], dist: 10, az: 0.6, el: 0.35 },
    { t: "The laundry closet", d: "The washer sits right above someone's ceiling. Use braided metal hoses and put a leak sensor in the pan. The dryer duct may be long, with a small booster fan and a second lint trap high on the wall. Clean both traps.", at: [-3.9, 1.0, -2.4], dist: 8, az: 0.55, el: 0.4 },
    { t: "Moisture has fewer ways out", d: "A condo is small and well sealed, with neighbours on most sides. Cooking, showers and drying clothes load the air quickly. Run the bathroom and kitchen fans. Water on the inside of the window means the air is too damp.", at: [2.4, 1.6, 2.2], dist: 11, az: 0.6, el: 0.35 },
    { t: "The balcony is a roof", d: "Your balcony floor may keep the rain off the one below. A thin waterproof layer does that job. Do not drill into it, put down tiles that trap water, or block the drain. Many buildings limit barbecues too.", at: [1.6, 0.3, 5.0], dist: 10, az: 0.4, el: 0.45 },
    { t: "Alarms, sprinkler and door", d: "You have your own smoke alarm, and often a building speaker and a sprinkler head as well. Never hang anything on the sprinkler. One bump can release a flood within seconds. The front door is a fire door: it should close and latch by itself.", at: [-3.2, 1.6, 1.4], dist: 11, az: 0.7, el: 0.35 }
  ],
  watch: ["A damp or stained ceiling, which is probably a leak from above", "A pan or closet floor under the washer that is ever wet", "A fan coil that drips, a sign its drain is blocked", "Water on the inside of the windows most mornings", "A front door that no longer latches"],
  build(b) {
    const x0 = -5, x1 = 5, z0 = -3.4, z1 = 3.4, h = 2.7, w = (a, c, d, e, col, g) => wall(b, a, c, d, e, 0, h, col, g);
    b.box([0, -0.12, 0], [10.4, 0.24, 7.2], 0x2c343c, { edge: STEEL }); frame(b, [x0, x1], [0, h], [z0, z1], LIME);
    // shared walls (orange tint) and the glass front
    w(x0, z0, x1, z0, FIREWALL, 0.12); w(x0, z0, x0, z1, FIREWALL, 0.12); w(x1, z0, x1, z1, FIREWALL, 0.12); w(x0, z1, x1, z1, GLASS, 0.1); pane(b, 1.4, 0.05, z1 + 0.02, 2.4, 2.3); pane(b, -2.6, 0.7, z1 + 0.02, 2.4, 1.5); pane(b, 3.9, 0.7, z1 + 0.02, 1.6, 1.5);
    // rooms: bedroom right front, bathroom right back, laundry closet left back
    w(2.6, -0.6, 2.6, z1); w(1.0, -0.6, x1, -0.6); w(1.0, z0, 1.0, -0.6); w(-3.0, z0, -3.0, -1.5);
    bed(b, 4.0, 0, 1.5); sofa(b, -2.4, 0, 1.4); b.box([-2.4, 0.2, 2.5], [1.0, 0.3, 0.5], WOOD); counter(b, -1.0, 0, -3.05, 3.6); b.box([-2.1, 0.45, -3.02], [0.6, 0.92, 0.64], STEEL); b.box([0.5, 0.95, -3.0], [0.7, 1.9, 0.7], STEEL); b.box([-1.0, 0.5, -1.2], [2.2, 0.92, 0.7], 0x4a4038);
    b.box([4.0, 0.3, -2.9], [1.7, 0.6, 0.8], 0xe4e7e6); b.cyl([2.3, 0.25, -2.7], 0.24, 0.5, 0xe4e7e6); b.box([2.3, 0.6, -3.15], [0.5, 0.5, 0.22], 0xe4e7e6); b.box([1.5, 0.45, -1.6], [0.6, 0.9, 1.1], 0x5a4a3a);
    b.box([-4.1, 0.55, -2.8], [0.8, 1.1, 0.8], 0xe4e7e6); b.box([-4.1, 1.68, -2.8], [0.8, 1.1, 0.8], 0xd4d9da); b.cyl([-4.1, 0.6, -2.38], 0.26, 0.04, 0x39424d, { axis: "z" }); b.cyl([-4.1, 1.72, -2.38], 0.26, 0.04, 0x39424d, { axis: "z" }); b.box([-4.1, 0.02, -2.75], [1.1, 0.06, 1.1], 0x59636e);
    // door to the hallway on the left
    b.line([[x0, 0, 0.9], [x0, 2.1, 0.9], [x0, 2.1, 1.9], [x0, 0, 1.9]], WOOD); b.heat([x0, 0, 0.9], [x0, 0, 1.9], [x0, 2.1, 1.9], [x0, 2.1, 0.9], 0, { color: WOOD, gain: 1 }); b.box([-6.0, -0.12, 0], [1.6, 0.2, 7.2], 0x232a31, { edge: DIM });
    // shaft with the building's risers, and your branches
    const sx = 0.7, sz = -3.6; frame(b, [0.1, 1.6], [-1.4, 4.2], [-3.95, -3.45], 0x8c9cff);
    b.pipe("cold", [[sx - 0.35, -1.6, sz], [sx - 0.35, 4.4, sz]], { r: 0.06, st: 0, speed: 0.7 }); b.pipe("hot", [[sx - 0.1, -1.6, sz], [sx - 0.1, 4.4, sz]], { r: 0.06, st: 0, speed: 0.7 }); b.pipe("drain", [[sx + 0.5, 4.4, sz], [sx + 0.5, -1.6, sz]], { r: 0.1, st: 0, speed: 0.6 });
    b.pipe("cold", [[sx - 0.35, 0.3, sz], [-4.3, 0.3, -3.5], [-4.3, 0.9, -3.3]], { r: 0.028, st: 1, speed: 0.6 }); b.pipe("hot", [[sx - 0.1, 0.45, sz], [-3.9, 0.45, -3.5], [-3.9, 0.9, -3.3]], { r: 0.028, st: 1, speed: 0.6 }); b.pipe("cold", [[sx - 0.35, 0.3, sz], [4.6, 0.3, -3.5]], { r: 0.028, st: 1, speed: 0.6 }); b.box([-3.35, 0.36, -3.4], [0.5, 0.5, 0.1], LIME, { wire: true, edge: LIME }); [[-3.45, 0.3], [-3.25, 0.45]].forEach(([x, y]) => b.cyl([x, y, -3.4], 0.07, 0.12, 0xc93a2a, { axis: "z" }));
    // fan coil
    b.box([-0.2, 2.5, -1.6], [1.5, 0.36, 0.8], STEEL); b.pipe("hot", [[sx - 0.1, 2.55, sz], [0.3, 2.55, -2.0]], { r: 0.035, st: 2, speed: 0.6 }); b.pipe("warm", [[0.1, 2.4, -2.0], [sx + 0.15, 2.4, sz]], { r: 0.035, st: 2, speed: 0.6 });
    b.duct("supply", [[-0.2, 2.5, -1.2], [-0.2, 2.5, 0.4], [3.4, 2.5, 0.4]], { w: 0.3, h: 0.18, st: 2, speed: 0.7 }); b.emit("supply", { at: [-0.4, 2.4, 0.5], dir: [-0.3, -0.4, 1], len: 2.8, spread: 0.3, n: 40, st: 2, speed: 0.35 }); b.emit("supply", { at: [3.4, 2.4, 0.6], dir: [0.1, -0.5, 1], len: 2.2, spread: 0.3, n: 26, st: 2, speed: 0.35 }); b.emit("ret", { at: [-1.6, 1.2, -0.4], dir: [0.6, 0.6, -0.6], len: 1.6, spread: 0.2, n: 16, st: 2, speed: 0.35 });
    // dryer
    b.duct("stale", [[-4.1, 2.25, -3.1], [-4.1, 2.55, -3.1], [-4.75, 2.55, -3.1], [-4.75, 2.55, 3.6]], { w: 0.16, h: 0.16, st: 3, speed: 0.8 }); b.box([-4.75, 2.55, -1.4], [0.3, 0.3, 0.5], 0x9aa4ad);
    b.emit("steam", { at: [-2.1, 1.0, -2.9], dir: [0.2, 1, 0.6], len: 2.0, spread: 0.3, n: 24, st: 4, speed: 0.3, size: 1.1 }); b.emit("steam", { at: [3.6, 1.2, -2.2], dir: [-0.2, 0.7, 0.4], len: 1.6, spread: 0.4, n: 26, st: 4, speed: 0.25, size: 1.1 }); b.emit("cold", { at: [1.4, 1.4, z1 - 0.06], dir: [0, -1, 0], len: 1.2, spread: 0.01, n: 30, st: 4, speed: 0.12, size: 0.8, area: [2.2, 1.0, 0], legend: false });
    // balcony
    b.box([1.0, -0.14, 4.6], [6.6, 0.2, 2.2], 0x3a444e, { edge: STEEL }); b.box([1.0, 0.0, 4.6], [6.4, 0.04, 2.0], 0x3fa9a0); b.line([[-2.2, 1.0, 3.6], [-2.2, 1.0, 5.65], [4.2, 1.0, 5.65], [4.2, 1.0, 3.6]], GLASS); for (let x = -2.2; x <= 4.21; x += 0.8) b.line([[x, 0, 5.65], [x, 1.0, 5.65]], GLASS); b.emit("storm", { at: [1.0, 0.06, 3.7], dir: [0.1, -0.02, 1], len: 1.8, spread: 0.06, n: 36, st: 5, speed: 0.25, area: [6, 0, 0.1] }); b.cyl([3.8, 0.04, 5.4], 0.12, 0.05, 0xb9c0c4); b.pipe("storm", [[3.8, 0, 5.4], [3.8, -1.6, 5.4]], { r: 0.05, st: 5, speed: 0.7 });
    // alarms and sprinklers
    alarm(b, 0.6, 2.62, 0.9); alarm(b, 3.8, 2.62, 0.3); b.pipe("sprinkler", [[-5.6, 2.62, 1.0], [-1.6, 2.62, 1.0]], { r: 0.03, st: 6, speed: 0.4 }); b.pipe("sprinkler", [[-1.6, 2.62, 1.0], [4.2, 2.62, 1.0]], { r: 0.03, st: 6, speed: 0.4 }); [-1.8, 4.2].forEach((x) => b.cyl([x, 2.54, 1.0], 0.08, 0.1, 0xc93a2a)); b.box([-4.94, 1.5, 2.6], [0.06, 0.5, 0.4], 0x59636e); b.box([-4.94, 1.6, 0.3], [0.06, 0.6, 0.4], LIME);

    b.label("Shared shaft", [0.7, 3.6, sz], 0); b.label("Shared walls", [5, 2.2, 1.5], 0); b.label("Your space, inside the lime line", [-2.6, 2.7, z1], 0); b.label("Your water shut-offs", [-3.35, 0.62, -3.3], 1); b.label("Fan coil", [-0.2, 2.7, -1.6], 2); b.label("Hot in, cooler out", [0.4, 2.5, -2.6], 2); b.label("Drip pan and leak sensor", [-4.1, 0.08, -2.2], 3); b.label("Booster fan and second lint trap", [-4.75, 2.7, -1.4], 3);
    b.label("Damp glass", [1.4, 1.6, z1], 4); b.label("Waterproof layer", [0.2, 0.05, 4.8], 5); b.label("Balcony drain", [3.8, 0.1, 5.4], 5); b.label("Sprinkler", [-1.8, 2.5, 1.0], 6); b.label("Fire door", [x0, 1.8, 1.4], 6); b.label("Smoke alarm", [0.6, 2.6, 0.9], 6);
    b.label("Living room", [-2.4, 0.8, 1.4], 0, { key: "only" }); b.label("Bedroom", [4.0, 0.7, 1.5], 0, { key: "only" }); b.label("Bathroom", [3.4, 0.7, -2.4], 0, { key: "only" }); b.label("Kitchen", [-1.0, 1.0, -2.6], 0, { key: "only" }); b.label("Laundry", [-4.1, 1.9, -2.5], 0, { key: "only" }); b.label("Balcony", [1.0, 0.2, 5.0], 0, { key: "only" }); b.label("Shared shaft", [0.7, 3.8, sz], 0, { key: "only" });
  }
};

/* ------------------------------------------------------------------ bungalow */
const BUNGALOW = {
  id: "bungalow", name: "Bungalow", own: own([0, 1.6, 0], 27, 0.6, 0.38),
  blurb: "Everything on one level, over a basement of the same size. There are no bedrooms upstairs to climb to. In return, the roof and the foundation are twice as big for the same living space, and those are the two parts that keep water out.",
  facts: [["Neighbours", "None attached"], ["Heating", "Your own furnace, with long runs of duct"], ["Water shut-off", "Yours, in the basement at the front wall"], ["Roof and outside walls", "All yours, and there is more roof than in a two-storey"], ["Best question", "How old are the roof and the drain tile around the basement?"]],
  steps: [
    { t: "Wide and low", d: "Living space sits at one end and bedrooms at the other. With no upper floor, more of the ceiling touches a cold attic, so attic insulation matters more here than in any other kind of home.", at: [0, 1.6, 0], dist: 24, az: 0.6, el: 0.4 },
    { t: "Twice the roof", d: "For the same living space, a bungalow has about twice the roof of a two-storey. That is more shingles to replace, more gutter to clean and more places for ice to build up. It is also much easier and safer to reach.", at: [0, 4.4, 0], dist: 21, az: 0.6, el: 0.45 },
    { t: "Long ducts, uneven rooms", d: "The furnace sits near the middle, but the far bedrooms are at the end of a long duct. They are often the coldest in January. Seal the duct joints and check that nothing covers the vents before blaming the furnace.", at: [0, -0.2, 0], dist: 20, az: 0.5, el: 0.2 },
    { t: "Hot water takes its time", d: "If the water heater is at one end and the bathroom at the other, you wait for the pipe to clear. Every wait sends cold water down the drain. Insulating the pipe helps, and so does a small pump on a timer.", at: [1, -0.4, -1], dist: 19, az: 0.45, el: 0.2 },
    { t: "A long wall against the earth", d: "More foundation means more length to crack and more ground to drain. Keep soil sloping away on all four sides, with downspouts that end two metres out.", at: [4, -1.2, 3.5], dist: 16, az: 0.7, el: 0.2 },
    { t: "Easy to grow old in", d: "One level, wide halls and a bathroom near the bedroom make this the simplest home to live in with a sore knee or a wheelchair. Moving the laundry up from the basement is often the most useful change.", at: [3.5, 1.2, 0], dist: 15, az: 0.6, el: 0.55 }
  ],
  watch: ["A far bedroom that is always cold", "Ice or icicles along the long eaves", "Cracks or damp marks along the basement walls", "Shingle grit collecting in the gutters", "A long wait for hot water that is getting longer"],
  build(b) {
    const X = 7, Z = 3.6, B = -2.5, h = 2.6; ground(b, 11, 8);
    frame(b, [-X, X], [0, h], [-Z, Z], LIME); frame(b, [-X, X], [B, 0], [-Z, Z], 0x9a948a); gable(b, -X - 0.4, X + 0.4, h, Z + 0.4, 1.7, LIME); for (let x = -6.6; x < 7; x += 1.2) b.line([[x, h, -Z - 0.4], [x, h + 1.7, 0], [x, h, Z + 0.4]], DIM); fill(b, "attic", [-X, X], [h, h + 0.3], [-Z, Z], 0xd9b6c4, 0.3);
    const w = (a, c, d, e) => wall(b, a, c, d, e, 0, h, 0x9fb0c2, 0.13); w(1.2, -Z, 1.2, Z); w(1.2, -0.6, X, -0.6); w(4.1, -0.6, 4.1, Z); w(3.0, -Z, 3.0, -0.6); w(-1.6, -Z, -1.6, -0.4);
    [[-4.6, 2.6], [-1.2, 1.4], [2.6, 1.2], [5.5, 1.2]].forEach(([x, q]) => pane(b, x, 0.8, Z + 0.02, q, 1.3)); b.line([[0.0, 0, Z + 0.02], [0.0, 2.1, Z + 0.02], [0.8, 2.1, Z + 0.02], [0.8, 0, Z + 0.02]], WOOD);
    sofa(b, -4.4, 0, 1.6); counter(b, -4.2, 0, -3.2, 4.2); b.box([-3.6, 0.4, -1.0], [1.6, 0.7, 0.9], WOOD); bed(b, 2.7, 0, 1.8); bed(b, 5.6, 0, 1.8); bed(b, 5.4, 0, -2.4); b.box([2.0, 0.28, -3.1], [1.4, 0.56, 0.75], 0xe4e7e6); b.cyl([2.6, 0.25, -1.4], 0.24, 0.5, 0xe4e7e6); steps(b, 0.5, -1.8, B, 0, 2.6);
    [-1, 1].forEach((s) => b.emit("storm", { at: [0, h + 1.75, 0.1 * s], dir: [0, -0.42, s], len: 4.2, spread: 0.02, n: 90, st: 1, speed: 0.35, area: [14, 0, 0] })); b.pipe("storm", [[-7.4, h - 0.05, 4.1], [7.4, h - 0.12, 4.1], [7.45, 0.15, 4.1], [9.6, 0.05, 4.8]], { r: 0.06, st: 1, speed: 0.7 }); b.emit("heat", { at: [0, h, 0], dir: [0, 1, 0], len: 1.0, spread: 0.05, n: 90, st: 0, speed: 0.2, size: 1.3, area: [13, 0, 5] });
    furnace(b, -1.0, B, -1.2); b.duct("supply", [[-1.0, B + 1.5, -1.2], [-1.0, -0.3, -1.2], [-1.0, -0.3, 0], [6.2, -0.3, 0]], { w: 0.45, h: 0.26, st: 2, speed: 0.6 }); b.duct("supply", [[-1.0, -0.3, 0], [-6.2, -0.3, 0]], { w: 0.45, h: 0.26, st: 2, speed: 0.6 });
    [[-5.8, 2.8, 26], [-3.0, 2.8, 26], [2.6, 2.8, 16], [6.0, 2.8, 7], [6.0, -2.8, 7]].forEach(([x, z, n]) => { b.pipe("supply", [[x, -0.3, 0], [x, -0.25, z], [x, 0.02, z]], { r: 0.08, st: 2, speed: 0.6 }); b.emit("supply", { at: [x, 0.05, z], dir: [0, 1, -0.2 * Math.sign(z)], len: 1.7, spread: 0.25, n, st: 2, speed: 0.3 }); });
    tank(b, -2.0, B, -2.8); b.pipe("cold", [[-6.0, -1.9, 8], [-6.0, -1.9, 3.3], [-6.0, -0.6, 3.3], [-6.0, -0.6, -2.8], [-2.1, -0.6, -2.8], [-2.1, B + 1.3, -2.8]], { r: 0.04, st: 3, speed: 0.6 }); b.box([-6.0, -1.2, 3.3], [0.2, 0.2, 0.2], 0xc93a2a); b.pipe("hot", [[-1.9, B + 1.3, -2.8], [-1.9, -0.45, -2.8], [2.2, -0.45, -2.8], [2.2, 0.5, -3.4]], { r: 0.04, st: 3, speed: 0.4 }); b.pipe("hot", [[-1.9, -0.45, -2.8], [-4.2, -0.45, -2.8], [-4.2, 0.8, -3.4]], { r: 0.035, st: 3, speed: 0.5 });
    b.pipe("storm", [[-7.3, B - 0.1, 3.9], [7.3, B - 0.2, 3.9], [7.3, B - 0.25, -3.9], [-7.3, B - 0.1, -3.9], [-7.3, B - 0.1, 3.9]], { r: 0.08, st: 4, speed: 0.4 }); b.emit("storm", { at: [2, 0, 5.6], dir: [0, -1, -0.45], len: 2.6, spread: 0.12, n: 50, st: 4, speed: 0.25, area: [9, 0, 1] });
    b.emit("exit", { at: [5.6, 0.1, 0.8], dir: [-1, 0, -0.32], len: 3.4, spread: 0.02, n: 20, st: 5, speed: 0.35, legend: false }); b.box([3.5, 0.5, -3.2], [0.7, 1.0, 0.7], 0xe4e7e6); b.box([4.3, 0.5, -3.2], [0.7, 1.0, 0.7], 0xe4e7e6);

    b.label("Living end", [-4.4, 1.2, 1.6], 0); b.label("Bedroom end", [5.6, 1.0, 1.8], 0); b.label("Attic insulation", [-5, h + 0.3, 3], 0); b.label("Long eaves and gutter", [-3, h, 4.1], 1); b.label("Furnace near the middle", [-1.0, B + 1.5, -1.0], 2); b.label("Weakest air flow", [6.0, 0.3, 2.8], 2); b.label("Water heater", [-2.0, B + 1.3, -2.6], 3); b.label("Long wait here", [2.2, 0.6, -3.3], 3); b.label("Main shut-off", [-6.0, -1.1, 3.3], 3);
    b.label("Drain around the footing", [3, B - 0.15, 3.9], 4); b.label("Laundry on the main floor", [3.9, 1.05, -3.0], 5); b.label("Short, level walk", [4.0, 0.15, 0.3], 5);
    b.label("Living room", [-4.4, 1.0, 1.6], 0, { key: "only" }); b.label("Kitchen", [-4.2, 1.0, -2.9], 0, { key: "only" }); b.label("Three bedrooms", [5.6, 0.9, 1.8], 0, { key: "only" }); b.label("Full basement", [4, -1.5, 3.6], 0, { key: "only" }); b.label("Big, low roof", [0, h + 1.5, 0.6], 0, { key: "only" });
  }
};

/* ------------------------------------------------------------------ house with a basement suite */
const SUITE = {
  id: "basement-suite", name: "House with a suite", own: own([0, 1.8, 0], 25, 0.6, 0.26),
  blurb: "One house, two households. The lime part is a separate home in the basement, with its own door, kitchen and bathroom. Most of what makes a suite safe is hidden: the ceiling between the homes, the window you could climb out of, and alarms that talk to each other.",
  facts: [["Neighbours", "One household above or below"], ["Heating", "Best with its own; a shared furnace can carry smoke and smells"], ["Water shut-off", "Often one for both homes, so both need to know where"], ["Roof and outside walls", "The owner of the house"], ["Best question", "Is the suite approved by the city, and can I see the paperwork?"]],
  steps: [
    { t: "Two homes in one house", d: "A legal suite has its own entrance, kitchen, bathroom and sleeping space, and it has been inspected. Many basements have been rented without that. An unapproved suite can leave both households without insurance cover when they need it.", at: [0, 1.0, 0], dist: 23, az: 0.6, el: 0.25 },
    { t: "A window you can get out of", d: "Every bedroom needs a second way out. The window has to open wide enough for an adult to climb through, without tools or a key, and the well outside needs room to stand and a way up. If you have to remove a screen and three screws, it does not count.", at: [4.0, -1.2, 3.9], dist: 9, az: 0.55, el: 0.35 },
    { t: "The ceiling holds back fire", d: "Fire-rated board is fixed to the ceiling, with every gap sealed around pipes and ducts. It slows fire and smoke so people upstairs have time to leave. A hole cut for a pot light undoes the work, unless a fire-rated box covers it.", at: [0, 0.1, 0.5], dist: 13, az: 0.7, el: 0.12 },
    { t: "Alarms that sound together", d: "If smoke starts in the suite, the alarm on the top floor should go off too. Linked alarms do that by wire or by radio. Each home needs smoke alarms and carbon monoxide alarms near where people sleep.", at: [0.5, 2.6, 0], dist: 18, az: 0.6, el: 0.2 },
    { t: "Heat and air for each home", d: "Sharing one furnace means sharing air, and that can carry smoke between homes. Many cities want the suite to have a separate heat source. Electric baseboards or a small heat pump are common choices.", at: [-1.5, -0.8, -1.5], dist: 14, az: 0.45, el: 0.2 },
    { t: "The lowest drain gets hit first", d: "If the city sewer backs up, the suite's shower and toilet are the first places it comes out. A backwater valve closes by itself and keeps it in the pipe. While it is shut, nobody upstairs should run water: it has nowhere to go.", at: [2.0, -2.4, 0.5], dist: 13, az: 0.6, el: 0.2 }
  ],
  watch: ["A bedroom window that is painted shut, barred or too small", "Alarms that sound on one floor only", "New holes in the suite ceiling", "Gurgling from the basement shower", "A furnace room that can only be reached through one household's locked door"],
  build(b) {
    const X = 5, Z = 3.8, B = -2.5; ground(b, 10, 8);
    frame(b, [-X, X], [0, 2.7], [-Z, Z], GREY); frame(b, [-X, X], [2.7, 5.4], [-Z, Z], GREY); gable(b, -X, X, 5.4, Z + 0.3, 2, GREY); frame(b, [-X, X], [B, -0.12], [-Z, Z], LIME); fill(b, "mine", [-X, X], [B, -0.2], [-Z, Z], LIME, 0.06); b.box([0, B - 0.06, 0], [10, 0.12, 7.6], 0x2c343c);
    [[-3, 1.0], [1.6, 1.0], [-3, 3.7], [1.6, 3.7]].forEach(([x, y]) => pane(b, x, y, Z + 0.02, 1.8, 1.2)); b.line([[-0.9, 0, Z + 0.02], [-0.9, 2.1, Z + 0.02], [0, 2.1, Z + 0.02], [0, 0, Z + 0.02]], WOOD); sofa(b, -2.8, 0, 1.4); counter(b, 2.6, 0, -3.4, 3.2); bed(b, -3.4, 2.7, 1.8); bed(b, 2.8, 2.7, 1.8);
    // suite
    const w = (a, c, d, e) => wall(b, a, c, d, e, B, 2.3, LIME, 0.08); w(2.2, 0.4, 2.2, Z); w(2.2, 0.4, X, 0.4); w(2.2, -Z, 2.2, -1.0); w(-2.6, -Z, -2.6, -1.2); w(-X, -1.2, -2.6, -1.2);
    bed(b, 3.8, B, 2.0); sofa(b, -1.2, B, 1.8); counter(b, -0.4, B, -3.4, 2.8); b.box([4.2, B + 0.05, -3.0], [1.2, 0.1, 1.2], 0xe4e7e6); b.cyl([2.8, B + 0.25, -3.1], 0.24, 0.5, 0xe4e7e6); furnace(b, -4.2, B, -3.0); tank(b, -3.2, B, -3.0);
    // own entrance: outside steps on the left
    b.line([[-X, B, 1.0], [-X, B + 2.1, 1.0], [-X, B + 2.1, 1.9], [-X, B, 1.9]], WOOD); frame(b, [-6.4, -X], [B, 0], [0.9, 5.4], 0x9a948a); steps(b, -5.7, 3.8, B, 0, 3.0, 1.0);
    // window well
    pane(b, 3.8, -1.75, Z + 0.02, 1.4, 1.2); frame(b, [2.9, 4.7], [-2.1, 0.12], [Z, Z + 1.3], STEEL); [0, 1, 2, 3].forEach((k) => b.box([4.6, -1.7 + k * 0.45, Z + 0.7], [0.06, 0.05, 0.5], STEEL)); b.emit("exit", { at: [3.8, -1.6, 2.6], dir: [0, 0.5, 1], len: 2.6, spread: 0.05, n: 26, st: 1, speed: 0.4 }); b.emit("exit", { at: [-2.0, B + 0.4, 1.4], dir: [-1, 0, 0], len: 3.4, spread: 0.04, n: 24, st: 0, speed: 0.4 });
    fill(b, "sep", [-X, X], [-0.16, -0.02], [-Z, Z], FIREWALL, 0.34); b.emit("smoke", { at: [-0.4, B + 1.0, -2.8], dir: [0, 1, 0.1], len: 1.35, spread: 0.2, n: 40, st: 2, speed: 0.3, size: 1.5 }); b.emit("smoke", { at: [0, -0.4, -0.5], dir: [0.4, 0.01, 0.6], len: 1.8, spread: 0.5, n: 60, st: 2, speed: 0.12, size: 1.8, area: [5, 0.1, 4] });
    const A = [[0.6, -0.3, 0.6], [0.6, 2.6, 0.6], [0.6, 5.3, 0.6]]; A.forEach((p) => alarm(b, ...p)); alarm(b, 3.8, -0.3, 1.0); b.wire("ctrl", [A[0], [0.9, -0.2, 0.6], [0.9, 5.4, 0.6], A[2]], { st: 3, r: 0.02 }); b.wire("ctrl", [A[0], [3.8, -0.26, 1.0]], { st: 3, r: 0.02 }); A.forEach((p) => b.emit("ctrl", { at: p, dir: [0, -0.3, 1], len: 1.4, spread: 0.8, n: 16, st: 3, speed: 0.6 }));
    b.duct("supply", [[-4.2, B + 1.5, -3.0], [-4.2, -0.35, -3.0], [-4.2, -0.35, -3.6], [-4.2, 2.8, -3.6]], { w: 0.32, h: 0.24, st: 4, speed: 0.6 }); b.emit("supply", { at: [-4.2, 0.3, -3.3], dir: [0.5, 0.4, 1], len: 2.4, spread: 0.3, n: 24, st: 4, speed: 0.35 }); [[-1.2, 3.6], [3.6, 0.55]].forEach(([x, z]) => { b.box([x, B + 0.16, z], [1.8, 0.24, 0.12], 0xe4e7e6); b.emit("supply", { at: [x, B + 0.3, z], dir: [0, 1, z > 2 ? -0.2 : 0.2], len: 1.4, spread: 0.1, n: 18, st: 4, speed: 0.3, area: [1.6, 0, 0] }); });
    b.pipe("drain", [[4.2, B, -3.0], [4.2, B - 0.4, -3.0], [2.0, B - 0.5, -1.0]], { r: 0.07, st: 5, speed: 0.5 }); b.pipe("drain", [[2.0, 3.2, -3.6], [2.0, B - 0.4, -3.6], [2.0, B - 0.5, -1.0], [2.0, B - 0.75, 8]], { r: 0.1, st: 5, speed: 0.5 }); b.box([2.0, B - 0.6, 2.8], [0.5, 0.45, 0.6], LIME); b.emit("drain", { at: [2.0, B - 0.75, 7.6], dir: [0, 0, -1], len: 4.2, spread: 0.04, n: 40, st: 5, speed: 0.4, size: 1.3, legend: false });

    b.label("Suite entrance", [-X, -0.5, 1.4], 0); b.label("Main home", [-3, 4.4, 3.8], 0); b.label("Opens without tools", [3.8, -1.1, Z], 1); b.label("Room to stand, and a way up", [4.6, -0.2, Z + 0.9], 1); b.label("Fire-rated ceiling", [-2.6, -0.1, 3.4], 2); b.label("Smoke held below", [0.5, -0.5, 1.2], 2); b.label("Linked alarms", [0.6, 5.3, 0.6], 3); b.label("In the suite too", [0.6, -0.35, 0.6], 3);
    b.label("Furnace for upstairs", [-4.2, B + 1.5, -2.9], 4); b.label("Suite has its own heat", [-1.2, B + 0.35, 3.5], 4); b.label("Backwater valve", [2.0, B - 0.4, 2.8], 5); b.label("Lowest drain", [4.2, B + 0.1, -3.0], 5);
    b.label("Upstairs home", [-3, 4.4, 3.8], 0, { key: "only" }); b.label("Suite", [-1.2, B + 0.9, 1.8], 0, { key: "only" }); b.label("Its own door", [-X, -0.5, 1.4], 0, { key: "only" }); b.label("Escape window", [3.8, -1.0, Z], 0, { key: "only" }); b.label("Fire-rated ceiling", [2.2, -0.1, 3.7], 0, { key: "only" });
  }
};

export const HOMES = {
  id: "homes", name: "Home types", group: "Overview", pick: "Home",
  icon: "M3 21V9l5-4 5 4v12M13 21V4h8v17M6 12h4M6 16h4M16 8h2M16 12h2M16 16h2M2 21h20",
  summary: "Not everyone lives in a two-storey house. See how a townhouse, an apartment building, a condo, a bungalow and a house with a suite are put together, and which parts are yours to look after.",
  care: ["Know where your water shut-off is, and whether you are allowed to use it", "Keep the number for your building or owner where everyone at home can find it", "Test your smoke and carbon monoxide alarms every month", "Clean or replace your own filters, even when the building makes the heat", "Report leaks the day you see them"],
  ask: ["Which parts of this home am I responsible for, in writing?", "Is there money set aside for the roof, windows and pipes?", "What work needs permission before I start?", "What does my insurance need to cover here?", "Who do I call after hours?"],
  compare: ["Neighbours", "Heating", "Water shut-off", "Roof and outside walls", "Best question"],
  variants: [TOWN, BLOCK, CONDO, BUNGALOW, SUITE]
};
