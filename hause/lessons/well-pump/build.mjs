#!/usr/bin/env node
// Builds the "well-pump" lesson page into hause/public/lessons/.
//
//   node build.mjs [--out <page.html>] [--no-voice]
//
import { dirname } from "node:path";
import { fileURLToPath } from "node:url";
import { buildLesson } from "../_shared/build-lesson.mjs";

const HERE = dirname(fileURLToPath(import.meta.url));

// The basement on its own: the wall, the tank and everything on the tank tee.
const BASEMENT_CORE = ["house", "tee", "house_flow", "tank", "bladder", "tank_air", "switch", "gauge", "relief"];
// Close-ups: the walls are cut down, and the house supply ends at its union with a faint stub above it.
const BASEMENT = [...BASEMENT_CORE, "stubs"];
// Everything: the full basement walls, the yard, the well and the buried line as well.
const ALL_PARTS = [...BASEMENT_CORE, "house_upper", "ground", "frost_line", "casing", "well_water", "pump", "drop_pipe", "pitless", "water_line", "cable", "well_flow"];

const STEPS = [
  {
    step: 0,
    tab: "Overview",
    title: "Water from a well, stored under pressure in the basement",
    narration:
      "On an acreage the water usually comes from a well, not a city main. Here the yard and the basement wall are cut open. A pump near the bottom of a drilled well pushes water up and along a buried pipe into the basement. There it fills a pressure tank. The pump does not run every time a tap opens. Most of the time a cushion of squeezed air in the tank pushes the water to the taps.",
    focus: null,
    reveal: ALL_PARTS,
    camera: { preset: "hero", zoom: 0.55 },
    callouts: [
      { target: "pump", label: "Well pump", place: "left" },
      { target: "tank", label: "Pressure tank", place: "right" },
    ],
    tryOut: null,
  },
  {
    step: 1,
    tab: "Well",
    title: "A pump hangs near the bottom of a drilled well",
    narration:
      "A drilled well is a narrow hole lined with steel pipe called casing. It reaches a layer of sand and gravel that holds water, called an aquifer. Water seeps in through a slotted screen at the bottom. The submersible pump hangs in that water. Its sealed electric motor is at the bottom, and the pump sits on top of it. While it runs it pushes water up a pipe called the drop pipe. In this model it moves 40 litres a minute. A real well is far deeper than drawn here, often tens of metres.",
    focus: ["pump", "casing", "drop_pipe", "well_water", "well_flow"],
    accents: { pump: "orange", casing: "teal", drop_pipe: "cobalt", well_water: "cobalt", well_flow: "cobalt" },
    reveal: ALL_PARTS,
    camera: { preset: "well", zoom: 0.58 },
    callouts: [
      { target: "pump", label: "Submersible pump", place: "left" },
      { target: "casing", label: "Steel casing", place: "left" },
    ],
    tryOut: null,
  },
  {
    step: 2,
    tab: "Frost",
    title: "The water leaves the well below the frost line",
    narration:
      "Water in a pipe near the surface would freeze in a Calgary winter. So the water leaves the well deep underground, through a fitting called a pitless adapter. It passes through the side of the casing, so the top of the well needs no heated pit. The water line and the pump's power cable then run in a trench to the house. In this drawing they are about 2.4 metres down, below the depth frost usually reaches. The line enters the basement through a sealed sleeve in the foundation wall.",
    focus: ["pitless", "water_line", "frost_line", "cable", "well_flow"],
    accents: { pitless: "orange", water_line: "cobalt", frost_line: "cobalt", cable: "gold", well_flow: "cobalt" },
    reveal: ALL_PARTS,
    camera: { preset: "frost", zoom: 0.58 },
    callouts: [
      { target: "pitless", label: "Pitless adapter", place: "left" },
      { target: "frost_line", label: "Frost line", place: "top" },
    ],
    tryOut: null,
  },
  {
    step: 3,
    tab: "Air cushion",
    title: "Squeezed air pushes the water out to the taps",
    narration:
      "The pressure tank is drawn cut open. The water is held in a rubber bag called a bladder. Air is trapped above it in the steel shell. When the pump fills the bladder, the water squeezes the air into a smaller space, and the air pressure rises. When a tap opens, that squeezed air pushes water out to the house while the pump stays off. As the air spreads out again, its pressure falls. In this model the healthy tank gives 31.7 litres between pump starts.",
    narrationByVariant: {
      waterlogged:
        "The pressure tank is drawn cut open. The water is held in a rubber bag called a bladder. Air is trapped above it in the steel shell. When the pump fills the bladder, the water squeezes the air into a smaller space, and the air pressure rises. When a tap opens, that squeezed air pushes water out to the house while the pump stays off. As the air spreads out again, its pressure falls. This tank has lost much of its air, so its bladder stays mostly full and there is less air to push. In this model it gives only 16.9 litres between pump starts.",
    },
    focus: ["tank", "bladder", "tank_air", "house_flow"],
    accents: { tank: "teal", bladder: "cobalt", tank_air: "orange", house_flow: "cobalt" },
    reveal: BASEMENT,
    camera: { preset: "tank", zoom: 1.1 },
    callouts: [
      { target: "bladder", label: "Water in the bladder", place: "right" },
      { target: "tank_air", label: "Squeezed air", place: "right" },
    ],
    tryOut: null,
  },
  {
    step: 4,
    tab: "Switch",
    title: "A pressure switch starts and stops the pump",
    narration:
      "A pressure switch on the pipe below the tank reads the water pressure in kilopascals, or kPa. When the pressure falls to 280 kPa, called the cut-in pressure, the switch starts the pump. The pump refills the tank and squeezes the air again. At 420 kPa, the cut-out pressure, the switch stops it. The gauge needle swings between the two. If the switch ever failed to stop the pump, the relief valve would open at 520 kPa. With one tap running at 6 litres a minute, the pump in this model runs for about 56 seconds, then rests for about 5.3 minutes.",
    narrationByVariant: {
      waterlogged:
        "A pressure switch on the pipe below the tank reads the water pressure in kilopascals, or kPa. When the pressure falls to 280 kPa, called the cut-in pressure, the switch starts the pump. The pump refills the tank and squeezes the air again. At 420 kPa, the cut-out pressure, the switch stops it. The gauge needle swings between the two. If the switch ever failed to stop the pump, the relief valve would open at 520 kPa. With one tap running at 6 litres a minute, the pump in this model runs for about 30 seconds, then rests for only about 2.8 minutes.",
    },
    focus: ["switch", "gauge", "relief", "tee"],
    accents: { switch: "orange", gauge: "teal", relief: "ember", tee: "cobalt" },
    reveal: BASEMENT,
    camera: { preset: "switch", zoom: 1.1 },
    callouts: [
      { target: "switch", label: "Pressure switch", place: "left" },
      { target: "relief", label: "Relief valve", place: "bottom" },
    ],
    tryOut: null,
  },
  {
    step: 5,
    tab: "Try it",
    title: "Why a waterlogged tank makes the pump short cycle",
    narration:
      "When the tank gives only a little water each time, the pump has to start again and again in short bursts. This is called short cycling. Each start heats the pump motor and wears the switch, so a short cycling pump can fail early. Over time a tank slowly loses its air. One that holds too much water is called waterlogged. In this model a healthy tank never gets past 20 starts an hour, whatever the water use. Open Tune and lower Tank air charge first, then change Water use.",
    narrationByVariant: {
      waterlogged:
        "When the tank gives only a little water each time, the pump has to start again and again in short bursts. This is called short cycling. Each start heats the pump motor and wears the switch, so a short cycling pump can fail early. This tank has lost much of its air and holds too much water, so it is called waterlogged. In this model it already starts the pump 18.1 times an hour with one tap running. Open Tune and raise Water use a little.",
    },
    focus: ["tank_air", "bladder", "switch"],
    accents: { tank_air: "orange", bladder: "cobalt", switch: "teal" },
    reveal: BASEMENT,
    camera: { preset: "tryit", zoom: 1.0 },
    callouts: [
      { target: "tank_air", label: "Air charge", place: "right" },
      { target: "switch", label: "Pressure switch", place: "left" },
    ],
    tryOut: {
      prompt: "Find settings where the pump starts more than 20 times an hour. Lower Tank air charge or change Water use in Tune.",
      checkSrc: "(sim) => sim.shortCycling === true",
      successText: "In this model the pump now starts more than 20 times an hour, which this lesson counts as short cycling.",
    },
  },
];

await buildLesson({
  here: HERE,
  id: "well-pump",
  title: "How a Well Pump and Pressure Tank Work",
  about: "Private well water system · ground and tank cutaway",
  description: "An interactive 3D lesson on how a private well pump, pressure tank and pressure switch supply water to an acreage house, step by step.",
  home: { href: "../model.html#water-supply--well", label: "Water supply" },
  variants: [
    { name: "healthy", label: "Healthy tank", defaults: { useLpm: 6, airChargeKPa: 265 } },
    { name: "waterlogged", label: "Waterlogged tank", defaults: { useLpm: 6, airChargeKPa: 100 } },
  ],
  controls: [
    { id: "useLpm", label: "Water use", min: 1, max: 30, step: 1, unit: "L/min" },
    { id: "airChargeKPa", label: "Tank air charge", min: 0, max: 275, step: 5, unit: "kPa" },
  ],
  telemetry: [
    { id: "startsPerHour", label: "Pump starts", formatSrc: "(s) => `${s.startsPerHour} an hour${s.shortCycling ? ` · short cycling` : ``}`" },
    { id: "runSec", label: "Each start", formatSrc: "(s) => `runs ${s.runSec} s, rests ${s.restMin} min`" },
    { id: "drawdownL", label: "Tank gives", formatSrc: "(s) => `${s.drawdownL} L per start`" },
  ],
  steps: STEPS,
});
