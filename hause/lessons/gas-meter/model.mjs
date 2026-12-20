// Single source of truth for the "gas-meter" lesson: a steady-state model of the low-pressure gas piping in a
// house, from the meter outlet to the farthest appliance. Imported by model.test.mjs and embedded verbatim into
// the standalone HTML by build.mjs.
//
// Illustrative sizing (one detached house in a cold Canadian climate, not any maker's product):
//
//   Gas flow. Every appliance has an input rating: the energy it burns in an hour, in kW. Natural gas holds
//   about 37.4 MJ in each cubic metre, which is 37.4 / 3.6 = 10.4 kWh per m3. So
//       flow (m3/h) = total input running (kW) / 10.4 (kWh/m3)
//     Typical inputs used here: furnace 26 kW, water heater 12 kW, range 19 kW (every burner and the oven on),
//     fireplace 9 kW.
//     Furnace and water heater: 26 + 12 = 38 kW -> 38 / 10.4 = 3.654 m3/h, shown as 3.65.
//     Furnace, water heater and range: 26 + 12 + 19 = 57 kW -> 57 / 10.4 = 5.481 m3/h, shown as 5.48.
//
//   Meter speed. 1 m3 is 1000 L, so litres a minute = m3/h x 1000 / 60. 3.654 m3/h -> 60.9 L/min, shown as 61.
//
//   House pressure. The regulator holds the meter outlet at 1.75 kPa (about 7 inches of water), a common
//   house pressure. The model holds it there at every flow.
//
//   Pressure drop along the main run. Gas loses pressure to friction as it moves along the pipe. For low-pressure
//   gas in steel pipe the model uses the usual shape of a pipe-sizing formula:
//       drop (kPa) = c x L x Q^1.8 / D^4.8
//     L = run length from the meter to the farthest appliance (m), Q = flow (m3/h), D = inside diameter (mm).
//     c is chosen so that a 3/4 inch steel pipe (inside diameter 20.9 mm), 15 m long, carries 4.3 m3/h with a
//     drop of 0.125 kPa. That is close to what common sizing tables list for that size and length.
//       c = 0.125 x 20.9^4.8 / (15 x 4.3^1.8) = 0.125 x 2,171,212 / (15 x 13.812) = 1310.0
//     A 1 inch steel pipe has an inside diameter of 26.6 mm.
//     The model treats the whole run as one size and leaves out the extra length that elbows and tees add.
//
//   Pressure at the farthest appliance = 1.75 - drop. Both are shown to 0.001 kPa, and the farthest pressure is
//   worked out from the rounded drop, so the two readouts always add up to 1.75.
//
//   Design limit (illustrative): a common rule keeps the drop from the meter to the farthest appliance at or
//   under 0.125 kPa, so the farthest appliance gets at least 1.75 - 0.125 = 1.625 kPa.
//
//   Worked cases:
//     3/4 inch, 38 kW, 15 m: 1310.0 x 15 x 3.654^1.8 / 20.9^4.8 = 19,650 x 10.30 / 2,171,212 = 0.0932 kPa,
//       shown as 0.093; farthest 1.75 - 0.093 = 1.657 kPa.
//     1 inch, 57 kW, 15 m: 26.6^4.8 = 6,909,265; 5.481^1.8 = 21.38; 19,650 x 21.38 / 6,909,265 = 0.0608 kPa,
//       shown as 0.061; farthest 1.689 kPa.
//     3/4 inch, 15 m: 44 kW gives 4.231 m3/h and a drop of 0.121 kPa (farthest 1.629). 45 kW gives 4.327 m3/h
//       and 0.126 kPa (farthest 1.624), under 1.625. So 44 kW is the most this run carries.

export const VARIANTS = {
  three4: { label: "3/4 inch main run", inputKW: 38, runM: 15 },
  one: { label: "1 inch main run", inputKW: 57, runM: 15 },
};

export const BASE_VARIANT = "three4";

export const SPEC = {
  gasKWhPerM3: 10.4, // about 37.4 MJ/m3
  outletKPa: 1.75, // house pressure at the meter outlet, held by the regulator
  minFarKPa: 1.625, // illustrative design limit: 1.75 - 0.125
  frictionC: 1310.0, // kPa mm^4.8 / (m (m3/h)^1.8), see above
  insideDiameterMm: { three4: 20.9, one: 26.6 },
  pipeInch: { three4: 0.75, one: 1 },
  inputMinKW: 10,
  inputMaxKW: 80,
  runMinM: 3,
  runMaxM: 40,
  appliancesKW: { furnace: 26, waterHeater: 12, range: 19, fireplace: 9 },
};

function clamp(v, lo, hi) {
  const n = Number(v);
  if (!Number.isFinite(n)) return lo;
  return Math.max(lo, Math.min(hi, n));
}
const round2 = (x) => Math.round(x * 100) / 100;
const round3 = (x) => Math.round(x * 1000) / 1000;

// drop in kPa for a total input (kW), a run length (m) and an inside diameter (mm), rounded to 0.001
function dropFor(inputKW, runM, idMm) {
  const q = inputKW / SPEC.gasKWhPerM3;
  return round3((SPEC.frictionC * runM * Math.pow(q, 1.8)) / Math.pow(idMm, 4.8));
}
const farFor = (dropKPa) => round3(SPEC.outletKPa - dropKPa);

/**
 * @param {{ inputKW?: number, runM?: number }} [params]
 * @param {string} [variant]
 */
export function simModel(params = {}, variant = BASE_VARIANT) {
  const name = variant in VARIANTS ? variant : BASE_VARIANT;
  const preset = VARIANTS[name];
  // sliders: whole kilowatts and whole metres
  const inputKW = Math.round(clamp(params.inputKW ?? preset.inputKW, SPEC.inputMinKW, SPEC.inputMaxKW));
  const runM = Math.round(clamp(params.runM ?? preset.runM, SPEC.runMinM, SPEC.runMaxM));
  const idMm = SPEC.insideDiameterMm[name];

  const flowRaw = inputKW / SPEC.gasKWhPerM3;
  const flowM3h = round2(flowRaw);
  const meterLpm = Math.round((flowRaw * 1000) / 60);
  const dropKPa = dropFor(inputKW, runM, idMm);
  const farKPa = farFor(dropKPa);
  const farOk = farKPa >= SPEC.minFarKPa;
  // would one more kilowatt on this run push the farthest appliance under the limit?
  const oneMoreTooMuch = farFor(dropFor(inputKW + 1, runM, idMm)) < SPEC.minFarKPa;
  // the most whole kilowatts this run carries at this length while keeping the limit (may be past the slider)
  let maxKW = 0;
  while (maxKW < 400 && farFor(dropFor(maxKW + 1, runM, idMm)) >= SPEC.minFarKPa) maxKW += 1;

  return {
    variant: name,
    inputKW,
    runM,
    pipeInch: SPEC.pipeInch[name],
    idMm,
    flowM3h,
    meterLpm,
    outletKPa: SPEC.outletKPa,
    dropKPa,
    farKPa,
    minFarKPa: SPEC.minFarKPa,
    farOk,
    oneMoreTooMuch,
    maxKW,
    rangeOnGas: name === "one", // the older house (3/4 inch run) has an electric range
    // 0..1 values for the animation
    flowNorm: Number(clamp(flowRaw / (SPEC.inputMaxKW / SPEC.gasKWhPerM3), 0, 1).toFixed(3)),
    starveNorm: Number(clamp((SPEC.minFarKPa - farKPa) / 0.2, 0, 1).toFixed(3)),
    status: farOk ? "Farthest appliance has enough pressure" : "Pressure too low at the farthest appliance",
  };
}
