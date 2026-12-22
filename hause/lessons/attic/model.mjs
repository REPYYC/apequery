// Single source of truth for the "attic" lesson: steady-state heat loss through the top-floor ceiling of a house,
// worked out with thermal resistances (RSI, in m2 K/W), plus the heat carried up by house air that leaks through
// holes in the ceiling. Imported by model.test.mjs and embedded verbatim into the standalone HTML by build.mjs.
//
// Illustrative values (a typical Canadian detached house with a vented attic, not any maker's product):
//
//   Ceiling, in series, in RSI (m2 K/W):
//     ceiling drywall and the two air films together: 0.25
//     loose-fill insulation: 0.025 for each mm of depth (about R-3.6 for each inch)
//     total RSI = 0.25 + 0.025 x depth in mm.        Imperial R-value = RSI x 5.678.
//       150 mm: 0.25 + 3.75  = 4.00   -> R-22.7
//       325 mm: 0.25 + 8.125 = 8.375  -> R-47.6
//       350 mm: 0.25 + 8.75  = 9.00   -> R-51.1
//       400 mm: 0.25 + 10.0  = 10.25  -> R-58.2
//     The framing is left out: the bottom chords of the trusses are buried once the fill is deeper than they are.
//     The model uses the full depth across the whole ceiling, though real fill thins out at the eaves.
//
//   Heat loss through each square metre:  (21 C indoors - outdoor C) / total RSI, in W/m2.
//     The vented attic is taken to be at the outdoor temperature.
//     At -30 C: 51 / 4.00 = 12.75 W/m2 (150 mm)    51 / 10.25 = 4.98 W/m2 (400 mm)    51 / 9.00 = 5.67 W/m2 (350 mm)
//     Over a 100 m2 ceiling: 1275 W, 498 W and 567 W.
//
//   House air leaking up through holes in the ceiling (the hatch, light fixtures, fans, pipes and wires):
//     1970s attic: 20 L/s. A loose hatch panel and an open recessed light.
//     Modern attic: 5 L/s. A weatherstripped hatch and an airtight light. No ceiling is perfectly tight.
//     Heat carried = 1.2 kg/m3 x 1005 J/(kg K) x flow x temperature difference = 1.206 W for each L/s and each
//     degree, used here as 1.2.
//     At -30 C: 1.2 x 20 x 51 = 1224 W (1970s)     1.2 x 5 x 51 = 306 W (modern)
//     Depth of insulation does not change the leak: loose fill does not stop air.
//
//   Vent area, by a common rule of thumb: 1 m2 of open vent for each 300 m2 of insulated ceiling, split between
//   the soffits and the roof. 100 m2 / 300 = 0.33 m2. It does not change with the controls.
//
//   The challenge mark: R-50, which is RSI 50 / 5.678 = 8.806. Depth needed: (8.806 - 0.25) / 0.025 = 342 mm,
//   so on a 25 mm slider 350 mm is the least depth that reaches it (R-51.1) and 325 mm falls short (R-47.6).

export const VARIANTS = {
  old: { label: "1970s attic", depthMm: 150, outdoorC: -30, leakLs: 20 },
  modern: { label: "Modern attic", depthMm: 400, outdoorC: -30, leakLs: 5 },
};

export const BASE_VARIANT = "old";

export const SPEC = {
  indoorC: 21,
  fixedRsi: 0.25, // ceiling drywall and air films together
  fillRsiPerMm: 0.025, // loose-fill insulation
  rToRsi: 5.678, // R-value (ft2 F h/Btu) = RSI x 5.678
  targetR: 50, // the challenge mark, RSI 8.806
  ceilingM2: 100, // the ceiling the whole-house numbers are worked out for
  ventRatio: 300, // 1 m2 of open vent for each 300 m2 of ceiling
  airWPerLsK: 1.2, // heat carried by 1 L/s of air for each degree
  depthMinMm: 50,
  depthMaxMm: 600,
  depthStepMm: 25,
  outdoorMinC: -40,
  outdoorMaxC: 10,
};

function clamp(v, lo, hi) {
  const n = Number(v);
  if (!Number.isFinite(n)) return lo;
  return Math.max(lo, Math.min(hi, n));
}
const round1 = (x) => Math.round(x * 10) / 10 + 0;
const round2 = (x) => Math.round(x * 100) / 100 + 0;

const totalRsi = (depthMm) => SPEC.fixedRsi + SPEC.fillRsiPerMm * depthMm;
const reachesTarget = (depthMm) => totalRsi(depthMm) * SPEC.rToRsi >= SPEC.targetR;

/**
 * @param {{ depthMm?: number, outdoorC?: number }} [params]
 * @param {string} [variant]
 */
export function simModel(params = {}, variant = BASE_VARIANT) {
  const name = variant in VARIANTS ? variant : BASE_VARIANT;
  const spec = VARIANTS[name];
  const outdoorC = Math.round(clamp(params.outdoorC ?? spec.outdoorC, SPEC.outdoorMinC, SPEC.outdoorMaxC));
  const depthMm = Math.round(clamp(params.depthMm ?? spec.depthMm, SPEC.depthMinMm, SPEC.depthMaxMm) / SPEC.depthStepMm) * SPEC.depthStepMm;

  const rsi = totalRsi(depthMm);
  const dT = SPEC.indoorC - outdoorC;
  const heatLossW = dT / rsi; // W/m2, through the insulation
  const ceilingLossW = heatLossW * SPEC.ceilingM2; // W, through the whole ceiling
  const leakW = SPEC.airWPerLsK * spec.leakLs * dT; // W, carried up by leaking house air

  // the challenge: the least depth, in slider steps, that brings the 1970s attic to R-50
  const meetsR50 = reachesTarget(depthMm);
  const metOneStepLess = depthMm - SPEC.depthStepMm >= SPEC.depthMinMm && reachesTarget(depthMm - SPEC.depthStepMm);
  const leastDepthR50 = name === "old" && meetsR50 && !metOneStepLess;

  // temperature at the top of the ceiling drywall, where the insulation starts (for the heat colours)
  const lidC = SPEC.indoorC - (dT * SPEC.fixedRsi) / rsi;

  return {
    variant: name,
    outdoorC,
    depthMm,
    indoorC: SPEC.indoorC,
    totalRsi: round2(rsi),
    rValue: round1(rsi * SPEC.rToRsi),
    heatLossW: round1(heatLossW),
    ceilingLossW: Math.round(ceilingLossW),
    leakLs: spec.leakLs,
    leakW: Math.round(leakW),
    ventAreaM2: round2(SPEC.ceilingM2 / SPEC.ventRatio),
    lidC: round1(lidC),
    meetsR50,
    leastDepthR50,
    // 0..1 values for the scene: how hard heat is flowing and how much house air is leaking
    flowNorm: Number(clamp(heatLossW / 20, 0, 1).toFixed(3)),
    leakNorm: Number(clamp(spec.leakLs / 20, 0, 1).toFixed(3)),
    status: meetsR50 ? "R-50 or better" : "Below R-50",
  };
}
