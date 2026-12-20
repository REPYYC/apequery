#!/usr/bin/env node
// Builds the "radiant-floor" lesson page into hause/public/lessons/.
//
//   node build.mjs [--out <page.html>] [--no-voice]
//
import { dirname } from "node:path";
import { fileURLToPath } from "node:url";
import { buildLesson } from "../_shared/build-lesson.mjs";

const HERE = dirname(fileURLToPath(import.meta.url));

// Everything in the section. Parts one variant does not have are hidden by the scene in that variant.
const ALL_PARTS = ["soil", "wall", "foam", "slab", "slab_top", "covering", "loops", "sensor", "thermostat", "source", "piping", "mixing", "pump", "manifold", "feed", "heat_flow", "fault"];
// The layers step lifts away the covering and the top of the slab, so the tubing or cable shows.
const LAYER_PARTS = ALL_PARTS.filter((p) => !["covering", "slab_top", "heat_flow", "fault"].includes(p));

const STEPS = [
  {
    step: 0,
    tab: "Overview",
    title: "A floor that heats the room from below",
    narration:
      "This is a heated basement floor, drawn cut open like a builder's section drawing. Plastic tubing is buried in the concrete slab, and warm water from a boiler flows through it. The whole floor warms a few degrees above the room and gently heats it from below. The layers are drawn much thicker than real, and the room is squeezed. The Electric mat version shows a heating cable under bathroom tile instead.",
    narrationByVariant: {
      electric:
        "This is a heated floor in a basement bathroom, drawn cut open like a builder's section drawing. A thin heating cable lies in the tile adhesive, called thin-set, just under the tile. Electricity warms the cable, and the cable warms the tile and the room above it. The layers are drawn much thicker than real, and the room is squeezed. The Hydronic slab version shows warm water in tubing instead.",
    },
    focus: null,
    reveal: ALL_PARTS,
    camera: { preset: "hero", zoom: 1.1 },
    callouts: [
      { target: "covering", label: "Heated floor", place: "right" },
      { target: "thermostat", label: "Thermostat", place: "right" },
    ],
    tryOut: null,
  },
  {
    step: 1,
    tab: "Source",
    title: "Where the heat comes from",
    narration:
      "A boiler on the back wall burns gas and heats water. Its two vent pipes run out through the wall. A floor spreads heat over a big area, so it needs only fairly cool water. Hotter water would make it too warm to stand on. So a mixing valve blends the boiler's hot water with cooler water coming back from the floor. A small pump called a circulator sends the blend into the floor. In this model the water going in on a -30 °C day is 39.1 °C.",
    narrationByVariant: {
      electric:
        "Here the heat comes from electricity. A cable on its own circuit comes from the electrical panel, elsewhere in the house, to the thermostat on the wall. The thermostat has ground fault protection built in. It cuts the power in a split second if current leaks out of the cable, for example through water or a damaged wire. From the thermostat a wire called the cold lead, which does not heat, runs down the wall and into the floor, where it joins the heating cable.",
    },
    focus: ["source", "mixing", "pump", "piping", "feed", "thermostat"],
    accents: { source: "ember", mixing: "orange", pump: "teal", piping: "ember", feed: "gold", thermostat: "cobalt" },
    reveal: ALL_PARTS,
    camera: { preset: "source", zoom: 1.1 },
    callouts: [
      { target: "source", label: "Heat source", place: "left" },
      { target: "mixing", label: "Mixing valve", place: "top" },
    ],
    tryOut: null,
  },
  {
    step: 2,
    tab: "Loops",
    title: "Loops of tubing spread the heat across the floor",
    narration:
      "The blended water goes to a manifold, a pair of pipes with an outlet for each loop. Each loop leaves the top bar, snakes back and forth through the slab, as the next step shows, and returns to the bottom bar. Gauges show the flow in each loop, and valves let an installer balance them. The dots at the cut face are the tubing, cut through. The water cools as it gives up heat. In this model it comes back 9.9 degrees cooler, at 29.2 °C.",
    narrationByVariant: {
      electric:
        "The heating cable is one long wire. It starts at a splice where it joins the cold lead, snakes back and forth under the tile and ends in a sealed cap, as the next step shows. The dots at the cut face are the cable, cut through. It is woven onto a plastic mesh, so the runs stay evenly apart and never touch. Every metre of cable gives about the same heat, so the cable is laid evenly over the open floor, but never under the toilet, vanity or tub.",
    },
    focus: ["manifold", "loops", "feed"],
    accents: { manifold: "orange", loops: "ember", feed: "gold" },
    reveal: ALL_PARTS,
    camera: { preset: "loops", zoom: 1.1 },
    callouts: [
      { target: "manifold", label: "Manifold", place: "left" },
      { target: "loops", label: "Tubing or cable", place: "bottom" },
    ],
    tryOut: null,
  },
  {
    step: 3,
    tab: "Layers",
    title: "Inside the floor, layer by layer",
    narration:
      "Here the covering and the top of the slab are lifted away. The tubing is tied to wire mesh before the concrete is poured, so it ends up near the middle of the slab. The floor sensor lies between two runs. Rigid foam insulation under the slab, and a strip along its edge, keeps the heat from soaking into the cold ground. The loops turn at the back and in the part of the floor drawn cut away.",
    narrationByVariant: {
      electric:
        "Here the tile and the thin-set are lifted away. The cable lies on its mesh on top of the plain concrete slab, with the floor sensor between two runs. Rigid foam under the slab and along its edge keeps the heat from soaking into the cold ground. Over a slab with no foam, makers often call for an insulating underlayment under the mat. The cable turns at the back and in the part drawn cut away.",
    },
    focus: ["loops", "foam", "sensor", "slab"],
    accents: { loops: "ember", foam: "teal", sensor: "gold", slab: "cobalt" },
    reveal: LAYER_PARTS,
    camera: { preset: "layers", zoom: 1.1 },
    callouts: [
      { target: "loops", label: "Tubing or cable", place: "top" },
      { target: "foam", label: "Foam insulation", place: "bottom" },
    ],
    tryOut: null,
  },
  {
    step: 4,
    tab: "Room",
    title: "A warm floor warms you and the room",
    narration:
      "The warm floor gives off heat in two ways. It radiates heat to you, the walls and the furniture, the way sunshine warms your skin, and it warms the air that touches it. You are warmed directly, so many people feel comfortable with the air a little cooler. In this model, on a -30 °C day the floor gives 69 watts per square metre with its surface at 27.3 °C, under the comfort limit of about 29 °C. A thick slab takes hours to warm up or cool down.",
    narrationByVariant: {
      electric:
        "The warm floor gives off heat in two ways. It radiates heat to you, the walls and the furniture, the way sunshine warms your skin, and it warms the air that touches it. In this model, on a -30 °C day the floor must give 69 watts per square metre, so the mat is on 46 % of the time. The thermostat switches it on and off to hold the floor sensor at about 28 °C, which keeps the surface at 27.3 °C. The blinking here is sped up. A thin mat warms up much faster than a slab.",
    },
    focus: ["heat_flow", "covering", "thermostat"],
    accents: { heat_flow: "gold", covering: "orange", thermostat: "orange" },
    reveal: ALL_PARTS,
    camera: { preset: "room", zoom: 1.1 },
    callouts: [
      { target: "heat_flow", label: "Heat into the room", place: "top" },
      { target: "covering", label: "Warm floor", place: "right" },
    ],
    tryOut: null,
  },
  {
    step: 5,
    tab: "Coverings",
    title: "Thick coverings hold the heat in the floor",
    narration:
      "Every covering slows heat a little, like a blanket. Its rating is called RSI, the metric R-value. Here the floor has carpet and pad, RSI 0.30. The floor must give the same heat, so the water must be hotter to push it through. In this model the water going in rises from 39.1 °C under tile to 59.0 °C under carpet, over the 45 °C this lesson takes as the limit. A hotter slab also loses more heat down into the ground. Try Floor covering in Tune.",
    narrationByVariant: {
      electric:
        "Every covering slows heat a little, like a blanket. Its rating is called RSI, the metric R-value. Here the floor has carpet and pad, RSI 0.30. To push the same heat through, the cable layer must run hotter. In this model the floor sensor under the covering reads 47.9 °C under carpet, against 27.9 °C under tile. That is why mat makers limit which coverings may go over their cable. Most mats are made for tile or stone.",
    },
    focus: ["covering", "loops"],
    accents: { covering: "orange", loops: "ember" },
    reveal: ALL_PARTS,
    sim: { coverR: 0.3 },
    camera: { preset: "coverings", zoom: 1.1 },
    callouts: [
      { target: "covering", label: "Carpet and pad", place: "right" },
      { target: "loops", label: "Tubing or cable", place: "bottom" },
    ],
    tryOut: null,
  },
  {
    step: 6,
    tab: "Problems",
    title: "What can go wrong",
    narration:
      "Here one loop is shut, so its part of the floor stays cold and its gauge shows no flow. Air caught in a loop does the same, and you may hear gurgling. A covering too thick for the floor leaves the room cool on the coldest days. A slab answers slowly, so a deep setback at night can leave the room cold for hours. The readouts still show a working floor. A gas fitter or plumber works on the boiler and piping.",
    narrationByVariant: {
      electric:
        "Here a screw driven through the tile has cut the cable. The ground fault protection trips, the thermostat shows a fault, and the whole floor stays cold. A cable can also be nicked while the tile is laid, or a part can wear out. If the tile is cold, or the protection keeps tripping, an electrician should find out why. The readouts still show a working floor. Never drill or nail into a heated floor without knowing where the cable runs.",
    },
    focus: ["fault", "manifold", "covering", "thermostat"],
    accents: { fault: "ember", manifold: "orange", covering: "cobalt", thermostat: "gold" },
    reveal: ALL_PARTS,
    camera: { preset: "problems", zoom: 1.1 },
    callouts: [
      { target: "fault", label: "Fault", place: "top" },
      { target: "covering", label: "Cold floor", place: "right" },
    ],
    tryOut: null,
  },
  {
    step: 7,
    tab: "Try it",
    title: "The thickest covering this floor can take",
    narration:
      "A homeowner wants carpet on this heated slab. On the coldest day the water going in should stay at 45 °C or cooler, an assumed limit for this floor. A thicker covering needs hotter water. Open Tune, keep Outdoors at -30 °C and raise Floor covering one step at a time while you watch the Heat source readout. Never drill or nail into a heated floor without knowing where the tubing runs.",
    narrationByVariant: {
      electric:
        "The electric mat has no water, so this challenge is for the hydronic slab. Switch to Hydronic slab to try it. Here you can still raise Floor covering. In this model the mat stays on for the same share of time, but the sensor under the covering reads hotter, because the cable layer must run hotter to push the heat through. A real mat would run a little longer, because a hotter cable layer also loses more heat downward. Never drill or nail into a heated floor without knowing where the cable runs.",
    },
    variant: "hydronic",
    focus: ["covering", "loops", "mixing", "piping"],
    accents: { covering: "orange", loops: "ember", mixing: "gold", piping: "ember" },
    reveal: ALL_PARTS,
    camera: { preset: "tryit", zoom: 1.1 },
    callouts: [
      { target: "covering", label: "Floor covering", place: "right" },
      { target: "mixing", label: "Mixing valve", place: "top" },
    ],
    tryOut: {
      prompt: "Keep Outdoors at -30 °C. Raise Floor covering to the thickest covering that keeps the water going in at 45 °C or cooler.",
      checkSrc: "(sim) => sim.hydronic === true && sim.outdoorC === -30 && sim.thickestOk === true",
      successText: "In this model, a covering of RSI 0.09 is the thickest that keeps the water at 45 °C or cooler on a -30 °C day. Carpet and pad would need much hotter water.",
    },
  },
];

await buildLesson({
  here: HERE,
  id: "radiant-floor",
  title: "Inside a Heated Floor",
  about: "Radiant floor heating · section view",
  description: "An interactive 3D lesson on how a heated floor warms a room, with hot water tubing in a slab or an electric mat under tile.",
  home: { href: "../model.html#heating--radiant", label: "Heating" },
  variants: [
    { name: "hydronic", label: "Hydronic slab", defaults: { outdoorC: -30, coverR: 0.01 } },
    { name: "electric", label: "Electric mat", defaults: { outdoorC: -30, coverR: 0.01 } },
  ],
  controls: [
    { id: "outdoorC", label: "Outdoors", min: -30, max: 10, step: 1, unit: "°C" },
    { id: "coverR", label: "Floor covering", min: 0.01, max: 0.35, step: 0.01, unit: " RSI" },
  ],
  telemetry: [
    { id: "heatW", label: "Floor gives", formatSrc: "(s) => `${s.heatW} W/m²`" },
    { id: "floorC", label: "Floor surface", formatSrc: "(s) => `${Number(s.floorC).toFixed(1)} °C`" },
    { id: "waterC", label: "Heat source", formatSrc: "(s) => s.hydronic ? `water in ${Number(s.waterC).toFixed(1)} °C${s.overLimit ? ` · over 45` : ``}` : `mat on ${s.onPct} % · sensor ${Number(s.underC).toFixed(1)} °C`" },
  ],
  steps: STEPS,
});
