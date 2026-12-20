#!/usr/bin/env node
// Builds the "backwater-valve" lesson page into hause/public/lessons/.
//
//   node build.mjs [--out <page.html>] [--no-voice]
//
import { dirname } from "node:path";
import { fileURLToPath } from "node:url";
import { buildLesson } from "../_shared/build-lesson.mjs";

const HERE = dirname(fileURLToPath(import.meta.url));

const ALL_PARTS = [
  "ground", "house_pipe", "floor_drain", "valve_body", "seat", "gate", "floats", "cover", "access_box", "plain_pipe",
  "city_pipe", "sewer_water", "house_water", "waste_flow", "backflow",
];

const ONE_PIPE =
  "In most houses, every sink, toilet, tub and floor drain empties into one pipe under the basement floor, called the building drain. It runs downhill to the city sewer under the street. Here the floor and the ground are cut away so you can see it.";

const STORM =
  "In a heavy rainstorm, more water can reach the city sewer than it can carry away. The sewer fills, and the water level in it rises. When it rises as high as the pipe under your floor, water starts to push back toward the house. You can see it standing in the cut-open pipe on the right. The Sewer level readout at the top gives its height, measured from the basement floor. A minus sign means below the floor.";

const STOP_USING =
  "A backwater valve keeps the sewer out, but it cannot make room for your own water. The more water the house uses while the flap is shut, the sooner the pipe behind it fills and the floor drain overflows. That is why you stop running taps, showers and washers until the sewer drops again.";

const STEPS = [
  {
    step: 0,
    tab: "Overview",
    title: "One pipe carries everything away from the house",
    narration:
      ONE_PIPE + " The box in the middle is a backwater valve. It lets waste flow out and stops sewer water from coming back in. The floor drain beside it is the lowest opening in the house.",
    narrationByVariant: {
      none: ONE_PIPE + " This view shows the pipe with no backwater valve, as in many older houses. The floor drain is the lowest opening in the house. Choose With valve to see the valve.",
    },
    focus: null,
    reveal: ALL_PARTS,
    camera: { preset: "hero", zoom: 0.75 },
    callouts: [
      { target: "valve_body", label: "Backwater valve", place: "right" },
      { target: "floor_drain", label: "Floor drain", place: "top" },
    ],
    tryOut: null,
  },
  {
    step: 1,
    tab: "Normal day",
    title: "On a normal day the flap lies open",
    narration:
      "Inside the valve is a flap, also called a gate. On a normal day it lies flat in the bottom of the valve body, and waste from the house flows over it by gravity. Because the flap rests open, air can still move along the pipe. This kind is called a normally open valve. A clear cover and an access box in the floor let someone look in and clean it.",
    narrationByVariant: {
      none: "With no valve, waste from the house flows straight along the pipe by gravity and on to the city sewer. On a normal day a house with no valve drains just the same as a house with one.",
    },
    focus: ["gate", "floats", "waste_flow", "cover", "access_box"],
    accents: { gate: "orange", floats: "orange", waste_flow: "gold", cover: "teal", access_box: "teal" },
    reveal: ALL_PARTS,
    camera: { preset: "normal", zoom: 1.1 },
    callouts: [
      { target: "gate", label: "Flap, lying open", place: "bottom" },
      { target: "access_box", label: "Access box", place: "top" },
    ],
    tryOut: null,
  },
  {
    step: 2,
    tab: "Storm",
    title: "In a heavy storm the city sewer can fill up",
    narration: STORM + " Here the sewer water has just reached the valve, and the flap is already partly lifted.",
    narrationByVariant: {
      none: STORM + " Here the sewer water has just reached the pipe under the floor, and nothing stands in its way.",
    },
    sim: { sewerLevelM: -0.47 },
    focus: ["backflow", "sewer_water", "house_water", "gate", "floats"],
    accents: { backflow: "cobalt", sewer_water: "cobalt", house_water: "cobalt", gate: "orange", floats: "orange" },
    reveal: ALL_PARTS,
    camera: { preset: "storm", zoom: 0.8 },
    callouts: [
      { target: "backflow", label: "Sewer water coming back", place: "top" },
      { target: "gate", label: "Flap, partly lifted", place: "bottom" },
    ],
    tryOut: null,
  },
  {
    step: 3,
    tab: "Flap shuts",
    title: "Rising water lifts the floats and shuts the flap",
    narration:
      "The flap has a float on each side. As sewer water rises in the valve body, the floats rise and swing the flap up against a rubber ring around the inlet, called the seat. The pressure of the sewer water then holds it shut. Here the sewer stands 30 centimetres higher than the basement floor, nobody is using water, and the basement is dry.",
    narrationByVariant: {
      none: "With no valve there is nothing to shut. Water finds its own level, so when the sewer stands higher than the floor drain, sewage comes up through the drain. Here the sewer stands 30 centimetres higher than the basement floor, and in this model the basement fills to the same depth.",
    },
    sim: { sewerLevelM: 0.3, houseFlowLpm: 0 },
    focus: ["gate", "floats", "seat", "sewer_water", "house_water"],
    accents: { gate: "orange", floats: "orange", seat: "teal", sewer_water: "cobalt", house_water: "gold" },
    reveal: ALL_PARTS,
    camera: { preset: "closes", zoom: 1.05 },
    callouts: [
      { target: "floats", label: "Float", place: "bottom" },
      { target: "seat", label: "Seat", place: "left" },
    ],
    tryOut: null,
  },
  {
    step: 4,
    tab: "House side",
    title: "While the flap is shut, nothing can leave the house",
    narration:
      "A shut flap blocks the pipe both ways. Water you send down a drain cannot get out, so it collects in the pipe behind the valve. In this model that pipe holds about 94 litres. Once it is full, the water comes up at the lowest opening in the house, the basement floor drain. With one tap running at 6 litres a minute, that takes about 16 minutes. In the drawing, the house's own water is tan and the sewer water is blue-grey.",
    narrationByVariant: {
      none: "With no valve, the house pipes and the sewer are one connected body of water. Water you send down a drain just adds to the water in the basement, because the sewer already stands higher than the floor. In this model the basement stays 30 centimetres deep in sewage for as long as the sewer stays this high.",
    },
    sim: { sewerLevelM: 0.3 },
    focus: ["house_water", "sewer_water", "gate", "waste_flow"],
    accents: { house_water: "gold", sewer_water: "cobalt", gate: "orange", waste_flow: "gold" },
    reveal: ALL_PARTS,
    camera: { preset: "house", zoom: 0.79 },
    callouts: [
      { target: "house_water", label: "House water backing up", place: "bottom" },
      { target: "floor_drain", label: "Floor drain", place: "top" },
    ],
    tryOut: null,
  },
  {
    step: 5,
    tab: "Try it",
    title: "Why you stop using water during a backup",
    narration: STOP_USING + " Open Tune and raise House water to see how fast it happens.",
    narrationByVariant: {
      none: STOP_USING + " This view has no valve, so there is no flap to shut. Choose With valve, then open Tune and raise House water.",
    },
    variant: "valve",
    sim: { sewerLevelM: 0.3 },
    focus: ["house_water", "sewer_water", "gate", "waste_flow"],
    accents: { house_water: "gold", sewer_water: "cobalt", gate: "orange", waste_flow: "gold" },
    reveal: ALL_PARTS,
    camera: { preset: "tryit", zoom: 0.75 },
    callouts: [
      { target: "gate", label: "Flap, shut", place: "right" },
      { target: "floor_drain", label: "Floor drain", place: "top" },
    ],
    tryOut: {
      prompt: "Raise House water in Tune until the floor drain would overflow in under 10 minutes.",
      checkSrc: "(sim) => sim.overflow === true && sim.minutesToFloor < 10",
      successText: "In this model the 94 litres of pipe behind the shut flap now fill in under 10 minutes, and then the floor drain overflows.",
    },
  },
];

await buildLesson({
  here: HERE,
  id: "backwater-valve",
  title: "How a Backwater Valve Stops a Sewer Backup",
  about: "Mainline backwater valve · cutaway under the floor",
  description: "An interactive 3D lesson on how a mainline backwater valve keeps a flooded city sewer out of the basement, step by step.",
  home: { href: "../model.html#drains--backwater", label: "Drains" },
  variants: [
    { name: "valve", label: "With valve", defaults: { sewerLevelM: -1.5, houseFlowLpm: 6 } },
    { name: "none", label: "No valve", defaults: { sewerLevelM: -1.5, houseFlowLpm: 6 } },
  ],
  controls: [
    { id: "sewerLevelM", label: "Sewer level", min: -2, max: 0.3, step: 0.01, unit: "m" },
    { id: "houseFlowLpm", label: "House water", min: 0, max: 30, step: 1, unit: "L/min" },
  ],
  telemetry: [
    { id: "sewerLevelM", label: "Sewer level", formatSrc: "(s) => s.sewerLevelM > 0 ? `+${s.sewerLevelM.toFixed(2)} m` : `${s.sewerLevelM.toFixed(2)} m`" },
    { id: "flapLift", label: "Flap", formatSrc: "(s) => !s.hasValve ? `no valve` : s.valveClosed ? `shut` : s.flapLift > 0 ? `lifting` : `open`" },
    {
      id: "minutesToFloor",
      label: "Basement",
      formatSrc: "(s) => s.overflow ? `drain overflows in ${s.minutesToFloor} min` : s.sewageIn ? `sewage ${s.floodDepthCm} cm deep` : `dry`",
    },
  ],
  steps: STEPS,
});
