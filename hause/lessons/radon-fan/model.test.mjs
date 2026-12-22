import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { SPEC, VARIANTS, simModel } from "./model.mjs";

// the challenge predicate, copied from build.mjs (fanOn is false for a fan that is off or worn out)
const challenge = (sim) => sim.fanOn === true && sim.entering === true;

describe("radon-fan simulation model", () => {
  it("is deterministic and finite over the whole slider grid", () => {
    assert.deepEqual(simModel({}, "on"), simModel({}, "on"));
    for (const variant of Object.keys(VARIANTS)) {
      for (let suctionPa = 0; suctionPa <= 15; suctionPa += 0.5) {
        for (let outdoorC = -40; outdoorC <= 20; outdoorC += 1) {
          const s = simModel({ suctionPa, outdoorC }, variant);
          for (const [k, v] of Object.entries(s)) if (typeof v === "number") assert.ok(Number.isFinite(v), `${k} at ${variant} ${suctionPa} ${outdoorC}`);
          assert.ok(s.stackPa > 0, "the slider stops below the indoor temperature, so the stack pull never reverses");
          assert.ok(s.radonBq >= SPEC.backgroundBq);
          // soil gas enters exactly when the house pulls harder than the fan, and only then does the level rise
          assert.equal(s.entering, s.stackPa > s.suctionPa);
          assert.equal(s.radonBq > SPEC.backgroundBq, s.entering);
          assert.equal(s.fanOn, suctionPa > 0);
        }
      }
    }
  });

  it("matches a hand calculation at the fan-on preset", () => {
    // P x g / R = 101325 x 9.81 / 287.05 = 3462.8; x 4.0 m = 13851.2
    // -15 C = 258.15 K, 21 C = 294.15 K: 1 / 258.15 - 1 / 294.15 = 0.00387372 - 0.00339963 = 0.00047409
    // 13851.2 x 0.00047409 = 6.57 Pa -> 6.6
    // gauge 10 / 0.05 = 200 Pa; 200 / 9.79 = 20.4 mm -> 20
    const s = simModel({}, "on");
    assert.equal(s.suctionPa, 10);
    assert.equal(s.outdoorC, -15);
    assert.equal(s.fanOn, true);
    assert.equal(s.stackPa, 6.6);
    assert.equal(s.gaugePa, 200);
    assert.equal(s.gaugeMm, 20);
    assert.equal(s.marginPa, 3.4);
    assert.equal(s.entering, false);
    assert.equal(s.netPa, 0);
    assert.equal(s.entryM3h, 0);
    assert.equal(s.radonBq, 20);
    assert.equal(s.guidelineBq, 200);
    assert.equal(s.status, "Soil gas goes to the pipe");
  });

  it("matches a hand calculation at the fan-off preset", () => {
    // stack pull 6.6 Pa, no fan pull: net 6.6 Pa
    // soil gas 0.3 x 6.6 = 1.98 m3/h; each m3/h adds 36000 / 180 = 200 Bq/m3; 20 + 200 x 1.98 = 416
    const s = simModel({}, "off");
    assert.equal(s.suctionPa, 0);
    assert.equal(s.fanOn, false);
    assert.equal(s.stackPa, 6.6);
    assert.equal(s.gaugePa, 0);
    assert.equal(s.gaugeMm, 0);
    assert.equal(s.marginPa, -6.6);
    assert.equal(s.entering, true);
    assert.equal(s.netPa, 6.6);
    assert.equal(s.entryM3h, 1.98);
    assert.equal(s.radonBq, 416);
    assert.equal(s.status, "Fan off, soil gas coming in");
  });

  it("matches a hand calculation of the stack pull at other temperatures", () => {
    // 0 C = 273.15 K: 13851.2 x (0.00366099 - 0.00339963) = 3.62 -> 3.6
    // -30 C = 243.15 K: 13851.2 x (0.00411269 - 0.00339963) = 9.88 -> 9.9
    // -40 C = 233.15 K: 13851.2 x (0.00428909 - 0.00339963) = 12.32 -> 12.3
    assert.equal(simModel({ outdoorC: 0 }, "on").stackPa, 3.6);
    assert.equal(simModel({ outdoorC: -30 }, "on").stackPa, 9.9);
    assert.equal(simModel({ outdoorC: -40 }, "on").stackPa, 12.3);
    // fan off at -40 C: 20 + 60 x 12.3 = 758
    assert.equal(simModel({ outdoorC: -40 }, "off").radonBq, 758);
  });

  it("colder outdoors means a stronger stack pull and never a lower radon level", () => {
    for (const variant of Object.keys(VARIANTS)) {
      let prev = simModel({ outdoorC: 20 }, variant);
      for (let outdoorC = 19; outdoorC >= -40; outdoorC -= 1) {
        const s = simModel({ outdoorC }, variant);
        assert.ok(s.stackPa >= prev.stackPa, `stack at ${outdoorC}`);
        assert.ok(s.radonBq >= prev.radonBq, `radon at ${outdoorC}`);
        prev = s;
      }
    }
    assert.ok(simModel({ outdoorC: -40 }, "off").stackPa > simModel({ outdoorC: 20 }, "off").stackPa);
  });

  it("more suction means a higher gauge reading and never a higher radon level", () => {
    let prev = simModel({ suctionPa: 0, outdoorC: -40 }, "on");
    for (let suctionPa = 0.5; suctionPa <= 15; suctionPa += 0.5) {
      const s = simModel({ suctionPa, outdoorC: -40 }, "on");
      assert.ok(s.gaugePa > prev.gaugePa);
      assert.ok(s.gaugeMm >= prev.gaugeMm);
      assert.ok(s.radonBq <= prev.radonBq);
      assert.ok(s.marginPa > prev.marginPa);
      prev = s;
    }
    // 15 Pa under the slab: 300 Pa at the gauge, 300 / 9.79 = 30.6 mm -> 31
    assert.equal(prev.gaugePa, 300);
    assert.equal(prev.gaugeMm, 31);
    assert.equal(prev.entering, false); // 15 Pa beats the 12.3 Pa stack pull at -40 C
  });

  it("soil gas starts entering exactly where the stack pull passes the fan pull", () => {
    // 10 Pa of suction: at -30 C the stack pull is 9.9 Pa (fan still ahead), at -31 C it is 10.1 Pa (house ahead)
    // -31 C = 242.15 K: 13851.2 x (0.00412967 - 0.00339963) = 10.11 -> 10.1; radon 20 + 60 x 0.1 = 26
    const holds = simModel({ suctionPa: 10, outdoorC: -30 }, "on");
    const enters = simModel({ suctionPa: 10, outdoorC: -31 }, "on");
    assert.equal(holds.entering, false);
    assert.equal(holds.marginPa, 0.1);
    assert.equal(holds.radonBq, 20);
    assert.equal(enters.stackPa, 10.1);
    assert.equal(enters.entering, true);
    assert.equal(enters.marginPa, -0.1);
    assert.equal(enters.netPa, 0.1);
    assert.equal(enters.entryM3h, 0.03);
    assert.equal(enters.radonBq, 26);
    // at -15 C the stack pull is 6.6 Pa: 7.0 Pa of suction holds, 6.5 Pa does not
    assert.equal(simModel({ suctionPa: 7, outdoorC: -15 }, "on").entering, false);
    assert.equal(simModel({ suctionPa: 6.5, outdoorC: -15 }, "on").entering, true);
    assert.equal(simModel({ suctionPa: 6.5, outdoorC: -15 }, "on").radonBq, 26);
  });

  it("the challenge accepts exactly the states where the fan runs and soil gas still enters", () => {
    assert.equal(challenge(simModel({}, "on")), false); // fan ahead
    assert.equal(challenge(simModel({}, "off")), false); // fan off: not a running system
    assert.equal(challenge(simModel({ outdoorC: -30 }, "on")), false);
    assert.equal(challenge(simModel({ outdoorC: -31 }, "on")), true);
    assert.equal(challenge(simModel({ suctionPa: 7 }, "on")), false);
    assert.equal(challenge(simModel({ suctionPa: 6.5 }, "on")), true);
    assert.equal(challenge(simModel({ suctionPa: 0.5 }, "off")), true); // a weak fan is not enough
    assert.equal(challenge(simModel({ suctionPa: 0, outdoorC: -40 }, "on")), false);
  });

  it("a new fan under a sealed floor gives the same numbers as before wear was modelled", () => {
    for (const variant of Object.keys(VARIANTS)) {
      const s = simModel({}, variant);
      assert.equal(s.ageYears, 0);
      assert.equal(s.sealed, 1);
      assert.equal(s.conditionPct, 100);
      assert.equal(s.yearsLeft, 10);
      assert.equal(s.wearStage, 0);
      assert.equal(s.wornOut, false);
      assert.equal(s.heldPa, s.suctionPa); // nothing is lost to wear or to open cracks
      assert.equal(s.fanPa, s.suctionPa);
      assert.equal(s.wearNorm, 0);
      assert.equal(s.iceNorm, 0); // -15 C is above the -20 C where ice is drawn
    }
    assert.equal(simModel({}, "on").hazeNorm, 0);
    // fan off: (416 - 20) / (400 - 20) = 1.04, capped at 1
    assert.equal(simModel({}, "off").hazeNorm, 1);
  });

  it("fan condition and years left follow the 10-year life", () => {
    // condition = 100 x (1 - age / 10), years left = 10 - age, both never below 0
    const expected = { 0: [100, 10, 0], 2: [80, 8, 0], 3: [70, 7, 1], 5: [50, 5, 2], 6: [40, 4, 2], 8: [20, 2, 3], 9: [10, 1, 3], 10: [0, 0, 4], 15: [0, 0, 4], 20: [0, 0, 4] };
    for (const [age, [cond, left, stage]] of Object.entries(expected)) {
      const s = simModel({ ageYears: Number(age) }, "on");
      assert.equal(s.conditionPct, cond, `condition at ${age}`);
      assert.equal(s.yearsLeft, left, `years left at ${age}`);
      assert.equal(s.wearStage, stage, `stage at ${age}`);
    }
    let prev = simModel({ ageYears: 0 }, "on");
    for (let ageYears = 1; ageYears <= 20; ageYears += 1) {
      const s = simModel({ ageYears }, "on");
      assert.ok(s.conditionPct <= prev.conditionPct);
      assert.ok(s.yearsLeft <= prev.yearsLeft);
      assert.ok(s.heldPa <= prev.heldPa, `suction held at ${ageYears}`);
      assert.ok(s.gaugeMm <= prev.gaugeMm, `gauge at ${ageYears}`);
      assert.ok(s.radonBq >= prev.radonBq, `radon at ${ageYears}`);
      assert.ok(s.wearNorm >= prev.wearNorm);
      prev = s;
    }
  });

  it("a worn fan holds less suction, and stops at the end of its life", () => {
    // share of full suction = 0.4 + 0.6 x condition / 100
    // 3 years: 70 % -> 0.82 -> 8.2 Pa; gauge 8.2 / 0.05 = 164 Pa, 164 / 9.79 = 16.8 mm -> 17
    const three = simModel({ ageYears: 3 }, "on");
    assert.equal(three.heldPa, 8.2);
    assert.equal(three.gaugePa, 164);
    assert.equal(three.gaugeMm, 17);
    assert.equal(three.entering, false);
    // 5 years: 50 % -> 0.70 -> 7.0 Pa, still above the 6.6 Pa stack pull; gauge 140 Pa, 14.3 mm -> 14
    const five = simModel({ ageYears: 5 }, "on");
    assert.equal(five.heldPa, 7);
    assert.equal(five.gaugeMm, 14);
    assert.equal(five.entering, false);
    assert.equal(five.radonBq, 20);
    // 6 years: 40 % -> 0.64 -> 6.4 Pa, below 6.6: net 0.2 Pa, 0.06 m3/h, 20 + 200 x 0.06 = 32
    const six = simModel({ ageYears: 6 }, "on");
    assert.equal(six.heldPa, 6.4);
    assert.equal(six.gaugePa, 128);
    assert.equal(six.gaugeMm, 13);
    assert.equal(six.fanOn, true);
    assert.equal(six.entering, true);
    assert.equal(six.netPa, 0.2);
    assert.equal(six.radonBq, 32);
    // 8 years: 20 % -> 0.52 -> 5.2 Pa: net 1.4 Pa, 0.42 m3/h, 20 + 84 = 104; gauge 104 Pa, 10.6 mm -> 11
    const eight = simModel({ ageYears: 8 }, "on");
    assert.equal(eight.heldPa, 5.2);
    assert.equal(eight.gaugeMm, 11);
    assert.equal(eight.radonBq, 104);
    // 10 years: condition 0, the fan has stopped: the same numbers as the fan-off preset
    const ten = simModel({ ageYears: 10 }, "on");
    assert.equal(ten.wornOut, true);
    assert.equal(ten.fanOn, false);
    assert.equal(ten.heldPa, 0);
    assert.equal(ten.gaugeMm, 0);
    assert.equal(ten.fanNorm, 0);
    assert.equal(ten.entering, true);
    assert.equal(ten.radonBq, 416);
    assert.equal(ten.radonBq, simModel({}, "off").radonBq);
    assert.equal(ten.hazeNorm, 1);
    assert.equal(ten.status, "Fan worn out and stopped, soil gas coming in");
    assert.equal(simModel({ ageYears: 10 }, "off").status, "Fan off, soil gas coming in");
  });

  it("cracks and a sump lid that are not kept sealed cost a quarter of the suction under the floor", () => {
    // new fan: 10 x 0.75 = 7.5 Pa, still above 6.6; the gauge on the pipe does not change
    const open = simModel({ sealed: 0 }, "on");
    assert.equal(open.sealed, 0);
    assert.equal(open.fanPa, 10);
    assert.equal(open.heldPa, 7.5);
    assert.equal(open.gaugeMm, 20);
    assert.equal(open.entering, false);
    // at -20 C the stack pull is 13851.2 x (1 / 253.15 - 1 / 294.15) = 7.63 -> 7.6: sealed holds, unsealed does not
    assert.equal(simModel({ outdoorC: -20 }, "on").stackPa, 7.6);
    assert.equal(simModel({ outdoorC: -20 }, "on").entering, false);
    assert.equal(simModel({ outdoorC: -20, sealed: 0 }, "on").entering, true);
    assert.equal(simModel({ outdoorC: -20, sealed: 0 }, "on").radonBq, 26); // net 0.1 Pa
    // the wear step: 6 years, not sealed, -30 C: 10 x 0.64 x 0.75 = 4.8 Pa against 9.9 Pa
    // net 5.1 Pa, 0.3 x 5.1 = 1.53 m3/h, 20 + 200 x 1.53 = 326
    const worn = simModel({ ageYears: 6, sealed: 0, outdoorC: -30 }, "on");
    assert.equal(worn.conditionPct, 40);
    assert.equal(worn.yearsLeft, 4);
    assert.equal(worn.fanPa, 6.4);
    assert.equal(worn.heldPa, 4.8);
    assert.equal(worn.stackPa, 9.9);
    assert.equal(worn.gaugeMm, 13);
    assert.equal(worn.netPa, 5.1);
    assert.equal(worn.entryM3h, 1.53);
    assert.equal(worn.radonBq, 326);
    assert.equal(worn.iceNorm, 0.5); // (-20 - -30) / 20
    assert.equal(challenge(worn), true);
    // the same step with the fan off: 20 + 60 x 9.9 = 614, and no ice because no moist gas is moving
    const wornOff = simModel({ ageYears: 6, sealed: 0, outdoorC: -30 }, "off");
    assert.equal(wornOff.radonBq, 614);
    assert.equal(wornOff.iceNorm, 0);
    assert.equal(wornOff.gaugeMm, 0);
    // sealing never makes things worse, at any age or temperature
    for (let ageYears = 0; ageYears <= 20; ageYears += 1) {
      for (let outdoorC = -40; outdoorC <= 20; outdoorC += 5) {
        const a = simModel({ ageYears, outdoorC, sealed: 1 }, "on"), b = simModel({ ageYears, outdoorC, sealed: 0 }, "on");
        assert.ok(a.heldPa >= b.heldPa);
        assert.ok(a.radonBq <= b.radonBq);
        assert.equal(a.gaugeMm, b.gaugeMm);
        for (const s of [a, b]) for (const [k, v] of Object.entries(s)) if (typeof v === "number") assert.ok(Number.isFinite(v), `${k} at ${ageYears} ${outdoorC}`);
        assert.equal(a.entering, a.stackPa > a.heldPa);
        assert.equal(a.fanOn, ageYears < 10);
      }
    }
  });

  it("ice is drawn at the outlet only in deep cold while the fan runs", () => {
    assert.equal(simModel({ outdoorC: -20 }, "on").iceNorm, 0);
    assert.equal(simModel({ outdoorC: -21 }, "on").iceNorm, 0.05);
    assert.equal(simModel({ outdoorC: -40 }, "on").iceNorm, 1);
    assert.equal(simModel({ outdoorC: -40 }, "off").iceNorm, 0);
    assert.equal(simModel({ outdoorC: -40, ageYears: 10 }, "on").iceNorm, 0);
  });

  it("the challenge can also be met by an ageing fan, but not by a fan that has stopped", () => {
    assert.equal(challenge(simModel({ ageYears: 5 }, "on")), false); // 7.0 Pa still beats 6.6 Pa
    assert.equal(challenge(simModel({ ageYears: 6 }, "on")), true); // 6.4 Pa does not
    assert.equal(challenge(simModel({ ageYears: 9 }, "on")), true);
    assert.equal(challenge(simModel({ ageYears: 10 }, "on")), false); // stopped: not a running fan
    assert.equal(challenge(simModel({ sealed: 0 }, "on")), false); // 7.5 Pa still beats 6.6 Pa
    assert.equal(challenge(simModel({ sealed: 0, outdoorC: -20 }, "on")), true);
  });

  it("clamps bad input", () => {
    const s = simModel({ suctionPa: Number.NaN, outdoorC: 9999 }, "nope");
    assert.equal(s.variant, "on");
    assert.equal(s.suctionPa, 0);
    assert.equal(s.outdoorC, 20);
    const t = simModel({ suctionPa: 99, outdoorC: -999 }, "off");
    assert.equal(t.suctionPa, 15);
    assert.equal(t.outdoorC, -40);
    assert.equal(simModel({ suctionPa: 3.26 }, "on").suctionPa, 3.5); // snaps to the 0.5 Pa slider grid
    assert.ok(VARIANTS.off.suctionPa < VARIANTS.on.suctionPa);
    const u = simModel({ ageYears: Number.NaN, sealed: Number.NaN }, "on");
    assert.equal(u.ageYears, 0);
    assert.equal(u.sealed, 1);
    assert.equal(simModel({ ageYears: 99 }, "on").ageYears, 20);
    assert.equal(simModel({ ageYears: -4 }, "on").ageYears, 0);
    assert.equal(simModel({ ageYears: 2.6 }, "on").ageYears, 3); // whole years
    assert.equal(simModel({ sealed: 7 }, "on").sealed, 1);
    assert.equal(simModel({ sealed: -1 }, "on").sealed, 0);
  });
});
