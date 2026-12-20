#!/usr/bin/env node
// Builds the "boiler" lesson page into hause/public/lessons/.
//
//   node build.mjs [--out <page.html>] [--no-voice]
//
import { dirname } from "node:path";
import { fileURLToPath } from "node:url";
import { buildLesson } from "../_shared/build-lesson.mjs";

const HERE = dirname(fileURLToPath(import.meta.url));

// The boiler on its mounting board, with each pipe ending in the union just under the case.
const BOILER_PARTS = ["casing", "heat_exchanger", "burner", "gas_train", "air_intake", "flue", "flue_flow", "condensate", "supply_pipe", "return_pipe"];
// The close-ups also show faint short stubs of the pipes below the unions, so no pipe stops dead.
const CLOSE_PARTS = [...BOILER_PARTS, "pipe_stubs"];
// Everything: the wall, the loop outside the boiler and the drain line as well.
const ALL_PARTS = [...BOILER_PARTS, "wall", "drain_line", "supply_run", "return_run", "relief_valve", "expansion_tank", "circulator", "emitter"];

const STEPS = [
  {
    step: 0,
    tab: "Overview",
    title: "A loop of water carries heat from the flame to the rooms",
    narration:
      "A hot water boiler heats water with a gas flame, and a pump sends that water around a closed loop of pipe. Here the boiler hangs on the wall with its front cover off, and the heat exchanger is drawn cut open. Hot water leaves in the supply pipe, gives up its heat in the rooms, and comes back cooler in the return pipe. The same water goes around again and again.",
    focus: null,
    reveal: ALL_PARTS,
    camera: { preset: "hero", zoom: 0.8 },
    callouts: [
      { target: "casing", label: "Boiler", place: "left" },
      { target: "emitter", label: "Radiator or floor tubing", place: "right" },
    ],
    tryOut: null,
  },
  {
    step: 1,
    tab: "Flame",
    title: "A flame in the middle of a coil of water",
    narration:
      "A small fan mixes gas with air from outdoors and blows the mix into the burner. The flame sits in the middle of the heat exchanger. Around it runs a coil of metal tube with the loop water inside. The hot exhaust passes between the turns of the coil and heats the water through the metal. The flame and the water never touch.",
    focus: ["burner", "gas_train", "heat_exchanger", "air_intake", "flue_flow"],
    accents: { burner: "ember", gas_train: "gold", heat_exchanger: "orange", air_intake: "teal", flue_flow: "ember" },
    reveal: CLOSE_PARTS,
    camera: { preset: "boiler", zoom: 1.1 },
    callouts: [
      { target: "burner", label: "Burner", place: "right" },
      { target: "heat_exchanger", label: "Heat exchanger", place: "left" },
    ],
    tryOut: null,
  },
  {
    step: 2,
    tab: "Loop",
    title: "The circulator moves the water and the rooms take the heat",
    narration:
      "A small pump called a circulator pushes the hot water along the supply pipe. In the room the water flows through a radiator, and its heat passes into the room. The water leaves cooler than it arrived. The heat delivered goes up with the flow and with that drop in temperature: double either one and the heat doubles. At the Radiators preset the model moves 8.6 litres a minute and the water cools by 20 degrees, which carries 12 kilowatts.",
    narrationByVariant: {
      infloor:
        "A small pump called a circulator pushes the warm water along the supply pipe. Here the water flows through tubing buried in the floor, and its heat passes up into the room. The water leaves cooler than it arrived. The heat delivered goes up with the flow and with that drop in temperature: double either one and the heat doubles. At the In-floor preset the model moves 17.2 litres a minute and the water cools by 10 degrees, which carries 12 kilowatts.",
    },
    focus: ["circulator", "supply_pipe", "supply_run", "emitter"],
    accents: { circulator: "orange", supply_pipe: "ember", supply_run: "ember", emitter: "orange" },
    reveal: ALL_PARTS,
    camera: { preset: "loop", zoom: 0.8 },
    callouts: [
      { target: "circulator", label: "Circulator", place: "top" },
      { target: "emitter", label: "Radiator or floor tubing", place: "right" },
    ],
    tryOut: null,
  },
  {
    step: 3,
    tab: "Condensing",
    title: "Cool return water makes the exhaust condense",
    narration:
      "The return water enters the bottom of the coil, where the exhaust is about to leave. Burning gas makes water vapour. When the return water is cooler than about 55 degrees Celsius, a little lower in Calgary, some of that vapour turns to liquid on the coil and gives its heat to the water. That is the extra efficiency of a condensing boiler. The liquid, called condensate, runs out through a trap to a drain. At the Radiators preset the return is 60 degrees, too warm to condense, and the model shows 87.3 percent efficiency.",
    narrationByVariant: {
      infloor:
        "The return water enters the bottom of the coil, where the exhaust is about to leave. Burning gas makes water vapour. When the return water is cooler than about 55 degrees Celsius, a little lower in Calgary, some of that vapour turns to liquid on the coil and gives its heat to the water. That is the extra efficiency of a condensing boiler. The liquid, called condensate, runs out through a trap to a drain. At the In-floor preset the return is 35 degrees, so the boiler condenses and the model shows 95.1 percent efficiency.",
    },
    focus: ["return_pipe", "heat_exchanger", "flue", "flue_flow", "condensate"],
    accents: { return_pipe: "gold", heat_exchanger: "orange", flue: "teal", flue_flow: "ember", condensate: "cobalt" },
    reveal: CLOSE_PARTS,
    camera: { preset: "condense", zoom: 1.1 },
    callouts: [
      { target: "return_pipe", label: "Return water", place: "right" },
      { target: "condensate", label: "Condensate trap", place: "left" },
    ],
    tryOut: null,
  },
  {
    step: 4,
    tab: "Pressure",
    title: "Water swells as it heats and the tank makes room",
    narration:
      "Water takes up more space as it warms, and a closed loop gives it nowhere to go. The expansion tank makes room. Inside, a rubber sheet called a diaphragm keeps the loop water apart from a cushion of air. The swelling water pushes into the tank and squeezes the air, so the pressure rises but stays well below the point where the relief valve opens. If the pressure ever climbs too high, the relief valve opens and lets water out through a pipe that ends near the floor. At the Radiators preset the gauge reads about 117 kilopascals. This relief valve opens at 207.",
    narrationByVariant: {
      infloor:
        "Water takes up more space as it warms, and a closed loop gives it nowhere to go. The expansion tank makes room. Inside, a rubber sheet called a diaphragm keeps the loop water apart from a cushion of air. The swelling water pushes into the tank and squeezes the air, so the pressure rises but stays well below the point where the relief valve opens. If the pressure ever climbs too high, the relief valve opens and lets water out through a pipe that ends near the floor. At the In-floor preset the gauge reads about 92 kilopascals. This relief valve opens at 207.",
    },
    focus: ["expansion_tank", "relief_valve"],
    accents: { expansion_tank: "orange", relief_valve: "ember" },
    reveal: ALL_PARTS,
    camera: { preset: "tank", zoom: 0.77 },
    callouts: [
      { target: "expansion_tank", label: "Expansion tank", place: "bottom" },
      { target: "relief_valve", label: "Relief valve", place: "left" },
    ],
    tryOut: null,
  },
  {
    step: 5,
    tab: "Try it",
    title: "Why hot radiators stop a boiler from condensing",
    narration:
      "On a day of minus 30 degrees, the coldest this house was designed for, the radiators need water at 80 degrees to keep the house warm, and it comes back at 60. That is too warm for the exhaust to condense. On a milder day the house needs less heat, so cooler water will do the job. A control called an outdoor reset lowers the water temperature by itself as the weather warms. Open Tune and try it by hand.",
    narrationByVariant: {
      infloor:
        "In-floor heat spreads over a whole floor, so it does the job with much cooler water. In this model its return stays under 55 degrees at every setting, so the boiler condenses all winter. Raise Water temperature in Tune and watch the efficiency fall as the return warms. Above 70 degrees the boiler is already giving all the heat it can, so the water gets no hotter. Switch to Radiators for the harder version of this challenge.",
    },
    variant: "radiators",
    focus: ["return_pipe", "return_run", "supply_pipe", "supply_run", "heat_exchanger", "condensate", "drain_line", "emitter"],
    accents: { return_pipe: "orange", return_run: "orange", supply_pipe: "ember", supply_run: "ember", heat_exchanger: "teal", condensate: "cobalt", drain_line: "cobalt", emitter: "ember" },
    reveal: ALL_PARTS,
    camera: { preset: "tryit", zoom: 0.8 },
    callouts: [
      { target: "return_pipe", label: "Return water", place: "right" },
      { target: "condensate", label: "Trap and drain", place: "left" },
    ],
    tryOut: {
      prompt: "Raise Outdoors in Tune to a milder day, then lower Water temperature until the boiler condenses. The rooms must still get the heat they need.",
      checkSrc: "(sim) => sim.condensing === true && sim.keepsUp === true",
      successText: "The return water is under 55 degrees Celsius, so the exhaust is condensing, and the rooms still get the heat they need.",
    },
  },
];

await buildLesson({
  here: HERE,
  id: "boiler",
  title: "How a Hot Water Boiler Heats a House",
  about: "Condensing gas boiler · front cutaway",
  description: "An interactive 3D lesson on how a condensing gas boiler heats a house with hot water, step by step.",
  home: { href: "../model.html#heating--boiler", label: "Heating" },
  variants: [
    { name: "radiators", label: "Radiators", defaults: { supplyTempC: 80, outdoorTempC: -30 } },
    { name: "infloor", label: "In-floor", defaults: { supplyTempC: 45, outdoorTempC: -30 } },
  ],
  controls: [
    { id: "supplyTempC", label: "Water temperature", min: 30, max: 85, step: 1, unit: "°C" },
    { id: "outdoorTempC", label: "Outdoors", min: -35, max: 10, step: 1, unit: "°C" },
  ],
  telemetry: [
    { id: "returnTempC", label: "Return", formatSrc: "(s) => `${s.returnTempC} °C · ${s.condensing ? `condensing` : `too warm`}`" },
    { id: "efficiencyPct", label: "Efficiency", formatSrc: "(s) => `${s.efficiencyPct} %`" },
    { id: "heatKW", label: "Heat", formatSrc: "(s) => `${s.heatKW} of ${s.loadKW} kW${s.atFullFire ? ` · full output, water ${s.supplyActualC} °C` : ``}`" },
  ],
  steps: STEPS,
});
