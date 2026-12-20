import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { CLEAR_FACTOR, FANS, SPEC, VARIANTS, simModel } from "./model.mjs";

// the challenge predicate, exactly as build.mjs gives it to the page
const challenge = (sim) => sim.clearMin <= 12 && sim.longestOk === true;

describe("bath-fan simulation model", () => {
  it("is deterministic and finite", () => {
    for (const v of Object.keys(VARIANTS)) {
      const a = simModel({}, v), b = simModel({}, v);
      assert.deepEqual(a, b);
      for (const [k, x] of Object.entries(a)) if (typeof x === "number") assert.ok(Number.isFinite(x), v + " " + k);
    }
  });

  it("uses ln(14.5 / 3.7) for the clearing factor", () => {
    // (21.8 - 7.3) / (11 - 7.3) = 3.91892; ln = 1.36582
    assert.ok(Math.abs(CLEAR_FACTOR - 1.36582) < 1e-5);
  });

  it("matches a hand calculation at the basic fan preset", () => {
    // A = 0.00762 x 12 = 0.09144, B = 100 / 35 = 2.85714
    // Q = (sqrt(8.16327 + 36.576) - 2.85714) / 0.18288 = (6.68874 - 2.85714) / 0.18288 = 20.951 L/s
    const s = simModel({}, "basic");
    assert.equal(s.ductM, 12);
    assert.equal(s.runMin, 20);
    assert.equal(s.airflowLps, 21.0);
    assert.equal(s.ductPa, 40); // 100 x (1 - 20.951 / 35) = 40.1
    assert.equal(s.ach, 6.3); // 20.951 x 3.6 / 12 = 6.285
    assert.equal(s.tauMin, 9.5); // 12 / 0.020951 / 60 = 9.546
    assert.equal(s.clearMin, 13.1); // 9.546 x 1.36582 = 13.038, rounded up
    assert.equal(s.leftPct, 12); // exp(-20 / 9.546) = 0.1231
    assert.equal(s.cleared, true);
    assert.equal(s.withinTarget, false);
    assert.equal(challenge(s), false);
  });

  it("matches a hand calculation at the stronger fan preset", () => {
    // B = 200 / 40 = 5; Q = (sqrt(25 + 73.152) - 5) / 0.18288 = (9.90717 - 5) / 0.18288 = 26.833 L/s
    const s = simModel({}, "strong");
    assert.equal(s.airflowLps, 26.8);
    assert.equal(s.ductPa, 66); // 200 x (1 - 26.833 / 40) = 65.8
    assert.equal(s.ach, 8.0); // 26.833 x 3.6 / 12 = 8.050
    assert.equal(s.clearMin, 10.2); // 7.454 x 1.36582 = 10.180, rounded up
    assert.equal(s.leftPct, 7); // exp(-20 / 7.454) = 0.0684
    assert.equal(s.withinTarget, true);
    assert.equal(s.longestOk, false); // a longer duct would still clear in time
    assert.equal(challenge(s), false);
  });

  it("reproduces the spec's check points for the basic fan", () => {
    // 6 m: 25.0 L/s and 10.93 min (shown 11.0); 20 m: 17.9 L/s
    assert.equal(simModel({ ductM: 6 }, "basic").airflowLps, 25.0);
    assert.equal(simModel({ ductM: 6 }, "basic").clearMin, 11.0);
    assert.equal(simModel({ ductM: 6 }, "basic").ach, 7.5);
    assert.equal(simModel({ ductM: 20 }, "basic").airflowLps, 17.9);
  });

  it("a longer duct moves less air and clears the steam more slowly", () => {
    for (const v of Object.keys(VARIANTS)) {
      let prev = null;
      for (let d = SPEC.ductMin; d <= SPEC.ductMax; d += SPEC.ductStep) {
        const s = simModel({ ductM: d }, v);
        if (prev) {
          assert.ok(s.airflowLps <= prev.airflowLps, v + " airflow at " + d);
          assert.ok(s.clearMin >= prev.clearMin, v + " clear time at " + d);
          assert.ok(s.ductPa >= prev.ductPa, v + " pressure at " + d);
        }
        prev = s;
      }
      assert.ok(simModel({ ductM: 30 }, v).airflowLps < simModel({ ductM: 3 }, v).airflowLps);
    }
  });

  it("the stronger fan moves more air than the basic fan on the same duct", () => {
    for (let d = SPEC.ductMin; d <= SPEC.ductMax; d += SPEC.ductStep) {
      assert.ok(simModel({ ductM: d }, "strong").airflowLps > simModel({ ductM: d }, "basic").airflowLps, "at " + d);
    }
  });

  it("a longer run time leaves less steam, and the run time does not change the airflow", () => {
    let prev = null;
    for (let r = SPEC.runMin; r <= SPEC.runMax; r++) {
      const s = simModel({ runMin: r }, "basic");
      assert.equal(s.airflowLps, 21.0);
      assert.equal(s.clearMin, 13.1);
      if (prev) assert.ok(s.leftPct <= prev.leftPct);
      prev = s;
    }
    // 2 min: exp(-2 / 9.546) = 0.811
    assert.equal(simModel({ runMin: 2 }, "basic").leftPct, 81);
    assert.equal(simModel({ runMin: 2 }, "basic").cleared, false);
  });

  it("counts the steam as cleared exactly when the run time reaches the clearing time shown", () => {
    // basic preset: 13 min < 13.1 -> 25.6 % left, not cleared; 14 min -> 23.1 %, cleared
    const a = simModel({ runMin: 13 }, "basic"), b = simModel({ runMin: 14 }, "basic");
    assert.equal(a.cleared, false);
    assert.equal(a.leftPct, 26);
    assert.equal(b.cleared, true);
    assert.equal(b.leftPct, 23);
    // and that is the same as no more than 3.7 / 14.5 = 25.5 % of the extra vapour left
    for (const v of Object.keys(VARIANTS)) for (let d = 3; d <= 30; d += 0.5) for (let r = 1; r <= 40; r++) {
      const s = simModel({ ductM: d, runMin: r }, v);
      const share = Math.exp(-r / (SPEC.roomM3 / (s.airflowLps / 1000) / 60));
      if (s.cleared) assert.ok(share <= 0.2552 + 0.002, v + " " + d + " " + r);
    }
  });

  it("the challenge is met at the longest duct that clears within 12 minutes, basic fan", () => {
    // 8.5 m: Q 23.004 L/s, 11.875 min -> 11.9. 9.0 m: Q 22.667 L/s, 12.051 min -> 12.1.
    const at = simModel({ ductM: 8.5 }, "basic"), over = simModel({ ductM: 9 }, "basic"), under = simModel({ ductM: 8 }, "basic");
    assert.equal(at.clearMin, 11.9);
    assert.equal(at.airflowLps, 23.0);
    assert.equal(over.clearMin, 12.1);
    assert.equal(under.clearMin, 11.7);
    assert.equal(challenge(at), true);
    assert.equal(challenge(over), false);
    assert.equal(challenge(under), false); // clears in time, but is not the longest
  });

  it("the challenge is met at the longest duct that clears within 12 minutes, stronger fan", () => {
    // 21.5 m: Q 22.867 L/s, 11.946 min -> 12.0. 22.0 m: Q 22.709 L/s, 12.029 min -> 12.1.
    const at = simModel({ ductM: 21.5 }, "strong"), over = simModel({ ductM: 22 }, "strong"), under = simModel({ ductM: 21 }, "strong");
    assert.equal(at.clearMin, 12.0);
    assert.equal(at.airflowLps, 22.9);
    assert.equal(over.clearMin, 12.1);
    assert.equal(challenge(at), true);
    assert.equal(challenge(over), false);
    assert.equal(challenge(under), false);
  });

  it("only one duct length meets the challenge for each fan, whatever the run time", () => {
    for (const v of Object.keys(VARIANTS)) {
      const hits = new Set();
      for (let d = SPEC.ductMin; d <= SPEC.ductMax; d += SPEC.ductStep) for (let r = 1; r <= 40; r += 13) if (challenge(simModel({ ductM: d, runMin: r }, v))) hits.add(d);
      assert.deepEqual([...hits], [v === "basic" ? 8.5 : 21.5]);
    }
  });

  it("clamps bad input", () => {
    const s = simModel({ ductM: Number.NaN, runMin: 9999 }, "nope");
    assert.equal(s.variant, "basic");
    assert.equal(s.ductM, 3);
    assert.equal(s.runMin, 40);
    const t = simModel({ ductM: -5, runMin: -1 }, "strong");
    assert.equal(t.ductM, 3);
    assert.equal(t.runMin, 1);
    assert.equal(simModel({ ductM: 8.3 }, "basic").ductM, 8.5);
    assert.equal(simModel({ ductM: "12" }, "basic").airflowLps, 21.0);
    assert.ok(FANS.strong.maxPa > FANS.basic.maxPa);
  });
  it("the stronger fan loses less airflow per pascal, but not less per metre of duct (as the narration avoids saying)", () => {
    // straight fan curves: Q0 / Pmax = 35 / 100 = 0.35 L/s per Pa and 40 / 200 = 0.20 L/s per Pa
    assert.ok(FANS.strong.freeLps / FANS.strong.maxPa < FANS.basic.freeLps / FANS.basic.maxPa);
    // from 3 m to 30 m the stronger fan loses about 13.9 L/s and the basic fan about 12.9 L/s
    const drop = (v) => simModel({ ductM: 3 }, v).airflowLps - simModel({ ductM: 30 }, v).airflowLps;
    assert.ok(drop("strong") > drop("basic"));
    // at the 12 m preset the stronger fan already clears the steam in 10.2 min, inside the 12 minute target
    assert.equal(simModel({ ductM: 12 }, "strong").clearMin, 10.2);
    assert.ok(simModel({ ductM: 12 }, "strong").clearMin <= SPEC.targetMin);
  });
});
