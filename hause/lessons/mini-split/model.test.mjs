import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { SPEC, VARIANTS, simModel } from "./model.mjs";

// the challenge predicate, copied from build.mjs
const challenge = (sim) => sim.atSteadyEdge === true;

const OUTDOORS = [];
for (let t = SPEC.outdoorMinC; t <= SPEC.outdoorMaxC; t += 1) OUTDOORS.push(t);
const UAS = [];
for (let u = SPEC.uaMin; u <= SPEC.uaMax; u += SPEC.uaStep) UAS.push(u);

describe("mini-split simulation model", () => {
  it("is deterministic and finite over the whole slider grid", () => {
    assert.deepEqual(simModel({}, "heat"), simModel({}, "heat"));
    for (const variant of Object.keys(VARIANTS)) {
      for (const outdoorC of OUTDOORS) {
        for (const uaWK of UAS) {
          const s = simModel({ outdoorC, uaWK }, variant);
          for (const [k, v] of Object.entries(s)) if (typeof v === "number") assert.ok(Number.isFinite(v), `${k} at ${variant} ${outdoorC} ${uaWK}`);
          for (const k of ["speedNorm", "onShare"]) assert.ok(s[k] >= 0 && s[k] <= 1, k);
          assert.equal(s.running, s.mode !== "off");
          if (s.running) {
            assert.ok(s.cop > 1, "a running head always moves more heat than the electricity it uses");
            assert.ok(s.liftK >= 21, "the lift between the coils is never small while running");
            assert.ok(s.heatKW <= s.mostKW + 1e-9, "never more than full output");
            if (s.mode === "steady" || s.mode === "cycling") assert.equal(s.heatKW, s.needKW, "matches the zone on average");
          } else {
            assert.equal(s.heatKW, 0);
            assert.equal(s.elecKW, 0);
            assert.equal(s.cop, 0);
          }
          if (s.heating) {
            assert.ok(s.outdoorRefC < s.outdoorC, "heating: the outdoor coil is colder than the outdoor air");
            assert.ok(s.indoorRefC > SPEC.heatSetC, "heating: the indoor coil is hotter than the room");
            assert.equal(s.condensateLph, 0);
          } else {
            assert.ok(s.outdoorRefC > s.outdoorC, "cooling: the outdoor coil is hotter than the outdoor air");
            assert.ok(s.indoorRefC < SPEC.coolSetC, "cooling: the indoor coil is colder than the room");
            assert.equal(s.short, false, "cooling never runs out of capacity on this slider range");
            assert.equal(s.frost, false);
          }
        }
      }
    }
  });

  it("matches a hand calculation at the heating preset", () => {
    // need 120 x (21 + 12) = 3,960 W; full output 5.0 kW at -12 C, so it runs steadily at 3.96 kW
    // COP 0.45 x 318.15 / (51 + 12) = 143.1675 / 63 = 2.2725 -> 2.27
    // electricity 3.96 / 2.2725 = 1.7426 -> 1.74; from outdoor air 3.96 - 1.7426 = 2.2174 -> 2.22
    // speed 3.96 / 5.0 = 79 %; outdoor coil -12 - 6 = -18 C, below 0 so it frosts
    const s = simModel({}, "heat");
    assert.equal(s.outdoorC, -12);
    assert.equal(s.uaWK, 120);
    assert.equal(s.needKW, 3.96);
    assert.equal(s.mostKW, 5);
    assert.equal(s.mode, "steady");
    assert.equal(s.heatKW, 3.96);
    assert.equal(s.cop, 2.27);
    assert.equal(s.elecKW, 1.74);
    assert.equal(s.outdoorAirKW, 2.22);
    assert.equal(s.speedPct, 79);
    assert.equal(s.outdoorRefC, -18);
    assert.equal(s.indoorRefC, 45);
    assert.equal(s.frost, true);
    assert.equal(challenge(s), false, "the heating preset does not open with the challenge met");
  });

  it("matches a hand calculation at the cooling preset", () => {
    // need 120 x (30 - 24) + 600 = 1,320 W; COP 0.45 x 279.15 / (30 + 6) = 125.6175 / 36 = 3.4894 -> 3.49
    // electricity 1.32 / 3.4894 = 0.3783 -> 0.38; to outdoor air 1.32 + 0.3783 = 1.6983 -> 1.7
    // condensate 0.25 x 1.32 / 0.68 = 0.485 -> 0.5 L/h; speed 1.32 / 5.0 = 26 %; outdoor coil 30 + 12 = 42 C
    const s = simModel({}, "cool");
    assert.equal(s.outdoorC, 30);
    assert.equal(s.needKW, 1.32);
    assert.equal(s.mode, "steady");
    assert.equal(s.heatKW, 1.32);
    assert.equal(s.cop, 3.49);
    assert.equal(s.elecKW, 0.38);
    assert.equal(s.outdoorAirKW, 1.7);
    assert.equal(s.condensateLph, 0.5);
    assert.equal(s.speedPct, 26);
    assert.equal(s.outdoorRefC, 42);
    assert.equal(s.indoorRefC, 6);
    assert.equal(challenge(s), false, "the cooling preset does not open with the challenge met");
  });

  it("checks the COP anchor points named in the comments", () => {
    // 0.45 x 318.15 / 61 = 2.347 at -10 C; 0.45 x 318.15 / 46 = 3.112 at +5 C
    assert.equal(simModel({ outdoorC: -10 }, "heat").cop, 2.35);
    assert.equal(simModel({ outdoorC: 5 }, "heat").cop, 3.11);
  });

  it("follows the cold-climate output curve and falls short at -18 C for UA 120", () => {
    assert.equal(simModel({ outdoorC: -15, uaWK: 200 }, "heat").mostKW, 5);
    assert.equal(simModel({ outdoorC: -25, uaWK: 200 }, "heat").mostKW, 3.5);
    assert.equal(simModel({ outdoorC: -30, uaWK: 200 }, "heat").mostKW, 2.75);
    // -17 C: need 120 x 38 = 4.56 kW, most 5.0 - 0.15 x 2 = 4.70 -> steady
    // -18 C: need 120 x 39 = 4.68 kW, most 5.0 - 0.15 x 3 = 4.55 -> short by 0.13
    const a = simModel({ outdoorC: -17 }, "heat"), b = simModel({ outdoorC: -18 }, "heat");
    assert.equal(a.mode, "steady");
    assert.equal(b.mode, "short");
    assert.equal(b.heatKW, 4.55);
    assert.equal(b.shortKW, 0.13);
    assert.equal(b.speedPct, 100);
  });

  it("cycles below 1.0 kW and reports the time it is on", () => {
    // 20 C heating: 120 x 1 = 120 W, on 12 % of the time at 1.0 kW, which is 20 % of full output
    const s = simModel({ outdoorC: 20 }, "heat");
    assert.equal(s.mode, "cycling");
    assert.equal(s.heatKW, 0.12);
    assert.equal(s.onPct, 12);
    assert.equal(s.speedPct, 20);
    assert.equal(simModel({ outdoorC: 21 }, "heat").mode, "off");
    assert.equal(simModel({ outdoorC: 19 }, "cool").mode, "off"); // 120 x -5 + 600 = 0
    assert.equal(simModel({ outdoorC: 20 }, "cool").mode, "cycling"); // 120 W
  });

  it("heating: colder days need more heat, cost more electricity and give a lower COP", () => {
    let prev = null;
    for (let t = -17; t <= 12; t += 1) {
      const s = simModel({ outdoorC: t }, "heat");
      assert.equal(s.mode, "steady");
      if (prev) {
        assert.ok(s.needKW < prev.needKW, "warmer day, less need");
        assert.ok(s.cop > prev.cop, "warmer day, higher COP");
        assert.ok(s.elecKW <= prev.elecKW, "warmer day, no more electricity");
      }
      prev = s;
    }
  });

  it("cooling: hotter days need more cooling and give a lower COP", () => {
    let prev = null;
    for (let t = 28; t <= 40; t += 1) {
      const s = simModel({ outdoorC: t }, "cool");
      if (prev) {
        assert.ok(s.needKW > prev.needKW);
        assert.ok(s.cop < prev.cop);
        assert.ok(s.elecKW >= prev.elecKW);
        assert.ok(s.condensateLph >= prev.condensateLph);
      }
      prev = s;
    }
  });

  it("a leakier zone needs more and moves its mild-day edge", () => {
    let prev = null;
    for (const uaWK of UAS) {
      const s = simModel({ outdoorC: 0, uaWK }, "heat");
      if (prev) assert.ok(s.needKW > prev.needKW);
      prev = s;
    }
    // warmest steady heating day: UA x (21 - t) >= 1000  ->  UA 60: 4 C, UA 200: 16 C
    const edge = (variant, uaWK) => OUTDOORS.filter((outdoorC) => challenge(simModel({ outdoorC, uaWK }, variant)));
    assert.deepEqual(edge("heat", 60), [4]);
    assert.deepEqual(edge("heat", 120), [12]);
    assert.deepEqual(edge("heat", 200), [16]);
    // coolest steady cooling day: UA x (t - 24) + 600 >= 1000  ->  UA 60: 31 C, UA 200: 26 C
    assert.deepEqual(edge("cool", 60), [31]);
    assert.deepEqual(edge("cool", 120), [28]);
    assert.deepEqual(edge("cool", 200), [26]);
  });

  it("the challenge is met at its exact threshold and not one slider step either side", () => {
    // heating at UA 120: 12 C needs 1.08 kW (steady) and 13 C needs 0.96 kW (cycling)
    assert.equal(challenge(simModel({ outdoorC: 11 }, "heat")), false);
    assert.equal(challenge(simModel({ outdoorC: 12 }, "heat")), true);
    assert.equal(challenge(simModel({ outdoorC: 13 }, "heat")), false);
    assert.equal(simModel({ outdoorC: 12 }, "heat").needKW, 1.08);
    assert.equal(simModel({ outdoorC: 13 }, "heat").needKW, 0.96);
    // cooling at UA 120: 28 C needs 1.08 kW (steady) and 27 C needs 0.96 kW (cycling)
    assert.equal(challenge(simModel({ outdoorC: 27 }, "cool")), false);
    assert.equal(challenge(simModel({ outdoorC: 28 }, "cool")), true);
    assert.equal(challenge(simModel({ outdoorC: 29 }, "cool")), false);
    // one Zone step either side at 12 C heating: UA 110 gives 990 W (cycling); UA 130 gives 1,170 W, and 13 C
    // then needs 1,040 W, still steady, so 12 C is no longer the edge
    assert.equal(challenge(simModel({ outdoorC: 12, uaWK: 110 }, "heat")), false);
    assert.equal(challenge(simModel({ outdoorC: 12, uaWK: 130 }, "heat")), false);
  });

  it("clamps bad input", () => {
    const s = simModel({ outdoorC: Number.NaN, uaWK: 9999 }, "nope");
    assert.equal(s.variant, "heat");
    assert.equal(s.outdoorC, SPEC.outdoorMinC);
    assert.equal(s.uaWK, SPEC.uaMax);
    const t = simModel({ outdoorC: 99.6, uaWK: 64 }, "cool");
    assert.equal(t.outdoorC, SPEC.outdoorMaxC);
    assert.equal(t.uaWK, 60);
    const u = simModel({ outdoorC: "abc", uaWK: -5 }, "cool");
    assert.equal(u.outdoorC, SPEC.outdoorMinC);
    assert.equal(u.uaWK, SPEC.uaMin);
  });
});
