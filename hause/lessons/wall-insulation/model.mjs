// Single source of truth for the "wall-insulation" lesson: steady-state heat flow through a wood-frame outside
// wall, worked out with thermal resistances (RSI, in m2 K/W) and the parallel-path method. Imported by
// model.test.mjs and embedded verbatim into the standalone HTML by build.mjs.
//
// Illustrative values (typical Canadian wood-frame walls, not any maker's product):
//
//   Layers in series, outside to inside, in RSI (m2 K/W):
//     outside air film 0.03, siding 0.11, rigid foam (if any), wood sheathing 0.10,
//     the framing layer (insulated bay or stud), drywall 0.08, inside air film 0.12.
//     The rainscreen gap is vented to outdoors, so it is given no resistance of its own. The sheathing
//     membrane and the polyethylene sheet are too thin to count. (The usual convention for a vented gap drops the
//     siding too and uses a still-air outside film of about 0.12. Keeping siding 0.11 and film 0.03 is a small
//     simplification: it changes both walls by about 0.02 and leaves the 25 mm answer unchanged.)
//     Fixed layers: 0.03 + 0.11 + 0.10 + 0.08 + 0.12 = 0.44.
//
//   The framing layer, two paths side by side (parallel-path method):
//     insulated bay: the batt's rating. 2x4 wall: RSI 2.11 (R-12), 89 mm deep. 2x6 wall: RSI 3.52 (R-20), 140 mm.
//     wood stud: 0.0085 RSI for each mm of depth. 89 mm -> 0.7565. 140 mm -> 1.19.
//     framing fraction: 23 % of the wall area is wood (studs, plates, extra studs at openings), 77 % is bay.
//
//   Exterior rigid foam: RSI 0.88 for each 25 mm (0.0352 per mm, about R-5 per inch). It covers bays and studs.
//
//   Each path:  bay path  = 0.44 + foam + batt        stud path = 0.44 + foam + 0.0085 x depth
//   Wall:       U = 0.77 / bay path + 0.23 / stud path       effective RSI = 1 / U
//     1970s 2x4, no foam:  bay 2.55, stud 1.1965.  U = 0.30196 + 0.19223 = 0.49419 -> RSI 2.0235, shown 2.02
//     Modern 2x6, no foam: bay 3.96, stud 1.63.    U = 0.19444 + 0.14110 = 0.33555 -> RSI 2.9802, shown 2.98
//     2x4 + 25 mm foam:    bay 3.43, stud 2.0765.  U = 0.22449 + 0.11076 = 0.33525 -> RSI 2.9828, shown 2.98
//     2x4 + 20 mm foam:    bay 3.254, stud 1.9005. U = 0.23663 + 0.12102 = 0.35765 -> RSI 2.7960, shown 2.80
//     2x4 + 50 mm foam:    bay 4.31, stud 2.9565.  U = 0.17865 + 0.07780 = 0.25645 -> RSI 3.8994, shown 3.90
//   So 25 mm of foam is the least, in 5 mm steps, that brings the old wall up to the modern wall's rating.
//
//   Heat loss through each square metre:  (21 C indoors - outdoor C) x U, in W/m2.
//     At -30 C: 51 x 0.49419 = 25.2 W/m2 (2x4)   51 x 0.33555 = 17.1 W/m2 (2x6)   51 x 0.33525 = 17.1 (2x4 + 25 mm)
//
//   Temperature at the back (inner face) of the sheathing, through an insulated bay. The temperature drops in
//   step with the resistances, so the share of the drop that happens outside that point is
//     (0.03 + 0.11 + foam + 0.10) / bay path.
//     2x4 at -30 C: -30 + 51 x 0.24 / 2.55 = -25.2 C.     2x6: -30 + 51 x 0.24 / 3.96 = -26.9 C.
//     2x4 + 25 mm foam: -30 + 51 x 1.12 / 3.43 = -13.3 C.  Foam puts more of the resistance outside the
//     sheathing, so the sheathing runs warmer. Deeper batts alone do the opposite.
//
//   Dew point of the house air: 21 C at 30 % relative humidity, a common winter level. With the Magnus formula
//   (17.62, 243.12 C): g = ln(0.30) + 17.62 x 21 / (243.12 + 21) = 0.19698, dew point = 243.12 x g / (17.62 - g)
//   = 2.7 C. House air that reaches a surface colder than that leaves water on it, and below 0 C, frost.
//
//   Inside surface of the drywall, for the thermal-camera view (one path at a time, a simplification):
//     surface = 21 - (21 - outdoor) x 0.12 / path.  2x4 at -30 C: bay 18.6 C, stud 15.9 C.
//     A bay with no insulation is taken as an air space of RSI 0.17: 21 - 51 x 0.12 / 0.61 = 11.0 C.
//   The thermal picture's colours run from purple at 10 C to yellow at 21 C.

export const VARIANTS = {
  old: { label: "1970s 2x4 wall", studDepthMm: 89, battRsi: 2.11, outdoorC: -30, foamMm: 0 },
  modern: { label: "Modern 2x6 wall", studDepthMm: 140, battRsi: 3.52, outdoorC: -30, foamMm: 0 },
};

export const BASE_VARIANT = "old";

export const SPEC = {
  indoorC: 21,
  filmOutRsi: 0.03,
  sidingRsi: 0.11,
  sheathingRsi: 0.10,
  drywallRsi: 0.08,
  filmInRsi: 0.12,
  studRsiPerMm: 0.0085,
  framingFraction: 0.23,
  foamRsiPerMm: 0.0352, // RSI 0.88 for each 25 mm
  emptyBayRsi: 0.17, // an uninsulated stud bay, treated as an air space
  indoorRhPct: 30,
  rToRsi: 5.678, // R-value (ft2 F h/Btu) = RSI x 5.678
  outdoorMinC: -40,
  outdoorMaxC: 10,
  foamMinMm: 0,
  foamMaxMm: 100,
  foamStepMm: 5,
  thermalLowC: 10, // purple end of the thermal picture
  thermalHighC: 21, // yellow end
};

function clamp(v, lo, hi) {
  const n = Number(v);
  if (!Number.isFinite(n)) return lo;
  return Math.max(lo, Math.min(hi, n));
}
const round1 = (x) => Math.round(x * 10) / 10 + 0;
const round2 = (x) => Math.round(x * 100) / 100 + 0;

const FIXED_RSI = SPEC.filmOutRsi + SPEC.sidingRsi + SPEC.sheathingRsi + SPEC.drywallRsi + SPEC.filmInRsi; // 0.44
const OUTSIDE_OF_SHEATHING_BACK = SPEC.filmOutRsi + SPEC.sidingRsi + SPEC.sheathingRsi; // 0.24

// effective wall resistance by the parallel-path method, unrounded
function wallRsi(spec, foamMm) {
  const foam = foamMm * SPEC.foamRsiPerMm;
  const bay = FIXED_RSI + foam + spec.battRsi;
  const stud = FIXED_RSI + foam + spec.studDepthMm * SPEC.studRsiPerMm;
  const u = (1 - SPEC.framingFraction) / bay + SPEC.framingFraction / stud;
  return { foam, bay, stud, u, rsi: 1 / u };
}

// the modern 2x6 wall with no foam: the mark the challenge asks the old wall to reach
const MODERN_RSI = wallRsi(VARIANTS.modern, 0).rsi; // 2.9802

// dew point of the house air (Magnus formula)
const DEW_POINT_C = (() => {
  const g = Math.log(SPEC.indoorRhPct / 100) + (17.62 * SPEC.indoorC) / (243.12 + SPEC.indoorC);
  return round1((243.12 * g) / (17.62 - g)); // 2.7
})();

/**
 * @param {{ outdoorC?: number, foamMm?: number }} [params]
 * @param {string} [variant]
 */
export function simModel(params = {}, variant = BASE_VARIANT) {
  const name = variant in VARIANTS ? variant : BASE_VARIANT;
  const spec = VARIANTS[name];
  const outdoorC = Math.round(clamp(params.outdoorC ?? spec.outdoorC, SPEC.outdoorMinC, SPEC.outdoorMaxC));
  const foamMm = Math.round(clamp(params.foamMm ?? spec.foamMm, SPEC.foamMinMm, SPEC.foamMaxMm) / SPEC.foamStepMm) * SPEC.foamStepMm;

  const w = wallRsi(spec, foamMm);
  const dT = SPEC.indoorC - outdoorC;
  const heatLossW = round1(dT * w.u);

  // back of the sheathing, through an insulated bay
  const sheathingC = round1(outdoorC + (dT * (OUTSIDE_OF_SHEATHING_BACK + w.foam)) / w.bay);
  const belowDewPoint = sheathingC < DEW_POINT_C;
  const sheathingState = !belowDewPoint ? "dry" : sheathingC < 0 ? "frost" : "damp";

  // inside face of the drywall, for the thermal picture
  const surface = (path) => SPEC.indoorC - (dT * SPEC.filmInRsi) / path;
  const baySurfaceC = round1(surface(w.bay));
  const studSurfaceC = round1(surface(w.stud));
  const emptyBaySurfaceC = round1(surface(FIXED_RSI + w.foam + SPEC.emptyBayRsi));
  const span = SPEC.thermalHighC - SPEC.thermalLowC;
  const heatNorm = (c) => Number(clamp((c - SPEC.thermalLowC) / span, 0, 1).toFixed(3));

  // the challenge: the least foam, in slider steps, that brings the 1970s wall to the modern wall's rating
  const matchesModern = w.rsi >= MODERN_RSI;
  const matchedOneStepLess = foamMm >= SPEC.foamStepMm && wallRsi(spec, foamMm - SPEC.foamStepMm).rsi >= MODERN_RSI;
  const leastFoamMatch = name === "old" && matchesModern && !matchedOneStepLess;

  return {
    variant: name,
    outdoorC,
    foamMm,
    studDepthMm: spec.studDepthMm,
    battRsi: spec.battRsi,
    foamRsi: round2(w.foam),
    bayPathRsi: round2(w.bay),
    studPathRsi: round2(w.stud),
    effectiveRsi: round2(w.rsi),
    rValue: round1(w.rsi * SPEC.rToRsi),
    modernRsi: round2(MODERN_RSI),
    heatLossW,
    sheathingC,
    dewPointC: DEW_POINT_C,
    belowDewPoint,
    sheathingState,
    baySurfaceC,
    studSurfaceC,
    emptyBaySurfaceC,
    matchesModern,
    leastFoamMatch,
    // 0..1 values for the scene: colours of the thermal picture, and how hard heat is flowing
    bayHeat: heatNorm(baySurfaceC),
    studHeat: heatNorm(studSurfaceC),
    emptyHeat: heatNorm(emptyBaySurfaceC),
    flowNorm: Number(clamp(heatLossW / 40, 0, 1).toFixed(3)),
    status: matchesModern ? "As good as a modern 2x6 wall" : "Below a modern 2x6 wall",
  };
}
