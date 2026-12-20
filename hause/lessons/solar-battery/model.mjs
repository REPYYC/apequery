// Single source of truth for the "solar-battery" lesson: a steady-state power balance for rooftop solar
// panels, an inverter, a home battery and the grid. Imported by model.test.mjs and embedded verbatim into the
// standalone HTML by build.mjs.
//
// Illustrative sizing (one detached house in a cold Canadian climate, not any maker's product):
//   Array: 20 modules of 400 W each = 8.0 kW of DC at standard test conditions (1000 W/m2, cells at 25 C).
//   Cell temperature: Tcell = 20 C + G x 25 / 800. The air is taken to be 20 C, and the cells are taken to run
//     45 C (their nominal operating temperature) at 800 W/m2 in 20 C air, so they warm 25 degrees for each 800 W/m2.
//   Hot cells make less: output drops 0.35 % for each degree the cells are above 25 C.
//     DC = 8.0 kW x G / 1000 x (1 - 0.0035 x (Tcell - 25))
//   Inverter: 96 % of the DC comes out as AC.  AC = DC x 0.96
//     This holds for the panels' DC and for the battery's DC alike. Battery power in this model is counted on the
//     house side of the inverter (the AC it gives the house, or the AC-side surplus it takes in). When the battery
//     gives the house P kW of AC, it drains P / 0.96 kW from its cells. Charging losses are left out.
//   Check at G = 1000: Tcell = 20 + 1000 x 25 / 800 = 51.25 C; 1 - 0.0035 x 26.25 = 0.908125;
//     DC = 8.0 x 0.908125 = 7.265 kW; AC = 7.265 x 0.96 = 6.974 kW, shown as 7.0 kW.
//   Battery: 10 kWh usable in its cells; it takes in or gives the house up to 5 kW (house side).
//     Of a full 10 kWh, 10 x 0.96 = 9.6 kWh reach the house through the inverter.
//
// State of charge (assumptions, stated in the Evidence limits):
//   Grid up: the battery is taken to be part full, so at this moment it can take or give its full 5 kW.
//   Power outage: the model does not track how full the battery is. Backup time is counted from a full
//     battery (10 kWh usable) at the moment the grid fails, and any sun the battery takes is taken to be stored.
//
// Every value describes one moment, held steady: the sunlight and the house load are taken to stay as set.

export const VARIANTS = {
  grid: { label: "Grid up", sunWm2: 1000, loadKW: 1.0, outage: false },
  outage: { label: "Power outage", sunWm2: 0, loadKW: 2.0, outage: true },
};

export const BASE_VARIANT = "grid";

export const SPEC = {
  modules: 20,
  moduleW: 400, // W per module at standard test conditions
  arrayKW: 8.0, // 20 x 400 W
  airC: 20, // assumed outdoor air temperature
  cellRiseCper800: 25, // nominal operating cell temperature 45 C minus 20 C air, at 800 W/m2
  refC: 25, // cell temperature at which the modules are rated
  tempCoef: 0.0035, // share of output lost for each degree above 25 C
  inverterEff: 0.96,
  batteryKWh: 10, // usable energy
  batteryMaxKW: 5, // most the battery can charge or discharge
  backupCapH: 24, // backup times longer than this are shown as a bound
  sunMax: 1000, // W/m2, bright sun on the panels
  loadMin: 0.2,
  loadMax: 8.0,
  loadStep: 0.1, // kW, the House load slider step
};

function clamp(v, lo, hi) {
  const n = Number(v);
  if (!Number.isFinite(n)) return lo;
  return Math.max(lo, Math.min(hi, n));
}
const round1 = (x) => Math.round(x * 10) / 10;
const round2 = (x) => Math.round(x * 100) / 100;
// signed rounding to 0.1: halves round away from zero the same way for both signs (so -0.85 gives -0.9,
// like 0.85 gives 0.9), and it never gives -0
const r1 = (x) => { const v = Math.sign(x) * Math.round(Math.abs(x) * 10) / 10; return v === 0 ? 0 : v; };

/**
 * @param {{ sunWm2?: number, loadKW?: number }} [params]
 * @param {string} [variant]
 */
export function simModel(params = {}, variant = BASE_VARIANT) {
  const name = variant in VARIANTS ? variant : BASE_VARIANT;
  const spec = VARIANTS[name];
  const outage = spec.outage;
  // controls sit on their slider grid: sunlight in steps of 10 W/m2, load in steps of 0.1 kW
  const sunWm2 = Math.round(clamp(params.sunWm2 ?? spec.sunWm2, 0, SPEC.sunMax) / 10) * 10;
  const loadKW = round1(Math.round(clamp(params.loadKW ?? spec.loadKW, SPEC.loadMin, SPEC.loadMax) / SPEC.loadStep) * SPEC.loadStep);

  // Solar: cells warm up in the sun, and warm cells make a little less
  const cellC = SPEC.airC + (sunWm2 * SPEC.cellRiseCper800) / 800;
  const tempFactor = 1 - SPEC.tempCoef * (cellC - SPEC.refC);
  const dcKW = SPEC.arrayKW * (sunWm2 / 1000) * tempFactor;
  const acAvailKW = dcKW * SPEC.inverterEff; // what the inverter could deliver right now

  // Power balance. Positive battery power is charging; positive grid power is taken from the grid.
  let batteryKW = 0, gridKW = 0, solarUsedKW = acAvailKW, curtailedKW = 0, overloaded = false;
  const surplus = acAvailKW - loadKW;
  if (!outage) {
    if (surplus >= 0) {
      // sun covers the house: the extra charges the battery up to 5 kW, the rest goes out to the grid
      batteryKW = Math.min(SPEC.batteryMaxKW, surplus);
      gridKW = -(surplus - batteryKW);
    } else {
      // sun falls short: the battery covers the gap up to 5 kW, the grid covers the rest
      batteryKW = -Math.min(SPEC.batteryMaxKW, -surplus);
      gridKW = -surplus + batteryKW;
    }
  } else if (surplus >= 0) {
    // backup switch open: no grid. Extra sun charges the battery up to 5 kW; the inverter turns the rest down.
    batteryKW = Math.min(SPEC.batteryMaxKW, surplus);
    curtailedKW = surplus - batteryKW;
    solarUsedKW = loadKW + batteryKW;
  } else if (-surplus > SPEC.batteryMaxKW) {
    // more load than the sun plus 5 kW of battery: the system cannot carry it and shuts off
    overloaded = true;
    solarUsedKW = 0;
  } else {
    batteryKW = surplus; // the battery covers the whole gap
  }

  // What leaves the battery's cells: the AC it gives the house, divided by the inverter's 0.96.
  //   e.g. 2.0 kW to the house drains 2.0 / 0.96 = 2.083 kW from the cells.
  const drainKW = batteryKW < 0 ? -batteryKW / SPEC.inverterEff : 0;

  // Backup time, during an outage only: a full 10 kWh battery divided by the rate its cells drain.
  //   backup = 10 / (load from the battery / 0.96) = 9.6 / (load from the battery)
  //   e.g. no sun, 2.0 kW load: 9.6 / 2.0 = 4.8 h.  0.5 kW: 19.2 h.  0.6 kW: 16.0 h.
  // If the battery is not draining, or would last longer than 24 h, the time is shown as a bound.
  let backupH = 0, backupCapped = false;
  if (outage && !overloaded) {
    if (drainKW <= 0) {
      backupH = SPEC.backupCapH; backupCapped = true;
    } else {
      const shown = round1(SPEC.batteryKWh / drainKW);
      backupCapped = shown > SPEC.backupCapH;
      backupH = backupCapped ? SPEC.backupCapH : shown;
    }
  }

  // AC that actually leaves the inverter. The battery is DC-coupled: it charges on the DC side, so its charge
  // never becomes AC, and what it gives the house does.
  //   invAc = solar AC used - battery charge + battery discharge
  //   e.g. Grid up preset: 6.974 - 5.0 = 1.974 kW, shown as 2.0 (the house's 1.0 plus 0.97 sent to the grid)
  const invAcKW = overloaded ? 0 : solarUsedKW - Math.max(0, batteryKW) + Math.max(0, -batteryKW);

  const powered = !overloaded;
  const solarKW = r1(solarUsedKW);
  return {
    variant: name,
    outage,
    sunWm2,
    loadKW,
    cellC: round2(cellC),
    dcKW: round2(overloaded ? 0 : (solarUsedKW / SPEC.inverterEff)),
    dcAvailKW: round2(dcKW),
    solarAvailKW: r1(acAvailKW),
    solarAvail2KW: round2(acAvailKW),
    solarKW,
    invAcKW: r1(invAcKW),
    curtailedKW: r1(curtailedKW),
    curtailed: r1(curtailedKW) > 0,
    batteryKW: r1(batteryKW),
    battDrainKW: round2(drainKW),
    charging: r1(batteryKW) > 0,
    discharging: r1(batteryKW) < 0,
    gridKW: r1(gridKW),
    importing: r1(gridKW) > 0,
    exporting: r1(gridKW) < 0,
    switchOpen: outage,
    overloaded,
    powered,
    backupH,
    backupCapped,
    // 0..1 values for the drawing (battery and grid are signed: + charging or taking from the grid)
    sunNorm: Number((sunWm2 / SPEC.sunMax).toFixed(3)),
    dcNorm: Number(Math.min(1, solarUsedKW / 7).toFixed(3)),
    battNorm: Number((batteryKW / SPEC.batteryMaxKW).toFixed(3)),
    gridNorm: Number(Math.max(-1, Math.min(1, gridKW / 3)).toFixed(3)),
    loadNorm: powered ? Number((loadKW / SPEC.loadMax).toFixed(3)) : 0,
    status: overloaded
      ? "Overloaded, system off"
      : outage
        ? "Outage, running on " + (sunWm2 > 0 ? "sun and battery" : "battery")
        : "Grid up",
  };
}
