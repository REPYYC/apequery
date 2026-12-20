// Single source of truth for the "boiler" lesson: a steady-state energy balance for a wall-hung condensing
// gas boiler and the hot water loop it feeds. Imported by model.test.mjs and embedded verbatim into the
// standalone HTML by build.mjs.
//
// Illustrative sizing (one detached house in a cold Canadian climate, not any maker's product):
//   The house loses 12 kW when it is -30 C outdoors and 20 C indoors, so 12 / 50 = 0.24 kW for each degree.
//   The boiler can deliver up to 24 kW and turns its flame down to match what the loop takes.
//   Radiators: sized to give 12 kW with water at 80 C in and 60 C out (average 70 C, 50 degrees above the room).
//   In-floor:  sized to give 12 kW with water at 45 C in and 35 C out (average 40 C, 20 degrees above the room).
//
// The numbers describe the loop while the thermostat is calling for heat. All temperatures are in degrees Celsius.

export const VARIANTS = {
  // emitterKWperK: heat the emitter gives off for each degree its average water temperature is above the room
  //   radiators 12 kW / 50 K = 0.24, in-floor 12 kW / 20 K = 0.6
  // flowLpm: what the circulator moves. radiators 12 kW / (4.186 x 20 K) = 0.1433 kg/s = 8.6 L/min,
  //   in-floor 12 kW / (4.186 x 10 K) = 0.2867 kg/s = 17.2 L/min
  radiators: { label: "Radiators", supplyTempC: 80, outdoorTempC: -30, emitterKWperK: 0.24, flowLpm: 8.6 },
  infloor: { label: "In-floor", supplyTempC: 45, outdoorTempC: -30, emitterKWperK: 0.6, flowLpm: 17.2 },
};

export const BASE_VARIANT = "radiators";

export const SPEC = {
  roomTempC: 20,
  houseKWperK: 0.24, // 12 kW design heat loss / (20 C - (-30 C))
  maxOutputKW: 24, // most heat the boiler can put into the water
  waterCp: 4.186, // kJ/(kg K); one litre of water is counted as one kilogram
  // Natural gas, treated as methane: CH4 + 2 O2 -> CO2 + 2 H2O
  gasMJperM3: 37.3, // higher heating value
  waterKgPerM3Gas: 1.53, // 36 g of water per 16 g of methane, 0.68 kg of methane per m3
  latentMJperKg: 2.44, // heat given up when 1 kg of water vapour turns to liquid
  // Exhaust with 25 % more air than the flame strictly needs:
  //   air 17.2 kg per kg of methane x 1.25 = 21.5; plus the 1 kg of gas = 22.5 kg; x 0.68 kg/m3 = 15.3 kg per m3 of gas
  flueKgPerM3Gas: 15.3,
  flueCp: 1.05, // kJ/(kg K)
  //   for each molecule of methane the dry part of the exhaust is 1 CO2 + 9.4 N2 (2 x 1.25 x 3.76) + 0.5 O2 = 10.9
  dryFlueMolPerMolGas: 10.9,
  waterMolPerMolGas: 2,
  airPressureKPa: 101.3, // sea level; see the Evidence limits for Calgary's altitude
  airRefTempC: 20, // exhaust heat is counted against air at this temperature
  otherLoss: 0.01, // heat lost from the boiler casing and piping inside it (assumed)
  // Expansion tank (the trapped air is treated as staying at one temperature)
  systemLitres: 60, // water in the boiler, pipes and emitters
  tankLitres: 8,
  fillKPa: 83, // gauge pressure of the cold loop and of the air in the tank
  reliefKPa: 207, // gauge pressure at which the relief valve opens
};

function clamp(v, lo, hi) {
  const n = Number(v);
  if (!Number.isFinite(n)) return lo;
  return Math.max(lo, Math.min(hi, n));
}
const round1 = (x) => Math.round(x * 10) / 10;
const round2 = (x) => Math.round(x * 100) / 100;

// Pressure of water vapour in saturated air or exhaust at temperature T (Magnus formula), in kPa.
// 40 C: 0.6108 x exp(17.27 x 40 / 277.3) = 7.38 kPa
export function satVapourKPa(tC) {
  return 0.6108 * Math.exp((17.27 * tC) / (tC + 237.3));
}

// Dew point of the exhaust: the temperature at which it can only just hold all of its water vapour.
// Water is 2 of every 12.9 molecules, so its share of the pressure is 101.3 x 2 / 12.9 = 15.71 kPa.
// Turning the Magnus formula around: L = ln(15.71 / 0.6108) = 3.247; 237.3 x L / (17.27 - L) = 54.9 C
const vapourKPa = (SPEC.airPressureKPa * SPEC.waterMolPerMolGas) / (SPEC.waterMolPerMolGas + SPEC.dryFlueMolPerMolGas);
const L = Math.log(vapourKPa / 0.6108);
export const DEW_POINT_C = (237.3 * L) / (17.27 - L);

// Share by which water swells between 20 C and T (a curve fitted to water at 40 C, 0.60 %, and 80 C, 2.72 %).
// 70 C: 0.000223 x 50 + 0.00000383 x 2500 = 0.0207
function swellShare(tC) {
  const d = Math.max(0, tC - 20);
  return 0.000223 * d + 0.00000383 * d * d;
}

/**
 * @param {{ supplyTempC?: number, outdoorTempC?: number }} [params]
 * @param {string} [variant]
 */
export function simModel(params = {}, variant = BASE_VARIANT) {
  const name = variant in VARIANTS ? variant : BASE_VARIANT;
  const spec = VARIANTS[name];
  const supplySetC = Math.round(clamp(params.supplyTempC ?? spec.supplyTempC, 30, 85));
  const outdoorTempC = Math.round(clamp(params.outdoorTempC ?? spec.outdoorTempC, -35, 10));

  // Water side. Heat carried by the water each second for each degree it cools: kg/s x kJ/(kg K) = kW/K
  const waterKWperK = (spec.flowLpm / 60) * SPEC.waterCp; // radiators 0.6, in-floor 1.2
  // Two rules must hold together:
  //   emitter:  Q = emitterKWperK x (average water temperature - room), and average = supply - drop / 2
  //   water:    Q = waterKWperK x drop
  // Solving them: Q = emitterKWperK x (supply - room) / (1 + emitterKWperK / (2 x waterKWperK))
  //   radiators 0.24 / 1.2 = 0.2 kW per degree of (supply - room); in-floor 0.6 / 1.25 = 0.48
  const kWperSupplyK = spec.emitterKWperK / (1 + spec.emitterKWperK / (2 * waterKWperK));
  const wantedKW = kWperSupplyK * (supplySetC - SPEC.roomTempC);
  // If the loop would take more than the boiler can give, the water never reaches the set point.
  const atFullFire = wantedKW > SPEC.maxOutputKW;
  const heat = atFullFire ? SPEC.maxOutputKW : wantedKW;
  const supplyC = atFullFire ? SPEC.roomTempC + SPEC.maxOutputKW / kWperSupplyK : supplySetC;
  const dropC = heat / waterKWperK;
  const returnC = supplyC - dropC;

  // What the house needs at this outdoor temperature
  const load = SPEC.houseKWperK * (SPEC.roomTempC - outdoorTempC);

  // Exhaust side. The exhaust is taken to leave the heat exchanger at the return water temperature, the best
  // a heat exchanger could do. Above the dew point it keeps all its vapour. Below it, the exhaust leaves
  // saturated and the rest of the vapour has turned to liquid.
  const sat = satVapourKPa(returnC);
  const vapourMolLeft = Math.min(SPEC.waterMolPerMolGas, (SPEC.dryFlueMolPerMolGas * sat) / (SPEC.airPressureKPa - sat));
  const condensedShare = 1 - vapourMolLeft / SPEC.waterMolPerMolGas;
  const condensing = condensedShare > 0;
  // Losses, as shares of the heat in the gas:
  //   warm exhaust: 15.3 kg x 1.05 kJ/(kg K) x (exhaust - 20) / 37,300 kJ
  //   vapour that leaves as vapour: 1.53 kg x 2.44 MJ/kg / 37.3 MJ = 10.0 % if none of it condenses
  const sensibleLoss = (SPEC.flueKgPerM3Gas * SPEC.flueCp * (returnC - SPEC.airRefTempC)) / (SPEC.gasMJperM3 * 1000);
  const latentShare = (SPEC.waterKgPerM3Gas * SPEC.latentMJperKg) / SPEC.gasMJperM3;
  const efficiency = 1 - SPEC.otherLoss - sensibleLoss - latentShare * (1 - condensedShare);
  const inputKW = heat / efficiency;
  const gasM3h = (inputKW * 3.6) / SPEC.gasMJperM3;
  const condensateLph = gasM3h * SPEC.waterKgPerM3Gas * condensedShare;

  // Expansion tank. The loop water is taken to sit at the average of supply and return. The extra volume
  // pushes into the tank and squeezes the air: pressure x volume stays the same (absolute pressure).
  const meanC = (supplyC + returnC) / 2;
  const swellLitres = SPEC.systemLitres * swellShare(meanC);
  const fillAbs = SPEC.fillKPa + SPEC.airPressureKPa;
  const pressureKPa = (fillAbs * SPEC.tankLitres) / (SPEC.tankLitres - swellLitres) - SPEC.airPressureKPa;

  const heatKW = round1(heat);
  const loadKW = round1(load);
  // compared as shown on screen, so the readout and the challenge cannot disagree
  const keepsUp = heatKW >= loadKW;

  return {
    variant: name,
    supplyTempC: supplySetC,
    outdoorTempC,
    flowLpm: spec.flowLpm,
    supplyActualC: round1(supplyC),
    atFullFire,
    tempDropC: round1(dropC),
    returnTempC: round1(returnC),
    heatKW,
    loadKW,
    keepsUp,
    dewPointC: round1(DEW_POINT_C),
    condensing,
    condensedPct: Math.round(condensedShare * 100),
    condensateLph: round2(condensateLph),
    exhaustTempC: round1(returnC),
    efficiencyPct: round1(efficiency * 100),
    inputKW: round1(inputKW),
    gasM3h: round2(gasM3h),
    pressureKPa: round1(pressureKPa),
    reliefKPa: SPEC.reliefKPa,
    reliefOpen: pressureKPa >= SPEC.reliefKPa,
    // 0..1 values for the drawing
    flameNorm: Number((heat / SPEC.maxOutputKW).toFixed(3)),
    flowNorm: Number((spec.flowLpm / 17.2).toFixed(3)),
    condenseNorm: Number(condensedShare.toFixed(3)),
    tankFillNorm: Number((swellLitres / SPEC.tankLitres).toFixed(3)),
    status: (condensing ? "Condensing" : "Not condensing") + (keepsUp ? "" : ", rooms short of heat"),
  };
}
