// Single source of truth for the "sewer-line" lesson: how much water a house sewer line can carry to the street
// as a blockage grows, against how much water the house is sending down it. Imported by model.test.mjs and
// embedded verbatim into the standalone HTML by build.mjs.
//
// Illustrative values (a typical detached house in a Canadian city, not any maker's product):
//
//   The line: a 100 mm pipe, 15 m from the house to the city main, laid at a 2 per cent slope.
//     Fall = slope x length = 0.02 x 15 m = 0.30 m, which is 20 mm of fall for each metre.
//
//   Clear capacity, the most water the clean pipe carries before it counts as full (an illustration):
//     Clay tile, 1950s:      300 L/min
//     Plastic pipe, modern:  430 L/min
//     Where the two numbers come from. The usual open-channel formula for a round pipe flowing full is
//       Q = (1 / n) x A x R^(2/3) x S^(1/2)
//     with A = 0.007854 m2 (100 mm bore), R = bore / 4 = 0.025 m, S = 0.02 and n the roughness of the pipe wall.
//       A x R^(2/3) x S^(1/2) = 0.007854 x 0.08550 x 0.14142 = 0.00009497
//       clay tile, n = 0.013:  0.00009497 / 0.013 = 0.007305 m3/s = 438 L/min flowing full
//       plastic,   n = 0.009:  0.00009497 / 0.009 = 0.010552 m3/s = 633 L/min flowing full
//     A drain is not meant to run full. At 60 per cent of full depth a round pipe carries about 0.67 of its
//     full flow: 438 x 0.67 = 294, taken as 300, and 633 x 0.67 = 424, taken as 430. The ratio 430 / 300 = 1.43
//     is close to the ratio of the roughness values, 0.013 / 0.009 = 1.44. Both numbers are round illustrations.
//
//   A blockage (roots, grease, or solids settled in a sag) that closes b per cent of the pipe leaves
//     capacity left = clear capacity x (1 - b / 100)^2
//   The square is an assumption: the open area shrinks with the blockage, and the water also has to squeeze past
//   more rough surface, so the flow falls faster than the area does.
//     clay:    b = 50 -> 300 x 0.25   = 75      b = 60 -> 300 x 0.16 = 48      b = 65 -> 300 x 0.1225 = 36.75
//              b = 70 -> 300 x 0.09   = 27      b = 30 -> 300 x 0.49 = 147
//     plastic: b = 60 -> 430 x 0.16   = 68.8    b = 65 -> 430 x 0.1225 = 52.675   b = 70 -> 430 x 0.09 = 38.7
//
//   House flow, from what is running (assumed round values, added together):
//     a shower 8 L/min, a toilet flush taken as 20 L/min while it lasts, a clothes washer draining 40 L/min.
//     The control offers the seven mixes: 8, 20, 28, 40, 48, 60 and 68 L/min.
//
//   The line backs up when the house flow is MORE than the capacity left. Equal still drains.
//     Washer and shower together are 48 L/min.
//     Clay:    60 per cent blocked leaves exactly 48, so it still drains. 65 per cent leaves 36.75: it backs up.
//     Plastic: 65 per cent blocked leaves 52.675, so it still drains. 70 per cent leaves 38.7: it backs up.
//   When it backs up, the water that cannot get past the blockage (house flow less capacity left) fills the pipe
//   behind it and comes out of the lowest opening in the house, the basement floor drain.
//
//   Joints: clay tile came in short lengths, here 0.9 m, so 15 m has 17 lengths and 16 joints in the run.
//   Plastic comes in long lengths, here 3 m, so 5 lengths and 4 joints, each one glued or sealed with a gasket.

export const VARIANTS = {
  clay: { label: "Clay tile, 1950s", clearLpm: 300, lengthOfPieceM: 0.9, rootsEnter: true, blockagePct: 30, runningLpm: 48 },
  plastic: { label: "Plastic pipe, modern", clearLpm: 430, lengthOfPieceM: 3, rootsEnter: false, blockagePct: 0, runningLpm: 48 },
};

export const BASE_VARIANT = "clay";

export const SPEC = {
  pipeMm: 100,
  runM: 15,
  slopePct: 2,
  blockMinPct: 0,
  blockMaxPct: 85,
  blockStepPct: 5,
  showerLpm: 8,
  toiletLpm: 20,
  washerLpm: 40,
  runningStops: [8, 20, 28, 40, 48, 60, 68], // every mix of the three fixtures
  challengeLpm: 48, // washer and shower together
};

const RUNNING_LABEL = {
  8: "shower",
  20: "toilet flush",
  28: "shower + toilet",
  40: "washer",
  48: "washer + shower",
  60: "washer + toilet",
  68: "all three",
};

function clamp(v, lo, hi) {
  const n = Number(v);
  if (!Number.isFinite(n)) return lo;
  return Math.max(lo, Math.min(hi, n));
}
const round1 = (x) => Math.round(x * 10) / 10 + 0;
const round2 = (x) => Math.round(x * 100) / 100 + 0;

// nearest allowed house flow (the lower stop on a tie)
function snapRunning(v) {
  const stops = SPEC.runningStops;
  const n = Number(v);
  if (!Number.isFinite(n)) return stops[0];
  let best = stops[0];
  for (const s of stops) if (Math.abs(s - n) < Math.abs(best - n)) best = s;
  return best;
}

// capacity left, unrounded. Whole-number arithmetic first, so 60 per cent of 300 is exactly 48.
const capacityLeft = (clearLpm, blockagePct) => (clearLpm * (100 - blockagePct) * (100 - blockagePct)) / 10000;

/**
 * @param {{ blockagePct?: number, runningLpm?: number }} [params]
 * @param {string} [variant]
 */
export function simModel(params = {}, variant = BASE_VARIANT) {
  const name = variant in VARIANTS ? variant : BASE_VARIANT;
  const spec = VARIANTS[name];
  const blockagePct = Math.round(clamp(params.blockagePct ?? spec.blockagePct, SPEC.blockMinPct, SPEC.blockMaxPct) / SPEC.blockStepPct) * SPEC.blockStepPct;
  const runningLpm = snapRunning(params.runningLpm ?? spec.runningLpm);

  const capacity = capacityLeft(spec.clearLpm, blockagePct);
  const backsUp = runningLpm > capacity;
  const spareLpm = backsUp ? 0 : capacity - runningLpm;
  const excessLpm = backsUp ? runningLpm - capacity : 0;

  // the slope and the joints
  const fallM = round2((SPEC.slopePct / 100) * SPEC.runM); // 0.30
  const fallMmPerM = (SPEC.slopePct / 100) * 1000; // 20
  const pieces = Math.ceil(SPEC.runM / spec.lengthOfPieceM); // 17 or 5
  const joints = pieces - 1; // 16 or 4

  // the challenge: on the clay line, with the washer and a shower running (48 L/min), the smallest blockage,
  // in 5 per cent steps, at which the line backs up
  const backedUpOneStepLess = blockagePct >= SPEC.blockStepPct && runningLpm > capacityLeft(spec.clearLpm, blockagePct - SPEC.blockStepPct);
  const smallestBackup = name === "clay" && runningLpm === SPEC.challengeLpm && backsUp && !backedUpOneStepLess;

  return {
    variant: name,
    blockagePct,
    runningLpm,
    runningLabel: RUNNING_LABEL[runningLpm],
    clearLpm: spec.clearLpm,
    capacityLpm: round1(capacity),
    houseFlowLpm: runningLpm,
    backsUp,
    spareLpm: round1(spareLpm),
    excessLpm: round1(excessLpm),
    fallM,
    fallMmPerM,
    joints,
    rootsEnter: spec.rootsEnter,
    smallestBackup,
    // 0..1 values for the scene
    blockNorm: Number((blockagePct / 100).toFixed(3)),
    flowNorm: Number(clamp(runningLpm / 68, 0, 1).toFixed(3)),
    passNorm: Number(clamp(runningLpm > 0 ? capacity / runningLpm : 1, 0, 1).toFixed(3)), // share of the house flow that gets past
    backupNorm: Number(clamp(excessLpm / 40, 0, 1).toFixed(3)), // how fast the water rises at the floor drain
    status: backsUp ? "Backs up" : "Drains",
  };
}
