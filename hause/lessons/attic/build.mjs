#!/usr/bin/env node
// Builds the "attic" lesson page into hause/public/lessons/.
//
//   node build.mjs [--out <page.html>] [--no-voice]
//
import { dirname } from "node:path";
import { fileURLToPath } from "node:url";
import { buildLesson } from "../_shared/build-lesson.mjs";

const HERE = dirname(fileURLToPath(import.meta.url));

// The attic and its setting, always drawn. The seals show only in the modern attic; the scene hides them otherwise.
const BASE = ["wall", "ceiling", "poly", "trusses", "ruler", "insulation", "baffle", "baffle_front", "soffit", "deck", "underlay", "shingles", "roof_vent", "light", "fan", "duct", "stack", "hatch", "seals"];
// The pieces the cutaway steps take away: a pit in the insulation near the ridge with a corner of the poly cut back,
// and the strips of shingles, underlay and deck at the eave.
const PIT = ["peel_insulation", "peel_poly"];
const ROOF_PEEL = ["peel_shingles", "peel_underlay", "peel_deck"];
const WHOLE = [...BASE, ...PIT, ...ROOF_PEEL];
const without = (list, ...drop) => list.filter((p) => !drop.includes(p));

const SAFETY = "Air sealing and adding insulation near old wiring or recessed lights need a qualified contractor.";

const STEPS = [
  {
    step: 0,
    tab: "Overview",
    title: "An attic is a cold space over a warm lid",
    narration:
      "This is one side of an attic in winter, cut open from the outside wall up to the ridge, the peak of the roof. Below it is the top-floor ceiling. Loose-fill insulation lies on the ceiling, 150 mm deep in this 1970s attic. The space above it is cold on purpose: outdoor air, shown in mint, flows through it. Roof trusses, the wooden frames, hold up the roof. The attic is drawn narrower than real and its thin layers thicker.",
    narrationByVariant: {
      modern:
        "This is one side of an attic in winter, cut open from the outside wall up to the ridge, the peak of the roof. Below it is the top-floor ceiling. Loose-fill insulation lies on the ceiling, 400 mm deep in this modern attic. The space above it is cold on purpose: outdoor air, shown in mint, flows through it. Roof trusses, the wooden frames, hold up the roof. The attic is drawn narrower than real and its thin layers thicker.",
    },
    focus: null,
    reveal: [...WHOLE, "vent_air"],
    camera: { preset: "hero", zoom: 0.84 },
    callouts: [
      { target: "insulation", label: "Loose-fill insulation", place: "bottom" },
      { target: "roof_vent", label: "Roof vent", place: "left" },
    ],
    tryOut: null,
  },
  {
    step: 1,
    tab: "The lid",
    title: "The ceiling is the lid of the house",
    narration:
      "The ceiling is the lid on the heated house. Here a pit is dug in the insulation near the ridge to show it. The drywall is the surface you see from the room. On top of it lies a polyethylene sheet, the poly. It is the air and vapour barrier: its job is to keep warm, moist house air out of the cold attic. One corner of the poly is cut back to show the drywall. The bottom chords, the flat bottom boards of the trusses, hold the ceiling up.",
    focus: ["ceiling", "poly", "peel_poly", "trusses"],
    accents: { ceiling: "orange", poly: "teal", peel_poly: "teal", trusses: "gold" },
    reveal: without(WHOLE, ...PIT),
    camera: { preset: "lid", zoom: 0.8 },
    callouts: [
      { target: "poly", label: "Poly air and vapour barrier", place: "left" },
      { target: "ceiling", label: "Ceiling drywall", place: "right" },
    ],
    tryOut: null,
  },
  {
    step: 2,
    tab: "Depth",
    title: "Depth sets how well the insulation works",
    narration:
      "Loose-fill insulation is blown in and lies like a blanket. The deeper it is, the more it slows the heat. A depth ruler stapled to a truss shows the depth, with one band for each 100 mm. The colours show the heat: orange at the warm ceiling, violet at the cold top. In this model 150 mm rates RSI 4.00, the metric R-value, which is about R-22.7. At -30 °C outside and 21 °C inside, each square metre loses 12.8 watts.",
    narrationByVariant: {
      modern:
        "Loose-fill insulation is blown in and lies like a blanket. The deeper it is, the more it slows the heat. A depth ruler stapled to a truss shows the depth, with one band for each 100 mm. The colours show the heat: orange at the warm ceiling, violet at the cold top. In this model 400 mm rates RSI 10.25, the metric R-value, which is about R-58.2. At -30 °C outside and 21 °C inside, each square metre loses 5.0 watts.",
    },
    focus: ["insulation", "peel_insulation", "ruler", "heat_map"],
    accents: { insulation: "orange", peel_insulation: "orange", ruler: "orange", heat_map: "ember" },
    reveal: [...WHOLE, "heat_map"],
    camera: { preset: "depth", zoom: 0.84 },
    callouts: [
      { target: "ruler", label: "Depth ruler", place: "top" },
      { target: "insulation", label: "Loose-fill insulation", place: "bottom" },
    ],
    tryOut: null,
  },
  {
    step: 3,
    tab: "Layers",
    title: "From the shingles down to the ceiling",
    narration:
      "Here the layers are peeled back. At the eave, the low edge of the roof, the shingles, the underlay and the wood roof deck are cut back in steps. Under the deck are the sloping top chords of the trusses, with a blue baffle in each space between them. Near the ridge the insulation is dug out down to the poly and the drywall. From the top down: shingles, underlay, deck, cold attic air, insulation, poly, drywall.",
    focus: ["shingles", "underlay", "deck", "baffle", "baffle_front", "insulation", "poly", "ceiling"],
    accents: { shingles: "ember", underlay: "teal", deck: "orange", baffle: "cobalt", baffle_front: "cobalt", insulation: "gold", poly: "teal", ceiling: "gold" },
    reveal: BASE,
    camera: { preset: "layers", zoom: 0.8 },
    callouts: [
      { target: "deck", label: "Roof deck", place: "top" },
      { target: "underlay", label: "Underlay", place: "top" },
    ],
    tryOut: null,
  },
  {
    step: 4,
    tab: "Air path",
    title: "Air comes in at the soffit and leaves at the top",
    narration:
      "The attic is vented so it stays cold and dry. Outdoor air comes in through holes in the soffit, the underside of the roof overhang. A baffle in each truss space holds the insulation back and keeps a channel open under the roof deck. The air crosses the attic and leaves through a roof vent near the ridge, taking moisture with it. A common rule is 1 square metre of open vent for every 300 square metres of ceiling, split between the soffits and the roof. A 100 square metre ceiling needs about 0.33 square metres.",
    focus: ["soffit", "baffle", "baffle_front", "roof_vent", "vent_air"],
    accents: { soffit: "orange", baffle: "cobalt", baffle_front: "cobalt", roof_vent: "orange", vent_air: "teal" },
    reveal: [...WHOLE, "vent_air"],
    camera: { preset: "air", zoom: 0.85 },
    callouts: [
      { target: "baffle_front", label: "Baffle", place: "top" },
      { target: "soffit", label: "Perforated soffit", place: "left" },
    ],
    tryOut: null,
  },
  {
    step: 5,
    tab: "Holes",
    title: "Every hole in the lid leaks air",
    narration:
      "Warm air rises and pushes up through any gap in the ceiling: the attic hatch, recessed lights, the bathroom fan and the holes for pipes and wires. In this 1970s attic the hatch is a bare panel with gaps round it, and the light is open to the attic. In this model 20 litres of house air leak up each second, shown in tan. At -30 °C that air carries 1224 watts, about as much as the 1275 watts that pass through the insulation of a 100 square metre ceiling.",
    narrationByVariant: {
      modern:
        "Warm air rises and pushes up through any gap in the ceiling: the attic hatch, recessed lights, the bathroom fan and the holes for pipes and wires. In this modern attic the hatch has weatherstripping and a lid of rigid foam, the light has an airtight cover, and the stack is sealed where it passes the ceiling. Some air still gets through: in this model 5 litres leak up each second, shown in tan. At -30 °C that air carries 306 watts, against 498 watts through the insulation of a 100 square metre ceiling.",
    },
    focus: ["hatch", "light", "fan", "duct", "stack", "seals", "leak_air"],
    accents: { hatch: "orange", light: "orange", fan: "orange", duct: "teal", stack: "teal", seals: "teal", leak_air: "ember" },
    reveal: [...WHOLE, "leak_air"],
    camera: { preset: "holes", zoom: 0.83 },
    callouts: [
      { target: "hatch", label: "Attic hatch", place: "bottom" },
      { target: "light", label: "Recessed light", place: "bottom" },
    ],
    tryOut: null,
  },
  {
    step: 6,
    tab: "Problems",
    title: "What goes wrong in an attic",
    narration:
      "Look in from the hatch with a mask on, and step only on the framing, never on the ceiling between it. Frost on the nail tips means moist house air is getting in. Dark stains on the insulation show where air leaks up through it. Insulation pushed into the eave with no baffle blocks the soffit. A fan duct that stops short dumps wet air into the attic. Low spots and animal trails leave thin patches. Older attics can hold vermiculite, a pebbly insulation that may contain asbestos. Do not disturb it, and have it tested.",
    focus: ["frost", "blockage", "stains", "duct_loose", "animals"],
    accents: { frost: "cobalt", blockage: "ember", stains: "ember", duct_loose: "ember", animals: "gold" },
    reveal: [...without(WHOLE, "baffle_front", "duct"), "blockage", "duct_loose", "frost", "stains", "animals"],
    camera: { preset: "problems", zoom: 0.83 },
    callouts: [
      { target: "frost", label: "Frost on nail tips", place: "top" },
      { target: "blockage", label: "Blocked soffit", place: "bottom" },
    ],
    tryOut: null,
  },
  {
    step: 7,
    tab: "Try it",
    title: "How deep for R-50",
    narration:
      "Blowing in more loose fill is the usual attic upgrade, and R-50 is a common target for it. This 1970s attic starts at 150 mm, about R-22.7. Find the least depth that reaches R-50. Insulation does not stop air, so the leaks in the lid are sealed first. " + SAFETY,
    narrationByVariant: {
      modern:
        "Blowing in more loose fill is the usual attic upgrade, and R-50 is a common target for it. This modern attic starts at 400 mm, about R-58.2, so it is already past R-50. The challenge is for the old attic: switch to the 1970s attic first. Insulation does not stop air, so the leaks in the lid are sealed first. " + SAFETY,
    },
    variant: "old",
    focus: ["insulation", "peel_insulation", "ruler", "heat_map"],
    accents: { insulation: "orange", peel_insulation: "orange", ruler: "orange", heat_map: "ember" },
    reveal: [...WHOLE, "heat_map"],
    camera: { preset: "tryit", zoom: 0.87 },
    callouts: [
      { target: "ruler", label: "Depth ruler", place: "top" },
      { target: "insulation", label: "Loose-fill insulation", place: "bottom" },
    ],
    tryOut: {
      prompt: "On the 1970s attic, raise Insulation depth in Tune 25 mm at a time. Stop at the least depth that brings Attic rating to R-50 or more.",
      checkSrc: "(sim) => sim.leastDepthR50 === true",
      successText: "In this model 350 mm is the least depth that works. The 1970s attic now rates RSI 9.00, about R-51.1. At 325 mm it rates only R-47.6.",
    },
  },
];

await buildLesson({
  here: HERE,
  id: "attic",
  title: "Inside an Attic",
  about: "Vented attic · cutaway from eave to ridge",
  description: "An interactive 3D lesson on a house attic: the ceiling as the lid, how deep the insulation is, how outdoor air moves from soffit to roof vent, and where house air leaks in.",
  home: { href: "../model.html#roof--vented", label: "Roof" },
  variants: [
    { name: "old", label: "1970s attic", defaults: { depthMm: 150, outdoorC: -30 } },
    { name: "modern", label: "Modern attic", defaults: { depthMm: 400, outdoorC: -30 } },
  ],
  controls: [
    { id: "depthMm", label: "Insulation depth", min: 50, max: 600, step: 25, unit: "mm" },
    { id: "outdoorC", label: "Outdoors", min: -40, max: 10, step: 1, unit: "°C" },
  ],
  telemetry: [
    { id: "totalRsi", label: "Attic rating", formatSrc: "(s) => `RSI ${s.totalRsi.toFixed(2)} · R-${s.rValue.toFixed(1)}`" },
    { id: "heatLossW", label: "Heat loss", formatSrc: "(s) => `${s.heatLossW.toFixed(1)} W/m²`" },
    { id: "leakW", label: "Air leak", formatSrc: "(s) => `${s.leakW} W · ${s.leakLs} L/s`" },
  ],
  steps: STEPS,
});
