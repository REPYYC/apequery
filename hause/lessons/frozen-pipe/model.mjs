// Single source of truth for the "frozen-pipe" lesson: how long still water in a cold-water pipe takes to freeze
// solid where the pipe runs through a cold, drafty joist bay at the rim of a basement. Imported by
// model.test.mjs and embedded verbatim into the standalone HTML by build.mjs.
//
// Illustrative sizing (one cold-water line in a detached house, not any maker's product). Every number below can
// be worked by hand.
//
//   Air at the pipe. The pipe sits in the pocket between the rim joist and the batt of insulation, at the coldest
//   spot of the bay, where air leaks in at the sill. The air there sits between the basement air (20 C) and the
//   outdoor air. The share of the way it sits toward outdoors grows with the draft d (0 to 1):
//       f = 0.35 + 0.55 x d                      (illustrative)
//       air at the pipe Tp = 20 - f x (20 - outdoor)
//     At -30 C outdoors and a 40 % draft: f = 0.35 + 0.22 = 0.57, Tp = 20 - 0.57 x 50 = -8.5 C.
//
//   Heat flow from the water to the air, per metre of pipe.
//     Outside film: h = 8 + 17 x d W/(m2 K), still air to a stiff draft (illustrative; it lumps in radiation).
//     Both pipes are 1/2 inch nominal with a 15.9 mm outside diameter, so the outside surface is
//       pi x 0.0159 = 0.04995 m2 for each metre.
//     Pipe wall: R = ln(outside / inside diameter) / (2 x pi x k) K m/W.
//       Copper, type M: inside 14.4 mm, k = 390 W/(m K): R = ln(15.9 / 14.4) / 2450.4 = 0.00004 K m/W (negligible).
//       PEX: inside 12.3 mm, k = 0.4 W/(m K): R = ln(15.9 / 12.3) / 2.5133 = 0.1022 K m/W.
//     Conductance per metre UA = 1 / (1 / (h x 0.04995) + R) W/(m K).
//     At a 40 % draft: h = 14.8, h x 0.04995 = 0.7393 W/(m K).
//       Copper UA = 1 / (1.3527 + 0.00004) = 0.7393.   PEX UA = 1 / (1.3527 + 0.1022) = 0.6874.
//
//   Water in one metre of pipe: pi / 4 x inside diameter squared x 1000 kg/m3.
//     Copper: 0.7854 x 0.0144^2 x 1000 = 0.16286 kg.   PEX: 0.7854 x 0.0123^2 x 1000 = 0.11882 kg.
//
//   Time until an ice plug forms (the water at the coldest spot frozen solid across the pipe). The water starts
//   at 10 C and sits still (no tap running). Two stages, lumped (the water treated as one temperature):
//     1. Cooling from 10 C to 0 C. The water cools toward Tp, fast at first and slower near 0 C:
//          t1 = (m x 4186 / UA) x ln((10 - Tp) / (0 - Tp))   seconds
//     2. Freezing at 0 C. Every kilogram must give up 334,000 J, and the pipe loses UA x (0 - Tp) watts:
//          t2 = m x 334,000 / (UA x (0 - Tp))                seconds
//     Only when Tp is below 0 C. Otherwise no ice forms and the readout says so instead of giving a number.
//     Copper at -30 C, 40 %: t1 = (681.7 / 0.7393) x ln(18.5 / 8.5) = 922.2 x 0.7777 = 717 s
//                            t2 = 54,395 / (0.7393 x 8.5) = 54,395 / 6.284 = 8,657 s
//                            total 9,374 s = 2.6 h (the freezing stage alone: 8,657 s = 2.4 h)
//     PEX at -30 C, 40 %:    t1 = (497.4 / 0.6874) x 0.7777 = 563 s;  t2 = 39,687 / (0.6874 x 8.5) = 6,793 s (1.9 h)
//                            total 7,356 s = 2.0 h
//   The PEX line holds less water and its wall slows the heat only a little, so it freezes a little sooner.
//
//   Heat loss readout: UA x (0 - Tp), the watts each metre loses while its water sits at 0 C and freezes.
//     Copper at -30 C, 40 %: 0.7393 x 8.5 = 6.28 W/m, shown as 6.3.  PEX: 0.6874 x 8.5 = 5.84, shown as 5.8.
//
//   The challenge at -30 C (draft in 5 % steps):
//     Copper, 15 %: Tp = 20 - 0.4325 x 50 = -1.625 C, h = 10.55, UA = 0.5270; t1 = 1,293.7 x ln(11.625 / 1.625)
//       = 1,293.7 x 1.9677 = 2,545 s; t2 = 54,395 / (0.5270 x 1.625) = 63,521 s; total 18.4 h: lasts the night.
//     Copper, 20 %: Tp = -3.0 C, h = 11.4, UA = 0.5694; t1 = 1,197.2 x ln(13 / 3) = 1,756 s;
//       t2 = 54,395 / 1.708 = 31,842 s; total 9.3 h: an ice plug before morning.
//     PEX, 15 %: UA = 1 / (1.8976 + 0.1022) = 0.5001; total (1,957 + 48,839) s = 14.1 h: lasts.
//     PEX, 20 %: UA = 1 / (1.7561 + 0.1022) = 0.5381; total (1,355 + 24,583) s = 7.2 h: does not.
//     So 15 % is the most draft either pipe can take at -30 C.
//
//   Left out of the model: the heat held in the pipe wall itself, water cooling below 0 C before ice starts
//   (supercooling), heat flowing along the pipe from warmer parts, and air temperatures that change in the night.
//
//   The night. The challenge asks whether the pipe lasts a 12 hour night. The model compares the time as the
//   readout shows it (to 0.1 h) with 12 h, so what the learner reads is what is judged.

export const VARIANTS = {
  copper: { label: "Copper pipe", outdoorC: -30, draftPct: 40 },
  pex: { label: "PEX pipe", outdoorC: -30, draftPct: 40 },
};

export const BASE_VARIANT = "copper";

export const PIPES = {
  copper: { outsideMm: 15.9, insideMm: 14.4, wallK: 390 },
  pex: { outsideMm: 15.9, insideMm: 12.3, wallK: 0.4 },
};

export const SPEC = {
  indoorC: 20, // basement air
  startWaterC: 10, // water in the line at the start of the night
  shareBase: 0.35, // f with no draft
  shareDraft: 0.55, // f rises by this much from no draft to full draft
  hStill: 8, // W/(m2 K), still air
  hDraft: 17, // W/(m2 K) added at full draft
  waterCp: 4186, // J/(kg K)
  latentJkg: 334000, // J/kg to freeze water at 0 C
  waterDensity: 1000, // kg/m3
  nightH: 12, // the challenge's night
  capH: 72, // longer times are shown as a bound
  outdoorMinC: -40,
  outdoorMaxC: 10,
  draftStepPct: 5,
};

function clamp(v, lo, hi) {
  const n = Number(v);
  if (!Number.isFinite(n)) return lo;
  return Math.max(lo, Math.min(hi, n));
}
const round1 = (x) => Math.round(x * 10) / 10;
const round2 = (x) => Math.round(x * 100) / 100;

// the physics for one outdoor temperature and draft (a share, 0..1), before rounding for display
function freeze(outdoorC, d, pipe) {
  const share = SPEC.shareBase + SPEC.shareDraft * d;
  const airC = SPEC.indoorC - share * (SPEC.indoorC - outdoorC);
  const h = SPEC.hStill + SPEC.hDraft * d;
  const surfaceM2 = Math.PI * (pipe.outsideMm / 1000); // per metre of pipe
  const wallR = Math.log(pipe.outsideMm / pipe.insideMm) / (2 * Math.PI * pipe.wallK);
  const ua = 1 / (1 / (h * surfaceM2) + wallR); // W/(m K)
  const waterKg = (Math.PI / 4) * (pipe.insideMm / 1000) ** 2 * SPEC.waterDensity; // per metre
  if (!(airC < 0)) return { share, airC, h, ua, waterKg, freezes: false, coolS: null, freezeS: null, hours: null, lossW: 0 };
  const coolS = ((waterKg * SPEC.waterCp) / ua) * Math.log((SPEC.startWaterC - airC) / (0 - airC));
  const freezeS = (waterKg * SPEC.latentJkg) / (ua * (0 - airC));
  return { share, airC, h, ua, waterKg, freezes: true, coolS, freezeS, hours: (coolS + freezeS) / 3600, lossW: ua * (0 - airC) };
}

// does the pipe last the night (no plug within 12 h, judged on the time as shown)?
function lasts(outdoorC, draftPct, pipe) {
  const r = freeze(outdoorC, draftPct / 100, pipe);
  return !r.freezes || round1(r.hours) >= SPEC.nightH;
}

/**
 * @param {{ outdoorC?: number, draftPct?: number }} [params]
 * @param {string} [variant]
 */
export function simModel(params = {}, variant = BASE_VARIANT) {
  const name = variant in VARIANTS ? variant : BASE_VARIANT;
  const preset = VARIANTS[name];
  const pipe = PIPES[name];
  // sliders: outdoor temperature in whole degrees, draft in steps of 5 %
  const outdoorC = Math.round(clamp(params.outdoorC ?? preset.outdoorC, SPEC.outdoorMinC, SPEC.outdoorMaxC));
  const draftPct = Math.round(clamp(params.draftPct ?? preset.draftPct, 0, 100) / SPEC.draftStepPct) * SPEC.draftStepPct;

  const r = freeze(outdoorC, draftPct / 100, pipe);
  const hoursToPlug = r.freezes ? round1(r.hours) : null; // null: no ice forms at all
  const overCap = r.freezes && r.hours > SPEC.capH;
  const lastsNight = lasts(outdoorC, draftPct, pipe);
  // the most draft this pipe can take at this outdoor temperature and still last the night
  const mostDraftOk = lastsNight && (draftPct >= 100 || !lasts(outdoorC, draftPct + SPEC.draftStepPct, pipe));

  // share of the water at the coldest spot frozen by the end of the night (animation only)
  let iceNorm = 0;
  if (r.freezes && !lastsNight) iceNorm = 1;
  else if (r.freezes) iceNorm = Math.min(0.9, Math.max(0, (SPEC.nightH * 3600 - r.coolS) / r.freezeS));

  return {
    variant: name,
    outdoorC,
    draftPct,
    pipe: name,
    airC: round1(r.airC),
    shareToOutdoor: round2(r.share),
    filmW: round1(r.h),
    conductance: Math.round(r.ua * 10000) / 10000, // W per metre per kelvin
    waterKgPerM: Math.round(r.waterKg * 100000) / 100000,
    freezes: r.freezes,
    lossW: round1(r.lossW),
    hoursToPlug,
    minutesTo0C: r.freezes ? Math.round(r.coolS / 60) : null, // the still water cooling from 10 C to 0 C
    hoursFreezing: r.freezes ? round1(r.freezeS / 3600) : null, // the freezing stage alone, after the water reaches 0 C
    overCap,
    lastsNight,
    plugByMorning: !lastsNight,
    mostDraftOk,
    // 0..1 values for the animation
    draftNorm: Number((draftPct / 100).toFixed(2)),
    coldNorm: Number(clamp(-r.airC / 25, 0, 1).toFixed(3)),
    iceNorm: Number(iceNorm.toFixed(3)),
    status: !r.freezes ? "No ice, air at the pipe above 0 C" : lastsNight ? "Lasts the night" : "Ice plug before morning",
  };
}
