#!/usr/bin/env node
// Builds the "ice-dam" lesson page into hause/public/lessons/.
//
//   node build.mjs [--out <page.html>] [--no-voice]
//
import { dirname } from "node:path";
import { fileURLToPath } from "node:url";
import { buildLesson } from "../_shared/build-lesson.mjs";

const HERE = dirname(fileURLToPath(import.meta.url));

// Everything in the section. The ice dam, pond, meltwater, leak, stain and seals show only when the model and the
// step call for them; the scene hides them otherwise.
const ALL_PARTS = ["wall", "ceiling", "trusses", "insulation", "baffle", "sheathing", "soffit", "membrane", "shingles", "snow", "gutter", "roof_vent", "pot_light", "hatch", "seals", "ice_dam", "pool", "drip", "stain", "frost", "vent_air", "leak_air", "meltwater"];
const WITH_HEAT = [...ALL_PARTS, "heat_map"];
// The layers step takes the snow, the shingles and everything on them away, so the deck, membrane and baffle show.
// The roof vent sits on the shingles, so it goes too; its hole in the deck stays.
const LAYERS = ALL_PARTS.filter((p) => !["snow", "shingles", "roof_vent", "ice_dam", "pool", "meltwater", "drip", "stain"].includes(p));

const STEPS = [
  {
    step: 0,
    tab: "Overview",
    title: "A winter roof over a warm house",
    narration:
      "This is the eave of a house in winter, where the roof meets the outside wall, drawn cut open like a builder's section drawing. Below is a heated room at 21 °C. Above the ceiling is the attic, with insulation on the ceiling and roof trusses holding up the roof. About 200 mm of snow lies on the roof. Along the edge a ridge of ice, called an ice dam, has formed, with icicles hanging from the gutter. The room is drawn shorter than real, the roof layers a little thicker, and only the lower part of the roof is shown.",
    narrationByVariant: {
      sealed:
        "This is the eave of a house in winter, where the roof meets the outside wall, drawn cut open like a builder's section drawing. Below is a heated room at 21 °C. Above the ceiling is the attic, with insulation on the ceiling and roof trusses holding up the roof. About 200 mm of snow lies on the roof. In this version the ceiling is sealed against air leaks, and in this model, at -10 °C outdoors, no ice dam forms. The Leaky ceiling version shows what happens when warm air gets into the attic. The room is drawn shorter than real, the roof layers a little thicker, and only the lower part of the roof is shown.",
    },
    focus: null,
    reveal: ALL_PARTS,
    camera: { preset: "hero", zoom: 1.0 },
    callouts: [
      { target: "insulation", label: "Attic insulation", place: "bottom" },
      { target: "snow", label: "Snow", place: "top" },
    ],
    tryOut: null,
  },
  {
    step: 1,
    tab: "Heat",
    title: "Heat climbs through the ceiling",
    narration:
      "Heat always moves from warm to cold. The heat map shows it: orange at the warm ceiling, fading through the insulation, pale near 0 °C and violet below freezing. Heat passes up through the insulation into the attic, and leaking house air carries more. In this model, with RSI 3.5 of insulation, about 140 mm as in many older houses, 1390 W reaches the attic and the attic air sits at 3.0 °C while it is -10 °C outdoors. The snow works like a blanket over the roof, so the roof deck under it stays above freezing too.",
    narrationByVariant: {
      sealed:
        "Heat always moves from warm to cold. The heat map shows it: orange at the warm ceiling, fading through the insulation, pale near 0 °C and violet below freezing. Heat passes up through the insulation into the attic, and leaking house air carries more. In this model, with the ceiling sealed and RSI 3.5 of insulation, about 140 mm as in many older houses, 810 W reaches the attic and the attic air sits at -2.4 °C while it is -10 °C outdoors. The snow works like a blanket over the roof, but here the deck under it stays below freezing.",
    },
    focus: ["heat_map", "insulation", "ceiling"],
    accents: { heat_map: "ember", insulation: "orange", ceiling: "gold" },
    reveal: WITH_HEAT,
    camera: { preset: "heat", zoom: 1.0 },
    callouts: [
      { target: "insulation", label: "Attic insulation", place: "bottom" },
      { target: "snow", label: "Snow blanket", place: "top" },
    ],
    tryOut: null,
  },
  {
    step: 2,
    tab: "Air leaks",
    title: "Warm air leaks into the attic",
    narration:
      "Warm air rises, and house air pushes up through any gap in the ceiling. Here it leaks up through a recessed pot light and round the loose panel of the attic hatch, shown in tan. In this model 40 L/s of house air leaks up, and it carries 63 % of the heat that reaches the attic. Outdoor air, shown in mint, comes in through the soffit vent under the overhang, runs up the channel kept open by the baffle and leaves through the roof vent higher up the roof.",
    narrationByVariant: {
      sealed:
        "Warm air rises, and house air pushes up through any gap in the ceiling. In the sealed version an airtight cover sits over the pot light and weatherstrip closes the gaps round the hatch panel. A cover over an older pot light must be a kind rated for it, put in by a qualified contractor, because the light gets hot. In this model only 5 L/s of house air leaks up, shown in tan, and it carries 17 % of the heat that reaches the attic. Outdoor air, shown in mint, comes in through the soffit vent under the overhang, runs up the channel kept open by the baffle and leaves through the roof vent higher up the roof.",
    },
    focus: ["pot_light", "hatch", "leak_air", "vent_air", "seals"],
    accents: { pot_light: "orange", hatch: "orange", leak_air: "ember", vent_air: "teal", seals: "teal" },
    reveal: ALL_PARTS,
    camera: { preset: "leaks", zoom: 1.0 },
    callouts: [
      { target: "pot_light", label: "Pot light", place: "bottom" },
      { target: "hatch", label: "Attic hatch", place: "bottom" },
    ],
    tryOut: null,
  },
  {
    step: 3,
    tab: "Layers",
    title: "Under the snow: the layers of the roof",
    narration:
      "Here the snow, the shingles and the roof vent are taken away. The roof trusses carry the roof deck, sheets of OSB. Along the eave a sticky ice and water membrane covers the deck, from the edge to a little past the inside of the wall, with ordinary underlay further up the roof. Here the membrane is narrower than the building code now asks for, as on many older roofs. It keeps out water that backs up, but only as far up the roof as it goes. Under the deck a foam baffle holds the insulation out of the air channel, so outdoor air from the soffit vent can sweep under the roof. The insulation gets thin where the roof comes down to the wall.",
    narrationByVariant: {
      sealed:
        "Here the snow, the shingles and the roof vent are taken away. The roof is built the same way over the sealed ceiling. The roof trusses carry the roof deck, sheets of OSB. Along the eave a sticky ice and water membrane covers the deck, from the edge to a little past the inside of the wall, with ordinary underlay further up the roof. Here the membrane is narrower than the building code now asks for, as on many older roofs. It keeps out water that backs up, but only as far up the roof as it goes. Under the deck a foam baffle holds the insulation out of the air channel, so outdoor air from the soffit vent can sweep under the roof.",
    },
    focus: ["membrane", "baffle", "sheathing", "vent_air"],
    accents: { membrane: "cobalt", baffle: "teal", sheathing: "gold", vent_air: "teal" },
    reveal: LAYERS,
    camera: { preset: "layers", zoom: 1.0 },
    callouts: [
      { target: "membrane", label: "Ice and water membrane", place: "top" },
      { target: "baffle", label: "Baffle", place: "right" },
    ],
    tryOut: null,
  },
  {
    step: 4,
    tab: "Ice dam",
    title: "Melt above, freeze at the eave",
    variant: "leaky",
    narration:
      "Under the blanket of snow the warm roof deck keeps the shingles above freezing. In this model, with the leaky ceiling at -10 °C outdoors, the shingles under the snow are at 0.8 °C, so the snow melts from below. The meltwater, shown in blue, runs down under the snow. The overhang has no warm attic under it, only outdoor air, so the eave is at -10 °C. The water freezes there, and the ice builds up into a dam along the edge.",
    narrationByVariant: {
      sealed:
        "With the ceiling sealed, less heat reaches the attic. In this model, at -10 °C outdoors, the shingles under the snow stay at -3.7 °C, so the snow does not melt from below and no ice dam forms. The overhang is at -10 °C either way. Switch to Leaky ceiling to see the dam grow.",
    },
    focus: ["ice_dam", "meltwater", "snow", "shingles"],
    accents: { ice_dam: "cobalt", meltwater: "cobalt", snow: "teal", shingles: "ember" },
    reveal: ALL_PARTS,
    camera: { preset: "dam", zoom: 1.0 },
    callouts: [
      { target: "ice_dam", label: "Ice dam", place: "top" },
      { target: "meltwater", label: "Meltwater", place: "top" },
    ],
    tryOut: null,
  },
  {
    step: 5,
    tab: "Backup",
    title: "Water backs up under the shingles",
    variant: "leaky",
    narration:
      "The ice dam holds back the meltwater, so a pond forms behind it. Shingles shed water that runs down over them, but they are not watertight against water that stands on them. The pond creeps up under the shingles. Here the membrane is narrower than the building code now asks for, as on many older roofs. Where the pond reaches above its top, the water gets through the underlay and a joint in the roof deck, drips onto the baffle, runs down onto the top of the wall and stains the wall inside.",
    narrationByVariant: {
      sealed:
        "With the ceiling sealed, at -10 °C outdoors the shingles under the snow stay below 0 °C in this model, so there is no meltwater, no ice dam and no pond to back up. Switch to Leaky ceiling to see the water back up under the shingles and leak into the wall.",
    },
    focus: ["pool", "drip", "membrane", "stain"],
    accents: { pool: "cobalt", drip: "cobalt", membrane: "teal", stain: "ember" },
    reveal: ALL_PARTS,
    camera: { preset: "backup", zoom: 1.0 },
    callouts: [
      { target: "pool", label: "Ponded water", place: "top" },
      { target: "drip", label: "Leak", place: "right" },
    ],
    tryOut: null,
  },
  {
    step: 6,
    tab: "Problems",
    title: "What goes wrong, and what helps",
    narration:
      "Icicles along the gutter are often the first sign of an ice dam. Inside, look for stains on ceilings and walls near the outside walls. Moist house air that leaks into a cold attic leaves frost on the nail tips under the roof deck. In this model, with the leaky ceiling and RSI 3.5, that starts at about -14 °C outdoors. In a chinook the frost melts all at once and drips like rain. Heating cables and raking snow off the roof treat the symptom. Air sealing the ceiling first, then enough insulation and good ventilation, treats the cause. Do not climb onto an icy roof or chip ice off shingles; falls and roof damage are common. Roofing and attic work belongs to qualified roofers and insulation contractors.",
    narrationByVariant: {
      sealed:
        "Icicles along the gutter are often the first sign of an ice dam. Inside, look for stains on ceilings and walls near the outside walls. With the ceiling sealed, little moist house air reaches the attic, so frost on the nail tips under the roof deck, which can drip like rain in a chinook, is far less likely. Heating cables and raking snow off the roof treat the symptom. Air sealing the ceiling first, then enough insulation and good ventilation, treats the cause. Do not climb onto an icy roof or chip ice off shingles; falls and roof damage are common. Roofing and attic work belongs to qualified roofers and insulation contractors.",
    },
    focus: ["ice_dam", "stain", "frost", "leak_air"],
    accents: { ice_dam: "cobalt", stain: "ember", frost: "teal", leak_air: "ember" },
    reveal: ALL_PARTS,
    camera: { preset: "problems", zoom: 1.0 },
    callouts: [
      { target: "ice_dam", label: "Icicles", place: "left" },
      { target: "stain", label: "Water stain", place: "bottom" },
    ],
    tryOut: null,
  },
  {
    step: 7,
    tab: "Try it",
    title: "How much insulation stops the melt?",
    variant: "leaky",
    narration:
      "More insulation slows the heat that passes through the ceiling. Open Tune, keep Outdoors at -10 °C and raise Attic insulation one step at a time while you watch the Shingles under the snow readout. With the leaky ceiling it takes a lot, because the leaking air carries heat past the insulation. In this model, at -10 °C, the sealed ceiling needs only RSI 2.0. In a real attic, sealing the air leaks comes first.",
    narrationByVariant: {
      sealed:
        "This challenge uses the leaky ceiling. Switch to Leaky ceiling, open Tune, keep Outdoors at -10 °C and raise Attic insulation until the shingles under the snow stay below 0 °C. In this model, at -10 °C outdoors, the sealed ceiling keeps them below 0 °C from RSI 2.0, because so little warm air leaks past the insulation.",
    },
    focus: ["insulation", "shingles", "heat_map", "leak_air"],
    accents: { insulation: "orange", shingles: "ember", heat_map: "ember", leak_air: "ember" },
    reveal: WITH_HEAT,
    camera: { preset: "tryit", zoom: 1.0 },
    callouts: [
      { target: "insulation", label: "Attic insulation", place: "bottom" },
      { target: "shingles", label: "Shingles", place: "top" },
    ],
    tryOut: {
      prompt: "With Leaky ceiling and Outdoors at -10 °C, find the least Attic insulation that keeps the shingles under the snow below 0 °C.",
      checkSrc: "(sim) => sim.variant === 'leaky' && sim.outdoorC === -10 && sim.leastRsiOk === true",
      successText: "In this model, with the leaky ceiling at -10 °C, RSI 5.5 is the least attic insulation that keeps the shingles under the snow below 0 °C. At RSI 5.0 they are at 0.1 °C and the snow melts.",
    },
  },
];

await buildLesson({
  here: HERE,
  id: "ice-dam",
  title: "Inside an Ice Dam",
  about: "Ice dam at the eave · section view",
  description: "An interactive 3D lesson on how heat and warm air leaking into the attic melt the snow on a roof, why the water freezes into an ice dam at the eave, and how it backs up under the shingles.",
  home: { href: "../model.html#roof--ice-dam", label: "Roof" },
  variants: [
    { name: "leaky", label: "Leaky ceiling", defaults: { rsi: 3.5, outdoorC: -10 } },
    { name: "sealed", label: "Sealed ceiling", defaults: { rsi: 3.5, outdoorC: -10 } },
  ],
  controls: [
    { id: "rsi", label: "Attic insulation", min: 1, max: 10.5, step: 0.5, unit: " RSI" },
    { id: "outdoorC", label: "Outdoors", min: -30, max: -1, step: 1, unit: "°C" },
  ],
  telemetry: [
    { id: "atticC", label: "Attic air", formatSrc: "(s) => `${Number(s.atticC).toFixed(1)} °C`" },
    { id: "shingleC", label: "Shingles under the snow", formatSrc: "(s) => `${Number(s.shingleC).toFixed(1)} °C · ${s.melting ? `snow melts` : `stays frozen`}`" },
    { id: "heatW", label: "Heat into the attic", formatSrc: "(s) => `${s.heatW} W · ${s.leakSharePct} % by leaks`" },
  ],
  steps: STEPS,
});
