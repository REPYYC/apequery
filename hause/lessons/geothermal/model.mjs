// Single source of truth for the "geothermal" lesson: a steady-state balance for a ground-source heat pump that
// heats a house with warm air, fed by a closed loop of plastic pipe in the ground. Imported by model.test.mjs and
// embedded verbatim into the standalone HTML by build.mjs.
//
// Illustrative sizing (one detached house in Calgary, not any maker's product):
//
//   Heat load Q. The heat the house needs on a cold winter day, in kW. While it runs, the heat pump is taken to be big
//   enough to deliver all of it, at any load on the slider (a real heat pump has a set size, and backup heat covers
//   the rest). In this model the backup heat takes over only after the low-temperature stop described below.
//   Preset 10 kW.
//
//   Loop length L. For the vertical loop, the total depth of the boreholes (three bores of 60 m = 180 m). For the
//   horizontal loop, the total length of all the trenches (400 m at the preset; a real horizontal loop uses
//   several trenches, and the drawing shows one of them). Each bore or trench holds a pipe going out
//   and a pipe coming back, so there is about twice as much pipe as loop length.
//
//   Ground. The undisturbed ground the loop sits in, in late winter:
//     vertical bores, deep down:          7 C   (assumed for Calgary)
//     horizontal trench, about 2 m down:  2 C   (assumed; the shallow ground has been cooled by the winter)
//
//   Loop conductance k. How much heat the ground gives the loop for each metre of loop length and each degree the
//   loop water is colder than the ground, in W per metre per degree:
//     vertical: 4 W/(m K) for each metre of borehole        (assumed)
//     horizontal: 3 W/(m K) for each metre of trench       (assumed, lower: shallower, drier, colder ground)
//
//   Heat pump. Refrigerant boils 5 degrees below the loop water coming in (Te = EWT - 5 C) and condenses at 45 C
//   to heat the house air. The heat pump reaches half of the ideal (Carnot) heating COP:
//       COP = 0.5 x Tc / (Tc - Te), temperatures in kelvin, Tc = 45 + 273.15 = 318.15 K
//   Electricity in = Q / COP. This is the heat pump only: the loop pumps and the blower are not counted. Heat taken from the ground Qg = Q - Q / COP = Q x (1 - 1 / COP).
//
//   Loop water. EWT (entering water temperature) is the loop water coming back from the ground into the heat pump.
//   The ground can only give heat if the water is colder than the ground:
//       Qg = k x L x (Tground - EWT)    so    EWT = Tground - Qg / (k x L)
//
//   Closed form. COP depends on EWT and EWT depends on COP. Write x = 1 / COP and D = Q / (k x L) in kelvin, and
//   Tg' = Tground - 5 + 273.15. Then Te = Tg' - D x (1 - x), and 1 / COP = (Tc - Te) / (0.5 x Tc), which gives
//       x = (Tc - Tg' + D) / (0.5 x Tc + D)
//   Check, vertical, Q = 10 kW, L = 180 m:
//       D = 10,000 / (4 x 180) = 13.889 K, Tg' = 7 - 5 + 273.15 = 275.15 K
//       x = (318.15 - 275.15 + 13.889) / (159.075 + 13.889) = 56.889 / 172.964 = 0.32890, COP = 3.040
//       Qg = 10 x (1 - 0.32890) = 6.711 kW, EWT = 7 - 6,711 / 720 = 7 - 9.321 = -2.32 C, shown as -2.3 C
//       Electricity = 10 x 0.32890 = 3.289 kW, shown as 3.29 kW
//
//   Loop flow and the water leaving the heat pump. The flow centre moves 0.05 L/s for each kW of heat load (about
//   0.5 L/s, or 30 L/min, at 10 kW). The loop holds water with antifreeze: 1.02 kg per litre, 3.9 kJ/(kg K).
//       drop = Qg / (0.05 x Q x 1.02 x 3.9)    at the preset 6.711 / (0.5 x 1.02 x 3.9) = 6.711 / 1.989 = 3.37 K
//   so the water leaves the heat pump at -2.32 - 3.37 = -5.69 C, shown as -5.7 C. The refrigerant at -7.32 C is
//   1.6 degrees colder than the coldest loop water, as it must be to take heat from it.
//
//   Low-temperature stop. To keep the loop water far from freezing, the heat pump stops if the water leaving it
//   would fall below -9 C (an illustrative setting for a loop with antifreeze). In this steady-state model the
//   electric backup heat then carries the whole load, at 1 kW of heat for each kW of electricity. A real heat pump
//   would restart and stop again; the model shows only the stopped state.
//
//   Design limit. A designer keeps the loop water coming back at or above a limit, here -1 C (illustrative).
//   The loop water is rounded to 0.1 C, and every comparison with the limit uses that rounded value, exactly as the
//   readout shows it, so the readout and the challenge cannot disagree. (-1.02 C shows as -1.0 C and counts as
//   meeting the limit.)

export const VARIANTS = {
  vertical: { label: "Vertical bores", groundC: 7, wPerMK: 4, heatLoadKW: 10, loopM: 180 },
  horizontal: { label: "Horizontal loop", groundC: 2, wPerMK: 3, heatLoadKW: 10, loopM: 400 },
};

export const BASE_VARIANT = "vertical";

export const SPEC = {
  condenseC: 45, // refrigerant condensing temperature while heating the house air
  approachK: 5, // refrigerant boils this many degrees below the loop water coming in
  carnotShare: 0.5, // share of the ideal heating COP the heat pump reaches
  limitC: -1, // illustrative design limit for the loop water coming back
  stopC: -9, // the heat pump stops if the water leaving it would be colder than this (illustrative)
  flowLpsPerKW: 0.05, // loop flow for each kW of heat load
  fluidKgPerL: 1.02, // water with antifreeze
  fluidCp: 3.9, // kJ/(kg K)
  loadMin: 4, loadMax: 14, loadStep: 0.5,
  loopMin: 100, loopMax: 800, loopStep: 10,
};

const K = 273.15;

function clamp(v, lo, hi) {
  const n = Number(v);
  if (!Number.isFinite(n)) return lo;
  return Math.max(lo, Math.min(hi, n));
}
const snap = (v, step) => Math.round(v / step) * step;
const round1 = (x) => Math.round(x * 10) / 10;
const round2 = (x) => Math.round(x * 100) / 100;

// The physics for one load (kW) and one loop length (m) in one variant. Unrounded.
function solve(loadKW, loopM, spec) {
  const Q = loadKW * 1000; // W
  const kL = spec.wPerMK * loopM; // W per degree for the whole loop
  const D = Q / kL; // K
  const Tc = SPEC.condenseC + K;
  const TgP = spec.groundC - SPEC.approachK + K;
  const x = (Tc - TgP + D) / (SPEC.carnotShare * Tc + D); // 1 / COP
  const groundW = Q * (1 - x);
  const ewt = spec.groundC - groundW / kL;
  const flowLps = SPEC.flowLpsPerKW * loadKW;
  const dropK = groundW / 1000 / (flowLps * SPEC.fluidKgPerL * SPEC.fluidCp);
  return { x, cop: 1 / x, groundKW: groundW / 1000, elecKW: loadKW * x, ewt, evapC: ewt - SPEC.approachK, flowLps, dropK, leaveC: ewt - dropK };
}

// stops on low temperature, compared as shown (rounded to 0.1 C)
const stops = (r) => round1(r.leaveC) < SPEC.stopC;
// meets the design limit while running, compared as shown (rounded to 0.1 C)
const meetsLimit = (r) => !stops(r) && round1(r.ewt) >= SPEC.limitC;

/**
 * @param {{ heatLoadKW?: number, loopM?: number }} [params]
 * @param {string} [variant]
 */
export function simModel(params = {}, variant = BASE_VARIANT) {
  const name = variant in VARIANTS ? variant : BASE_VARIANT;
  const spec = VARIANTS[name];
  const heatLoadKW = snap(clamp(params.heatLoadKW ?? spec.heatLoadKW, SPEC.loadMin, SPEC.loadMax), SPEC.loadStep);
  const loopM = snap(clamp(params.loopM ?? spec.loopM, SPEC.loopMin, SPEC.loopMax), SPEC.loopStep);

  const r = solve(heatLoadKW, loopM, spec);
  const stopped = stops(r);
  const meets = meetsLimit(r);
  // the shortest loop on the slider that meets the limit at this load: this one does, one step shorter does not
  const shorter = loopM - SPEC.loopStep;
  const atShortest = meets && (shorter < SPEC.loopMin || !meetsLimit(solve(heatLoadKW, shorter, spec)));
  // Stopped: no heat from the ground, the backup heat gives the whole load, 1 kW of heat per kW of electricity.
  // The loop water numbers are then the ones the heat pump would have reached had it kept running.

  return {
    variant: name,
    heatLoadKW,
    loopM,
    groundC: spec.groundC,
    wPerMK: spec.wPerMK,
    limitC: SPEC.limitC,
    stopC: SPEC.stopC,
    stopped,
    backupOn: stopped,
    ewtC: round1(r.ewt),
    ewtRawC: Math.round(r.ewt * 1000) / 1000,
    meetsLimit: meets,
    atShortest,
    cop: stopped ? 1 : round2(r.cop),
    elecKW: stopped ? heatLoadKW : round2(r.elecKW),
    groundKW: stopped ? 0 : round2(r.groundKW),
    evapC: round1(r.evapC),
    leaveC: round1(r.leaveC),
    dropC: round1(r.dropK),
    flowLpm: round1(r.flowLps * 60),
    pipeM: 2 * loopM, // one pipe out and one back in every bore or trench
    // 0..1 values for the drawing
    loadNorm: Number((heatLoadKW / SPEC.loadMax).toFixed(3)),
    runNorm: stopped ? 0 : 1,
    status: stopped ? "Heat pump stopped, backup heat on" : meets ? "Loop water at or above the limit" : "Loop water below the limit",
  };
}
