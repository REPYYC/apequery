import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { BASE_VARIANT, SPEC, VARIANTS, simModel } from "./model.mjs";

// the same rule as the challenge in build.mjs
const challenge = (sim) => sim.hydronic === true && sim.outdoorC === -30 && sim.thickestOk === true;
const grid = () => {
  const out = [];
  for (let o = SPEC.outdoorMin; o <= SPEC.outdoorMax; o++) for (let i = 1; i <= 35; i++) out.push({ outdoorC: o, coverR: i / 100 });
  return out;
};

describe("radiant floor simulation model", () => {
  it("exports two variants that start on the coldest day with tile", () => {
    assert.deepEqual(Object.keys(VARIANTS), ["hydronic", "electric"]);
    assert.equal(BASE_VARIANT, "hydronic");
    for (const v of Object.values(VARIANTS)) {
      assert.equal(v.outdoorC, -30);
      assert.equal(v.coverR, 0.01);
    }
  });

  it("is deterministic and finite over the whole slider grid", () => {
    assert.deepEqual(simModel({}, "hydronic"), simModel({}, "hydronic"));
    for (const variant of Object.keys(VARIANTS)) {
      for (const params of grid()) {
        const s = simModel(params, variant);
        for (const [k, v] of Object.entries(s)) if (typeof v === "number") assert.ok(Number.isFinite(v), `${variant} ${JSON.stringify(params)} ${k}`);
        for (const k of ["heatNorm", "waterNorm", "onShare", "coverNorm"]) assert.ok(s[k] >= 0 && s[k] <= 1, k);
        assert.ok(s.floorC <= SPEC.floorMaxC, "floor stays under the comfort limit");
        assert.ok(s.underC >= s.floorC);
        if (variant === "hydronic") {
          assert.ok(s.waterC > s.returnC && s.returnC > s.floorC);
          assert.equal(s.onPct, null);
        } else {
          assert.equal(s.waterC, null);
          assert.ok(s.onPct > 0 && s.onPct <= 100);
        }
      }
    }
  });

  it("matches a hand calculation at the hydronic preset", () => {
    const s = simModel({}, "hydronic");
    // q = 27 / 20 x (21 - -30) = 1.35 x 51 = 68.85 W/m2, shown as 69
    assert.equal(s.heatW, 69);
    // floor 21 + 68.85 / 11 = 27.259 C
    assert.equal(s.floorC, 27.3);
    // just under the tile: 27.259 + 68.85 x 0.01 = 27.947 C
    assert.equal(s.underC, 27.9);
    // mean water 27.259 + 68.85 x (0.04 + 0.05 + 0.01) = 34.144 C
    // drop round the loop 68.85 / 6.977 = 9.868 K; supply 34.144 + 4.934 = 39.078 C; return 29.210 C
    assert.equal(s.dropC, 9.9);
    assert.equal(s.waterC, 39.1);
    assert.equal(s.returnC, 29.2);
    assert.equal(s.withinLimit, true);
    assert.equal(s.thickestOk, false);
    assert.equal(challenge(s), false, "the preset must not open with the challenge met");
  });

  it("matches a hand calculation at the electric preset", () => {
    const s = simModel({}, "electric");
    assert.equal(s.heatW, 69);
    assert.equal(s.floorC, 27.3);
    assert.equal(s.underC, 27.9);
    // on share 68.85 / 150 = 0.459
    assert.equal(s.onPct, 46);
    assert.equal(s.onShare, 0.459);
    assert.equal(s.waterC, null);
    assert.equal(s.withinLimit, false);
    assert.equal(challenge(s), false);
  });

  it("matches a hand calculation with carpet and pad (RSI 0.30)", () => {
    const h = simModel({ coverR: 0.3 }, "hydronic");
    // supply 27.259 + 68.85 x 0.39 + 4.934 = 59.045 C; return 49.18 C
    assert.equal(h.waterC, 59);
    assert.equal(h.returnC, 49.2);
    assert.equal(h.overLimit, true);
    // under the carpet 27.259 + 68.85 x 0.30 = 47.914 C
    assert.equal(h.underC, 47.9);
    const e = simModel({ coverR: 0.3 }, "electric");
    assert.equal(e.underC, 47.9);
    assert.equal(e.onPct, 46);
  });

  it("needs less heat and cooler water on milder days", () => {
    for (const variant of Object.keys(VARIANTS)) {
      let prev = null;
      for (let o = SPEC.outdoorMin; o <= SPEC.outdoorMax; o++) {
        const s = simModel({ outdoorC: o, coverR: 0.1 }, variant);
        if (prev) {
          assert.ok(s.heatW <= prev.heatW, "heat need falls");
          assert.ok(s.floorC <= prev.floorC, "floor cools");
          assert.ok(s.underC <= prev.underC);
          if (variant === "hydronic") assert.ok(s.waterC <= prev.waterC, "water cools");
          else assert.ok(s.onPct <= prev.onPct, "mat runs less");
        }
        prev = s;
      }
    }
  });

  it("needs hotter water under a thicker covering, with the floor surface unchanged", () => {
    for (const variant of Object.keys(VARIANTS)) {
      let prev = null;
      for (let i = 1; i <= 35; i++) {
        const s = simModel({ outdoorC: -30, coverR: i / 100 }, variant);
        if (prev) {
          assert.equal(s.floorC, prev.floorC);
          assert.equal(s.heatW, prev.heatW);
          assert.ok(s.underC >= prev.underC);
          if (variant === "hydronic") assert.ok(s.waterC > prev.waterC);
          else assert.equal(s.onPct, prev.onPct);
        }
        prev = s;
      }
    }
    // carpet pushes the water up by about 20 degrees: 59.0 - 39.1
    assert.equal(Math.round((simModel({ coverR: 0.3 }).waterC - simModel({ coverR: 0.01 }).waterC) * 10) / 10, 19.9);
  });

  it("meets the challenge at RSI 0.09 and not one step either side", () => {
    // supply = 38.39 + 68.85 x R; R 0.09 gives 44.586 (44.6), R 0.10 gives 45.275 (45.3)
    const at = (coverR, outdoorC = -30) => simModel({ outdoorC, coverR }, "hydronic");
    assert.equal(at(0.09).waterC, 44.6);
    assert.equal(at(0.1).waterC, 45.3);
    assert.equal(challenge(at(0.09)), true);
    assert.equal(challenge(at(0.1)), false, "too thick: water over 45 C");
    assert.equal(challenge(at(0.08)), false, "fits, but a thicker covering still fits");
    assert.equal(at(0.08).withinLimit, true);
    assert.equal(challenge(at(0.09, -29)), false, "not the coldest day");
    assert.equal(challenge(simModel({ outdoorC: -30, coverR: 0.09 }, "electric")), false);
    // exactly one state on the grid passes
    const passing = grid().filter((p) => challenge(simModel(p, "hydronic")));
    assert.deepEqual(passing, [{ outdoorC: -30, coverR: 0.09 }]);
  });

  it("clamps and rounds bad input", () => {
    const lo = simModel({ outdoorC: -99, coverR: -1 }, "hydronic");
    assert.equal(lo.outdoorC, -30);
    assert.equal(lo.coverR, 0.01);
    const hi = simModel({ outdoorC: 99, coverR: 9 }, "electric");
    assert.equal(hi.outdoorC, 10);
    assert.equal(hi.coverR, 0.35);
    // q = 1.35 x 11 = 14.85 W/m2
    assert.equal(hi.heatW, 15);
    assert.equal(hi.onPct, 10);
    const junk = simModel({ outdoorC: NaN, coverR: "thick" }, "nonsense");
    assert.equal(junk.variant, "hydronic");
    assert.equal(junk.outdoorC, -30);
    assert.equal(junk.coverR, 0.01);
    assert.equal(simModel(null).heatW, 69);
    assert.equal(simModel({ outdoorC: Infinity }).outdoorC, -30);
    assert.equal(simModel({ coverR: 0.0949 }).coverR, 0.09);
    assert.equal(simModel({ outdoorC: -12.6 }).outdoorC, -13);
  });
});
