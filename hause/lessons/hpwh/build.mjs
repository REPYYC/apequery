#!/usr/bin/env node
// Builds the "hpwh" lesson page into hause/public/lessons/.
//
//   node build.mjs [--out <page.html>] [--no-voice]
//
import { dirname } from "node:path";
import { fileURLToPath } from "node:url";
import { buildLesson } from "../_shared/build-lesson.mjs";

const HERE = dirname(fileURLToPath(import.meta.url));

const ALL_PARTS = ["jacket", "tank", "water", "cold_inlet", "dip_tube", "hot_outlet", "convection", "housing", "evaporator", "fan", "compressor", "ref_hot", "condenser", "ref_liquid", "expansion", "ref_cool", "condensate", "element", "air_flow"];

const STEPS = [
  {
    step: 0,
    tab: "Overview",
    title: "A water heater that moves heat instead of making it",
    narration:
      "A heat pump water heater is a tall, insulated tank of water with a small heat pump on top. A fridge moves heat out of the food and into the kitchen. This heat pump moves heat out of the room air and into the water. Here the top cover is off and the tank is cut open. An electric element in the tank is the backup.",
    focus: null,
    reveal: ALL_PARTS,
    camera: { preset: "hero", zoom: 0.9 },
    callouts: [
      { target: "fan", label: "Heat pump", place: "left" },
      { target: "water", label: "Storage tank", place: "right" },
    ],
    tryOut: null,
  },
  {
    step: 1,
    tab: "Room air",
    title: "A fan pulls room air across a cold coil",
    narration:
      "A fan pulls room air across the evaporator, a coil of tube and thin fins. Cold refrigerant inside it boils and soaks up the heat of the air. The air leaves cooler and drier, and the water it gives up drips to a floor drain. In a 20 degree room the air leaves at about 13.1 degrees. In a Calgary basement that helps in summer, but in winter the furnace must replace the heat.",
    focus: ["fan", "evaporator", "air_flow", "condensate"],
    accents: { fan: "orange", evaporator: "cobalt", air_flow: "cobalt", condensate: "teal" },
    reveal: ALL_PARTS,
    camera: { preset: "air", zoom: 0.9 },
    callouts: [
      { target: "evaporator", label: "Evaporator coil", place: "right" },
      { target: "condensate", label: "Condensate drain", place: "right" },
    ],
    tryOut: null,
  },
  {
    step: 2,
    tab: "Compressor",
    title: "The compressor squeezes the refrigerant until it is hot",
    narration:
      "Cool refrigerant gas flows from the evaporator to the compressor, a sealed pump with an electric motor inside. Squeezing a gas makes it hotter. The compressor squeezes the refrigerant until it is much hotter than the tank water, then sends it down the hot gas line. Here the compressor and the fan use 0.5 kilowatts.",
    focus: ["compressor", "ref_cool", "ref_hot"],
    accents: { compressor: "orange", ref_cool: "cobalt", ref_hot: "ember" },
    reveal: ALL_PARTS,
    camera: { preset: "compressor", zoom: 0.9 },
    callouts: [
      { target: "compressor", label: "Compressor", place: "top" },
      { target: "ref_hot", label: "Hot gas line", place: "left" },
    ],
    tryOut: null,
  },
  {
    step: 3,
    tab: "Condenser",
    title: "A coil around the tank gives the heat to the water",
    narration:
      "The hot gas runs through the condenser, a coil wrapped around the tank. Its heat passes through the tank wall into the water, and the refrigerant turns back to a liquid. At the expansion valve its pressure drops and it turns cold again. In a 20 degree room, 0.5 kilowatts of electricity puts 1.5 kilowatts of heat into the water: a COP, or coefficient of performance, of 3.0. The other 1 kilowatt came from the room.",
    focus: ["condenser", "ref_hot", "ref_liquid", "expansion", "water", "convection"],
    accents: { condenser: "orange", ref_hot: "ember", ref_liquid: "teal", expansion: "gold", water: "ember", convection: "ember" },
    reveal: ALL_PARTS,
    camera: { preset: "condenser", zoom: 0.9 },
    callouts: [
      { target: "condenser", label: "Condenser coil", place: "left" },
      { target: "expansion", label: "Expansion valve", place: "right" },
    ],
    tryOut: null,
  },
  {
    step: 4,
    tab: "Backup",
    title: "A slow heat pump gets help from an electric element",
    narration:
      "Hot water leaves from the top of the tank, and cold water comes in down the dip tube to the bottom. The heat pump is slow: in a 20 degree room it heats about 25.8 litres an hour from 5 to 55 degrees. The element heats about 77.4 litres an hour, but gives only 1 kilowatt of heat for each kilowatt of electricity. In Heat pump only it is locked out, so a busy day, or a room under 7 degrees, leaves the tank cooler.",
    narrationByVariant: {
      hybrid:
        "Hot water leaves from the top of the tank, and cold water comes in down the dip tube to the bottom. The heat pump is slow: in a 20 degree room it heats about 25.8 litres an hour from 5 to 55 degrees. The element heats about 77.4 litres an hour, but gives only 1 kilowatt of heat for each kilowatt of electricity. In Hybrid the element takes over when the heat pump falls behind, or when the room is under 7 degrees. The two take turns.",
    },
    focus: ["element", "dip_tube", "cold_inlet", "hot_outlet", "water"],
    accents: { element: "ember", dip_tube: "cobalt", cold_inlet: "cobalt", hot_outlet: "ember", water: "orange" },
    reveal: ALL_PARTS,
    camera: { preset: "drain", zoom: 0.9 },
    callouts: [
      { target: "element", label: "Backup element", place: "right" },
      { target: "dip_tube", label: "Dip tube", place: "left" },
    ],
    tryOut: null,
  },
  {
    step: 5,
    tab: "Try it",
    title: "Why a busy morning brings the element on",
    narration:
      "The preset uses 15 litres of hot water an hour, which the heat pump handles alone at a COP of 3.0. On a busy morning, with showers, laundry and the dishwasher, use climbs. Raise Hot water use in Tune and watch the COP. Once the element has to take over part of the hour, each litre of hot water takes more electricity.",
    narrationByVariant: {
      heatpump:
        "In the Heat pump only setting the element is locked out, so it never comes on. Raise Hot water use past 25.8 litres an hour and the Hot water readout shows the tank falling behind instead. Switch to Hybrid to try the challenge.",
    },
    variant: "hybrid",
    focus: ["element", "fan", "compressor", "air_flow"],
    accents: { element: "ember", fan: "orange", compressor: "orange", air_flow: "cobalt" },
    reveal: ALL_PARTS,
    camera: { preset: "tryit", zoom: 0.9 },
    callouts: [
      { target: "element", label: "Backup element", place: "right" },
      { target: "compressor", label: "Heat pump", place: "top" },
    ],
    tryOut: {
      prompt: "In Hybrid, keep Room air warm enough for the heat pump, then raise Hot water use in Tune until the element has to take over.",
      checkSrc: "(sim) => sim.elementOn === true && sim.hpCanRun === true",
      successText: "In this model the hot water use is more than the heat pump can heat in an hour, so the element takes over part of each hour while the room is still warm enough for the heat pump.",
    },
  },
];

await buildLesson({
  here: HERE,
  id: "hpwh",
  title: "How a Heat Pump Water Heater Works",
  about: "Heat pump water heater · cutaway",
  description: "An interactive 3D lesson on how a heat pump water heater moves heat from room air into a tank of water, step by step.",
  home: { href: "../model.html#hot-water--hpwh", label: "Hot water" },
  variants: [
    { name: "heatpump", label: "Heat pump only", defaults: { roomTempC: 20, drawLph: 15 } },
    { name: "hybrid", label: "Hybrid", defaults: { roomTempC: 20, drawLph: 15 } },
  ],
  controls: [
    { id: "roomTempC", label: "Room air", min: 0, max: 30, step: 1, unit: "°C" },
    { id: "drawLph", label: "Hot water use", min: 5, max: 80, step: 1, unit: "L/h" },
  ],
  telemetry: [
    { id: "cop", label: "Heating", formatSrc: "(s) => s.heatKW > 0 ? `${s.source} · COP ${s.cop.toFixed(1)}` : `Off · room under ${s.cutOutC} °C`" },
    { id: "capacityLph", label: "Hot water", formatSrc: "(s) => `uses ${s.drawLph} · heats ${s.capacityLph.toFixed(1)} L/h${s.keepsUp ? `` : ` · falling behind`}`" },
    { id: "airOutC", label: "Room air out", formatSrc: "(s) => s.hpRunning ? `${s.airOutC.toFixed(1)} °C · ${s.waterLph.toFixed(2)} L/h water` : `fan off`" },
  ],
  steps: STEPS,
});
