import { writeFileSync } from "node:fs";
import { SEARCH_INDEX } from "../src/search/index.mjs";

writeFileSync(new URL("../public/data/search-index.json", import.meta.url), JSON.stringify(SEARCH_INDEX, null, 2) + "\n");
console.log("wrote public/data/search-index.json", SEARCH_INDEX.length, "items");
