// Single source of truth for the "roof-types" lesson: an illustrative ageing model for four roof coverings.
// Imported by model.test.mjs and embedded verbatim into the standalone HTML by build.mjs.
//
// This is NOT a measured service-life model. Real roofs depend on the product, the slope, the sun, how well the
// roof was installed and the weather it meets. Every number below is an assumption chosen to teach the idea
// that the covering, hail and upkeep all change how long a roof lasts.
//
//   Assumed base life, in years, with no hail and no regular upkeep:
//     asphalt shingles 20, metal panels 50, concrete tile 50, flat roof membrane 25.
//
//   Assumed share of the base life that one severe hail storm removes:
//     asphalt 15 %, metal 2 %, tile 8 %, membrane 5 %.
//
//   Regular upkeep (clear eavestroughs and drains, reseal flashing, replace single damaged pieces, cut back
//   branches) is assumed to add 15 % to the base life.
//
//   Expected life = base x (1.15 if upkeep, else 1) x (1 - hail share x storms), never below 1 year.
//   The model works in whole per cent so the arithmetic is exact:
//     life = base x (100 + 15 x upkeep) x (100 - share % x storms) / 10 000
//
//   Condition (per cent) = max(0, 100 x (1 - age / expected life)), shown rounded to a whole number.
//   Years left           = max(0, expected life - age).
//   Roofs needed over 50 years = ceil(50 / expected life).
//
//   Hand checks:
//     asphalt, no upkeep, 2 storms: 20 x 100 x 70 / 10 000 = 14 years. At age 7: 100 x (1 - 7/14) = 50 %.
//                                   Roofs in 50 years: ceil(50 / 14) = ceil(3.57) = 4.
//     asphalt, no upkeep, 0 storms: 20 years; ceil(50 / 20) = 3 roofs.
//     asphalt, upkeep, 0 storms:    20 x 115 x 100 / 10 000 = 23 years; ceil(50 / 23) = 3 roofs.
//     metal, no upkeep, 2 storms:   50 x 100 x 96 / 10 000 = 48 years; ceil(50 / 48) = 2 roofs.
//     metal, upkeep, 0 storms:      50 x 115 x 100 / 10 000 = 57.5 years; ceil(50 / 57.5) = 1 roof.
//     tile, no upkeep, 2 storms:    50 x 100 x 84 / 10 000 = 42 years; 2 roofs.
//     membrane, no upkeep, 2 storms: 25 x 100 x 90 / 10 000 = 22.5 years; ceil(50 / 22.5) = 3 roofs.
//
//   The picture changes with the condition: stage 0 above 75 %, stage 1 at 75 % or less, stage 2 at 50 % or
//   less, stage 3 at 25 % or less. The stage uses the rounded condition, the same number the readout shows.
//
//   Litter (leaves and grit in the eavestrough or at the roof drain) is a drawing aid, not physics: with no
//   upkeep it builds up over the first 8 years and stays; with upkeep it is cleared.

export const VARIANTS = {
  asphalt: { label: "Asphalt shingles", baseLifeYears: 20, hailSharePct: 15 },
  metal: { label: "Metal panels", baseLifeYears: 50, hailSharePct: 2 },
  tile: { label: "Concrete tile", baseLifeYears: 50, hailSharePct: 8 },
  membrane: { label: "Flat roof membrane", baseLifeYears: 25, hailSharePct: 5 },
};

export const BASE_VARIANT = "asphalt";

export const SPEC = {
  upkeepBonusPct: 15, // regular upkeep adds this share to the base life
  minLifeYears: 1,
  horizonYears: 50, // the span used for the roofs needed readout
  ageMinYears: 0,
  ageMaxYears: 60,
  stormsMin: 0,
  stormsMax: 4,
  stageAtPct: [75, 50, 25], // the picture changes at these conditions
  litterYears: 8, // with no upkeep, litter builds up over this many years
  challengeStorms: 2, // the challenge is set on the asphalt roof after two severe hail storms, with no upkeep
};

function clamp(v, lo, hi) {
  const n = Number(v);
  if (!Number.isFinite(n)) return lo;
  return Math.max(lo, Math.min(hi, n));
}
const round1 = (x) => Math.round(x * 10) / 10 + 0;

// expected life in years, exact for whole-number inputs (see the header)
function expectedLife(spec, storms, upkeep) {
  const raw = (spec.baseLifeYears * (100 + SPEC.upkeepBonusPct * upkeep) * (100 - spec.hailSharePct * storms)) / 10000;
  return Math.max(SPEC.minLifeYears, raw);
}

/**
 * @param {{ ageYears?: number, storms?: number, upkeep?: number }} [params]
 * @param {string} [variant]
 */
export function simModel(params = {}, variant = BASE_VARIANT) {
  const name = variant in VARIANTS ? variant : BASE_VARIANT;
  const spec = VARIANTS[name];
  const ageYears = Math.round(clamp(params.ageYears ?? 0, SPEC.ageMinYears, SPEC.ageMaxYears));
  const storms = Math.round(clamp(params.storms ?? 0, SPEC.stormsMin, SPEC.stormsMax));
  const upkeep = clamp(params.upkeep ?? 0, 0, 1) >= 0.5 ? 1 : 0;

  const lifeYears = expectedLife(spec, storms, upkeep);
  const conditionRaw = Math.max(0, 100 * (1 - ageYears / lifeYears));
  const conditionPct = Math.round(conditionRaw);
  const yearsLeft = round1(Math.max(0, lifeYears - ageYears));
  const yearsPast = round1(Math.max(0, ageYears - lifeYears));
  const roofsIn50 = Math.ceil(SPEC.horizonYears / lifeYears);
  const endOfLife = ageYears >= lifeYears;

  const [s1, s2, s3] = SPEC.stageAtPct;
  const wearStage = conditionPct > s1 ? 0 : conditionPct > s2 ? 1 : conditionPct > s3 ? 2 : 3;

  // the challenge: on the asphalt roof, no upkeep, two severe hail storms, the first whole year with no life left
  const firstYearAtEnd = endOfLife && ageYears >= 1 && ageYears - 1 < lifeYears;
  const challengeMet = name === "asphalt" && upkeep === 0 && storms === SPEC.challengeStorms && firstYearAtEnd;

  return {
    variant: name,
    ageYears,
    storms,
    upkeep,
    baseLifeYears: spec.baseLifeYears,
    hailSharePct: spec.hailSharePct,
    lifeYears: round1(lifeYears),
    conditionPct,
    yearsLeft,
    yearsPast,
    roofsIn50,
    endOfLife,
    wearStage,
    challengeMet,
    // 0..1 values for the scene
    wear: Number((1 - conditionRaw / 100).toFixed(3)), // 0 new, 1 worn out
    hailNorm: storms / SPEC.stormsMax,
    litter: upkeep === 1 ? 0 : Number(clamp(ageYears / SPEC.litterYears, 0, 1).toFixed(3)),
    status: endOfLife ? "At the end of its expected life" : wearStage === 0 ? "Sound" : wearStage === 1 ? "Showing its age" : wearStage === 2 ? "Worn" : "Near the end",
  };
}
