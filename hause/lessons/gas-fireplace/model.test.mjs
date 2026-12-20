import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { SPEC, VARIANTS, glassFluxWm2, simModel } from "./model.mjs";

// independent hand version of the glass balance, in W/m2, for a glass temperature in degrees Celsius
const handFlux = (tC) => 0.9 * 5.67e-8 * ((tC + 273.15) ** 4 - 293.15 ** 4) + 8 * (tC - 20);

describe("gas-fireplace simulation model", () => {
  it("is deterministic and finite over the whole slider grid", () => {
    assert.deepEqual(simModel({}, "fanOn"), simModel({}, "fanOn"));
    for (const variant of Object.keys(VARIANTS)) {
      for (let flamePct = 50; flamePct <= 100; flamePct++) {
        for (let fanPct = 0; fanPct <= 100; fanPct += 10) {
          const s = simModel({ flamePct, fanPct }, variant);
          for (const [k, v] of Object.entries(s)) if (typeof v === "number") assert.ok(Number.isFinite(v), k);
          // the three shares always add up to all of the heat in the gas
          assert.equal(s.glassPct + s.convPct + s.ventPct, 100);
          assert.equal(s.roomPct + s.ventPct, 100);
          assert.ok(Math.abs(s.roomKW + s.ventKW - s.inputKW) <= 0.011, "kW add up to the gas input");
        }
      }
    }
  });

  it("matches a hand calculation at the Fan on preset", () => {
    // gas input 8.8 x 0.70 = 6.16 kW; gas 6.16 x 3.6 / 37.3 = 0.5945 m3/h
    // glass 25 % = 1.54 kW; room air 45 % = 2.772 kW; to the room 4.312 kW (70 %); up the vent 30 % = 1.848 kW
    const s = simModel({}, "fanOn");
    assert.equal(s.flamePct, 70);
    assert.equal(s.fanPct, 100);
    assert.equal(s.inputKW, 6.16);
    assert.equal(s.gasM3h, 0.59);
    assert.equal(s.glassKW, 1.54);
    assert.equal(s.convKW, 2.77);
    assert.equal(s.roomKW, 4.31);
    assert.equal(s.roomPct, 70);
    assert.equal(s.ventKW, 1.85);
    assert.equal(s.ventPct, 30);
    assert.equal(s.fanStopped, false);
    assert.equal(s.heatMatched, false);
    // exhaust: 44 kg per kg of gas x 0.68 / 37,300 = 0.000802 kg/s per kW; (0.30 - 0.10) / (0.000802 x 1.1) = 226.7 K
    assert.equal(s.exhaustRiseC, 227);
    // the target the challenge uses is this preset's heat to the room
    assert.equal(SPEC.targetKW, s.roomKW);
  });

  it("matches a hand calculation at the Fan off preset", () => {
    // same 6.16 kW of gas; room air 35 % = 2.156 kW; to the room 1.54 + 2.156 = 3.696 kW (60 %); vent 40 % = 2.464 kW
    const s = simModel({}, "fanOff");
    assert.equal(s.flamePct, 70);
    assert.equal(s.fanPct, 0);
    assert.equal(s.inputKW, 6.16);
    assert.equal(s.convKW, 2.16);
    assert.equal(s.roomKW, 3.7);
    assert.equal(s.roomPct, 60);
    assert.equal(s.ventKW, 2.46);
    assert.equal(s.ventPct, 40);
    assert.equal(s.fanStopped, true);
    assert.equal(s.heatMatched, false);
    // (0.40 - 0.10) / (0.000802 x 1.1) = 340.0 K
    assert.equal(s.exhaustRiseC, 340);
    // 4.31 - 3.70 = 0.61 kW less reaches the room than with the fan on
    assert.equal(Math.round((simModel({}, "fanOn").roomKW - s.roomKW) * 100) / 100, 0.61);
  });

  it("the glass temperature balances the heat leaving the glass", () => {
    // preset: 1.54 kW over 0.5 m2 = 3,080 W/m2. By hand, 180.5 C gives off 3,068 W/m2 and 181.5 C gives off 3,095 W/m2.
    assert.equal(simModel({}, "fanOn").glassC, 181);
    assert.ok(handFlux(180.5) < 3080 && handFlux(181.5) > 3080);
    // lowest flame: 4.4 kW x 0.25 / 0.5 = 2,200 W/m2 -> 146 C. Highest: 8.8 x 0.25 / 0.5 = 4,400 W/m2 -> 225 C.
    assert.equal(simModel({ flamePct: 50 }, "fanOn").glassC, 146);
    assert.ok(handFlux(145.5) < 2200 && handFlux(146.5) > 2200);
    assert.equal(simModel({ flamePct: 100 }, "fanOn").glassC, 225);
    assert.ok(handFlux(224.5) < 4400 && handFlux(225.5) > 4400);
    // the exported helper is the same formula
    assert.ok(Math.abs(glassFluxWm2(181) - handFlux(181)) < 1e-6);
    // every grid point: the answer is within half a degree of balance
    for (let flamePct = 50; flamePct <= 100; flamePct++) {
      const s = simModel({ flamePct }, "fanOn");
      const need = (SPEC.maxInputKW * (flamePct / 100) * 0.25 * 1000) / 0.5;
      assert.ok(handFlux(s.glassC - 0.5) <= need && handFlux(s.glassC + 0.5) >= need, "flame " + flamePct);
    }
    // in this model the fan does not change the glass
    assert.equal(simModel({ flamePct: 70, fanPct: 0 }, "fanOn").glassC, 181);
  });

  it("more flame means more gas, more heat to the room and hotter glass", () => {
    let prev = simModel({ flamePct: 50, fanPct: 100 }, "fanOn");
    for (let flamePct = 51; flamePct <= 100; flamePct++) {
      const s = simModel({ flamePct, fanPct: 100 }, "fanOn");
      assert.ok(s.inputKW > prev.inputKW);
      assert.ok(s.roomKW > prev.roomKW);
      assert.ok(s.ventKW >= prev.ventKW);
      assert.ok(s.glassC >= prev.glassC);
      assert.equal(s.roomPct, 70); // the shares do not change with the flame
      prev = s;
    }
    assert.ok(simModel({ flamePct: 100 }, "fanOn").glassC > simModel({ flamePct: 50 }, "fanOn").glassC);
  });

  it("more fan means more heat to the room and less up the vent", () => {
    let prev = simModel({ flamePct: 70, fanPct: 0 }, "fanOn");
    for (let fanPct = 10; fanPct <= 100; fanPct += 10) {
      const s = simModel({ flamePct: 70, fanPct }, "fanOn");
      assert.equal(s.inputKW, prev.inputKW); // the fan does not change the gas burned
      assert.ok(s.roomKW > prev.roomKW);
      assert.ok(s.ventKW < prev.ventKW);
      assert.ok(s.exhaustRiseC < prev.exhaustRiseC);
      assert.equal(s.roomPct, prev.roomPct + 1); // one point for each tenth of fan speed
      prev = s;
    }
    // half speed: room air 40 %, to the room 65 %: 6.16 x 0.65 = 4.004 kW
    const half = simModel({ flamePct: 70, fanPct: 50 }, "fanOn");
    assert.equal(half.roomPct, 65);
    assert.equal(half.roomKW, 4);
  });

  it("the challenge is met at exactly Flame 82 % with the fan stopped", () => {
    const challenge = (sim) => sim.heatMatched === true;
    // 81 %: 8.8 x 0.81 = 7.128 kW of gas; x 0.60 = 4.2768 kW, shown as 4.28, under the 4.31 kW target
    const below = simModel({ flamePct: 81, fanPct: 0 }, "fanOff");
    assert.equal(below.inputKW, 7.13);
    assert.equal(below.roomKW, 4.28);
    assert.equal(challenge(below), false);
    // 82 %: 8.8 x 0.82 = 7.216 kW of gas; x 0.60 = 4.3296 kW, shown as 4.33
    const at = simModel({ flamePct: 82, fanPct: 0 }, "fanOff");
    assert.equal(at.inputKW, 7.22);
    assert.equal(at.roomKW, 4.33);
    assert.equal(challenge(at), true);
    // neither preset opens with the challenge already met
    assert.equal(challenge(simModel({}, "fanOn")), false);
    assert.equal(challenge(simModel({}, "fanOff")), false);
    // plenty of heat but the fan still turning: not met. One step of fan speed is enough to fail it.
    assert.equal(challenge(simModel({ flamePct: 100, fanPct: 100 }, "fanOn")), false);
    assert.equal(challenge(simModel({ flamePct: 100, fanPct: 10 }, "fanOn")), false);
    // the same answer from either variant, since only the slider values matter
    assert.equal(challenge(simModel({ flamePct: 82, fanPct: 0 }, "fanOn")), true);
    assert.equal(challenge(simModel({ flamePct: 81, fanPct: 0 }, "fanOn")), false);
    // over the whole grid the flag is the stated rule and nothing else
    for (let flamePct = 50; flamePct <= 100; flamePct++) {
      for (let fanPct = 0; fanPct <= 100; fanPct += 10) {
        const s = simModel({ flamePct, fanPct }, "fanOn");
        assert.equal(s.heatMatched, fanPct === 0 && flamePct >= 82, flamePct + " / " + fanPct);
        assert.equal(s.heatMatched, s.fanPct === 0 && s.roomKW >= 4.31);
      }
    }
  });

  it("clamps bad input and snaps to the slider grid", () => {
    const s = simModel({ flamePct: Number.NaN, fanPct: 9999 }, "nope");
    assert.equal(s.variant, "fanOn");
    assert.equal(s.flamePct, 50);
    assert.equal(s.fanPct, 100);
    const low = simModel({ flamePct: -5, fanPct: -40 }, "fanOff");
    assert.equal(low.flamePct, 50);
    assert.equal(low.fanPct, 0);
    const high = simModel({ flamePct: 1e9, fanPct: "abc" }, "fanOff");
    assert.equal(high.flamePct, 100);
    assert.equal(high.fanPct, 0);
    assert.equal(simModel({ flamePct: 70.4, fanPct: 44 }, "fanOn").flamePct, 70);
    assert.equal(simModel({ flamePct: 70.4, fanPct: 44 }, "fanOn").fanPct, 40);
    assert.equal(simModel(undefined, undefined).variant, "fanOn");
  });

  it("gives the scene sensible animation values", () => {
    const on = simModel({}, "fanOn"), off = simModel({}, "fanOff");
    assert.equal(on.flameNorm, 0.7);
    assert.equal(on.fanNorm, 1);
    assert.equal(off.fanNorm, 0);
    assert.equal(on.airNorm, 1);
    assert.equal(off.airNorm, 0.3); // air still drifts around the firebox with the fan stopped
    assert.equal(off.status, "Fan stopped");
    assert.equal(on.status, "Fan running");
  });
});
