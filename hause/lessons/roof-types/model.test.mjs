import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { SPEC, VARIANTS, simModel } from "./model.mjs";

// independent hand calculation, written out again here with plain fractions
const BASE = { asphalt: 20, metal: 50, tile: 50, membrane: 25 };
const HAIL = { asphalt: 0.15, metal: 0.02, tile: 0.08, membrane: 0.05 };
function handLife(v, storms, upkeep) {
  return Math.max(1, BASE[v] * (upkeep ? 1.15 : 1) * (1 - HAIL[v] * storms));
}
const near = (a, b, eps = 1e-6) => Math.abs(a - b) < eps;

describe("roof-types simulation model", () => {
  it("is deterministic and finite", () => {
    for (const v of Object.keys(VARIANTS)) {
      const a = simModel({}, v), b = simModel({}, v);
      assert.deepEqual(a, b);
      for (const [k, val] of Object.entries(a)) if (typeof val === "number") assert.ok(Number.isFinite(val), k);
    }
  });

  it("opens every variant as a new roof with the base life", () => {
    for (const v of Object.keys(VARIANTS)) {
      const s = simModel({}, v);
      assert.equal(s.ageYears, 0);
      assert.equal(s.storms, 0);
      assert.equal(s.upkeep, 0);
      assert.equal(s.lifeYears, BASE[v]);
      assert.equal(s.conditionPct, 100);
      assert.equal(s.yearsLeft, BASE[v]);
      assert.equal(s.wearStage, 0);
      assert.equal(s.challengeMet, false);
    }
    assert.equal(simModel({}, "asphalt").roofsIn50, 3); // ceil(50 / 20)
    assert.equal(simModel({}, "metal").roofsIn50, 1); // ceil(50 / 50)
    assert.equal(simModel({}, "tile").roofsIn50, 1);
    assert.equal(simModel({}, "membrane").roofsIn50, 2); // ceil(50 / 25)
  });

  it("matches the hand checks for asphalt", () => {
    // 20 x 0.70 = 14 years; at age 7 the condition is 50 %
    const a = simModel({ ageYears: 7, storms: 2, upkeep: 0 }, "asphalt");
    assert.equal(a.lifeYears, 14);
    assert.equal(a.conditionPct, 50);
    assert.equal(a.yearsLeft, 7);
    assert.equal(a.roofsIn50, 4); // ceil(50 / 14) = ceil(3.57)
    assert.equal(a.wearStage, 2);
    // 20 x 1.15 = 23 years; 3 roofs in 50 years
    const b = simModel({ ageYears: 0, storms: 0, upkeep: 1 }, "asphalt");
    assert.equal(b.lifeYears, 23);
    assert.equal(b.roofsIn50, 3); // ceil(50 / 23) = ceil(2.17)
  });

  it("matches the hand checks for metal, tile and membrane", () => {
    const m = simModel({ storms: 2 }, "metal"); // 50 x 0.96 = 48
    assert.equal(m.lifeYears, 48);
    assert.equal(m.roofsIn50, 2);
    const mu = simModel({ upkeep: 1 }, "metal"); // 50 x 1.15 = 57.5
    assert.equal(mu.lifeYears, 57.5);
    assert.equal(mu.roofsIn50, 1);
    const t = simModel({ storms: 2 }, "tile"); // 50 x 0.84 = 42
    assert.equal(t.lifeYears, 42);
    assert.equal(t.roofsIn50, 2);
    const f = simModel({ storms: 2 }, "membrane"); // 25 x 0.90 = 22.5
    assert.equal(f.lifeYears, 22.5);
    assert.equal(f.roofsIn50, 3); // ceil(50 / 22.5) = ceil(2.22)
  });

  it("matches the numbers the steps quote", () => {
    // wear step: age 15, no hail, no upkeep
    assert.equal(simModel({ ageYears: 15 }, "asphalt").conditionPct, 25); // 100 x (1 - 15/20)
    assert.equal(simModel({ ageYears: 15 }, "metal").conditionPct, 70); // 100 x (1 - 15/50)
    assert.equal(simModel({ ageYears: 15 }, "tile").conditionPct, 70);
    assert.equal(simModel({ ageYears: 15 }, "membrane").conditionPct, 40); // 100 x (1 - 15/25)
    // hail step: age 10, two storms
    assert.equal(simModel({ ageYears: 10, storms: 2 }, "asphalt").conditionPct, 29); // 100 x (1 - 10/14) = 28.6
    assert.equal(simModel({ ageYears: 10, storms: 2 }, "metal").conditionPct, 79); // 100 x (1 - 10/48) = 79.2
    assert.equal(simModel({ ageYears: 10, storms: 2 }, "tile").conditionPct, 76); // 100 x (1 - 10/42) = 76.2
    assert.equal(simModel({ ageYears: 10, storms: 2 }, "membrane").conditionPct, 56); // 100 x (1 - 10/22.5) = 55.6
    // upkeep step: age 10, upkeep on
    assert.equal(simModel({ ageYears: 10, upkeep: 1 }, "asphalt").yearsLeft, 13); // 23 - 10
    assert.equal(simModel({ ageYears: 10, upkeep: 1 }, "metal").yearsLeft, 47.5); // 57.5 - 10
    assert.equal(simModel({ ageYears: 10, upkeep: 1 }, "tile").yearsLeft, 47.5);
    assert.equal(simModel({ ageYears: 10, upkeep: 1 }, "membrane").yearsLeft, 18.8); // 28.75 - 10 = 18.75
    assert.equal(simModel({ ageYears: 10 }, "membrane").yearsLeft, 15);
    // what goes wrong step: age 45
    assert.equal(simModel({ ageYears: 45 }, "asphalt").conditionPct, 0);
    assert.equal(simModel({ ageYears: 45 }, "asphalt").yearsPast, 25);
    assert.equal(simModel({ ageYears: 45 }, "metal").conditionPct, 10);
    assert.equal(simModel({ ageYears: 45 }, "tile").conditionPct, 10);
    assert.equal(simModel({ ageYears: 45 }, "membrane").yearsPast, 20);
  });

  it("agrees with the plain-fraction formula across the whole grid", () => {
    for (const v of Object.keys(VARIANTS)) for (let storms = 0; storms <= 4; storms++) for (const upkeep of [0, 1]) {
      const life = handLife(v, storms, upkeep);
      for (let age = 0; age <= 60; age += 3) {
        const s = simModel({ ageYears: age, storms, upkeep }, v);
        assert.ok(near(s.lifeYears, life, 0.0501), `${v} life`); // shown to one decimal
        assert.equal(s.conditionPct, Math.round(Math.max(0, 100 * (1 - age / life)) + 1e-9), `${v} ${storms} ${upkeep} ${age}`);
        assert.equal(s.roofsIn50, Math.ceil(50 / life - 1e-9));
        assert.ok(s.wear >= 0 && s.wear <= 1 && s.hailNorm >= 0 && s.hailNorm <= 1 && s.litter >= 0 && s.litter <= 1);
      }
    }
  });

  it("wears with age, loses life to hail and gains life from upkeep", () => {
    for (const v of Object.keys(VARIANTS)) {
      let prev = 101;
      for (let age = 0; age <= 60; age++) {
        const c = simModel({ ageYears: age, storms: 1 }, v).conditionPct;
        assert.ok(c <= prev);
        prev = c;
      }
      let life = Infinity;
      for (let storms = 0; storms <= 4; storms++) {
        const l = simModel({ storms }, v).lifeYears;
        assert.ok(l < life);
        life = l;
      }
      assert.ok(simModel({ upkeep: 1 }, v).lifeYears > simModel({ upkeep: 0 }, v).lifeYears);
    }
  });

  it("changes the picture at 75, 50 and 25 per cent", () => {
    // asphalt, 20 years: 5 years is 75 %, 10 years is 50 %, 15 years is 25 %
    assert.equal(simModel({ ageYears: 4 }, "asphalt").wearStage, 0); // 80 %
    assert.equal(simModel({ ageYears: 5 }, "asphalt").wearStage, 1); // 75 %
    assert.equal(simModel({ ageYears: 9 }, "asphalt").wearStage, 1); // 55 %
    assert.equal(simModel({ ageYears: 10 }, "asphalt").wearStage, 2); // 50 %
    assert.equal(simModel({ ageYears: 14 }, "asphalt").wearStage, 2); // 30 %
    assert.equal(simModel({ ageYears: 15 }, "asphalt").wearStage, 3); // 25 %
  });

  it("meets the challenge only at 14 years on the asphalt roof with two storms and no upkeep", () => {
    const at = (ageYears, extra = {}, v = "asphalt") => simModel({ ageYears, storms: 2, upkeep: 0, ...extra }, v);
    assert.equal(at(13).challengeMet, false);
    assert.equal(at(13).yearsLeft, 1);
    assert.equal(at(14).challengeMet, true);
    assert.equal(at(14).yearsLeft, 0);
    assert.equal(at(14).conditionPct, 0);
    assert.equal(at(15).challengeMet, false); // past the end, but not the first year with no life left
    assert.equal(at(15).yearsPast, 1);
    assert.equal(at(14, { upkeep: 1 }).challengeMet, false); // 16.1 years with upkeep
    assert.equal(at(14, { storms: 1 }).challengeMet, false);
    assert.equal(at(14, { storms: 3 }).challengeMet, false);
    for (const v of ["metal", "tile", "membrane"]) for (let age = 0; age <= 60; age++) assert.equal(at(age, {}, v).challengeMet, false);
    // exactly one age meets it
    let hits = 0;
    for (let age = 0; age <= 60; age++) if (at(age).challengeMet) hits++;
    assert.equal(hits, 1);
  });

  it("clears litter with upkeep and builds it up without", () => {
    assert.equal(simModel({ ageYears: 4 }, "asphalt").litter, 0.5);
    assert.equal(simModel({ ageYears: 20 }, "asphalt").litter, 1);
    assert.equal(simModel({ ageYears: 20, upkeep: 1 }, "asphalt").litter, 0);
  });

  it("clamps bad input", () => {
    const lo = simModel({ ageYears: -5, storms: -2, upkeep: -1 }, "asphalt");
    assert.equal(lo.ageYears, 0); assert.equal(lo.storms, 0); assert.equal(lo.upkeep, 0);
    const hi = simModel({ ageYears: 999, storms: 99, upkeep: 7 }, "metal");
    assert.equal(hi.ageYears, 60); assert.equal(hi.storms, 4); assert.equal(hi.upkeep, 1);
    const bad = simModel({ ageYears: NaN, storms: "x", upkeep: undefined }, "no-such-roof");
    assert.equal(bad.variant, "asphalt");
    assert.equal(bad.ageYears, 0); assert.equal(bad.storms, 0); assert.equal(bad.upkeep, 0);
    for (const val of Object.values(bad)) if (typeof val === "number") assert.ok(Number.isFinite(val));
    assert.equal(SPEC.ageMaxYears, 60);
  });
});
