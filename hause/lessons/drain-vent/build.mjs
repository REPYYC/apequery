#!/usr/bin/env node
// Builds the "drain-vent" lesson page into hause/public/lessons/.
//
//   node build.mjs [--out <page.html>] [--no-voice]
//
import { dirname } from "node:path";
import { fileURLToPath } from "node:url";
import { buildLesson } from "../_shared/build-lesson.mjs";

const HERE = dirname(fileURLToPath(import.meta.url));

const ALL = ["sink", "trap", "trap_arm", "aav", "toilet", "stack", "wall_face", "roof_vent", "cleanout", "building_drain", "floor_drain", "sink_water", "stack_water", "vent_air", "room_air", "trap_air", "floor_gas"];
// Close-ups of the main floor show only the parts above the basement floor, so nothing sits behind the caption.
const LOWER = ["cleanout", "building_drain", "floor_drain", "floor_gas"];
const UPPER = ALL.filter((id) => !LOWER.includes(id));
// From the layers step on, the face of the plumbing wall is taken away to show the stack inside it.
const OPEN_UPPER = UPPER.filter((id) => id !== "wall_face");
const OPEN_ALL = ALL.filter((id) => id !== "wall_face");

const STEPS = [
  {
    step: 0,
    tab: "Overview",
    title: "Drains carry water out and a vent lets air in",
    narration:
      "Every sink, toilet and floor drain in a house empties into pipes that slope down to the city sewer. Each one has a trap that holds a little water to keep sewer gas out. A main stack runs from under the basement floor up through the roof, where it stays open to let air in. In this drawing the storeys are squeezed in height and the pipes are drawn larger than life.",
    narrationByVariant: {
      aav: "Every sink, toilet and floor drain in a house empties into pipes that slope down to the city sewer. Each one has a trap that holds a little water to keep sewer gas out. A main stack runs up through the roof and stays open to let air in. This sink also has an air admittance valve, a small one-way valve under the counter. In this drawing the storeys are squeezed in height and the pipes are drawn larger than life.",
    },
    focus: null,
    reveal: ALL,
    camera: { preset: "hero", zoom: 0.43 },
    callouts: [
      { target: "roof_vent", label: "Roof vent", place: "left" },
      { target: "trap", label: "Sink trap", place: "right" },
    ],
    tryOut: null,
  },
  {
    step: 1,
    tab: "Sink",
    title: "Water leaves the sink through the trap",
    narration:
      "When the sink drains, water runs down the tailpiece into the P-trap, the U-shaped bend under the basin. It rises over the bend and runs along the trap arm into the wall, where it joins the main stack at a fitting called a sanitary tee. The arm slopes down about 2 cm for every metre, drawn steeper here. This step counts only the sink draining, so the model has no water falling down the stack.",
    narrationByVariant: {
      aav: "Water from the sink runs down the tailpiece into the P-trap, the U-shaped bend under the basin, then over the bend and along the trap arm to the main stack. The arm slopes down about 2 cm for every metre, drawn steeper here. A pipe rises from the arm to the air admittance valve. A sink alone pulls very little air, so here the model counts no water falling down the stack and the valve stays shut.",
    },
    focus: ["sink", "trap", "trap_arm", "sink_water"],
    accents: { sink: "teal", trap: "orange", trap_arm: "orange", sink_water: "cobalt" },
    reveal: UPPER,
    sim: { waterLs: 0 },
    camera: { preset: "sink", zoom: 0.87 },
    callouts: [
      { target: "trap", label: "P-trap", place: "right" },
      { target: "trap_arm", label: "Trap arm", place: "top" },
    ],
    tryOut: null,
  },
  {
    step: 2,
    tab: "Seal",
    title: "The water left in the trap blocks sewer gas",
    narration:
      "When the water stops, the bend stays full up to the weir, the low point where water spills over into the arm. In this model that leaves a seal of water 50 mm deep between the drain and the room. Sewer gas has gases in it that are harmful to breathe, and this small plug of water is what keeps them out of the house. A toilet has the same kind of seal built into its bowl.",
    narrationByVariant: {
      aav: "When the water stops, the bend stays full up to the weir, the low point where water spills over into the arm. In this model that leaves a seal of water 50 mm deep between the drain and the room. Sewer gas has gases in it that are harmful to breathe, and this plug of water keeps them out. The air admittance valve stays shut here, and it never opens outward, so it does not let sewer gas out either.",
    },
    focus: ["trap", "toilet"],
    accents: { trap: "orange", toilet: "teal" },
    reveal: UPPER,
    sim: { waterLs: 0 },
    camera: { preset: "seal", zoom: 0.98 },
    callouts: [
      { target: "trap", label: "Water seal", place: "bottom" },
      { target: "toilet", label: "Toilet trap", place: "left" },
    ],
    tryOut: null,
  },
  {
    step: 3,
    tab: "Drain",
    title: "Waste falls down the stack and leaves under the floor",
    narration:
      "A toilet flush sends a slug of water down the main stack. At the bottom a long sweep turns it gently into the building drain under the basement floor. The building drain slopes down to the foundation wall and on to the city sewer. A cleanout just above the floor gives a plumber a way into the pipe. The floor drain has its own trap under the floor.",
    narrationByVariant: {
      aav: "A toilet flush sends a slug of water down the main stack. At the bottom a long sweep turns it gently into the building drain under the basement floor. The building drain slopes down to the foundation wall and on to the city sewer. A cleanout just above the floor gives a plumber a way into the pipe. The floor drain has its own trap under the floor. None of this changes with the valve upstairs.",
    },
    focus: ["building_drain", "cleanout", "floor_drain", "stack_water"],
    accents: { building_drain: "orange", cleanout: "teal", floor_drain: "teal", stack_water: "cobalt" },
    reveal: ALL,
    camera: { preset: "drain", zoom: 0.65 },
    callouts: [
      { target: "building_drain", label: "Building drain", place: "top" },
      { target: "cleanout", label: "Cleanout", place: "right" },
    ],
    tryOut: null,
  },
  {
    step: 4,
    tab: "Vent",
    title: "Falling water pulls air in through the roof vent",
    narration:
      "Here the face of the wall comes away to show the stack inside it. Falling water drags air down with it, about 10 litres of air for each litre of water in this model. That air has to come from somewhere, so the stack carries on up through the attic and the roof and stays open to the sky. At 1 L/s of water, 10 L/s of outdoor air comes in at the top and the suction at the sink trap is 130 Pa.",
    narrationByVariant: {
      aav: "Here the face of the wall comes away to show the stack inside it. Falling water drags air down with it, about 10 litres of air for each litre of water in this model. Most of it comes in at the roof vent. Once the suction passes 50 Pa, the valve under the sink opens and lets room air in too. In this model about 6.7 L/s comes from the roof and 3.3 L/s from the valve, and the suction at the trap is 58 Pa.",
    },
    focus: ["roof_vent", "stack", "vent_air", "stack_water", "aav", "room_air"],
    accents: { roof_vent: "orange", stack: "orange", vent_air: "teal", stack_water: "cobalt", aav: "teal", room_air: "teal" },
    reveal: OPEN_ALL,
    camera: { preset: "vent", zoom: 0.44 },
    callouts: [
      { target: "roof_vent", label: "Roof vent", place: "left" },
      { target: "stack", label: "Main stack", place: "left" },
    ],
    tryOut: null,
  },
  {
    step: 5,
    tab: "Suction",
    title: "A narrowed vent lets the suction pull on the seal",
    narration:
      "On very cold days frost can build up inside the top of the vent, and leaves, nests or snow can block it too. Here the vent is 60 per cent open. A smaller opening needs more suction to pass the same air. In this model the suction at the trap rises to 360 Pa and pulls the water down on the sink side until only 13.3 mm of seal is left. You may hear the sink gurgle as this happens.",
    narrationByVariant: {
      aav: "On very cold days frost can build up inside the top of the vent. Here the vent is 60 per cent open. The air admittance valve opens wider and lets in more than half of the air, so in this model the suction only rises to 73 Pa and 42.6 mm of seal is left. A valve only lets air in. It cannot let sewer gas or pressure out, so a house still needs a roof vent on its stack, and codes limit where valves may be used.",
    },
    sim: { ventPct: 60 },
    focus: ["roof_vent", "trap", "vent_air", "aav", "room_air"],
    accents: { roof_vent: "orange", trap: "ember", vent_air: "teal", aav: "teal", room_air: "teal" },
    reveal: OPEN_UPPER,
    camera: { preset: "suction", zoom: 0.65 },
    callouts: [
      { target: "roof_vent", label: "Frost in the vent", place: "left" },
      { target: "trap", label: "Seal pulled down", place: "right" },
    ],
    tryOut: null,
  },
  {
    step: 6,
    tab: "Problems",
    title: "Signs that a drain or vent needs a plumber",
    narration:
      "Gurgling or a loud glug often means the vent cannot keep up. A slow drain is usually hair, grease or soap. At 30 per cent open this model breaks the sink seal. While water falls, room air is pulled down through the empty trap. Once it stops, sewer gas can rise through the low trap, as it does from the dry floor drain here. A smell that keeps coming back needs a licensed plumber. Never mix drain cleaners.",
    narrationByVariant: {
      aav: "Gurgling at a sink or a loud glug after a flush often means the vent cannot keep up. A slow drain is usually hair, grease or soap built up in the trap or pipe. A sewer smell can come from a floor drain whose trap has dried out, as here, or from a valve that has failed. At 30 per cent open this model still keeps 40.7 mm of seal at the sink. A smell that keeps coming back needs a licensed plumber. Never mix drain cleaners.",
    },
    sim: { ventPct: 30 },
    focus: ["trap", "floor_drain", "trap_air", "floor_gas", "stack_water"],
    accents: { trap: "ember", floor_drain: "ember", trap_air: "teal", floor_gas: "ember", stack_water: "cobalt" },
    reveal: OPEN_ALL,
    camera: { preset: "problems", zoom: 0.43 },
    callouts: [
      { target: "floor_drain", label: "Dry floor drain", place: "right" },
      { target: "trap", label: "Sink trap", place: "right" },
    ],
    tryOut: null,
  },
  {
    step: 7,
    tab: "Try it",
    title: "How far the vent can close before the seal runs low",
    narration:
      "In this lesson a trap should keep at least half its seal while water falls, which is 25 mm in this model. Open Tune, keep the water at 1.0 L/s and close the vent a step at a time until you find the last setting that still keeps 25 mm. Changes to drains and vents should be done by a licensed plumber and usually need a permit.",
    narrationByVariant: {
      aav: "In this lesson a trap should keep at least half its seal while water falls, which is 25 mm in this model. Open Tune, keep the water at 1.0 L/s and close the roof vent a step at a time to see how far the valve can carry the load. Remember that a valve cannot let sewer gas or pressure out. Changes to drains and vents should be done by a licensed plumber and usually need a permit.",
    },
    focus: ["roof_vent", "trap", "aav", "stack_water", "vent_air", "room_air"],
    accents: { roof_vent: "orange", trap: "orange", aav: "teal", stack_water: "cobalt", vent_air: "teal", room_air: "teal" },
    reveal: OPEN_ALL,
    camera: { preset: "tryit", zoom: 0.44 },
    callouts: [
      { target: "roof_vent", label: "Roof vent", place: "left" },
      { target: "trap", label: "Sink trap", place: "right" },
    ],
    tryOut: {
      prompt: "Keep Water falling at 1.0 L/s and close the vent as far as you can with the Vent open slider, while the trap still keeps at least 25 mm of seal.",
      checkSrc: "(sim) => sim.waterLs === 1 && sim.mostClosedSafe === true",
      successText: "In this model, with 1.0 L/s of water falling, this is the most closed vent setting where the trap still keeps at least 25 mm of seal. With a valve fitted that can mean a shut roof vent, but a real stack still needs one, because a valve cannot let sewer gas or pressure out.",
    },
  },
];

await buildLesson({
  here: HERE,
  id: "drain-vent",
  title: "How House Drains and Vents Work",
  about: "Traps, stack and roof vent · section cutaway",
  description: "An interactive 3D lesson on how a house's drains, traps and plumbing vent keep water moving and sewer gas out, step by step.",
  home: { href: "../model.html#drains--gravity", label: "Drains" },
  variants: [
    { name: "roof", label: "Roof vent", defaults: { waterLs: 1, ventPct: 100 } },
    { name: "aav", label: "Air admittance valve", defaults: { waterLs: 1, ventPct: 100 } },
  ],
  controls: [
    { id: "waterLs", label: "Water falling", min: 0, max: 2, step: 0.1, unit: "L/s" },
    { id: "ventPct", label: "Vent open", min: 0, max: 100, step: 5, unit: "%" },
  ],
  telemetry: [
    { id: "suctionPa", label: "Suction", formatSrc: "(s) => (s.broken ? `≥ ${s.suctionPa} Pa` : `${s.suctionPa} Pa`)" },
    { id: "sealMm", label: "Seal", formatSrc: "(s) => (s.broken ? `0 mm` : `${s.sealMm.toFixed(1)} mm`)" },
    { id: "ventAirLs", label: "Air in", formatSrc: "(s) => `roof ${s.ventAirLs.toFixed(1)}` + (s.hasValve ? ` · valve ${s.valveAirLs.toFixed(1)}` : ``) + (s.trapAirLs > 0 ? ` · trap ${s.trapAirLs.toFixed(1)}` : ``) + ` L/s`" },
  ],
  steps: STEPS,
});
