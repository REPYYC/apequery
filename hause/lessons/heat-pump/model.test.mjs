import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { SPEC, VARIANTS, simModel } from "./model.mjs";

const TEMPS = [];
for (let t = SPEC.minOutdoorC; t <= SPEC.maxOutdoorC; t++) TEMPS.push(t);

describe("heat-pump simulation model", () => {
  it("is deterministic and finite across the whole slider range", () => {
    assert.deepEqual(simModel({}, "heat"), simModel({}, "heat"));
    for (const v of Object.keys(VARIANTS)) for (const t of TEMPS) {
      const s = simModel({ outdoorC: t }, v);
      for (const [k, x] of Object.entries(s)) if (typeof x === "number") assert.ok(Number.isFinite(x), `${v} ${t} ${k}`);
      for (const k of ["compressorNorm", "outdoorFanNorm", "blowerNorm", "backupNorm"]) assert.ok(s[k] >= 0 && s[k] <= 1, `${v} ${t} ${k}`);
    }
  });

  it("matches a hand calculation at the heating preset (0 C outdoors)", () => {
    // need 0.25 * (20 - 0) = 5.0 kW; most it can deliver 10.0 + 0.08 * 0 = 10.0 kW, so it moves 5.0 kW at 50 % load
    // refrigerant 45 C indoors, 0 - 10 = -10 C outdoors, gap 55 K; COP = 0.45 * 318.15 / 55 = 2.603
    // electricity 5.0 / 2.603 = 1.921 kW; from outdoor air 5.0 - 1.921 = 3.079 kW
    // air leaves the coil at 20 + 5.0 / (0.55 * 1.2 * 1.006) = 20 + 5.0 / 0.66396 = 27.5 C
    const s = simModel({}, "heat");
    assert.equal(s.outdoorC, 0);
    assert.equal(s.needKW, 5);
    assert.equal(s.capacityKW, 10);
    assert.equal(s.heatKW, 5);
    assert.equal(s.liftK, 55);
    assert.equal(s.cop, 2.6);
    assert.equal(s.powerKW, 1.9);
    assert.equal(s.outdoorHeatKW, 3.1);
    assert.equal(s.coilAirC, 27.5);
    assert.equal(s.loadPct, 50);
    assert.equal(s.backupOn, false);
    assert.equal(s.status, "Heating");
  });

  it("matches a hand calculation at the cooling preset (30 C outdoors)", () => {
    // need 0.25 * (30 - 24) + 3.0 = 4.5 kW; most it can remove 10.5 - 0.1 * (30 - 35) = 11.0 kW, so it moves 4.5 kW
    // refrigerant 7 C indoors, 30 + 10 = 40 C outdoors, gap 33 K; COP = 0.45 * 280.15 / 33 = 3.820
    // electricity 4.5 / 3.820 = 1.178 kW; given to outdoor air 4.5 + 1.178 = 5.678 kW
    // air leaves the coil at 24 - 4.5 / 0.66396 = 17.2 C; load 4.5 / 11.0 = 41 %
    const s = simModel({}, "cool");
    assert.equal(s.outdoorC, 30);
    assert.equal(s.heating, false);
    assert.equal(s.needKW, 4.5);
    assert.equal(s.capacityKW, 11);
    assert.equal(s.heatKW, 4.5);
    assert.equal(s.liftK, 33);
    assert.equal(s.cop, 3.8);
    assert.equal(s.powerKW, 1.2);
    assert.equal(s.outdoorHeatKW, 5.7);
    assert.equal(s.coilAirC, 17.2);
    assert.equal(s.loadPct, 41);
    assert.equal(s.backupKW, 0);
    assert.equal(s.status, "Cooling");
  });

  it("matches a hand calculation on the coldest setting (-30 C outdoors)", () => {
    // need 0.25 * 50 = 12.5 kW; most it can deliver 10.0 - 2.4 = 7.6 kW; backup 12.5 - 7.6 = 4.9 kW
    // gap 45 - (-40) = 85 K; COP = 0.45 * 318.15 / 85 = 1.684; electricity 7.6 / 1.684 = 4.512 kW; total 9.412 kW
    const s = simModel({ outdoorC: -30 }, "heat");
    assert.equal(s.needKW, 12.5);
    assert.equal(s.heatKW, 7.6);
    assert.equal(s.backupKW, 4.9);
    assert.equal(s.cop, 1.7);
    assert.equal(s.powerKW, 4.5);
    assert.equal(s.totalPowerKW, 9.4);
    assert.equal(s.outdoorHeatKW, 3.1);
  });

  it("in heating, colder outdoor air means more need, less capacity and a lower COP", () => {
    for (let t = SPEC.minOutdoorC + 1; t <= SPEC.maxOutdoorC; t++) {
      const warm = simModel({ outdoorC: t }, "heat"), cold = simModel({ outdoorC: t - 1 }, "heat");
      assert.ok(cold.needKW >= warm.needKW, `need at ${t}`);
      assert.ok(cold.capacityKW <= warm.capacityKW, `capacity at ${t}`);
      assert.ok(cold.cop <= warm.cop, `cop at ${t}`);
      assert.ok(cold.backupKW >= warm.backupKW, `backup at ${t}`);
    }
    assert.ok(simModel({ outdoorC: -30 }, "heat").cop < simModel({ outdoorC: 8 }, "heat").cop);
    assert.ok(simModel({ outdoorC: -30 }, "heat").capacityKW < simModel({ outdoorC: 8 }, "heat").capacityKW);
  });

  it("in cooling, hotter outdoor air means more need, less capacity and a lower COP", () => {
    for (let t = SPEC.minOutdoorC + 1; t <= SPEC.maxOutdoorC; t++) {
      const cool = simModel({ outdoorC: t - 1 }, "cool"), hot = simModel({ outdoorC: t }, "cool");
      assert.ok(hot.needKW >= cool.needKW, `need at ${t}`);
      assert.ok(hot.capacityKW <= cool.capacityKW, `capacity at ${t}`);
      assert.ok(hot.cop <= cool.cop, `cop at ${t}`);
    }
    assert.ok(simModel({ outdoorC: 35 }, "cool").cop < simModel({ outdoorC: 25 }, "cool").cop);
  });

  it("the backup heater comes on at -16 C and not at -15 C", () => {
    // -15 C: need 0.25 * 35 = 8.75 kW; most it can deliver 10.0 - 1.2 = 8.8 kW. The heat pump keeps up.
    // -16 C: need 0.25 * 36 = 9.0 kW; most it can deliver 10.0 - 1.28 = 8.72 kW. Short by 0.28 kW.
    const above = simModel({ outdoorC: -15 }, "heat"), below = simModel({ outdoorC: -16 }, "heat");
    assert.equal(above.backupOn, false);
    assert.equal(above.backupKW, 0);
    assert.equal(above.heatKW, 8.8); // 8.75, shown to one decimal
    assert.equal(above.loadPct, 99);
    assert.equal(below.backupOn, true);
    assert.equal(below.backupKW, 0.3);
    assert.equal(below.heatKW, 8.7);
    assert.equal(below.needKW, 9);
    // COP = 0.45 * 318.15 / 71 = 2.016; electricity 8.72 / 2.016 = 4.324 kW; with backup 4.324 + 0.3 = 4.6 kW
    assert.equal(below.cop, 2);
    assert.equal(below.powerKW, 4.3);
    assert.equal(below.totalPowerKW, 4.6);
    assert.equal(below.status, "Heat pump at full output, backup heater helping");
  });

  it("the challenge accepts exactly the states where backup heat is on", () => {
    const challenge = (sim) => sim.backupOn === true;
    assert.equal(challenge(simModel({}, "heat")), false);
    assert.equal(challenge(simModel({ outdoorC: -15 }, "heat")), false);
    assert.equal(challenge(simModel({ outdoorC: -16 }, "heat")), true);
    assert.equal(challenge(simModel({ outdoorC: -30 }, "heat")), true);
    for (const t of TEMPS) {
      assert.equal(challenge(simModel({ outdoorC: t }, "heat")), t <= -16, `heat ${t}`);
      assert.equal(challenge(simModel({ outdoorC: t }, "cool")), false, `cool ${t}`);
    }
  });

  it("cooling always keeps up within the slider range", () => {
    for (const t of TEMPS) {
      const s = simModel({ outdoorC: t }, "cool");
      assert.ok(s.heatKW <= s.capacityKW);
      assert.equal(s.heatKW, s.needKW);
    }
    // hottest setting: need 0.25 * 11 + 3.0 = 5.75 kW against 10.5 kW
    assert.equal(simModel({ outdoorC: 35 }, "cool").loadPct, 55);
  });

  it("switches off when the house needs nothing, and everything reads zero", () => {
    const mild = simModel({ outdoorC: 20 }, "heat");
    assert.equal(mild.running, false);
    assert.equal(mild.heatKW, 0);
    assert.equal(mild.powerKW, 0);
    assert.equal(mild.compressorNorm, 0);
    assert.equal(mild.blowerNorm, 0);
    assert.equal(mild.outdoorFanNorm, 0);
    assert.equal(simModel({ outdoorC: 19 }, "heat").running, true);
    // cooling need 0.25 * (12 - 24) + 3.0 = 0 at 12 C, and 0.25 kW at 13 C
    assert.equal(simModel({ outdoorC: 12 }, "cool").running, false);
    assert.equal(simModel({ outdoorC: 13 }, "cool").running, true);
  });

  it("keeps the energy balance and the coil temperatures believable", () => {
    for (const t of TEMPS) {
      const h = simModel({ outdoorC: t }, "heat"), c = simModel({ outdoorC: t }, "cool");
      // heat delivered = heat from outdoor air + electricity (each shown to one decimal)
      assert.ok(Math.abs(h.outdoorHeatKW + h.powerKW - h.heatKW) <= 0.11, `heat balance ${t}`);
      assert.ok(Math.abs(c.heatKW + c.powerKW - c.outdoorHeatKW) <= 0.11, `cool balance ${t}`);
      // air cannot leave a coil hotter than the hot refrigerant or colder than the cold refrigerant
      assert.ok(h.coilAirC < h.condC, `heat coil ${t}`);
      assert.ok(c.coilAirC > c.evapC, `cool coil ${t}`);
      assert.ok(h.liftK >= SPEC.minLiftK && c.liftK >= SPEC.minLiftK);
      assert.ok(h.powerKW <= 4.6 && c.powerKW <= 4.6, `compressor power ${t}`);
    }
  });

  it("clamps bad input", () => {
    assert.equal(simModel({ outdoorC: 9999 }, "heat").outdoorC, 35);
    assert.equal(simModel({ outdoorC: -9999 }, "heat").outdoorC, -30);
    assert.equal(simModel({ outdoorC: -12.4 }, "heat").outdoorC, -12);
    const s = simModel({ outdoorC: Number.NaN }, "nope");
    assert.equal(s.variant, "heat");
    assert.equal(s.outdoorC, VARIANTS.heat.outdoorC);
    assert.equal(simModel({ outdoorC: null }, "cool").outdoorC, VARIANTS.cool.outdoorC);
    assert.equal(simModel(undefined, "cool").outdoorC, 30);
  });
});
