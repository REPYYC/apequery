// Single source of truth for the "well-pump" lesson: a steady-state model of a private well pump that fills a
// bladder pressure tank, while the house draws water at a steady rate. Imported by model.test.mjs and embedded
// verbatim into the standalone HTML by build.mjs.
//
// Illustrative sizing (one acreage house near Calgary, not any maker's product):
//   Pump: a submersible pump near the bottom of a drilled well. It is taken to move a steady 40 L/min while it
//     runs, across the whole switch range. Check that this is believable for a pump of about 0.75 kW:
//     water level about 30 m down plus about 36 m of head for 350 kPa in the basement = about 66 m of lift.
//     40 L/min = 0.000667 m3/s; 1000 kg/m3 x 9.81 x 66 m x 0.000667 m3/s = 432 W of useful work, about
//     35 to 45 percent of the 1.0 to 1.2 kW that a motor rated 0.75 kW draws.
//   The 120 L tank is on the small side for a 40 L/min pump: the healthy tank's drawdown of 31.7 L is under a
//     minute of pump flow, so each run lasts under a minute. Said in the Evidence limits.
//   Pressure switch: cut-in 280 kPa (the pump starts), cut-out 420 kPa (the pump stops). Gauge pressures.
//   Relief valve: opens at 520 kPa if the switch ever fails to stop the pump.
//   Tank: 120 L inside the steel shell. Air is trapped between the shell and a rubber bladder that holds the water.
//     Recommended air charge, set with the tank empty of water: a little below cut-in, 265 kPa here.
//   Air pressure outdoors: about 89 kPa at Calgary's height of about 1,050 m. Boyle's law needs absolute
//     pressure, so 89 kPa is added to every gauge reading: absolute = gauge + 89.
//
// Boyle's law: for air kept at one temperature, absolute pressure x volume stays the same.
//   With the tank empty of water the air fills all 120 L at the air charge P0.
//   At any higher gauge pressure p the air is squeezed to 120 x (P0 + 89) / (p + 89) litres, and the rest of the
//   tank holds water. Below P0 the bladder is empty and the air cannot spread any further.
//   Drawdown: the water the tank pushes out as the pressure falls from cut-out to cut-in, between pump starts.
//     drawdown = 120 x (P0 + 89) x (1 / (max(cut-in, P0) + 89) - 1 / (cut-out + 89))
//     healthy tank, P0 = 265: 120 x 354 x (1 / 369 - 1 / 509) = 42,480 x 0.00074539 = 31.66, shown as 31.7 L
//
// One cycle, with the house drawing a steady q L/min and the pump moving Qp = 40 L/min while it runs:
//   pump off: the tank alone supplies the house, so the rest lasts drawdown / q minutes
//   pump on:  the tank fills at Qp - q while the house still draws q, so the run lasts drawdown / (Qp - q) minutes
//   starts an hour = 60 / (rest + run) = 60 x q x (Qp - q) / (drawdown x Qp)
//   healthy tank at 6 L/min: 60 x 6 x 34 / (31.7 x 40) = 12,240 / 1,268 = 9.65, shown as 9.7
// The water use slider stays below the pump's 40 L/min, so the pump always catches up and stops.
// Starts an hour are largest when q is half of Qp (20 L/min), because then rest and run are equal.

export const VARIANTS = {
  healthy: { label: "Healthy tank", useLpm: 6, airChargeKPa: 265 },
  waterlogged: { label: "Waterlogged tank", useLpm: 6, airChargeKPa: 100 },
};

export const BASE_VARIANT = "healthy";

export const SPEC = {
  atmKPa: 89, // air pressure at about 1,050 m
  cutInKPa: 280, // the switch starts the pump when the pressure falls to this
  cutOutKPa: 420, // the switch stops the pump when the pressure rises to this
  reliefKPa: 520, // the relief valve opens at this
  tankLitres: 120, // inside volume of the tank shell
  pumpLpm: 40, // what the pump moves while it runs (assumed steady over the switch range)
  recommendedChargeKPa: 265, // a little below cut-in, set with the tank empty of water
  shortCycleStartsPerHour: 20, // more starts than this in an hour counts as short cycling in this lesson
  useMaxLpm: 30,
  chargeMaxKPa: 275,
};

function clamp(v, lo, hi) {
  const n = Number(v);
  if (!Number.isFinite(n)) return lo;
  return Math.max(lo, Math.min(hi, n));
}
const round1 = (x) => Math.round(x * 10) / 10;

// Litres of air in the tank at gauge pressure p, for an air charge of chargeKPa (Boyle's law, absolute pressures).
export function airLitres(p, chargeKPa) {
  const pp = Math.max(p, chargeKPa);
  return (SPEC.tankLitres * (chargeKPa + SPEC.atmKPa)) / (pp + SPEC.atmKPa);
}

/**
 * @param {{ useLpm?: number, airChargeKPa?: number }} [params]
 * @param {string} [variant]
 */
export function simModel(params = {}, variant = BASE_VARIANT) {
  const name = variant in VARIANTS ? variant : BASE_VARIANT;
  const preset = VARIANTS[name];
  const useLpm = Math.round(clamp(params.useLpm ?? preset.useLpm, 1, SPEC.useMaxLpm));
  // 5 kPa steps, 0 to 275: always below cut-in, so the tank always holds some air to push with
  const airChargeKPa = Math.round(clamp(params.airChargeKPa ?? preset.airChargeKPa, 0, SPEC.chargeMaxKPa) / 5) * 5;

  // Water in the tank at each end of the swing (litres), and the drawdown between them
  const airAtCutOut = airLitres(SPEC.cutOutKPa, airChargeKPa);
  const airAtCutIn = airLitres(SPEC.cutInKPa, airChargeKPa);
  const waterAtCutOut = SPEC.tankLitres - airAtCutOut;
  const waterAtCutIn = SPEC.tankLitres - airAtCutIn;
  // shown to 0.1 L, and every time below is worked from the drawdown as shown
  const drawdownL = round1(airAtCutIn - airAtCutOut);

  const restMin = drawdownL / useLpm; // pump off, the tank alone feeds the house
  const runMin = drawdownL / (SPEC.pumpLpm - useLpm); // pump on, the tank refills
  const cycleMin = restMin + runMin;
  const startsPerHour = round1(60 / cycleMin);
  // compared as shown on screen, so the readout and the challenge cannot disagree
  const shortCycling = startsPerHour > SPEC.shortCycleStartsPerHour;

  return {
    variant: name,
    useLpm,
    airChargeKPa,
    cutInKPa: SPEC.cutInKPa,
    cutOutKPa: SPEC.cutOutKPa,
    reliefKPa: SPEC.reliefKPa,
    pumpLpm: SPEC.pumpLpm,
    waterAtCutOutL: round1(waterAtCutOut),
    waterAtCutInL: round1(waterAtCutIn),
    drawdownL,
    runSec: Math.round(runMin * 60),
    restMin: round1(restMin),
    startsPerHour,
    shortCycling,
    chargeLow: airChargeKPa < SPEC.recommendedChargeKPa - 20,
    // 0..1 values for the drawing
    fullNorm: Number((waterAtCutOut / SPEC.tankLitres).toFixed(3)), // water share of the tank at cut-out
    lowNorm: Number((waterAtCutIn / SPEC.tankLitres).toFixed(3)), // water share of the tank at cut-in
    runShare: Number((runMin / cycleMin).toFixed(3)), // share of each cycle the pump runs
    useNorm: Number((useLpm / SPEC.useMaxLpm).toFixed(3)),
    status: shortCycling ? "Short cycling" : "Normal cycling",
  };
}
