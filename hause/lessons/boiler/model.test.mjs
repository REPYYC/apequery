import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { DEW_POINT_C, SPEC, VARIANTS, satVapourKPa, simModel } from "./model.mjs";

const challenge = (sim) => sim.condensing === true && sim.keepsUp === true;

describe("boiler simulation model", () => {
  it("is deterministic and finite over the whole slider range", () => {
    assert.deepEqual(simModel({}, "radiators"), simModel({}, "radiators"));
    for (const variant of Object.keys(VARIANTS)) {
      for (let supply = 30; supply <= 85; supply++) {
        for (let outdoor = -35; outdoor <= 10; outdoor++) {
          const s = simModel({ supplyTempC: supply, outdoorTempC: outdoor }, variant);
          for (const [k, v] of Object.entries(s)) if (typeof v === "number") assert.ok(Number.isFinite(v), `${variant} ${supply} ${outdoor} ${k}`);
          assert.ok(s.efficiencyPct > 80 && s.efficiencyPct < 100);
          assert.ok(s.returnTempC > SPEC.roomTempC && s.returnTempC < s.supplyActualC);
          assert.ok(s.heatKW <= SPEC.maxOutputKW);
          assert.equal(s.reliefOpen, false);
          for (const k of ["flameNorm", "flowNorm", "condenseNorm", "tankFillNorm"]) assert.ok(s[k] >= 0 && s[k] <= 1, k);
        }
      }
    }
  });

  it("puts the exhaust dew point near 55 C", () => {
    // water vapour pressure 101.3 x 2 / 12.9 = 15.705 kPa; L = ln(15.705 / 0.6108) = 3.2470
    // 237.3 x 3.2470 / (17.27 - 3.2470) = 54.95 C
    assert.ok(Math.abs(DEW_POINT_C - 54.95) < 0.02);
    assert.ok(Math.abs(satVapourKPa(DEW_POINT_C) - 15.705) < 0.01);
    assert.ok(Math.abs(satVapourKPa(40) - 7.38) < 0.01);
    assert.equal(simModel({}, "radiators").dewPointC, 54.9);
  });

  it("matches a hand calculation at the radiators preset", () => {
    // water: 8.6 / 60 x 4.186 = 0.6 kW/K. Q = 0.24 x 60 / (1 + 0.24 / 1.2) = 12 kW. drop 12 / 0.6 = 20 K. return 60 C.
    const s = simModel({}, "radiators");
    assert.equal(s.heatKW, 12);
    assert.equal(s.tempDropC, 20);
    assert.equal(s.returnTempC, 60);
    assert.equal(s.loadKW, 12); // 0.24 x (20 - -30)
    assert.equal(s.keepsUp, true);
    // 60 C is above the dew point: nothing condenses.
    assert.equal(s.condensing, false);
    assert.equal(s.condensateLph, 0);
    // losses: other 0.01; warm exhaust 15.3 x 1.05 x 40 / 37300 = 0.01723; vapour 1.53 x 2.44 / 37.3 = 0.10009
    // efficiency 1 - 0.01 - 0.01723 - 0.10009 = 0.8727
    assert.equal(s.efficiencyPct, 87.3);
    assert.equal(s.inputKW, 13.8); // 12 / 0.8727 = 13.75
    assert.equal(s.gasM3h, 1.33); // 13.75 x 3.6 / 37.3
    // tank: average water 70 C swells 0.000223 x 50 + 0.00000383 x 2500 = 0.02073; x 60 L = 1.243 L
    // pressure (83 + 101.3) x 8 / (8 - 1.243) - 101.3 = 116.9 kPa
    assert.equal(s.pressureKPa, 116.9);
    assert.equal(s.tankFillNorm, 0.155);
    assert.equal(s.flameNorm, 0.5);
  });

  it("matches a hand calculation at the in-floor preset", () => {
    // water: 17.2 / 60 x 4.186 = 1.2 kW/K. Q = 0.6 x 25 / (1 + 0.6 / 2.4) = 12 kW. drop 10 K. return 35 C.
    const s = simModel({}, "infloor");
    assert.equal(s.heatKW, 12);
    assert.equal(s.tempDropC, 10);
    assert.equal(s.returnTempC, 35);
    assert.equal(s.keepsUp, true);
    assert.equal(s.condensing, true);
    // saturated at 35 C: 5.623 kPa. vapour left 10.9 x 5.623 / (101.3 - 5.623) = 0.6406 of 2 mol: 68 % condensed
    assert.equal(s.condensedPct, 68);
    // losses: other 0.01; warm exhaust 15.3 x 1.05 x 15 / 37300 = 0.00646; vapour 0.10009 x 0.3203 = 0.03206
    assert.equal(s.efficiencyPct, 95.1);
    assert.equal(s.inputKW, 12.6); // 12 / 0.9515
    // gas 12.612 x 3.6 / 37.3 = 1.217 m3/h; water 1.217 x 1.53 x 0.6797 = 1.27 L/h
    assert.equal(s.condensateLph, 1.27);
    // tank: average water 40 C swells 0.000223 x 20 + 0.00000383 x 400 = 0.00599; x 60 = 0.360 L
    // (83 + 101.3) x 8 / (8 - 0.360) - 101.3 = 91.7 kPa
    assert.equal(s.pressureKPa, 91.7);
  });

  it("heat output equals flow x 4.186 x temperature drop everywhere", () => {
    for (const variant of Object.keys(VARIANTS)) {
      for (let supply = 30; supply <= 85; supply += 5) {
        const s = simModel({ supplyTempC: supply }, variant);
        const kw = (s.flowLpm / 60) * 4.186 * (s.supplyActualC - s.returnTempC);
        assert.ok(Math.abs(kw - s.heatKW) < 0.08, `${variant} ${supply}: ${kw} vs ${s.heatKW}`);
      }
    }
  });

  it("cooler supply water means cooler return, less heat and higher efficiency", () => {
    for (const variant of Object.keys(VARIANTS)) {
      let prev = simModel({ supplyTempC: 30 }, variant);
      for (let supply = 31; supply <= 85; supply++) {
        const s = simModel({ supplyTempC: supply }, variant);
        assert.ok(s.returnTempC >= prev.returnTempC);
        assert.ok(s.heatKW >= prev.heatKW);
        assert.ok(s.efficiencyPct <= prev.efficiencyPct);
        assert.ok(s.pressureKPa >= prev.pressureKPa);
        prev = s;
      }
    }
  });

  it("efficiency depends on the return temperature only, not on the weather", () => {
    const cold = simModel({ supplyTempC: 60, outdoorTempC: -35 }, "radiators");
    const mild = simModel({ supplyTempC: 60, outdoorTempC: 10 }, "radiators");
    assert.equal(cold.efficiencyPct, mild.efficiencyPct);
    assert.equal(cold.returnTempC, mild.returnTempC);
    // colder outdoors only raises what the house needs: 0.24 x 55 = 13.2 kW against 0.24 x 10 = 2.4 kW
    assert.equal(cold.loadKW, 13.2);
    assert.equal(mild.loadKW, 2.4);
    let prev = simModel({ outdoorTempC: -35 }, "radiators");
    for (let outdoor = -34; outdoor <= 10; outdoor++) {
      const s = simModel({ outdoorTempC: outdoor }, "radiators");
      assert.ok(s.loadKW < prev.loadKW);
      prev = s;
    }
  });

  it("radiators start to condense one step below 73 C supply", () => {
    // return = supply - 0.2 x (supply - 20) / 0.6. At 72: 72 - 17.33 = 54.67 C, under 54.95. At 73: 55.33 C, over.
    const at72 = simModel({ supplyTempC: 72, outdoorTempC: -23 }, "radiators");
    const at73 = simModel({ supplyTempC: 73, outdoorTempC: -23 }, "radiators");
    assert.equal(at72.returnTempC, 54.7);
    assert.equal(at72.condensing, true);
    assert.ok(at72.condensateLph > 0);
    assert.equal(at73.returnTempC, 55.3);
    assert.equal(at73.condensing, false);
    assert.equal(at73.condensateLph, 0);
    assert.ok(at72.efficiencyPct > at73.efficiencyPct);
  });

  it("the challenge needs a condensing boiler and rooms that still get enough heat", () => {
    assert.equal(challenge(simModel({}, "radiators")), false);
    // at 72 C the radiators give 0.2 x 52 = 10.4 kW. The house needs 0.24 x 43 = 10.3 kW at -23 C and 10.6 kW at -24 C.
    assert.equal(challenge(simModel({ supplyTempC: 72, outdoorTempC: -23 }, "radiators")), true);
    assert.equal(challenge(simModel({ supplyTempC: 73, outdoorTempC: -23 }, "radiators")), false); // not condensing
    assert.equal(challenge(simModel({ supplyTempC: 72, outdoorTempC: -24 }, "radiators")), false); // rooms short of heat
    assert.equal(simModel({ supplyTempC: 72, outdoorTempC: -24 }, "radiators").keepsUp, false);
    // on the coldest design day no radiator setting passes
    for (let supply = 30; supply <= 85; supply++) assert.equal(challenge(simModel({ supplyTempC: supply, outdoorTempC: -30 }, "radiators")), false);
    // a mild day: 50 C water gives 6 kW against 4.8 kW needed, return 40 C
    const mild = simModel({ supplyTempC: 50, outdoorTempC: 0 }, "radiators");
    assert.equal(mild.heatKW, 6);
    assert.equal(mild.returnTempC, 40);
    assert.equal(mild.efficiencyPct, 93.9);
    assert.equal(challenge(mild), true);
  });

  it("in-floor heat condenses at every setting and meets the challenge at its preset", () => {
    assert.equal(challenge(simModel({}, "infloor")), true);
    for (let supply = 30; supply <= 85; supply++) assert.equal(simModel({ supplyTempC: supply }, "infloor").condensing, true);
    // one step cooler than the preset the floor falls short on the coldest day: 0.48 x 24 = 11.5 kW against 12
    assert.equal(challenge(simModel({ supplyTempC: 44 }, "infloor")), false);
  });

  it("the boiler tops out at 24 kW", () => {
    // in-floor takes 0.48 kW per degree, so 24 kW is reached at 20 + 24 / 0.48 = 70 C supply; return 70 - 20 = 50 C
    const at70 = simModel({ supplyTempC: 70 }, "infloor");
    const at71 = simModel({ supplyTempC: 71 }, "infloor");
    const at85 = simModel({ supplyTempC: 85 }, "infloor");
    assert.equal(at70.atFullFire, false);
    assert.equal(at71.atFullFire, true);
    assert.equal(at85.heatKW, 24);
    assert.equal(at85.supplyActualC, 70);
    assert.equal(at85.returnTempC, 50);
    assert.equal(at85.flameNorm, 1);
    assert.equal(simModel({ supplyTempC: 85 }, "radiators").atFullFire, false); // 0.2 x 65 = 13 kW
  });

  it("heat is in proportion to flow and to temperature drop (double either one and the heat doubles)", () => {
    // In-floor has twice the radiator flow (17.2 vs 8.6 L/min) and half the drop (10 vs 20 K), so the same 12 kW.
    const rad = simModel({}, "radiators"), flr = simModel({}, "infloor");
    assert.equal(flr.flowLpm, 2 * rad.flowLpm);
    assert.equal(rad.tempDropC, 2 * flr.tempDropC);
    assert.equal(rad.heatKW, flr.heatKW);
    // heat / (flow x drop) is the same constant, 4.186 / 60 = 0.0698, wherever the boiler is below full output
    for (const variant of Object.keys(VARIANTS)) {
      for (let supply = 30; supply <= 85; supply += 5) {
        const s = simModel({ supplyTempC: supply }, variant);
        assert.ok(Math.abs(s.heatKW / (s.flowLpm * s.tempDropC) - 4.186 / 60) < 0.002, `${variant} ${supply}`);
      }
    }
  });

  it("-30 C is the design day; the Outdoors slider goes colder, where the radiators fall short", () => {
    // design day: 80 C supply gives exactly the 12 kW the house loses at -30 C
    const design = simModel({ supplyTempC: 80, outdoorTempC: -30 }, "radiators");
    assert.equal(design.loadKW, 12);
    assert.equal(design.keepsUp, true);
    // at -35 C the house needs 0.24 x 55 = 13.2 kW; the hottest radiator water, 85 C, gives 0.2 x 65 = 13 kW
    const colder = simModel({ supplyTempC: 85, outdoorTempC: -35 }, "radiators");
    assert.equal(colder.loadKW, 13.2);
    assert.equal(colder.heatKW, 13);
    assert.equal(colder.keepsUp, false);
  });

  it("in-floor water gets no hotter above a 70 C setting, because the boiler is at full output", () => {
    const at70 = simModel({ supplyTempC: 70 }, "infloor");
    for (let supply = 71; supply <= 85; supply++) {
      const s = simModel({ supplyTempC: supply }, "infloor");
      assert.equal(s.atFullFire, true);
      assert.equal(s.supplyActualC, 70);
      assert.equal(s.returnTempC, at70.returnTempC);
      assert.equal(s.efficiencyPct, at70.efficiencyPct);
    }
  });

  it("the loop pressure stays well below the relief setting at every slider setting", () => {
    let max = 0;
    for (const variant of Object.keys(VARIANTS))
      for (let supply = 30; supply <= 85; supply++)
        for (let outdoor = -35; outdoor <= 10; outdoor += 5) max = Math.max(max, simModel({ supplyTempC: supply, outdoorTempC: outdoor }, variant).pressureKPa);
    // hottest case: radiators at 85 C, average water 74.2 C -> 122.1 kPa against 207 kPa
    assert.equal(max, 122.1);
    assert.ok(max < 123 && max < SPEC.reliefKPa);
  });

  it("clamps bad input", () => {
    const s = simModel({ supplyTempC: Number.NaN, outdoorTempC: 9999 }, "nope");
    assert.equal(s.variant, "radiators");
    assert.equal(s.supplyTempC, 30);
    assert.equal(s.outdoorTempC, 10);
    const t = simModel({ supplyTempC: 500, outdoorTempC: -500 }, "infloor");
    assert.equal(t.supplyTempC, 85);
    assert.equal(t.outdoorTempC, -35);
    assert.equal(simModel({ supplyTempC: "abc" }, "infloor").supplyTempC, 30);
  });
});
