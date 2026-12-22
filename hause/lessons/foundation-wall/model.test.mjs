import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { SPEC, VARIANTS, simModel } from "./model.mjs";

// independent hand calculation, written out again here
const hand = (h) => ({ kPa: 9.81 * h, kN: 0.5 * 9.81 * h * h, kg: (0.5 * 9.81 * h * h * 1000) / 9.81 });
const heights = () => Array.from({ length: 45 }, (_, i) => (i * 5) / 100); // 0, 0.05 ... 2.2
const challenge = (sim) => sim.lowestCarHeight === true;

describe("foundation-wall simulation model", () => {
  it("is deterministic and finite", () => {
    for (const v of Object.keys(VARIANTS)) {
      for (const h of heights()) {
        const a = simModel({ waterM: h, slopePct: -3 }, v), b = simModel({ waterM: h, slopePct: -3 }, v);
        assert.deepEqual(a, b);
        for (const [k, val] of Object.entries(a)) if (typeof val === "number") assert.ok(Number.isFinite(val), k);
      }
    }
  });

  it("matches a hand calculation for the clogged preset (1.0 m of water)", () => {
    // 9.81 x 1.0 = 9.81 kPa; 0.5 x 9.81 x 1.0 x 1.0 = 4.905 kN; 4905 N / 9.81 = 500 kg
    const s = simModel({}, "clogged");
    assert.equal(s.soilWaterM, 1);
    assert.equal(s.waterHeightM, 1);
    assert.equal(s.slopePct, 5);
    assert.equal(s.pressureKPa, 9.8);
    assert.equal(s.forceKN, 4.9);
    assert.equal(s.weightKg, 500);
    assert.equal(s.seeping, true);
    assert.equal(s.carriesCar, false);
    assert.equal(challenge(s), false);
    assert.equal(s.tileFlowNorm, 0);
    assert.equal(s.pumpRuns, false);
  });

  it("matches a hand calculation for the working preset (water held at 0)", () => {
    const s = simModel({}, "working");
    assert.equal(s.waterHeightM, 0);
    assert.equal(s.pressureKPa, 0);
    assert.equal(s.forceKN, 0);
    assert.equal(s.weightKg, 0);
    assert.equal(s.seeping, false);
    assert.equal(s.pumpRuns, true);
    assert.ok(s.tileFlowNorm > 0);
    assert.equal(challenge(s), false);
  });

  it("matches the subject's check points", () => {
    const two = simModel({ waterM: 2 }, "clogged");
    assert.equal(two.pressureKPa, 19.6); // 19.62
    assert.equal(two.forceKN, 19.6); // 19.62
    assert.equal(two.weightKg, 2000);
    const top = simModel({ waterM: 2.2 }, "clogged");
    assert.equal(top.pressureKPa, 21.6); // 21.582
    assert.equal(top.forceKN, 23.7); // 0.5 x 9.81 x 4.84 = 23.74
    assert.equal(top.weightKg, 2420);
    assert.equal(top.waterNorm, 1);
    for (const h of heights()) {
      const s = simModel({ waterM: h }, "clogged"), m = hand(h);
      assert.ok(Math.abs(s.pressureKPa - m.kPa) <= 0.0501, `kPa at ${h}`);
      assert.ok(Math.abs(s.forceKN - m.kN) <= 0.0501, `kN at ${h}`);
      assert.ok(Math.abs(s.weightKg - m.kg) <= 5.01, `kg at ${h}`);
    }
  });

  it("with the weeping tile working, the water stays at 0 whatever the controls say", () => {
    for (const h of heights()) {
      for (const slope of [-10, 0, 10]) {
        const s = simModel({ waterM: h, slopePct: slope }, "working");
        assert.equal(s.waterHeightM, 0);
        assert.equal(s.pressureKPa, 0);
        assert.equal(s.forceKN, 0);
        assert.equal(s.weightKg, 0);
        assert.equal(s.seeping, false);
        assert.equal(challenge(s), false);
      }
    }
  });

  it("with it clogged, more water always means more pressure, force and weight", () => {
    let prev = null;
    for (const h of heights()) {
      const s = simModel({ waterM: h }, "clogged");
      if (prev) {
        assert.ok(s.pressureKPa >= prev.pressureKPa, `kPa at ${h}`);
        assert.ok(s.forceKN >= prev.forceKN, `kN at ${h}`);
        assert.ok(s.weightKg >= prev.weightKg, `kg at ${h}`);
        assert.ok(s.waterNorm > prev.waterNorm);
      }
      prev = s;
    }
    // doubling the height doubles the pressure and makes the force four times as large
    assert.equal(simModel({ waterM: 2 }, "clogged").weightKg, 4 * simModel({ waterM: 1 }, "clogged").weightKg);
  });

  it("the ground slope changes the words and the picture, never a number", () => {
    for (const v of Object.keys(VARIANTS)) {
      const base = simModel({ waterM: 1.2, slopePct: 5 }, v);
      for (let slope = SPEC.slopeMinPct; slope <= SPEC.slopeMaxPct; slope++) {
        const s = simModel({ waterM: 1.2, slopePct: slope }, v);
        assert.equal(s.pressureKPa, base.pressureKPa);
        assert.equal(s.forceKN, base.forceKN);
        assert.equal(s.weightKg, base.weightKg);
        assert.equal(s.slopeWord, slope > 0 ? "away from the wall" : slope < 0 ? "toward the wall" : "flat");
        assert.equal(s.surfaceLevel, slope > 0 ? 0 : slope < 0 ? 2 : 1);
      }
    }
    // more surface water at the wall means more for a working pipe to carry
    assert.ok(simModel({ slopePct: -5 }, "working").tileFlowNorm > simModel({ slopePct: 5 }, "working").tileFlowNorm);
  });

  it("the challenge accepts exactly 1.45 m with the weeping tile clogged, at any slope", () => {
    for (const slope of [-10, -1, 0, 5, 10]) {
      for (const h of heights()) {
        assert.equal(challenge(simModel({ waterM: h, slopePct: slope }, "clogged")), Math.abs(h - 1.45) < 1e-9, `clogged ${h}`);
        assert.equal(challenge(simModel({ waterM: h, slopePct: slope }, "working")), false, `working ${h}`);
      }
    }
    // one step either side: 500 x 1.40 x 1.40 = 980 kg, 500 x 1.45 x 1.45 = 1051 kg, 500 x 1.50 x 1.50 = 1125 kg
    const below = simModel({ waterM: 1.4 }, "clogged"), at = simModel({ waterM: 1.45 }, "clogged"), above = simModel({ waterM: 1.5 }, "clogged");
    assert.equal(below.carriesCar, false);
    assert.equal(below.weightKg, 980);
    assert.equal(below.forceKN, 9.6); // 9.61
    assert.equal(at.carriesCar, true);
    assert.equal(at.weightKg, 1050); // 1051, shown to the nearest 10
    assert.equal(at.forceKN, 10.3); // 10.31
    assert.equal(at.pressureKPa, 14.2); // 14.22
    assert.equal(above.carriesCar, true);
    assert.equal(above.lowestCarHeight, false); // carries it, but 1.45 m already did
    assert.equal(above.weightKg, 1130); // 1125, shown to the nearest 10
    assert.ok(hand(1.45).kg >= 1000 && hand(1.4).kg < 1000);
  });

  it("clamps and snaps bad input", () => {
    const s = simModel({ waterM: Number.NaN, slopePct: 999 }, "nope");
    assert.equal(s.variant, "working");
    assert.equal(s.soilWaterM, 0);
    assert.equal(s.slopePct, 10);
    assert.equal(simModel({ waterM: 99, slopePct: -99 }, "clogged").waterHeightM, 2.2);
    assert.equal(simModel({ waterM: 99, slopePct: -99 }, "clogged").slopePct, -10);
    assert.equal(simModel({ waterM: -3 }, "clogged").waterHeightM, 0);
    assert.equal(simModel({ waterM: 1.43 }, "clogged").waterHeightM, 1.45);
    assert.equal(simModel({ waterM: "abc" }, "clogged").waterHeightM, 0);
    assert.equal(simModel({ waterM: 0 }, "clogged").seeping, false);
  });
});
