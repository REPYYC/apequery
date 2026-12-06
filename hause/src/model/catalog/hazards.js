// Hazards: the ways a house gets damaged or makes people ill. Each one has a demonstration in the model (its own
// view, or a view a system already has: `view: "system--type"`), the signs to watch for, how to prevent it, and what
// to do if it happens. `go` on a prevention item points at the system where that part can be seen.
import { AT, X0, X1, Z0, Z1, YB, Y1, Y2, Y3, YT, roofY, TONE, KIND, cabinet, tankBody, waterLines, gasLine, panel, PANEL_TOP, ductwork } from "./common.js";
import { YR } from "../shell.js";
import { atticBase } from "./envelope.js";
import { dwv } from "./water.js";

const p = (text, go) => ({ text, go });
const SL = Math.atan(0.6);

/* ------------------------------------------------------------------ attic rain */
const ATTIC_RAIN = {
  steps: [
    { t: "A long cold snap sets it up", d: "Through a stretch of deep cold the roof deck sits at the outdoor temperature, far below freezing. Any moisture that reaches it freezes on contact.", at: [0, Y3 + 1.2, 0], dist: 18, az: 0.62, el: 0.4 },
    { t: "Warm, damp air leaks into the attic", d: "House air carries moisture from showers, cooking and breathing. It rises through gaps in the top-floor ceiling: the attic hatch, pot lights, the bath fan housing, plumbing and wiring holes. A bath fan duct that has come loose blows straight into the attic.", at: [1, Y3 + 0.3, -0.5], dist: 13, az: 0.5, el: 0.35 },
    { t: "Frost builds on the nails and the deck", d: "The vapour freezes onto the coldest surfaces: the tips of the roofing nails poking through and the underside of the deck. Over weeks it builds a thick white layer that no one sees.", at: [0, roofY(1.6) - 0.3, -1.6], dist: 10, az: 2.4, el: 0.1 },
    { t: "A chinook melts it all at once", d: "A warm wind can lift the temperature by twenty degrees in hours. Weeks of frost melt in an afternoon, far faster than the attic's ventilation can carry the water away.", at: [0, YR, 0], dist: 18, az: 0.62, el: 0.35 },
    { t: "It rains inside the attic", d: "The meltwater drips off every nail onto the insulation, soaks through, and comes out where the ceiling has a weak point: stains spreading from a light fixture, water running out of a pot light or along a ceiling crack. It is often mistaken for a roof leak.", at: [-1.5, Y3 - 0.2, 1.2], dist: 11, az: 0.4, el: 0.25 },
    { t: "The fix is in the ceiling", d: "Seal the attic hatch and every hole through the top-floor ceiling. Make sure bath fan ducts are connected, insulated and end outdoors. Keep winter indoor humidity moderate. More attic ventilation helps a little; it does not cure a leaky ceiling.", at: [0, Y3, 0], dist: 18, az: 0.62, el: 0.45 }
  ],
  build(b) {
    atticBase(b);
    b.emit("cool", { at: [0, YR + 1.6, 0], dir: [0, -1, 0], len: 2.0, spread: 0.2, n: 60, st: 0, speed: 0.4, size: 1.0, area: [12, 0, 10] });
    const leaks = [[0, Y3, 0.9, "Attic hatch"], [-2.5, Y3, 1.5, "Pot light"], [2.4, Y3, -1.8, "Bath fan, duct loose"], [-3.2, Y3, -2.2, "Plumbing vent hole"], [3, Y3, 2.4, "Ceiling light box"]];
    leaks.forEach(([x, y, z]) => { b.glow([x, y + 0.02, z], [0.3, 0.02, 0.3], 0xffb38a); b.emit("leak", { at: [x, y - 0.4, z], dir: [0, 1, 0], len: 2.0, spread: 0.2, n: 12, st: 1, speed: 0.35, size: 1.2 }); });
    b.pipe("leak", [[2.4, Y3 - 0.1, -1.8], [2.4, Y3 + 0.5, -1.8], [1.8, Y3 + 0.55, -1.2]], { r: 0.06, st: 1, speed: 0.8 });
    [1, -1].forEach((s) => {
      b.heat([-5, roofY(0.6) - 0.06, 0.6 * s], [5, roofY(0.6) - 0.06, 0.6 * s], [5, roofY(3.6) - 0.06, 3.6 * s], [-5, roofY(3.6) - 0.06, 3.6 * s], 0, { color: 0xdfe9f2, gain: 0.55 });
      for (let x = -4.6; x <= 4.7; x += 0.6) for (let z = 0.9; z < 3.6; z += 0.7) b.cyl([x, roofY(z) - 0.1, z * s], 0.0, 0.1, 0xdfe9f2, { r2: 0.035, glow: true, edge: false, seg: 5, lv: 3 });
    });
    b.emit("supply", { at: [-8, YR, 0], dir: [1, -0.1, 0], len: 7, spread: 0.3, n: 40, st: 3, speed: 0.4, size: 1.2, area: [0, 3, 9] });
    b.emit("melt", { at: [0, roofY(2) - 0.2, 0], dir: [0, -1, 0], len: 1.6, spread: 0.04, n: 90, st: 4, speed: 0.5, size: 0.9, area: [9.5, 0, 6.5] });
    [[-2.5, 1.5], [3, 2.4], [0.6, -2.4]].forEach(([x, z]) => { b.heat([x - 0.6, Y3 - 0.02, z - 0.6], [x + 0.6, Y3 - 0.02, z - 0.6], [x + 0.6, Y3 - 0.02, z + 0.6], [x - 0.6, Y3 - 0.02, z + 0.6], 0, { color: 0x8a6a3a, gain: 1.4 }); b.emit("melt", { at: [x, Y3 - 0.1, z], dir: [0, -1, 0], len: 1.6, spread: 0.05, n: 10, st: 4, speed: 0.5, size: 0.9 }); });
    leaks.forEach(([x, y, z]) => b.glow([x, y + 0.03, z], [0.34, 0.02, 0.34], 0x5fe07a));
    b.pipe("fresh", [[2.4, Y3 - 0.1, -1.8], [2.4, Y3 + 0.55, -1.8], [2.4, roofY(-2.2), -2.2], [2.4, roofY(-2.2) + 0.15, -2.2]], { r: 0.06, st: 5, speed: 0.8, legend: false });
    leaks.forEach(([x, y, z, n]) => b.label(n, [x, y, z], 1));
    b.label("Deep cold outside", [0, YR + 1.2, 0], 0); b.label("Frost on the nails", [1.5, roofY(2) - 0.15, -2], 2); b.label("Frost on the deck", [-2, roofY(1.2) - 0.1, 1.2], 2); b.label("Chinook: warm wind", [-6.5, YR, 0], 3);
    b.label("Dripping onto the insulation", [0, roofY(2) - 0.5, 1], 4); b.label("Stain around a light", [-2.5, Y3, 1.5], 4); b.label("Sealed", [0, Y3, 0.9], 5); b.label("Fan duct to a roof hood", [2.4, roofY(-2.2) + 0.15, -2.2], 5);
    b.label("Air leaks", [-2.5, Y3, 1.5], 0, { key: true }); b.label("Frost under the roof", [1.5, roofY(2) - 0.15, -2], 0, { key: true });
  }
};

/* ------------------------------------------------------------------ sewer backup */
const SEWER = {
  steps: [
    { t: "A storm overloads the city main", d: "Heavy rain or a fast melt pours into the sewers. In older neighbourhoods rain and sewage share the same pipes. When more water arrives than the main can carry, it fills and the level rises above the pipes that drain each house.", at: [1, -3.0, 9], dist: 16, az: 0.3, el: 0.2 },
    { t: "Sewage flows back up the lateral", d: "Water finds its own level. Once the main is higher than your basement floor, sewage runs backward up your sewer line toward the house.", at: [1.8, -2.9, 6], dist: 11, az: 0.5, el: 0.2 },
    { t: "It comes out the lowest opening", d: "The first place it reaches is the lowest drain: usually the basement floor drain, then a basement toilet or shower. Once it starts, every drain below the level of the street main can overflow.", at: [-2.9, YB, -1.8], dist: 8, az: 0.5, el: 0.4 },
    { t: "Using water upstairs makes it worse", d: "With the line blocked downstream, every flush, shower and load of laundry upstairs drains straight down into the basement too.", at: [2.3, 1, -3.8], dist: 15, az: 0.8, el: 0.25 },
    { t: "Downspouts tied into the sewer add to it", d: "In some older houses the downspouts or the weeping tile drain into the sanitary sewer. In a storm they add roof and groundwater to a line that is already overwhelmed.", at: [5.3, -0.5, 4.6], dist: 11, az: 0.9, el: 0.25 },
    { t: "A backwater valve stops it", d: "A one-way valve in the main drain closes when flow reverses, so the city main cannot push into the house. With it, the house stays dry, as long as no one uses water until the storm passes.", at: [1.8, -2.6, 3.0], dist: 7, az: 0.5, el: 0.3 }
  ],
  build(b) {
    dwv(b, { trap: 2, branch: 3, stack: 3, vent: 3, out: 0 });
    b.emit("storm", { at: [0, 6, 9.3], dir: [0, -1, 0], len: 6, spread: 0.2, n: 90, st: 0, speed: 0.8, size: 0.8, area: [20, 0, 2.6] });
    b.pipe("storm", [[-9.5, -3.2, 9.0], [9.5, -3.2, 9.0]], { r: 0.2, st: 0, speed: 0.9 });
    b.pipe("drain", [[1.8, -3.15, 9.0], [1.8, -2.84, 3.9], [1.8, -2.75, 1.5], [-2.9, -2.6, -1.8], [-2.9, YB + 0.05, -1.8]], { r: 0.07, st: 1, speed: 0.6 });
    b.emit("drain", { at: [-2.9, YB + 0.05, -1.8], dir: [0, 1, 0], len: 0.6, spread: 0.2, n: 20, st: 2, speed: 0.6, size: 1.1 });
    b.heat([X0 + 0.05, YB + 0.12, Z0 + 0.05], [X1 - 0.05, YB + 0.12, Z0 + 0.05], [X1 - 0.05, YB + 0.12, Z1 - 0.05], [X0 + 0.05, YB + 0.12, Z1 - 0.05], 0, { color: 0x7a8a5a, gain: 1.1 });
    b.box([3.4, YB + 0.22, 2.9], [0.4, 0.44, 0.6], 0xd9dcd6); b.emit("drain", { at: [3.4, YB + 0.45, 2.9], dir: [0, 1, 0], len: 0.3, spread: 0.1, n: 8, st: 2, speed: 0.4, size: 0.9, legend: false });
    b.emit("cold", { at: [2.3, Y2 + 0.3, -3.6], dir: [0, -1, 0], len: 5.8, spread: 0.05, n: 24, st: 3, speed: 0.6, size: 0.8, legend: false });
    const ey = roofY(4.55) - 0.05;
    b.pipe("storm", [[5.3, ey, 4.62], [5.3, 0.1, 4.62], [5.3, -1.5, 4.62], [5.3, -2.7, 4.1], [1.8, -2.8, 3.95]], { r: 0.045, st: 4, speed: 0.8 });
    b.box([1.8, -2.74, 3.0], [0.34, 0.3, 0.5], 0x2f3a44, { edge: 0xc6f24e }); b.box([1.8, YB + 0.02, 3.0], [0.4, 0.04, 0.4], 0xb9beba); b.glow([1.8, -2.74, 3.26], [0.26, 0.24, 0.03], 0xc6f24e);
    b.label("City main running full", [-3, -3.2, 9.0], 0); b.label("Rain into the sewer", [0, 3, 9.3], 0); b.label("Flowing backward up the lateral", [1.8, -3.0, 6.0], 1);
    b.label("Floor drain overflowing", [-2.9, YB, -1.8], 2); b.label("Basement toilet", [3.4, YB + 0.45, 2.9], 2); b.label("Sewage on the floor", [1, YB + 0.12, -1], 2); b.label("Water from upstairs drains down too", [2.3, 1.5, -3.8], 3);
    b.label("Downspout tied into the sewer", [5.3, -0.5, 4.62], 4); b.label("Backwater valve", [1.8, -2.6, 3.0], 5);
    b.label("Floor drain", [-2.9, YB, -1.8], 0, { key: true }); b.label("City sewer main", [-3, -3.2, 9.0], 0, { key: true }); b.label("Backwater valve", [1.8, -2.6, 3.0], 0, { key: true });
  }
};

/* ------------------------------------------------------------------ carbon monoxide */
const GX0 = 5.15, GX1 = 9.0, GZ0 = -0.6, GZ1 = 4.0; // an attached garage on the side of the house
const CO = {
  steps: [
    { t: "Where it comes from", d: "Carbon monoxide is made whenever fuel burns without enough air: in a furnace, boiler, water heater, gas range or fireplace, and in car and generator engines. It has no colour, no smell, and it builds up quietly.", at: [-2.6, -1.0, -2.6], dist: 11, az: 0.4, el: 0.3 },
    { inside: true, t: "A cracked heat exchanger", d: "Years of heating and cooling can crack the metal wall between a furnace's flame and the air it blows into the house. Exhaust can then leak into the supply air and be carried to every room.", at: [-3.5, -1.1, -2.3], dist: 6, az: 0.5 },
    { t: "A blocked vent", d: "Snow drifting over a side-wall vent, a nest in a chimney, or a collapsed flue liner gives the exhaust nowhere to go. In newer furnaces a safety switch shuts the burner off; older equipment may keep running.", at: AT.sidevent, dist: 8, az: -0.4 },
    { t: "Exhaust pulled back down the chimney", d: "When fans and a dryer push more air out of a tight house than can get in, the house can draw air back down the water heater's chimney, bringing the exhaust with it. Soot or scorching at the draft hood is the clue.", at: [-1.8, -0.6, -3.3], dist: 6.5, az: 0.4 },
    { t: "An engine running in the garage", d: "A car warming up in an attached garage, even with the big door open, can push carbon monoxide through the door, gaps around pipes and the shared wall into the house. Never run an engine or a portable generator in a garage.", at: [6.5, 0.8, 1.6], dist: 11, az: 1.2, el: 0.3 },
    { t: "Alarms, and what to do", d: "Put a carbon monoxide alarm outside the sleeping areas and on each level with a fuel-burning appliance. If it sounds, or people have headaches, dizziness or nausea that ease outdoors, get everyone out and call from outside. Do not go back in until the source is found.", at: [0.6, Y2 + 1.4, 0.2], dist: 16, az: 0.5, el: 0.35 }
  ],
  build(b) {
    cabinet(b, { type: "gas", he: false, st: { fire: 1, hx: 1, air: 1 } });
    b.glow([-3.5, -1.06, -2.3], [0.35, 0.04, 0.3], 0xff4a3a);
    ductwork(b, { kind: "supply", sup: 1, ret: 1, puffs: false });
    b.pipe("pvc", [[-3.7, -0.9, -2.03], [-3.7, -0.9, -1.6], [-3.7, 0.42, -1.6], [-5.3, 0.42, -1.6]], { r: 0.06, st: 2, speed: 0.4 });
    b.box([-5.55, 0.35, -1.6], [0.5, 0.6, 0.8], 0xdfe9f2, { glow: true, edge: false });
    b.emit("co", { at: [-4.4, 0.42, -1.6], dir: [1, -0.3, 0], len: 1.2, spread: 0.3, n: 14, st: 2, speed: 0.25, size: 1.4 });
    tankBody(b); b.cyl([-1.8, -0.62, -3.3], 0.12, 0.12, TONE.steel);
    b.pipe("flue", [[-2.4, roofY(0.2) + 0.9, -0.2], [-2.4, -0.1, -0.2], [-1.8, -0.1, -3.3], [-1.8, -0.6, -3.3]], { r: 0.07, st: 3, speed: 0.5 });
    b.emit("co", { at: [-1.8, -0.62, -3.3], dir: [0.4, -0.2, 1], len: 1.0, spread: 0.25, n: 14, st: 3, speed: 0.3, size: 1.4 });
    // the attached garage, a car running, and a door into the house
    b.box([(GX0 + GX1) / 2, 1.4, (GZ0 + GZ1) / 2], [GX1 - GX0, 2.8, GZ1 - GZ0], 0x3a424c, { wire: true, edge: 0x8f9aa6, lv: 0 });
    b.box([7.1, 0.62, 1.6], [1.7, 0.7, 3.6], 0x1b2026, { wire: true, edge: 0x9aa5b1, lv: 0 }); b.box([7.1, 1.15, 1.4], [1.5, 0.45, 1.8], 0x1b2026, { wire: true, edge: 0x9aa5b1, lv: 0 });
    b.emit("co", { at: [7.4, 0.35, -0.3], dir: [-0.6, 0.6, 0.2], len: 2.6, spread: 0.5, n: 26, st: 4, speed: 0.2, size: 1.6 });
    b.box([5.05, Y1 + 0.9, 2.6], [0.06, 1.9, 0.85], 0x4a525d, { edge: 0xff7ad1 });
    b.emit("co", { at: [5.0, Y1 + 0.6, 2.6], dir: [-1, 0.1, 0], len: 2.4, spread: 0.4, n: 18, st: 4, speed: 0.15, size: 1.5 });
    // carbon monoxide spreading through the rooms
    b.emit("co", { at: [0, Y1 + 1.2, 0], dir: [0.2, 0.3, 0.2], len: 1.0, spread: 1.2, n: 60, st: 1, speed: 0.05, size: 1.6, area: [8, 2, 6] });
    b.emit("co", { at: [0, Y2 + 1.2, 0], dir: [0.2, 0.3, 0.2], len: 1.0, spread: 1.2, n: 40, st: 4, speed: 0.05, size: 1.6, area: [8, 2, 6], legend: false });
    [[0.9, Y3 - 0.05, 0.4], [0.9, Y2 - 0.05, 0.4], [-2.2, Y1 - 0.35, -1.2]].forEach((q) => b.box(q, [0.22, 0.05, 0.16], 0x7df9c0, { glow: true, edge: false }));
    b.label("Furnace", [-3.5, -0.7, -2.4], 0); b.label("Water heater", [-1.8, -0.7, -3.3], 0); b.label("Crack in the heat exchanger", [-3.5, -1.06, -2.3], 1); b.label("Exhaust carried into the ducts", [1.5, YT, -2.4], 1);
    b.label("Vent buried in snow", [-5.55, 0.6, -1.6], 2); b.label("Spilling at the draft hood", [-1.8, -0.6, -3.3], 3); b.label("Car running in the garage", [7.1, 1.4, 1.4], 4); b.label("Door into the house", [5.05, Y1 + 1.5, 2.6], 4);
    b.label("CO alarm near the bedrooms", [0.9, Y3 - 0.05, 0.4], 5); b.label("CO alarm on each level", [0.9, Y2 - 0.05, 0.4], 5);
    b.label("Furnace", [-3.5, -0.7, -2.4], 0, { key: true }); b.label("Attached garage", [7.1, 2.8, 1.7], 0, { key: true }); b.label("CO alarms", [0.9, Y2 - 0.05, 0.4], 0, { key: true });
  }
};

/* ------------------------------------------------------------------ mould */
const MOULD = {
  steps: [
    { t: "Mould needs three things", d: "Spores are everywhere, all the time. They grow when they land on something they can feed on, like drywall paper, wood or dust, and it stays damp for a day or two. Take away the moisture and nothing grows.", at: [0, 2.6, 0], dist: 23, az: 0.62, el: 0.34 },
    { t: "A bathroom with no working fan", d: "A shower puts litres of water into the air. Without a fan venting it outdoors, it condenses on the coldest surfaces: the ceiling, the outside wall and the window, and mould shows up in the corners.", at: [3.4, Y2 + 1.8, -3.3], dist: 8, az: 0.8, el: 0.3 },
    { t: "Basement walls and carpet", d: "Concrete stays cool and slightly damp. Carpet, wood framing or cardboard against it, with no vapour control, hold moisture against a cold surface. The mould grows on the back of the drywall and the underside of the carpet, out of sight.", at: [-3.6, -1.4, 3.6], dist: 8, az: 0.4, el: 0.25 },
    { t: "A slow leak inside a cabinet or wall", d: "A drip from a sink drain, a dishwasher or a fridge's water line can run for months behind a cabinet. The first sign is often a musty smell or a soft spot in the floor.", at: [1.3, Y1 + 0.3, -3.6], dist: 7, az: 2.6, el: 0.25 },
    { t: "The attic and window sills", d: "Attic frost that melts each spring stains the underside of the roof deck. Window sills collect condensation every cold morning. Both grow mould where water sits.", at: [0, Y3 + 0.8, -1], dist: 14, az: 2.4, el: 0.3 },
    { t: "Clean small patches; call for big ones", d: "A patch smaller than about a square metre on a hard surface can be cleaned with detergent and water, wearing gloves and a mask, once the moisture is fixed. Anything larger, inside walls, or after a flood is a job for a remediation contractor who contains the area first.", at: [0, 1.5, 0], dist: 22, az: 0.62, el: 0.34 }
  ],
  build(b) {
    const patch = (a, c, d, e, st) => b.heat(a, c, d, e, 0, { color: 0x3f6a2a, gain: 1.6 });
    // bathroom: steam, ceiling and wall corner mould, a dead fan
    b.box([3.0, Y3 - 0.32, -2.6], [0.34, 0.2, 0.34], 0x4a525d, { edge: 0xff5a3c });
    b.emit("leak", { at: [4.2, Y2 + 0.6, -3.6], dir: [0, 1, 0.3], len: 2.3, spread: 0.4, n: 40, st: 1, speed: 0.2, size: 1.4 });
    patch([2.4, Y3 - 0.32, -3.95], [4.95, Y3 - 0.32, -3.95], [4.95, Y3 - 0.32, -3.0], [2.4, Y3 - 0.32, -3.0]);
    patch([4.95, Y3 - 1.2, -3.95], [4.95, Y3 - 1.2, -3.0], [4.95, Y3 - 0.32, -3.0], [4.95, Y3 - 0.32, -3.95]);
    b.emit("mould", { at: [3.6, Y3 - 0.4, -3.4], dir: [0, -1, 0], len: 0.3, spread: 0.3, n: 16, st: 1, speed: 0.1, size: 1.2, area: [2, 0, 0.8] });
    // basement: carpet against cold concrete, mould behind the drywall
    b.heat([-4.95, YB + 0.02, 1.0], [-1.6, YB + 0.02, 1.0], [-1.6, YB + 0.02, 3.95], [-4.95, YB + 0.02, 3.95], 0, { color: 0x6a5a4a, gain: 0.8 });
    patch([-4.9, YB + 0.05, 3.9], [-1.6, YB + 0.05, 3.9], [-1.6, YB + 0.9, 3.9], [-4.9, YB + 0.9, 3.9]);
    b.emit("leak", { at: [-3.2, YB + 0.5, 3.6], dir: [0, 0.4, 1], len: 0.4, spread: 0.3, n: 20, st: 2, speed: 0.15, size: 1.2, area: [3, 0.6, 0], legend: false });
    b.emit("mould", { at: [-3.2, YB + 0.5, 3.85], dir: [0, 1, 0], len: 0.4, spread: 0.3, n: 18, st: 2, speed: 0.1, size: 1.2, area: [3, 0.6, 0] });
    // kitchen sink: slow drip in the cabinet
    b.pipe("drain", [[1.3, Y1 + 0.55, -3.8], [1.3, Y1 + 0.28, -3.8], [2.3, Y1 + 0.2, -3.8]], { r: 0.03, st: 3, speed: 0.4 });
    b.emit("cold", { at: [1.4, Y1 + 0.3, -3.75], dir: [0, -1, 0], len: 0.3, spread: 0.03, n: 8, st: 3, speed: 0.4, size: 0.8, legend: false });
    patch([0.6, Y1 + 0.02, -3.95], [2.0, Y1 + 0.02, -3.95], [2.0, Y1 + 0.02, -3.4], [0.6, Y1 + 0.02, -3.4]);
    // attic deck, window sill
    patch([-3, roofY(1.5) - 0.05, -1.5], [2, roofY(1.5) - 0.05, -1.5], [2, roofY(3.2) - 0.05, -3.2], [-3, roofY(3.2) - 0.05, -3.2]);
    patch([-3.85, Y2 + 0.85, 3.96], [-2.15, Y2 + 0.85, 3.96], [-2.15, Y2 + 0.95, 3.96], [-3.85, Y2 + 0.95, 3.96]);
    b.emit("melt", { at: [-3, Y2 + 1.3, 3.94], dir: [0, -1, 0], len: 0.4, spread: 0.02, n: 12, st: 4, speed: 0.3, size: 0.8, area: [1.4, 0.4, 0], legend: false });
    b.emit("leak", { at: [0, 2.5, 0], dir: [0.3, 0.2, 0.2], len: 0.8, spread: 1, n: 40, st: 0, speed: 0.05, size: 1.4, area: [9, 6, 7] });
    b.label("Damp air everywhere in the house", [0, 2.6, 1], 0); b.label("Bath fan not working", [3.0, Y3 - 0.32, -2.6], 1); b.label("Mould in the ceiling corner", [4.6, Y3 - 0.4, -3.6], 1);
    b.label("Carpet on cold concrete", [-3.2, YB + 0.02, 2.4], 2); b.label("Mould behind the drywall", [-3.2, YB + 0.6, 3.9], 2); b.label("Slow drip under the sink", [1.3, Y1 + 0.3, -3.75], 3);
    b.label("Stained roof deck", [-0.5, roofY(2.3), -2.3], 4); b.label("Wet window sill", [-3, Y2 + 0.9, 3.96], 4);
    b.label("Bathroom", [3.6, Y3 - 0.4, -3.4], 0, { key: true }); b.label("Basement wall", [-3.2, YB + 0.6, 3.9], 0, { key: true }); b.label("Attic", [-0.5, roofY(2.3), -2.3], 0, { key: true });
  }
};

/* ------------------------------------------------------------------ leaks and floods from inside */
const LEAKS = {
  steps: [
    { t: "The washing machine hoses", d: "Rubber washer hoses sit under full water pressure all the time. When one bursts it pours out hundreds of litres an hour until someone turns it off. Braided steel hoses, replaced every few years, are cheap insurance.", at: [3.6, YB + 0.8, -3.4], dist: 7, az: 0.7, el: 0.25 },
    { t: "The water heater", d: "A tank rusts from the inside. It usually starts with a slow seep at the base, then fails. Tanks past ten years, with rust at the fittings or water in the drain pan, are on borrowed time.", at: [-1.8, -1.5, -3.2], dist: 6.5, az: 0.4 },
    { t: "The toilet supply line", d: "The short flexible hose from the wall valve to the toilet tank is one of the most common sources of water claims. It fails at the plastic nut. It is also the one most often forgotten when people go away.", at: [2.9, Y2 + 0.3, -3.7], dist: 7, az: 0.6, el: 0.25 },
    { t: "The kitchen: dishwasher and fridge", d: "The dishwasher's supply and drain, and the thin water line behind a fridge with an ice maker, can drip unseen for months, or split and flood the kitchen and the ceiling below.", at: [2.5, Y1 + 0.3, -3.5], dist: 8, az: 2.6, el: 0.25 },
    { t: "Where it ends up", d: "Water travels. A leak upstairs comes through the ceiling of the room below, down the inside of walls and along the joists, and collects in the basement. The damage is usually far larger than the source.", at: [2.5, 1.2, -3], dist: 17, az: 0.9, el: 0.3 },
    { t: "Sensors, and a valve you can close", d: "Know where the main shut-off is and make sure it turns. Better still, put leak sensors at each of these spots, linked to a valve on the main that closes itself, so a burst hose is stopped in seconds.", at: AT.watermain, dist: 7, az: 0.3 }
  ],
  build(b) {
    tankBody(b); waterLines(b, { cold: 0, hot: 0 });
    b.emit("cold", { at: [3.6, YB + 1.1, -3.82], dir: [0, -0.4, 1], len: 1.2, spread: 0.2, n: 26, st: 0, speed: 0.6, size: 1.1 });
    b.heat([2.6, YB + 0.03, -3.9], [4.95, YB + 0.03, -3.9], [4.95, YB + 0.03, -1.6], [2.6, YB + 0.03, -1.6], 0, { color: 0x3fa9ff, gain: 1.1 });
    b.emit("cold", { at: [-1.8, -2.1, -3.0], dir: [0, -1, 0.4], len: 0.3, spread: 0.2, n: 14, st: 1, speed: 0.4, size: 1.0, legend: false });
    b.heat([-2.6, YB + 0.03, -3.9], [-1.0, YB + 0.03, -3.9], [-1.0, YB + 0.03, -2.6], [-2.6, YB + 0.03, -2.6], 0, { color: 0x3fa9ff, gain: 1.1 });
    b.glow([2.88, Y2 + 0.3, -3.76], [0.1, 0.1, 0.1], 0xff5a3c);
    b.emit("cold", { at: [2.88, Y2 + 0.3, -3.7], dir: [0, -0.5, 1], len: 0.8, spread: 0.2, n: 18, st: 2, speed: 0.6, size: 1.0, legend: false });
    b.heat([2.2, Y2 + 0.02, -3.9], [3.4, Y2 + 0.02, -3.9], [3.4, Y2 + 0.02, -2.6], [2.2, Y2 + 0.02, -2.6], 0, { color: 0x3fa9ff, gain: 1.1 });
    b.box([2.3, Y1 + 0.45, -3.62], [0.6, 0.85, 0.6], 0x8a94a0, { wire: true, edge: 0xc9d0d6 });
    b.pipe("cold", [[4.2, Y1 + 0.2, -3.8], [4.4, Y1 + 0.2, -3.6]], { r: 0.012, st: 3, speed: 0.5 });
    b.emit("cold", { at: [2.3, Y1 + 0.1, -3.3], dir: [0, -1, 0.3], len: 0.3, spread: 0.2, n: 10, st: 3, speed: 0.4, size: 0.9, legend: false });
    b.emit("cold", { at: [2.8, Y2 - 0.15, -3.2], dir: [0, -1, 0], len: 2.8, spread: 0.08, n: 30, st: 4, speed: 0.5, size: 0.9, area: [1, 0, 0.8], legend: false });
    b.emit("cold", { at: [2.8, Y1 - 0.15, -3.2], dir: [0, -1, 0], len: 2.6, spread: 0.08, n: 30, st: 4, speed: 0.5, size: 0.9, area: [1.4, 0, 1], legend: false });
    b.heat([1.6, Y2 - 0.32, -3.9], [3.8, Y2 - 0.32, -3.9], [3.8, Y2 - 0.32, -2.4], [1.6, Y2 - 0.32, -2.4], 0, { color: 0x8a6a3a, gain: 1.4 });
    [[3.6, YB + 0.02, -2.9], [-1.8, YB + 0.02, -2.85], [2.9, Y2 + 0.02, -3.3], [2.3, Y1 + 0.02, -3.2]].forEach((q) => b.cyl(q, 0.09, 0.04, 0xc6f24e, { glow: true, edge: false, seg: 12 }));
    b.box([-0.8, -1.25, 3.6], [0.18, 0.18, 0.2], 0x39424d); b.glow([-0.8, -1.25, 3.5], [0.08, 0.08, 0.01], 0xc6f24e);
    b.label("Burst washer hose", [3.6, YB + 1.1, -3.82], 0); b.label("Tank leaking at the base", [-1.8, -2.1, -3.0], 1); b.label("Toilet supply line", [2.88, Y2 + 0.3, -3.76], 2); b.label("Dishwasher", [2.3, Y1 + 0.85, -3.62], 3); b.label("Fridge water line", [4.4, Y1 + 0.2, -3.6], 3);
    b.label("Stained ceiling below", [2.7, Y2 - 0.32, -3.2], 4); b.label("Down through the floors", [2.8, Y1 + 1.4, -3.2], 4); b.label("Leak sensors", [2.9, Y2 + 0.02, -3.3], 5); b.label("Main shut-off", [-0.8, -1.25, 3.6], 5);
    b.label("Washer", [3.6, YB + 1.1, -3.82], 0, { key: true }); b.label("Water heater", [-1.8, -0.7, -3.3], 0, { key: true }); b.label("Main shut-off", [-0.8, -1.25, 3.6], 0, { key: true });
  }
};

/* ------------------------------------------------------------------ asbestos and lead */
const MATERIALS = {
  steps: [
    { t: "Harmless until disturbed", d: "Asbestos and lead were common building materials for decades. Left intact and undisturbed, most of it is not a hazard. The danger comes when it is sanded, cut, scraped or torn out, and fibres or dust get into the air.", at: [0, 2.6, 0], dist: 23, az: 0.62, el: 0.34 },
    { t: "Vermiculite in the attic", d: "Loose, pebbly, grey-brown or gold insulation in an attic built before about 1990 may be vermiculite, much of which contained asbestos. Do not disturb it, store things on it, or add insulation over it until it has been tested.", at: [0, Y3 + 0.3, 0], dist: 14, az: 0.62, el: 0.5 },
    { t: "Textured ceilings, plaster and drywall mud", d: "Popcorn ceilings, some plasters and the joint compound used on drywall seams before about 1990 can contain asbestos. Renovation that sands or demolishes them needs a test first.", at: [0, Y2 - 0.3, 1], dist: 14, az: 0.5, el: 0.2 },
    { t: "Floor tiles and pipe wrap", d: "Small square vinyl tiles, the black glue under them, white wrap on old heating pipes and boilers, and tape on ductwork are other common places. Damaged pipe wrap is the most hazardous, because it crumbles.", at: [-2.5, -1.6, -2.5], dist: 11, az: 0.5, el: 0.3 },
    { t: "Lead paint", d: "Paint applied before about 1990 may contain lead, most often on windows, trim, doors and exterior wood. Friction surfaces like window sashes make dust. Scraping, sanding or heat-stripping it releases far more.", at: [-3, Y1 + 1.55, 3.9], dist: 8, az: 0.3, el: 0.2 },
    { t: "Lead in water lines", d: "A few older houses still have a lead service line from the street, and older copper plumbing may have lead solder. If you are unsure, run the cold tap for a minute before drinking, and have the water tested.", at: AT.watermain, dist: 8, az: 0.3 },
    { t: "Test before you renovate", d: "A lab test of a small sample is inexpensive and fast. If something tests positive, leave it alone or have it removed or sealed by a certified abatement contractor before the renovation goes ahead. Alberta requires a hazardous materials assessment before most demolition.", at: [0, 1.5, 0], dist: 22, az: 0.62, el: 0.34, st: 0 }
  ],
  build(b) {
    const mark = (at, s, st) => b.box(at, s, 0xffb347, { glow: true, edge: false });
    b.box([0, Y3 + 0.12, 0], [9.6, 0.2, 7.4], 0x9a7a3a, { edge: 0xffb347 });
    b.emit("asb", { at: [0, Y3 + 0.25, 0], dir: [0, 1, 0], len: 0.3, spread: 0.3, n: 40, st: 1, speed: 0.08, size: 1.0, area: [9, 0, 7] });
    b.heat([X0 + 0.1, Y2 - 0.31, Z0 + 0.1], [X1 - 0.1, Y2 - 0.31, Z0 + 0.1], [X1 - 0.1, Y2 - 0.31, Z1 - 0.1], [X0 + 0.1, Y2 - 0.31, Z1 - 0.1], 0, { color: 0xffb347, gain: 0.45 });
    for (let x = X0 + 0.4; x < X1; x += 0.5) for (let z = Z0 + 0.4; z < Z1; z += 0.5) b.glow([x, Y2 - 0.33, z], [0.05, 0.02, 0.05], 0xffd98a);
    for (let x = -4.8; x <= -1.4; x += 0.3) b.line([[x, YB + 0.02, -3.9], [x, YB + 0.02, -1.3]], 0xffb347);
    for (let z = -3.9; z <= -1.3; z += 0.3) b.line([[-4.8, YB + 0.02, z], [-1.4, YB + 0.02, z]], 0xffb347);
    b.pipe("asb", [[-3.35, -0.5, -3.7], [-3.35, 0.42, -3.7], [-4.6, 0.42, -3.7], [-4.6, 0.42, 1.5]], { r: 0.07, st: 3, speed: 0.15 });
    b.box([-3.5, -0.95, -3.72], [0.6, 0.9, 0.4], 0x2b333c);
    [[-3, Y1 + 1.55, 3.95, 1.9, 1.6], [3.6, Y1 + 1.55, 3.95, 1.7, 1.6], [-3, Y2 + 1.5, 3.95, 1.8, 1.5], [3, Y2 + 1.5, 3.95, 1.8, 1.5]].forEach(([x, y, z, w, h]) => {
      b.line([[x - w / 2, y - h / 2, z], [x + w / 2, y - h / 2, z], [x + w / 2, y + h / 2, z], [x - w / 2, y + h / 2, z], [x - w / 2, y - h / 2, z]], 0x9aa5ff);
      b.glow([x, y - h / 2, z - 0.05], [w, 0.05, 0.12], 0x9aa5ff);
    });
    b.emit("lead", { at: [-3, Y1 + 0.75, 3.8], dir: [0, -1, -0.3], len: 0.7, spread: 0.2, n: 14, st: 4, speed: 0.15, size: 1.0, area: [1.6, 0, 0] });
    b.pipe("lead", [[-0.8, -2.7, 9.9], [-0.8, -2.7, 3.6], [-0.8, -1.25, 3.6]], { r: 0.045, st: 5, speed: 0.3 });
    b.label("Vermiculite in the attic", [0, Y3 + 0.25, 1], 1); b.label("Textured ceiling", [-2, Y2 - 0.33, 2], 2); b.label("Drywall joint compound", [2.5, Y2 - 0.33, -1], 2); b.label("Small square floor tiles", [-3.1, YB, -2.6], 3); b.label("Pipe wrap on old heating pipes", [-4.6, 0.42, -1.5], 3);
    b.label("Lead paint on windows and trim", [-3, Y1 + 0.78, 3.95], 4); b.label("Lead service line", [-0.8, -2.7, 6.5], 5);
    b.label("Attic insulation", [0, Y3 + 0.25, 1], 0, { key: true }); b.label("Ceilings", [-2, Y2 - 0.33, 2], 0, { key: true }); b.label("Windows and trim", [-3, Y1 + 0.78, 3.95], 0, { key: true });
  }
};

/* ------------------------------------------------------------------ house fires */
const FIRES = {
  steps: [
    { t: "Cooking is the leading cause", d: "Most home fires start in the kitchen, usually a pan left on the heat. Oil fires spread fast and water makes them explode. Stay in the kitchen while frying, keep a lid nearby to smother a pan fire, and turn the burner off.", at: [3.2, Y1 + 1.0, -3.4], dist: 8, az: 2.6, el: 0.3 },
    { t: "Lint in the dryer vent", d: "Lint gets past the filter and builds up in the duct and at the outside flap. It is very flammable, and a clogged vent makes the dryer run hot. Clean the filter every load and the whole vent every year. Use rigid or semi-rigid metal duct, not plastic or foil.", at: [4.4, YB + 0.7, -3.6], dist: 7, az: 0.7, el: 0.25 },
    { t: "Overloaded cords and power bars", d: "A power bar plugged into another, or a space heater on an extension cord, draws more current than the cord can carry. Cords under rugs or pinched behind furniture overheat unseen.", at: [-3.4, Y2 + 0.2, 1.4], dist: 7, az: 0.4, el: 0.3 },
    { t: "Space heaters too close", d: "Portable heaters need a clear metre on every side. Bedding, curtains and clothes left near them are a common cause of night-time fires. Plug them straight into the wall, never into a cord or power bar.", at: [-2.6, Y2 + 0.3, 2.6], dist: 7, az: 0.3, el: 0.3 },
    { t: "Electrical faults in the walls", d: "Loose connections, damaged cable and overloaded old circuits overheat inside walls, where you cannot see them. Warm outlets, flickering lights and a burning smell are the warnings.", at: [-2.4, Y1 + 0.4, 3.9], dist: 8, az: 0.3, el: 0.2 },
    { t: "Alarms buy the time to get out", d: "Working, interconnected smoke alarms on every level and in every bedroom roughly halve the risk of dying in a home fire. Test them monthly. Keep an extinguisher by the kitchen exit, and plan two ways out of every room.", at: [0, Y2 + 1.5, 0.5], dist: 20, az: 0.62, el: 0.4 }
  ],
  build(b) {
    b.glow([3.2, Y1 + 1.05, -3.6], [0.3, 0.18, 0.3], 0xff6a2a);
    b.emit("fire", { at: [3.2, Y1 + 1.1, -3.6], dir: [0, 1, 0], len: 0.7, spread: 0.12, n: 18, st: 0, speed: 0.8, size: 1.4 });
    b.emit("smoke", { at: [3.2, Y1 + 1.6, -3.6], dir: [0, 1, 0.3], len: 1.2, spread: 0.3, n: 16, st: 0, speed: 0.3, size: 1.6 });
    b.box([4.4, YB + 0.48, -3.55], [0.75, 0.95, 0.7], 0xb9beba, { wire: true, edge: 0xc9d0d6 });
    b.pipe("stale", [[4.4, YB + 0.6, -3.9], [4.4, 0.42, -3.9], [4.4, 0.42, -4.3]], { r: 0.06, st: 1, speed: 0.4 });
    b.glow([4.4, -0.6, -3.9], [0.14, 0.5, 0.14], 0xffb347); b.glow([4.4, 0.42, -4.25], [0.18, 0.18, 0.06], 0xffb347);
    b.emit("fire", { at: [4.4, -0.6, -3.9], dir: [0, 1, 0], len: 0.4, spread: 0.08, n: 10, st: 1, speed: 0.6, size: 1.1, legend: false });
    b.box([-3.4, Y2 + 0.04, 1.6], [0.5, 0.06, 0.12], 0x39424d); b.box([-3.0, Y2 + 0.04, 1.4], [0.5, 0.06, 0.12], 0x39424d);
    b.pipe("load", [[-4.86, Y2 + 0.4, 1.6], [-4.4, Y2 + 0.04, 1.6], [-3.65, Y2 + 0.04, 1.6]], { r: 0.015, st: 2, speed: 1.6, legend: false });
    b.pipe("load", [[-3.15, Y2 + 0.04, 1.6], [-3.1, Y2 + 0.04, 1.4], [-2.75, Y2 + 0.04, 1.4], [-2.6, Y2 + 0.3, 2.4]], { r: 0.015, st: 2, speed: 1.6, legend: false });
    b.glow([-3.0, Y2 + 0.08, 1.4], [0.5, 0.03, 0.12], 0xff5a3c);
    b.box([-2.6, Y2 + 0.3, 2.6], [0.35, 0.55, 0.22], 0x4a525d); b.glow([-2.6, Y2 + 0.35, 2.48], [0.28, 0.32, 0.01], 0xff5a2a);
    b.emit("supply", { at: [-2.6, Y2 + 0.35, 2.5], dir: [0, 0.4, -1], len: 0.9, spread: 0.2, n: 14, st: 3, speed: 0.4, size: 1.2 });
    b.box([-2.6, Y2 + 0.8, 1.9], [1.0, 0.08, 0.9], 0x6a4a3a, { edge: 0xffb347 });
    b.pipe("load", [PANEL_TOP, [4.75, 0.4, 2.5], [4.75, 0.4, 3.9], [-4.8, 0.4, 3.9]], { r: 0.018, st: 4, speed: 1.6, legend: false });
    b.glow([-2.4, Y1 + 0.35, 3.93], [0.09, 0.13, 0.03], 0xff5a3c); b.emit("smoke", { at: [-2.4, Y1 + 0.45, 3.85], dir: [0, 1, -0.2], len: 0.8, spread: 0.1, n: 10, st: 4, speed: 0.3, size: 1.2, legend: false });
    [[-3.6, Y3 - 0.05, 2.1], [2.8, Y3 - 0.05, 2.2], [0.1, Y3 - 0.05, 0.9], [0.1, Y2 - 0.05, 0.9], [0.1, Y1 - 0.35, 0.9]].forEach((q) => b.cyl(q, 0.16, 0.06, 0xf2f4f0, { glow: true, edge: false, seg: 14 }));
    b.box([0.35, Y1 + 1.1, -0.05], [0.12, 0.4, 0.12], 0xd93a2a, { edge: 0xff8a7a });
    b.label("Pan left on the heat", [3.2, Y1 + 1.1, -3.6], 0); b.label("Lint packed in the vent", [4.4, -0.6, -3.9], 1); b.label("Clogged outside flap", [4.4, 0.42, -4.25], 1); b.label("Power bar into a power bar", [-3.0, Y2 + 0.08, 1.4], 2);
    b.label("Heater beside the bed", [-2.6, Y2 + 0.6, 2.6], 3); b.label("Overheating outlet", [-2.4, Y1 + 0.35, 3.93], 4); b.label("Smoke alarms", [0.1, Y3 - 0.05, 0.9], 5); b.label("Extinguisher", [0.35, Y1 + 1.3, -0.05], 5);
    b.label("Kitchen", [3.2, Y1 + 1.1, -3.6], 0, { key: true }); b.label("Dryer vent", [4.4, -0.6, -3.9], 0, { key: true }); b.label("Bedroom", [-2.6, Y2 + 0.6, 2.6], 0, { key: true });
  }
};

/* ------------------------------------------------------------------ the hazards */
export const HAZARD_RISKS = { water: "Water damage", fire: "Fire", weather: "Storms and weather", structure: "Structure and roof", health: "Health and safety" };
export const HAZARDS = [
  {
    id: "attic-rain", name: "Attic rain", risk: "water", when: "Late winter, after a cold snap", icon: "M2 13 12 4l10 9M8 16v2M12 15v3M16 16v2",
    blurb: "Water dripping from ceilings and light fixtures after a deep cold spell, with no roof leak to blame. It is frost that built up in the attic over weeks, all melting at once.",
    view: ATTIC_RAIN,
    signs: ["Water dripping from ceiling lights, pot lights or the bath fan during a thaw", "Brown rings on the top-floor ceiling, especially near outside walls", "Frost on the nail tips when you look in the attic during a cold snap", "Damp, compressed patches in the attic insulation", "Dark staining or mould on the underside of the roof deck"],
    prevent: [p("Seal the attic hatch with weatherstripping and an insulated cover", "roof--ice-dam"), p("Seal gaps around pot lights, fans, pipes and wires through the top-floor ceiling", "roof--ice-dam"), p("Check every bath fan duct is connected, insulated and ends outdoors", "roof"), p("Keep winter indoor humidity around 30 to 35%, lower in deep cold", "ventilation--air-quality"), p("Make sure insulation is not blocking the soffit vents", "roof"), p("Look in the attic once each winter during a cold snap", "roof--ice-dam")],
    act: ["Put buckets and towels under the drips and turn off any light fixture that is wet", "If you can safely reach the attic, lay plastic over the insulation where it is dripping", "Photograph everything, then call your insurer", "Once dry, have the ceiling air leaks sealed so it does not repeat next winter"]
  },
  {
    id: "sewer-backup", name: "Sewer backup", risk: "water", when: "Heavy rain and spring melt", icon: "M4 4h16M8 4v5a4 4 0 0 0 8 0V4M12 13v8M9 21h6",
    blurb: "Sewage coming up through the basement floor drain or toilet. It is the most costly kind of basement flood, it is a health hazard, and in most cases it can be prevented.",
    view: SEWER,
    signs: ["Gurgling drains, or water rising in the floor drain during a storm", "Several fixtures draining slowly at once", "A sewer smell from the floor drain", "Roots, sags or cracks found by a sewer camera", "Downspouts or weeping tile that connect to the sewer"],
    prevent: [p("Have a backwater valve installed in the main drain", "drains--backwater"), p("Clean the backwater valve's flap once a year", "drains--backwater"), p("Disconnect downspouts from the sewer and send them onto the lawn", "drainage"), p("Keep grease, wipes and food scraps out of the drains", "drains"), p("Have the sewer line inspected by camera, especially with mature trees", "drains"), p("Check your insurance covers sewer backup; it is usually a separate option", "drains--backwater")],
    act: ["Stop using all water in the house: no flushing, showers, laundry or dishwasher", "Stay out of standing sewage; it carries bacteria. Keep children and pets away", "Do not use electrical outlets or equipment in the flooded area", "Call your insurer and a restoration company; anything porous it touched is usually discarded", "After cleanup, have the sewer line scoped to find the cause"]
  },
  {
    id: "carbon-monoxide", name: "Carbon monoxide", risk: "health", when: "Heating season", icon: "M12 3c1.5 3 5 5 5 9.5a5 5 0 0 1-10 0c0-2 1-3.3 2-4.5M4 21h16",
    blurb: "A gas you cannot see or smell, made by fuel that burns without enough air. It causes headaches and drowsiness, and at higher levels it kills, often while people sleep.",
    view: CO,
    signs: ["Headaches, dizziness, nausea or tiredness that ease when you go outside", "Several people or pets in the house feeling unwell at once", "Soot or scorching around a furnace, water heater, fireplace or its vent", "A yellow, lazy flame where it should be blue", "A vent pipe blocked by snow, ice or debris", "A carbon monoxide alarm sounding, even briefly"],
    prevent: [p("Put CO alarms near bedrooms and on every level with a fuel-burning appliance", "fire-safety"), p("Replace CO alarms at the date printed on them, usually 7 to 10 years", "fire-safety"), p("Have furnaces, boilers, water heaters and fireplaces serviced every year", "heating"), p("Keep side-wall vents and the gas meter clear of snow", "heating"), p("Never run a car, generator or barbecue in a garage or indoors", "electrical--generator"), p("Run bath and kitchen fans moderately if you have an older chimney-vented heater", "ventilation--exhaust")],
    act: ["Get everyone, including pets, out into fresh air at once", "Call 911 or the gas emergency line from outside", "Do not go back in until responders say it is safe", "Have the appliance found to be the source inspected and repaired before using it again"]
  },
  {
    id: "radon", name: "Radon", risk: "health", when: "Worst in winter", icon: "M12 12m-2 0a2 2 0 1 0 4 0a2 2 0 1 0-4 0M12 3v4M12 17v4",
    blurb: "A radioactive gas from the ground that collects in basements. It has no symptoms at all, and long-term exposure is the leading cause of lung cancer in people who have never smoked.",
    view: "radon--unmitigated",
    signs: ["There are none. Radon has no smell, colour or symptoms", "The only way to know is a long-term test, at least 91 days in the heating season"],
    prevent: [p("Test with a long-term detector on the lowest level someone uses", "radon"), p("If the result is above 200 Bq/m³, have a certified mitigator install a system", "radon--mitigated"), p("Seal the sump lid and large slab cracks", "radon--mitigated"), p("Retest after mitigation, and every few years, and after renovations", "radon--mitigated"), p("Check the mitigation fan's gauge monthly", "radon--mitigated")],
    act: ["A high result is not an emergency; Health Canada advises acting within two years, sooner if very high", "Get quotes from certified (C-NRPP) mitigation professionals", "Spend less time in the basement until the system is in"]
  },
  {
    id: "frozen-pipes", name: "Frozen and burst pipes", risk: "water", when: "Cold snaps", icon: "M12 2v20M4.2 6.5l15.6 11M19.8 6.5 4.2 17.5",
    blurb: "A pipe in a cold spot freezes, the pressure behind the ice plug splits it, and the flood starts when it thaws.",
    view: "water-supply--frozen",
    signs: ["A tap that slows to a trickle in very cold weather", "Frost or a bulge on an exposed pipe", "A cold draft under a sink on an outside wall", "A water meter that turns with every tap closed"],
    prevent: [p("Disconnect garden hoses before the first frost", "water-supply"), p("Seal drafts at the sill plate and where pipes pass through outside walls", "envelope"), p("In a cold snap, open cabinet doors under sinks on outside walls", "water-supply--frozen"), p("Keep the heat at 15 °C or more when you are away", "heating"), p("Insulate pipes in unheated spaces", "water-supply--frozen"), p("Know where the main shut-off is, and check it turns", "water-supply")],
    act: ["Shut off the main water valve first", "Open the tap the frozen pipe feeds", "Warm the pipe gently with a hair dryer or warm towels, working from the tap back", "Never use an open flame", "If it has split, leave the main off and call a plumber"]
  },
  {
    id: "ice-dams", name: "Ice dams", risk: "structure", when: "Midwinter", icon: "M2 13 12 4l10 9M5 13h14M8 13v4M12 13v6M16 13v4",
    blurb: "A ridge of ice at the roof edge that traps meltwater behind it, which then backs up under the shingles and into the walls.",
    view: "roof--ice-dam",
    signs: ["Large icicles and a thick band of ice along the eaves", "Bare patches on the roof while neighbouring roofs are white", "Stains on ceilings or walls near outside walls in late winter", "Peeling paint or wet insulation at the top of outside walls"],
    prevent: [p("Seal air leaks through the top-floor ceiling", "roof--ice-dam"), p("Bring attic insulation up to current depth", "roof"), p("Check soffit and ridge vents are clear", "roof"), p("Keep eavestroughs clear before winter", "drainage"), p("At the next re-roof, have a waterproof membrane installed at the eaves", "roof--roof-layers")],
    act: ["Remove snow from the lower roof with a roof rake, from the ground", "Have ice removed by a pro using steam, not chisels or salt", "Photograph any interior water damage for your insurer", "Plan the air sealing for before next winter"]
  },
  {
    id: "basement-flood", name: "Basement flooding", risk: "water", when: "Spring melt and storms", icon: "M7 14a4 4 0 1 1 1.2-7.8A5 5 0 0 1 18 8a3 3 0 0 1 0 6M8 18v2M12 17v3M16 18v2",
    blurb: "Water coming in through the foundation, window wells or the floor-wall joint. Most of it is roof and surface water that was never led away from the house.",
    view: "drainage--wet-basement",
    signs: ["Damp or white crusty lines on basement walls", "Water in window wells after rain", "A musty smell or stained carpet along one wall", "Soil sloping toward the house", "A sump pump that runs constantly, or never"],
    prevent: [p("Extend every downspout about 2 m from the foundation", "drainage"), p("Regrade soil so it slopes away from the house on every side", "drainage"), p("Clean eavestroughs in spring and autumn", "drainage"), p("Test the sump pump each spring, and add a battery backup and alarm", "drainage"), p("Fit window well covers", "drainage--wet-basement"), p("Have foundation cracks sealed from inside or out", "drainage--wet-basement")],
    act: ["Turn off power to the basement if water is near outlets or equipment, but only from a dry spot", "Move valuables up and photograph the damage", "Pump or vacuum out the water, and run fans and dehumidifiers", "Remove wet carpet and drywall within 48 hours to stop mould", "Find the source before you rebuild"]
  },
  {
    id: "leaks", name: "Leaks and burst hoses", risk: "water", when: "Any time", icon: "M12 3c3 4.5 6 7.5 6 11a6 6 0 0 1-12 0c0-3.5 3-6.5 6-11z",
    blurb: "The most common water claim is not a storm. It is a washing machine hose, a water heater, a toilet supply line or a fridge water line, failing inside the house.",
    view: LEAKS,
    signs: ["Rust or water at the base of the water heater", "Bulging or cracked washer hoses", "A toilet supply line with a plastic nut, or older than ten years", "A water bill or meter reading higher than usual", "Soft flooring near a dishwasher or fridge"],
    prevent: [p("Replace rubber washer hoses with braided steel ones every five years", "water-supply"), p("Replace a water heater before it is past its expected life", "hot-water"), p("Check toilet and sink supply lines when you clean, and replace old ones", "water-supply"), p("Turn off the water to the washer when you go away", "water-supply"), p("Fit leak sensors and an automatic shutoff valve", "luxury--smart-protect"), p("Know where the main shut-off is, and test it yearly", "water-supply")],
    act: ["Shut off the fixture's valve, or the main", "Turn off power to any area where water is near outlets", "Mop up and start drying at once; call a restoration company for anything large", "Photograph the damage and call your insurer"]
  },
  {
    id: "mould", name: "Mould", risk: "health", when: "Any time there is moisture", icon: "M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM8 10h.01M15 8h.01M10 15h.01M15 14h.01",
    blurb: "Mould is the visible result of a moisture problem. Cleaning it without fixing the moisture means it comes back.",
    view: MOULD,
    signs: ["A musty, earthy smell, especially in the basement or a closet", "Black or green spots in bathroom corners, on window sills or behind furniture on outside walls", "Peeling paint, soft drywall or warped baseboards", "Condensation on windows most mornings", "Allergy-like symptoms that ease away from the house"],
    prevent: [p("Run the bath fan during and 20 minutes after every shower", "ventilation--exhaust"), p("Keep winter humidity around 30 to 40%; run a dehumidifier in muggy summers", "ventilation--air-quality"), p("Fix any leak within a day or two", "luxury--smart-protect"), p("Keep the ventilator running and its filters clean", "ventilation"), p("Do not put carpet or untreated wood directly on basement concrete", "drainage--wet-basement"), p("Leave a gap between furniture and cold outside walls", "envelope")],
    act: ["Find and fix the moisture source first", "Clean small hard-surface patches with detergent and water, with gloves and a mask", "Discard mouldy porous materials like carpet, ceiling tiles and cardboard", "For more than about a square metre, inside walls, or after a flood, hire a remediation contractor"]
  },
  {
    id: "hidden-materials", name: "Asbestos and lead", risk: "health", when: "Before any renovation", icon: "M12 3 2 20h20zM12 9v5M12 17h.01",
    blurb: "Materials common in houses built before about 1990 that are safe when left alone and dangerous when they are sanded, scraped or torn out.",
    view: MATERIALS,
    signs: ["A house built before 1990, especially before 1980", "Grey-brown or gold pebbly insulation in the attic", "Textured popcorn ceilings", "Small square vinyl floor tiles, or black adhesive under flooring", "White wrap on old heating pipes or a boiler", "Old paint that is chipping, chalking or on window sashes"],
    prevent: [p("Have suspect materials tested before renovating", "structure"), p("Leave vermiculite alone; do not store items on it or add insulation over it", "roof"), p("Keep lead-painted surfaces intact and clean dust with a damp cloth", "structure--window"), p("If unsure about lead pipes, run the cold tap before drinking and have water tested", "water-supply"), p("Hire certified abatement contractors for any removal", "structure")],
    act: ["If you have disturbed a suspect material, stop work and leave the area", "Close it off, turn off the furnace fan, and do not sweep or vacuum the debris", "Have a sample tested, and use an abatement contractor for cleanup"]
  },
  {
    id: "house-fire", name: "House fires", risk: "fire", when: "Any time; more in winter", icon: "M12 3c1.5 3 5 5 5 9.5a5 5 0 0 1-10 0c0-2 1-3.3 2-4.5.4 1.7 1 2.5 2 2.5 0-2.5.3-4.8 1-7.5z",
    blurb: "Most home fires start in a handful of predictable places. Most deaths come from smoke, before people wake up.",
    view: FIRES,
    signs: ["Smoke alarms that are missing, disabled or more than ten years old", "A dryer that takes longer than usual, or a hot laundry room", "Warm outlets, scorch marks or flickering lights", "Power bars plugged into each other, or cords under rugs", "Space heaters near beds, curtains or clothes"],
    prevent: [p("Interconnected smoke alarms on every level and in every bedroom; test monthly", "fire-safety"), p("Clean the dryer filter every load and the vent every year", "fire-safety"), p("Stay in the kitchen while frying; keep a lid nearby", "fire-safety"), p("Plug space heaters straight into the wall, a metre from anything", "fire-safety"), p("Have older wiring checked, and do not overload circuits", "electrical--old-wiring"), p("Keep an extinguisher near the kitchen exit, and plan two ways out", "fire-safety")],
    act: ["Get everyone out, closing doors behind you", "Call 911 from outside", "Never go back in", "For a small pan fire only: turn off the heat and cover it with a lid; never use water"]
  },
  {
    id: "hail", name: "Hail damage", risk: "weather", when: "Summer storms", icon: "M7 14a4 4 0 1 1 1.2-7.8A5 5 0 0 1 18 8a3 3 0 0 1 0 6M9 19h.01M13 18h.01M16 20h.01",
    blurb: "Bruised shingles that look fine from the street and age twice as fast. The damage shows up as leaks years later.",
    view: "roof--hail",
    signs: ["Dents in roof vents, eavestroughs, downspouts and the air conditioner", "Granules collecting at the downspouts after a storm", "Dark, soft spots on the shingles", "Torn screens and chipped siding on one side of the house"],
    prevent: [p("Choose Class 4 impact-rated shingles at the next re-roof", "roof--hail"), p("Ask your insurer about a discount for impact-rated shingles", "roof--hail"), p("Keep the roof in good repair; older, brittle shingles fail first", "roof--roof-layers")],
    act: ["Photograph everything from the ground, with the date", "Do not climb onto a damaged or wet roof", "Call your insurer before signing with any contractor", "Have a roofer inspect and document the damage"]
  },
  {
    id: "gas-leak", name: "Gas leaks", risk: "fire", when: "Any time", icon: "M4 12h4M16 12h4M8 8h8v8H8zM12 4v4",
    blurb: "Natural gas has no smell of its own; the rotten-egg smell is added so you notice a leak. A leak can ignite, and a gas appliance that burns badly makes carbon monoxide.",
    view: "gas--gas",
    signs: ["A rotten-egg or sulphur smell", "A hissing sound near a gas line or appliance", "Dead patches of grass over the buried service line", "A yellow or flickering flame"],
    prevent: [p("Have gas appliances serviced every year", "gas"), p("Call for a line locate before any digging", "gas"), p("Keep the meter clear of snow and ice", "gas"), p("Use only approved, properly installed gas connectors", "gas")],
    act: ["Leave the house at once and leave the door open", "Do not touch light switches, phones, or anything that could spark", "Call the gas emergency line or 911 from outside", "Do not go back in until you are told it is safe"]
  }
];
