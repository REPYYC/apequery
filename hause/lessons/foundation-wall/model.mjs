// Single source of truth for the "foundation-wall" lesson: the water pressure on a basement wall when the soil
// beside it is soaked to a height h above the top of the footing. Imported by model.test.mjs and embedded
// verbatim into the standalone HTML by build.mjs.
//
// Illustrative values (one common Canadian basement, not any builder's design):
//
//   Water at rest presses harder the deeper you go. Water weighs 1000 kg for each cubic metre and gravity is
//   9.81 m/s2, so the pressure rises by 9.81 kPa for each metre of water height.
//     pressure at the base of the wall = 9.81 x h                      (kPa)
//   The pressure is zero at the top of the water and largest at the base, a triangle. The sideways force on
//   each metre length of wall is the area of that triangle:
//     force = 0.5 x (9.81 x h) x h = 4.905 x h x h                     (kN for each metre of wall)
//   The same force as a weight: 1 kN is the weight of 1000 / 9.81 = 101.9 kg, so
//     weight = force x 1000 / 9.81 = 500 x h x h                       (kg for each metre of wall)
//
//     h = 1.0 m:  9.81 kPa, shown 9.8.   4.905 kN, shown 4.9.    500 kg.
//     h = 2.0 m: 19.62 kPa, shown 19.6. 19.62 kN, shown 19.6.   2000 kg.
//     h = 1.40 m: 13.73 kPa, 9.61 kN, 980 kg.     h = 1.45 m: 14.22 kPa, 10.31 kN, 1051 kg, shown about 1050.
//   So in 0.05 m steps, 1.45 m is the lowest water height at which each metre of wall carries 1000 kg or more,
//   about the weight of a small car. (The exact height is the square root of 2, 1.414 m.)
//
//   Assumptions:
//   - Weeping tile working: the pipe carries the water away as fast as it arrives, so the water height at the
//     wall is taken as 0, whatever the Water in the soil control says. Real soil holds a little water for a while.
//   - Weeping tile clogged: the Water in the soil control sets the water height directly, from 0 to 2.2 m.
//     2.2 m is the soil surface in this drawing: the wall is 2.4 m tall and 0.2 m of it shows above the ground.
//   - Only the water is counted. The soil itself also pushes on the wall, wet or dry, and the wall is built for
//     that. Frost and clay that swells push too. None of that is in these numbers.
//   - The ground slope control changes no number. It only sets how the surface water is drawn and described:
//     sloping away, flat, or sloping toward the wall. 5 % away (5 cm of fall for each metre) is the preset.
//   - Water seeps in at the joint between the wall and the footing whenever water stands above the footing
//     and the pipe is clogged. How much seeps in is not worked out.

export const VARIANTS = {
  working: { label: "Weeping tile working", drains: true, waterM: 0, slopePct: 5 },
  clogged: { label: "Weeping tile clogged", drains: false, waterM: 1, slopePct: 5 },
};

export const BASE_VARIANT = "working";

export const SPEC = {
  kPaPerM: 9.81, // rise in water pressure for each metre of depth
  waterMinM: 0,
  waterMaxM: 2.2, // the soil surface, measured up from the top of the footing
  waterStepM: 0.05,
  slopeMinPct: -10, // minus: the ground falls toward the wall
  slopeMaxPct: 10, // plus: the ground falls away from the wall
  carKg: 1000, // about the weight of a small car
};

function clamp(v, lo, hi) {
  const n = Number(v);
  if (!Number.isFinite(n)) return lo;
  return Math.max(lo, Math.min(hi, n));
}
const round1 = (x) => Math.round(x * 10) / 10 + 0;

// weight, in kg, that presses as hard as the water does on one metre of wall (unrounded)
const weightKgAt = (h) => 500 * h * h;

/**
 * @param {{ waterM?: number, slopePct?: number }} [params]
 * @param {string} [variant]
 */
export function simModel(params = {}, variant = BASE_VARIANT) {
  const name = variant in VARIANTS ? variant : BASE_VARIANT;
  const spec = VARIANTS[name];
  // the control, snapped to whole 0.05 m steps (kept as a count of steps so 1.45 is exactly 29 steps)
  const steps = Math.round(clamp(params.waterM ?? spec.waterM, SPEC.waterMinM, SPEC.waterMaxM) / SPEC.waterStepM);
  const soilWaterM = Math.round(steps * 5) / 100;
  const slopePct = Math.round(clamp(params.slopePct ?? spec.slopePct, SPEC.slopeMinPct, SPEC.slopeMaxPct));

  // a working weeping tile holds the water at the wall near zero
  const hSteps = spec.drains ? 0 : steps;
  const waterHeightM = Math.round(hSteps * 5) / 100;

  const pressureKPa = round1(SPEC.kPaPerM * waterHeightM);
  const forceKN = round1(0.5 * SPEC.kPaPerM * waterHeightM * waterHeightM);
  const weightKg = Math.round(weightKgAt(waterHeightM) / 10) * 10 + 0;

  // the challenge: the lowest water height, in slider steps, at which a metre of wall carries a small car
  const carriesCar = weightKgAt(waterHeightM) >= SPEC.carKg;
  const carriedOneStepLower = hSteps >= 1 && weightKgAt(((hSteps - 1) * 5) / 100) >= SPEC.carKg;
  const lowestCarHeight = name === "clogged" && carriesCar && !carriedOneStepLower;

  const slopeWord = slopePct > 0 ? "away from the wall" : slopePct < 0 ? "toward the wall" : "flat";
  const surfaceLevel = slopePct > 0 ? 0 : slopePct < 0 ? 2 : 1; // drawing only: 0 little, 1 some, 2 a lot of surface water at the wall
  const seeping = !spec.drains && waterHeightM > 0;

  return {
    variant: name,
    drains: spec.drains,
    soilWaterM,
    slopePct,
    waterHeightM,
    pressureKPa,
    forceKN,
    weightKg,
    carriesCar,
    lowestCarHeight,
    seeping,
    slopeWord,
    surfaceLevel,
    // 0..1 values for the scene
    waterNorm: Number((waterHeightM / SPEC.waterMaxM).toFixed(3)),
    pressureNorm: Number(clamp((SPEC.kPaPerM * waterHeightM) / (SPEC.kPaPerM * SPEC.waterMaxM), 0, 1).toFixed(3)),
    tileFlowNorm: spec.drains ? [0.55, 0.75, 1][surfaceLevel] : 0,
    pumpRuns: spec.drains,
    status: spec.drains ? "Drained: no water stands against the wall" : seeping ? "Water stands against the wall and seeps in" : "Clogged, but the soil is dry for now",
  };
}
