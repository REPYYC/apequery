#!/usr/bin/env node
// Builds the "sump-pump" lesson page into hause/public/lessons/.
//
//   node build.mjs [--out <page.html>] [--no-voice]
//
import { dirname } from "node:path";
import { fileURLToPath } from "node:url";
import { buildLesson } from "../_shared/build-lesson.mjs";

const HERE = dirname(fileURLToPath(import.meta.url));

const ALL_PARTS = ["ground", "house", "rim", "weeping_tile", "inlet", "pit", "water", "pump", "float", "discharge", "check_valve", "outlet", "backup", "battery", "power", "seep_flow", "inlet_flow", "discharge_flow", "alarm", "silt", "rust", "tangle", "clog"];
// The wear parts (silt, rust, tangle, clog) are always listed. The model's condition number decides whether they show.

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
    tab: "Power out",
    title: "A battery pump and an alarm cover a power outage",
    narration:
      "The storms that fill the pit can also knock out the power, and the main pump cannot run without it. Choose Power outage to see what takes over. A battery on the floor runs the smaller backup pump, whose float is set higher. A high-water alarm is clipped to the discharge pipe in the pit, 0.5 metres above the pit floor and above both floats. It has its own small battery. If the water reaches it, it sounds. It warns you. It does not pump.",
    narrationByVariant: {
      outage:
        "The power is out here, so the main pump has stopped. The battery on the floor runs the smaller backup pump. In this model it moves 50 litres a minute, less than half of what the main pump moves, and a battery can run down in a long outage. A high-water alarm is clipped to the discharge pipe in the pit, 0.5 metres above the pit floor and above both floats. It has its own small battery. If the water reaches it, it sounds. It warns you. It does not pump. Raise Inflow in Tune above 50 to set it off.",
    },
    variant: "outage",
    focus: ["backup", "battery", "alarm", "water", "discharge_flow"],
    accents: { backup: "orange", battery: "orange", alarm: "ember", water: "cobalt", discharge_flow: "cobalt" },
    reveal: ALL_PARTS,
    camera: { preset: "backup", zoom: 0.8 },
    callouts: [
      { target: "alarm", label: "High-water alarm", place: "left" },
      { target: "battery", label: "Backup battery", place: "left" },
    ],
    tryOut: null,
  },
  {
    step: 6,
    tab: "Wear",
    title: "Silt, rust and a sticking float wear a pump out",
    narration:
      "A sump pump wears out. This model gives the pump and its float switch 10 years with no upkeep. This one is 8 years old, so it shows 20 % condition and 2 years left. Silt and gravel have settled in the pit, where they can block the pump's intake. Debris has tangled the float, so it hangs up and the water rises higher before the pump starts. Rust and scale coat the pump. The worn check valve lets water in the pipe run back. Outdoors, leaves and mud collect at the end of the line, and in winter it can freeze. Move Pump age in Tune to watch it build.",
    variant: "mains",
    sim: { ageYears: 8 },
    focus: ["silt", "rust", "tangle", "float", "check_valve", "water", "discharge_flow"],
    accents: { float: "orange", check_valve: "orange", water: "cobalt", discharge_flow: "cobalt" },
    reveal: ALL_PARTS,
    camera: { preset: "wear", zoom: 1.05 },
    callouts: [
      { target: "check_valve", label: "Check valve", place: "left" },
      { target: "tangle", label: "Tangled float", place: "left" },
    ],
    tryOut: null,
  },
  {
    step: 7,
    tab: "Upkeep",
    title: "Five yearly jobs that add years",
    narration:
      "This pump is 5 years old with no upkeep: 50 % condition and 5 years left in this model. Five yearly jobs are numbered. 1: pour in a bucket of water and watch the float lift, the pump start and the water drop. 2: lift the cover and clear out silt and gravel. 3: check the float moves freely. 4: check the line's end outdoors is clear and points away from the house. 5: test the backup battery and alarm. Set Tested and cleaned to 1 in Tune for 13 years in place of 10, so 62 % and 8 years left. Unplug the pump before reaching into the pit.",
    sim: { ageYears: 5 },
    focus: null,
    reveal: [...ALL_PARTS, "bucket", "tasks"],
    camera: { preset: "upkeep", zoom: 0.46 },
    callouts: [
      { target: "bucket", label: "Bucket of water", place: "left" },
      { target: "outlet", label: "End of the line", place: "right" },
    ],
    tryOut: null,
  },
  {
    step: 8,
    tab: "Signs",
    title: "Six signs a sump pump is failing",
    narration:
      "This pump is 9 years old with no upkeep, at 10 % condition in this model. Six signs are numbered. 1: the pump runs all the time. 2: it runs but the water does not drop, which can mean a blocked line or a worn pump. 3: a loud rattle or grinding. 4: it switches on and off every few seconds, often a float or check valve fault. 5: a rust-coloured line high on the pit wall, left where water has stood. 6: a damp floor around the lid. Any of these is a reason to call a licensed plumber before the next storm.",
    sim: { ageYears: 9 },
    focus: null,
    reveal: [...ALL_PARTS, "signs"],
    camera: { preset: "signs", zoom: 0.95 },
    callouts: [],
    tryOut: null,
  },
  {
    step: 9,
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
  description: "An interactive 3D lesson on how a sump pit and pump protect a basement, how the pump wears with age, how long it lasts and the yearly upkeep that adds years.",
  home: { href: "../model.html#drainage--rain", label: "Drainage" },
  variants: [
    { name: "mains", label: "House power", defaults: { inflowLpm: 20, blockedPct: 0, ageYears: 0, upkeep: 0 } },
    { name: "outage", label: "Power outage", defaults: { inflowLpm: 20, blockedPct: 0, ageYears: 0, upkeep: 0 } },
  ],
  controls: [
    { id: "inflowLpm", label: "Inflow", min: 0, max: 150, step: 1, unit: "L/min" },
    { id: "blockedPct", label: "Blocked line", min: 0, max: 100, step: 1, unit: "%" },
    { id: "ageYears", label: "Pump age", min: 0, max: 20, step: 1, unit: "years" },
    { id: "upkeep", label: "Tested and cleaned (0 no, 1 yes)", min: 0, max: 1, step: 1, unit: "" },
  ],
  // Three readouts only. Fill time and run time share the middle one, to leave room for the pump's condition.
  telemetry: [
    { id: "pumpLpm", label: "Pump moves", formatSrc: "(s) => `${s.pumpLpm} L/min`" },
    {
      id: "fillMin",
      label: "Cycle",
      formatSrc:
        "(s) => { const f = (m) => m < 1.5 ? `${Math.round(m * 60)} s` : `${m.toFixed(1)} min`; return s.dry ? `no inflow` : s.flooding ? `floor in ${s.floodMin < 1.5 ? `${Math.round(s.floodMin * 60)} s` : `${s.floodMin} min`}` : s.holding ? `runs non-stop` : `fill ${f(s.fillMin)} · run ${f(s.runMin)}`; }",
    },
    {
      id: "conditionPct",
      label: "Condition",
      formatSrc: "(s) => s.endOfLife ? `0 % · past its life` : `${s.conditionPct} % · ${s.yearsLeft} ${s.yearsLeft === 1 ? `year` : `years`} left`",
    },
  ],
  steps: STEPS,
});
