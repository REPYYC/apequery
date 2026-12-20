import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { GLAZING, SPEC, VARIANTS, simModel } from "./model.mjs";

// independent hand formulas, written out again here rather than imported
const surface = (u, out) => 21 - (u * (21 - out)) / 8;
const dew = (rh) => {
  const g = Math.log(rh / 100) + (17.62 * 21) / (243.12 + 21);
  return (243.12 * g) / (17.62 - g);
};
const r1 = (x) => Math.round(x * 10 + 1e-9) / 10;
const challenge = (sim) => sim.outdoorC === -25 && sim.atDryLimit === true;

describe("window simulation model", () => {
  it("is deterministic and finite", () => {
    for (const v of Object.keys(VARIANTS)) {
      const a = simModel({}, v), b = simModel({}, v);
      assert.deepEqual(a, b);
      for (const [k, x] of Object.entries(a)) if (typeof x === "number") assert.ok(Number.isFinite(x), k);
    }
  });

  it("checks the Magnus dew points quoted in the comments", () => {
    assert.equal(r1(dew(30)), 2.7);
    assert.equal(r1(dew(40)), 6.9);
    assert.equal(r1(dew(50)), 10.2);
  });

  it("matches a hand calculation at the double-pane preset", () => {
    // 46 K: edge 21 - 2.8 x 46 / 8 = 4.9; centre 21 - 1.6 x 46 / 8 = 11.8; loss 1.6 x 46 = 73.6
    const s = simModel({}, "double");
    assert.equal(s.outdoorC, -25);
    assert.equal(s.humidityPct, 40);
    assert.equal(s.edgeC, 4.9);
    assert.equal(s.centreC, 11.8);
    assert.equal(s.dewPointC, 6.9);
    assert.equal(s.heatLossW, 73.6);
    assert.equal(s.edgeWet, true); // 4.9 <= 6.9
    assert.equal(s.centreWet, false);
    assert.equal(s.surface, "water");
    assert.equal(s.dryLimitPct, 34);
    assert.equal(s.atDryLimit, false);
    assert.equal(challenge(s), false);
  });

  it("matches a hand calculation at the triple-pane preset", () => {
    // edge 21 - 1.8 x 46 / 8 = 10.65 -> 10.7; centre 21 - 0.8 x 46 / 8 = 16.4; loss 0.8 x 46 = 36.8
    const s = simModel({}, "triple");
    assert.equal(s.edgeC, 10.7);
    assert.equal(s.centreC, 16.4);
    assert.equal(s.dewPointC, 6.9);
    assert.equal(s.heatLossW, 36.8);
    assert.equal(s.edgeWet, false);
    assert.equal(s.surface, "dry");
    assert.equal(s.dryLimitPct, 51);
    assert.equal(challenge(s), false);
  });

  it("colder outdoors means colder glass and more heat loss", () => {
    for (const v of ["double", "triple"]) {
      let prev = null;
      for (let t = SPEC.outdoorMinC; t <= SPEC.outdoorMaxC; t++) {
        const s = simModel({ outdoorC: t, humidityPct: 40 }, v);
        if (prev) {
          assert.ok(s.edgeC >= prev.edgeC, `${v} edge at ${t}`);
          assert.ok(s.centreC >= prev.centreC);
          assert.ok(s.heatLossW <= prev.heatLossW);
          assert.ok(s.dryLimitPct >= prev.dryLimitPct);
        }
        assert.ok(s.edgeC < s.centreC, "the edge is always colder than the centre");
        prev = s;
      }
    }
  });

  it("more humidity means a higher dew point, and once wet the edge stays wet", () => {
    for (const v of ["double", "triple"]) {
      let prev = null;
      for (let h = SPEC.humidityMinPct; h <= SPEC.humidityMaxPct; h++) {
        const s = simModel({ outdoorC: -25, humidityPct: h }, v);
        assert.equal(s.edgeC, simModel({ outdoorC: -25, humidityPct: 40 }, v).edgeC);
        if (prev) {
          assert.ok(s.dewPointC >= prev.dewPointC);
          if (prev.edgeWet) assert.equal(s.edgeWet, true);
        }
        prev = s;
      }
    }
  });

  it("triple-pane glass is always warmer and loses less heat than double-pane", () => {
    for (let t = SPEC.outdoorMinC; t <= SPEC.outdoorMaxC; t += 5) {
      const d = simModel({ outdoorC: t }, "double"), tr = simModel({ outdoorC: t }, "triple");
      assert.ok(tr.edgeC >= d.edgeC);
      assert.ok(tr.heatLossW <= d.heatLossW);
    }
  });

  it("the challenge threshold is exact on double-pane: 34 % dry, 35 % wet", () => {
    const at = simModel({ outdoorC: -25, humidityPct: 34 }, "double");
    const over = simModel({ outdoorC: -25, humidityPct: 35 }, "double");
    const under = simModel({ outdoorC: -25, humidityPct: 33 }, "double");
    assert.equal(at.dewPointC, r1(dew(34)));
    assert.equal(at.dewPointC, 4.5);
    assert.equal(over.dewPointC, 4.9);
    assert.equal(at.edgeWet, false);
    assert.equal(over.edgeWet, true); // 4.9 at or below 4.9
    assert.equal(challenge(at), true);
    assert.equal(challenge(over), false);
    assert.equal(challenge(under), false);
  });

  it("the challenge threshold is exact on triple-pane: 51 % dry, 52 % wet", () => {
    const at = simModel({ outdoorC: -25, humidityPct: 51 }, "triple");
    const over = simModel({ outdoorC: -25, humidityPct: 52 }, "triple");
    assert.equal(at.dewPointC, 10.5);
    assert.equal(over.dewPointC, 10.8);
    assert.equal(at.edgeC, r1(surface(GLAZING.triple.edgeU, -25)));
    assert.equal(challenge(at), true);
    assert.equal(challenge(over), false);
    assert.equal(challenge(simModel({ outdoorC: -25, humidityPct: 50 }, "triple")), false);
  });

  it("the challenge needs the -25 C night: the limit at another temperature does not count", () => {
    const s = simModel({ outdoorC: -24, humidityPct: simModel({ outdoorC: -24 }, "double").dryLimitPct }, "double");
    assert.equal(s.atDryLimit, true);
    assert.equal(challenge(s), false);
    const t = simModel({ outdoorC: -26, humidityPct: simModel({ outdoorC: -26 }, "double").dryLimitPct }, "double");
    assert.equal(challenge(t), false);
  });

  it("frost forms on double-pane glass on the coldest night at high humidity", () => {
    // edge 21 - 2.8 x 61 / 8 = -0.35, shown as -0.3
    const s = simModel({ outdoorC: -40, humidityPct: 40 }, "double");
    assert.equal(s.edgeC, -0.3);
    assert.equal(s.surface, "frost");
    assert.equal(s.heatLossW, 97.6);
    // triple edge 21 - 1.8 x 61 / 8 = 7.275 -> 7.3, above the 6.9 dew point
    assert.equal(simModel({ outdoorC: -40, humidityPct: 40 }, "triple").surface, "dry");
  });

  it("glass surface temperatures stay between -0.3 C and 19.9 C over the slider range (the heat-map colour span)", () => {
    // coldest: double edge at -40 C, 21 - 2.8 x 61 / 8 = -0.35, shown as -0.3
    // warmest: triple centre at 10 C, 21 - 0.8 x 11 / 8 = 19.9
    let lo = Infinity, hi = -Infinity;
    for (const v of ["double", "triple"]) for (let o = -40; o <= 10; o++) {
      const s = simModel({ outdoorC: o, humidityPct: 40 }, v);
      lo = Math.min(lo, s.edgeC, s.centreC); hi = Math.max(hi, s.edgeC, s.centreC);
    }
    assert.equal(lo, -0.3);
    assert.equal(hi, 19.9);
  });

  it("clamps bad input", () => {
    const s = simModel({ outdoorC: Number.NaN, humidityPct: 9999 }, "nope");
    assert.equal(s.variant, "double");
    assert.equal(s.outdoorC, -40);
    assert.equal(s.humidityPct, 60);
    const t = simModel({ outdoorC: 99, humidityPct: -5 }, "triple");
    assert.equal(t.outdoorC, 10);
    assert.equal(t.humidityPct, 15);
    for (const [k, x] of Object.entries(t)) if (typeof x === "number") assert.ok(Number.isFinite(x), k);
  });
});
