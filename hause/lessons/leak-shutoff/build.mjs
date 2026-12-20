#!/usr/bin/env node
// Builds the "leak-shutoff" lesson page into hause/public/lessons/.
//
//   node build.mjs [--out <page.html>] [--no-voice]
//
import { dirname } from "node:path";
import { fileURLToPath } from "node:url";
import { buildLesson } from "../_shared/build-lesson.mjs";

const HERE = dirname(fileURLToPath(import.meta.url));

// The water service corner on its own: the wall left of the seam (no floor), the pipe from the wall to the cold main,
// the main shutoff, the meter, the automatic valve and its actuator, the flow sensor and the hub.
const SERVICE_PARTS = ["wall_a", "service_pipe", "main_shutoff", "meter", "auto_valve", "actuator", "actuator_cover", "flow_sensor", "hub"];
// Everything.
const ALL_PARTS = [...SERVICE_PARTS, "floor_a", "room_b", "house_pipes", "water_heater", "sump", "bar_sink", "washer", "hose", "leak_sensor", "other_sensors", "floor_water", "water_flow", "signal"];
// The layers step: the actuator's cover is off.
const LAYER_PARTS = SERVICE_PARTS.filter((id) => id !== "actuator_cover");

const STEPS = [
  {
    step: 0,
    tab: "Overview",
    title: "Sensors on the floor, a valve on the main",
    narration:
      "This basement is drawn cut open: the water main at the left, then a water heater, a sump, a bar sink and the laundry. Small sensors sit on the floor where leaks start. When one gets wet, a hub on the wall closes a motorised valve on the main. Pipes and devices are drawn bigger than real, and the floor at about half size.",
    narrationByVariant: {
      sensors:
        "This basement is drawn cut open: the water main at the left, then a water heater, a sump, a bar sink and the laundry. Small sensors sit on the floor where leaks start. When one gets wet, a hub on the wall raises the alarm. This version has no automatic valve. Pipes and devices are drawn bigger than real, and the floor at about half size.",
    },
    focus: null,
    reveal: ALL_PARTS,
    camera: { preset: "hero", zoom: 0.5 },
    callouts: [
      { target: "hub", label: "Hub", place: "left" },
      { target: "leak_sensor", label: "Leak sensor", place: "bottom" },
    ],
    tryOut: null,
  },
  {
    step: 1,
    tab: "Water in",
    title: "Water comes in through the main shutoff and the meter",
    narration:
      "The water main comes in from the street through the foundation wall. First comes the main shutoff, a valve closed by hand with its lever. Then comes the meter, which belongs to the water utility. Everyone in the house should know where the main shutoff is and how to close it.",
    narrationByVariant: {
      sensors:
        "The water main comes in from the street through the foundation wall. First comes the main shutoff, a valve closed by hand with its lever. Then comes the meter, which belongs to the water utility. With no automatic valve, this hand valve is the way to stop a leak, so everyone should know where it is.",
    },
    focus: ["main_shutoff", "meter", "service_pipe"],
    accents: { main_shutoff: "orange", meter: "gold", service_pipe: "cobalt" },
    reveal: SERVICE_PARTS,
    camera: { preset: "service", zoom: 0.98 },
    callouts: [
      { target: "main_shutoff", label: "Main shutoff", place: "right" },
      { target: "meter", label: "Water meter", place: "right" },
    ],
    tryOut: null,
  },
  {
    step: 2,
    tab: "Inside the valve",
    title: "A small motor turns a ball a quarter turn",
    narration:
      "With the cover off: a small motor turns a set of gears, drawn here as just two, and they turn a ball inside the valve. Its hole, the bore, lines up with the pipe to let water through, or turns across it to stop it. Beside it, a flow sensor tells the hub how much water is moving.",
    narrationByVariant: {
      sensors:
        "This version has no automatic valve, so this pipe is plain. With one fitted, a small motor and a set of gears turn a ball with a hole through it a quarter turn to stop the water.",
    },
    focus: ["actuator", "auto_valve", "flow_sensor"],
    accents: { actuator: "orange", auto_valve: "orange", flow_sensor: "teal" },
    reveal: LAYER_PARTS,
    camera: { preset: "actuator", zoom: 1.065 },
    callouts: [
      { target: "actuator", label: "Motor and gears", place: "left" },
      { target: "auto_valve", label: "Ball and bore", place: "bottom" },
    ],
    tryOut: null,
  },
  {
    step: 3,
    tab: "Sensors",
    title: "Sensors sit where leaks usually start",
    narration:
      "A leak sensor is a small battery puck with metal contacts underneath. Water bridges the contacts, and the sensor sends a radio signal to the hub. Here they sit beside the water heater, beside the sump, under the bar sink and near the washer. At the preset the washer's sensor is 1 metre from where the hose will burst.",
    narrationByVariant: {
      sensors:
        "A leak sensor is a small battery puck with metal contacts underneath. Water bridges the contacts, and the sensor sends a radio signal to the hub. Here they sit beside the water heater, beside the sump, under the bar sink and near the washer. At the preset the washer's sensor is 1 metre from where the hose will burst.",
    },
    focus: ["leak_sensor", "other_sensors", "hub"],
    accents: { leak_sensor: "orange", other_sensors: "orange", hub: "gold" },
    reveal: ALL_PARTS,
    camera: { preset: "sensors", zoom: 0.5 },
    callouts: [
      { target: "leak_sensor", label: "Washer sensor", place: "bottom" },
      { target: "other_sensors", label: "Water heater sensor", place: "bottom" },
    ],
    tryOut: null,
  },
  {
    step: 4,
    tab: "Burst",
    title: "A washer hose bursts and water spreads",
    narration:
      "The cold hose to the washer bursts, and the water pressure keeps pushing water out. In this model the water spreads in an even layer 3 millimetres deep, so the wet circle keeps growing. At the preset, a leak of 20 litres a minute reaches the sensor 1 metre away after 28 seconds. The animation is sped up.",
    narrationByVariant: {
      sensors:
        "The cold hose to the washer bursts, and the water pressure keeps pushing water out. In this model the water spreads in an even layer 3 millimetres deep, so the wet circle keeps growing. At the preset, a leak of 20 litres a minute reaches the sensor 1 metre away after 28 seconds, valve or not. The animation is sped up.",
    },
    focus: ["hose", "floor_water", "leak_sensor", "water_flow"],
    accents: { hose: "ember", floor_water: "cobalt", leak_sensor: "orange", water_flow: "cobalt" },
    reveal: ALL_PARTS,
    camera: { preset: "burst", zoom: 0.56 },
    callouts: [
      { target: "hose", label: "Burst hose", place: "right" },
      { target: "leak_sensor", label: "Leak sensor", place: "bottom" },
    ],
    tryOut: null,
  },
  {
    step: 5,
    tab: "Shut off",
    title: "The wet sensor raises the alarm",
    narration:
      "The wet sensor signals the hub, and the hub tells the valve's motor to turn the ball across the pipe. That needs a working sensor battery and power at the hub and the valve. In this model it takes 10 seconds, and at the preset 12.8 litres get out and 4.3 square metres of floor get wet.",
    narrationByVariant: {
      sensors:
        "The wet sensor signals the hub, which sounds an alarm and can send a message to a phone. With no valve the water keeps running. This model assumes nobody is home and the main is closed by hand 2 hours after the alarm. At the preset 2409 litres get out, and the whole floor gets wet.",
    },
    focus: ["leak_sensor", "signal", "hub", "auto_valve", "actuator", "floor_water"],
    accents: { leak_sensor: "orange", signal: "gold", hub: "gold", auto_valve: "orange", actuator: "orange", floor_water: "cobalt" },
    reveal: ALL_PARTS,
    camera: { preset: "close", zoom: 0.5 },
    callouts: [
      { target: "hub", label: "Hub", place: "top" },
      { target: "actuator_cover", label: "Valve turns shut", place: "left" },
    ],
    tryOut: null,
  },
  {
    step: 6,
    tab: "Problems",
    title: "What goes wrong, and what helps",
    narration:
      "A sensor with a flat battery stays silent, so most warn when the battery is low. A sensor where water never runs never gets wet. A valve that never moves can stick, so many systems turn it now and then. Some close it overnight and watch the pressure: if it keeps falling, there may be a hidden drip. And everyone should know how to close the main by hand.",
    narrationByVariant: {
      sensors:
        "A sensor with a flat battery stays silent, so most warn when the battery is low. A sensor where water never runs never gets wet. Without an automatic valve, the alarm only helps if someone hears it or reads the message and closes the main shutoff by hand. Water that reaches outlets or cords can give a shock, so keep out of it.",
    },
    focus: ["leak_sensor", "other_sensors", "main_shutoff", "auto_valve", "actuator_cover"],
    accents: { leak_sensor: "orange", other_sensors: "orange", main_shutoff: "ember", auto_valve: "gold", actuator_cover: "gold" },
    reveal: ALL_PARTS,
    camera: { preset: "problems", zoom: 0.5 },
    callouts: [
      { target: "main_shutoff", label: "Main shutoff", place: "right" },
      { target: "leak_sensor", label: "Leak sensor", place: "bottom" },
    ],
    tryOut: null,
  },
  {
    step: 7,
    tab: "Try it",
    title: "How far from the washer can the sensor sit?",
    narration:
      "Before the sensor gets wet, the water fills a circle out to it. So the water lost before the alarm grows with the distance squared: twice as far, four times as much. In Tune, set Leak size to 20 litres a minute, then find the farthest spot that keeps the water under 100 litres.",
    narrationByVariant: {
      sensors:
        "Without a valve the water runs until someone closes the main. In this model that is 2 hours after the alarm, so a 20 litre a minute leak lets out more than 2400 litres wherever the sensor sits. No spot keeps it under 100 litres. Switch to With valve to try the challenge.",
    },
    variant: "valve",
    focus: ["leak_sensor", "floor_water", "hose"],
    accents: { leak_sensor: "orange", floor_water: "cobalt", hose: "ember" },
    reveal: ALL_PARTS,
    camera: { preset: "tryit", zoom: 0.5 },
    callouts: [
      { target: "leak_sensor", label: "Leak sensor", place: "bottom" },
      { target: "hose", label: "Burst hose", place: "right" },
    ],
    tryOut: {
      prompt: "With the valve, set Leak size to 20 L/min. Then move Sensor distance as far as it can go while less than 100 litres get out.",
      checkSrc: "(sim) => sim.valveFitted === true && sim.leakLpm === 20 && sim.distanceM >= 3.2 && sim.releasedL < 100",
      successText: "In this model a sensor 3.2 m from a 20 L/min burst lets the valve shut with less than 100 litres out.",
    },
  },
];

await buildLesson({
  here: HERE,
  id: "leak-shutoff",
  title: "How a Leak Shutoff System Works",
  about: "Leak sensors and automatic shutoff · basement section",
  description: "An interactive 3D lesson on how floor leak sensors and an automatic shutoff valve stop a burst hose from flooding a basement, step by step.",
  home: { href: "../model.html#luxury--smart-protect", label: "Comforts" },
  variants: [
    { name: "valve", label: "With valve", defaults: { leakLpm: 20, distanceM: 1.0 } },
    { name: "sensors", label: "Sensors only", defaults: { leakLpm: 20, distanceM: 1.0 } },
  ],
  controls: [
    { id: "leakLpm", label: "Leak size", min: 5, max: 45, step: 1, unit: "L/min" },
    { id: "distanceM", label: "Sensor distance", min: 0.3, max: 4.0, step: 0.1, unit: "m" },
  ],
  telemetry: [
    { id: "wetS", label: "Burst: sensor wet in", formatSrc: "(s) => `${s.wetS} s`" },
    { id: "releasedL", label: "Burst: water out", formatSrc: "(s) => `${s.releasedL} L · ${s.valveFitted ? `valve shuts` : `shut by hand`}`" },
    { id: "areaM2", label: "Burst: floor wet", formatSrc: "(s) => s.floorFull ? `whole floor, ${s.areaM2} m²` : `${s.areaM2} m²`" },
  ],
  steps: STEPS,
});
