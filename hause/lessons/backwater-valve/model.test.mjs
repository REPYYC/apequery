import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { BASE_VARIANT, SPEC, VARIANTS, simModel } from "./model.mjs";

// the Try it challenge, exactly as build.mjs gives it to the page
const challenge = (sim) => sim.overflow === true && sim.minutesToFloor < 10;

// every stop on the Sewer level slider, as the page computes them
const sewerStops = [];
for (let i = 0; i <= Math.round((SPEC.sewerMaxM - SPEC.sewerMinM) / SPEC.sewerStepM); i++) {
  sewerStops.push(Number((SPEC.sewerMinM + i * SPEC.sewerStepM).toPrecision(14)));
}

describe("backwater-valve simulation model", () => {
  it("is deterministic and finite across the whole slider grid", () => {
    assert.deepEqual(simModel({}, "valve"), simModel({}, "valve"));
    assert.equal(sewerStops.length, 231);
    for (const name of Object.keys(VARIANTS)) {
      for (const s of sewerStops) {
        for (let q = SPEC.flowMinLpm; q <= SPEC.flowMaxLpm; q++) {
          const out = simModel({ sewerLevelM: s, houseFlowLpm: q }, name);
          for (const [k, v] of Object.entries(out)) {
            if (typeof v === "number") {
              assert.ok(Number.isFinite(v), `${k} at ${s} m, ${q} L/min`);
              assert.ok(!Object.is(v, -0), `${k} is minus zero at ${s} m, ${q} L/min`);
            }
          }
          assert.equal(out.sewerLevelM, s);
          assert.equal(out.houseFlowLpm, q);
        }
      }
    }
  });

  it("the storage is the volume of the stated pipe", () => {
    // pi / 4 x 0.10 x 0.10 x 12 = 0.7854 x 0.01 x 12 = 0.094248 m3 = 94.2 L
    assert.equal(SPEC.pipeDiameterM, 0.1);
    assert.equal(SPEC.pipeLengthM, 12);
    assert.equal(simModel({}, "valve").storageL, 94.2);
    assert.ok(Math.abs(0.7854 * 0.01 * 12 * 1000 - 94.2) < 0.06);
  });

  it("the assumptions agree with each other", () => {
    // the middle of a 0.10 m pipe whose bottom is at -0.50 m is at -0.45 m
    assert.ok(Math.abs(SPEC.valveInvertM + SPEC.pipeDiameterM / 2 - SPEC.closeLevelM) < 1e-12);
    // the top of the far end of the pipe is -0.50 + 12 x 0.02 + 0.10 = -0.16 m, under a 0.10 m floor
    const farTop = SPEC.valveInvertM + SPEC.pipeLengthM * SPEC.pipeSlope + SPEC.pipeDiameterM;
    assert.ok(Math.abs(farTop - -0.16) < 1e-9);
    assert.ok(farTop < SPEC.floorDrainM - SPEC.slabThicknessM);
  });

  it("matches a hand calculation at the With valve preset: a dry day", () => {
    // sewer at -1.5 m, a full metre below the pipe (-0.50 m): the flap lies flat and 6 L/min drains away
    const s = simModel({}, "valve");
    assert.equal(s.variant, "valve");
    assert.equal(s.sewerLevelM, -1.5);
    assert.equal(s.houseFlowLpm, 6);
    assert.equal(s.hasValve, true);
    assert.equal(s.sewerAtValve, false);
    assert.equal(s.flapLift, 0);
    assert.equal(s.valveClosed, false);
    assert.equal(s.houseHeld, false);
    assert.equal(s.overflow, false);
    assert.equal(s.minutesToFloor, 0);
    assert.equal(s.sewageIn, false);
    assert.equal(s.floodDepthCm, 0);
    assert.equal(s.basementWet, false);
    assert.equal(s.drainLpm, 6);
    assert.equal(s.houseSideLevelM, -0.5);
    assert.equal(s.flowNorm, 0.2); // 6 / 30
    assert.equal(s.fillPerMinute, 0);
    assert.equal(s.status, "Draining normally");
  });

  it("matches a hand calculation at the No valve preset: a dry day", () => {
    const s = simModel({}, "none");
    assert.equal(s.variant, "none");
    assert.equal(s.hasValve, false);
    assert.equal(s.flapLift, 0);
    assert.equal(s.valveClosed, false);
    assert.equal(s.drainLpm, 6);
    assert.equal(s.sewageIn, false);
    assert.equal(s.basementWet, false);
    assert.equal(s.status, "Draining normally");
  });

  it("matches a hand calculation in a storm, sewer 0.30 m above the floor, one tap running", () => {
    // With valve: flap shut, 94.2 L / 6 L/min = 15.7 min until the floor drain overflows
    const v = simModel({ sewerLevelM: 0.3, houseFlowLpm: 6 }, "valve");
    assert.equal(v.valveClosed, true);
    assert.equal(v.houseHeld, true);
    assert.equal(v.overflow, true);
    assert.equal(v.minutesToFloor, 15.7);
    assert.equal(v.drainLpm, 0);
    assert.equal(v.sewageIn, false);
    assert.equal(v.houseSideLevelM, 0);
    assert.equal(v.fillPerMinute, 0.0637); // 6 / 94.248
    assert.equal(v.status, "Flap shut, house water backing up");
    // No valve: the basement fills to the sewer level, 0.30 m = 30 cm
    const n = simModel({ sewerLevelM: 0.3, houseFlowLpm: 6 }, "none");
    assert.equal(n.valveClosed, false);
    assert.equal(n.overflow, false);
    assert.equal(n.minutesToFloor, 0);
    assert.equal(n.sewageIn, true);
    assert.equal(n.floodDepthCm, 30);
    assert.equal(n.basementWet, true);
    assert.equal(n.drainLpm, 0);
    assert.equal(n.houseSideLevelM, 0.3);
    assert.equal(n.status, "Sewage in the basement");
  });

  it("with nobody using water, a shut flap leaves the basement dry", () => {
    const s = simModel({ sewerLevelM: 0.3, houseFlowLpm: 0 }, "valve");
    assert.equal(s.valveClosed, true);
    assert.equal(s.houseHeld, false);
    assert.equal(s.overflow, false);
    assert.equal(s.basementWet, false);
    assert.equal(s.minutesToFloor, 0);
    assert.equal(s.houseSideLevelM, -0.45);
    assert.equal(s.status, "Flap shut, sewer held back");
  });

  it("the flap lifts as the sewer water rises through the pipe and is shut at -0.45 m", () => {
    // lift = (level + 0.50) / 0.05
    assert.equal(simModel({ sewerLevelM: -0.5 }, "valve").flapLift, 0);
    assert.equal(simModel({ sewerLevelM: -0.5 }, "valve").sewerAtValve, false);
    assert.equal(simModel({ sewerLevelM: -0.49 }, "valve").flapLift, 0.2);
    assert.equal(simModel({ sewerLevelM: -0.49 }, "valve").sewerAtValve, true);
    assert.equal(simModel({ sewerLevelM: -0.47 }, "valve").flapLift, 0.6);
    assert.equal(simModel({ sewerLevelM: -0.47 }, "valve").status, "Sewer water in the pipe");
    assert.equal(simModel({ sewerLevelM: -0.46 }, "valve").flapLift, 0.8);
    assert.equal(simModel({ sewerLevelM: -0.46 }, "valve").valveClosed, false);
    assert.equal(simModel({ sewerLevelM: -0.45 }, "valve").flapLift, 1);
    assert.equal(simModel({ sewerLevelM: -0.45 }, "valve").valveClosed, true);
    let prev = 0;
    for (const s of sewerStops) {
      const out = simModel({ sewerLevelM: s }, "valve");
      assert.ok(out.flapLift >= prev, `lift at ${s}`);
      assert.equal(out.valveClosed, s >= SPEC.closeLevelM);
      assert.equal(simModel({ sewerLevelM: s }, "none").flapLift, 0);
      prev = out.flapLift;
    }
  });

  it("house water reaches the floor drain only when the sewer is above the floor", () => {
    // sewer at the floor exactly: the house water rises to 0 m and then pushes past the flap
    const at = simModel({ sewerLevelM: 0, houseFlowLpm: 10 }, "valve");
    assert.equal(at.valveClosed, true);
    assert.equal(at.houseHeld, true);
    assert.equal(at.overflow, false);
    assert.equal(at.drainLpm, 10);
    assert.equal(at.houseSideLevelM, 0);
    // one slider step higher it spills at the floor drain: 94.2 / 10 = 9.4 min
    const above = simModel({ sewerLevelM: 0.01, houseFlowLpm: 10 }, "valve");
    assert.equal(above.overflow, true);
    assert.equal(above.minutesToFloor, 9.4);
    assert.equal(above.drainLpm, 0);
    // sewer between the valve and the floor: house water backs up to the sewer level, no higher
    const mid = simModel({ sewerLevelM: -0.2, houseFlowLpm: 10 }, "valve");
    assert.equal(mid.valveClosed, true);
    assert.equal(mid.overflow, false);
    assert.equal(mid.houseSideLevelM, -0.2);
    assert.equal(mid.basementWet, false);
    // the same rule without a valve: 0 m is dry, 0.01 m is 1 cm of sewage
    assert.equal(simModel({ sewerLevelM: 0 }, "none").sewageIn, false);
    assert.equal(simModel({ sewerLevelM: 0.01 }, "none").sewageIn, true);
    assert.equal(simModel({ sewerLevelM: 0.01 }, "none").floodDepthCm, 1);
  });

  it("more house water means a shorter time to the floor drain", () => {
    let prev = Infinity;
    for (let q = 1; q <= SPEC.flowMaxLpm; q++) {
      const s = simModel({ sewerLevelM: 0.3, houseFlowLpm: q }, "valve");
      assert.equal(s.overflow, true);
      assert.ok(s.minutesToFloor < prev, `time at ${q} L/min`);
      assert.ok(Math.abs(s.minutesToFloor - 94.248 / q) <= 0.05, `time at ${q} L/min`);
      prev = s.minutesToFloor;
    }
    // 94.2 / 30 = 3.1 min at the top of the slider, 94.2 / 1 = 94.2 min at the bottom
    assert.equal(simModel({ sewerLevelM: 0.3, houseFlowLpm: 30 }, "valve").minutesToFloor, 3.1);
    assert.equal(simModel({ sewerLevelM: 0.3, houseFlowLpm: 1 }, "valve").minutesToFloor, 94.2);
    // the time does not depend on how far above the floor the sewer is
    assert.equal(simModel({ sewerLevelM: 0.05, houseFlowLpm: 12 }, "valve").minutesToFloor, 7.9);
    assert.equal(simModel({ sewerLevelM: 0.3, houseFlowLpm: 12 }, "valve").minutesToFloor, 7.9);
  });

  it("a higher sewer never makes things better, with or without a valve", () => {
    let depth = 0;
    let wasClosed = false, wasWet = false;
    for (const s of sewerStops) {
      const n = simModel({ sewerLevelM: s, houseFlowLpm: 6 }, "none");
      assert.ok(n.floodDepthCm >= depth, `depth at ${s}`);
      depth = n.floodDepthCm;
      const v = simModel({ sewerLevelM: s, houseFlowLpm: 6 }, "valve");
      assert.ok(v.valveClosed || !wasClosed, `flap reopened at ${s}`);
      assert.ok(v.basementWet || !wasWet, `basement dried at ${s}`);
      assert.equal(v.sewageIn, false); // the valve always keeps the sewer out in this model
      wasClosed = v.valveClosed; wasWet = v.basementWet;
    }
    assert.equal(depth, 30);
  });

  it("the challenge flips between 9 and 10 L/min", () => {
    // 94.248 / 9 = 10.47 min: not under 10
    const below = simModel({ sewerLevelM: 0.3, houseFlowLpm: 9 }, "valve");
    assert.equal(below.minutesToFloor, 10.5);
    assert.equal(challenge(below), false);
    // 94.248 / 10 = 9.42 min: under 10
    const above = simModel({ sewerLevelM: 0.3, houseFlowLpm: 10 }, "valve");
    assert.equal(above.minutesToFloor, 9.4);
    assert.equal(challenge(above), true);
    assert.equal(SPEC.challengeMinutes, 10);
  });

  it("the challenge is not met at either preset, and never without a valve", () => {
    assert.equal(challenge(simModel({}, "valve")), false);
    assert.equal(challenge(simModel({}, "none")), false);
    // the Try it step opens with the sewer at 0.30 m and the preset 6 L/min
    assert.equal(challenge(simModel({ sewerLevelM: 0.3 }, "valve")), false);
    assert.equal(challenge(simModel({ sewerLevelM: 0.3 }, "none")), false);
    for (const s of sewerStops) {
      for (let q = 0; q <= SPEC.flowMaxLpm; q++) {
        assert.equal(challenge(simModel({ sewerLevelM: s, houseFlowLpm: q }, "none")), false);
        // with a valve it is met exactly when the sewer is above the floor and the flow is 10 L/min or more
        const v = simModel({ sewerLevelM: s, houseFlowLpm: q }, "valve");
        assert.equal(challenge(v), s > 0 && q >= 10, `${s} m, ${q} L/min`);
        // the two checks the evidence file uses say the same thing as the challenge
        assert.equal(challenge(v), v.overflow === true && v.minutesToFloor <= 9.9);
      }
    }
  });

  it("clamps bad input", () => {
    const s = simModel({ sewerLevelM: Number.NaN, houseFlowLpm: 9999 }, "nope");
    assert.equal(s.variant, BASE_VARIANT);
    assert.equal(s.sewerLevelM, -1.5); // not a number: falls back to the preset
    assert.equal(s.houseFlowLpm, 30);
    assert.equal(simModel({ sewerLevelM: 99 }, "valve").sewerLevelM, 0.3);
    assert.equal(simModel({ sewerLevelM: -99 }, "valve").sewerLevelM, -2);
    assert.equal(simModel({ houseFlowLpm: -5 }, "valve").houseFlowLpm, 0);
    assert.equal(simModel({ houseFlowLpm: 6.4 }, "valve").houseFlowLpm, 6);
    assert.equal(simModel({ sewerLevelM: -0.454 }, "valve").sewerLevelM, -0.45);
    assert.equal(simModel({ sewerLevelM: "0.3", houseFlowLpm: null }, "valve").sewerLevelM, -1.5);
    assert.equal(simModel(null, "valve").houseFlowLpm, 6);
    assert.equal(simModel(undefined, "toString").variant, BASE_VARIANT);
    assert.equal(VARIANTS.valve.sewerLevelM, VARIANTS.none.sewerLevelM);
  });
});
