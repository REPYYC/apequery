// Single source of truth for the "septic" lesson: a steady-state picture of a septic tank, how much water passes
// through it each day, how long that water stays in the tank, and how far sludge and scum have filled it.
// Imported by model.test.mjs and embedded verbatim into the standalone HTML by build.mjs.
//
// Illustrative sizing (one buried two-compartment tank for a detached house, not any maker's product):
//
//   Tank. 4500 litres of liquid below the outlet. The first compartment holds two thirds of it (3000 L), the
//   second one third (1500 L).
//
//   Daily flow. Q = people x water use per person.
//     Older fixtures (toilets, shower heads, a top-loading washer): about 250 L per person a day.
//     Water-saving fixtures: about 150 L per person a day.
//     Four people: 4 x 250 = 1000 L/day, or 4 x 150 = 600 L/day.
//
//   Sludge and scum. Bacteria in the tank break down part of the solids, but some always remain. The model takes
//   70 L per person a year of sludge and scum that stays, the same for both kinds of fixture.
//     solids added since the last pump-out S = people x 70 x years.
//     Four people, 2 years: 4 x 70 x 2 = 560 L.
//
//   A full tank. When sludge and scum take up about 70 % of the tank (3150 L), the clear liquid between them is so
//   thin that new solids wash out to the field about as fast as they arrive. The model stops adding solids there
//   and marks the tank as washing out. Past that point the real layers are at least that thick, so the solids
//   readout is shown as "at least 70 %" and the time in the tank as "at most" the value it gives.
//     solids in the tank = the smaller of S and 3150 L.
//
//   Time in the tank. Only the clear liquid between the scum and the sludge holds the water that passes through.
//     time in the tank (h) = (4500 - solids) / Q x 24.
//     Four people, 2 years, older fixtures: (4500 - 560) / 1000 x 24 = 3940 / 1000 x 24 = 94.56 h, shown as 94.6 h.
//     Water-saving fixtures: 3940 / 600 x 24 = 157.6 h.
//
//   Solids as a share of the tank = solids / 4500 x 100.  560 / 4500 x 100 = 12.44 %, shown as 12.4 %.
//
//   Two rules of thumb (illustrative thresholds, not code values):
//     - pump the tank out before sludge and scum fill about a third of it (1500 L here);
//     - keep the water in the tank for at least about 24 h, so solids have time to settle.
//   Four people add 4 x 70 = 280 L a year: 5 years is 1400 L (under 1500), 6 years is 1680 L (over).
//
//   For the drawing only. Most solids settle in the first compartment. The model puts three quarters of them
//   there and one quarter in the second, and draws one third of each compartment's solids as floating scum and
//   two thirds as sludge on the bottom. These shares do not change any readout:
//     first compartment fill = 0.75 x solids / 3000,  second = 0.25 x solids / 1500.
//     Weighted by size: (3000 x 0.75 x S / 3000 + 1500 x 0.25 x S / 1500) / 4500 = S / 4500, the same share.

export const VARIANTS = {
  older: { label: "Older fixtures", people: 4, years: 2, litresPerPerson: 250 },
  saving: { label: "Water-saving fixtures", people: 4, years: 2, litresPerPerson: 150 },
};

export const BASE_VARIANT = "older";

export const SPEC = {
  tankL: 4500, // liquid volume below the outlet
  firstCompL: 3000, // two thirds of the tank
  secondCompL: 1500, // one third
  solidsPerPersonYearL: 70, // sludge and scum that stays, per person per year
  thirdL: 1500, // a third of the tank: the pump-out rule of thumb
  minHours: 24, // rule of thumb: the water should stay at least this long
  fullL: 3150, // 70 % of the tank: past this, solids wash out as fast as they arrive
  firstCompSolidsShare: 0.75, // drawing only: share of the solids in the first compartment
  scumShare: 1 / 3, // drawing only: share of each compartment's solids drawn as floating scum
  peopleMin: 1,
  peopleMax: 8,
  yearsMin: 0,
  yearsMax: 15,
  maxFlowLpd: 2000, // 8 people x 250 L: the largest daily flow on the sliders, for the animation
};

function clamp(v, lo, hi) {
  const n = Number(v);
  if (!Number.isFinite(n)) return lo;
  return Math.max(lo, Math.min(hi, n));
}
const round1 = (x) => Math.round(x * 10) / 10;
const round3 = (x) => Math.round(x * 1000) / 1000;

/**
 * @param {{ people?: number, years?: number }} [params]
 * @param {string} [variant]
 */
export function simModel(params = {}, variant = BASE_VARIANT) {
  const name = variant in VARIANTS ? variant : BASE_VARIANT;
  const preset = VARIANTS[name];
  // sliders: whole people and whole years
  const people = Math.round(clamp(params.people ?? preset.people, SPEC.peopleMin, SPEC.peopleMax));
  const years = Math.round(clamp(params.years ?? preset.years, SPEC.yearsMin, SPEC.yearsMax));

  const litresPerPerson = preset.litresPerPerson;
  const flowLpd = people * litresPerPerson; // Q, litres a day

  const perYearL = people * SPEC.solidsPerPersonYearL; // sludge and scum added each year
  const addedL = perYearL * years; // S, added since the last pump-out
  const washout = addedL > SPEC.fullL; // the tank cannot hold more: solids wash out to the field
  const solidsL = Math.min(addedL, SPEC.fullL); // sludge and scum in the tank
  const clearL = SPEC.tankL - solidsL; // clear liquid between them

  const hrtH = round1((clearL / flowLpd) * 24); // time the water stays in the tank, hours
  const solidsPct = round1((solidsL / SPEC.tankL) * 100);

  const overThird = addedL >= SPEC.thirdL; // sludge and scum fill a third of the tank or more
  const oneMoreYearOverThird = perYearL * (years + 1) >= SPEC.thirdL; // one more year would reach a third
  const hrtShort = hrtH < SPEC.minHours;

  // 0..1 values for the drawing and the animation
  const fillFirst = (SPEC.firstCompSolidsShare * solidsL) / SPEC.firstCompL;
  const fillSecond = ((1 - SPEC.firstCompSolidsShare) * solidsL) / SPEC.secondCompL;

  return {
    variant: name,
    people,
    years,
    litresPerPerson,
    flowLpd,
    perYearL,
    addedL,
    solidsL,
    clearL,
    hrtH,
    solidsPct,
    washout,
    overThird,
    oneMoreYearOverThird,
    hrtShort,
    pumpDue: overThird || hrtShort,
    flowNorm: round3(flowLpd / SPEC.maxFlowLpd),
    solidsNorm: round3(solidsL / SPEC.tankL),
    fillFirst: round3(fillFirst),
    fillSecond: round3(fillSecond),
    scumShare: round3(SPEC.scumShare),
    status: washout ? "Tank full, solids washing out" : overThird ? "Pump-out due" : hrtShort ? "Water passes too fast" : "Settling well",
  };
}
