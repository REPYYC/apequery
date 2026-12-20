import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { BASE_VARIANT, SPEC, VARIANTS, simModel } from "./model.mjs";

const challenge = (sim) => sim.runsShort === true;

describe("water-heater-tank simulation model", () => {
  it("is deterministic and finite across the whole slider range", () => {
    assert.deepEqual(simModel({}, "shower"), simModel({}, "shower"));
    for (const name of Object.keys(VARIANTS)) {
      for (let draw = 0; draw <= 20; draw += 0.5) {
        for (let set = 49; set <= 60; set++) {
          const s = simModel({ drawLpm: draw, setTempC: set }, name);
          for (const [k, v] of Object.entries(s)) if (typeof v === "number") assert.ok(Number.isFinite(v), k);
          assert.ok(s.coolLayerNorm >= 0 && s.coolLayerNorm <= 1);
          assert.ok(s.minutesLeft > 0 && s.minutesLeft <= SPEC.minutesCap);
        }
      }
    }
  });

  it("matches a hand calculation at the shower preset", () => {
    // heat into the water: 11.7 kW x 0.76 = 8.892 kW
    // recovery: 8.892 / (4.186 x 55) = 0.038622 kg/s = 2.3173 L/min = 139.04 L/h
    // usable: 190 x 0.7 = 133 L; net draw 6 - 2.3173 = 3.6827 L/min; 133 / 3.6827 = 36.11 minutes
    const s = simModel({}, "shower");
    assert.equal(s.drawLpm, 6);
    assert.equal(s.setTempC, 60);
    assert.equal(s.riseC, 55);
    assert.equal(s.heatKW, 8.9);
    assert.equal(s.efficiencyPct, 76);
    assert.equal(s.recoveryLpm, 2.32);
    assert.equal(s.recoveryLph, 139);
    assert.equal(s.usableL, 133);
    assert.equal(s.keepsUp, false);
    assert.equal(s.minutesLeft, 36.1);
    assert.equal(s.runsShort, false);
    assert.equal(s.burnerOn, true);
    assert.equal(s.flameNorm, 1);
    // one 9.5 L/min shower mixed to 40 C: 9.5 x 35 / 55 = 6.05 L/min from the tank
    assert.equal(s.showerDrawLpm, 6);
    // exhaust: sensible share 1 - 0.76 - 0.10 = 0.14; 0.14 x 37,300 kJ = 5,222 kJ per m3 of gas;
    // 5,222 / (18.224 kg x 1.1) = 260.5 K above the 20 C room = 280 C
    assert.equal(s.flueTempC, 280);
  });

  it("matches a hand calculation at the standby preset", () => {
    // nothing is drawn, so the burner is off and the stored water is not being used up
    const s = simModel({}, "idle");
    assert.equal(s.drawLpm, 0);
    assert.equal(s.burnerOn, false);
    assert.equal(s.heatKW, 0);
    assert.equal(s.flameNorm, 0);
    assert.equal(s.keepsUp, true);
    assert.equal(s.minutesLeft, SPEC.minutesCap);
    assert.equal(s.runsShort, false);
    assert.equal(s.recoveryLph, 139); // what the burner could do once lit
    assert.equal(s.flueTempC, 20);
    assert.equal(s.coolLayerNorm, 0.1);
    assert.equal(s.status, "Standby");
  });

  it("the efficiency, the vapour loss and the exhaust temperature add up", () => {
    // water 76 % + uncondensed vapour 10 % + hot dry exhaust 14 % = 100 %
    const sensible = 1 - SPEC.recoveryEff - SPEC.latentShare;
    assert.ok(Math.abs(sensible - 0.14) < 1e-9);
    const rise = (sensible * SPEC.gasMJperM3 * 1000) / (SPEC.flueGasKgPerM3Gas * SPEC.flueGasCp);
    assert.ok(Math.abs(rise - 260.5) < 0.1);
    // exhaust this hot is far above the point where its water vapour would condense (about 55 C)
    assert.ok(simModel({}, "shower").flueTempC > 200);
    // flue gas mass: 0.68 kg methane per m3 x (1 + 17.2 x 1.5) = 18.224 kg per m3 of gas
    assert.ok(Math.abs(0.68 * (1 + 17.2 * 1.5) - SPEC.flueGasKgPerM3Gas) < 1e-9);
  });

  it("a bigger draw never lasts longer", () => {
    for (const set of [49, 55, 60]) {
      let prev = Infinity;
      for (let draw = 0; draw <= 20; draw += 0.5) {
        const s = simModel({ drawLpm: draw, setTempC: set }, "shower");
        assert.ok(s.minutesLeft <= prev, `draw ${draw} at ${set} C`);
        prev = s.minutesLeft;
      }
    }
    // the burner keeps up with a draw at or below its recovery rate: 2.0 L/min is below 2.317, 2.5 is above
    assert.equal(simModel({ drawLpm: 2, setTempC: 60 }, "shower").keepsUp, true);
    assert.equal(simModel({ drawLpm: 2.5, setTempC: 60 }, "shower").keepsUp, false);
    // 133 / (2.5 - 2.31733) = 133 / 0.18267 = 728.1 minutes
    assert.equal(simModel({ drawLpm: 2.5, setTempC: 60 }, "shower").minutesLeft, 728.1);
  });

  it("a higher setting means slower recovery, and one shower takes less from the tank", () => {
    let prevRecovery = Infinity, prevShower = Infinity, prevMinutes = Infinity;
    for (let set = 49; set <= 60; set++) {
      const s = simModel({ drawLpm: 12, setTempC: set }, "shower");
      assert.ok(s.recoveryLpm < prevRecovery);
      assert.ok(s.showerDrawLpm <= prevShower);
      assert.ok(s.minutesLeft <= prevMinutes);
      prevRecovery = s.recoveryLpm; prevShower = s.showerDrawLpm; prevMinutes = s.minutesLeft;
    }
    // at 49 C: 8.892 / (4.186 x 44) = 0.048278 kg/s = 2.897 L/min = 173.8 L/h; shower 9.5 x 35 / 44 = 7.56
    const low = simModel({ drawLpm: 6, setTempC: 49 }, "shower");
    assert.equal(low.recoveryLpm, 2.9);
    assert.equal(low.recoveryLph, 174);
    assert.equal(low.showerDrawLpm, 7.6);
    // 133 / (6 - 2.8967) = 42.86 minutes
    assert.equal(low.minutesLeft, 42.9);
  });

  it("the challenge flips between 11.0 and 11.5 L/min at the 60 C setting", () => {
    // 133 / (11.0 - 2.3173) = 15.32 minutes: not under 15
    const below = simModel({ drawLpm: 11, setTempC: 60 }, "shower");
    assert.equal(below.minutesLeft, 15.3);
    assert.equal(challenge(below), false);
    // 133 / (11.5 - 2.3173) = 14.48 minutes: under 15
    const above = simModel({ drawLpm: 11.5, setTempC: 60 }, "shower");
    assert.equal(above.minutesLeft, 14.5);
    assert.equal(challenge(above), true);
    // two showers at once, 12 L/min: 133 / 9.6827 = 13.7 minutes
    assert.equal(simModel({ drawLpm: 12, setTempC: 60 }, "shower").minutesLeft, 13.7);
  });

  it("the challenge can be met from both presets and at both ends of the thermostat", () => {
    assert.equal(challenge(simModel({}, "shower")), false);
    assert.equal(challenge(simModel({}, "idle")), false);
    assert.equal(challenge(simModel({ drawLpm: 11.5 }, "idle")), true);
    // at 49 C: 133 / (11.5 - 2.8967) = 15.46 (no); 133 / (12.0 - 2.8967) = 14.61 (yes)
    assert.equal(challenge(simModel({ drawLpm: 11.5, setTempC: 49 }, "idle")), false);
    assert.equal(challenge(simModel({ drawLpm: 12, setTempC: 49 }, "idle")), true);
    assert.equal(challenge(simModel({ drawLpm: 20, setTempC: 49 }, "idle")), true);
    // runsShort is exactly "fewer than 15 minutes"
    for (let draw = 0; draw <= 20; draw += 0.5) {
      const s = simModel({ drawLpm: draw, setTempC: 60 }, "shower");
      assert.equal(s.runsShort, s.minutesLeft < 15);
      assert.equal(s.runsShort, s.minutesLeft <= 14.9);
    }
  });

  it("clamps bad input", () => {
    const s = simModel({ drawLpm: Number.NaN, setTempC: 9999 }, "nope");
    assert.equal(s.variant, BASE_VARIANT);
    assert.equal(s.drawLpm, 0);
    assert.equal(s.setTempC, 60);
    const t = simModel({ drawLpm: -5, setTempC: 10 }, "idle");
    assert.equal(t.drawLpm, 0);
    assert.equal(t.setTempC, 49);
    const u = simModel({ drawLpm: 500, setTempC: "55" }, "idle");
    assert.equal(u.drawLpm, 20);
    assert.equal(u.setTempC, 55);
    // off-grid values snap to the slider steps
    assert.equal(simModel({ drawLpm: 6.2 }, "shower").drawLpm, 6);
    assert.equal(simModel({ setTempC: 54.6 }, "shower").setTempC, 55);
  });
});
