import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { SPEC, VARIANTS, airLitres, simModel } from "./model.mjs";

const challenge = (sim) => sim.shortCycling === true;

describe("well-pump simulation model", () => {
  it("is deterministic and finite everywhere on the slider grid", () => {
    assert.deepEqual(simModel({}, "healthy"), simModel({}, "healthy"));
    for (const v of Object.keys(VARIANTS)) {
      for (let q = 1; q <= 30; q++) {
        for (let p = 0; p <= 275; p += 5) {
          const s = simModel({ useLpm: q, airChargeKPa: p }, v);
          for (const [k, x] of Object.entries(s)) if (typeof x === "number") assert.ok(Number.isFinite(x), `${v} ${q} ${p} ${k}`);
          assert.ok(s.drawdownL > 0);
          assert.ok(s.runShare > 0 && s.runShare < 1);
        }
      }
    }
  });

  it("matches a hand calculation at the healthy tank preset", () => {
    // air at cut-out 120 x 354 / 509 = 83.46 L, water 36.54 L; air at cut-in 120 x 354 / 369 = 115.12 L, water 4.88 L
    // drawdown 115.12 - 83.46 = 31.66 L, shown 31.7
    // rest 31.7 / 6 = 5.283 min; run 31.7 / 34 = 0.9324 min = 55.9 s; starts 60 / 6.2157 = 9.65 an hour
    const s = simModel({}, "healthy");
    assert.equal(s.useLpm, 6);
    assert.equal(s.airChargeKPa, 265);
    assert.equal(s.waterAtCutOutL, 36.5);
    assert.equal(s.waterAtCutInL, 4.9);
    assert.equal(s.drawdownL, 31.7);
    assert.equal(s.restMin, 5.3);
    assert.equal(s.runSec, 56);
    assert.equal(s.startsPerHour, 9.7);
    assert.equal(s.shortCycling, false);
  });

  it("matches a hand calculation at the waterlogged tank preset", () => {
    // air charge 100 kPa: 100 + 89 = 189 kPa absolute
    // air at cut-out 120 x 189 / 509 = 44.56 L, water 75.44 L; at cut-in 120 x 189 / 369 = 61.46 L, water 58.54 L
    // drawdown 16.91, shown 16.9; rest 16.9 / 6 = 2.817 min; run 16.9 / 34 = 0.497 min = 29.8 s
    // starts 60 x 6 x 34 / (16.9 x 40) = 12,240 / 676 = 18.11 an hour
    const s = simModel({}, "waterlogged");
    assert.equal(s.waterAtCutOutL, 75.4);
    assert.equal(s.waterAtCutInL, 58.5);
    assert.equal(s.drawdownL, 16.9);
    assert.equal(s.restMin, 2.8);
    assert.equal(s.runSec, 30);
    assert.equal(s.startsPerHour, 18.1);
    assert.equal(s.shortCycling, false);
  });

  it("follows Boyle's law", () => {
    // pressure x volume, in absolute terms, is the same at the air charge and at cut-out
    const p0 = 265;
    assert.ok(Math.abs((p0 + SPEC.atmKPa) * SPEC.tankLitres - (SPEC.cutOutKPa + SPEC.atmKPa) * airLitres(SPEC.cutOutKPa, p0)) < 1e-9);
    // below the air charge the bladder is empty and the air fills the whole tank
    assert.equal(airLitres(100, 265), SPEC.tankLitres);
  });

  it("more air charge gives more water per start and fewer starts", () => {
    let prev = null;
    for (let p = 0; p <= 275; p += 5) {
      const s = simModel({ airChargeKPa: p }, "healthy");
      if (prev) {
        assert.ok(s.drawdownL >= prev.drawdownL, `drawdown at ${p}`);
        assert.ok(s.startsPerHour <= prev.startsPerHour, `starts at ${p}`);
        assert.ok(s.waterAtCutOutL <= prev.waterAtCutOutL, `water at ${p}`);
      }
      prev = s;
    }
    assert.ok(simModel({ airChargeKPa: 275 }, "healthy").drawdownL > simModel({ airChargeKPa: 0 }, "healthy").drawdownL);
  });

  it("more water use means shorter rests and longer runs, with the most starts at half the pump's flow", () => {
    let prev = null;
    for (let q = 1; q <= 30; q++) {
      const s = simModel({ useLpm: q }, "healthy");
      if (prev) {
        assert.ok(s.restMin <= prev.restMin, `rest at ${q}`);
        assert.ok(s.runSec >= prev.runSec, `run at ${q}`);
        assert.ok(s.runShare > prev.runShare, `share at ${q}`);
        if (q <= 20) assert.ok(s.startsPerHour >= prev.startsPerHour, `starts rise to ${q}`);
        else assert.ok(s.startsPerHour <= prev.startsPerHour, `starts fall at ${q}`);
      }
      prev = s;
    }
    // 60 x 20 x 20 / (31.7 x 40) = 18.93: a healthy tank never passes 20 starts an hour
    assert.equal(simModel({ useLpm: 20 }, "healthy").startsPerHour, 18.9);
    for (let q = 1; q <= 30; q++) assert.equal(challenge(simModel({ useLpm: q }, "healthy")), false);
  });

  it("the challenge flips exactly one slider step past the threshold", () => {
    // waterlogged, water use 6 -> 7: 60 x 7 x 33 / (16.9 x 40) = 13,860 / 676 = 20.50 starts an hour
    assert.equal(simModel({ useLpm: 6 }, "waterlogged").startsPerHour, 18.1);
    assert.equal(challenge(simModel({ useLpm: 6 }, "waterlogged")), false);
    assert.equal(simModel({ useLpm: 7 }, "waterlogged").startsPerHour, 20.5);
    assert.equal(challenge(simModel({ useLpm: 7 }, "waterlogged")), true);
    // healthy water use, air charge 85 -> 80 kPa
    //   85: 120 x 174 x 0.00074539 = 15.56 L, shown 15.6; 12,240 / (15.6 x 40) = 19.62
    //   80: 120 x 169 x 0.00074539 = 15.12 L, shown 15.1; 12,240 / (15.1 x 40) = 20.26
    const p85 = simModel({ airChargeKPa: 85 }, "healthy");
    const p80 = simModel({ airChargeKPa: 80 }, "healthy");
    assert.equal(p85.drawdownL, 15.6);
    assert.equal(p85.startsPerHour, 19.6);
    assert.equal(challenge(p85), false);
    assert.equal(p80.drawdownL, 15.1);
    assert.equal(p80.startsPerHour, 20.3);
    assert.equal(challenge(p80), true);
  });

  it("no variant opens with the challenge already met", () => {
    for (const v of Object.keys(VARIANTS)) assert.equal(challenge(simModel({}, v)), false, v);
  });

  it("clamps bad input", () => {
    const s = simModel({ useLpm: Number.NaN, airChargeKPa: 9999 }, "nope");
    assert.equal(s.variant, "healthy");
    assert.equal(s.useLpm, 1);
    assert.equal(s.airChargeKPa, 275);
    const t = simModel({ useLpm: 500, airChargeKPa: -40 }, "waterlogged");
    assert.equal(t.useLpm, 30);
    assert.equal(t.airChargeKPa, 0);
    assert.equal(simModel({ airChargeKPa: 263 }, "healthy").airChargeKPa, 265);
    assert.ok(VARIANTS.waterlogged.airChargeKPa < VARIANTS.healthy.airChargeKPa);
  });
});
