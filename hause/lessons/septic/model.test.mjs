import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { SPEC, VARIANTS, simModel } from "./model.mjs";

// the challenge predicate, copied from build.mjs
const challenge = (sim) => sim.people === 4 && sim.overThird === false && sim.oneMoreYearOverThird === true;

describe("septic simulation model", () => {
  it("is deterministic and finite over the whole slider grid", () => {
    assert.deepEqual(simModel({}, "older"), simModel({}, "older"));
    for (const variant of Object.keys(VARIANTS)) {
      for (let people = 1; people <= 8; people++) {
        for (let years = 0; years <= 15; years++) {
          const s = simModel({ people, years }, variant);
          for (const [k, v] of Object.entries(s)) if (typeof v === "number") assert.ok(Number.isFinite(v), `${k} at ${variant} ${people} ${years}`);
          assert.ok(s.hrtH > 0, "some clear liquid is always left");
          assert.ok(s.solidsL <= SPEC.fullL);
          assert.ok(s.solidsPct <= 70);
          assert.equal(s.washout, s.addedL > SPEC.fullL);
          assert.ok(s.fillFirst <= 1 && s.fillSecond <= 1 && s.fillFirst >= 0 && s.fillSecond >= 0);
          assert.equal(s.pumpDue, s.overThird || s.hrtShort);
        }
      }
    }
  });

  it("matches a hand calculation at the Older fixtures preset", () => {
    // Q = 4 x 250 = 1000 L/day; S = 4 x 70 x 2 = 560 L
    // time = (4500 - 560) / 1000 x 24 = 94.56 h -> 94.6; solids 560 / 4500 = 12.44 % -> 12.4
    const s = simModel({}, "older");
    assert.equal(s.people, 4);
    assert.equal(s.years, 2);
    assert.equal(s.flowLpd, 1000);
    assert.equal(s.perYearL, 280);
    assert.equal(s.solidsL, 560);
    assert.equal(s.clearL, 3940);
    assert.equal(s.hrtH, 94.6);
    assert.equal(s.solidsPct, 12.4);
    assert.equal(s.overThird, false);
    assert.equal(s.hrtShort, false);
    assert.equal(s.washout, false);
    assert.equal(s.status, "Settling well");
    assert.equal(challenge(s), false, "the preset must not open with the challenge met");
  });

  it("matches a hand calculation at the Water-saving fixtures preset", () => {
    // Q = 4 x 150 = 600 L/day; time = 3940 / 600 x 24 = 157.6 h; solids unchanged
    const s = simModel({}, "saving");
    assert.equal(s.flowLpd, 600);
    assert.equal(s.hrtH, 157.6);
    assert.equal(s.solidsL, 560);
    assert.equal(s.solidsPct, 12.4);
    assert.equal(challenge(s), false, "the preset must not open with the challenge met");
  });

  it("draws the solids in the two compartments with the same overall share", () => {
    // 0.75 x 560 / 3000 = 0.14; 0.25 x 560 / 1500 = 0.0933
    const s = simModel({}, "older");
    assert.equal(s.fillFirst, 0.14);
    assert.equal(s.fillSecond, 0.093);
    // weighted by volume the two fills give back S / 4500
    const weighted = (3000 * (0.75 * 560) / 3000 + 1500 * (0.25 * 560) / 1500) / 4500;
    assert.ok(Math.abs(weighted - 560 / 4500) < 1e-12);
  });

  it("more people means more flow, a shorter stay and more solids", () => {
    for (const variant of Object.keys(VARIANTS)) {
      for (let years = 0; years <= 15; years++) {
        let prev = simModel({ people: 1, years }, variant);
        for (let people = 2; people <= 8; people++) {
          const s = simModel({ people, years }, variant);
          assert.ok(s.flowLpd > prev.flowLpd);
          assert.ok(s.hrtH < prev.hrtH, `time at ${variant} ${people} ${years}`);
          assert.ok(s.solidsL >= prev.solidsL);
          prev = s;
        }
      }
    }
  });

  it("more years since pumping means more solids and never a longer stay", () => {
    for (const variant of Object.keys(VARIANTS)) {
      for (let people = 1; people <= 8; people++) {
        let prev = simModel({ people, years: 0 }, variant);
        for (let years = 1; years <= 15; years++) {
          const s = simModel({ people, years }, variant);
          assert.ok(s.solidsL >= prev.solidsL);
          assert.ok(s.hrtH <= prev.hrtH);
          assert.equal(s.flowLpd, prev.flowLpd, "years since pumping do not change the daily flow");
          prev = s;
        }
      }
    }
  });

  it("water-saving fixtures give a longer stay at every setting, with the same solids", () => {
    for (let people = 1; people <= 8; people++) {
      for (let years = 0; years <= 15; years++) {
        const a = simModel({ people, years }, "older"), b = simModel({ people, years }, "saving");
        assert.ok(b.hrtH > a.hrtH);
        assert.equal(b.solidsL, a.solidsL);
      }
    }
  });

  it("stops adding solids at 70 % of the tank and marks it as washing out", () => {
    // 8 people, 15 years: 8 x 70 x 15 = 8400 L added, held at 3150; time (4500 - 3150) / 2000 x 24 = 16.2 h
    const s = simModel({ people: 8, years: 15 }, "older");
    assert.equal(s.addedL, 8400);
    assert.equal(s.solidsL, 3150);
    assert.equal(s.solidsPct, 70);
    assert.equal(s.washout, true);
    assert.equal(s.hrtH, 16.2);
    assert.equal(s.hrtShort, true);
    // 5 people, 9 years: 3150 L exactly is full but not yet washing out
    const edge = simModel({ people: 5, years: 9 }, "older");
    assert.equal(edge.addedL, 3150);
    assert.equal(edge.washout, false);
    assert.equal(simModel({ people: 5, years: 10 }, "older").washout, true);
  });

  it("the 24 hour rule only bites for big households with older fixtures", () => {
    // 8 people, 4 years: S = 2240, (4500 - 2240) / 2000 x 24 = 27.12 h -> 27.1, still long enough
    // 8 people, 5 years: S = 2800, 1700 / 2000 x 24 = 20.4 h, too short
    assert.equal(simModel({ people: 8, years: 4 }, "older").hrtH, 27.1);
    assert.equal(simModel({ people: 8, years: 5 }, "older").hrtH, 20.4);
    assert.equal(simModel({ people: 8, years: 5 }, "older").hrtShort, true);
    // four people never get there: at the full tank (4500 - 3150) / 1000 x 24 = 32.4 h
    for (let years = 0; years <= 15; years++) assert.equal(simModel({ people: 4, years }, "older").hrtShort, false);
  });

  it("the challenge accepts exactly five years for four people, in both variants", () => {
    for (const variant of Object.keys(VARIANTS)) {
      // 4 x 70 x 5 = 1400 L, under 1500; one more year 1680 L, over
      const five = simModel({ people: 4, years: 5 }, variant);
      assert.equal(five.solidsL, 1400);
      assert.equal(five.solidsPct, 31.1);
      assert.equal(five.overThird, false);
      assert.equal(five.oneMoreYearOverThird, true);
      assert.equal(challenge(five), true);
      // one slider step either side
      const four = simModel({ people: 4, years: 4 }, variant);
      assert.equal(four.solidsL, 1120);
      assert.equal(challenge(four), false, "4 years is not the most");
      const six = simModel({ people: 4, years: 6 }, variant);
      assert.equal(six.solidsL, 1680);
      assert.equal(six.solidsPct, 37.3);
      assert.equal(six.overThird, true);
      assert.equal(challenge(six), false, "6 years is over a third");
      // the same 1400 L with five people is not the four-person challenge
      assert.equal(challenge(simModel({ people: 5, years: 4 }, variant)), false);
      // over the whole grid only one state passes
      let n = 0;
      for (let people = 1; people <= 8; people++) for (let years = 0; years <= 15; years++) if (challenge(simModel({ people, years }, variant))) n++;
      assert.equal(n, 1);
    }
  });

  it("grows sludge and scum by 70 L per person a year until 70 % of the tank, as the build-up claim says", () => {
    // solids = the smaller of people x 70 x years and 3150 L; the fixtures change only the flow and the stay
    for (const variant of Object.keys(VARIANTS)) {
      for (let people = 1; people <= 8; people++) {
        for (let years = 0; years <= 15; years++) {
          const s = simModel({ people, years }, variant);
          assert.equal(s.solidsL, Math.min(people * 70 * years, 3150));
          assert.equal(s.washout, people * 70 * years > 3150);
        }
      }
    }
    // 4 people reach the cap in year 12 (3360 L added), 8 people in year 6 (3360 L added)
    assert.equal(simModel({ people: 4, years: 11 }, "older").solidsL, 3080);
    assert.equal(simModel({ people: 4, years: 12 }, "older").solidsL, 3150);
    assert.equal(simModel({ people: 8, years: 6 }, "saving").solidsL, 3150);
  });

  it("clamps bad input", () => {
    const s = simModel({ people: Number.NaN, years: 9999 }, "nope");
    assert.equal(s.variant, "older");
    assert.equal(s.people, 1);
    assert.equal(s.years, 15);
    const t = simModel({ people: -3, years: -2 }, "saving");
    assert.equal(t.people, 1);
    assert.equal(t.years, 0);
    assert.equal(t.solidsL, 0);
    // 150 L/day with an empty tank: 4500 / 150 x 24 = 720 h
    assert.equal(t.hrtH, 720);
    assert.equal(simModel({ people: 3.6, years: 2.4 }, "older").people, 4);
    assert.equal(simModel({ people: 3.6, years: 2.4 }, "older").years, 2);
  });
});
