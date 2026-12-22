#!/usr/bin/env node
// Builds the "roof-layers" lesson page into hause/public/lessons/.
//
//   node build.mjs [--out <page.html>] [--no-voice]
//
import { dirname } from "node:path";
import { fileURLToPath } from "node:url";
import { buildLesson } from "../_shared/build-lesson.mjs";

const HERE = dirname(fileURLToPath(import.meta.url));

// The roof and its setting, always drawn.
const BASE = ["wall", "ceiling", "insulation", "trusses", "baffle", "deck", "fascia", "drip_edge", "eavestrough", "membrane", "underlayment", "starter", "shingles", "sealant", "nails", "vent_pipe", "boot", "side_wall", "step_flashing"];
// The strips at the cut end that the stair-step peel takes away, top layer first.
const PEEL = ["peel_shingles", "peel_starter", "peel_underlay", "peel_membrane", "peel_deck"];
const WHOLE = [...BASE, ...PEEL];
const without = (list, ...drop) => list.filter((p) => !drop.includes(p));

const STEPS = [
  {
    step: 0,
    tab: "Overview",
    title: "A shingle roof is a stack of layers",
    narration:
      "This is the bottom two metres of one roof slope, with the eavestrough along its edge and a short piece of the outside wall below. The near end is cut open so the layers show. Rain runs down the shingles and into the eavestrough. Under the shingles are more layers, each with a job. The thin layers are drawn thicker than real. This roof has a low slope: it rises 4 for every 12 across, about 18 degrees.",
    narrationByVariant: {
      steep:
        "This is the bottom two metres of one roof slope, with the eavestrough along its edge and a short piece of the outside wall below. The near end is cut open so the layers show. Rain runs down the shingles and into the eavestrough. Under the shingles are more layers, each with a job. The thin layers are drawn thicker than real. This roof has a steep slope: it rises 8 for every 12 across, about 34 degrees.",
    },
    focus: null,
    reveal: [...WHOLE, "rain", "rain_label"],
    camera: { preset: "hero", zoom: 0.44 },
    callouts: [
      { target: "rain_label", label: "Rain on the shingles", place: "right" },
      { target: "eavestrough", label: "Eavestrough", place: "bottom" },
    ],
    tryOut: null,
  },
  {
    step: 1,
    tab: "Shingles",
    title: "Shingles shed water, they do not seal it out",
    narration:
      "Asphalt shingles work like scales. Each row laps over the row below, so water always lands on the next shingle down. Each shingle is 336 millimetres tall and only 143 show, so every spot has at least two layers. The top row here is left uncovered. On it you can see the sealant strip, a line of tar that softens in the sun and glues down the row above, and the nails just above it. On a finished roof the next row covers both.",
    focus: ["shingles", "peel_shingles", "sealant", "nails", "rain"],
    accents: { shingles: "orange", peel_shingles: "orange", sealant: "ember", nails: "gold", rain: "cobalt" },
    reveal: [...WHOLE, "rain", "overlap_label"],
    camera: { preset: "shingles", zoom: 0.46 },
    callouts: [
      { target: "sealant", label: "Sealant strip", place: "left" },
      { target: "nails", label: "Nails", place: "top" },
    ],
    tryOut: null,
  },
  {
    step: 2,
    tab: "Under",
    title: "Under the shingles: underlayment and the deck",
    narration:
      "Wind can push rain uphill and in under the edge of a shingle. So the roof has a second line of defence. Underlayment is a sheet rolled out over the roof deck before the shingles go on. Water that gets under the shingles lands on it and runs down to the edge. Along the edge, the blue sheet is a thicker membrane, covered in a later step. Below both is the roof deck: sheets of wood nailed to the frame. The deck holds the nails and stiffens the roof.",
    focus: ["underlayment", "deck", "wind_rain", "shingles"],
    accents: { underlayment: "teal", deck: "orange", wind_rain: "cobalt", shingles: "gold" },
    reveal: [...BASE, "peel_deck", "wind_rain", "rain"],
    camera: { preset: "under", zoom: 0.45 },
    callouts: [
      { target: "underlayment", label: "Underlayment", place: "top" },
      { target: "deck", label: "Roof deck", place: "left" },
    ],
    tryOut: null,
  },
  {
    step: 3,
    tab: "Layers",
    title: "Peel the layers back to the truss",
    narration:
      "Here every layer is peeled back in steps. From the top: shingles, the starter strip at the edge, underlayment, the blue membrane, the wood deck, then the trusses, the frames that hold the roof up. Trusses stand 600 millimetres apart. Below them, attic insulation lies on the ceiling. A foam vent baffle in each space keeps a path open above the insulation, so outdoor air from vents under the eave can reach the attic.",
    focus: ["trusses", "baffle", "insulation", "deck", "membrane", "underlayment", "starter", "shingles"],
    accents: { trusses: "orange", baffle: "cobalt", insulation: "gold", deck: "orange", membrane: "cobalt", underlayment: "teal", starter: "gold", shingles: "orange" },
    reveal: BASE,
    camera: { preset: "layers", zoom: 0.44 },
    callouts: [
      { target: "trusses", label: "Truss", place: "top" },
      { target: "baffle", label: "Vent baffle", place: "left" },
    ],
    tryOut: null,
  },
  {
    step: 4,
    tab: "Eave",
    title: "At the eave, a membrane guards against ice",
    narration:
      "The eave is the cold edge of the roof, out past the warm house. In winter, meltwater can freeze there into a ridge of ice. More meltwater ponds behind the ice and backs up under the shingles. So the eave gets a self-sticking ice and water membrane. It sticks to the deck and seals around the nails driven through it. Backed-up water sits on it, as long as the membrane reaches higher than the water. On this low slope, a pond 100 millimetres deep reaches about 0.32 metres up the roof. A metal drip edge sends water clear of the wood and into the eavestrough.",
    narrationByVariant: {
      steep:
        "The eave is the cold edge of the roof, out past the warm house. In winter, meltwater can freeze there into a ridge of ice. More meltwater ponds behind the ice and backs up under the shingles. So the eave gets a self-sticking ice and water membrane. It sticks to the deck and seals around the nails driven through it. Backed-up water sits on it, as long as the membrane reaches higher than the water. On this steep slope, a pond 100 millimetres deep reaches only about 0.18 metres up the roof. A metal drip edge sends water clear of the wood and into the eavestrough.",
    },
    focus: ["membrane", "drip_edge", "ice", "pond", "melt"],
    accents: { membrane: "cobalt", drip_edge: "teal", ice: "cobalt", pond: "cobalt", melt: "cobalt" },
    reveal: [...BASE, "ice", "pond", "melt", "backup_label"],
    camera: { preset: "eave", zoom: 0.45 },
    callouts: [
      { target: "membrane", label: "Ice and water membrane", place: "left" },
      { target: "drip_edge", label: "Drip edge", place: "bottom" },
    ],
    tryOut: null,
  },
  {
    step: 5,
    tab: "Holes",
    title: "Every hole and joint needs flashing",
    narration:
      "Most roof leaks start where something breaks the surface. Here a plumbing vent pipe comes up through the deck. A boot flashing seals it: a metal plate with a rubber collar that grips the pipe. The top of the plate tucks under the shingles above, and the bottom lies over the shingles below. Where the roof meets a wall, step flashing does the same job. Each row gets one bent piece of metal, turned up the wall behind the siding. A valley, where two slopes meet, gets a metal or membrane lining. No valley is drawn here.",
    focus: ["boot", "vent_pipe", "step_flashing", "side_wall"],
    accents: { boot: "orange", vent_pipe: "teal", step_flashing: "teal", side_wall: "gold" },
    reveal: [...WHOLE, "rain"],
    camera: { preset: "holes", zoom: 0.46 },
    callouts: [
      { target: "boot", label: "Vent boot", place: "left" },
      { target: "step_flashing", label: "Step flashing", place: "top" },
    ],
    tryOut: null,
  },
  {
    step: 6,
    tab: "Problems",
    title: "What goes wrong on a shingle roof",
    narration:
      "Shingles wear out. With age they curl at the corners and shed their grit, leaving bald dark patches. Wind can break the sealant strip and lift a shingle. Hail leaves dark bruises where it knocks the grit off. The rubber collar of a vent boot can crack before the shingles fail. With no drip edge, the wood at the roof edge can rot. Indoors, the first sign is often a brown stain on a ceiling. Do not walk on the roof to check it. Look from the ground with binoculars, or from a ladder at the eave. After hail or strong wind, have a qualified roofer inspect it before you make an insurance claim.",
    focus: ["damage", "shingles", "peel_shingles", "boot"],
    accents: { damage: "ember", shingles: "gold", peel_shingles: "gold", boot: "ember" },
    reveal: [...WHOLE, "damage", "hail_label", "curl_label"],
    camera: { preset: "wrong", zoom: 0.4 },
    callouts: [
      { target: "hail_label", label: "Hail bruises", place: "left" },
      { target: "damage", label: "Lifted by wind", place: "top" },
    ],
    tryOut: null,
  },
  {
    step: 7,
    tab: "Try it",
    title: "How far up must the membrane go",
    narration:
      "In this lesson the membrane must run from the roof edge to a point 300 millimetres inside the warm face of the wall, measured level. The orange plumb line marks that point, and the orange line across the roof shows where it lands. A wider overhang pushes the line further up the roof. One roll is 0.91 metres wide, and a second row adds 0.82 metres. Change Eave overhang in Tune and watch the rows. Roofing work needs fall protection and is a job for qualified roofers.",
    narrationByVariant: {
      steep:
        "In this lesson the membrane must run from the roof edge to a point 300 millimetres inside the warm face of the wall, measured level. The orange plumb line marks that point, and the orange line across the roof shows where it lands. On this steep roof the same level distance is longer along the slope, so in this model one row covers an overhang of only 0.30 metres. The challenge is for the low-slope roof: switch to Low slope, 4 in 12 first. Roofing work needs fall protection and is a job for qualified roofers.",
    },
    variant: "low",
    focus: ["membrane", "peel_membrane", "guide", "wall"],
    accents: { membrane: "cobalt", peel_membrane: "cobalt", guide: "orange", wall: "gold" },
    reveal: [...BASE, "peel_deck", "peel_membrane", "peel_underlay", "guide", "reach_label", "inside_label"],
    camera: { preset: "tryit", zoom: 0.46 },
    callouts: [
      { target: "reach_label", label: "Membrane must reach here", place: "top" },
      { target: "inside_label", label: "300 mm inside the wall", place: "left" },
    ],
    tryOut: {
      prompt: "On the low-slope roof, change Eave overhang in Tune 0.05 m at a time. Stop at the widest overhang that one row of membrane still covers.",
      checkSrc: "(sim) => sim.widestOneRow === true",
      successText: "In this model 0.40 m is the widest. The membrane must then be 0.90 m up the slope, just inside one 0.91 m roll. At 0.45 m it must be 0.95 m, so a second row is needed.",
    },
  },
];

await buildLesson({
  here: HERE,
  id: "roof-layers",
  title: "Inside a Shingle Roof",
  about: "Asphalt shingle roof · layered cutaway",
  description: "An interactive 3D lesson on the layers of an asphalt shingle roof: how shingles shed rain, what the underlayment, membrane and flashing do, and how far up the eave the ice membrane must go.",
  home: { href: "../model.html#roof--vented", label: "Roof" },
  variants: [
    { name: "low", label: "Low slope, 4 in 12", defaults: { overhangM: 0.6 } },
    { name: "steep", label: "Steep slope, 8 in 12", defaults: { overhangM: 0.6 } },
  ],
  controls: [
    { id: "overhangM", label: "Eave overhang", min: 0.25, max: 0.85, step: 0.05, unit: "m" },
  ],
  telemetry: [
    { id: "widthM", label: "Membrane needed", formatSrc: "(s) => `${s.widthM.toFixed(2)} m up the slope`" },
    { id: "rows", label: "Rows of membrane", formatSrc: "(s) => `${s.rows} · covers ${s.coveredM.toFixed(2)} m`" },
    { id: "slopeDeg", label: "Slope", formatSrc: "(s) => `${s.riseIn12} in 12 · ${s.slopeDeg.toFixed(1)}°`" },
  ],
  steps: STEPS,
});
