// The home checks: every one must point at something in its drawing, say what to do, and reach the other pages.
import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { CHECKS } from "../src/model/catalog/checks.js";
import { SYSTEMS } from "../src/model/catalog/index.js";

// what can be pointed at in the first view of a system: finished things, parts and labels
function names(s) {
  const out = new Set(), v = s.variants[0], id = (x) => x;
  v.build(new Proxy({}, { get: (_, k) => (...a) => { if (k === "label" || k === "part") out.add(a[0]); if (k === "part") a[1](); } }));
  if (v.finish) v.finish.build(new Proxy({}, { get: () => (...a) => { const o = a[a.length - 1]; if (o && o.name) out.add(id(o.name)); } }));
  return out;
}
const all = Object.entries(CHECKS);
describe("home checks", () => {
  it("cover rooms, machines and services, and point at real things", () => {
    for (const [id, c] of all) { if (c.off) { assert.ok(c.name, id); continue; } const s = SYSTEMS.find((x) => x.id === id); assert.ok(s, `no system ${id}`); const n = names(s); for (const x of c.items) assert.ok(n.has(x.at), `${id}/${x.id}: nothing called "${x.at}" in the drawing`); }
  });
  it("say how to look, what is fine, what is not and who fixes it", () => {
    for (const [id, c] of all) {
      assert.ok(c.min > 0 && c.lead, id); assert.equal(new Set(c.items.map((x) => x.id)).size, c.items.length, id);
      for (const x of c.items) { for (const k of ["id", "t", "how", "good", "bad", "fix"]) assert.ok(x[k] && x[k].length > 2, `${id}/${x.id} has no ${k}`); assert.ok(["you", "pro", "now"].includes(x.who), `${id}/${x.id}`); assert.doesNotMatch([x.t, x.how, x.good, x.bad, x.fix].join(" "), /—|!|\$/, `${id}/${x.id}`); }
    }
  });
  it("are written out for the other pages, with links that open", () => {
    const d = JSON.parse(readFileSync(new URL("../public/data/checks.json", import.meta.url), "utf8"));
    assert.equal(d.checks.length, all.length); assert.ok(d.checks.some((c) => c.items.some((x) => x.buy)));
    for (const p of d.problems) { const [a, b] = p.id.split("--"), s = SYSTEMS.find((x) => x.id === a), v = b ? s.variants.find((x) => x.id === b) : s.variants[0]; assert.equal(v.machine.faults.length, p.faults.length, p.id); }
    for (const p of ["own", "buying", "building", "wrong"]) assert.match(readFileSync(new URL(`../public/${p}.html`, import.meta.url), "utf8"), /data-house-check="[a-z]+"[\s\S]*house-check\.js/, p);
  });
});
