import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { SPEC, VARIANTS, simModel } from "./model.mjs";

// independent calculation, written out again here
const handRsi = (depthMm) => 0.25 + 0.025 * depthMm;
const handR = (depthMm) => handRsi(depthMm) * 5.678;
const near = (a, b, tol = 0.051) => assert.ok(Math.abs(a - b) <= tol, `${a} is not within ${tol} of ${b}`);

describe("attic simulation model", () => {
  it("is deterministic and finite", () => {
    for (const v of Object.keys(VARIANTS)) {
      const a = simModel({}, v), b = simModel({}, v);
      assert.deepEqual(a, b);
      for (const [k, val] of Object.entries(a)) if (typeof val === "number") assert.ok(Number.isFinite(val), k);
    }
  });

  it("matches a hand calculation for the 1970s attic preset", () => {
    // 0.25 + 0.025 x 150 = 4.00; 4.00 x 5.678 = 22.7; 51 / 4.00 = 12.75 W/m2; x 100 m2 = 1275 W
    const s = simModel({}, "old");
    assert.equal(s.depthMm, 150);
    assert.equal(s.outdoorC, -30);
    assert.equal(s.totalRsi, 4);
    assert.equal(s.rValue, 22.7);
    near(s.heatLossW, 12.75);
    assert.equal(s.ceilingLossW, 1275);
    assert.equal(s.leakLs, 20);
    assert.equal(s.leakW, 1224); // 1.2 x 20 x 51
    assert.equal(s.ventAreaM2, 0.33); // 100 / 300
    near(s.lidC, 17.8, 0.06); // 21 - 51 x 0.25 / 4.00 = 17.81
    assert.equal(s.meetsR50, false);
    assert.equal(s.leastDepthR50, false);
  });

  it("matches a hand calculation for the modern attic preset", () => {
    // 0.25 + 0.025 x 400 = 10.25; x 5.678 = 58.2; 51 / 10.25 = 4.98 W/m2; x 100 = 498 W
    const s = simModel({}, "modern");
    assert.equal(s.depthMm, 400);
    assert.equal(s.totalRsi, 10.25);
    assert.equal(s.rValue, 58.2);
    assert.equal(s.heatLossW, 5);
    assert.equal(s.ceilingLossW, 498);
    assert.equal(s.leakLs, 5);
    assert.equal(s.leakW, 306); // 1.2 x 5 x 51
    assert.equal(s.meetsR50, true);
    assert.equal(s.leastDepthR50, false); // the challenge is for the 1970s attic
  });

  it("matches the subject's other check points", () => {
    const s = simModel({ depthMm: 350 }, "old");
    assert.equal(s.totalRsi, 9); // 0.25 + 8.75
    assert.equal(s.rValue, 51.1);
    assert.equal(s.heatLossW, 5.7); // 51 / 9 = 5.67
    assert.equal(s.ceilingLossW, 567);
    assert.equal(simModel({ depthMm: 600 }, "old").totalRsi, 15.25);
    assert.equal(simModel({ depthMm: 50 }, "old").totalRsi, 1.5);
  });

  it("deeper insulation always raises the rating and lowers heat loss, and leaves the air leak alone", () => {
    for (const v of Object.keys(VARIANTS)) {
      let prev = null;
      for (let d = SPEC.depthMinMm; d <= SPEC.depthMaxMm; d += SPEC.depthStepMm) {
        const s = simModel({ depthMm: d, outdoorC: -30 }, v);
        assert.equal(s.totalRsi, Math.round(handRsi(d) * 100) / 100);
        if (prev) {
          assert.ok(s.totalRsi > prev.totalRsi, `${v} rsi at ${d}`);
          assert.ok(s.rValue > prev.rValue, `${v} R at ${d}`);
          assert.ok(s.ceilingLossW < prev.ceilingLossW, `${v} loss at ${d}`);
          assert.equal(s.leakW, prev.leakW);
        }
        prev = s;
      }
    }
  });

  it("colder outdoors means more heat loss and more heat carried by leaking air, at the same rating", () => {
    for (const v of Object.keys(VARIANTS)) {
      let prev = null;
      for (let t = SPEC.outdoorMinC; t <= SPEC.outdoorMaxC; t++) {
        const s = simModel({ outdoorC: t }, v);
        if (prev) {
          assert.ok(s.ceilingLossW < prev.ceilingLossW, `${v} loss at ${t}`);
          assert.ok(s.leakW < prev.leakW, `${v} leak at ${t}`);
          assert.equal(s.totalRsi, prev.totalRsi);
        }
        prev = s;
      }
    }
  });

  it("the leaky 1970s ceiling loses about as much heat by air as through its insulation", () => {
    const s = simModel({}, "old");
    assert.ok(Math.abs(s.leakW - s.ceilingLossW) < 100); // 1224 against 1275
    const m = simModel({}, "modern");
    assert.ok(m.leakW < s.leakW / 3);
    // topping up the old attic to 400 mm does not touch its leak
    assert.equal(simModel({ depthMm: 400 }, "old").leakW, 1224);
    assert.equal(simModel({ depthMm: 400 }, "old").ceilingLossW, 498);
  });

  it("the challenge accepts exactly 350 mm on the 1970s attic, at any outdoor temperature", () => {
    const challenge = (sim) => sim.leastDepthR50 === true;
    for (let t = SPEC.outdoorMinC; t <= SPEC.outdoorMaxC; t++) {
      for (let d = SPEC.depthMinMm; d <= SPEC.depthMaxMm; d += SPEC.depthStepMm) {
        assert.equal(challenge(simModel({ outdoorC: t, depthMm: d }, "old")), d === 350, `old ${t} C ${d} mm`);
        assert.equal(challenge(simModel({ outdoorC: t, depthMm: d }, "modern")), false, `modern ${t} C ${d} mm`);
      }
    }
    // one step either side
    const below = simModel({ depthMm: 325 }, "old"), at = simModel({ depthMm: 350 }, "old"), above = simModel({ depthMm: 375 }, "old");
    assert.equal(below.meetsR50, false);
    assert.equal(below.rValue, 47.6); // 8.375 x 5.678 = 47.55
    assert.equal(below.totalRsi, 8.38);
    assert.equal(at.meetsR50, true);
    assert.equal(at.rValue, 51.1);
    assert.equal(above.meetsR50, true);
    assert.equal(above.leastDepthR50, false); // reaches R-50, but 350 mm already did
    assert.ok(handR(350) >= 50 && handR(325) < 50);
    // the mark itself: R-50 is RSI 8.806, which needs 342 mm
    assert.ok(Math.abs(50 / 5.678 - 8.806) < 0.001);
    assert.ok(Math.abs((50 / 5.678 - 0.25) / 0.025 - 342.2) < 0.1);
  });

  it("clamps and snaps bad input", () => {
    const s = simModel({ outdoorC: Number.NaN, depthMm: 9999 }, "nope");
    assert.equal(s.variant, "old");
    assert.equal(s.outdoorC, -40);
    assert.equal(s.depthMm, 600);
    assert.equal(simModel({ depthMm: -20, outdoorC: 50 }, "old").depthMm, 50);
    assert.equal(simModel({ depthMm: -20, outdoorC: 50 }, "old").outdoorC, 10);
    assert.equal(simModel({ depthMm: 160 }, "old").depthMm, 150);
    assert.equal(simModel({ depthMm: 340 }, "old").depthMm, 350);
    assert.equal(simModel({ depthMm: "abc" }, "old").depthMm, 50);
    assert.equal(simModel({ outdoorC: 10 }, "old").heatLossW, 2.8); // 11 / 4 = 2.75
  });
});
