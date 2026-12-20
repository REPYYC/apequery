import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { SPEC, VARIANTS, simModel } from "./model.mjs";

describe("furnace-he simulation model", () => {
  it("is deterministic and finite", () => {
    const a = simModel({}, "high"), b = simModel({}, "high");
    assert.deepEqual(a, b);
    for (const [k, v] of Object.entries(a)) if (typeof v === "number") assert.ok(Number.isFinite(v), k);
  });

  it("matches a hand calculation at the high-stage preset", () => {
    // 23.4 kW * 0.96 = 22.464 kW; air 0.66 * 1.2 = 0.792 kg/s; 22.464 / (0.792 * 1.006) = 28.19 K
    const s = simModel({}, "high");
    assert.equal(s.inputKW, 23.4);
    assert.equal(s.heatKW, 22.5);
    assert.equal(s.tempRiseC, 28.2);
    assert.equal(s.supplyTempC, 48.2);
    assert.equal(s.limitOpen, false);
    assert.equal(s.efficiencyPct, 96);
    assert.equal(s.ventLossPct, 4);
    assert.equal(s.exhaustTempC, 43);
    // gas 23.4 * 3.6 / 37.3 = 2.258 m3/h; water 2.258 * 1.53 = 3.455 kg/h; 75 % condensed = 2.59 L/h
    assert.equal(s.condensateLph, 2.6);
  });

  it("matches a hand calculation at the low-stage preset", () => {
    // 23.4 * 0.65 = 15.21 kW in; 14.60 kW useful; air 0.5544 kg/s; rise 14.6016 / 0.55773 = 26.18 K
    const s = simModel({}, "low");
    assert.equal(s.inputKW, 15.2);
    assert.equal(s.heatKW, 14.6);
    assert.equal(s.tempRiseC, 26.2);
    assert.equal(s.limitOpen, false);
  });

  it("less airflow means hotter air, and the limit opens at 75 C", () => {
    const full = simModel({ firingPct: 100, airflowPct: 100 }, "high");
    const half = simModel({ firingPct: 100, airflowPct: 52 }, "high");
    const tripped = simModel({ firingPct: 100, airflowPct: 51 }, "high");
    assert.ok(half.tempRiseC > full.tempRiseC);
    // 28.19 / 0.52 = 54.2 K -> 74.2 C: still heating. 28.19 / 0.51 = 55.3 K -> 75.3 C: limit opens.
    assert.equal(half.limitOpen, false);
    assert.equal(tripped.limitOpen, true);
    assert.equal(tripped.burnerOn, false);
    assert.equal(tripped.heatKW, 0);
    assert.equal(tripped.condensateLph, 0);
    assert.ok(tripped.supplyTempC >= SPEC.limitTempC);
  });

  it("the limit cannot open on low fire within the slider range", () => {
    const s = simModel({ firingPct: 65, airflowPct: 40 }, "low");
    // 14.6016 / (0.3168 * 1.006) = 45.8 K -> 65.8 C
    assert.equal(s.limitOpen, false);
  });

  it("clamps bad input", () => {
    const s = simModel({ firingPct: Number.NaN, airflowPct: 9999 }, "nope");
    assert.equal(s.variant, "high");
    assert.equal(s.firingPct, 40);
    assert.equal(s.airflowPct, 100);
    assert.ok(VARIANTS.low.firingPct < VARIANTS.high.firingPct);
  });

  it("the challenge accepts exactly the states where the limit is open", () => {
    const challenge = (sim) => sim.limitOpen === true;
    assert.equal(challenge(simModel({}, "high")), false);
    assert.equal(challenge(simModel({ airflowPct: 52 }, "high")), false);
    assert.equal(challenge(simModel({ airflowPct: 51 }, "high")), true);
    assert.equal(challenge(simModel({ airflowPct: 40 }, "high")), true);
  });
});
