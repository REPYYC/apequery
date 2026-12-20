#!/usr/bin/env node
// Builds the "wall-insulation" lesson page into hause/public/lessons/.
//
//   node build.mjs [--out <page.html>] [--no-voice]
//
import { dirname } from "node:path";
import { fileURLToPath } from "node:url";
import { buildLesson } from "../_shared/build-lesson.mjs";

const HERE = dirname(fileURLToPath(import.meta.url));

// The wall and its setting, always drawn. The drywall patch fills the cutaway window in the second bay.
const BASE = ["ground", "foundation", "floors", "studs", "batts", "sheathing", "membrane", "foam", "strapping", "siding", "flashing", "poly", "drywall", "peel_drywall", "patch", "outlet"];
// The strips at the left end that the stair-step peel takes away, outermost first.
const PEEL = ["peel_siding", "peel_strap", "peel_membrane", "peel_sheathing", "peel_batt", "peel_poly"];
const OUTSIDE = [...BASE, "rain"];
const without = (list, ...drop) => list.filter((p) => !drop.includes(p));

const STEPS = [
  {
    step: 0,
    tab: "Overview",
    title: "An outside wall is a stack of layers",
    narration:
      "This is a slice of an outside wall, from the foundation to the floor above, with its layers peeled back in steps. Each layer has a job: shed rain, hold the house up, slow the heat or stop moist air. The wall is drawn shorter and its layers thicker than real. This one is a 1970s wall with 2x4 studs.",
    narrationByVariant: {
      modern:
        "This is a slice of an outside wall, from the foundation to the floor above, with its layers peeled back in steps. Each layer has a job: shed rain, hold the house up, slow the heat or stop moist air. The wall is drawn shorter and its layers thicker than real. This one is a modern wall with deeper 2x6 studs.",
    },
    focus: null,
    reveal: [...OUTSIDE, "peel_batt", "rain_label"],
    camera: { preset: "hero", zoom: 1.0 },
    callouts: [
      { target: "rain_label", label: "Rain on the siding", place: "right" },
      { target: "peel_batt", label: "Insulation", place: "left" },
    ],
    tryOut: null,
  },
  {
    step: 1,
    tab: "Rain",
    title: "Siding, a gap and a membrane keep rain out",
    narration:
      "Siding sheds most rain, but some always gets behind it. Here, wood strips called strapping hold the siding off the wall. Water in this rainscreen gap runs down and drains out over a flashing. Behind the gap, the sheathing membrane, or house wrap, stops water but lets vapour out. Most walls built before the 1990s have siding nailed over building paper with no gap. This drawing shows the gap on both walls so you can compare them.",
    focus: ["siding", "peel_strap", "strapping", "membrane", "peel_membrane", "flashing", "rain"],
    accents: { siding: "orange", peel_strap: "orange", strapping: "orange", membrane: "teal", peel_membrane: "teal", flashing: "teal", rain: "cobalt" },
    reveal: without([...OUTSIDE, ...PEEL], "peel_siding"),
    camera: { preset: "water", zoom: 1.0 },
    callouts: [
      { target: "strapping", label: "Strapping", place: "top" },
      { target: "peel_membrane", label: "Sheathing membrane", place: "left" },
    ],
    tryOut: null,
  },
  {
    step: 2,
    tab: "Frame",
    title: "Sheathing and studs hold the wall up",
    narration:
      "Under the membrane, wood sheathing is nailed to the studs, the upright boards of the frame. It stiffens the wall against wind. The studs stand 400 millimetres apart and carry the floor above down to the foundation. In this 1970s wall they are 89 millimetres deep.",
    narrationByVariant: {
      modern:
        "Under the membrane, wood sheathing is nailed to the studs, the upright boards of the frame. It stiffens the wall against wind. The studs stand 400 millimetres apart and carry the floor above down to the foundation. In this modern wall they are 140 millimetres deep, so the bays hold thicker batts.",
    },
    focus: ["sheathing", "studs", "floors"],
    accents: { sheathing: "orange", studs: "orange", floors: "gold" },
    reveal: [...OUTSIDE, "peel_poly"],
    camera: { preset: "frame", zoom: 1.0 },
    callouts: [
      { target: "sheathing", label: "Sheathing", place: "top" },
      { target: "studs", label: "Stud", place: "left" },
    ],
    tryOut: null,
  },
  {
    step: 3,
    tab: "Layers",
    title: "Batts slow the heat and poly stops the air",
    narration:
      "Now the inside layers, with the drywall cut back. Batts of insulation fill the bays between the studs and slow the heat. On the warm side, a polyethylene sheet, the poly, is the air and vapour barrier. It keeps moist house air away from the cold sheathing. Drywall covers it.",
    focus: ["batts", "peel_batt", "poly", "peel_poly", "drywall"],
    accents: { batts: "orange", peel_batt: "orange", poly: "teal", peel_poly: "teal", drywall: "cobalt" },
    reveal: [...without(BASE, "peel_drywall"), ...without(PEEL, "peel_drywall"), "batt_end"],
    camera: { preset: "layers", zoom: 1.0 },
    callouts: [
      { target: "peel_poly", label: "Poly air and vapour barrier", place: "right" },
      { target: "batt_end", label: "Batt insulation", place: "right" },
    ],
    tryOut: null,
  },
  {
    step: 4,
    tab: "Studs",
    title: "Studs are thermal bridges",
    narration:
      "This is the inside face as a thermal camera sees it, on a scale from purple at 10 °C to yellow at 21 °C. The insulated bays show orange. Wood lets heat through about three times faster than batts, so each stud is a cooler, redder stripe. In this model, with no foam, this wall rates RSI 2.02, the metric R-value. At -30 °C outside and 21 °C inside it loses 25.2 watts per square metre.",
    narrationByVariant: {
      modern:
        "This is the inside face as a thermal camera sees it, on a scale from purple at 10 °C to yellow at 21 °C. The insulated bays show yellow-orange. Wood lets heat through about three times faster than batts, so each stud is a cooler, redder stripe. In this model, with no foam, this wall rates RSI 2.98, the metric R-value. At -30 °C outside and 21 °C inside it loses 17.1 watts per square metre.",
    },
    focus: ["thermal", "thermal_bay"],
    accents: { thermal: "orange", thermal_bay: "orange" },
    reveal: [...BASE, ...PEEL, "thermal", "thermal_bay"],
    camera: { preset: "thermal", zoom: 1.0 },
    callouts: [
      { target: "thermal", label: "Stud, cooler", place: "left" },
      { target: "thermal_bay", label: "Insulated bay", place: "right" },
    ],
    tryOut: null,
  },
  {
    step: 5,
    tab: "Air leak",
    title: "Moist house air leaks into the wall at an outlet",
    narration:
      "Here the drywall is cut away. The poly was cut loosely around this outlet box. When the house air pushes outward, warm moist air slips through the gap and up to the back of the sheathing. In this model, with no foam and -30 °C outside, that is -25.2 °C. House air at 21 °C and 30 % humidity has a dew point of 2.7 °C, so its water vapour freezes there as frost.",
    narrationByVariant: {
      modern:
        "Here the drywall is cut away. The poly was cut loosely around this outlet box. When the house air pushes outward, warm moist air slips through the gap and up to the back of the sheathing. In this model, with no foam and -30 °C outside, that is -26.9 °C. House air at 21 °C and 30 % humidity has a dew point of 2.7 °C, so its water vapour freezes there as frost.",
    },
    focus: ["outlet", "leak", "frost", "poly"],
    accents: { outlet: "orange", leak: "ember", frost: "cobalt", poly: "teal" },
    reveal: [...without(BASE, "patch"), ...PEEL, "leak", "frost"],
    camera: { preset: "leak", zoom: 1.1 },
    callouts: [
      { target: "outlet", label: "Gap in the poly", place: "left" },
      { target: "frost", label: "Back of the sheathing", place: "right" },
    ],
    tryOut: null,
  },
  {
    step: 6,
    tab: "Problems",
    title: "What goes wrong in a wall",
    narration:
      "Old walls feel cold. Frost from air leaks melts in spring and can grow mould on the sheathing. Siding nailed tight, with no gap, can hold rain against the sheathing, and sheathing that stays wet can rot. A thermal camera finds a bay where the batt slumped or was never put in. Older walls can hide vermiculite or products with asbestos, so have them tested before a wall is opened.",
    focus: ["thermal_fault", "mould"],
    accents: { thermal_fault: "orange", mould: "ember" },
    reveal: [...without(BASE, "patch"), ...PEEL, "thermal_fault", "mould"],
    camera: { preset: "wrong", zoom: 1.0 },
    callouts: [
      { target: "thermal_fault", label: "Slumped batt", place: "left" },
      { target: "mould", label: "Mould", place: "right" },
    ],
    tryOut: null,
  },
  {
    step: 7,
    tab: "Try it",
    title: "How much foam matches a modern wall",
    narration:
      "Re-siding is the time to add rigid foam outside the sheathing. It covers the studs, so it cuts their thermal bridges and warms the sheathing, though on the coldest days the sheathing can stay below the dew point. Find the least foam that brings this 1970s wall up to a modern 2x6 wall. Re-siding and adding foam are jobs for qualified contractors. A wall with poly inside needs enough foam, so they size it, and some jobs need a permit.",
    narrationByVariant: {
      modern:
        "Rigid foam outside the sheathing covers the studs, so it cuts their thermal bridges and warms the sheathing, though on the coldest days the sheathing can stay below the dew point. In this model, 25 mm of foam takes this modern wall to RSI 3.99. The challenge is for the old wall: switch to the 1970s 2x4 wall first. Re-siding and adding foam are jobs for qualified contractors. A wall with poly inside needs enough foam, so they size it, and some jobs need a permit.",
    },
    variant: "old",
    focus: ["foam", "sheathing", "membrane"],
    accents: { foam: "teal", sheathing: "orange", membrane: "teal" },
    reveal: OUTSIDE,
    camera: { preset: "tryit", zoom: 0.92 },
    callouts: [
      { target: "sheathing", label: "Sheathing", place: "top" },
      { target: "membrane", label: "Foam goes here", place: "top" },
    ],
    tryOut: {
      prompt: "On the 1970s 2x4 wall, raise Exterior foam in Tune 5 mm at a time. Stop at the least foam that brings Wall rating to RSI 2.98, the modern 2x6 wall's rating.",
      checkSrc: "(sim) => sim.leastFoamMatch === true",
      successText: "In this model 25 mm of foam is the least that works. The 1970s wall now rates RSI 2.98, as good as the modern 2x6 wall. At 20 mm it rates only 2.80.",
    },
  },
];

await buildLesson({
  here: HERE,
  id: "wall-insulation",
  title: "Inside an Outside Wall",
  about: "Wood-frame wall · layered cutaway",
  description: "An interactive 3D lesson on the layers of an outside wall: how they keep rain out, slow the heat, stop moist air, and what exterior foam adds.",
  home: { href: "../model.html#structure--wall-layers", label: "Structure" },
  variants: [
    { name: "old", label: "1970s 2x4 wall", defaults: { outdoorC: -30, foamMm: 0 } },
    { name: "modern", label: "Modern 2x6 wall", defaults: { outdoorC: -30, foamMm: 0 } },
  ],
  controls: [
    { id: "outdoorC", label: "Outdoors", min: -40, max: 10, step: 1, unit: "°C" },
    { id: "foamMm", label: "Exterior foam", min: 0, max: 100, step: 5, unit: "mm" },
  ],
  telemetry: [
    { id: "heatLossW", label: "Heat loss", formatSrc: "(s) => `${s.heatLossW.toFixed(1)} W/m²`" },
    { id: "effectiveRsi", label: "Wall rating", formatSrc: "(s) => `RSI ${s.effectiveRsi.toFixed(2)} · R-${s.rValue.toFixed(1)}`" },
    { id: "sheathingC", label: "Back of sheathing", formatSrc: "(s) => `${s.sheathingC.toFixed(1)} °C · ${s.belowDewPoint ? `below` : `above`} dew point`" },
  ],
  steps: STEPS,
});
