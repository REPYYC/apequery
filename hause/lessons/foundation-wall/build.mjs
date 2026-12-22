#!/usr/bin/env node
// Builds the "foundation-wall" lesson page into hause/public/lessons/.
//
//   node build.mjs [--out <page.html>] [--no-voice]
//
import { dirname } from "node:path";
import { fileURLToPath } from "node:url";
import { buildLesson } from "../_shared/build-lesson.mjs";

const HERE = dirname(fileURLToPath(import.meta.url));

// The wall and its setting, always drawn.
const BASE = ["ground", "footing", "wall", "joint", "slab", "subslab", "sill", "floor", "finish", "damp", "sheet", "gravel", "cloth", "tile", "underpipe", "sump", "discharge", "soil", "native", "downspout", "grade", "surface", "tileflow", "seep"];
// The strips near the cut end that the stair-step peel takes away, outermost first.
const PEEL = ["peel_soil", "peel_gravel", "peel_sheet", "peel_damp"];
// Layers close together at the cut end, or every layer cut back and spread out.
const CLOSE = [...BASE, ...PEEL, "peel_finish", "rain_c", "water_c"];
const SPREAD = [...BASE, "peel_finish", "rain_w"];
const without = (list, ...drop) => list.filter((p) => !drop.includes(p));

const SAFETY = "Never dig beside a foundation without having buried lines located first, and a hole deeper than your waist needs shoring. Foundation repair is a job for qualified contractors.";

const STEPS = [
  {
    step: 0,
    tab: "Overview",
    title: "A basement wall holds back wet soil",
    narration:
      "This is a cut through one basement wall and the soil beside it, from below the footing up to the main floor. The soil and the layers on the wall are cut back in steps so you can see each one. Thin layers are drawn thicker than real. Here the weeping tile, the drain pipe at the bottom, is working, so no water stands against the wall.",
    narrationByVariant: {
      clogged:
        "This is a cut through one basement wall and the soil beside it, from below the footing up to the main floor. The soil and the layers on the wall are cut back in steps so you can see each one. Thin layers are drawn thicker than real. Here the weeping tile, the drain pipe at the bottom, is clogged. Water stands in the soil, shown as a blue tint, and presses on the wall.",
    },
    focus: null,
    reveal: CLOSE,
    camera: { preset: "hero", zoom: 0.55 },
    callouts: [
      { target: "wall", label: "Concrete wall", place: "left" },
      { target: "peel_soil", label: "Backfill soil", place: "right" },
    ],
    tryOut: null,
  },
  {
    step: 1,
    tab: "Footing",
    title: "The footing spreads the load",
    narration:
      "The footing is a strip of concrete wider than the wall. The house pushes down through the wall, and the footing spreads that load over more soil, the way a snowshoe spreads your weight. It sits on firm soil that was never dug up, below the depth that frost reaches. The basement floor slab is poured later, on gravel and a plastic sheet, and rests on the inside edge of the footing.",
    focus: ["footing", "wall", "slab"],
    accents: { footing: "orange", wall: "gold", slab: "teal" },
    reveal: CLOSE,
    camera: { preset: "footing", zoom: 0.55 },
    callouts: [
      { target: "footing", label: "Footing", place: "bottom" },
      { target: "subslab", label: "Gravel and plastic sheet", place: "left" },
    ],
    tryOut: null,
  },
  {
    step: 2,
    tab: "Coating",
    title: "Dampproofing is not waterproofing",
    narration:
      "The wall is concrete poured on top of the footing. Concrete looks solid, but it soaks up water like a hard sponge. So the outside is sprayed with a dark coating called dampproofing, from the footing up to the ground. It stops damp soil from wicking into the concrete. It is thin, so it cannot bridge a crack or hold back standing water. That takes a thicker waterproofing membrane, which many houses do not have. On top of the wall, a foam gasket seals the gap under the wooden sill plate.",
    focus: ["wall", "damp", "peel_damp", "sill"],
    accents: { wall: "gold", damp: "orange", peel_damp: "orange", sill: "teal" },
    reveal: [...SPREAD, "peel_damp"],
    camera: { preset: "coating", zoom: 0.55 },
    callouts: [
      { target: "damp", label: "Dampproofing", place: "top" },
      { target: "sill", label: "Sill gasket", place: "left" },
    ],
    tryOut: null,
  },
  {
    step: 3,
    tab: "Layers",
    title: "The layers outside the wall, one by one",
    narration:
      "Now every layer is cut back. Over the dampproofing goes a dimpled plastic sheet. The dimples hold the soil off the wall and leave a gap, so water that reaches the wall falls straight down instead of pressing on it. Last comes the backfill, the soil pushed back into the hole after the wall was built. It is looser than the undisturbed soil beyond, so rain soaks into it easily. Many older houses have the coating but no dimpled sheet.",
    focus: ["sheet", "soil", "damp", "rain_w"],
    accents: { sheet: "orange", soil: "gold", damp: "teal", rain_w: "cobalt" },
    reveal: SPREAD,
    camera: { preset: "layers", zoom: 0.55 },
    callouts: [
      { target: "sheet", label: "Dimpled drainage sheet", place: "top" },
      { target: "soil", label: "Backfill", place: "right" },
    ],
    tryOut: null,
  },
  {
    step: 4,
    tab: "Weeping tile",
    title: "The weeping tile carries the water away",
    narration:
      "Beside the footing lies the weeping tile, a pipe with holes in it. It sits in clean gravel under a filter cloth that keeps soil out. Water running down the wall drops through the gravel into the pipe. The pipe leads under the footing to the sump pit. A pump lifts the water up a pipe that leads outdoors, cut off here at the edge of the drawing. In some older houses the weeping tile runs to a sewer instead. The pipes are drawn see-through so the water shows.",
    narrationByVariant: {
      clogged:
        "Beside the footing lies the weeping tile, a pipe with holes in it. It sits in clean gravel under a filter cloth that keeps soil out. Water running down the wall should drop through the gravel into the pipe and run under the footing to the sump pit. Here the pipe is packed with silt, shown in brown. No water reaches the pit, so the pump sits idle and the water builds up in the soil instead. The pipes are drawn see-through so you can look inside.",
    },
    focus: ["tile", "gravel", "cloth", "sump", "tileflow", "rain_w"],
    accents: { tile: "orange", gravel: "gold", cloth: "teal", sump: "orange", tileflow: "cobalt", rain_w: "cobalt" },
    reveal: SPREAD,
    camera: { preset: "tile", zoom: 0.53 },
    callouts: [
      { target: "tile", label: "Weeping tile", place: "bottom" },
      { target: "sump", label: "Sump pit", place: "left" },
    ],
    tryOut: null,
  },
  {
    step: 5,
    tab: "Yard",
    title: "Keep surface water away from the wall",
    narration:
      "Most of the water at a foundation starts at the surface. The ground should slope away from the wall, so rain runs off before it soaks in. A downspout needs an extension that lets roof water out well away from the house. Backfill settles over the years and can tip the ground back toward the wall. Move Slope away from wall in Tune below zero to see the water run back. A window well, not drawn here, needs its own drain down to the weeping tile.",
    focus: ["downspout", "surface", "soil", "peel_soil", "rain_c"],
    accents: { downspout: "orange", surface: "cobalt", soil: "gold", peel_soil: "gold", rain_c: "cobalt" },
    reveal: CLOSE,
    camera: { preset: "yard", zoom: 0.52 },
    callouts: [
      { target: "downspout", label: "Downspout", place: "top" },
      { target: "grade", label: "Sloping ground", place: "right" },
    ],
    tryOut: null,
  },
  {
    step: 6,
    tab: "Problems",
    title: "Signs of trouble on the inside",
    narration:
      "Here the finished wall is cut back to show the concrete. White powder is salt left behind when water moves through the wall and dries. A damp band along the base means water is standing outside. Thin vertical cracks are common and often harmless. A horizontal crack, a crack that is wider at one end, or a wall that leans or bows in needs a structural engineer. So do stair-step cracks in a block wall. A sump that never runs in wet weather, or never stops, means the drainage needs a look.",
    narrationByVariant: {
      clogged:
        "Here the finished wall is cut back to show the concrete, and water is seeping in at the base of the wall. White powder is salt left behind when water moves through the wall and dries. Thin vertical cracks are common and often harmless. A horizontal crack, a crack that is wider at one end, or a wall that leans or bows in needs a structural engineer. So do stair-step cracks in a block wall. A sump that never runs in wet weather, like this one, means the drainage needs a look.",
    },
    focus: ["crack", "hairline", "efflo", "dampband", "seep"],
    accents: { crack: "ember", hairline: "gold", efflo: "orange", dampband: "cobalt", seep: "cobalt" },
    reveal: ["ground", "footing", "wall", "slab", "subslab", "finish", "finish_end", "sump", "discharge", "tile", "underpipe", "seep", "seep_in", "crack", "hairline", "efflo", "dampband"],
    camera: { preset: "wrong", zoom: 0.68 },
    callouts: [
      { target: "crack", label: "Horizontal crack", place: "top" },
      { target: "efflo", label: "White powder", place: "left" },
    ],
    tryOut: null,
  },
  {
    step: 7,
    tab: "Try it",
    title: "How hard standing water pushes",
    narration:
      "With the weeping tile clogged, water fills the soil and pushes sideways on the wall. The push is zero at the top of the water and grows with depth, so the arrows get longer toward the footing. Double the height and the force is four times as large. Only the water is counted here. The soil pushes too. " + SAFETY,
    narrationByVariant: {
      working:
        "With the weeping tile working, the water height at the wall stays at 0 in this model, so the readouts show no water pressure wherever the slider sits. The challenge is for a clogged pipe: switch to Weeping tile clogged first. Only the water is counted here. The soil pushes too. " + SAFETY,
    },
    variant: "clogged",
    focus: ["pressure", "wall", "peel_soil", "soil"],
    accents: { pressure: "cobalt", wall: "orange", peel_soil: "gold", soil: "gold" },
    reveal: [...CLOSE, "pressure"],
    camera: { preset: "tryit", zoom: 0.55 },
    callouts: [
      { target: "pressure", label: "Water pressure", place: "bottom" },
      { target: "water_c", label: "Water in the soil", place: "right" },
    ],
    tryOut: {
      prompt: "With the weeping tile clogged, raise Water in the soil in Tune 0.05 m at a time. Stop at the lowest height where Same as a weight reads 1000 kg or more, about the weight of a small car.",
      checkSrc: "(sim) => sim.lowestCarHeight === true",
      successText: "In this model 1.45 m of water is the lowest height that does it. Each metre of wall now carries 10.3 kN, as much as a weight of about 1050 kg. At 1.40 m it is about 980 kg.",
    },
  },
];

await buildLesson({
  here: HERE,
  id: "foundation-wall",
  title: "Inside a Basement Wall",
  about: "Foundation wall · cut through the soil",
  description: "An interactive 3D lesson on a basement foundation wall: the footing, the coating and drainage layers, the weeping tile and sump, and how hard standing water pushes when the drain clogs.",
  home: { href: "../model.html#drainage--rain", label: "Rain and groundwater" },
  variants: [
    { name: "working", label: "Weeping tile working", defaults: { waterM: 0, slopePct: 5 } },
    { name: "clogged", label: "Weeping tile clogged", defaults: { waterM: 1, slopePct: 5 } },
  ],
  controls: [
    { id: "waterM", label: "Water in the soil", min: 0, max: 2.2, step: 0.05, unit: "m" },
    { id: "slopePct", label: "Slope away from wall", min: -10, max: 10, step: 1, unit: "%" },
  ],
  telemetry: [
    { id: "pressureKPa", label: "Pressure at base", formatSrc: "(s) => `${s.pressureKPa.toFixed(1)} kPa`" },
    { id: "forceKN", label: "Force on wall", formatSrc: "(s) => `${s.forceKN.toFixed(1)} kN per metre`" },
    { id: "weightKg", label: "Same as a weight", formatSrc: "(s) => `about ${s.weightKg} kg`" },
  ],
  steps: STEPS,
});
