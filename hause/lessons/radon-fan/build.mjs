#!/usr/bin/env node
// Builds the "radon-fan" lesson page into hause/public/lessons/.
//
//   node build.mjs [--out <page.html>] [--no-voice]
//
import { dirname } from "node:path";
import { fileURLToPath } from "node:url";
import { buildLesson } from "../_shared/build-lesson.mjs";

const HERE = dirname(fileURLToPath(import.meta.url));

// The system and its setting, drawn on every step. The haze in the room air is part of it: the model hides it
// while the air is clear. The figure, the test device, the tags and the fan-life plate come in on the later steps.
const ALL_PARTS = ["soil", "wall", "rim", "slab", "gaps", "crack_seal", "sump", "pit", "pipe", "outlet", "fan", "gauge", "gas_flow", "pipe_gas", "entry_flow", "house_air", "room_air"];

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
      { target: "sump", label: "Sump lid", place: "top" },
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
    tab: "Protection",
    title: "The system keeps soil gas out of the air people breathe",
    narration:
      "This is what the system is for. Soil gas is pulled through the gravel to the pit, up the pipe and out to the open air, where it thins out. It does not reach the room, so the air stays clear for the people who live here. Real radon cannot be seen. In this drawing a lilac haze stands for radon in the room air, and at the Fan on preset there is none: the model shows 20 becquerels per cubic metre. Switch to Fan off and watch the haze fill the room.",
    narrationByVariant: {
      off: "This is what the system is for. A running fan pulls soil gas through the gravel to the pit, up the pipe and out to the open air. Here the fan is off, so soil gas comes up through the floor-wall joint and the crack and mixes into the air people breathe. Real radon cannot be seen. In this drawing a lilac haze stands for it, and the haze has filled the room: the model shows 416 becquerels per cubic metre. Switch to Fan on and watch the room clear.",
    },
    focus: ["gas_flow", "pipe_gas", "entry_flow", "room_air", "person", "outlet"],
    accents: { gas_flow: "orange", pipe_gas: "orange", entry_flow: "ember", room_air: "gold", person: "teal", outlet: "orange" },
    reveal: [...ALL_PARTS, "person"],
    camera: { preset: "protect", zoom: 1.0 },
    callouts: [
      { target: "person", label: "Air people breathe", place: "right" },
      { target: "outlet", label: "Outlet", place: "top" },
    ],
    tryOut: null,
  },
  {
    step: 6,
    tab: "Wear",
    title: "How the system wears out over the years",
    narration:
      "This fan is 6 years old, nobody has resealed the floor, and it is minus 30 degrees outdoors. The model gives a fan 10 years of life, so this one is at 40 per cent with 4 years left. Its bearing has grown noisy. The gauge has dropped to about 13 millimetres. Water sits in a low spot of the pipe, a joint has cracked, the caulk has shrunk and the sump lid has lifted, and ice is building at the outlet. The fan now holds 4.8 pascals against a house pull of 9.9, so soil gas comes in: 326 becquerels per cubic metre. Move Fan age in Tune to watch it happen.",
    narrationByVariant: {
      off: "This system is 6 years old, nobody has resealed the floor, and it is minus 30 degrees outdoors. The model gives a fan 10 years of life, so this one is at 40 per cent with 4 years left. Here the fan is switched off, so it makes no noise and the gauge is level. The drawing still shows the rest of the wear: water in a low spot of the pipe, a cracked joint, shrunken caulk and a lifted sump lid. With no fan the model shows 614 becquerels per cubic metre. Switch to Fan on to see the noisy bearing, the falling gauge and the ice.",
    },
    variant: "on",
    sim: { ageYears: 6, sealed: 0, outdoorC: -30 },
    focus: ["fan", "gauge", "pipe", "outlet", "crack_seal", "sump", "entry_flow", "room_air", "tags_wear", "life_bar"],
    accents: { fan: "orange", gauge: "orange", pipe: "orange", outlet: "orange", crack_seal: "gold", sump: "gold", entry_flow: "ember", room_air: "gold" },
    reveal: [...ALL_PARTS, "tags_wear", "life_bar"],
    camera: { preset: "care", zoom: 1.0 },
    callouts: [{ target: "life_bar", label: "Fan life", place: "top" }],
    tryOut: null,
  },
  {
    step: 7,
    tab: "Signs",
    title: "Four signs that the system is failing",
    narration:
      "Four signs tell you a radon system needs help. One: the gauge is level on both sides. Two: the fan is silent, or it rattles. Three: the pipe gurgles, which means water is sitting in it. Four: a long-term test reads higher than the one before. This fan is 10 years old, and in this model it has stopped. The gauge is level, the haze is back in the room, and the model shows 416 becquerels per cubic metre. If you notice any of these signs, call the installer or a certified radon professional.",
    narrationByVariant: {
      off: "Four signs tell you a radon system needs help. One: the gauge is level on both sides. Two: the fan is silent, or it rattles. Three: the pipe gurgles, which means water is sitting in it. Four: a long-term test reads higher than the one before. Here the fan is switched off, which looks the same as a fan that has worn out and stopped. The gauge is level, the haze is back in the room, and the model shows 416 becquerels per cubic metre. If you notice any of these signs, call the installer or a certified radon professional.",
    },
    sim: { ageYears: 10 },
    focus: ["fan", "gauge", "pipe", "tester", "entry_flow", "room_air", "tags_signs", "life_bar"],
    accents: { fan: "orange", gauge: "orange", pipe: "orange", tester: "teal", entry_flow: "ember", room_air: "gold" },
    reveal: [...ALL_PARTS, "tester", "tags_signs", "life_bar"],
    camera: { preset: "care", zoom: 1.0 },
    callouts: [{ target: "life_bar", label: "Fan life", place: "top" }],
    tryOut: null,
  },
  {
    step: 8,
    tab: "Upkeep",
    title: "Five small habits keep the system working",
    narration:
      "A radon system needs little care, but it does need some. One: glance at the gauge each month. The two levels should stay apart, near the mark the installer left. Two: listen for the steady hum of the fan. Three: keep the sump lid on and the cracks sealed. Switch off Cracks and lid sealed in Tune, and the fan holds 7.5 pascals under the floor, down from 10. Four: keep the outlet clear of snow and ice. Five: retest the house air on a regular schedule, and again after renovations. Repairs belong to a certified radon professional.",
    narrationByVariant: {
      off: "A radon system needs little care, but it does need some. One: glance at the gauge each month. Here the fan is off, so the levels are even. That is what the monthly glance is meant to catch. Two: listen for the steady hum of the fan. Three: keep the sump lid on and the cracks sealed. Four: keep the outlet clear of snow and ice. Five: retest the house air on a regular schedule, and again after renovations. Repairs belong to a certified radon professional.",
    },
    focus: ["gauge", "fan", "crack_seal", "sump", "outlet", "tester", "tags_care", "pipe_gas"],
    accents: { gauge: "orange", fan: "orange", crack_seal: "teal", sump: "teal", outlet: "orange", tester: "teal", pipe_gas: "orange" },
    reveal: [...ALL_PARTS, "tester", "tags_care", "life_bar"],
    camera: { preset: "care", zoom: 1.0 },
    callouts: [{ target: "life_bar", label: "Fan life", place: "top" }],
    tryOut: null,
  },
  {
    step: 9,
    tab: "Try it",
    title: "Why a running fan can fall behind on the coldest nights",
    narration:
      "The colder it is outdoors, the harder the house pulls. A fan with little suction to spare can fall behind, and then soil gas comes in although the fan runs. An ageing fan and open cracks both leave less to spare. That is why a certified radon professional sizes the system with room to spare, and why a long-term test after the work matters. Open Tune and find where this happens in the model.",
    narrationByVariant: {
      off: "With the fan off, soil gas comes in at every outdoor temperature in this model. Raise Slab suction in Tune to start the fan. Then make it colder outdoors, lower the suction or raise Fan age, until soil gas comes in again while the fan runs. A certified radon professional sizes a real system with room to spare.",
    },
    variant: "on",
    focus: ["gaps", "entry_flow", "fan", "gas_flow", "pipe_gas"],
    accents: { gaps: "ember", entry_flow: "ember", fan: "orange", gas_flow: "orange", pipe_gas: "orange" },
    reveal: [...ALL_PARTS, "life_bar"],
    camera: { preset: "tryit", zoom: 1.0 },
    callouts: [
      { target: "gaps", label: "Fine crack", place: "left" },
      { target: "fan", label: "Radon fan", place: "right" },
    ],
    tryOut: {
      prompt: "In Tune, lower Outdoors, lower Slab suction or raise Fan age until soil gas comes into the basement again while the fan still runs.",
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
    // Fan age and the seal switch are the same in both presets, so a step can set them (see the Wear step)
    { name: "on", label: "Fan on", defaults: { suctionPa: 10, outdoorC: -15, ageYears: 0, sealed: 1 } },
    { name: "off", label: "Fan off", defaults: { suctionPa: 0, outdoorC: -15, ageYears: 0, sealed: 1 } },
  ],
  controls: [
    { id: "suctionPa", label: "Slab suction", min: 0, max: 15, step: 0.5, unit: "Pa" },
    { id: "outdoorC", label: "Outdoors", min: -40, max: 20, step: 1, unit: "°C" },
    { id: "ageYears", label: "Fan age", min: 0, max: 20, step: 1, unit: "years" },
    { id: "sealed", label: "Cracks and lid sealed (0 no, 1 yes)", min: 0, max: 1, step: 1, unit: "" },
  ],
  telemetry: [
    { id: "stackPa", label: "House · fan pull", formatSrc: "(s) => `${s.stackPa} · ${s.heldPa} Pa`" },
    { id: "gaugeMm", label: "Gauge", formatSrc: "(s) => `${s.gaugeMm} mm`" },
    { id: "conditionPct", label: "Fan", formatSrc: "(s) => s.wornOut ? `stopped · 0 yr left` : `${s.conditionPct} % · ${s.yearsLeft} yr left`" },
    { id: "radonBq", label: "Radon", formatSrc: "(s) => `${s.radonBq} Bq/m³ · guide 200`" },
  ],
  steps: STEPS,
});
