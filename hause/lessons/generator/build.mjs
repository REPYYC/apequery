#!/usr/bin/env node
// Builds the "generator" lesson page into hause/public/lessons/.
//
//   node build.mjs [--out <page.html>] [--no-voice]
//
import { dirname } from "node:path";
import { fileURLToPath } from "node:url";
import { buildLesson } from "../_shared/build-lesson.mjs";

const HERE = dirname(fileURLToPath(import.meta.url));

// Close-ups show only the slice of the drawing they are about, so nothing off screen sits under the page's panels.
const SETTING = ["yard", "wall_top", "rim", "house_wall", "window"];
const UNIT = ["enclosure", "louvres", "engine", "alternator", "muffler", "controller", "battery", "fuel_line"];
const COVERS = ["lid", "side_panel"];
const GAS = ["gas_meter", "gas_branch", "house_gas", "gas_flow"];
const INSIDE_FLOWS = ["gas_flow_in", "exhaust_flow_in", "gen_flow_in"];
const OUT_POWER = ["utility_meter", "utility_flow", "gen_conduit", "gen_flow"];
const BASEMENT = ["foundation", "wall_top", "rim", "framing", "house_gas_in", "house_gas_flow", "feeders", "transfer_switch", "interlock", "main_panel", "sub_panel", "house_power"];
const HOUSE = ["house", "house_far", "co_alarm"];
const ALL_OPEN = [...new Set(["ground", ...SETTING, ...UNIT, ...GAS, ...INSIDE_FLOWS, ...OUT_POWER, ...BASEMENT, ...HOUSE, "exhaust_flow"])];
const ALL_CLOSED = [...new Set([...ALL_OPEN.filter((p) => !INSIDE_FLOWS.includes(p)), ...COVERS])];
// the same zoom as each camera preset in scene.mjs (a step's zoom replaces the preset's)
const ZOOM = { hero: 0.57, ats: 0.66, gas: 0.95, inside: 1.0, power: 0.68, grid: 0.62, problems: 0.78, tryit: 0.57 };
const cam = (preset) => ({ preset, zoom: ZOOM[preset] });

const STEPS = [
  {
    step: 0,
    tab: "Overview",
    title: "A standby generator keeps the house running when the grid goes down",
    narration:
      "A standby generator sits on a pad in the side yard and runs on natural gas from the house gas meter. When the power grid goes down, it starts by itself, and an automatic transfer switch beside the main panel moves the house from the grid to the generator. This section cuts through the side yard, the outside wall and the basement. Heights and the distances between the parts are squeezed to fit. Here the grid is down. In this model the house uses 6 kW plus 3.5 kW for the air conditioner, 48 per cent of a 20 kW generator.",
    narrationByVariant: {
      essential:
        "A standby generator sits on a pad in the side yard and runs on natural gas from the house gas meter. When the power grid goes down, it starts by itself, and an automatic transfer switch moves part of the house from the grid to the generator. Here it feeds only a small essentials panel for the furnace fan, the fridge, the sump pump and some lights. This section cuts through the side yard, the outside wall and the basement. Heights and the distances between the parts are squeezed to fit. Here the grid is down. In this model the essentials use 2 kW plus 0.8 kW for the sump pump, 28 per cent of a 10 kW generator.",
    },
    focus: null,
    reveal: ALL_CLOSED,
    camera: cam("hero"),
    callouts: [
      { target: "enclosure", label: "Generator", place: "left" },
      { target: "transfer_switch", label: "Transfer switch", place: "bottom" },
    ],
    tryOut: null,
  },
  {
    step: 1,
    tab: "Grid down",
    title: "The transfer switch notices the grid is gone",
    narration:
      "Power from the grid comes up the service conduit into the utility meter and through the wall. In this whole house setup it goes into the top of the transfer switch, and the switch feeds the main panel. The switch, drawn with its cover off, keeps checking the voltage on its utility side. When that voltage drops away or stays too low for a few seconds, it signals the generator to start. Here the grid has just gone down. The engine is still off and the contact bar still sits on the utility contacts, so the house is dark. Only an electrician should open a transfer switch or a panel.",
    narrationByVariant: {
      essential:
        "Power from the grid comes up the service conduit into the utility meter, through the wall and into the main panel. In this essential circuits setup a breaker in the main panel feeds the utility side of the transfer switch, and the switch feeds the essentials panel. The switch, drawn with its cover off, keeps checking the voltage on its utility side. When that voltage drops away or stays too low for a few seconds, it signals the generator to start. Here the grid has just gone down. The engine is still off and the contact bar still sits on the utility contacts, so the essentials are dark. Only an electrician should open a transfer switch or a panel.",
    },
    sim: { phase: 0 },
    focus: ["transfer_switch", "interlock", "utility_meter", "feeders", "main_panel", "sub_panel"],
    accents: { transfer_switch: "orange", interlock: "orange", utility_meter: "cobalt", feeders: "teal", main_panel: "gold", sub_panel: "gold" },
    reveal: ["yard", "ground", ...BASEMENT.filter((p) => !["house_power", "house_gas_in", "house_gas_flow"].includes(p)), "utility_meter", "house_wall", "window", "enclosure", "louvres", "muffler", ...COVERS, "gen_conduit"],
    camera: cam("ats"),
    callouts: [
      { target: "utility_meter", label: "Utility meter", place: "top" },
      { target: "transfer_switch", label: "Transfer switch", place: "bottom" },
    ],
    tryOut: null,
  },
  {
    step: 2,
    tab: "Gas start",
    title: "The engine starts on natural gas",
    narration:
      "The controller uses the 12 volt battery to crank the engine, the way a car starts. It opens a gas valve, and the engine fires and comes up to speed. Gas comes from the same meter as the house. The generator has its own branch line with a shutoff valve and then a sediment trap, a tee with a capped pipe below it that catches dirt and water before they reach the engine. A short flexible connector joins the pipe to the generator. The switch has not moved yet, so the engine runs with no load. In this model the 20 kW generator burns about 1.16 cubic metres of gas an hour while it runs with no load.",
    narrationByVariant: {
      essential:
        "The controller uses the 12 volt battery to crank the engine, the way a car starts. It opens a gas valve, and the engine fires and comes up to speed. Gas comes from the same meter as the house. The generator has its own branch line with a shutoff valve and then a sediment trap, a tee with a capped pipe below it that catches dirt and water before they reach the engine. A short flexible connector joins the pipe to the generator. The switch has not moved yet, so the engine runs with no load. In this model the 10 kW generator burns about 0.58 cubic metres of gas an hour while it runs with no load.",
    },
    sim: { phase: 1 },
    focus: ["gas_meter", "gas_branch", "house_gas", "gas_flow"],
    accents: { gas_meter: "gold", gas_branch: "orange", house_gas: "gold", gas_flow: "gold" },
    reveal: [...SETTING, ...UNIT, ...COVERS, ...GAS, "utility_meter", "gen_conduit", "gen_flow", "exhaust_flow"],
    camera: cam("gas"),
    callouts: [
      { target: "gas_meter", label: "Gas meter", place: "bottom" },
      { target: "gas_branch", label: "Shutoff valve", place: "top" },
    ],
    tryOut: null,
  },
  {
    step: 3,
    tab: "Inside",
    title: "Inside the enclosure, an engine turns an alternator",
    narration:
      "With the lid and the front panel drawn off, you can see the engine and the alternator bolted to it on the same shaft. The engine spins the alternator's rotor, a set of electromagnets, inside copper windings, and that makes electricity. The alternator is drawn partly cut open. The switch has not moved yet, so no power flows out of the generator. Air comes in through louvres in the end facing the house. It cools the engine and feeds the burning gas. The exhaust runs through a muffler and leaves through the tailpipe at the far end, pointing away from the house. The controller watches the engine and shows its status on a small display.",
    sim: { phase: 1 },
    focus: ["engine", "alternator", "controller", "battery", "muffler", "louvres", "fuel_line", ...INSIDE_FLOWS, "exhaust_flow"],
    accents: { engine: "orange", alternator: "teal", controller: "orange", battery: "orange", muffler: "ember", louvres: "teal", fuel_line: "gold", gas_flow_in: "gold", exhaust_flow_in: "ember", gen_flow_in: "teal", exhaust_flow: "ember" },
    reveal: [...SETTING, ...UNIT, ...INSIDE_FLOWS, "exhaust_flow", "gas_branch", "gas_flow", "gas_meter", "gen_conduit", "gen_flow"],
    camera: cam("inside"),
    callouts: [
      { target: "engine", label: "Engine", place: "bottom" },
      { target: "alternator", label: "Alternator", place: "bottom" },
    ],
    tryOut: null,
  },
  {
    step: 4,
    tab: "Switch over",
    title: "The transfer switch moves the house onto the generator",
    narration:
      "Once the engine is up to speed, the transfer switch moves. Its moving contacts, drawn here as one copper bar, slide off the utility contacts and onto the generator contacts. Moving as one piece, they can never touch both sets at once, so generator power cannot flow back out to the street lines and kill a line worker. Generator power comes from under the generator in a buried conduit, up beside the house and through a sealed fitting in the foundation wall to the switch, then on to the main panel. In this model the 20 kW generator now delivers 9.5 kW, 48 per cent of its rating, and burns about 4.28 cubic metres of gas an hour.",
    narrationByVariant: {
      essential:
        "Once the engine is up to speed, the transfer switch moves. Its moving contacts, drawn here as one copper bar, slide off the utility contacts and onto the generator contacts. Moving as one piece, they can never touch both sets at once, so generator power cannot flow back out to the street lines and kill a line worker. Generator power comes from under the generator in a buried conduit, up beside the house and through a sealed fitting in the foundation wall to the switch, then on to the essentials panel. The main panel stays off. In this model the 10 kW generator now delivers 2.8 kW, 28 per cent of its rating, and burns about 1.50 cubic metres of gas an hour.",
    },
    focus: ["transfer_switch", "interlock", "feeders", "house_power", "gen_conduit", "gen_flow", "main_panel", "sub_panel"],
    accents: { transfer_switch: "orange", interlock: "orange", feeders: "teal", house_power: "teal", gen_conduit: "teal", gen_flow: "teal", main_panel: "gold", sub_panel: "gold" },
    // the deep soil and the footing are left out, so the close-up stays clear of the caption
    reveal: ALL_OPEN.filter((p) => p !== "ground"),
    camera: cam("power"),
    callouts: [
      { target: "feeders", label: "Generator conduit", place: "left" },
      { target: "interlock", label: "Contact bar", place: "bottom" },
    ],
    tryOut: null,
  },
  {
    step: 5,
    tab: "Grid back",
    title: "When the grid comes back, the house switches back",
    narration:
      "When the switch sees steady grid voltage again for a set time, from several seconds to a few minutes depending on the maker, the contact bar slides back up to the utility contacts and the house runs on the grid. The generator then runs with no load for a minute or more to cool down before it stops. In this model it burns its idling gas while it cools, about 1.16 cubic metres an hour. The controller also runs the engine for a short test, often once a week, so a weak battery or another fault shows up before the next outage.",
    narrationByVariant: {
      essential:
        "When the switch sees steady grid voltage again for a set time, from several seconds to a few minutes depending on the maker, the contact bar slides back up to the utility contacts and the essentials run on the grid through the main panel. The generator then runs with no load for a minute or more to cool down before it stops. In this model the 10 kW unit burns its idling gas while it cools, about 0.58 cubic metres an hour. The controller also runs the engine for a short test, often once a week, so a weak battery or another fault shows up before the next outage.",
    },
    sim: { gridUp: 1 },
    focus: ["interlock", "transfer_switch", "controller", "utility_meter", "utility_flow", "house_power", "engine"],
    accents: { interlock: "orange", transfer_switch: "orange", controller: "orange", utility_meter: "cobalt", utility_flow: "cobalt", house_power: "cobalt", engine: "orange" },
    reveal: [...ALL_OPEN],
    camera: cam("grid"),
    callouts: [
      { target: "controller", label: "Controller", place: "top" },
      { target: "interlock", label: "Contact bar", place: "left" },
    ],
    tryOut: null,
  },
  {
    step: 6,
    tab: "Problems",
    title: "What can go wrong",
    narration:
      "A dead starting battery is a common reason a generator fails to start. Snow drifted against the enclosure, as drawn here, can block the louvres or the exhaust. In this winter scene the air conditioner is off. Low oil makes the controller stop the engine to protect it. A generator that is too small fails too. In summer, in this model a 10 kW generator would carry the 9.5 kW running load, but starting the air conditioner needs 16.5 kW for a moment and it gives only 15 kW, so the start fails. Exhaust holds carbon monoxide, a poison gas you cannot see or smell. The outlet must stay well away from windows, doors and air intakes, and the house needs working carbon monoxide alarms. Never run a portable generator in a garage or near a window, and never plug one into a house outlet.",
    narrationByVariant: {
      essential:
        "A dead starting battery is a common reason a generator fails to start. Snow drifted against the enclosure, as drawn here, can block the louvres or the exhaust. Low oil makes the controller stop the engine to protect it. In this model the 10 kW generator starts the sump pump with 10.6 kW to spare, but a big motor on a small generator can make the voltage sag so the start fails. Exhaust holds carbon monoxide, a poison gas you cannot see or smell. The outlet must stay well away from windows, doors and air intakes, and the house needs working carbon monoxide alarms. Never run a portable generator in a garage or near a window, and never plug one into a house outlet.",
    },
    sim: { winter: 1 },
    focus: ["snow", "louvres", "muffler", "exhaust_flow", "exhaust_flow_in", "battery", "co_alarm", "window"],
    accents: { snow: "cobalt", louvres: "teal", muffler: "ember", exhaust_flow: "ember", exhaust_flow_in: "ember", battery: "orange", co_alarm: "ember", window: "cobalt" },
    reveal: [...SETTING, ...UNIT, ...INSIDE_FLOWS, "exhaust_flow", "snow", "house", "floor_near", "co_alarm", "gas_meter", "gas_branch", "gas_flow", "gen_conduit", "gen_flow"],
    camera: cam("problems"),
    callouts: [
      { target: "snow", label: "Snow drift", place: "bottom" },
      { target: "co_alarm", label: "CO alarm", place: "top" },
    ],
    tryOut: null,
  },
  {
    step: 7,
    tab: "Try it",
    title: "Pick the smallest generator that still starts the air conditioner",
    narration:
      "A bigger generator burns more gas just to idle, but one that is too small cannot start the air conditioner. In this model a starting motor takes three times its running power for a moment, and the generator can give 1.5 times its rating for that moment. Real motors and generators differ. A real generator also gives less than its nameplate rating on natural gas and high above sea level, as in Calgary. Open Tune, keep House load at 6 kW, and find the smallest Generator size that carries the house and the running air conditioner and still starts the air conditioner.",
    narrationByVariant: {
      essential:
        "A bigger generator burns more gas just to idle, but one that is too small cannot start a big motor. A real generator also gives less than its nameplate rating on natural gas and high above sea level, as in Calgary. The air conditioner is not on the essentials panel, so this challenge needs the whole house setup. Switch to Whole house, then open Tune, keep House load at 6 kW, and find the smallest Generator size that carries the house and the running air conditioner and still starts the air conditioner.",
    },
    focus: ["enclosure", "alternator", "engine", "transfer_switch", "interlock", "house_power", "gen_flow", "gen_flow_in"],
    accents: { enclosure: "orange", alternator: "teal", engine: "orange", transfer_switch: "orange", interlock: "orange", house_power: "teal", gen_flow: "teal", gen_flow_in: "teal" },
    reveal: [...ALL_OPEN],
    camera: cam("tryit"),
    callouts: [
      { target: "alternator", label: "Alternator", place: "bottom" },
      { target: "transfer_switch", label: "Transfer switch", place: "bottom" },
    ],
    tryOut: {
      prompt: "Use the Whole house setup and keep House load at 6 kW. In Tune, pick the smallest Generator size that carries the house and the running air conditioner and still starts the air conditioner.",
      checkSrc: "(sim) => sim.acOnGenerator === true && sim.loadKW === 6 && sim.smallestFit === true",
      successText: "In this model, with the whole house setup at a 6 kW house load, this size carries the 9.5 kW running load and has the surge to start the air conditioner. One step smaller on the Generator size slider, the start needs more than the generator can give.",
    },
  },
];

await buildLesson({
  here: HERE,
  id: "generator",
  title: "How a Standby Generator Powers a House",
  about: "Gas standby generator and transfer switch",
  description: "An interactive 3D lesson on how a home standby generator starts on natural gas, how the automatic transfer switch moves the house onto it safely, and how to size one so it can start the air conditioner, step by step.",
  home: { href: "../model.html#electrical--generator", label: "Electrical" },
  variants: [
    { name: "whole", label: "Whole house", defaults: { loadKW: 6, genKW: 20 } },
    { name: "essential", label: "Essential circuits", defaults: { loadKW: 2, genKW: 10 } },
  ],
  controls: [
    { id: "loadKW", label: "House load", min: 0, max: 16, step: 0.5, unit: "kW" },
    { id: "genKW", label: "Generator size", min: 8, max: 26, step: 2, unit: "kW" },
  ],
  telemetry: [
    { id: "loadPct", label: "Generator", formatSrc: "(s) => s.gridUp ? `No load · grid on` : s.phase === 0 ? `Engine off` : s.phase === 1 ? `No load` : s.tripped ? `Over ${s.genKW} kW · breaker off` : `${s.loadPct} % of ${s.genKW} kW`" },
    { id: "gasM3h", label: "Gas", formatSrc: "(s) => `${s.gasM3h.toFixed(2)} m³/h`" },
    { id: "headroomKW", label: "Surge", formatSrc: "(s) => s.gridUp ? `On grid power` : s.phase < 2 ? `Switch not moved` : !s.motorOn ? `AC off · winter` : s.headroomKW >= 0 ? `${s.motorName} ${s.headroomKW.toFixed(1)} kW spare` : `${s.motorName} ${(-s.headroomKW).toFixed(1)} kW short`" },
  ],
  steps: STEPS,
});
