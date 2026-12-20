#!/usr/bin/env node
// Builds the "gas-fireplace" lesson page into hause/public/lessons/.
//
// Focus colours: in each step the part the step is about gets the lime focus accent ("orange"); a second
// part named in a callout gets gold; hot things get ember. No step has two lime parts.
//
//   node build.mjs [--out <page.html>] [--no-voice]
//
import { dirname } from "node:path";
import { fileURLToPath } from "node:url";
import { buildLesson } from "../_shared/build-lesson.mjs";

const HERE = dirname(fileURLToPath(import.meta.url));

// The fireplace itself, with its vent and the flows through it.
const UNIT_PARTS = ["cabinet", "firebox", "glass", "burner", "pilot", "gas_valve", "fan", "power", "vent", "exhaust", "outdoor_air", "room_air"];
// Everything: the wall, the safety screen and the heat given off by the glass as well.
const ALL_PARTS = [...UNIT_PARTS, "wall", "screen", "radiant"];
// The close-up of the pilot and gas valve shows only the fireplace: no screen, so the pilot shows clearly through
// the glass, and only a short fading stub of the vent, so nothing runs up under the step tabs.
const IGNITE_PARTS = ["cabinet", "firebox", "glass", "burner", "pilot", "gas_valve", "fan", "power", "vent_stub"];
// The close-up of the glass: the fireplace with its screen and the heat it gives the room, the vent cut short.
const GLASS_PARTS = ["cabinet", "firebox", "glass", "burner", "pilot", "gas_valve", "fan", "power", "vent_stub", "screen", "radiant", "room_air"];

const STEPS = [
  {
    step: 0,
    tab: "Overview",
    title: "A sealed box of fire set against an outside wall",
    narration:
      "A direct-vent gas fireplace burns natural gas inside a sealed steel box called the firebox. A glass panel, sealed in place, closes its front. One pipe through the outside wall brings in outdoor air for the flame and takes the exhaust out. Here the right side of the fireplace and the lower grille are removed, the vent pipe and its cap are cut open, and a slice of the wall is cut away so you can see the pipe pass through it.",
    focus: null,
    reveal: ALL_PARTS,
    camera: { preset: "hero", zoom: 0.7 },
    callouts: [
      { target: "glass", label: "Sealed glass front", place: "left" },
      { target: "vent", label: "Vent through the wall", place: "right" },
    ],
    tryOut: null,
  },
  {
    step: 1,
    tab: "Air",
    title: "The fire never shares air with the room",
    narration:
      "The vent is a pipe inside a pipe. Hot exhaust rises from the flames and leaves through the inner pipe. Outdoor air comes in through the space between the two pipes, fills a sealed box around the firebox, and enters the firebox under the logs. On the way in, the hot inner pipe warms it a little. This is called sealed combustion. The flame takes no air from the room, and while the glass, its seals and the vent pipe joints are whole, the exhaust stays out of the room.",
    focus: ["vent", "exhaust", "outdoor_air"],
    accents: { vent: "orange", exhaust: "ember", outdoor_air: "teal" },
    reveal: ALL_PARTS,
    camera: { preset: "air", zoom: 0.7 },
    callouts: [
      { target: "vent", label: "Pipe inside a pipe", place: "right" },
      { target: "outdoor_air", label: "Outdoor air in", place: "right" },
    ],
    tryOut: null,
  },
  {
    step: 2,
    tab: "Flame",
    title: "A pilot lights the burner and a sensor watches the flame",
    narration:
      "Gas comes from the house supply through a shut-off valve to the gas valve under the firebox. To start, a spark igniter lights a small pilot flame. A flame sensor sits in that pilot flame. Only while the sensor feels flame does the gas valve send gas to the main burner, where the pilot lights it. If the pilot flame goes out, the sensor can no longer feel it and the valve shuts off the gas. The burner flames play over ceramic logs. The flame setting changes how much gas burns.",
    focus: ["pilot", "gas_valve"],
    accents: { pilot: "orange", gas_valve: "gold" },
    reveal: IGNITE_PARTS,
    camera: { preset: "ignite", zoom: 1.05 },
    callouts: [
      { target: "pilot", label: "Pilot and flame sensor", place: "top" },
      { target: "gas_valve", label: "Gas valve", place: "left" },
    ],
    tryOut: null,
  },
  {
    step: 3,
    tab: "Heat",
    title: "Heat leaves through the glass, around the firebox and up the vent",
    narration:
      "Heat leaves three ways. The hot glass sends heat straight out to the room. Most of the heat that leaves through the glass is radiant heat, like sunshine on your skin. The fan pushes room air around the outside of the sealed firebox and back out through the louvre above the glass. The rest goes up the vent. At the Fan on preset the model burns 6.16 kilowatts of gas: 1.54 leave through the glass, 2.77 warm the room air and 1.85 go up the vent. That is 70 percent to the room.",
    narrationByVariant: {
      fanOff:
        "Heat leaves three ways. The hot glass sends heat straight out to the room. Most of the heat that leaves through the glass is radiant heat, like sunshine on your skin. With the fan stopped, room air only drifts slowly around the sealed firebox and out through the louvre. The rest goes up the vent. At the Fan off preset the model burns 6.16 kilowatts of gas: 1.54 leave through the glass, 2.16 warm the room air and 2.46 go up the vent. That is 60 percent to the room.",
    },
    focus: ["glass", "radiant", "fan", "room_air"],
    accents: { glass: "ember", radiant: "ember", fan: "orange", room_air: "orange" },
    reveal: ALL_PARTS,
    camera: { preset: "heat", zoom: 0.67 },
    callouts: [
      { target: "fan", label: "Fan", place: "right" },
      { target: "room_air", label: "Warmed room air", place: "right" },
    ],
    tryOut: null,
  },
  {
    step: 4,
    tab: "Hot glass",
    title: "The glass gets hot enough to burn",
    narration:
      "The glass front gets very hot. In this model it reaches about 181 degrees Celsius at the preset flame, and 225 at the highest flame. Real glass can run even hotter. Touching glass that hot burns skin at once, and the glass stays hot for a long time after the flame goes out. That is why a fine mesh safety screen sits in front of it. Newer fireplaces come with one. If yours has none, ask a gas fitter about adding one. Keep the screen in place, keep children and pets away, and never touch the glass.",
    focus: ["glass", "screen"],
    accents: { glass: "orange", screen: "gold" },
    reveal: GLASS_PARTS,
    camera: { preset: "glass", zoom: 0.95 },
    callouts: [
      { target: "glass", label: "Glass front", place: "left" },
      { target: "screen", label: "Safety screen", place: "right" },
    ],
    tryOut: null,
  },
  {
    step: 5,
    tab: "Try it",
    title: "Why the room gets less heat when the fan stops",
    narration:
      "On many fireplaces the flame keeps burning when the fan stops, for example in a power cut. Less of the heat then reaches the room, and more goes up the vent. At the Fan off preset the room gets 3.7 kilowatts, against 4.31 with the fan running. Open Tune and raise Flame until the room gets 4.31 kilowatts again with the fan still stopped. Watch the glass temperature as you go. In a real fireplace the glass also gets hotter when the fan stops.",
    narrationByVariant: {
      fanOn:
        "On many fireplaces the flame keeps burning when the fan stops, for example in a power cut. Less of the heat then reaches the room, and more goes up the vent. At the Fan on preset the room gets 4.31 kilowatts. Open Tune and set Fan to 0, and the room gets only 3.7. Then raise Flame until the room gets 4.31 kilowatts again with the fan still stopped. Watch the glass temperature as you go. In a real fireplace the glass also gets hotter when the fan stops.",
    },
    variant: "fanOff",
    focus: ["fan", "room_air", "exhaust", "vent"],
    accents: { fan: "orange", room_air: "orange", exhaust: "ember", vent: "gold" },
    reveal: ALL_PARTS,
    camera: { preset: "tryit", zoom: 0.66 },
    callouts: [
      { target: "fan", label: "Fan", place: "right" },
      { target: "vent", label: "Heat up the vent", place: "right" },
    ],
    tryOut: {
      prompt: "With Fan at 0 in Tune, raise Flame until at least 4.31 kilowatts reach the room.",
      checkSrc: "(sim) => sim.heatMatched === true",
      successText: "In this model the fan is stopped and at least 4.31 kilowatts reach the room again. That takes a flame of 82 percent or more instead of 70, so more gas burns and the glass runs hotter, at 200 degrees Celsius or more.",
    },
  },
];

await buildLesson({
  here: HERE,
  id: "gas-fireplace",
  title: "How a Direct-Vent Gas Fireplace Works",
  about: "Direct-vent gas fireplace · cutaway through the wall",
  description: "An interactive 3D lesson on how a direct-vent gas fireplace burns sealed off from the room and where its heat goes, step by step.",
  home: { href: "../model.html#luxury--fireplace", label: "Comforts" },
  variants: [
    { name: "fanOn", label: "Fan on", defaults: { flamePct: 70, fanPct: 100 } },
    { name: "fanOff", label: "Fan off", defaults: { flamePct: 70, fanPct: 0 } },
  ],
  controls: [
    { id: "flamePct", label: "Flame", min: 50, max: 100, step: 1, unit: "%" },
    { id: "fanPct", label: "Fan", min: 0, max: 100, step: 10, unit: "%" },
  ],
  telemetry: [
    { id: "roomKW", label: "To the room", formatSrc: "(s) => `${s.roomKW} of ${s.inputKW} kW`" },
    { id: "ventKW", label: "Up the vent", formatSrc: "(s) => `${s.ventKW} kW`" },
    { id: "glassC", label: "Glass", formatSrc: "(s) => `${s.glassC} °C`" },
  ],
  steps: STEPS,
});
