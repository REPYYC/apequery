import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { BASE_VARIANT, SPEC, VARIANTS, simModel } from "./model.mjs";

describe("solar-battery simulation model", () => {
  it("is deterministic and finite in both variants", () => {
    for (const v of Object.keys(VARIANTS)) {
      const a = simModel({}, v), b = simModel({}, v);
      assert.deepEqual(a, b);
      for (const [k, x] of Object.entries(a)) if (typeof x === "number") assert.ok(Number.isFinite(x), `${v}.${k}`);
    }
  });

  it("the spec adds up: 20 modules of 400 W make an 8.0 kW array", () => {
    assert.equal(SPEC.modules * SPEC.moduleW / 1000, SPEC.arrayKW);
    assert.equal(BASE_VARIANT, "grid");
  });

  it("matches a hand calculation at the Grid up preset", () => {
    // G 1000: Tcell = 20 + 1000 x 25 / 800 = 51.25 C; factor 1 - 0.0035 x 26.25 = 0.908125
    // DC = 8.0 x 0.908125 = 7.265 kW; AC = 7.265 x 0.96 = 6.9744 kW
    // load 1.0: surplus 5.9744; battery takes its 5 kW limit; 0.9744 kW goes to the grid
    const s = simModel({}, "grid");
    assert.equal(s.sunWm2, 1000);
    assert.equal(s.loadKW, 1.0);
    assert.equal(s.cellC, 51.25);
    assert.equal(s.dcAvailKW, 7.27);
    assert.equal(s.solarAvail2KW, 6.97);
    assert.equal(s.solarKW, 7.0);
    assert.equal(s.batteryKW, 5.0);
    assert.equal(s.gridKW, -1.0);
    assert.equal(s.charging, true);
    assert.equal(s.exporting, true);
    assert.equal(s.outage, false);
    assert.equal(s.switchOpen, false);
    assert.equal(s.backupH, 0);
    assert.equal(s.powered, true);
  });

  it("matches a hand calculation at the Power outage preset", () => {
    // G 0: no DC. Load 2.0 kW, all from the battery, through the inverter.
    // The cells drain 2.0 / 0.96 = 2.083 kW. Backup = 10 kWh / 2.083 kW = 9.6 / 2.0 = 4.8 h
    const s = simModel({}, "outage");
    assert.equal(s.sunWm2, 0);
    assert.equal(s.loadKW, 2.0);
    assert.equal(s.cellC, 20);
    assert.equal(s.solarKW, 0);
    assert.equal(s.batteryKW, -2.0);
    assert.equal(s.battDrainKW, 2.08);
    assert.equal(s.discharging, true);
    assert.equal(s.gridKW, 0);
    assert.equal(s.switchOpen, true);
    assert.equal(s.backupH, 4.8);
    assert.equal(s.backupCapped, false);
    assert.equal(s.powered, true);
  });

  it("grid up with too little sun: the battery covers 5 kW and the grid the rest", () => {
    // G 0, load 7.0: battery gives 5.0, grid gives 2.0
    const s = simModel({ sunWm2: 0, loadKW: 7.0 }, "grid");
    assert.equal(s.batteryKW, -5.0);
    assert.equal(s.gridKW, 2.0);
    assert.equal(s.importing, true);
  });

  it("more sunlight means more solar output and never less", () => {
    let prev = -1;
    for (let g = 0; g <= 1000; g += 10) {
      const s = simModel({ sunWm2: g, loadKW: 1.0 }, "grid");
      assert.ok(s.solarAvail2KW >= prev, `G ${g}`);
      prev = s.solarAvail2KW;
    }
    // warm cells: at G 1000 the array gives less than 8.0 x 0.96 = 7.68 kW
    assert.ok(simModel({ sunWm2: 1000 }, "grid").solarAvail2KW < 7.68);
  });

  it("in an outage at night, more load means a shorter backup time", () => {
    let prev = Infinity;
    for (let i = 0; i <= 78; i++) {
      const load = 0.2 + i * 0.1;
      const s = simModel({ sunWm2: 0, loadKW: load }, "outage");
      if (s.overloaded) break;
      assert.ok(s.backupH <= prev, `load ${load}`);
      prev = s.backupH;
    }
  });

  it("grid up: more load means less to the battery and the grid", () => {
    let prevBatt = Infinity, prevGrid = -Infinity;
    for (let i = 0; i <= 78; i++) {
      const s = simModel({ sunWm2: 1000, loadKW: 0.2 + i * 0.1 }, "grid");
      assert.ok(s.batteryKW <= prevBatt);
      assert.ok(s.gridKW >= prevGrid);
      prevBatt = s.batteryKW; prevGrid = s.gridKW;
    }
  });

  it("challenge threshold: 9.6 kWh / 16.5 h = 0.58 kW, so 0.5 passes and 0.6 fails", () => {
    const pass = simModel({ sunWm2: 0, loadKW: 0.5 }, "outage");
    const fail = simModel({ sunWm2: 0, loadKW: 0.6 }, "outage");
    // 9.6 / 0.5 = 19.2 h (clear of 16.5 by 2.7 h); 9.6 / 0.6 = 16.0 h (short of 16.5 by 0.5 h)
    assert.equal(pass.backupH, 19.2);
    assert.equal(fail.backupH, 16.0);
    const check = (sim) => sim.outage === true && sim.sunWm2 === 0 && sim.backupH >= 16.5;
    assert.equal(check(pass), true);
    assert.equal(check(fail), false);
    // every load from 0.2 to 0.5 passes, and every load from 0.6 up fails
    for (let i = 0; i <= 78; i++) {
      const load = Math.round((0.2 + i * 0.1) * 10) / 10;
      assert.equal(check(simModel({ sunWm2: 0, loadKW: load }, "outage")), load <= 0.5, `load ${load}`);
    }
    // any sunlight fails the check, as the prompt says Sunlight at 0
    assert.equal(check(simModel({ sunWm2: 10, loadKW: 0.5 }, "outage")), false);
    // the grid-up variant never meets it, and no preset opens with it met
    assert.equal(check(simModel({ sunWm2: 0, loadKW: 0.5 }, "grid")), false);
    for (const v of Object.keys(VARIANTS)) assert.equal(check(simModel({}, v)), false, v);
  });

  it("battery power to the house passes through the inverter: the cells drain load / 0.96", () => {
    // outage at night: backup = 10 / (load / 0.96) = 9.6 / load, for every load the battery can carry
    for (let i = 0; i <= 48; i++) {
      const load = Math.round((0.2 + i * 0.1) * 10) / 10;
      const s = simModel({ sunWm2: 0, loadKW: load }, "outage");
      assert.equal(s.overloaded, false, `load ${load}`);
      assert.equal(s.battDrainKW, Math.round((load / 0.96) * 100) / 100, `drain ${load}`);
      const raw = Math.round((9.6 / load) * 10) / 10;
      if (raw > 24) { assert.equal(s.backupCapped, true); assert.equal(s.backupH, 24); }
      else { assert.equal(s.backupCapped, false); assert.equal(s.backupH, raw, `backup ${load}`); }
    }
    // 9.6 / 0.4 = 24.0 h exactly: shown as 24.0, not as a bound
    assert.equal(simModel({ sunWm2: 0, loadKW: 0.4 }, "outage").backupCapped, false);
    // with the grid up nothing drains in an outage sense, but the drain still follows the same rule
    assert.equal(simModel({ sunWm2: 0, loadKW: 4.8 }, "grid").battDrainKW, 5.0);
    // a charging battery drains nothing
    assert.equal(simModel({}, "grid").battDrainKW, 0);
  });

  it("the Battery readout never misleads: at night in an outage it gives exactly the House load", () => {
    // signed rounding is symmetric, so a draw of x kW always shows as x kW, never 0.1 less
    for (let i = 0; i <= 48; i++) {
      const load = Math.round((0.2 + i * 0.1) * 10) / 10;
      const s = simModel({ sunWm2: 0, loadKW: load }, "outage");
      assert.equal(-s.batteryKW, load, `load ${load}`);
    }
    // grid up with sun: the battery and grid readouts add up with the solar readout to the load within rounding
    for (let g = 0; g <= 1000; g += 10) for (let i = 0; i <= 78; i += 3) {
      const load = Math.round((0.2 + i * 0.1) * 10) / 10;
      const s = simModel({ sunWm2: g, loadKW: load }, "grid");
      assert.ok(Math.abs(s.solarKW + s.gridKW - s.batteryKW - s.loadKW) <= 0.11, `G ${g} load ${load}`);
    }
  });

  it("a battery that is not draining shows backup time as a bound, never a plain number", () => {
    // G 500, load 1.0, outage: the sun covers the house, so the battery charges
    const s = simModel({ sunWm2: 500, loadKW: 1.0 }, "outage");
    assert.equal(s.backupCapped, true);
    assert.equal(s.backupH, SPEC.backupCapH);
    // 10 / 0.2 = 50 h, longer than 24 h: also a bound
    const t = simModel({ sunWm2: 0, loadKW: 0.2 }, "outage");
    assert.equal(t.backupCapped, true);
    assert.equal(t.backupH, 24);
  });

  it("in an outage, sun beyond the house and the battery is turned down", () => {
    // G 1000: 6.97 kW available; load 1.0, battery 5.0, so 0.97 kW is turned down
    const s = simModel({ sunWm2: 1000, loadKW: 1.0 }, "outage");
    assert.equal(s.batteryKW, 5.0);
    assert.equal(s.solarKW, 6.0);
    assert.equal(s.curtailedKW, 1.0);
    assert.equal(s.curtailed, true);
    assert.equal(s.gridKW, 0);
  });

  it("in an outage, a load beyond the sun plus 5 kW shuts the system off", () => {
    // G 0: 5.0 kW can be carried, 5.1 kW (one slider step more) cannot
    assert.equal(simModel({ sunWm2: 0, loadKW: 5.0 }, "outage").overloaded, false);
    const s = simModel({ sunWm2: 0, loadKW: 5.1 }, "outage");
    assert.equal(s.overloaded, true);
    assert.equal(s.powered, false);
    assert.equal(s.batteryKW, 0);
    assert.equal(s.solarKW, 0);
    assert.equal(s.backupH, 0);
  });

  it("clamps bad input and unknown variants", () => {
    const s = simModel({ sunWm2: Number.NaN, loadKW: 9999 }, "nope");
    assert.equal(s.variant, "grid");
    assert.equal(s.sunWm2, 0);
    assert.equal(s.loadKW, SPEC.loadMax);
    const t = simModel({ sunWm2: 5000, loadKW: -3 }, "outage");
    assert.equal(t.sunWm2, 1000);
    assert.equal(t.loadKW, SPEC.loadMin);
    const u = simModel({ sunWm2: "abc", loadKW: Infinity }, "grid");
    assert.equal(u.sunWm2, 0);
    for (const [k, x] of Object.entries(u)) if (typeof x === "number") assert.ok(Number.isFinite(x), k);
    // values snap to the slider grid
    assert.equal(simModel({ sunWm2: 503, loadKW: 0.83 }, "outage").sunWm2, 500);
    assert.equal(simModel({ sunWm2: 0, loadKW: 0.83 }, "outage").loadKW, 0.8);
    assert.equal(simModel({ sunWm2: 0, loadKW: 0.87 }, "outage").loadKW, 0.9);
    assert.equal(simModel({ sunWm2: 0, loadKW: 0.85 }, "outage").loadKW, 0.9);
  });

  it("DC-coupled battery: at the Grid up preset only 2.0 kW leaves the inverter as AC", () => {
    // AC worth 6.974 kW; the battery's 5.0 is charged on the DC side, so 6.974 - 5.0 = 1.974 kW, shown as 2.0
    const s = simModel({}, "grid");
    assert.equal(s.solarKW, 7.0);
    assert.equal(s.batteryKW, 5.0);
    assert.equal(s.invAcKW, 2.0);
    // at the Power outage preset the inverter gives the whole 2.0 kW load, all from the battery
    assert.equal(simModel({}, "outage").invAcKW, 2.0);
  });

  it("the AC out of the inverter always balances the house, the grid and the battery", () => {
    // inverter AC + grid import = house load + grid export, to within the 0.1 kW display rounding
    for (const v of Object.keys(VARIANTS)) for (let g = 0; g <= 1000; g += 50) for (let i = 0; i <= 78; i += 2) {
      const l = Math.round((0.2 + i * 0.1) * 10) / 10;
      const s = simModel({ sunWm2: g, loadKW: l }, v);
      if (s.overloaded) { assert.equal(s.invAcKW, 0); continue; }
      assert.ok(Math.abs(s.invAcKW + s.gridKW - s.loadKW) <= 0.15, `${v} G ${g} load ${l}`);
      assert.ok(s.invAcKW >= 0, `${v} G ${g} load ${l}`);
    }
  });

  it("drawing values stay in range everywhere", () => {
    for (const v of Object.keys(VARIANTS)) for (let g = 0; g <= 1000; g += 100) for (let l = 0.2; l <= 8; l += 0.6) {
      const s = simModel({ sunWm2: g, loadKW: l }, v);
      for (const k of ["sunNorm", "dcNorm", "loadNorm"]) assert.ok(s[k] >= 0 && s[k] <= 1, k);
      for (const k of ["battNorm", "gridNorm"]) assert.ok(s[k] >= -1 && s[k] <= 1, k);
    }
  });
});
