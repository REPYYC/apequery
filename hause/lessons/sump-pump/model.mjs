// Single source of truth for the "sump-pump" lesson: a steady-state water balance for a basement sump pit.
// Imported by model.test.mjs and embedded verbatim into the standalone HTML by build.mjs.
//
// Illustrative sizing (one detached house, not any maker's product):
//   Pit: round liner 0.45 m across inside and 0.75 m deep, measured down from the top of the basement floor.
//     Water held per metre of depth = pi / 4 x 0.45 x 0.45 x 1000 = 159.04 L per metre.
//   Float switch: the pump starts at the on level and stops at the off level, 0.20 m lower.
//     Water pumped out per cycle = 159.04 x 0.20 = 31.8 L (the same for both pumps).
//   Lift: 3.0 m from the water in the pit to the high point of the discharge pipe, where it passes out
//     through the rim of the house (pit water about 0.5 m below the floor, pipe 2.5 m above the floor).
//   Pump curve, a straight line: flow = max flow x (1 - head / shutoff head).
//     Main pump (house power):  max 200 L/min, shutoff head 7.5 m  ->  200 x (1 - 3.0 / 7.5) = 120 L/min.
//     Backup pump (battery):    max 100 L/min, shutoff head 6.0 m  ->  100 x (1 - 3.0 / 6.0) =  50 L/min.
//     Check: 120 L/min lifted 3 m is 0.002 m3/s x 1000 kg/m3 x 9.81 x 3 = 59 W of useful work, a believable
//     share of a motor of about 250 W for a small pump.
//   Blocked line: ice or debris in the discharge line uses up part of the head the pump has to spare.
//     head = lift + blocked share x (shutoff head - lift), so a fully blocked line brings the flow to zero.
//     Because the curve is a straight line this is the same as: flow = clear-line flow x (1 - blocked share).
//   Check valve: sits 0.3 m above the floor. The pipe above it, up to the high point, is 2.2 m of 38 mm bore.
//     Water it holds = pi / 4 x 0.038 x 0.038 x 2.2 x 1000 = 2.5 L.

export const VARIANTS = {
  mains: { label: "House power", inflowLpm: 20, blockedPct: 0 },
  outage: { label: "Power outage", inflowLpm: 20, blockedPct: 0 },
};

export const BASE_VARIANT = "mains";

export const SPEC = {
  pitDiameterM: 0.45, // inside diameter of the liner
  pitDepthM: 0.75, // pit floor to the top of the basement floor
  bandM: 0.2, // height between the on level and the off level
  liftM: 3.0, // pit water to the high point of the discharge pipe
  pipeBoreM: 0.038, // inside diameter of the discharge pipe
  heldRiseM: 2.2, // pipe from the check valve up to the high point
  inflowMaxLpm: 150, // top of the Inflow slider
  // on and off levels are heights above the pit floor
  pumps: {
    main: { maxLpm: 200, shutoffM: 7.5, onLevelM: 0.32, offLevelM: 0.12 },
    backup: { maxLpm: 100, shutoffM: 6.0, onLevelM: 0.42, offLevelM: 0.22 }, // set higher, so it only runs if the main pump does not
  },
};

function clamp(v, lo, hi) {
  const n = Number(v);
  if (!Number.isFinite(n)) return lo;
  return Math.max(lo, Math.min(hi, n));
}
const round1 = (x) => Math.round(x * 10) / 10;
const round2 = (x) => Math.round(x * 100) / 100;

/**
 * @param {{ inflowLpm?: number, blockedPct?: number }} [params]
 * @param {string} [variant]
 */
export function simModel(params = {}, variant = BASE_VARIANT) {
  const name = variant in VARIANTS ? variant : BASE_VARIANT;
  const preset = VARIANTS[name];
  const inflowLpm = Math.round(clamp(params.inflowLpm ?? preset.inflowLpm, 0, SPEC.inflowMaxLpm));
  const blockedPct = Math.round(clamp(params.blockedPct ?? preset.blockedPct, 0, 100));
  const mainPower = name === "mains";
  const pump = mainPower ? SPEC.pumps.main : SPEC.pumps.backup;

  // Pit volumes, each rounded to 0.1 L and then used as shown.
  const litresPerMetre = (Math.PI / 4) * SPEC.pitDiameterM ** 2 * 1000; // 159.04
  const cycleL = round1(litresPerMetre * SPEC.bandM); // 31.8 L between the off and on levels
  const reserveL = round1(litresPerMetre * (SPEC.pitDepthM - pump.onLevelM)); // on level up to the floor: 68.4 L main, 52.5 L backup
  const heldL = round1((Math.PI / 4) * SPEC.pipeBoreM ** 2 * SPEC.heldRiseM * 1000); // 2.5 L

  // Pump curve: flow = max flow x (1 - head / shutoff head).
  const headM = SPEC.liftM + (blockedPct / 100) * (pump.shutoffM - SPEC.liftM);
  const clearLpm = round1(pump.maxLpm * (1 - SPEC.liftM / pump.shutoffM)); // 120 main, 50 backup
  const pumpLpm = round1(pump.maxLpm * (1 - headM / pump.shutoffM));

  // Compare the two rates as shown (both to 0.1 L/min).
  const netLpm = round1(pumpLpm - inflowLpm); // how fast the pit empties while the pump runs; negative means it still fills
  const dry = inflowLpm === 0;
  const flooding = inflowLpm > pumpLpm; // water arrives faster than the pump can move it
  const holding = !dry && inflowLpm === pumpLpm; // the pump runs without stopping and the level stays put
  const cycling = !dry && pumpLpm > inflowLpm; // the normal case: fill, pump down, stop, repeat

  // Times in minutes. A time that does not apply is reported as 0, never as infinity.
  const fillMin = dry ? 0 : round2(cycleL / inflowLpm); // pump off, off level up to on level
  const runMin = cycling ? round2(cycleL / (pumpLpm - inflowLpm)) : 0; // pump on, on level down to off level
  const floodMin = flooding ? round1(reserveL / (inflowLpm - pumpLpm)) : 0; // from the on level up to the floor
  // Share of the time the pump runs. Over a full cycle it must move what came in: inflow / pump flow.
  const dutyPct = cycling ? Math.round((100 * inflowLpm) / pumpLpm) : dry ? 0 : 100;

  return {
    variant: name,
    inflowLpm,
    blockedPct,
    mainPower,
    activePump: mainPower ? "main" : "backup",
    liftM: SPEC.liftM,
    headM: round2(headM),
    clearLpm,
    pumpLpm,
    netLpm,
    dry,
    cycling,
    holding,
    flooding,
    cycleL,
    reserveL,
    heldL,
    fillMin,
    runMin,
    floodMin,
    dutyPct,
    onLevelM: pump.onLevelM,
    offLevelM: pump.offLevelM,
    pitDepthM: SPEC.pitDepthM,
    // 0..1 values for the animation
    inflowNorm: Number((inflowLpm / SPEC.inflowMaxLpm).toFixed(3)),
    pumpNorm: Number((pumpLpm / SPEC.pumps.main.maxLpm).toFixed(3)),
    status: dry ? "No water coming in" : flooding ? "Pump falling behind" : holding ? "Pump runs non-stop" : "Keeping up",
  };
}
