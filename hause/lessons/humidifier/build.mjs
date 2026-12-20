#!/usr/bin/env node
// Builds the "humidifier" lesson page into hause/public/lessons/.
//
//   node build.mjs [--out <page.html>] [--no-voice]
//
import { dirname } from "node:path";
import { fileURLToPath } from "node:url";
import { buildLesson } from "../_shared/build-lesson.mjs";

const HERE = dirname(fileURLToPath(import.meta.url));

const ALL_PARTS = [
  "wall", "furnace", "supply_duct", "return_duct", "body", "pad", "tray", "valve", "water_line", "drain", "bypass", "damper",
  "humidistat", "window", "supply_flow", "bypass_flow", "return_flow", "water_flow", "drain_flow",
];

const DRY_END = " Breathing, cooking and bathing add some water back. The humidistat on the return duct reads the air coming back from the rooms and compares it with its setting.";
const GLASS_TEXT =
  "Window glass is usually the coldest surface in a room. Air has a dew point, the temperature at which it can no longer hold all its water vapour. Air leaves water on any surface colder than its dew point, and frost if that surface is below freezing. The colder it is outside, the colder the glass, so the humidity setting has to come down as the weather gets colder.";

const STEPS = [
  {
    step: 0,
    tab: "Overview",
    title: "A wet pad in the path of warm air",
    narration:
      "Heated air in winter is dry. A furnace humidifier puts some water back into it. The one drawn here is a bypass humidifier, a common kind. It is a shallow box on the return duct with a wet pad inside, called a water panel. Its cover is off here, and so are the furnace doors at the lower left, so the blower and the burner box show. Warm air crosses over from the supply plenum on top of the furnace, through the round bypass duct and the pad, and picks up water vapour. Orange shows warm supply air, violet shows air coming back from the rooms, and blue shows water.",
    focus: null,
    reveal: ALL_PARTS,
    camera: { preset: "hero", zoom: 0.88 },
    callouts: [
      { target: "pad", label: "Water panel", place: "right" },
      { target: "bypass", label: "Bypass duct", place: "bottom" },
    ],
    tryOut: null,
  },
  {
    step: 1,
    tab: "Dry air",
    title: "Winter air is dry because cold air holds little water",
    narration:
      "Cold air can hold very little water vapour. On this mild winter day it is minus 5 degrees Celsius outside. Warmed to 21 degrees indoors, in this model that air has a relative humidity of about 12 percent. Relative humidity is how much water vapour the air holds, as a share of the most it could hold at that temperature." +
      DRY_END + " With only the household's water, this house would sit near 21 percent. The setting here is 35 percent, so the humidifier adds about 9.4 litres of water a day.",
    narrationByVariant: {
      cold:
        "Cold air can hold very little water vapour. In this cold snap it is minus 25 degrees Celsius outside. Warmed to 21 degrees indoors, in this model that air has a relative humidity of about 2 percent. Relative humidity is how much water vapour the air holds, as a share of the most it could hold at that temperature." +
        DRY_END + " With only the household's water, this house would sit near 11 percent. The setting here is 20 percent, so the humidifier adds about 5.7 litres of water a day.",
    },
    focus: ["humidistat", "return_duct", "return_flow"],
    accents: { humidistat: "orange", return_duct: "orange", return_flow: "orange" },
    reveal: ALL_PARTS,
    camera: { preset: "dry", zoom: 0.86 },
    callouts: [
      { target: "humidistat", label: "Humidistat", place: "top" },
      { target: "return_duct", label: "Return duct", place: "right" },
    ],
    tryOut: null,
  },
  {
    step: 2,
    tab: "Water",
    title: "The humidistat opens a water valve while the furnace heats",
    narration:
      "When the air coming back is drier than the setting, the humidistat calls for water. It is wired through the furnace, so the call only gets through while the furnace is heating. An electric valve, called a solenoid valve, then opens. Water runs up a thin tube to a tray above the pad. The tray spreads it out, and it trickles down through the pad. In this model 10 litres an hour go onto the pad while the valve is open.",
    focus: ["humidistat", "valve", "water_line", "tray", "water_flow"],
    accents: { humidistat: "orange", valve: "orange", water_line: "orange", tray: "orange", water_flow: "orange" },
    reveal: ALL_PARTS,
    camera: { preset: "water", zoom: 1.06 },
    callouts: [
      { target: "valve", label: "Solenoid valve", place: "right" },
      { target: "tray", label: "Distribution tray", place: "top" },
    ],
    tryOut: null,
  },
  {
    step: 3,
    tab: "Air",
    title: "Warm air takes a shortcut through the wet pad",
    narration:
      "The blower keeps the supply side above room pressure and the return side below it. The bypass duct joins the two, so some warm air takes the shortcut through the wet pad. About 2 litres of water an hour evaporate into it. That takes heat, so in this model the air goes in at 48 degrees Celsius and comes out near 32. The damp air then goes through the furnace and out to the rooms. The damper is open for winter and closed for summer.",
    focus: ["bypass", "damper", "pad", "bypass_flow", "supply_flow"],
    accents: { bypass: "orange", damper: "orange", pad: "orange", bypass_flow: "orange", supply_flow: "orange" },
    reveal: ALL_PARTS,
    camera: { preset: "bypass", zoom: 0.96 },
    callouts: [
      { target: "bypass", label: "Bypass duct", place: "bottom" },
      { target: "damper", label: "Damper", place: "top" },
    ],
    tryOut: null,
  },
  {
    step: 4,
    tab: "Drain",
    title: "The extra water rinses the pad and runs to the drain",
    narration:
      "Only part of the water evaporates. In this model 8 of every 10 litres run on down the pad, into a pan, and out through a hose to the floor drain. That is on purpose. Tap water carries dissolved minerals, and they stay behind when water evaporates. The water running down the pad carries much of them away. Some still build up on the pad as a hard crust, so the pad is a part that gets replaced.",
    focus: ["drain", "pad", "drain_flow", "water_flow"],
    accents: { drain: "orange", pad: "orange", drain_flow: "orange", water_flow: "orange" },
    reveal: ALL_PARTS,
    camera: { preset: "drain", zoom: 1.02 },
    callouts: [
      { target: "drain", label: "Drain hose", place: "right" },
      { target: "pad", label: "Water panel", place: "right" },
    ],
    tryOut: null,
  },
  {
    step: 5,
    tab: "Try it",
    title: "Why the setting comes down when it gets colder",
    narration:
      GLASS_TEXT +
      " Here it is minus 5 degrees Celsius outside and the setting is 35 percent. The coldest part of the glass is at 8 degrees and the dew point is 5, so the glass is dry. Keep the setting where it is. Open Tune and lower Outdoor until water or frost forms on the window.",
    narrationByVariant: {
      cold:
        GLASS_TEXT +
        " Here it is minus 25 degrees Celsius outside and the setting is 20 percent. The coldest part of the glass is at minus 2 degrees and the dew point is about minus 3, so the glass is dry. Keep the setting where it is. Open Tune and lower Outdoor until frost forms on the window.",
    },
    variant: "mild",
    focus: ["humidistat", "window", "pad", "water_flow"],
    accents: { humidistat: "orange", window: "orange", pad: "orange", water_flow: "orange" },
    reveal: ALL_PARTS,
    camera: { preset: "glass", zoom: 0.88 },
    callouts: [
      { target: "humidistat", label: "Humidistat", place: "top" },
      { target: "window", label: "Window glass", place: "right" },
    ],
    tryOut: {
      prompt: "Keep the Humidity setting and lower Outdoor in Tune until water or frost forms on the window.",
      checkSrc: "(sim) => sim.windowWet === true && sim.setAtPreset === true",
      successText: "In this model, with the setting kept where it was, the coldest part of the glass is now colder than the dew point of the indoor air, so water or frost forms on the window.",
    },
  },
];

await buildLesson({
  here: HERE,
  id: "humidifier",
  title: "How a Furnace Humidifier Works",
  about: "Bypass humidifier on the ductwork · cutaway",
  description: "An interactive 3D lesson on how a bypass humidifier on the furnace ductwork adds moisture to a house in winter, step by step.",
  home: { href: "../model.html#ventilation--air-quality", label: "Ventilation" },
  variants: [
    { name: "mild", label: "Mild winter day", defaults: { outdoorC: -5, setRhPct: 35 } },
    { name: "cold", label: "Cold snap", defaults: { outdoorC: -25, setRhPct: 20 } },
  ],
  controls: [
    { id: "outdoorC", label: "Outdoor", min: -35, max: 5, step: 1, unit: "°C" },
    { id: "setRhPct", label: "Humidity setting", min: 10, max: 50, step: 1, unit: "%" },
  ],
  telemetry: [
    { id: "addLpd", label: "Water added", formatSrc: "(s) => s.humidifierOn ? `${s.addLpd} L/day` : `0 L/day · off`" },
    { id: "dewPointC", label: "Dew point", formatSrc: "(s) => `${s.dewPointC} °C`" },
    { id: "glassTempC", label: "Glass", formatSrc: "(s) => `${s.glassTempC} °C · ${s.windowWet ? (s.windowFrost ? `frost` : `wet`) : `dry`}`" },
  ],
  steps: STEPS,
});
