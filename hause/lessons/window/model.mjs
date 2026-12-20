// Single source of truth for the "window" lesson: a steady-state heat balance at the inside surface of a window's
// glass on a cold night, and the dew point of the room air. Imported by model.test.mjs and embedded verbatim
// into the standalone HTML by build.mjs.
//
// Illustrative numbers (one window in a detached house in a cold Canadian climate, not any maker's product):
//
//   Room air 21 C. Heat flows from the room air to the glass, through the glass and out. In steady state the
//   heat reaching the inside surface equals the heat passing through the whole window:
//       hIn x (21 - Ts) = U x (21 - Tout)
//   so the inside surface temperature is
//       Ts = 21 - U x (21 - Tout) / hIn
//   hIn = 8 W/(m2 K): the inside surface film coefficient (moving room air plus radiation to the room). It is an
//   assumption, held constant. Closed blinds or heavy curtains would lower it and make the glass colder.
//
//   U values (illustrative, W/(m2 K)):
//                                      bottom edge of glass   centre of glass
//     Double-pane, low-e, argon               2.8                  1.6
//     Triple-pane, low-e, argon               1.8                  0.8
//   The edge value stands for the strip of glass just above the spacer at the bottom, where heat also leaks
//   through the spacer and the frame and where the air sliding down the glass is coldest. It is the coldest spot
//   on the glass.
//
//   Worked example at -25 C outdoors (21 - (-25) = 46 K):
//     double edge   21 - 2.8 x 46 / 8 = 21 - 16.10 = 4.9 C        double centre 21 - 1.6 x 46 / 8 = 11.8 C
//     triple edge   21 - 1.8 x 46 / 8 = 21 - 10.35 = 10.65 C, shown as 10.7 C
//     triple centre 21 - 0.8 x 46 / 8 = 16.4 C
//
//   Dew point of the room air (Magnus formula, a = 17.62, b = 243.12 C, room at 21 C):
//       g  = ln(RH / 100) + a x 21 / (b + 21) = ln(RH / 100) + 1.40095
//       Td = b x g / (a - g)
//     RH 30 %: g = -1.20397 + 1.40095 = 0.19698, Td = 243.12 x 0.19698 / 17.42302 = 2.7 C
//     RH 40 %: g = -0.91629 + 1.40095 = 0.48466, Td = 243.12 x 0.48466 / 17.13534 = 6.9 C
//     RH 50 %: g = -0.69315 + 1.40095 = 0.70780, Td = 243.12 x 0.70780 / 16.91220 = 10.2 C
//
//   Condensation. The model compares the two numbers as the readouts show them (to 0.1 C). Water forms on the
//   bottom edge when its temperature is at or below the dew point. If the edge is also below 0 C, it is frost.
//     Double at -25 C: edge 4.9 C. 34 % -> Td 4.5 C, dry. 35 % -> Td 4.9 C, at the dew point, so wet.
//     Triple at -25 C: edge 10.7 C. 51 % -> Td 10.5 C, dry. 52 % -> Td 10.8 C, wet.
//   So on a -25 C night the highest humidity that keeps the bottom edge dry is 34 % (double) and 51 % (triple).
//
//   Heat loss through the middle of the glass: q = U centre x (21 - Tout), in W per m2 of glass.
//     double at -25 C: 1.6 x 46 = 73.6 W/m2; triple: 0.8 x 46 = 36.8 W/m2.

export const VARIANTS = {
  double: { label: "Double-pane", outdoorC: -25, humidityPct: 40 },
  triple: { label: "Triple-pane", outdoorC: -25, humidityPct: 40 },
};

export const BASE_VARIANT = "double";

// illustrative U values, W/(m2 K)
export const GLAZING = {
  double: { panes: 2, edgeU: 2.8, centreU: 1.6 },
  triple: { panes: 3, edgeU: 1.8, centreU: 0.8 },
};

export const SPEC = {
  indoorC: 21,
  hIn: 8, // W/(m2 K), inside surface film coefficient, an assumption
  magnusA: 17.62,
  magnusB: 243.12, // C
  outdoorMinC: -40,
  outdoorMaxC: 10,
  humidityMinPct: 15,
  humidityMaxPct: 60,
  challengeOutdoorC: -25,
};

function clamp(v, lo, hi) {
  const n = Number(v);
  if (!Number.isFinite(n)) return lo;
  return Math.max(lo, Math.min(hi, n));
}
// to 0.1, with a tiny nudge so values that are exactly halfway in decimal (10.65) round up as by hand,
// even when binary floating point stores them a hair low (10.649999...)
const round1 = (x) => Math.round(x * 10 + 1e-9) / 10;

// inside surface temperature of glass with this U value, C, unrounded
function surfaceC(u, outdoorC) {
  return SPEC.indoorC - (u * (SPEC.indoorC - outdoorC)) / SPEC.hIn;
}

// dew point of room air at 21 C and this relative humidity, C, unrounded
function dewPoint(humidityPct) {
  const a = SPEC.magnusA, b = SPEC.magnusB;
  const g = Math.log(humidityPct / 100) + (a * SPEC.indoorC) / (b + SPEC.indoorC);
  return (b * g) / (a - g);
}

// is the bottom edge dry, comparing the two values as shown?
const edgeDry = (edgeC, humidityPct) => edgeC > round1(dewPoint(humidityPct));

/**
 * @param {{ outdoorC?: number, humidityPct?: number }} [params]
 * @param {string} [variant]
 */
export function simModel(params = {}, variant = BASE_VARIANT) {
  const name = variant in VARIANTS ? variant : BASE_VARIANT;
  const preset = VARIANTS[name];
  const glazing = GLAZING[name];
  // sliders move in whole degrees and whole per cent
  const outdoorC = Math.round(clamp(params.outdoorC ?? preset.outdoorC, SPEC.outdoorMinC, SPEC.outdoorMaxC));
  const humidityPct = Math.round(clamp(params.humidityPct ?? preset.humidityPct, SPEC.humidityMinPct, SPEC.humidityMaxPct));

  const deltaC = SPEC.indoorC - outdoorC;
  const edgeC = round1(surfaceC(glazing.edgeU, outdoorC));
  const centreC = round1(surfaceC(glazing.centreU, outdoorC));
  const dewPointC = round1(dewPoint(humidityPct));
  const heatLossW = round1(glazing.centreU * deltaC);

  const edgeWet = edgeC <= dewPointC;
  const centreWet = centreC <= dewPointC;
  const frost = edgeWet && edgeC < 0;
  const surface = !edgeWet ? "dry" : frost ? "frost" : "water";

  // highest whole per cent on the slider that keeps the bottom edge dry at this outdoor temperature
  // (0 if even the lowest setting would wet it; that cannot happen within the slider range)
  let dryLimitPct = 0;
  for (let rh = SPEC.humidityMinPct; rh <= SPEC.humidityMaxPct; rh++) if (edgeDry(edgeC, rh)) dryLimitPct = rh;
  const atDryLimit = humidityPct === dryLimitPct;

  // 0..1 values for the animation
  const maxDelta = SPEC.indoorC - SPEC.outdoorMinC; // 61 K
  const maxLoss = GLAZING.double.centreU * maxDelta; // 97.6 W/m2
  const coolDrop = SPEC.indoorC - centreC; // how much colder than the room the middle of the glass is
  const maxDrop = (GLAZING.double.centreU * maxDelta) / SPEC.hIn; // 12.2 K
  const wetNorm = !edgeWet ? 0 : centreWet ? 1 : clamp((dewPointC - edgeC) / Math.max(0.1, centreC - edgeC), 0.05, 0.95);

  return {
    variant: name,
    panes: glazing.panes,
    outdoorC,
    humidityPct,
    indoorC: SPEC.indoorC,
    edgeU: glazing.edgeU,
    centreU: glazing.centreU,
    edgeC,
    centreC,
    dewPointC,
    heatLossW,
    edgeWet,
    centreWet,
    frost,
    surface,
    dryLimitPct,
    atDryLimit,
    wetNorm: Number(wetNorm.toFixed(3)),
    heatNorm: Number(clamp(heatLossW / maxLoss, 0, 1).toFixed(3)),
    coldNorm: Number(clamp(coolDrop / maxDrop, 0, 1).toFixed(3)),
    status: !edgeWet ? "Glass dry" : frost ? "Frost on the bottom edge" : centreWet ? "Water on the whole pane" : "Water on the bottom edge",
  };
}
