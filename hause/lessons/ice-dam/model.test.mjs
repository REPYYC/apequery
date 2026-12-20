import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { BASE_VARIANT, LEAK_LPS, SPEC, VARIANTS, simModel } from "./model.mjs";

// the same rule as the challenge in build.mjs
const challenge = (sim) => sim.variant === "leaky" && sim.outdoorC === -10 && sim.leastRsiOk === true;

// an independent hand calculation, written out without the model's helpers
function byHand(rsi, outdoorC, leak) {
  const a = 100 / rsi + 1.21 * leak;
  const b = 115 / 1.63 + 1.21 * 30;
  const attic = (21 * a + outdoorC * b) / (a + b);
  const shingle = outdoorC + ((attic - outdoorC) * 1.36) / 1.63;
  const sheathing = attic - ((attic - outdoorC) * 0.12) / 1.63;
  return { attic, shingle, sheathing, heat: (21 - attic) * a, share: (1.21 * leak) / a };
}
const r1 = (x) => Math.round(x * 10) / 10;
const RSI_GRID = [];
for (let r = SPEC.rsiMin; r <= SPEC.rsiMax + 1e-9; r += SPEC.rsiStep) RSI_GRID.push(Math.round(r * 10) / 10);

describe("ice-dam simulation model", () => {
  it("exports two ceilings that open on the same day and differ only in their leaks", () => {
    assert.deepEqual(Object.keys(VARIANTS), ["leaky", "sealed"]);
    assert.equal(BASE_VARIANT, "leaky");
    for (const v of Object.values(VARIANTS)) {
      assert.equal(v.rsi, 3.5);
      assert.equal(v.outdoorC, -10);
    }
    assert.equal(LEAK_LPS.leaky, 40);
    assert.equal(LEAK_LPS.sealed, 5);
    // the roof's resistance is the sum of its four layers
    assert.ok(Math.abs(SPEC.rInsideFilm + SPEC.rDeck + SPEC.rSnow + SPEC.rOutsideFilm - SPEC.rRoof) < 1e-9);
    // 200 mm of snow at 0.15 W/(m K)
    assert.equal(Math.round((0.2 / 0.15) * 100) / 100, SPEC.rSnow);
  });

  it("is deterministic and finite over the whole slider grid", () => {
    assert.deepEqual(simModel({}, "leaky"), simModel({}, "leaky"));
    for (const variant of Object.keys(VARIANTS)) {
      for (let o = SPEC.outdoorMinC; o <= SPEC.outdoorMaxC; o++) {
        for (const rsi of RSI_GRID) {
          const s = simModel({ rsi, outdoorC: o }, variant);
          for (const [k, v] of Object.entries(s)) if (typeof v === "number") assert.ok(Number.isFinite(v), `${variant} ${o} ${rsi} ${k}`);
          for (const k of ["insulationNorm", "leakNorm", "heatNorm", "meltNorm"]) assert.ok(s[k] >= 0 && s[k] <= 1, k);
          // the attic sits between outdoors and the rooms, and the shingles between outdoors and the attic
          assert.ok(s.atticC > o && s.atticC < 21);
          assert.ok(s.shingleC >= o && s.shingleC <= s.atticC);
          assert.equal(s.melting, s.shingleC > 0);
          assert.equal(s.iceDam, s.melting);
          assert.equal(s.meltNorm > 0, s.melting);
          if (variant === "sealed") assert.equal(s.frost, false);
          assert.ok(!(Object.is(s.shingleC, -0) || Object.is(s.atticC, -0)), "no negative zero in a readout");
          const h = byHand(rsi, o, LEAK_LPS[variant]);
          assert.equal(s.atticC, r1(h.attic) + 0);
          assert.equal(s.shingleC, r1(h.shingle) + 0);
          assert.equal(s.heatW, Math.round(h.heat / 10) * 10);
        }
      }
    }
  });

  it("matches a hand calculation at the leaky ceiling preset", () => {
    const s = simModel({}, "leaky");
    // a = 100 / 3.5 + 1.21 x 40 = 76.971; b = 106.852; Ta = (1616.40 - 1068.52) / 183.823 = 2.980 C
    assert.equal(s.rsi, 3.5);
    assert.equal(s.outdoorC, -10);
    assert.equal(s.leakLps, 40);
    assert.equal(s.atticC, 3.0);
    // Ti = -10 + 12.980 x 0.8344 = 0.830 C
    assert.equal(s.shingleC, 0.8);
    assert.equal(s.melting, true);
    assert.equal(s.iceDam, true);
    // heat 18.020 x 76.971 = 1387.0 W -> 1390; leaks 48.4 / 76.971 = 62.9 % -> 63
    assert.equal(s.heatW, 1390);
    assert.equal(s.leakSharePct, 63);
    assert.equal(s.leakW, 870);
    assert.equal(s.conductW, 510);
    // sheathing underside 2.980 - 12.980 x 0.07362 = 2.024 C: no frost
    assert.equal(s.sheathingC, 2.0);
    assert.equal(s.frost, false);
    assert.equal(s.eaveC, -10);
    assert.equal(s.insulationMm, 140);
  });

  it("matches a hand calculation at the sealed ceiling preset", () => {
    const s = simModel({}, "sealed");
    // a = 28.571 + 6.05 = 34.621; Ta = (727.05 - 1068.52) / 141.473 = -2.414 C
    assert.equal(s.leakLps, 5);
    assert.equal(s.atticC, -2.4);
    // Ti = -10 + 7.586 x 0.8344 = -3.670 C
    assert.equal(s.shingleC, -3.7);
    assert.equal(s.melting, false);
    assert.equal(s.iceDam, false);
    // heat 23.414 x 34.621 = 810.6 W -> 810; leaks 6.05 / 34.621 = 17.47 % -> 17
    assert.equal(s.heatW, 810);
    assert.equal(s.leakSharePct, 17);
    // sealing makes the attic colder, so more heat goes through the insulation itself: 669 W against 515 W
    assert.equal(s.conductW, 670);
    assert.ok(s.conductW > simModel({}, "leaky").conductW);
    assert.equal(s.frost, false);
  });

  it("more insulation means a cooler attic, cooler shingles and less heat lost, in both ceilings", () => {
    for (const variant of Object.keys(VARIANTS)) {
      for (const o of [-30, -20, -10, -5, -1]) {
        let prev = null;
        for (const rsi of RSI_GRID) {
          const s = simModel({ rsi, outdoorC: o }, variant);
          const h = byHand(rsi, o, LEAK_LPS[variant]);
          if (prev) {
            assert.ok(h.attic < prev.attic, `${variant} ${o} ${rsi} attic`);
            assert.ok(h.shingle < prev.shingle, `${variant} ${o} ${rsi} shingle`);
            assert.ok(h.heat < prev.heat, `${variant} ${o} ${rsi} heat`);
            assert.ok(s.atticC <= prev.s.atticC && s.shingleC <= prev.s.shingleC && s.heatW <= prev.s.heatW);
          }
          prev = { ...h, s };
        }
      }
    }
  });

  it("a warmer day means a warmer attic and warmer shingles, and less heat lost", () => {
    for (const variant of Object.keys(VARIANTS)) {
      for (const rsi of [1, 3.5, 7, 10.5]) {
        let prev = null;
        for (let o = SPEC.outdoorMinC; o <= SPEC.outdoorMaxC; o++) {
          const s = simModel({ rsi, outdoorC: o }, variant);
          if (prev) {
            assert.ok(s.atticC >= prev.atticC && s.shingleC >= prev.shingleC && s.heatW <= prev.heatW, `${variant} ${rsi} ${o}`);
          }
          prev = s;
        }
      }
    }
  });

  it("sealing the leaks always means a colder attic and less heat lost", () => {
    for (const rsi of RSI_GRID) {
      for (let o = SPEC.outdoorMinC; o <= SPEC.outdoorMaxC; o++) {
        const leaky = simModel({ rsi, outdoorC: o }, "leaky");
        const sealed = simModel({ rsi, outdoorC: o }, "sealed");
        assert.ok(sealed.atticC < leaky.atticC);
        assert.ok(sealed.shingleC <= leaky.shingleC);
        assert.ok(sealed.heatW < leaky.heatW);
        assert.ok(sealed.leakSharePct < leaky.leakSharePct);
      }
    }
  });

  it("frost shows on the nail tips with the leaky ceiling from -14 C at RSI 3.5", () => {
    // Ts = Ta - (Ta - Tout) x 0.07362: 0.189 C at -13 C, -0.424 C at -14 C
    assert.equal(simModel({ outdoorC: -13 }, "leaky").frost, false);
    assert.equal(simModel({ outdoorC: -14 }, "leaky").frost, true);
    assert.equal(simModel({ outdoorC: -30 }, "sealed").frost, false);
    // frost and melting from below never show together at the preset insulation
    for (let o = SPEC.outdoorMinC; o <= SPEC.outdoorMaxC; o++) {
      const s = simModel({ outdoorC: o }, "leaky");
      assert.ok(!(s.frost && s.melting));
    }
  });

  it("the leaky ceiling melts snow from -11 C and up at the preset insulation", () => {
    // Ti = 7.337 + 0.65062 x Tout: 0.180 C at -11 C, -0.471 C at -12 C
    assert.equal(simModel({ outdoorC: -11 }, "leaky").melting, true);
    assert.equal(simModel({ outdoorC: -12 }, "leaky").melting, false);
    // at -5 C even the most insulation leaves the leaky attic melting the snow, but not the sealed one
    assert.equal(simModel({ rsi: 10.5, outdoorC: -5 }, "leaky").melting, true);
    assert.equal(simModel({ rsi: 10.5, outdoorC: -5 }, "sealed").melting, false);
  });

  it("the challenge accepts exactly RSI 5.5 with the leaky ceiling at -10 C", () => {
    const at = (rsi, outdoorC = -10, v = "leaky") => simModel({ rsi, outdoorC }, v);
    // RSI 5.0: Ti = 0.095 C, shown 0.1, melts. RSI 5.5: Ti = -0.070 C, shown -0.1, frozen.
    assert.equal(at(5).shingleC, 0.1);
    assert.equal(at(5).melting, true);
    assert.equal(at(5.5).shingleC, -0.1);
    assert.equal(at(5.5).melting, false);
    assert.equal(at(5.5).atticC, 1.9);
    assert.equal(at(5.5).heatW, 1270);
    assert.equal(challenge(at(5)), false);
    assert.equal(challenge(at(5.5)), true);
    assert.equal(challenge(at(6)), false); // frozen, but not the least
    assert.equal(at(6).melting, false);
    // no other insulation passes at -10 C with the leaky ceiling
    for (const rsi of RSI_GRID) assert.equal(challenge(at(rsi)), rsi === 5.5, `rsi ${rsi}`);
    // the presets do not open with the challenge met
    assert.equal(challenge(simModel({}, "leaky")), false);
    assert.equal(challenge(simModel({}, "sealed")), false);
    // the right answer on another day does not count
    assert.equal(at(5.5, -11).leastRsiOk, false);
    assert.equal(challenge(at(6, -11)), false);
    // the sealed ceiling needs far less: RSI 1.5 melts (0.474 C), RSI 2.0 does not (-1.101 C)
    assert.equal(at(1.5, -10, "sealed").shingleC, 0.5);
    assert.equal(at(1.5, -10, "sealed").melting, true);
    assert.equal(at(2, -10, "sealed").shingleC, -1.1);
    assert.equal(at(2, -10, "sealed").leastRsiOk, true);
    assert.equal(challenge(at(2, -10, "sealed")), false);
  });

  it("the least-insulation flag means one step less would melt the snow", () => {
    for (const variant of Object.keys(VARIANTS)) {
      for (let o = SPEC.outdoorMinC; o <= SPEC.outdoorMaxC; o++) {
        for (const rsi of RSI_GRID) {
          const s = simModel({ rsi, outdoorC: o }, variant);
          const below = rsi > SPEC.rsiMin ? simModel({ rsi: rsi - 0.5, outdoorC: o }, variant) : null;
          assert.equal(s.leastRsiOk, !s.melting && (below === null || below.melting), `${variant} ${o} ${rsi}`);
        }
      }
    }
  });

  it("clamps and snaps bad input", () => {
    const s = simModel({ rsi: Number.NaN, outdoorC: 9999 }, "nope");
    assert.equal(s.variant, "leaky");
    assert.equal(s.rsi, SPEC.rsiMin);
    assert.equal(s.outdoorC, SPEC.outdoorMaxC);
    assert.equal(simModel({ rsi: 99, outdoorC: -99 }, "sealed").rsi, 10.5);
    assert.equal(simModel({ rsi: 99, outdoorC: -99 }, "sealed").outdoorC, -30);
    assert.equal(simModel({ rsi: 5.3 }, "leaky").rsi, 5.5);
    assert.equal(simModel({ outdoorC: -10.4 }, "leaky").outdoorC, -10);
    assert.equal(simModel({ rsi: "4" }, "leaky").rsi, 4);
  });
});
