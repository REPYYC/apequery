// Single source of truth for the "stucco-wall" lesson: a simple wetting and drying balance for the wood
// sheathing behind a crack in a stucco wall, per metre of crack, over a 30-day month. Imported by
// model.test.mjs and embedded verbatim into the standalone HTML by build.mjs.
//
// Illustrative values (chosen for the lesson, not measured on any wall and not any maker's product):
//
//   Water entering at the crack on a rainy day, for each metre of crack:
//     0.5 L for each 0.1 mm of crack width. A 0.3 mm crack lets in 1.5 L on a rainy day.
//
//   Share of that water that reaches the sheathing (the rest drains down and out at the weep screed):
//     stucco tight on two layers of building paper: 20 %. The water drains slowly between the papers,
//       so it sits against them for a long time and some gets through laps and fastener holes.
//     stucco over a 10 mm drainage gap: 3 %. The water runs down the open gap and little touches the membrane.
//
//   Drying of the sheathing on a day without rain:
//     on paper: 0.05 L a day. The only way out is slowly, as vapour, through the paper and the stucco.
//     over a gap: 0.25 L a day. Air moving up the gap carries the vapour away.
//
//   Month of 30 days:   dry days = 30 - rainy days
//     water reaching the sheathing = crack (mm) / 0.1 x 0.5 L x rainy days x share
//     most the wall can dry       = dry days x drying rate
//     water left in the sheathing  = the first minus the second, never less than 0
//     The sheathing stays wet when any water is left.
//
//   All of the arithmetic is done in whole millilitres so it is exact:
//     paper: each 0.1 mm of crack sends 500 x 20 / 100 = 100 mL to the sheathing on a rainy day. Dries 50 mL a dry day.
//     gap:   each 0.1 mm of crack sends 500 x  3 / 100 =  15 mL to the sheathing on a rainy day. Dries 250 mL a dry day.
//
//   Presets (0.3 mm crack, 10 rainy days, so 20 dry days):
//     paper: enters 1.5 x 10 = 15 L. Reaches 3 x 100 x 10 = 3000 mL = 3.00 L. Dries 20 x 50 = 1000 mL = 1.00 L.
//            Left 2.00 L, so the sheathing stays wet.
//     gap:   reaches 3 x 15 x 10 = 450 mL = 0.45 L. Dries 20 x 250 = 5000 mL = 5.00 L. Left 0, so it dries out.
//
//   The challenge (paper wall, 10 rainy days):
//     0.1 mm: reaches 1 x 100 x 10 = 1000 mL, dries 1000 mL, left 0. It just dries.
//     0.2 mm: reaches 2000 mL, dries 1000 mL, left 1.00 L. It stays wet.
//     So 0.1 mm is the widest crack, in 0.1 mm steps, that this wall can still dry from.
//   The gap wall with 10 rainy days: even at 1.0 mm it gets 10 x 15 x 10 = 1500 mL and can dry 5000 mL.

export const VARIANTS = {
  paper: { label: "Stucco on two layers of paper", sharePct: 20, dryMlPerDay: 50, gapMm: 0, crackMm: 0.3, rainyDays: 10 },
  gap: { label: "Stucco over a drainage gap", sharePct: 3, dryMlPerDay: 250, gapMm: 10, crackMm: 0.3, rainyDays: 10 },
};

export const BASE_VARIANT = "paper";

export const SPEC = {
  enterMlPerTenthMm: 500, // water entering on a rainy day for each 0.1 mm of crack width, per metre of crack
  monthDays: 30,
  crackMinMm: 0,
  crackMaxMm: 1,
  crackStepMm: 0.1,
  rainyMin: 0,
  rainyMax: 20,
  challengeRainyDays: 10,
  wetScaleMl: 4000, // water left that draws the damp patch at full size (for the picture only)
};

function clamp(v, lo, hi) {
  const n = Number(v);
  if (!Number.isFinite(n)) return lo;
  return Math.max(lo, Math.min(hi, n));
}

// the balance in whole millilitres; tenths is the crack width in tenths of a millimetre (0 to 10)
function balance(spec, tenths, rainyDays) {
  const enterMl = tenths * SPEC.enterMlPerTenthMm * rainyDays;
  const reachMl = (enterMl * spec.sharePct) / 100; // a whole number: 500 x share / 100 is 100 or 15
  const dryDays = SPEC.monthDays - rainyDays;
  const dryMl = dryDays * spec.dryMlPerDay;
  const leftMl = Math.max(0, reachMl - dryMl);
  return { enterMl, reachMl, dryDays, dryMl, leftMl, staysWet: leftMl > 0 };
}

/**
 * @param {{ crackMm?: number, rainyDays?: number }} [params]
 * @param {string} [variant]
 */
export function simModel(params = {}, variant = BASE_VARIANT) {
  const name = variant in VARIANTS ? variant : BASE_VARIANT;
  const spec = VARIANTS[name];
  const tenths = Math.round(clamp(params.crackMm ?? spec.crackMm, SPEC.crackMinMm, SPEC.crackMaxMm) * 10);
  const rainyDays = Math.round(clamp(params.rainyDays ?? spec.rainyDays, SPEC.rainyMin, SPEC.rainyMax));

  const b = balance(spec, tenths, rainyDays);

  // the challenge: on the paper wall with 10 rainy days, the widest crack the sheathing can still dry from
  const maxTenths = Math.round(SPEC.crackMaxMm * 10);
  const nextStaysWet = tenths < maxTenths && balance(spec, tenths + 1, rainyDays).staysWet;
  const widestDryCrack = name === "paper" && rainyDays === SPEC.challengeRainyDays && !b.staysWet && nextStaysWet;

  return {
    variant: name,
    crackMm: tenths / 10,
    rainyDays,
    dryDays: b.dryDays,
    gapMm: spec.gapMm,
    sharePct: spec.sharePct,
    enterL: b.enterMl / 1000,
    reachL: b.reachMl / 1000,
    dryL: b.dryMl / 1000,
    leftL: b.leftMl / 1000,
    staysWet: b.staysWet,
    widestDryCrack,
    // 0..1 values for the scene
    rainNorm: rainyDays / SPEC.rainyMax,
    crackNorm: tenths / maxTenths,
    seepNorm: tenths > 0 && rainyDays > 0 ? Number((0.35 + (0.65 * tenths * rainyDays) / (maxTenths * SPEC.rainyMax)).toFixed(3)) : 0,
    wetNorm: Number(clamp(b.leftMl / SPEC.wetScaleMl, 0, 1).toFixed(3)),
    status: b.staysWet ? "Stays wet" : "Dries out",
  };
}
