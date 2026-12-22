import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { SPEC, VARIANTS, simModel } from "./model.mjs";

describe("sump-pump simulation model", () => {
  it("is deterministic and finite over the whole slider grid", () => {
    assert.deepEqual(simModel({}, "mains"), simModel({}, "mains"));
    for (const variant of Object.keys(VARIANTS)) {
      for (let inflowLpm = 0; inflowLpm <= 150; inflowLpm += 1) {
        for (let blockedPct = 0; blockedPct <= 100; blockedPct += 1) {
          const s = simModel({ inflowLpm, blockedPct }, variant);
          for (const [k, v] of Object.entries(s)) if (typeof v === "number") assert.ok(Number.isFinite(v), `${k} at ${variant} ${inflowLpm} ${blockedPct}`);
          // exactly one of the four states holds
          assert.equal([s.dry, s.cycling, s.holding, s.flooding].filter(Boolean).length, 1);
        }
      }
    }
  });

  it("matches a hand calculation of the pit and pipe volumes", () => {
    // pi / 4 x 0.45^2 = 0.159043 m2 -> 159.04 L per metre; x 0.20 m = 31.8 L per cycle
    // on level 0.32 m, floor at 0.75 m: 159.04 x 0.43 = 68.4 L. Backup on level 0.42 m: 159.04 x 0.33 = 52.5 L
    // pipe: pi / 4 x 0.038^2 = 0.0011341 m2 -> 1.1341 L per metre; x 2.2 m = 2.5 L
    const m = simModel({}, "mains"), o = simModel({}, "outage");
    assert.equal(m.cycleL, 31.8);
    assert.equal(o.cycleL, 31.8);
    assert.equal(m.reserveL, 68.4);
    assert.equal(o.reserveL, 52.5);
    assert.equal(m.heldL, 2.5);
    assert.equal(SPEC.pumps.main.onLevelM - SPEC.pumps.main.offLevelM, SPEC.bandM);
    assert.ok(Math.abs(SPEC.pumps.backup.onLevelM - SPEC.pumps.backup.offLevelM - SPEC.bandM) < 1e-9);
    assert.ok(SPEC.pumps.backup.onLevelM > SPEC.pumps.main.onLevelM);
  });

  it("matches a hand calculation at the mains preset", () => {
    // head 3.0 m; flow 200 x (1 - 3.0 / 7.5) = 120 L/min; inflow 20 L/min
    // fill 31.8 / 20 = 1.59 min; run 31.8 / (120 - 20) = 0.318 -> 0.32 min; duty 20 / 120 = 16.7 -> 17 %
    const s = simModel({}, "mains");
    assert.equal(s.inflowLpm, 20);
    assert.equal(s.blockedPct, 0);
    assert.equal(s.headM, 3);
    assert.equal(s.pumpLpm, 120);
    assert.equal(s.clearLpm, 120);
    assert.equal(s.netLpm, 100);
    assert.equal(s.fillMin, 1.59);
    assert.equal(s.runMin, 0.32);
    assert.equal(s.dutyPct, 17);
    assert.equal(s.floodMin, 0);
    assert.equal(s.cycling, true);
    assert.equal(s.flooding, false);
    assert.equal(s.mainPower, true);
    assert.equal(s.onLevelM, 0.32);
    assert.equal(s.offLevelM, 0.12);
    assert.equal(s.status, "Keeping up");
  });

  it("matches a hand calculation at the power cut preset", () => {
    // backup pump: 100 x (1 - 3.0 / 6.0) = 50 L/min; run 31.8 / (50 - 20) = 1.06 min; duty 20 / 50 = 40 %
    const s = simModel({}, "outage");
    assert.equal(s.pumpLpm, 50);
    assert.equal(s.netLpm, 30);
    assert.equal(s.fillMin, 1.59);
    assert.equal(s.runMin, 1.06);
    assert.equal(s.dutyPct, 40);
    assert.equal(s.cycling, true);
    assert.equal(s.mainPower, false);
    assert.equal(s.activePump, "backup");
    assert.equal(s.onLevelM, 0.42);
    assert.equal(s.offLevelM, 0.22);
  });

  it("the blocked-line rule is the pump curve with extra head", () => {
    // 40 % blocked on mains: head 3.0 + 0.4 x (7.5 - 3.0) = 4.8 m; 200 x (1 - 4.8 / 7.5) = 72 = 120 x 0.6
    const s = simModel({ blockedPct: 40 }, "mains");
    assert.equal(s.headM, 4.8);
    assert.equal(s.pumpLpm, 72);
    // fully blocked: head equals the shutoff head and nothing moves
    const shut = simModel({ blockedPct: 100 }, "mains");
    assert.equal(shut.headM, 7.5);
    assert.equal(shut.pumpLpm, 0);
    const shutBackup = simModel({ blockedPct: 100 }, "outage");
    assert.equal(shutBackup.headM, 6);
    assert.equal(shutBackup.pumpLpm, 0);
  });

  it("more blockage never raises the pump flow", () => {
    for (const variant of Object.keys(VARIANTS)) {
      let last = Infinity;
      for (let blockedPct = 0; blockedPct <= 100; blockedPct += 1) {
        const s = simModel({ blockedPct }, variant);
        assert.ok(s.pumpLpm < last, `${variant} ${blockedPct}`);
        last = s.pumpLpm;
      }
    }
  });

  it("more inflow fills the pit sooner and makes the pump run longer", () => {
    let lastFill = Infinity, lastRun = 0, lastDuty = 0;
    for (let inflowLpm = 1; inflowLpm < 120; inflowLpm += 1) {
      const s = simModel({ inflowLpm }, "mains");
      assert.equal(s.cycling, true);
      assert.ok(s.fillMin <= lastFill, `fill at ${inflowLpm}`);
      assert.ok(s.runMin >= lastRun, `run at ${inflowLpm}`);
      assert.ok(s.dutyPct >= lastDuty, `duty at ${inflowLpm}`);
      lastFill = s.fillMin; lastRun = s.runMin; lastDuty = s.dutyPct;
    }
    // a faster rise once the pump is beaten
    assert.ok(simModel({ inflowLpm: 150 }, "mains").floodMin < simModel({ inflowLpm: 130 }, "mains").floodMin);
  });

  it("a clear line on mains is beaten only above 120 L/min", () => {
    const at = simModel({ inflowLpm: 120 }, "mains");
    const over = simModel({ inflowLpm: 121 }, "mains");
    assert.equal(at.holding, true);
    assert.equal(at.flooding, false);
    assert.equal(over.flooding, true);
    // 68.4 L / (121 - 120) L/min = 68.4 min
    assert.equal(over.floodMin, 68.4);
  });

  it("the storm challenge flips between 50 % and 51 % blocked", () => {
    const challenge = (sim) => sim.flooding === true;
    // 49 %: 120 x 0.51 = 61.2 L/min, 1.2 more than the 60 coming in; run 31.8 / 1.2 = 26.5 min
    const below = simModel({ inflowLpm: 60, blockedPct: 49 }, "mains");
    assert.equal(below.pumpLpm, 61.2);
    assert.equal(below.cycling, true);
    assert.equal(below.runMin, 26.5);
    assert.equal(challenge(below), false);
    // 50 %: 120 x 0.50 = 60.0 L/min, exactly what comes in. The level holds, so it is not flooding.
    const edge = simModel({ inflowLpm: 60, blockedPct: 50 }, "mains");
    assert.equal(edge.pumpLpm, 60);
    assert.equal(edge.netLpm, 0);
    assert.equal(edge.holding, true);
    assert.equal(challenge(edge), false);
    // 51 %: 120 x 0.49 = 58.8 L/min; 1.2 L/min short; 68.4 / 1.2 = 57 min to reach the floor
    const over = simModel({ inflowLpm: 60, blockedPct: 51 }, "mains");
    assert.equal(over.pumpLpm, 58.8);
    assert.equal(over.netLpm, -1.2);
    assert.equal(over.floodMin, 57);
    assert.equal(over.runMin, 0);
    assert.equal(challenge(over), true);
    assert.equal(challenge(simModel({ inflowLpm: 60, blockedPct: 0 }, "mains")), false);
    assert.equal(challenge(simModel({ inflowLpm: 60, blockedPct: 100 }, "mains")), true);
  });

  it("the same storm beats the backup pump even with a clear line", () => {
    // 50 L/min against 60 coming in: 10 L/min short; 52.5 / 10 = 5.25 -> 5.3 min
    const s = simModel({ inflowLpm: 60, blockedPct: 0 }, "outage");
    assert.equal(s.pumpLpm, 50);
    assert.equal(s.flooding, true);
    assert.equal(s.floodMin, 5.3);
    // it keeps up again at 49 L/min or less
    assert.equal(simModel({ inflowLpm: 50 }, "outage").holding, true);
    assert.equal(simModel({ inflowLpm: 49 }, "outage").cycling, true);
  });

  it("no inflow means nothing to do, whatever the pump", () => {
    const s = simModel({ inflowLpm: 0, blockedPct: 100 }, "mains");
    assert.equal(s.dry, true);
    assert.equal(s.flooding, false);
    assert.equal(s.fillMin, 0);
    assert.equal(s.runMin, 0);
    assert.equal(s.floodMin, 0);
    assert.equal(s.dutyPct, 0);
    assert.equal(s.status, "No water coming in");
  });

  it("names the two variants in Canadian usage and keeps their keys", () => {
    assert.deepEqual(Object.keys(VARIANTS), ["mains", "outage"]);
    assert.equal(VARIANTS.mains.label, "House power");
    assert.equal(VARIANTS.outage.label, "Power outage");
    // the backup pump on a power outage runs 31.8 / (50 - 20) = 1.06 min, which the page shows as 64 s
    const o = simModel({}, "outage");
    assert.equal(o.runMin, 1.06);
    assert.equal(Math.round(o.runMin * 60), 64);
  });

  it("clamps bad input", () => {
    const s = simModel({ inflowLpm: Number.NaN, blockedPct: 9999 }, "nope");
    assert.equal(s.variant, "mains");
    assert.equal(s.inflowLpm, 0);
    assert.equal(s.blockedPct, 100);
    const t = simModel({ inflowLpm: 1e9, blockedPct: -5 }, "outage");
    assert.equal(t.inflowLpm, 150);
    assert.equal(t.blockedPct, 0);
    const u = simModel({ inflowLpm: "abc", blockedPct: Infinity }, "mains");
    assert.equal(u.inflowLpm, 0);
    assert.equal(u.blockedPct, 0);
  });

  it("wear: base life 10 years, 13 with yearly upkeep", () => {
    // no upkeep, age 5: 100 x (1 - 5 / 10) = 50 %, 10 - 5 = 5 years left
    const a = simModel({ ageYears: 5, upkeep: 0 }, "mains");
    assert.equal(a.lifeYears, 10);
    assert.equal(a.conditionPct, 50);
    assert.equal(a.yearsLeft, 5);
    assert.equal(a.wearStage, 2);
    assert.equal(a.wearNorm, 0.5);
    assert.equal(a.dirtNorm, 0.5);
    // upkeep, age 5: life 10 x 130 / 100 = 13; 100 x (1 - 5 / 13) = 61.5 -> 62 %, 13 - 5 = 8 years left
    const b = simModel({ ageYears: 5, upkeep: 1 }, "mains");
    assert.equal(b.lifeYears, 13);
    assert.equal(b.conditionPct, 62);
    assert.equal(b.yearsLeft, 8);
    assert.equal(b.wearStage, 1);
    assert.equal(b.dirtNorm, 0);
    assert.equal(SPEC.wear.baseLifeYears, 10);
    assert.equal(SPEC.wear.upkeepBonusPct, 30);
  });

  it("wear: a new pump is at 100 % and the presets start new", () => {
    for (const variant of Object.keys(VARIANTS)) {
      const s = simModel({}, variant);
      assert.equal(s.ageYears, 0);
      assert.equal(s.upkeep, 0);
      assert.equal(s.conditionPct, 100);
      assert.equal(s.yearsLeft, 10);
      assert.equal(s.wearStage, 0);
      assert.equal(s.endOfLife, false);
    }
  });

  it("wear: the end of life comes at 10 years, or 13 with upkeep, and never goes below zero", () => {
    assert.equal(simModel({ ageYears: 9 }, "mains").conditionPct, 10);
    assert.equal(simModel({ ageYears: 9 }, "mains").endOfLife, false);
    const end = simModel({ ageYears: 10 }, "mains");
    assert.equal(end.conditionPct, 0);
    assert.equal(end.yearsLeft, 0);
    assert.equal(end.endOfLife, true);
    assert.equal(end.wearStage, 3);
    const kept = simModel({ ageYears: 10, upkeep: 1 }, "mains");
    assert.equal(kept.conditionPct, 23); // 100 x (1 - 10 / 13) = 23.1
    assert.equal(kept.yearsLeft, 3);
    assert.equal(simModel({ ageYears: 12, upkeep: 1 }, "mains").endOfLife, false);
    assert.equal(simModel({ ageYears: 13, upkeep: 1 }, "mains").endOfLife, true);
    const old = simModel({ ageYears: 20, upkeep: 1 }, "outage");
    assert.equal(old.conditionPct, 0);
    assert.equal(old.yearsLeft, 0);
    assert.equal(old.yearsPast, 7);
  });

  it("wear: condition never rises with age, and upkeep never lowers it", () => {
    for (const upkeep of [0, 1]) {
      let last = 101;
      for (let ageYears = 0; ageYears <= 20; ageYears += 1) {
        const s = simModel({ ageYears, upkeep }, "mains");
        assert.ok(s.conditionPct <= last, `age ${ageYears}`);
        assert.ok(s.conditionPct >= 0 && s.conditionPct <= 100);
        assert.ok(s.wearNorm >= 0 && s.wearNorm <= 1);
        assert.ok(simModel({ ageYears, upkeep: 1 }, "mains").conditionPct >= simModel({ ageYears, upkeep: 0 }, "mains").conditionPct);
        last = s.conditionPct;
      }
    }
  });

  it("wear: the picture stages change at 75, 50 and 25 per cent", () => {
    // no upkeep: age 2 is 80 %, age 3 is 70 %, age 5 is 50 %, age 7 is 30 %, age 8 is 20 %
    assert.deepEqual([0, 2, 3, 4, 5, 7, 8, 10].map((ageYears) => simModel({ ageYears }, "mains").wearStage), [0, 0, 1, 1, 2, 2, 3, 3]);
  });

  it("wear does not change the water balance, and the alarm sits above both floats", () => {
    const fresh = simModel({ inflowLpm: 60, blockedPct: 30 }, "mains");
    const worn = simModel({ inflowLpm: 60, blockedPct: 30, ageYears: 20 }, "mains");
    for (const k of ["pumpLpm", "netLpm", "fillMin", "runMin", "floodMin", "dutyPct", "flooding", "status"]) assert.equal(worn[k], fresh[k], k);
    assert.equal(fresh.alarmLevelM, 0.5);
    assert.ok(SPEC.alarmLevelM > SPEC.pumps.backup.onLevelM && SPEC.alarmLevelM < SPEC.pitDepthM);
  });

  it("clamps bad wear input", () => {
    const s = simModel({ ageYears: Number.NaN, upkeep: "x" }, "mains");
    assert.equal(s.ageYears, 0);
    assert.equal(s.upkeep, 0);
    const t = simModel({ ageYears: 99, upkeep: 7 }, "mains");
    assert.equal(t.ageYears, 20);
    assert.equal(t.upkeep, 1);
    assert.equal(simModel({ ageYears: -4 }, "mains").ageYears, 0);
    assert.equal(simModel({ ageYears: 4.6 }, "mains").ageYears, 5);
  });
});
