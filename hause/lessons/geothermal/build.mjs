#!/usr/bin/env node
// Builds the "geothermal" lesson page into hause/public/lessons/.
//
//   node build.mjs [--out <page.html>] [--no-voice]
//
import { dirname } from "node:path";
import { fileURLToPath } from "node:url";
import { buildLesson } from "../_shared/build-lesson.mjs";

const HERE = dirname(fileURLToPath(import.meta.url));

// Close-ups show only the slice of the drawing they are about, so nothing off screen sits under the page's panels.
const YARD = ["yard", "ground", "frost", "ground_loop", "loop_flow"];
const NEAR = ["yard_near", "headers", "sleeves", "loop_flow_near"];
const HEAT_PUMP = ["cabinet", "coax", "compressor", "reversing_valve", "expansion_valve", "ref_lines", "air_coil", "blower", "filter", "refrigerant", "coax_flow"];
const BASEMENT = ["foundation", "framing", "loop_piping", "flow_centre", "thermometer", "loop_flow_house", "sleeves", ...HEAT_PUMP, "plenum", "backup_heat", "supply_duct", "return_duct", "air_flow"];
const ALL_PARTS = [...new Set([...YARD, ...NEAR, ...BASEMENT, "front_panel"])];
const without = (list, ...drop) => list.filter((p) => !drop.includes(p));
const OPEN = without(ALL_PARTS, "front_panel");      // from the layers step on, the front panel is off
// while the front panel is on, the flows inside the cabinet are not drawn, so they never show through it
const CLOSED = (list) => without(list, "refrigerant", "coax_flow");
// the dashed frost line is drawn only on the step that names it, so it is never an unlabelled line in the yard
const NO_FROST = CLOSED(without(ALL_PARTS, "frost"));
// the same zoom as each camera preset in scene.mjs (a step's zoom replaces the preset's)
const ZOOM = { hero: 0.5, ground: 0.5, loop: 1.0, inside: 1.1, ducts: 0.86, length: 0.5, problems: 0.92, tryit: 0.47 };
const cam = (preset) => ({ preset, zoom: ZOOM[preset] });
// the rest of the loop, from the yard through the wall and the flow centre to the heat pump, kept in view on the
// loop steps so the thermometer's pipe reads as part of it
const LOOP_PATH = ["headers", "loop_piping", "loop_flow_near", "loop_flow_house", "coax_flow"];
const LOOP_ACCENTS = { headers: "cobalt", loop_piping: "cobalt", loop_flow_near: "cobalt", loop_flow_house: "cobalt", coax_flow: "cobalt" };

const STEPS = [
  {
    step: 0,
    tab: "Overview",
    title: "Heat from the yard warms the house",
    narration:
      "A ground-source heat pump heats a house with warmth taken from the ground. Water with antifreeze runs through plastic pipe buried in the yard. It picks up heat from the soil and carries it to a heat pump in the basement. The heat pump lifts that heat to a higher temperature and blows warm air through the ducts. This section cuts through the back yard, the foundation wall and the basement. Depths and distances in the yard are squeezed to fit. Here the pipe runs down three deep holes called boreholes.",
    narrationByVariant: {
      horizontal:
        "A ground-source heat pump heats a house with warmth taken from the ground. Water with antifreeze runs through plastic pipe buried in the yard. It picks up heat from the soil and carries it to a heat pump in the basement. The heat pump lifts that heat to a higher temperature and blows warm air through the ducts. This section cuts through the back yard, the foundation wall and the basement. Depths and distances in the yard are squeezed to fit. Here the pipe lies in long trenches; the drawing shows one of them.",
    },
    focus: null,
    reveal: NO_FROST,
    camera: cam("hero"),
    callouts: [
      { target: "ground_loop", label: "Ground loop", place: "left" },
      { target: "front_panel", label: "Heat pump", place: "bottom" },
    ],
    tryOut: null,
  },
  {
    step: 1,
    tab: "Ground",
    title: "Deep down, the ground stays mild all winter",
    narration:
      "The dashed line shows roughly how deep frost reaches under a lawn in a cold winter. Below it, the soil stays above freezing, and the deeper you go, the less it changes from season to season. Below about 10 metres it hardly changes at all. The boreholes go much deeper, often 50 to 120 metres, into rock. This model takes the deep ground at 7 degrees all winter. Grout, a cement or clay mix, fills each borehole around the pipes and seals it. Drilling needs a licensed driller and loop work a qualified installer; check what your province requires.",
    narrationByVariant: {
      horizontal:
        "The dashed line shows roughly how deep frost reaches under a lawn in a cold winter. Below it, the soil stays above freezing, and the deeper you go, the less it changes from season to season. Below about 10 metres it hardly changes at all. The trenches are about 2 metres deep, below the frost. Shallow ground is still cooled by the winter, so this model takes it at 2 degrees in late winter. A horizontal loop needs a lot of yard. Digging and loop work need a qualified installer; check what your province requires.",
    },
    focus: ["frost", "ground_loop", "loop_flow"],
    accents: { frost: "cobalt", ground_loop: "orange", loop_flow: "cobalt" },
    reveal: CLOSED(ALL_PARTS),
    camera: cam("ground"),
    callouts: [
      { target: "frost", label: "Frost depth", place: "top" },
      { target: "ground_loop", label: "Ground loop", place: "left" },
    ],
    tryOut: null,
  },
  {
    step: 2,
    tab: "Loop",
    title: "Pumps push the loop water out to the ground and back",
    narration:
      "Two main pipes, called headers, pass through the foundation wall in sleeves. Sealant fills each sleeve at both wall faces, so water and soil gas stay out, as long as the sealant stays whole. The flow centre on the wall holds two circulator pumps. In this model they move 30 litres a minute at a 10 kW load. The loop water leaves the heat pump at -5.7 degrees, warms in the ground and comes back at -2.3 degrees. That is colder than the design limit you will meet in the last step. The dial thermometer shows the water coming back.",
    narrationByVariant: {
      horizontal:
        "Two main pipes, called headers, pass through the foundation wall in sleeves. Sealant fills each sleeve at both wall faces, so water and soil gas stay out, as long as the sealant stays whole. The flow centre on the wall holds two circulator pumps. In this model they move 30 litres a minute at a 10 kW load. The loop water leaves the heat pump at -6.9 degrees, warms in the ground and comes back at -3.5 degrees. That is colder than the design limit you will meet in the last step. The dial thermometer shows the water coming back.",
    },
    focus: ["flow_centre", "sleeves", "headers", "loop_piping", "thermometer", "loop_flow_house", "loop_flow_near"],
    accents: { flow_centre: "orange", sleeves: "teal", headers: "cobalt", loop_piping: "cobalt", thermometer: "teal", loop_flow_house: "cobalt", loop_flow_near: "cobalt" },
    reveal: CLOSED([...NEAR, ...BASEMENT, "front_panel"]),
    camera: cam("loop"),
    callouts: [
      { target: "flow_centre", label: "Flow centre", place: "top" },
      { target: "sleeves", label: "Wall sleeve", place: "bottom" },
    ],
    tryOut: null,
  },
  {
    step: 3,
    tab: "Inside",
    title: "Inside, the refrigerant takes the heat from the loop water",
    narration:
      "The front panel is drawn off. Loop water flows through the inner copper pipe of the coaxial heat exchanger, a pipe inside a pipe. When heating, refrigerant, a fluid that boils at a low temperature, flows the other way in the space between that pipe and the outer steel pipe. In this model it boils at -7.3 degrees, colder than the water, so heat moves into it. The compressor, a sealed pump, squeezes the gas so it gets hot. The reversing valve above it sends the hot gas to the air coil. Refrigerant work belongs to a licensed refrigeration technician.",
    narrationByVariant: {
      horizontal:
        "The front panel is drawn off. Loop water flows through the inner copper pipe of the coaxial heat exchanger, a pipe inside a pipe. When heating, refrigerant, a fluid that boils at a low temperature, flows the other way in the space between that pipe and the outer steel pipe. In this model it boils at -8.5 degrees, colder than the water, so heat moves into it. The compressor, a sealed pump, squeezes the gas so it gets hot. The reversing valve above it sends the hot gas to the air coil. Refrigerant work belongs to a licensed refrigeration technician.",
    },
    focus: ["coax", "compressor", "reversing_valve", "ref_lines", "refrigerant", "loop_flow_house", "coax_flow"],
    accents: { coax: "orange", compressor: "ember", reversing_valve: "orange", ref_lines: "orange", refrigerant: "ember", loop_flow_house: "cobalt", coax_flow: "cobalt" },
    reveal: [...without(BASEMENT, "framing", "supply_duct", "return_duct", "air_flow"), "backfill"],
    camera: cam("inside"),
    callouts: [
      { target: "coax", label: "Coaxial exchanger", place: "bottom" },
      { target: "compressor", label: "Compressor", place: "right" },
    ],
    tryOut: null,
  },
  {
    step: 4,
    tab: "Ducts",
    title: "The hot refrigerant warms the house air",
    narration:
      "House air comes down from a floor grille and through the filter. It passes the air coil, where the hot refrigerant gives up its heat and turns back to a liquid. The blower pushes the warm air up the plenum, the box on top, and along the supply duct to a floor register. The liquid squeezes through the expansion valve, drops in pressure and turns cold, ready for more heat from the loop. In this model the heat pump gives the air 10 kW for 3.29 kW of electricity. That is a COP, heat out divided by electricity in, of 3.04. Real units often do a little better.",
    narrationByVariant: {
      horizontal:
        "House air comes down from a floor grille and through the filter. It passes the air coil, where the hot refrigerant gives up its heat and turns back to a liquid. The blower pushes the warm air up the plenum, the box on top, and along the supply duct to a floor register. The liquid squeezes through the expansion valve, drops in pressure and turns cold, ready for more heat from the loop. In this model the heat pump gives the air 10 kW for 3.37 kW of electricity. That is a COP, heat out divided by electricity in, of 2.97. Real units often do a little better.",
    },
    focus: ["air_coil", "blower", "expansion_valve", "air_flow", "refrigerant"],
    accents: { air_coil: "ember", blower: "orange", expansion_valve: "orange", air_flow: "ember", refrigerant: "ember" },
    reveal: [...BASEMENT, "backfill"],
    camera: cam("ducts"),
    callouts: [
      { target: "air_coil", label: "Air coil", place: "left" },
      { target: "expansion_valve", label: "Expansion valve", place: "right" },
    ],
    tryOut: null,
  },
  {
    step: 5,
    tab: "Loop length",
    title: "A longer loop brings the water back warmer",
    narration:
      "The ground hands heat to the loop slowly. This model takes 4 watts for each metre of borehole and each degree the water runs colder than the ground. This loop has 180 metres of borehole. To take 6.71 kW from the ground, the water must come back at -2.3 degrees, 9.3 degrees below the ground. A shorter loop must run colder to take the same heat. Then the heat pump works harder and the COP falls. Over many winters, a loop that is too short also cools the ground around it.",
    narrationByVariant: {
      horizontal:
        "The ground hands heat to the loop slowly. This model takes 3 watts for each metre of trench and each degree the water runs colder than the ground. These trenches add up to 400 metres. To take 6.63 kW from the ground, the water must come back at -3.5 degrees, 5.5 degrees below the ground. A shorter loop must run colder to take the same heat. Then the heat pump works harder and the COP falls. Over many winters, a loop that is too short also cools the ground around it.",
    },
    focus: ["ground_loop", "loop_flow", "thermometer", ...LOOP_PATH],
    accents: { ground_loop: "cobalt", loop_flow: "cobalt", thermometer: "orange", ...LOOP_ACCENTS },
    reveal: without(OPEN, "frost"),
    camera: cam("length"),
    callouts: [
      { target: "ground_loop", label: "Ground loop", place: "left" },
      { target: "thermometer", label: "Loop thermometer", place: "left" },
    ],
    tryOut: null,
  },
  {
    step: 6,
    tab: "Problems",
    title: "What you may notice when something goes wrong",
    narration:
      "In this model the heat pump is big enough to carry the whole load. On the coldest days the house needs more heat. At 14 kW the water comes back at -5.6 degrees, the COP falls to 2.86 and the electricity rises to 4.90 kW. On a loop that is too short, the heat pump may stop on low temperature and leave the backup heat to carry the house. Air in the loop or low pressure can make the pumps gurgle or whine. A dirty filter cuts the airflow, so rooms heat slowly. Change the filter on schedule and call a qualified technician for the rest.",
    narrationByVariant: {
      horizontal:
        "In this model the heat pump is big enough to carry the whole load. On the coldest days the house needs more heat. At 14 kW the water comes back at -5.6 degrees, the COP falls to 2.86 and the electricity rises to 4.89 kW. On a loop that is too short, the heat pump may stop on low temperature and leave the backup heat to carry the house. Air in the loop or low pressure can make the pumps gurgle or whine. A dirty filter cuts the airflow, so rooms heat slowly. Change the filter on schedule and call a qualified technician for the rest.",
    },
    sim: { heatLoadKW: 14 },
    focus: ["filter", "backup_heat", "flow_centre", "thermometer"],
    accents: { filter: "teal", backup_heat: "gold", flow_centre: "orange", thermometer: "teal" },
    reveal: [...BASEMENT, "backfill"],
    camera: cam("problems"),
    callouts: [
      { target: "filter", label: "Air filter", place: "right" },
      { target: "backup_heat", label: "Backup heat", place: "top" },
    ],
    tryOut: null,
  },
  {
    step: 7,
    tab: "Try it",
    title: "Find the shortest loop that does the job",
    narration:
      "A designer keeps the loop water coming back at or above a limit, here -1.0 °C, so the heat pump runs well and the ground does not freeze hard around the pipe. Each extra metre of loop means more drilling or digging, so the shortest loop that meets the limit is the goal. Open Tune and find it at a 10 kW load. Before you dig anywhere in a yard with a loop, find out where the pipes run.",
    narrationByVariant: {
      horizontal:
        "A designer keeps the loop water coming back at or above a limit, here -1.0 °C, so the heat pump runs well and the ground does not freeze hard around the pipe. Each extra metre of trench means more digging and more yard, so the shortest loop that meets the limit is the goal. Open Tune and find it at a 10 kW load. Before you dig anywhere in a yard with a loop, find out where the pipes run.",
    },
    focus: ["ground_loop", "loop_flow", "thermometer", ...LOOP_PATH],
    accents: { ground_loop: "cobalt", loop_flow: "cobalt", thermometer: "orange", ...LOOP_ACCENTS },
    reveal: without(OPEN, "frost"),
    camera: cam("tryit"),
    callouts: [
      { target: "ground_loop", label: "Ground loop", place: "left" },
      { target: "thermometer", label: "Loop thermometer", place: "left" },
    ],
    tryOut: {
      prompt: "Keep Heat load at 10 kW. In Tune, find the shortest Loop length that keeps the water coming back at -1.0 °C or warmer.",
      checkSrc: "(sim) => sim.heatLoadKW === 10 && sim.atShortest === true",
      successText: "In this model, at a 10 kW load, this is the shortest loop that keeps the water coming back at -1.0 °C or warmer. One step shorter on the Loop length slider, the water comes back below -1.0 °C. Real loops, sized by a designer, often come out shorter.",
    },
  },
];

await buildLesson({
  here: HERE,
  id: "geothermal",
  title: "How a Ground-Source Heat Pump Heats a House",
  about: "Ground loop heat pump · section cutaway",
  description: "An interactive 3D lesson on how a ground-source heat pump takes heat from a buried loop of pipe and heats a house with warm air, and why loop length matters, step by step.",
  home: { href: "../model.html#heating--geothermal", label: "Heating" },
  variants: [
    { name: "vertical", label: "Vertical bores", defaults: { heatLoadKW: 10, loopM: 180 } },
    { name: "horizontal", label: "Horizontal loop", defaults: { heatLoadKW: 10, loopM: 400 } },
  ],
  controls: [
    { id: "heatLoadKW", label: "Heat load", min: 4, max: 14, step: 0.5, unit: "kW" },
    { id: "loopM", label: "Loop length", min: 100, max: 800, step: 10, unit: "m" },
  ],
  telemetry: [
    { id: "ewtC", label: "Water back", formatSrc: "(s) => s.stopped ? `stopped, loop too cold` : `${s.ewtC.toFixed(1)} °C · limit ${s.limitC.toFixed(1)} °C`" },
    { id: "cop", label: "COP", formatSrc: "(s) => s.stopped ? `${s.cop.toFixed(2)} · backup heat only` : s.cop.toFixed(2)" },
    { id: "elecKW", label: "Electricity", formatSrc: "(s) => `${s.elecKW.toFixed(2)} kW`" },
  ],
  steps: STEPS,
});
