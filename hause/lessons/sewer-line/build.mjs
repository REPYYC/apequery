#!/usr/bin/env node
// Builds the "sewer-line" lesson page into hause/public/lessons/.
//
//   node build.mjs [--out <page.html>] [--no-voice]
//
import { dirname } from "node:path";
import { fileURLToPath } from "node:url";
import { buildLesson } from "../_shared/build-lesson.mjs";

const HERE = dirname(fileURLToPath(import.meta.url));

// The ground, the house, the pipes and what is in them: always drawn.
const GROUND = ["soil", "trench", "street", "house", "main_floor"];
const PIPES = ["stack", "building_drain", "floor_drain", "cleanout", "cleanout_cap", "sewer", "city_main", "property_line", "tree", "tree_roots"];
const INSIDE = ["roots_in", "grease", "belly", "flow_house", "flow_yard", "main_flow", "backup"];
// The three layers of the yard that the layers step takes away, top first.
const PEEL = ["peel_top", "peel_fill", "peel_bed"];
const BASE = [...GROUND, ...PIPES, ...INSIDE, ...PEEL];
const without = (list, ...drop) => list.filter((p) => !drop.includes(p));
// The close views leave out the crown of the tree, so the drawing fits between the captions.
const CLOSE = without(BASE, "tree");

const STEPS = [
  {
    step: 0,
    tab: "Overview",
    title: "One pipe carries everything to the street",
    narration:
      "Every drain in the house ends up in one pipe. This is a cut through the ground from the basement to the middle of the street. Wastewater runs down the main stack, under the basement floor, out through the foundation wall and under the front yard to the city main. This line is 1950s clay tile, laid in short lengths. The yard is squeezed to fit and the pipes are drawn fatter than real.",
    narrationByVariant: {
      plastic:
        "Every drain in the house ends up in one pipe. This is a cut through the ground from the basement to the middle of the street. Wastewater runs down the main stack, under the basement floor, out through the foundation wall and under the front yard to the city main. This line is modern plastic pipe, laid in long lengths. The yard is squeezed to fit and the pipes are drawn fatter than real.",
    },
    focus: null,
    reveal: [...BASE, "house_top"],
    camera: { preset: "hero", zoom: 0.385 },
    callouts: [
      { target: "sewer", label: "Sewer line", place: "top" },
      { target: "city_main", label: "City main", place: "right" },
    ],
    tryOut: null,
  },
  {
    step: 1,
    tab: "Path",
    title: "From the stack to the street",
    narration:
      "Follow the flow. The stack drops into the building drain under the basement floor. Past the foundation wall the pipe is called the sewer line. It crosses the yard and joins the city main through a fitting on the main's upper side. In many places the owner looks after the pipe as far as the property line, and the city looks after the rest. That differs by place, so check with your local utility.",
    focus: ["stack", "building_drain", "sewer", "city_main", "property_line", "flow_house", "flow_yard", "main_flow"],
    accents: { stack: "orange", building_drain: "orange", sewer: "orange", city_main: "teal", property_line: "gold", flow_house: "orange", flow_yard: "orange", main_flow: "teal" },
    reveal: [...BASE, "house_top"],
    camera: { preset: "path", zoom: 0.385 },
    callouts: [
      { target: "stack", label: "Main stack", place: "left" },
      { target: "property_line", label: "Property line", place: "top" },
    ],
    tryOut: null,
  },
  {
    step: 2,
    tab: "Slope",
    title: "Slope does the work",
    narration:
      "Nothing pumps this water. It runs downhill. A 100 millimetre pipe wants a slope of about 2 per cent, which is 20 millimetres of fall for each metre. Over this 15 metre run that is a fall of 0.30 metres. If the pipe is too flat, solids settle in it. The dashed line is level, so the gap under it is the fall. The drawing shows the slope steeper than it is.",
    focus: ["sewer", "slope_marks", "flow_yard"],
    accents: { sewer: "orange", slope_marks: "orange", flow_yard: "orange" },
    reveal: [...BASE, "slope_marks", "fall"],
    camera: { preset: "slope", zoom: 0.42 },
    callouts: [
      { target: "slope_marks", label: "Level line", place: "top" },
      { target: "fall", label: "Fall: 0.30 m over 15 m", place: "right" },
    ],
    tryOut: null,
  },
  {
    step: 3,
    tab: "Layers",
    title: "The pipe lies in a trench",
    narration:
      "Here the yard is taken apart in three stairs. First the lawn and topsoil come off. Under them is backfill, the soil that was dug out and put back. Under that is a bed of sand that holds the pipe evenly along its length. In the last stair the pipe lies open. Clay tile came in short lengths, so this run has a joint about every 0.9 metres, 16 in all.",
    narrationByVariant: {
      plastic:
        "Here the yard is taken apart in three stairs. First the lawn and topsoil come off. Under them is backfill, the soil that was dug out and put back. Under that is a bed of sand that holds the pipe evenly along its length. In the last stair the pipe lies open. Plastic pipe comes in long lengths, so this run has only 4 joints, each one glued or sealed with a rubber gasket.",
    },
    focus: ["trench", "sewer", "flow_yard"],
    accents: { trench: "gold", sewer: "orange", flow_yard: "orange" },
    reveal: [...without(CLOSE, ...PEEL), "joint"],
    camera: { preset: "layers", zoom: 0.62 },
    callouts: [
      { target: "trench", label: "Sand bed", place: "top" },
      { target: "joint", label: "Joint", place: "right" },
    ],
    tryOut: null,
  },
  {
    step: 4,
    tab: "Cleanout",
    title: "The cleanout lets a camera in",
    narration:
      "The main cleanout is a capped opening on the drain, here in the basement floor near the front wall. With the cap off, a drain contractor can push a camera on a stiff cable down the line. A screen shows roots, cracks, sags and build-up, and how far along the pipe they are. Some houses have the cleanout outside, so yours may be in the yard.",
    focus: ["cleanout", "camera", "building_drain", "sewer"],
    accents: { cleanout: "orange", camera: "orange", building_drain: "teal", sewer: "teal" },
    reveal: [...without(CLOSE, "cleanout_cap"), "camera", "reel"],
    camera: { preset: "camera", zoom: 0.63 },
    callouts: [
      { target: "cleanout", label: "Main cleanout", place: "right" },
      { target: "camera", label: "Camera head", place: "top" },
    ],
    tryOut: null,
  },
  {
    step: 5,
    tab: "Blockages",
    title: "Roots, bellies and grease",
    narration:
      "Three things narrow a sewer line. Tree roots find the moisture at a joint and grow in, which is common in old clay tile. A belly is a sag where the ground settled. It holds water, and solids settle in it. Grease cools and sticks to the pipe wall, like the yellow lining just left of the root. All three grow as you raise Blockage in Tune.",
    narrationByVariant: {
      plastic:
        "Three things narrow a sewer line. Tree roots grow in at leaky joints. Here the joints of the plastic pipe are sealed, and while they stay sound they keep roots out, so the root turns aside. A belly is a sag where the ground settled. It holds water, and solids settle in it. Grease cools and sticks to the pipe wall. Raise Blockage in Tune to watch the belly fill and a yellow lining of grease build up.",
    },
    focus: ["roots_in", "tree_roots", "belly", "grease", "sewer", "flow_yard"],
    accents: { roots_in: "ember", tree_roots: "gold", belly: "cobalt", grease: "gold", sewer: "orange", flow_yard: "orange" },
    reveal: CLOSE,
    camera: { preset: "trouble", zoom: 0.6 },
    callouts: [
      { target: "roots_in", label: "Tree root", place: "top" },
      { target: "belly", label: "Belly", place: "bottom" },
    ],
    tryOut: null,
  },
  {
    step: 6,
    tab: "Signs",
    title: "What goes wrong and the early signs",
    narration:
      "A line that is closing gives warnings. Drains gurgle. The lowest drain in the house runs slow first. Water shows at the basement floor drain when the washer drains. Outside, a wet, sunken or extra green strip of lawn can mark a broken pipe. Sewage is a health hazard. Stay out of the water and keep children and pets away. Clearing and repairing a sewer line is a job for a licensed plumber or drain contractor. Before anyone digs, have the buried lines located.",
    focus: ["signs", "floor_drain", "sewer"],
    accents: { signs: "ember", floor_drain: "orange", sewer: "orange" },
    reveal: [...BASE, "signs", "sign_pool"],
    camera: { preset: "signs", zoom: 0.42 },
    callouts: [
      { target: "sign_pool", label: "Water at the floor drain", place: "top" },
      { target: "signs", label: "Wet strip over the line", place: "top" },
    ],
    tryOut: null,
  },
  {
    step: 7,
    tab: "Try it",
    title: "How blocked before it backs up",
    narration:
      "A line backs up when the house sends more water than the blocked pipe can carry. The water then rises at the lowest opening, the basement floor drain. A backwater valve fits in the dashed box. It stops the city main from pushing sewage back into the house, but it does not clear a blockage in your own line. With the washer and a shower running, find the smallest blockage that backs this line up.",
    narrationByVariant: {
      plastic:
        "A line backs up when the house sends more water than the blocked pipe can carry. The water then rises at the lowest opening, the basement floor drain. A backwater valve fits in the dashed box. It stops the city main from pushing sewage back into the house, but it does not clear a blockage in your own line. In this model the smoother plastic pipe, with the washer and a shower running, drains until it is 70 per cent blocked. The challenge is for the clay line: switch to Clay tile, 1950s first.",
    },
    variant: "clay",
    focus: ["valve_spot", "floor_drain", "backup", "roots_in", "flow_house", "flow_yard"],
    accents: { valve_spot: "teal", floor_drain: "orange", backup: "ember", roots_in: "ember", flow_house: "orange", flow_yard: "orange" },
    reveal: [...CLOSE, "valve_spot"],
    camera: { preset: "tryit", zoom: 0.6 },
    callouts: [
      { target: "valve_spot", label: "A backwater valve fits here", place: "top" },
      { target: "floor_drain", label: "Floor drain", place: "left" },
    ],
    tryOut: {
      prompt: "On the clay tile line, keep Water running at 48 L/min, the washer and a shower. Raise Blockage in Tune 5 per cent at a time. Stop at the smallest blockage where Result reads Backs up.",
      checkSrc: "(sim) => sim.smallestBackup === true",
      successText: "In this model 65 per cent is the smallest blockage that backs the clay line up. It leaves about 36.8 litres a minute for the 48 that the washer and shower send. At 60 per cent it leaves exactly 48 and still drains.",
    },
  },
];

await buildLesson({
  here: HERE,
  id: "sewer-line",
  title: "Inside the Sewer Line to the Street",
  about: "House sewer line · basement to city main",
  description: "An interactive 3D lesson on the sewer line from a house to the street: the slope that moves the water, the trench it lies in, the cleanout, roots, bellies and grease, and how blocked it can get before it backs up.",
  home: { href: "../model.html#drains--gravity", label: "Drains and vents" },
  variants: [
    { name: "clay", label: "Clay tile, 1950s", defaults: { blockagePct: 30, runningLpm: 48 } },
    { name: "plastic", label: "Plastic pipe, modern", defaults: { blockagePct: 0, runningLpm: 48 } },
  ],
  controls: [
    { id: "blockagePct", label: "Blockage", min: 0, max: 85, step: 5, unit: "%" },
    { id: "runningLpm", label: "Water running", values: [8, 20, 28, 40, 48, 60, 68], unit: "L/min" },
  ],
  telemetry: [
    { id: "capacityLpm", label: "Capacity left", formatSrc: "(s) => `${s.capacityLpm} L/min`" },
    { id: "houseFlowLpm", label: "House flow", formatSrc: "(s) => `${s.houseFlowLpm} L/min · ${s.runningLabel}`" },
    { id: "status", label: "Result", formatSrc: "(s) => `${s.status}`" },
  ],
  steps: STEPS,
});
