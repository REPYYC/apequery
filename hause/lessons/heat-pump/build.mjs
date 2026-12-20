#!/usr/bin/env node
// Builds the "heat-pump" lesson page into hause/public/lessons/.
//
//   node build.mjs [--out <page.html>] [--no-voice]
//
import { dirname } from "node:path";
import { fileURLToPath } from "node:url";
import { buildLesson } from "../_shared/build-lesson.mjs";

const HERE = dirname(fileURLToPath(import.meta.url));

// Real parts, then the names that follow the mode: in heating the hot coil is the indoor coil, in cooling
// it is the outdoor coil, and so on. The scene translates them (see ALIAS in scene.mjs).
const ALL_PARTS = [
  "outdoor_cabinet", "outdoor_fan", "outdoor_coil", "compressor", "reversing_valve", "exp_outdoor", "house_wall",
  "line_gas", "line_liquid", "air_handler", "blower", "indoor_coil", "exp_indoor", "backup_heat", "house_air", "outdoor_air",
  "hot_coil", "cold_coil", "expansion", "hot_air", "cold_air",
];

const STEPS = [
  {
    step: 0,
    tab: "Overview",
    title: "Moving heat instead of making it",
    narration:
      "A heat pump does not burn fuel. It moves heat that is already there. A fluid called refrigerant carries it in a loop between a coil outdoors and a coil indoors. Two copper lines, drawn see-through, join them through the wall: a fat, insulated one for gas and a thin one for liquid. Refrigerant is pink, violet and light blue. Air is green, then orange when warmed or teal when cooled. Switch to Cooling to run the loop the other way, as a central air conditioner does.",
    narrationByVariant: {
      cool: "A heat pump does not burn fuel. It moves heat that is already there. A fluid called refrigerant carries it in a loop between a coil outdoors and a coil indoors. Two copper lines, drawn see-through, join them through the wall: a fat, insulated one for gas and a thin one for liquid. Refrigerant is pink, violet and light blue. Air is green, then orange when warmed or teal when cooled. In Cooling the loop runs the other way, as a central air conditioner does.",
    },
    focus: null,
    reveal: ALL_PARTS,
    camera: { preset: "hero", zoom: 1.0 },
    callouts: [
      { target: "line_gas", label: "Fat gas line", place: "top" },
      { target: "line_liquid", label: "Thin liquid line", place: "bottom" },
    ],
    tryOut: null,
  },
  {
    step: 1,
    tab: "Compressor",
    title: "The compressor squeezes the gas and makes it hot",
    narration:
      "The compressor is an electric pump for gas, and it uses most of the heat pump's electricity. It draws in cool refrigerant gas, shown in light blue, and squeezes it. Squeezing a gas heats it, so the gas leaves hot and at high pressure, shown in pink. Above the compressor and to one side, the reversing valve steers the hot gas. In heating it goes to the indoor coil. In cooling it goes to the outdoor coil.",
    focus: ["compressor", "reversing_valve"],
    accents: { compressor: "orange", reversing_valve: "gold" },
    reveal: ALL_PARTS,
    camera: { preset: "compressor", zoom: 1.1 },
    callouts: [
      { target: "compressor", label: "Compressor", place: "right" },
      { target: "reversing_valve", label: "Reversing valve", place: "top" },
    ],
    tryOut: null,
  },
  {
    step: 2,
    tab: "Hot coil",
    title: "The hot coil gives its heat to the air",
    narration:
      "In heating, the hot gas travels through the fat line to the coil indoors. The blower pushes house air up through that coil. The gas is hotter than the air, so heat flows into the air and the air leaves warm. As the gas gives up its heat it condenses, which means it turns to liquid, shown in violet.",
    narrationByVariant: {
      cool: "In cooling, the valve sends the hot gas to the outdoor coil instead. The fan pulls outdoor air through that coil. The gas is hotter than the outdoor air, so the heat taken from the house, plus the heat from the compressor's electricity, flows out into that air. As the gas gives up its heat it condenses, which means it turns to liquid, shown in violet.",
    },
    focus: ["hot_coil", "hot_air"],
    accents: { hot_coil: "ember", hot_air: "orange" },
    reveal: ALL_PARTS,
    camera: { preset: "hot", zoom: 1.1 },
    callouts: [{ target: "hot_coil", label: "Hot coil", place: "right" }],
    tryOut: null,
  },
  {
    step: 3,
    tab: "Expansion",
    title: "The expansion device drops the pressure",
    narration:
      "The liquid is still warm and under high pressure. In heating it flows back outdoors through the thin line to an expansion device, a valve with a very small opening. Past that opening the pressure is much lower, and the refrigerant turns very cold, colder than the outdoor air. Part of it turns to gas, and this cold mix of liquid and gas is shown in light blue. A second expansion device at the indoor coil is bypassed in heating.",
    narrationByVariant: {
      cool: "The liquid is still warm and under high pressure. In cooling it flows indoors through the thin line to an expansion device at the indoor coil, a valve with a very small opening. Past that opening the pressure is much lower, and the refrigerant turns very cold, colder than the house air. Part of it turns to gas, and this cold mix of liquid and gas is shown in light blue. A second expansion device in the outdoor unit is bypassed in cooling.",
    },
    focus: ["expansion", "line_liquid"],
    accents: { expansion: "orange", line_liquid: "orange" },
    reveal: ALL_PARTS,
    camera: { preset: "expansion", zoom: 1.1 },
    callouts: [
      { target: "expansion", label: "Expansion device", place: "bottom" },
      { target: "line_liquid", label: "Thin liquid line", place: "bottom" },
    ],
    tryOut: null,
  },
  {
    step: 4,
    tab: "Cold coil",
    title: "The cold coil picks up heat from the air",
    narration:
      "The outdoor coil is now colder than the outdoor air, so heat flows from the air into the refrigerant, even on a freezing day. That heat boils the refrigerant back into gas, and the fan blows the air out colder than it came in. At 0 degrees Celsius outdoors, the model takes 3.1 kW from the outdoor air, adds 1.9 kW of electricity and delivers 5.0 kW to the house. That is 2.6 units of heat for each unit of electricity, a ratio the trade calls the coefficient of performance, or COP.",
    narrationByVariant: {
      cool: "In cooling, the cold coil is the one indoors. House air passing through it gives up heat to the refrigerant and leaves cool. That heat boils the refrigerant back into gas, which carries it outdoors through the fat line. At 30 degrees Celsius outdoors, the model takes 4.5 kW of heat out of the house using 1.2 kW of electricity. That is 3.8 units of heat moved for each unit of electricity, a ratio the trade calls the coefficient of performance, or COP.",
    },
    focus: ["cold_coil", "cold_air"],
    accents: { cold_coil: "orange", cold_air: "teal" },
    reveal: ALL_PARTS,
    camera: { preset: "cold", zoom: 1.1 },
    callouts: [{ target: "cold_coil", label: "Cold coil", place: "right" }],
    tryOut: null,
  },
  {
    step: 5,
    tab: "Try it",
    title: "Why a heat pump needs backup in deep cold",
    narration:
      "As the outdoor air gets colder, the house loses heat faster. At the same time the heat pump can move less heat, because the gas returning to the compressor gets thinner. The temperature where the two meet is called the balance point. In this model it is about minus 15 degrees Celsius. Below it, a backup heater has to add the rest. Open Tune and lower the outdoor temperature to find where the backup heater comes on.",
    narrationByVariant: {
      cool: "In cooling, this heat pump always keeps up, because the house gains much less heat on a hot day than it loses on a very cold one. Switch to Heating, then open Tune and lower the outdoor temperature until the backup heater comes on.",
    },
    variant: "heat",
    focus: ["backup_heat", "outdoor_coil"],
    accents: { backup_heat: "orange", outdoor_coil: "orange" },
    reveal: ALL_PARTS,
    camera: { preset: "backup", zoom: 1.0 },
    callouts: [
      { target: "backup_heat", label: "Backup heater", place: "right" },
      { target: "outdoor_coil", label: "Outdoor coil", place: "left" },
    ],
    tryOut: {
      prompt: "In Heating, lower Outdoor temperature in Tune until the backup heater comes on.",
      checkSrc: "(sim) => sim.backupOn === true",
      successText: "The house now loses more heat than the heat pump can move, so the backup heater adds the rest. In this model that starts at minus 16 degrees Celsius, the first whole degree below the balance point.",
    },
  },
];

await buildLesson({
  here: HERE,
  id: "heat-pump",
  title: "How a Heat Pump Heats and Cools",
  about: "Air-source heat pump · outdoor unit and indoor coil",
  description: "An interactive 3D lesson on how an air-source heat pump moves heat into a house in winter and out of it in summer, step by step.",
  home: { href: "../model.html#heating--heat-pump", label: "Heating" },
  variants: [
    { name: "heat", label: "Heating", defaults: { outdoorC: 0 } },
    { name: "cool", label: "Cooling", defaults: { outdoorC: 30 } },
  ],
  controls: [{ id: "outdoorC", label: "Outdoor temperature", min: -30, max: 35, step: 1, unit: "°C" }],
  telemetry: [
    { id: "heatKW", label: "House heat", formatSrc: "(s) => !s.running ? `0 kW, off` : s.backupOn ? `${s.heatKW.toFixed(1)} of ${s.needKW.toFixed(1)} kW` : `${s.heatKW.toFixed(1)} kW ${s.heating ? `in` : `out`}`" },
    { id: "powerKW", label: "Electricity", formatSrc: "(s) => s.backupOn ? `${s.powerKW.toFixed(1)} + ${s.backupKW.toFixed(1)} kW backup` : `${s.powerKW.toFixed(1)} kW`" },
    { id: "cop", label: "Per unit", formatSrc: "(s) => s.running ? `${s.cop.toFixed(1)} units of heat` : `off`" },
  ],
  steps: STEPS,
});
