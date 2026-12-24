// The search catalogue and the pages that link into the model must never point at something that is not there.
import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { search } from "../src/search/engine.mjs";
import { SEARCH_INDEX } from "../src/search/index.mjs";
import { LESSONS } from "../src/model/lessons.js";
import { SYSTEMS, HAZARDS } from "../src/model/catalog/index.js";
import { GUIDES } from "../src/model/catalog/guides.js";
import { CHECKS } from "../src/model/catalog/checks.js";

const pub = (p) => fileURLToPath(new URL("../public/" + p, import.meta.url));
const PAGES = ["index.html", "search.html", "wrong.html", "buying.html", "building.html", "own.html", "learn.html", "learn/basement-water.html"];

function modelTarget(hash) {
  if (!hash) return true;
  if (hash === "tour") return true;
  if (hash.startsWith("guide-")) return GUIDES.some((g) => g.id === hash.slice(6));
  if (hash.startsWith("hazard-")) return HAZARDS.some((h) => h.id === hash.slice(7));
  if (hash.startsWith("lesson-")) return LESSONS.some((l) => l.id === hash.slice(7));
  // #furnace~f0 opens a problem, #furnace~filter a home check
  if (hash.includes("~")) { const [v, k] = hash.split("~"), [a, b] = v.split("--"), s = SYSTEMS.find((x) => x.id === a), w = s && (b ? s.variants.find((x) => x.id === b) : s.variants[0]); return /^f\d+$/.test(k) ? !!(w && w.machine && w.machine.faults[+k.slice(1)]) : !!(CHECKS[a] && CHECKS[a].items.some((x) => x.id === k)); }
  const [a, b] = hash.split("--"), s = SYSTEMS.find((x) => x.id === a);
  if (s) return !b || s.variants.some((v) => v.id === b);
  return new RegExp(`id="${hash}"`).test(readFileSync(pub("model.html"), "utf8"));
}
function resolves(href, from = "") {
  if (/^(https?:|mailto:|tel:)/.test(href) || href.startsWith("#")) return true;
  const dir = from.includes("/") ? from.slice(0, from.lastIndexOf("/") + 1) : "";
  let [path, hash = ""] = href.split("#");
  path = path.split("?")[0];
  let p = (dir + path).replace(/(^|\/)\.\//g, "$1");
  while (/[^/]+\/\.\.\//.test(p)) p = p.replace(/[^/]+\/\.\.\//, "");
  if (p === "" || p.endsWith("/")) p += "index.html";
  if (!existsSync(pub(p))) return false;
  return p === "model.html" ? modelTarget(hash) : true;
}

describe("search catalogue", () => {
  it("has unique ids", () => {
    const ids = SEARCH_INDEX.map((x) => x.id);
    assert.equal(new Set(ids).size, ids.length);
  });
  it("points every row at a real page, guide, hazard or view", () => {
    const bad = SEARCH_INDEX.filter((x) => !resolves(x.href) || (x.img && !existsSync(pub(x.img)))).map((x) => x.id + " -> " + x.href);
    assert.deepEqual(bad, []);
  });
  it("covers every lesson, guide and hazard", () => {
    const hrefs = new Set(SEARCH_INDEX.map((x) => x.href));
    for (const l of LESSONS) assert.ok(hrefs.has("lessons/" + l.id + ".html"), "lesson " + l.id);
    for (const g of GUIDES) assert.ok(hrefs.has("model.html#guide-" + g.id), "guide " + g.id);
    for (const h of HAZARDS) assert.ok(hrefs.has("model.html#hazard-" + h.id), "hazard " + h.id);
  });
  it("finds every lesson by its own name", () => {
    for (const l of LESSONS) {
      const top = search(l.name, SEARCH_INDEX).results.slice(0, 3).map((r) => r.href);
      assert.ok(top.includes("lessons/" + l.id + ".html"), `"${l.name}" gave ${top.join(", ")}`);
    }
  });
  it("answers everyday words for the newer lessons", () => {
    const want = { "air conditioner not cooling": "central-ac", "radon": "radon-fan", "septic tank": "septic", "window condensation": "window", "power outage generator": "generator", "solar panels": "solar-battery", "bathroom fan": "bath-fan", "heat pump": "heat-pump", "hot water runs out": "water-heater-tank", "toilet gurgles": "drain-vent" };
    for (const [q, id] of Object.entries(want)) {
      const hits = search(q, SEARCH_INDEX).results.slice(0, 6).map((r) => r.href);
      assert.ok(hits.includes("lessons/" + id + ".html"), `"${q}" gave ${hits.join(", ")}`);
    }
  });
  it("names no company in the safety steps", () => {
    const src = readFileSync(fileURLToPath(new URL("../src/search/engine.mjs", import.meta.url)), "utf8");
    assert.doesNotMatch(src, /\b1-8\d\d-\d{3}-\d{4}\b/);
  });
});

describe("page links", () => {
  for (const page of PAGES) {
    it(`${page} links only to things that exist`, () => {
      const html = readFileSync(pub(page), "utf8");
      const hrefs = [...html.matchAll(/<a\b[^>]*\bhref="([^"]+)"/g)].map((m) => m[1].replace(/&amp;/g, "&"));
      const bad = [...new Set(hrefs)].filter((h) => !resolves(h, page));
      assert.deepEqual(bad, []);
    });
  }
});
