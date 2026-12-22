#!/usr/bin/env node
// Builds the "attic-rain" lesson page into hause/public/lessons/.
//
//   node build.mjs [--out <page.html>] [--no-voice]
//
import { dirname } from "node:path";
import { fileURLToPath } from "node:url";
import { buildLesson } from "../_shared/build-lesson.mjs";

const HERE = dirname(fileURLToPath(import.meta.url));

// The house and the attic, always drawn. The seals show only in the sealed version, and the loose or the connected
// duct by version; the scene looks after that.
const HOUSE = ["wall", "bath", "ceiling", "poly", "trusses", "insulation", "soffit", "deck", "underlay", "shingles", "snow", "roof_vent", "hood", "collar", "fan", "duct", "light", "hatch", "seals"];
// The pieces at the top of the slope that the layers step takes away, outermost first.
const PEEL = ["snow_peel", "shingles_peel", "underlay_peel", "deck_peel", "ins_peel", "poly_peel"];
const ATTIC = [...HOUSE, ...PEEL, "nails"];

const STEPS = [
  {
    step: 0,
    tab: "Overview",
    title: "Rain with no hole in the roof",
    narration:
      "This is a slice through a house in deep winter: a bathroom and a hallway, the attic above them and the roof under snow. The roof has no hole in it, yet water is dripping through the hallway ceiling. This is attic rain. Frost built up under the roof during a cold snap, then melted all at once when the weather warmed. The rooms are drawn shorter than real.",
    narrationByVariant: {
      sealed:
        "This is a slice through a house in deep winter: a bathroom and a hallway, the attic above them and the roof under snow. In this version the ceiling is sealed. In this model, at 40 % indoor humidity, no frost builds up in the attic, so nothing drips. The Leaky ceiling version shows attic rain: frost that builds up under the roof in a cold snap, then melts all at once when the weather warms. The rooms are drawn shorter than real.",
    },
    focus: null,
    reveal: [...ATTIC, "vent_air", "steam", "moist_air", "wet", "melt", "stain"],
    camera: { preset: "hero", zoom: 1.0 },
    callouts: [
      { target: "stain", label: "Drip through the ceiling", place: "bottom" },
      { target: "snow", label: "Snow on a sound roof", place: "top" },
    ],
    tryOut: null,
  },
  {
    step: 1,
    tab: "Moisture",
    title: "The water starts inside the house",
    narration:
      "Showers, cooking, laundry, plants and breathing all put water vapour into the air of a house. Relative humidity says how full of vapour the air is. This model starts with the house at 40 %, and the Indoor humidity control changes it. Damp air is not a problem while it stays in the heated rooms. A bathroom fan is there to carry the worst of it, the shower steam, outdoors.",
    focus: ["bath", "steam", "fan"],
    accents: { bath: "cobalt", steam: "ember", fan: "orange" },
    reveal: [...ATTIC, "vent_air", "steam", "moist_air"],
    camera: { preset: "moisture", zoom: 1.0 },
    callouts: [
      { target: "steam", label: "Shower steam", place: "right" },
      { target: "fan", label: "Bathroom fan", place: "top" },
    ],
    tryOut: null,
  },
  {
    step: 2,
    tab: "Leaks",
    title: "Gaps in the ceiling let house air into the attic",
    narration:
      "Warm air rises, so in winter it pushes up against the top-floor ceiling. Any gap lets it through, and it takes its water vapour along. This ceiling has three gaps. The attic hatch is a loose panel with no weatherstrip. The recessed light has gaps in and around its metal can. And the bathroom fan's duct has come off its roof hood, so the fan blows shower steam straight into the attic. In this model, at 40 % humidity, these leaks add 0.6 kg of frost a day.",
    narrationByVariant: {
      sealed:
        "Warm air rises, so in winter it pushes up against the top-floor ceiling. Any gap lets it through, and it takes its water vapour along. This ceiling has been sealed. The attic hatch has weatherstrip and a slab of foam on top. The recessed light sits under an airtight cover. The fan's duct is clamped to the fan and to its roof hood, so shower steam goes outdoors. A trace still gets through small gaps the drawing does not show, such as holes for wires. In this model, at 40 % humidity, that adds 0.05 kg of frost a day.",
    },
    focus: ["hatch", "light", "fan", "duct", "collar", "hood", "seals", "moist_air", "steam"],
    accents: { hatch: "orange", light: "orange", fan: "orange", duct: "orange", hood: "teal", seals: "teal", moist_air: "ember", steam: "ember" },
    reveal: [...ATTIC, "vent_air", "steam", "moist_air"],
    camera: { preset: "leaks", zoom: 1.0 },
    callouts: [
      { target: "collar", label: "Duct has come off here", place: "left" },
      { target: "hatch", label: "Attic hatch", place: "bottom" },
    ],
    tryOut: null,
  },
  {
    step: 3,
    tab: "Layers",
    title: "From the snow down to the ceiling",
    narration:
      "Here the layers are peeled back at the top of the slope. From the outside in: snow, shingles, a sheet of underlay, then the roof deck, which is sheets of wood nailed to the trusses. The shingle nails go right through the deck, so their points stick out underneath. Below the deck is the open attic, then about 300 mm of loose insulation lying on the ceiling. Under the insulation a plastic sheet, the poly, is meant to stop house air, and the drywall ceiling hangs below it. Outdoor air flows through the attic from the soffit vent to the roof vent, so the deck stays about as cold as the outdoors.",
    focus: ["deck", "underlay", "shingles", "snow", "insulation", "poly", "ceiling", "vent_air"],
    accents: { deck: "orange", underlay: "teal", shingles: "ember", snow: "cobalt", insulation: "gold", poly: "teal", ceiling: "gold", vent_air: "teal" },
    reveal: [...HOUSE, "deck_top", "vent_air"],
    camera: { preset: "layers", zoom: 0.95 },
    callouts: [
      { target: "deck_top", label: "Roof deck", place: "top" },
      { target: "poly", label: "Poly air barrier", place: "right" },
    ],
    tryOut: null,
  },
  {
    step: 4,
    tab: "Cold snap",
    title: "Frost builds on the deck and the nails",
    narration:
      "Now a cold snap, seen from below so the underside of the roof deck shows. The deck is far below freezing. Moist house air that leaks up touches the deck and the nail points, and its vapour turns straight to frost. The attic vents carry a little away, 0.1 kg a day in this model, because very cold air holds little water. With 0.6 kg added each day, the frost grows by 0.5 kg a day. After 10 days the attic holds 5.0 kg. The frost is drawn much thicker than real.",
    narrationByVariant: {
      sealed:
        "Now a cold snap, seen from below so the underside of the roof deck shows. The deck is far below freezing. Moist house air that reaches the deck and the nail points leaves its vapour there as frost. In this model the sealed ceiling lets through enough to add only 0.05 kg a day, and the attic vents can carry away 0.1 kg a day, so no frost builds up. After 10 days the attic holds 0.0 kg. Very cold air holds little water, so the vents could not keep up with a leaky ceiling.",
    },
    focus: ["frost", "nails", "deck", "moist_air"],
    accents: { frost: "cobalt", nails: "gold", deck: "gold", moist_air: "ember" },
    reveal: [...ATTIC, "vent_air", "steam", "moist_air", "frost"],
    camera: { preset: "frost", zoom: 1.0 },
    callouts: [
      { target: "frost", label: "Frost under the deck", place: "top" },
      { target: "nails", label: "Nail points", place: "bottom" },
    ],
    tryOut: null,
  },
  {
    step: 5,
    tab: "Thaw",
    title: "The thaw brings it all down at once",
    narration:
      "Then a warm spell arrives, or strong sun heats the roof. The deck climbs above freezing and the frost melts within hours. 1 kg of frost is 1 litre of water, so the 5.0 kg in this attic is 5.0 litres raining onto the insulation. This model assumes the insulation can soak up 3 kg and dry out again. Anything more runs down to the ceiling, finds a seam or a fixture and drips into the room. It looks like a roof leak, but nothing came through the roof.",
    narrationByVariant: {
      sealed:
        "Then a warm spell arrives, or strong sun heats the roof. In this model the attic over the sealed ceiling holds 0.0 kg of frost after the 10-day cold snap, so there is nothing to melt and the ceiling stays dry. Over a leaky ceiling the frost melts within hours and rains onto the insulation. 1 kg of frost is 1 litre of water. This model assumes the insulation can soak up 3 kg and dry out again. Anything more drips through the ceiling.",
    },
    focus: ["melt", "wet", "stain", "deck"],
    accents: { melt: "cobalt", wet: "cobalt", stain: "ember", deck: "gold" },
    reveal: [...ATTIC, "vent_air", "steam", "moist_air", "melt", "wet", "stain"],
    camera: { preset: "thaw", zoom: 1.0 },
    callouts: [
      { target: "melt", label: "Meltwater", place: "right" },
      { target: "stain", label: "Stain on the ceiling", place: "bottom" },
    ],
    tryOut: null,
  },
  {
    step: 6,
    tab: "Problems",
    title: "How to tell attic rain from a roof leak",
    narration:
      "The clue is timing. A stain that shows up on a mild day after a cold snap, with no rain, points to frost and not to the roof. In the attic the nail points are rusty, the insulation is matted where it got wet, and the underside of the deck is stained or spotted with mould. Wet insulation and stained drywall need to dry fully before any repair. Step only on the framing in an attic. Older attics can hold vermiculite insulation that may contain asbestos, so do not disturb it.",
    narrationByVariant: {
      sealed:
        "The clue is timing. A stain that shows up on a mild day after a cold snap, with no rain, points to frost and not to the roof. This sealed attic shows no signs in this model. Over a leaky ceiling the nail points go rusty, the insulation mats where it got wet, and the underside of the deck is stained or spotted with mould. Wet insulation and stained drywall need to dry fully before any repair. Step only on the framing in an attic. Older attics can hold vermiculite insulation that may contain asbestos, so do not disturb it.",
    },
    focus: ["damage", "rust_nail", "stain", "wet"],
    accents: { damage: "ember", stain: "ember", wet: "cobalt" },
    reveal: [...ATTIC, "vent_air", "wet", "stain", "damage", "rust_nail"],
    camera: { preset: "problems", zoom: 1.0 },
    callouts: [
      { target: "rust_nail", label: "Rusty nail points", place: "bottom" },
      { target: "damage", label: "Mould on the deck", place: "top" },
    ],
    tryOut: null,
  },
  {
    step: 7,
    tab: "Try it",
    title: "How dry must the house be",
    narration:
      "Drier house air carries less water into the attic. In this model the frost added each day goes with the square of the indoor humidity. The drawing shows the frost at the end of the cold snap together with the meltwater it becomes. Lowering humidity helps, but the lasting fix is to seal the ceiling and duct every fan outdoors. That is a job for a qualified contractor.",
    narrationByVariant: {
      sealed:
        "This ceiling is sealed: the hatch is weatherstripped, the light is covered, and the fan is ducted outdoors with clamped joints. In this model it never drips. Even at 60 % humidity for 21 days the attic holds only 0.3 kg of frost. The challenge is for the leaky ceiling, so switch to Leaky ceiling first. Sealing a ceiling and ducting fans outdoors are jobs for a qualified contractor.",
    },
    variant: "leaky",
    focus: ["frost", "melt", "stain", "moist_air"],
    accents: { frost: "cobalt", melt: "cobalt", stain: "ember", moist_air: "ember" },
    reveal: [...ATTIC, "vent_air", "steam", "moist_air", "frost", "melt", "wet", "stain"],
    camera: { preset: "tryit", zoom: 0.92 },
    callouts: [
      { target: "frost", label: "Frost under the deck", place: "top" },
      { target: "stain", label: "Stain on the ceiling", place: "bottom" },
    ],
    tryOut: {
      prompt: "On the leaky ceiling, set Cold snap in Tune to 10 days. Then find the highest Indoor humidity that does not drip at the thaw.",
      checkSrc: "(sim) => sim.highestDry === true",
      successText: "In this model 30 % is the highest that works. After 10 days the attic holds 2.4 kg of frost, under the 3 kg the insulation can soak up. At 35 % it holds 3.6 kg and drips.",
    },
  },
];

await buildLesson({
  here: HERE,
  id: "attic-rain",
  title: "Inside Attic Rain",
  about: "Attic frost · section cutaway",
  description: "An interactive 3D lesson on attic rain: how moist house air leaks into a cold attic, freezes under the roof deck and melts all at once in a thaw.",
  home: { href: "../model.html#roof--ice-dam", label: "Roof" },
  variants: [
    { name: "leaky", label: "Leaky ceiling", defaults: { humidityPct: 40, days: 10 } },
    { name: "sealed", label: "Sealed ceiling", defaults: { humidityPct: 40, days: 10 } },
  ],
  controls: [
    { id: "humidityPct", label: "Indoor humidity", min: 20, max: 60, step: 5, unit: "%" },
    { id: "days", label: "Cold snap", min: 1, max: 21, step: 1, unit: "days" },
  ],
  telemetry: [
    { id: "addedKgPerDay", label: "Frost added", formatSrc: "(s) => `${s.addedKgPerDay.toFixed(2)} kg/day`" },
    { id: "frostKg", label: "Frost stored", formatSrc: "(s) => `${s.frostKg.toFixed(1)} kg`" },
    { id: "result", label: "At the thaw", formatSrc: "(s) => s.result" },
  ],
  steps: STEPS,
});
