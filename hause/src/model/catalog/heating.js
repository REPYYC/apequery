// Heating: ten ways to heat the same house. Each type lists its parts (build) and the steps that explain it;
// a step's number is also the stage its parts belong to, so the drawing builds up as the tour advances.
import { AT, YB, Y1, Y2, YT, roofY, TONE, KIND, ductwork, cabinet, thermostat, gasLine, outdoorUnit, condensate, panel, fromPanel, PANEL_TOP, HEADS, ductlessHeads } from "./common.js";

const FACTS = ["Fuel", "Efficiency", "Moves heat by", "Also cools", "Typical life"];
const facts = (fuel, eff, by, cools, life, extra = []) => [["Fuel", fuel], ["Efficiency", eff], ["Moves heat by", by], ["Also cools", cools], ["Typical life", life], ...extra];

/* ---------------------------------------------------------------- hydronic helpers */
// radiators: [x, floor y, z, wall] where wall is "f" front, "b" back, "l" left, "r" right
const RADS = [[-3, Y1, 3.8, "f"], [3.6, Y1, 3.8, "f"], [4.82, Y1, -1.6, "r"], [-3.9, Y1, -3.8, "b"], [-3, Y2, 3.8, "f"], [3, Y2, 3.8, "f"], [-4.82, Y2, 0.6, "l"], [4.82, Y2, 1.6, "r"], [-3.9, Y2, -3.8, "b"]];
const radEnds = ([x, y, z, w]) => {
  const along = w === "f" || w === "b", d = 0.52, yy = y + 0.3;
  // inlet and outlet ends of the radiator, and where each ties into the supply and return mains at the basement ceiling
  if (w === "f") return { a: [x - d, yy, z], b: [x + d, yy, z], s: [x - d, 0.42, 3.7], r: [x + d, 0.3, 3.5], along };
  if (w === "b") return { a: [x - d, yy, z], b: [x + d, yy, z], s: [x - d, 0.42, -3.7], r: [x + d, 0.3, -3.5], along };
  if (w === "l") return { a: [x, yy, z - d], b: [x, yy, z + d], s: [-4.6, 0.42, z - d], r: [-4.4, 0.3, z + d], along };
  return { a: [x, yy, z + d], b: [x, yy, z - d], s: [4.6, 0.42, z + d], r: [4.4, 0.3, z - d], along };
};
function boiler(b, st) {
  b.box([-3.5, -0.95, -3.72], [0.6, 0.9, 0.4], 0x2b333c);
  b.glow([-3.5, -1.05, -3.51], [0.3, 0.08, 0.012], 0xff8a2a); b.glow([-3.5, -0.72, -3.51], [0.2, 0.08, 0.012], 0x4f6b3a);
  // circulator pump and expansion tank
  b.cyl([-3.35, -0.25, -3.7], 0.09, 0.14, 0x3f8f5a, { axis: "z" }); b.cyl([-2.85, -1.1, -3.72], 0.16, 0.42, 0x8a3b32);
  b.pipe("cold", [[-2.85, -0.89, -3.72], [-2.85, -0.4, -3.72], [-3.2, -0.4, -3.72]], { r: 0.02, st, speed: 0, legend: false });
}
function radiators(b, { sup, ret, emitSt }) {
  const hs = { r: 0.035, st: sup, speed: 0.6 }, hr = { r: 0.035, st: ret, speed: 0.6 };
  // supply main loops the basement ceiling one way, the return main comes back beside it
  b.pipe("hot", [[-3.35, -0.5, -3.7], [-3.35, 0.42, -3.7], [-4.6, 0.42, -3.7], [-4.6, 0.42, 3.7], [4.6, 0.42, 3.7], [4.6, 0.42, -2.2]], hs);
  b.pipe("warm", [[4.4, 0.3, -2.2], [4.4, 0.3, 3.5], [-4.4, 0.3, 3.5], [-4.4, 0.3, -3.5], [-3.2, 0.3, -3.5], [-3.65, 0.3, -3.7], [-3.65, -0.5, -3.7]], hr);
  RADS.forEach((rad) => {
    const [x, y, z, w] = rad, e = radEnds(rad), size = e.along ? [1.25, 0.55, 0.1] : [0.1, 0.55, 1.25];
    const inset = w === "f" ? [0, 0, -0.12] : w === "b" ? [0, 0, 0.12] : w === "l" ? [0.12, 0, 0] : [-0.12, 0, 0];
    b.box([x + inset[0], y + 0.45, z + inset[2]], size, 0x6a3a30, { edge: 0xd98a6a });
    for (let i = -2; i <= 2; i++) b.line(e.along ? [[x + i * 0.2 + inset[0], y + 0.2, z + inset[2] * 1.5], [x + i * 0.2 + inset[0], y + 0.7, z + inset[2] * 1.5]] : [[x + inset[0] * 1.5, y + 0.2, z + i * 0.2], [x + inset[0] * 1.5, y + 0.7, z + i * 0.2]], 0xd98a6a);
    b.pipe("hot", [e.s, [e.s[0], e.a[1], e.s[2]], e.a], { r: 0.022, st: sup, speed: 0.6 });
    b.pipe("warm", [e.b, [e.b[0], e.r[1], e.b[2]], e.r], { r: 0.022, st: ret, speed: 0.6 });
    b.emit("supply", { at: [x + inset[0] * 2, y + 0.75, z + inset[2] * 2], dir: [0, 1, 0], len: 1.5, spread: 0.12, n: 8, st: emitSt, speed: 0.22, size: 1.0, area: e.along ? [1.1, 0, 0.05] : [0.05, 0, 1.1] });
  });
}
// one continuous back-and-forth loop of tubing in a floor rectangle
function serpentine(x0, x1, z0, z1, y, gap = 0.42) {
  const pts = []; let flip = false;
  for (let z = z0; z <= z1 + 1e-6; z += gap) { pts.push(flip ? [x1, y, z] : [x0, y, z], flip ? [x0, y, z] : [x1, y, z]); flip = !flip; }
  return pts;
}

/* ---------------------------------------------------------------- variants */
const WATCH_AIR = ["Rooms far from the furnace that never warm up (duct balance or leaks)", "A filter that has not been changed in three months"];

export const HEATING = {
  id: "heating", name: "Heating", group: "Comfort", pick: "Heating type", compare: FACTS,
  icon: "M12 3c1 3 4 4.5 4 8.5a4 4 0 0 1-8 0c0-1.5.6-2.6 1.4-3.5C9.8 9.5 11 8 12 3zM7 21h10",
  summary: "How the house makes heat and gets it to every room. Change the heat source and watch the whole system change with it.",
  variants: [
    {
      id: "furnace-he", name: "Gas furnace · high-efficiency",
      blurb: "A condensing furnace burns natural gas and takes so much heat out of the exhaust that the exhaust turns to water. What is left is cool enough to leave through plastic pipe in the side wall.",
      facts: facts("Natural gas", "95–98% AFUE", "Warm air in ducts", "With an added AC coil", "15–20 years", [["Venting", "Plastic pipe through the side wall"]]),
      steps: [
        { t: "The thermostat calls for heat", d: "When the hallway drops below the set temperature, the thermostat closes a low-voltage circuit. The furnace runs its safety checks and starts its ignition sequence.", at: AT.stat, dist: 9, az: 1.1 },
        { inside: true, t: "Gas burns in a sealed chamber", d: "Combustion air comes in from outdoors through one plastic pipe. Gas from the meter burns inside sealed burners, so the flame never shares air with the house.", at: AT.furnace, dist: 7.5, az: 0.5 },
        { inside: true, t: "Two heat exchangers take the heat", d: "Hot exhaust passes through a primary and then a secondary heat exchanger. The second cools it enough that its water vapour condenses, which releases extra heat. That water drains to the floor drain.", at: [-3.3, -1.7, -2.1], dist: 5.5, az: 0.5 },
        { t: "Cool exhaust leaves through the wall", d: "The exhaust is now cool enough for plastic pipe. A small fan pushes it out through the side wall, above the snow line and clear of windows.", at: AT.sidevent, dist: 8, az: -0.5 },
        { t: "The blower sends warm air to every room", d: "The blower pushes house air across the hot exchangers, into the supply trunk and out through floor registers. Registers sit near outside walls and windows, where the house loses the most heat.", at: [0, 1.6, 0], dist: 22, az: 0.62, el: 0.36 },
        { t: "Return air comes back through the filter", d: "Cooler room air is pulled back through the hall grilles, down the return duct and through the filter. A clogged filter starves the furnace of air, which is the most common reason one overheats and shuts off.", at: [-1.6, 0.4, -0.6], dist: 11, az: 0.2 }
      ],
      watch: ["Short cycles, or the burner shutting off early (often a dirty filter)", "Snow or ice blocking the side-wall pipes", "Water around the furnace base (a blocked condensate drain)", "A carbon monoxide alarm: leave the house, then call"],
      build(b) {
        cabinet(b, { type: "gas", st: { fire: 1, hx: 2, air: 4 } }); thermostat(b, 0); gasLine(b, 1);
        b.pipe("fresh", [[-5.3, 0.42, -1.45], [-3.3, 0.42, -1.45], [-3.3, -0.9, -1.45], [-3.3, -0.9, -2.02]], { r: 0.06, st: 1, speed: 0.7 });
        b.emit("fresh", { at: [-6.2, 0.42, -1.45], dir: [1, 0, 0], len: 0.9, spread: 0.12, n: 6, st: 1, speed: 0.5 });
        condensate(b, 2);
        b.pipe("pvc", [[-3.7, -0.9, -2.02], [-3.7, -0.9, -1.6], [-3.7, 0.42, -1.6], [-5.3, 0.42, -1.6]], { r: 0.06, st: 3, speed: 0.7 });
        b.emit("pvc", { at: [-5.3, 0.42, -1.6], dir: [-1, 0.5, 0], len: 1.3, spread: 0.2, n: 12, st: 3, speed: 0.4, size: 1.3 });
        ductwork(b, { sup: 4, ret: 5 });
        b.label("Thermostat", AT.stat, 0); b.label("Sealed burner", [-3.5, -1.2, -2.02], 1); b.label("Gas meter", AT.gasmeter, 1); b.label("Combustion air in", [-5.3, 0.42, -1.45], 1);
        b.label("Condensate to the floor drain", [-2.9, YB, -1.8], 2); b.label("Exhaust out", [-5.3, 0.42, -1.6], 3);
        b.label("Supply trunk", [1.5, YT, -2.4], 4); b.label("Floor register", [-2.9, Y1, 3.55], 4); b.label("Return grille", AT.upperhall, 5); b.label("Filter", AT.filter, 5);
        b.label("Furnace", [-3.5, -0.7, -2.4], 0, { key: true, go: "furnace" }); b.label("Supply air", [3.3, Y1 + 0.6, 3.55], 0, { key: true }); b.label("Return air", AT.mainhall, 0, { key: true });
      }
    },
    {
      id: "furnace-mid", name: "Gas furnace · mid-efficiency",
      blurb: "The older standard: one heat exchanger, hot exhaust, and a metal chimney through the roof. About a fifth of the heat in the gas leaves with the exhaust. New furnaces sold in Canada must now be condensing models.",
      facts: facts("Natural gas", "About 80% AFUE", "Warm air in ducts", "With an added AC coil", "15–25 years", [["Venting", "Metal chimney through the roof"]]),
      steps: [
        { t: "The thermostat calls for heat", d: "The thermostat closes a low-voltage circuit and the furnace begins its ignition sequence.", at: AT.stat, dist: 9, az: 1.1 },
        { t: "The burner uses air from the basement", d: "Unlike a sealed furnace, this one burns air taken from the room around it. A combustion-air duct from outdoors keeps the basement from being starved of air.", at: AT.furnace, dist: 7.5, az: 0.5 },
        { inside: true, t: "One heat exchanger, hot exhaust", d: "The flame heats a single metal heat exchanger. The exhaust leaves at well over 150 °C, hot enough to rise on its own, and that heat is lost.", at: [-3.2, -0.6, -1.6], dist: 6, az: 0.5 },
        { t: "Exhaust rises up the chimney", d: "The flue runs up through the house to the roof, usually sharing the chimney with a gas water heater. It only works while the chimney stays warm and nothing pulls air back down it.", at: [-2.4, 5.2, -0.2], dist: 20, az: 0.5, el: 0.3 },
        { t: "The blower sends warm air to every room", d: "House air is pushed across the hot exchanger, into the supply trunk and out through the floor registers.", at: [0, 1.6, 0], dist: 22, az: 0.62, el: 0.36 },
        { t: "Return air comes back through the filter", d: "Room air is pulled back through the hall grilles and the filter to be heated again.", at: [-1.6, 0.4, -0.6], dist: 11, az: 0.2 }
      ],
      watch: ["Soot or melted plastic near the flue (exhaust spilling back into the house)", "Rust flakes on the burners or a yellow, lazy flame", "Bath fans, a dryer and a range hood running together can pull exhaust back down the chimney", "A carbon monoxide alarm: leave the house, then call"],
      build(b) {
        cabinet(b, { type: "gas", he: false, st: { fire: 1, hx: 2, air: 4 } }); thermostat(b, 0); gasLine(b, 1);
        b.pipe("fresh", [[-5.3, 0.42, -1.5], [-4.6, 0.42, -1.5], [-4.6, -2.0, -1.5]], { r: 0.07, st: 1, speed: 0.6 });
        b.emit("fresh", { at: [-4.5, -1.9, -1.5], dir: [1, 0.25, -0.5], len: 1.0, spread: 0.15, n: 10, st: 1, speed: 0.35 });
        const top = roofY(0.2) + 0.9;
        b.pipe("flue", [[-3.5, -0.95, -2.02], [-3.5, -0.95, -1.75], [-3.5, -0.1, -1.75], [-2.4, -0.1, -0.2]], { r: 0.08, st: 2, speed: 0.8 });
        b.pipe("flue", [[-2.4, -0.1, -0.2], [-2.4, top, -0.2]], { r: 0.09, st: 3, speed: 0.8, to: "pvc" });
        b.cyl([-2.4, top + 0.08, -0.2], 0.16, 0.1, TONE.steel);
        b.emit("flue", { at: [-2.4, top + 0.15, -0.2], dir: [0.3, 1, 0], len: 1.8, spread: 0.3, n: 16, st: 3, speed: 0.35, size: 1.4 });
        ductwork(b, { sup: 4, ret: 5 });
        b.label("Thermostat", AT.stat, 0); b.label("Open burner", [-3.5, -1.2, -2.02], 1); b.label("Combustion air from outdoors", [-4.6, -2.0, -1.5], 1);
        b.label("Hot flue pipe", [-3.5, -0.1, -1.75], 2); b.label("Chimney cap", [-2.4, top, -0.2], 3); b.label("Supply trunk", [1.5, YT, -2.4], 4); b.label("Return grille", AT.upperhall, 5); b.label("Filter", AT.filter, 5);
        b.label("Furnace", [-3.5, -0.7, -2.4], 0, { key: true }); b.label("Chimney", [-2.4, top, -0.2], 0, { key: true });
      }
    },
    {
      id: "furnace-elec", name: "Electric furnace",
      blurb: "Electric elements heat the air directly. There is no flame, no gas and no vent. Every unit of heat is bought as electricity, so running cost depends entirely on the rate you pay.",
      facts: facts("Electricity", "100% (1 unit of heat per unit of power)", "Warm air in ducts", "With an added AC coil", "20–30 years", [["Venting", "None"]]),
      steps: [
        { t: "The thermostat calls for heat", d: "The thermostat signals the furnace control board.", at: AT.stat, dist: 9, az: 1.1 },
        { t: "The panel feeds a large circuit", d: "An electric furnace draws far more current than any other appliance in the house, often on its own 60 to 100 amp, 240 volt circuit. The panel and the service have to be big enough for it.", at: [1.5, 0, 0.5], dist: 17, az: 0.9 },
        { inside: true, t: "Elements switch on in stages", d: "Banks of resistance elements, like oversized toaster wires, come on one after another so the load does not hit the panel all at once.", at: AT.furnace, dist: 6.5, az: 0.5 },
        { t: "The blower sends warm air to every room", d: "Air blown across the hot elements goes out through the same trunk and registers a gas furnace would use.", at: [0, 1.6, 0], dist: 22, az: 0.62, el: 0.36 },
        { t: "Return air comes back through the filter", d: "Room air returns through the hall grilles and the filter.", at: [-1.6, 0.4, -0.6], dist: 11, az: 0.2 }
      ],
      watch: ["Breakers that trip when the heat comes on", "A panel with no spare capacity for anything else", "A burning-dust smell that lasts beyond the first run of the season", ...WATCH_AIR],
      build(b) {
        cabinet(b, { type: "elec", st: { air: 3 } }); thermostat(b, 0); panel(b);
        b.wire("wire", [PANEL_TOP, [4.6, 0.42, 2.5], [4.6, 0.42, -1.9], [-3.5, 0.42, -1.9], [-3.5, -0.85, -1.9], [-3.5, -0.85, -2.02]], { st: 1, r: 0.03 });
        b.emit("supply", { at: [-3.5, -1.15, -1.95], dir: [0, 0, 1], len: 0.5, spread: 0.2, n: 8, st: 2, speed: 0.3 });
        ductwork(b, { sup: 3, ret: 4 });
        b.label("Thermostat", AT.stat, 0); b.label("Main panel", AT.panel, 1); b.label("240 V feed", [0.5, 0.42, -1.9], 1); b.label("Heating elements", [-3.5, -1.1, -2.02], 2);
        b.label("Supply trunk", [1.5, YT, -2.4], 3); b.label("Return grille", AT.upperhall, 4); b.label("Filter", AT.filter, 4);
        b.label("Electric furnace", [-3.5, -0.7, -2.4], 0, { key: true }); b.label("Panel", AT.panel, 0, { key: true });
      }
    },
    {
      id: "heat-pump", name: "Air-source heat pump",
      blurb: "A heat pump moves heat instead of making it. Refrigerant picks up heat from the outdoor air, even when that air is cold, and a compressor delivers it indoors. Each unit of electricity moves two to four units of heat.",
      facts: facts("Electricity", "200–400% (COP 2–4)", "Warm air in ducts", "Yes, it runs in reverse", "About 15 years", [["Cold weather", "Cold-climate models heat to about −25 °C, with backup"]]),
      steps: [
        { t: "The outdoor coil absorbs heat", d: "Liquid refrigerant enters the outdoor coil colder than the outdoor air. The fan pulls air across the coil, and the refrigerant boils into a gas as it soaks up heat. This works below freezing because the refrigerant is colder still.", at: AT.outdoor, dist: 8, az: -0.7 },
        { inside: true, t: "The compressor raises the temperature", d: "The compressor squeezes that gas. Squeezing a gas heats it, to well above room temperature. Nearly all the electricity the system uses goes into this step.", at: AT.outdoor, dist: 6.5, az: -0.3 },
        { inside: true, t: "The indoor coil hands the heat over", d: "Hot gas travels through the larger insulated line to the coil above the air handler. House air blowing across the coil takes the heat, and the refrigerant condenses back into a liquid.", at: [-3.9, -0.3, -2.4], dist: 7, az: 0.4 },
        { t: "The liquid goes back out and expands", d: "The liquid returns through the smaller line. An expansion valve drops its pressure, which makes it very cold, and the loop starts again.", at: [-4.8, 0.2, -2.5], dist: 7, az: -0.2 },
        { t: "Ducts carry gentler, steadier heat", d: "Air leaves the registers at about 35 to 45 °C, cooler than furnace air, so the system runs longer and more evenly. Return air comes back through the filter as usual.", at: [0, 1.6, 0], dist: 22, az: 0.62, el: 0.36 },
        { t: "Defrost and backup heat", d: "In damp cold, frost builds on the outdoor coil. The unit briefly reverses to melt it. Electric backup elements in the air handler cover defrost and the coldest hours.", at: [-4.2, -0.2, -2.4], dist: 9, az: -0.1 }
      ],
      watch: ["An outdoor unit buried in snow, or ice that never clears", "Backup heat running most of the time (high bills)", "Weak or lukewarm airflow from the registers", "Blocked coil fins or a clogged filter"],
      build(b) {
        cabinet(b, { type: "ah", coil: true, st: { air: 4 } }); thermostat(b, 4);
        outdoorUnit(b, { st: 0, lines: 2, liquid: 3, mode: "heat" });
        b.glow([-5.95, 0.35, -2.11], [0.3, 0.3, 0.012], 0x3b2a4d); b.cyl([-5.95, 0.35, -2.1], 0.13, 0.03, KIND.hotgas.c, { axis: "z", glow: true });
        ductwork(b, { sup: 4, ret: 4 });
        b.emit("supply", { at: [-3.5, -1.1, -1.95], dir: [0, 0, 1], len: 0.5, spread: 0.2, n: 6, st: 5, speed: 0.3 });
        b.emit("melt", { at: [-5.95, 0.2, -2.6], dir: [0, -1, 0], len: 0.25, spread: 0.3, n: 8, st: 5, speed: 0.5, size: 0.7 });
        b.label("Outdoor coil and fan", [-5.95, 1.1, -2.6], 0); b.label("Outdoor air in", [-7.1, 0.55, -2.6], 0); b.label("Compressor", [-5.95, 0.35, -2.1], 1);
        b.label("Hot gas line", [-4.4, 0.45, -2.5], 2); b.label("Indoor coil", [-3.5, -0.47, -2.02], 2); b.label("Liquid line and expansion valve", [-5.2, 0.39, -2.4], 3);
        b.label("Supply trunk", [1.5, YT, -2.4], 4); b.label("Return grille", AT.upperhall, 4); b.label("Backup elements", [-3.5, -1.1, -2.02], 5); b.label("Defrost meltwater", [-5.95, 0.05, -2.6], 5);
        b.label("Outdoor unit", [-5.95, 1.1, -2.6], 0, { key: true }); b.label("Air handler and coil", [-3.5, -0.3, -2.4], 0, { key: true });
      }
    },
    {
      id: "dual-fuel", name: "Hybrid · heat pump + gas furnace",
      blurb: "Two heat sources share one set of ducts. The heat pump does the heating for most of the winter, and the gas furnace takes over below a set outdoor temperature. The installer picks that switch-over point from your energy rates and the equipment.",
      facts: facts("Electricity and natural gas", "COP 2–4 on the heat pump, 95%+ on gas", "Warm air in ducts", "Yes", "About 15 years", [["Cold weather", "Gas takes over in deep cold"]]),
      steps: [
        { t: "Mild cold: the heat pump runs", d: "Above the switch-over temperature the outdoor unit collects heat from the air and sends it indoors as hot refrigerant gas.", at: AT.outdoor, dist: 8, az: -0.7 },
        { inside: true, t: "A coil sits on top of the furnace", d: "The refrigerant gives up its heat in a coil mounted on the furnace outlet. The furnace blower moves the air; its burner stays off.", at: [-3.9, -0.3, -2.4], dist: 7, az: 0.4 },
        { inside: true, t: "Deep cold: the furnace takes over", d: "Below the switch-over temperature the control shuts the heat pump off and fires the gas furnace. The two do not run together, because hot furnace air blowing over the coil would overload the heat pump.", at: AT.furnace, dist: 7.5, az: 0.5 },
        { t: "Furnace exhaust leaves through the wall", d: "While it runs on gas, the furnace vents through plastic pipe in the side wall, the same as any condensing furnace.", at: AT.sidevent, dist: 8, az: -0.5 },
        { t: "One set of ducts either way", d: "Whichever source is running, the heat reaches the rooms through the same trunk, registers and return.", at: [0, 1.6, 0], dist: 22, az: 0.62, el: 0.36 }
      ],
      watch: ["A switch-over temperature set by guesswork rather than rates", "The furnace running in mild weather (a failed outdoor sensor or a heat pump fault)", "Snow around the outdoor unit or the side-wall pipes", ...WATCH_AIR.slice(1)],
      build(b) {
        cabinet(b, { type: "gas", coil: true, st: { fire: 2, hx: 2, air: 4 } }); thermostat(b, 2);
        outdoorUnit(b, { st: 0, lines: 1, mode: "heat" });
        gasLine(b, 2); condensate(b, 2);
        b.pipe("fresh", [[-5.3, 0.42, -1.45], [-3.3, 0.42, -1.45], [-3.3, -0.9, -1.45], [-3.3, -0.9, -2.02]], { r: 0.06, st: 2, speed: 0.7 });
        b.pipe("pvc", [[-3.7, -0.9, -2.02], [-3.7, -0.9, -1.6], [-3.7, 0.42, -1.6], [-5.3, 0.42, -1.6]], { r: 0.06, st: 3, speed: 0.7 });
        b.emit("pvc", { at: [-5.3, 0.42, -1.6], dir: [-1, 0.5, 0], len: 1.3, spread: 0.2, n: 12, st: 3, speed: 0.4, size: 1.3 });
        b.glow([-6.6, 1.3, -2.6], [0.05, 0.16, 0.1], KIND.ctrl.c);
        ductwork(b, { sup: 4, ret: 4 });
        b.label("Outdoor unit", [-5.95, 1.1, -2.6], 0); b.label("Refrigerant lines", [-4.4, 0.45, -2.5], 1); b.label("Coil on the furnace", [-3.5, -0.47, -2.02], 1);
        b.label("Gas burner", [-3.5, -1.2, -2.02], 2); b.label("Outdoor temperature sensor", [-6.6, 1.3, -2.6], 2); b.label("Exhaust out", [-5.3, 0.42, -1.6], 3); b.label("Supply trunk", [1.5, YT, -2.4], 4);
        b.label("Heat pump", [-5.95, 1.1, -2.6], 0, { key: true }); b.label("Gas furnace", [-3.5, -0.7, -2.4], 0, { key: true });
      }
    },
    {
      id: "boiler", name: "Boiler + radiators",
      blurb: "A boiler heats water instead of air. A pump sends it through radiators, each one gives up its heat to the room, and the water comes back cooler to be heated again. There are no ducts, so cooling and fresh air need their own systems.",
      facts: facts("Natural gas (or electricity)", "85–95% AFUE", "Hot water in pipes", "No", "20–30 years"),
      steps: [
        { t: "The boiler heats water", d: "A burner heats water inside a sealed heat exchanger, usually to between 60 and 80 °C. Despite the name, it never boils.", at: [-3.4, -0.9, -3.4], dist: 6.5, az: 0.4 },
        { t: "A pump circulates it", d: "A circulator pump pushes the hot water into the supply main that runs around the basement ceiling, with a branch rising to each radiator.", at: [-1, 0.6, 1], dist: 20, az: 0.62, el: 0.4 },
        { t: "Radiators warm the room", d: "Each radiator gives off heat two ways: it radiates to people and objects, and it warms the air beside it, which rises past the window above. That is why radiators sit under windows.", at: [-3, Y1 + 0.6, 3.8], dist: 8, az: 0.3 },
        { t: "Cooler water returns", d: "Water leaves each radiator 10 to 20 degrees cooler and flows back along the return main to the boiler.", at: [1, 0.3, 2], dist: 18, az: 0.9, el: 0.45 },
        { t: "The expansion tank absorbs pressure", d: "Water expands as it heats. A small tank with an air cushion takes up the extra volume, and a relief valve opens if the pressure ever climbs too high.", at: [-2.9, -1.0, -3.6], dist: 5.5, az: 0.3 }
      ],
      watch: ["Banging or gurgling pipes (air trapped in the system)", "A radiator that is hot at the bottom and cold at the top (needs bleeding)", "System pressure that keeps dropping", "A relief valve that drips"],
      build(b) {
        boiler(b, 4); gasLine(b, 0);
        b.pipe("pvc", [[-3.5, -0.5, -3.75], [-3.5, 0.42, -3.75], [-3.5, 0.42, -4.3]], { r: 0.05, st: 0, speed: 0.6 });
        b.emit("pvc", { at: [-3.5, 0.42, -4.3], dir: [0, 0.5, -1], len: 1.1, spread: 0.2, n: 10, st: 0, speed: 0.4, size: 1.2 });
        radiators(b, { sup: 1, ret: 3, emitSt: 2 });
        b.label("Boiler", [-3.5, -0.5, -3.72], 0); b.label("Circulator pump", [-3.35, -0.25, -3.7], 1); b.label("Supply main", [-4.6, 0.42, 0], 1);
        b.label("Radiator", [-3, Y1 + 0.75, 3.7], 2); b.label("Warm air rises past the window", [-3, Y1 + 1.8, 3.6], 2); b.label("Return main", [0, 0.3, 3.5], 3); b.label("Expansion tank", [-2.85, -0.9, -3.72], 4);
        b.label("Boiler", [-3.5, -0.5, -3.72], 0, { key: true }); b.label("Radiators", [3, Y2 + 0.75, 3.7], 0, { key: true });
      }
    },
    {
      id: "radiant", name: "In-floor radiant",
      blurb: "Warm water runs through loops of tubing in the floor, and the whole floor becomes one large, gentle radiator. Because the surface is so big, the water only needs to be warm, not hot.",
      facts: facts("Gas boiler, electric boiler or heat pump", "85–95% AFUE with a gas boiler", "Warm water in floor tubing", "No", "Tubing 50+ years, boiler 15–25"),
      steps: [
        { t: "The boiler makes warm water", d: "A boiler, or a heat pump, heats the water. A mixing valve blends it down to about 30 to 45 °C, much cooler than radiators need.", at: [-3.4, -0.9, -3.4], dist: 6.5, az: 0.4 },
        { t: "The manifold splits it into zones", d: "At the manifold the flow divides into separate loops, one per area of the house. Each loop has its own valve, and usually its own thermostat.", at: [-2.4, -0.8, -3.6], dist: 5.5, az: 0.3 },
        { t: "Tubing snakes through the floor", d: "Each loop is one continuous length of plastic tubing with no joints in the floor. It winds back and forth at even spacing so the whole surface warms evenly.", at: [0, Y1, 0], dist: 20, az: 0.62, el: 0.75 },
        { t: "The floor radiates heat", d: "A warm floor heats people and furniture directly rather than heating the air first. Rooms feel comfortable at a lower air temperature, with no drafts and no noise.", at: [0, Y1 + 1, 1], dist: 18, az: 0.4, el: 0.3 },
        { t: "Slow, steady control", d: "A floor takes hours to warm up and hours to cool down. Radiant heat works best set to one temperature and left alone, not turned down at night.", at: [0, 0, 0], dist: 24, az: 0.62, el: 0.4 }
      ],
      watch: ["One zone that stays cold (a stuck valve or air in the loop)", "Pressure that keeps dropping (a leak)", "Thick carpet or rugs, which insulate the floor from the room", "No ducts: the house still needs ventilation"],
      build(b) {
        boiler(b, 0); gasLine(b, 0);
        b.pipe("pvc", [[-3.5, -0.5, -3.75], [-3.5, 0.42, -3.75], [-3.5, 0.42, -4.3]], { r: 0.05, st: 0, speed: 0.6 });
        // manifold on the back wall, fed from the boiler
        b.box([-2.3, -0.75, -3.85], [0.9, 0.34, 0.12], 0x39424d);
        [-2.6, -2.4, -2.2, -2.0].forEach((x) => { b.glow([x, -0.66, -3.78], [0.06, 0.06, 0.02], KIND.hot.c); b.glow([x, -0.84, -3.78], [0.06, 0.06, 0.02], KIND.warm.c); });
        b.pipe("hot", [[-3.35, -0.5, -3.7], [-3.35, -0.3, -3.7], [-2.75, -0.3, -3.8], [-2.75, -0.66, -3.8]], { r: 0.03, st: 1, speed: 0.6 });
        b.pipe("warm", [[-1.85, -0.84, -3.8], [-1.85, -0.2, -3.8], [-3.65, -0.2, -3.7], [-3.65, -0.5, -3.7]], { r: 0.03, st: 1, speed: 0.6 });
        const yf = Y1 - 0.01, zones = [[-4.6, -0.9, 0.3, 3.6, yf, -2.6], [0.8, 4.6, 0.3, 3.6, yf, -2.4], [-4.6, 4.6, -3.5, -0.6, yf, -2.2], [-0.6, 4.6, -3.4, 3.4, YB + 0.05, -2.0]];
        zones.forEach(([x0, x1, z0, z1, y, mx]) => {
          const loop = serpentine(x0, x1, z0, z1, y), a = loop[0], z = loop[loop.length - 1];
          b.pipe("hot", [[mx, -0.66, -3.78], [mx, y, -3.78], [a[0], y, -3.78], ...loop, [z[0], y, -3.7], [mx + 0.07, y, -3.7], [mx + 0.07, -0.84, -3.78]], { r: 0.026, st: 2, speed: 0.55, to: "warm" });
          b.emit("supply", { at: [(x0 + x1) / 2, y + 0.08, (z0 + z1) / 2], dir: [0, 1, 0], len: 1.0, spread: 0.05, n: 26, st: 3, speed: 0.16, size: 0.9, area: [x1 - x0, 0, z1 - z0] });
        });
        [[-0.62, Y1 + 1.45, 1.6], [4.9, Y1 + 1.45, 0.4], [0.3, YB + 1.45, -1.0]].forEach((p) => b.glow(p, [0.04, 0.18, 0.22], KIND.ctrl.c));
        b.label("Boiler and mixing valve", [-3.5, -0.5, -3.72], 0); b.label("Manifold", [-2.3, -0.55, -3.85], 1); b.label("One loop per zone", [-2.7, Y1, 2], 2); b.label("Basement slab loop", [2, YB, 0], 2);
        b.label("Heat radiates from the floor", [2.6, Y1 + 0.9, 2], 3); b.label("Zone thermostat", [-0.62, Y1 + 1.45, 1.6], 4);
        b.label("Manifold", [-2.3, -0.55, -3.85], 0, { key: true }); b.label("Tubing in the floor", [2.6, Y1, 2], 0, { key: true });
      }
    },
    {
      id: "baseboard", name: "Electric baseboard",
      blurb: "A heating element in each room, each with its own thermostat. Baseboards are the simplest system to install and have almost nothing to service. Like any resistance heat, every unit of warmth is bought as electricity.",
      facts: facts("Electricity", "100% (1 unit of heat per unit of power)", "Convection, room by room", "No", "20+ years"),
      steps: [
        { t: "The panel feeds each room", d: "Baseboards run on 240 volt circuits from the main panel. A whole house of them is a large electrical load, so the panel and service must be sized for it.", at: [1.5, 0.3, 1], dist: 19, az: 0.9, el: 0.4 },
        { t: "Each room has its own thermostat", d: "A wall thermostat switches that room's heater. Empty rooms can be kept cooler, which is where baseboards save money.", at: [-4.4, Y1 + 1.3, 2.9], dist: 8, az: 0.4 },
        { t: "The element heats the air beside it", d: "Current through the element heats metal fins. Air touching the fins warms, rises, and is replaced by cooler air drawn in along the floor. There is no fan.", at: [-3, Y1 + 0.5, 3.7], dist: 6.5, az: 0.3 },
        { t: "Heat stays in the room it is made in", d: "Nothing carries air between rooms, so a closed door keeps its heat. It also means there is no filter and no fresh-air supply: ventilation has to come from somewhere else.", at: [0, 3, 0], dist: 23, az: 0.62, el: 0.36 }
      ],
      watch: ["Furniture or curtains against a heater (blocks airflow, and a fire risk)", "A burning-dust smell that does not clear", "Breakers near their limit when every room is on", "Old dial thermostats that swing the temperature widely"],
      build(b) {
        panel(b);
        RADS.forEach((rad, i) => {
          const [x, y, z, w] = rad, e = radEnds(rad), size = e.along ? [1.3, 0.2, 0.08] : [0.08, 0.2, 1.3];
          const inset = w === "f" ? [0, 0, -0.1] : w === "b" ? [0, 0, 0.1] : w === "l" ? [0.1, 0, 0] : [-0.1, 0, 0], px = x + inset[0], pz = z + inset[2];
          b.box([px, y + 0.14, pz], size, 0x3a3f45, { edge: 0xffa56b }); b.glow([px, y + 0.14, pz], e.along ? [1.2, 0.04, 0.09] : [0.09, 0.04, 1.2], 0xff6a2a);
          b.wire("wire", fromPanel(e.a[0], e.a[2], y + 0.14), { st: 0, r: 0.016 });
          const t = e.along ? [x + 0.95, y + 1.4, z] : [x, y + 1.4, z + 0.95];
          b.glow(t, e.along ? [0.2, 0.2, 0.04] : [0.04, 0.2, 0.2], KIND.ctrl.c); b.wire("ctrl", [t, [t[0], y + 0.14, t[2]]], { st: 1 });
          b.emit("supply", { at: [px + inset[0], y + 0.3, pz + inset[2]], dir: [0, 1, 0], len: 1.5, spread: 0.1, n: 8, st: 2, speed: 0.22, area: e.along ? [1.1, 0, 0.05] : [0.05, 0, 1.1] });
          b.emit("ret", { at: [px + inset[0] * 9, y + 0.06, pz + inset[2] * 9], dir: [-inset[0], 0, -inset[2]], len: 0.8, spread: 0.04, n: 4, st: 2, speed: 0.25, size: 0.8, area: e.along ? [1.0, 0, 0] : [0, 0, 1.0], legend: false });
          if (i === 0) { b.label("Baseboard heater", [px, y + 0.3, pz], 2); b.label("Room thermostat", t, 1); }
        });
        b.label("Main panel", AT.panel, 0); b.label("240 V circuits", [4.6, 0.42, 0], 0); b.label("Warm air rises, cool air is drawn in", [-3, Y1 + 1.3, 3.5], 2); b.label("No air moves between rooms", [-0.6, Y2 + 1.2, 0.6], 3);
        b.label("Panel", AT.panel, 0, { key: true }); b.label("A heater and thermostat in each room", [-3, Y2 + 0.4, 3.7], 0, { key: true });
      }
    },
    {
      id: "geothermal", name: "Ground-source heat pump",
      blurb: "The same heat-pump cycle, trading heat with the ground instead of the air. A few metres down, the ground holds close to the same temperature all year, so the system works from a steady source in any weather.",
      facts: facts("Electricity", "300–500% (COP 3–5)", "Warm air in ducts (or warm water)", "Yes", "Indoor unit 20–25 years, ground loop 50+"),
      steps: [
        { t: "A loop of pipe runs through the ground", d: "Sealed plastic pipe is buried in boreholes or trenches and filled with a water and antifreeze mix. A small pump circulates it. Real boreholes go 60 metres or more; they are shortened here.", at: [-1.5, -4.5, -6.6], dist: 20, az: -2.6, el: 0.2 },
        { t: "The fluid comes back warmer", d: "The fluid goes out colder than the ground and returns a few degrees warmer, having picked up heat from the soil and rock around the pipe.", at: [-1.5, -5.5, -6.7], dist: 15, az: -2.3, el: 0.15 },
        { inside: true, t: "The heat pump concentrates that heat", d: "Indoors, refrigerant absorbs the heat from the loop fluid, and the compressor raises it to a useful temperature, the same way an air-source heat pump does.", at: AT.furnace, dist: 7, az: 0.5 },
        { t: "Ducts deliver it", d: "A blower moves house air across the hot coil and out through the ducts. Some systems heat water for radiant floors instead.", at: [0, 1.6, 0], dist: 22, az: 0.62, el: 0.36 },
        { t: "No outdoor unit, no defrost", d: "Everything mechanical is indoors and the source never drops to −30 °C, so output stays steady in deep cold. In summer the cycle reverses and puts house heat into the ground.", at: [-2, -1, -5], dist: 24, az: -2.2, el: 0.3 }
      ],
      watch: ["Loop pressure or flow faults on the control panel", "A loop too small for the house runs colder and less efficiently each winter", "High drilling cost up front, which is the main trade-off", ...WATCH_AIR.slice(1)],
      build(b) {
        cabinet(b, { type: "geo", st: { fire: 2, air: 3 } }); thermostat(b, 3);
        const out = { r: 0.045, st: 0, speed: 0.5 }, yo = -1.9, yi = -1.72, zb = -6.4, bores = [-4.4, -1.5, 1.4], deep = -8.6;
        b.pipe("loopout", [[-3.81, yo, -2.6], [-4.4, yo, -2.6], [-4.4, yo, zb], [bores[2], yo, zb]], out);
        bores.forEach((x) => {
          b.pipe("loopout", [[x, yo, zb], [x, deep, zb], [x, deep, zb - 0.4], [x, yi, zb - 0.4]], { r: 0.04, st: 1, speed: 0.5, to: "loopin" });
          b.emit("loopin", { at: [x - 1.1, -5, zb - 0.2], dir: [1, 0, 0], len: 0.9, spread: 0.1, n: 14, st: 1, speed: 0.25, size: 0.9, area: [0, 6, 0.3], legend: false });
          b.emit("loopin", { at: [x + 1.1, -5, zb - 0.2], dir: [-1, 0, 0], len: 0.9, spread: 0.1, n: 14, st: 1, speed: 0.25, size: 0.9, area: [0, 6, 0.3], legend: false });
          b.line([[x - 0.25, 0, zb - 0.2], [x + 0.25, 0, zb - 0.2]], 0x5fe0a0); b.line([[x, 0, zb - 0.45], [x, 0, zb + 0.05]], 0x5fe0a0);
        });
        b.pipe("loopin", [[bores[2], yi, zb - 0.4], [-4.1, yi, zb - 0.4], [-4.1, yi, -2.75], [-3.81, yi, -2.75]], { r: 0.045, st: 1, speed: 0.5 });
        b.cyl([-4.25, -1.8, -3.2], 0.1, 0.16, 0x3f8f5a, { axis: "z" });
        ductwork(b, { sup: 3, ret: 3 });
        b.label("Boreholes", [-1.5, -3, zb], 0); b.label("Out: colder than the ground", [-4.4, yo, -5], 0); b.label("Heat from the ground", [1.4, -5.5, zb - 0.2], 1); b.label("Back: a few degrees warmer", [-1.5, yi, zb - 0.4], 1);
        b.label("Heat pump unit", [-3.5, -0.9, -2.02], 2); b.label("Loop pump", [-4.25, -1.8, -3.2], 2); b.label("Supply trunk", [1.5, YT, -2.4], 3);
        b.label("Ground loop", [-1.5, -4, zb], 0, { key: true }); b.label("Heat pump", [-3.5, -0.7, -2.4], 0, { key: true });
      }
    },
    {
      id: "mini-split", name: "Ductless mini-split",
      blurb: "A heat pump without ducts. One outdoor unit feeds wall-mounted indoor heads through small refrigerant lines, and each head heats or cools its own zone. It suits houses that have no ductwork, and additions the main system cannot reach.",
      facts: facts("Electricity", "200–400% (COP 2–4)", "A fan in each indoor head", "Yes", "About 15 years"),
      steps: [
        { t: "The outdoor unit collects heat", d: "As in any air-source heat pump, the outdoor coil absorbs heat from the air and the compressor raises its temperature.", at: AT.outdoor, dist: 8, az: -0.7 },
        { t: "Small lines run to each head", d: "A pair of insulated copper lines, a power cable and a drain hose reach each indoor head through a hole about 7 cm wide. No ducts are needed.", at: [-5.1, 3.6, -0.6], dist: 15, az: -1.0, el: 0.2 },
        { t: "Each head heats its own zone", d: "Inside each head, a quiet fan blows room air across the coil. Every head has its own remote and setpoint, so unused rooms can be turned down.", at: [-3.6, Y1 + 1.9, 0.6], dist: 9, az: 0.5 },
        { t: "Rooms without a head lag behind", d: "Heat only reaches other rooms by drifting through open doors. Bedrooms with closed doors, and the basement, often need their own head or a small backup heater.", at: [0, 3, 0], dist: 23, az: 0.62, el: 0.36 }
      ],
      watch: ["Dirty filters in the heads (they need rinsing every few weeks in season)", "Water dripping indoors (a blocked drain hose)", "Rooms with closed doors that stay cold", "An outdoor unit mounted where snow drifts over it"],
      build(b) {
        outdoorUnit(b, { st: 0, lines: null, mode: "heat" });
        const heads = HEADS; ductlessHeads(b, { mode: "heat", lines: 1, air: 2 });
        b.label("Outdoor unit", [-5.95, 1.1, -2.6], 0); b.label("Refrigerant lines on the outside wall", [-5.12, 3.4, -2.6], 1); b.label("Indoor head", heads[0], 2); b.label("Warm air", [-3.2, Y1 + 1.7, 0.6], 2);
        b.label("No head here: heat arrives only through open doors", [3, Y2 + 0.8, 2], 3);
        b.label("Outdoor unit", [-5.95, 1.1, -2.6], 0, { key: true }); b.label("Indoor heads", heads[1], 0, { key: true });
      }
    }
  ]
};

export { boiler, radiators, serpentine };
