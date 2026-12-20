// Single source of truth for the "radiant-floor" lesson: a steady-state heat balance for one heated basement
// floor in a cold Canadian climate. Imported by model.test.mjs and embedded verbatim into the standalone HTML
// by build.mjs.
//
// Illustrative sizing (one room in a detached house, not any maker's product):
//   The room has 20 m2 of heated floor and loses 27 W for each degree between 21 C indoors and outdoors,
//   so on a -30 C day it needs 27 x (21 - -30) = 1377 W, or 1377 / 20 = 68.85 W for each m2 of floor.
//   Per m2 of floor that is 27 / 20 = 1.35 W for each degree of difference.
//   A floor gives off about 11 W/m2 for each degree its surface is warmer than the room (heat radiated to the
//   room's surfaces plus heat carried off by the air together). Floors are kept at or under about 29 C, so the
//   most a floor can give is about 11 x (29 - 21) = 88 W/m2.
//
// Variants:
//   hydronic: plastic tubing in a basement slab, fed by a boiler through a mixing valve. Heat has to pass from
//     the water up through the concrete above the tubing (resistance 0.04 m2K/W), spread sideways between the
//     tubes (0.05 m2K/W for tubes about 240 mm apart) and pass through the floor covering.
//     The circulator moves 0.1 L/min for each m2 of floor (2 L/min for this room), so the water cools by
//     q / 6.977 degrees on its way round. 0.1 L/min = 0.001667 kg/s; x 4186 J/(kg K) = 6.977 W/K per m2.
//   electric: a heating cable in the thin-set (tile adhesive) under bathroom tile. The cable gives 150 W/m2 while
//     it is on; the thermostat switches it on and off to hold the floor, so on average it is on for q / 150 of
//     the time. The floor sensor sits in the cable layer, just under the covering.
//
// Controls: outdoor temperature, and the floor covering's thermal resistance, RSI in m2K/W (the metric R-value
// printed on Canadian labels). Tile is about 0.01, a thin wood floor about 0.1, carpet with pad 0.25 to 0.35.
// The slab's slow warm-up and cool-down are described in words only; the model is steady state.

export const VARIANTS = {
  hydronic: { label: "Hydronic slab", outdoorC: -30, coverR: 0.01 },
  electric: { label: "Electric mat", outdoorC: -30, coverR: 0.01 },
};

export const BASE_VARIANT = "hydronic";

export const SPEC = {
  roomC: 21,
  floorAreaM2: 20,
  roomWperK: 27,          // whole room: 27 W per degree indoors-outdoors
  floorWperM2K: 11,       // floor surface to room, radiation and air together
  floorMaxC: 29,          // comfort limit for a floor people stand on
  maxFloorWperM2: 88,     // 11 x (29 - 21)
  slabCoverR: 0.04,       // concrete above the tubing, m2K/W
  spacingR: 0.05,         // sideways spread between tubes about 240 mm apart, m2K/W
  loopLpmPerM2: 0.1,      // circulator flow for each m2 of floor
  waterJperKgK: 4186,
  waterLimitC: 45,        // the challenge's limit for water going into the floor (an assumption, see Evidence)
  matWperM2: 150,         // electric cable output while it is on
  outdoorMin: -30, outdoorMax: 10,
  coverMin: 0.01, coverMax: 0.35,
};

const clamp = (v, lo, hi) => Math.min(hi, Math.max(lo, v));
const num = (v, fallback) => (typeof v === "number" && Number.isFinite(v) ? v : fallback);
const round1 = (v) => Math.round(v * 10) / 10;
const round2 = (v) => Math.round(v * 100) / 100;

// Water leaving the mixing valve for the floor, before rounding.
//   mean water = floor surface + q x (concrete cover + spreading + covering)
//   supply = mean + half of the drop round the loop
function supplyWater(q, coverR) {
  const floor = SPEC.roomC + q / SPEC.floorWperM2K;
  const mean = floor + q * (SPEC.slabCoverR + SPEC.spacingR + coverR);
  const wPerK = ((SPEC.loopLpmPerM2 / 60) * SPEC.waterJperKgK); // 6.977 W/K for each m2
  const drop = q / wPerK;
  return { floor, mean, drop, supply: mean + drop / 2, ret: mean - drop / 2 };
}

/**
 * @param {{ outdoorC?: number, coverR?: number }} [params]
 * @param {string} [variant]
 */
export function simModel(params = {}, variant = BASE_VARIANT) {
  const name = Object.hasOwn(VARIANTS, variant) ? variant : BASE_VARIANT;
  const spec = VARIANTS[name];
  const p = params && typeof params === "object" ? params : {};
  const outdoorC = Math.round(clamp(num(p.outdoorC, spec.outdoorC), SPEC.outdoorMin, SPEC.outdoorMax));
  const coverR = round2(clamp(num(p.coverR, spec.coverR), SPEC.coverMin, SPEC.coverMax));
  const hydronic = name === "hydronic";

  // Heat the floor must give, per m2: 1.35 x (21 - outdoors). At -30 C: 1.35 x 51 = 68.85 W/m2.
  const qRaw = ((SPEC.roomWperK / SPEC.floorAreaM2) * (SPEC.roomC - outdoorC));
  // A floor cannot give more than the comfort limit allows (never reached inside the slider range).
  const q = Math.min(qRaw, SPEC.maxFloorWperM2);
  const w = supplyWater(q, coverR);
  // Floor surface: 21 + 68.85 / 11 = 27.26 C. Just under the covering: 27.26 + 68.85 x 0.01 = 27.95 C (tile).
  const floorC = round1(w.floor);
  const underC = round1(w.floor + q * coverR);

  // Hydronic: at -30 C with tile, mean 27.26 + 68.85 x 0.10 = 34.14 C, drop 68.85 / 6.977 = 9.87 K,
  // supply 34.14 + 4.93 = 39.08 C, return 29.21 C.
  const waterC = hydronic ? round1(w.supply) : null;
  const returnC = hydronic ? round1(w.ret) : null;
  // compared as shown on screen, so the readout and the challenge cannot disagree
  const fits = (r) => round1(supplyWater(q, r).supply) <= SPEC.waterLimitC;
  const withinLimit = hydronic && fits(coverR);
  // the thickest covering on the slider that still fits: this one fits and one step thicker does not
  const thickestOk = withinLimit && (coverR >= SPEC.coverMax || !fits(round2(coverR + 0.01)));

  // Electric: on for 68.85 / 150 = 45.9 % of the time
  const onShare = hydronic ? 0 : q / SPEC.matWperM2;

  return {
    variant: name,
    hydronic,
    outdoorC,
    coverR,
    heatW: Math.round(q),
    floorC,
    underC,
    floorMaxC: SPEC.floorMaxC,
    waterC,
    returnC,
    dropC: hydronic ? round1(w.drop) : null,
    waterLimitC: SPEC.waterLimitC,
    withinLimit,
    overLimit: hydronic && !withinLimit,
    thickestOk,
    onPct: hydronic ? null : Math.round(onShare * 100),
    // 0..1 values for the drawing
    heatNorm: Number((q / SPEC.maxFloorWperM2).toFixed(3)),
    waterNorm: hydronic ? Number(clamp((w.supply - SPEC.roomC) / 45, 0, 1).toFixed(3)) : 0,
    onShare: Number(onShare.toFixed(3)),
    coverNorm: Number(((coverR - SPEC.coverMin) / (SPEC.coverMax - SPEC.coverMin)).toFixed(3)),
    status: hydronic
      ? (withinLimit ? "Water within the 45 C limit" : "Water over the 45 C limit")
      : "Mat cycling to hold the floor",
  };
}
