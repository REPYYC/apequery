import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { BASE_VARIANT, SPEC, VARIANTS, simModel } from "./model.mjs";

const FLOWS = Array.from({ length: 51 }, (_, i) => i * 0.5); // 0 to 25 L/min
const INLETS = Array.from({ length: 19 }, (_, i) => i + 2); // 2 to 20 C

describe("tankless simulation model", () => {
  it("is deterministic and finite over the whole slider grid", () => {
    assert.deepEqual(simModel({}, "winter"), simModel({}, "winter"));
    for (const flowLpm of FLOWS) for (const inletC of INLETS) {
      const s = simModel({ flowLpm, inletC }, "winter");
      for (const [k, v] of Object.entries(s)) if (typeof v === "number") assert.ok(Number.isFinite(v), `${k} at ${flowLpm}, ${inletC}`);
    }
  });

  it("matches a hand calculation at the winter preset", () => {
    // rise 49 - 4 = 45 K; 8 / 60 x 4.186 x 45 = 25.116 kW into the water
    // gas input 25.116 / 0.95 = 26.44 kW; 25.116 / 55.385 = 45.3 % of full fire
    // most flow at the set point: 55.385 x 60 / (4.186 x 45) = 3323.1 / 188.37 = 17.64 L/min
    const s = simModel({}, "winter");
    assert.equal(s.flowLpm, 8);
    assert.equal(s.inletC, 4);
    assert.equal(s.riseC, 45);
    assert.equal(s.heatKW, 25.1);
    assert.equal(s.inputKW, 26.4);
    assert.equal(s.firingPct, 45);
    assert.equal(s.outletC, 49);
    assert.equal(s.maxFlowLpm, 17.6);
    assert.equal(s.maxHeatKW, 55.4);
    assert.equal(s.firing, true);
    assert.equal(s.shortfall, false);
  });

  it("matches a hand calculation at the summer preset", () => {
    // rise 49 - 15 = 34 K; 8 / 60 x 4.186 x 34 = 18.977 kW; input 19.975 kW; 18.977 / 55.385 = 34.3 %
    // most flow at the set point: 3323.1 / (4.186 x 34) = 3323.1 / 142.324 = 23.35 L/min
    const s = simModel({}, "summer");
    assert.equal(s.inletC, 15);
    assert.equal(s.heatKW, 19);
    assert.equal(s.inputKW, 20);
    assert.equal(s.firingPct, 34);
    assert.equal(s.outletC, 49);
    assert.equal(s.maxFlowLpm, 23.3);
    assert.equal(s.shortfall, false);
  });

  it("more flow needs more heat, until the burner runs out", () => {
    let last = -1;
    for (const flowLpm of FLOWS) {
      const s = simModel({ flowLpm, inletC: 4 }, "winter");
      assert.ok(s.heatKW >= last, `heat falls at ${flowLpm}`);
      assert.ok(s.heatKW <= s.maxHeatKW);
      last = s.heatKW;
    }
    // past the limit, each extra bit of flow leaves cooler
    const a = simModel({ flowLpm: 18, inletC: 4 }), b = simModel({ flowLpm: 21, inletC: 4 }), c = simModel({ flowLpm: 25, inletC: 4 });
    assert.ok(a.outletC > b.outletC && b.outletC > c.outletC);
    // 4 + 55.385 / (25 / 60 x 4.186) = 4 + 31.75 = 35.8 C
    assert.equal(c.outletC, 35.8);
  });

  it("colder incoming water needs more heat and allows less flow", () => {
    let lastHeat = Infinity, lastMax = 0;
    for (const inletC of INLETS) {
      const s = simModel({ flowLpm: 8, inletC }, "winter");
      assert.ok(s.heatKW < lastHeat, `heat does not fall at ${inletC}`);
      assert.ok(s.maxFlowLpm > lastMax, `max flow does not rise at ${inletC}`);
      lastHeat = s.heatKW; lastMax = s.maxFlowLpm;
    }
  });

  it("the winter limit sits between 17.5 and 18 L/min", () => {
    // 17.5 / 60 x 188.37 = 54.94 kW, under 55.385: holds 49 C at 99 % fire
    const holds = simModel({ flowLpm: 17.5, inletC: 4 }, "winter");
    assert.equal(holds.shortfall, false);
    assert.equal(holds.outletC, 49);
    assert.equal(holds.firingPct, 99);
    // 18 / 60 x 188.37 = 56.51 kW, over 55.385: outlet 4 + 55.385 / (0.3 x 4.186) = 4 + 44.10 = 48.1 C
    const short = simModel({ flowLpm: 18, inletC: 4 }, "winter");
    assert.equal(short.shortfall, true);
    assert.equal(short.outletC, 48.1);
    assert.equal(short.firingPct, 100);
    assert.equal(short.heatKW, 55.4);
    assert.equal(short.inputKW, 58.3);
  });

  it("the summer limit sits between 23 and 23.5 L/min", () => {
    // 23 / 60 x 142.324 = 54.56 kW: holds. 23.5 / 60 x 142.324 = 55.74 kW: short.
    // outlet 15 + 55.385 / (23.5 / 60 x 4.186) = 15 + 33.78 = 48.8 C
    assert.equal(simModel({ flowLpm: 23 }, "summer").shortfall, false);
    const short = simModel({ flowLpm: 23.5 }, "summer");
    assert.equal(short.shortfall, true);
    assert.equal(short.outletC, 48.8);
  });

  it("a trickle does not fire the burner", () => {
    const off = simModel({ flowLpm: 1.5, inletC: 4 }, "winter");
    assert.equal(off.firing, false);
    assert.equal(off.heatKW, 0);
    assert.equal(off.firingPct, 0);
    assert.equal(off.outletC, 4);
    assert.equal(off.flameNorm, 0);
    assert.equal(off.fanNorm, 0);
    // 2 / 60 x 188.37 = 6.279 kW; 6.279 / 55.385 = 11.3 %
    const on = simModel({ flowLpm: 2, inletC: 4 }, "winter");
    assert.equal(on.firing, true);
    assert.equal(on.heatKW, 6.3);
    assert.equal(on.firingPct, 11);
    assert.equal(on.outletC, 49);
    const none = simModel({ flowLpm: 0, inletC: 4 }, "winter");
    assert.equal(none.status, "Standby, no flow");
    assert.equal(none.outletC, 4);
  });

  it("the burner can always turn down far enough within the slider range", () => {
    // smallest need while firing: 2 / 60 x 4.186 x (49 - 20) = 4.05 kW; lowest output 3.5 x 0.95 = 3.325 kW
    const least = simModel({ flowLpm: 2, inletC: 20 }, "summer");
    assert.equal(least.heatKW, 4);
    for (const flowLpm of FLOWS) for (const inletC of INLETS) {
      const s = simModel({ flowLpm, inletC }, "winter");
      if (s.firing) assert.ok(s.inputKW >= SPEC.minInputKW, `below minimum fire at ${flowLpm}, ${inletC}`);
    }
  });

  it("the outlet reads below the set point exactly when the burner is short", () => {
    for (const flowLpm of FLOWS) for (const inletC of INLETS) {
      const s = simModel({ flowLpm, inletC }, "winter");
      if (!s.firing) { assert.equal(s.shortfall, false); assert.equal(s.outletC, inletC); continue; }
      assert.equal(s.shortfall, s.outletC < SPEC.setPointC, `at ${flowLpm}, ${inletC}`);
      assert.equal(s.shortfall, flowLpm > s.maxFlowLpm, `max flow disagrees at ${flowLpm}, ${inletC}`);
      assert.ok(s.warmNorm >= 0 && s.warmNorm <= 1 && s.flameNorm >= 0 && s.flameNorm <= 1 && s.fanNorm <= 1 && s.flowNorm <= 1);
    }
  });

  it("the readout shows 100 % only when the burner is short", () => {
    // 18 / 60 x 4.186 x (49 - 5) = 55.256 kW, under 55.385: still holds 49 C at 99.77 % of full fire
    const near = simModel({ flowLpm: 18, inletC: 5 }, "winter");
    assert.equal(near.shortfall, false);
    assert.equal(near.outletC, 49);
    assert.equal(near.heatKW, 55.3);
    assert.equal(near.firingPct, 99);
    for (const flowLpm of FLOWS) for (const inletC of INLETS) {
      const s = simModel({ flowLpm, inletC }, "winter");
      assert.equal(s.firingPct === 100, s.shortfall, `100 % disagrees with shortfall at ${flowLpm}, ${inletC}`);
    }
  });

  it("clamps bad input and snaps to the slider grid", () => {
    const s = simModel({ flowLpm: Number.NaN, inletC: 9999 }, "nope");
    assert.equal(s.variant, BASE_VARIANT);
    assert.equal(s.flowLpm, 0);
    assert.equal(s.inletC, 20);
    const t = simModel({ flowLpm: -5, inletC: -40 }, "summer");
    assert.equal(t.flowLpm, 0);
    assert.equal(t.inletC, 2);
    const u = simModel({ flowLpm: 400, inletC: 7.4 }, "winter");
    assert.equal(u.flowLpm, 25);
    assert.equal(u.inletC, 7);
    assert.equal(simModel({ flowLpm: 8.26 }, "winter").flowLpm, 8.5);
    assert.ok(VARIANTS.winter.inletC < VARIANTS.summer.inletC);
  });

  it("the challenge accepts exactly the states where the burner is short", () => {
    const challenge = (sim) => sim.shortfall === true;
    assert.equal(challenge(simModel({}, "winter")), false);
    assert.equal(challenge(simModel({ flowLpm: 17.5 }, "winter")), false);
    assert.equal(challenge(simModel({ flowLpm: 18 }, "winter")), true);
    assert.equal(challenge(simModel({ flowLpm: 25 }, "winter")), true);
    assert.equal(challenge(simModel({}, "summer")), false);
    assert.equal(challenge(simModel({ flowLpm: 23 }, "summer")), false);
    assert.equal(challenge(simModel({ flowLpm: 23.5 }, "summer")), true);
    // lowering the incoming temperature instead of raising the flow also gets there in summer
    assert.equal(challenge(simModel({ flowLpm: 18, inletC: 4 }, "summer")), true);
    assert.equal(challenge(simModel({ flowLpm: 0 }, "winter")), false);
  });
});
