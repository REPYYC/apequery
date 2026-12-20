// Single source of truth for the "hrv" lesson: a steady-state sensible heat balance for a heat recovery
// ventilator (HRV) with a cross-flow core. Imported by model.test.mjs and embedded verbatim into the standalone
// HTML by build.mjs.
//
// Illustrative sizing (one whole-house unit for a detached house, not any maker's product):
//   airflow 20 to 100 L/s in each direction, 60 L/s at the rated point;
//   the two fans move the same flow (balanced), so the same mass of air goes each way;
//   sensible effectiveness 75 % at 60 L/s, falling by 1 point for each 10 L/s above that and rising by the
//   same amount below it (slower air spends longer in the core);
//   indoor air at 21 C; frost control starts at -10 C outdoors.
//
// The balance, with equal mass flow m (kg/s) and equal specific heat on both sides:
//   supply temperature  = outdoor + effectiveness x (indoor - outdoor)
//   exhaust temperature = indoor  - effectiveness x (indoor - outdoor)      (what the fresh air gains, the stale air loses)
//   heat recovered      = m x 1.006 kJ/(kg K) x (supply temperature - outdoor)
//   heat without a core = m x 1.006 kJ/(kg K) x (indoor - outdoor)          (what the furnace would have to add)
//   share recovered     = heat recovered / heat without a core = effectiveness
// Heat given off by water condensing in the core is left out, so the real exhaust leaves a little warmer than
// the number here. That is one reason the frost set point (-10 C) is colder than the outdoor temperature at
// which this exhaust number first passes 0 C (about -5 to -9 C, depending on airflow).

export const VARIANTS = {
  winter: { label: "Winter", outdoorC: -5, airflowLs: 60 },
  summer: { label: "Summer", outdoorC: 25, airflowLs: 60 },
};

export const BASE_VARIANT = "winter";

export const SPEC = {
  indoorC: 21, // house air, both seasons
  ratedFlowLs: 60, // each direction
  ratedEffectiveness: 0.75, // sensible, at the rated flow
  effectivenessPerLs: 0.001, // lost for each L/s above the rated flow, gained for each L/s below it
  airDensity: 1.2, // kg/m3, standard air, used for both streams
  airCp: 1.006, // kJ/(kg K)
  defrostStartC: -10, // outdoor temperature at or below which the unit runs defrost cycles
  defrostBasePct: 10, // share of the time spent defrosting at -10 C
  defrostPctPerDegree: 0.6, // extra share for each degree colder than -10 C (25 % at -35 C)
  indoorDewPointC: 5, // 21 C air at about 35 % relative humidity, a typical winter house
  outdoorMinC: -35,
  outdoorMaxC: 30,
  flowMinLs: 20,
  flowMaxLs: 100,
  flowStepLs: 10,
};

// a finite number inside [lo, hi]; anything that is not a finite number falls back to `fallback`
function clamp(v, lo, hi, fallback) {
  const n = typeof v === "number" ? v : Number.NaN;
  if (!Number.isFinite(n)) return fallback;
  return Math.max(lo, Math.min(hi, n));
}
const round1 = (x) => Math.round(x * 10) / 10 + 0;
const round2 = (x) => Math.round(x * 100) / 100 + 0;

/**
 * @param {{ outdoorC?: number, airflowLs?: number }} [params]
 * @param {string} [variant]
 */
export function simModel(params = {}, variant = BASE_VARIANT) {
  const name = variant in VARIANTS ? variant : BASE_VARIANT;
  const preset = VARIANTS[name];
  const p = params && typeof params === "object" ? params : {};
  const outdoorC = Math.round(clamp(p.outdoorC, SPEC.outdoorMinC, SPEC.outdoorMaxC, preset.outdoorC));
  const airflowLs = Math.round(clamp(p.airflowLs, SPEC.flowMinLs, SPEC.flowMaxLs, preset.airflowLs) / SPEC.flowStepLs) * SPEC.flowStepLs;

  // 75 % at 60 L/s; 79 % at 20 L/s; 71 % at 100 L/s
  const effectiveness = SPEC.ratedEffectiveness - SPEC.effectivenessPerLs * (airflowLs - SPEC.ratedFlowLs);
  const span = SPEC.indoorC - outdoorC; // positive when it is colder outside than in
  const supplyTemp = outdoorC + effectiveness * span;
  const exhaustTemp = SPEC.indoorC - effectiveness * span;

  // 60 L/s = 0.060 m3/s x 1.2 kg/m3 = 0.072 kg/s, the same in each direction
  const massFlowKgS = (airflowLs / 1000) * SPEC.airDensity;
  const heatRecoveredKW = massFlowKgS * SPEC.airCp * (supplyTemp - outdoorC);
  const ventLoadKW = massFlowKgS * SPEC.airCp * span;

  // Frost control: at or below the set point the unit closes its outdoor air damper part of the time.
  const defrostOn = outdoorC <= SPEC.defrostStartC;
  const defrostPct = defrostOn ? round1(SPEC.defrostBasePct + SPEC.defrostPctPerDegree * (SPEC.defrostStartC - outdoorC)) : 0;
  const avgFreshLs = round1(airflowLs * (1 - defrostPct / 100));

  // Water condenses when the stale air is cooled below its dew point on the way out.
  const condensing = exhaustTemp < SPEC.indoorDewPointC;
  const cooling = outdoorC > SPEC.indoorC;

  return {
    variant: name,
    outdoorC,
    airflowLs,
    indoorC: SPEC.indoorC,
    recoveredPct: Math.round(effectiveness * 100),
    supplyTempC: round1(supplyTemp),
    exhaustTempC: round1(exhaustTemp),
    massFlowKgS: Math.round(massFlowKgS * 1000) / 1000,
    // positive: heat handed to the incoming air. negative: heat taken out of it (a hot day).
    // This is the rate while fresh air is flowing; avgFreshLs shows how defrost cuts the average.
    heatRecoveredKW: round2(heatRecoveredKW),
    ventLoadKW: round2(ventLoadKW),
    cooling,
    condensing,
    defrostOn,
    defrostPct,
    avgFreshLs,
    fanNorm: Number((airflowLs / SPEC.flowMaxLs).toFixed(2)),
    status: defrostOn ? "Ventilating, with defrost cycles" : "Ventilating",
  };
}
