#!/usr/bin/env node
// Builds the "mini-split" lesson page into hause/public/lessons/.
//
//   node build.mjs [--out <page.html>] [--no-voice]
//
import { dirname } from "node:path";
import { fileURLToPath } from "node:url";
import { buildLesson } from "../_shared/build-lesson.mjs";

const HERE = dirname(fileURLToPath(import.meta.url));

const LOW = ["yard", "floor", "wall", "stand", "disconnect", "cabinet", "front_panel", "top_panel", "outdoor_coil", "outdoor_fan", "compressor", "reversing_valve", "expansion_valve", "inverter", "unit_piping", "service_valves", "line_set", "cover", "cover_lid", "drain_hose", "ref_outdoor", "ref_line", "outdoor_air", "condensate_flow"];
const HIGH = ["house", "wall_top", "line_set_up", "cover_up", "cover_lid_up", "head", "head_panel", "filters", "indoor_coil", "crossflow_fan", "drain_pan", "vane", "ref_indoor", "room_air"];
const ALL = [...LOW, ...HIGH];
const without = (list, ...drop) => list.filter((p) => !drop.includes(p));
const OPEN_UNIT = without(ALL, "front_panel", "top_panel");
// the same zoom as each camera preset in scene.mjs (a step's zoom replaces the preset's)
const ZOOM = { hero: 0.45, outdoor: 0.95, lineset: 1.02, head: 1.1, inverter: 1.07, problems: 0.97, cooling: 0.45, tryit: 0.45 };
const cam = (preset) => ({ preset, zoom: ZOOM[preset] });

const STEPS = [
  {
    step: 0,
    tab: "Overview",
    title: "A mini-split moves heat through the wall, with no ducts",
    narration:
      "A ductless mini-split is a heat pump in two parts. An outdoor unit sits on a stand above the snow. An indoor head hangs high on the wall of one room. Two copper refrigerant lines, a power and control cable and a drain hose join them through one small hole in the wall. In winter the loop gathers heat from the cold outdoor air and moves it into the room. This section cuts through the yard, the outside wall and the room. Parts are drawn close to real size, and some covers are drawn off to show the inside.",
    narrationByVariant: {
      cool: "A ductless mini-split is a heat pump in two parts. An outdoor unit sits on a stand above the ground. An indoor head hangs high on the wall of one room. Two copper refrigerant lines, a power and control cable and a drain hose join them through one small hole in the wall. In summer the same loop runs the other way and moves heat out of the room to the outdoor air. This section cuts through the yard, the outside wall and the room. Parts are drawn close to real size, and some covers are drawn off to show the inside.",
    },
    focus: null,
    reveal: ALL,
    camera: cam("hero"),
    callouts: [
      { target: "cabinet", label: "Outdoor unit", place: "left" },
      { target: "head", label: "Indoor head", place: "right" },
    ],
    tryOut: null,
  },
  {
    step: 1,
    tab: "Outdoor coil",
    title: "The outdoor coil gathers heat from cold air",
    narration:
      "The front and top panels are drawn off. Liquid refrigerant squeezes through the expansion valve, a motor-driven needle valve. Its pressure drops, so it boils colder than the outdoor air. In this model, on a minus 12 degree day, it boils at about minus 18 degrees in the coil. The propeller fan pulls outdoor air through the thin fins on the back and side, and the air leaves even colder. Of the 3.96 kW delivered to the room, 2.22 kW comes from that outdoor air.",
    narrationByVariant: {
      cool: "The front and top panels are drawn off. In cooling, the outdoor coil is the hot side. Hot gas from the compressor flows through the coil and the propeller fan blows outdoor air through the thin fins. In this model, on a 30 degree day, the refrigerant in the coil sits at about 42 degrees, hotter than the air, so the air carries the heat away. The gas cools into a liquid, then squeezes through the expansion valve on its way to the head. The coil gives off 1.70 kW, the 1.32 kW taken from the room plus the electricity that ran the compressor.",
    },
    focus: ["outdoor_coil", "outdoor_fan", "expansion_valve", "outdoor_air", "ref_outdoor"],
    accents: { outdoor_coil: "cobalt", outdoor_fan: "orange", expansion_valve: "orange", outdoor_air: "cobalt", ref_outdoor: "cobalt" },
    reveal: without(LOW, "front_panel", "top_panel"),
    camera: cam("outdoor"),
    callouts: [
      { target: "outdoor_coil", label: "Outdoor coil", place: "left" },
      { target: "outdoor_fan", label: "Fan", place: "left" },
    ],
    tryOut: null,
  },
  {
    step: 2,
    tab: "Line set",
    title: "The compressor squeezes the gas and the lines carry it indoors",
    narration:
      "The compressor, a sealed pump, squeezes the cool gas so it gets hot. In heating, the hot gas leaves through the reversing valve and the larger service valve and climbs the wall in the larger line. Both lines wear black foam and are joined to the unit with flare nuts. The plastic cover that protects them is drawn off here. Liquid comes back in the smaller line. Refrigerant work belongs to a licensed refrigeration technician.",
    narrationByVariant: {
      cool: "The compressor, a sealed pump, squeezes the cool gas so it gets hot. In cooling, the reversing valve sends that hot gas to the outdoor coil, and the larger line brings cool gas back from the head. Both lines wear black foam and are joined to the unit with flare nuts. The plastic cover that protects them is drawn off here. A cold mix of liquid and vapour travels to the head in the smaller line. Refrigerant work belongs to a licensed refrigeration technician.",
    },
    focus: ["compressor", "service_valves", "line_set", "ref_line", "unit_piping", "ref_outdoor"],
    accents: { compressor: "ember", service_valves: "orange", line_set: "orange", ref_line: "ember", unit_piping: "orange", ref_outdoor: "ember" },
    reveal: without(LOW, "front_panel", "top_panel", "cover", "cover_lid"),
    camera: cam("lineset"),
    callouts: [
      { target: "compressor", label: "Compressor", place: "left" },
      { target: "line_set", label: "Line set", place: "right" },
    ],
    tryOut: null,
  },
  {
    step: 3,
    tab: "Indoor head",
    title: "Inside the head, a fan pushes room air across the coil",
    narration:
      "The head's front panel is drawn off. Room air is pulled in through the top grille and the filter screens, then across the curved, finned coil. In heating the coil is hot, about 45 degrees inside the tubes in this model. The long crossflow fan, like a paddle wheel, pushes the warm air out the bottom. The motorised vane aims it down toward the floor, since warm air rises. A drain pan under the coil catches water in summer. The lines leave the back of the head through a sleeved hole about 75 mm wide that slopes down to the outside.",
    narrationByVariant: {
      cool: "The head's front panel is drawn off. Room air is pulled in through the top grille and the filter screens, then across the curved, finned coil. In cooling the coil is cold, about 6 degrees inside the tubes in this model. The long crossflow fan, like a paddle wheel, pushes the cool air out the bottom. The motorised vane points it out level across the ceiling, since cool air sinks. Water from the air drips off the coil into the drain pan. The lines and the drain hose leave through a sleeved hole about 75 mm wide that slopes down to the outside.",
    },
    focus: ["indoor_coil", "crossflow_fan", "filters", "vane", "drain_pan", "ref_indoor", "room_air"],
    accents: { indoor_coil: "ember", crossflow_fan: "orange", filters: "teal", vane: "orange", drain_pan: "teal", ref_indoor: "ember", room_air: "ember" },
    reveal: without(HIGH, "head_panel"),
    camera: cam("head"),
    callouts: [
      { target: "indoor_coil", label: "Indoor coil", place: "top" },
      { target: "crossflow_fan", label: "Crossflow fan", place: "bottom" },
    ],
    tryOut: null,
  },
  {
    step: 4,
    tab: "Speed",
    title: "The inverter speeds the compressor up and down",
    narration:
      "The inverter board changes the compressor speed to match what the room needs, instead of switching on and off. In this model the zone loses 120 watts for each degree between 21 degrees inside and the outdoor air. At minus 12 that is 3.96 kW, so the compressor runs at about 79 per cent of its 5.0 kW top output. The electricity readout is 1.74 kW, so each kW of electricity delivers 2.27 kW of heat. That ratio is the COP readout, short for coefficient of performance. The slowest speed still gives 1.0 kW.",
    narrationByVariant: {
      cool: "The inverter board changes the compressor speed to match what the room needs, instead of switching on and off. In this model the room gains 120 watts for each degree the outdoor air is above 24 degrees, plus 0.6 kW from sun, people and appliances. On a 30 degree day that is 1.32 kW, so the compressor runs at only about 26 per cent of its 5.0 kW top output. Each kW of electricity moves 3.49 kW of heat out. That ratio is the COP readout, short for coefficient of performance. The slowest speed still moves 1.0 kW.",
    },
    focus: ["inverter", "compressor", "unit_piping", "ref_outdoor", "ref_line", "outdoor_air"],
    accents: { inverter: "orange", compressor: "ember", unit_piping: "orange", ref_outdoor: "ember", ref_line: "ember", outdoor_air: "cobalt" },
    reveal: without(LOW, "front_panel", "top_panel"),
    camera: cam("inverter"),
    callouts: [
      { target: "inverter", label: "Inverter board", place: "left" },
      { target: "compressor", label: "Compressor", place: "left" },
    ],
    tryOut: null,
  },
  {
    step: 5,
    tab: "Problems",
    title: "What you may notice when something goes wrong",
    narration:
      "On cold days the outdoor coil runs below freezing, so frost builds on its fins. Every so often the unit runs a defrost, reversing for a few minutes to warm the coil, and the head stops blowing. Meltwater and a little steam are normal. Keep snow and ice clear of the unit and never chip ice off the coil, since the fins and tubes puncture easily. A dirty filter cuts the airflow and the heat. If the drain hose freezes or clogs, water from cooling, drying or a defrost can back up and drip down the wall inside. In this model, below minus 15 degrees the unit loses output.",
    narrationByVariant: {
      cool: "In summer, a dirty filter or dirty indoor coil slows the air and cuts cooling. If the drain hose is clogged, kinked or sloped the wrong way, water can drip from the head and run down the wall inside. Leaves, grass or plants against the outdoor coil make the unit work harder on hot days. A unit that runs but barely cools may have a leak. Refrigerant work belongs to a licensed refrigeration technician, and refrigerant must never be let out into the air.",
    },
    focus: ["outdoor_coil", "frost", "drain_hose", "condensate_flow", "outdoor_air", "ref_outdoor"],
    accents: { outdoor_coil: "cobalt", frost: "cobalt", drain_hose: "teal", condensate_flow: "teal", outdoor_air: "cobalt", ref_outdoor: "cobalt" },
    reveal: [...without(LOW, "front_panel", "top_panel"), "frost"],
    camera: cam("problems"),
    callouts: [
      { target: "outdoor_coil", label: "Outdoor coil", place: "left" },
      { target: "drain_hose", label: "Drain hose", place: "left" },
    ],
    tryOut: null,
  },
  {
    step: 6,
    tab: "Cooling",
    variant: "cool",
    title: "In summer the loop runs backward and dries the air",
    narration:
      "In summer the reversing valve, a sliding valve beside the compressor, flips the loop. Pick Cooling to watch the flows change direction. The head coil turns cold and the outdoor coil turns hot. The cold coil also pulls water out of the room air, which drips into the drain pan and runs out the hose through the same hole in the wall.",
    narrationByVariant: {
      cool: "In summer the reversing valve, a sliding valve beside the compressor, flips the loop. Hot gas now goes to the outdoor coil, and the head coil turns cold, about 6 degrees in this model. Room air that touches it is cooled below its dew point, so water forms on the fins. It drips into the drain pan and runs out the hose through the same hole, outdoors. In this model a quarter of the cooling dries the air, about 0.5 litres an hour here. Each kW of electricity moves 3.49 kW of heat out.",
    },
    focus: ["reversing_valve", "indoor_coil", "drain_pan", "drain_hose", "condensate_flow", "ref_line", "ref_indoor", "ref_outdoor", "room_air", "outdoor_air"],
    accents: { reversing_valve: "orange", indoor_coil: "cobalt", drain_pan: "teal", drain_hose: "teal", condensate_flow: "teal", ref_line: "cobalt", ref_indoor: "cobalt", ref_outdoor: "ember", room_air: "cobalt", outdoor_air: "ember" },
    reveal: OPEN_UNIT,
    camera: cam("cooling"),
    callouts: [
      { target: "reversing_valve", label: "Reversing valve", place: "left" },
      { target: "drain_pan", label: "Drain pan", place: "bottom" },
    ],
    tryOut: null,
  },
  {
    step: 7,
    tab: "Try it",
    variant: "heat",
    title: "Find the mildest day it still runs steadily",
    narration:
      "On a mild day the room needs only a little heat. In this model, when it needs less than 1.0 kW, the slowest compressor speed, the unit must stop and start, which wears it and feels uneven. Open Tune and find the warmest outdoor temperature where the head still runs steadily. A zone that loses less heat reaches that point on a colder day.",
    narrationByVariant: {
      cool: "On a mild summer day the room needs only a little cooling. In this model, when it needs less than 1.0 kW, the slowest compressor speed, the unit must stop and start, which wears it and dries the air less. Open Tune and find the coolest outdoor temperature where the head still runs steadily.",
    },
    focus: ["compressor", "inverter", "indoor_coil", "room_air", "ref_outdoor", "ref_line", "ref_indoor", "outdoor_air"],
    accents: { compressor: "ember", inverter: "orange", indoor_coil: "ember", room_air: "ember", ref_outdoor: "cobalt", ref_line: "ember", ref_indoor: "ember", outdoor_air: "cobalt" },
    reveal: OPEN_UNIT,
    camera: cam("tryit"),
    callouts: [
      { target: "compressor", label: "Compressor", place: "left" },
      { target: "head", label: "Indoor head", place: "right" },
    ],
    tryOut: {
      prompt: "In Tune, set Outdoors to the mildest temperature where the head still runs steadily. One degree milder, it would have to stop and start.",
      checkSrc: "(sim) => sim.atSteadyEdge === true",
      successText: "In this model the zone needs at least 1.0 kW at this outdoor temperature, so the head runs steadily. One degree milder, it needs less than 1.0 kW and must stop and start.",
    },
  },
];

await buildLesson({
  here: HERE,
  id: "mini-split",
  title: "How a Ductless Mini-Split Works",
  about: "Ductless mini-split heat pump · wall section",
  description: "An interactive 3D lesson on how a ductless mini-split heat pump moves heat through the wall to heat and cool one room, how it changes speed, and what to watch for, step by step.",
  home: { href: "../model.html#heating--mini-split", label: "Heating" },
  variants: [
    { name: "heat", label: "Heating", defaults: { outdoorC: -12, uaWK: 120 } },
    { name: "cool", label: "Cooling", defaults: { outdoorC: 30, uaWK: 120 } },
  ],
  controls: [
    { id: "outdoorC", label: "Outdoors", min: -30, max: 40, step: 1, unit: "°C" },
    { id: "uaWK", label: "Heat loss or gain", min: 60, max: 200, step: 10, unit: "W/°C" },
  ],
  telemetry: [
    {
      id: "heatKW",
      label: "Heat moved",
      formatSrc: "(s) => s.mode === 'off' ? '0 kW · not needed' : s.cycling ? `${s.heatKW.toFixed(2)} kW · stop and start` : s.short ? `${s.heatKW.toFixed(2)} kW · short ${s.shortKW.toFixed(2)}` : `${s.heatKW.toFixed(2)} kW`",
    },
    { id: "cop", label: "COP", formatSrc: "(s) => s.running ? s.cop.toFixed(2) : 'off'" },
    { id: "elecKW", label: "Electricity", formatSrc: "(s) => `${s.elecKW.toFixed(2)} kW`" },
  ],
  steps: STEPS,
});
