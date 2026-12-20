// Single source of truth for the "water-heater-tank" lesson: a steady-state energy balance for a gas storage
// (tank) water heater. Imported by model.test.mjs and embedded verbatim into the standalone HTML by build.mjs.
//
// Illustrative sizing (one common house-sized heater, not any maker's product):
//   190 L tank (50 US gallons), gas input 11.7 kW (40,000 BTU/h), 76 % of that heat reaches the water,
//   cold water arrives at 5 C (an assumed Calgary winter mains temperature), the room is at 20 C.
//
// The arithmetic, at the 60 C setting:
//   heat into the water     11.7 kW x 0.76                     = 8.892 kW
//   temperature rise        60 C - 5 C                         = 55 K
//   recovery                8.892 / (4.186 x 55)               = 0.03862 kg/s = 2.317 L/min = 139 L/h
//   usable stored water     190 L x 0.70                       = 133 L
//   one shower, 6 L/min     133 / (6 - 2.317)                  = 36.1 minutes
//   slow draw, 2.5 L/min   133 / (2.5 - 2.317)                = 728.1 minutes (anything past 960 reads over 16 hours)
//   one shower's tank draw  9.5 L/min x (40 - 5) / (60 - 5)    = 6.0 L/min
//   exhaust leaving tank    20 C + 0.14 x 37,300 / (18.224 x 1.1) = 20 + 260.5 = 280 C

export const VARIANTS = {
  shower: { label: "Shower running", drawLpm: 6, setTempC: 60 },
  idle: { label: "Standby", drawLpm: 0, setTempC: 60 },
};

export const BASE_VARIANT = "shower";

export const SPEC = {
  tankL: 190, // 50 US gallons
  usableShare: 0.7, // share of the tank that can be drawn before the outlet cools noticeably
  inputKW: 11.7, // 40,000 BTU/h of gas, higher heating value
  recoveryEff: 0.76, // share of the gas's heat that ends up in the water while the burner is lit
  coldInC: 5, // assumed winter mains temperature
  roomTempC: 20,
  waterCp: 4.186, // kJ/(kg K)
  waterKgPerL: 1, // taken as 1; water is 0.98 to 1.00 kg/L over this range
  // one shower, used only to show how much of a shower comes from the tank
  showerLpm: 9.5, // flow at the shower head (2.5 US gallons a minute)
  showerTempC: 40,
  // exhaust side, used only to check that the efficiency and a hot metal vent agree with each other
  gasMJperM3: 37.3, // higher heating value of natural gas
  latentShare: 0.1, // heat carried off as uncondensed water vapour: (37.3 - 33.6) / 37.3
  flueGasKgPerM3Gas: 18.224, // 0.68 kg methane per m3 x (1 + 17.2 kg air per kg x 1.5), that is 50 % excess air
  flueGasCp: 1.1, // kJ/(kg K)
  // Longest time the model reports: 960 minutes is 16 hours. A draw only just above the recovery rate would
  // take days to empty the tank, far longer than a steady draw lasts, so the readout says over 16 hours.
  minutesCap: 960,
  challengeMinutes: 15,
};

function clamp(v, lo, hi) {
  const n = Number(v);
  if (!Number.isFinite(n)) return lo;
  return Math.max(lo, Math.min(hi, n));
}
const round1 = (x) => Math.round(x * 10) / 10;
const round2 = (x) => Math.round(x * 100) / 100;

/**
 * @param {{ drawLpm?: number, setTempC?: number }} [params]
 * @param {string} [variant]
 */
export function simModel(params = {}, variant = BASE_VARIANT) {
  const name = variant in VARIANTS ? variant : BASE_VARIANT;
  const spec = VARIANTS[name];
  const drawLpm = Math.round(clamp(params.drawLpm ?? spec.drawLpm, 0, 20) * 2) / 2; // 0.5 L/min steps
  const setTempC = Math.round(clamp(params.setTempC ?? spec.setTempC, 49, 60));

  // Heat the burner puts into the water while it is lit.
  const heatKW = SPEC.inputKW * SPEC.recoveryEff;
  // Recovery: the flow of cold water that heat can bring up to the setting. Q = m x cp x dT
  const riseC = setTempC - SPEC.coldInC;
  const recoveryKgS = heatKW / (SPEC.waterCp * riseC);
  const recoveryLpm = (recoveryKgS / SPEC.waterKgPerL) * 60;

  // Stored hot water that can be used, and how fast the draw outruns the burner.
  const usableL = SPEC.tankL * SPEC.usableShare;
  const netLpm = drawLpm - recoveryLpm;
  const keepsUp = netLpm <= 0;
  // usable litres / (draw - recovery), to one decimal. Past the cap the number is held at the cap and flagged,
  // so the readout can print a bound and never a clipped number.
  const minutesRaw = keepsUp ? SPEC.minutesCap : round1(usableL / netLpm);
  const minutesCapped = !keepsUp && minutesRaw > SPEC.minutesCap;
  const minutesLeft = Math.min(SPEC.minutesCap, minutesRaw);
  // What the Hot water lasts readout prints.
  const lastsText =
    drawLpm === 0 ? "no draw"
    : keepsUp ? "no limit"
    : minutesCapped ? `over ${SPEC.minutesCap / 60} hours`
    : `${minutesLeft.toFixed(1)} min`;

  // Steady state: any lasting draw cools the bottom of the tank and brings the burner on.
  const burnerOn = drawLpm > 0;

  // Tank draw of one shower mixed to 40 C at the tap: hot share = (40 - cold) / (setting - cold).
  const showerDrawLpm = round1((SPEC.showerLpm * (SPEC.showerTempC - SPEC.coldInC)) / riseC);

  // Exhaust temperature leaving the tank, from the heat that is neither in the water nor in water vapour.
  const sensibleShare = 1 - SPEC.recoveryEff - SPEC.latentShare;
  const flueRiseC = (sensibleShare * SPEC.gasMJperM3 * 1000) / (SPEC.flueGasKgPerM3Gas * SPEC.flueGasCp);

  return {
    variant: name,
    drawLpm,
    setTempC,
    coldInC: SPEC.coldInC,
    riseC,
    inputKW: SPEC.inputKW,
    efficiencyPct: Math.round(SPEC.recoveryEff * 100),
    heatKW: burnerOn ? round1(heatKW) : 0,
    recoveryLpm: round2(recoveryLpm),
    recoveryLph: Math.round(recoveryLpm * 60),
    usableL: Math.round(usableL),
    keepsUp,
    minutesLeft,
    minutesCapped,
    lastsText,
    runsShort: minutesLeft < SPEC.challengeMinutes,
    burnerOn,
    showerDrawLpm,
    flueTempC: burnerOn ? Math.round(SPEC.roomTempC + flueRiseC) : SPEC.roomTempC,
    // 0..1 values for the drawing
    flameNorm: burnerOn ? 1 : 0,
    drawNorm: round2(drawLpm / 20),
    // Height of the cool layer in the drawing, as a share of the tank. A picture of the balance, not a timer:
    // a thin layer when the burner keeps up, taller the faster the draw outruns the burner.
    coolLayerNorm: round2(0.1 + 0.6 * Math.min(1, Math.max(0, netLpm) / 15)),
    hotNorm: round2((setTempC - 49) / 11),
    status: !burnerOn ? "Standby" : keepsUp ? "Burner keeps up" : "Tank running down",
  };
}
