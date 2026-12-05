// Additions to the catalog: types for houses that are not on city services (a well, a septic system), a backup
// generator, and for every system two short lists: how to look after it, and what to ask a pro.
import { AT, YB, Y1, Y2, roofY, TONE, KIND, waterLines, tankBody, gasLine, panel, PANEL_TOP } from "./common.js";
import { SUPPLY, DRAINS } from "./water.js";
import { ELECTRICAL, service, circuits } from "./power.js";

/* ------------------------------------------------------------------ private well */
SUPPLY.variants.push({
  id: "well", name: "Private well",
  blurb: "On an acreage there is no city main. A pump at the bottom of a drilled well pushes groundwater up to a pressure tank in the house, and the tank, not a water tower, is what keeps the taps running at steady pressure.",
  facts: [["Source", "Groundwater, from a drilled well on the property"], ["Pressure", "Set by a switch, usually 275–415 kPa (40–60 psi)"], ["Needs", "Electricity: no power means no water"], ["Testing", "Bacteria every year; a full chemical test every few years"]],
  steps: [
    { t: "Water comes from an aquifer", d: "Rain and snowmelt soak down until they fill the gaps in a layer of sand, gravel or fractured rock. A drilled well is a steel-lined hole into that layer. Real wells are often 30 to 100 metres deep; this one is shortened.", at: [-7.2, -5, -5.5], dist: 18, az: -2.3, el: 0.15 },
    { t: "A pump at the bottom pushes it up", d: "A submersible pump hangs near the bottom of the well, under water. Pushing water up is far more effective than sucking it from the top, which only works for a few metres.", at: [-7.2, -8, -5.5], dist: 9, az: -2.3, el: 0.1 },
    { t: "It leaves the well below the frost line", d: "A fitting called a pitless adapter takes the pipe out through the side of the casing underground. From there a buried line runs to the house, deep enough that it cannot freeze.", at: [-6, -2.4, -4.6], dist: 10, az: -2.4, el: 0.2 },
    { t: "The pressure tank stores it under pressure", d: "Inside the tank a rubber bladder separates the water from a cushion of compressed air. The pump fills the tank until a switch shuts it off at the high setting. As taps run, the air pushes water out, and the pump only starts again at the low setting. Without the tank the pump would start every time a tap opened.", at: [-0.6, -1.5, -3.2], dist: 6.5, az: 0.4 },
    { t: "Treatment, then on to the house", d: "Well water is used as it comes, so most systems add a sediment filter, and often a softener for hardness or an ultraviolet lamp for bacteria. After that the piping is the same as in any other house.", at: [0.6, -1.3, -3.2], dist: 7, az: 0.4 },
    { t: "You are the water utility", d: "Nobody tests a private well but its owner. Test for bacteria every year and after any flooding. Keep the well cap sealed and the ground sloping away from it, and keep fuel, fertiliser and the septic field well away.", at: [-7.2, 0.4, -5.5], dist: 9, az: -2.3, el: 0.3, st: 0 }
  ],
  watch: ["A pump that switches on and off every few seconds (the tank's air cushion has failed)", "Sputtering taps or sand in the water", "A change in taste, smell or colour, or anyone in the house with an upset stomach", "A well cap that is cracked, loose or below ground level", "No water in a power cut: plan for it"],
  build(b) {
    const wx = -7.2, wz = -5.5, deep = -9.4;
    // aquifer, casing, pump, drop pipe
    b.heat([-11, -8.2, -9.5], [0, -8.2, -9.5], [0, -8.2, -1.5], [-11, -8.2, -1.5], 0, { color: 0x2b6f9f, gain: 0.7 }); b.heat([-11, -9.6, -9.5], [0, -9.6, -9.5], [0, -9.6, -1.5], [-11, -9.6, -1.5], 0, { color: 0x2b6f9f, gain: 0.5 });
    b.emit("cold", { at: [wx, -8.9, wz], dir: [1, 0, 0], len: 0.01, spread: 2.6, n: 90, st: 0, speed: 0.1, size: 1.2, area: [8, 1.2, 6] });
    b.cyl([wx, (0.5 + deep) / 2, wz], 0.16, 0.5 - deep, 0x3a424c, { wire: true, edge: 0x8f9aa6, seg: 12 }); b.cyl([wx, 0.52, wz], 0.2, 0.08, TONE.steel, { seg: 12 });
    b.cyl([wx, -8.6, wz], 0.1, 0.9, 0x3f8f5a, { seg: 10 });
    b.pipe("cold", [[wx, -8.2, wz], [wx, -2.5, wz]], { r: 0.04, st: 1, speed: 0.7 });
    b.wire("wire", [[wx + 0.1, 0.4, wz], [wx + 0.1, -8.2, wz]], { st: 1 });
    // pitless adapter and the buried line to the house
    b.glow([wx + 0.18, -2.5, wz], [0.16, 0.16, 0.16], 0xd9a441);
    b.pipe("cold", [[wx, -2.5, wz], [-0.6, -2.5, wz], [-0.6, -2.5, -4.0], [-0.6, -2.0, -3.6]], { r: 0.04, st: 2, speed: 0.7 });
    // pressure tank, switch, treatment
    b.cyl([-0.6, -1.5, -3.2], 0.32, 1.3, 0x2f6fa8, { seg: 18 }); b.glow([-0.6, -1.0, -2.87], [0.3, 0.02, 0.02], 0x9fd8ff);
    b.pipe("cold", [[-0.6, -2.0, -3.6], [-0.6, -2.1, -3.2], [0.1, -2.1, -3.2]], { r: 0.035, st: 3, speed: 0.6 });
    b.box([-0.2, -1.9, -3.2], [0.14, 0.16, 0.14], 0x39424d); b.wire("ctrl", [[-0.2, -1.82, -3.2], [-0.2, 0.42, -3.2], [wx + 0.1, 0.42, -3.6], [wx + 0.1, 0.4, wz]], { st: 3 });
    b.cyl([0.35, -1.75, -3.2], 0.09, 0.5, 0x4f86a8, { seg: 10 }); b.box([0.95, -1.5, -3.3], [0.4, 1.2, 0.4], 0x39424d); b.cyl([1.5, -1.7, -3.2], 0.06, 0.7, 0x7a5a8f, { axis: "x", glow: true, edge: false, seg: 8 });
    b.pipe("cold", [[0.1, -2.1, -3.2], [1.9, -2.1, -3.2], [1.9, -2.1, -3.0], [1.9, 0.32, -3.0]], { r: 0.035, st: 4, speed: 0.6 });
    tankBody(b);
    waterLines(b, { cold: 4, hot: 4, street: false, hose: false, entry: false });
    b.pipe("cold", [[1.9, 0.32, -3.0], [-0.8, 0.32, -3.0]], { r: 0.032, st: 4, speed: 0.6 });
    b.label("Aquifer", [-4, -8.9, -5.5], 0); b.label("Well casing", [wx, -4.5, wz], 0); b.label("Well cap, above ground", [wx, 0.56, wz], 0); b.label("Submersible pump", [wx, -8.6, wz], 1);
    b.label("Pitless adapter", [wx + 0.18, -2.5, wz], 2); b.label("Buried line, below frost", [-3.5, -2.5, wz], 2); b.label("Pressure tank", [-0.6, -0.85, -3.2], 3); b.label("Pressure switch", [-0.2, -1.9, -3.2], 3);
    b.label("Sediment filter", [0.35, -1.5, -3.2], 4); b.label("Softener", [0.95, -0.9, -3.3], 4); b.label("UV lamp", [1.5, -1.7, -3.2], 4);
    b.label("Well", [wx, 0.56, wz], 0, { key: true }); b.label("Pressure tank", [-0.6, -0.85, -3.2], 0, { key: true }); b.label("Aquifer", [-4, -8.9, -5.5], 0, { key: true });
  }
});

/* ------------------------------------------------------------------ septic */
DRAINS.variants.push({
  id: "septic", name: "Septic system",
  blurb: "Where there is no city sewer, the house treats its own waste. A buried tank separates solids from liquid, and a field of perforated pipes lets the liquid soak into the soil, which does the final cleaning.",
  facts: [["Parts", "A tank, a distribution box and a drain field"], ["Pump-out", "Every 3 to 5 years"], ["Treats by", "Settling in the tank, then bacteria in the soil"], ["Field life", "20 to 30 years or more, if it is looked after"]],
  steps: [
    { t: "Everything drains to one tank", d: "Inside the house the plumbing is the same: traps, branches, a stack and vents. The difference is where the main drain ends, which is a buried concrete or plastic tank in the yard. A basement bathroom often needs a small pump to lift its waste up to the level of the tank.", at: [2.3, 0.5, -4.5], dist: 15, az: 2.6, el: 0.25 },
    { t: "Solids sink, grease floats", d: "Waste slows down in the tank. Heavy solids settle to the bottom as sludge, fats float to the top as scum, and bacteria that live without air digest part of both. A baffle keeps the two layers from leaving with the liquid.", at: [2.3, -1.4, -5.9], dist: 7, az: 2.4, el: 0.2 },
    { t: "Clear liquid moves on", d: "The middle layer, fairly clear liquid, flows through a second compartment and out to a distribution box, which splits it evenly between the lines of the drain field.", at: [2.3, -1.2, -7.2], dist: 8, az: 2.4, el: 0.3 },
    { t: "The soil finishes the job", d: "Each field line is a perforated pipe in a gravel trench. The liquid trickles out and soaks down through the soil, where bacteria and the soil itself remove what is left before the water rejoins the groundwater.", at: [1, -1.2, -8.3], dist: 13, az: 2.7, el: 0.35 },
    { t: "Pump the tank before it is full", d: "Sludge that bacteria cannot digest builds up. If it reaches the outlet it washes into the field and clogs the soil, and a clogged field has to be dug up and replaced. Pumping every three to five years costs a small fraction of that.", at: [2.3, -0.6, -5.9], dist: 7, az: 2.4, el: 0.4, st: 1 },
    { t: "Protect the field", d: "Keep vehicles, sheds and deep-rooted trees off the field. Spread laundry over the week instead of doing it in one day, and keep wipes, grease, paint and harsh chemicals out of the drains. They kill the bacteria or block the soil.", at: [1, -0.4, -8.3], dist: 13, az: 2.7, el: 0.5, st: 3 }
  ],
  watch: ["Wet, spongy or unusually green ground over the field", "Sewage smell outdoors, or slow drains throughout the house", "No record of the last pump-out", "Vehicles parked or driven over the tank or field", "A water softener or sump pump discharging into the septic tank"],
  build(b) {
    // house plumbing, ending at the back wall above the basement floor
    const br = { r: 0.035, st: 0, speed: 0.5 }, yb = Y2 - 0.2;
    [[4.2, Y2 - 0.12, -3.5], [2.88, Y2 + 0.1, -3.6], [1.6, Y2 + 0.5, -3.8], [1.3, Y1 + 0.55, -3.8]].forEach((p) => b.glow(p, [0.13, 0.1, 0.1], KIND.cold.c));
    b.pipe("drain", [[4.2, Y2 - 0.05, -3.5], [4.2, yb, -3.5], [4.2, yb, -3.8], [2.3, yb - 0.06, -3.8]], br);
    b.pipe("drain", [[2.88, Y2, -3.6], [2.88, yb - 0.02, -3.6], [2.88, yb - 0.03, -3.8]], { ...br, r: 0.05 });
    b.pipe("drain", [[1.6, Y2 + 0.5, -3.8], [1.6, yb, -3.8], [2.3, yb - 0.04, -3.8]], br);
    b.pipe("drain", [[1.3, Y1 + 0.55, -3.8], [1.3, Y1 + 0.28, -3.8], [2.3, Y1 + 0.2, -3.8]], br);
    b.pipe("drain", [[2.3, yb, -3.8], [2.3, -0.8, -3.8], [2.3, -0.95, -5.2]], { r: 0.055, st: 0, speed: 0.6 });
    b.pipe("vent", [[2.3, roofY(-3.8) + 0.5, -3.8], [2.3, yb, -3.8]], { r: 0.045, st: 0, speed: 0.4 });
    // the tank: two compartments, sludge, scum, baffle, risers to the surface
    b.box([2.3, -1.5, -5.9], [1.5, 1.3, 1.5], 0x39424d, { wire: true, edge: 0xb9beba });
    b.line([[1.55, -0.85, -6.25], [3.05, -0.85, -6.25], [3.05, -2.15, -6.25], [1.55, -2.15, -6.25], [1.55, -0.85, -6.25]], 0xb9beba);
    b.heat([1.6, -1.95, -5.2], [3.0, -1.95, -5.2], [3.0, -1.95, -6.2], [1.6, -1.95, -6.2], 0, { color: 0x6a5a3a, gain: 1.2 });
    b.heat([1.6, -1.08, -5.2], [3.0, -1.08, -5.2], [3.0, -1.08, -6.2], [1.6, -1.08, -6.2], 0, { color: 0xb9a26a, gain: 0.9 });
    b.emit("drain", { at: [2.3, -1.2, -5.7], dir: [0, -1, 0], len: 0.7, spread: 0.3, n: 16, st: 1, speed: 0.12, size: 1.0, area: [1.1, 0, 0.8] });
    [-5.55, -6.35].forEach((z) => { b.cyl([2.3, -0.4, z], 0.22, 0.9, 0x39424d, { wire: true, edge: 0xb9beba, seg: 10 }); b.cyl([2.3, 0.07, z], 0.26, 0.05, 0x3f8f5a, { seg: 10 }); });
    // outlet, distribution box, field lines and the liquid soaking away
    b.pipe("drain", [[2.3, -1.25, -6.6], [2.3, -1.3, -7.2]], { r: 0.045, st: 2, speed: 0.4 });
    b.box([2.3, -1.3, -7.35], [0.6, 0.4, 0.4], 0x4a525d);
    [-7.75, -8.4, -9.05].forEach((z) => {
      b.pipe("drain", [[2.3, -1.3, -7.35], [2.3, -1.32, z], [-5.5, -1.36, z]], { r: 0.035, st: 3, speed: 0.3 }); b.pipe("drain", [[2.3, -1.32, z], [9.5, -1.36, z]], { r: 0.035, st: 3, speed: 0.3 });
      b.emit("drain", { at: [2, -1.4, z], dir: [0, -1, 0], len: 1.3, spread: 0.1, n: 40, st: 3, speed: 0.18, size: 0.9, area: [14.5, 0, 0.3] });
    });
    b.label("Main drain leaves the house", [2.3, -0.9, -4.6], 0); b.label("Vent through the roof", [2.3, roofY(-3.8) + 0.5, -3.8], 0); b.label("Scum floats", [3.0, -1.08, -5.7], 1); b.label("Sludge settles", [3.0, -1.95, -5.7], 1); b.label("Baffle wall", [3.05, -1.5, -6.25], 1);
    b.label("Distribution box", [2.3, -1.1, -7.35], 2); b.label("Field line in a gravel trench", [-2, -1.36, -8.4], 3); b.label("Soaking into the soil", [6, -2.2, -8.4], 3); b.label("Access lids for pumping", [2.3, 0.1, -5.55], 1);
    b.label("Septic tank", [2.3, 0.1, -5.9], 0, { key: true }); b.label("Drain field", [-2, -1.36, -8.4], 0, { key: true });
  }
});

/* ------------------------------------------------------------------ generator */
ELECTRICAL.variants.push({
  id: "generator", name: "Backup generator",
  blurb: "A standby generator sits outside like an air conditioner and runs on the house's natural gas. When the grid fails, a transfer switch disconnects the house from the street and connects it to the generator instead, without anyone touching anything.",
  facts: [["Fuel", "Natural gas or propane"], ["Starts", "By itself, within about 10 to 30 seconds"], ["Runs", "As long as the fuel supply lasts"], ["Key part", "The transfer switch, which keeps generator power off the grid"], ["Upkeep", "A weekly self-test run, an oil change each year"]],
  steps: [
    { t: "The grid goes down", d: "The service cable from the street goes dead. Everything in the house stops, including the furnace fan and the sump pump.", at: [7, 0.2, 5], dist: 14, az: 1.0, el: 0.25 },
    { t: "The transfer switch notices and starts the engine", d: "A controller watches the incoming voltage. After a few seconds without it, it signals the generator to start and waits for the engine to come up to speed.", at: [5.4, 0.2, 1.6], dist: 9, az: 1.4, el: 0.25 },
    { t: "The house is disconnected from the street first", d: "The switch can connect the panel to the grid or to the generator, never both. That matters for two reasons: generator power must not flow out onto lines that crews think are dead, and grid power must not hit the generator when it returns.", at: [4.9, -0.2, 3.0], dist: 5.5, az: 1.2 },
    { t: "The generator carries the essentials", d: "Burning gas from the house line, the engine turns an alternator that makes ordinary 240 volt power. Most home units are sized for the important circuits rather than everything at once, and the switch sheds the heaviest loads if they would overload it.", at: [1, 1.5, 0.5], dist: 22, az: 1.0, el: 0.34 },
    { t: "When the grid returns", d: "The switch waits to be sure the grid is steady, moves the house back onto it, and lets the engine cool down before stopping. A portable generator must never be plugged into a wall or dryer outlet to do this job: that is how line workers are electrocuted. Run portables outdoors, well away from windows, because their exhaust is carbon monoxide.", at: [6.4, 0.6, 0.8], dist: 9, az: 1.5, el: 0.25, st: 3 }
  ],
  watch: ["A generator that has not run its weekly test in months", "Exhaust pointed at a window, door or air intake", "A portable generator connected to house wiring without a transfer switch or interlock", "A unit too small for a well pump or sump pump's start-up surge", "Snow drifted over the unit's air openings"],
  build(b) {
    service(b, { st: 0, meter: 0 }); panel(b); circuits(b, { st: 3 });
    // generator on a pad by the side wall, its gas supply and its exhaust
    b.box([6.4, 0.03, 0.8], [1.5, 0.06, 1.1], 0x3a3f45, { edge: false }); b.box([6.4, 0.52, 0.8], [1.25, 0.9, 0.8], 0x2f4a3a);
    b.cyl([6.2, 0.45, 0.8], 0.22, 0.5, 0x15191e, { axis: "x", seg: 12 }); b.cyl([6.75, 0.45, 0.8], 0.2, 0.3, 0xb87333, { axis: "x", seg: 12 }); b.fan([5.82, 0.5, 0.8], 0.2, "x", 20);
    b.emit("flue", { at: [7.05, 0.7, 0.8], dir: [1, 0.5, 0], len: 1.4, spread: 0.2, n: 14, st: 1, speed: 0.4, size: 1.2 });
    b.box([-5.3, 0.6, -3.7], [0.3, 0.36, 0.34], TONE.steel);
    b.pipe("gas", [[-5.15, 0.45, -3.7], [4.6, 0.45, -3.7], [4.6, 0.45, 0.2], [5.4, 0.3, 0.5], [5.8, 0.3, 0.6]], { r: 0.035, st: 1, speed: 0.5 });
    // automatic transfer switch between the meter and the panel
    b.box([4.9, -0.1, 3.0], [0.14, 0.5, 0.4], 0x39424d); b.glow([4.82, -0.02, 3.0], [0.012, 0.1, 0.12], 0xc6f24e);
    b.wire("ctrl", [[4.9, 0.15, 3.0], [4.9, 0.42, 3.0], [5.6, 0.42, 1.2], [5.8, 0.42, 1.0]], { st: 1 });
    b.wire("wire", [[5.8, 0.25, 1.1], [5.3, 0.25, 1.6], [5.0, 0.25, 2.8], [4.9, 0.1, 3.0]], { st: 2, r: 0.03 });
    b.wire("wire", [[4.9, -0.35, 3.0], [4.9, -0.45, 2.7], PANEL_TOP], { st: 2, r: 0.03 });
    b.glow([5.14, 0.9, 2.5], [0.3, 0.04, 0.04], 0xff4a3a); b.glow([5.14, 0.9, 2.5], [0.04, 0.3, 0.04], 0xff4a3a);
    b.label("No power from the street", [8.6, -0.9, 4.8], 0); b.label("Meter", AT.meter, 0); b.label("Transfer switch", [4.9, 0.15, 3.0], 1); b.label("Start signal", [5.6, 0.42, 1.2], 1); b.label("Gas supply", [4.6, 0.45, -1.5], 1);
    b.label("Grid side: disconnected", [5.14, 0.9, 2.5], 2); b.label("Generator feeds the panel", [5.3, 0.25, 1.6], 2); b.label("Essential circuits", [2.4, Y2 - 0.06, 0.6], 3); b.label("Engine and alternator", [6.4, 1.0, 0.8], 3);
    b.label("Generator", [6.4, 1.0, 0.8], 0, { key: true }); b.label("Transfer switch", [4.9, 0.15, 3.0], 0, { key: true }); b.label("Main panel", AT.panel, 0, { key: true });
  }
});

/* ------------------------------------------------------------------ looking after it / what to ask */
export const CARE = {
  heating: {
    care: ["Check the furnace filter monthly in winter and change it at least every three months", "Have fuel-burning equipment serviced every year, before the heating season", "Keep side-wall vent pipes and outdoor units clear of snow, leaves and shrubs", "Keep registers and return grilles uncovered by furniture and rugs", "Bleed radiators and check boiler pressure at the start of each winter"],
    ask: ["How old is this equipment, and how long do units like it usually last here?", "Was the size worked out from a heat-loss calculation for this house, or matched to the old unit?", "If I switch type, what happens to my ducts, my panel and my hot water?", "What will it cost to run for a year at current gas and electricity rates?", "What maintenance does the warranty require, and who has to do it?"]
  },
  cooling: {
    care: ["Change the furnace filter before the cooling season: the air conditioner uses the same one", "Rinse the outdoor coil gently with a hose each spring, from the inside out if you can", "Keep a clear half metre around the outdoor unit", "Pour a cup of water down the condensate drain to check it flows", "Rinse the filters in ductless heads every few weeks while they are in use"],
    ask: ["Is my existing furnace blower and ductwork big enough for this size of air conditioner?", "Would a heat pump cost much more, given it also heats?", "Where will the condensate drain to?", "What is the outdoor unit's sound rating, and where will it sit relative to bedrooms and neighbours?"]
  },
  ventilation: {
    care: ["Rinse the ventilator's filters every two to three months", "Wash or vacuum the core once a year, following the maker's instructions", "Check the outdoor hoods each season for lint, nests, snow and frost", "Run bathroom fans for twenty minutes after a shower", "Clean the dryer vent and its outside flap every year"],
    ask: ["Is the ventilator balanced, with the same airflow in as out?", "Should this house have an HRV or an ERV, given how dry it gets in winter?", "Do my bathroom fans vent outdoors, or into the attic?", "After air sealing or new windows, does this house now need mechanical ventilation?"]
  },
  "hot-water": {
    care: ["Know the tank's age: the date is in the serial number on the rating plate", "Drain a few litres from the tank's bottom valve once a year to clear sediment", "Lift the relief valve lever briefly once a year to check that it moves and reseals", "Have the anode rod checked at about five years", "Flush a tankless unit with descaler yearly, more often with hard water"],
    ask: ["How old is the tank, and is it showing rust at the fittings or base?", "What size do we need for this household, and what limits a tankless unit in winter?", "Can this heater be vented where it is, or does the venting have to change?", "Does my panel have room for an electric or heat pump model?"]
  },
  "water-supply": {
    care: ["Find the main shut-off and turn it fully closed and open once a year so it does not seize", "Label the shut-off, and show everyone in the house where it is", "Disconnect garden hoses before the first frost", "Look under sinks and behind the washer for slow drips twice a year", "Replace rubber washing machine hoses with braided ones, and at ten years old regardless"],
    ask: ["What are my pipes made of, and is any of it polybutylene or galvanised steel?", "Is the house pressure within the normal range, or do I need a pressure-reducing valve?", "Is the service line from the street the original?", "Where are the shut-offs for each fixture and for the outdoor taps?"]
  },
  drains: {
    care: ["Pour a litre of water into rarely used floor drains every couple of months to keep their traps full", "Keep grease, wipes and coffee grounds out of the drains", "Clean a backwater valve's flap once a year", "Have the sewer line inspected by camera when you buy a house, and every few years if there are trees over it", "Know where the cleanout is, and keep it accessible"],
    ask: ["What is my sewer line made of, and what condition is it in on camera?", "Is the problem in my line, or in the city's main?", "Do I have a backwater valve, and does my insurer require one?", "Can this be repaired from inside the pipe, or does it need digging?"]
  },
  drainage: {
    care: ["Clean eavestroughs in late autumn and again in spring", "Check every downspout has an extension, and that it is still attached", "Top up soil beside the foundation where it has settled, so it slopes away", "Test the sump pump each spring by filling the pit with a bucket", "Check the sump discharge line before winter and again before the melt"],
    ask: ["Where is this water coming from: the surface, the weeping tile, or a crack?", "Does my weeping tile drain to a sump or to the sewer?", "Should I have a battery backup and a high-water alarm on the sump?", "Will regrading fix this, or does it need work at the foundation?"]
  },
  electrical: {
    care: ["Press the test button on every GFCI outlet and breaker once a month", "Know where the main breaker is, and keep a clear metre in front of the panel", "Label every breaker", "Stop using any outlet or switch that is warm, discoloured, buzzing or loose", "Use extension cords for hours, not years"],
    ask: ["What size is my service, and how much capacity is left on it?", "Do I have aluminum wiring, knob-and-tube or a fuse panel anywhere?", "Can my panel take an EV charger or a heat pump, or do I need load management or an upgrade?", "Will this work be done under a permit, and inspected?", "For solar: what will it produce on this roof, and what happens in a power cut?"]
  },
  gas: {
    care: ["Know where the gas shut-off is at the meter, and how it turns", "Keep the meter and its regulator clear of snow, ice and shrubs", "Test carbon monoxide alarms monthly and replace them at their expiry date", "Have gas appliances serviced every year", "Call for a line locate before any digging, even for a fence post"],
    ask: ["Is my gas line big enough to add this appliance?", "Is each appliance getting enough air to burn properly, and venting properly?", "Where are the shut-offs for each appliance?", "Is this connector or flexible line an approved type, and properly bonded?"]
  },
  envelope: {
    care: ["Replace cracked caulking around windows and doors", "Check weatherstripping each autumn by feeling for drafts on a windy day", "Look in the attic once a year for even insulation and any dark stains", "Keep indoor humidity around 30 to 40 percent in deep winter to limit window condensation", "Seal around pipes, wires and the attic hatch where they pass through the top-floor ceiling"],
    ask: ["Can you do a blower-door test, so we know where the leaks are before spending money?", "What will each upgrade save, in order of payback?", "If we tighten the house, what happens to ventilation and to the furnace and water heater's air supply?", "Are there rebates for this work, and what do they require before we start?"]
  },
  radon: {
    care: ["Glance at the gauge on the mitigation pipe monthly: the two sides should be uneven", "Listen for the fan, and replace it when it gets loud or stops", "Re-test every few years, and after renovations or new windows", "Keep the sump lid sealed", "Keep the outdoor discharge clear of snow and ice"],
    ask: ["Are you certified under the Canadian radon proficiency program (C-NRPP)?", "Where will the pipe run and where will it discharge?", "What level do you expect afterwards, and is a follow-up test included?", "How loud is the fan, and what does it cost to run?"]
  },
  roof: {
    care: ["Look at the roof from the ground each spring and after any hailstorm", "Keep eavestroughs clear so water does not back up under the shingles", "Check the attic in a cold snap for frost on the nails or the underside of the roof", "Make sure attic insulation is not blocking the soffit vents", "Trim branches that touch or overhang the roof"],
    ask: ["How many years are left in these shingles?", "Is the attic ventilation balanced between the eaves and the peak?", "Where is warm air leaking into the attic, and can it be sealed before adding insulation?", "After hail: is this damage a repair or a replacement, and will you document it for the insurer?", "Are these shingles impact-rated?"]
  },
  house: {
    care: ["Walk the mechanical room once a season: look for drips, rust, scorch marks and anything new", "Keep a single page with the age of the furnace, water heater, roof and panel", "Know the four shut-offs: water, gas, the main breaker and the furnace switch", "Keep manuals and service records in one place for the next owner"],
    ask: ["What in this house is nearest the end of its life?", "What should be dealt with this year, and what can wait?", "What would you check first in a house of this age?"]
  }
};
