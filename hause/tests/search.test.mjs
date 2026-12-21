import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { search, detectEmergency, REQUIRED_QUERIES } from "../src/search/engine.mjs";
import { SEARCH_INDEX } from "../src/search/index.mjs";

const SAFETY_FIRST = {
  "CO alarm going off": /carbon monoxide|co alarm/i,
  "carbon monoxide": /carbon monoxide/i,
  "My furnace smells like gas": /gas/i,
  "smell gas": /gas/i,
  "gas leak": /gas/i,
  "Smoke coming from outlet": /smoke|outlet|fire|breaker/i,
  "sparking outlet": /spark|outlet|fire|breaker|electrical/i,
  "burning smell outlet": /burning|outlet|breaker|fire/i,
  "New homeowner": /homeowner|moved|start/i,
  "first time homeowner": /homeowner|moved|start/i,
  "Where do I start?": /start|moved/i,
  "start here": /start|moved/i,
  "basement water": /basement|water|grading/i,
  "basement flooding": /basement|flood/i,
  "burst pipe": /burst|pipe|leak/i,
  "no heat in winter": /heat|furnace/i,
  "breaker keeps tripping": /breaker/i,
  "sump pump failed": /sump/i,
  "hail damage": /hail/i,
  "ice dam": /ice/i
};

describe("HAUSE safety search", () => {
  for (const q of REQUIRED_QUERIES) {
    it(`never returns zero results for "${q}"`, () => {
      const out = search(q, SEARCH_INDEX);
      assert.ok(out.results.length > 0, `zero results for ${q}`);
      const top = out.results[0];
      const blob = `${top.title} ${top.sub} ${top.text || ""}`;
      assert.match(blob, SAFETY_FIRST[q], `top hit for "${q}" was "${top.title}"`);
    });
  }

  it("flags immediate-danger queries for the safety banner", () => {
    for (const q of ["CO alarm going off", "carbon monoxide", "My furnace smells like gas", "smell gas", "gas leak", "Smoke coming from outlet", "sparking outlet", "burning smell outlet", "burst pipe", "basement flooding"]) {
      assert.ok(detectEmergency(q), `expected emergency triage for ${q}`);
      assert.ok(search(q, SEARCH_INDEX).emergency, `search() should carry emergency for ${q}`);
    }
  });

  it("does not treat a calm start-here query as an emergency", () => {
    assert.equal(detectEmergency("Where do I start?"), null);
    assert.equal(detectEmergency("New homeowner"), null);
  });

  it("falls back instead of returning an empty list for nonsense", () => {
    const out = search("xyzzy plugh 12345", SEARCH_INDEX);
    assert.ok(out.results.length > 0);
    assert.equal(out.fallback, true);
  });

  it("keeps urgent queries safety-first and free of unrelated hits", () => {
    const co = search("CO alarm going off", SEARCH_INDEX).results.slice(0, 3);
    assert.ok(co.every((r) => /carbon monoxide|co alarm/i.test(`${r.title} ${r.sub}`)));
    const breaker = search("breaker keeps tripping", SEARCH_INDEX).results;
    assert.match(breaker[0].title, /breaker/i);
    assert.ok(!breaker.slice(0, 3).some((r) => /sump/i.test(r.title)));
    const start = search("first time homeowner", SEARCH_INDEX).results.slice(0, 3);
    assert.ok(!start.some((r) => /co alarm|carbon monoxide/i.test(r.title)));
  });
});
