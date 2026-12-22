import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { SPEC, VARIANTS, simModel } from "./model.mjs";

// independent calculation, written out again here
function hand(rise, overhang) {
  const run = overhang + 0.15 + 0.3;
  const width = run / Math.cos(Math.atan(rise / 12));
  let rows = 1;
  while (0.91 + 0.82 * (rows - 1) < width - 1e-9) rows++;
  return { run, width, rows };
}
const grid = [];
for (let k = 5; k <= 17; k++) grid.push(Math.round(k * 5) / 100); // 0.25 to 0.85 in 0.05 steps

describe("roof-layers simulation model", () => {
  it("is deterministic and finite", () => {
    for (const v of Object.keys(VARIANTS)) {
      for (const o of grid) {
        const a = simModel({ overhangM: o }, v), b = simModel({ overhangM: o }, v);
        assert.deepEqual(a, b);
        for (const [k, val] of Object.entries(a)) if (typeof val === "number") assert.ok(Number.isFinite(val), k);
      }
    }
  });

  it("matches a hand calculation for the low-slope preset", () => {
    // atan(4 / 12) = 18.43 degrees, cos 0.94868. run 0.60 + 0.15 + 0.30 = 1.05; width 1.05 / 0.94868 = 1.107
    const s = simModel({}, "low");
    assert.equal(s.riseIn12, 4);
    assert.equal(s.slopeDeg, 18.4);
    assert.equal(s.overhangM, 0.6);
    assert.equal(s.runM, 1.05);
    assert.equal(s.widthM, 1.107);
    assert.equal(s.rows, 2); // 1 + ceil((1.107 - 0.91) / 0.82) = 1 + 1
    assert.equal(s.coveredM, 1.73); // 0.91 + 0.82
    assert.equal(s.spareM, 0.623);
    assert.equal(s.reachInsideM, 0.891); // 1.73 x 0.94868 - 0.60 - 0.15
    assert.equal(s.widestOneRow, false);
    assert.equal(s.status, "2 rows of membrane needed");
    assert.ok(Math.abs(hand(4, 0.6).width - 1.1068) < 0.0005);
  });

  it("matches a hand calculation for the steep-slope preset", () => {
    // atan(8 / 12) = 33.69 degrees, cos 0.83205. width 1.05 / 0.83205 = 1.262
    const s = simModel({}, "steep");
    assert.equal(s.riseIn12, 8);
    assert.equal(s.slopeDeg, 33.7);
    assert.equal(s.runM, 1.05);
    assert.equal(s.widthM, 1.262);
    assert.equal(s.rows, 2);
    assert.equal(s.coveredM, 1.73);
    assert.equal(s.reachInsideM, 0.689); // 1.73 x 0.83205 - 0.75
    assert.equal(s.widestOneRow, false);
    assert.ok(Math.abs(hand(8, 0.6).width - 1.2619) < 0.0005);
  });

  it("matches the subject's check points", () => {
    assert.equal(simModel({ overhangM: 0.4 }, "low").widthM, 0.896);
    assert.equal(simModel({ overhangM: 0.4 }, "low").rows, 1);
    assert.equal(simModel({ overhangM: 0.4 }, "low").reachInsideM, 0.313); // 0.91 x 0.94868 - 0.55
    assert.equal(simModel({ overhangM: 0.6 }, "low").rows, 2);
    assert.equal(simModel({ overhangM: 0.6 }, "steep").widthM, 1.262);
    assert.equal(simModel({ overhangM: 0.3 }, "steep").widthM, 0.901);
    assert.equal(simModel({ overhangM: 0.35 }, "steep").widthM, 0.961);
    assert.equal(simModel({ overhangM: 0.85 }, "steep").widthM, 1.562); // 1.30 / 0.83205
    assert.equal(simModel({ overhangM: 0.85 }, "steep").rows, 2); // never more than two rows on this slider
    assert.equal(simModel({ overhangM: 0.25 }, "low").widthM, 0.738); // 0.70 / 0.94868
  });

  it("agrees with the independent calculation everywhere on the slider", () => {
    for (const [v, spec] of Object.entries(VARIANTS)) {
      for (const o of grid) {
        const s = simModel({ overhangM: o }, v), h = hand(spec.riseIn12, o);
        assert.ok(Math.abs(s.widthM - h.width) < 0.0006, `${v} ${o} width`);
        assert.equal(s.rows, h.rows, `${v} ${o} rows`);
        assert.ok(s.coveredM >= s.widthM - 0.0006, `${v} ${o} covered`);
        assert.ok(s.reachInsideM >= SPEC.insideWarmFaceM - 0.0006, `${v} ${o} reach`);
      }
    }
  });

  it("a wider overhang never needs less membrane", () => {
    for (const v of Object.keys(VARIANTS)) {
      let prev = null;
      for (const o of grid) {
        const s = simModel({ overhangM: o }, v);
        if (prev) {
          assert.ok(s.widthM > prev.widthM, `${v} width at ${o}`);
          assert.ok(s.rows >= prev.rows, `${v} rows at ${o}`);
        }
        prev = s;
      }
    }
  });

  it("a steeper roof needs more membrane along the slope for the same overhang", () => {
    for (const o of grid) {
      const low = simModel({ overhangM: o }, "low"), steep = simModel({ overhangM: o }, "steep");
      assert.ok(steep.widthM > low.widthM, `width at ${o}`);
      assert.ok(steep.rows >= low.rows, `rows at ${o}`);
      assert.equal(low.runM, steep.runM);
    }
    assert.ok(simModel({}, "steep").flowNorm > simModel({}, "low").flowNorm);
    assert.ok(simModel({}, "steep").pondReachM < simModel({}, "low").pondReachM); // 0.18 against 0.32
    assert.equal(simModel({}, "low").pondReachM, 0.32); // 0.10 / sin(18.43) = 0.316
    assert.equal(simModel({}, "steep").pondReachM, 0.18); // 0.10 / sin(33.69) = 0.180
  });

  it("the challenge accepts exactly 0.40 m on the low-slope roof", () => {
    const challenge = (sim) => sim.widestOneRow === true;
    for (const o of grid) {
      assert.equal(challenge(simModel({ overhangM: o }, "low")), o === 0.4, `low ${o}`);
      assert.equal(challenge(simModel({ overhangM: o }, "steep")), false, `steep ${o}`);
    }
    // one step either side
    const below = simModel({ overhangM: 0.35 }, "low"), at = simModel({ overhangM: 0.4 }, "low"), above = simModel({ overhangM: 0.45 }, "low");
    assert.equal(below.rows, 1);
    assert.equal(below.widestOneRow, false); // one row, but 0.40 m also fits in one row
    assert.equal(at.rows, 1);
    assert.equal(at.widthM, 0.896); // under the 0.91 m roll
    assert.equal(above.rows, 2);
    assert.equal(above.widthM, 0.949); // over the 0.91 m roll
    assert.ok(hand(4, 0.4).width <= 0.91 && hand(4, 0.45).width > 0.91);
    // the answer sits a quarter of the way along the slider: 0.25 + 0.25 x (0.85 - 0.25) = 0.40
    assert.equal(Math.round((SPEC.overhangMinM + 0.25 * (SPEC.overhangMaxM - SPEC.overhangMinM)) * 100) / 100, 0.4);
  });

  it("on the steep roof one row covers up to 0.30 m, as its narration says", () => {
    assert.equal(simModel({ overhangM: 0.3 }, "steep").rows, 1);
    assert.equal(simModel({ overhangM: 0.35 }, "steep").rows, 2);
    assert.ok(hand(8, 0.3).width <= 0.91 && hand(8, 0.35).width > 0.91);
  });

  it("every point of the shingles has at least two layers", () => {
    const s = simModel({}, "low");
    assert.equal(s.shingleLayersMin, 2); // floor(336 / 143)
    assert.equal(s.headlapMm, 50); // 336 - 2 x 143
    assert.equal(s.shingleRowsPerM, 7); // 1000 / 143 = 6.99
    // count the layers directly: rows start every 143 mm and are 336 mm tall
    for (let y = 400; y < 1400; y += 1) {
      let layers = 0;
      for (let start = 0; start < 2000; start += 143) if (y >= start && y < start + 336) layers++;
      assert.ok(layers >= 2 && layers <= 3, `layers at ${y}`);
    }
  });

  it("clamps and snaps bad input", () => {
    const s = simModel({ overhangM: Number.NaN }, "nope");
    assert.equal(s.variant, "low");
    assert.equal(s.overhangM, 0.25);
    assert.equal(simModel({ overhangM: 5 }, "low").overhangM, 0.85);
    assert.equal(simModel({ overhangM: -1 }, "steep").overhangM, 0.25);
    assert.equal(simModel({ overhangM: 0.42 }, "low").overhangM, 0.4);
    assert.equal(simModel({ overhangM: 0.43 }, "low").overhangM, 0.45);
    assert.equal(simModel({ overhangM: "abc" }, "low").overhangM, 0.25);
    assert.equal(simModel(undefined, undefined).overhangM, 0.6);
  });
});
