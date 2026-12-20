#!/usr/bin/env node
// Builds the "window" lesson page into hause/public/lessons/.
//
//   node build.mjs [--out <page.html>] [--no-voice]
//
import { dirname } from "node:path";
import { fileURLToPath } from "node:url";
import { buildLesson } from "../_shared/build-lesson.mjs";

const HERE = dirname(fileURLToPath(import.meta.url));

// The wall, the window and the room around it. Fog between the panes and mould on the stool show only on the
// what goes wrong step.
const ALL_PARTS = [
  "floor", "cladding", "framing", "insulation", "air_barrier", "drywall", "trim", "sill_pan", "foam", "tape",
  "frame", "sash", "bead", "panes", "inner_pane", "lowe", "argon", "spacer", "register",
  "heat_map", "condensation", "cold_air", "warm_air",
];
// The layers step lifts the room-side pane and the glazing bead away, so the inside of the sealed unit shows.
const LIFTED = ["inner_pane", "bead", "heat_map", "condensation", "cold_air", "warm_air"];
const LAYERS = ALL_PARTS.filter((p) => !LIFTED.includes(p));
// The dew point step leaves the cool air off, so the warm air from the register and its label read clearly.
const DEW = ALL_PARTS.filter((p) => p !== "cold_air");
// The heat map is left off here, so the fog between the panes shows through the room-side pane.
const PROBLEMS = [...ALL_PARTS.filter((p) => p !== "heat_map"), "fog", "mould"];

const STEPS = [
  {
    step: 0,
    tab: "Overview",
    title: "A window is the coldest part of a winter wall",
    narration:
      "This is a slice through an outside wall and its window on a cold night, seen from the room. The layers are drawn thicker than real and the window shorter, so everything fits. The colours on the glass show how warm its inside surface is, from red near room temperature to dark blue near 0 °C.",
    focus: null,
    reveal: ALL_PARTS,
    camera: { preset: "hero", zoom: 0.8 },
    callouts: [
      { target: "inner_pane", label: "Sealed glass unit", place: "left" },
      { target: "register", label: "Heat register", place: "right" },
    ],
    tryOut: null,
  },
  {
    step: 1,
    tab: "Glass and gas",
    title: "Panes, gas and a coating slow the heat",
    narration:
      "Glass alone lets heat out fast. This sealed unit holds two panes apart with argon gas between them, which slows heat more than air does. A low-e coating, a thin metal or metal-oxide film too thin to see, reflects heat back toward the room. At the preset, -25 °C outdoors, the middle of the glass loses 73.6 watts per square metre.",
    narrationByVariant: {
      triple:
        "Glass alone lets heat out fast. This sealed unit holds three panes apart with two gaps of argon gas, which slows heat more than air does. Two low-e coatings, thin metal or metal-oxide films too thin to see, reflect heat back toward the room. At the preset, -25 °C outdoors, the middle of the glass loses 36.8 watts per square metre.",
    },
    focus: ["panes", "inner_pane", "lowe", "argon", "heat_map"],
    accents: { panes: "cobalt", inner_pane: "cobalt", lowe: "orange", argon: "teal", heat_map: "orange" },
    reveal: ALL_PARTS,
    camera: { preset: "glass", zoom: 0.8 },
    callouts: [
      { target: "lowe", label: "Low-e coating", place: "top" },
      { target: "argon", label: "Argon gas", place: "left" },
    ],
    tryOut: null,
  },
  {
    step: 2,
    tab: "Frame and gap",
    title: "The frame, and the gap around it",
    narration:
      "The vinyl frame and sash are hollow, with chambers that trap air. Spray foam that swells only a little fills the gap between the frame and the wall. Tape joins the frame to the wall's air barrier, so room air cannot leak past. Under the window, a sloped sill pan sends any water that gets in back outdoors.",
    focus: ["frame", "sash", "foam", "tape", "sill_pan", "air_barrier"],
    accents: { frame: "teal", sash: "teal", foam: "orange", tape: "cobalt", sill_pan: "orange", air_barrier: "cobalt" },
    reveal: ALL_PARTS,
    camera: { preset: "frame", zoom: 0.8 },
    callouts: [
      { target: "foam", label: "Spray foam", place: "top" },
      { target: "sill_pan", label: "Sloped sill pan", place: "left" },
    ],
    tryOut: null,
  },
  {
    step: 3,
    tab: "Inside the unit",
    title: "Inside the sealed unit",
    narration:
      "Here the room-side pane and the glazing bead, the strip that holds it, are lifted away. A spacer bar runs round the edge and keeps the panes apart. Sealant bonds it to the glass, so the argon stays in and damp air stays out. This warm-edge spacer lets less heat through than metal. Drying beads inside it soak up moisture.",
    narrationByVariant: {
      triple:
        "The room-side pane and the glazing bead that holds it are lifted away, so the middle pane shows. Spacer bars keep the panes apart, and sealant bonds them to the glass so the argon stays in. These warm-edge spacers let less heat through than metal. Drying beads inside soak up moisture.",
    },
    focus: ["spacer", "argon", "panes"],
    accents: { spacer: "orange", argon: "teal", panes: "cobalt" },
    reveal: LAYERS,
    camera: { preset: "layers", zoom: 0.8 },
    callouts: [
      { target: "spacer", label: "Warm-edge spacer", place: "bottom" },
      { target: "argon", label: "Argon gas", place: "left" },
    ],
    tryOut: null,
  },
  {
    step: 4,
    tab: "Bottom edge",
    title: "The coldest spot is the bottom edge",
    narration:
      "The glass is coldest at its edges, where heat slips out through the spacer and frame. The bottom edge is coldest of all, because air cooled by the glass, shown in blue, gets colder as it slides down. At the preset the middle of the glass is 11.8 °C, but the bottom edge is only 4.9 °C.",
    narrationByVariant: {
      triple:
        "The glass is coldest at its edges, where heat slips out through the spacer and frame. The bottom edge is coldest of all, because air cooled by the glass, shown in blue, gets colder as it slides down. At the preset the middle of the glass is 16.4 °C and the bottom edge 10.7 °C.",
    },
    focus: ["heat_map", "cold_air", "inner_pane"],
    accents: { heat_map: "orange", cold_air: "cobalt", inner_pane: "cobalt" },
    reveal: ALL_PARTS,
    camera: { preset: "edge", zoom: 0.8 },
    callouts: [
      { target: "heat_map", label: "Coldest edge", place: "left" },
      { target: "cold_air", label: "Cool air sinking", place: "right" },
    ],
    tryOut: null,
  },
  {
    step: 5,
    tab: "Dew point",
    title: "Humid air leaves water on cold glass",
    narration:
      "Water vapour in room air turns to water on a surface colder than its dew point. At 21 °C and 40 % humidity the dew point is 6.9 °C. At the preset, -25 °C outdoors, the bottom edge is 4.9 °C, colder than that, so water forms there. If the glass were below 0 °C, it would be frost. Warm air from the register helps keep glass warmer.",
    narrationByVariant: {
      triple:
        "Water vapour in room air turns to water on a surface colder than its dew point. At 21 °C and 40 % humidity the dew point is 6.9 °C. At the preset, -25 °C outdoors, the bottom edge is 10.7 °C, warmer than that, so this glass stays dry. Warm air from the register helps keep glass warmer.",
    },
    focus: ["condensation", "heat_map", "warm_air", "register"],
    accents: { condensation: "cobalt", heat_map: "orange", warm_air: "orange", register: "orange" },
    reveal: DEW,
    camera: { preset: "dew", zoom: 0.8 },
    callouts: [
      { target: "heat_map", label: "Bottom edge", place: "left" },
      { target: "warm_air", label: "Warm air", place: "right" },
    ],
    tryOut: null,
  },
  {
    step: 6,
    tab: "What goes wrong",
    title: "What goes wrong at a window",
    narration:
      "Water or frost on the glass means the room is too humid for the cold, or blinds trap cold air there. Dripping water can rot sills and grow mould. Fog between the panes means the seal failed. It cannot be wiped off, and a window installer must replace the unit. A gap never sealed lets drafts in, and with no sill pan, rain can soak the wall.",
    focus: ["fog", "mould"],
    accents: { fog: "orange", mould: "ember" },
    reveal: PROBLEMS,
    camera: { preset: "problems", zoom: 0.8 },
    callouts: [
      { target: "fog", label: "Fog between panes", place: "left" },
      { target: "mould", label: "Mould", place: "right" },
    ],
    tryOut: null,
  },
  {
    step: 7,
    tab: "Try it",
    title: "How humid can a room be on a cold night?",
    narration:
      "In deep cold the bottom edge of the glass limits how humid a room can be without water forming on the glass. Lower humidity and air moving across the glass both help. Real windows often need lower humidity than this model shows. This lesson is not a repair guide. Open Tune, set Outdoors to -25 °C, and find the highest humidity that keeps the bottom edge dry.",
    focus: ["heat_map", "condensation", "cold_air"],
    accents: { heat_map: "orange", condensation: "cobalt", cold_air: "cobalt" },
    reveal: ALL_PARTS,
    camera: { preset: "tryit", zoom: 0.8 },
    callouts: [
      { target: "heat_map", label: "Bottom edge", place: "left" },
    ],
    tryOut: {
      prompt: "Set Outdoors to -25 °C, then find the highest Humidity that keeps the bottom edge of the glass dry.",
      checkSrc: "(sim) => sim.outdoorC === -25 && sim.atDryLimit === true",
      successText: "In this model, at -25 °C outdoors, this is the highest humidity that keeps the bottom edge above the dew point.",
    },
  },
];

await buildLesson({
  here: HERE,
  id: "window",
  title: "Inside a Window in Winter",
  about: "Window in an outside wall · section view",
  description: "An interactive 3D lesson on how a modern window keeps heat in, why its glass gets cold at the bottom edge, and why humidity must come down in deep cold.",
  home: { href: "../model.html#structure--window", label: "Structure" },
  variants: [
    { name: "double", label: "Double-pane", defaults: { outdoorC: -25, humidityPct: 40 } },
    { name: "triple", label: "Triple-pane", defaults: { outdoorC: -25, humidityPct: 40 } },
  ],
  controls: [
    { id: "outdoorC", label: "Outdoors", min: -40, max: 10, step: 1, unit: "°C" },
    { id: "humidityPct", label: "Humidity", min: 15, max: 60, step: 1, unit: "%" },
  ],
  telemetry: [
    { id: "edgeC", label: "Bottom edge", formatSrc: "(s) => `${s.edgeC} °C · ${s.surface}`" },
    { id: "dewPointC", label: "Dew point", formatSrc: "(s) => `${s.dewPointC} °C`" },
    { id: "heatLossW", label: "Heat loss", formatSrc: "(s) => `${s.heatLossW} W/m²`" },
  ],
  steps: STEPS,
});
