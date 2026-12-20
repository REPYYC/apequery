#!/usr/bin/env node
// Builds the "tankless" lesson page into hause/public/lessons/.
//
//   node build.mjs [--out <page.html>] [--no-voice]
//
import { dirname } from "node:path";
import { fileURLToPath } from "node:url";
import { buildLesson } from "../_shared/build-lesson.mjs";

const HERE = dirname(fileURLToPath(import.meta.url));

const ALL_PARTS = [
  "wall", "cabinet", "cold_in", "flow_sensor", "controller", "gas_valve", "fan", "burner", "primary_hx", "secondary_hx",
  "hot_out", "temp_sensor", "exhaust_vent", "air_intake", "condensate", "water_flow", "gas_flow", "flue_flow",
];

const STEPS = [
  {
    step: 0,
    tab: "Overview",
    title: "Hot water made as it is used, with no tank",
    narration:
      "A tankless water heater stores no hot water. It heats water only while a hot tap is open, as the water passes through. This one hangs on a wall and burns natural gas. Here the front cover and one side are removed. Cold water comes in at the bottom right, and hot water leaves at the bottom left.",
    focus: null,
    reveal: ALL_PARTS,
    camera: { preset: "hero", zoom: 0.94 },
    callouts: [
      { target: "burner", label: "Burner", place: "left" },
      { target: "primary_hx", label: "Heat exchanger", place: "right" },
    ],
    tryOut: null,
  },
  {
    step: 1,
    tab: "Tap opens",
    title: "An open tap wakes the unit",
    narration:
      "With every hot tap closed, no water moves and the burner is off. Open a tap and cold water starts to flow in. It spins a small wheel inside the flow sensor, and the control board counts the turns. Below about 2 litres a minute the board leaves the burner off, so a thin trickle from a hot tap stays cold. Open Tune and drag Flow under 2 to watch the burner stay off.",
    focus: ["cold_in", "flow_sensor", "controller", "water_flow"],
    accents: { cold_in: "cobalt", flow_sensor: "orange", controller: "teal", water_flow: "cobalt" },
    reveal: ALL_PARTS,
    camera: { preset: "tap", zoom: 0.94 },
    callouts: [
      { target: "flow_sensor", label: "Flow sensor", place: "right" },
      { target: "controller", label: "Control board", place: "right" },
    ],
    tryOut: null,
  },
  {
    step: 2,
    tab: "Burner",
    title: "The fan starts and the burner lights",
    narration:
      "Once the board sees enough flow, it starts the fan. Then it makes a spark, opens the gas valve and checks that the burner has lit. The fan draws outdoor air in through its own pipe and blows it into the burner, where it mixes with the gas. Rows of blue flame fill the chamber under the heat exchanger.",
    focus: ["fan", "gas_valve", "burner", "air_intake", "gas_flow"],
    accents: { fan: "orange", gas_valve: "gold", burner: "ember", air_intake: "teal", gas_flow: "gold" },
    reveal: ALL_PARTS,
    camera: { preset: "burner", zoom: 0.94 },
    callouts: [
      { target: "fan", label: "Fan", place: "left" },
      { target: "gas_valve", label: "Gas valve", place: "bottom" },
    ],
    tryOut: null,
  },
  {
    step: 3,
    tab: "Heat exchanger",
    title: "The water picks up heat as it passes through",
    narration:
      "The water never touches the flame. It runs inside tubes, and the hot exhaust flows over them. The incoming water first crosses a small second heat exchanger at the top, then snakes through the finned tubes right above the flames. By the time the exhaust leaves it is cool enough for a plastic pipe, and the water that condenses out of it runs to a drain.",
    focus: ["primary_hx", "secondary_hx", "water_flow", "flue_flow", "condensate"],
    accents: { primary_hx: "orange", secondary_hx: "teal", water_flow: "cobalt", flue_flow: "ember", condensate: "teal" },
    reveal: ALL_PARTS,
    camera: { preset: "exchange", zoom: 0.94 },
    callouts: [
      { target: "secondary_hx", label: "Secondary heat exchanger", place: "left" },
      { target: "primary_hx", label: "Primary heat exchanger", place: "right" },
    ],
    tryOut: null,
  },
  {
    step: 4,
    tab: "Hold steady",
    title: "The burner turns up and down to hold one temperature",
    narration:
      "A sensor on the hot pipe tells the board how warm the water is as it leaves. The board turns the flame up when more water flows and down when less does. That keeps the water at the set point, which is 49 degrees Celsius here. Open Tune and move Flow to watch the burner follow.",
    focus: ["temp_sensor", "hot_out", "burner", "controller"],
    accents: { temp_sensor: "orange", hot_out: "ember", burner: "gold", controller: "teal" },
    reveal: ALL_PARTS,
    camera: { preset: "hold", zoom: 0.94 },
    callouts: [
      { target: "temp_sensor", label: "Outlet temperature sensor", place: "left" },
      { target: "burner", label: "Burner", place: "left" },
    ],
    tryOut: null,
  },
  {
    step: 5,
    tab: "Try it",
    title: "Why hot water can run short in winter",
    narration:
      "In a Calgary winter the water arrives at about 4 degrees Celsius, so every litre needs more heat than it does in summer. The burner has a top limit. When the open taps ask for more heat than that, this model lets the water leave cooler than the set point. Many real units slow the flow instead, so the water stays hot but the taps run weaker. Open Tune and raise Flow to find the limit.",
    narrationByVariant: {
      summer:
        "In summer the water arrives at about 15 degrees Celsius, so every litre needs less heat than it does in winter and the burner can keep up with more open taps. The burner still has a top limit. Past that limit this model lets the water run cooler. Many real units slow the flow instead. Open Tune and raise Flow close to the top of its range to find it, or lower Incoming water and try again.",
    },
    variant: "winter",
    focus: ["burner", "hot_out", "water_flow"],
    accents: { burner: "orange", hot_out: "ember", water_flow: "cobalt" },
    reveal: ALL_PARTS,
    camera: { preset: "limit", zoom: 0.94 },
    callouts: [
      { target: "burner", label: "Burner", place: "left" },
      { target: "hot_out", label: "Hot water out", place: "left" },
    ],
    tryOut: {
      prompt: "Raise Flow in Tune until the water leaves below the set point of 49 degrees Celsius.",
      checkSrc: "(sim) => sim.shortfall === true",
      successText: "In this model the burner is at full fire and still cannot bring this much water up to 49 degrees Celsius, so the water leaves cooler than the set point.",
    },
  },
];

await buildLesson({
  here: HERE,
  id: "tankless",
  title: "How a Tankless Water Heater Works",
  about: "Gas on-demand water heater · front cutaway",
  description: "An interactive 3D lesson on how a gas tankless water heater makes hot water on demand, and why it can run short in winter.",
  home: { href: "../model.html#hot-water--tankless", label: "Hot water" },
  variants: [
    { name: "winter", label: "Winter water", defaults: { flowLpm: 8, inletC: 4 } },
    { name: "summer", label: "Summer water", defaults: { flowLpm: 8, inletC: 15 } },
  ],
  controls: [
    { id: "flowLpm", label: "Flow", min: 0, max: 25, step: 0.5, unit: "L/min" },
    { id: "inletC", label: "Incoming water", min: 2, max: 20, step: 1, unit: "°C" },
  ],
  telemetry: [
    { id: "heatKW", label: "To water", formatSrc: "(s) => s.firing ? `${s.heatKW} kW · burner ${s.firingPct} %` : `burner off`" },
    { id: "outletC", label: "Leaves at", formatSrc: "(s) => s.flowLpm === 0 ? `tap closed` : s.shortfall ? `${s.outletC} °C · too cool` : `${s.outletC} °C`" },
    { id: "maxFlowLpm", label: "Hot up to", formatSrc: "(s) => `${s.maxFlowLpm} L/min`" },
  ],
  steps: STEPS,
});
