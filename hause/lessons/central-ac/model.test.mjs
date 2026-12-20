import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { SPEC, VARIANTS, simModel } from "./model.mjs";

// the challenge predicate, copied from build.mjs
const challenge = (sim) => sim.outdoorC === 30 && sim.atIceEdge === true;

const AIRFLOWS = [];
for (let a = SPEC.airflowMinPct; a <= SPEC.airflowMaxPct; a += SPEC.airflowStepPct) AIRFLOWS.push(a);
const OUTDOORS = [];
for (let t = SPEC.outdoorMinC; t <= SPEC.outdoorMaxC; t += 1) OUTDOORS.push(t);

describe("central-ac simulation model", () => {
  it("is deterministic and finite over the whole slider grid", () => {
    assert.deepEqual(simModel({}, "full"), simModel({}, "full"));
    for (const variant of Object.keys(VARIANTS)) {
      for (const outdoorC of OUTDOORS) {
        for (const airflowPct of AIRFLOWS) {
          const s = simModel({ outdoorC, airflowPct }, variant);
          for (const [k, v] of Object.entries(s)) if (typeof v === "number") assert.ok(Number.isFinite(v), `${k} at ${variant} ${outdoorC} ${airflowPct}`);
          for (const k of ["blowerNorm", "coolNorm", "chargeNorm", "iceNorm", "wetNorm", "hotNorm"]) assert.ok(s[k] >= 0 && s[k] <= 1, k);
          assert.equal(s.iced, s.coilTempC < 0);
          assert.equal(s.keepsUp, s.coolingKW >= s.gainKW);
          assert.ok(s.supplyTempC < s.returnTempC, "the air always leaves the coil cooler than it came");
          assert.ok(s.coilTempC < s.supplyTempC, "the coil is always colder than the air leaving it");
          assert.ok(s.condensateLph > 0);
        }
      }
    }
  });

  it("matches a hand calculation at the full-charge preset", () => {
    // outdoor factor 1 - 0.01 x (30 - 35) = 1.05; 10.5 x 1.05 = 11.025 kW -> 11.0
    // drop 0.7 x 11,025 / (1.21 x 570) = 7,717.5 / 689.7 = 11.19; supply 24 - 11.19 = 12.81 -> 12.8
    // coil 12.81 - 7.5 = 5.31 -> 5.3; condensate 0.3 x 11.025 / 2,450 x 3,600 = 4.86 -> 4.9
    // gain 3.0 + 0.6 x (30 - 24) = 6.6
    const s = simModel({}, "full");
    assert.equal(s.outdoorC, 30);
    assert.equal(s.airflowPct, 100);
    assert.equal(s.airflowLs, 570);
    assert.equal(s.coolingKW, 11);
    assert.equal(s.sensibleKW, 7.7);
    assert.equal(s.supplyTempC, 12.8);
    assert.equal(s.coilTempC, 5.3);
    assert.equal(s.iced, false);
    assert.equal(s.atIceEdge, false);
    assert.equal(s.condensateLph, 4.9);
    assert.equal(s.gainKW, 6.6);
    assert.equal(s.keepsUp, true);
    assert.equal(s.status, "Coil above freezing, keeping up");
  });

  it("matches a hand calculation at the low-charge preset", () => {
    // 11.025 x 0.85 = 9.371 kW -> 9.4
    // drop 0.7 x 9,371 / 689.7 = 9.51; supply 24 - 9.51 = 14.49 -> 14.5
    // coil 14.49 - 7.5 - 4.5 = 2.49 -> 2.5; condensate 0.3 x 9.371 / 2,450 x 3,600 = 4.13 -> 4.1
    const s = simModel({}, "low");
    assert.equal(s.coolingKW, 9.4);
    assert.equal(s.supplyTempC, 14.5);
    assert.equal(s.coilTempC, 2.5);
    assert.equal(s.iced, false);
    assert.equal(s.condensateLph, 4.1);
    assert.equal(s.gainKW, 6.6);
    assert.equal(s.keepsUp, true);
    assert.equal(s.blowerNorm, simModel({}, "full").blowerNorm);
    assert.ok(s.chargeNorm < simModel({}, "full").chargeNorm);
  });

  it("matches a hand calculation at the rating point and on hot days", () => {
    // 35 C: factor 1; 10.5 kW; drop 0.7 x 10,500 / 689.7 = 10.66; supply 13.34 -> 13.3; coil 5.84 -> 5.8
    const r = simModel({ outdoorC: 35 }, "full");
    assert.equal(r.coolingKW, 10.5);
    assert.equal(r.supplyTempC, 13.3);
    assert.equal(r.coilTempC, 5.8);
    assert.equal(r.gainKW, 9.6);
    // 36 C: 10.5 x 0.99 = 10.395 -> 10.4 against 3.0 + 0.6 x 12 = 10.2: keeps up
    // 37 C: 10.5 x 0.98 = 10.29 -> 10.3 against 10.8: falls behind
    assert.equal(simModel({ outdoorC: 36 }, "full").keepsUp, true);
    const h = simModel({ outdoorC: 37 }, "full");
    assert.equal(h.coolingKW, 10.3);
    assert.equal(h.gainKW, 10.8);
    assert.equal(h.keepsUp, false);
    // low charge: 34 C: 10.5 x 1.01 x 0.85 = 9.01 -> 9.0 against 9.0 (keeps up); 35 C: 8.925 -> 8.9 against 9.6
    assert.equal(simModel({ outdoorC: 34 }, "low").keepsUp, true);
    const l = simModel({ outdoorC: 35 }, "low");
    assert.equal(l.coolingKW, 8.9);
    assert.equal(l.keepsUp, false);
    assert.equal(l.status, "Cooling short of the heat gain, house warming");
  });

  it("the need readout is the house heat gain, the same for both charges", () => {
    // gain = 3.0 + 0.6 x (outdoor - 24): 25 C 3.6, 30 C 6.6, 35 C 9.6, 40 C 12.6 kW
    for (const [outdoorC, gain] of [[25, 3.6], [30, 6.6], [35, 9.6], [40, 12.6]]) {
      for (const variant of Object.keys(VARIANTS)) {
        for (const airflowPct of [SPEC.airflowMinPct, 100, SPEC.airflowMaxPct]) {
          assert.equal(simModel({ outdoorC, airflowPct }, variant).gainKW, gain, `${variant} ${outdoorC} ${airflowPct}`);
        }
      }
    }
  });

  it("the design airflow follows the rule of 190 L/s for each 3.5 kW of rated cooling", () => {
    // 10.5 kW rated at 35 C: 10.5 / 3.5 = 3; 3 x 190 = 570 L/s
    assert.equal(SPEC.ratedKW, 10.5);
    assert.equal(SPEC.ratedOutdoorC, 35);
    assert.equal(Math.round((SPEC.ratedKW / 3.5) * 190), SPEC.designAirLs);
    assert.equal(simModel({ outdoorC: 35, airflowPct: 100 }, "full").coolingKW, SPEC.ratedKW);
    assert.equal(simModel({ airflowPct: 100 }, "low").airflowLs, 570);
  });

  it("less airflow means less cooling, colder supply air and a colder coil", () => {
    for (const variant of Object.keys(VARIANTS)) {
      for (const outdoorC of OUTDOORS) {
        let prev = simModel({ outdoorC, airflowPct: SPEC.airflowMaxPct }, variant);
        for (let a = SPEC.airflowMaxPct - 5; a >= SPEC.airflowMinPct; a -= 5) {
          const s = simModel({ outdoorC, airflowPct: a }, variant);
          assert.ok(s.coolingKW <= prev.coolingKW, `cooling at ${variant} ${outdoorC} ${a}`);
          assert.ok(s.supplyTempC < prev.supplyTempC, `supply at ${variant} ${outdoorC} ${a}`);
          assert.ok(s.coilTempC < prev.coilTempC, `coil at ${variant} ${outdoorC} ${a}`);
          assert.ok(s.condensateLph <= prev.condensateLph);
          prev = s;
        }
      }
    }
    // capacity falls more slowly than airflow: at 50 % airflow the full-charge unit still gives 0.5 ^ 0.3 = 81 %
    // 11.025 x 0.8123 = 8.96 -> 9.0 kW; drop 0.7 x 8,956 / (1.21 x 285) = 18.18; supply 5.82 -> 5.8; coil -1.68 -> -1.7
    const half = simModel({ airflowPct: 50 }, "full");
    assert.equal(half.coolingKW, 9);
    assert.equal(half.supplyTempC, 5.8);
    assert.equal(half.coilTempC, -1.7);
    assert.equal(half.iced, true);
    assert.equal(simModel({ airflowPct: 50 }, "low").iced, true);
  });

  it("hotter days mean less cooling, warmer supply air, a warmer coil and more heat gain", () => {
    for (const variant of Object.keys(VARIANTS)) {
      for (const airflowPct of AIRFLOWS) {
        let prev = simModel({ outdoorC: SPEC.outdoorMinC, airflowPct }, variant);
        for (let t = SPEC.outdoorMinC + 1; t <= SPEC.outdoorMaxC; t += 1) {
          const s = simModel({ outdoorC: t, airflowPct }, variant);
          assert.ok(s.coolingKW <= prev.coolingKW);
          assert.ok(s.supplyTempC >= prev.supplyTempC);
          assert.ok(s.coilTempC >= prev.coilTempC);
          assert.ok(s.gainKW > prev.gainKW);
          prev = s;
        }
      }
    }
  });

  it("a low charge cools less, runs the coil colder and ices at a higher airflow", () => {
    for (const outdoorC of OUTDOORS) {
      for (const airflowPct of AIRFLOWS) {
        const f = simModel({ outdoorC, airflowPct }, "full");
        const l = simModel({ outdoorC, airflowPct }, "low");
        assert.ok(l.coolingKW < f.coolingKW);
        assert.ok(l.coilTempC < f.coilTempC);
        assert.ok(l.supplyTempC > f.supplyTempC, "less cooling leaves the supply air warmer");
        if (f.iced) assert.ok(l.iced);
      }
    }
  });

  it("the coil starts to ice exactly where the model says, one airflow step either side", () => {
    // full charge, 30 C: coil = 16.5 - 11.19 x share ^ -0.7
    //   60 %: 0.6 ^ -0.7 = 1.4299; 16.5 - 16.0007 = 0.4993 -> 0.5 C (no ice)
    //   55 %: 0.55 ^ -0.7 = 1.5197; 16.5 - 17.005 = -0.505 -> -0.5 C (ice)
    const f60 = simModel({ airflowPct: 60 }, "full");
    const f55 = simModel({ airflowPct: 55 }, "full");
    assert.equal(f60.coilTempC, 0.5);
    assert.equal(f60.iced, false);
    assert.equal(f60.atIceEdge, true);
    assert.equal(f55.coilTempC, -0.5);
    assert.equal(f55.iced, true);
    assert.equal(f55.atIceEdge, false);
    assert.equal(simModel({ airflowPct: 65 }, "full").atIceEdge, false);
    // low charge, 30 C: coil = 24 - 9.511 x share ^ -0.7 - 12 = 12 - 9.511 x share ^ -0.7
    //   75 %: 0.75 ^ -0.7 = 1.2231; 12 - 11.633 = 0.367 -> 0.4 C (no ice)
    //   70 %: 0.7 ^ -0.7 = 1.2836; 12 - 12.209 = -0.209 -> -0.2 C (ice)
    const l75 = simModel({ airflowPct: 75 }, "low");
    const l70 = simModel({ airflowPct: 70 }, "low");
    assert.equal(l75.coilTempC, 0.4);
    assert.equal(l75.atIceEdge, true);
    assert.equal(l70.coilTempC, -0.2);
    assert.equal(l70.iced, true);
    assert.equal(l70.atIceEdge, false);
    assert.equal(simModel({ airflowPct: 80 }, "low").atIceEdge, false);
    // exactly one edge per day and variant, and it is where the coil changes from ice to no ice
    for (const variant of Object.keys(VARIANTS)) {
      for (const outdoorC of OUTDOORS) {
        const edges = AIRFLOWS.filter((a) => simModel({ outdoorC, airflowPct: a }, variant).atIceEdge);
        assert.equal(edges.length, 1, `${variant} ${outdoorC}`);
        const e = edges[0];
        assert.equal(simModel({ outdoorC, airflowPct: e }, variant).iced, false);
        if (e > SPEC.airflowMinPct) assert.equal(simModel({ outdoorC, airflowPct: e - 5 }, variant).iced, true);
      }
    }
  });

  it("the challenge accepts exactly the edge on a 30 C day", () => {
    assert.equal(challenge(simModel({}, "full")), false); // neither preset opens with the challenge met
    assert.equal(challenge(simModel({}, "low")), false);
    assert.equal(challenge(simModel({ airflowPct: 60 }, "full")), true);
    assert.equal(challenge(simModel({ airflowPct: 55 }, "full")), false);
    assert.equal(challenge(simModel({ airflowPct: 65 }, "full")), false);
    assert.equal(challenge(simModel({ airflowPct: 75 }, "low")), true);
    assert.equal(challenge(simModel({ airflowPct: 70 }, "low")), false);
    assert.equal(challenge(simModel({ airflowPct: 60 }, "low")), false); // iced with a low charge
    // the edge on another day does not count
    const other = AIRFLOWS.find((a) => simModel({ outdoorC: 25, airflowPct: a }, "full").atIceEdge);
    assert.equal(challenge(simModel({ outdoorC: 25, airflowPct: other }, "full")), false);
  });

  it("clamps bad input", () => {
    const s = simModel({ outdoorC: Number.NaN, airflowPct: 9999 }, "nope");
    assert.equal(s.variant, "full");
    assert.equal(s.outdoorC, 25);
    assert.equal(s.airflowPct, 110);
    const t = simModel({ outdoorC: 99, airflowPct: -5 }, "low");
    assert.equal(t.outdoorC, 40);
    assert.equal(t.airflowPct, 40);
    assert.equal(simModel({ airflowPct: 62 }, "full").airflowPct, 60); // snaps to the 5 % slider grid
    assert.equal(simModel({ airflowPct: 63 }, "full").airflowPct, 65);
    assert.equal(simModel({ outdoorC: 30.4 }, "full").outdoorC, 30);
    assert.equal(simModel(undefined, undefined).variant, "full");
  });
});
