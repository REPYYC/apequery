#!/usr/bin/env node
// Builds the "stucco-wall" lesson page into hause/public/lessons/.
//
//   node build.mjs [--out <page.html>] [--no-voice]
//
import { dirname } from "node:path";
import { fileURLToPath } from "node:url";
import { buildLesson } from "../_shared/build-lesson.mjs";

const HERE = dirname(fileURLToPath(import.meta.url));

// The wall and its setting. The strapping only shows on the drainage gap wall.
const WALL = ["ground", "foundation", "floors", "studs", "batts", "poly", "drywall", "sheathing", "paper1", "paper2", "patch_paper", "strapping", "lath", "scratch", "brown", "finish", "joint", "crack", "window", "head_flashing", "sill", "screed"];
// The left end of the sheathing, the batts and the poly, which the layers step takes away.
const PEEL = ["peel_sheathing", "peel_batt", "peel_poly"];
// The rectangle of stucco below the crack. With it in place the wall looks whole from outside.
const WHOLE = [...WALL, ...PEEL, "patch"];
const OPEN = [...WALL, ...PEEL];
const without = (list, ...drop) => list.filter((p) => !drop.includes(p));

const STEPS = [
  {
    step: 0,
    tab: "Overview",
    title: "Stucco is a hard shell with a way out for water",
    narration:
      "This is a slice of a stucco wall, from the foundation up past a window, with each layer cut back in steps. Stucco is a hard cement shell on a wood-frame wall. It sheds most rain, but it is not waterproof. The layers behind it catch the water that gets through and let it out at the bottom. The layers are drawn much thicker than real. On this wall the stucco sits tight on two layers of building paper.",
    narrationByVariant: {
      gap:
        "This is a slice of a stucco wall, from the foundation up past a window, with each layer cut back in steps. Stucco is a hard cement shell on a wood-frame wall. It sheds most rain, but it is not waterproof. The layers behind it catch the water that gets through and let it out at the bottom. The layers are drawn much thicker than real. On this wall a 10 millimetre drainage gap sits between the stucco and the building paper.",
    },
    focus: null,
    reveal: [...WHOLE, "rain", "stucco_label"],
    camera: { preset: "hero", zoom: 1.0 },
    callouts: [
      { target: "stucco_label", label: "Stucco", place: "right" },
      { target: "rain", label: "Rain on the wall", place: "right" },
    ],
    tryOut: null,
  },
  {
    step: 1,
    tab: "Three coats",
    title: "Three coats on a metal mesh",
    narration:
      "Stucco goes on wet, in three coats. First comes metal lath, a diamond mesh nailed on over the building paper. The scratch coat is pushed into the mesh and scored with grooves so the next coat can grip. The brown coat builds the wall out flat. The thin finish coat gives the colour and texture. Together the three coats are about 20 millimetres thick.",
    narrationByVariant: {
      gap:
        "Stucco goes on wet, in three coats. First comes metal lath, a diamond mesh. On this wall the lath has its own paper backing and is fastened over wood strapping, so wet stucco stays out of the gap. The scratch coat is pushed into the mesh and scored with grooves so the next coat can grip. The brown coat builds the wall out flat. The thin finish coat gives the colour and texture. Together the three coats are about 20 millimetres thick.",
    },
    focus: ["lath", "scratch", "brown", "finish", "patch"],
    accents: { lath: "teal", scratch: "orange", brown: "orange", finish: "orange", patch: "orange" },
    reveal: WHOLE,
    camera: { preset: "coats", zoom: 1.05 },
    callouts: [
      { target: "lath", label: "Metal lath", place: "top" },
      { target: "scratch", label: "Scratch coat", place: "top" },
    ],
    tryOut: null,
  },
  {
    step: 2,
    tab: "Paper",
    title: "Stucco is not waterproof, so paper backs it up",
    narration:
      "Stucco soaks up rain like a hard sponge, and some water passes through it and through small cracks. So the wall behind is wrapped in building paper, a sheet soaked with asphalt. It goes on in two layers, lapped like shingles so water runs down. On this wall the stucco bonds to the outer paper, and water drains slowly in the thin space between the two papers. A patch of stucco is cut away here to show the paper and the water behind the stucco.",
    narrationByVariant: {
      gap:
        "Stucco soaks up rain like a hard sponge, and some water passes through it and through small cracks. So the wall behind is wrapped in building paper, a sheet soaked with asphalt. It goes on in two layers, lapped like shingles so water runs down. On this wall wood strapping holds a 10 millimetre gap open between the papers and the stucco. Water runs freely down the gap, and air moves up through it. A patch of stucco is cut away here to show the gap and the water behind the stucco.",
    },
    focus: ["paper1", "paper2", "strapping", "seep", "dry_air"],
    accents: { paper1: "teal", paper2: "teal", strapping: "orange", seep: "cobalt", dry_air: "teal" },
    reveal: [...OPEN, "rain", "seep", "dry_air"],
    camera: { preset: "paper", zoom: 1.0 },
    callouts: [
      { target: "paper1", label: "Inner paper", place: "top" },
      { target: "paper2", label: "Outer paper", place: "left" },
    ],
    tryOut: null,
  },
  {
    step: 3,
    tab: "Layers",
    title: "Behind the paper is a wood wall",
    narration:
      "Now the left end of the sheathing and the insulation comes away, so you can see through the whole wall. Behind the papers is wood sheathing, nailed to the studs, the upright boards of the frame. Batts of insulation fill the spaces between the studs. On the room side come a polyethylene sheet, which stops moist house air, and the drywall. The sheathing is hidden on both sides, and it is the layer that rots if it stays wet.",
    focus: ["sheathing", "studs", "batts", "poly", "drywall"],
    accents: { sheathing: "orange", studs: "gold", batts: "gold", poly: "teal", drywall: "cobalt" },
    reveal: without(WHOLE, ...PEEL),
    camera: { preset: "layers", zoom: 1.0 },
    callouts: [
      { target: "sheathing", label: "Wood sheathing", place: "top" },
      { target: "drywall", label: "Drywall", place: "left" },
    ],
    tryOut: null,
  },
  {
    step: 4,
    tab: "Weep screed",
    title: "Water leaves at the weep screed",
    narration:
      "Water behind the stucco runs down to the weep screed, a metal strip under the bottom edge with small holes in it. The water drips out through the holes onto the ground. The screed must stay in the open air, 200 millimetres or more above the soil, so the holes stay clear and the stucco cannot soak up water from the ground. Real weep holes are under the nose of the strip. They are drawn on its front edge so you can see them. On this wall the water creeps down slowly between the papers.",
    narrationByVariant: {
      gap:
        "Water behind the stucco runs down to the weep screed, a metal strip under the bottom edge with small holes in it. The water drips out through the holes onto the ground. The screed must stay in the open air, 200 millimetres or more above the soil, so the holes stay clear and the stucco cannot soak up water from the ground. Real weep holes are under the nose of the strip. They are drawn on its front edge so you can see them. On this wall the water runs freely down the gap, and outdoor air comes in at the bottom and rises through it.",
    },
    focus: ["screed", "clearance", "seep", "dry_air"],
    accents: { screed: "teal", clearance: "orange", seep: "cobalt", dry_air: "teal" },
    reveal: [...OPEN, "rain", "seep", "dry_air", "clearance"],
    camera: { preset: "screed", zoom: 1.05 },
    callouts: [
      { target: "screed", label: "Weep screed", place: "bottom" },
      { target: "clearance", label: "200 mm or more", place: "right" },
    ],
    tryOut: null,
  },
  {
    step: 5,
    tab: "Window",
    title: "Flashing, a sloped sill and control joints",
    narration:
      "Most leaks start at openings. Over the window, a metal head flashing sticks out past the stucco and tips water away from the top of the frame. Under the window, a sloped sill sheds water clear of the wall. The papers are lapped around the opening so water behind the stucco is steered past it. Stucco shrinks as it cures and moves with the house, so it cracks. A control joint is a metal strip set in a planned break. It gives the stucco room to move.",
    focus: ["head_flashing", "sill", "joint", "window"],
    accents: { head_flashing: "teal", sill: "teal", joint: "orange", window: "cobalt" },
    reveal: [...WHOLE, "rain"],
    camera: { preset: "window", zoom: 1.0 },
    callouts: [
      { target: "head_flashing", label: "Head flashing", place: "top" },
      { target: "joint", label: "Control joint", place: "right" },
    ],
    tryOut: null,
  },
  {
    step: 6,
    tab: "Problems",
    title: "What goes wrong in a stucco wall",
    narration:
      "Hairline cracks are normal. Trouble starts when water gets in faster than it can leave. Cracks at window corners let rain in. Soil or a patio against the wall buries the weep screed, and caulk over the weep holes traps water the same way. Stains under a window, bulges and soft spots are warning signs. Sheathing can rot behind stucco that looks sound, and what is behind it cannot be judged from outside. Older stucco and the materials behind it can contain asbestos, so have it tested before cutting or sanding.",
    focus: ["buried", "caulk", "stain", "rot", "crack"],
    accents: { buried: "ember", caulk: "ember", stain: "ember", rot: "ember", crack: "ember" },
    reveal: [...without(OPEN, "patch_paper"), "buried", "caulk", "stain", "rot"],
    camera: { preset: "wrong", zoom: 1.0 },
    callouts: [
      { target: "buried", label: "Patio over the weep screed", place: "right" },
      { target: "rot", label: "Rotted sheathing", place: "left" },
    ],
    tryOut: null,
  },
  {
    step: 7,
    tab: "Try it",
    title: "How wide a crack can this wall dry from",
    narration:
      "In this model, rain gets in at the crack on rainy days and a share of it reaches the sheathing. On dry days the sheathing dries a little. If more water arrives in a month than can dry, the sheathing stays wet, and wood that stays wet rots. With a 0.3 mm crack and 10 rainy days, 3.00 L reaches the sheathing behind each metre of crack and only 1.00 L can dry. Find the widest crack this wall can still dry from. Repairs and re-cladding are jobs for qualified contractors.",
    narrationByVariant: {
      gap:
        "In this model, rain gets in at the crack on rainy days and a share of it reaches the sheathing. On dry days the sheathing dries a little. With a 0.3 mm crack and 10 rainy days, only 0.45 L reaches the sheathing behind each metre of crack and up to 5.00 L can dry. In this model the gap wall dries out at every crack width on the slider with 10 rainy days. The challenge is for the other wall, so switch to Stucco on two layers of paper first. Repairs and re-cladding are jobs for qualified contractors.",
    },
    variant: "paper",
    focus: ["crack", "seep", "damp", "screed", "dry_air"],
    accents: { crack: "ember", seep: "cobalt", damp: "cobalt", screed: "teal", dry_air: "teal" },
    reveal: [...OPEN, "rain", "seep", "dry_air", "damp", "crack_in", "seep_out"],
    camera: { preset: "tryit", zoom: 1.0 },
    callouts: [
      { target: "crack_in", label: "Rain gets in at the crack", place: "top" },
      { target: "seep_out", label: "Out at the weep screed", place: "bottom" },
    ],
    tryOut: {
      prompt: "On the wall with stucco on two layers of paper, keep Rainy days at 10. Change Crack width in Tune one step at a time. Stop at the widest crack where Sheathing still reads Dries out.",
      checkSrc: "(sim) => sim.variant === 'paper' && sim.rainyDays === 10 && sim.widestDryCrack === true",
      successText: "In this model 0.1 mm is the widest crack this wall can dry from with 10 rainy days. 1.00 L reaches the sheathing in the month and 1.00 L can dry. At 0.2 mm, 2.00 L arrives and 1.00 L is left in the wood.",
    },
  },
];

await buildLesson({
  here: HERE,
  id: "stucco-wall",
  title: "Inside a Stucco Wall",
  about: "Three-coat stucco · layered cutaway",
  description: "An interactive 3D lesson on the layers of a stucco wall: the three coats, the metal lath, the building paper behind them, the weep screed that lets water out, and what happens when a crack lets in more water than the wall can dry.",
  home: { href: "../model.html#structure--wall-layers", label: "Structure" },
  variants: [
    { name: "paper", label: "Stucco on two layers of paper", defaults: { crackMm: 0.3, rainyDays: 10 } },
    { name: "gap", label: "Stucco over a drainage gap", defaults: { crackMm: 0.3, rainyDays: 10 } },
  ],
  controls: [
    { id: "crackMm", label: "Crack width", min: 0, max: 1, step: 0.1, unit: "mm" },
    { id: "rainyDays", label: "Rainy days", min: 0, max: 20, step: 1, unit: "a month" },
  ],
  telemetry: [
    { id: "reachL", label: "Reaches sheathing", formatSrc: "(s) => `${s.reachL.toFixed(2)} L/month`" },
    { id: "dryL", label: "Can dry", formatSrc: "(s) => `up to ${s.dryL.toFixed(2)} L/month`" },
    { id: "status", label: "Sheathing", formatSrc: "(s) => (s.staysWet ? `Stays wet · ${s.leftL.toFixed(2)} L left` : `Dries out`)" },
  ],
  steps: STEPS,
});
