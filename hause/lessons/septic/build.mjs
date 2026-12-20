#!/usr/bin/env node
// Builds the "septic" lesson page into hause/public/lessons/.
//
//   node build.mjs [--out <page.html>] [--no-voice]
//
import { dirname } from "node:path";
import { fileURLToPath } from "node:url";
import { buildLesson } from "../_shared/build-lesson.mjs";

const HERE = dirname(fileURLToPath(import.meta.url));

const ALL_PARTS = [
  "soil", "soil_tank", "cover_soil", "house", "main_floor", "stack", "building_drain", "cleanout", "floor_drain", "sewer",
  "tank", "tank_top", "partition", "inlet_tee", "filter", "sludge", "scum", "clear_zone", "pump_chamber", "pump", "floats",
  "control", "pressure_line", "trenches", "biomat", "water_table", "house_flow", "inflow", "effluent_flow", "dose_flow",
  "soak_flow",
];
const without = (list, ...ids) => list.filter((id) => !ids.includes(id));
// the overview also shows the storey and the roof above the basement, with the vent through the roof
const HERO_PARTS = [...ALL_PARTS, "house_top"];
// the close views leave out what stands above the lawn far from the subject, so the drawing fits between the captions
const BELOW_LAWN = without(ALL_PARTS, "main_floor", "stack", "control");
const OPEN_TANK = without(BELOW_LAWN, "cover_soil", "tank_top");
const PUMP_VIEW = without(ALL_PARTS, "main_floor", "stack");
const WITH_FAULT = [...BELOW_LAWN, "fault"];
// the last step shows the block of ground round the tank on its own
const TANK_BLOCK = ["soil_tank", "cover_soil", "tank", "tank_top", "partition", "inlet_tee", "filter", "sludge", "scum", "clear_zone", "sewer", "inflow", "effluent_flow"];

const STEPS = [
  {
    step: 0,
    tab: "Overview",
    title: "A house that cleans its own waste water",
    narration:
      "Many homes outside town have no sewer. Their waste water goes to a septic system in the yard: a buried tank that holds back the solids, and a drain field where the soil cleans the water. This drawing is a section, cut straight down through the house, the tank and the field. Depths and distances are squeezed to fit. At this preset four people use older fixtures, about 250 litres each a day.",
    narrationByVariant: {
      saving:
        "Many homes outside town have no sewer. Their waste water goes to a septic system in the yard: a buried tank that holds back the solids, and a drain field where the soil cleans the water. This drawing is a section, cut straight down through the house, the tank and the field. Depths and distances are squeezed to fit. At this preset four people use water-saving fixtures, about 150 litres each a day.",
    },
    focus: null,
    reveal: HERO_PARTS,
    camera: { preset: "hero", zoom: 0.53 },
    callouts: [
      { target: "tank", label: "Septic tank", place: "left" },
      { target: "trenches", label: "Drain field", place: "top" },
    ],
    tryOut: null,
  },
  {
    step: 1,
    tab: "One pipe",
    title: "Everything leaves the house in one pipe",
    narration:
      "Every toilet, sink, shower and the washer drain into one pipe. A stack brings the water down to the building drain under the basement floor, and the basement floor drain joins it there. A cleanout gives a way in to clear a blockage. The drain leaves through a sealed sleeve in the foundation wall and slopes gently down to the tank, so gravity does the moving. At this preset that is about 1000 litres a day.",
    narrationByVariant: {
      saving:
        "Every toilet, sink, shower and the washer drain into one pipe. A stack brings the water down to the building drain under the basement floor, and the basement floor drain joins it there. A cleanout gives a way in to clear a blockage. The drain leaves through a sealed sleeve in the foundation wall and slopes gently down to the tank, so gravity does the moving. At this preset, with water-saving fixtures, that is about 600 litres a day.",
    },
    focus: ["building_drain", "stack", "sewer", "cleanout", "floor_drain", "house_flow", "inflow"],
    accents: { building_drain: "orange", stack: "orange", sewer: "orange", cleanout: "teal", floor_drain: "teal", house_flow: "orange", inflow: "orange" },
    reveal: ALL_PARTS,
    camera: { preset: "house", zoom: 0.9 },
    callouts: [
      { target: "cleanout", label: "Cleanout", place: "top" },
      { target: "building_drain", label: "Building drain", place: "bottom" },
    ],
    tryOut: null,
  },
  {
    step: 2,
    tab: "Settling",
    title: "The tank lets the solids settle out",
    narration:
      "The tank is big and still, so the water slows right down. Heavy solids sink and form sludge on the bottom. Grease and light bits float up as scum. Bacteria that live without air slowly break some of this down, but much of it stays, so both layers grow. The clear liquid in between moves on. A common rule is that water should stay in the tank at least 24 hours. At this preset it stays about 95 hours on average in this model.",
    narrationByVariant: {
      saving:
        "The tank is big and still, so the water slows right down. Heavy solids sink and form sludge on the bottom. Grease and light bits float up as scum. Bacteria that live without air slowly break some of this down, but much of it stays, so both layers grow. The clear liquid in between moves on. A common rule is that water should stay in the tank at least 24 hours. With less water coming in, at this preset it stays about 160 hours on average in this model.",
    },
    focus: ["sludge", "scum", "clear_zone", "effluent_flow", "inflow"],
    accents: { sludge: "gold", scum: "gold", clear_zone: "teal", effluent_flow: "orange", inflow: "orange" },
    reveal: BELOW_LAWN,
    camera: { preset: "tank", zoom: 0.79 },
    callouts: [
      { target: "scum", label: "Scum", place: "top" },
      { target: "sludge", label: "Sludge", place: "left" },
    ],
    tryOut: null,
  },
  {
    step: 3,
    tab: "Inside",
    title: "Baffles, a wall and a filter keep the layers in",
    narration:
      "Here the soil and the lid are lifted off. The inlet baffle turns the incoming water down, below the scum. A wall with an opening at mid depth splits the tank in two. The outlet draws from mid depth through an effluent filter, which needs regular cleaning. At this preset 1000 litres a day pass through. Never enter or lean into a septic tank. The gases inside and the lack of oxygen can kill within minutes. Keep the lids secured.",
    narrationByVariant: {
      saving:
        "Here the soil and the lid are lifted off. The inlet baffle turns the incoming water down, below the scum. A wall with an opening at mid depth splits the tank in two. The outlet draws from mid depth through an effluent filter, which needs regular cleaning. At this preset 600 litres a day pass through. Never enter or lean into a septic tank. The gases inside and the lack of oxygen can kill within minutes. Keep the lids secured.",
    },
    focus: ["inlet_tee", "partition", "filter", "effluent_flow", "inflow", "scum", "sludge", "clear_zone"],
    accents: { inlet_tee: "orange", partition: "teal", filter: "orange", effluent_flow: "orange", inflow: "orange", scum: "gold", sludge: "gold", clear_zone: "teal" },
    reveal: OPEN_TANK,
    camera: { preset: "layers", zoom: 0.71 },
    callouts: [
      { target: "inlet_tee", label: "Inlet baffle", place: "left" },
      { target: "filter", label: "Effluent filter", place: "right" },
    ],
    tryOut: null,
  },
  {
    step: 4,
    tab: "Pumping",
    title: "A pump sends the water out in doses",
    narration:
      "Clay soil takes in water slowly, so here a pump chamber doses the field. Effluent, the liquid leaving the tank, collects there until a float switch starts the pump. The pump pushes a dose, sped up here, through a small pressure pipe to every trench. Then the pipes drain, back to the chamber or out through their holes, so little water is left to freeze. A higher float turns on the alarm light if the pump fails or the field cannot take the dose, as long as the alarm has power. At this preset about 1000 litres a day go out.",
    narrationByVariant: {
      saving:
        "Clay soil takes in water slowly, so here a pump chamber doses the field. Effluent, the liquid leaving the tank, collects there until a float switch starts the pump. The pump pushes a dose, sped up here, through a small pressure pipe to every trench. Then the pipes drain, back to the chamber or out through their holes, so little water is left to freeze. A higher float turns on the alarm light if the pump fails or the field cannot take the dose, as long as the alarm has power. At this preset about 600 litres a day go out.",
    },
    focus: ["pump", "floats", "control", "pressure_line", "dose_flow", "effluent_flow"],
    accents: { pump: "orange", floats: "orange", control: "gold", pressure_line: "orange", dose_flow: "orange", effluent_flow: "orange" },
    reveal: PUMP_VIEW,
    camera: { preset: "pump", zoom: 0.7 },
    callouts: [
      { target: "pump", label: "Pump", place: "left" },
      { target: "floats", label: "Float switch", place: "right" },
    ],
    tryOut: null,
  },
  {
    step: 5,
    tab: "Soil",
    title: "The soil under the trenches cleans the water",
    narration:
      "Each trench holds gravel, or plastic chambers, around a pipe with small holes. The effluent trickles out and down. A thin dark biomat grows where the gravel meets the soil. It slows the water and traps germs. Below it the water seeps through soil that still has air in it, where bacteria clean it. This needs enough soil with air in it above the water table, the top of the ground water. At this preset the field takes about 1000 litres a day.",
    narrationByVariant: {
      saving:
        "Each trench holds gravel, or plastic chambers, around a pipe with small holes. The effluent trickles out and down. A thin dark biomat grows where the gravel meets the soil. It slows the water and traps germs. Below it the water seeps through soil that still has air in it, where bacteria clean it. This needs enough soil with air in it above the water table, the top of the ground water. At this preset, with water-saving fixtures, the field takes about 600 litres a day.",
    },
    focus: ["trenches", "biomat", "water_table", "soak_flow", "dose_flow", "pressure_line"],
    accents: { trenches: "orange", biomat: "ember", water_table: "cobalt", soak_flow: "cobalt", dose_flow: "orange", pressure_line: "orange" },
    reveal: BELOW_LAWN,
    camera: { preset: "field", zoom: 0.78 },
    callouts: [
      { target: "biomat", label: "Biomat", place: "bottom" },
      { target: "water_table", label: "Water table", place: "top" },
    ],
    tryOut: null,
  },
  {
    step: 6,
    tab: "Problems",
    title: "When the field clogs, water comes back up",
    narration:
      "A field often fails when solids wash over from a tank left too long and seal the biomat, so water cannot get through. Effluent ponds and comes up as soggy ground, bright green stripes and a sewage smell. Drains slow and gurgle, and the basement floor drain backs up before the others. In this system the alarm light often comes on first, and a clogged effluent filter can also make drains back up. Grease, wipes, harsh chemicals, all the laundry in one day, driving on the field and tree roots all harm it. This failure is only drawn.",
    narrationByVariant: {
      saving:
        "A field often fails when solids wash over from a tank left too long and seal the biomat, so water cannot get through. Effluent ponds and comes up as soggy ground, bright green stripes and a sewage smell. Drains slow and gurgle, and the basement floor drain backs up before the others. In this system the alarm light often comes on first, and a clogged effluent filter can also make drains back up. Grease, wipes, harsh chemicals, all the laundry in one day, driving on the field and tree roots all harm it. This failure is only drawn.",
    },
    focus: ["fault", "floor_drain", "biomat", "trenches", "soak_flow", "house_flow", "inflow"],
    accents: { fault: "ember", floor_drain: "ember", biomat: "ember", trenches: "gold", soak_flow: "cobalt", house_flow: "orange", inflow: "orange" },
    reveal: WITH_FAULT,
    camera: { preset: "problems", zoom: 0.66 },
    callouts: [
      { target: "fault", label: "Soggy ground", place: "top" },
      { target: "floor_drain", label: "Floor drain", place: "top" },
    ],
    tryOut: null,
  },
  {
    step: 7,
    tab: "Try it",
    title: "How long before the tank needs pumping",
    narration:
      "Sludge and scum build up every year and leave less room for the water to settle. A common rule is to pump the tank before they fill a third of it, often every 3 to 5 years. If they fill much more, solids wash out, clog the effluent filter first and then the field. Pump-outs and repairs are done by a licensed pump-out service and a certified septic installer. Move Years since pumped and watch the layers grow.",
    narrationByVariant: {
      saving:
        "Sludge and scum build up every year and leave less room for the water to settle. A common rule is to pump the tank before they fill a third of it, often every 3 to 5 years. If they fill much more, solids wash out, clog the effluent filter first and then the field. Pump-outs and repairs are done by a licensed pump-out service and a certified septic installer. Water-saving fixtures do not slow the build-up in this model. Move Years since pumped and watch the layers grow.",
    },
    focus: ["sludge", "scum", "clear_zone", "effluent_flow", "inflow"],
    accents: { sludge: "gold", scum: "gold", clear_zone: "teal", effluent_flow: "orange", inflow: "orange" },
    reveal: TANK_BLOCK,
    camera: { preset: "tryit", zoom: 0.95 },
    callouts: [
      { target: "sludge", label: "Sludge", place: "left" },
      { target: "scum", label: "Scum", place: "top" },
    ],
    tryOut: {
      prompt: "Keep People at 4 and find the most years since pumping before sludge and scum fill a third of the tank.",
      checkSrc: "(sim) => sim.people === 4 && sim.overThird === false && sim.oneMoreYearOverThird === true",
      successText:
        "In this model four people add 280 litres of sludge and scum a year, so after 5 years the tank holds 1400 litres of sludge and scum, under a third of 4500 litres. One more year would make 1680 litres, over a third.",
    },
  },
];

await buildLesson({
  here: HERE,
  id: "septic",
  title: "How a Septic System Works",
  about: "Septic tank and drain field · section view",
  description: "An interactive 3D lesson on how a septic tank and drain field treat a house's waste water, step by step.",
  home: { href: "../model.html#drains--septic", label: "Drains" },
  variants: [
    { name: "older", label: "Older fixtures", defaults: { people: 4, years: 2 } },
    { name: "saving", label: "Water-saving fixtures", defaults: { people: 4, years: 2 } },
  ],
  controls: [
    { id: "people", label: "People", min: 1, max: 8, step: 1 },
    { id: "years", label: "Years since pumped", min: 0, max: 15, step: 1, unit: "yr" },
  ],
  telemetry: [
    { id: "flowLpd", label: "Water in", formatSrc: "(s) => `${s.flowLpd} L/day`" },
    { id: "hrtH", label: "Time in tank", formatSrc: "(s) => `${s.washout ? 'at most ' : ''}${s.hrtH} h${s.hrtShort ? ' · under 24 h' : ''}`" },
    { id: "solidsPct", label: "Sludge and scum", formatSrc: "(s) => s.washout ? 'at least 70 % · washing out' : `${s.solidsPct} %${s.overThird ? ' · over a third' : ' of tank'}`" },
  ],
  steps: STEPS,
});
