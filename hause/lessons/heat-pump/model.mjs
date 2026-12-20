// Single source of truth for the "heat-pump" lesson: a steady-state model of a ducted, split air-source heat pump
// on a detached house in a cold climate. Imported by model.test.mjs and embedded verbatim into the standalone
// HTML by build.mjs.
//
// Illustrative sizing (one mid-sized house and one variable-speed cold-climate heat pump, not any maker's product):
//
//   House
//     Loses or gains 0.25 kW for each degree between indoors and outdoors.
//     Heating: thermostat at 20 C, so loss = 0.25 * (20 - outdoor). At -30 C that is 12.5 kW.
//       Free heat from the sun, people and appliances is left out, as it is when heating equipment is sized.
//     Cooling: thermostat at 24 C, and 3.0 kW of heat from the sun, people and appliances is added,
//       so gain = 0.25 * (outdoor - 24) + 3.0, never less than zero. At 35 C that is 5.75 kW.
//
//   Heat pump
//     Most heat it can deliver:  10.0 + 0.08 * outdoor  kW   (10.64 kW at 8 C, 8.8 kW at -15 C, 7.6 kW at -30 C)
//     Most heat it can remove:   10.5 - 0.10 * (outdoor - 35)  kW   (10.5 kW at 35 C)
//     It runs only as hard as the house needs, so heat moved = the smaller of the need and that maximum.
//     In heating, an electric backup heater in the supply duct makes up any shortfall, 1 kW of heat per kW of electricity.
//
//   Efficiency
//     Heat moved per unit of electricity (the coefficient of performance, COP) is 45 % of the ideal (Carnot) value
//     between the two refrigerant temperatures:
//       heating: COP = 0.45 * T_condensing / (T_condensing - T_evaporating), temperatures in kelvin
//       cooling: COP = 0.45 * T_evaporating / (T_condensing - T_evaporating)
//     Indoor coil refrigerant: condensing at 45 C in heating, evaporating at 7 C in cooling.
//     Outdoor coil refrigerant: 10 degrees colder than the outdoor air in heating, 10 degrees hotter in cooling.
//     The gap between the two is never taken as less than 20 degrees, because a compressor needs some
//     pressure difference to work at all.
//
//   Checks that the assumptions agree with each other
//     Indoor airflow is 0.55 m3/s (about 1,170 CFM). Air carries 0.55 * 1.2 * 1.006 = 0.664 kW per degree.
//     Heating: the most the coil ever delivers is 8.75 kW (at -15 C, the last whole degree at which the heat pump
//       still covers the whole need), so the air leaves the coil at most 20 + 8.75 / 0.664 = 33.2 C. That is
//       below the 45 C refrigerant, as it must be.
//     Cooling: the most heat removed is 5.75 kW, so the air leaves at least 24 - 5.75 / 0.664 = 15.3 C. That is above
//       the 7 C refrigerant, as it must be.
//     Compressor power peaks at 7.6 / 1.68 = 4.5 kW at -30 C, a believable motor for a machine of this size.
//     All of the electricity is taken to end up as heat in the refrigerant, so
//       heating: heat delivered = heat taken from outdoor air + electricity
//       cooling: heat given to outdoor air = heat removed + electricity

export const VARIANTS = {
  heat: { label: "Heating", outdoorC: 0 },
  cool: { label: "Cooling", outdoorC: 30 },
};

export const BASE_VARIANT = "heat";

export const SPEC = {
  minOutdoorC: -30,
  maxOutdoorC: 35,
  houseKWperK: 0.25, // heat the house loses or gains per degree of indoor-outdoor difference
  heatSetC: 20, // thermostat setting in heating
  coolSetC: 24, // thermostat setting in cooling
  coolGainsKW: 3.0, // sun, people and appliances on a summer day
  heatCapAt0KW: 10.0, // most heat the heat pump can deliver at 0 C outdoors
  heatCapPerK: 0.08, // and how much that changes per degree outdoors
  coolCapAt35KW: 10.5, // most heat it can remove at 35 C outdoors
  coolCapPerK: 0.1, // lost per degree above 35 C, gained per degree below
  carnotShare: 0.45, // share of the ideal efficiency the machine reaches
  condensingHeatC: 45, // refrigerant in the indoor coil, heating
  evaporatingCoolC: 7, // refrigerant in the indoor coil, cooling
  outdoorApproachK: 10, // how far the outdoor coil refrigerant sits from the outdoor air
  minLiftK: 20, // smallest gap between the coils the compressor works across
  airM3s: 0.55, // indoor airflow, about 1,170 CFM
  airDensity: 1.2, // kg/m3
  airCp: 1.006, // kJ/(kg K)
  backupFullKW: 5, // backup heat at which the drawn heater glows fully
};

// a number held inside lo..hi; anything that is not a finite number becomes the fallback
function clamp(v, lo, hi, fallback) {
  const n = v === null || v === undefined || v === "" ? Number.NaN : Number(v);
  return Math.max(lo, Math.min(hi, Number.isFinite(n) ? n : fallback));
}
const round1 = (x) => Math.round(x * 10) / 10;
const round2 = (x) => Math.round(x * 100) / 100;

/**
 * @param {{ outdoorC?: number }} [params]
 * @param {string} [variant]
 */
export function simModel(params = {}, variant = BASE_VARIANT) {
  const name = variant in VARIANTS ? variant : BASE_VARIANT;
  const heating = name === "heat";
  const outdoorC = Math.round(clamp(params.outdoorC, SPEC.minOutdoorC, SPEC.maxOutdoorC, VARIANTS[name].outdoorC));
  const indoorC = heating ? SPEC.heatSetC : SPEC.coolSetC;

  // What the house needs, and the most the heat pump can move at this outdoor temperature.
  const need = heating
    ? Math.max(0, SPEC.houseKWperK * (SPEC.heatSetC - outdoorC))
    : Math.max(0, SPEC.houseKWperK * (outdoorC - SPEC.coolSetC) + SPEC.coolGainsKW);
  const capacity = heating
    ? SPEC.heatCapAt0KW + SPEC.heatCapPerK * outdoorC
    : SPEC.coolCapAt35KW - SPEC.coolCapPerK * (outdoorC - 35);
  const moved = Math.min(need, capacity);
  const running = need > 0;

  // Refrigerant temperatures in the two coils, and the gap (lift) the compressor works across.
  const condC = heating ? SPEC.condensingHeatC : outdoorC + SPEC.outdoorApproachK;
  const evapC = heating ? outdoorC - SPEC.outdoorApproachK : SPEC.evaporatingCoolC;
  const liftK = Math.max(SPEC.minLiftK, condC - evapC);
  const usefulSideK = (heating ? condC : evapC) + 273.15;
  const copRaw = (SPEC.carnotShare * usefulSideK) / liftK;
  const power = running ? moved / copRaw : 0;

  // Backup heat covers whatever the heat pump cannot, in heating only.
  const backupKW = heating ? round1(Math.max(0, need - capacity)) : 0;
  const backupOn = backupKW > 0;

  // Air leaving the indoor coil (before any backup heat): Q = m * cp * dT
  const airKWperK = SPEC.airM3s * SPEC.airDensity * SPEC.airCp;
  const coilAirC = round1(indoorC + ((heating ? 1 : -1) * moved) / airKWperK);

  const load = running ? moved / capacity : 0;

  return {
    variant: name,
    heating,
    outdoorC,
    indoorC,
    needKW: round1(need),
    capacityKW: round1(capacity),
    heatKW: round1(moved),
    powerKW: round1(power),
    cop: round1(copRaw),
    // heating: taken from the outdoor air. cooling: given to the outdoor air.
    outdoorHeatKW: round1(heating ? moved - power : moved + power),
    backupKW,
    backupOn,
    totalPowerKW: round1(power + backupKW),
    condC,
    evapC,
    liftK,
    coilAirC,
    running,
    loadPct: Math.round(load * 100),
    compressorNorm: round2(load),
    outdoorFanNorm: running ? round2(0.4 + 0.6 * load) : 0,
    blowerNorm: running ? round2(0.5 + 0.5 * load) : 0,
    backupNorm: round2(Math.min(1, backupKW / SPEC.backupFullKW)),
    status: !running
      ? (heating ? "Off, the house needs no heat" : "Off, the house needs no cooling")
      : backupOn
        ? "Heat pump at full output, backup heater helping"
        : (heating ? "Heating" : "Cooling"),
  };
}
