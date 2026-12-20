// Single source of truth for the "backwater-valve" lesson: a steady-state water level model for a mainline
// backwater valve in the building drain under a basement floor. Imported by model.test.mjs and embedded
// verbatim into the standalone HTML by build.mjs.
//
// Illustrative sizing (one detached house, not any maker's product):
//   building drain 100 mm inside diameter, 12 m of it under the floor behind the valve, sloped 2 % (1 in 50);
//   bottom of the pipe at the valve 0.50 m below the basement floor, so the middle of the pipe is at -0.45 m;
//   the floor drain is the lowest opening in the house and its rim is at floor level (0 m);
//   the flap is fully shut once the sewer water is as high as the middle of the pipe at the valve.
//
// All levels are in metres measured from the basement floor. Minus means below the floor.
//
// The arithmetic:
//   storage behind the valve = pi / 4 x 0.10 m x 0.10 m x 12 m = 0.09425 m3 = 94.2 L
//   time for house water to reach the floor drain = 94.2 L / house flow (L/min)
//     6 L/min -> 15.7 min      9 L/min -> 10.5 min      10 L/min -> 9.4 min      30 L/min -> 3.1 min
//
// Checks that the assumptions agree with each other:
//   - The far end of the pipe is 12 m x 0.02 = 0.24 m higher than the valve end. Its top is at
//     -0.50 + 0.24 + 0.10 = -0.16 m, still under a 0.10 m thick floor. So the whole pipe fills before any
//     water reaches the floor drain, and counting the whole pipe as storage is fair.
//   - A 100 mm pipe at 2 % can carry roughly 500 L/min when full (Manning, n = 0.011:
//     90.9 x 0.00785 m2 x 0.025^(2/3) x 0.02^(1/2) = 0.0086 m3/s). The largest house flow here is 30 L/min,
//     about 6 % of that, so on a normal day the water runs less than 20 mm deep and does not lift the flap,
//     which needs 50 mm.
//   - A shut flap can only hold house water back while the sewer stands higher than that water. So house water
//     rises behind the valve to the sewer level and no further. It reaches the floor drain (0 m) only when the
//     sewer level is above 0 m. With the sewer between -0.45 m and 0 m the house water backs up to the sewer
//     level and then pushes past the flap.
//   - Left out: the water already in the pipe when the flap shuts (about 4 L, which would shorten the time)
//     and the branch pipes and risers (a few litres, which would lengthen it).

export const VARIANTS = {
  valve: { label: "With valve", sewerLevelM: -1.5, houseFlowLpm: 6 },
  none: { label: "No valve", sewerLevelM: -1.5, houseFlowLpm: 6 },
};

export const BASE_VARIANT = "valve";

export const SPEC = {
  pipeDiameterM: 0.1, // inside diameter of the building drain
  pipeLengthM: 12, // length of building drain under the floor behind the valve
  pipeSlope: 0.02, // 1 in 50, falling toward the street
  slabThicknessM: 0.1,
  valveInvertM: -0.5, // bottom of the pipe at the valve
  closeLevelM: -0.45, // middle of the pipe at the valve: sewer water this high has swung the flap fully shut
  floorDrainM: 0, // rim of the floor drain, the lowest opening in the house
  challengeMinutes: 10,
  sewerMinM: -2,
  sewerMaxM: 0.3,
  sewerStepM: 0.01,
  flowMinLpm: 0,
  flowMaxLpm: 30,
};

// a finite number inside [lo, hi]; anything that is not a finite number falls back to `fallback`
function clamp(v, lo, hi, fallback) {
  const n = typeof v === "number" ? v : Number.NaN;
  if (!Number.isFinite(n)) return fallback;
  return Math.max(lo, Math.min(hi, n));
}
const round1 = (x) => Math.round(x * 10) / 10 + 0;
const round2 = (x) => Math.round(x * 100) / 100 + 0;

/**
 * @param {{ sewerLevelM?: number, houseFlowLpm?: number }} [params]
 * @param {string} [variant]
 */
export function simModel(params = {}, variant = BASE_VARIANT) {
  const name = Object.hasOwn(VARIANTS, variant) ? variant : BASE_VARIANT;
  const preset = VARIANTS[name];
  const p = params && typeof params === "object" ? params : {};
  const sewerLevelM = round2(clamp(p.sewerLevelM, SPEC.sewerMinM, SPEC.sewerMaxM, preset.sewerLevelM));
  const houseFlowLpm = Math.round(clamp(p.houseFlowLpm, SPEC.flowMinLpm, SPEC.flowMaxLpm, preset.houseFlowLpm));
  const hasValve = name === "valve";

  // pi / 4 x 0.1 x 0.1 x 12 = 0.094248 m3 = 94.2 L
  const storageL = (Math.PI / 4) * SPEC.pipeDiameterM * SPEC.pipeDiameterM * SPEC.pipeLengthM * 1000;

  // Sewer water in the pipe at the valve, and how far it has lifted the flap (0 lying flat, 1 shut).
  // -0.50 m -> 0, -0.47 m -> 0.6, -0.45 m and higher -> 1
  const sewerAtValve = sewerLevelM > SPEC.valveInvertM;
  const lift = (sewerLevelM - SPEC.valveInvertM) / (SPEC.closeLevelM - SPEC.valveInvertM);
  const flapLift = hasValve ? round2(Math.max(0, Math.min(1, lift))) : 0;
  const valveClosed = hasValve && flapLift >= 1;

  // With the flap shut, house water must rise to the sewer level before it can leave. If the sewer is above
  // the floor drain, the house water gets to the floor drain first and spills there.
  const sewerAboveFloor = sewerLevelM > SPEC.floorDrainM;
  const houseHeld = valveClosed && houseFlowLpm > 0;
  const overflow = houseHeld && sewerAboveFloor;
  const minutesToFloor = overflow ? round1(storageL / houseFlowLpm) : 0;

  // With no valve the house pipes and the sewer are one connected body of water, so they share one level.
  const sewageIn = !hasValve && sewerAboveFloor;
  const floodDepthCm = sewageIn ? Math.round((sewerLevelM - SPEC.floorDrainM) * 100) : 0;

  // Level the water on the house side of the valve settles at.
  let houseSideLevelM;
  if (valveClosed) houseSideLevelM = houseHeld ? Math.min(sewerLevelM, SPEC.floorDrainM) : SPEC.closeLevelM;
  else houseSideLevelM = Math.max(sewerLevelM, SPEC.valveInvertM);

  // House water that still gets away to the sewer.
  const drainLpm = overflow || sewageIn ? 0 : houseFlowLpm;

  let status = "Draining normally";
  if (overflow) status = "Flap shut, house water backing up";
  else if (sewageIn) status = "Sewage in the basement";
  else if (valveClosed) status = "Flap shut, sewer held back";
  else if (sewerAtValve) status = "Sewer water in the pipe";

  return {
    variant: name,
    sewerLevelM,
    houseFlowLpm,
    hasValve,
    valveInvertM: SPEC.valveInvertM,
    closeLevelM: SPEC.closeLevelM,
    storageL: round1(storageL),
    sewerAtValve,
    flapLift,
    valveClosed,
    houseHeld,
    overflow,
    minutesToFloor,
    sewageIn,
    floodDepthCm,
    basementWet: overflow || sewageIn,
    houseSideLevelM: round2(houseSideLevelM),
    drainLpm,
    // normalised values for the animation
    flowNorm: Number((houseFlowLpm / SPEC.flowMaxLpm).toFixed(2)),
    // share of the storage filled per minute; the scene raises the drawn water level at this rate
    fillPerMinute: houseHeld ? Number((houseFlowLpm / storageL).toFixed(4)) : 0,
    status,
  };
}
