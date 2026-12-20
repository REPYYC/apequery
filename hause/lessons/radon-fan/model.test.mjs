import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { SPEC, VARIANTS, simModel } from "./model.mjs";

// the challenge predicate, copied from build.mjs
const challenge = (sim) => sim.fanOn === true && sim.entering === true;

describe("radon-fan simulation model", () => {
  it("is deterministic and finite over the whole slider grid", () => {
    assert.deepEqual(simModel({}, "on"), simModel({}, "on"));
    for (const variant of Object.keys(VARIANTS)) {
      for (let suctionPa = 0; suctionPa <= 15; suctionPa += 0.5) {
        for (let outdoorC = -40; outdoorC <= 20; outdoorC += 1) {
          const s = simModel({ suctionPa, outdoorC }, variant);
          for (const [k, v] of Object.entries(s)) if (typeof v === "number") assert.ok(Number.isFinite(v), `${k} at ${variant} ${suctionPa} ${outdoorC}`);
          assert.ok(s.stackPa > 0, "the slider stops below the indoor temperature, so the stack pull never reverses");
          assert.ok(s.radonBq >= SPEC.backgroundBq);
          // soil gas enters exactly when the house pulls harder than the fan, and only then does the level rise
          assert.equal(s.entering, s.stackPa > s.suctionPa);
          assert.equal(s.radonBq > SPEC.backgroundBq, s.entering);
          assert.equal(s.fanOn, suctionPa > 0);
        }
      }
    }
  });

  it("matches a hand calculation at the fan-on preset", () => {
    // P x g / R = 101325 x 9.81 / 287.05 = 3462.8; x 4.0 m = 13851.2
    // -15 C = 258.15 K, 21 C = 294.15 K: 1 / 258.15 - 1 / 294.15 = 0.00387372 - 0.00339963 = 0.00047409
    // 13851.2 x 0.00047409 = 6.57 Pa -> 6.6
    // gauge 10 / 0.05 = 200 Pa; 200 / 9.79 = 20.4 mm -> 20
    const s = simModel({}, "on");
    assert.equal(s.suctionPa, 10);
    assert.equal(s.outdoorC, -15);
    assert.equal(s.fanOn, true);
    assert.equal(s.stackPa, 6.6);
    assert.equal(s.gaugePa, 200);
    assert.equal(s.gaugeMm, 20);
    assert.equal(s.marginPa, 3.4);
    assert.equal(s.entering, false);
    assert.equal(s.netPa, 0);
    assert.equal(s.entryM3h, 0);
    assert.equal(s.radonBq, 20);
    assert.equal(s.guidelineBq, 200);
    assert.equal(s.status, "Soil gas goes to the pipe");
  });

  it("matches a hand calculation at the fan-off preset", () => {
    // stack pull 6.6 Pa, no fan pull: net 6.6 Pa
    // soil gas 0.3 x 6.6 = 1.98 m3/h; each m3/h adds 36000 / 180 = 200 Bq/m3; 20 + 200 x 1.98 = 416
    const s = simModel({}, "off");
    assert.equal(s.suctionPa, 0);
    assert.equal(s.fanOn, false);
    assert.equal(s.stackPa, 6.6);
    assert.equal(s.gaugePa, 0);
    assert.equal(s.gaugeMm, 0);
    assert.equal(s.marginPa, -6.6);
    assert.equal(s.entering, true);
    assert.equal(s.netPa, 6.6);
    assert.equal(s.entryM3h, 1.98);
    assert.equal(s.radonBq, 416);
    assert.equal(s.status, "Fan off, soil gas coming in");
  });

  it("matches a hand calculation of the stack pull at other temperatures", () => {
    // 0 C = 273.15 K: 13851.2 x (0.00366099 - 0.00339963) = 3.62 -> 3.6
    // -30 C = 243.15 K: 13851.2 x (0.00411269 - 0.00339963) = 9.88 -> 9.9
    // -40 C = 233.15 K: 13851.2 x (0.00428909 - 0.00339963) = 12.32 -> 12.3
    assert.equal(simModel({ outdoorC: 0 }, "on").stackPa, 3.6);
    assert.equal(simModel({ outdoorC: -30 }, "on").stackPa, 9.9);
    assert.equal(simModel({ outdoorC: -40 }, "on").stackPa, 12.3);
    // fan off at -40 C: 20 + 60 x 12.3 = 758
    assert.equal(simModel({ outdoorC: -40 }, "off").radonBq, 758);
  });

  it("colder outdoors means a stronger stack pull and never a lower radon level", () => {
    for (const variant of Object.keys(VARIANTS)) {
      let prev = simModel({ outdoorC: 20 }, variant);
      for (let outdoorC = 19; outdoorC >= -40; outdoorC -= 1) {
        const s = simModel({ outdoorC }, variant);
        assert.ok(s.stackPa >= prev.stackPa, `stack at ${outdoorC}`);
        assert.ok(s.radonBq >= prev.radonBq, `radon at ${outdoorC}`);
        prev = s;
      }
    }
    assert.ok(simModel({ outdoorC: -40 }, "off").stackPa > simModel({ outdoorC: 20 }, "off").stackPa);
  });

  it("more suction means a higher gauge reading and never a higher radon level", () => {
    let prev = simModel({ suctionPa: 0, outdoorC: -40 }, "on");
    for (let suctionPa = 0.5; suctionPa <= 15; suctionPa += 0.5) {
      const s = simModel({ suctionPa, outdoorC: -40 }, "on");
      assert.ok(s.gaugePa > prev.gaugePa);
      assert.ok(s.gaugeMm >= prev.gaugeMm);
      assert.ok(s.radonBq <= prev.radonBq);
      assert.ok(s.marginPa > prev.marginPa);
      prev = s;
    }
    // 15 Pa under the slab: 300 Pa at the gauge, 300 / 9.79 = 30.6 mm -> 31
    assert.equal(prev.gaugePa, 300);
    assert.equal(prev.gaugeMm, 31);
    assert.equal(prev.entering, false); // 15 Pa beats the 12.3 Pa stack pull at -40 C
  });

  it("soil gas starts entering exactly where the stack pull passes the fan pull", () => {
    // 10 Pa of suction: at -30 C the stack pull is 9.9 Pa (fan still ahead), at -31 C it is 10.1 Pa (house ahead)
    // -31 C = 242.15 K: 13851.2 x (0.00412967 - 0.00339963) = 10.11 -> 10.1; radon 20 + 60 x 0.1 = 26
    const holds = simModel({ suctionPa: 10, outdoorC: -30 }, "on");
    const enters = simModel({ suctionPa: 10, outdoorC: -31 }, "on");
    assert.equal(holds.entering, false);
    assert.equal(holds.marginPa, 0.1);
    assert.equal(holds.radonBq, 20);
    assert.equal(enters.stackPa, 10.1);
    assert.equal(enters.entering, true);
    assert.equal(enters.marginPa, -0.1);
    assert.equal(enters.netPa, 0.1);
    assert.equal(enters.entryM3h, 0.03);
    assert.equal(enters.radonBq, 26);
    // at -15 C the stack pull is 6.6 Pa: 7.0 Pa of suction holds, 6.5 Pa does not
    assert.equal(simModel({ suctionPa: 7, outdoorC: -15 }, "on").entering, false);
    assert.equal(simModel({ suctionPa: 6.5, outdoorC: -15 }, "on").entering, true);
    assert.equal(simModel({ suctionPa: 6.5, outdoorC: -15 }, "on").radonBq, 26);
  });

  it("the challenge accepts exactly the states where the fan runs and soil gas still enters", () => {
    assert.equal(challenge(simModel({}, "on")), false); // fan ahead
    assert.equal(challenge(simModel({}, "off")), false); // fan off: not a running system
    assert.equal(challenge(simModel({ outdoorC: -30 }, "on")), false);
    assert.equal(challenge(simModel({ outdoorC: -31 }, "on")), true);
    assert.equal(challenge(simModel({ suctionPa: 7 }, "on")), false);
    assert.equal(challenge(simModel({ suctionPa: 6.5 }, "on")), true);
    assert.equal(challenge(simModel({ suctionPa: 0.5 }, "off")), true); // a weak fan is not enough
    assert.equal(challenge(simModel({ suctionPa: 0, outdoorC: -40 }, "on")), false);
  });

  it("clamps bad input", () => {
    const s = simModel({ suctionPa: Number.NaN, outdoorC: 9999 }, "nope");
    assert.equal(s.variant, "on");
    assert.equal(s.suctionPa, 0);
    assert.equal(s.outdoorC, 20);
    const t = simModel({ suctionPa: 99, outdoorC: -999 }, "off");
    assert.equal(t.suctionPa, 15);
    assert.equal(t.outdoorC, -40);
    assert.equal(simModel({ suctionPa: 3.26 }, "on").suctionPa, 3.5); // snaps to the 0.5 Pa slider grid
    assert.ok(VARIANTS.off.suctionPa < VARIANTS.on.suctionPa);
  });
});
