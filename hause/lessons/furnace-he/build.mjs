#!/usr/bin/env node
// Standalone HTML Studio builder for "furnace-he" (3D Physical CAD Studio).
//
//   node build.mjs [--out <page.html>] [--mode interactive|studio]
//
import { createRequire } from "node:module";
import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { studioPage } from "../../skills/visualize/src/studio/director.mjs";
import { buildMode } from "../../skills/visualize/scripts/lib/presentation.mjs";

const HERE = dirname(fileURLToPath(import.meta.url));
const manifest = new URL("../../skills/visualize/package.json", import.meta.url);
const REPO_ROOT = dirname(fileURLToPath(manifest));
const { buildSync } = createRequire(manifest)("esbuild");

const outArg = process.argv.indexOf("--out");
const out = outArg > 0 ? resolve(process.argv[outArg + 1]) : join(HERE, "dist", "furnace-he.html");

// Automatically embed offline Kokoro narration when voice.json exists beside build.mjs
const voicePath = join(HERE, "voice.json");
const evidence = JSON.parse(readFileSync(join(HERE, "evidence.json"), "utf8"));
const VOICE = !process.argv.includes("--no-voice") && existsSync(voicePath) ? JSON.parse(readFileSync(voicePath, "utf8")) : null;

const modelSrc = readFileSync(join(HERE, "model.mjs"), "utf8");

const bundleRes = buildSync({
  entryPoints: [join(HERE, "scene.mjs")],
  bundle: true,
  write: false,
  format: "iife",
  platform: "browser",
  target: ["es2022"],
  minify: true,
  nodePaths: [join(REPO_ROOT, "node_modules")],
});
const engineBundle = bundleRes.outputFiles[0].text;

const ALL_PARTS = ["cabinet", "filter", "blower", "burners", "primary_hx", "secondary_hx", "inducer", "exhaust_vent", "air_intake", "condensate", "limit", "air_flow", "flue_flow"];

const STEPS = [
  {
    step: 0,
    tab: "Overview",
    title: "A flame on one side, house air on the other",
    narration:
      "A furnace moves heat from a gas flame into the air of the house without letting the two mix. Here the near side panel and the burner door are removed. House air travels up through the cabinet. The flame and its exhaust stay inside sealed tubes.",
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
    accents: { blower: "orange", filter: "teal", air_flow: "cobalt" },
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
      "The gas valve feeds a row of burners. Each one fires a blue flame into its own steel tube, the primary heat exchanger. The air for the flame comes from outdoors through its own pipe. House air flows around the outside of the hot tubes and picks up their heat.",
    focus: ["burners", "primary_hx", "air_intake"],
    accents: { burners: "ember", primary_hx: "ember", air_intake: "cobalt" },
    reveal: ALL_PARTS,
    camera: { preset: "burner", zoom: 1.9 },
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
    accents: { secondary_hx: "teal", flue_flow: "ember" },
    reveal: ALL_PARTS,
    camera: { preset: "secondary", zoom: 1.9 },
    callouts: [{ target: "secondary_hx", label: "Secondary heat exchanger", place: "bottom" }],
    tryOut: null,
  },
  {
    step: 4,
    tab: "Vent and drain",
    title: "Cool exhaust out a plastic pipe, water down a drain",
    narration:
      "A small fan, the inducer, pulls the exhaust through both heat exchangers and pushes it outdoors. By now the exhaust is cool enough for plastic pipe, so there is no chimney. The water that condensed drains through a trap to a floor drain. In this model, 96 percent of the heat in the gas ends up in the house.",
    focus: ["inducer", "exhaust_vent", "condensate"],
    accents: { inducer: "orange", exhaust_vent: "gold", condensate: "teal" },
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
    accents: { limit: "ember", filter: "teal", air_flow: "orange" },
    reveal: ALL_PARTS,
    camera: { preset: "limit", zoom: 1.0 },
    callouts: [
      { target: "limit", label: "Limit switch", place: "top" },
      { target: "filter", label: "Filter", place: "right" },
    ],
    tryOut: {
      prompt: "Lower Airflow in Tune until the limit switch opens. If it does not open, raise Burner.",
      checkSrc: "(sim) => sim.limitOpen === true",
      successText: "The air would leave at 75 degrees Celsius or more, so the limit switch has shut the burner off.",
    },
  },
];

const html = studioPage({
  title: (evidence.draft === true ? "Draft · " : "") + "How a Condensing Furnace Works",
  about: "High-efficiency gas furnace · side cutaway",
  hint: "Drag to orbit · Scroll to zoom",
  sceneId: "furnace-he",
  engine: "A",
  mode: buildMode(process.argv, "studio"),
  themeDefault: "light",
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
  evidence: evidence.draft === true ? null : evidence,
  steps: STEPS,
  voice: VOICE,
  modelSrc,
  engineBundle,
});

mkdirSync(dirname(out), { recursive: true });
writeFileSync(out, html);
console.log(`Built ${out} (${(Buffer.byteLength(html) / 1024).toFixed(1)} KB)`);
