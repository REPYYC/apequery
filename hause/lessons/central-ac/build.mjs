#!/usr/bin/env node
// Builds the "central-ac" lesson page into hause/public/lessons/.
//
//   node build.mjs [--out <page.html>] [--no-voice]
//
import { dirname } from "node:path";
import { fileURLToPath } from "node:url";
import { buildLesson } from "../_shared/build-lesson.mjs";

const HERE = dirname(fileURLToPath(import.meta.url));

// Close-ups show only the slice of the drawing they are about, so nothing off screen sits under the page's panels.
const OUTDOOR = ["yard", "wall_top", "rim", "house_wall", "cabinet", "condenser_coil", "service_panel", "cabinet_top", "fan", "compressor", "service_valves", "disconnect", "line_out", "ref_line_out", "ref_outdoor", "outdoor_air"];
const INDOOR = ["foundation", "wall_top", "rim", "framing", "furnace", "blower", "coil_case", "indoor_coil", "drain_pan", "expansion_device", "condensate_line", "supply_duct", "return_duct", "filter", "line_set", "ref_line", "ref_indoor", "house_air", "condensate_flow"];
const ALL_PARTS = [...new Set(["ground", ...OUTDOOR, ...INDOOR, "house", "thermostat"])];
const without = (list, ...drop) => list.filter((p) => !drop.includes(p));
// the same zoom as each camera preset in scene.mjs (a step's zoom replaces the preset's)
const ZOOM = { hero: 0.57, indoor: 0.8, compressor: 1.05, outdoor: 1.05, drain: 0.8, airflow: 0.8, problems: 0.8, tryit: 0.8 };
const cam = (preset) => ({ preset, zoom: ZOOM[preset] });

const STEPS = [
  {
    step: 0,
    tab: "Overview",
    title: "An air conditioner moves heat from inside the house to outdoors",
    narration:
      "A central air conditioner does not make cold. A cold coil indoors picks up heat from the house air. A sealed copper loop carries the heat outdoors, where a hot coil gives it to the outdoor air. The need readout is the heat the house picks up, which the system must remove to keep up. This section cuts through the side yard, the outside wall and the basement. Heights and the distance between the units are squeezed to fit.",
    narrationByVariant: {
      low: "A central air conditioner does not make cold. A cold coil indoors picks up heat from the house air. A sealed copper loop carries the heat outdoors, where a hot coil gives it to the outdoor air. Here the loop has slowly leaked and is low on refrigerant, the fluid that carries the heat. The need readout is the heat the house picks up, which the system must remove to keep up. This section cuts through the side yard, the outside wall and the basement. Heights and the distance between the units are squeezed to fit.",
    },
    focus: null,
    reveal: ALL_PARTS,
    camera: cam("hero"),
    callouts: [
      { target: "cabinet", label: "Outdoor unit", place: "left" },
      { target: "coil_case", label: "Indoor coil", place: "left" },
    ],
    tryOut: null,
  },
  {
    step: 1,
    tab: "Indoor coil",
    title: "The cold coil takes heat out of the house air",
    narration:
      "The furnace blower pushes house air up through the A-shaped indoor coil. The furnace and the coil case are drawn with their fronts off. Liquid refrigerant arrives in the small copper line and squeezes through the expansion device, a narrow valve or opening. Its pressure drops, so it boils at a low temperature and soaks up heat from the air. In this model, on a 30 degree day, the air leaves the coil at 12.8 degrees instead of 24, and the coil moves 11.0 kW of heat.",
    narrationByVariant: {
      low: "The furnace blower pushes house air up through the A-shaped indoor coil. The furnace and the coil case are drawn with their fronts off. Liquid refrigerant arrives in the small copper line and squeezes through the expansion device, a narrow valve or opening. Its pressure drops, so it boils at a low temperature and soaks up heat from the air. Low on refrigerant, the model cools the air only to 14.5 degrees instead of 24, and the coil moves 9.4 kW of heat.",
    },
    focus: ["indoor_coil", "expansion_device", "ref_indoor", "house_air", "line_set", "ref_line"],
    accents: { indoor_coil: "cobalt", expansion_device: "orange", ref_indoor: "cobalt", house_air: "cobalt", line_set: "orange", ref_line: "orange" },
    reveal: INDOOR,
    camera: cam("indoor"),
    callouts: [
      { target: "indoor_coil", label: "Indoor coil", place: "right" },
      { target: "expansion_device", label: "Expansion device", place: "left" },
    ],
    tryOut: null,
  },
  {
    step: 2,
    tab: "Compressor",
    title: "The compressor squeezes the gas so it gets hot",
    narration:
      "The cool gas from the indoor coil travels back outdoors in the larger line, the one wrapped in dark foam. Both lines join the outdoor unit at service valves. Inside, the compressor, a sealed pump, squeezes the gas. Squeezing a gas makes it hot, so it leaves much hotter than the outdoor air. The front panel is drawn off. Refrigerant work belongs to a licensed refrigeration technician.",
    narrationByVariant: {
      low: "The cool gas from the indoor coil travels back outdoors in the larger line, the one wrapped in dark foam. Both lines join the outdoor unit at service valves. Inside, the compressor, a sealed pump, squeezes the gas and makes it hot. Low on refrigerant, there is less gas to pump, so each minute the loop carries less heat. The front panel is drawn off. Refrigerant work belongs to a licensed refrigeration technician.",
    },
    focus: ["compressor", "service_valves", "line_out", "ref_line_out", "ref_outdoor"],
    accents: { compressor: "ember", service_valves: "orange", line_out: "orange", ref_line_out: "orange", ref_outdoor: "ember" },
    reveal: without(OUTDOOR, "service_panel"),
    camera: cam("compressor"),
    callouts: [
      { target: "compressor", label: "Compressor", place: "bottom" },
      { target: "service_valves", label: "Service valves", place: "bottom" },
    ],
    tryOut: null,
  },
  {
    step: 3,
    tab: "Outdoor coil",
    title: "The outdoor coil gives the heat to the outdoor air",
    narration:
      "The front panel is drawn off. On most units the fan and its motor hang from the top grille. The hot gas runs through copper or aluminium tubes in the coil, which wraps three sides of the unit. The fan pulls outdoor air in through the thin fins and blows it out the top, warmer. As the gas cools it turns back into a liquid, which returns to the house in the small bare line. On a hotter day the coil has a harder time giving up heat, so the system cools less.",
    focus: ["condenser_coil", "fan", "outdoor_air", "ref_outdoor"],
    accents: { condenser_coil: "ember", fan: "orange", outdoor_air: "ember", ref_outdoor: "ember" },
    reveal: without(OUTDOOR, "service_panel"),
    camera: cam("outdoor"),
    callouts: [
      { target: "condenser_coil", label: "Outdoor coil", place: "left" },
      { target: "fan", label: "Fan", place: "left" },
    ],
    tryOut: null,
  },
  {
    step: 4,
    tab: "Drying",
    title: "The cold coil also pulls water out of the air",
    narration:
      "The running coil is usually colder than the dew point of the house air, the temperature where water vapour turns to liquid. Water forms on the fins, like on a cold glass, drips into the drain pan and flows out the condensate line to the floor drain. The U-shaped bend is a trap. It holds a little water so air cannot blow through the line while the blower runs. In this model about 30 per cent of the cooling goes to drying the air. At this setting that is about 4.9 litres for each hour it runs. In Calgary's dry summer air, a real coil usually makes less.",
    narrationByVariant: {
      low: "The running coil is usually colder than the dew point of the house air, the temperature where water vapour turns to liquid. Water forms on the fins, like on a cold glass, drips into the drain pan and flows out the condensate line to the floor drain. The U-shaped bend is a trap. It holds a little water so air cannot blow through the line while the blower runs. In this model about 30 per cent of the cooling goes to drying the air. Low on refrigerant, that is about 4.1 litres for each hour it runs. In Calgary's dry summer air, a real coil usually makes less.",
    },
    focus: ["drain_pan", "condensate_line", "condensate_flow"],
    accents: { drain_pan: "teal", condensate_line: "teal", condensate_flow: "teal" },
    reveal: INDOOR,
    camera: cam("drain"),
    callouts: [
      { target: "drain_pan", label: "Drain pan", place: "right" },
      { target: "condensate_line", label: "Trap", place: "left" },
    ],
    tryOut: null,
  },
  {
    step: 5,
    tab: "Airflow",
    title: "The coil needs plenty of air moving over it",
    narration:
      "Return air comes down from a floor grille, through the filter and into the blower. The blower pushes it up through the coil and along the supply trunk to the rooms. A common rule is about 190 litres a second for each 3.5 kW the unit is rated for. This unit is rated 10.5 kW on a 35 degree day, so about 570 litres a second here. That moving air keeps the coil from getting too cold. In this model, at full airflow on a 30 degree day, the coil sits at 5.3 degrees.",
    narrationByVariant: {
      low: "Return air comes down from a floor grille, through the filter and into the blower. The blower pushes it up through the coil and along the supply trunk to the rooms. A common rule is about 190 litres a second for each 3.5 kW the unit is rated for. This unit is rated 10.5 kW on a 35 degree day, so about 570 litres a second here. That moving air keeps the coil from getting too cold. Low on refrigerant, the model's coil sits at only 2.5 degrees at full airflow on a 30 degree day, closer to freezing.",
    },
    focus: ["blower", "filter", "house_air", "indoor_coil"],
    accents: { blower: "orange", filter: "teal", house_air: "cobalt", indoor_coil: "cobalt" },
    reveal: INDOOR,
    camera: cam("airflow"),
    callouts: [
      { target: "blower", label: "Blower", place: "bottom" },
      { target: "filter", label: "Filter", place: "right" },
    ],
    tryOut: null,
  },
  {
    step: 6,
    tab: "Problems",
    title: "What you may notice when something goes wrong",
    narration:
      "A dirty filter or a blocked return slows the air. Here airflow is set to 50 per cent, and the model's coil drops below 0 degrees and starts to ice. You may see frost on the larger line and feel weak air at the registers. If that happens, turn the system off at the thermostat, let the ice melt, check the filter, and have a technician find the cause. A clogged condensate line can drip, or trip a float switch that stops the system. A dirty outdoor coil or a leak cuts cooling on hot days, and upstairs rooms stay warm.",
    narrationByVariant: {
      low: "A dirty filter or a blocked return slows the air. Here airflow is set to 50 per cent, and the model's coil drops below 0 degrees and starts to ice. You may see frost on the larger line and feel weak air at the registers. If that happens, turn the system off at the thermostat, let the ice melt, check the filter, and have a technician find the cause. A low charge usually means a leak. Refrigerant work belongs to a licensed refrigeration technician, and refrigerant must never be let out into the air.",
    },
    sim: { airflowPct: 50 },
    focus: ["indoor_coil", "line_set", "filter", "condensate_line", "condensate_flow", "ref_indoor", "house_air"],
    accents: { indoor_coil: "cobalt", line_set: "cobalt", filter: "ember", condensate_line: "teal", condensate_flow: "teal", ref_indoor: "cobalt", house_air: "cobalt" },
    reveal: INDOOR,
    camera: cam("problems"),
    callouts: [
      { target: "indoor_coil", label: "Ice on coil", place: "right" },
      { target: "filter", label: "Filter", place: "right" },
    ],
    tryOut: null,
  },
  {
    step: 7,
    tab: "Try it",
    title: "Find the lowest airflow the coil can take",
    narration:
      "Less air over the coil makes it colder. Below 0 degrees, water on the fins freezes and blocks the air even more. Open Tune and find the lowest airflow that keeps the coil at 0 degrees or warmer on a 30 degree day.",
    narrationByVariant: {
      low: "Less air over the coil makes it colder. Low on refrigerant, the coil already runs colder, so in this model it starts to ice at a higher airflow than a full charge does. Open Tune and find the lowest airflow that keeps the coil at 0 degrees or warmer on a 30 degree day.",
    },
    focus: ["indoor_coil", "ref_indoor", "house_air", "blower", "filter"],
    accents: { indoor_coil: "cobalt", ref_indoor: "cobalt", house_air: "cobalt", blower: "orange", filter: "teal" },
    reveal: INDOOR,
    camera: cam("tryit"),
    callouts: [
      { target: "indoor_coil", label: "Indoor coil", place: "right" },
      { target: "blower", label: "Blower", place: "bottom" },
    ],
    tryOut: {
      prompt: "Keep Outdoors at 30 degrees. In Tune, lower Airflow to the lowest setting where the coil stays at 0 degrees or warmer.",
      checkSrc: "(sim) => sim.outdoorC === 30 && sim.atIceEdge === true",
      successText: "In this model, at 30 degrees outdoors, the coil stays at 0 degrees or warmer at this airflow. One step lower on the Airflow slider, it drops below 0 and starts to ice.",
    },
  },
];

await buildLesson({
  here: HERE,
  id: "central-ac",
  title: "How a Central Air Conditioner Cools a House",
  about: "Split central air conditioner · section cutaway",
  description: "An interactive 3D lesson on how a split central air conditioner moves heat from the house to the outdoors, dries the air, and why airflow matters, step by step.",
  home: { href: "../model.html#cooling--central-ac", label: "Cooling" },
  variants: [
    { name: "full", label: "Full charge", defaults: { outdoorC: 30, airflowPct: 100 } },
    { name: "low", label: "Low on refrigerant", defaults: { outdoorC: 30, airflowPct: 100 } },
  ],
  controls: [
    { id: "outdoorC", label: "Outdoors", min: 25, max: 40, step: 1, unit: "°C" },
    { id: "airflowPct", label: "Airflow", min: 40, max: 110, step: 5, unit: "%" },
  ],
  telemetry: [
    { id: "coolingKW", label: "Cooling", formatSrc: "(s) => `${s.coolingKW.toFixed(1)} kW · need ${s.gainKW.toFixed(1)} kW`" },
    { id: "supplyTempC", label: "Supply air", formatSrc: "(s) => `${s.supplyTempC.toFixed(1)} °C`" },
    { id: "coilTempC", label: "Coil", formatSrc: "(s) => `${s.coilTempC.toFixed(1)} °C`" },
  ],
  steps: STEPS,
});
