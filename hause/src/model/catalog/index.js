// The systems of the house, in the order the page lists them.
import { AT, YT, Y1, Y2, ductwork, cabinet, tankBody, waterLines, gasLine, panel } from "./common.js";
import { HEATING } from "./heating.js";
import { COOLING, VENTILATION } from "./air.js";
import { HOTWATER, SUPPLY, DRAINS, DRAINAGE, dwv } from "./water.js";
import { ELECTRICAL, GAS, service, circuits } from "./power.js";
import { ENVELOPE, RADON, ROOF } from "./envelope.js";
import { STRUCTURE, SAFETY, frame } from "./structure.js";
import { CARE } from "./extras.js";
import "./more.js";
import "./x-treatment.js";
import "./x-appliance-exhaust.js";
import "./x-zoned.js";
import "./x-garage.js";
import { LUXURY } from "./luxury.js";
import { SPOT } from "./spot.js";
import { WHATIF } from "./whatif.js";
import "./whatif-more.js";
import "./whatif-home.js";
import "./whatif-kitchen.js";
import { BATHROOM } from "./bathroom.js";
import { KITCHEN } from "./kitchen.js";
import { KSINK } from "./sink.js";
import { TOILET } from "./toilet.js";
import { SHOWER } from "./shower.js";
import { SUMP } from "./sump.js";
import { FRESHAIR } from "./fresh-air.js";
import { BATHFAN } from "./bath-fan.js";
import { FIREPLACE } from "./fireplace.js";
import { WOODFIRE } from "./wood-fire.js";
import { WOODSTOVE } from "./wood-stove.js";
import { GARAGEDOOR } from "./garage-door.js";
import { PANEL } from "./panel.js";
import { FRIDGE } from "./fridge.js";
import { FURNACE } from "./furnace.js";
import { WATERHEATER } from "./water-heater.js";
import { AIRCON } from "./aircon.js";
import { WASHER } from "./washer.js";
import { DRYER } from "./dryer.js";
import { DISHWASHER } from "./dishwasher.js";
import { RANGE } from "./range.js";
import { HOOD } from "./hood.js";
import { HOMES } from "./homes.js";
import { heatMap } from "./envelope.js";
export { HAZARDS, HAZARD_RISKS } from "./hazards.js";
import { HAZARDS } from "./hazards.js";
import { MORE_HAZARDS } from "./hazards-more.js";
HAZARDS.push(...MORE_HAZARDS);

// everything at once: the default layout of each system, one layer per step
const HOUSE = {
  id: "house", name: "The whole house", group: "Overview",
  icon: "M3 11 12 4l9 7M5 10v10h14V10M9 20v-6h6v6",
  summary: "A house is a set of separate systems threaded through the same walls and floors. Seen together they look tangled. Taken one at a time, each is simple.",
  variants: [
    {
      home: true, id: "all", name: "All systems", frame: 0.4,
      blurb: "This is a typical two-storey house on a full basement with a gas furnace, shown as an x-ray. Tap a colour in the key under the drawing to see one thing at a time, or step through the layers here. Then pick any system on the list to see how it works and what the alternatives are.",
      facts: [["Air", "Furnace, supply ducts and return ducts"], ["Water", "Supply lines in, drains and vents out"], ["Power", "Service, meter, panel and circuits"], ["Fuel", "Gas meter and a branch to each appliance"]],
      steps: [
        { t: "Air", d: "The furnace pushes warm air through a trunk duct under the main floor and up through the walls to every room. A second set of ducts brings it back. The same ducts carry cooling and fresh air.", at: [0, 1.6, 0], dist: 22, az: 0.62, el: 0.36 },
        { t: "Water in, water out", d: "Cold water arrives under pressure from the street, and part of it is heated. Used water leaves by gravity through sloped drains to the sewer, with vent pipes rising through the roof to let air in behind it.", at: [1, 1.2, -1], dist: 22, az: 0.9, el: 0.32 },
        { t: "Power", d: "One cable from the street transformer passes the meter and the main breaker, then splits at the panel into circuits for lights, outlets and large appliances.", at: [1.5, 2, 1], dist: 23, az: 1.1, el: 0.32 },
        { t: "Fuel", d: "Natural gas comes in through a regulator and meter and runs in its own pipe to the furnace, the water heater, the range and the fireplace.", at: [-1.5, 0.5, -1], dist: 20, az: -0.3, el: 0.34 },
        { t: "It all meets in the mechanical room", d: "The furnace, the water heater, the main water line, the gas line and the floor drain sit within a few steps of each other. Knowing this one corner of the basement is most of knowing the house.", at: AT.mech, dist: 9, az: 0.5, el: 0.3, st: 3 }
      ],
      build(b) {
        cabinet(b, { type: "gas", st: { fire: false } }); tankBody(b); panel(b);
        ductwork(b, { sup: 0, ret: 0, puffs: false });
        waterLines(b, { cold: 1, hot: 1 }); dwv(b, 1);
        service(b, { st: 2 }); circuits(b, { st: 2 });
        gasLine(b, 3, { all: true, street: true });
        b.label("Supply trunk", [1.5, YT, -2.4], 0); b.label("Return duct", [-0.6, Y1 + 1.6, 1.2], 0); b.label("Water service", [-0.8, -2.7, 6.5], 1); b.label("Main stack", [2.3, Y2 - 0.6, -3.8], 1); b.label("Sewer lateral", [1.8, -3.0, 6.5], 1);
        b.label("Meter", AT.meter, 2); b.label("Main panel", AT.panel, 2); b.label("Gas meter", AT.gasmeter, 3); b.label("Furnace", [-3.5, -0.7, -2.4], 3); b.label("Water heater", [-1.8, -0.7, -3.3], 3);
        b.label("Furnace", [-3.5, -0.7, -2.4], 0, { key: true }); b.label("Main panel", AT.panel, 0, { key: "only" }); b.label("Water heater", [-1.8, -0.7, -3.3], 0, { key: "only" }); b.label("Main stack", [2.3, Y2 - 0.6, -3.8], 0, { key: "only" });
      }
    }
  ]
};

export const SYSTEMS = [HOUSE, HOMES, SPOT, WHATIF, HEATING, FURNACE, COOLING, AIRCON, VENTILATION, FRESHAIR, HOTWATER, WATERHEATER, SUPPLY, DRAINS, DRAINAGE, SUMP, ELECTRICAL, PANEL, GAS, ENVELOPE, STRUCTURE, RADON, ROOF, GARAGEDOOR, SAFETY, KITCHEN, KSINK, FRIDGE, DISHWASHER, RANGE, HOOD, WASHER, DRYER, BATHROOM, TOILET, SHOWER, BATHFAN, FIREPLACE, WOODFIRE, WOODSTOVE, LUXURY];
// side-by-side tables below the model: the facts each type of these systems has in common
HOTWATER.compare = ["Fuel", "Efficiency", "Stores", "Venting", "Typical life"];
COOLING.compare = ["Uses", "Efficiency", "Shares", "Also heats", "Typical life"];
// "looking after it" and "what to ask" lists
SYSTEMS.forEach((s) => { const c = CARE[s.id]; if (c) { s.care = s.care || c.care; s.ask = s.ask || c.ask; } });

// background layers: other systems that can be drawn dimly behind the one being studied
export const LAYERS = [
  { id: "air", name: "Air ducts", color: "#ff9a4d", build(b) { cabinet(b, { type: "gas", st: { fire: false } }); ductwork(b, { puffs: false }); } },
  { id: "water", name: "Water lines", color: "#3fa9ff", build(b) { tankBody(b); waterLines(b, { cold: 0, hot: 0 }); } },
  { id: "drains", name: "Drains and vents", color: "#9fb48a", build(b) { dwv(b, 0); } },
  { id: "power", name: "Wiring", color: "#ffc94a", build(b) { service(b, { st: 0 }); panel(b); circuits(b, { st: 0 }); } },
  { id: "gas", name: "Gas lines", color: "#ffd84d", build(b) { gasLine(b, 0, { all: true, street: true }); } },
  { id: "frame", name: "Framing", color: "#d9b46a", build(b) { frame(b, { light: true }); } },
  { id: "thermal", name: "Thermal camera", color: "#ff6a3d", build(b) { heatMap(b, { attic: 0.8, walls: 0.62, windows: 1, door: 0.86, basement: 0.84, rim: 1, slab: 0.45, leak: 0 }); } }
];
