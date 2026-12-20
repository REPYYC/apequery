import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { SPEC, VARIANTS, simModel } from "./model.mjs";

// the challenge on the last step: the element has to take over part of the hour, and the heat pump still runs the rest
const challenge = (sim) => sim.elementOn === true && sim.hpRunning === true;

// heat for one litre warmed from 5 C to 55 C, in kWh: 4.186 x 50 / 3600
const KWH_PER_L = (4.186 * 50) / 3600;

describe("heat pump water heater model", () => {
  it("is deterministic and finite over the whole slider range", () => {
    assert.deepEqual(simModel({}, "heatpump"), simModel({}, "heatpump"));
    for (const variant of Object.keys(VARIANTS)) {
      for (let room = 0; room <= 30; room++) {
        for (let draw = 5; draw <= 80; draw++) {
          const s = simModel({ roomTempC: room, drawLph: draw }, variant);
          for (const [k, v] of Object.entries(s)) if (typeof v === "number") assert.ok(Number.isFinite(v), `${variant} ${room} ${draw} ${k}`);
          for (const k of ["fanNorm", "elementNorm", "flowNorm", "behindNorm", "hpDuty", "elementDuty"]) assert.ok(s[k] >= 0 && s[k] <= 1, k);
          // the two heaters take turns: never more than the whole hour between them
          assert.ok(s.hpDuty + s.elementDuty <= 1.0015); // each share is rounded to 0.001
          // never more heat than was asked for
          assert.ok(s.heatKW <= s.loadKW + 0.005);
          // the readout agrees with the rule: it keeps up exactly when the use shown is no more than the recovery shown
          assert.equal(s.keepsUp, s.drawLph <= s.capacityLph, `${variant} ${room} ${draw}`);
          if (s.hpRunning) assert.ok(s.airOutC < s.roomTempC);
        }
      }
    }
  });

  it("matches a hand calculation at the Heat pump only preset", () => {
    const s = simModel({}, "heatpump");
    assert.equal(s.roomTempC, 20);
    assert.equal(s.drawLph, 15);
    assert.equal(s.hpCop, 3);
    // 0.5 kW x 3.0 = 1.5 kW. 1.5 / 0.058139 = 25.80 L/h
    assert.equal(s.hpRecoveryLph, 25.8);
    assert.equal(s.capacityLph, 25.8);
    // 15 x 0.058139 = 0.8721 kW needed. Share of the hour 0.8721 / 1.5 = 0.5814
    assert.equal(s.loadKW, 0.87);
    assert.equal(s.hpDuty, 0.581);
    assert.equal(s.elementOn, false);
    assert.equal(s.elecKW, 0.29); // 0.5814 x 0.5
    assert.equal(s.cop, 3);
    // from the room: (1.5 - 0.5) x 0.5814 = 0.58 kW
    assert.equal(s.fromRoomKW, 0.58);
    // air: 0.75 x 1.0 / (0.108 x 1.006) = 6.90 K
    assert.equal(s.airDropC, 6.9);
    assert.equal(s.airOutC, 13.1);
    // water: 0.25 x 0.5814 / 2450 x 3600 = 0.2136 L/h
    assert.equal(s.waterLph, 0.21);
    assert.equal(s.keepsUp, true);
    assert.equal(challenge(s), false);
  });

  it("matches a hand calculation at the Hybrid preset", () => {
    const s = simModel({}, "hybrid");
    // the heat pump keeps up, so the hybrid behaves exactly like the heat pump at this use
    const h = simModel({}, "heatpump");
    for (const k of ["hpDuty", "elecKW", "cop", "fromRoomKW", "airOutC", "waterLph", "elementOn"]) assert.equal(s[k], h[k], k);
    // but it could keep up with far more: the element alone, 4.5 / 0.058139 = 77.40 L/h
    assert.equal(s.capacityLph, 77.4);
    assert.equal(challenge(s), false);
  });

  it("the element takes over one litre an hour past the heat pump's recovery", () => {
    const at25 = simModel({ drawLph: 25 }, "hybrid");
    const at26 = simModel({ drawLph: 26 }, "hybrid");
    // 25 x 0.058139 = 1.4535 kW, under 1.5 kW. 26 x 0.058139 = 1.5116 kW, over it.
    assert.ok(25 * KWH_PER_L < 1.5 && 26 * KWH_PER_L > 1.5);
    assert.equal(at25.elementOn, false);
    assert.equal(challenge(at25), false);
    assert.equal(at26.elementOn, true);
    assert.equal(at26.hpRunning, true);
    assert.equal(challenge(at26), true);
    // share of the hour for the element: (1.5116 - 1.5) / (4.5 - 1.5) = 0.0039
    assert.equal(at26.elementDuty, 0.004);
  });

  it("matches a hand calculation at 40 L/h with the hybrid", () => {
    const s = simModel({ drawLph: 40 }, "hybrid");
    // need 40 x 0.058139 = 2.3256 kW. element share (2.3256 - 1.5) / 3 = 0.2752
    assert.equal(s.elementDuty, 0.275);
    assert.equal(s.hpDuty, 0.725);
    // electricity 0.2752 x 4.5 + 0.7248 x 0.5 = 1.6008 kW, COP 2.3256 / 1.6008 = 1.45
    assert.equal(s.elecKW, 1.6);
    assert.equal(s.cop, 1.5);
    assert.equal(s.keepsUp, true);
  });

  it("in Heat pump only the element never runs and the tank falls behind instead", () => {
    for (let room = 0; room <= 30; room++) {
      for (let draw = 5; draw <= 80; draw++) {
        const s = simModel({ roomTempC: room, drawLph: draw }, "heatpump");
        assert.equal(s.elementOn, false);
        assert.equal(challenge(s), false);
      }
    }
    const s = simModel({ drawLph: 40 }, "heatpump");
    assert.equal(s.keepsUp, false);
    assert.equal(s.hpDuty, 1);
    assert.equal(s.heatKW, 1.5);
    assert.equal(s.status, "Heat pump, falling behind");
    assert.equal(simModel({ drawLph: 25 }, "heatpump").keepsUp, true);
    assert.equal(simModel({ drawLph: 26 }, "heatpump").keepsUp, false);
  });

  it("the heat pump stops below a 7 C room", () => {
    const at7 = simModel({ roomTempC: 7 }, "hybrid");
    const at6 = simModel({ roomTempC: 6 }, "hybrid");
    // COP at 7 C: 3.0 - 0.05 x 13 = 2.35
    assert.equal(at7.hpCanRun, true);
    assert.equal(at7.hpCop, 2.35);
    assert.equal(at7.elementOn, false);
    assert.equal(at6.hpCanRun, false);
    assert.equal(at6.source, "Element only");
    assert.equal(at6.cop, 1);
    assert.equal(at6.fanNorm, 0);
    assert.equal(challenge(at6), false); // the element is on, but because of the cold, not the hot water use
    const off = simModel({ roomTempC: 6 }, "heatpump");
    assert.equal(off.source, "Off");
    assert.equal(off.heatKW, 0);
    assert.equal(off.keepsUp, false);
    assert.equal(off.behindNorm, 1);
  });

  it("a warmer room raises the COP and the recovery, and more use takes more heat", () => {
    let prev = simModel({ roomTempC: SPEC.cutOutC }, "heatpump");
    for (let room = SPEC.cutOutC + 1; room <= 30; room++) {
      const s = simModel({ roomTempC: room }, "heatpump");
      assert.ok(s.hpCop > prev.hpCop);
      assert.ok(s.hpRecoveryLph > prev.hpRecoveryLph);
      assert.ok(s.elecKW <= prev.elecKW);
      prev = s;
    }
    for (const variant of Object.keys(VARIANTS)) {
      let p = simModel({ drawLph: 5 }, variant);
      for (let draw = 6; draw <= 80; draw++) {
        const s = simModel({ drawLph: draw }, variant);
        assert.ok(s.loadKW >= p.loadKW);
        assert.ok(s.heatKW >= p.heatKW);
        assert.ok(s.elecKW >= p.elecKW);
        assert.ok(s.cop <= p.cop);
        p = s;
      }
    }
  });

  it("heat to the water is electricity times COP, and the heat pump's extra comes from the room", () => {
    for (let room = 7; room <= 30; room++) {
      const s = simModel({ roomTempC: room, drawLph: 80 }, "heatpump"); // runs all hour
      assert.ok(Math.abs(s.heatKW - 0.5 * s.hpCop) < 0.006);
      assert.ok(Math.abs(s.fromRoomKW - (s.heatKW - s.elecKW)) < 0.011);
    }
  });

  it("the room air is dried only when the room is warmer than 10 C", () => {
    assert.equal(simModel({ roomTempC: 10 }, "heatpump").waterLph, 0);
    assert.ok(simModel({ roomTempC: 11 }, "heatpump").waterLph > 0);
    assert.equal(simModel({ roomTempC: 30 }, "heatpump").latentSharePct, 35);
  });

  it("even the element falls behind above 77 L/h", () => {
    assert.equal(simModel({ drawLph: 77 }, "hybrid").keepsUp, true);
    const s = simModel({ drawLph: 78 }, "hybrid");
    assert.equal(s.keepsUp, false);
    assert.equal(s.elementDuty, 1);
    assert.equal(s.heatKW, 4.5);
  });

  it("the challenge needs the element for part of the hour only, so it fails once the element runs all hour", () => {
    // 77 x 0.058139 = 4.4767 kW: element share (4.4767 - 1.5) / 3 = 0.992, the heat pump still runs 0.008 of the hour
    const at77 = simModel({ drawLph: 77 }, "hybrid");
    assert.equal(at77.elementDuty, 0.992);
    assert.equal(at77.hpRunning, true);
    assert.equal(challenge(at77), true);
    // 78 x 0.058139 = 4.5349 kW: the share would be 1.012, held at 1, so the element runs all hour and the heat pump not at all
    for (let room = SPEC.cutOutC; room <= 30; room++) {
      for (const draw of [78, 79, 80]) {
        const s = simModel({ roomTempC: room, drawLph: draw }, "hybrid");
        assert.equal(s.elementDuty, 1, `${room} ${draw}`);
        assert.equal(s.hpRunning, false);
        assert.equal(s.hpCanRun, true);
        assert.equal(challenge(s), false);
      }
    }
    // whenever the challenge passes, the element runs part of the hour and the heat pump the rest
    for (let room = 0; room <= 30; room++) {
      for (let draw = 5; draw <= 80; draw++) {
        const s = simModel({ roomTempC: room, drawLph: draw }, "hybrid");
        if (challenge(s)) assert.ok(s.elementDuty > 0 && s.elementDuty < 1 && s.hpDuty > 0, `${room} ${draw}`);
      }
    }
  });

  it("the COP shown does not flicker while the heat pump runs alone", () => {
    for (const variant of Object.keys(VARIANTS)) {
      for (let room = SPEC.cutOutC; room <= 30; room++) {
        const want = Math.round(simModel({ roomTempC: room }, variant).hpCop * 10 + 1e-9) / 10;
        for (let draw = 5; draw <= 80; draw++) {
          const s = simModel({ roomTempC: room, drawLph: draw }, variant);
          if (s.hpRunning && !s.elementOn) assert.equal(s.cop, want, `${variant} ${room} ${draw}`);
        }
      }
    }
    // 9 C: COP 3.0 - 0.05 x 11 = 2.45, shown as 2.5 at every use the heat pump handles alone
    assert.equal(simModel({ roomTempC: 9, drawLph: 5 }, "heatpump").cop, 2.5);
    assert.equal(simModel({ roomTempC: 9, drawLph: 21 }, "heatpump").cop, 2.5);
    assert.equal(simModel({ roomTempC: 7 }, "heatpump").cop, 2.4); // 2.35
  });

  it("names the heaters in short for the readout", () => {
    assert.equal(simModel({}, "hybrid").heater, "heat pump");
    assert.equal(simModel({ drawLph: 40 }, "hybrid").heater, "heat pump + element");
    assert.equal(simModel({ drawLph: 80 }, "hybrid").heater, "element");
    assert.equal(simModel({ roomTempC: 6 }, "heatpump").heater, "off");
  });

  it("clamps bad input", () => {
    const s = simModel({ roomTempC: Number.NaN, drawLph: 9999 }, "nope");
    assert.equal(s.variant, "heatpump");
    assert.equal(s.roomTempC, 0);
    assert.equal(s.drawLph, 80);
    const t = simModel({ roomTempC: 500, drawLph: -5 }, "hybrid");
    assert.equal(t.roomTempC, 30);
    assert.equal(t.drawLph, 5);
    assert.equal(simModel({ drawLph: "abc" }, "hybrid").drawLph, 5);
  });
});
