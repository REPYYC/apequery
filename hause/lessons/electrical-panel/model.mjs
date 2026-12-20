// Single source of truth for the "electrical-panel" lesson: a steady-state model of one 120 V branch circuit
// (a 15 A breaker feeding an outlet) and of the share of the house's electrical service in use.
// Imported by model.test.mjs and embedded verbatim into the standalone HTML by build.mjs.
//
// Assumptions (illustrative; one detached house, not any maker's product):
//   - The branch circuit runs at 120 V. Current I = P / 120.
//   - It is wired with 14 AWG copper cable. Each conductor has about 8.3 milliohm per metre (copper near 20 C;
//     a warm wire has a little more). Two conductors carry the current, out on the hot and back on the neutral,
//     so the heat in each metre of cable is 2 x I^2 x 0.0083 W. At 12 A: 2 x 144 x 0.0083 = 2.39 W/m.
//     At 25 A: 2 x 625 x 0.0083 = 10.38 W/m.
//   - The breaker is rated 15 A. Canadian practice limits a load that runs for hours to 80 % of the breaker
//     rating: 0.8 x 15 = 12 A, which is 12 x 120 = 1440 W.
//   - Above 15 A the breaker's thermal trip opens after a delay that gets shorter as the overload grows. This
//     model uses an illustrative curve, t = 100 s / ((I / 15)^2 - 1): about 2 minutes at 1.35 times the rating,
//     33 s at twice the rating. It is not any standard's table and not any maker's curve.
//   - Between the rating and 1.35 times the rating a real breaker may take a long time to trip, or may not trip
//     at all. There the readout gives no time, only that it may trip slowly or not at all. The curve's value is
//     still returned as tripSec, but it is shown only from 1.35 times the rating up.
//   - A short circuit, with hundreds of amps, trips the breaker at once through its magnetic trip. The sliders
//     cannot make a short circuit, so the model does not compute it.
//   - The service runs at 240 V between its two hot legs, 120 V from each leg to neutral. The loads are assumed
//     to be balanced across the two legs, so each leg carries the house load / 240 V. The service rating is
//     200 A in the newer house and 100 A in the older house.
//   - Service in use (%) = house load in W / (240 x rating) x 100, where the house load is the rest of the house
//     plus this circuit while it runs. Example: (8000 + 1200) / (240 x 200) x 100 = 19.2 %.

export const VARIANTS = {
  newer: { label: "Newer house, 200 A service", ratingA: 200, loadW: 1200, houseKW: 8 },
  older: { label: "Older house, 100 A service", ratingA: 100, loadW: 1200, houseKW: 8 },
};

export const BASE_VARIANT = "newer";

export const SPEC = {
  volts: 120, // branch circuit voltage, hot to neutral
  legVolts: 240, // service voltage, hot leg to hot leg
  ohmPerM: 0.0083, // 14 AWG copper, ohm per metre of one conductor
  breakerA: 15, // branch breaker rating
  continuousShare: 0.8, // most of the rating a load may use for hours
  tripK: 100, // s, constant of the illustrative thermal-trip curve t = K / ((I / In)^2 - 1)
  sureTripRatio: 1.35, // below this many times the rating the model gives no trip time
  loadMaxW: 3000, // slider range of the plugged-in load
  houseMaxKW: 20, // slider range of the rest of the house
  fullHeatWpm: 2 * 25 * 25 * 0.0083, // cable heat at the top of the slider (25 A): 10.375 W/m
};

function clamp(v, lo, hi) {
  const n = Number(v);
  if (!Number.isFinite(n)) return lo;
  return Math.max(lo, Math.min(hi, n));
}
// Round half up at the given number of decimals. The scaled value is first cleaned to 12 significant digits, so a
// value such as 28.25 that floating point holds as 28.249999... still rounds up to 28.3.
const roundTo = (x, digits) => {
  const f = 10 ** digits;
  return Math.round(Number((x * f).toPrecision(12))) / f;
};
const round1 = (x) => roundTo(x, 1);
const round2 = (x) => roundTo(x, 2);

/**
 * @param {{ loadW?: number, houseKW?: number }} [params]
 * @param {string} [variant]
 */
export function simModel(params = {}, variant = BASE_VARIANT) {
  const name = variant in VARIANTS ? variant : BASE_VARIANT;
  const spec = VARIANTS[name];
  // inputs snapped to the slider grids: 60 W steps and 0.5 kW steps
  const loadW = Math.round(clamp(params.loadW ?? spec.loadW, 0, SPEC.loadMaxW) / 60) * 60;
  const houseKW = Math.round(clamp(params.houseKW ?? spec.houseKW, 0, SPEC.houseMaxKW) * 2) / 2;

  // branch circuit: I = P / V
  const current = loadW / SPEC.volts;
  // heat in the cable: two current-carrying conductors, each I^2 x R per metre
  const heatWpm = 2 * current * current * SPEC.ohmPerM;

  const limitA = SPEC.continuousShare * SPEC.breakerA; // 12 A
  const overHours = current > limitA + 1e-9; // more than the breaker should carry for hours
  const overRating = current > SPEC.breakerA + 1e-9; // more than the breaker's rating: it will trip
  const ratio = current / SPEC.breakerA;
  const tripSec = overRating ? Math.round(SPEC.tripK / (ratio * ratio - 1)) : 0;
  // from 1.35 times the rating up the trip is sure; just over the rating it may be slow or may not happen
  const tripSure = overRating && ratio >= SPEC.sureTripRatio - 1e-9;

  let breakerText;
  if (loadW === 0) breakerText = "no load";
  else if (overRating && !tripSure) breakerText = "may trip slowly or not at all";
  else if (overRating) breakerText = tripSec < 120 ? `trips in about ${tripSec} s` : `trips in about ${Math.round(tripSec / 60)} min`;
  else if (overHours) breakerText = "holds, not for hours";
  else breakerText = "holds for hours";

  // service: rest of the house plus this circuit, balanced over two 120 V legs
  const totalW = houseKW * 1000 + loadW;
  const servicePct = round1((totalW / (SPEC.legVolts * spec.ratingA)) * 100);
  const legAmps = round1(totalW / SPEC.legVolts);

  return {
    variant: name,
    loadW,
    houseKW,
    ratingA: spec.ratingA,
    amps: round1(current),
    cableWpm: round1(heatWpm),
    limitA,
    limitW: limitA * SPEC.volts,
    overHours,
    overRating,
    tripSec,
    tripSure,
    breakerText,
    totalKW: round2(totalW / 1000),
    legAmps,
    servicePct,
    // normalised values for the scene
    loadNorm: round2(loadW / SPEC.loadMaxW),
    currentNorm: round2(current / 25),
    heatNorm: round2(Math.min(1, heatWpm / SPEC.fullHeatWpm)),
    serviceNorm: round2(Math.min(1, servicePct / 100)),
  };
}
