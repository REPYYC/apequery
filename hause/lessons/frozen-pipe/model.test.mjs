import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { BASE_VARIANT, PIPES, SPEC, VARIANTS, simModel } from "./model.mjs";

// the same rule as the challenge in build.mjs
const challenge = (sim) => sim.outdoorC === -30 && sim.mostDraftOk === true;

// an independent hand calculation, written out without the model's helpers
function byHand(outdoorC, draftPct, insideMm, wallK) {
  const d = draftPct / 100;
  const airC = 20 - (0.35 + 0.55 * d) * (20 - outdoorC);
  const hA = (8 + 17 * d) * Math.PI * 0.0159;
  const ua = 1 / (1 / hA + Math.log(15.9 / insideMm) / (2 * Math.PI * wallK));
  const m = (Math.PI / 4) * (insideMm / 1000) ** 2 * 1000;
  if (airC >= 0) return { airC, hours: null, lossW: 0 };
  const t1 = ((m * 4186) / ua) * Math.log((10 - airC) / -airC);
  const t2 = (m * 334000) / (ua * -airC);
  return { airC, hours: (t1 + t2) / 3600, lossW: ua * -airC };
}

describe("frozen-pipe simulation model", () => {
  it("exports two pipe variants that open on the same cold, drafty night", () => {
    assert.deepEqual(Object.keys(VARIANTS), ["copper", "pex"]);
    assert.equal(BASE_VARIANT, "copper");
    for (const v of Object.values(VARIANTS)) {
      assert.equal(v.outdoorC, -30);
      assert.equal(v.draftPct, 40);
    }
    assert.equal(PIPES.copper.outsideMm, PIPES.pex.outsideMm);
    assert.ok(PIPES.pex.insideMm < PIPES.copper.insideMm);
  });

  it("is deterministic and finite over the whole slider grid", () => {
    assert.deepEqual(simModel({}, "copper"), simModel({}, "copper"));
    for (const variant of Object.keys(VARIANTS)) {
      for (let o = SPEC.outdoorMinC; o <= SPEC.outdoorMaxC; o++) {
        for (let d = 0; d <= 100; d += 5) {
          const s = simModel({ outdoorC: o, draftPct: d }, variant);
          for (const [k, v] of Object.entries(s)) if (typeof v === "number") assert.ok(Number.isFinite(v), `${variant} ${o} ${d} ${k}`);
          for (const k of ["draftNorm", "coldNorm", "iceNorm"]) assert.ok(s[k] >= 0 && s[k] <= 1, k);
          assert.equal(s.freezes, s.airC < 0 || s.hoursToPlug !== null);
          if (!s.freezes) {
            assert.equal(s.hoursToPlug, null);
            assert.equal(s.lossW, 0);
            assert.equal(s.lastsNight, true);
            assert.equal(s.iceNorm, 0);
          }
          assert.equal(s.plugByMorning, !s.lastsNight);
          if (s.plugByMorning) assert.equal(s.iceNorm, 1);
          else assert.ok(s.iceNorm < 1);
        }
      }
    }
  });

  it("matches a hand calculation at the copper preset", () => {
    const s = simModel({}, "copper");
    // f = 0.35 + 0.55 x 0.4 = 0.57; air at the pipe 20 - 0.57 x 50 = -8.5 C
    assert.equal(s.airC, -8.5);
    // h = 8 + 17 x 0.4 = 14.8; UA = 14.8 x 0.04995 = 0.7393 W/(m K) (the copper wall adds almost nothing)
    assert.equal(s.filmW, 14.8);
    assert.equal(s.conductance, 0.7393);
    // water 0.7854 x 0.0144^2 x 1000 = 0.16286 kg per metre
    assert.equal(s.waterKgPerM, 0.16286);
    // loss at 0 C: 0.7393 x 8.5 = 6.28 W/m
    assert.equal(s.lossW, 6.3);
    // cooling 922.2 x ln(18.5 / 8.5) = 717 s; freezing 54,395 / 6.284 = 8,657 s; 9,374 s = 2.60 h
    assert.equal(s.hoursToPlug, 2.6);
    assert.equal(s.minutesTo0C, 12); // 717 s
    assert.equal(s.lastsNight, false);
    assert.equal(s.plugByMorning, true);
    assert.equal(challenge(s), false, "the preset must not open with the challenge met");
  });

  it("matches a hand calculation at the PEX preset", () => {
    const s = simModel({}, "pex");
    assert.equal(s.airC, -8.5);
    // PEX wall: ln(15.9 / 12.3) / (2 pi x 0.4) = 0.1022; UA = 1 / (1.3527 + 0.1022) = 0.6874
    assert.equal(s.conductance, 0.6874);
    // water 0.7854 x 0.0123^2 x 1000 = 0.11882 kg per metre
    assert.equal(s.waterKgPerM, 0.11882);
    assert.equal(s.lossW, 5.8);
    // cooling 723.6 x 0.7777 = 563 s; freezing 39,687 / 5.843 = 6,793 s; 7,356 s = 2.04 h
    assert.equal(s.hoursToPlug, 2);
    assert.equal(s.minutesTo0C, 9); // 563 s
    assert.equal(s.plugByMorning, true);
    assert.equal(challenge(s), false);
  });

  it("splits the time to a plug into cooling and freezing stages", () => {
    // copper preset: freezing 0.16286 x 334,000 / (0.7393 x 8.5) = 8,657 s = 2.40 h, after 717 s of cooling
    const c = simModel({}, "copper");
    assert.equal(c.hoursFreezing, 2.4);
    // PEX preset: freezing 0.11882 x 334,000 / (0.6874 x 8.5) = 6,793 s = 1.89 h
    const x = simModel({}, "pex");
    assert.equal(x.hoursFreezing, 1.9);
    // no ice: no stage at all
    assert.equal(simModel({ outdoorC: -30, draftPct: 0 }, "copper").hoursFreezing, null);
    // the freezing stage is never longer than the whole time, and the two stages add up to it
    for (const variant of Object.keys(VARIANTS)) {
      for (const o of [-40, -30, -20]) {
        for (const d of [20, 40, 70, 100]) {
          const s = simModel({ outdoorC: o, draftPct: d }, variant);
          assert.ok(s.hoursFreezing <= s.hoursToPlug, `${variant} ${o} ${d}`);
          assert.ok(Math.abs(s.hoursFreezing + s.minutesTo0C / 60 - s.hoursToPlug) <= 0.1 + 1 / 60, `${variant} ${o} ${d}`);
        }
      }
    }
  });

  it("agrees with the independent hand calculation across the grid", () => {
    for (const variant of Object.keys(VARIANTS)) {
      const p = PIPES[variant];
      for (const o of [-40, -30, -22, -10, 0]) {
        for (const d of [0, 15, 20, 55, 100]) {
          const s = simModel({ outdoorC: o, draftPct: d }, variant);
          const h = byHand(o, d, p.insideMm, p.wallK);
          assert.equal(s.airC, Math.round(h.airC * 10) / 10);
          if (h.hours === null) assert.equal(s.hoursToPlug, null);
          else assert.equal(s.hoursToPlug, Math.round(h.hours * 10) / 10);
          assert.equal(s.lossW, Math.round(h.lossW * 10) / 10);
        }
      }
    }
  });

  it("more draft or colder air never makes the pipe last longer", () => {
    for (const variant of Object.keys(VARIANTS)) {
      const time = (s) => (s.hoursToPlug === null ? Infinity : s.hoursToPlug);
      for (let o = SPEC.outdoorMinC; o <= SPEC.outdoorMaxC; o += 5) {
        for (let d = 0; d < 100; d += 5) {
          const a = simModel({ outdoorC: o, draftPct: d }, variant);
          const b = simModel({ outdoorC: o, draftPct: d + 5 }, variant);
          assert.ok(b.airC <= a.airC, `air ${variant} ${o} ${d}`);
          assert.ok(time(b) <= time(a), `time ${variant} ${o} ${d}`);
          assert.ok(b.lossW >= a.lossW, `loss ${variant} ${o} ${d}`);
        }
      }
      for (let d = 0; d <= 100; d += 25) {
        for (let o = SPEC.outdoorMinC; o < SPEC.outdoorMaxC; o++) {
          const a = simModel({ outdoorC: o, draftPct: d }, variant);
          const b = simModel({ outdoorC: o + 1, draftPct: d }, variant);
          assert.ok(b.airC >= a.airC);
          assert.ok(time(b) >= time(a), `warmer ${variant} ${o} ${d}`);
        }
      }
    }
  });

  it("the thinner-bored PEX line freezes sooner than copper in the same spot", () => {
    for (const [o, d] of [[-30, 40], [-30, 20], [-40, 0], [-20, 60]]) {
      const c = simModel({ outdoorC: o, draftPct: d }, "copper");
      const x = simModel({ outdoorC: o, draftPct: d }, "pex");
      assert.equal(c.airC, x.airC);
      assert.ok(x.hoursToPlug < c.hoursToPlug, `${o} ${d}`);
    }
  });

  it("shows no ice when the air at the pipe stays above 0 C", () => {
    // f = 0.35 at no draft: 20 - 0.35 x 50 = 2.5 C at -30 C
    const s = simModel({ outdoorC: -30, draftPct: 0 }, "copper");
    assert.equal(s.airC, 2.5);
    assert.equal(s.freezes, false);
    assert.equal(s.hoursToPlug, null);
    // at 10 % the air is just below 0 C: an ice plug, but only after days
    const slow = simModel({ outdoorC: -30, draftPct: 10 }, "copper");
    assert.equal(slow.freezes, true);
    assert.equal(slow.overCap, true);
    assert.ok(slow.hoursToPlug > SPEC.capH);
  });

  it("the challenge is met at exactly 15 % draft at -30 C, one step either side fails", () => {
    for (const variant of Object.keys(VARIANTS)) {
      const at = (d) => simModel({ outdoorC: -30, draftPct: d }, variant);
      // copper: 15 % lasts 18.4 h, 20 % freezes in 9.3 h. PEX: 14.1 h and 7.2 h.
      assert.equal(at(15).lastsNight, true);
      assert.equal(at(20).lastsNight, false);
      assert.equal(challenge(at(15)), true, variant);
      assert.equal(challenge(at(10)), false, "lasts, but more draft would still last");
      assert.equal(challenge(at(20)), false, "freezes before morning");
      assert.equal(challenge(at(40)), false);
      // the same draft on a different night does not count
      assert.equal(challenge(simModel({ outdoorC: -29, draftPct: 15 }, variant)), false);
      assert.equal(challenge(simModel({ outdoorC: -31, draftPct: 15 }, variant)), false);
    }
    assert.equal(simModel({ outdoorC: -30, draftPct: 15 }, "copper").hoursToPlug, 18.4);
    assert.equal(simModel({ outdoorC: -30, draftPct: 20 }, "copper").hoursToPlug, 9.3);
    assert.equal(simModel({ outdoorC: -30, draftPct: 15 }, "pex").hoursToPlug, 14.1);
    assert.equal(simModel({ outdoorC: -30, draftPct: 20 }, "pex").hoursToPlug, 7.2);
  });

  it("only one draft step meets the challenge at -30 C in each variant", () => {
    for (const variant of Object.keys(VARIANTS)) {
      const hits = [];
      for (let d = 0; d <= 100; d += 5) if (challenge(simModel({ outdoorC: -30, draftPct: d }, variant))) hits.push(d);
      assert.deepEqual(hits, [15], variant);
    }
  });

  it("clamps and snaps bad input", () => {
    const s = simModel({ outdoorC: Number.NaN, draftPct: 999 }, "nope");
    assert.equal(s.variant, "copper");
    assert.equal(s.outdoorC, SPEC.outdoorMinC);
    assert.equal(s.draftPct, 100);
    const t = simModel({ outdoorC: 55, draftPct: -20 }, "pex");
    assert.equal(t.outdoorC, SPEC.outdoorMaxC);
    assert.equal(t.draftPct, 0);
    assert.equal(simModel({ draftPct: 17 }, "copper").draftPct, 15);
    assert.equal(simModel({ outdoorC: -30.4 }, "copper").outdoorC, -30);
    assert.equal(simModel(undefined, undefined).variant, BASE_VARIANT);
  });
});
