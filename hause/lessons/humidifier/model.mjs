// Single source of truth for the "humidifier" lesson: a steady-state moisture balance for a house with a
// bypass flow-through humidifier on the furnace ductwork, and a window condensation check.
// Imported by model.test.mjs and embedded verbatim into the standalone HTML by build.mjs.
//
// Illustrative sizing (one detached house in a cold climate, not any maker's product):
//   house volume 500 m3; 0.3 air changes per hour of outdoor air in winter (leaks plus fans);
//   indoor air at 21 C; outdoor air at 70 % relative humidity; the household itself adds 6 L of water a day
//   (breathing, cooking, bathing, laundry); an ordinary double-pane window.
//
// 1. Saturation vapour pressure, Magnus formula over water, T in C, result in kPa:
//      es(T) = 0.61094 x exp(17.625 x T / (T + 243.04))
//    es(21) = 0.61094 x exp(370.125 / 264.04) = 0.61094 x 4.0624 = 2.4819 kPa
// 2. Vapour pressure of air at a relative humidity:  pv = (RH / 100) x es(T)
// 3. Humidity ratio, kg of water per kg of dry air, at 101.325 kPa:  W = 0.622 x pv / (101.325 - pv)
// 4. Dew point, the temperature at which that air is saturated (the Magnus formula turned around):
//      Td = 243.04 x ln(pv / 0.61094) / (17.625 - ln(pv / 0.61094))
// 5. Coldest part of the inside glass, near the bottom edge of a double-pane window:
//      Tglass = indoor - 0.5 x (indoor - outdoor)        (halfway between indoors and outdoors)
//    Water forms on the glass when Tglass is colder than the dew point of the indoor air. Below 0 C it
//    forms as frost. (Below 0 C frost can start a little sooner, at the frost point over ice, which is a few
//    tenths of a degree warmer than the dew point. The model leaves that out; the Evidence limits say so.)
// 6. Water carried out of the house by ventilation, per day:
//      dry air = 500 m3 x 0.3 per hour x 1.2 kg/m3 = 180 kg/h = 4,320 kg/day
//      loss = 4,320 x (W indoor - W outdoor)        (1 kg of water is 1 L)
//    The humidifier adds what the household does not:  added = loss - 6 L/day, never less than zero.
//    If the household's own moisture already holds the house above the setting, the humidistat does not call
//    and the valve stays closed.
// 7. While the valve is open (furnace heating and humidistat calling), fixed illustrative rates:
//      10 L/h of water onto the pad, 2 L/h evaporates, 8 L/h runs to the drain.
//      70 L/s of supply air at 48 C crosses the pad, counted at room-air density:
//      0.070 m3/s x 1.2 kg/m3 = 0.084 kg/s. (Hot air is thinner, about 1.10 kg/m3 at 48 C, so the same
//      0.084 kg/s fills about 76 L/s once it is at 48 C.)
//      It picks up 2 kg/h / (0.084 kg/s x 3,600 s/h) = 0.0066 kg of water per kg of air.
//      Evaporation takes heat: (2 / 3,600) kg/s x 2,450 kJ/kg = 1.36 kW, so the air leaves the pad
//      1.36 / (0.084 x 1.006) = 16.1 K cooler, at 31.9 C.
//    These rates agree with each other: air at 48 C that was cooled all the way to saturation by evaporating
//    water would reach about 19 to 23 C and pick up about 0.010 to 0.012 kg/kg, so the pad is asked for
//    roughly 60 % of the most that is physically possible (checked in model.test.mjs).
//
// Standard sea-level pressure and air density are used. At a higher city the air is thinner, but each kilogram
// of it carries more vapour at the same relative humidity, so the litres per day barely change.

export const VARIANTS = {
  mild: { label: "Mild winter day", outdoorC: -5, setRhPct: 35 },
  cold: { label: "Cold snap", outdoorC: -25, setRhPct: 20 },
};

export const BASE_VARIANT = "mild";

export const SPEC = {
  indoorC: 21,
  pressureKPa: 101.325,
  magnusA: 0.61094, // kPa
  magnusB: 17.625,
  magnusC: 243.04, // C
  outdoorRhPct: 70, // assumed winter outdoor relative humidity
  houseVolumeM3: 500, // about 200 m2 of floor, basement included, 2.5 m ceilings
  airChangesPerHour: 0.3, // outdoor air through leaks and fans
  airDensity: 1.2, // kg/m3
  airCp: 1.006, // kJ/(kg K)
  householdLpd: 6, // water the people and their activities add, L/day
  glassFraction: 0.5, // share of the indoor-to-outdoor difference lost by the coldest part of the inside glass
  supplyAirC: 48, // warm air in the supply plenum while the furnace heats
  bypassLs: 70, // air through the bypass duct and the pad, L/s counted at room-air density (0.084 kg/s)
  feedLph: 10, // water onto the pad while the valve is open
  evapLph: 2, // share of it that evaporates
  latentKJperKg: 2450, // heat needed to evaporate water
  outdoorMinC: -35,
  outdoorMaxC: 5,
  setMinPct: 10,
  setMaxPct: 50,
};

// a finite number inside [lo, hi]; anything that is not a finite number falls back to `fallback`
function clamp(v, lo, hi, fallback) {
  const n = typeof v === "number" ? v : Number.NaN;
  if (!Number.isFinite(n)) return fallback;
  return Math.max(lo, Math.min(hi, n));
}
const round1 = (x) => Math.round(x * 10) / 10 + 0;
const round2 = (x) => Math.round(x * 100) / 100 + 0;

// Magnus formula: saturation vapour pressure over water, kPa
export function satVapourKPa(tC) {
  return SPEC.magnusA * Math.exp((SPEC.magnusB * tC) / (tC + SPEC.magnusC));
}
// kg of water vapour per kg of dry air
export function humidityRatio(pvKPa) {
  return (0.622 * pvKPa) / (SPEC.pressureKPa - pvKPa);
}
// the vapour pressure that goes with a humidity ratio (step 3 turned around)
export function vapourKPaFromRatio(w) {
  return (w * SPEC.pressureKPa) / (0.622 + w);
}
// the Magnus formula turned around
export function dewPointC(pvKPa) {
  const g = Math.log(pvKPa / SPEC.magnusA);
  return (SPEC.magnusC * g) / (SPEC.magnusB - g);
}

/**
 * @param {{ outdoorC?: number, setRhPct?: number }} [params]
 * @param {string} [variant]
 */
export function simModel(params = {}, variant = BASE_VARIANT) {
  const name = variant in VARIANTS ? variant : BASE_VARIANT;
  const preset = VARIANTS[name];
  const p = params && typeof params === "object" ? params : {};
  const outdoorC = Math.round(clamp(p.outdoorC, SPEC.outdoorMinC, SPEC.outdoorMaxC, preset.outdoorC));
  const setRhPct = Math.round(clamp(p.setRhPct, SPEC.setMinPct, SPEC.setMaxPct, preset.setRhPct));

  const esIndoor = satVapourKPa(SPEC.indoorC);
  const wOut = humidityRatio((SPEC.outdoorRhPct / 100) * satVapourKPa(outdoorC));
  const wSet = humidityRatio((setRhPct / 100) * esIndoor);

  // 500 x 0.3 x 1.2 x 24 = 4,320 kg of dry air a day
  const dryAirKgPerDay = SPEC.houseVolumeM3 * SPEC.airChangesPerHour * SPEC.airDensity * 24;

  // Where the house would settle with the humidifier off: outdoor moisture plus what the household adds.
  const wNatural = wOut + SPEC.householdLpd / dryAirKgPerDay;
  const naturalRh = (vapourKPaFromRatio(wNatural) / esIndoor) * 100;
  // What the outdoor air alone would read once warmed to 21 C, with nothing added.
  const outdoorAirWarmedRh = (vapourKPaFromRatio(wOut) / esIndoor) * 100;

  // Holding the setting: the humidifier makes up what ventilation carries away beyond the household's share.
  const addLpd = round1(Math.max(0, dryAirKgPerDay * (wSet - wOut) - SPEC.householdLpd));
  const humidifierOn = addLpd > 0;
  const indoorRh = humidifierOn ? setRhPct : naturalRh;
  const wIndoor = humidifierOn ? wSet : wNatural;
  const ventLossLpd = dryAirKgPerDay * (wIndoor - wOut);

  // Window check, on the numbers as the readouts show them (one decimal place).
  const dewC = round1(dewPointC((indoorRh / 100) * esIndoor));
  const glassTempC = round1(SPEC.indoorC - SPEC.glassFraction * (SPEC.indoorC - outdoorC));
  const windowWet = glassTempC < dewC;
  const windowFrost = windowWet && glassTempC < 0;

  // While the valve is open.
  const runHoursPerDay = addLpd / SPEC.evapLph;
  const drainLph = SPEC.feedLph - SPEC.evapLph;
  const bypassKgS = (SPEC.bypassLs / 1000) * SPEC.airDensity;
  const evapKW = (SPEC.evapLph / 3600) * SPEC.latentKJperKg;
  const padCoolingC = evapKW / (bypassKgS * SPEC.airCp);

  return {
    variant: name,
    outdoorC,
    setRhPct,
    // true while the humidity setting is still this variant's preset (the challenge asks to keep it)
    setAtPreset: setRhPct === preset.setRhPct,
    indoorC: SPEC.indoorC,
    outdoorGPerKg: round2(wOut * 1000),
    indoorGPerKg: round2(wIndoor * 1000),
    outdoorAirWarmedRhPct: round1(outdoorAirWarmedRh),
    naturalRhPct: round1(naturalRh),
    indoorRhPct: round1(indoorRh),
    dewPointC: dewC,
    glassTempC,
    windowWet,
    windowFrost,
    ventLossLpd: round1(ventLossLpd),
    addLpd,
    humidifierOn,
    runHoursPerDay: round1(runHoursPerDay),
    drainLpd: round1(runHoursPerDay * drainLph),
    // rates while the valve is open; zero while it is closed
    feedLph: humidifierOn ? SPEC.feedLph : 0,
    evapLph: humidifierOn ? SPEC.evapLph : 0,
    drainLph: humidifierOn ? drainLph : 0,
    padCoolingC: humidifierOn ? round1(padCoolingC) : 0,
    padAirOutC: humidifierOn ? round1(SPEC.supplyAirC - padCoolingC) : SPEC.supplyAirC,
    // 0..1 values for the drawing
    valveNorm: humidifierOn ? 1 : 0,
    fogNorm: windowWet ? Number(Math.min(1, 0.35 + (dewC - glassTempC) / 8).toFixed(2)) : 0,
    status: !humidifierOn ? "Humidistat satisfied, valve closed" : windowWet ? "Humidifying, windows wet" : "Humidifying",
  };
}
