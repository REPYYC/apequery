// Cooling view: one furnace and coil serving two zones, each with its own thermostat and duct damper.
import { AT, X0, X1, Z0, Z1, Y1, Y2, Y3, YT, YU, roofY, KIND, REGS_MAIN, REGS_UP, cabinet, outdoorUnit, condensate } from "./common.js";
import { COOLING } from "./air.js";

const STAT1 = AT.stat, STAT2 = [-0.62, Y2 + 1.45, 1.6], BOARD = [-4.9, -0.5, -1.4], D1 = [-3.08, YT, -2.4], D2 = [-2.9, 0.0, -1.75];
// the main-floor branch runs, used once as outlines (damper shut) and once as flowing ducts
const MAIN_RUNS = [[[-2.9, YT, -2.2], [-2.9, YT, 3.55], [-2.9, Y1, 3.55]], [[3.3, YT, -2.2], [3.3, YT, 3.55], [3.3, Y1, 3.55]], [[2.2, YT, -2.6], [2.2, YT, -3.1], [2.2, Y1, -3.1]], [[-1.9, YT, -2.6], [-1.9, YT, -3.55], [-1.9, Y1, -3.55]]];

COOLING.variants.push({
  id: "zoned", name: "Zoned ducts · a cooler upstairs",
  blurb: "In a two-storey house the upstairs is often several degrees warmer than the main floor in summer. Zoning splits the ducts in two, gives each floor its own thermostat, and uses motorised dampers to send the cooled air to the floor that needs it.",
  facts: [["Uses", "The air conditioner the house already has, plus a little power for the dampers and controls"], ["Efficiency", "The equipment rating does not change. Less cooling is wasted on the floor that is already cool"], ["Shares", "One furnace, coil and blower between two zones"], ["Also heats", "Yes. The same dampers work in winter"], ["Typical life", "Damper motors about 10 to 15 years"]],
  steps: [
    { t: "Why the upstairs runs hot", d: "The sun heats the roof and the attic above the bedrooms. Warm air in the house rises up the stairs, and cooled air is heavy and sinks back down. With one thermostat on the main floor, the air conditioner shuts off as soon as that floor is comfortable, while the bedrooms are still warm.", at: [0, Y2 + 1.2, 0], dist: 18, az: 0.62, el: 0.34 },
    { t: "One furnace, two thermostats", d: "Zoning adds a second thermostat upstairs. Both are wired to a small control panel beside the furnace. The panel listens to each floor and decides when the equipment runs and where the air goes.", at: [-1.6, 1.6, 0], dist: 15, az: 0.2, el: 0.3 },
    { t: "Dampers send the air where it is needed", d: "Each zone has a damper in its duct, which is a blade turned by a small motor. Here the upstairs is calling for cooling and the main floor is satisfied. The upstairs damper is open, the main-floor damper is shut, and all the cooled air goes up.", at: [-2.2, 0.4, -1.6], dist: 9, az: 0.35, el: 0.35 },
    { t: "Half the ducts, the same blower", d: "With one damper shut, the blower is pushing its air through about half the ductwork. Too much air through too little duct is noisy, and too little air over the cold coil can freeze it. A modern system slows its blower and compressor to suit. Older ones open a bypass duct instead, which works but wastes cooling.", at: [-3.4, -0.9, -2.0], dist: 6.5, az: 0.45, el: 0.25 },
    { t: "Air has to get back down, too", d: "Air pushed into the bedrooms has to return to the furnace. An upstairs return grille takes the warmest air in the house, at the top of the stairs, and sends it down to be cooled. A zone with supply registers and no good return path will never cool properly.", at: [-0.8, Y2 + 0.4, 0.8], dist: 13, az: 0.3, el: 0.35 },
    { t: "What zoning cannot fix", d: "In winter the same dampers swing the other way and send more heat to the main floor. Hand dampers on each branch balance the rooms within a zone. Zoning moves the air you have. It cannot make up for an air conditioner that is too small, ducts that are too narrow, or an attic that needs insulation, so have the airflow measured first.", at: [0, 1.6, 0], dist: 22, az: 0.62, el: 0.36 }
  ],
  watch: ["One floor always too hot or too cold (a damper motor that has stuck)", "Registers that whistle when only one zone is running", "Ice on the indoor coil or the copper lines", "A thermostat in direct sun or right above a supply register"],
  build(b) {
    cabinet(b, { type: "gas", coil: true, st: { fire: false, air: 2 } });
    outdoorUnit(b, { st: 0, lines: 0, liquid: 0, mode: "cool" });
    condensate(b, 0);
    // summer heat: a hot roof, a warm upper ceiling and a cooler main floor
    b.heat([X0, Y3 - 0.04, Z0], [X1, Y3 - 0.04, Z0], [X1, Y3 - 0.04, Z1], [X0, Y3 - 0.04, Z1], 0.92, { gain: 0.3 });
    b.emit("sun", { at: [0, roofY(2) + 3.2, 3.2], dir: [0, -1, -0.35], len: 2.9, spread: 0.1, n: 36, st: 0, speed: 0.35, size: 1.1, area: [9, 0, 1.5] });
    b.emit("heat", { at: [0, Y1 + 1.2, 0.6], dir: [0, 1, 0.25], len: 3.6, spread: 0.3, n: 22, st: 0, speed: 0.18, size: 1.3, area: [1.2, 0, 1.2] });
    // two thermostats and the zone panel
    b.glow(STAT1, [0.03, 0.2, 0.26], KIND.ctrl.c); b.glow(STAT2, [0.03, 0.2, 0.26], KIND.ctrl.c);
    b.box(BOARD, [0.08, 0.42, 0.5], 0x1f2933); [0, 1, 2].forEach((i) => b.glow([-4.85, -0.38 - i * 0.1, -1.4], [0.012, 0.04, 0.3], i === 1 ? 0x7df9c0 : KIND.ctrl.c));
    b.wire("ctrl", [STAT1, [-0.62, 0.42, 1.6], [-0.62, 0.42, -1.0], [-4.84, 0.42, -1.0], [-4.84, -0.3, -1.3]], { st: 1 });
    b.wire("ctrl", [STAT2, [-0.72, Y2 + 1.45, 1.6], [-0.72, 0.48, 1.6], [-0.72, 0.48, -1.1], [-4.8, 0.48, -1.1], [-4.8, -0.3, -1.5]], { st: 1 });
    b.wire("ctrl", [[-4.84, -0.7, -1.4], [-4.84, -1.0, -1.4], [-4.84, -1.0, -2.0], [-3.81, -1.0, -2.02]], { st: 1 });
    // zone dampers: a motor box on the duct and a blade that shows open (green) or shut (red)
    b.box([D1[0], D1[1] + 0.22, D1[2]], [0.12, 0.16, 0.2], 0x1f2933); b.glow(D1, [0.03, 0.26, 0.5], 0xff5a4a);
    b.box([D2[0], D2[1] - 0.2, D2[2]], [0.12, 0.16, 0.2], 0x1f2933); b.glow(D2, [0.3, 0.02, 0.3], 0x5fe07a);
    b.wire("ctrl", [[-4.84, -0.7, -1.5], [-4.84, 0.36, -1.5], [-3.08, 0.36, -1.5], [-3.08, 0.4, -2.3]], { st: 2 });
    b.wire("ctrl", [[-4.84, -0.7, -1.3], [-4.84, -0.2, -1.3], [-2.9, -0.2, -1.3], [-2.9, -0.2, -1.7]], { st: 2 });
    // zone 2, the upper floor: its own trunk from the plenum, the riser and the branches, running cool
    const o = { st: 2, speed: 0.9 }, br = { r: 0.085, st: 2, speed: 0.9 };
    b.duct("cool", [[-3.5, 0.0, -2.07], [-3.5, 0.0, -1.75], [0.5, 0.0, -1.75], [0.5, 0.0, -0.2], [0.5, YU, -0.2]], { w: 0.36, h: 0.18, ...o });
    b.duct("cool", [[0.5, YU, -0.2], [-3.2, YU, -0.2]], { w: 0.34, h: 0.16, ...o }); b.duct("cool", [[0.5, YU, -0.2], [3.4, YU, -0.2]], { w: 0.34, h: 0.16, ...o });
    b.pipe("cool", [[-3.2, YU, -0.2], [-3.2, YU, 3.55], [-3.2, Y2, 3.55]], br); b.pipe("cool", [[3.0, YU, -0.2], [3.0, YU, 3.55], [3.0, Y2, 3.55]], br);
    b.pipe("cool", [[-3.2, YU, -0.2], [-3.2, YU, -3.55], [-3.2, Y2, -3.55]], br); b.pipe("cool", [[3.4, YU, -0.2], [3.4, YU, -2.2], [3.4, Y2, -2.2]], br);
    REGS_UP.forEach(([x, y, z]) => { b.glow([x, y + 0.02, z], [0.42, 0.03, 0.16], KIND.cool.c); b.emit("cool", { at: [x, y + 0.05, z], dir: [0, 1, 0], len: 1.5, spread: 0.22, n: 10, st: 2, speed: 0.32, size: 1.1 }); });
    // zone 1, the main floor: drawn as empty outlines while its damper is shut
    b.box([0.4, YT, -2.4], [7.24, 0.24, 0.5], 0x59636e, { wire: true, edge: 0x6b7480 });
    MAIN_RUNS.forEach((run) => b.line(run, 0x6b7480));
    REGS_MAIN.forEach(([x, y, z]) => b.glow([x, y + 0.02, z], [0.42, 0.03, 0.16], 0x4a525d));
    // the blower slows to suit; a sensor in the plenum watches the air temperature
    b.wire("ctrl", [[-4.84, -0.7, -1.4], [-4.84, -1.9, -1.4], [-3.9, -1.9, -2.0], [-3.6, -1.95, -2.05]], { st: 3 });
    b.glow([-3.5, 0.2, -2.06], [0.08, 0.08, 0.012], 0xffe08a); b.wire("ctrl", [[-3.5, 0.2, -2.05], [-3.5, 0.2, -1.9], [-4.76, 0.2, -1.9], [-4.76, -0.3, -1.45]], { st: 3 });
    // returns from both floors, down the stair wall and back to the filter
    const ro = { w: 0.5, h: 0.24, st: 4, speed: 0.8 };
    b.duct("ret", [[-0.6, Y2 + 0.5, 1.2], [-0.6, YT, 1.2]], { w: 0.4, h: 0.14, st: 4, speed: 0.8 });
    b.duct("ret", [[-0.6, YT, 1.2], [-0.6, YT, -1.3], [-2.6, YT, -1.3], [-2.6, -1.95, -1.3], [-2.6, -1.95, -2.4], [-3.17, -1.95, -2.4]], ro);
    b.glow([-0.6, Y1 + 0.5, 1.2], [0.04, 0.4, 0.7], 0x4a525d); b.glow([-0.6, Y2 + 0.5, 1.2], [0.04, 0.4, 0.7], KIND.ret.c);
    b.emit("ret", { at: [-2.2, Y2 + 0.9, 1.2], dir: [1, -0.25, 0], len: 1.5, spread: 0.25, n: 14, st: 4, speed: 0.4, size: 1.0 });
    b.glow([-3.14, -1.95, -2.4], [0.05, 0.5, 0.62], 0xe9f2d0);
    // winter: the main-floor zone takes the heat, and each branch has a hand damper for balancing
    b.duct("supply", [[-3.22, YT, -2.4], [4.0, YT, -2.4]], { w: 0.5, h: 0.24, st: 5, speed: 0.9 });
    MAIN_RUNS.forEach((run) => { b.pipe("supply", run, { r: 0.085, st: 5, speed: 0.9 }); b.box([run[0][0], YT + 0.12, run[0][2] + Math.sign(run[1][2] - run[0][2]) * 0.3], [0.04, 0.1, 0.04], 0xd9dcd6); });
    REGS_MAIN.forEach(([x, y, z]) => b.emit("supply", { at: [x, y + 0.05, z], dir: [0, 1, 0], len: 1.3, spread: 0.22, n: 8, st: 5, speed: 0.32, size: 1.1 }));

    b.label("Sun on the roof", [2, roofY(2) + 0.4, 2], 0); b.label("Warm air rises up the stairs", [0, Y2 - 0.2, 1.0], 0); b.label("Warmest rooms", [3, Y2 + 0.9, 2.5], 0); b.label("The only thermostat", STAT1, 0);
    b.label("Main-floor thermostat", STAT1, 1); b.label("Upstairs thermostat", STAT2, 1); b.label("Zone control panel", BOARD, 1);
    b.label("Upstairs damper, open", [D2[0], D2[1] - 0.25, D2[2]], 2); b.label("Main-floor damper, shut", [D1[0], D1[1] + 0.3, D1[2]], 2); b.label("Cooled air to the upper floor", [0.5, 1.8, -0.2], 2); b.label("No air in the main-floor ducts", [1.5, YT, -2.4], 2);
    b.label("Blower slows down", [-3.5, -1.95, -2.05], 3); b.label("Air temperature sensor", [-3.5, 0.2, -2.05], 3); b.label("Cold coil", [-3.5, -0.47, -2.02], 3);
    b.label("Upstairs return grille", [-0.6, Y2 + 0.5, 1.2], 4); b.label("Return duct", [-0.6, 1.8, 1.2], 4); b.label("Filter", AT.filter, 4);
    b.label("In winter, heat to the main floor", [1.5, YT, -2.4], 5); b.label("Hand damper on each branch", [-2.9, YT + 0.2, -1.9], 5);
    b.label("Zone dampers", [-3.0, 0.15, -2.0], 0, { key: true }); b.label("Upstairs thermostat", STAT2, 0, { key: true }); b.label("Main-floor thermostat", STAT1, 0, { key: true }); b.label("Outdoor unit", [-5.95, 1.1, -2.6], 0, { key: true });
  }
});
