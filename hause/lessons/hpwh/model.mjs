// Single source of truth for the "hpwh" lesson: an hour-averaged energy balance for a heat pump water heater,
// a storage tank with a small heat pump on top and an electric backup element in the tank.
// Imported by model.test.mjs and embedded verbatim into the standalone HTML by build.mjs.
//
// Illustrative sizing (one common house-sized unit, not any maker's product):
//   the heat pump (compressor and fan together) draws 0.5 kW of electricity,
//   the backup element is 4.5 kW, the tank is set to 55 C,
//   cold water arrives at 5 C (an assumed Calgary winter mains temperature), so each litre is warmed by 50 degrees.
//
// Heat needed for one litre: 1 kg x 4.186 kJ/(kg K) x 50 K = 209.3 kJ = 0.05814 kWh.
//
// The heat pump's COP (coefficient of performance: heat delivered to the water per unit of electricity) is a
// stated straight-line relation with the temperature of the room the unit sits in:
//   COP = 3.0 + 0.05 x (room C - 20)
// so a warmer room raises it and a colder room lowers it. Below a room temperature of 7 C the heat pump stops.
//
// The two variants are the two common settings:
//   Heat pump only: the element is locked out. If the heat pump cannot keep up, the tank falls behind.
//   Hybrid: the heat pump heats first. When the hot water used in an hour is more than the heat pump can heat
//     in an hour, or the room is too cold for it, the element takes over. The two take turns and never run
//     together: for a share f of the hour the element runs, and for the rest the heat pump runs.
//
// The arithmetic, room 20 C, 15 L of hot water used each hour (the preset for both variants):
//   COP                       3.0 + 0.05 x 0                                   = 3.0
//   heat pump heat            0.5 kW x 3.0                                     = 1.5 kW
//   heat pump recovery        1.5 kW / 0.05814 kWh per L                       = 25.8 L/h
//   heat needed               15 L/h x 0.05814 kWh per L                       = 0.872 kW
//   heat pump share of hour   0.872 / 1.5                                      = 0.581
//   electricity, average      0.581 x 0.5 kW                                   = 0.291 kW, so COP 0.872 / 0.291 = 3.0
//   heat taken from the room  (1.5 - 0.5) kW while running, x 0.581             = 0.58 kW on average
// Room air side (room air taken as 50 % relative humidity), while the heat pump runs:
//   the fan moves 0.09 m3/s x 1.2 kg/m3                                        = 0.108 kg/s
//   condensing share          0.025 x (20 - 10)                                = 0.25 of the heat from the room
//   air cooled by             0.75 x 1.0 kW / (0.108 kg/s x 1.006 kJ/(kg K))   = 6.9 K, so it leaves at 13.1 C
//   water from the air        0.25 x 0.581 kW / 2,450 kJ/kg x 3,600 s/h         = 0.21 L/h on average
// Hybrid, room 20 C, 40 L/h used: heat needed 40 x 0.05814 = 2.326 kW, more than the heat pump's 1.5 kW.
//   element share f = (2.326 - 1.5) / (4.5 - 1.5) = 0.275, heat pump share 0.725
//   electricity 0.275 x 4.5 + 0.725 x 0.5 = 1.601 kW, COP 2.326 / 1.601 = 1.5
//   element recovery, if it ran all hour: 4.5 / 0.05814 = 77.4 L/h

export const VARIANTS = {
  heatpump: { label: "Heat pump only", roomTempC: 20, drawLph: 15, elementAllowed: false },
  hybrid: { label: "Hybrid", roomTempC: 20, drawLph: 15, elementAllowed: true },
};

export const BASE_VARIANT = "heatpump";

export const SPEC = {
  hpElecKW: 0.5, // electricity drawn by the compressor and fan together, taken as fixed
  elementKW: 4.5, // backup element; all of its electricity becomes heat in the water (COP 1)
  copRef: 3.0, // heat pump COP in a room at refRoomC
  refRoomC: 20,
  copPerRoomC: 0.05, // COP gained for each degree the room is warmer
  cutOutC: 7, // below this room temperature the heat pump stops
  setC: 55, // tank set point
  coldInC: 5, // assumed winter mains temperature
  waterCp: 4.186, // kJ/(kg K); one litre of water is taken as 1 kg
  // air side, used to show that the room air leaves cooler and drier
  airM3s: 0.09, // fan airflow, about 190 cubic feet a minute
  airDensity: 1.2, // kg/m3
  airCp: 1.006, // kJ/(kg K)
  // share of the heat taken from the air that comes from condensing its water vapour (air at 50 % humidity)
  latentPerRoomC: 0.025, // gained for each degree the room is above latentZeroC
  latentZeroC: 10, // at this room temperature and below, nothing condenses
  latentMax: 0.35,
  latentKJperKg: 2450, // heat given up when 1 kg of water vapour condenses
};

function clamp(v, lo, hi) {
  const n = Number(v);
  if (!Number.isFinite(n)) return lo;
  return Math.max(lo, Math.min(hi, n));
}
const round1 = (x) => Math.round(x * 10) / 10;
const round2 = (x) => Math.round(x * 100) / 100;
const round3 = (x) => Math.round(x * 1000) / 1000;
// recoveries are rounded down, so a whole number of litres shown as no more than the recovery always keeps up
const floor1 = (x) => Math.floor(x * 10 + 1e-9) / 10;

/**
 * @param {{ roomTempC?: number, drawLph?: number }} [params]
 * @param {string} [variant]
 */
export function simModel(params = {}, variant = BASE_VARIANT) {
  const name = variant in VARIANTS ? variant : BASE_VARIANT;
  const spec = VARIANTS[name];
  const roomTempC = Math.round(clamp(params.roomTempC ?? spec.roomTempC, 0, 30));
  const drawLph = Math.round(clamp(params.drawLph ?? spec.drawLph, 5, 80));

  // Heat for one litre, in kJ: 4.186 x (55 - 5) = 209.3
  const riseC = SPEC.setC - SPEC.coldInC;
  const kJperL = SPEC.waterCp * riseC;
  // Watts needed to keep up: litres per hour x kJ per litre / 3.6 (1 W = 3.6 kJ per hour)
  const loadW = (drawLph * kJperL) / 3.6;

  // The heat pump runs only when the room is at or above the cut-out temperature.
  const hpCanRun = roomTempC >= SPEC.cutOutC;
  // COP in hundredths, so it is exact: 300 + 5 for each degree above 20 C
  const hpCopX100 = 300 + 5 * (roomTempC - SPEC.refRoomC);
  const hpElecW = SPEC.hpElecKW * 1000;
  const hpHeatW = hpCanRun ? 5 * hpCopX100 : 0; // 500 W x COP
  const elementW = SPEC.elementKW * 1000;

  // Shares of the hour that each heater runs
  let hpDuty = 0;
  let elementDuty = 0;
  if (hpCanRun && loadW <= hpHeatW) {
    hpDuty = loadW / hpHeatW; // the heat pump alone keeps up
  } else if (!spec.elementAllowed) {
    hpDuty = hpCanRun ? 1 : 0; // heat pump only: it runs all hour and the tank falls behind
  } else if (hpCanRun) {
    // the element takes over for part of the hour: f x 4500 + (1 - f) x hpHeat = load
    elementDuty = Math.min(1, (loadW - hpHeatW) / (elementW - hpHeatW));
    hpDuty = 1 - elementDuty;
  } else {
    elementDuty = Math.min(1, loadW / elementW); // too cold for the heat pump: the element heats alone
  }

  const heatW = hpDuty * hpHeatW + elementDuty * elementW; // delivered to the water, hour average
  const elecW = hpDuty * hpElecW + elementDuty * elementW;
  // The whole unit's COP over the hour. When the heat pump runs alone it is the heat pump's own COP, taken
  // from the exact hundredths (235 -> 2.4), so it does not flicker as the use changes.
  let cop = 0;
  if (elementDuty === 0 && hpDuty > 0) cop = Math.round(hpCopX100 / 10) / 10;
  else if (elecW > 0) cop = round1(heatW / elecW);
  const capacityW = spec.elementAllowed ? Math.max(hpHeatW, elementW) : hpHeatW;
  const keepsUp = loadW <= capacityW;

  // Room side, while the heat pump runs: heat from the room = heat to the water - electricity in
  const roomRunW = hpCanRun ? hpHeatW - hpElecW : 0;
  const airKgS = SPEC.airM3s * SPEC.airDensity;
  // In thousandths, so the share is exact: 25 per degree above 10 C, held between 0 and 350.
  const latentX1000 = Math.max(0, Math.min(SPEC.latentMax * 1000, 25 * (roomTempC - SPEC.latentZeroC)));
  const latentShare = latentX1000 / 1000;
  const airDropC = ((1 - latentShare) * (roomRunW / 1000)) / (airKgS * SPEC.airCp);
  const fromRoomW = roomRunW * hpDuty;
  const waterLph = ((latentShare * (fromRoomW / 1000)) / SPEC.latentKJperKg) * 3600;

  const toLph = (w) => (w * 3.6) / kJperL;
  const source = hpDuty > 0 && elementDuty > 0 ? "Heat pump and element" : elementDuty > 0 ? "Element only" : hpDuty > 0 ? "Heat pump" : "Off";
  // short name for the readout
  const heater = hpDuty > 0 && elementDuty > 0 ? "heat pump + element" : elementDuty > 0 ? "element" : hpDuty > 0 ? "heat pump" : "off";

  return {
    variant: name,
    roomTempC,
    drawLph,
    setTempC: SPEC.setC,
    coldInC: SPEC.coldInC,
    riseC,
    cutOutC: SPEC.cutOutC,
    hpCanRun,
    hpCop: hpCanRun ? hpCopX100 / 100 : 0, // the heat pump's own COP
    hpRecoveryLph: floor1(toLph(hpHeatW)), // what the heat pump alone can heat in an hour
    capacityLph: floor1(toLph(capacityW)), // the most this setting can keep up with
    keepsUp,
    elementOn: elementDuty > 0,
    hpRunning: hpDuty > 0,
    hpDuty: round3(hpDuty),
    elementDuty: round3(elementDuty),
    loadKW: round2(loadW / 1000),
    heatKW: round2(heatW / 1000),
    elecKW: round2(elecW / 1000),
    cop, // the whole unit over the hour
    fromRoomKW: round2(fromRoomW / 1000),
    latentSharePct: latentX1000 / 10,
    airDropC: round1(airDropC),
    airOutC: round1(roomTempC - airDropC),
    waterLph: round2(waterLph),
    source,
    heater,
    status: source + (keepsUp ? "" : ", falling behind"),
    // 0..1 values for the drawing
    fanNorm: hpDuty > 0 ? 1 : 0,
    elementNorm: elementDuty > 0 ? round3(0.4 + 0.6 * elementDuty) : 0,
    flowNorm: round3(drawLph / 80),
    behindNorm: round3(loadW > 0 ? 1 - Math.min(1, heatW / loadW) : 0),
  };
}
