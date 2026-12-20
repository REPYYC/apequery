// Single source of truth for the "tankless" lesson: a steady-state heat balance for a gas tankless
// (on-demand) water heater. Imported by model.test.mjs and embedded verbatim into the standalone HTML by build.mjs.
//
// Illustrative sizing (one whole-house condensing unit, not any maker's product):
//   largest gas input 58.3 kW, smallest 3.5 kW, steady efficiency 95 %,
//   set point 49 C, and a flow of at least 2 L/min before the burner will fire.
//
// The whole model is one line of arithmetic. Heat needed to warm a stream of water:
//   kW = (L/min / 60) x 1 kg/L x 4.186 kJ/(kg K) x (set point - incoming temperature)
// While that is no more than the burner can give, the water leaves at the set point. Past that the burner
// stays at full fire and the same heat is spread over more water, so the water leaves cooler.

export const VARIANTS = {
  winter: { label: "Winter water", flowLpm: 8, inletC: 4 },
  summer: { label: "Summer water", flowLpm: 8, inletC: 15 },
};

export const BASE_VARIANT = "winter";

export const SPEC = {
  maxInputKW: 58.3, // gas burned at full fire
  minInputKW: 3.5, // the lowest the burner can turn down to
  efficiency: 0.95, // share of the gas's heat that ends up in the water
  setPointC: 49, // temperature the unit is set to deliver
  minFlowLpm: 2, // flow the sensor must see before the burner fires
  waterCp: 4.186, // kJ/(kg K)
  waterKgPerL: 1, // one litre of water is taken as one kilogram
  flowRange: [0, 25], // slider range, L/min, in steps of 0.5
  inletRange: [2, 20], // slider range, C, in steps of 1
};

function clamp(v, lo, hi) {
  const n = Number(v);
  if (!Number.isFinite(n)) return lo;
  return Math.max(lo, Math.min(hi, n));
}
const round1 = (x) => Math.round(x * 10) / 10;
const round2 = (x) => Math.round(x * 100) / 100;

/**
 * @param {{ flowLpm?: number, inletC?: number }} [params]
 * @param {string} [variant]
 */
export function simModel(params = {}, variant = BASE_VARIANT) {
  const name = variant in VARIANTS ? variant : BASE_VARIANT;
  const spec = VARIANTS[name];
  // snap to the slider grid: flow in half litres, temperature in whole degrees
  const flowLpm = Math.round(clamp(params.flowLpm ?? spec.flowLpm, SPEC.flowRange[0], SPEC.flowRange[1]) * 2) / 2;
  const inletC = Math.round(clamp(params.inletC ?? spec.inletC, SPEC.inletRange[0], SPEC.inletRange[1]));

  const riseC = SPEC.setPointC - inletC; // 29 to 47 K over the slider range
  const kJperK = (flowLpm / 60) * SPEC.waterKgPerL * SPEC.waterCp; // kW needed per degree of rise
  const neededKW = kJperK * riseC;
  // 58.3 kW x 0.95 = 55.385 kW is the most heat the burner can put into the water
  const maxHeatKW = SPEC.maxInputKW * SPEC.efficiency;

  const firing = flowLpm >= SPEC.minFlowLpm; // a trickle does not wake the unit
  const shortfall = firing && neededKW > maxHeatKW; // more heat asked for than the burner has
  const heatRawKW = firing ? Math.min(neededKW, maxHeatKW) : 0;

  let outletC = inletC; // burner off: the water passes through unheated
  if (firing) outletC = shortfall ? round1(inletC + maxHeatKW / kJperK) : SPEC.setPointC;

  // most flow the unit can bring up to the set point at this incoming temperature, rounded down
  const maxFlowLpm = Math.floor(((maxHeatKW * 60) / (SPEC.waterCp * SPEC.waterKgPerL * riseC)) * 10) / 10;

  const fire = heatRawKW / maxHeatKW; // 0 when off, otherwise about 0.07 to 1
  // the readout says 100 % only at full fire; a burner at 99.8 % that still holds the set point shows 99 %
  const firingPct = shortfall ? 100 : Math.min(99, Math.round(fire * 100));
  let status = "Standby, no flow";
  if (flowLpm > 0 && !firing) status = "Flow too low to fire";
  else if (shortfall) status = "Full fire, below set point";
  else if (firing) status = "Holding the set point";

  return {
    variant: name,
    flowLpm,
    inletC,
    setPointC: SPEC.setPointC,
    riseC,
    neededKW: round1(neededKW),
    maxHeatKW: round1(maxHeatKW),
    heatKW: round1(heatRawKW),
    inputKW: round1(heatRawKW / SPEC.efficiency),
    firingPct,
    outletC,
    maxFlowLpm,
    firing,
    shortfall,
    status,
    // 0..1 values for the animation
    flameNorm: round2(fire),
    fanNorm: firing ? round2(0.35 + 0.65 * fire) : 0,
    flowNorm: round2(flowLpm / SPEC.flowRange[1]),
    warmNorm: round2((outletC - inletC) / riseC), // 0 unheated, 1 at the set point
  };
}
