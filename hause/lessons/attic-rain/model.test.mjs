import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { SPEC, VARIANTS, simModel } from "./model.mjs";

// independent frost balance, written out again here
function handFrost(base, humidityPct, days) {
  const added = base * (humidityPct / 40) * (humidityPct / 40);
  return days * Math.max(0, added - 0.1);
}

describe("attic-rain simulation model", () => {
  it("is deterministic and finite", () => {
    for (const v of Object.keys(VARIANTS)) {
      const a = simModel({}, v), b = simModel({}, v);
      assert.deepEqual(a, b);
      for (const [k, val] of Object.entries(a)) if (typeof val === "number") assert.ok(Number.isFinite(val), k);
    }
  });

  it("matches a hand calculation for the leaky ceiling preset", () => {
    // 0.6 x (40 / 40)^2 = 0.6; less 0.1 = 0.5; x 10 days = 5.0 kg; above 3, so it drips
    const s = simModel({}, "leaky");
    assert.equal(s.humidityPct, 40);
    assert.equal(s.days, 10);
    assert.equal(s.addedKgPerDay, 0.6);
    assert.equal(s.netKgPerDay, 0.5);
    assert.equal(s.frostKg, 5);
    assert.equal(s.meltLitres, 5);
    assert.equal(s.drips, true);
    assert.equal(s.result, "Drips through");
    assert.equal(s.highestDry, false);
    assert.ok(Math.abs(handFrost(0.6, 40, 10) - 5) < 1e-9);
  });

  it("matches a hand calculation for the sealed ceiling preset", () => {
    // 0.05 x 1 = 0.05, less than the 0.1 the vents remove, so nothing is stored
    const s = simModel({}, "sealed");
    assert.equal(s.addedKgPerDay, 0.05);
    assert.equal(s.netKgPerDay, 0);
    assert.equal(s.frostKg, 0);
    assert.equal(s.building, false);
    assert.equal(s.drips, false);
    assert.equal(s.result, "Dries out");
    assert.equal(s.highestDry, false);
    assert.equal(handFrost(0.05, 40, 10), 0);
  });

  it("matches the subject's other check points", () => {
    // leaky, 30 %: 0.6 x 0.5625 = 0.3375; less 0.1 = 0.2375; x 10 = 2.375, shown 2.4
    const a = simModel({ humidityPct: 30, days: 10 }, "leaky");
    assert.equal(a.addedKgPerDay, 0.34);
    assert.equal(a.netKgPerDay, 0.24);
    assert.equal(a.frostKg, 2.4);
    assert.equal(a.drips, false);
    assert.ok(Math.abs(handFrost(0.6, 30, 10) - 2.375) < 1e-9);
    // leaky, 35 %: 0.6 x 0.765625 = 0.459375; less 0.1 = 0.359375; x 10 = 3.59375, shown 3.6
    const b = simModel({ humidityPct: 35, days: 10 }, "leaky");
    assert.equal(b.addedKgPerDay, 0.46);
    assert.equal(b.frostKg, 3.6);
    assert.equal(b.drips, true);
    // sealed, 60 %, 21 days: 0.05 x 2.25 = 0.1125; less 0.1 = 0.0125; x 21 = 0.2625, shown 0.3
    const c = simModel({ humidityPct: 60, days: 21 }, "sealed");
    assert.equal(c.addedKgPerDay, 0.11);
    assert.equal(c.frostKg, 0.3);
    assert.equal(c.drips, false);
    // leaky, 60 %, 21 days: 1.35 - 0.1 = 1.25; x 21 = 26.25, shown 26.3 (26.25 rounds up)
    const d = simModel({ humidityPct: 60, days: 21 }, "leaky");
    assert.equal(d.addedKgPerDay, 1.35);
    assert.ok(Math.abs(d.frostKg - 26.25) <= 0.051);
    assert.equal(d.frostNorm, 1);
    assert.equal(d.leakNorm, 1);
  });

  it("drips only above 3 kg: exactly 3.0 kg dries out", () => {
    // leaky, 40 %: 0.5 kg a day. 6 days = 3.0 kg (not above 3). 7 days = 3.5 kg.
    const six = simModel({ humidityPct: 40, days: 6 }, "leaky");
    assert.equal(six.frostKg, 3);
    assert.equal(six.drips, false);
    const seven = simModel({ humidityPct: 40, days: 7 }, "leaky");
    assert.equal(seven.frostKg, 3.5);
    assert.equal(seven.drips, true);
  });

  it("more humidity never means less frost, in either variant", () => {
    for (const v of Object.keys(VARIANTS)) {
      for (const days of [1, 10, 21]) {
        let prev = null;
        for (let h = SPEC.humidityMinPct; h <= SPEC.humidityMaxPct; h += SPEC.humidityStepPct) {
          const s = simModel({ humidityPct: h, days }, v);
          if (prev) {
            assert.ok(s.addedKgPerDay > prev.addedKgPerDay || s.addedKgPerDay === prev.addedKgPerDay && v === "sealed", `${v} added at ${h}`);
            assert.ok(s.frostKg >= prev.frostKg, `${v} stored at ${h}`);
            assert.ok(s.leakNorm >= prev.leakNorm, `${v} leak at ${h}`);
            if (prev.drips) assert.ok(s.drips, `${v} drips at ${h}`);
          }
          prev = s;
        }
      }
    }
  });

  it("a longer cold snap never means less frost, and the daily rate does not change", () => {
    for (const v of Object.keys(VARIANTS)) {
      for (const h of [20, 40, 60]) {
        let prev = null;
        for (let d = SPEC.daysMin; d <= SPEC.daysMax; d++) {
          const s = simModel({ humidityPct: h, days: d }, v);
          if (prev) {
            assert.ok(s.frostKg >= prev.frostKg, `${v} ${h} at ${d}`);
            assert.equal(s.addedKgPerDay, prev.addedKgPerDay);
            if (prev.drips) assert.ok(s.drips);
          }
          prev = s;
        }
      }
    }
  });

  it("the sealed ceiling stores less than the leaky one and never drips", () => {
    for (let h = SPEC.humidityMinPct; h <= SPEC.humidityMaxPct; h += SPEC.humidityStepPct) {
      for (let d = SPEC.daysMin; d <= SPEC.daysMax; d++) {
        const l = simModel({ humidityPct: h, days: d }, "leaky"), s = simModel({ humidityPct: h, days: d }, "sealed");
        assert.ok(s.frostKg <= l.frostKg);
        assert.equal(s.drips, false);
        assert.equal(s.highestDry, false);
        assert.ok(Math.abs(l.frostKg - handFrost(0.6, h, d)) <= 0.0501, `leaky ${h} ${d}`);
        assert.ok(Math.abs(s.frostKg - handFrost(0.05, h, d)) <= 0.0501, `sealed ${h} ${d}`);
        assert.equal(l.drips, handFrost(0.6, h, d) > 3 + 1e-9, `leaky drips ${h} ${d}`);
      }
    }
  });

  it("the challenge is met at exactly 30 % on the leaky ceiling with a 10-day cold snap", () => {
    assert.equal(simModel({ humidityPct: 30, days: 10 }, "leaky").highestDry, true);
    assert.equal(simModel({ humidityPct: 25, days: 10 }, "leaky").highestDry, false); // dries out, but not the highest
    assert.equal(simModel({ humidityPct: 35, days: 10 }, "leaky").highestDry, false); // drips
    assert.equal(simModel({ humidityPct: 30, days: 9 }, "leaky").highestDry, false);  // not a 10-day cold snap
    assert.equal(simModel({ humidityPct: 30, days: 11 }, "leaky").highestDry, false);
    assert.equal(simModel({ humidityPct: 30, days: 10 }, "sealed").highestDry, false);
    // only one state in the whole grid passes
    let hits = 0;
    for (const v of Object.keys(VARIANTS)) for (let h = 20; h <= 60; h += 5) for (let d = 1; d <= 21; d++) if (simModel({ humidityPct: h, days: d }, v).highestDry) hits++;
    assert.equal(hits, 1);
  });

  it("clamps bad input to the slider range and snaps to the slider steps", () => {
    assert.equal(simModel({ humidityPct: 999 }, "leaky").humidityPct, 60);
    assert.equal(simModel({ humidityPct: -5 }, "leaky").humidityPct, 20);
    assert.equal(simModel({ humidityPct: 33 }, "leaky").humidityPct, 35);
    assert.equal(simModel({ humidityPct: "x" }, "leaky").humidityPct, 20);
    assert.equal(simModel({ days: 0 }, "leaky").days, 1);
    assert.equal(simModel({ days: 400 }, "leaky").days, 21);
    assert.equal(simModel({ days: NaN }, "leaky").days, 1);
    assert.equal(simModel({ days: 9.6 }, "leaky").days, 10);
    assert.equal(simModel({}, "nonsense").variant, "leaky");
    for (const [k, val] of Object.entries(simModel({ humidityPct: Infinity, days: -Infinity }, "sealed"))) if (typeof val === "number") assert.ok(Number.isFinite(val), k);
  });
});
