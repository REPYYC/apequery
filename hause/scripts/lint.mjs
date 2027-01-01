import { readdirSync, statSync } from "node:fs";
import { join } from "node:path";
import { spawnSync } from "node:child_process";

const roots = ["src", "public/assets/inspection.js", "public/assets/inspection-routing.mjs", "scripts", "tests", "public/assets/search-engine.js", "public/assets/search-page.js", "public/assets/site-chrome.js", "public/assets/learn-flow.js"];
const files = [];
function walk(p) {
  const st = statSync(p);
  if (st.isDirectory()) readdirSync(p).forEach((n) => walk(join(p, n)));
  else if (/\.(m?js)$/.test(p)) files.push(p);
}
roots.forEach(walk);
let failed = 0;
for (const file of files) {
  const r = spawnSync(process.execPath, ["--check", file], { encoding: "utf8" });
  if (r.status !== 0) {
    failed++;
    process.stderr.write(r.stderr || r.stdout || file + " failed\n");
  }
}
if (failed) {
  console.error(failed + " file(s) failed syntax check");
  process.exit(1);
}
console.log("syntax check passed for", files.length, "files");
