#!/usr/bin/env node
// Builds the "bath-fan" lesson page into hause/public/lessons/.
//
//   node build.mjs [--out <page.html>] [--no-voice]
//
import { dirname } from "node:path";
import { fileURLToPath } from "node:url";
import { buildLesson } from "../_shared/build-lesson.mjs";

const HERE = dirname(fileURLToPath(import.meta.url));

// The working fan, room and attic. The loose duct, the air it dumps in the attic, frost, mould and the fog on the
// mirror show only in the steps that talk about them.
const ROOM = ["door_gap", "steam_flow", "makeup_flow"];
const ATTIC = ["insulation", "housing", "blower", "damper", "grille", "seal", "duct", "strap", "hood", "duct_flow"];
const ALL = [...ATTIC, ...ROOM];
// close views of the attic leave out the gap under the door, which is far below them
const ATTIC_VIEW = [...ATTIC, "steam_flow", "makeup_flow"];
// the layers step takes away the grille and the insulation, and shows the cable under the insulation
const LAYERS = [...ATTIC_VIEW.filter((p) => !["insulation", "grille"].includes(p)), "cable"];
const PROBLEMS = [...ATTIC_VIEW.filter((p) => !["duct", "strap", "duct_flow"].includes(p)), "loose_duct", "attic_flow", "frost", "mould"];

const STEPS = [
  {
    step: 0,
    tab: "Overview",
    title: "A bathroom fan and its duct",
    narration:
      "This is a bathroom on the top floor and the attic above it, drawn cut open like a builder's section drawing. The fan sits in the ceiling beside the shower. Its duct runs through the attic, over the insulation, to a hood on the outside wall. A real duct is often several metres long; here it is drawn much shorter.",
    narrationByVariant: {
      strong:
        "This is a bathroom on the top floor and the attic above it, drawn cut open like a builder's section drawing. This version has a stronger fan in the ceiling beside the shower. Its duct runs through the attic, over the insulation, to a hood on the outside wall. A real duct is often several metres long; here it is drawn much shorter.",
    },
    focus: null,
    reveal: ALL,
    camera: { preset: "hero", zoom: 0.5 },
    callouts: [
      { target: "housing", label: "Fan", place: "left" },
      { target: "hood", label: "Wall hood", place: "right" },
    ],
    tryOut: null,
  },
  {
    step: 1,
    tab: "Steam",
    title: "A hot shower fills the room with moist air",
    narration:
      "A hot shower puts water vapour into the air. In this model the bathroom holds 12 m³ of air, and just after the shower each cubic metre holds 21.8 g of vapour, as much as air at about 24 °C can hold. On the cooler mirror it turns back into tiny drops of fog. The fan pulls the moist air, shown in orange, to its grille. Here the steam counts as cleared once the air is back down to about 60 % humidity, even though some extra moisture is still there.",
    narrationByVariant: {
      strong:
        "A hot shower puts water vapour into the air. In this model the bathroom holds 12 m³ of air, and just after the shower each cubic metre holds 21.8 g of vapour, as much as air at about 24 °C can hold. On the cooler mirror it turns back into tiny drops of fog. The stronger fan pulls the moist air, shown in orange, to its grille. Here the steam counts as cleared once the air is back down to about 60 % humidity, even though some extra moisture is still there.",
    },
    focus: ["steam_flow", "fog", "grille"],
    accents: { steam_flow: "ember", fog: "cobalt", grille: "orange" },
    reveal: [...ALL, "fog"],
    camera: { preset: "steam", zoom: 0.56 },
    callouts: [
      { target: "fog", label: "Fogged mirror", place: "left" },
      { target: "grille", label: "Fan grille", place: "top" },
    ],
    tryOut: null,
  },
  {
    step: 2,
    tab: "Fan",
    title: "Inside the fan housing",
    narration:
      "Here the grille and the insulation round the fan are taken away. A steel housing is screwed to a roof truss and sealed to the ceiling's air barrier so air cannot leak round it, which in winter also stops warm, moist house air leaking into the attic. A motor spins a blower wheel, which flings air round a curved scroll and out through the round collar. A light flap in the collar, the backdraft damper, swings open while the fan runs and falls shut when it stops. Wiring the fan is a job for a licensed electrician.",
    narrationByVariant: {
      strong:
        "Here the grille and the insulation round the fan are taken away. A steel housing is screwed to a roof truss and sealed to the ceiling's air barrier so air cannot leak round it, which in winter also stops warm, moist house air leaking into the attic. In the stronger fan a motor spins a blower wheel, which flings air round a curved scroll and out through the round collar. A light flap in the collar, the backdraft damper, swings open while the fan runs and falls shut when it stops. Wiring the fan is a job for a licensed electrician.",
    },
    focus: ["housing", "blower", "damper", "seal", "cable", "duct_flow"],
    accents: { housing: "teal", blower: "orange", damper: "cobalt", seal: "ember", cable: "gold", duct_flow: "ember" },
    reveal: LAYERS,
    camera: { preset: "fan", zoom: 1.1 },
    callouts: [
      { target: "blower", label: "Blower wheel and motor", place: "left" },
      { target: "damper", label: "Backdraft damper", place: "bottom" },
    ],
    tryOut: null,
  },
  {
    step: 3,
    tab: "Duct",
    title: "The duct carries the air through the cold attic",
    narration:
      "The duct is a flexible tube, 100 mm across inside, wrapped in insulation and an outer jacket. In winter the attic is cold, and the insulation helps keep the moist air inside from cooling until water drips out of it. The duct is clamped onto the collar, rises above the attic insulation and hangs from a strap. Its long run slopes gently down toward the outside wall, so water that forms there runs outdoors.",
    narrationByVariant: {
      strong:
        "The stronger fan uses the same duct: a flexible tube, 100 mm across inside, wrapped in insulation and an outer jacket. In winter the attic is cold, and the insulation helps keep the moist air inside from cooling until water drips out of it. The duct is clamped onto the collar, rises above the attic insulation and hangs from a strap. Its long run slopes gently down toward the outside wall, so water that forms there runs outdoors.",
    },
    focus: ["duct", "duct_flow", "strap", "insulation"],
    accents: { duct: "teal", duct_flow: "ember", strap: "gold", insulation: "gold" },
    reveal: ATTIC_VIEW,
    camera: { preset: "duct", zoom: 0.95 },
    callouts: [
      { target: "duct", label: "Insulated duct", place: "top" },
      { target: "strap", label: "Hanger strap", place: "left" },
    ],
    tryOut: null,
  },
  {
    step: 4,
    tab: "Outside",
    title: "Out through the wall, in under the door",
    narration:
      "At the gable wall the duct is clamped onto the metal tail of a wall hood. The air pushes the hood's flap open and leaves downward, away from the wall. The duct must end outdoors like this, never into the attic, or behind a vented soffit where the moist air is drawn back in. Air that leaves the room has to be replaced, so make-up air from the hall, shown in violet-blue, comes in through the gap under the door.",
    narrationByVariant: {
      strong:
        "At the gable wall the duct is clamped onto the metal tail of a wall hood. The air from the stronger fan pushes the hood's flap open and leaves downward, away from the wall. The duct must end outdoors like this, never into the attic, or behind a vented soffit where the moist air is drawn back in. Air that leaves the room has to be replaced, so make-up air from the hall, shown in violet-blue, comes in through the gap under the door.",
    },
    focus: ["hood", "duct_flow", "door_gap", "makeup_flow"],
    accents: { hood: "teal", duct_flow: "ember", door_gap: "cobalt", makeup_flow: "cobalt" },
    reveal: ALL,
    camera: { preset: "outlet", zoom: 0.45 },
    callouts: [
      { target: "hood", label: "Wall hood", place: "right" },
      { target: "door_gap", label: "Gap under the door", place: "left" },
    ],
    tryOut: null,
  },
  {
    step: 5,
    tab: "Duct length",
    title: "A longer duct means less airflow",
    narration:
      "A longer duct pushes back harder, so the fan moves less air. In this model each elbow counts as about 3 m of straight duct and the hood about 2 m; real fittings vary. Here the duct and hood act like 12 m of straight duct, and the basic fan moves 21.0 L/s. That moves as much air as the room holds 6.3 times an hour and clears the steam in 13.1 min. Real bathroom fans are often required to move at least about 25 L/s, so this basic fan is on the weak side.",
    narrationByVariant: {
      strong:
        "A longer duct pushes back harder, so the fan moves less air. In this model each elbow counts as about 3 m of straight duct and the hood about 2 m; real fittings vary. Here the duct and hood act like 12 m of straight duct, and the stronger fan moves 26.8 L/s. That moves as much air as the room holds 8.0 times an hour and clears the steam in 10.2 min. Real bathroom fans are often required to move at least about 25 L/s.",
    },
    focus: ["duct", "blower", "duct_flow"],
    accents: { duct: "teal", blower: "orange", duct_flow: "ember" },
    reveal: ATTIC_VIEW,
    camera: { preset: "length", zoom: 0.95 },
    callouts: [
      { target: "duct", label: "Elbow and slope", place: "top" },
      { target: "blower", label: "Blower wheel", place: "left" },
    ],
    tryOut: null,
  },
  {
    step: 6,
    tab: "Problems",
    title: "What goes wrong",
    sim: { runMin: 2 },
    narration:
      "Here the duct has come off its collar, so the fan blows moist air into the cold attic. It freezes as frost under the roof and can later drip like rain. Even with the duct attached, a fan turned off too soon leaves steam behind: in this model, after 2 minutes 81 % of the steam is still in the air, and mould can grow. Attics are cramped and very hot or cold, and insulation irritates skin and lungs, so attic work belongs to a qualified contractor.",
    narrationByVariant: {
      strong:
        "Here the duct has come off its collar, so the fan blows moist air into the cold attic. It freezes as frost under the roof and can later drip like rain. Even with the duct attached, a fan turned off too soon leaves steam behind: in this model, after 2 minutes 76 % of the steam is still in the air, and mould can grow. Attics are cramped and very hot or cold, and insulation irritates skin and lungs, so attic work belongs to a qualified contractor.",
    },
    focus: ["loose_duct", "attic_flow", "frost", "mould"],
    accents: { loose_duct: "ember", attic_flow: "ember", frost: "cobalt", mould: "ember" },
    reveal: PROBLEMS,
    camera: { preset: "problems", zoom: 0.95 },
    callouts: [
      { target: "loose_duct", label: "Duct off its collar", place: "top" },
      { target: "mould", label: "Mould", place: "right" },
    ],
    tryOut: null,
  },
  {
    step: 7,
    tab: "Try it",
    title: "How long can the duct be?",
    narration:
      "Open Tune. Equivalent duct is the length of straight duct that the real duct, its elbows and its hood act like. Find the longest equivalent duct, in steps of 0.5 m, that still clears the steam within 12 minutes, a target chosen for this lesson. Watch the Steam clears in readout as you go.",
    narrationByVariant: {
      strong:
        "Open Tune. Equivalent duct is the length of straight duct that the real duct, its elbows and its hood act like. At 12 m the stronger fan already clears the steam in 10.2 min, so lengthen Equivalent duct until the steam no longer clears within 12 minutes, a target chosen for this lesson, and step back 0.5 m. Watch the Steam clears in readout.",
    },
    focus: ["duct", "duct_flow", "hood"],
    accents: { duct: "orange", duct_flow: "ember", hood: "teal" },
    reveal: ATTIC_VIEW,
    camera: { preset: "tryit", zoom: 0.95 },
    callouts: [
      { target: "duct", label: "Equivalent duct", place: "top" },
      { target: "hood", label: "Wall hood", place: "right" },
    ],
    tryOut: {
      prompt: "Find the longest Equivalent duct, in steps of 0.5 m, that still clears the steam within 12 minutes.",
      checkSrc: "(sim) => sim.clearMin <= 12 && sim.longestOk === true",
      successText: "In this model this is the longest equivalent duct that clears the steam within 12 minutes. With 0.5 m more, the airflow drops enough that clearing takes longer than 12 minutes. Real fans often need to move more than this.",
    },
  },
];

await buildLesson({
  here: HERE,
  id: "bath-fan",
  title: "Inside a Bathroom Fan",
  about: "Bathroom exhaust fan · section view",
  description: "An interactive 3D lesson on how a bathroom exhaust fan pulls moist air out of a bathroom, through an insulated duct across the attic and out of a wall hood, and why a long duct or a short run time leaves the steam behind.",
  home: { href: "../model.html#ventilation--exhaust", label: "Ventilation" },
  variants: [
    { name: "basic", label: "Basic fan", defaults: { ductM: 12, runMin: 20 } },
    { name: "strong", label: "Stronger fan", defaults: { ductM: 12, runMin: 20 } },
  ],
  controls: [
    { id: "ductM", label: "Equivalent duct", min: 3, max: 30, step: 0.5, unit: "m" },
    { id: "runMin", label: "Fan runs after shower", min: 1, max: 40, step: 1, unit: "min" },
  ],
  telemetry: [
    { id: "airflowLps", label: "Airflow", formatSrc: "(s) => `${Number(s.airflowLps).toFixed(1)} L/s · ${Number(s.ach).toFixed(1)} air changes an hour`" },
    { id: "clearMin", label: "Steam clears in", formatSrc: "(s) => `${Number(s.clearMin).toFixed(1)} min`" },
    { id: "leftPct", label: "Steam left when the fan stops", formatSrc: "(s) => `${s.leftPct} % · ${s.cleared ? `down to 60 %` : `still steamy`}`" },
  ],
  steps: STEPS,
});
