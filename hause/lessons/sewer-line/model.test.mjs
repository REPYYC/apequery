import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { SPEC, VARIANTS, simModel } from "./model.mjs";

// independent calculation, written out again here
const hand = (clear, b) => clear * (1 - b / 100) ** 2;
const near = (a, b) => Math.abs(a - b) < 1e-6;
const blocks = [];
for (let b = SPEC.blockMinPct; b <= SPEC.blockMaxPct; b += SPEC.blockStepPct) blocks.push(b);

describe("sewer-line simulation model", () => {
  it("is deterministic and finite", () => {
    for (const v of Object.keys(VARIANTS)) {
      for (const b of blocks) for (const r of SPEC.runningStops) {
        const a = simModel({ blockagePct: b, runningLpm: r }, v), c = simModel({ blockagePct: b, runningLpm: r }, v);
        assert.deepEqual(a, c);
        for (const [k, val] of Object.entries(a)) if (typeof val === "number") assert.ok(Number.isFinite(val), k);
      }
    }
  });

  it("matches a hand calculation for the clay tile preset", () => {
    // 30 per cent blocked: 300 x 0.7 x 0.7 = 147 L/min. House flow 48. 147 - 48 = 99 to spare.
    const s = simModel({}, "clay");
    assert.equal(s.blockagePct, 30);
    assert.equal(s.runningLpm, 48);
    assert.equal(s.runningLabel, "washer + shower");
    assert.equal(s.clearLpm, 300);
    assert.equal(s.capacityLpm, 147);
    assert.equal(s.houseFlowLpm, 48);
    assert.equal(s.backsUp, false);
    assert.equal(s.spareLpm, 99);
    assert.equal(s.excessLpm, 0);
    assert.equal(s.status, "Drains");
    assert.equal(s.joints, 16); // 15 / 0.9 = 16.7, so 17 lengths and 16 joints
    assert.equal(s.rootsEnter, true);
    assert.equal(s.smallestBackup, false);
    assert.ok(near(hand(300, 30), 147));
  });

  it("matches a hand calculation for the plastic pipe preset", () => {
    // clear: 430 x 1 x 1 = 430 L/min. House flow 48. 382 to spare.
    const s = simModel({}, "plastic");
    assert.equal(s.blockagePct, 0);
    assert.equal(s.capacityLpm, 430);
    assert.equal(s.houseFlowLpm, 48);
    assert.equal(s.backsUp, false);
    assert.equal(s.spareLpm, 382);
    assert.equal(s.joints, 4); // 15 / 3 = 5 lengths and 4 joints
    assert.equal(s.rootsEnter, false);
    assert.equal(s.smallestBackup, false);
  });

  it("the slope gives 20 mm of fall a metre and 0.30 m over the 15 m run", () => {
    for (const v of Object.keys(VARIANTS)) {
      const s = simModel({}, v);
      assert.equal(s.fallMmPerM, 20);
      assert.equal(s.fallM, 0.3); // 0.02 x 15
    }
  });

  it("matches the subject's check points", () => {
    assert.equal(simModel({ blockagePct: 50 }, "clay").capacityLpm, 75);
    assert.equal(simModel({ blockagePct: 60 }, "clay").capacityLpm, 48);
    assert.equal(simModel({ blockagePct: 65 }, "clay").capacityLpm, 36.8); // 36.75
    assert.equal(simModel({ blockagePct: 70 }, "clay").capacityLpm, 27);
    assert.equal(simModel({ blockagePct: 0 }, "clay").capacityLpm, 300);
    assert.equal(simModel({ blockagePct: 85 }, "clay").capacityLpm, 6.8); // 6.75
    assert.equal(simModel({ blockagePct: 60 }, "plastic").capacityLpm, 68.8);
    assert.equal(simModel({ blockagePct: 65 }, "plastic").capacityLpm, 52.7); // 52.675
    assert.equal(simModel({ blockagePct: 70 }, "plastic").capacityLpm, 38.7);
  });

  it("a bigger blockage always leaves less capacity, and never un-blocks a backup", () => {
    for (const v of Object.keys(VARIANTS)) {
      for (const r of SPEC.runningStops) {
        let prev = null;
        for (const b of blocks) {
          const s = simModel({ blockagePct: b, runningLpm: r }, v);
          assert.ok(near(s.capacityLpm, Math.round(hand(VARIANTS[v].clearLpm, b) * 10) / 10) || Math.abs(s.capacityLpm - hand(VARIANTS[v].clearLpm, b)) <= 0.051, `${v} ${b}`);
          if (prev) {
            assert.ok(s.capacityLpm < prev.capacityLpm, `${v} capacity at ${b}`);
            assert.ok(s.backsUp || !prev.backsUp, `${v} backup at ${b}`);
            assert.ok(s.excessLpm >= prev.excessLpm, `${v} excess at ${b}`);
            assert.ok(s.passNorm <= prev.passNorm, `${v} pass at ${b}`);
          }
          prev = s;
        }
      }
    }
  });

  it("more water running never helps", () => {
    for (const v of Object.keys(VARIANTS)) {
      for (const b of blocks) {
        let prev = null;
        for (const r of SPEC.runningStops) {
          const s = simModel({ blockagePct: b, runningLpm: r }, v);
          assert.equal(s.houseFlowLpm, r);
          if (prev) {
            assert.equal(s.capacityLpm, prev.capacityLpm);
            assert.ok(s.backsUp || !prev.backsUp, `${v} ${b} ${r}`);
            assert.ok(s.spareLpm <= prev.spareLpm);
          }
          prev = s;
        }
      }
    }
  });

  it("the smoother plastic pipe always has more capacity left than clay at the same blockage", () => {
    for (const b of blocks) assert.ok(simModel({ blockagePct: b }, "plastic").capacityLpm > simModel({ blockagePct: b }, "clay").capacityLpm);
  });

  it("the challenge accepts exactly 65 per cent on the clay line with washer and shower", () => {
    const challenge = (sim) => sim.smallestBackup === true;
    for (const r of SPEC.runningStops) for (const b of blocks) {
      assert.equal(challenge(simModel({ blockagePct: b, runningLpm: r }, "clay")), r === 48 && b === 65, `clay ${b} ${r}`);
      assert.equal(challenge(simModel({ blockagePct: b, runningLpm: r }, "plastic")), false, `plastic ${b} ${r}`);
    }
    // one step either side
    const below = simModel({ blockagePct: 60, runningLpm: 48 }, "clay");
    const at = simModel({ blockagePct: 65, runningLpm: 48 }, "clay");
    const above = simModel({ blockagePct: 70, runningLpm: 48 }, "clay");
    assert.equal(below.capacityLpm, 48); // exactly equal: still drains
    assert.equal(below.backsUp, false);
    assert.equal(below.spareLpm, 0);
    assert.equal(at.backsUp, true);
    assert.equal(at.capacityLpm, 36.8);
    assert.equal(at.excessLpm, 11.3); // 48 - 36.75 = 11.25
    assert.equal(above.backsUp, true);
    assert.equal(above.smallestBackup, false); // backs up, but 65 already did
    assert.ok(hand(300, 65) < 48 && hand(300, 60) >= 48 - 1e-9);
  });

  it("on the plastic line washer and shower back up at 70 per cent, one step later than clay", () => {
    assert.equal(simModel({ blockagePct: 65, runningLpm: 48 }, "plastic").backsUp, false); // 52.675 left
    assert.equal(simModel({ blockagePct: 70, runningLpm: 48 }, "plastic").backsUp, true); // 38.7 left
    assert.equal(simModel({ blockagePct: 70, runningLpm: 48 }, "plastic").excessLpm, 9.3);
  });

  it("a shower alone backs up only when the line is nearly shut", () => {
    // 300 x (1 - b)^2 < 8 needs b above 83.7, so 85 per cent in 5 per cent steps: 300 x 0.0225 = 6.75
    assert.equal(simModel({ blockagePct: 80, runningLpm: 8 }, "clay").backsUp, false); // 12 left
    assert.equal(simModel({ blockagePct: 85, runningLpm: 8 }, "clay").backsUp, true);
    assert.equal(simModel({ blockagePct: 85, runningLpm: 8 }, "clay").capacityLpm, 6.8);
  });

  it("the 0..1 scene values stay in range", () => {
    for (const v of Object.keys(VARIANTS)) for (const b of blocks) for (const r of SPEC.runningStops) {
      const s = simModel({ blockagePct: b, runningLpm: r }, v);
      for (const k of ["blockNorm", "flowNorm", "passNorm", "backupNorm"]) assert.ok(s[k] >= 0 && s[k] <= 1, `${k} ${v} ${b} ${r}`);
      assert.equal(s.backupNorm > 0, s.backsUp);
    }
  });

  it("clamps and snaps bad input", () => {
    const s = simModel({ blockagePct: Number.NaN, runningLpm: 999 }, "nope");
    assert.equal(s.variant, "clay");
    assert.equal(s.blockagePct, 0);
    assert.equal(s.runningLpm, 68);
    assert.equal(simModel({ blockagePct: 400 }, "clay").blockagePct, 85);
    assert.equal(simModel({ blockagePct: -20 }, "clay").blockagePct, 0);
    assert.equal(simModel({ blockagePct: 63 }, "clay").blockagePct, 65);
    assert.equal(simModel({ blockagePct: "abc" }, "clay").blockagePct, 0);
    assert.equal(simModel({ runningLpm: -5 }, "clay").runningLpm, 8);
    assert.equal(simModel({ runningLpm: 45 }, "clay").runningLpm, 48);
    assert.equal(simModel({ runningLpm: "abc" }, "clay").runningLpm, 8);
  });
});
