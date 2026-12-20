import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { SPEC, VARIANTS, simModel } from "./model.mjs";

// independent hand calculation of the drop, written out again here
const C = 0.125 * Math.pow(20.9, 4.8) / (15 * Math.pow(4.3, 1.8));
const hand = (kw, m, d) => C * m * Math.pow(kw / 10.4, 1.8) / Math.pow(d, 4.8);
const challenge = (sim) => sim.farOk === true && sim.oneMoreTooMuch === true;

describe("gas-meter simulation model", () => {
  it("is deterministic and finite", () => {
    for (const v of Object.keys(VARIANTS)) {
      const a = simModel({}, v), b = simModel({}, v);
      assert.deepEqual(a, b);
      for (const [k, x] of Object.entries(a)) if (typeof x === "number") assert.ok(Number.isFinite(x), k);
    }
  });

  it("uses the stated friction constant", () => {
    // 0.125 x 2,171,212 / (15 x 13.812) = 1310.0
    assert.ok(Math.abs(C - SPEC.frictionC) < 0.05);
    assert.ok(Math.abs(hand(4.3 * 10.4, 15, 20.9) - 0.125) < 1e-9);
  });

  it("matches a hand calculation at the 3/4 inch preset", () => {
    // 38 kW / 10.4 = 3.654 m3/h; 1310 x 15 x 3.654^1.8 / 20.9^4.8 = 0.0932 kPa
    const s = simModel({}, "three4");
    assert.equal(s.inputKW, 38);
    assert.equal(s.runM, 15);
    assert.equal(s.flowM3h, 3.65);
    assert.equal(s.meterLpm, 61);
    assert.ok(Math.abs(hand(38, 15, 20.9) - 0.0932) < 0.0005);
    assert.equal(s.dropKPa, 0.093);
    assert.equal(s.farKPa, 1.657);
    assert.equal(s.farOk, true);
    assert.equal(s.maxKW, 44);
    assert.equal(s.rangeOnGas, false);
  });

  it("matches a hand calculation at the 1 inch preset", () => {
    // 57 kW / 10.4 = 5.481 m3/h; 1310 x 15 x 21.38 / 26.6^4.8 = 0.0608 kPa
    const s = simModel({}, "one");
    assert.equal(s.inputKW, 57);
    assert.equal(s.flowM3h, 5.48);
    assert.equal(s.meterLpm, 91);
    assert.ok(Math.abs(hand(57, 15, 26.6) - 0.0608) < 0.0005);
    assert.equal(s.dropKPa, 0.061);
    assert.equal(s.farKPa, 1.689);
    assert.equal(s.maxKW, 85);
    assert.equal(s.rangeOnGas, true);
  });

  it("the readouts always add up to the house pressure", () => {
    for (const v of Object.keys(VARIANTS)) for (const kw of [10, 33, 57, 80]) for (const m of [3, 15, 40]) {
      const s = simModel({ inputKW: kw, runM: m }, v);
      assert.ok(Math.abs(s.farKPa + s.dropKPa - 1.75) < 1e-9);
    }
  });

  it("more gas burning means more flow and a bigger drop", () => {
    let prev = simModel({ inputKW: 10 }, "three4");
    for (let kw = 11; kw <= 80; kw++) {
      const s = simModel({ inputKW: kw }, "three4");
      assert.ok(s.flowM3h >= prev.flowM3h);
      assert.ok(s.dropKPa >= prev.dropKPa);
      assert.ok(s.farKPa <= prev.farKPa);
      prev = s;
    }
    assert.ok(simModel({ inputKW: 80 }, "three4").dropKPa > simModel({ inputKW: 10 }, "three4").dropKPa);
  });

  it("a longer run means a bigger drop, and flow does not depend on length", () => {
    let prev = simModel({ runM: 3 }, "one");
    for (let m = 4; m <= 40; m++) {
      const s = simModel({ runM: m }, "one");
      assert.ok(s.dropKPa >= prev.dropKPa);
      assert.equal(s.flowM3h, prev.flowM3h);
      prev = s;
    }
    assert.ok(simModel({ runM: 40 }, "one").dropKPa > simModel({ runM: 3 }, "one").dropKPa);
  });

  it("the bigger pipe loses less pressure for the same gas", () => {
    for (const kw of [20, 44, 57, 80]) {
      const a = simModel({ inputKW: kw, runM: 15 }, "three4"), b = simModel({ inputKW: kw, runM: 15 }, "one");
      assert.ok(b.dropKPa < a.dropKPa);
    }
    // 3/4 inch with the range added (57 kW): 1310 x 15 x 21.38 / 2,171,212 = 0.193 kPa, farthest 1.557
    const s = simModel({ inputKW: 57 }, "three4");
    assert.equal(s.dropKPa, 0.193);
    assert.equal(s.farKPa, 1.557);
    assert.equal(s.farOk, false);
  });

  it("the challenge threshold on the 3/4 inch run at 15 m is 44 kW", () => {
    // 44 kW: 4.231 m3/h, drop 0.1214 -> 0.121, farthest 1.629. 45 kW: 4.327 m3/h, drop 0.1264 -> 0.126, 1.624.
    const at44 = simModel({ inputKW: 44, runM: 15 }, "three4");
    const at43 = simModel({ inputKW: 43, runM: 15 }, "three4");
    const at45 = simModel({ inputKW: 45, runM: 15 }, "three4");
    assert.ok(Math.abs(hand(44, 15, 20.9) - 0.1214) < 0.0005);
    assert.ok(Math.abs(hand(45, 15, 20.9) - 0.1264) < 0.0005);
    assert.equal(at44.dropKPa, 0.121);
    assert.equal(at44.farKPa, 1.629);
    assert.equal(at45.dropKPa, 0.126);
    assert.equal(at45.farKPa, 1.624);
    assert.equal(challenge(at44), true);
    assert.equal(challenge(at43), false); // still has room for one more kilowatt
    assert.equal(challenge(at45), false); // too much
    assert.equal(at45.farOk, false);
    // a fireplace (9 kW) on top of the 38 kW preset does not fit: 47 kW gives 1.613 kPa
    assert.equal(simModel({ inputKW: 47 }, "three4").farKPa, 1.613);
  });

  it("the 1 inch run can meet the challenge once the run is longer", () => {
    // at 15 m the 1 inch run carries 85 kW, past the slider; at 20 m it carries 72 kW
    assert.ok(!Array.from({ length: 71 }, (_, i) => simModel({ inputKW: 10 + i, runM: 15 }, "one")).some(challenge));
    assert.equal(simModel({ runM: 20 }, "one").maxKW, 72);
    assert.equal(challenge(simModel({ inputKW: 72, runM: 20 }, "one")), true);
    assert.equal(challenge(simModel({ inputKW: 73, runM: 20 }, "one")), false);
    assert.equal(challenge(simModel({ inputKW: 71, runM: 20 }, "one")), false);
  });

  it("no preset opens with the challenge met", () => {
    for (const v of Object.keys(VARIANTS)) assert.equal(challenge(simModel({}, v)), false);
  });

  it("clamps bad input", () => {
    const s = simModel({ inputKW: Number.NaN, runM: 9999 }, "nope");
    assert.equal(s.variant, "three4");
    assert.equal(s.inputKW, 10);
    assert.equal(s.runM, 40);
    const t = simModel({ inputKW: -5, runM: "abc" }, "one");
    assert.equal(t.inputKW, 10);
    assert.equal(t.runM, 3);
    assert.equal(simModel({ inputKW: 44.4 }, "three4").inputKW, 44);
  });
});
