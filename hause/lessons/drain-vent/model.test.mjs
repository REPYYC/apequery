import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { SPEC, VARIANTS, simModel } from "./model.mjs";

// the challenge predicate, copied from build.mjs
const challenge = (sim) => sim.waterLs === 1 && sim.mostClosedSafe === true;

// independent hand formulas (not the model's code)
const A = Math.PI / 4 * 0.038 ** 2; // 1.1341e-3 m2
const roofSuction = (waterLs, f) => 0.6 * ((10 * waterLs) / 1000 / (0.6 * A * f)) ** 2;

describe("drain-vent simulation model", () => {
  it("is deterministic and finite over the whole slider grid", () => {
    assert.deepEqual(simModel({}, "roof"), simModel({}, "roof"));
    for (const variant of Object.keys(VARIANTS)) {
      for (let w = 0; w <= 20; w++) {
        for (let v = 0; v <= 100; v += 5) {
          const s = simModel({ waterLs: w / 10, ventPct: v }, variant);
          for (const [k, x] of Object.entries(s)) if (typeof x === "number") assert.ok(Number.isFinite(x), `${k} at ${variant} ${w / 10} ${v}`);
          assert.ok(s.sealMm >= 0 && s.sealMm <= 50);
          assert.ok(s.suctionPa >= 0 && s.suctionPa <= 490);
          assert.equal(s.broken, s.sealMm === 0);
          assert.equal(s.meetsTarget, s.sealMm >= 25);
          // the air that comes in adds up to the air the falling water drags down (to rounding)
          if (s.waterLs > 0) assert.ok(Math.abs(s.ventAirLs + s.valveAirLs + s.trapAirLs - s.airDemandLs) <= 0.15, `air sum ${variant} ${w} ${v}`);
          if (!s.hasValve) assert.equal(s.valveAirLs, 0);
          if (!s.broken) assert.equal(s.trapAirLs, 0);
        }
      }
    }
  });

  it("matches a hand calculation at the Roof vent preset", () => {
    // A = pi / 4 x 0.038^2 = 1.1341e-3 m2; 0.010 / (0.6 x 1.1341e-3) = 14.696 m/s; 0.6 x 14.696^2 = 129.58 Pa
    // 129.58 / 9.81 = 13.21 mm pulled down; 50 - 13.21 = 36.79 mm left
    assert.ok(Math.abs(roofSuction(1, 1) - 129.58) < 0.01);
    const s = simModel({}, "roof");
    assert.equal(s.waterLs, 1);
    assert.equal(s.ventPct, 100);
    assert.equal(s.airDemandLs, 10);
    assert.equal(s.suctionPa, 130);
    assert.equal(s.sealPulledMm, 13.2);
    assert.equal(s.sealMm, 36.8);
    assert.equal(s.broken, false);
    assert.equal(s.ventAirLs, 10);
    assert.equal(s.valveAirLs, 0);
    assert.equal(s.trapAirLs, 0);
    assert.equal(s.meetsTarget, true);
    assert.equal(s.mostClosedSafe, false);
    assert.equal(s.status, "Seal holds");
  });

  it("matches a hand calculation at the Air admittance valve preset", () => {
    // Roof alone would need 129.58 Pa, over the valve's 50 Pa, so the valve opens and shares the air.
    // Check by putting dp = 58.3 Pa back in: roof 0.6 x 1.1341e-3 x sqrt(2 x 58.3 / 1.2) = 6.708e-3 m3/s;
    // valve 0.6 x 1.5e-3 x sqrt(2 x 8.3 / 1.2) = 3.347e-3 m3/s; sum 10.06e-3, about the 10.0e-3 needed.
    const roof = 0.6 * A * Math.sqrt((2 * 58.3) / 1.2), valve = 0.6 * 1.5e-3 * Math.sqrt((2 * 8.3) / 1.2);
    assert.ok(Math.abs(roof + valve - 0.010) < 0.0001);
    const s = simModel({}, "aav");
    assert.equal(s.suctionPa, 58);
    assert.equal(s.sealMm, 44.1);
    assert.equal(s.sealPulledMm, 5.9);
    assert.equal(s.valveOpen, true);
    assert.equal(s.ventAirLs, 6.7);
    assert.equal(s.valveAirLs, 3.3);
    assert.equal(s.mostClosedSafe, false);
  });

  it("matches hand calculations at other settings", () => {
    // Roof vent, 60 % open: 129.58 / 0.36 = 359.94 Pa; 359.94 / 9.81 = 36.69 mm; 50 - 36.69 = 13.31 mm
    const r60 = simModel({ ventPct: 60 }, "roof");
    assert.equal(r60.suctionPa, 360);
    assert.equal(r60.sealMm, 13.3);
    // Roof vent, 30 % open: 129.58 / 0.09 = 1439.8 Pa, past the trap's 490.5 Pa limit: the seal breaks.
    // At 490.5 Pa the vent passes 0.6 x 1.1341e-3 x 0.3 x sqrt(2 x 490.5 / 1.2) = 5.84e-3 m3/s; the other 4.2 L/s
    // comes through the trap.
    const r30 = simModel({ ventPct: 30 }, "roof");
    assert.equal(r30.broken, true);
    assert.equal(r30.sealMm, 0);
    assert.equal(r30.suctionPa, 490);
    assert.equal(r30.ventAirLs, 5.8);
    assert.equal(r30.trapAirLs, 4.2);
    assert.equal(r30.status, "Seal broken, sewer gas can get in");
    // Roof vent fully frosted: no air from the roof, all 10 L/s through the broken trap
    const r0 = simModel({ ventPct: 0 }, "roof");
    assert.equal(r0.broken, true);
    assert.equal(r0.ventAirLs, 0);
    assert.equal(r0.trapAirLs, 10);
    // Valve, vent fully frosted: 50 + 0.6 x (0.010 / (0.6 x 1.5e-3))^2 = 50 + 74.07 = 124.07 Pa;
    // 124.07 / 9.81 = 12.65 mm; 50 - 12.65 = 37.35 mm, shown as 37.4
    const a0 = simModel({ ventPct: 0 }, "aav");
    assert.equal(a0.suctionPa, 124);
    assert.equal(a0.sealMm, 37.4);
    assert.equal(a0.ventAirLs, 0);
    assert.equal(a0.valveAirLs, 10);
    // Valve, 2.0 L/s, vent frosted: 50 + 0.6 x (0.020 / 9e-4)^2 = 50 + 296.3 = 346.3 Pa; 50 - 35.30 = 14.70 mm
    const a2 = simModel({ waterLs: 2, ventPct: 0 }, "aav");
    assert.equal(a2.suctionPa, 346);
    assert.equal(a2.sealMm, 14.7);
    // a small flow: roof alone needs 129.58 x 0.6^2 = 46.65 Pa, under 50, so the valve stays shut
    const a06 = simModel({ waterLs: 0.6 }, "aav");
    assert.equal(a06.valveOpen, false);
    assert.equal(a06.suctionPa, 47);
    assert.equal(a06.sealMm, 45.2);
    // no water, no suction
    const none = simModel({ waterLs: 0 }, "roof");
    assert.equal(none.suctionPa, 0);
    assert.equal(none.sealMm, 50);
    assert.equal(none.status, "No water falling");
  });

  it("more water never lowers the suction or raises the seal", () => {
    for (const variant of Object.keys(VARIANTS)) for (const v of [0, 50, 75, 100]) {
      let prev = simModel({ waterLs: 0, ventPct: v }, variant);
      for (let w = 1; w <= 20; w++) {
        const s = simModel({ waterLs: w / 10, ventPct: v }, variant);
        assert.ok(s.suctionPa >= prev.suctionPa, `suction ${variant} ${v} ${w}`);
        assert.ok(s.sealMm <= prev.sealMm, `seal ${variant} ${v} ${w}`);
        assert.ok(s.airDemandLs > prev.airDemandLs);
        prev = s;
      }
    }
  });

  it("closing the vent never lowers the suction or raises the seal", () => {
    for (const variant of Object.keys(VARIANTS)) for (const w of [0.5, 1, 2]) {
      let prev = simModel({ waterLs: w, ventPct: 100 }, variant);
      for (let v = 95; v >= 0; v -= 5) {
        const s = simModel({ waterLs: w, ventPct: v }, variant);
        assert.ok(s.suctionPa >= prev.suctionPa, `suction ${variant} ${w} ${v}`);
        assert.ok(s.sealMm <= prev.sealMm, `seal ${variant} ${w} ${v}`);
        assert.ok(s.ventAirLs <= prev.ventAirLs);
        prev = s;
      }
    }
  });

  it("the valve never lets the suction rise above what the roof vent alone gives", () => {
    for (let w = 0; w <= 20; w++) for (let v = 5; v <= 100; v += 5) {
      const r = simModel({ waterLs: w / 10, ventPct: v }, "roof");
      const a = simModel({ waterLs: w / 10, ventPct: v }, "aav");
      assert.ok(a.suctionPa <= r.suctionPa);
      assert.ok(a.sealMm >= r.sealMm);
    }
  });

  it("the challenge threshold sits between 75 % and 70 % open with the roof vent", () => {
    // 75 %: 129.58 / 0.5625 = 230.36 Pa, 50 - 23.48 = 26.52 mm (meets 25 mm)
    // 70 %: 129.58 / 0.49 = 264.45 Pa, 50 - 26.96 = 23.04 mm (does not)
    assert.ok(roofSuction(1, 0.75) < 245.25 && roofSuction(1, 0.7) > 245.25);
    const at75 = simModel({ waterLs: 1, ventPct: 75 }, "roof");
    const at70 = simModel({ waterLs: 1, ventPct: 70 }, "roof");
    const at80 = simModel({ waterLs: 1, ventPct: 80 }, "roof");
    assert.equal(at75.suctionPa, 230);
    assert.equal(at75.sealMm, 26.5);
    assert.equal(at75.meetsTarget, true);
    assert.equal(at75.mostClosedSafe, true);
    assert.equal(at70.suctionPa, 264);
    assert.equal(at70.sealMm, 23);
    assert.equal(at70.meetsTarget, false);
    assert.equal(at70.mostClosedSafe, false);
    assert.equal(at80.meetsTarget, true);
    assert.equal(at80.mostClosedSafe, false); // 75 % still holds, so 80 % is not the most closed
  });

  it("the challenge accepts exactly the most closed safe setting at 1.0 L/s", () => {
    for (const variant of Object.keys(VARIANTS)) {
      const ok = [];
      for (let v = 0; v <= 100; v += 5) if (challenge(simModel({ waterLs: 1, ventPct: v }, variant))) ok.push(v);
      assert.deepEqual(ok, variant === "roof" ? [75] : [0]);
    }
    assert.equal(challenge(simModel({}, "roof")), false); // not met at either preset
    assert.equal(challenge(simModel({}, "aav")), false);
    // other water flows do not count, even at their own edge
    assert.equal(simModel({ waterLs: 0.9, ventPct: 70 }, "roof").mostClosedSafe, true);
    assert.equal(challenge(simModel({ waterLs: 0.9, ventPct: 70 }, "roof")), false);
    assert.equal(challenge(simModel({ waterLs: 1.1, ventPct: 75 }, "roof")), false);
    // with the valve, the fully frosted vent is the edge at 1.0 L/s
    assert.equal(simModel({ waterLs: 1, ventPct: 0 }, "aav").sealMm, 37.4);
  });

  it("matches the step copy and limits added after review", () => {
    // step 1 runs with no water falling: the valve stays shut and the seal is full
    const sink = simModel({ waterLs: 0, ventPct: 100 }, "aav");
    assert.equal(sink.suctionPa, 0);
    assert.equal(sink.valveOpen, false);
    assert.equal(sink.valveAirLs, 0);
    assert.equal(sink.sealMm, 50);
    // step 6, roof: a broken seal lets room air in through the trap (in, never out, in this model)
    const broken = simModel({ waterLs: 1, ventPct: 30 }, "roof");
    assert.equal(broken.broken, true);
    assert.ok(broken.trapAirLs > 0);
    assert.equal(broken.ventAirLs + broken.trapAirLs, broken.airDemandLs);
    // limits: from 1.4 L/s no vent setting keeps 25 mm, 1.3 L/s still does with the vent fully open
    assert.equal(simModel({ waterLs: 1.3, ventPct: 100 }, "roof").meetsTarget, true);
    for (let v = 0; v <= 100; v += 5) assert.equal(simModel({ waterLs: 1.4, ventPct: v }, "roof").meetsTarget, false);
    // limits: at 2.0 L/s even a fully open vent loses the seal in this lumped model (4 x 129.6 = 518 Pa > 490.5 Pa)
    assert.equal(simModel({ waterLs: 2, ventPct: 100 }, "roof").broken, true);
    assert.equal(simModel({ waterLs: 1.9, ventPct: 100 }, "roof").broken, false);
    // limits: with the valve fitted and the vent fully open, the seal stays at or above about 37 mm at every flow
    for (let w = 0; w <= 20; w += 1) assert.ok(simModel({ waterLs: w / 10, ventPct: 100 }, "aav").sealMm >= 37);
    // step 5, aav: the valve brings in more than half of the air
    const s60 = simModel({ waterLs: 1, ventPct: 60 }, "aav");
    assert.ok(s60.valveAirLs > s60.airDemandLs / 2);
  });

  it("clamps bad input", () => {
    const s = simModel({ waterLs: Number.NaN, ventPct: 9999 }, "nope");
    assert.equal(s.variant, "roof");
    assert.equal(s.waterLs, 0);
    assert.equal(s.ventPct, 100);
    const t = simModel({ waterLs: 99, ventPct: -40 }, "aav");
    assert.equal(t.waterLs, 2);
    assert.equal(t.ventPct, 0);
    assert.equal(simModel({ ventPct: 73 }, "roof").ventPct, 75); // snaps to the 5 % slider grid
    assert.equal(simModel({ waterLs: 1.04 }, "roof").waterLs, 1);
    assert.equal(SPEC.sealDepthMm, 50);
  });
});
