#!/usr/bin/env node
// Builds the "gas-meter" lesson page into hause/public/lessons/.
//
//   node build.mjs [--out <page.html>] [--no-voice]
//
import { dirname } from "node:path";
import { fileURLToPath } from "node:url";
import { buildLesson } from "../_shared/build-lesson.mjs";

const HERE = dirname(fileURLToPath(import.meta.url));

const STREET = ["main", "service_line", "gas_street"];
const METERSET = ["riser", "service_valve", "regulator", "reg_vent", "meter_pipes", "sleeve", "meter", "meter_cover", "gas_out"];
const INSIDE = ["house_pipe", "branches", "range_connector", "shutoffs", "drip_legs", "furnace", "water_heater", "range", "gas_in"];
const BASE = [...STREET, ...METERSET, ...INSIDE];
const LAYERS = METERSET.filter((id) => !["regulator", "reg_vent", "meter_cover"].includes(id)).concat(["reg_inside", "meter_inside", "gas_inside"]);
const PROBLEMS = [...STREET, ...METERSET, "snow", "locate_flags"];

const STEPS = [
  {
    step: 0,
    tab: "Overview",
    title: "Gas comes from a main under the street to each appliance",
    narration:
      "Natural gas comes to a house in a pipe from the street. This section cuts through the side yard and the basement. A service line runs from the main to a regulator and a meter on the outside wall, and a steel pipe inside feeds the furnace and the water heater. Distances are squeezed, and the pipes are drawn about twice their size.",
    narrationByVariant: {
      one: "Natural gas comes to a house in a pipe from the street. This section cuts through the side yard and the basement. A service line runs from the main to a regulator and a meter on the outside wall, and a steel pipe inside feeds the furnace, the water heater and the range. Distances are squeezed, and the pipes are drawn about twice their size.",
    },
    focus: null,
    reveal: BASE,
    camera: { preset: "hero", zoom: 0.64 },
    callouts: [
      { target: "main", label: "Gas main", place: "right" },
      { target: "meter", label: "Gas meter", place: "bottom" },
    ],
    tryOut: null,
  },
  {
    step: 1,
    tab: "Main to house",
    title: "A buried service line brings the gas to the house",
    narration:
      "A large pipe, the main, carries gas at a few hundred kilopascals under the street, or often the boulevard or back lane. A fitting on top feeds the service line, a plastic pipe buried about 60 centimetres deep. Beside the house it turns up into the riser, a steel pipe with the utility's shutoff valve. Free locates find utility lines only, not private buried lines.",
    focus: ["main", "service_line", "riser", "service_valve", "gas_street", "gas_out", "locate_flags"],
    accents: { main: "teal", service_line: "cobalt", riser: "orange", service_valve: "ember", locate_flags: "gold" },
    reveal: BASE.concat(["locate_flags"]),
    camera: { preset: "service", zoom: 0.64 },
    callouts: [
      { target: "service_line", label: "Service line", place: "bottom" },
      { target: "service_valve", label: "Utility shutoff", place: "left" },
    ],
    tryOut: null,
  },
  {
    step: 2,
    tab: "Regulator",
    title: "The regulator lowers the pressure for the house",
    narration:
      "Appliances need gas at a low, steady pressure. The regulator lowers the street pressure to about 1.75 kilopascals, under 2 percent of normal air pressure. Inside, a spring and a diaphragm balance against the house pressure. The vent lets the diaphragm breathe. It points down, with a screen, to keep out rain, snow and insects. The utility owns the regulator and the meter.",
    focus: ["regulator", "reg_vent", "riser", "gas_out"],
    accents: { regulator: "cobalt", reg_vent: "teal", riser: "orange" },
    reveal: METERSET,
    camera: { preset: "regulator", zoom: 2.1 },
    callouts: [
      { target: "regulator", label: "Regulator", place: "top" },
      { target: "reg_vent", label: "Vent with screen", place: "left" },
    ],
    tryOut: null,
  },
  {
    step: 3,
    tab: "Inside the meter",
    title: "Inside the meter, diaphragms count the gas",
    narration:
      "Here the meter and the regulator are cut open. In the meter, gas fills a chamber behind one flexible diaphragm while the other chamber empties toward the outlet. The diaphragms swing back and forth and turn a crank, and the dials count every fill. In this model 3.65 cubic metres pass each hour at the preset, about 61 litres a minute. Above, the regulator's spring presses on its diaphragm.",
    narrationByVariant: {
      one: "Here the meter and the regulator are cut open. In the meter, gas fills a chamber behind one flexible diaphragm while the other chamber empties toward the outlet. The diaphragms swing back and forth and turn a crank, and the dials count every fill. In this model 5.48 cubic metres pass each hour at the preset, about 91 litres a minute. Above, the regulator's spring presses on its diaphragm.",
    },
    focus: ["meter_inside", "reg_inside", "gas_inside", "meter"],
    accents: { meter_inside: "cobalt", reg_inside: "cobalt", meter: "teal" },
    reveal: LAYERS,
    camera: { preset: "layers", zoom: 2.4 },
    callouts: [
      { target: "meter_inside", label: "Diaphragm", place: "left" },
      { target: "reg_inside", label: "Spring and diaphragm", place: "right" },
    ],
    tryOut: null,
  },
  {
    step: 4,
    tab: "To the appliances",
    title: "A steel pipe inside feeds each appliance",
    narration:
      "The outlet pipe enters the house through a sealed sleeve. Inside, a black steel pipe runs under the floor joists. Each branch drops to a shutoff valve for that appliance, then to a tee. The gas turns into the appliance, and dirt or scale drops into the capped drip leg below. In this older house the range is electric, so the pipe ends at the water heater.",
    narrationByVariant: {
      one: "The outlet pipe enters the house through a sealed sleeve. Inside, a black steel pipe runs under the floor joists. The furnace and water heater branches each drop to a shutoff valve, then to a tee, and dirt or scale drops into the capped drip leg below. The range branch comes up through the floor to its own shutoff valve and a flexible stainless connector, so the range can be pulled out.",
    },
    focus: ["house_pipe", "branches", "shutoffs", "drip_legs", "range_connector", "gas_in"],
    accents: { shutoffs: "orange", drip_legs: "orange", range_connector: "orange" },
    reveal: BASE,
    camera: { preset: "inside", zoom: 0.66 },
    callouts: [
      { target: "shutoffs", label: "Shutoff valve", place: "right" },
      { target: "drip_legs", label: "Drip leg", place: "right" },
    ],
    tryOut: null,
  },
  {
    step: 5,
    tab: "Pipe size",
    title: "The pipe must carry everything burning at once",
    narration:
      "Gas loses pressure rubbing along the pipe, more when more gas flows and when the run is longer. Here the furnace and water heater burn 38 kW, so in this model 3.65 cubic metres flow each hour. Over 15 metres of 3/4 inch pipe the drop is 0.093 kPa, leaving 1.657 kPa at the water heater. If the pipe is too small, the farthest appliance gets too little gas and burns poorly.",
    narrationByVariant: {
      one: "Gas loses pressure rubbing along the pipe, more when more gas flows and when the run is longer. Here the furnace, water heater and range burn 57 kW, so in this model 5.48 cubic metres flow each hour. Over 15 metres of 1 inch pipe the drop is 0.061 kPa, leaving 1.689 kPa at the range. If the pipe is too small, the farthest appliance gets too little gas and burns poorly.",
    },
    focus: ["house_pipe", "gas_in", "branches", "range_connector"],
    reveal: BASE,
    camera: { preset: "size", zoom: 0.66 },
    callouts: [
      { target: "house_pipe", label: "House pipe", place: "top" },
      { target: "furnace", label: "Furnace", place: "left" },
    ],
    tryOut: null,
  },
  {
    step: 6,
    tab: "What goes wrong",
    title: "A smell, ice, snow and a shovel are the usual troubles",
    narration:
      "Natural gas has no smell, so a rotten egg odorant is added. If you smell it, leave at once without touching switches or phones. No lighters, and don't start a car. Call the gas utility's emergency line or 911 from outside. Ice can block the vent and snow off a roof can hit the meter. Brush snow away gently with a broom. If the vent or meter is iced over, call the gas utility, and never chip at it. Dig only after a locate.",
    focus: ["snow", "reg_vent", "locate_flags", "service_line", "gas_street"],
    accents: { snow: "cobalt", reg_vent: "teal", locate_flags: "gold", service_line: "cobalt" },
    reveal: PROBLEMS,
    camera: { preset: "problems", zoom: 1.22 },
    callouts: [
      { target: "snow", label: "Snow and ice", place: "left" },
      { target: "locate_flags", label: "Locate flags", place: "top" },
    ],
    tryOut: null,
  },
  {
    step: 7,
    tab: "Try it",
    title: "How much can this main run carry?",
    narration:
      "The owner of this older house wants a gas range and a fireplace. Today the furnace and water heater burn 38 kW. Raise Gas burning in Tune to find the most this 15 metre run can carry with at least 1.625 kPa left at the far end. Sizing or changing gas piping is work for a licensed gas fitter, with a permit.",
    narrationByVariant: {
      one: "This newer house has a 1 inch run to the furnace, water heater and range, 57 kW. At 15 metres it carries more than the slider reaches. Set Run length to 20 metres, then raise Gas burning to the most that keeps 1.625 kPa at the far end. Sizing or changing gas piping is work for a licensed gas fitter, with a permit.",
    },
    variant: "three4",
    focus: ["house_pipe", "gas_in", "branches", "meter_pipes", "gas_out"],
    reveal: BASE,
    camera: { preset: "tryit", zoom: 0.66 },
    callouts: [
      { target: "house_pipe", label: "House pipe", place: "top" },
      { target: "meter_pipes", label: "Outlet, 1.75 kPa", place: "top" },
    ],
    tryOut: {
      prompt: "In Tune, raise Gas burning to the most input that still leaves at least 1.625 kPa at the farthest appliance.",
      checkSrc: "(sim) => sim.farOk === true && sim.oneMoreTooMuch === true",
      successText: "In this model that is the most this run can carry. One more kilowatt would leave less than 1.625 kPa at the farthest appliance.",
    },
  },
];

await buildLesson({
  here: HERE,
  id: "gas-meter",
  title: "How a Gas Meter and House Gas Piping Work",
  about: "Service line, regulator, meter, house pipe",
  description: "An interactive 3D lesson on how natural gas gets from the street main through the regulator and meter to each appliance, and why the house pipe must be big enough.",
  home: { href: "../model.html#gas--gas", label: "Natural gas" },
  variants: [
    { name: "three4", label: "3/4 inch main run", defaults: { inputKW: 38, runM: 15 } },
    { name: "one", label: "1 inch main run", defaults: { inputKW: 57, runM: 15 } },
  ],
  controls: [
    { id: "inputKW", label: "Gas burning", min: 10, max: 80, step: 1, unit: "kW" },
    { id: "runM", label: "Run length", min: 3, max: 40, step: 1, unit: "m" },
  ],
  telemetry: [
    { id: "flowM3h", label: "Gas flow", formatSrc: "(s) => `${s.flowM3h} m³/h`" },
    { id: "farKPa", label: "At farthest", formatSrc: "(s) => (s.farOk ? `${s.farKPa} kPa` : `${s.farKPa} kPa · too low`)" },
    { id: "dropKPa", label: "Pipe drop", formatSrc: "(s) => `${s.dropKPa} kPa`" },
  ],
  steps: STEPS,
});
