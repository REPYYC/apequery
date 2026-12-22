import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { SPEC, VARIANTS, simModel } from "./model.mjs";

// independent calculation in litres, written out again here
function hand(crackMm, rainyDays, share, dryPerDay) {
  const enter = (crackMm / 0.1) * 0.5 * rainyDays;
  const reach = enter * share;
  const dry = (30 - rainyDays) * dryPerDay;
  return { enter, reach, dry, left: Math.max(0, reach - dry) };
}
const near = (a, b) => assert.ok(Math.abs(a - b) < 1e-9, `${a} vs ${b}`);
const WALLS = { paper: [0.2, 0.05], gap: [0.03, 0.25] };

describe("stucco-wall simulation model", () => {
  it("is deterministic and finite", () => {
    for (const v of Object.keys(VARIANTS)) {
      const a = simModel({}, v), b = simModel({}, v);
      assert.deepEqual(a, b);
      for (const [k, val] of Object.entries(a)) if (typeof val === "number") assert.ok(Number.isFinite(val), k);
    }
  });

  it("matches a hand calculation for the paper wall preset", () => {
    // enters 3 x 0.5 x 10 = 15 L; reaches 15 x 0.2 = 3.0 L; dries 20 x 0.05 = 1.0 L; left 2.0 L
    const s = simModel({}, "paper");
    assert.equal(s.crackMm, 0.3);
    assert.equal(s.rainyDays, 10);
    assert.equal(s.dryDays, 20);
    assert.equal(s.gapMm, 0);
    assert.equal(s.enterL, 15);
    assert.equal(s.reachL, 3);
    assert.equal(s.dryL, 1);
    assert.equal(s.leftL, 2);
    assert.equal(s.staysWet, true);
    assert.equal(s.status, "Stays wet");
    assert.equal(s.widestDryCrack, false);
  });

  it("matches a hand calculation for the drainage gap preset", () => {
    // reaches 15 x 0.03 = 0.45 L; dries 20 x 0.25 = 5.0 L; left 0
    const s = simModel({}, "gap");
    assert.equal(s.gapMm, 10);
    assert.equal(s.enterL, 15);
    assert.equal(s.reachL, 0.45);
    assert.equal(s.dryL, 5);
    assert.equal(s.leftL, 0);
    assert.equal(s.staysWet, false);
    assert.equal(s.status, "Dries out");
    assert.equal(s.widestDryCrack, false);
  });

  it("agrees with the independent calculation over the whole grid", () => {
    for (const v of Object.keys(VARIANTS)) {
      for (let t = 0; t <= 10; t++) {
        for (let r = SPEC.rainyMin; r <= SPEC.rainyMax; r++) {
          const s = simModel({ crackMm: t / 10, rainyDays: r }, v), h = hand(t / 10, r, ...WALLS[v]);
          near(s.enterL, h.enter); near(s.reachL, h.reach); near(s.dryL, h.dry); near(s.leftL, h.left);
          assert.equal(s.staysWet, s.leftL > 0);
          for (const k of ["rainNorm", "crackNorm", "seepNorm", "wetNorm"]) assert.ok(s[k] >= 0 && s[k] <= 1, k);
        }
      }
    }
  });

  it("a wider crack never lets in less water or leaves less behind", () => {
    for (const v of Object.keys(VARIANTS)) {
      for (let r = 1; r <= SPEC.rainyMax; r++) {
        let prev = null;
        for (let t = 0; t <= 10; t++) {
          const s = simModel({ crackMm: t / 10, rainyDays: r }, v);
          if (prev) {
            assert.ok(s.reachL > prev.reachL, `${v} reach at ${t}`);
            assert.ok(s.leftL >= prev.leftL, `${v} left at ${t}`);
            assert.equal(s.dryL, prev.dryL);
          }
          prev = s;
        }
      }
    }
  });

  it("more rainy days means more wetting and less drying", () => {
    for (const v of Object.keys(VARIANTS)) {
      let prev = null;
      for (let r = SPEC.rainyMin; r <= SPEC.rainyMax; r++) {
        const s = simModel({ crackMm: 0.3, rainyDays: r }, v);
        if (prev) {
          assert.ok(s.reachL > prev.reachL, `${v} reach at ${r}`);
          assert.ok(s.dryL < prev.dryL, `${v} dry at ${r}`);
          assert.ok(s.leftL >= prev.leftL, `${v} left at ${r}`);
        }
        prev = s;
      }
    }
  });

  it("the gap wall gets less water and dries more than the paper wall at the same settings", () => {
    for (let t = 1; t <= 10; t++) {
      for (let r = 1; r <= SPEC.rainyMax; r++) {
        const p = simModel({ crackMm: t / 10, rainyDays: r }, "paper"), g = simModel({ crackMm: t / 10, rainyDays: r }, "gap");
        assert.ok(g.reachL < p.reachL);
        assert.ok(g.dryL > p.dryL);
        assert.ok(g.leftL <= p.leftL);
      }
    }
  });

  it("the challenge accepts exactly 0.1 mm on the paper wall with 10 rainy days", () => {
    const challenge = (sim) => sim.variant === "paper" && sim.rainyDays === 10 && sim.widestDryCrack === true;
    for (let t = 0; t <= 10; t++) {
      for (let r = SPEC.rainyMin; r <= SPEC.rainyMax; r++) {
        assert.equal(challenge(simModel({ crackMm: t / 10, rainyDays: r }, "paper")), t === 1 && r === 10, `paper ${t} ${r}`);
        assert.equal(challenge(simModel({ crackMm: t / 10, rainyDays: r }, "gap")), false, `gap ${t} ${r}`);
      }
    }
    // one slider step either side
    const below = simModel({ crackMm: 0, rainyDays: 10 }, "paper"), at = simModel({ crackMm: 0.1, rainyDays: 10 }, "paper"), above = simModel({ crackMm: 0.2, rainyDays: 10 }, "paper");
    assert.equal(below.staysWet, false);
    assert.equal(below.widestDryCrack, false); // dries, but 0.1 mm still dries too
    assert.equal(at.reachL, 1); // 1 x 0.5 x 10 x 0.2
    assert.equal(at.dryL, 1); // 20 x 0.05
    assert.equal(at.leftL, 0);
    assert.equal(at.staysWet, false);
    assert.equal(at.widestDryCrack, true);
    assert.equal(above.reachL, 2);
    assert.equal(above.leftL, 1);
    assert.equal(above.staysWet, true);
    // one rainy day either side of 10 at 0.1 mm
    assert.equal(simModel({ crackMm: 0.1, rainyDays: 9 }, "paper").staysWet, false); // 0.9 against 1.05
    assert.equal(simModel({ crackMm: 0.1, rainyDays: 11 }, "paper").staysWet, true); // 1.1 against 0.95
    assert.equal(simModel({ crackMm: 0.1, rainyDays: 11 }, "paper").leftL, 0.15);
  });

  it("the gap wall dries from every crack on the slider with 10 rainy days, as its Try it text says", () => {
    for (let t = 0; t <= 10; t++) assert.equal(simModel({ crackMm: t / 10, rainyDays: 10 }, "gap").staysWet, false);
    const s = simModel({ crackMm: 1, rainyDays: 10 }, "gap");
    assert.equal(s.reachL, 1.5); // 10 x 0.5 x 10 x 0.03
    assert.equal(s.dryL, 5);
  });

  it("no variant opens with the challenge met", () => {
    for (const v of Object.keys(VARIANTS)) assert.equal(simModel({}, v).widestDryCrack, false);
  });

  it("the scene values switch off with no crack or no rain", () => {
    assert.equal(simModel({ crackMm: 0 }, "paper").seepNorm, 0);
    assert.equal(simModel({ rainyDays: 0 }, "paper").seepNorm, 0);
    assert.equal(simModel({ rainyDays: 0 }, "paper").rainNorm, 0);
    assert.equal(simModel({}, "paper").wetNorm, 0.5); // 2000 / 4000
    assert.equal(simModel({}, "gap").wetNorm, 0);
  });

  it("clamps and snaps bad input", () => {
    const s = simModel({ crackMm: Number.NaN, rainyDays: 999 }, "nope");
    assert.equal(s.variant, "paper");
    assert.equal(s.crackMm, 0);
    assert.equal(s.rainyDays, 20);
    assert.equal(simModel({ crackMm: 5, rainyDays: -3 }, "gap").crackMm, 1);
    assert.equal(simModel({ crackMm: 5, rainyDays: -3 }, "gap").rainyDays, 0);
    assert.equal(simModel({ crackMm: 0.34 }, "paper").crackMm, 0.3);
    assert.equal(simModel({ rainyDays: "abc" }, "paper").rainyDays, 0);
    assert.equal(simModel({ rainyDays: 7.6 }, "paper").rainyDays, 8);
  });
});
