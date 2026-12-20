#!/usr/bin/env node
// Builds the "frozen-pipe" lesson page into hause/public/lessons/.
//
//   node build.mjs [--out <page.html>] [--no-voice]
//
import { dirname } from "node:path";
import { fileURLToPath } from "node:url";
import { buildLesson } from "../_shared/build-lesson.mjs";

const HERE = dirname(fileURLToPath(import.meta.url));

// Everything in the section. Ice, trapped water, the split, the leak and the hose show only when the step and the
// model call for them; the scene hides them otherwise.
const ALL_PARTS = ["ground", "foundation", "sill", "rim", "framing", "wall", "batts", "pipe", "shutoff", "bib", "tap", "main", "draft", "ice", "trapped", "split", "leak", "hose"];
// From the layers step on, the batts are lifted out of the bays so the pipe shows.
const NO_BATTS = ALL_PARTS.filter((p) => p !== "batts");

const STEPS = [
  {
    step: 0,
    tab: "Overview",
    title: "A water pipe in the coldest corner of a basement",
    narration:
      "This is the edge of a basement, where the floor framing sits on the foundation wall, drawn cut open like a builder's section drawing. A copper cold water pipe runs along the rim joist, the board around the edge of the floor framing, to a hose bib, the outdoor tap. The rim joist bay is often the coldest spot in a house. The batts of insulation are drawn see-through, the pipe and gaps larger than real, the joists closer together, the basement shorter and the water meter closer. The PEX version shows a plastic pipe instead.",
    narrationByVariant: {
      pex:
        "This is the edge of a basement, where the floor framing sits on the foundation wall, drawn cut open like a builder's section drawing. A plastic cold water pipe, called PEX, runs along the rim joist, the board around the edge of the floor framing, to a hose bib, the outdoor tap. The rim joist bay is often the coldest spot in a house. The batts of insulation are drawn see-through, the pipe and gaps larger than real, the joists closer together, the basement shorter and the water meter closer. The Copper version shows a copper pipe instead.",
    },
    focus: null,
    reveal: ALL_PARTS,
    camera: { preset: "hero", zoom: 1.0 },
    callouts: [
      { target: "pipe", label: "Water pipe", place: "bottom" },
      { target: "bib", label: "Hose bib", place: "left" },
    ],
    tryOut: null,
  },
  {
    step: 1,
    tab: "Draft",
    title: "Where the cold gets in",
    narration:
      "On top of the foundation wall sits a wooden board called the sill plate. A foam strip called a sill gasket should seal the joint between them. In the middle bay it is missing and the concrete is uneven, so there is a gap. Outdoor air, shown in mint, comes in through the gap, up past the pipe and out under the short batt. In this model, on a -30 °C night with a 40 % draft, the air at the pipe is -8.5 °C, while the basement is 20 °C.",
    focus: ["sill", "draft", "rim", "pipe"],
    accents: { sill: "orange", draft: "teal", rim: "gold", pipe: "orange" },
    reveal: ALL_PARTS,
    camera: { preset: "draft", zoom: 1.0 },
    callouts: [
      { target: "sill", label: "Gap at the sill", place: "bottom" },
      { target: "draft", label: "Outdoor air", place: "top" },
    ],
    tryOut: null,
  },
  {
    step: 2,
    tab: "Layers",
    title: "The pipe sits on the cold side of the insulation",
    narration:
      "Here the batts of insulation are lifted out of the bays. The pipe was run along the rim joist first and the batts were pushed in after, so the pipe ended up between the cold rim joist and the insulation. The batts keep the basement's warmth away from the pipe instead of keeping the cold out. The pipe is drawn cut open, so the water inside shows. It runs through holes in the floor joists, past an inside shutoff valve, to the hose bib. The batts stay out of the drawing from here on.",
    focus: ["pipe", "shutoff", "rim", "framing"],
    accents: { pipe: "orange", shutoff: "gold", rim: "orange", framing: "gold" },
    reveal: NO_BATTS,
    camera: { preset: "layers", zoom: 1.0 },
    callouts: [
      { target: "pipe", label: "Water pipe", place: "bottom" },
      { target: "shutoff", label: "Shutoff valve", place: "top" },
    ],
    tryOut: null,
  },
  {
    step: 3,
    tab: "Freezing",
    title: "Cooling, then freezing",
    narration:
      "The cold air draws heat out of the pipe. Water sitting still in the pipe first cools to 0 °C. Then ice forms on the inside of the pipe wall and grows inward until it closes the pipe like a plug. In this model, at -30 °C outdoors with a 40 % draft, the water cools to 0 °C in about 12 minutes, then takes about 2.4 more hours to freeze across, so an ice plug forms about 2.6 hours after the night starts, while the pipe loses 6.3 watts per metre. Moving water seldom freezes, so this happens at night, when no one uses water.",
    narrationByVariant: {
      pex:
        "The cold air draws heat out of the pipe. Water sitting still in the pipe first cools to 0 °C. Then ice forms on the inside of the pipe wall and grows inward until it closes the pipe like a plug. In this model the water in the PEX pipe cools to 0 °C in about 9 minutes and is frozen across about 2.0 hours after the night starts, sooner than copper. The plastic wall slows the heat a little, but the opening inside is smaller, so there is about a quarter less water to freeze. Moving water seldom freezes, so this happens at night.",
    },
    focus: ["ice", "pipe", "draft"],
    accents: { ice: "cobalt", pipe: "orange", draft: "teal" },
    reveal: NO_BATTS,
    camera: { preset: "freeze", zoom: 1.0 },
    callouts: [
      { target: "ice", label: "Ice plug", place: "top" },
      { target: "draft", label: "Outdoor air", place: "bottom" },
    ],
    tryOut: null,
  },
  {
    step: 4,
    tab: "Pressure",
    title: "Ice squeezes the trapped water",
    narration:
      "Water grows about 9 % bigger when it turns to ice. The plug blocks the pipe, and the laundry tap and the hose bib are closed, so the water between them, shown in gold, is trapped. As more of it freezes it squeezes the rest, and since water barely squeezes smaller, the pressure climbs very high. The pipe gives way at a weak spot away from the ice, here in the next bay. Copper can stretch only a little, so it bulges and then splits along its length. A tap past the ice, such as the laundry tap, opened a little lets some water out and eases the pressure.",
    narrationByVariant: {
      pex:
        "Water grows about 9 % bigger when it turns to ice. The plug blocks the pipe, and the laundry tap and the hose bib are closed, so the water between them, shown in gold, is trapped. As more of it freezes it squeezes the rest, and since water barely squeezes smaller, the pressure climbs very high. PEX is a plastic that can stretch, so here the pipe swells instead of splitting. It often survives a freeze or two, but its fittings can crack, and a hard freeze can split PEX too. A tap past the ice, such as the laundry tap, opened a little eases the pressure.",
    },
    focus: ["trapped", "split", "ice", "tap"],
    accents: { trapped: "gold", split: "ember", ice: "cobalt", tap: "orange" },
    reveal: NO_BATTS,
    camera: { preset: "pressure", zoom: 1.0 },
    callouts: [
      { target: "trapped", label: "Trapped water", place: "right" },
      { target: "split", label: "Weak spot", place: "top" },
    ],
    tryOut: null,
  },
  {
    step: 5,
    tab: "Thaw",
    title: "The flood comes when the ice melts",
    narration:
      "While the pipe is frozen, the ice plug holds the water back, so the split may not leak at all. When the pipe thaws, the plug melts and water from the street main pours out of the split at full pressure. It runs down the foundation wall and spreads across the floor, shown in light blue. That is why a burst often shows up the next day. If a pipe bursts, shut off the main water valve first, and keep away from electrical outlets and panels near the water.",
    narrationByVariant: {
      pex:
        "While the pipe is frozen, the ice plug holds the water back. When it thaws, a split or a cracked fitting would let water from the street main pour out at full pressure. In this drawing the PEX pipe swelled but did not split, so nothing leaks here. A swollen pipe should still be checked by a licensed plumber. If a pipe bursts, shut off the main water valve first, and keep away from electrical outlets and panels near the water.",
    },
    focus: ["leak", "split", "main", "ice"],
    accents: { leak: "cobalt", split: "ember", main: "orange", ice: "cobalt" },
    reveal: NO_BATTS,
    camera: { preset: "thaw", zoom: 1.0 },
    callouts: [
      { target: "leak", label: "Leak", place: "right" },
      { target: "main", label: "Main shutoff", place: "left" },
    ],
    tryOut: null,
  },
  {
    step: 6,
    tab: "Problems",
    title: "What goes wrong, and what helps",
    narration:
      "A garden hose left on a frost-free hose bib keeps water in the bib's long body, out in the cold wall, so it can freeze and split there. That leak may show up only in spring. A sudden hard freeze right after a warm chinook, when windows are open or the heat is turned down, or a house left cold while you are away, can freeze pipes that never froze before. What helps: keep the heat at 15 °C or more, seal and insulate the rim joist, and open a tap such as the laundry tap a little in deep cold. Never thaw a pipe with a flame. Leave repairs to a licensed plumber.",
    focus: ["hose", "bib", "sill", "tap"],
    accents: { hose: "orange", bib: "gold", sill: "orange", tap: "teal" },
    reveal: NO_BATTS,
    camera: { preset: "problems", zoom: 1.0 },
    callouts: [
      { target: "hose", label: "Hose left on", place: "bottom" },
      { target: "bib", label: "Frozen bib", place: "top" },
    ],
    tryOut: null,
  },
  {
    step: 7,
    tab: "Try it",
    title: "The most draft this pipe can take",
    narration:
      "On a -30 °C night, how much draft can this pipe take before an ice plug forms? Open Tune, keep Outdoors at -30 °C and lower Draft at the sill one step at a time while you watch the Ice plug in readout. The pipe has to last a 12 hour night. In a real house, sealing the gap at the sill is what makes the draft smaller. Never thaw a pipe with a flame.",
    focus: ["draft", "ice", "pipe", "sill"],
    accents: { draft: "teal", ice: "cobalt", pipe: "orange", sill: "orange" },
    reveal: NO_BATTS,
    camera: { preset: "tryit", zoom: 1.0 },
    callouts: [
      { target: "draft", label: "Outdoor air", place: "bottom" },
      { target: "pipe", label: "Water pipe", place: "top" },
    ],
    tryOut: {
      prompt: "Keep Outdoors at -30 °C. Find the most Draft at the sill that still lets the pipe last a 12 hour night without an ice plug.",
      checkSrc: "(sim) => sim.outdoorC === -30 && sim.mostDraftOk === true",
      successText: "In this model, at -30 °C outdoors a draft of 15 % is the most this pipe can take and still last a 12 hour night without an ice plug. At 20 % an ice plug forms before morning.",
    },
  },
];

await buildLesson({
  here: HERE,
  id: "frozen-pipe",
  title: "Inside a Frozen Pipe",
  about: "Frozen water pipe · section view",
  description: "An interactive 3D lesson on how a water pipe by a drafty basement wall freezes, why it splits away from the ice, and why the flood comes when it thaws.",
  home: { href: "../model.html#water-supply--frozen", label: "Water supply" },
  variants: [
    { name: "copper", label: "Copper pipe", defaults: { outdoorC: -30, draftPct: 40 } },
    { name: "pex", label: "PEX pipe", defaults: { outdoorC: -30, draftPct: 40 } },
  ],
  controls: [
    { id: "outdoorC", label: "Outdoors", min: -40, max: 10, step: 1, unit: "°C" },
    { id: "draftPct", label: "Draft at the sill", min: 0, max: 100, step: 5, unit: " %" },
  ],
  telemetry: [
    { id: "airC", label: "Air at the pipe", formatSrc: "(s) => `${(Math.round(Number(s.airC) * 10) / 10 + 0).toFixed(1)} °C`" },
    { id: "lossW", label: "Heat loss", formatSrc: "(s) => s.freezes ? `${Number(s.lossW).toFixed(1)} W/m` : `none · air not below 0 °C`" },
    { id: "hoursToPlug", label: "Ice plug in", formatSrc: "(s) => !s.freezes ? `no ice` : s.overCap ? `over 72 h` : `${Number(s.hoursToPlug).toFixed(1)} h${s.plugByMorning ? ` · before morning` : ` · lasts the night`}`" },
  ],
  steps: STEPS,
});
