// Single source of truth for the "leak-shutoff" lesson: how long a burst washer hose runs before a leak sensor on
// the floor gets wet, and how much water gets out before the water is stopped. Imported by model.test.mjs and
// embedded verbatim into the standalone HTML by build.mjs.
//
// Illustrative model (one basement laundry in a detached house, not any maker's product):
//
//   Leak flow Q. A slider, 5 to 45 L/min. A burst washer hose on a house water service is limited by the service
//   itself; about 20 to 45 L/min is typical (illustrative). 20 L/min = 20 / 60,000 = 0.000333 m3/s.
//
//   Spreading water. The water is taken to spread over a level floor as a flat circle of even depth
//     d = 3 mm = 0.003 m (illustrative).
//   After t seconds the volume out is Q x t, so the circle's area is Q x t / d and its radius is
//     r(t) = sqrt(Q x t / (pi x d)).
//
//   Time until the water reaches a sensor at distance D from the leak: set r = D and solve for t,
//     t = pi x d x D^2 / Q.
//   At 20 L/min and D = 1 m: t = 3.14159 x 0.003 x 1 / 0.000333 = 0.0094248 / 0.00033333 = 28.27 s, shown as 28 s.
//   At 20 L/min and D = 3 m: t = 0.084823 / 0.00033333 = 254.5 s, shown as 254 s.
//   Note that the water out by then, Q x t = pi x d x D^2, is the volume of the circle: it does not depend on Q.
//   A bigger leak gets there sooner but has let out the same amount.
//
//   Stopping the water.
//     With the shutoff valve: the sensor's signal reaches the hub and the valve turns shut. Signal plus closing
//       take about 10 s (illustrative). The model counts the full leak flow through those 10 s, which slightly
//       overstates it (the flow falls as the ball turns).
//       water out = Q x (t + 10 s). At 20 L/min and 1 m: 0.33333 L/s x 38.27 s = 12.76 L, shown as 12.8 L.
//       At 20 L/min and 3 m: 0.33333 x 264.47 = 88.16 L, shown as 88.2 L.
//     Sensors only, no valve: the sensor sounds an alarm and sends a message, but nobody is home. The model
//       assumes someone gets back and closes the main shutoff by hand 2 hours (7,200 s) after the alarm
//       (illustrative).
//       water out = Q x (t + 7,200 s). At 20 L/min and 1 m: 0.33333 x 7,228.27 = 2,409.4 L, shown as 2409 L.
//
//   Floor wet. Area = water out / d. 12.76 L = 0.01276 m3; 0.01276 / 0.003 = 4.25 m2, shown as 4.3 m2.
//     The basement floor is taken as 100 m2 (illustrative). Once the water would cover more than that, the model
//     shows the whole floor wet (100 m2) and does not track the depth or a floor drain.
//     With the valve the water out can never be more than pi x 0.003 x 4.0^2 x 1000 + 45 / 6 = 150.8 + 7.5 =
//     158.3 L (largest distance, largest leak), which covers 52.8 m2, so the valve version never fills the floor.
//
//   Challenge. With the valve and a 20 L/min leak, water out = pi x d x D^2 + 0.33333 x 10 L stays under 100 L
//     while pi x 0.003 x D^2 x 1000 < 96.667 L, so D^2 < 10.257 and D < 3.203 m. On the slider's 0.1 m steps:
//     3.2 m: t = 0.096510 / 0.00033333 = 289.5 s; water out = 0.33333 x 299.5 = 99.84 L, shown as 99.8 L (under 100).
//     3.3 m: t = 0.102636 / 0.00033333 = 307.9 s; water out = 0.33333 x 317.9 = 105.97 L, shown as 106 L (over 100).

export const VARIANTS = {
  valve: { label: "Sensors and shutoff valve", leakLpm: 20, distanceM: 1.0 },
  sensors: { label: "Sensors only, no valve", leakLpm: 20, distanceM: 1.0 },
};

export const BASE_VARIANT = "valve";

export const SPEC = {
  depthM: 0.003, // even depth of the spreading water
  closeS: 10, // signal plus valve closing time
  byHandS: 7200, // sensors only: someone closes the main by hand 2 hours after the alarm
  floorM2: 100, // basement floor area
  leakMinLpm: 5,
  leakMaxLpm: 45,
  distMinM: 0.3,
  distMaxM: 4.0,
  limitL: 100, // the challenge's limit on water released
};

function clamp(v, lo, hi) {
  const n = Number(v);
  if (!Number.isFinite(n)) return lo;
  return Math.max(lo, Math.min(hi, n));
}
const round1 = (x) => Math.round(x * 10) / 10;

/**
 * @param {{ leakLpm?: number, distanceM?: number }} [params]
 * @param {string} [variant]
 */
export function simModel(params = {}, variant = BASE_VARIANT) {
  const name = variant in VARIANTS ? variant : BASE_VARIANT;
  const preset = VARIANTS[name];
  // sliders: leak in whole litres a minute, distance in steps of 0.1 m
  const leakLpm = Math.round(clamp(params.leakLpm ?? preset.leakLpm, SPEC.leakMinLpm, SPEC.leakMaxLpm));
  const distanceM = Math.round(clamp(params.distanceM ?? preset.distanceM, SPEC.distMinM, SPEC.distMaxM) * 10) / 10;
  const valveFitted = name === "valve";

  const qM3s = leakLpm / 60000; // m3/s
  const qLs = leakLpm / 60; // L/s
  const wetS = (Math.PI * SPEC.depthM * distanceM * distanceM) / qM3s; // t = pi x d x D^2 / Q
  const runS = wetS + (valveFitted ? SPEC.closeS : SPEC.byHandS); // how long the water runs in all
  const outL = qLs * runS;
  const areaRaw = outL / 1000 / SPEC.depthM; // m2
  const floorFull = areaRaw >= SPEC.floorM2;
  const areaM2 = floorFull ? SPEC.floorM2 : round1(areaRaw);

  return {
    variant: name,
    leakLpm,
    distanceM,
    valveFitted,
    wetS: Math.round(wetS),
    releasedL: outL < 1000 ? round1(outL) : Math.round(outL),
    areaM2,
    floorFull,
    stoppedBy: valveFitted ? "valve" : "hand",
    stopAfterS: Math.round(runS),
    // for the drawing: the circle's radius when the sensor gets wet (= D) and when the water stops
    wetRadiusM: Number(Math.sqrt((floorFull ? SPEC.floorM2 : areaRaw) / Math.PI).toFixed(3)),
    flowNorm: Number((leakLpm / SPEC.leakMaxLpm).toFixed(3)),
    status: valveFitted ? "Valve shut" : "Shut by hand after 2 h",
  };
}
