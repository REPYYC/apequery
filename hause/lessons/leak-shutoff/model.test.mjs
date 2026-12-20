import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { SPEC, VARIANTS, simModel } from "./model.mjs";

const challenge = (sim) => sim.valveFitted === true && sim.leakLpm === 20 && sim.distanceM >= 3.2 && sim.releasedL < 100;

describe("leak-shutoff simulation model", () => {
  it("is deterministic and finite", () => {
    for (const v of Object.keys(VARIANTS)) {
      const a = simModel({}, v), b = simModel({}, v);
      assert.deepEqual(a, b);
      for (const [k, x] of Object.entries(a)) if (typeof x === "number") assert.ok(Number.isFinite(x), k);
    }
  });

  it("matches a hand calculation at the valve preset", () => {
    // t = pi x 0.003 x 1^2 / (20 / 60000) = 0.0094248 / 0.00033333 = 28.27 s
    // out = 20 / 60 x (28.27 + 10) = 12.76 L; area = 0.01276 / 0.003 = 4.25 m2
    const s = simModel({}, "valve");
    assert.equal(s.leakLpm, 20);
    assert.equal(s.distanceM, 1);
    assert.equal(s.wetS, 28);
    assert.equal(s.releasedL, 12.8);
    assert.equal(s.areaM2, 4.3);
    assert.equal(s.floorFull, false);
    assert.equal(s.stopAfterS, 38);
    // r = sqrt(4.253 / pi) = 1.163 m, a little past the sensor at 1 m
    assert.equal(s.wetRadiusM, 1.163);
  });

  it("matches a hand calculation at the sensors-only preset", () => {
    // out = 20 / 60 x (28.27 + 7200) = 2409.4 L; 2.4094 / 0.003 = 803 m2, more than the 100 m2 floor
    const s = simModel({}, "sensors");
    assert.equal(s.wetS, 28);
    assert.equal(s.releasedL, 2409);
    assert.equal(s.floorFull, true);
    assert.equal(s.areaM2, 100);
    assert.equal(s.valveFitted, false);
  });

  it("matches the 3 m check from the spec", () => {
    // t = pi x 0.003 x 9 / 0.00033333 = 254.5 s; out = 0.33333 x 264.47 = 88.16 L; 0.08816 / 0.003 = 29.39 m2
    const s = simModel({ distanceM: 3 }, "valve");
    assert.equal(s.wetS, 254);
    assert.equal(s.releasedL, 88.2);
    assert.equal(s.areaM2, 29.4);
  });

  it("a bigger leak reaches the sensor sooner and lets out a little more with the valve", () => {
    let prev = simModel({ leakLpm: 5 }, "valve");
    for (let q = 6; q <= 45; q++) {
      const s = simModel({ leakLpm: q }, "valve");
      assert.ok(s.wetS <= prev.wetS, `wet time at ${q}`);
      assert.ok(s.releasedL > prev.releasedL, `water out at ${q}`);
      prev = s;
    }
    // the water out before the sensor gets wet is the circle's volume, pi x d x D^2 = 9.42 L at 1 m, for any leak
    for (const q of [5, 20, 45]) {
      const s = simModel({ leakLpm: q }, "valve");
      assert.ok(Math.abs(s.releasedL - (9.4248 + (q / 60) * 10)) < 0.06, `volume at ${q}`);
    }
  });

  it("a farther sensor takes longer and lets out more", () => {
    for (const v of Object.keys(VARIANTS)) {
      let prev = simModel({ distanceM: 0.3 }, v);
      for (let k = 4; k <= 40; k++) {
        const s = simModel({ distanceM: k / 10 }, v);
        assert.ok(s.wetS >= prev.wetS, `${v} wet time at ${k / 10}`);
        assert.ok(s.releasedL >= prev.releasedL, `${v} water out at ${k / 10}`);
        prev = s;
      }
    }
  });

  it("with the valve the floor never fills; without it, it always does", () => {
    const worst = simModel({ leakLpm: 45, distanceM: 4 }, "valve");
    // pi x 0.003 x 16 x 1000 + 0.75 x 10 = 150.8 + 7.5 = 158.3 L; 52.8 m2
    assert.equal(worst.releasedL, 158.3);
    assert.equal(worst.floorFull, false);
    const least = simModel({ leakLpm: 5, distanceM: 0.3 }, "sensors");
    // t = 0.00084823 / 0.000083333 = 10.18 s; 5 / 60 x (10.18 + 7200) = 600.8 L; 200 m2
    assert.equal(least.releasedL, 600.8);
    assert.equal(least.floorFull, true);
  });

  it("the challenge is met at 3.2 m and not one step either side", () => {
    // 3.2 m: 0.33333 x (289.5 + 10) = 99.84 L. 3.3 m: 0.33333 x (307.9 + 10) = 105.97 L.
    const at = simModel({ leakLpm: 20, distanceM: 3.2 }, "valve");
    const past = simModel({ leakLpm: 20, distanceM: 3.3 }, "valve");
    const short = simModel({ leakLpm: 20, distanceM: 3.1 }, "valve");
    assert.equal(at.releasedL, 99.8);
    assert.equal(past.releasedL, 106);
    assert.equal(challenge(at), true);
    assert.equal(challenge(past), false);
    assert.equal(challenge(short), false);
    assert.ok(short.releasedL < SPEC.limitL);
    // the leak must be 20 L/min: one step either side does not count
    assert.equal(challenge(simModel({ leakLpm: 19, distanceM: 3.2 }, "valve")), false);
    assert.equal(challenge(simModel({ leakLpm: 21, distanceM: 3.2 }, "valve")), false);
    // neither preset opens with the challenge met
    assert.equal(challenge(simModel({}, "valve")), false);
    assert.equal(challenge(simModel({}, "sensors")), false);
  });

  it("no placement meets the challenge without the valve", () => {
    for (let k = 3; k <= 40; k++) {
      const s = simModel({ leakLpm: 20, distanceM: k / 10 }, "sensors");
      assert.ok(s.releasedL > 2400, `water out at ${k / 10}`);
      assert.equal(challenge(s), false);
    }
  });

  it("clamps bad input", () => {
    const s = simModel({ leakLpm: Number.NaN, distanceM: 99 }, "nope");
    assert.equal(s.variant, "valve");
    assert.equal(s.leakLpm, 5);
    assert.equal(s.distanceM, 4);
    const t = simModel({ leakLpm: 1e9, distanceM: -3 }, "sensors");
    assert.equal(t.leakLpm, 45);
    assert.equal(t.distanceM, 0.3);
    for (const [k, x] of Object.entries(t)) if (typeof x === "number") assert.ok(Number.isFinite(x), k);
  });
});
