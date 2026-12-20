import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { SPEC, VARIANTS, simModel } from "./model.mjs";

describe("electrical-panel simulation model", () => {
  it("is deterministic and finite everywhere on the slider grid", () => {
    assert.deepEqual(simModel({}, "newer"), simModel({}, "newer"));
    for (const v of Object.keys(VARIANTS)) {
      for (let w = 0; w <= 3000; w += 60) {
        for (let k = 0; k <= 20; k += 0.5) {
          const s = simModel({ loadW: w, houseKW: k }, v);
          for (const [key, val] of Object.entries(s)) if (typeof val === "number") assert.ok(Number.isFinite(val), `${key} at ${w} W, ${k} kW, ${v}`);
        }
      }
    }
  });

  it("matches a hand calculation at the newer-house preset", () => {
    // 1200 W / 120 V = 10 A. Cable 2 x 10^2 x 0.0083 = 1.66 W/m. Service (8000 + 1200) / (240 x 200) = 19.17 %.
    const s = simModel({}, "newer");
    assert.equal(s.loadW, 1200);
    assert.equal(s.houseKW, 8);
    assert.equal(s.ratingA, 200);
    assert.equal(s.amps, 10);
    assert.equal(s.cableWpm, 1.7);
    assert.equal(s.overHours, false);
    assert.equal(s.overRating, false);
    assert.equal(s.breakerText, "holds for hours");
    assert.equal(s.totalKW, 9.2);
    assert.equal(s.legAmps, 38.3); // 9200 / 240 = 38.33 A on each leg
    assert.equal(s.servicePct, 19.2);
  });

  it("matches a hand calculation at the older-house preset", () => {
    // the same 9.2 kW on a 100 A service: 9200 / (240 x 100) = 38.33 %, twice the newer share
    const s = simModel({}, "older");
    assert.equal(s.ratingA, 100);
    assert.equal(s.amps, 10);
    assert.equal(s.cableWpm, 1.7);
    assert.equal(s.legAmps, 38.3);
    assert.equal(s.servicePct, 38.3);
  });

  it("matches the spec numbers for cable heat at 12 A and 25 A", () => {
    // 1440 W / 120 = 12 A: 2 x 144 x 0.0083 = 2.39 W/m. 3000 W / 120 = 25 A: 2 x 625 x 0.0083 = 10.375 W/m.
    assert.equal(simModel({ loadW: 1440 }, "newer").cableWpm, 2.4);
    const kettleAndHeater = simModel({ loadW: 3000 }, "newer");
    assert.equal(kettleAndHeater.amps, 25);
    assert.equal(kettleAndHeater.cableWpm, 10.4);
    assert.equal(kettleAndHeater.heatNorm, 1);
    // trip delay 100 / ((25 / 15)^2 - 1) = 100 / 1.778 = 56.25 s, rounded to 56 s
    assert.equal(kettleAndHeater.overRating, true);
    assert.equal(kettleAndHeater.tripSec, 56);
    assert.equal(kettleAndHeater.breakerText, "trips in about 56 s");
    // service with the kettle and heater: (8000 + 3000) / 48000 = 22.9 %; on 100 A, 45.8 %
    assert.equal(kettleAndHeater.servicePct, 22.9);
    assert.equal(simModel({ loadW: 3000 }, "older").servicePct, 45.8);
  });

  it("follows the illustrative trip curve: minutes at a small overload, seconds at double", () => {
    // 1860 W = 15.5 A: 100 / (1.0678 - 1) = 1475 s on the curve. That is under 1.35 times the rating, where a real
    // breaker may trip slowly or not at all, so the readout gives no time there (reviewer fix: no false 25 min).
    const small = simModel({ loadW: 1860 }, "newer");
    assert.equal(small.tripSec, 1475);
    assert.equal(small.tripSure, false);
    assert.equal(small.breakerText, "may trip slowly or not at all");
    // 1800 W = 15 A exactly: at the rating, it holds
    const atRating = simModel({ loadW: 1800 }, "newer");
    assert.equal(atRating.overRating, false);
    assert.equal(atRating.overHours, true);
    assert.equal(atRating.breakerText, "holds, not for hours");
    // 2400 W = 20 A, 1.33 x: 100 / (1.778 - 1) = 128.6 s on the curve, still under 1.35 x, so no time is shown
    assert.equal(simModel({ loadW: 2400 }, "newer").tripSec, 129);
    assert.equal(simModel({ loadW: 2400 }, "newer").breakerText, "may trip slowly or not at all");
    // 2460 W = 20.5 A, 1.367 x: the first slider step at or over 1.35 x. 100 / (1.8678 - 1) = 115.2 s, about 115 s
    const sure = simModel({ loadW: 2460 }, "newer");
    assert.equal(sure.tripSure, true);
    assert.equal(sure.tripSec, 115);
    assert.equal(sure.breakerText, "trips in about 115 s");
    // twice the rating would be 30 A: 100 / (4 - 1) = 33 s (beyond the slider; checked by hand only)
    assert.equal(Math.round(SPEC.tripK / (2 * 2 - 1)), 33);
  });

  it("gives a trip time only from 1.35 times the rating up, and says so in words below that", () => {
    for (let w = 0; w <= 3000; w += 60) {
      const s = simModel({ loadW: w }, "newer");
      const ratio = w / 120 / 15;
      if (ratio <= 1) { assert.equal(s.tripSure, false, `at ${w}`); assert.ok(!s.breakerText.startsWith("trips"), `at ${w}`); }
      else if (ratio < 1.35) { assert.equal(s.tripSure, false, `at ${w}`); assert.equal(s.breakerText, "may trip slowly or not at all", `at ${w}`); }
      else { assert.equal(s.tripSure, true, `at ${w}`); assert.equal(s.breakerText, `trips in about ${s.tripSec} s`, `at ${w}`); }
    }
  });

  it("rounds the service share half up, exactly, at every slider point", () => {
    // 13.5 kW + 60 W = 13 560 W; 13 560 / 48 000 = 28.25 % exactly, shown as 28.3 (floating point alone gives 28.2)
    assert.equal(simModel({ loadW: 60, houseKW: 13.5 }, "newer").servicePct, 28.3);
    for (const v of Object.keys(VARIANTS)) {
      const den = 240 * VARIANTS[v].ratingA;
      for (let w = 0; w <= 3000; w += 60) {
        for (let k = 0; k <= 20; k += 0.5) {
          const totalW = Math.round(k * 1000) + w;          // whole watts
          // tenths of a percent, rounded half up in integer arithmetic: floor((2 x num + den) / (2 x den))
          const num = totalW * 1000;
          const tenths = Math.floor((2 * num + den) / (2 * den));
          assert.equal(simModel({ loadW: w, houseKW: k }, v).servicePct, tenths / 10, `${w} W, ${k} kW, ${v}`);
        }
      }
    }
  });

  it("current, cable heat and trip speed rise with the load", () => {
    let prev = simModel({ loadW: 0 }, "newer");
    assert.equal(prev.amps, 0);
    assert.equal(prev.breakerText, "no load");
    let prevTrip = Infinity;
    for (let w = 60; w <= 3000; w += 60) {
      const s = simModel({ loadW: w }, "newer");
      assert.ok(s.amps > prev.amps, `amps at ${w}`);
      assert.ok(s.cableWpm >= prev.cableWpm, `heat at ${w}`);
      assert.ok(s.servicePct >= prev.servicePct, `service at ${w}`);
      if (s.overRating) { assert.ok(s.tripSec < prevTrip, `trip at ${w}`); prevTrip = s.tripSec; }
      prev = s;
    }
  });

  it("service use rises with the rest of the house, and the older service is twice as loaded", () => {
    let prev = -1;
    for (let k = 0; k <= 20; k += 0.5) {
      const n = simModel({ houseKW: k }, "newer"), o = simModel({ houseKW: k }, "older");
      assert.ok(n.servicePct > prev, `newer at ${k}`);
      // same watts, half the rating: twice the share (rounding to 0.1 can differ by 0.1)
      assert.ok(Math.abs(o.servicePct - 2 * n.servicePct) <= 0.15, `older at ${k}`);
      assert.equal(n.amps, o.amps);
      prev = n.servicePct;
    }
    // the top of the sliders: (20000 + 3000) / 24000 = 95.8 % of the older service
    assert.equal(simModel({ loadW: 3000, houseKW: 20 }, "older").servicePct, 95.8);
  });

  it("clamps and snaps bad input", () => {
    const s = simModel({ loadW: Number.NaN, houseKW: 9999 }, "nope");
    assert.equal(s.variant, "newer");
    assert.equal(s.loadW, 0);
    assert.equal(s.houseKW, 20);
    const t = simModel({ loadW: -50, houseKW: -3 }, "older");
    assert.equal(t.loadW, 0);
    assert.equal(t.houseKW, 0);
    assert.equal(simModel({ loadW: 1441 }, "newer").loadW, 1440);
    assert.equal(simModel({ loadW: 99999 }, "newer").loadW, 3000);
  });

  it("the challenge accepts exactly the 80 percent load, 1440 W, and nothing one step either side", () => {
    const challenge = (sim) => sim.loadW >= 1400 && sim.loadW <= 1440;
    for (const v of Object.keys(VARIANTS)) {
      assert.equal(challenge(simModel({}, v)), false, `preset ${v}`);
      assert.equal(challenge(simModel({ loadW: 3000 }, v)), false);
      assert.equal(challenge(simModel({ loadW: 1380 }, v)), false);
      assert.equal(challenge(simModel({ loadW: 1500 }, v)), false);
      const ok = simModel({ loadW: 1440, houseKW: 3 }, v);
      assert.equal(challenge(ok), true);
      // 1440 W / 120 V = 12 A = 0.8 x 15 A
      assert.equal(ok.amps, 12);
      assert.equal(ok.limitA, 12);
      assert.equal(ok.limitW, 1440);
      assert.equal(ok.overHours, false);
      assert.equal(simModel({ loadW: 1500 }, v).overHours, true);
    }
    // only one slider value lies in the band
    let n = 0;
    for (let w = 0; w <= 3000; w += 60) if (challenge(simModel({ loadW: w }, "newer"))) n++;
    assert.equal(n, 1);
  });
});
