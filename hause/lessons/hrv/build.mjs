#!/usr/bin/env node
// Builds the "hrv" lesson page into hause/public/lessons/.
//
//   node build.mjs [--out <page.html>] [--no-voice]
//
import { dirname } from "node:path";
import { fileURLToPath } from "node:url";
import { buildLesson } from "../_shared/build-lesson.mjs";

const HERE = dirname(fileURLToPath(import.meta.url));

const ALL_PARTS = ["cabinet", "core", "fresh_filter", "stale_filter", "supply_fan", "exhaust_fan", "duct_exhaust", "duct_outdoor", "duct_stale", "duct_supply", "damper", "drain", "fresh_flow", "stale_flow"];

const OVERVIEW_TEXT =
  "A newer house is built airtight to save heat, so it cannot count on leaks for fresh air. A heat recovery ventilator, or HRV, does that job on purpose. It sends stale indoor air out and brings outdoor air in, and it passes most of the heat from one to the other on the way. Here the front cover is off. The diamond in the middle is the heat exchange core.";

const CORE_TEXT =
  "The core is a stack of thin plates. Fresh air runs through every second gap, and stale air runs through the gaps in between, at right angles. The front layer is cut back here so you can see the one behind it. The two streams stay in their own gaps, but heat passes through the plates from the warmer stream to the cooler one.";

const WATER_TEXT =
  "In cold weather the stale air cools in the core, and some of its water vapour turns to liquid. The water runs into a pan and out through a drain tube.";
const FROST_TEXT =
  "In deep cold weather, the water can freeze inside the core. The unit then shuts a damper on the outdoor air for a few minutes at a time, and warm indoor air melts the frost. A close relative, the energy recovery ventilator or ERV, also passes some moisture between the two streams.";

const STEPS = [
  {
    step: 0,
    tab: "Overview",
    title: "Fresh air in, stale air out, most of the heat kept",
    narration: OVERVIEW_TEXT + " In this drawing, fresh outdoor air is green and stale indoor air is tan, fading to violet-grey as the core cools it.",
    narrationByVariant: {
      summer: OVERVIEW_TEXT + " In this drawing, fresh outdoor air is green and stale indoor air is tan.",
    },
    focus: null,
    reveal: ALL_PARTS,
    camera: { preset: "hero", zoom: 1.0 },
    callouts: [
      { target: "core", label: "Core", place: "top" },
      { target: "supply_fan", label: "Fan", place: "right" },
    ],
    tryOut: null,
  },
  {
    step: 1,
    tab: "Stale air",
    title: "Stale air is pulled from the bathrooms and the kitchen",
    narration:
      "Ducts collect damp, stale air from the bathrooms, the kitchen and the laundry. It arrives at a collar on the warm side of the cabinet, passes a filter and crosses the core. The exhaust fan sits after the core. It pulls the air through and pushes it up an insulated duct to a hood on the outside wall.",
    focus: ["duct_stale", "stale_filter", "exhaust_fan", "duct_exhaust", "stale_flow"],
    accents: { duct_stale: "orange", stale_filter: "orange", exhaust_fan: "orange", duct_exhaust: "orange", stale_flow: "gold" },
    reveal: ALL_PARTS,
    camera: { preset: "stale", zoom: 1.0 },
    callouts: [
      { target: "duct_stale", label: "Stale air from the house", place: "top" },
      { target: "duct_exhaust", label: "Stale air to outside", place: "top" },
    ],
    tryOut: null,
  },
  {
    step: 2,
    tab: "Fresh air",
    title: "Fresh outdoor air comes in through a hood and a filter",
    narration:
      "A second hood on the outside wall lets outdoor air in. It arrives at a collar on the cold side and passes a filter before the core, so dust and insects stay out of the plates. The supply fan sits after the core and pushes the air on to the bedrooms and living areas. Outside defrost, both fans move the same amount of air. The readout at the top shows how warm the fresh air is when it enters the house.",
    focus: ["duct_outdoor", "fresh_filter", "supply_fan", "duct_supply", "fresh_flow"],
    accents: { duct_outdoor: "orange", fresh_filter: "orange", supply_fan: "orange", duct_supply: "orange", fresh_flow: "teal" },
    reveal: ALL_PARTS,
    camera: { preset: "fresh", zoom: 1.0 },
    callouts: [
      { target: "duct_outdoor", label: "Fresh air from outside", place: "top" },
      { target: "duct_supply", label: "Fresh air to the house", place: "top" },
    ],
    tryOut: null,
  },
  {
    step: 3,
    tab: "Core",
    title: "The two streams cross in the core, each in its own gaps",
    narration: CORE_TEXT + " At the Winter setting the outdoor air arrives at minus 5 degrees Celsius and leaves the core at 14.5 degrees.",
    narrationByVariant: {
      summer: CORE_TEXT + " At the Summer setting the heat goes the other way. Outdoor air arrives at 25 degrees Celsius and leaves the core at 22 degrees.",
    },
    focus: ["core", "fresh_flow", "stale_flow"],
    accents: { core: "orange", fresh_flow: "teal", stale_flow: "gold" },
    reveal: ALL_PARTS,
    camera: { preset: "core", zoom: 1.1 },
    callouts: [{ target: "core", label: "Core plates", place: "top" }],
    tryOut: null,
  },
  {
    step: 4,
    tab: "Drain",
    title: "Water drains away, and deep cold brings on defrost",
    narration: WATER_TEXT + " " + FROST_TEXT,
    narrationByVariant: {
      summer: WATER_TEXT + " At the Summer setting the stale air warms up in the core instead, so no water forms and the drain stays dry. " + FROST_TEXT,
    },
    focus: ["drain", "damper", "core"],
    accents: { drain: "orange", damper: "orange", core: "orange" },
    reveal: ALL_PARTS,
    camera: { preset: "drain", zoom: 1.1 },
    callouts: [
      { target: "drain", label: "Drain tube with trap", place: "left" },
      { target: "damper", label: "Defrost damper", place: "top" },
    ],
    tryOut: null,
  },
  {
    step: 5,
    tab: "Try it",
    title: "Why less fresh air arrives in a cold snap",
    narration:
      "In cold weather, the colder it gets outside, the more heat the core recovers while fresh air is flowing. Past a certain point the unit has to spend part of its time defrosting, so less fresh air reaches the house on average. That is a normal part of how an HRV runs. Open Tune and lower the outdoor temperature to see it happen.",
    focus: ["damper", "core", "duct_supply", "fresh_flow", "stale_flow"],
    accents: { damper: "orange", core: "orange", duct_supply: "orange", fresh_flow: "teal", stale_flow: "gold" },
    reveal: ALL_PARTS,
    camera: { preset: "defrost", zoom: 1.0 },
    callouts: [
      { target: "damper", label: "Defrost damper", place: "top" },
      { target: "duct_supply", label: "Fresh air to the house", place: "top" },
    ],
    tryOut: {
      prompt: "Lower Outdoor in Tune until the unit starts to defrost.",
      checkSrc: "(sim) => sim.defrostOn === true",
      successText: "In this model, at minus 10 degrees Celsius or colder the unit defrosts part of the time, so less fresh air reaches the house on average.",
    },
  },
];

await buildLesson({
  here: HERE,
  id: "hrv",
  title: "How an HRV Brings in Fresh Air",
  about: "Heat recovery ventilator · front cover removed",
  description: "An interactive 3D lesson on how a heat recovery ventilator swaps stale indoor air for fresh outdoor air and keeps most of the heat, step by step.",
  home: { href: "../model.html#ventilation--hrv", label: "Ventilation" },
  variants: [
    { name: "winter", label: "Winter", defaults: { outdoorC: -5, airflowLs: 60 } },
    { name: "summer", label: "Summer", defaults: { outdoorC: 25, airflowLs: 60 } },
  ],
  controls: [
    { id: "outdoorC", label: "Outdoor", min: -35, max: 30, step: 1, unit: "°C" },
    { id: "airflowLs", label: "Airflow", min: 20, max: 100, step: 10, unit: "L/s" },
  ],
  telemetry: [
    { id: "supplyTempC", label: "Enters house at", formatSrc: "(s) => s.defrostOn ? `${s.supplyTempC} °C · defrost ${s.defrostPct} % of the time` : `${s.supplyTempC} °C`" },
    { id: "heatRecoveredKW", label: "Heat recovered", formatSrc: "(s) => s.heatRecoveredKW < 0 ? `${-s.heatRecoveredKW} kW cooling` : s.defrostOn ? `${s.heatRecoveredKW} kW between defrosts` : `${s.heatRecoveredKW} kW`" },
    { id: "recoveredPct", label: "Recovery", formatSrc: "(s) => `${s.recoveredPct} %`" },
  ],
  steps: STEPS,
});
