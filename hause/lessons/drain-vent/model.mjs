// Single source of truth for the "drain-vent" lesson: a steady-state pressure balance at the top of a house's
// main drain stack, and how much of a sink trap's water seal that pressure pulls away. Imported by
// model.test.mjs and embedded verbatim into the standalone HTML by build.mjs.
//
// Illustrative sizing (one detached house with a basement, not any maker's product):
//
//   Water falling down the stack. A toilet flush or a full tub draining sends a surge of water down the main
//   stack. The water clings to the pipe wall and drags the air in the middle of the pipe down with it. The model
//   takes the air dragged down to be 10 times the water flow (illustrative):
//       air demand Qa = 10 x water flow             1.0 L/s of water -> 10.0 L/s = 0.010 m3/s of air
//
//   Air in through the roof vent. That air has to come in from somewhere. With a clear vent it comes in at the
//   roof. The vent run as a whole (pipe walls, bends, the terminal) is taken to let air in as easily as one
//   round hole 38 mm across with a discharge coefficient of 0.6 (an assumed, lumped opening):
//       A = pi / 4 x 0.038^2 = 1.1341 x 10^-3 m2
//   Frost or a nest can close part of it. f is the share of that opening left (the Vent open slider / 100).
//   Air through an opening: Q = 0.6 x A x f x sqrt(2 x dp / 1.2), air density 1.2 kg/m3. Turned round, the
//   suction needed to pull Qa through it is
//       dp = 0.5 x 1.2 x (Qa / (0.6 x A x f))^2
//     At 1.0 L/s of water and f = 1: Qa / (0.6 x 1.1341e-3) = 0.010 / 6.8047e-4 = 14.696 m/s
//       dp = 0.6 x 14.696^2 = 129.58 Pa, shown as 130 Pa.
//   This suction is felt in the stack below the vent, and so at the end of the sink's trap arm, which joins the
//   stack between the vent and the place where the falling water comes in. The model treats the stack and the
//   arm as one point (a lumped model).
//
//   The trap. A P-trap holds a 50 mm water seal (illustrative; Canadian rules call for at least about 38 mm):
//   the height of the outlet's lip, the weir, above the top of the bend, the dip. Suction on the outlet side
//   lifts water over the weir and pulls the room side down by dp / (1000 x 9.81) metres of water, which is
//   dp / 9.81 millimetres:
//       seal pulled down = dp / 9.81 mm             129.58 / 9.81 = 13.21 mm
//       seal left        = 50 - seal pulled down    50 - 13.21 = 36.79 mm, shown as 36.8 mm
//   That is the lowest point of the seal during the surge. The water pulled over the weir is gone; when the
//   surge stops, what is left settles in both legs. The model reports the lowest point.
//   If dp reaches 50 x 9.81 = 490.5 Pa the seal is pulled all the way down to the dip: air breaks through the
//   trap from the room and the suction cannot climb higher, because the trap now lets air in. The model then
//   shows the seal as 0 mm (broken), the suction as at least 490 Pa, and the air the vent cannot supply as
//   coming through the broken trap. Sewer gas can then reach the room.
//
//   Design target (illustrative): keep at least 25 mm of seal, which means keeping the suction under
//   25 x 9.81 = 245.25 Pa (pressure swings within about 250 Pa).
//     With 1.0 L/s of water: dp = 129.58 / f^2. At f = 0.75: 129.58 / 0.5625 = 230.36 Pa, seal left
//     50 - 23.48 = 26.52 mm (passes). At f = 0.70: 129.58 / 0.49 = 264.45 Pa, seal left 50 - 26.96 = 23.04 mm
//     (fails).
//
//   Air admittance valve (second variant). A one-way valve on the trap arm under the sink. It stays shut until
//   the suction reaches 50 Pa (illustrative), then lifts and lets room air in through an opening taken as
//   1.5 x 10^-3 m2, discharge coefficient 0.6:
//       Q valve = 0.6 x 1.5e-3 x sqrt(2 x (dp - 50) / 1.2)          only when dp > 50 Pa
//   It works side by side with the roof vent, so the suction settles where
//       Q roof(dp) + Q valve(dp) = Qa
//   The model finds that dp by halving the interval (bisection); a hand check puts it back into the two flows.
//     1.0 L/s, vent fully frosted (f = 0): the valve alone: dp = 50 + 0.6 x (0.010 / 9.0e-4)^2
//       = 50 + 0.6 x 123.46 = 124.07 Pa; seal left 50 - 12.65 = 37.35 mm, shown as 37.4 mm.
//   The valve only lets air in. It cannot let sewer gas out of the stack or ease a push of air, so the stack
//   still needs its open vent to the roof. The model does not cover that.

export const VARIANTS = {
  roof: { label: "Roof vent", waterLs: 1.0, ventPct: 100 },
  aav: { label: "Air admittance valve", waterLs: 1.0, ventPct: 100 },
};

export const BASE_VARIANT = "roof";

export const SPEC = {
  sealDepthMm: 50, // trap seal: weir above dip
  waterPaPerMm: 9.81, // 1000 kg/m3 x 9.81 m/s2 / 1000
  airPerWater: 10, // air dragged down the stack for each unit of water flow
  ventDiaM: 0.038, // lumped vent opening, as one round hole
  ventAreaM2: (Math.PI / 4) * 0.038 * 0.038, // 1.1341e-3 m2
  dischargeCoeff: 0.6,
  airDensity: 1.2, // kg/m3
  aavOpenPa: 50, // suction at which the valve lifts
  aavAreaM2: 0.0015, // valve opening once lifted
  targetSealMm: 25, // design target for the seal left
  waterMinLs: 0,
  waterMaxLs: 2,
  ventMinPct: 0,
  ventMaxPct: 100,
  ventStepPct: 5,
};

const SEAL_LIMIT_PA = SPEC.sealDepthMm * SPEC.waterPaPerMm; // 490.5 Pa

function clamp(v, lo, hi) {
  const n = Number(v);
  if (!Number.isFinite(n)) return lo;
  return Math.max(lo, Math.min(hi, n));
}
const round1 = (x) => Math.round(x * 10) / 10;

// air through an opening of area a (m2) at a suction of dp (Pa), in m3/s
const flowThrough = (a, dp) => (dp > 0 ? SPEC.dischargeCoeff * a * Math.sqrt((2 * dp) / SPEC.airDensity) : 0);
// suction needed to pull q (m3/s) through an opening of area a (m2), in Pa
const suctionFor = (a, q) => 0.5 * SPEC.airDensity * (q / (SPEC.dischargeCoeff * a)) ** 2;

const roofFlow = (f, dp) => flowThrough(SPEC.ventAreaM2 * f, dp);
const valveFlow = (dp) => (dp > SPEC.aavOpenPa ? flowThrough(SPEC.aavAreaM2, dp - SPEC.aavOpenPa) : 0);

// The suction at the trap (Pa) that lets in air demand qa (m3/s), before the trap's own limit is applied.
function balance(qa, f, valve) {
  if (qa <= 0) return 0;
  const roofOnly = f > 0 ? suctionFor(SPEC.ventAreaM2 * f, qa) : Infinity;
  if (!valve || roofOnly <= SPEC.aavOpenPa) return roofOnly;
  // the valve is open: find dp where roof + valve = qa (both flows rise with dp, so halving the interval works)
  let lo = SPEC.aavOpenPa;
  let hi = SPEC.aavOpenPa + suctionFor(SPEC.aavAreaM2, qa); // the valve alone would be enough here
  for (let i = 0; i < 80; i++) {
    const mid = (lo + hi) / 2;
    if (roofFlow(f, mid) + valveFlow(mid) < qa) lo = mid;
    else hi = mid;
  }
  return (lo + hi) / 2;
}

// seal left (mm, to 0.1) for given inputs, as shown
function sealFor(waterLs, ventPct, valve) {
  const dp = balance((SPEC.airPerWater * waterLs) / 1000, ventPct / 100, valve);
  if (dp >= SEAL_LIMIT_PA) return 0;
  return round1(SPEC.sealDepthMm - dp / SPEC.waterPaPerMm);
}

/**
 * @param {{ waterLs?: number, ventPct?: number }} [params]
 * @param {string} [variant]
 */
export function simModel(params = {}, variant = BASE_VARIANT) {
  const name = variant in VARIANTS ? variant : BASE_VARIANT;
  const preset = VARIANTS[name];
  const valve = name === "aav";
  // sliders: water in steps of 0.1 L/s, vent opening in steps of 5 %
  const waterLs = round1(clamp(params.waterLs ?? preset.waterLs, SPEC.waterMinLs, SPEC.waterMaxLs));
  const ventPct =
    Math.round(clamp(params.ventPct ?? preset.ventPct, SPEC.ventMinPct, SPEC.ventMaxPct) / SPEC.ventStepPct) * SPEC.ventStepPct;
  const f = ventPct / 100;

  const qa = (SPEC.airPerWater * waterLs) / 1000; // m3/s
  const dpRaw = balance(qa, f, valve);
  const broken = dpRaw >= SEAL_LIMIT_PA;
  const dp = broken ? SEAL_LIMIT_PA : dpRaw; // a broken trap lets air in, so the suction stays at its limit

  const roofQ = roofFlow(f, dp);
  const valveQ = valve ? valveFlow(dp) : 0;
  const trapQ = broken ? Math.max(0, qa - roofQ - valveQ) : 0;

  const sealMm = broken ? 0 : round1(SPEC.sealDepthMm - dp / SPEC.waterPaPerMm);
  const sealPulledMm = broken ? SPEC.sealDepthMm : round1(dp / SPEC.waterPaPerMm);
  const meetsTarget = sealMm >= SPEC.targetSealMm;
  // the challenge: the most closed vent setting at which the seal still meets the target
  const oneStepMore = ventPct > 0 ? sealFor(waterLs, ventPct - SPEC.ventStepPct, valve) : null;
  const mostClosedSafe = meetsTarget && (oneStepMore === null || oneStepMore < SPEC.targetSealMm);

  const airDemandLs = round1(qa * 1000);
  const ventAirLs = round1(roofQ * 1000);
  const valveAirLs = round1(valveQ * 1000);
  const trapAirLs = round1(trapQ * 1000);

  return {
    variant: name,
    hasValve: valve,
    waterLs,
    ventPct,
    airDemandLs,
    suctionPa: broken ? 490 : Math.round(dp),
    broken,
    sealMm,
    sealPulledMm,
    targetSealMm: SPEC.targetSealMm,
    meetsTarget,
    mostClosedSafe,
    ventAirLs,
    valveAirLs,
    valveOpen: valveQ > 0,
    trapAirLs,
    // 0..1 values for the animation
    waterNorm: Number((waterLs / SPEC.waterMaxLs).toFixed(3)),
    ventNorm: Number(f.toFixed(3)),
    sealNorm: Number((sealMm / SPEC.sealDepthMm).toFixed(3)),
    suctionNorm: Number(Math.min(1, dp / SEAL_LIMIT_PA).toFixed(3)),
    ventAirNorm: Number(clamp(ventAirLs / 20, 0, 1).toFixed(3)),
    valveAirNorm: Number(clamp(valveAirLs / 20, 0, 1).toFixed(3)),
    trapAirNorm: Number(clamp(trapAirLs / 20, 0, 1).toFixed(3)),
    status: waterLs === 0 ? "No water falling" : broken ? "Seal broken, sewer gas can get in" : meetsTarget ? "Seal holds" : "Seal pulled low",
  };
}
