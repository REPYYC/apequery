#!/usr/bin/env node
// Builds the "sump-pump" lesson page into hause/public/lessons/.
//
//   node build.mjs [--out <page.html>] [--no-voice]
//
import { dirname } from "node:path";
import { fileURLToPath } from "node:url";
import { buildLesson } from "../_shared/build-lesson.mjs";

const HERE = dirname(fileURLToPath(import.meta.url));

const ALL_PARTS = ["ground", "house", "rim", "weeping_tile", "inlet", "pit", "water", "pump", "float", "discharge", "check_valve", "outlet", "backup", "battery", "power", "seep_flow", "inlet_flow", "discharge_flow"];

// The model is drawn with the basement on the left of the screen and the yard on the right.
const STEPS = [
  {
    step: 0,
    tab: "Overview",
    title: "Groundwater has to go somewhere",
    narration:
      "Rain and melting snow soak into the ground beside a house. The basement floor sits below that wet ground. Here the yard, the foundation wall and the floor are cut open. A drain pipe at the bottom of the wall, called weeping tile, collects the water and leads it to a pit in the floor. A pump in the pit lifts it back outdoors.",
    focus: null,
    reveal: ALL_PARTS,
    camera: { preset: "hero", zoom: 0.5 },
    callouts: [
      { target: "weeping_tile", label: "Weeping tile", place: "right" },
      { target: "pump", label: "Sump pump", place: "left" },
    ],
    tryOut: null,
  },
  {
    step: 1,
    tab: "Weeping tile",
    title: "A slotted pipe at the footing collects the water",
    narration:
      "The footing is the wide concrete base under the foundation wall. Weeping tile is a pipe with slots in it, laid beside the footing in a bed of gravel. Water in the soil drains down through the gravel and in through the slots. A solid pipe then carries it under the footing to the sump pit. Nothing pumps it this far. It runs downhill.",
    focus: ["weeping_tile", "inlet", "seep_flow", "inlet_flow"],
    accents: { weeping_tile: "orange", inlet: "cobalt", seep_flow: "cobalt", inlet_flow: "cobalt" },
    reveal: ALL_PARTS,
    camera: { preset: "tile", zoom: 1.0 },
    callouts: [
      { target: "weeping_tile", label: "Weeping tile", place: "right" },
      { target: "inlet", label: "Pipe to the pit", place: "bottom" },
    ],
    tryOut: null,
  },
  {
    step: 2,
    tab: "Float",
    title: "Rising water lifts a float",
    narration:
      "The sump pit is a plastic liner set into the floor. Its cover is left off here so you can see inside. In this model it is 0.75 metres deep. Water from the weeping tile collects in it and the level rises. A float rides on the water and slides up a rod. At the top of its travel the float closes a switch, and the switch starts the pump. With 20 litres a minute coming in, the float takes about 1.6 minutes to rise from its bottom stop to the switch.",
    narrationByVariant: {
      outage:
        "The sump pit is a plastic liner set into the floor. Its cover is left off here so you can see inside. In this model it is 0.75 metres deep. Water from the weeping tile collects in it and the level rises. A float rides on the water and slides up a rod. At the top of its travel it closes a switch that starts a pump. The power is out, so the large float reaches its switch but the main pump cannot start. The backup pump has its own small float, set 0.1 metres higher. With 20 litres a minute coming in, that float takes about 1.6 minutes to rise from its bottom stop to its switch.",
    },
    focus: ["float", "water", "pit", "inlet_flow"],
    accents: { float: "orange", water: "cobalt", pit: "teal", inlet_flow: "cobalt" },
    reveal: ALL_PARTS,
    camera: { preset: "float", zoom: 1.1 },
    callouts: [
      { target: "float", label: "Main float", place: "left" },
      { target: "pit", label: "Pit liner", place: "left" },
    ],
    tryOut: null,
  },
  {
    step: 3,
    tab: "Pump",
    title: "The pump pushes the water up the discharge pipe",
    narration:
      "The pump sits in the water at the bottom of the pit. Its sealed electric motor spins a wheel called an impeller, which drives the water up the discharge pipe. On house power in this model, the pump moves 120 litres a minute up a lift of 3 metres. Just above the pit is a check valve, a flap that lets water pass upward only. When the pump stops, the flap closes and holds about 2.5 litres in the pipe so it cannot fall back. The smaller pump beside the main pump is a battery backup for power outages.",
    narrationByVariant: {
      outage:
        "The power is out, so the main pump cannot run. A smaller backup pump stands beside it and runs from a battery. Its float is set higher, so it starts only when the main pump has not kept the water down. In this model the backup pump moves 50 litres a minute up the same lift of 3 metres. It has its own check valve below the main one, a flap that lets water pass upward only.",
    },
    focus: ["pump", "check_valve", "discharge", "discharge_flow", "water", "backup"],
    accents: { pump: "orange", check_valve: "orange", discharge: "cobalt", discharge_flow: "cobalt", water: "cobalt", backup: "teal" },
    reveal: ALL_PARTS,
    camera: { preset: "pump", zoom: 1.1 },
    callouts: [
      { target: "pump", label: "Main pump", place: "left" },
      { target: "check_valve", label: "Check valve", place: "left" },
    ],
    tryOut: null,
  },
  {
    step: 4,
    tab: "The cycle",
    title: "The water goes outdoors and the cycle starts again",
    narration:
      "The discharge pipe rises from the pit to the ceiling of the basement. There it turns and passes out above ground through the rim joist, the board on top of the foundation wall. Outdoors it ends on a splash pad, on ground that slopes away from the house. As the pit empties the float drops, the switch opens and the pump stops. Then the pit fills and it all repeats. On house power with 20 litres a minute coming in, the pump runs about 19 seconds each time.",
    narrationByVariant: {
      outage:
        "The discharge pipe rises from the pit to the ceiling of the basement. There it turns and passes out above ground through the rim joist, the board on top of the foundation wall. Outdoors it ends on a splash pad, on ground that slopes away from the house. As the pit empties the backup pump's float drops, its switch opens and the pump stops. Then the pit fills and it all repeats. On a power outage with 20 litres a minute coming in, the backup pump runs about 64 seconds each time.",
    },
    focus: ["outlet", "rim", "discharge", "discharge_flow", "water"],
    accents: { outlet: "orange", rim: "orange", discharge: "cobalt", discharge_flow: "cobalt", water: "cobalt" },
    reveal: ALL_PARTS,
    camera: { preset: "outlet", zoom: 0.48 },
    callouts: [
      { target: "outlet", label: "Discharge outlet", place: "top" },
      { target: "rim", label: "Rim joist", place: "top" },
    ],
    tryOut: null,
  },
  {
    step: 5,
    tab: "Try it",
    title: "When the pump cannot keep up",
    narration:
      "A storm is now sending 60 litres a minute into the pit. The main pump can move 120, so it keeps up. Ice or debris in the discharge line can hold the water back. Once the main pump moves less than the storm brings in, the pit keeps rising. In a real pit the backup pump would start when the water reached its float. This model leaves the backup out while the power is on, so here the pit spills onto the floor. Open Tune and raise Blocked line to see it happen.",
    narrationByVariant: {
      outage:
        "A storm is now sending 60 litres a minute into the pit and the power is out. With a clear line the backup pump moves only 50, so it is already falling behind and the pit spills onto the floor. Open Tune and lower Inflow until the backup pump keeps up. Then raise Blocked line to see ice or debris in the discharge line hold it back again.",
    },
    variant: "mains",
    sim: { inflowLpm: 60 },
    focus: ["backup", "battery", "outlet", "water", "discharge", "discharge_flow"],
    accents: { backup: "orange", battery: "orange", outlet: "orange", water: "cobalt", discharge: "cobalt", discharge_flow: "cobalt" },
    reveal: ALL_PARTS,
    camera: { preset: "storm", zoom: 0.48 },
    callouts: [
      { target: "outlet", label: "Discharge outlet", place: "top" },
      { target: "battery", label: "Backup battery", place: "left" },
    ],
    tryOut: {
      prompt: "Raise Blocked line in Tune until the pump moves less water than is coming in.",
      checkSrc: "(sim) => sim.flooding === true",
      successText: "The pump in use now moves less water than is coming in. In this model the pit keeps rising and spills onto the basement floor.",
    },
  },
];

await buildLesson({
  here: HERE,
  id: "sump-pump",
  title: "How a Sump Pump Keeps a Basement Dry",
  about: "Sump pit and pump · cutaway through the floor",
  description: "An interactive 3D lesson on how a sump pit and pump collect groundwater from around a foundation and send it outdoors.",
  home: { href: "../model.html#drainage--rain", label: "Drainage" },
  variants: [
    { name: "mains", label: "House power", defaults: { inflowLpm: 20, blockedPct: 0 } },
    { name: "outage", label: "Power outage", defaults: { inflowLpm: 20, blockedPct: 0 } },
  ],
  controls: [
    { id: "inflowLpm", label: "Inflow", min: 0, max: 150, step: 1, unit: "L/min" },
    { id: "blockedPct", label: "Blocked line", min: 0, max: 100, step: 1, unit: "%" },
  ],
  telemetry: [
    { id: "pumpLpm", label: "Pump moves", formatSrc: "(s) => `${s.pumpLpm} L/min`" },
    {
      id: "fillMin",
      label: "Pit fills in",
      formatSrc:
        "(s) => s.dry ? `no inflow` : s.flooding ? (s.floodMin < 1.5 ? `${Math.round(s.floodMin * 60)} s to the floor` : `${s.floodMin} min to the floor`) : s.fillMin < 1.5 ? `${Math.round(s.fillMin * 60)} s` : `${s.fillMin.toFixed(1)} min`",
    },
    {
      id: "runMin",
      label: "Pump runs",
      formatSrc: "(s) => s.dry ? `not needed` : s.flooding || s.holding ? `non-stop` : s.runMin < 1.5 ? `${Math.round(s.runMin * 60)} s a cycle` : `${s.runMin.toFixed(1)} min a cycle`",
    },
  ],
  steps: STEPS,
});
