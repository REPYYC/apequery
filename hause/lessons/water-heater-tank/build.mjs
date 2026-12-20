#!/usr/bin/env node
// Builds the "water-heater-tank" lesson page into hause/public/lessons/.
//
//   node build.mjs [--out <page.html>] [--no-voice]
//
import { dirname } from "node:path";
import { fileURLToPath } from "node:url";
import { buildLesson } from "../_shared/build-lesson.mjs";

const HERE = dirname(fileURLToPath(import.meta.url));

const ALL_PARTS = ["jacket", "tank", "water", "cold_inlet", "dip_tube", "hot_outlet", "convection", "flue", "draft_hood", "burner", "gas_valve", "anode", "relief_valve", "drain_valve", "flue_flow", "room_air"];

const STEPS = [
  {
    step: 0,
    tab: "Overview",
    title: "A tank of water with a gas burner underneath",
    narration:
      "A tank water heater keeps about 190 litres of water hot and ready, day and night. Here a wedge is cut out of the front so you can see inside. A gas burner sits under the tank. Its exhaust rises through a pipe up the middle, called the flue. The water is drawn in layers, hot at the top and cold at the bottom.",
    focus: null,
    reveal: ALL_PARTS,
    camera: { preset: "hero", zoom: 1.0 },
    callouts: [
      { target: "burner", label: "Gas burner", place: "left" },
      { target: "flue", label: "Flue", place: "right" },
    ],
    tryOut: null,
  },
  {
    step: 1,
    tab: "Cold in",
    title: "Cold water is delivered to the bottom",
    narration:
      "When someone opens a hot tap, hot water leaves the top of the tank and cold water comes in to replace it. The cold water does not pour in at the top. A plastic pipe called the dip tube carries it down and lets it out near the bottom. That keeps it from mixing with the hot water waiting at the top. This model assumes the cold water arrives at 5 degrees Celsius, as it might in a Calgary winter.",
    focus: ["cold_inlet", "dip_tube"],
    accents: { cold_inlet: "cobalt", dip_tube: "orange" },
    reveal: ALL_PARTS,
    camera: { preset: "cold", zoom: 1.0 },
    callouts: [
      { target: "cold_inlet", label: "Cold water in", place: "right" },
      { target: "dip_tube", label: "Dip tube", place: "right" },
    ],
    tryOut: null,
  },
  {
    step: 2,
    tab: "Burner",
    title: "The burner heats the tank from below",
    narration:
      "A thermostat low on the tank feels the water cool and opens the gas valve, and the burner lights. Hot exhaust rises through the flue, where a twisted metal strip called a baffle slows it so more heat passes into the water. In this model 76 percent of the heat in the gas reaches the water. The exhaust still leaves at about 280 degrees Celsius, too hot for plastic pipe, so it goes up a metal vent. Room air joins it at the open cone on top, the draft hood.",
    focus: ["burner", "gas_valve", "flue", "draft_hood", "flue_flow", "room_air"],
    accents: { burner: "ember", gas_valve: "gold", flue: "orange", draft_hood: "orange", flue_flow: "ember", room_air: "cobalt" },
    reveal: ALL_PARTS,
    camera: { preset: "burner", zoom: 1.0 },
    callouts: [
      { target: "gas_valve", label: "Thermostat and gas valve", place: "left" },
      { target: "flue", label: "Flue and baffle", place: "right" },
    ],
    tryOut: null,
  },
  {
    step: 3,
    tab: "Hot out",
    title: "Hot water rises and leaves from the top",
    narration:
      "Warm water is lighter than cold water, so water heated at the bottom and along the flue rises. The hottest water collects under the top of the tank, right where the hot outlet is. Set to 60 degrees Celsius, the burner can heat about 139 litres an hour. That is its recovery rate. One shower takes about 6 litres a minute, more than the burner can replace, so the cold layer grows from the bottom up.",
    focus: ["hot_outlet", "convection", "water"],
    accents: { hot_outlet: "ember", convection: "ember", water: "ember" },
    reveal: ALL_PARTS,
    camera: { preset: "hot", zoom: 1.05 },
    callouts: [
      { target: "hot_outlet", label: "Hot water out", place: "left" },
      { target: "water", label: "Hottest water", place: "right" },
    ],
    tryOut: null,
  },
  {
    step: 4,
    tab: "Safety",
    title: "Parts that protect the tank and the house",
    narration:
      "The thermostat shuts the burner off when the water reaches its setting. If the water ever got too hot anyway, the relief valve near the top would open and let it out before pressure could build in the tank. Its discharge pipe runs down the side and ends open, just above the floor. It must never be capped or plugged. Inside the tank hangs the anode rod, a bar of softer metal that corrodes first so the steel tank does not.",
    focus: ["relief_valve", "anode", "gas_valve"],
    accents: { relief_valve: "orange", anode: "teal", gas_valve: "gold" },
    reveal: ALL_PARTS,
    camera: { preset: "safety", zoom: 1.0 },
    callouts: [
      { target: "relief_valve", label: "Relief valve", place: "right" },
      { target: "anode", label: "Anode rod", place: "left" },
    ],
    tryOut: null,
  },
  {
    step: 5,
    tab: "Try it",
    title: "Why the hot water runs out",
    narration:
      "The tank is a store of hot water that the burner refills slowly. In this model about 133 litres can be drawn before the water at the outlet cools noticeably. When more hot water leaves each minute than the burner can reheat, that store runs down. Open Tune and raise the hot water draw. Two showers at once take about 12 litres a minute from the tank.",
    focus: ["water", "hot_outlet", "burner", "gas_valve"],
    accents: { water: "ember", hot_outlet: "ember", burner: "ember", gas_valve: "gold" },
    reveal: ALL_PARTS,
    camera: { preset: "tryit", zoom: 1.0 },
    callouts: [
      { target: "water", label: "Stored hot water", place: "right" },
      { target: "gas_valve", label: "Thermostat", place: "left" },
    ],
    tryOut: {
      prompt: "Raise Hot water draw in Tune until the hot water would last less than 15 minutes.",
      checkSrc: "(sim) => sim.runsShort === true",
      successText: "At this draw the tank would run cool in under 15 minutes. The burner is lit the whole time and still cannot keep up.",
    },
  },
];

await buildLesson({
  here: HERE,
  id: "water-heater-tank",
  title: "How a Tank Water Heater Works",
  about: "Gas storage water heater · cutaway",
  description: "An interactive 3D lesson on how a gas storage water heater heats and stores hot water, step by step.",
  home: { href: "../model.html#hot-water--tank-gas", label: "Hot water" },
  variants: [
    { name: "shower", label: "Shower running", defaults: { drawLpm: 6, setTempC: 60 } },
    { name: "idle", label: "Standby", defaults: { drawLpm: 0, setTempC: 60 } },
  ],
  controls: [
    { id: "drawLpm", label: "Hot water draw", min: 0, max: 20, step: 0.5, unit: "L/min" },
    { id: "setTempC", label: "Thermostat", min: 49, max: 60, step: 1, unit: "°C" },
  ],
  telemetry: [
    { id: "recoveryLph", label: "Recovery", formatSrc: "(s) => `${s.recoveryLph} L/h`" },
    { id: "minutesLeft", label: "Hot water lasts", formatSrc: "(s) => s.drawLpm === 0 ? `no draw` : s.keepsUp ? `no limit` : `${s.minutesLeft} min`" },
    { id: "showerDrawLpm", label: "One shower", formatSrc: "(s) => `${s.showerDrawLpm.toFixed(1)} L/min`" },
  ],
  steps: STEPS,
});
