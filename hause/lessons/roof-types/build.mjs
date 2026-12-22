#!/usr/bin/env node
// Builds the "roof-types" lesson page into hause/public/lessons/.
//
//   node build.mjs [--out <page.html>] [--no-voice]
//
import { dirname } from "node:path";
import { fileURLToPath } from "node:url";
import { buildLesson } from "../_shared/build-lesson.mjs";

const HERE = dirname(fileURLToPath(import.meta.url));

// Label points: empty parts that the scene moves onto the right spot for whichever covering is shown.
const POINTS = ["pt_cover", "pt_sheet", "pt_under", "pt_deck", "pt_joint", "pt_exit", "pt_boot", "pt_wear", "pt_hail", "pt_soft", "pt_stain", "pt_frame"];
// The house and the roof with the stair-step peel at the left end (the three peel strips are left out).
const ROOF = ["house", "framing", "deck", "underlay", "mid", "cover", "flashing", "gutter", "wear", "hail", "litter", ...POINTS];
// The whole roof with nothing peeled back.
const WHOLE = [...ROOF, "underlay_a", "mid_a", "cover_a"];
// The layers step: the flashing comes away and the layers float apart (the scene reads the explode part).
const APART = [...ROOF.filter((p) => p !== "flashing"), "explode"];

const DRAWN = " Thin layers are drawn thicker than real.";
const VARY = " Real roofs vary with the product, the slope, the sun, the installation and the weather.";
const NO_CLIMB = " Do not climb on the roof yourself. This is work for qualified roofers with fall protection.";
const TRY_END = " Replacing a roof is a job for qualified roofing contractors with fall protection. A heavier covering needs framing built for it, so ask a structural engineer before changing roof types.";

const STEPS = [
  {
    step: 0,
    tab: "Overview",
    title: "Four roof coverings, one job",
    narration:
      "Every roof has one job: get rain and melting snow off the house before it finds a way in. This is the bottom two metres of a roof, cut open at the left end like a builder's section drawing, with its layers peeled back in steps. This one is covered in asphalt shingles, the most common covering on Canadian houses. Use the buttons below to swap the covering." + DRAWN,
    narrationByVariant: {
      metal:
        "Every roof has one job: get rain and melting snow off the house before it finds a way in. This is the bottom two metres of a roof, cut open at the left end like a builder's section drawing, with its layers peeled back in steps. This one is covered in metal panels that run from the top of the roof to the eave in one piece. Use the buttons below to swap the covering." + DRAWN,
      tile:
        "Every roof has one job: get rain and melting snow off the house before it finds a way in. This is the bottom two metres of a roof, cut open at the left end like a builder's section drawing, with its layers peeled back in steps. This one is covered in concrete tiles. They are several times heavier than shingles, so the rafters under them are drawn deeper and closer together." + DRAWN,
      membrane:
        "Every roof has one job: get rain and melting snow off the house before it finds a way in. This is a strip of a flat roof beside its outside wall, cut open at the left end like a builder's section drawing, with its layers peeled back in steps. A flat roof cannot shed water with overlaps, so it is covered with one sealed sheet called a membrane. Thin layers are drawn thicker than real, and the slope to the drain is drawn steeper than real.",
    },
    focus: null,
    reveal: ROOF,
    camera: { preset: "hero", zoom: 1.0 },
    callouts: [
      { target: "pt_cover", label: "Roof covering", place: "top" },
      { target: "pt_deck", label: "Wood deck", place: "left" },
    ],
    tryOut: null,
  },
  {
    step: 1,
    tab: "Water",
    title: "How each one sheds water",
    narration:
      "Shingles are not sealed like a lid. They work like scales. Each row laps over the top of the row below, so rain always lands on a shingle and runs down onto the next one. At the bottom edge, called the eave, it drops into the eavestrough and leaves by the downspout. Where a vent pipe comes through, a rubber boot and a metal plate called flashing steer the water around it.",
    narrationByVariant: {
      metal:
        "Each metal panel is one long sheet, so there are no cross joints for rain to get under. The side joints are folded up into raised seams that stand above the water. Rain runs down the flat of each panel between the seams. At the bottom edge, called the eave, it drops into the eavestrough and leaves by the downspout. Where a vent pipe comes through, a rubber boot with a sealed flange keeps the water out.",
      tile:
        "Tiles shed water like scales. Each tile hangs from a wood strip called a batten and laps over the tile below. Wind can drive some rain past the tiles, so the sheet under them, the underlayment, is the real water barrier and must stay sound. Rain runs off the bottom edge, called the eave, into the eavestrough and leaves by the downspout.",
      membrane:
        "A flat roof is not quite flat. Insulation under the membrane is cut on a taper, so the surface slopes gently to a drain. Here the drain is a scupper, a lined opening through the low wall at the roof edge, which is called a parapet. Rain runs across the membrane, through the scupper into a box called a leader head and down the downspout. Water sits on this roof longer than on a sloped one, so every seam is welded shut.",
    },
    focus: ["cover", "cover_a", "rain", "gutter", "flashing"],
    accents: { rain: "cobalt", gutter: "cobalt", flashing: "teal" },
    reveal: [...WHOLE, "rain"],
    camera: { preset: "water", zoom: 1.0 },
    callouts: [
      { target: "pt_joint", label: "Where pieces join", place: "top" },
      { target: "pt_exit", label: "Water leaves here", place: "bottom" },
    ],
    tryOut: null,
  },
  {
    step: 2,
    tab: "Layers",
    title: "What is under each covering",
    narration:
      "Here the layers float apart. At the bottom is the deck, sheets of wood nailed to the rafters. Along the eave, where ice can back water up under the shingles, a self-sealing membrane sticks to the deck. Above it a sheet called underlayment covers the rest. It is the second line of defence if water gets past the shingles. The shingles go on last.",
    narrationByVariant: {
      metal:
        "Here the layers float apart. At the bottom is the deck, sheets of wood nailed to the rafters. A sheet called underlayment covers it as a second line of defence. Small metal clips are screwed to the deck along each seam line. The panels fold over the clips, so no screw goes through the flat of a panel, and the panels can slide a little as they heat and cool.",
      tile:
        "Here the layers float apart. At the bottom is the deck, sheets of wood nailed to the rafters. A sheet called underlayment covers it. Under tile it is the real water barrier. Wood battens are nailed across the slope, and each tile hooks over a batten. Tile is heavy, so the framing must be built for the weight. Ask a structural engineer before changing a lighter roof to tile.",
      membrane:
        "Here the layers float apart. At the bottom is the deck, sheets of wood on level joists. A vapour barrier sheet on the deck keeps moist house air out of the roof. Rigid insulation sits on top, thicker at the back so the surface slopes to the drain. The membrane goes on last. It turns up the inside of the parapet and over the top, under a metal cap.",
    },
    focus: null,
    reveal: APART,
    camera: { preset: "layers", zoom: 0.86 },
    callouts: [
      { target: "pt_sheet", label: "Sheet on the deck", place: "left" },
      { target: "pt_under", label: "Under the covering", place: "top" },
    ],
    tryOut: null,
  },
  {
    step: 3,
    tab: "Wear",
    title: "How each covering wears",
    narration:
      "Move Age of roof in Tune and watch. Sun and weather knock the stone granules off asphalt shingles, and the grit collects in the eavestrough. Bare asphalt dries out, then the tabs curl, crack and break away. This roof is 15 years old. In this model, with no hail and no upkeep, an asphalt roof is given 20 years, so it is at 25 % condition with 5 years left." + VARY,
    narrationByVariant: {
      metal:
        "Move Age of roof in Tune and watch. The painted finish on metal fades and turns chalky first. Later, rust starts at cut edges along the eave and at screws, and the sealant around pipes and flashing dries out and cracks. This roof is 15 years old. In this model, with no hail and no upkeep, a metal roof is given 50 years, so it is at 70 % condition with 35 years left." + VARY,
      tile:
        "Move Age of roof in Tune and watch. Concrete tile fades and grows moss, which holds water against it. Later some tiles crack or slip out of place. Out of sight, the underlayment below ages too, and it often wears out before the tiles do. This roof is 15 years old. In this model, with no hail and no upkeep, a tile roof is given 50 years, so it is at 70 % condition with 35 years left." + VARY,
      membrane:
        "Move Age of roof in Tune and watch. On a flat roof the edges of the welded seams start to lift first. Later, blisters rise where air or moisture is trapped under the membrane, and low spots hold ponds of water after rain. This roof is 15 years old. In this model, with no hail and no upkeep, a membrane is given 25 years, so it is at 40 % condition with 10 years left." + VARY,
    },
    sim: { ageYears: 15 },
    focus: ["cover", "wear", "flashing", "litter"],
    accents: { wear: "ember", flashing: "teal" },
    reveal: ROOF,
    camera: { preset: "wear", zoom: 1.0 },
    callouts: [
      { target: "pt_wear", label: "First place to look", place: "top" },
      { target: "pt_boot", label: "Sealant at the pipe boot", place: "left" },
    ],
    tryOut: null,
  },
  {
    step: 4,
    tab: "Hail",
    title: "What hail and wind do",
    narration:
      "Hail does not usually punch through a roof. On shingles each stone leaves a bruise: a soft dark spot where the granules are knocked off and the mat under them is cracked. A bruised roof can look fine from the street while it ages faster. Strong wind can also lift and tear off tabs. Dents in soft metal, like the eavestrough, are the easiest sign to spot. This roof has been through 2 severe hail storms. In this model each one takes 15 % off an asphalt roof's base life, so 20 years becomes 14.",
    narrationByVariant: {
      metal:
        "Hail dents metal panels. Most dents are a matter of looks, but a hard hit can crack the paint, and rust can start there later. Strong wind pulls hardest at the edges of a roof, where loose trim can peel back. Dents in soft metal, like the eavestrough, are the easiest sign to spot. This roof has been through 2 severe hail storms. In this model each one takes 2 % off a metal roof's base life, so 50 years becomes 48.",
      tile:
        "Large hail can crack a concrete tile. A cracked tile still sheds most rain, but it lets more water onto the underlayment, and pieces can slide off. Strong wind can lift tiles that are not clipped down. Dents in soft metal, like the eavestrough, are the easiest sign to spot. This roof has been through 2 severe hail storms. In this model each one takes 8 % off a tile roof's base life, so 50 years becomes 42.",
      membrane:
        "Hail can puncture a membrane, most easily when it is old and stiff. A small puncture lets water into the insulation, where it spreads out of sight. Strong wind can peel a membrane back from a loose edge. Dents in soft metal, like the cap on the parapet, are the easiest sign to spot. This roof has been through 2 severe hail storms. In this model each one takes 5 % off a membrane's base life, so 25 years becomes 22.5.",
    },
    sim: { ageYears: 10, storms: 2 },
    focus: ["cover", "hail", "gutter", "flashing"],
    accents: { hail: "cobalt" },
    reveal: ROOF,
    camera: { preset: "hail", zoom: 1.0 },
    callouts: [
      { target: "pt_hail", label: "Hail mark", place: "top" },
      { target: "pt_soft", label: "Dents in soft metal", place: "bottom" },
    ],
    tryOut: null,
  },
  {
    step: 5,
    tab: "Upkeep",
    title: "Upkeep that adds years",
    narration:
      "Here Regular upkeep is switched on, and four jobs are numbered. 1: keep the eavestrough and roof valleys clear, so water cannot back up under the shingles. 2: have cracked sealant at pipes and flashing redone. 3: have single damaged shingles replaced before water gets under them. 4: keep branches cut back so they cannot scrape the roof or drop leaves on it. In this model upkeep adds 15 % to the base life, so this roof is given 23 years in place of 20." + NO_CLIMB,
    narrationByVariant: {
      metal:
        "Here Regular upkeep is switched on, and four jobs are numbered. 1: keep the eavestrough and roof valleys clear, so water drains away. 2: have cracked sealant at pipes and flashing redone. 3: have loose screws, loose trim or a damaged panel fixed. 4: keep branches cut back so they cannot scrape the finish or drop leaves on it. In this model upkeep adds 15 % to the base life, so this roof is given 57.5 years in place of 50. Metal is slippery underfoot." + NO_CLIMB,
      tile:
        "Here Regular upkeep is switched on, and four jobs are numbered. 1: keep the eavestrough and roof valleys clear, so water drains away. 2: have cracked sealant at pipes and flashing redone. 3: have single cracked or slipped tiles replaced. 4: keep branches cut back so they cannot break tiles or drop leaves on them. In this model upkeep adds 15 % to the base life, so this roof is given 57.5 years in place of 50. Tile is slippery and breaks underfoot." + NO_CLIMB,
      membrane:
        "Here Regular upkeep is switched on, and four jobs are numbered. 1: keep the scupper and any roof drains clear, so water does not pond. 2: have cracked sealant at pipes and flashing redone. 3: have punctures and open seams patched. 4: keep branches cut back so they cannot scrape the membrane or drop leaves on it. In this model upkeep adds 15 % to the base life, so this roof is given 28.75 years in place of 25." + NO_CLIMB,
    },
    sim: { ageYears: 10, upkeep: 1 },
    focus: null,
    reveal: [...ROOF, "branch", "tasks"],
    camera: { preset: "upkeep", zoom: 0.9 },
    callouts: [],
    tryOut: null,
  },
  {
    step: 6,
    tab: "Problems",
    title: "What goes wrong and what to look for",
    narration:
      "This asphalt roof is 45 years old, 25 years past the 20 years this model gives it, so everything has gone wrong at once. From the ground, look for curled or missing tabs, dark bald patches, grit at the bottom of the downspout, and stains where the eavestrough has overflowed. Indoors, look for stains on ceilings after rain. Look from the ground or from a window. Do not walk on a roof to inspect it.",
    narrationByVariant: {
      metal:
        "This metal roof is 45 years old. In this model it is at 10 % condition. From the ground, look for a faded, chalky finish, rust along the bottom edge and at screws, rust streaks below pipes, and trim that has come loose. Indoors, look for stains on ceilings after rain. Look from the ground or from a window. Do not walk on a roof to inspect it. Metal is slippery.",
      tile:
        "This tile roof is 45 years old. In this model it is at 10 % condition. From the ground, look for cracked, slipped or missing tiles and heavy moss. The underlayment below cannot be seen from outside, so the first sign of trouble there is often a stain on a ceiling. Look from the ground or from a window. Do not walk on a roof to inspect it. Tile is slippery and breaks underfoot.",
      membrane:
        "This membrane is 45 years old, 20 years past the 25 years this model gives it. A flat roof is hard to see from the ground. Look for stains on the wall below the scupper or the parapet cap, and for stains on the ceiling below. From a higher window you may see open seams, blisters, or ponds that are still there days after rain. Do not walk on the roof to inspect it. Leave that to a roofer.",
    },
    sim: { ageYears: 45 },
    focus: ["cover", "wear", "stain", "gutter", "litter", "flashing"],
    accents: { stain: "ember", wear: "ember" },
    reveal: [...ROOF, "branch", "stain"],
    camera: { preset: "ground", zoom: 1.0 },
    callouts: [
      { target: "pt_stain", label: "Water stain", place: "left" },
      { target: "pt_wear", label: "Worn covering", place: "top" },
    ],
    tryOut: null,
  },
  {
    step: 7,
    tab: "Try it",
    title: "When does this roof run out",
    narration:
      "Now try it. This asphalt roof gets no regular upkeep and has been through 2 severe hail storms, which shortens its expected life. Find the age at which it reaches the end of that life. Open Tune and raise Age of roof one year at a time." + TRY_END,
    narrationByVariant: {
      metal:
        "The challenge is for the asphalt roof, so switch back to Asphalt shingles to try it. In this model, 2 severe hail storms and no upkeep leave this metal roof an expected life of 48 years." + TRY_END,
      tile:
        "The challenge is for the asphalt roof, so switch back to Asphalt shingles to try it. In this model, 2 severe hail storms and no upkeep leave this tile roof an expected life of 42 years." + TRY_END,
      membrane:
        "The challenge is for the asphalt roof, so switch back to Asphalt shingles to try it. In this model, 2 severe hail storms and no upkeep leave this membrane an expected life of 22.5 years." + TRY_END,
    },
    variant: "asphalt",
    sim: { storms: 2 },
    focus: null,
    reveal: ROOF,
    camera: { preset: "tryit", zoom: 0.95 },
    callouts: [
      { target: "pt_cover", label: "Roof covering", place: "top" },
    ],
    tryOut: {
      prompt: "On the asphalt roof, with Severe hail storms at 2 and Regular upkeep at 0, raise Age of roof one year at a time. Stop at the first age where Years left reads 0.0.",
      checkSrc: "(sim) => sim.challengeMet === true",
      successText: "In this model this roof reaches the end of its expected life at 14 years. Each of the 2 severe hail storms took 15 % off the 20 year base life, and 20 x 0.70 = 14. At 13 years it still had 1 year left.",
    },
  },
];

const DEFAULTS = { ageYears: 0, storms: 0, upkeep: 0 };

await buildLesson({
  here: HERE,
  id: "roof-types",
  title: "Roof Types, Side by Side",
  about: "Four roof coverings · layered cutaway",
  description: "An interactive 3D lesson on four roof coverings: how each one sheds rain, how it wears with age, what hail does to it and what upkeep adds.",
  home: { href: "../model.html#roof--vented", label: "Roof" },
  variants: [
    { name: "asphalt", label: "Asphalt shingles", defaults: { ...DEFAULTS } },
    { name: "metal", label: "Metal panels", defaults: { ...DEFAULTS } },
    { name: "tile", label: "Concrete tile", defaults: { ...DEFAULTS } },
    { name: "membrane", label: "Flat roof membrane", defaults: { ...DEFAULTS } },
  ],
  controls: [
    { id: "ageYears", label: "Age of roof", min: 0, max: 60, step: 1, unit: "years" },
    { id: "storms", label: "Severe hail storms", min: 0, max: 4, step: 1, unit: "" },
    { id: "upkeep", label: "Regular upkeep (0 no, 1 yes)", min: 0, max: 1, step: 1, unit: "" },
  ],
  telemetry: [
    { id: "conditionPct", label: "Condition", formatSrc: "(s) => `${s.conditionPct} %`" },
    { id: "yearsLeft", label: "Years left", formatSrc: "(s) => s.yearsPast > 0 ? `0 · ${s.yearsPast.toFixed(1)} past its life` : `${s.yearsLeft.toFixed(1)} of ${s.lifeYears.toFixed(1)}`" },
    { id: "roofsIn50", label: "Roofs in 50 years", formatSrc: "(s) => `${s.roofsIn50}`" },
  ],
  steps: STEPS,
});
