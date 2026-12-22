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
