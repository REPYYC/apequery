import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { BASE_VARIANT, SPEC, VARIANTS, simModel } from "./model.mjs";

describe("hrv simulation model", () => {
  it("is deterministic and finite across the whole slider grid", () => {
    assert.deepEqual(simModel({}, "winter"), simModel({}, "winter"));
    for (const name of Object.keys(VARIANTS)) {
      for (let t = SPEC.outdoorMinC; t <= SPEC.outdoorMaxC; t++) {
        for (let f = SPEC.flowMinLs; f <= SPEC.flowMaxLs; f += SPEC.flowStepLs) {
          const s = simModel({ outdoorC: t, airflowLs: f }, name);
          for (const [k, v] of Object.entries(s)) if (typeof v === "number") assert.ok(Number.isFinite(v), `${k} at ${t} C, ${f} L/s`);
          assert.ok(!Object.is(s.heatRecoveredKW, -0));
        }
      }
    }
  });

  it("matches a hand calculation at the winter preset", () => {
    // effectiveness 0.75 at 60 L/s; supply = -5 + 0.75 * (21 - -5) = -5 + 19.5 = 14.5 C
    // exhaust = 21 - 19.5 = 1.5 C; mass flow = 0.060 m3/s * 1.2 kg/m3 = 0.072 kg/s
    // heat recovered = 0.072 * 1.006 * 19.5 = 1.412 kW; without a core 0.072 * 1.006 * 26 = 1.883 kW
    const s = simModel({}, "winter");
    assert.equal(s.outdoorC, -5);
    assert.equal(s.airflowLs, 60);
    assert.equal(s.recoveredPct, 75);
    assert.equal(s.supplyTempC, 14.5);
    assert.equal(s.exhaustTempC, 1.5);
    assert.equal(s.massFlowKgS, 0.072);
    assert.equal(s.heatRecoveredKW, 1.41);
    assert.equal(s.ventLoadKW, 1.88);
    assert.equal(s.cooling, false);
    assert.equal(s.condensing, true); // 1.5 C is below the 5 C indoor dew point
    assert.equal(s.defrostOn, false);
    assert.equal(s.defrostPct, 0);
    assert.equal(s.avgFreshLs, 60);
    assert.equal(s.fanNorm, 0.6);
  });

  it("matches a hand calculation at the summer preset", () => {
    // supply = 25 + 0.75 * (21 - 25) = 25 - 3 = 22 C; exhaust = 21 + 3 = 24 C
    // heat = 0.072 * 1.006 * (22 - 25) = -0.217 kW: the core takes heat out of the incoming air
    const s = simModel({}, "summer");
    assert.equal(s.outdoorC, 25);
    assert.equal(s.recoveredPct, 75);
    assert.equal(s.supplyTempC, 22);
    assert.equal(s.exhaustTempC, 24);
    assert.equal(s.heatRecoveredKW, -0.22);
    assert.equal(s.ventLoadKW, -0.29);
    assert.equal(s.cooling, true);
    assert.equal(s.condensing, false);
    assert.equal(s.defrostOn, false);
  });

  it("the share recovered equals heat recovered over heat without a core", () => {
    for (const f of [20, 60, 100]) {
      const raw = (f / 1000) * SPEC.airDensity * SPEC.airCp; // kW per K
      const s = simModel({ outdoorC: -20, airflowLs: f }, "winter");
      const eff = s.recoveredPct / 100;
      assert.ok(Math.abs(s.heatRecoveredKW - raw * eff * 41) < 0.006);
      assert.ok(Math.abs(s.heatRecoveredKW / s.ventLoadKW - eff) < 0.005);
      // what the fresh air gains, the stale air loses (balanced flows)
      assert.ok(Math.abs((s.supplyTempC - s.outdoorC) - (SPEC.indoorC - s.exhaustTempC)) < 0.11);
    }
  });

  it("colder outdoors means more heat recovered and colder fresh air, at every airflow", () => {
    for (let f = SPEC.flowMinLs; f <= SPEC.flowMaxLs; f += SPEC.flowStepLs) {
      let prev = simModel({ outdoorC: SPEC.outdoorMaxC, airflowLs: f }, "winter");
      for (let t = SPEC.outdoorMaxC - 1; t >= SPEC.outdoorMinC; t--) {
        const s = simModel({ outdoorC: t, airflowLs: f }, "winter");
        assert.ok(s.supplyTempC <= prev.supplyTempC, `supply at ${t}`);
        assert.ok(s.heatRecoveredKW >= prev.heatRecoveredKW, `heat at ${t}`);
        assert.ok(s.exhaustTempC <= prev.exhaustTempC, `exhaust at ${t}`);
        assert.ok(s.defrostPct >= prev.defrostPct, `defrost at ${t}`);
        assert.equal(s.recoveredPct, prev.recoveredPct); // the share depends on airflow only
        prev = s;
      }
    }
  });

  it("more airflow means more heat moved but a smaller share recovered", () => {
    // 20 L/s: 79 %; 60 L/s: 75 %; 100 L/s: 71 %
    assert.equal(simModel({ airflowLs: 20 }, "winter").recoveredPct, 79);
    assert.equal(simModel({ airflowLs: 100 }, "winter").recoveredPct, 71);
    let prev = simModel({ outdoorC: -20, airflowLs: SPEC.flowMinLs }, "winter");
    for (let f = SPEC.flowMinLs + SPEC.flowStepLs; f <= SPEC.flowMaxLs; f += SPEC.flowStepLs) {
      const s = simModel({ outdoorC: -20, airflowLs: f }, "winter");
      assert.ok(s.recoveredPct < prev.recoveredPct);
      assert.ok(s.supplyTempC < prev.supplyTempC);
      assert.ok(s.heatRecoveredKW > prev.heatRecoveredKW);
      assert.ok(s.fanNorm > prev.fanNorm);
      prev = s;
    }
    // 100 L/s at -35 C: supply = -35 + 0.71 * 56 = 4.76 C; heat = 0.12 * 1.006 * 39.76 = 4.80 kW
    const cold = simModel({ outdoorC: -35, airflowLs: 100 }, "winter");
    assert.equal(cold.supplyTempC, 4.8);
    assert.equal(cold.heatRecoveredKW, 4.8);
    assert.equal(cold.defrostPct, 25);
    assert.equal(cold.avgFreshLs, 75);
  });

  it("defrost starts at exactly -10 C, one slider step either side", () => {
    const above = simModel({ outdoorC: -9 }, "winter");
    const at = simModel({ outdoorC: -10 }, "winter");
    // -9 C: supply = -9 + 0.75 * 30 = 13.5 C, exhaust = -1.5 C, no defrost
    assert.equal(above.defrostOn, false);
    assert.equal(above.supplyTempC, 13.5);
    assert.equal(above.avgFreshLs, 60);
    // -10 C: supply = -10 + 0.75 * 31 = 13.25 C; defrost 10 % of the time, so 60 * 0.9 = 54 L/s on average
    assert.equal(at.defrostOn, true);
    assert.equal(at.defrostPct, 10);
    assert.equal(at.avgFreshLs, 54);
    assert.equal(at.supplyTempC, 13.3); // 13.25, shown to one decimal
    // -20 C: 10 + 0.6 * 10 = 16 %, so 60 * 0.84 = 50.4 L/s; heat = 0.072 * 1.006 * 30.75 = 2.23 kW
    const deep = simModel({ outdoorC: -20 }, "winter");
    assert.equal(deep.defrostPct, 16);
    assert.equal(deep.avgFreshLs, 50.4);
    assert.equal(deep.heatRecoveredKW, 2.23);
  });

  it("the assumptions agree: at the frost set point the exhaust is below freezing at every airflow", () => {
    for (let f = SPEC.flowMinLs; f <= SPEC.flowMaxLs; f += SPEC.flowStepLs) {
      // warmest case is the lowest effectiveness: 21 - 0.71 * 31 = -1.0 C
      assert.ok(simModel({ outdoorC: SPEC.defrostStartC, airflowLs: f }, "winter").exhaustTempC < 0);
      // and well above freezing outdoors there is no frost risk in the model's own numbers
      assert.ok(simModel({ outdoorC: 0, airflowLs: f }, "winter").exhaustTempC > 0);
    }
    // water starts to condense a little below 0 C outdoors: at -1 C the exhaust is 21 - 0.75 * 22 = 4.5 C
    assert.equal(simModel({ outdoorC: 0 }, "winter").condensing, false);
    assert.equal(simModel({ outdoorC: -1 }, "winter").condensing, true);
  });

  it("on a summer day the stale air warms in the core and nothing condenses", () => {
    // 25 C outside, 60 L/s: exhaust = 21 - 0.75 * (21 - 25) = 21 + 3 = 24 C, above the 5 C indoor dew point
    for (const name of Object.keys(VARIANTS)) {
      const s = simModel({ outdoorC: 25, airflowLs: 60 }, name);
      assert.equal(s.exhaustTempC, 24);
      assert.ok(s.exhaustTempC > s.indoorC);
      assert.equal(s.condensing, false);
      assert.equal(s.defrostOn, false);
    }
    // the drain is dry at every airflow whenever it is warmer outside than in
    for (let f = SPEC.flowMinLs; f <= SPEC.flowMaxLs; f += SPEC.flowStepLs) {
      for (let t = SPEC.indoorC + 1; t <= SPEC.outdoorMaxC; t++) assert.equal(simModel({ outdoorC: t, airflowLs: f }, "summer").condensing, false);
    }
  });

  it("heat recovered is the rate while fresh air flows; defrost cuts the time average by the defrost share", () => {
    const avg = (s) => s.heatRecoveredKW * (1 - s.defrostPct / 100);
    const above = simModel({ outdoorC: -9 }, "winter");
    const at = simModel({ outdoorC: -10 }, "winter");
    // -9 C: 0.072 * 1.006 * 0.75 * 30 = 1.630 kW, no defrost, so the average is the same
    assert.equal(above.heatRecoveredKW, 1.63);
    assert.equal(avg(above), 1.63);
    // -10 C: 0.072 * 1.006 * 0.75 * 31 = 1.684 kW while fresh air flows; averaged over 10 % defrost 1.684 * 0.9 = 1.516 kW
    assert.equal(at.heatRecoveredKW, 1.68);
    assert.ok(Math.abs(avg(at) - 1.516) < 0.006);
    // so the rate rises across the set point while the time average dips, at every airflow
    for (let f = SPEC.flowMinLs; f <= SPEC.flowMaxLs; f += SPEC.flowStepLs) {
      const a = simModel({ outdoorC: -9, airflowLs: f }, "winter"), b = simModel({ outdoorC: -10, airflowLs: f }, "winter");
      assert.ok(b.heatRecoveredKW > a.heatRecoveredKW, `rate at ${f}`);
      assert.ok(avg(b) < avg(a), `average at ${f}`);
    }
    // above the indoor temperature the core takes heat out of the fresh air instead: the figure is negative
    assert.ok(simModel({ outdoorC: 22 }, "summer").heatRecoveredKW < 0);
    assert.equal(simModel({ outdoorC: 21 }, "summer").heatRecoveredKW, 0);
  });

  it("clamps bad input", () => {
    const s = simModel({ outdoorC: Number.NaN, airflowLs: 9999 }, "nope");
    assert.equal(s.variant, BASE_VARIANT);
    assert.equal(s.outdoorC, VARIANTS.winter.outdoorC);
    assert.equal(s.airflowLs, 100);
    assert.equal(simModel({ outdoorC: -400, airflowLs: -3 }, "summer").outdoorC, -35);
    assert.equal(simModel({ outdoorC: -400, airflowLs: -3 }, "summer").airflowLs, 20);
    assert.equal(simModel({ outdoorC: 99, airflowLs: 64 }, "summer").outdoorC, 30);
    assert.equal(simModel({ outdoorC: 99, airflowLs: 64 }, "summer").airflowLs, 60);
    assert.equal(simModel({ outdoorC: "cold", airflowLs: null }, "summer").outdoorC, 25);
    assert.equal(simModel(null, "summer").airflowLs, 60);
    assert.equal(simModel({ outdoorC: Infinity }, "winter").outdoorC, -5);
  });

  it("the challenge accepts exactly the states where defrost is on, from either variant", () => {
    const challenge = (sim) => sim.defrostOn === true;
    for (const name of Object.keys(VARIANTS)) {
      assert.equal(challenge(simModel({}, name)), false);
      assert.equal(challenge(simModel({ outdoorC: -9 }, name)), false);
      assert.equal(challenge(simModel({ outdoorC: -10 }, name)), true);
      assert.equal(challenge(simModel({ outdoorC: -35 }, name)), true);
      for (let f = SPEC.flowMinLs; f <= SPEC.flowMaxLs; f += SPEC.flowStepLs) {
        assert.equal(challenge(simModel({ outdoorC: -10, airflowLs: f }, name)), true);
        assert.equal(challenge(simModel({ outdoorC: -9, airflowLs: f }, name)), false);
      }
    }
  });
});
