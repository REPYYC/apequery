// Writes the search catalogue and the browser copy of the search engine from their sources in src/search.
import { writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { build } from "esbuild";
import { SEARCH_INDEX } from "../src/search/index.mjs";

const at = (p) => fileURLToPath(new URL(p, import.meta.url));
writeFileSync(at("../public/data/search-index.json"), JSON.stringify(SEARCH_INDEX, null, 1) + "\n");
console.log("wrote public/data/search-index.json", SEARCH_INDEX.length, "items");

await build({
  entryPoints: [at("../src/search/engine.mjs")], outfile: at("../public/assets/search-engine.js"),
  bundle: true, format: "iife", globalName: "HAUSE_SEARCH", target: "es2019", minify: true, legalComments: "none",
  banner: { js: "/* Built from src/search/engine.mjs by scripts/write-search-index.mjs. Do not edit by hand. */" }
});
console.log("wrote public/assets/search-engine.js");

// the home checks and the appliance problems, for the owner's, buyer's, builder's and "something is wrong" pages
const model = await build({ stdin: { contents: 'export { CHECKS } from "./src/model/catalog/checks.js"; export { SYSTEMS } from "./src/model/catalog/index.js";', resolveDir: at("..") }, bundle: true, format: "esm", write: false, logLevel: "error" });
const { CHECKS, SYSTEMS } = await import("data:text/javascript;base64," + Buffer.from(model.outputFiles[0].contents).toString("base64"));
const checks = Object.entries(CHECKS).map(([id, c]) => { const s = SYSTEMS.find((x) => x.id === id); return { id, name: c.name || s.name, group: s ? s.group || "Overview" : "Building", off: !!c.off, min: c.min, lead: c.lead, items: c.items.map(({ at: spot, ...x }) => ({ ...x, in3d: !!spot })) }; });
const problems = SYSTEMS.flatMap((s) => s.variants.filter((v) => v.machine).map((v) => ({ id: s.variants[0] === v ? s.id : `${s.id}--${v.id}`, name: s.name + (s.variants.length > 1 ? ", " + v.name.toLowerCase() : ""), faults: v.machine.faults.map((f) => ({ t: f.t, now: !!f.now })) })));
writeFileSync(at("../public/data/checks.json"), JSON.stringify({ checks, problems }) + "\n");
console.log("wrote public/data/checks.json", checks.reduce((n, c) => n + c.items.length, 0), "checks,", problems.reduce((n, c) => n + c.faults.length, 0), "problems");
