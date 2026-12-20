import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { SPEC, VARIANTS, simModel } from "./model.mjs";

// independent parallel-path calculation, written out again here
function handRsi(battRsi, depthMm, foamMm) {
  const fixed = 0.03 + 0.11 + 0.1 + 0.08 + 0.12; // 0.44
  const foam = foamMm * 0.0352;
  const bay = fixed + foam + battRsi;
  const stud = fixed + foam + depthMm * 0.0085;
  return 1 / (0.77 / bay + 0.23 / stud);
}

describe("wall-insulation simulation model", () => {
  it("is deterministic and finite", () => {
    for (const v of Object.keys(VARIANTS)) {
      const a = simModel({}, v), b = simModel({}, v);
      assert.deepEqual(a, b);
      for (const [k, val] of Object.entries(a)) if (typeof val === "number") assert.ok(Number.isFinite(val), k);
    }
  });

  it("matches a hand calculation for the 1970s 2x4 wall preset", () => {
    // bay 0.44 + 2.11 = 2.55, stud 0.44 + 0.7565 = 1.1965; U = 0.30196 + 0.19223 = 0.49419; RSI 2.0235
    const s = simModel({}, "old");
    assert.equal(s.outdoorC, -30);
    assert.equal(s.foamMm, 0);
    assert.equal(s.bayPathRsi, 2.55);
    assert.equal(s.studPathRsi, 1.2);
    assert.equal(s.effectiveRsi, 2.02);
    assert.equal(s.rValue, 11.5);
    assert.equal(s.heatLossW, 25.2); // 51 x 0.49419 = 25.20
    assert.equal(s.sheathingC, -25.2); // -30 + 51 x 0.24 / 2.55 = -25.2
    assert.equal(s.dewPointC, 2.7);
    assert.equal(s.sheathingState, "frost");
    assert.equal(s.baySurfaceC, 18.6); // 21 - 51 x 0.12 / 2.55
    assert.equal(s.studSurfaceC, 15.9); // 21 - 51 x 0.12 / 1.1965
    assert.equal(s.emptyBaySurfaceC, 11); // 21 - 51 x 0.12 / 0.61
    assert.equal(s.leastFoamMatch, false);
    assert.ok(Math.abs(handRsi(2.11, 89, 0) - 2.0235) < 0.0005);
  });

  it("matches a hand calculation for the modern 2x6 wall preset", () => {
    // bay 3.96, stud 1.63; U = 0.19444 + 0.14110 = 0.33555; RSI 2.9802
    const s = simModel({}, "modern");
    assert.equal(s.effectiveRsi, 2.98);
    assert.equal(s.rValue, 16.9);
    assert.equal(s.heatLossW, 17.1); // 51 x 0.33555 = 17.11
    assert.equal(s.sheathingC, -26.9); // -30 + 51 x 0.24 / 3.96 = -26.91
    assert.equal(s.baySurfaceC, 19.5);
    assert.equal(s.studSurfaceC, 17.2);
    assert.equal(s.leastFoamMatch, false);
    assert.equal(s.modernRsi, 2.98);
    assert.ok(Math.abs(handRsi(3.52, 140, 0) - 2.9802) < 0.0005);
  });

  it("matches the subject's other check points", () => {
    assert.equal(simModel({ foamMm: 50 }, "old").effectiveRsi, 3.9); // 3.8994
    assert.equal(simModel({ foamMm: 25 }, "old").sheathingC, -13.3); // -30 + 51 x 1.12 / 3.43
    assert.equal(simModel({ foamMm: 25 }, "modern").effectiveRsi, 3.99);
    assert.equal(simModel({ foamMm: 25 }, "modern").heatLossW, 12.8);
  });

  it("more foam always raises the rating, lowers heat loss and warms the sheathing", () => {
    for (const v of Object.keys(VARIANTS)) {
      let prev = null;
      for (let f = SPEC.foamMinMm; f <= SPEC.foamMaxMm; f += SPEC.foamStepMm) {
        const s = simModel({ foamMm: f, outdoorC: -30 }, v);
        if (prev) {
          assert.ok(s.effectiveRsi > prev.effectiveRsi, `${v} rsi at ${f}`);
          assert.ok(s.heatLossW < prev.heatLossW, `${v} loss at ${f}`);
          assert.ok(s.sheathingC > prev.sheathingC, `${v} sheathing at ${f}`);
          assert.ok(s.studSurfaceC >= prev.studSurfaceC, `${v} stud surface at ${f}`);
        }
        prev = s;
      }
    }
  });

  it("colder outdoors means more heat loss and a colder sheathing, at the same rating", () => {
    for (const v of Object.keys(VARIANTS)) {
      let prev = null;
      for (let t = SPEC.outdoorMinC; t <= SPEC.outdoorMaxC; t++) {
        const s = simModel({ outdoorC: t, foamMm: 0 }, v);
        if (prev) {
          assert.ok(s.heatLossW <= prev.heatLossW, `${v} loss at ${t}`);
          assert.ok(s.sheathingC > prev.sheathingC, `${v} sheathing at ${t}`);
          assert.equal(s.effectiveRsi, prev.effectiveRsi);
        }
        prev = s;
      }
    }
  });

  it("deeper batts make the sheathing colder, foam makes it warmer", () => {
    assert.ok(simModel({}, "modern").sheathingC < simModel({}, "old").sheathingC);
    assert.ok(simModel({ foamMm: 25 }, "old").sheathingC > simModel({}, "modern").sheathingC);
  });

  it("the sheathing state follows the dew point", () => {
    assert.equal(simModel({ outdoorC: 0 }, "old").sheathingState, "damp"); // 0 + 21 x 0.24 / 2.55 = 2.0 C
    assert.equal(simModel({ outdoorC: 10 }, "old").sheathingState, "dry"); // 11.0 C
    assert.equal(simModel({ outdoorC: -10 }, "old").sheathingState, "frost");
  });

  it("the challenge accepts exactly 25 mm on the 1970s wall, at any outdoor temperature", () => {
    const challenge = (sim) => sim.leastFoamMatch === true;
    for (let t = SPEC.outdoorMinC; t <= SPEC.outdoorMaxC; t++) {
      for (let f = SPEC.foamMinMm; f <= SPEC.foamMaxMm; f += SPEC.foamStepMm) {
        assert.equal(challenge(simModel({ outdoorC: t, foamMm: f }, "old")), f === 25, `old ${t} C ${f} mm`);
        assert.equal(challenge(simModel({ outdoorC: t, foamMm: f }, "modern")), false, `modern ${t} C ${f} mm`);
      }
    }
    // one step either side
    const below = simModel({ foamMm: 20 }, "old"), at = simModel({ foamMm: 25 }, "old"), above = simModel({ foamMm: 30 }, "old");
    assert.equal(below.matchesModern, false);
    assert.equal(below.effectiveRsi, 2.8);
    assert.equal(at.matchesModern, true);
    assert.equal(at.effectiveRsi, 2.98);
    assert.ok(handRsi(2.11, 89, 25) >= handRsi(3.52, 140, 0));
    assert.ok(handRsi(2.11, 89, 20) < handRsi(3.52, 140, 0));
    assert.equal(above.matchesModern, true);
    assert.equal(above.leastFoamMatch, false); // matches, but 25 mm already did
    assert.ok(at.heatLossW <= simModel({}, "modern").heatLossW);
  });

  it("even 100 mm of foam leaves the sheathing below the dew point at -30 C, as step 7 says", () => {
    // -30 + 51 x (0.24 + 3.52) / (2.55 + 3.52) = -30 + 51 x 3.76 / 6.07 = 1.59, below 2.7
    const s = simModel({ outdoorC: -30, foamMm: 100 }, "old");
    assert.equal(s.sheathingC, 1.6);
    assert.equal(s.belowDewPoint, true);
    assert.equal(s.sheathingState, "damp");
    // 25 mm: -30 + 51 x 1.12 / 3.43 = -13.35
    assert.equal(simModel({ outdoorC: -30, foamMm: 25 }, "old").sheathingC, -13.3);
  });

  it("thermal picture temperatures for the modern wall match the step 4 colours", () => {
    // bay 21 - 51 x 0.12 / 3.96 = 19.45; stud 21 - 51 x 0.12 / 1.63 = 17.25 (shown 17.2 after float rounding)
    const s = simModel({}, "modern");
    assert.equal(s.baySurfaceC, 19.5);
    assert.ok(Math.abs(s.studSurfaceC - 17.2) <= 0.051);
    assert.ok(s.bayHeat > 0.75 && s.bayHeat < 1); // between orange and yellow
    assert.ok(s.studHeat > 0.5 && s.studHeat < 0.75); // between magenta-red and orange
  });

  it("clamps and snaps bad input", () => {
    const s = simModel({ outdoorC: Number.NaN, foamMm: 999 }, "nope");
    assert.equal(s.variant, "old");
    assert.equal(s.outdoorC, -40);
    assert.equal(s.foamMm, 100);
    assert.equal(simModel({ foamMm: -20, outdoorC: 50 }, "old").foamMm, 0);
    assert.equal(simModel({ foamMm: -20, outdoorC: 50 }, "old").outdoorC, 10);
    assert.equal(simModel({ foamMm: 23 }, "old").foamMm, 25);
    assert.equal(simModel({ foamMm: "abc" }, "old").foamMm, 0);
  });
});
