// Single source of truth for the "generator" lesson: a steady-state load, fuel and motor-start balance for a
// home standby generator on natural gas with an automatic transfer switch. Imported by model.test.mjs and
// embedded verbatim into the standalone HTML by build.mjs.
//
// Illustrative sizing (one detached house in a cold Canadian climate, not any maker's product):
//
//   Rating. The Generator size control is the steady output the unit can carry, 8 to 26 kW in steps of 2.
//     About 20 kW on natural gas is a common size for a whole house.
//
//   House load. The House load control is everything running in the house except one big motor:
//     lights, the fridge, the furnace fan, cooking, a well or sump pump that is already running, and so on.
//
//   The big motor. A motor takes several times its running power for a moment while it starts.
//     Whole house: the central air conditioner compressor runs at 3.5 kW and takes 3 x 3.5 = 10.5 kW to start.
//     Essential circuits: the air conditioner is not on the small panel. Its biggest motor is the sump pump,
//     0.8 kW running and 3 x 0.8 = 2.4 kW to start. (Both illustrative.)
//
//   Surge capacity. For the second or two a motor takes to start, the generator can give about 1.5 times its
//     rating before its voltage sags too far (illustrative).
//       20 kW unit: 1.5 x 20 = 30 kW of surge.
//     The start works when house load + motor start <= surge. The starting headroom is the difference:
//       headroom = 1.5 x size - (house load + motor start)
//       whole house, 6 kW load, 20 kW unit: 30 - (6 + 10.5) = 13.5 kW to spare
//     When the start does not fit, the voltage sags, the motor stalls and its own protection stops it,
//     so only the house load runs.
//
//   Running load. house load + the motor's running power (when it started).
//     Over the rating, the generator's main breaker trips and the house gets nothing until it is reset.
//       whole house, 6 kW load: 6 + 3.5 = 9.5 kW on a 20 kW unit = 47.5 %, shown as 48 %
//
//   Fuel. A straight line, illustrative: the engine burns 0.6 kW of gas for each kW of rating just to turn
//     at speed with no load, plus 3.4 kW of gas for each kW it delivers.
//       fuel kW = 0.6 x size + 3.4 x output
//       20 kW unit: 12 kW idling; 12 + 3.4 x 20 = 80 kW at full load, so 20 / 80 = 25 % efficient at full load.
//     Natural gas holds 37.3 MJ in each cubic metre (higher heating value), about 10.4 kWh.
//       gas m3/h = fuel kW x 3.6 / 37.3
//       20 kW unit idling: 12 x 3.6 / 37.3 = 1.16 m3/h; at 20 kW: 80 x 3.6 / 37.3 = 7.72 m3/h
//       whole house, 6 kW load, 20 kW unit: 12 + 3.4 x 9.5 = 44.3 kW; 44.3 x 3.6 / 37.3 = 4.28 m3/h
//
//   Grid back. With the grid back (gridUp = 1, set only by the grid-returns step) the transfer switch is on the
//     utility side and the generator runs with no load to cool down, so it burns its idling gas.
//
//   The outage in order (phase, set only by the steps; the sliders do not change it):
//     phase 0: the grid has just gone down. The engine is off, the transfer switch is still on the utility
//              contacts, and nothing feeds the house. No gas burns: 0 m3/h.
//     phase 1: the engine has started and runs at speed with no load. The switch has not moved yet, so the
//              house is still dark. It burns its idling gas:
//                20 kW unit: 0.6 x 20 = 12 kW; 12 x 3.6 / 37.3 = 1.16 m3/h
//                10 kW unit: 0.6 x 10 = 6 kW; 6 x 3.6 / 37.3 = 0.58 m3/h
//     phase 2: the switch has moved and the generator carries the house (the default, and every slider state).
//
//   Season (winter, set only by the problems step). In winter the air conditioner does not run, so in the whole
//     house setup there is no big motor to start: only the house load runs.
//       whole house, 6 kW load, 20 kW unit: 6 / 20 = 30 %; 12 + 3.4 x 6 = 32.4 kW; 32.4 x 3.6 / 37.3 = 3.13 m3/h
//     The essentials panel has no air conditioner, so winter changes nothing there: the sump pump still runs.
//
//   The challenge. With a 6 kW house load on the whole-house setup, the smallest size that carries the running
//     load and still starts the air conditioner:
//       running: 6 + 3.5 = 9.5 kW, so the size must be 10 kW or more
//       start:   6 + 10.5 = 16.5 kW, so 1.5 x size >= 16.5, size >= 11 kW, so 12 kW on the slider
//       10 kW: surge 15 kW, 1.5 kW short. 12 kW: surge 18 kW, 1.5 kW to spare.

export const VARIANTS = {
  whole: { label: "Whole house", loadKW: 6, genKW: 20 },
  essential: { label: "Essential circuits", loadKW: 2, genKW: 10 },
};

export const BASE_VARIANT = "whole";

export const SPEC = {
  surgeFactor: 1.5, // short-term surge capacity, times the rating
  idleKWperKW: 0.6, // gas burned with no load, for each kW of rating
  fuelKWperKW: 3.4, // extra gas for each kW delivered
  gasMJperM3: 37.3, // higher heating value of natural gas
  motor: {
    whole: { name: "AC", runKW: 3.5, startFactor: 3, onGenerator: "ac" },
    essential: { name: "Sump pump", runKW: 0.8, startFactor: 3, onGenerator: "pump" },
  },
  loadMinKW: 0,
  loadMaxKW: 16,
  loadStepKW: 0.5,
  genMinKW: 8,
  genMaxKW: 26,
  genStepKW: 2,
};

function clamp(v, lo, hi) {
  const n = Number(v);
  if (!Number.isFinite(n)) return lo;
  return Math.max(lo, Math.min(hi, n));
}
const round1 = (x) => Math.round(x * 10) / 10 + 0; // + 0 turns -0 into 0
const round2 = (x) => Math.round(x * 100) / 100 + 0;
const snap = (v, lo, hi, step) => Number((lo + Math.round((clamp(v, lo, hi) - lo) / step) * step).toFixed(3));

// does this size carry the running load and start the big motor?
function fits(loadKW, genKW, motor) {
  const carries = loadKW + motor.runKW <= genKW;
  const starts = loadKW + motor.runKW * motor.startFactor <= SPEC.surgeFactor * genKW;
  return carries && starts;
}

/**
 * @param {{ loadKW?: number, genKW?: number, gridUp?: number, phase?: number, winter?: number }} [params]
 * @param {string} [variant]
 */
export function simModel(params = {}, variant = BASE_VARIANT) {
  const name = variant in VARIANTS ? variant : BASE_VARIANT;
  const preset = VARIANTS[name];
  const motor = SPEC.motor[name];
  // sliders: house load in steps of 0.5 kW, generator size in steps of 2 kW
  const loadKW = snap(params.loadKW ?? preset.loadKW, SPEC.loadMinKW, SPEC.loadMaxKW, SPEC.loadStepKW);
  const genKW = snap(params.genKW ?? preset.genKW, SPEC.genMinKW, SPEC.genMaxKW, SPEC.genStepKW);
  const gridUp = Number(params.gridUp) === 1 ? 1 : 0;
  // the outage in order: 0 engine off, 1 engine running with no load, 2 generator carrying the house (default)
  const phaseIn = Number(params.phase);
  const phase = gridUp === 1 ? 2 : phaseIn === 0 || phaseIn === 1 ? phaseIn : 2;
  const winter = Number(params.winter) === 1 ? 1 : 0;
  // in winter the air conditioner does not run; the sump pump on the essentials panel still does
  const motorOn = !(winter === 1 && motor.onGenerator === "ac");
  const engineOn = gridUp === 1 || phase >= 1;
  const carrying = gridUp === 0 && phase === 2;

  const motorRunKW = motorOn ? motor.runKW : 0;
  const motorStartKW = round1(motorRunKW * motor.startFactor);
  const surgeKW = round1(SPEC.surgeFactor * genKW);
  const startKW = round1(loadKW + motorStartKW); // what the start asks for
  const starts = startKW <= surgeKW;
  const headroomKW = round1(surgeKW - startKW);
  const demandKW = round1(loadKW + motorRunKW); // running load with the motor going
  const carries = demandKW <= genKW;

  // during the outage, once the switch has moved: the motor runs only if its start fit, and over the rating
  // the breaker trips
  const runningKW = round1(loadKW + (starts ? motorRunKW : 0));
  const tripped = carrying && runningKW > genKW;
  const stalled = carrying && !starts;
  const outputKW = !carrying || tripped ? 0 : runningKW;
  const loadPct = Math.round((outputKW / genKW) * 100);
  const wouldPct = Math.round((runningKW / genKW) * 100); // what the load would be, shown as over 100 % when tripped

  // with the engine off nothing burns; running, it burns its idling gas plus the gas for what it delivers
  const fuelRaw = engineOn ? SPEC.idleKWperKW * genKW + SPEC.fuelKWperKW * outputKW : 0;
  const fuelKW = round1(fuelRaw);
  const gasM3h = round2((fuelRaw * 3.6) / SPEC.gasMJperM3);

  // the challenge: the smallest generator size that carries the running load and starts the big motor
  const sized = { runKW: motorRunKW, startFactor: motor.startFactor };
  const fitsHere = fits(loadKW, genKW, sized);
  const smaller = genKW - SPEC.genStepKW;
  const fitsSmaller = smaller >= SPEC.genMinKW && fits(loadKW, smaller, sized);
  const smallestFit = fitsHere && !fitsSmaller;

  const feeding = carrying && !tripped;
  const status = gridUp === 1 ? "Grid back, generator cooling down with no load"
    : phase === 0 ? "Grid down, engine off, switch still on the utility side"
      : phase === 1 ? "Engine running with no load, switch still on the utility side"
        : tripped ? "Over the rating, breaker trips"
          : stalled ? "Motor start fails, voltage sags"
            : "Generator carrying the house";

  return {
    variant: name,
    loadKW,
    genKW,
    gridUp,
    phase,
    winter,
    engineOn,
    motorOn,
    motorName: motor.name,
    acOnGenerator: motor.onGenerator === "ac",
    motorRunKW,
    motorStartKW,
    surgeKW,
    startKW,
    starts,
    headroomKW,
    demandKW,
    carries,
    runningKW,
    outputKW,
    tripped,
    stalled,
    loadPct,
    wouldPct,
    fuelKW,
    gasM3h,
    fits: fitsHere,
    smallestFit,
    status,
    // 0..1 values for the animation
    engineNorm: engineOn ? 1 : 0, // off only in the moment the grid has just gone down
    loadNorm: Number(clamp(outputKW / SPEC.genMaxKW, 0, 1).toFixed(3)),
    gasNorm: Number(clamp(gasM3h / 9, 0, 1).toFixed(3)),
    atsNorm: carrying ? 1 : 0, // 0 contacts on the utility side, 1 on the generator side
    utilityNorm: gridUp === 1 ? 1 : 0,
    houseGasNorm: feeding || gridUp === 1 ? 1 : 0, // the house gas appliances can run only while the house has power
    genFeedNorm: feeding ? 1 : 0,
    motorNorm: feeding && starts && motorOn ? 1 : 0,
  };
}
