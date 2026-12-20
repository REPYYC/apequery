#!/usr/bin/env node
// Builds the "furnace-he" lesson page into hause/public/lessons/.
//
//   node build.mjs [--out <page.html>] [--no-voice]
//
import { dirname } from "node:path";
import { fileURLToPath } from "node:url";
import { buildLesson } from "../_shared/build-lesson.mjs";

const HERE = dirname(fileURLToPath(import.meta.url));

const ALL_PARTS = ["cabinet", "filter", "blower", "burners", "primary_hx", "secondary_hx", "inducer", "exhaust_vent", "air_intake", "condensate", "limit", "air_flow", "flue_flow"];

const STEPS = [
  {
    step: 0,
    tab: "Overview",
    title: "A flame on one side, house air on the other",
    narration:
      "A furnace moves heat from a gas flame into the air of the house without letting the two mix. Here the near side panel and the burner door are removed. House air travels up through the cabinet. The flame and its exhaust stay inside sealed tubes. One tube is drawn cut open so you can see inside.",
    focus: null,
    reveal: ALL_PARTS,
    camera: { preset: "hero", zoom: 1.0 },
    callouts: [
      { target: "burners", label: "Burners", place: "left" },
      { target: "blower", label: "Blower", place: "right" },
    ],
    tryOut: null,
  },
  {
    step: 1,
    tab: "House air",
    title: "The blower pushes house air up through the cabinet",
    narration:
      "Cool air returns from the rooms and passes through the filter first. The blower wheel pushes it up past both heat exchangers and out the top into the supply ducts. The readout at the top shows how warm it leaves.",
    focus: ["blower", "filter", "air_flow"],
    accents: { blower: "orange", filter: "teal", air_flow: "orange" },
    reveal: ALL_PARTS,
    camera: { preset: "air", zoom: 1.0 },
    callouts: [
      { target: "filter", label: "Filter", place: "right" },
      { target: "blower", label: "Blower wheel", place: "right" },
    ],
    tryOut: null,
  },
  {
    step: 2,
    tab: "Flame",
    title: "Gas burns inside sealed tubes",
    narration:
      "The gas valve feeds a row of burners. Each one fires a blue flame into its own steel tube, the primary heat exchanger. In this furnace the air for the flame comes from outdoors through its own pipe. House air flows around the outside of the hot tubes and picks up their heat.",
    focus: ["burners", "primary_hx", "air_intake"],
    accents: { burners: "ember", primary_hx: "orange", air_intake: "teal" },
    reveal: ALL_PARTS,
    camera: { preset: "burner", zoom: 1.04 },
    callouts: [
      { target: "burners", label: "Burners", place: "left" },
      { target: "primary_hx", label: "Primary heat exchanger", place: "top" },
    ],
    tryOut: null,
  },
  {
    step: 3,
    tab: "Second pass",
    title: "A second heat exchanger takes what is left",
    narration:
      "A mid-efficiency furnace would send the exhaust up a chimney at this point, still hot. A condensing furnace passes it through a second, finned heat exchanger first. There the exhaust cools below about 55 degrees Celsius, much of the water vapour in it turns to liquid, and that gives up more heat to the house air.",
    focus: ["secondary_hx", "flue_flow"],
    accents: { secondary_hx: "orange", flue_flow: "ember" },
    reveal: ALL_PARTS,
    camera: { preset: "secondary", zoom: 1.0 },
    callouts: [{ target: "secondary_hx", label: "Secondary heat exchanger", place: "right" }],
    tryOut: null,
  },
  {
    step: 4,
    tab: "Vent and drain",
    title: "Cool exhaust out a plastic pipe, water down a drain",
    narration:
      "A small fan, the inducer, pulls the exhaust through both heat exchangers and pushes it outdoors. By now the exhaust is cool enough for plastic pipe, so there is no chimney. The water that condensed drains through a trap to a floor drain. In this model, 96 percent of the heat in the gas ends up in the house.",
    focus: ["inducer", "exhaust_vent", "condensate"],
    accents: { inducer: "orange", exhaust_vent: "orange", condensate: "cobalt" },
    reveal: ALL_PARTS,
    camera: { preset: "vent", zoom: 1.0 },
    callouts: [
      { target: "exhaust_vent", label: "Plastic vent pipe", place: "left" },
      { target: "condensate", label: "Trap and drain", place: "left" },
    ],
    tryOut: null,
  },
  {
    step: 5,
    tab: "Try it",
    title: "Why a clogged filter shuts a furnace off",
    narration:
      "Less air through the cabinet means each bit of air picks up more heat, so it leaves hotter. A limit switch watches that temperature and shuts the burner off before anything overheats. A clogged filter is a common cause. Open Tune and lower the airflow to see it happen.",
    narrationByVariant: {
      low: "Less air through the cabinet means each bit of air picks up more heat, so it leaves hotter. A limit switch watches that temperature and shuts the burner off before anything overheats. A clogged filter is a common cause. On the low stage the burner makes less heat, so raise Burner in Tune as well as lowering the airflow.",
    },
    variant: "high",
    focus: ["limit", "filter", "air_flow"],
    accents: { limit: "orange", filter: "teal", air_flow: "orange" },
    reveal: ALL_PARTS,
    camera: { preset: "limit", zoom: 1.0 },
    callouts: [
      { target: "limit", label: "Limit switch", place: "top" },
      { target: "filter", label: "Filter", place: "right" },
    ],
    tryOut: {
      prompt: "Lower Airflow in Tune until the limit switch opens. If it does not open, raise Burner.",
      checkSrc: "(sim) => sim.limitOpen === true",
      successText: "In this model the air would leave at 75 degrees Celsius or more, so the limit switch has shut the burner off.",
    },
  },
];

await buildLesson({
  here: HERE,
  id: "furnace-he",
  title: "How a Condensing Furnace Works",
  about: "High-efficiency gas furnace · side cutaway",
  description: "An interactive 3D lesson on how a high-efficiency condensing gas furnace heats a house, step by step.",
  home: { href: "../model.html#heating--furnace-he", label: "Heating" },
  variants: [
    { name: "high", label: "High stage", defaults: { firingPct: 100, airflowPct: 100 } },
    { name: "low", label: "Low stage", defaults: { firingPct: 65, airflowPct: 70 } },
  ],
  controls: [
    { id: "airflowPct", label: "Airflow", min: 40, max: 100, step: 1, unit: "%" },
    { id: "firingPct", label: "Burner", min: 40, max: 100, step: 1, unit: "%" },
  ],
  telemetry: [
    { id: "heatKW", label: "Heat to the house", formatSrc: "(s) => `${s.heatKW} kW`" },
    { id: "supplyTempC", label: "Air leaves at", formatSrc: "(s) => s.limitOpen ? `would be ${s.supplyTempC} °C · limit open` : `${s.supplyTempC} °C`" },
    { id: "condensateLph", label: "Condensate", formatSrc: "(s) => `${s.condensateLph} L/h`" },
  ],
  steps: STEPS,
});
