// Single source of truth for the "furnace-he" lesson: a steady-state energy balance for a two-stage condensing
// gas furnace. Imported by model.test.mjs and embedded verbatim into the standalone HTML by build.mjs.
//
// Illustrative sizing (one mid-sized house furnace, not any maker's product):
//   rated gas input 23.4 kW (80,000 BTU/h), steady efficiency 96 %, rated airflow 0.66 m3/s (about 1,400 CFM),
//   return air at 20 C, limit switch opening at 75 C leaving-air temperature.

export const VARIANTS = {
  high: { label: "High stage", firingPct: 100, airflowPct: 100 },
  low: { label: "Low stage", firingPct: 65, airflowPct: 70 },
};

export const BASE_VARIANT = "high";

export const SPEC = {
  ratedInputKW: 23.4, // 80,000 BTU/h
  efficiency: 0.96, // share of the gas's heat that ends up in the house air
  ratedAirM3s: 0.66, // about 1,400 CFM
  airDensity: 1.2, // kg/m3
  airCp: 1.006, // kJ/(kg K)
  returnTempC: 20,
  limitTempC: 75, // leaving-air temperature at which the limit switch opens
  gasMJperM3: 37.3, // higher heating value of natural gas
  waterKgPerM3Gas: 1.53, // CH4 + 2 O2 -> CO2 + 2 H2O: 36 g water per 16 g methane, 0.68 kg methane per m3
  condensedShare: 0.65, // share of that water vapour that condenses; consistent with exhaust near 36 C and 96 % efficiency
};

function clamp(v, lo, hi) {
  const n = Number(v);
  if (!Number.isFinite(n)) return lo;
  return Math.max(lo, Math.min(hi, n));
}
const round1 = (x) => Math.round(x * 10) / 10;

/**
 * @param {{ firingPct?: number, airflowPct?: number }} [params]
 * @param {string} [variant]
 */
export function simModel(params = {}, variant = BASE_VARIANT) {
  const name = variant in VARIANTS ? variant : BASE_VARIANT;
  const spec = VARIANTS[name];
  const firingPct = Math.round(clamp(params.firingPct ?? spec.firingPct, 40, 100));
  const airflowPct = Math.round(clamp(params.airflowPct ?? spec.airflowPct, 40, 100));

  const inputKW = SPEC.ratedInputKW * (firingPct / 100);
  const usefulKW = inputKW * SPEC.efficiency;
  const airKgS = SPEC.ratedAirM3s * SPEC.airDensity * (airflowPct / 100);
  // Temperature the air would leave at with the burner lit: Q = m * cp * dT
  const tempRiseC = round1(usefulKW / (airKgS * SPEC.airCp));
  const supplyTempC = round1(SPEC.returnTempC + tempRiseC);
  const limitOpen = supplyTempC >= SPEC.limitTempC;
  const burnerOn = !limitOpen;

  const gasM3h = (inputKW * 3.6) / SPEC.gasMJperM3;
  const condensateLph = burnerOn ? round1(gasM3h * SPEC.waterKgPerM3Gas * SPEC.condensedShare) : 0;

  return {
    variant: name,
    firingPct,
    airflowPct,
    inputKW: round1(inputKW),
    efficiencyPct: Math.round(SPEC.efficiency * 100),
    ventLossPct: Math.round((1 - SPEC.efficiency) * 100),
    heatKW: burnerOn ? round1(usefulKW) : 0,
    tempRiseC,
    supplyTempC,
    limitOpen,
    burnerOn,
    // exhaust leaves cool enough for plastic pipe; a little warmer at high fire. A separate illustrative
    // formula, not an output of the energy balance.
    exhaustTempC: burnerOn ? Math.round(28 + 0.08 * firingPct) : SPEC.returnTempC,
    condensateLph,
    flameNorm: burnerOn ? Number((firingPct / 100).toFixed(2)) : 0,
    blowerNorm: Number((airflowPct / 100).toFixed(2)),
    status: limitOpen ? "Limit open, burner off" : "Heating",
  };
}
