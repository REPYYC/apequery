// Single source of truth for the "ice-dam" lesson: a steady heat balance for the attic over a heated top floor in
// winter, the temperature of the shingles under the snow that follows from it, and whether that melts the snow.
// Imported by model.test.mjs and embedded verbatim into the standalone HTML by build.mjs.
//
// Illustrative sizing (one storey-and-attic slice of a detached house in a cold Canadian climate, not any maker's
// product). Every number below can be worked by hand.
//
//   The attic gains heat from the house below and loses it to outdoors through the roof. In steady state the two
//   are equal:
//       (21 - Ta) x (Aceiling / Rceiling + 1.21 x Leak) = (Ta - Tout) x (Aroof / Rroof + 1.21 x Vent)
//     Ta        attic air temperature, C (one temperature for the whole attic)
//     21        the rooms below, C
//     Aceiling  100 m2 of ceiling
//     Rceiling  the attic insulation, RSI in m2 K/W (the control). The drywall and the air films are left out.
//     Leak      warm house air leaking up into the attic, L/s: 40 for the leaky ceiling, 5 for the sealed one
//     Aroof     115 m2 of roof (the slope makes it bigger than the ceiling)
//     Rroof     inside air film 0.12 + roof sheathing and shingles 0.15 + 200 mm of snow 1.33 + outside film 0.03
//               = 1.63 m2 K/W. The snow is taken at 0.15 W/(m K): 0.200 / 0.15 = 1.33.
//     Vent      outdoor air through the soffit and roof vents, 30 L/s in both versions
//     1.21      W/K for each L/s of air: 1.2 kg/m3 x 1.006 kJ/(kg K) = 1.207, rounded to 1.21
//   Solving for Ta, with a = Aceiling / Rceiling + 1.21 x Leak and b = Aroof / Rroof + 1.21 x Vent:
//       Ta = (21 x a + Tout x b) / (a + b)
//     b = 115 / 1.63 + 1.21 x 30 = 70.552 + 36.3 = 106.852 W/K
//
//   Leaky ceiling at the preset (RSI 3.5, -10 C):
//     a = 100 / 3.5 + 1.21 x 40 = 28.571 + 48.4 = 76.971 W/K
//     Ta = (21 x 76.971 - 10 x 106.852) / 183.823 = (1616.40 - 1068.52) / 183.823 = 2.980 C, shown as 3.0
//   Sealed ceiling at the preset:
//     a = 28.571 + 1.21 x 5 = 34.621 W/K
//     Ta = (727.05 - 1068.52) / 141.473 = -2.414 C, shown as -2.4
//
//   Heat into the attic: (21 - Ta) x a. The share carried by the leaking air is 1.21 x Leak / a (it does not
//   depend on the temperatures).
//     Leaky:  18.020 x 76.971 = 1387.0 W, shown to the nearest 10 W as 1390; leaks 48.4 / 76.971 = 62.9 %, shown as 63
//     Sealed: 23.414 x 34.621 = 810.6 W, shown as 810; leaks 6.05 / 34.621 = 17.5 %, shown as 17
//       (17.47 rounds down to 17)
//   Sealing the leaks makes the attic colder, so a little more heat passes through the insulation itself
//   (28.571 x 23.414 = 669 W against 28.571 x 18.020 = 515 W), but far less heat reaches the attic in all.
//
//   Shingles under the snow. Heat passes up through the roof in series. The share of the temperature drop from the
//   attic air to outdoors that is taken by the snow and the outside film is (1.33 + 0.03) / 1.63 = 0.8344, so
//       Ti = Tout + (Ta - Tout) x 0.8344
//     Leaky:  -10 + 12.980 x 0.8344 = 0.830 C, shown as 0.8: above freezing, so the snow melts from below.
//     Sealed: -10 + 7.586 x 0.8344 = -3.670 C, shown as -3.7: the snow stays frozen.
//   The model compares the shingle temperature as the readout shows it (to 0.1 C) with 0 C, so what the learner
//   reads is what is judged. Melting needs a reading above 0.0; 0.0 itself counts as not melting.
//   The eave hangs past the wall with outdoor air above and below it, so it is taken to be at the outdoor
//   temperature. The control stops at -1 C, so the eave is always below freezing here: water that runs down onto
//   it freezes. Whenever the snow melts from below, the model says an ice dam grows.
//
//   Frost in the attic. Moist house air that leaks up meets the underside of the roof sheathing. That surface is
//       Ts = Ta - (Ta - Tout) x 0.12 / 1.63
//   The model draws frost on the nail tips only with the leaky ceiling and only when Ts is below 0 C.
//     Leaky at RSI 3.5: -13 C gives Ta 1.237, Ts = 1.237 - 14.237 x 0.07362 = 0.189 C (no frost);
//                       -14 C gives Ta 0.655, Ts = 0.655 - 14.655 x 0.07362 = -0.424 C (frost).
//
//   The challenge (insulation in steps of RSI 0.5, -10 C, leaky ceiling):
//     RSI 5.0: a = 20 + 48.4 = 68.4;   Ta = (1436.40 - 1068.52) / 175.252 = 2.099; Ti = -10 + 12.099 x 0.8344
//              = 0.095 C, shown as 0.1: the snow melts.
//     RSI 5.5: a = 18.182 + 48.4 = 66.582; Ta = (1398.22 - 1068.52) / 173.434 = 1.901; Ti = -10 + 11.901 x 0.8344
//              = -0.070 C, shown as -0.1: frozen. So RSI 5.5 is the least that keeps the shingles below 0 C.
//   Sealed ceiling at -10 C: RSI 1.5 gives Ti 0.474 C (shown 0.5, melts); RSI 2.0 gives -1.101 C (shown -1.1).
//
//   Left out: sun on the roof, wind, the heat stored in the snow and the roof, the latent heat taken up while the
//   snow is melting (once melting starts the shingles are held near 0 C), snow depth that changes, and leaks and
//   ventilation that change with the weather. The insulation is taken as even across the whole ceiling, although
//   in a real attic it is thinner at the eave, where the roof comes down.

export const VARIANTS = {
  leaky: { label: "Leaky ceiling", rsi: 3.5, outdoorC: -10 },
  sealed: { label: "Sealed ceiling", rsi: 3.5, outdoorC: -10 },
};

export const BASE_VARIANT = "leaky";

// warm house air leaking up into the attic, L/s
export const LEAK_LPS = { leaky: 40, sealed: 5 };

export const SPEC = {
  indoorC: 21,
  ceilingM2: 100,
  roofM2: 115,
  rInsideFilm: 0.12, // m2 K/W
  rDeck: 0.15, // roof sheathing and shingles
  rSnow: 1.33, // 200 mm of snow at 0.15 W/(m K)
  rOutsideFilm: 0.03,
  rRoof: 1.63, // the sum of the four above
  snowMm: 200,
  ventLps: 30, // outdoor air through the soffit and roof vents
  airWPerLpsK: 1.21, // 1.2 kg/m3 x 1.006 kJ/(kg K)
  rsiMin: 1,
  rsiMax: 10.5,
  rsiStep: 0.5,
  outdoorMinC: -30,
  outdoorMaxC: -1,
  insulationMmPerRsi: 40, // blown cellulose, about RSI 0.025 for each mm: used only for the drawing
};

function clamp(v, lo, hi) {
  const n = Number(v);
  if (!Number.isFinite(n)) return lo;
  return Math.max(lo, Math.min(hi, n));
}
const round1 = (x) => Math.round(x * 10) / 10 + 0; // + 0 turns -0 into 0
const round10 = (x) => Math.round(x / 10) * 10 + 0;

// the steady heat balance, before any rounding
function balance(rsi, outdoorC, leakLps) {
  const a = SPEC.ceilingM2 / rsi + SPEC.airWPerLpsK * leakLps; // W/K, house to attic
  const b = SPEC.roofM2 / SPEC.rRoof + SPEC.airWPerLpsK * SPEC.ventLps; // W/K, attic to outdoors
  const attic = (SPEC.indoorC * a + outdoorC * b) / (a + b);
  const snowShare = (SPEC.rSnow + SPEC.rOutsideFilm) / SPEC.rRoof; // 0.8344
  const shingle = outdoorC + (attic - outdoorC) * snowShare;
  const sheathing = attic - (attic - outdoorC) * (SPEC.rInsideFilm / SPEC.rRoof);
  return { a, b, attic, shingle, sheathing };
}
// melting as the readout shows it: above 0.0 C to one decimal
const meltsAt = (rsi, outdoorC, leakLps) => round1(balance(rsi, outdoorC, leakLps).shingle) > 0;

/**
 * @param {{ rsi?: number, outdoorC?: number }} [params]
 * @param {string} [variant]
 */
export function simModel(params = {}, variant = BASE_VARIANT) {
  const name = variant in VARIANTS ? variant : BASE_VARIANT;
  const preset = VARIANTS[name];
  // sliders: insulation in steps of RSI 0.5, outdoor temperature in whole degrees
  const rsi = Math.round(clamp(params.rsi ?? preset.rsi, SPEC.rsiMin, SPEC.rsiMax) / SPEC.rsiStep) * SPEC.rsiStep;
  const outdoorC = Math.round(clamp(params.outdoorC ?? preset.outdoorC, SPEC.outdoorMinC, SPEC.outdoorMaxC));
  const leakLps = LEAK_LPS[name];

  const { a, attic, shingle, sheathing } = balance(rsi, outdoorC, leakLps);
  const atticC = round1(attic);
  const shingleC = round1(shingle);
  const sheathingC = round1(sheathing);
  const melting = shingleC > 0;
  const heatW = round10((SPEC.indoorC - attic) * a);
  const leakW = round10((SPEC.indoorC - attic) * SPEC.airWPerLpsK * leakLps);
  const conductW = round10((SPEC.indoorC - attic) * (SPEC.ceilingM2 / rsi));
  const leakSharePct = Math.round(((SPEC.airWPerLpsK * leakLps) / a) * 100);
  const frost = name === "leaky" && sheathing < 0;

  // the least insulation that keeps the snow from melting: this step does not melt, and one step less would
  // (or this is already the bottom of the slider)
  const lower = rsi - SPEC.rsiStep;
  const leastRsiOk = !melting && (lower < SPEC.rsiMin || meltsAt(lower, outdoorC, leakLps));

  // how hard the snow melts from below, for the animation only: the heat reaching the underside of the snow
  // (W/m2) less what the snow can carry away, when the shingles sit at 0 C
  const meltFlux = attic / (SPEC.rInsideFilm + SPEC.rDeck) + outdoorC / (SPEC.rSnow + SPEC.rOutsideFilm);
  const meltNorm = melting ? Number(Math.max(0.3, Math.min(1, meltFlux / 12)).toFixed(3)) : 0;

  return {
    variant: name,
    rsi,
    outdoorC,
    indoorC: SPEC.indoorC,
    leakLps,
    ventLps: SPEC.ventLps,
    atticC,
    shingleC,
    sheathingC,
    eaveC: outdoorC,
    melting,
    iceDam: melting && outdoorC < 0,
    frost,
    heatW,
    leakW,
    conductW,
    leakSharePct,
    leastRsiOk,
    insulationMm: Math.round(rsi * SPEC.insulationMmPerRsi),
    // 0..1 values for the animation
    insulationNorm: Number(((rsi - SPEC.rsiMin) / (SPEC.rsiMax - SPEC.rsiMin)).toFixed(3)),
    leakNorm: Number((leakLps / LEAK_LPS.leaky).toFixed(3)),
    heatNorm: Number(Math.min(1, heatW / 2500).toFixed(3)),
    meltNorm,
    status: melting ? "Snow melting from below, ice dam growing" : "Snow stays frozen",
  };
}
