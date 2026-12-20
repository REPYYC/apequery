// Single source of truth for the "bath-fan" lesson: a steady airflow balance for a bathroom exhaust fan pushing
// against its duct, and how fast that airflow clears the steam after a shower. Imported by model.test.mjs and
// embedded verbatim into the standalone HTML by build.mjs.
//
// Illustrative sizing (one top-floor bathroom in a detached house in a cold Canadian climate, not any maker's
// product). Every number below can be worked by hand.
//
//   Fan curve. Each fan is drawn as a straight line between two points: the airflow it moves with no duct at all
//   (free air, Q0) and the pressure at which it stops moving air (Pmax):
//       Q = Q0 x (1 - P / Pmax)                           Q in L/s, P in Pa
//     Basic fan:    Q0 = 35 L/s, Pmax = 100 Pa
//     Stronger fan: Q0 = 40 L/s, Pmax = 200 Pa (a flatter curve: it loses less airflow for each extra pascal,
//                 0.20 against 0.35 L/s; for each extra metre of duct it can lose as much or more)
//
//   Duct. The pressure the duct needs grows with the square of the airflow:
//       P = k x Leq x Q^2,   k = 0.00762 Pa for each m of duct and each (L/s)^2
//     Leq is the equivalent length of a 100 mm duct: the straight length, plus about 3 m for each elbow, plus about
//     2 m for the wall hood and its damper. The control is Leq itself. At 25 L/s the duct needs 0.00762 x 625 =
//     4.76 Pa for each metre.
//
//   The fan settles where the two pressures are equal:
//       k Leq Q^2 = Pmax (1 - Q / Q0)   ->   A Q^2 + B Q - Pmax = 0,   A = k x Leq,  B = Pmax / Q0
//       Q = (-B + sqrt(B^2 + 4 A Pmax)) / (2 A)
//     Basic fan, Leq 12 m (the preset):
//       A = 0.00762 x 12 = 0.09144;  B = 100 / 35 = 2.85714
//       B^2 + 4 A Pmax = 8.16327 + 36.576 = 44.73927;  sqrt = 6.68874
//       Q = (6.68874 - 2.85714) / 0.18288 = 20.951 L/s, shown as 21.0 L/s
//       duct pressure = 100 x (1 - 20.951 / 35) = 40.1 Pa, shown as 40 Pa
//     Stronger fan, Leq 12 m:
//       B = 200 / 40 = 5;  25 + 4 x 0.09144 x 200 = 98.152;  sqrt = 9.90717
//       Q = (9.90717 - 5) / 0.18288 = 26.833 L/s, shown as 26.8 L/s;  duct pressure 65.8 Pa, shown as 66 Pa
//     Checks for the basic fan: Leq 6 m gives 25.0 L/s, 20 m gives 17.9 L/s.
//
//   Air changes an hour: Q in L/s x 3.6 = m3/h, divided by the 12 m3 bathroom.
//     Basic, preset: 20.951 x 3.6 / 12 = 6.285, shown as 6.3;  stronger: 26.833 x 3.6 / 12 = 8.050, shown as 8.0
//
//   Clearing the steam. The bathroom holds 12 m3 of air (for example 2.5 m by 2 m with a 2.4 m ceiling).
//     Just after a shower the air holds 21.8 g of water vapour in each m3: as much as air at about 24 C can hold.
//     Make-up air from the hall holds 7.3 g/m3 (40 % relative humidity at 21 C, where air can hold 18.3 g/m3).
//     The target is 11 g/m3 (60 % at 21 C).
//     The fan replaces bathroom air with hall air. Taking the room as well mixed, the extra vapour above the hall
//     level falls off exponentially with the time constant tau = V / Q:
//       extra(t) = (21.8 - 7.3) x exp(-t / tau)
//     It reaches the target when (21.8 - 7.3) x exp(-t / tau) = 11 - 7.3, so
//       t = tau x ln(14.5 / 3.7) = tau x 1.36582
//     The readout rounds this time UP to the next 0.1 min, so the fan has always cleared the steam by the time shown.
//     Basic, preset: tau = 12 m3 / 0.020951 m3/s = 572.8 s = 9.546 min; t = 13.038 min, shown as 13.1 min
//     Stronger, preset: tau = 12 / 0.026833 = 447.2 s = 7.454 min; t = 10.180 min, shown as 10.2 min
//     Check: at 25 L/s, tau = 480 s = 8.0 min and t = 10.93 min, shown as 11.0 min.
//
//   Run time. The second control is how long the fan runs after the shower stops. The share of the extra vapour
//   still in the air when the fan stops is exp(-run / tau).
//     Basic, preset, 20 min: exp(-20 / 9.546) = exp(-2.0951) = 0.1231, shown as 12 %
//     Basic, preset, 2 min:  exp(-2 / 9.546) = 0.8110, shown as 81 %
//     Stronger, preset, 20 min: exp(-20 / 7.454) = 0.0684, shown as 7 %
//     The steam counts as cleared when the fan runs at least as long as the clearing time the readout shows. The
//     run time is in whole minutes and the clearing time is rounded up, so this is the same as no more than
//     3.7 / 14.5 = 25.5 % of the extra vapour being left.
//     Basic, preset, 13 min: 13 < 13.1, not cleared; exp(-13 / 9.546) = 0.256, shown as 26 %.
//     Basic, preset, 14 min: cleared; exp(-14 / 9.546) = 0.231, shown as 23 %.
//
//   The challenge: the longest equivalent duct, in steps of 0.5 m, that still clears the steam within 12 minutes
//   (12 min is a target chosen for the lesson). The clearing time is compared as the readout shows it.
//     Basic fan:    Leq 8.5 m  -> Q 23.004 L/s, tau 8.694 min, t 11.875 min, shown as 11.9: within 12.
//                   Leq 9.0 m  -> Q 22.667 L/s, tau 8.823 min, t 12.051 min, shown as 12.1: too slow.
//     Stronger fan: Leq 21.5 m -> Q 22.867 L/s, tau 8.746 min, t 11.946 min, shown as 12.0: within 12.
//                   Leq 22.0 m -> Q 22.709 L/s, tau 8.807 min, t 12.029 min, shown as 12.1: too slow.
//
//   Left out: moisture that soaks into towels and walls and comes back out later, the shower still running while
//   the fan clears the air, warm air leaving the room as it cools, wind and stack pressure on the outlet, air that
//   leaks into the room from other places than under the door, and fans whose real curves are not straight lines.

export const VARIANTS = {
  basic: { label: "Basic fan", ductM: 12, runMin: 20 },
  strong: { label: "Stronger fan", ductM: 12, runMin: 20 },
};

export const BASE_VARIANT = "basic";

// the fan curve of each version: free-air flow (L/s) and the pressure (Pa) at which the flow stops
export const FANS = {
  basic: { freeLps: 35, maxPa: 100 },
  strong: { freeLps: 40, maxPa: 200 },
};

export const SPEC = {
  kPaPerM: 0.00762, // Pa for each m of 100 mm duct and each (L/s)^2
  elbowM: 3, // equivalent length of one elbow, m
  hoodM: 2, // equivalent length of the wall hood with its damper, m
  roomM3: 12,
  steamGm3: 21.8, // vapour just after a shower: saturated air at about 24 C
  hallGm3: 7.3, // make-up air from the hall: 40 % at 21 C
  targetGm3: 11, // 60 % at 21 C
  targetMin: 12, // the challenge's time limit, chosen for the lesson
  ductMin: 3,
  ductMax: 30,
  ductStep: 0.5,
  runMin: 1,
  runMax: 40,
};

// ln(14.5 / 3.7) = 1.36582
export const CLEAR_FACTOR = Math.log((SPEC.steamGm3 - SPEC.hallGm3) / (SPEC.targetGm3 - SPEC.hallGm3));

function clamp(v, lo, hi) {
  const n = Number(v);
  if (!Number.isFinite(n)) return lo;
  return Math.max(lo, Math.min(hi, n));
}
const round1 = (x) => Math.round(x * 10) / 10;
// up to the next 0.1; the small allowance keeps an exact tenth such as 11.9 from being pushed up by float error
const ceil1 = (x) => Math.ceil(x * 10 - 1e-9) / 10;

// the airflow where the fan curve meets the duct curve, L/s, before rounding
function airflow(fan, ductM) {
  const A = SPEC.kPaPerM * ductM;
  const B = fan.maxPa / fan.freeLps;
  return (-B + Math.sqrt(B * B + 4 * A * fan.maxPa)) / (2 * A);
}
// minutes to bring the steam down to the target, before rounding
function clearMinutes(fan, ductM) {
  const tauMin = SPEC.roomM3 / (airflow(fan, ductM) / 1000) / 60;
  return tauMin * CLEAR_FACTOR;
}

/**
 * @param {{ ductM?: number, runMin?: number }} [params]
 * @param {string} [variant]
 */
export function simModel(params = {}, variant = BASE_VARIANT) {
  const name = variant in VARIANTS ? variant : BASE_VARIANT;
  const preset = VARIANTS[name];
  const fan = FANS[name];
  // sliders: equivalent duct length in steps of 0.5 m, run time in whole minutes
  const ductM = Math.round(clamp(params.ductM ?? preset.ductM, SPEC.ductMin, SPEC.ductMax) / SPEC.ductStep) * SPEC.ductStep;
  const runMin = Math.round(clamp(params.runMin ?? preset.runMin, SPEC.runMin, SPEC.runMax));

  const q = airflow(fan, ductM);
  const ductPa = fan.maxPa * (1 - q / fan.freeLps);
  const tauMin = SPEC.roomM3 / (q / 1000) / 60;
  const clearMin = ceil1(tauMin * CLEAR_FACTOR);
  const leftShare = Math.exp(-runMin / tauMin);
  const withinTarget = clearMin <= SPEC.targetMin;
  // the longest duct that still clears in time: this length does, and 0.5 m more would not (or this is the top
  // of the slider)
  const longer = ductM + SPEC.ductStep;
  const longestOk = withinTarget && (longer > SPEC.ductMax || ceil1(clearMinutes(fan, longer)) > SPEC.targetMin);

  return {
    variant: name,
    ductM,
    runMin,
    freeLps: fan.freeLps,
    maxPa: fan.maxPa,
    airflowLps: round1(q),
    ductPa: Math.round(ductPa),
    ach: round1((q * 3.6) / SPEC.roomM3),
    tauMin: round1(tauMin),
    clearMin,
    leftPct: Math.round(leftShare * 100),
    cleared: runMin >= clearMin,
    withinTarget,
    longestOk,
    // 0..1 values for the animation
    flowNorm: Number(Math.min(1, q / 35).toFixed(3)),
    status: runMin >= clearMin ? "Steam cleared before the fan stops" : "Fan stops before the steam clears",
  };
}
