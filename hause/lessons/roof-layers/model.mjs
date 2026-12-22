// Single source of truth for the "roof-layers" lesson: the geometry of the layers at the eave of an asphalt
// shingle roof. It works out how wide the self-sticking ice and water membrane along the eave must be, and how
// many rows of it that takes. Imported by model.test.mjs and embedded verbatim into the standalone HTML by build.mjs.
//
// Illustrative values (a common Canadian wood-frame house, not any maker's product):
//
//   The rule used here: the membrane runs from the roof edge up to a point 300 mm inside the warm (inside) face
//   of the outside wall. The 300 mm is measured level, not along the roof.
//     level run = eave overhang + wall thickness + 0.30 m.   The wall is taken as 0.15 m thick.
//     The overhang is measured level, from the outside face of the wall to the roof edge.
//
//   Slope: a roof slope is given as rise in 12 (rise for every 12 of level run).
//     angle = atan(rise / 12).   4 in 12 -> 18.43 degrees, shown 18.4.   8 in 12 -> 33.69 degrees, shown 33.7.
//     cos(18.43) = 0.94868.   cos(33.69) = 0.83205.
//
//   Width along the slope = level run / cos(angle). A steeper roof needs more membrane for the same level run.
//     0.40 m overhang, 4 in 12: run 0.85, width 0.85 / 0.94868 = 0.896 m.
//     0.45 m overhang, 4 in 12: run 0.90, width 0.949 m.
//     0.60 m overhang, 4 in 12: run 1.05, width 1.107 m.
//     0.30 m overhang, 8 in 12: run 0.75, width 0.75 / 0.83205 = 0.901 m.
//     0.35 m overhang, 8 in 12: run 0.80, width 0.961 m.
//     0.60 m overhang, 8 in 12: run 1.05, width 1.262 m.
//
//   Rows: a roll is taken as 0.91 m wide. Each higher row laps 0.09 m over the row below, so each extra row adds
//   0.82 m.   rows = 1 if width <= 0.91, else 1 + ceil((width - 0.91) / 0.82).
//     covered width = 0.91 + 0.82 x (rows - 1):  1 row 0.91 m, 2 rows 1.73 m.
//     0.896 -> 1 row.  0.949 -> 2 rows.  1.107 -> 2 rows.  0.901 -> 1 row.  0.961 -> 2 rows.  1.262 -> 2 rows.
//     The slider runs from 0.25 m to 0.85 m. Its widest case is 0.85 m at 8 in 12: run 1.30, width 1.562 m, still 2 rows.
//   So one row is enough up to a 0.40 m overhang at 4 in 12, and up to 0.30 m at 8 in 12.
//
//   How far inside the warm face the membrane really reaches (level):
//     covered width x cos(angle) - overhang - 0.15.
//     0.60 m, 4 in 12, 2 rows: 1.73 x 0.94868 - 0.75 = 0.891 m.   0.40 m, 1 row: 0.91 x 0.94868 - 0.55 = 0.313 m.
//
//   Shingle coverage: a shingle is taken as 336 mm tall with 143 mm left showing (the exposure). Each row covers
//   the top 193 mm of the row below.
//     least layers at any point = floor(336 / 143) = 2.   336 - 2 x 143 = 50 mm of every row sits under two more
//     rows (three layers there, the headlap).   rows in each metre of slope = 1000 / 143 = 7.0.
//
//   Water backing up behind ice at the eave lies level, so on a low slope it reaches further up the roof. A pond
//   100 mm deep at its lower end reaches 0.10 / sin(angle) up the slope: 0.32 m at 4 in 12, 0.18 m at 8 in 12.
//   The 100 mm depth is only an example to compare the two slopes.

export const VARIANTS = {
  low: { label: "Low slope, 4 in 12", riseIn12: 4, overhangM: 0.6 },
  steep: { label: "Steep slope, 8 in 12", riseIn12: 8, overhangM: 0.6 },
};

export const BASE_VARIANT = "low";

export const SPEC = {
  wallThicknessM: 0.15,
  insideWarmFaceM: 0.3, // the membrane must reach this far inside the warm face of the wall, measured level
  rollWidthM: 0.91,
  rowLapM: 0.09, // each higher row laps this much over the row below
  overhangMinM: 0.25,
  overhangMaxM: 0.85,
  overhangStepM: 0.05,
  shingleHeightMm: 336,
  exposureMm: 143,
  pondDepthM: 0.1, // example depth of water behind an ice dam, for comparing slopes
};

function clamp(v, lo, hi) {
  const n = Number(v);
  if (!Number.isFinite(n)) return lo;
  return Math.max(lo, Math.min(hi, n));
}
const round1 = (x) => Math.round(x * 10) / 10 + 0;
const round2 = (x) => Math.round(x * 100) / 100 + 0;
const round3 = (x) => Math.round(x * 1000) / 1000 + 0;

const ROW_ADDS_M = SPEC.rollWidthM - SPEC.rowLapM; // 0.82

// width needed along the slope and the rows that takes, unrounded
function eave(riseIn12, overhangM) {
  const angle = Math.atan(riseIn12 / 12);
  const runM = overhangM + SPEC.wallThicknessM + SPEC.insideWarmFaceM;
  const widthM = runM / Math.cos(angle);
  // a tiny allowance keeps a width that equals the roll width from tipping into a second row by float error
  const rows = widthM <= SPEC.rollWidthM + 1e-9 ? 1 : 1 + Math.ceil((widthM - SPEC.rollWidthM) / ROW_ADDS_M - 1e-9);
  const coveredM = SPEC.rollWidthM + ROW_ADDS_M * (rows - 1);
  return { angle, runM, widthM, rows, coveredM };
}

/**
 * @param {{ overhangM?: number }} [params]
 * @param {string} [variant]
 */
export function simModel(params = {}, variant = BASE_VARIANT) {
  const name = variant in VARIANTS ? variant : BASE_VARIANT;
  const spec = VARIANTS[name];
  const steps = Math.round(clamp(params.overhangM ?? spec.overhangM, SPEC.overhangMinM, SPEC.overhangMaxM) / SPEC.overhangStepM);
  const overhangM = round2(steps * SPEC.overhangStepM);

  const e = eave(spec.riseIn12, overhangM);
  const reachInsideM = e.coveredM * Math.cos(e.angle) - overhangM - SPEC.wallThicknessM;

  // the challenge: the widest overhang, in slider steps, that one row still covers on the low-slope roof
  const oneRow = e.rows === 1;
  const nextOverhangM = round2(overhangM + SPEC.overhangStepM);
  const oneRowOneStepWider = nextOverhangM <= SPEC.overhangMaxM + 1e-9 && eave(spec.riseIn12, nextOverhangM).rows === 1;
  const widestOneRow = name === "low" && oneRow && !oneRowOneStepWider;

  const layersMin = Math.floor(SPEC.shingleHeightMm / SPEC.exposureMm); // 2
  const headlapMm = SPEC.shingleHeightMm - layersMin * SPEC.exposureMm; // 50

  return {
    variant: name,
    riseIn12: spec.riseIn12,
    slopeDeg: round1((e.angle * 180) / Math.PI),
    overhangM,
    runM: round2(e.runM),
    widthM: round3(e.widthM),
    rows: e.rows,
    coveredM: round2(e.coveredM),
    spareM: round3(e.coveredM - e.widthM),
    reachInsideM: round3(reachInsideM),
    oneRow,
    widestOneRow,
    shingleLayersMin: layersMin,
    headlapMm,
    shingleRowsPerM: round1(1000 / SPEC.exposureMm),
    pondReachM: round2(SPEC.pondDepthM / Math.sin(e.angle)),
    // values for the scene
    slopeRad: Number(e.angle.toFixed(5)),
    flowNorm: Number(clamp(Math.sqrt(Math.sin(e.angle) / Math.sin(Math.atan(8 / 12))), 0, 1).toFixed(3)), // water runs faster on a steeper roof
    status: e.rows === 1 ? "One row of membrane is enough" : e.rows + ' rows of membrane needed',
  };
}
