// Single source of truth for the "radon-fan" lesson: a steady-state pressure balance at a basement floor, and an
// illustrative radon level that follows from it. Imported by model.test.mjs and embedded verbatim into the
// standalone HTML by build.mjs.
//
// Illustrative sizing (one two-storey detached house with a basement, not any maker's product):
//
//   Stack pull. Warm indoor air is lighter than cold outdoor air. The house leaks air out near the top and pulls
//   air in near the bottom. Somewhere in between, at the neutral level, indoor and outdoor pressure are equal.
//   A height h below that level the indoor air is at a lower pressure than the outdoor air by
//       stack pull = (P x g / R) x h x (1 / T outdoor - 1 / T indoor)        temperatures in kelvin
//     P = 101,325 Pa (standard air pressure), g = 9.81 m/s2, R = 287.05 J/(kg K) for dry air
//     P x g / R = 101,325 x 9.81 / 287.05 = 3,462.8 Pa K/m
//     h = 4.0 m: the basement floor is taken to be 4.0 m below the neutral level (half of a house that is
//         8 m from the basement floor to the top-floor ceiling)
//     T indoor = 21 C = 294.15 K
//     At -15 C outdoors (258.15 K): 3,462.8 x 4.0 x (1 / 258.15 - 1 / 294.15)
//         = 13,851.2 x 0.00047409 = 6.57 Pa, shown as 6.6 Pa.
//
//   Fan pull. The control is the suction the fan holds under the far edge of the slab, where it is weakest,
//   measured against the soil gas far from the house (taken to be at outdoor pressure).
//   The gauge is on the pipe, close to the fan, where the suction is much stronger. The model assumes 5 %
//   of the suction at the gauge reaches the far edge of the slab, so gauge = 20 x the suction under the slab.
//     10 Pa under the slab -> 200 Pa at the gauge.
//   A U-tube gauge shows suction as a difference in liquid level. For water, 998 kg/m3 x 9.81 m/s2 = 9.79 Pa
//   for each millimetre. 200 / 9.79 = 20.4 mm, shown as 20 mm.
//   The model measures the gauge against outdoor pressure. A real gauge's open leg is in the basement, which is
//   lower than outdoors by the stack pull. That would lower the reading by stack pull / 9.79 mm: 6.6 / 9.79 =
//   0.7 mm at -15 C (20.4 - 0.7 = 19.7, still shown as 20 mm) and 12.3 / 9.79 = 1.3 mm at -40 C. The model leaves
//   this small difference out.
//
//   Which way soil gas goes. Both pulls are measured against the same outdoor pressure, so they compare directly.
//   Soil gas moves into the basement only when the stack pull is larger than the fan pull.
//       net pull into the room = stack pull - fan pull (zero when the fan pull is the larger one)
//
//   Radon level (illustrative; real levels vary from house to house and only a test tells).
//     Soil gas entering = 0.3 m3/h for each pascal of net pull (flow through soil and fine cracks, taken as
//         proportional to pressure).
//     Radon in that soil gas = 36,000 Bq/m3. House ventilation = 180 m3/h (600 m3 of house at 0.3 air changes
//         an hour), held constant.
//     Each m3/h of soil gas therefore adds 36,000 / 180 = 200 Bq/m3 to the indoor air.
//     Background = 20 Bq/m3: what the model shows with no soil gas flowing in (outdoor air and other small sources).
//     radon = 20 + 200 x 0.3 x net pull = 20 + 60 x net pull
//     Fan off at -15 C: net pull 6.6 Pa -> 1.98 m3/h of soil gas -> 20 + 396 = 416 Bq/m3.
//     Check: 1.98 m3/h is 1.1 % of the 180 m3/h of ventilation air, a believable share for soil gas.
//
//   Wear and upkeep (illustrative; a real fan can last fewer or more years, and wear is not this even).
//     The Slab suction control is what a new fan holds under a floor whose cracks and sump lid are sealed.
//     Fan life = 10 years. condition = 100 x (1 - age / 10) per cent, never below 0. years left = 10 - age,
//         never below 0. At 6 years: 100 x (1 - 6 / 10) = 40 %, 4 years left.
//     A worn fan pulls less: share of full suction = 0.4 + 0.6 x condition / 100. At condition 0 the fan has
//         stopped and pulls nothing. At 40 %: 0.4 + 0.6 x 0.40 = 0.64.
//     Seals. If the cracks and the sump lid are not kept sealed, the fan pulls basement air through them and
//         25 % of its effect under the floor is lost: suction held = fan suction x 0.75.
//     suction held under the floor = slider x wear share x seal share. This, not the slider, is compared with
//         the stack pull, and the radon sum above is unchanged.
//         New fan, sealed: 10 x 1.0 x 1.0 = 10 Pa (the same as before).
//         New fan, not sealed: 10 x 1.0 x 0.75 = 7.5 Pa.
//         6 years, not sealed: 10 x 0.64 x 0.75 = 4.8 Pa. At -30 C the stack pull is 9.9 Pa, so the net pull is
//         5.1 Pa: 0.3 x 5.1 = 1.53 m3/h of soil gas, 20 + 200 x 1.53 = 326 Bq/m3.
//     The gauge is on the pipe beside the fan, so it follows the fan's wear and not the seals:
//         gauge = slider x wear share / 0.05. At 6 years: 10 x 0.64 / 0.05 = 128 Pa, 128 / 9.79 = 13.1 mm, shown as 13.
//     Signs drawn but not counted in the numbers: water in a low spot of the pipe, a cracked joint, and ice at the
//         outlet. Ice is drawn from -20 C down while the fan runs, growing to its full size at -40 C.

export const VARIANTS = {
  on: { label: "Fan on", suctionPa: 10, outdoorC: -15, ageYears: 0, sealed: 1 },
  off: { label: "Fan off", suctionPa: 0, outdoorC: -15, ageYears: 0, sealed: 1 },
};

export const BASE_VARIANT = "on";

export const SPEC = {
  indoorC: 21,
  neutralHeightM: 4.0, // basement floor to the neutral level
  airPressurePa: 101325,
  gravity: 9.81,
  gasConstant: 287.05, // J/(kg K), dry air
  gaugeShare: 0.05, // share of the suction at the gauge that reaches the far edge of the slab
  waterPaPerMm: 9.79, // 998 kg/m3 x 9.81 m/s2 / 1000
  leakM3hPerPa: 0.3, // soil gas entering for each pascal of net pull
  soilGasBq: 36000, // radon in soil gas, Bq/m3
  ventM3h: 180, // 600 m3 x 0.3 air changes an hour
  backgroundBq: 20, // level with no soil gas flowing in
  guidelineBq: 200, // Canada's guideline, shown for reference only
  suctionMinPa: 0,
  suctionMaxPa: 15,
  outdoorMinC: -40,
  outdoorMaxC: 20,
  fanLifeYears: 10, // years a fan lasts in this model
  ageMaxYears: 20,
  wearFloor: 0.4, // share of its full suction a fan still holds just before it stops
  unsealedLoss: 0.25, // share of the system's effect lost when the cracks and the sump lid are not kept sealed
  iceStartC: -20, // ice is drawn at the outlet from here down
  hazeFullBq: 400, // the drawing's haze is at its thickest at this level
};

function clamp(v, lo, hi) {
  const n = Number(v);
  if (!Number.isFinite(n)) return lo;
  return Math.max(lo, Math.min(hi, n));
}
const round1 = (x) => Math.round(x * 10) / 10;
const round2 = (x) => Math.round(x * 100) / 100;

// stack pull at the basement floor in Pa, before rounding
function stackPull(outdoorC) {
  const k = (SPEC.airPressurePa * SPEC.gravity) / SPEC.gasConstant; // 3,462.8 Pa K/m
  return k * SPEC.neutralHeightM * (1 / (outdoorC + 273.15) - 1 / (SPEC.indoorC + 273.15));
}
const STACK_MAX_PA = round1(stackPull(SPEC.outdoorMinC)); // 12.3 Pa at -40 C

/**
 * @param {{ suctionPa?: number, outdoorC?: number, ageYears?: number, sealed?: number }} [params]
 * @param {string} [variant]
 */
export function simModel(params = {}, variant = BASE_VARIANT) {
  const name = variant in VARIANTS ? variant : BASE_VARIANT;
  const preset = VARIANTS[name];
  // sliders: suction in steps of 0.5 Pa, outdoor temperature in whole degrees
  const suctionPa = Math.round(clamp(params.suctionPa ?? preset.suctionPa, SPEC.suctionMinPa, SPEC.suctionMaxPa) * 2) / 2;
  const outdoorC = Math.round(clamp(params.outdoorC ?? preset.outdoorC, SPEC.outdoorMinC, SPEC.outdoorMaxC));

  // fan age in whole years; the seal switch is 1 (cracks and sump lid kept sealed) or 0
  const ageYears = Math.round(clamp(params.ageYears ?? preset.ageYears, 0, SPEC.ageMaxYears));
  const sealedIn = Number(params.sealed ?? preset.sealed);
  const sealed = Number.isFinite(sealedIn) && sealedIn < 0.5 ? 0 : 1;

  // wear: condition falls in a straight line to 0 at the end of the fan's life
  const conditionPct = Math.max(0, Math.round(100 * (1 - ageYears / SPEC.fanLifeYears)));
  const yearsLeft = Math.max(0, SPEC.fanLifeYears - ageYears);
  const wornOut = conditionPct === 0;
  const wearStage = conditionPct > 75 ? 0 : conditionPct > 50 ? 1 : conditionPct > 25 ? 2 : conditionPct > 0 ? 3 : 4;

  const fanOn = suctionPa > 0 && !wornOut;
  const wearShare = fanOn ? SPEC.wearFloor + ((1 - SPEC.wearFloor) * conditionPct) / 100 : 0;
  const sealShare = sealed ? 1 : 1 - SPEC.unsealedLoss;
  const fanPa = round1(suctionPa * wearShare); // what the worn fan would hold under a sealed floor
  const heldPa = round1(suctionPa * wearShare * sealShare); // what it holds under this floor

  const stackPa = round1(stackPull(outdoorC)); // how far the basement air at the floor is below outdoor pressure
  const gaugePa = Math.round((suctionPa * wearShare) / SPEC.gaugeShare); // suction in the pipe at the gauge
  const gaugeMm = Math.round(gaugePa / SPEC.waterPaPerMm); // difference between the two liquid levels, as water (against outdoor pressure; see the note above)

  // Compare the two pulls as shown (both to 0.1 Pa).
  const entering = stackPa > heldPa; // the house pulls harder than the fan: soil gas comes into the room
  const marginPa = round1(heldPa - stackPa); // positive: the fan is winning by this much; negative: the house is
  const netPa = entering ? round1(stackPa - heldPa) : 0; // pull that moves soil gas into the room

  const entryM3h = round2(SPEC.leakM3hPerPa * netPa);
  const addPerM3h = SPEC.soilGasBq / SPEC.ventM3h; // 200 Bq/m3 for each m3/h of soil gas
  const radonBq = Math.round(SPEC.backgroundBq + addPerM3h * entryM3h);

  return {
    variant: name,
    suctionPa,
    outdoorC,
    indoorC: SPEC.indoorC,
    ageYears,
    sealed,
    conditionPct,
    yearsLeft,
    wornOut,
    wearStage,
    fanPa,
    heldPa,
    fanOn,
    stackPa,
    gaugePa,
    gaugeMm,
    marginPa,
    netPa,
    entering,
    entryM3h,
    radonBq,
    guidelineBq: SPEC.guidelineBq,
    // 0..1 values for the animation
    fanNorm: Number(((suctionPa * wearShare) / SPEC.suctionMaxPa).toFixed(3)),
    wearNorm: Number((1 - conditionPct / 100).toFixed(3)),
    iceNorm: fanOn ? Number(clamp((SPEC.iceStartC - outdoorC) / 20, 0, 1).toFixed(3)) : 0,
    hazeNorm: Number(clamp((radonBq - SPEC.backgroundBq) / (SPEC.hazeFullBq - SPEC.backgroundBq), 0, 1).toFixed(3)),
    stackNorm: Number(clamp(stackPa / STACK_MAX_PA, 0, 1).toFixed(3)),
    entryNorm: Number(clamp(netPa / STACK_MAX_PA, 0, 1).toFixed(3)),
    status: wornOut && suctionPa > 0 ? "Fan worn out and stopped, soil gas coming in" : !fanOn ? "Fan off, soil gas coming in" : entering ? "House pulls harder, soil gas coming in" : "Soil gas goes to the pipe",
  };
}
