import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { SPEC, VARIANTS, simModel } from "./model.mjs";

// the challenge predicate, copied from build.mjs
const challenge = (sim) => sim.heatLoadKW === 10 && sim.atShortest === true;

// An independent hand calculation, written out step by step (not the model's code path):
//   find EWT by repeated substitution instead of the closed form, then COP and electricity from it.
function byHand(loadKW, loopM, groundC, wPerMK) {
  const Tc = 45 + 273.15;
  let ewt = groundC;
  for (let i = 0; i < 200; i++) {
    const cop = (0.5 * Tc) / (Tc - (ewt - 5 + 273.15));
    const groundW = loadKW * 1000 * (1 - 1 / cop);
    ewt = groundC - groundW / (wPerMK * loopM);
  }
  const cop = (0.5 * Tc) / (Tc - (ewt - 5 + 273.15));
  return { ewt, cop, elec: loadKW / cop, ground: loadKW - loadKW / cop };
}
const r1 = (x) => Math.round(x * 10) / 10;
const r2 = (x) => Math.round(x * 100) / 100;

describe("geothermal simulation model", () => {
  it("is deterministic and finite over the whole slider grid", () => {
    assert.deepEqual(simModel({}, "vertical"), simModel({}, "vertical"));
    for (const variant of Object.keys(VARIANTS)) {
      for (let load = SPEC.loadMin; load <= SPEC.loadMax; load += SPEC.loadStep) {
        for (let loop = SPEC.loopMin; loop <= SPEC.loopMax; loop += SPEC.loopStep) {
          const s = simModel({ heatLoadKW: load, loopM: loop }, variant);
          for (const [k, v] of Object.entries(s)) if (typeof v === "number") assert.ok(Number.isFinite(v), `${k} at ${variant} ${load} ${loop}`);
          // the loop water is always colder than the ground it takes heat from, and the refrigerant colder still
          assert.ok(s.ewtRawC < s.groundC);
          assert.ok(s.evapC < s.leaveC);
          assert.ok(s.leaveC < s.ewtC);
          if (s.stopped) {
            assert.equal(s.cop, 1);
            assert.equal(s.elecKW, s.heatLoadKW);
            assert.equal(s.groundKW, 0);
            assert.equal(s.meetsLimit, false);
          } else {
            assert.ok(s.cop > 2 && s.cop < 4, `COP ${s.cop}`);
            // energy balance: electricity + heat from the ground = heat load (to rounding)
            assert.ok(Math.abs(s.elecKW + s.groundKW - s.heatLoadKW) <= 0.011);
          }
          assert.equal(s.stopped, s.leaveC < SPEC.stopC);
        }
      }
    }
  });

  it("matches a hand calculation at the Vertical bores preset", () => {
    // D = 10,000 / (4 x 180) = 13.889; x = (318.15 - 275.15 + 13.889) / (159.075 + 13.889) = 0.32890
    // COP 3.040; Qg = 6.711 kW; EWT = 7 - 6,711 / 720 = -2.32; drop 6.711 / (0.5 x 1.02 x 3.9) = 3.37
    const s = simModel({}, "vertical");
    const h = byHand(10, 180, 7, 4);
    assert.equal(s.heatLoadKW, 10);
    assert.equal(s.loopM, 180);
    assert.equal(s.ewtC, -2.3);
    assert.equal(s.ewtC, r1(h.ewt));
    assert.equal(s.cop, 3.04);
    assert.equal(s.cop, r2(h.cop));
    assert.equal(s.elecKW, 3.29);
    assert.equal(s.elecKW, r2(h.elec));
    assert.equal(s.groundKW, 6.71);
    assert.equal(s.dropC, 3.4);
    assert.equal(s.leaveC, -5.7);
    assert.equal(s.evapC, -7.3);
    assert.equal(s.flowLpm, 30);
    assert.equal(s.pipeM, 360);
    assert.equal(s.meetsLimit, false);
    assert.equal(s.stopped, false);
  });

  it("matches a hand calculation at the Horizontal loop preset", () => {
    // D = 10,000 / (3 x 400) = 8.333; Tg' = 2 - 5 + 273.15 = 270.15
    // x = (318.15 - 270.15 + 8.333) / (159.075 + 8.333) = 56.333 / 167.408 = 0.33650; COP 2.972
    // Qg = 6.635 kW; EWT = 2 - 6,635 / 1,200 = -3.53; drop 6.635 / 1.989 = 3.34; leaves at -6.86
    const s = simModel({}, "horizontal");
    const h = byHand(10, 400, 2, 3);
    assert.equal(s.loopM, 400);
    assert.equal(s.ewtC, -3.5);
    assert.equal(s.ewtC, r1(h.ewt));
    assert.equal(s.cop, 2.97);
    assert.equal(s.cop, r2(h.cop));
    assert.equal(s.elecKW, 3.37);
    assert.equal(s.elecKW, r2(h.elec));
    assert.equal(s.groundKW, 6.63);
    assert.equal(s.leaveC, -6.9);
    assert.equal(s.meetsLimit, false);
    assert.equal(s.stopped, false);
  });

  it("matches the hand calculation at other points", () => {
    for (const [load, loop, v] of [[10, 220, "vertical"], [6, 100, "vertical"], [14, 800, "vertical"], [10, 750, "horizontal"], [12.5, 600, "horizontal"]]) {
      const s = simModel({ heatLoadKW: load, loopM: loop }, v);
      const h = byHand(load, loop, VARIANTS[v].groundC, VARIANTS[v].wPerMK);
      assert.ok(Math.abs(s.ewtRawC - h.ewt) < 0.002, `${v} ${load} ${loop}`);
      if (!s.stopped) assert.equal(s.cop, r2(h.cop));
    }
    // 220 m vertical: EWT -0.739, COP 3.135; 750 m horizontal: EWT -1.019, shown as -1.0
    assert.equal(simModel({ loopM: 220 }, "vertical").cop, 3.14);
    assert.equal(simModel({ loopM: 220 }, "vertical").elecKW, 3.19);
    assert.equal(simModel({ loopM: 750 }, "horizontal").ewtRawC, -1.019);
  });

  it("a longer loop gives warmer loop water, a higher COP and less electricity", () => {
    for (const variant of Object.keys(VARIANTS)) {
      for (const load of [4, 10, 14]) {
        let prev = simModel({ heatLoadKW: load, loopM: SPEC.loopMin }, variant);
        for (let loop = SPEC.loopMin + SPEC.loopStep; loop <= SPEC.loopMax; loop += SPEC.loopStep) {
          const s = simModel({ heatLoadKW: load, loopM: loop }, variant);
          assert.ok(s.ewtRawC > prev.ewtRawC);
          assert.ok(s.cop >= prev.cop);
          assert.ok(s.elecKW <= prev.elecKW);
          assert.ok(!(prev.meetsLimit && !s.meetsLimit), "once the limit is met, longer loops meet it too");
          assert.ok(!(s.stopped && !prev.stopped), "once running, longer loops keep running");
          prev = s;
        }
      }
    }
  });

  it("a bigger heat load gives colder loop water and more electricity", () => {
    for (const variant of Object.keys(VARIANTS)) {
      for (const loop of [100, 300, 800]) {
        let prev = simModel({ heatLoadKW: SPEC.loadMin, loopM: loop }, variant);
        for (let load = SPEC.loadMin + SPEC.loadStep; load <= SPEC.loadMax; load += SPEC.loadStep) {
          const s = simModel({ heatLoadKW: load, loopM: loop }, variant);
          assert.ok(s.ewtRawC < prev.ewtRawC);
          assert.ok(s.elecKW > prev.elecKW);
          if (!s.stopped) assert.ok(s.cop <= prev.cop);
          prev = s;
        }
      }
    }
  });

  it("the horizontal loop needs a much longer loop than the vertical one for the same house", () => {
    // at the same 10 kW and the same 400 m, the vertical loop water is far warmer
    assert.ok(simModel({ loopM: 400 }, "vertical").ewtRawC > simModel({ loopM: 400 }, "horizontal").ewtRawC + 4);
    // the shortest loops that meet -1 C: 220 m of bore, 750 m of trench
    const shortest = (v) => { for (let L = SPEC.loopMin; L <= SPEC.loopMax; L += SPEC.loopStep) if (simModel({ loopM: L }, v).meetsLimit) return L; return null; };
    assert.equal(shortest("vertical"), 220);
    assert.equal(shortest("horizontal"), 750);
  });

  it("stops the heat pump below -9 C leaving water and puts the load on the backup heat", () => {
    // vertical 10 kW: 120 m leaves at -9.7 (stops), 130 m at -8.8 (runs)
    const a = simModel({ loopM: 120 }, "vertical"), b = simModel({ loopM: 130 }, "vertical");
    assert.equal(a.leaveC, -9.7);
    assert.equal(a.stopped, true);
    assert.equal(a.backupOn, true);
    assert.equal(a.cop, 1);
    assert.equal(a.elecKW, 10);
    assert.equal(a.runNorm, 0);
    assert.equal(b.leaveC, -8.8);
    assert.equal(b.stopped, false);
    // horizontal 10 kW: 270 m leaves at -9.3 (stops), 280 m at -9.0 (runs)
    assert.equal(simModel({ loopM: 270 }, "horizontal").stopped, true);
    assert.equal(simModel({ loopM: 280 }, "horizontal").leaveC, -9);
    assert.equal(simModel({ loopM: 280 }, "horizontal").stopped, false);
  });

  it("the challenge is met exactly at the shortest loop that keeps the loop water at -1.0 C or warmer", () => {
    // vertical, 10 kW: 210 m gives -1.082 (shown -1.1, fails); 220 m gives -0.739 (shown -0.7, passes)
    assert.equal(simModel({ loopM: 210 }, "vertical").ewtC, -1.1);
    assert.equal(challenge(simModel({ loopM: 210 }, "vertical")), false);
    assert.equal(simModel({ loopM: 220 }, "vertical").ewtC, -0.7);
    assert.equal(challenge(simModel({ loopM: 220 }, "vertical")), true);
    assert.equal(challenge(simModel({ loopM: 230 }, "vertical")), false); // meets the limit, but is not the shortest
    // horizontal, 10 kW: 740 m gives -1.059 (shown -1.1, fails); 750 m gives -1.019 (shown -1.0, passes)
    assert.equal(simModel({ loopM: 740 }, "horizontal").ewtC, -1.1);
    assert.equal(challenge(simModel({ loopM: 740 }, "horizontal")), false);
    assert.equal(simModel({ loopM: 750 }, "horizontal").ewtC, -1);
    assert.equal(challenge(simModel({ loopM: 750 }, "horizontal")), true);
    assert.equal(challenge(simModel({ loopM: 760 }, "horizontal")), false);
    // a different load is not the challenge
    assert.equal(simModel({ heatLoadKW: 9.5, loopM: 210 }, "vertical").atShortest, true);
    assert.equal(challenge(simModel({ heatLoadKW: 9.5, loopM: 210 }, "vertical")), false);
    // neither preset opens with the challenge met
    assert.equal(challenge(simModel({}, "vertical")), false);
    assert.equal(challenge(simModel({}, "horizontal")), false);
    // exactly one loop length passes at 10 kW in each variant
    for (const v of Object.keys(VARIANTS)) {
      let n = 0;
      for (let L = SPEC.loopMin; L <= SPEC.loopMax; L += SPEC.loopStep) if (challenge(simModel({ loopM: L }, v))) n++;
      assert.equal(n, 1, v);
    }
  });

  it("clamps and snaps bad input", () => {
    const s = simModel({ heatLoadKW: Number.NaN, loopM: 99999 }, "nope");
    assert.equal(s.variant, "vertical");
    assert.equal(s.heatLoadKW, SPEC.loadMin);
    assert.equal(s.loopM, SPEC.loopMax);
    const t = simModel({ heatLoadKW: 99, loopM: -5 }, "horizontal");
    assert.equal(t.heatLoadKW, SPEC.loadMax);
    assert.equal(t.loopM, SPEC.loopMin);
    assert.equal(simModel({ heatLoadKW: 9.74, loopM: 183 }, "vertical").heatLoadKW, 9.5);
    assert.equal(simModel({ heatLoadKW: 9.74, loopM: 183 }, "vertical").loopM, 180);
    assert.equal(simModel({ heatLoadKW: "11", loopM: "250" }, "vertical").loopM, 250);
  });
  it("starts both versions with the loop water below the design limit (step 2 narration)", () => {
    // vertical 10 kW, 180 m: -2.32 C; horizontal 10 kW, 400 m: -3.53 C; both below the -1 C limit
    for (const [variant, ewt] of [["vertical", -2.3], ["horizontal", -3.5]]) {
      const s = simModel({}, variant);
      assert.equal(s.ewtC, ewt);
      assert.ok(s.ewtC < SPEC.limitC);
      assert.equal(s.meetsLimit, false);
      assert.equal(s.stopped, false);
    }
  });
});
