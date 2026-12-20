// Single source of truth for the "mini-split" lesson: a steady-state model of one ductless mini-split
// (one outdoor unit and one wall-mounted indoor head) serving one zone of a detached house in a cold climate.
// Imported by model.test.mjs and embedded verbatim into the standalone HTML by build.mjs.
//
// Illustrative sizing (one cold-climate head of about 5 kW, not any maker's product):
//
//   The zone
//     UA is how many watts the zone loses (or gains) for each degree between indoors and outdoors.
//     It is a control, 60 to 200 W per degree in steps of 10.
//     Heating: the room is kept at 21 C, so the zone needs  L = UA x (21 - outdoor)  watts.
//       At UA 120 and -12 C: 120 x (21 - (-12)) = 120 x 33 = 3,960 W = 3.96 kW.
//       Free heat from the sun, people and appliances is left out, as it usually is when heating is sized.
//       On a real mild day that free heat makes the zone need even less.
//     Cooling: the room is kept at 24 C, and the sun, people and appliances add 0.6 kW, so the
//       zone needs  G = UA x (outdoor - 24) + 600  watts, never less than zero.
//       At UA 120 and 30 C: 120 x 6 + 600 = 1,320 W = 1.32 kW.
//
//   How much heat the head can move (illustrative cold-climate curve)
//     Heating, at full speed:
//       5.0 kW at -15 C and warmer (the model holds it at 5.0 kW on mild days too);
//       below -15 C it falls in a straight line, 0.15 kW for each degree: 5.0 - 0.15 x (-15 - outdoor).
//         at -25 C: 5.0 - 0.15 x 10 = 3.5 kW;  at -30 C: 5.0 - 0.15 x 15 = 2.75 kW.
//       A real cold-climate unit of this kind stops below about -30 C. The Outdoors slider stops at -30 C,
//       so the model never reaches that.
//     Cooling, at full speed: 5.0 kW at every outdoor temperature on the slider (illustrative).
//     The inverter can slow the compressor down to 1.0 kW of heat moved, and no lower.
//
//   What the head does
//     need = 0                 -> off, nothing to do.
//     0 < need < 1.0 kW        -> it cannot slow down any further, so it runs at 1.0 kW and stops, again and
//                                 again (cycling). Averaged over time it moves exactly what the zone needs,
//                                 and it is on for  need / 1.0  of the time.
//     1.0 kW <= need <= most   -> it runs steadily at exactly the need (the inverter matches it).
//     need > most              -> it runs flat out and falls short by  need - most.
//       At UA 120 that starts at -18 C: 120 x 39 = 4.68 kW of need against 5.0 - 0.15 x 3 = 4.55 kW.
//
//   Efficiency (COP: heat moved for each unit of electricity)
//     45 % of the ideal (Carnot) value between the two refrigerant temperatures, in kelvin:
//     Heating: the indoor coil condenses at 45 C; the outdoor coil boils 6 degrees colder than the outdoor air.
//       COP = 0.45 x Tc / (Tc - Te), Tc = 45 + 273.15 = 318.15 K, Te = outdoor - 6 + 273.15
//       Tc - Te = 45 - (outdoor - 6) = 51 - outdoor degrees, so
//         at -12 C: 0.45 x 318.15 / 63 = 143.1675 / 63 = 2.2725, shown as 2.27
//         at -10 C: 0.45 x 318.15 / 61 = 2.347;  at +5 C: 0.45 x 318.15 / 46 = 3.112
//     Cooling (the same idea run the other way): the indoor coil boils at 6 C; the outdoor coil condenses
//       12 degrees hotter than the outdoor air.
//       COP = 0.45 x Te / (Tc - Te), Te = 6 + 273.15 = 279.15 K, Tc = outdoor + 12 + 273.15
//       Tc - Te = outdoor + 6 degrees, so
//         at 30 C: 0.45 x 279.15 / 36 = 125.6175 / 36 = 3.4894, shown as 3.49
//       Cooling runs only when outdoor + 6 is at least 21 degrees (the zone needs no cooling below 15 C even
//       at UA 60), so the denominator is never small.
//     The COP is the same at every speed in this model. Real inverter units do a little better at part speed,
//     and lose a little each time they stop and start; the model leaves both out.
//
//   Electricity = heat moved / COP.
//     At UA 120 and -12 C: 3.96 / 2.2725 = 1.7426 kW, shown as 1.74.
//     Heating: heat taken from the outdoor air = heat moved - electricity = 3.96 - 1.7426 = 2.2174, shown as 2.22.
//     Cooling: heat given to the outdoor air = heat moved + electricity.
//     At UA 120 and 30 C cooling: 1.32 / 3.4894 = 0.3783 kW, shown as 0.38.
//
//   Checks that the assumptions agree with each other
//     Heating: the indoor coil at 45 C is hotter than the 21 C room, and the outdoor coil (outdoor - 6) is
//       colder than the outdoor air, so heat flows the right way at both coils.
//     Cooling: the indoor coil at 6 C is colder than the 24 C room and below its dew point (about 13 C at
//       50 % humidity), so water condenses on it; the outdoor coil (outdoor + 12) is hotter than the outdoor air.
//     Compressor power at full output is at most 5.0 / 2.17 = 2.3 kW (at -15 C), a believable size for a 5 kW head.
//
//   Condensate (cooling only)
//     A fixed 25 % of the cooling dries the air (latent heat); the rest cools it (illustrative; Calgary's
//     summer air is dry). Each litre of water condensed gives up about 0.68 kWh (2,450 kJ per kg).
//       At UA 120 and 30 C: 0.25 x 1.32 = 0.33 kW; 0.33 / 0.68 = 0.485 L each hour, shown as 0.5.
//
//   Frost (heating only)
//     When the outdoor coil runs below 0 C (outdoor colder than +6 C), water from the air freezes on its fins
//     and the unit has to stop and melt it now and then (defrost). The model only flags that this happens.
//
//   The challenge (mild days)
//     The head runs steadily only while the zone needs at least 1.0 kW.
//     Heating at UA 120: 120 x (21 - 12) = 1,080 W, steady; 120 x (21 - 13) = 960 W, cycling. Edge: 12 C.
//     Cooling at UA 120: 120 x (28 - 24) + 600 = 1,080 W, steady; at 27 C, 960 W, cycling. Edge: 28 C.

export const VARIANTS = {
  heat: { label: "Heating", outdoorC: -12, uaWK: 120 },
  cool: { label: "Cooling", outdoorC: 30, uaWK: 120 },
};

export const BASE_VARIANT = "heat";

export const SPEC = {
  outdoorMinC: -30,
  outdoorMaxC: 40,
  uaMin: 60,
  uaMax: 200,
  uaStep: 10,
  heatSetC: 21, // room temperature kept in heating
  coolSetC: 24, // room temperature kept in cooling
  coolGainsW: 600, // sun, people and appliances in the zone on a summer day
  maxKW: 5.0, // most heat the head moves at full speed (heating at -15 C and warmer, and all cooling)
  fullDownToC: -15, // heating output starts to fall below this
  dropKWperK: 0.15, // heating output lost for each degree below -15 C
  minKW: 1.0, // the slowest the inverter can run
  carnotShare: 0.45,
  heatCondC: 45, // indoor coil in heating
  heatEvapBelowK: 6, // outdoor coil below the outdoor air in heating
  coolEvapC: 6, // indoor coil in cooling
  coolCondAboveK: 12, // outdoor coil above the outdoor air in cooling
  latentShare: 0.25, // share of the cooling that dries the air
  kWhPerLitre: 0.68, // 2,450 kJ per kg / 3,600
};

function clamp(v, lo, hi) {
  const n = Number(v);
  if (!Number.isFinite(n)) return lo;
  return Math.max(lo, Math.min(hi, n));
}
const round1 = (x) => Math.round(x * 10) / 10 + 0; // + 0 turns -0 into 0
const round2 = (x) => Math.round(x * 100) / 100 + 0;

// most heat the head can move at full speed, in watts (whole watts, so comparisons are exact)
function mostW(heating, outdoorC) {
  if (!heating || outdoorC >= SPEC.fullDownToC) return SPEC.maxKW * 1000;
  return Math.round((SPEC.maxKW - SPEC.dropKWperK * (SPEC.fullDownToC - outdoorC)) * 1000);
}

// what the zone needs, in watts (UA and the temperatures are whole numbers, so this is exact)
function needW(heating, outdoorC, uaWK) {
  if (heating) return Math.max(0, uaWK * (SPEC.heatSetC - outdoorC));
  return Math.max(0, uaWK * (outdoorC - SPEC.coolSetC) + SPEC.coolGainsW);
}

function modeOf(heating, outdoorC, uaWK) {
  const need = needW(heating, outdoorC, uaWK);
  if (need <= 0) return "off";
  if (need < SPEC.minKW * 1000) return "cycling";
  if (need > mostW(heating, outdoorC)) return "short";
  return "steady";
}

/**
 * @param {{ outdoorC?: number, uaWK?: number }} [params]
 * @param {string} [variant]
 */
export function simModel(params = {}, variant = BASE_VARIANT) {
  const name = variant in VARIANTS ? variant : BASE_VARIANT;
  const preset = VARIANTS[name];
  const heating = name === "heat";
  // sliders: outdoor temperature in whole degrees, zone heat loss in steps of 10 W per degree
  const outdoorC = Math.round(clamp(params.outdoorC ?? preset.outdoorC, SPEC.outdoorMinC, SPEC.outdoorMaxC));
  const uaWK = Math.round(clamp(params.uaWK ?? preset.uaWK, SPEC.uaMin, SPEC.uaMax) / SPEC.uaStep) * SPEC.uaStep;

  const need = needW(heating, outdoorC, uaWK);
  const most = mostW(heating, outdoorC);
  const mode = modeOf(heating, outdoorC, uaWK);
  const running = mode !== "off";
  const movedW = mode === "off" ? 0 : mode === "short" ? most : need; // averaged over time when cycling

  // refrigerant temperatures in the two coils, C
  const outdoorRefC = heating ? outdoorC - SPEC.heatEvapBelowK : outdoorC + SPEC.coolCondAboveK;
  const indoorRefC = heating ? SPEC.heatCondC : SPEC.coolEvapC;
  // temperature lift between the coils, in degrees (the same size in C and K)
  const liftK = heating ? SPEC.heatCondC - outdoorRefC : outdoorRefC - SPEC.coolEvapC;
  const hotK = SPEC.heatCondC + 273.15, coldK = SPEC.coolEvapC + 273.15;
  const copRaw = running ? (SPEC.carnotShare * (heating ? hotK : coldK)) / liftK : 0;
  const elecRawKW = running ? movedW / 1000 / copRaw : 0;

  // compressor output while it runs, as a share of full output
  const speedShare = !running ? 0 : mode === "cycling" ? (SPEC.minKW * 1000) / most : movedW / most;
  const onShare = !running ? 0 : mode === "cycling" ? need / (SPEC.minKW * 1000) : 1;

  // the challenge: steady here, and one whole degree milder the zone needs less than the minimum
  const milderC = heating ? outdoorC + 1 : outdoorC - 1;
  const milderMode = milderC > SPEC.outdoorMaxC || milderC < SPEC.outdoorMinC ? "off" : modeOf(heating, milderC, uaWK);
  const atSteadyEdge = mode === "steady" && (milderMode === "cycling" || milderMode === "off");

  const condensateLph = !heating && running ? round1((movedW / 1000) * SPEC.latentShare / SPEC.kWhPerLitre) : 0;

  return {
    variant: name,
    heating,
    outdoorC,
    uaWK,
    needKW: round2(need / 1000),
    mostKW: round2(most / 1000),
    minKW: SPEC.minKW,
    mode,
    running,
    steady: mode === "steady",
    cycling: mode === "cycling",
    short: mode === "short",
    heatKW: round2(movedW / 1000),
    shortKW: mode === "short" ? round2((need - most) / 1000) : 0,
    cop: running ? round2(copRaw) : 0,
    elecKW: round2(elecRawKW),
    // heating: taken from the outdoor air; cooling: given to the outdoor air
    outdoorAirKW: running ? round2(heating ? movedW / 1000 - elecRawKW : movedW / 1000 + elecRawKW) : 0,
    outdoorRefC,
    indoorRefC,
    liftK: running ? liftK : 0,
    speedPct: Math.round(speedShare * 100),
    onPct: Math.round(onShare * 100),
    atSteadyEdge,
    frost: heating && running && outdoorRefC < 0,
    condensateLph,
    // 0..1 values for the animation
    speedNorm: Number(speedShare.toFixed(3)),
    onShare: Number(onShare.toFixed(3)),
    status:
      mode === "off" ? "Not needed, head off"
      : mode === "cycling" ? "Below the slowest speed, stopping and starting"
      : mode === "short" ? "Flat out and falling short"
      : "Running steadily, matched to the zone",
  };
}
