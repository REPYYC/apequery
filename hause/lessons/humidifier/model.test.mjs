import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { describe, it } from "node:test";
import { BASE_VARIANT, SPEC, VARIANTS, dewPointC, humidityRatio, satVapourKPa, simModel } from "./model.mjs";

// the glass is wet (water or frost)
const wetGlass = (sim) => sim.windowWet === true;
// the challenge check, read from build.mjs so the test runs exactly what the page runs:
// the glass is wet while the setting is still the variant's preset (the prompt says to keep it)
const CHECK_SRC = /checkSrc:\s*"([^"]+)"/.exec(readFileSync(new URL("./build.mjs", import.meta.url), "utf8"))[1];
const challenge = new Function("return (" + CHECK_SRC + ")")();
const near = (a, b, tol) => assert.ok(Math.abs(a - b) <= tol, `${a} is not within ${tol} of ${b}`);

describe("humidifier simulation model", () => {
  it("is deterministic and finite across the whole slider range", () => {
    assert.deepEqual(simModel({}, "mild"), simModel({}, "mild"));
    for (const name of Object.keys(VARIANTS)) {
      for (let out = SPEC.outdoorMinC; out <= SPEC.outdoorMaxC; out++) {
        for (let set = SPEC.setMinPct; set <= SPEC.setMaxPct; set++) {
          const s = simModel({ outdoorC: out, setRhPct: set }, name);
          for (const [k, v] of Object.entries(s)) if (typeof v === "number") assert.ok(Number.isFinite(v), k);
          assert.ok(s.fogNorm >= 0 && s.fogNorm <= 1);
          assert.ok(s.addLpd >= 0);
          assert.ok(s.runHoursPerDay < 24, "the valve cannot be open more than 24 hours a day");
        }
      }
    }
  });

  it("the Magnus formula gives the textbook saturation pressures", () => {
    // es(21) = 0.61094 x exp(17.625 x 21 / 264.04) = 0.61094 x exp(1.40177) = 0.61094 x 4.0624 = 2.4819 kPa
    near(satVapourKPa(21), 2.4819, 0.0005);
    // es(0) = 0.61094 kPa; es(-5) = 0.61094 x exp(-88.125 / 238.04) = 0.61094 x 0.69059 = 0.4219 kPa
    near(satVapourKPa(0), 0.61094, 1e-9);
    near(satVapourKPa(-5), 0.4219, 0.0005);
    // es(-25) = 0.61094 x exp(-440.625 / 218.04) = 0.61094 x 0.13254 = 0.0810 kPa
    near(satVapourKPa(-25), 0.081, 0.0005);
    // the dew point of saturated air is its own temperature
    near(dewPointC(satVapourKPa(8)), 8, 1e-9);
    near(dewPointC(satVapourKPa(-2)), -2, 1e-9);
  });

  it("matches a hand calculation at the mild winter day preset", () => {
    // outdoor -5 C, 70 %: pv = 0.7 x 0.42191 = 0.29534 kPa; W = 0.622 x 0.29534 / 101.0297 = 0.0018183
    // indoor 21 C, 35 %: pv = 0.35 x 2.48189 = 0.86866 kPa; W = 0.622 x 0.86866 / 100.4563 = 0.0053785
    // dew point: ln(0.86866 / 0.61094) = 0.35195; 243.04 x 0.35195 / (17.625 - 0.35195) = 4.95 C
    // glass: 21 - 0.5 x 26 = 8.0 C, warmer than the dew point, so dry
    // ventilation loss: 4,320 x (0.0053785 - 0.0018183) = 15.38 L/day; humidifier 15.38 - 6 = 9.38 L/day
    // with the humidifier off: W = 0.0018183 + 6 / 4,320 = 0.0032072; pv = 0.0032072 x 101.325 / 0.6252072
    //   = 0.51978 kPa; 0.51978 / 2.48189 = 20.9 %
    // outdoor air alone, warmed to 21 C: 0.29534 / 2.48189 = 11.9 %
    const s = simModel({}, "mild");
    assert.equal(s.outdoorC, -5);
    assert.equal(s.setRhPct, 35);
    assert.equal(s.outdoorGPerKg, 1.82);
    assert.equal(s.indoorGPerKg, 5.38);
    assert.equal(s.outdoorAirWarmedRhPct, 11.9);
    assert.equal(s.naturalRhPct, 20.9);
    assert.equal(s.indoorRhPct, 35);
    assert.equal(s.dewPointC, 5);
    assert.equal(s.glassTempC, 8);
    assert.equal(s.windowWet, false);
    assert.equal(s.ventLossLpd, 15.4);
    assert.equal(s.addLpd, 9.4);
    assert.equal(s.humidifierOn, true);
    // 9.4 L/day at 2 L/h is 4.7 hours with the valve open; 4.7 x 8 L/h = 37.6 L/day to the drain
    assert.equal(s.runHoursPerDay, 4.7);
    assert.equal(s.drainLpd, 37.6);
    assert.equal(s.status, "Humidifying");
  });

  it("matches a hand calculation at the cold snap preset", () => {
    // outdoor -25 C, 70 %: pv = 0.7 x 0.080976 = 0.056683 kPa; W = 0.622 x 0.056683 / 101.2683 = 0.00034815
    // indoor 21 C, 20 %: pv = 0.2 x 2.48189 = 0.49638 kPa; W = 0.622 x 0.49638 / 100.8286 = 0.0030621
    // dew point: ln(0.49638 / 0.61094) = -0.20767; 243.04 x -0.20767 / (17.625 + 0.20767) = -2.83 C
    // glass: 21 - 0.5 x 46 = -2.0 C, warmer than the dew point, so dry
    // ventilation loss: 4,320 x (0.0030621 - 0.00034815) = 11.72 L/day; humidifier 11.72 - 6 = 5.72 L/day
    // with the humidifier off: W = 0.00034815 + 0.0013889 = 0.0017370; pv = 0.28218 kPa; 11.4 %
    // outdoor air alone, warmed to 21 C: 0.056683 / 2.48189 = 2.3 %
    const s = simModel({}, "cold");
    assert.equal(s.outdoorC, -25);
    assert.equal(s.setRhPct, 20);
    assert.equal(s.outdoorGPerKg, 0.35);
    assert.equal(s.indoorGPerKg, 3.06);
    assert.equal(s.outdoorAirWarmedRhPct, 2.3);
    assert.equal(s.naturalRhPct, 11.4);
    assert.equal(s.dewPointC, -2.8);
    assert.equal(s.glassTempC, -2);
    assert.equal(s.windowWet, false);
    assert.equal(s.ventLossLpd, 11.7);
    assert.equal(s.addLpd, 5.7);
    assert.equal(s.runHoursPerDay, 2.9);
  });

  it("the rates while the valve is open agree with each other", () => {
    const s = simModel({}, "mild");
    // what goes onto the pad either evaporates or drains
    assert.equal(s.feedLph, 10);
    assert.equal(s.evapLph + s.drainLph, s.feedLph);
    // bypass air: 0.070 m3/s x 1.2 kg/m3 = 0.084 kg/s
    // evaporation: (2 / 3,600) kg/s x 2,450 kJ/kg = 1.361 kW; 1.361 / (0.084 x 1.006) = 16.1 K
    assert.equal(s.padCoolingC, 16.1);
    assert.equal(s.padAirOutC, 31.9);
    const massKgS = (SPEC.bypassLs / 1000) * SPEC.airDensity;
    near(massKgS, 0.084, 1e-12);
    const pickup = SPEC.evapLph / (massKgS * 3600); // kg of water per kg of air
    near(pickup, 0.0066, 0.0001);

    // Is that physically possible? Evaporating water into air at constant enthalpy can go no further than
    // saturation. Find that end point for the driest and the dampest indoor air the sliders allow.
    const enthalpy = (t, w) => SPEC.airCp * t + w * (2501 + 1.86 * t); // kJ per kg of dry air
    for (const rh of [SPEC.setMinPct, 35, SPEC.setMaxPct]) {
      const wIn = humidityRatio((rh / 100) * satVapourKPa(SPEC.indoorC));
      const hIn = enthalpy(SPEC.supplyAirC, wIn);
      let lo = 0, hi = SPEC.supplyAirC;
      for (let i = 0; i < 60; i++) {
        const mid = (lo + hi) / 2;
        if (enthalpy(mid, humidityRatio(satVapourKPa(mid))) < hIn) lo = mid; else hi = mid;
      }
      const wSat = humidityRatio(satVapourKPa(lo));
      const share = pickup / (wSat - wIn);
      assert.ok(lo > 17 && lo < 24, `saturation end point ${lo}`);
      assert.ok(share > 0.5 && share < 0.7, `the pad is asked for ${share} of the most possible`);
      // and the model's leaving temperature sits the same share of the way down, within 1 K
      near(SPEC.supplyAirC - share * (SPEC.supplyAirC - lo), s.padAirOutC, 1);
    }
  });

  it("a higher setting never lowers the dew point or the water added", () => {
    for (const out of [-35, -25, -15, -5, 5]) {
      let prev = simModel({ outdoorC: out, setRhPct: SPEC.setMinPct }, "mild");
      for (let set = SPEC.setMinPct + 1; set <= SPEC.setMaxPct; set++) {
        const s = simModel({ outdoorC: out, setRhPct: set }, "mild");
        assert.ok(s.dewPointC >= prev.dewPointC, `dew point at ${out} C, ${set} %`);
        assert.ok(s.addLpd >= prev.addLpd, `water at ${out} C, ${set} %`);
        assert.ok(s.indoorRhPct >= prev.indoorRhPct);
        assert.equal(s.glassTempC, prev.glassTempC); // the setting does not change the glass temperature
        if (prev.windowWet) assert.equal(s.windowWet, true); // once wet, a higher setting stays wet
        prev = s;
      }
    }
  });

  it("colder outdoors never warms the glass, and never needs less water for the same setting", () => {
    for (const set of [10, 20, 35, 50]) {
      let prev = simModel({ outdoorC: SPEC.outdoorMaxC, setRhPct: set }, "mild");
      for (let out = SPEC.outdoorMaxC - 1; out >= SPEC.outdoorMinC; out--) {
        const s = simModel({ outdoorC: out, setRhPct: set }, "mild");
        assert.ok(s.glassTempC < prev.glassTempC, `glass at ${out} C`);
        assert.ok(s.addLpd >= prev.addLpd, `water at ${out} C, ${set} %`);
        assert.ok(s.naturalRhPct <= prev.naturalRhPct);
        if (prev.windowWet) assert.equal(s.windowWet, true);
        prev = s;
      }
    }
  });

  it("the colder it is outside, the lower the first setting that wets the glass", () => {
    const firstWet = (out) => {
      for (let set = SPEC.setMinPct; set <= SPEC.setMaxPct; set++) if (simModel({ outdoorC: out, setRhPct: set }, "mild").windowWet) return set;
      return Infinity;
    };
    let prev = firstWet(SPEC.outdoorMinC);
    for (let out = SPEC.outdoorMinC + 1; out <= SPEC.outdoorMaxC; out++) {
      const f = firstWet(out);
      assert.ok(f >= prev, `first wet setting at ${out} C`);
      prev = f;
    }
    assert.equal(firstWet(-35), 15);
    assert.equal(firstWet(-25), 22);
    assert.equal(firstWet(-5), 44);
    assert.equal(firstWet(0), Infinity); // at 0 C and above the glass stays dry up to the top setting
  });

  it("the window threshold on the cold snap is 22 %, one slider step above 21 %", () => {
    // glass on a -25 C day: 21 - 0.5 x 46 = -2.0 C
    // 21 %: pv = 0.52120 kPa; ln(0.52120 / 0.61094) = -0.15889; Td = 243.04 x -0.15889 / 17.78389 = -2.17 C
    //       shown as -2.2 C, colder than the glass, so dry
    // 22 %: pv = 0.54602 kPa; ln(0.54602 / 0.61094) = -0.11237; Td = 243.04 x -0.11237 / 17.73737 = -1.54 C
    //       shown as -1.5 C, warmer than the glass, so wet (as frost, because the glass is below 0 C)
    const dry = simModel({ setRhPct: 21 }, "cold");
    const wet = simModel({ setRhPct: 22 }, "cold");
    assert.equal(dry.glassTempC, -2);
    assert.equal(dry.dewPointC, -2.2);
    assert.equal(wetGlass(dry), false);
    assert.equal(wet.dewPointC, -1.5);
    assert.equal(wetGlass(wet), true);
    // raising the setting wets the glass, but the challenge asks to keep the setting, so it does not pass
    assert.equal(challenge(wet), false);
    assert.equal(wet.windowFrost, true);
    assert.equal(wet.addLpd, 7.1); // 4,320 x (0.0033700 - 0.00034815) - 6 = 7.05
    assert.equal(wet.status, "Humidifying, windows wet");
  });

  it("the window threshold on the mild day is 44 %, one slider step above 43 %", () => {
    // glass on a -5 C day: 21 - 0.5 x 26 = 8.0 C
    // 43 %: pv = 1.06721 kPa; Td = 243.04 x 0.55780 / 17.06720 = 7.94 C, shown as 7.9, so dry
    // 44 %: pv = 1.09203 kPa; Td = 243.04 x 0.58079 / 17.04421 = 8.28 C, shown as 8.3, so wet
    const dry = simModel({ setRhPct: 43 }, "mild");
    const wet = simModel({ setRhPct: 44 }, "mild");
    assert.equal(dry.dewPointC, 7.9);
    assert.equal(wetGlass(dry), false);
    assert.equal(wet.dewPointC, 8.3);
    assert.equal(wetGlass(wet), true);
    assert.equal(challenge(wet), false); // the setting was raised, not kept
    assert.equal(wet.windowFrost, false);
  });

  it("the challenge: holding the mild day setting of 35 %, the glass first gets wet at -12 C, one slider step below -11 C", () => {
    // dew point at 35 %: 5.0 C whatever the outdoor temperature (indoor air held at the setting)
    // -11 C: glass 21 - 0.5 x 32 = 5.0 C, not colder than 5.0, so dry
    // -12 C: glass 21 - 0.5 x 33 = 4.5 C, colder than 5.0, so wet (water, the glass is above 0 C)
    const dry = simModel({ outdoorC: -11 }, "mild");
    const wet = simModel({ outdoorC: -12 }, "mild");
    assert.equal(dry.setRhPct, 35);
    assert.equal(dry.dewPointC, 5);
    assert.equal(dry.glassTempC, 5);
    assert.equal(challenge(dry), false);
    assert.equal(wet.dewPointC, 5);
    assert.equal(wet.glassTempC, 4.5);
    assert.equal(challenge(wet), true);
    assert.equal(wet.windowFrost, false);
    // and lowering the setting to the cold snap's 20 % at -12 C clears it again
    assert.equal(challenge(simModel({ outdoorC: -12, setRhPct: 20 }, "mild")), false);
  });

  it("the challenge: holding the cold snap setting of 20 %, frost first forms at -27 C, one slider step below -26 C", () => {
    // dew point at 20 %: -2.83 C, shown as -2.8 C
    // -26 C: glass 21 - 0.5 x 47 = -2.5 C, warmer than -2.8, so dry
    // -27 C: glass 21 - 0.5 x 48 = -3.0 C, colder than -2.8, so wet, and below 0 C so frost
    const dry = simModel({ outdoorC: -26 }, "cold");
    const wet = simModel({ outdoorC: -27 }, "cold");
    assert.equal(dry.glassTempC, -2.5);
    assert.equal(dry.dewPointC, -2.8);
    assert.equal(challenge(dry), false);
    assert.equal(wet.glassTempC, -3);
    assert.equal(challenge(wet), true);
    assert.equal(wet.windowFrost, true);
  });

  it("no preset opens with the challenge already met", () => {
    for (const name of Object.keys(VARIANTS)) assert.equal(challenge(simModel({}, name)), false, name);
    assert.equal(BASE_VARIANT in VARIANTS, true);
  });

  it("the humidistat does not call when the household's own moisture already meets the setting", () => {
    // 5 C outdoors: W out = 0.0037678; with 6 L/day from the household W = 0.0051567, which is 33.6 % at 21 C
    const off = simModel({ outdoorC: 5, setRhPct: 33 }, "mild");
    assert.equal(off.naturalRhPct, 33.6);
    assert.equal(off.humidifierOn, false);
    assert.equal(off.addLpd, 0);
    assert.equal(off.indoorRhPct, 33.6);
    assert.equal(off.feedLph, 0);
    assert.equal(off.drainLph, 0);
    assert.equal(off.valveNorm, 0);
    assert.equal(off.padAirOutC, SPEC.supplyAirC);
    assert.equal(off.status, "Humidistat satisfied, valve closed");
    const on = simModel({ outdoorC: 5, setRhPct: 34 }, "mild");
    assert.equal(on.humidifierOn, true);
    assert.equal(on.addLpd, 0.3);
    // with the humidifier off the glass never gets wet anywhere in the slider range
    for (let out = SPEC.outdoorMinC; out <= SPEC.outdoorMaxC; out++) {
      const s = simModel({ outdoorC: out, setRhPct: SPEC.setMinPct }, "mild");
      if (!s.humidifierOn) assert.equal(s.windowWet, false, `outdoor ${out}`);
    }
  });

  it("clamps bad input", () => {
    const s = simModel({ outdoorC: Number.NaN, setRhPct: 9999 }, "nope");
    assert.equal(s.variant, BASE_VARIANT);
    assert.equal(s.outdoorC, VARIANTS[BASE_VARIANT].outdoorC);
    assert.equal(s.setRhPct, SPEC.setMaxPct);
    const t = simModel({ outdoorC: -400, setRhPct: "40" }, "cold");
    assert.equal(t.outdoorC, SPEC.outdoorMinC);
    assert.equal(t.setRhPct, VARIANTS.cold.setRhPct);
    assert.equal(simModel(null, "cold").outdoorC, -25);
    assert.equal(simModel({ outdoorC: Infinity }, "cold").outdoorC, -25);
    assert.equal(simModel({ outdoorC: -24.6, setRhPct: 21.4 }, "cold").outdoorC, -25);
    assert.equal(simModel({ outdoorC: -24.6, setRhPct: 21.4 }, "cold").setRhPct, 21);
  });

  it("the glass is wet in exactly the states where it is colder than the dew point", () => {
    for (let out = SPEC.outdoorMinC; out <= SPEC.outdoorMaxC; out++) {
      for (let set = SPEC.setMinPct; set <= SPEC.setMaxPct; set++) {
        const s = simModel({ outdoorC: out, setRhPct: set }, "cold");
        assert.equal(wetGlass(s), s.glassTempC < s.dewPointC, `${out} C, ${set} %`);
      }
    }
  });

  it("the challenge accepts exactly the wet states reached with the variant's own setting kept", () => {
    for (const name of Object.keys(VARIANTS)) {
      for (let out = SPEC.outdoorMinC; out <= SPEC.outdoorMaxC; out++) {
        for (let set = SPEC.setMinPct; set <= SPEC.setMaxPct; set++) {
          const s = simModel({ outdoorC: out, setRhPct: set }, name);
          const want = s.glassTempC < s.dewPointC && set === VARIANTS[name].setRhPct;
          assert.equal(challenge(s, { outdoorC: out, setRhPct: set }, name), want, `${name} ${out} C, ${set} %`);
        }
      }
    }
  });

  it("raising the setting instead of lowering Outdoor does not pass the challenge", () => {
    // mild day, -5 C, setting raised to 50 %: dew point 10.2 C is above the 8.0 C glass, so the glass is wet
    const s = simModel({ outdoorC: -5, setRhPct: 50 }, "mild");
    assert.equal(s.glassTempC, 8);
    assert.equal(s.dewPointC, 10.2);
    assert.equal(wetGlass(s), true);
    assert.equal(challenge(s), false);
    // the same wet glass reached the way the prompt says, by lowering Outdoor with the setting kept, passes
    assert.equal(challenge(simModel({ outdoorC: -12, setRhPct: 35 }, "mild")), true);
    assert.equal(challenge(simModel({ outdoorC: -27, setRhPct: 20 }, "cold")), true);
  });

  it("setAtPreset is true only at each variant's own preset setting", () => {
    for (const name of Object.keys(VARIANTS)) {
      for (let set = SPEC.setMinPct; set <= SPEC.setMaxPct; set++) {
        assert.equal(simModel({ setRhPct: set }, name).setAtPreset, set === VARIANTS[name].setRhPct, `${name} ${set} %`);
      }
      assert.equal(simModel({}, name).setAtPreset, true, name);
    }
    // the slider rounds to whole percent before the comparison: 34.6 % on the mild day counts as 35 %
    assert.equal(simModel({ setRhPct: 34.6 }, "mild").setAtPreset, true);
    assert.equal(simModel({ setRhPct: 35.6 }, "mild").setAtPreset, false);
    assert.equal(simModel({ setRhPct: 35 }, "cold").setAtPreset, false);
  });
});
