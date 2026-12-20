// Single source of truth for the "gas-fireplace" lesson: a steady-state heat split for a direct-vent gas
// fireplace. Imported by model.test.mjs and embedded verbatim into the standalone HTML by build.mjs.
//
// Illustrative sizing (one mid-sized living-room fireplace, not any maker's product):
//   largest gas input 8.8 kW (about 30,000 BTU/h), flame adjustable from 50 % to 100 % of that,
//   a glass front of 0.5 m2, and a small fan that moves room air around the outside of the firebox.
//
// Where the heat in the gas goes. The three shares always add up to 100 %:
//   1. off the glass front, mostly as radiant heat:   25 % of the gas input (assumed, fixed)
//   2. into room air that passes around the firebox:  35 % with the fan stopped, 45 % with the fan at full speed,
//                                                      and in a straight line in between (assumed)
//   3. up the vent:                                   whatever is left, 40 % down to 30 %
// So 60 % of the heat reaches the room with the fan stopped and 70 % with the fan at full speed.
//
// Cross-check that the vent share is believable. Burning 1 kW of natural gas (37.3 MJ/m3, 0.68 kg/m3, so
// 54.85 MJ/kg) uses 1 / 54,850 = 0.00001823 kg of gas a second. With 17.2 kg of air for each kg of gas and
// 150 % extra air (2.5 times the least needed), the exhaust is (17.2 x 2.5 + 1) = 44 kg for each kg of gas,
// or 0.000802 kg/s for each kW. About 10 % of the heat in the gas leaves as water vapour that never condenses.
// The rest of the vent share is warmth carried by the exhaust, at 1.1 kJ/(kg K):
//   fan at full speed: (0.30 - 0.10) / (0.000802 x 1.1) = 227 K hotter than the outdoor air coming in
//   fan stopped:       (0.40 - 0.10) / (0.000802 x 1.1) = 340 K hotter
// Both are in the range a metal direct vent runs at, so the shares and the exhaust temperature agree.
//
// Glass temperature. The outer face of the glass gives off its share by radiation and by warming the room
// air that touches it:
//   W/m2 = 0.9 x 5.67e-8 x (Tglass^4 - Troom^4) + 8 x (Tglass - Troom)        (temperatures in kelvin)
// The model finds the glass temperature that balances this. Check any answer by putting it back in.

export const VARIANTS = {
  fanOn: { label: "Fan on", flamePct: 70, fanPct: 100 },
  fanOff: { label: "Fan off", flamePct: 70, fanPct: 0 },
};

export const BASE_VARIANT = "fanOn";

export const SPEC = {
  maxInputKW: 8.8, // gas burned at the highest flame setting, about 30,000 BTU/h
  flameRange: [50, 100], // slider range, % of the largest gas input, in steps of 1
  fanRange: [0, 100], // slider range, % of full fan speed, in steps of 10
  glassShare: 0.25, // share of the gas's heat that leaves off the glass front
  convShareFanOff: 0.35, // share picked up by room air drifting around the firebox by itself
  convShareFanFull: 0.45, // share picked up by room air with the fan at full speed
  latentShare: 0.1, // share lost as water vapour in the exhaust (the gas is not a condensing appliance)
  glassAreaM2: 0.5, // about 0.9 m wide by 0.55 m high
  glassEmissivity: 0.9,
  sigma: 5.67e-8, // Stefan-Boltzmann constant, W/(m2 K4)
  glassConvWm2K: 8, // still room air against a hot upright surface
  roomTempC: 20,
  gasMJperM3: 37.3, // higher heating value of natural gas
  gasKgPerM3: 0.68,
  airKgPerKgGas: 17.2, // least air needed to burn the gas completely
  airFactor: 2.5, // air actually drawn through the firebox, as a multiple of the least needed
  flueCp: 1.1, // kJ/(kg K)
  targetKW: 4.31, // heat to the room at the Fan on preset: 8.8 x 0.70 x 0.70 = 4.312 kW. The challenge asks for this much.
};

function clamp(v, lo, hi) {
  const n = Number(v);
  if (!Number.isFinite(n)) return lo;
  return Math.max(lo, Math.min(hi, n));
}
const round2 = (x) => Math.round(x * 100) / 100;

// W/m2 leaving the outer face of the glass when it is at tC degrees Celsius
export function glassFluxWm2(tC) {
  const tg = tC + 273.15, tr = SPEC.roomTempC + 273.15;
  return SPEC.glassEmissivity * SPEC.sigma * (tg ** 4 - tr ** 4) + SPEC.glassConvWm2K * (tg - tr);
}

// glass temperature that gives off the asked-for W/m2; the flux only rises with temperature, so halving the range finds it
function glassTempC(wm2) {
  let lo = SPEC.roomTempC, hi = SPEC.roomTempC + 600;
  for (let i = 0; i < 60; i++) {
    const mid = (lo + hi) / 2;
    if (glassFluxWm2(mid) < wm2) lo = mid; else hi = mid;
  }
  return (lo + hi) / 2;
}

/**
 * @param {{ flamePct?: number, fanPct?: number }} [params]
 * @param {string} [variant]
 */
export function simModel(params = {}, variant = BASE_VARIANT) {
  const name = variant in VARIANTS ? variant : BASE_VARIANT;
  const spec = VARIANTS[name];
  // snap to the slider grid: flame in whole percent, fan in tens
  const flamePct = Math.round(clamp(params.flamePct ?? spec.flamePct, SPEC.flameRange[0], SPEC.flameRange[1]));
  const fanPct = Math.round(clamp(params.fanPct ?? spec.fanPct, SPEC.fanRange[0], SPEC.fanRange[1]) / 10) * 10;

  const inputKW = SPEC.maxInputKW * (flamePct / 100);
  // shares of the gas's heat, in whole percent: 25, then 35 to 45, then the rest
  const glassPct = Math.round(SPEC.glassShare * 100);
  const convPct = Math.round((SPEC.convShareFanOff + (SPEC.convShareFanFull - SPEC.convShareFanOff) * (fanPct / 100)) * 100);
  const roomPct = glassPct + convPct;
  const ventPct = 100 - roomPct;

  const glassKW = inputKW * (glassPct / 100);
  const convKW = inputKW * (convPct / 100);
  const roomKW = round2(glassKW + convKW);
  const ventKW = inputKW * (ventPct / 100);

  // glass: its share spread over its area, then the temperature that gives off that much
  const glassWm2 = (glassKW * 1000) / SPEC.glassAreaM2;
  const glassC = Math.round(glassTempC(glassWm2));

  // exhaust: the vent share less the water-vapour share, carried by the exhaust stream (see the cross-check above)
  const flueKgPerSPerKW = ((SPEC.airKgPerKgGas * SPEC.airFactor + 1) * SPEC.gasKgPerM3) / (SPEC.gasMJperM3 * 1000);
  const exhaustRiseC = Math.round((ventPct / 100 - SPEC.latentShare) / (flueKgPerSPerKW * SPEC.flueCp));

  const fanStopped = fanPct === 0;
  const heatMatched = fanStopped && roomKW >= SPEC.targetKW;

  return {
    variant: name,
    flamePct,
    fanPct,
    inputKW: round2(inputKW),
    gasM3h: round2((inputKW * 3.6) / SPEC.gasMJperM3),
    glassPct,
    convPct,
    roomPct,
    ventPct,
    glassKW: round2(glassKW),
    convKW: round2(convKW),
    roomKW,
    ventKW: round2(ventKW),
    glassC,
    exhaustRiseC,
    targetKW: SPEC.targetKW,
    fanStopped,
    heatMatched,
    status: fanStopped ? "Fan stopped" : "Fan running",
    // 0..1 values for the animation
    flameNorm: round2(flamePct / 100),
    fanNorm: round2(fanPct / 100),
    airNorm: round2(0.3 + 0.7 * (fanPct / 100)), // room air still drifts around the firebox with the fan stopped
  };
}
