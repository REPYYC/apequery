// Single source of truth for the "central-ac" lesson: a steady-state cooling balance for a central air
// conditioner (an outdoor condensing unit and an A-shaped coil on top of a furnace). Imported by
// model.test.mjs and embedded verbatim into the standalone HTML by build.mjs.
//
// Illustrative sizing (one detached house in a cold Canadian climate, not any maker's product):
//
//   Rated cooling. 10.5 kW (3 tons) at 35 C outdoors, with the design airflow over the indoor coil.
//     On a hotter day the outdoor air is a warmer place to get rid of heat. The compressor has to push the
//     refrigerant to a higher pressure and temperature, and at that pressure it moves less heat each minute,
//     so the unit cools less.
//     The model uses a straight line through the rating point: 1 % less for each degree above 35 C,
//     and 1 % more for each degree below it (illustrative).
//       outdoor factor = 1 - 0.01 x (outdoor C - 35)
//       at 30 C: 1 - 0.01 x (30 - 35) = 1.05
//
//   Airflow. The common rule is 400 cubic feet a minute per ton, about 190 L/s for each 3.5 kW,
//     so 3 x 190 = 570 L/s here. The Airflow control is the share of that design airflow, 40 to 110 %.
//     Less air over the coil brings it less heat, so it cools less, but not in proportion. The model
//     takes capacity to fall with the airflow share to the power 0.3 (illustrative):
//       airflow factor = share ^ 0.3        at 60 %: 0.6 ^ 0.3 = 0.858
//
//   Refrigerant charge. A full charge has factor 1. A unit that is low on refrigerant (a slow leak)
//     is taken to cool 15 % less (factor 0.85) and to run its indoor coil 4.5 degrees colder, because
//     the pressure in the cold coil falls when there is too little refrigerant (both illustrative).
//
//   Cooling while it runs = 10.5 kW x outdoor factor x charge factor x airflow factor
//     Full charge, 30 C, 100 %: 10.5 x 1.05 x 1 x 1 = 11.025 kW, shown as 11.0 kW.
//
//   Sensible and latent. 70 % of the cooling lowers the air temperature (sensible). The other 30 % turns
//     water vapour in the air into water on the coil (latent). The share is held fixed (illustrative).
//       sensible heat (W) = 1.21 x airflow (L/s) x (return - supply temperature)
//       1.21 = 1.2 kg/m3 air density x 1.006 kJ/(kg K) = 1.207, rounded, per litre a second. That is sea-level air. At Calgary's
//       height (about 1,050 m) air is about 13 % thinner, which would make the drop and the icing a little worse;
//       the model keeps the sea-level value (the Evidence limits say so).
//     Return air is at 24 C, the thermostat setting.
//       Full charge, 30 C, 100 %: drop = 0.7 x 11,025 / (1.21 x 570) = 7,717.5 / 689.7 = 11.19 degrees
//       supply = 24 - 11.19 = 12.81 C, shown as 12.8 C.
//
//   Coil surface. The coil runs a fixed 7.5 degrees colder than the air leaving it (the approach), plus
//     the extra 4.5 degrees when the charge is low (illustrative).
//       Full charge, 30 C, 100 %: 12.81 - 7.5 = 5.31 C, shown as 5.3 C.
//     Below 0 C the water on the coil freezes. Ice blocks more air, so a real coil gets colder still and
//     the ice grows. The model shows the first moment the surface reaches below 0 C and does not grow ice.
//
//   Condensate. Latent heat / 2,450 kJ per kg of water condensed. This is a round value: at a coil near 5 C it
//     is closer to 2,490 kJ per kg, which would make about 2 % less water.
//       Full charge, 30 C, 100 %: 0.3 x 11.025 = 3.31 kW; 3.31 / 2,450 x 3,600 = 4.86 kg/h, about 4.9 L/h.
//
//   House heat gain (illustrative). Sun, people and appliances add 3.0 kW with 24 C outdoors, and heat
//     coming in through the walls, windows, roof and air leaks adds 0.6 kW for each degree hotter.
//       gain = 3.0 + 0.6 x (outdoor C - 24)        at 30 C: 3.0 + 0.6 x 6 = 6.6 kW
//     When the cooling is less than the gain, the unit runs all the time and the house warms up through
//     the afternoon. With a full charge that starts at 37 C (10.3 kW of cooling against 10.8 kW of gain).

export const VARIANTS = {
  full: { label: "Full charge", outdoorC: 30, airflowPct: 100 },
  low: { label: "Low on refrigerant", outdoorC: 30, airflowPct: 100 },
};

export const BASE_VARIANT = "full";

export const SPEC = {
  ratedKW: 10.5, // 3 tons at 35 C outdoors and design airflow
  ratedOutdoorC: 35,
  capacitySlope: 0.01, // share of capacity lost for each degree above 35 C (gained below)
  designAirLs: 570, // 190 L/s for each 3.5 kW
  airflowExponent: 0.3, // capacity falls with airflow share ^ 0.3
  airWPerLsK: 1.21, // W for each L/s and each degree: 1.2 kg/m3 x 1.006 kJ/(kg K)
  sensibleShare: 0.7,
  returnC: 24, // thermostat setting and return air temperature
  approachK: 7.5, // coil surface below the air leaving the coil
  freezeC: 0,
  latentKJperKg: 2450,
  baseGainKW: 3.0, // sun, people and appliances at 24 C outdoors
  gainKWperK: 0.6, // extra gain for each degree hotter outdoors
  charge: {
    full: { factor: 1, coilDropK: 0 },
    low: { factor: 0.85, coilDropK: 4.5 },
  },
  outdoorMinC: 25,
  outdoorMaxC: 40,
  airflowMinPct: 40,
  airflowMaxPct: 110,
  airflowStepPct: 5,
};

function clamp(v, lo, hi) {
  const n = Number(v);
  if (!Number.isFinite(n)) return lo;
  return Math.max(lo, Math.min(hi, n));
}
const round1 = (x) => Math.round(x * 10) / 10 + 0; // + 0 turns -0 into 0

// cooling while the unit runs, in kW, before rounding
function capacityKW(outdoorC, airflowPct, charge) {
  const outdoorFactor = 1 - SPEC.capacitySlope * (outdoorC - SPEC.ratedOutdoorC);
  const airFactor = Math.pow(airflowPct / 100, SPEC.airflowExponent);
  return SPEC.ratedKW * outdoorFactor * charge.factor * airFactor;
}

// air leaving the coil and the coil surface, in C, before rounding
function temps(outdoorC, airflowPct, charge) {
  const capKW = capacityKW(outdoorC, airflowPct, charge);
  const airLs = SPEC.designAirLs * (airflowPct / 100);
  const dropK = (SPEC.sensibleShare * capKW * 1000) / (SPEC.airWPerLsK * airLs);
  const supplyC = SPEC.returnC - dropK;
  const coilC = supplyC - SPEC.approachK - charge.coilDropK;
  return { capKW, airLs, dropK, supplyC, coilC };
}

/**
 * @param {{ outdoorC?: number, airflowPct?: number }} [params]
 * @param {string} [variant]
 */
export function simModel(params = {}, variant = BASE_VARIANT) {
  const name = variant in VARIANTS ? variant : BASE_VARIANT;
  const preset = VARIANTS[name];
  const charge = SPEC.charge[name];
  // sliders: outdoor temperature in whole degrees, airflow in steps of 5 %
  const outdoorC = Math.round(clamp(params.outdoorC ?? preset.outdoorC, SPEC.outdoorMinC, SPEC.outdoorMaxC));
  const airflowPct = Math.round(clamp(params.airflowPct ?? preset.airflowPct, SPEC.airflowMinPct, SPEC.airflowMaxPct) / SPEC.airflowStepPct) * SPEC.airflowStepPct;

  const t = temps(outdoorC, airflowPct, charge);
  const coolingKW = round1(t.capKW);
  const supplyTempC = round1(t.supplyC);
  const coilTempC = round1(t.coilC);
  const iced = coilTempC < SPEC.freezeC; // the coil surface is below freezing: water on it turns to ice

  // the challenge: the lowest airflow step on this day that keeps the coil at 0 C or warmer
  const lowerPct = airflowPct - SPEC.airflowStepPct;
  const lowerIces = lowerPct < SPEC.airflowMinPct ? true : round1(temps(outdoorC, lowerPct, charge).coilC) < SPEC.freezeC;
  const atIceEdge = !iced && lowerIces;

  const latentKW = (1 - SPEC.sensibleShare) * t.capKW;
  const condensateLph = round1((latentKW / SPEC.latentKJperKg) * 3600); // kg/h of water, about the same in litres
  const gainKW = round1(SPEC.baseGainKW + SPEC.gainKWperK * (outdoorC - SPEC.returnC));
  const keepsUp = coolingKW >= gainKW;

  return {
    variant: name,
    outdoorC,
    airflowPct,
    returnTempC: SPEC.returnC,
    airflowLs: Math.round(t.airLs),
    coolingKW,
    sensibleKW: round1(SPEC.sensibleShare * t.capKW),
    supplyTempC,
    coilTempC,
    iced,
    atIceEdge,
    condensateLph,
    gainKW,
    keepsUp,
    // 0..1 values for the animation
    blowerNorm: Number((airflowPct / SPEC.airflowMaxPct).toFixed(3)),
    coolNorm: Number(clamp(t.capKW / 12, 0, 1).toFixed(3)),
    chargeNorm: Number(((charge.factor - 0.7) / 0.3).toFixed(3)), // 1 full, 0.5 low
    iceNorm: Number(clamp(-coilTempC / 3, 0, 1).toFixed(3)),
    wetNorm: Number(clamp(condensateLph / 6, 0, 1).toFixed(3)),
    hotNorm: Number(((outdoorC - SPEC.outdoorMinC) / (SPEC.outdoorMaxC - SPEC.outdoorMinC)).toFixed(3)),
    status: iced ? "Coil below 0 °C, icing" : !keepsUp ? "Cooling short of the heat gain, house warming" : "Coil above freezing, keeping up",
  };
}
