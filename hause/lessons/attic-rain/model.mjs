// Single source of truth for the "attic-rain" lesson: an illustrative frost balance for the whole attic of a small
// house over one cold snap, and what happens to that frost when a warm spell arrives. Imported by model.test.mjs
// and embedded verbatim into the standalone HTML by build.mjs.
//
// This is a teaching model with round, assumed numbers. It is not a measurement of any house.
//
//   Frost added in the attic on each cold day (kg):
//     added = base x (indoor humidity / 40) squared
//     base is the frost an attic gains in a day when the house air is at 40 % relative humidity:
//       leaky ceiling  0.6 kg/day  (unsealed attic hatch, a bathroom fan duct that ends in the attic, gaps at a
//                                   recessed light)
//       sealed ceiling 0.05 kg/day (weatherstripped hatch, fan ducted outdoors, sealed light; a trace still gets
//                                   through small gaps such as holes for wires)
//     The square is an assumption that stands for two things rising together: damper house air carries more water
//     in each cubic metre, and more of what reaches the cold roof deck stays there as frost.
//       40 % -> x 1.0     30 % -> (0.75)^2 = 0.5625     35 % -> (0.875)^2 = 0.765625     60 % -> (1.5)^2 = 2.25
//
//   Frost removed on each cold day: 0.1 kg/day. Outdoor air moving from the soffit vents to the roof vents carries
//   a little water vapour away. Very cold air holds little water, so this is small.
//
//   Frost stored at the end of the cold snap (kg) = days x max(0, added - 0.1).
//
//   At the thaw the frost melts over a few hours. 1 kg of frost is 1 litre of water. The model assumes the attic
//   insulation can hold up to 3 kg, spread out, and dry again. Above 3 kg, water reaches the ceiling and drips.
//
//   Hand checks:
//     Leaky, 40 %, 10 days:  added 0.6.      Net 0.5.      Stored 5.0 kg.   Over 3, so it drips.
//     Leaky, 30 %, 10 days:  added 0.3375.   Net 0.2375.   Stored 2.375 kg, shown 2.4. It dries out.
//     Leaky, 35 %, 10 days:  added 0.459375. Net 0.359375. Stored 3.59375 kg, shown 3.6. It drips.
//     Leaky, 40 %, 6 days:   stored 3.0 kg exactly. Not above 3, so it dries out. 7 days: 3.5 kg, drips.
//     Sealed, 40 %, 10 days: added 0.05, less than the 0.1 the vents remove. Stored 0.
//     Sealed, 60 %, 21 days: added 0.05 x 2.25 = 0.1125. Net 0.0125. Stored 0.2625 kg, shown 0.3. It dries out.
//     Leaky, 60 %, 21 days:  added 1.35. Net 1.25. Stored 26.25 kg, the most this model can reach.

export const VARIANTS = {
  leaky: { label: "Leaky ceiling", baseKgPerDay: 0.6, humidityPct: 40, days: 10 },
  sealed: { label: "Sealed ceiling", baseKgPerDay: 0.05, humidityPct: 40, days: 10 },
};

export const BASE_VARIANT = "leaky";

export const SPEC = {
  refHumidityPct: 40,     // the humidity the base rates are given for
  ventKgPerDay: 0.1,      // frost the attic ventilation removes each cold day
  dripKg: 3,              // more frost than this and meltwater drips through the ceiling
  humidityMinPct: 20,
  humidityMaxPct: 60,
  humidityStepPct: 5,
  daysMin: 1,
  daysMax: 21,
  challengeDays: 10,
  maxFrostKg: 26.25,      // leaky ceiling, 60 %, 21 days
};

function clamp(v, lo, hi) {
  const n = Number(v);
  if (!Number.isFinite(n)) return lo;
  return Math.max(lo, Math.min(hi, n));
}
const round1 = (x) => Math.round(x * 10) / 10 + 0;
const round2 = (x) => Math.round(x * 100) / 100 + 0;
const round4 = (x) => Math.round(x * 10000) / 10000 + 0;

// frost stored after `days` cold days, unrounded apart from clearing floating-point dust
function frostBalance(base, humidityPct, days) {
  const ratio = humidityPct / SPEC.refHumidityPct;
  const added = round4(base * ratio * ratio);
  const net = round4(Math.max(0, added - SPEC.ventKgPerDay));
  return { added, net, stored: round4(net * days) };
}

/**
 * @param {{ humidityPct?: number, days?: number }} [params]
 * @param {string} [variant]
 */
export function simModel(params = {}, variant = BASE_VARIANT) {
  const name = variant in VARIANTS ? variant : BASE_VARIANT;
  const spec = VARIANTS[name];
  const humidityPct = Math.round(clamp(params.humidityPct ?? spec.humidityPct, SPEC.humidityMinPct, SPEC.humidityMaxPct) / SPEC.humidityStepPct) * SPEC.humidityStepPct;
  const days = Math.round(clamp(params.days ?? spec.days, SPEC.daysMin, SPEC.daysMax));

  const b = frostBalance(spec.baseKgPerDay, humidityPct, days);
  const drips = b.stored > SPEC.dripKg;

  // the challenge: on the leaky ceiling with a 10-day cold snap, the highest humidity, in slider steps, that
  // does not drip at the thaw
  const next = humidityPct + SPEC.humidityStepPct;
  const nextDrips = next > SPEC.humidityMaxPct ? true : frostBalance(spec.baseKgPerDay, next, days).stored > SPEC.dripKg;
  const highestDry = name === "leaky" && days === SPEC.challengeDays && !drips && nextDrips;

  return {
    variant: name,
    humidityPct,
    days,
    baseKgPerDay: spec.baseKgPerDay,
    addedKgPerDay: round2(b.added),
    ventKgPerDay: SPEC.ventKgPerDay,
    netKgPerDay: round2(b.net),
    frostKg: round1(b.stored),
    meltLitres: round1(b.stored),   // 1 kg of frost melts to 1 litre of water
    dripKg: SPEC.dripKg,
    building: b.net > 0,
    drips,
    highestDry,
    result: drips ? "Drips through" : "Dries out",
    // 0..1 values for the scene: how hard moist air is leaking up, how thick the frost is, how much melts
    leakNorm: Number(clamp(b.added / 1.35, 0, 1).toFixed(3)),
    frostNorm: Number(clamp(Math.sqrt(b.stored / SPEC.maxFrostKg), 0, 1).toFixed(3)),
    meltNorm: Number(clamp(b.stored / 8, 0, 1).toFixed(3)),
  };
}
