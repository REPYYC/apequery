#!/usr/bin/env node
// Builds the "electrical-panel" lesson page into hause/public/lessons/.
//
//   node build.mjs [--out <page.html>] [--no-voice]
//
import { dirname } from "node:path";
import { fileURLToPath } from "node:url";
import { buildLesson } from "../_shared/build-lesson.mjs";

const HERE = dirname(fileURLToPath(import.meta.url));

// The panel on its backboard, with the wiring inside and short cut stubs of the cables above it.
const PANEL_PARTS = ["backboard", "panel_box", "main_breaker", "bus_bars", "neutral_bar", "ground_bar", "afci_breaker", "breakers", "branch_wires", "panel_wiring"];
const CLOSE_PARTS = [...PANEL_PARTS, "stubs"];
// The whole section. The stubs stand in for the cables only in the close-ups, so they are never shown here.
const HOUSE_PARTS = ["soil", "foundation", "floor_frame", "wall_frame", "service_conduit", "meter", "service_entry", "grounding", "branch_cable", "other_cables", "outlet", "heater", "current_flow", "service_flow"];
const ALL_PARTS = [...PANEL_PARTS, ...HOUSE_PARTS, "cover"];
const OPEN_PARTS = [...PANEL_PARTS, ...HOUSE_PARTS];

const STEPS = [
  {
    step: 0,
    tab: "Overview",
    title: "Power from the street to every outlet",
    narration:
      "This is one corner of a house, drawn cut open like a builder's section drawing. Here power comes from the street in a buried pipe, passes through the meter, and goes into the electrical panel in the basement. The panel splits it into circuits. Each circuit has a breaker that shuts it off if it carries too much. Heights and distances are squeezed, and the panel is drawn a little larger than real. Its cover is on, as it always should be.",
    narrationByVariant: {
      older:
        "This is one corner of an older house, drawn cut open like a builder's section drawing. Here power comes from the street in a buried pipe, passes through the meter, and goes into the electrical panel in the basement. The panel splits it into circuits. Each circuit has a breaker that shuts it off if it carries too much. Heights and distances are squeezed, and the panel is drawn a little larger than real. Its cover is on, as it always should be.",
    },
    focus: null,
    reveal: ALL_PARTS,
    camera: { preset: "hero", zoom: 0.6 },
    callouts: [
      { target: "meter", label: "Meter", place: "left" },
      { target: "cover", label: "Electrical panel", place: "right" },
    ],
    tryOut: null,
  },
  {
    step: 1,
    tab: "Service",
    title: "Two hot wires and a neutral come in",
    narration:
      "The utility's cable often runs in a buried conduit, a protective pipe, as drawn here, and rises up the outside wall into the meter base. The meter counts the energy the house uses. A second conduit carries the wires through a sealed fitting in the wall to the panel. Two hot wires come in. Each is 120 V from the neutral wire and 240 V from the other hot wire. This house has a 200 A service. In this model the house is using 9.2 kW, with a 1200 W heater on, about 38.3 A on each hot wire, which is 19.2 % of the service.",
    narrationByVariant: {
      older:
        "The utility's cable often runs in a buried conduit, a protective pipe, as drawn here, and rises up the outside wall into the meter base. Some older houses get their wires from a pole overhead instead. A second conduit carries the wires through a sealed fitting in the wall to the panel. Two hot wires come in. Each is 120 V from the neutral wire and 240 V from the other hot wire. This older house has a 100 A service. In this model the same 9.2 kW, with the heater on, about 38.3 A on each hot wire, is 38.3 % of the service.",
    },
    focus: ["service_conduit", "meter", "service_entry", "service_flow"],
    accents: { service_conduit: "orange", meter: "orange", service_entry: "orange", service_flow: "gold" },
    reveal: ALL_PARTS,
    camera: { preset: "service", zoom: 0.6 },
    callouts: [
      { target: "meter", label: "Meter", place: "left" },
      { target: "service_entry", label: "Service conduit", place: "right" },
    ],
    tryOut: null,
  },
  {
    step: 2,
    tab: "Layers",
    title: "Inside the panel, behind the cover",
    narration:
      "Here the inner cover, called the dead front, is drawn lifted away. Only a licensed electrician ever opens it. The hot wires land on top of the 200 A main breaker, which can shut off the whole house. Below it two metal bus bars, one for each hot wire, run down the middle. Their tabs alternate from row to row, so a one-row breaker gets 120 V and a two-row breaker gets 240 V. Most white neutral wires land on the neutral bar and bare ground wires on the ground bar. The two bars are joined only here, in the main panel, and a bare copper wire runs from them to the grounding electrode, often rods driven in the soil.",
    narrationByVariant: {
      older:
        "Here the inner cover, called the dead front, is drawn lifted away. Only a licensed electrician ever opens it. The hot wires land on top of the 100 A main breaker, which can shut off the whole house. Below it two metal bus bars, one for each hot wire, run down the middle. Their tabs alternate from row to row, so a one-row breaker gets 120 V and a two-row breaker gets 240 V. Most white neutral wires land on the neutral bar and bare ground wires on the ground bar. The two bars are joined only here, in the main panel, and a bare copper wire runs from them to the grounding electrode, often rods driven in the soil.",
    },
    focus: ["main_breaker", "bus_bars", "neutral_bar", "ground_bar"],
    accents: { main_breaker: "orange", bus_bars: "gold", neutral_bar: "cobalt", ground_bar: "teal" },
    reveal: CLOSE_PARTS,
    camera: { preset: "panel", zoom: 1.1 },
    callouts: [
      { target: "main_breaker", label: "Main breaker", place: "right" },
      { target: "bus_bars", label: "Bus bars", place: "right" },
    ],
    tryOut: null,
  },
  {
    step: 3,
    tab: "Circuit",
    title: "One circuit goes out and comes back",
    narration:
      "Follow one circuit. Current leaves the 15 A breaker on the black hot wire, shown yellow, and runs up through the floor to the outlet. It flows through the heater and comes back on the white neutral wire, shown blue, to the panel. The bare ground wire carries no current unless something goes wrong. Real house current goes back and forth 60 times a second, so the colours show the path only. In this model the 1200 W heater draws 10 A, and each metre of cable gives off 1.7 W of heat.",
    narrationByVariant: {
      older:
        "One circuit works the same way in an older house. Current leaves the 15 A breaker on the black hot wire, shown yellow, and runs up through the floor to the outlet. It flows through the heater and comes back on the white neutral wire, shown blue, to the panel. The bare ground wire carries no current unless something goes wrong. Real house current goes back and forth 60 times a second, so the colours show the path only. In this model the 1200 W heater draws 10 A, and each metre of cable gives off 1.7 W of heat.",
    },
    focus: ["afci_breaker", "branch_wires", "branch_cable", "outlet", "heater", "current_flow"],
    accents: { afci_breaker: "orange", branch_wires: "orange", branch_cable: "orange", outlet: "orange", heater: "orange", current_flow: "gold" },
    reveal: OPEN_PARTS,
    camera: { preset: "circuit", zoom: 0.53 },
    callouts: [
      { target: "afci_breaker", label: "15 A breaker", place: "right" },
      { target: "outlet", label: "Outlet", place: "left" },
    ],
    tryOut: null,
  },
  {
    step: 4,
    tab: "Overload",
    title: "Too much on one circuit",
    narration:
      "Now the load is 3000 W, as if two common 1500 W heaters shared the circuit. In this model that draws 25 A, well over the 15 A rating, and the cable gives off 10.4 W per metre, about six times as much as at 10 A. The wire and its plastic coating heat up. The breaker has a thermal trip, a metal strip that bends as it warms. It opens the circuit after a delay that gets shorter as the overload grows. On this model's illustrative curve, that is about 56 s.",
    narrationByVariant: {
      older:
        "Now the load is 3000 W, as if two common 1500 W heaters shared the circuit. In this model that draws 25 A, well over the 15 A rating, and the cable gives off 10.4 W per metre, about six times as much as at 10 A. The wire and its plastic coating heat up. The breaker has a thermal trip, a metal strip that bends as it warms. It opens the circuit after a delay that gets shorter as the overload grows. On this model's illustrative curve, that is about 56 s. Older panels with fuses do the same job by melting a link.",
    },
    sim: { loadW: 3000 },
    focus: ["afci_breaker", "branch_cable", "heater", "current_flow"],
    accents: { afci_breaker: "ember", branch_cable: "ember", heater: "orange", current_flow: "gold" },
    reveal: OPEN_PARTS,
    camera: { preset: "circuit", zoom: 0.53 },
    callouts: [
      { target: "branch_cable", label: "Warm cable", place: "left" },
      { target: "afci_breaker", label: "Thermal trip", place: "right" },
    ],
    tryOut: null,
  },
  {
    step: 5,
    tab: "Faults",
    title: "Faults that trip a breaker at once",
    narration:
      "In a short circuit a hot wire touches a neutral or ground wire, and hundreds of amps flow. A magnet in the breaker trips it at once. An arc fault is a spark across a damaged cord or loose connection, like the one drawn here. It may draw little current but can start a fire. This AFCI breaker watches for the pattern of arcing and shuts the circuit off. Near water, a GFCI outlet compares the current going out with the current coming back. It senses a leak of about 5 mA, perhaps through a person, and trips fast, in a fraction of a second, at the higher currents of a shock.",
    narrationByVariant: {
      older:
        "In a short circuit a hot wire touches a neutral or ground wire, and hundreds of amps flow. A magnet in the breaker trips it at once. An arc fault is a spark across a damaged cord or loose connection, like the one drawn here. It may draw little current but can start a fire. An AFCI breaker watches for the pattern of arcing and shuts the circuit off. Older houses like this one often have plain breakers without it, as drawn here. Near water, a GFCI outlet compares the current going out with the current coming back. It senses a leak of about 5 mA, perhaps through a person, and trips fast, in a fraction of a second, at the higher currents of a shock.",
    },
    focus: ["fault", "afci_breaker", "current_flow", "heater"],
    accents: { fault: "ember", afci_breaker: "orange", current_flow: "gold", heater: "orange" },
    reveal: [...OPEN_PARTS, "fault"],
    camera: { preset: "circuit", zoom: 0.53 },
    callouts: [
      { target: "fault", label: "Arc", place: "left" },
      { target: "afci_breaker", label: "15 A breaker", place: "right" },
    ],
    tryOut: null,
  },
  {
    step: 6,
    tab: "Problems",
    title: "Warning signs at the panel",
    narration:
      "Some signs mean it is time to call a licensed electrician. A breaker that trips again and again, feels warm or buzzes. Scorch marks or a burnt smell. Two wires squeezed under a screw made for one, as drawn here, which can work loose and overheat. Older houses may have aluminum branch wiring, which needs special connectors. Big new loads matter too: a 7.7 kW car charger uses about 16 % of a 200 A service. Never take the cover off yourself. The wires on top of the main breaker stay live even when it is off.",
    narrationByVariant: {
      older:
        "Some signs mean it is time to call a licensed electrician. A breaker that trips again and again, feels warm or buzzes. Scorch marks or a burnt smell. Two wires squeezed under a screw made for one, as drawn here, which can work loose and overheat. Older houses may have aluminum branch wiring, which needs special connectors. Big new loads matter too: a 7.7 kW car charger uses about 32 % of this 100 A service, so the service may need an upgrade first. Never take the cover off yourself. The wires on top of the main breaker stay live even when it is off.",
    },
    focus: ["wear", "main_breaker", "breakers"],
    accents: { wear: "ember", main_breaker: "ember", breakers: "orange" },
    reveal: [...CLOSE_PARTS, "wear"],
    camera: { preset: "problems", zoom: 1.1 },
    callouts: [
      { target: "wear", label: "Two wires, one screw", place: "left" },
      { target: "main_breaker", label: "Live even when off", place: "right" },
    ],
    tryOut: null,
  },
  {
    step: 7,
    tab: "Try it",
    title: "Find the most this circuit can carry for hours",
    narration:
      "A breaker can carry its full rating for a while, but a load that runs for hours should use no more than 80 % of it. The load starts at 3000 W, far too much. Lower it until the circuit can carry it for hours. A common 1500 W portable heater draws about 12.5 A. The readouts show the current, how the breaker responds and how warm the cable runs.",
    narrationByVariant: {
      older:
        "A breaker can carry its full rating for a while, but a load that runs for hours should use no more than 80 % of it. This circuit is the same in the older house. The load starts at 3000 W, far too much. Lower it until the circuit can carry it for hours. A common 1500 W portable heater draws about 12.5 A. The readouts show the current, how the breaker responds and how warm the cable runs.",
    },
    sim: { loadW: 3000 },
    focus: ["afci_breaker", "branch_cable", "heater", "current_flow"],
    accents: { afci_breaker: "orange", branch_cable: "orange", heater: "orange", current_flow: "gold" },
    reveal: OPEN_PARTS,
    camera: { preset: "tryit", zoom: 0.53 },
    callouts: [
      { target: "afci_breaker", label: "15 A breaker", place: "right" },
      { target: "heater", label: "Load", place: "right" },
    ],
    tryOut: {
      prompt: "Set Plugged-in load to the most this 15 A circuit can carry for hours: 80 % of the breaker's rating.",
      checkSrc: "(sim) => sim.loadW >= 1400 && sim.loadW <= 1440",
      successText: "In this model 1440 W draws 12 A, 80 % of the 15 A breaker, and the cable gives off 2.4 W per metre.",
    },
  },
];

await buildLesson({
  here: HERE,
  id: "electrical-panel",
  title: "Inside an Electrical Panel",
  about: "Electrical service and panel · section view",
  description: "An interactive 3D lesson on how power reaches a house, how the panel splits it into circuits and how breakers protect the wiring.",
  home: { href: "../model.html#electrical--grid", label: "Electrical" },
  variants: [
    { name: "newer", label: "200 A service", defaults: { loadW: 1200, houseKW: 8 } },
    { name: "older", label: "100 A service", defaults: { loadW: 1200, houseKW: 8 } },
  ],
  controls: [
    { id: "loadW", label: "Plugged-in load", min: 0, max: 3000, step: 60, unit: " W" },
    { id: "houseKW", label: "Rest of the house", min: 0, max: 20, step: 0.5, unit: " kW" },
  ],
  telemetry: [
    { id: "amps", label: "Circuit", formatSrc: "(s) => `${s.amps} A · ${s.breakerText}`" },
    { id: "cableWpm", label: "Cable heat", formatSrc: "(s) => `${s.cableWpm} W/m`" },
    { id: "servicePct", label: "Service", formatSrc: "(s) => `${s.servicePct} % of ${s.ratingA} A`" },
  ],
  steps: STEPS,
});
