#!/usr/bin/env node
// Builds the "radon-fan" lesson page into hause/public/lessons/.
//
//   node build.mjs [--out <page.html>] [--no-voice]
//
import { dirname } from "node:path";
import { fileURLToPath } from "node:url";
import { buildLesson } from "../_shared/build-lesson.mjs";

const HERE = dirname(fileURLToPath(import.meta.url));

const ALL_PARTS = ["soil", "wall", "rim", "slab", "gaps", "crack_seal", "sump", "pit", "pipe", "outlet", "fan", "gauge", "gas_flow", "pipe_gas", "entry_flow", "house_air"];

const STEPS = [
  {
    step: 0,
    tab: "Overview",
    title: "A pipe and a fan keep soil gas out of the basement",
    narration:
      "Radon is a radioactive gas that comes out of the soil. You cannot see it or smell it, and breathing it for many years raises the risk of lung cancer. This cutaway shows the soil, the gravel and the floor of a basement, and a radon system: a pipe from under the floor, a fan that runs all the time, and an outlet to outdoors.",
    narrationByVariant: {
      off: "Radon is a radioactive gas that comes out of the soil. You cannot see it or smell it, and breathing it for many years raises the risk of lung cancer. This cutaway shows the soil, the gravel and the floor of a basement, and a radon system: a pipe from under the floor, a fan, and an outlet to outdoors. Here the fan is off. A real one is meant to stay on.",
    },
    focus: null,
    reveal: ALL_PARTS,
    camera: { preset: "hero", zoom: 1.0 },
    callouts: [
      { target: "fan", label: "Radon fan", place: "right" },
      { target: "pit", label: "Suction pit", place: "left" },
    ],
    tryOut: null,
  },
  {
    step: 1,
    tab: "Winter pull",
    title: "In winter the house pulls soil gas in through the floor",
    narration:
      "Warm air rises and leaks out near the top of the house. This stack effect leaves the basement floor at lower pressure than the soil gas below, so soil gas is drawn in through the floor-wall joint and cracks. The colder it is outdoors, the harder the pull: 6.6 pascals, a tiny pressure, at minus 15 degrees here. With the fan off, the model gives 416 becquerels per cubic metre, over Canada's guideline of 200.",
    narrationByVariant: {
      on: "Warm air rises and leaks out near the top of the house. This stack effect leaves the basement floor at lower pressure than the soil gas below, so soil gas is drawn toward the floor-wall joint and cracks. The colder it is outdoors, the harder the pull. At the Fan on preset the fan pulls harder than the house, so the gas goes to the pipe instead. Switch to Fan off to see it come in.",
    },
    variant: "off",
    focus: ["gaps", "entry_flow", "house_air"],
    accents: { gaps: "ember", entry_flow: "ember", house_air: "gold" },
    reveal: ALL_PARTS,
    camera: { preset: "stack", zoom: 1.0 },
    callouts: [
      { target: "gaps", label: "Fine crack", place: "left" },
      { target: "house_air", label: "Warm air rises", place: "right" },
    ],
    tryOut: null,
  },
  {
    step: 2,
    tab: "Suction",
    title: "The fan lowers the pressure under the floor",
    narration:
      "A hole is cored through the floor, a small pit is dug in the gravel below, and a sealed pipe stands in it. The fan pulls on the pipe and the gravel spreads that suction, so the space under the floor is at lower pressure than the basement. Soil gas flows to the pit, not the room. Sealing the cracks and the sump lid keeps the fan from pulling basement air through them.",
    narrationByVariant: {
      off: "A hole is cored through the floor, a small pit is dug in the gravel below, and a sealed pipe stands in it. A running fan pulls on the pipe and the gravel spreads that suction, so soil gas flows to the pit, not the room. Sealing the cracks and the sump lid keeps the fan from pulling basement air through them. Here the fan is off, so soil gas still comes in.",
    },
    variant: "on",
    focus: ["pit", "gas_flow", "pipe_gas", "crack_seal", "sump"],
    accents: { pit: "orange", gas_flow: "orange", pipe_gas: "orange", crack_seal: "teal", sump: "teal" },
    reveal: ALL_PARTS,
    camera: { preset: "suction", zoom: 1.0 },
    callouts: [
      { target: "pit", label: "Suction pit", place: "left" },
      { target: "sump", label: "Sealed sump lid", place: "top" },
    ],
    tryOut: null,
  },
  {
    step: 3,
    tab: "Fan and outlet",
    title: "The fan runs all the time and sends the gas outdoors",
    narration:
      "The fan sits in the pipe on rubber couplings and runs day and night. It sends the gas up the pipe and out through the rim joist, the wooden board around the edge of the floor framing, just above the foundation wall. Outdoors the gas mixes into the air and thins out. The outlet sits above the snow, away from windows, doors and air intakes. Some installers run the pipe up to the roof line instead.",
    narrationByVariant: {
      off: "The fan sits in the pipe on rubber couplings and is meant to run day and night. It sends the gas up the pipe and out through the rim joist, the wooden board around the edge of the floor framing, just above the foundation wall. The outlet sits above the snow, away from windows, doors and air intakes. Here the fan is off, so no gas moves up the pipe.",
    },
    focus: ["fan", "pipe", "pipe_gas", "outlet", "rim"],
    accents: { fan: "orange", pipe: "orange", pipe_gas: "orange", outlet: "orange", rim: "gold" },
    reveal: ALL_PARTS,
    camera: { preset: "fan", zoom: 1.0 },
    callouts: [
      { target: "fan", label: "Radon fan", place: "right" },
      { target: "outlet", label: "Outlet", place: "top" },
    ],
    tryOut: null,
  },
  {
    step: 4,
    tab: "Gauge",
    title: "A U-tube gauge shows the fan is pulling",
    narration:
      "A U-tube gauge is joined to the pipe on one side and open to the room on the other. When the fan pulls, the liquid rises on the pipe side. At the Fan on preset it shows about 20 millimetres, or 200 pascals in the pipe. Even levels usually mean the fan has stopped. The gauge does not measure radon. Only a long-term test, at least three months in the heating season, does that.",
    narrationByVariant: {
      off: "A U-tube gauge is joined to the pipe on one side and open to the room on the other. When the fan pulls, the liquid rises on the pipe side. At the Fan off preset the levels are even, which is how a stopped fan looks. The gauge does not measure radon. Only a long-term test, at least three months in the heating season, does that.",
    },
    focus: ["gauge", "pipe", "pipe_gas"],
    accents: { gauge: "orange", pipe: "teal", pipe_gas: "orange" },
    reveal: ALL_PARTS,
    camera: { preset: "gauge", zoom: 1.1 },
    callouts: [
      { target: "gauge", label: "U-tube gauge", place: "right" },
      { target: "pipe", label: "Sealed pipe", place: "left" },
    ],
    tryOut: null,
  },
  {
    step: 5,
    tab: "Try it",
    title: "Why a running fan can fall behind on the coldest nights",
    narration:
      "The colder it is outdoors, the harder the house pulls. A fan with little suction to spare can fall behind, and then soil gas comes in although the fan runs. That is why a certified radon professional sizes the system with room to spare, and why a long-term test after the work matters. Open Tune and find where this happens in the model.",
    narrationByVariant: {
      off: "With the fan off, soil gas comes in at every outdoor temperature in this model. Raise Slab suction in Tune to start the fan. Then make it colder outdoors, or lower the suction, until soil gas comes in again while the fan runs. A certified radon professional sizes a real system with room to spare.",
    },
    variant: "on",
    focus: ["gaps", "entry_flow", "fan", "gas_flow", "pipe_gas"],
    accents: { gaps: "ember", entry_flow: "ember", fan: "orange", gas_flow: "orange", pipe_gas: "orange" },
    reveal: ALL_PARTS,
    camera: { preset: "tryit", zoom: 1.0 },
    callouts: [
      { target: "gaps", label: "Fine crack", place: "left" },
      { target: "fan", label: "Radon fan", place: "right" },
    ],
    tryOut: {
      prompt: "In Tune, lower Outdoors or lower Slab suction until soil gas comes into the basement again while the fan still runs.",
      checkSrc: "(sim) => sim.fanOn === true && sim.entering === true",
      successText: "In this model the house now pulls harder on the floor than the fan pulls under it, so soil gas comes in although the fan is running.",
    },
  },
];

await buildLesson({
  here: HERE,
  id: "radon-fan",
  title: "How a Radon Fan System Works",
  about: "Sub-slab depressurization · section cutaway",
  description: "An interactive 3D lesson on how a sub-slab radon system with an inline fan keeps soil gas out of a basement, step by step.",
  home: { href: "../model.html#radon--mitigated", label: "Radon" },
  variants: [
    { name: "on", label: "Fan on", defaults: { suctionPa: 10, outdoorC: -15 } },
    { name: "off", label: "Fan off", defaults: { suctionPa: 0, outdoorC: -15 } },
  ],
  controls: [
    { id: "suctionPa", label: "Slab suction", min: 0, max: 15, step: 0.5, unit: "Pa" },
    { id: "outdoorC", label: "Outdoors", min: -40, max: 20, step: 1, unit: "°C" },
  ],
  telemetry: [
    { id: "stackPa", label: "House pull", formatSrc: "(s) => `${s.stackPa} Pa`" },
    { id: "gaugeMm", label: "Gauge", formatSrc: "(s) => `${s.gaugeMm} mm`" },
    { id: "radonBq", label: "Radon", formatSrc: "(s) => `${s.radonBq} Bq/m³ · guide 200 Bq/m³`" },
  ],
  steps: STEPS,
});
