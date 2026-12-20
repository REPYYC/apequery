import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { BASE_VARIANT, SPEC, VARIANTS, simModel } from "./model.mjs";

// the challenge predicate, copied from build.mjs
const challenge = (sim) => sim.acOnGenerator === true && sim.loadKW === 6 && sim.smallestFit === true;

const LOADS = [];
for (let l = SPEC.loadMinKW; l <= SPEC.loadMaxKW + 1e-9; l += SPEC.loadStepKW) LOADS.push(Number(l.toFixed(1)));
const SIZES = [];
for (let g = SPEC.genMinKW; g <= SPEC.genMaxKW; g += SPEC.genStepKW) SIZES.push(g);

describe("generator simulation model", () => {
  it("is deterministic and finite over the whole slider grid", () => {
    assert.deepEqual(simModel({}, "whole"), simModel({}, "whole"));
    for (const variant of Object.keys(VARIANTS)) {
      for (const gridUp of [0, 1]) {
        for (const loadKW of LOADS) {
          for (const genKW of SIZES) {
            const s = simModel({ loadKW, genKW, gridUp }, variant);
            for (const [k, v] of Object.entries(s)) if (typeof v === "number") assert.ok(Number.isFinite(v), `${k} at ${variant} ${loadKW} ${genKW}`);
            for (const k of ["engineNorm", "loadNorm", "gasNorm", "atsNorm", "utilityNorm", "genFeedNorm", "motorNorm"]) assert.ok(s[k] >= 0 && s[k] <= 1, k);
            assert.equal(s.loadKW, loadKW);
            assert.equal(s.genKW, genKW);
            assert.ok(s.outputKW <= s.genKW, "the generator never delivers more than its rating");
            assert.ok(s.loadPct >= 0 && s.loadPct <= 100);
            assert.ok(s.gasM3h > 0, "the engine always burns at least its idling gas");
            assert.equal(s.starts, s.headroomKW >= 0);
            if (gridUp === 1) {
              assert.equal(s.outputKW, 0);
              assert.equal(s.atsNorm, 0);
              assert.equal(s.tripped, false);
            } else {
              assert.equal(s.atsNorm, 1);
              assert.equal(s.tripped, s.runningKW > s.genKW);
            }
            assert.equal(s.fits, s.carries && s.starts);
          }
        }
      }
    }
  });

  it("matches a hand calculation at the whole-house preset", () => {
    // running 6 + 3.5 = 9.5 kW; 9.5 / 20 = 47.5 % -> 48 %
    // start 6 + 3 x 3.5 = 16.5 kW against 1.5 x 20 = 30 kW of surge: 13.5 kW to spare
    // fuel 0.6 x 20 + 3.4 x 9.5 = 12 + 32.3 = 44.3 kW; 44.3 x 3.6 / 37.3 = 4.276 -> 4.28 m3/h
    const s = simModel({}, "whole");
    assert.equal(s.variant, "whole");
    assert.equal(s.loadKW, 6);
    assert.equal(s.genKW, 20);
    assert.equal(s.acOnGenerator, true);
    assert.equal(s.motorStartKW, 10.5);
    assert.equal(s.demandKW, 9.5);
    assert.equal(s.outputKW, 9.5);
    assert.equal(s.loadPct, 48);
    assert.equal(s.surgeKW, 30);
    assert.equal(s.startKW, 16.5);
    assert.equal(s.headroomKW, 13.5);
    assert.equal(s.fuelKW, 44.3);
    assert.equal(s.gasM3h, 4.28);
    assert.equal(s.tripped, false);
    assert.equal(s.stalled, false);
    assert.equal(s.smallestFit, false);
    assert.equal(s.status, "Generator carrying the house");
  });

  it("matches a hand calculation at the essential-circuits preset", () => {
    // running 2 + 0.8 = 2.8 kW; 2.8 / 10 = 28 %
    // start 2 + 3 x 0.8 = 4.4 kW against 1.5 x 10 = 15 kW: 10.6 kW to spare
    // fuel 0.6 x 10 + 3.4 x 2.8 = 6 + 9.52 = 15.52 kW -> 15.5; 15.52 x 3.6 / 37.3 = 1.498 -> 1.50 m3/h
    const s = simModel({}, "essential");
    assert.equal(s.variant, "essential");
    assert.equal(s.loadKW, 2);
    assert.equal(s.genKW, 10);
    assert.equal(s.acOnGenerator, false);
    assert.equal(s.motorStartKW, 2.4);
    assert.equal(s.outputKW, 2.8);
    assert.equal(s.loadPct, 28);
    assert.equal(s.surgeKW, 15);
    assert.equal(s.headroomKW, 10.6);
    assert.equal(s.fuelKW, 15.5);
    assert.equal(s.gasM3h, 1.5);
    assert.equal(s.smallestFit, false);
  });

  it("idles with no load when the grid comes back", () => {
    // 0.6 x 20 = 12 kW of gas; 12 x 3.6 / 37.3 = 1.158 -> 1.16 m3/h
    const s = simModel({ gridUp: 1 }, "whole");
    assert.equal(s.outputKW, 0);
    assert.equal(s.loadPct, 0);
    assert.equal(s.fuelKW, 12);
    assert.equal(s.gasM3h, 1.16);
    assert.equal(s.utilityNorm, 1);
    assert.equal(s.genFeedNorm, 0);
    // at full load the same unit burns 12 + 3.4 x 20 = 80 kW; 80 x 3.6 / 37.3 = 7.72 m3/h, 25 % efficient
    const full = simModel({ loadKW: 16.5 - 3.5, genKW: 20 }, "whole");
    assert.equal(full.outputKW, 16.5);
    assert.equal(simModel({ loadKW: 16, genKW: 20 }, "essential").outputKW, 16.8);
    const atRating = 0.6 * 20 + 3.4 * 20;
    assert.equal(atRating, 80);
    assert.equal(Math.round((atRating * 3.6 / 37.3) * 100) / 100, 7.72);
  });

  it("shows a failed motor start and a tripped breaker", () => {
    // 10 kW unit, 6 kW load: start 16.5 kW against 15 kW of surge, so the air conditioner stalls; only 6 kW runs
    const stall = simModel({ genKW: 10 }, "whole");
    assert.equal(stall.stalled, true);
    assert.equal(stall.headroomKW, -1.5);
    assert.equal(stall.outputKW, 6);
    assert.equal(stall.loadPct, 60);
    assert.equal(stall.gasM3h, 2.55); // (6 + 3.4 x 6) x 3.6 / 37.3 = 26.4 x 0.0965 = 2.548
    assert.equal(stall.motorNorm, 0);
    // 8 kW unit, 9 kW load: the running load alone is over the rating, so the breaker trips and the house gets nothing
    const trip = simModel({ loadKW: 9, genKW: 8 }, "whole");
    assert.equal(trip.tripped, true);
    assert.equal(trip.outputKW, 0);
    assert.equal(trip.genFeedNorm, 0);
    assert.ok(trip.wouldPct > 100);
  });

  it("moves the right way as each control changes", () => {
    for (const variant of Object.keys(VARIANTS)) {
      for (const genKW of SIZES) {
        let prev = null;
        for (const loadKW of LOADS) {
          const s = simModel({ loadKW, genKW }, variant);
          if (prev) {
            assert.ok(s.headroomKW < prev.headroomKW, "more load leaves less starting headroom");
            assert.ok(s.demandKW > prev.demandKW);
            if (!s.tripped && !prev.tripped && s.starts === prev.starts) {
              assert.ok(s.loadPct >= prev.loadPct, "more load, higher share of the rating");
              assert.ok(s.gasM3h > prev.gasM3h, "more load burns more gas");
            }
          }
          prev = s;
        }
      }
      for (const loadKW of LOADS) {
        let prev = null;
        for (const genKW of SIZES) {
          const s = simModel({ loadKW, genKW }, variant);
          if (prev) {
            assert.ok(s.headroomKW > prev.headroomKW, "a bigger unit has more starting headroom");
            assert.ok(s.surgeKW > prev.surgeKW);
            if (prev.fits) assert.ok(s.fits, "a bigger unit fits whenever a smaller one did");
            if (!s.tripped && !prev.tripped && s.starts === prev.starts) {
              assert.ok(s.loadPct <= prev.loadPct, "a bigger unit runs at a smaller share of its rating");
              assert.ok(s.gasM3h > prev.gasM3h, "a bigger unit burns more gas to idle");
            }
          }
          prev = s;
        }
      }
    }
  });

  it("puts the challenge at 12 kW for a 6 kW whole-house load, one step either side", () => {
    // 12 kW: running 9.5 <= 12, start 16.5 <= 18 -> fits. 10 kW: start 16.5 > 15 -> does not fit
    const at = simModel({ loadKW: 6, genKW: 12 }, "whole");
    const below = simModel({ loadKW: 6, genKW: 10 }, "whole");
    const above = simModel({ loadKW: 6, genKW: 14 }, "whole");
    assert.equal(at.fits, true);
    assert.equal(at.headroomKW, 1.5);
    assert.equal(at.loadPct, 79);
    assert.equal(at.gasM3h, 3.81); // (7.2 + 32.3) x 3.6 / 37.3 = 3.812
    assert.equal(challenge(at), true);
    assert.equal(below.fits, false);
    assert.equal(below.carries, true);
    assert.equal(below.starts, false);
    assert.equal(challenge(below), false);
    assert.equal(above.fits, true);
    assert.equal(challenge(above), false);
    // exactly one size passes at this load
    assert.deepEqual(SIZES.filter((g) => challenge(simModel({ loadKW: 6, genKW: g }, "whole"))), [12]);
  });

  it("does not open with the challenge met, and cannot be met without the air conditioner", () => {
    for (const variant of Object.keys(VARIANTS)) assert.equal(challenge(simModel({}, variant)), false, variant);
    for (const loadKW of LOADS) for (const genKW of SIZES) assert.equal(challenge(simModel({ loadKW, genKW }, "essential")), false);
    // the same answer on the essential panel would be a different motor
    assert.equal(simModel({ loadKW: 6, genKW: 12 }, "essential").motorName, "Sump pump");
  });

  it("follows the outage in order: engine off, running with no load, then carrying the house", () => {
    for (const variant of Object.keys(VARIANTS)) {
      for (const loadKW of LOADS) {
        for (const genKW of SIZES) {
          // phase 0: the grid has just gone down; engine off, switch still on the utility side, nothing flows
          const off = simModel({ loadKW, genKW, phase: 0 }, variant);
          assert.equal(off.phase, 0);
          assert.equal(off.engineOn, false);
          assert.equal(off.engineNorm, 0);
          assert.equal(off.atsNorm, 0);
          assert.equal(off.utilityNorm, 0);
          assert.equal(off.genFeedNorm, 0);
          assert.equal(off.houseGasNorm, 0);
          assert.equal(off.outputKW, 0);
          assert.equal(off.loadPct, 0);
          assert.equal(off.fuelKW, 0);
          assert.equal(off.gasM3h, 0);
          assert.equal(off.tripped, false);
          assert.equal(off.stalled, false);
          // phase 1: running at speed with no load, switch not moved yet: idling gas only
          const idle = simModel({ loadKW, genKW, phase: 1 }, variant);
          assert.equal(idle.engineNorm, 1);
          assert.equal(idle.atsNorm, 0);
          assert.equal(idle.genFeedNorm, 0);
          assert.equal(idle.outputKW, 0);
          assert.equal(idle.tripped, false);
          assert.equal(idle.gasM3h, simModel({ loadKW, genKW, gridUp: 1 }, variant).gasM3h);
          // phase 2 is the default
          assert.deepEqual(simModel({ loadKW, genKW, phase: 2 }, variant), simModel({ loadKW, genKW }, variant));
          // the grid coming back overrides the phase: switch on the utility side, cooling down with no load
          const back = simModel({ loadKW, genKW, gridUp: 1, phase: 0 }, variant);
          assert.equal(back.engineNorm, 1);
          assert.equal(back.atsNorm, 0);
          assert.equal(back.utilityNorm, 1);
        }
      }
    }
    // hand calculations: idling gas 0.6 x 20 = 12 kW; 12 x 3.6 / 37.3 = 1.158 -> 1.16 m3/h
    //                    0.6 x 10 = 6 kW; 6 x 3.6 / 37.3 = 0.579 -> 0.58 m3/h
    const w = simModel({ phase: 1 }, "whole");
    assert.equal(w.fuelKW, 12);
    assert.equal(w.gasM3h, 1.16);
    assert.equal(w.status, "Engine running with no load, switch still on the utility side");
    const e = simModel({ phase: 1 }, "essential");
    assert.equal(e.fuelKW, 6);
    assert.equal(e.gasM3h, 0.58);
    // bad phase values fall back to the default
    assert.equal(simModel({ phase: 7 }, "whole").phase, 2);
    assert.equal(simModel({ phase: "x" }, "whole").phase, 2);
    assert.equal(simModel({ phase: 0.5 }, "whole").phase, 2);
  });

  it("turns the air conditioner off in winter, and leaves the sump pump running", () => {
    // whole house, 6 kW load, 20 kW unit, winter: 6 / 20 = 30 %; 12 + 3.4 x 6 = 32.4 kW; 32.4 x 3.6 / 37.3 = 3.127 -> 3.13
    const w = simModel({ winter: 1 }, "whole");
    assert.equal(w.winter, 1);
    assert.equal(w.motorOn, false);
    assert.equal(w.motorRunKW, 0);
    assert.equal(w.motorStartKW, 0);
    assert.equal(w.outputKW, 6);
    assert.equal(w.loadPct, 30);
    assert.equal(w.fuelKW, 32.4);
    assert.equal(w.gasM3h, 3.13);
    assert.equal(w.motorNorm, 0);
    // the essentials panel has no air conditioner, so winter changes nothing there
    assert.deepEqual({ ...simModel({ winter: 1 }, "essential"), winter: 0 }, simModel({}, "essential"));
    assert.equal(simModel({ winter: 1 }, "essential").headroomKW, 10.6);
    assert.equal(simModel({ winter: "yes" }, "whole").winter, 0);
  });

  it("clamps and snaps bad input", () => {
    const s = simModel({ loadKW: 99, genKW: -5, gridUp: "x" }, "nope");
    assert.equal(s.variant, BASE_VARIANT);
    assert.equal(s.loadKW, SPEC.loadMaxKW);
    assert.equal(s.genKW, SPEC.genMinKW);
    assert.equal(s.gridUp, 0);
    const n = simModel({ loadKW: Number.NaN, genKW: "abc" }, "whole");
    assert.equal(n.loadKW, SPEC.loadMinKW);
    assert.equal(n.genKW, SPEC.genMinKW);
    assert.equal(simModel({ loadKW: 6.2, genKW: 13 }, "whole").loadKW, 6);
    assert.equal(simModel({ loadKW: 6.3, genKW: 13 }, "whole").loadKW, 6.5);
    assert.equal(simModel({ genKW: 13 }, "whole").genKW, 14);
    assert.equal(simModel({ genKW: 11 }, "whole").genKW, 12);
  });
});
