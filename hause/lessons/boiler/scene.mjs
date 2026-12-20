import * as THREE from "three";
import { baseMount, createStudioStage, cutawayCylinder, finArray, flowRibbon, gasVolume, pipe } from "lesson-engine";
import { FLOW, glow, plate, rod, sceneHandle, solid } from "../_shared/scene-kit.mjs";

/**
 * Wall-hung condensing gas boiler, drawn from the front with its cover off, plus a short stretch of the
 * heating loop it feeds.
 *
 * VERIFIED_ARCHITECTURE (one common layout; makers differ in detail, see the Evidence limits):
 *   - Inside the case: an upright, round heat exchanger. The burner hangs down the middle from the top.
 *     A coil of tube wraps around it and the loop water runs inside that coil. The shell and the coil are
 *     drawn cut open on the camera side.
 *   - Fire side: a small fan on top of the heat exchanger mixes gas (from the gas valve) with outdoor air
 *     (from the intake pipe) and pushes the mix into the burner. The exhaust passes outward between the turns
 *     of the coil, sinks to the cool bottom, leaves through a flue at the left rear, rises through the case
 *     top and turns out through the wall. Water that condenses drips into the sump under the coil and drains
 *     through a trap and a tube to a floor drain.
 *   - Water side: return water enters the BOTTOM of the coil, where the exhaust is coolest, and leaves hot
 *     from the TOP (counterflow). Supply runs down the right side of the case and out the bottom. The return
 *     comes up through the case bottom, passes under the condensate sump, rises outside the shell on the
 *     right and goes in through the shell wall to the end of the bottom turn. It never touches the sump.
 *   - Exhaust path: from the flame it spreads outward through the gaps between the coil turns into the narrow
 *     space between the coil and the shell, sinks down that space below the bottom turn, and leaves through
 *     the flue outlet at the left rear.
 *   - Outside, in flow order: supply pipe with the relief valve close to the boiler, pressure gauge, tee to
 *     the expansion tank, circulator (it pumps away from the tank), then the radiator (in at the top, out at
 *     the bottom) or the in-floor tubing, then the return pipe back along the floor to the boiler.
 *   - Every pipe passes through the case bottom or top in a collar. Gas, exhaust and intake pass through the
 *     mounting board and the wall in collars. The relief valve pipe ends in an open end fitting, just above the floor.
 *   - The boiler hangs on a mounting board that is fixed to the wall. Just under the case the supply, the
 *     return and the condensate tube each have a union (a joint that unscrews). The two close-up steps show
 *     only the board, the boiler and the pipes down to those unions; the wall, the loop and the drain line
 *     are separate parts (wall, supply_run, return_run, drain_line) that the wide steps bring back. The close-ups
 *     show a faint short stub of each pipe below its union instead (pipe_stubs), so the pipes do not stop dead.
 *   - Canonical numbers used by the model: 12 kW to the rooms at both presets; radiators 80 C out and 60 C
 *     back at 8.6 L/min; in-floor 45 C out and 35 C back at 17.2 L/min; exhaust dew point about 55 C.
 *   - Colours follow the house model: supply water red-orange, return water amber, gas yellow, outdoor air
 *     mint, exhaust red fading to pale grey, condensate light blue. Two are set locally so they do not look
 *     alike here: the return amber is pushed a little toward yellow, and the hot exhaust toward rose, so it
 *     cannot be mistaken for the red supply water.
 *
 * Coordinates: 1 unit is about 0.3 m. Y is up, the floor is at Y -2.2. The wall is at the back (-Z) and the
 * camera looks from +Z. The boiler case runs X -2.45..-0.55, Y -0.2..2.3, Z -0.66..0.5 with its front open.
 * The mounting board runs X -2.75..-0.25, Y -0.95..2.98. The unions sit at Y -0.33.
 * The loop piping lies in the plane Z 0.1 and runs to the right (+X) to the radiator or floor slab.
 */

const CAMERA_PRESETS = {
  hero: { position: [3.2, 2.4, 10], target: [0.15, -0.36, 0], zoom: 0.8 },
  boiler: { position: [1.4, 3.0, 10], target: [-1.45, 0.7, 0], zoom: 1.1 },
  loop: { position: [3.8, 2.0, 10], target: [0.2, -0.35, 0], zoom: 0.8 },
  condense: { position: [1.8, 2.6, 10], target: [-1.45, 0.5, 0], zoom: 1.1 },
  tank: { position: [4.0, 1.8, 10], target: [0.15, -0.44, 0], zoom: 0.77 },
  tryit: { position: [3.2, 2.4, 10], target: [-0.05, -0.3, 0], zoom: 0.8 },
};

/* ------------------------------------------------------------------ small geometry helpers */

// Rounds each corner of a polyline, so a pipe drawn through the points gets neat elbows.
function route(pts, f = 0.13) {
  const out = [pts[0]];
  for (let i = 1; i < pts.length - 1; i++) {
    const p = new THREE.Vector3(...pts[i]);
    const a = new THREE.Vector3(...pts[i - 1]).sub(p), b = new THREE.Vector3(...pts[i + 1]).sub(p);
    const fa = Math.min(f, a.length() * 0.24), fb = Math.min(f, b.length() * 0.24);
    const pa = p.clone().addScaledVector(a.normalize(), fa), pb = p.clone().addScaledVector(b.normalize(), fb);
    const pa2 = p.clone().addScaledVector(a, fa * 2), pb2 = p.clone().addScaledVector(b, fb * 2);
    const mid = pa.clone().multiplyScalar(0.25).addScaledVector(p, 0.5).addScaledVector(pb, 0.25);
    out.push(pa2.toArray(), pa.toArray(), mid.toArray(), pb.toArray(), pb2.toArray());
  }
  out.push(pts[pts.length - 1]);
  return out;
}
const shift = (pts, dx, dy, dz) => pts.map(([x, y, z]) => [x + dx, y + dy, z + dz]);
// a path that runs just in front of a pipe of radius r, for the ribbon that shows what flows in it
const beside = (pts, r) => shift(pts, 0.4 * (r + 0.03), 0, r + 0.03);
const tube = (pts, r, tone = "clayMid", extra = {}) =>
  pipe({ points: route(pts), r, tone, flanges: false, tubularSegments: Math.max(40, pts.length * 28), radialSegments: 14, ...extra });
const collar = (x, y, z, r, axis = "y") => rod(r, 0.07, [x, y, z], axis, "clayDark");
const ring = (x, y, z, r) => { const m = solid(new THREE.TorusGeometry(r, 0.028, 10, 36).rotateX(Math.PI / 2), "clayDark"); m.position.set(x, y, z); return m; };
// a union: the joint under the case where a pipe unscrews. The close-up steps end each pipe here.
const union = (x, z, r) => rod(r, 0.08, [x, UNION_Y, z], "y", "clayDark");
const mixHex = (a, b, t) => new THREE.Color(a).lerp(new THREE.Color(b), t).getHex();

/* ------------------------------------------------------------------ fixed positions */

const HX = { x: -1.5, z: -0.08, y0: 0.62, y1: 1.92, r: 0.5 };   // heat exchanger shell
const COIL_Y = [0.8, 0.96, 1.12, 1.28, 1.44, 1.6, 1.76];        // turns of the water coil, bottom to top
const COIL_R = 0.38, COIL_TUBE = 0.06;
const OPEN_DEG = 130;                                            // width of every cutaway opening
const PIPE_Z = 0.1;                                              // the loop piping lies in this plane
const SUPPLY_X = -0.78, RETURN_X = -1.22, GAS_X = -2.26, DRAIN_X = -2.05, FLUE_X = -2.18, INTAKE_X = -0.85, VENT_Z = -0.36;
const SUPPLY_Y = -0.9, RETURN_Y = -2.0, FLOOR_Y = -2.2, UNION_Y = -0.33, STUB_END = UNION_Y - 0.04;
const R_WATER = 0.055;
const RISER_X = -0.93;                                           // where the return rises, outside the heat exchanger shell
// local flow colours (see the header): return water further from the supply red, hot exhaust apart from both
const WARM_WATER = 0xffb43c, HOT_EXHAUST = 0xd8457c;
const TANK = { x: -0.08, yTop: -1.14, yBot: -1.72, r: 0.34 };
const PUMP = { x: 0.55 };
const RAD = { x0: 1.3, x1: 3.1, yTop: -0.75, yBot: -1.95 };
const FLOOR_ROWS = [1.1, 0.84, 0.58, 0.32, 0.06, -0.2];          // Z of each run of in-floor tubing
const FLOOR_X0 = 1.45, FLOOR_X1 = 3.1, TUBE_Y = -1.99;
const ANCHOR_RAD = [2.75, -1.0, 0.25], ANCHOR_FLOOR = [1.9, -1.94, 0.84];

// the in-floor tubing: in along the front, back and forth across the slab, out at the back
function floorLoopPoints() {
  const pts = [[1.15, TUBE_Y, 0.25], [1.15, TUBE_Y, 0.95], [1.22, TUBE_Y, 1.07], [1.34, TUBE_Y, FLOOR_ROWS[0]]];
  FLOOR_ROWS.forEach((z, k) => {
    const out = k % 2 === 0;
    pts.push([out ? FLOOR_X0 : FLOOR_X1, TUBE_Y, z], [(FLOOR_X0 + FLOOR_X1) / 2, TUBE_Y, z], [out ? FLOOR_X1 : FLOOR_X0, TUBE_Y, z]);
    if (k < FLOOR_ROWS.length - 1) {
      const zn = FLOOR_ROWS[k + 1], cz = (z + zn) / 2, rr = (z - zn) / 2, cx = out ? FLOOR_X1 : FLOOR_X0, dir = out ? 1 : -1;
      for (let i = 1; i < 6; i++) { const a = (i / 6) * Math.PI; pts.push([cx + dir * Math.sin(a) * rr, TUBE_Y, cz + Math.cos(a) * rr]); }
    }
  });
  pts.push([1.2, TUBE_Y, -0.2], [0.98, TUBE_Y, -0.2]);
  return pts;
}

export function mount(canvas, ctx = {}) {
  const stage = createStudioStage(canvas, {
    theme: ctx.theme === "dark" ? "dark" : "light",
    frustumSize: 7.0,
    cameraPresets: CAMERA_PRESETS,
    initialCamera: "hero",
    pixelRatioCap: 2,
  });
  const ground = baseMount({ y: FLOOR_Y, radius: 4.3 });
  ground.position.x = 0.2;
  stage.root.add(ground);

  /* ---------------------------------------------------------------- wall and case (front cover off) */
  const casing = new THREE.Group(); casing.name = "part_casing";
  casing.add(plate(2.5, 3.93, 0.03, [-1.5, 1.015, -0.685], "clayMid"));                 // mounting board, fixed to the wall
  casing.add(plate(1.9, 2.5, 0.04, [-1.5, 1.05, -0.66]));                               // back of the case
  casing.add(plate(0.04, 2.5, 1.16, [-2.45, 1.05, -0.08]));                             // left side
  casing.add(plate(0.04, 2.5, 1.16, [-0.55, 1.05, -0.08]));                             // right side
  casing.add(plate(1.9, 0.04, 1.16, [-1.5, -0.2, -0.08]));                              // bottom
  // top, built around two openings for the exhaust and intake pipes
  casing.add(plate(1.9, 0.04, 0.73, [-1.5, 2.3, 0.135]));
  casing.add(plate(1.9, 0.04, 0.17, [-1.5, 2.3, -0.575]));
  casing.add(plate(1.07, 0.04, 0.26, [-1.515, 2.3, -0.36]));
  casing.add(plate(0.14, 0.04, 0.26, [-2.38, 2.3, -0.36]));
  casing.add(plate(0.17, 0.04, 0.26, [-0.635, 2.3, -0.36]));
  casing.add(ring(FLUE_X, 2.32, VENT_Z, 0.125), ring(INTAKE_X, 2.32, VENT_Z, 0.125));
  // collars where the pipes pass through the bottom
  casing.add(collar(SUPPLY_X, -0.2, PIPE_Z, 0.09), collar(RETURN_X, -0.2, PIPE_Z, 0.09), collar(GAS_X, -0.2, 0.15, 0.07), collar(DRAIN_X, -0.2, 0, 0.06));
  stage.registerPart("casing", casing, { anchor: [-2.0, 2.33, 0.45], accent: "cobalt" });

  const wall = new THREE.Group(); wall.name = "part_wall";
  wall.add(plate(3.1, 5.22, 0.08, [-1.45, 0.41, -0.74], "clayMid"));                    // the wall behind the board, down to the floor
  stage.registerPart("wall", wall, { anchor: [-2.85, -1.2, -0.7], accent: "cobalt" });

  /* ---------------------------------------------------------------- heat exchanger: shell, water coil, sump */
  const hx = new THREE.Group(); hx.name = "part_heat_exchanger";
  const shell = cutawayCylinder({ axis: "y", x0: HX.y0, length: HX.y1 - HX.y0, rOuter: HX.r, rInner: HX.r - 0.03, openDeg: OPEN_DEG, tone: "clayMid", metalness: 0.3, roughness: 0.5 });
  shell.position.set(HX.x, 0, HX.z);
  hx.add(shell);
  hx.add(rod(HX.r, 0.05, [HX.x, HX.y1 + 0.025, HX.z], "y", "clayDark"));                 // top plate that carries the burner
  const sump = solid(new THREE.CylinderGeometry(HX.r, 0.12, 0.2, 48), "clayMid", { metalness: 0.3, roughness: 0.5 });
  sump.position.set(HX.x, HX.y0 - 0.1, HX.z);
  hx.add(sump);
  [0.85, 1.7].forEach((y) => hx.add(plate(0.5, 0.06, 0.14, [HX.x, y, -0.6], "clayDark")));     // brackets to the back of the case
  // The coil is drawn as stacked turns with the camera side cut away. The cut ends are coloured by the water
  // inside: amber where it comes in at the bottom, red-orange where it leaves at the top.
  const A_START = THREE.MathUtils.degToRad(90 - 15 + OPEN_DEG / 2), ARC = THREE.MathUtils.degToRad(360 - OPEN_DEG);
  COIL_Y.forEach((y, i) => {
    const turn = solid(new THREE.TorusGeometry(COIL_R, COIL_TUBE, 14, 56, ARC).rotateX(Math.PI / 2).rotateY(-A_START), "clayLight", { metalness: 0.45, roughness: 0.35 }, 40);
    turn.position.set(HX.x, y, HX.z);
    hx.add(turn);
    [A_START, A_START + ARC].forEach((a, e) => {
      const cap = glow(new THREE.CircleGeometry(COIL_TUBE * 0.82, 20), mixHex(WARM_WATER, FLOW.hotWater, i / (COIL_Y.length - 1)));
      const t = new THREE.Vector3(-Math.sin(a), 0, Math.cos(a)).multiplyScalar(e === 0 ? -1 : 1);
      cap.position.set(HX.x + COIL_R * Math.cos(a), y, HX.z + COIL_R * Math.sin(a)).addScaledVector(t, 0.003);
      cap.lookAt(cap.position.clone().add(t));
      hx.add(cap);
    });
  });
  stage.registerPart("heat_exchanger", hx, { anchor: [-1.93, 1.25, 0.17], accent: "orange" });

  /* ---------------------------------------------------------------- burner and flame */
  const burner = new THREE.Group(); burner.name = "part_burner";
  burner.add(rod(0.12, 0.6, [HX.x, 1.62, HX.z], "y", "graphite", { metalness: 0.4, roughness: 0.5 }));
  const flameCore = glow(new THREE.CylinderGeometry(0.128, 0.128, 0.54, 28, 1, true), 0xff8a3c, 0.9);
  const flameHalo = glow(new THREE.CylinderGeometry(0.175, 0.175, 0.5, 28, 1, true), 0x3f7dff, 0.5);
  [flameCore, flameHalo].forEach((m) => { m.position.set(HX.x, 1.6, HX.z); burner.add(m); });
  stage.registerPart("burner", burner, { anchor: [-1.47, 1.5, 0.04], accent: "ember" });

  /* ---------------------------------------------------------------- fan, gas valve and gas line */
  const gasTrain = new THREE.Group(); gasTrain.name = "part_gas_train";
  gasTrain.add(rod(0.24, 0.18, [HX.x, 2.06, HX.z], "y", "clayMid"));                     // fan housing on top of the heat exchanger
  gasTrain.add(rod(0.11, 0.1, [HX.x, 2.2, HX.z], "y", "graphite"));                      // fan motor
  gasTrain.add(rod(0.075, 0.32, [-1.12, 2.06, HX.z], "x", "clayDark"));                  // inlet where air and gas meet
  gasTrain.add(plate(0.24, 0.22, 0.2, [-2.2, 2.04, 0.15], "clayDark"));                  // gas valve
  const GAS_LINK = [[-2.08, 2.06, 0.18], [-1.85, 2.06, 0.28], [-1.3, 2.06, 0.28], [-1.14, 2.06, 0.0]];
  gasTrain.add(pipe({ points: GAS_LINK, r: 0.03, tone: "graphite", flanges: false }));
  const GAS_IN = [[GAS_X, -0.2, 0.15], [GAS_X, 1.93, 0.15]];
  const GAS_OUT = [[GAS_X, -0.75, -0.7], [GAS_X, -0.75, 0.15], [GAS_X, -0.2, 0.15]];
  gasTrain.add(tube(GAS_IN, 0.04, "graphite"), tube(GAS_OUT, 0.04, "graphite"));
  gasTrain.add(collar(GAS_X, -0.75, -0.68, 0.075, "z"));                                 // where the gas line comes out of the wall
  gasTrain.add(rod(0.065, 0.12, [GAS_X, -0.45, 0.15], "y", "clayDark"));                 // shut-off valve
  gasTrain.add(plate(0.05, 0.2, 0.03, [GAS_X, -0.42, 0.23], "clayLight"));               // its handle, in line with the pipe (open)
  const gasFlow = flowRibbon({
    curves: [
      beside([[GAS_X, -0.75, -0.62], [GAS_X, -0.75, 0.08], [GAS_X, -0.68, 0.15], [GAS_X, -0.3, 0.15]], 0.04),
      beside([[GAS_X, -0.1, 0.15], [GAS_X, 1.9, 0.15]], 0.04),
      shift(GAS_LINK, 0, 0, 0.06),
    ],
    radius: 0.02, color: FLOW.gas, speed: 0.6, particleCount: 14, opacity: 0.9,
  });
  gasTrain.add(gasFlow.group);
  stage.registerPart("gas_train", gasTrain, { anchor: [-2.2, 2.08, 0.26], accent: "gold" });

  /* ---------------------------------------------------------------- air intake from outdoors */
  const intake = new THREE.Group(); intake.name = "part_air_intake";
  const intakeCut = cutawayCylinder({ axis: "y", x0: 2.26, length: 0.34, rOuter: 0.1, rInner: 0.085, openDeg: OPEN_DEG, tone: "clayLight", roughness: 0.4 });
  intakeCut.position.set(INTAKE_X, 0, VENT_Z);
  intake.add(intakeCut);
  const elbow = (x) => [[x, 2.6, VENT_Z], [x, 2.72, -0.38], [x, 2.8, -0.48], [x, 2.82, -0.6], [x, 2.82, -0.72]];
  intake.add(pipe({ points: elbow(INTAKE_X), r: 0.1, tone: "clayLight", flanges: false, roughness: 0.4, metalness: 0.02 }));
  intake.add(collar(INTAKE_X, 2.82, -0.68, 0.14, "z"));
  intake.add(plate(0.36, 0.36, 0.02, [INTAKE_X, 2.82, -0.665], "clayDark"));             // wall plate where it goes through the wall
  const intakeAir = flowRibbon({
    curves: [[[INTAKE_X, 2.8, -0.56], [INTAKE_X, 2.72, -0.4], [INTAKE_X + 0.01, 2.5, -0.33], [INTAKE_X + 0.01, 2.3, -0.33], [-0.88, 2.15, -0.2], [-0.97, 2.07, -0.09], [-1.2, 2.06, HX.z]]],
    radius: 0.028, color: FLOW.freshAir, speed: 0.6, particleCount: 10, opacity: 0.85,
  });
  intake.add(intakeAir.group);
  stage.registerPart("air_intake", intake, { anchor: [-0.78, 2.5, -0.29], accent: "teal" });

  /* ---------------------------------------------------------------- flue: out of the bottom of the heat exchanger, up and out */
  const flue = new THREE.Group(); flue.name = "part_flue";
  flue.add(pipe({ points: [[-1.9, 0.74, -0.25], [-2.04, 0.74, -0.31], [FLUE_X + 0.02, 0.74, VENT_Z]], r: 0.08, tone: "clayLight", flanges: false, roughness: 0.4 }));
  const flueCut = cutawayCylinder({ axis: "y", x0: 0.62, length: 1.98, rOuter: 0.1, rInner: 0.085, openDeg: OPEN_DEG, tone: "clayLight", roughness: 0.4 });
  flueCut.position.set(FLUE_X, 0, VENT_Z);
  flue.add(flueCut);
  flue.add(rod(0.1, 0.02, [FLUE_X, 0.61, VENT_Z], "y", "clayLight"));
  flue.add(pipe({ points: elbow(FLUE_X), r: 0.1, tone: "clayLight", flanges: false, roughness: 0.4, metalness: 0.02 }));
  flue.add(collar(FLUE_X, 2.82, -0.68, 0.14, "z"));
  flue.add(plate(0.36, 0.36, 0.02, [FLUE_X, 2.82, -0.665], "clayDark"));                 // wall plate where it goes through the wall
  stage.registerPart("flue", flue, { anchor: [-2.11, 2.5, -0.29], accent: "gold" });

  // Exhaust: from the flame, out through a gap between two coil turns (gy, halfway between turns), down the
  // narrow space between the coil (outer radius 0.44) and the shell (inner radius 0.47), round under the
  // bottom turn to the flue outlet at the left rear (angle about 203 degrees), then up the flue and outdoors.
  // Angles are measured with X = cos and Z = sin about the heat exchanger axis, so +Z (the camera) is 90.
  const P = (r, deg, y) => { const a = THREE.MathUtils.degToRad(deg); return [HX.x + r * Math.cos(a), y, HX.z + r * Math.sin(a)]; };
  const FLUE_TAIL = [[-1.9, 0.7, -0.25], [-2.08, 0.74, -0.32], [FLUE_X + 0.015, 0.95, -0.33], [FLUE_X + 0.015, 1.6, -0.33], [FLUE_X + 0.015, 2.55, -0.33], [FLUE_X, 2.74, -0.4], [FLUE_X, 2.8, -0.56]];
  // The coil turns run from 140 round the back to 370 (10) degrees; the camera side between is cut away. Two
  // ribbons leave just inside each cut end, where the camera sees them slip between the turns and drop down
  // beside the coil. On the right they swing round the back above the return pipe (which comes in at 0
  // degrees, y 0.80) before they sink to the outlet.
  const exhaustPath = (deg, ys, gy, around, yLow = 0.71) => [
    P(0.17, deg, ys), P(0.3, deg, gy + 0.03), P(0.38, deg, gy), P(0.455, deg, gy - 0.03), P(0.455, deg, (gy + yLow) / 2), P(0.455, deg, yLow),
    ...around.map((a, i) => P(0.455, a, yLow + ((0.69 - yLow) * (i + 1)) / around.length)), ...FLUE_TAIL,
  ];
  const GAP = (i) => (COIL_Y[i] + COIL_Y[i + 1]) / 2;                                    // the gap above turn i
  const exhaust = flowRibbon({
    curves: [
      exhaustPath(148, 1.66, GAP(4), [170, 190]),
      exhaustPath(148, 1.42, GAP(2), [170, 190]),
      exhaustPath(4, 1.6, GAP(3), [330, 290, 250, 220], 1.0),
      exhaustPath(4, 1.4, GAP(1), [330, 290, 250, 220], 0.92),
      exhaustPath(148, 1.36, GAP(0), [170, 190]),
      exhaustPath(4, 1.52, GAP(2), [330, 290, 250, 220], 0.96),
      exhaustPath(280, 1.5, GAP(0), [250, 225]),
    ],
    radius: 0.027, color: FLOW.flueCool, colorStops: { start: HOT_EXHAUST, mid: FLOW.flueCool, end: FLOW.flueCool, midAt: 0.34 },
    speed: 0.8, particleCount: 56, opacity: 1,
  });
  const flueFlow = new THREE.Group(); flueFlow.add(exhaust.group);
  stage.registerPart("flue_flow", flueFlow, { anchor: [-1.42, 1.1, 0.18], accent: "ember" });

  /* ---------------------------------------------------------------- condensate: sump, trap, tube, floor drain */
  const condensate = new THREE.Group(); condensate.name = "part_condensate";
  const TRAP = [[HX.x, 0.44, HX.z], [HX.x, 0.24, -0.04], [-1.62, 0.07, 0], [-1.76, 0.2, 0], [-1.9, 0.3, 0], [-2.02, 0.2, 0], [DRAIN_X, 0.0, 0], [DRAIN_X, -0.2, 0]];
  condensate.add(pipe({ points: TRAP, r: 0.032, tone: "clayLight", flanges: false, roughness: 0.4, tubularSegments: 80 }));
  condensate.add(rod(0.032, -0.2 - STUB_END, [DRAIN_X, (STUB_END - 0.2) / 2, 0], "y", "clayLight", { roughness: 0.4 })); // stub under the case
  condensate.add(union(DRAIN_X, 0, 0.05));
  const drip = flowRibbon({
    curves: [
      [[-1.38, 0.8, 0.2], [-1.4, 0.66, 0.14], [-1.46, 0.5, 0.02]],
      shift(TRAP.slice(1, 7), 0.02, 0, 0.055),
    ],
    radius: 0.018, color: FLOW.drain, speed: 0.5, particleCount: 12, opacity: 0.95,
  });
  condensate.add(drip.group);
  stage.registerPart("condensate", condensate, { anchor: [-1.62, 0.08, 0.035], accent: "cobalt" });

  const drainLine = new THREE.Group(); drainLine.name = "part_drain_line";
  drainLine.add(pipe({ points: [[DRAIN_X, STUB_END, 0], [DRAIN_X, -1.2, 0], [DRAIN_X, FLOOR_Y + 0.08, 0]], r: 0.032, tone: "clayLight", flanges: false, roughness: 0.4 }));
  drainLine.add(rod(0.13, 0.03, [DRAIN_X, FLOOR_Y + 0.015, 0], "y", "clayDark"));        // floor drain
  const drainDrip = flowRibbon({
    curves: [beside([[DRAIN_X, UNION_Y - 0.1, 0], [DRAIN_X, -1.2, 0], [DRAIN_X, FLOOR_Y + 0.1, 0]], 0.032)],
    radius: 0.018, color: FLOW.drain, speed: 0.5, particleCount: 8, opacity: 0.95,
  });
  drainLine.add(drainDrip.group);
  stage.registerPart("drain_line", drainLine, { anchor: [DRAIN_X, -1.3, 0.04], accent: "cobalt" });

  /* ---------------------------------------------------------------- supply pipe: hot water out to the rooms */
  const supply = new THREE.Group(); supply.name = "part_supply_pipe";
  const S_IN = [[-1.1, 1.76, HX.z], [SUPPLY_X, 1.76, PIPE_Z], [SUPPLY_X, -0.2, PIPE_Z]];
  supply.add(tube(S_IN, R_WATER));
  supply.add(rod(R_WATER, -0.2 - STUB_END, [SUPPLY_X, (STUB_END - 0.2) / 2, PIPE_Z], "y", "clayMid")); // stub under the case
  supply.add(union(SUPPLY_X, PIPE_Z, 0.085));
  const supplyFlow = flowRibbon({
    curves: [beside(route([[-0.97, 1.76, 0.0], [SUPPLY_X, 1.76, PIPE_Z], [SUPPLY_X, -0.1, PIPE_Z]]), R_WATER)],
    radius: 0.03, color: FLOW.hotWater, speed: 0.7, particleCount: 12, opacity: 0.9,
  });
  supply.add(supplyFlow.group);
  stage.registerPart("supply_pipe", supply, { anchor: [SUPPLY_X, 0.9, PIPE_Z + 0.06], accent: "ember" });

  // the rest of the supply: from the union under the boiler, past the tank tee, to the circulator and on
  const supplyRun = new THREE.Group(); supplyRun.name = "part_supply_run";
  supplyRun.add(tube([[SUPPLY_X, STUB_END, PIPE_Z], [SUPPLY_X, SUPPLY_Y, PIPE_Z], [PUMP.x - 0.22, SUPPLY_Y, PIPE_Z]], R_WATER));
  supplyRun.add(rod(R_WATER, 0.2, [PUMP.x + 0.3, SUPPLY_Y, PIPE_Z], "x", "clayMid"));    // from the circulator on to the emitter
  const supplyRunFlow = flowRibbon({
    curves: [beside(route([[SUPPLY_X, UNION_Y - 0.1, PIPE_Z], [SUPPLY_X, SUPPLY_Y, PIPE_Z], [0.95, SUPPLY_Y, PIPE_Z]]), R_WATER)],
    radius: 0.03, color: FLOW.hotWater, speed: 0.7, particleCount: 14, opacity: 0.9,
  });
  supplyRun.add(supplyRunFlow.group);
  stage.registerPart("supply_run", supplyRun, { anchor: [-0.3, SUPPLY_Y + 0.02, PIPE_Z + 0.06], accent: "ember" });

  /* ---------------------------------------------------------------- return pipe: cooler water back to the boiler */
  const ret = new THREE.Group(); ret.name = "part_return_pipe";
  // From the union, up through the case bottom, across under the condensate sump (which ends at y 0.42), up
  // outside the shell (radius 0.5, so x -0.93 clears it) and in through the shell wall to the end of the bottom
  // coil turn at y 0.80, angle 0, next to its amber end.
  const BOTTOM_TURN = COIL_Y[0];
  const R_PATH = [[RETURN_X, -0.2, PIPE_Z], [RETURN_X, 0.25, PIPE_Z], [RISER_X, 0.25, PIPE_Z], [RISER_X, BOTTOM_TURN, PIPE_Z], [-1.0, BOTTOM_TURN, -0.04], [-1.1, BOTTOM_TURN, HX.z]];
  ret.add(tube(R_PATH, R_WATER));
  ret.add(rod(R_WATER, -0.2 - STUB_END, [RETURN_X, (STUB_END - 0.2) / 2, PIPE_Z], "y", "clayMid")); // stub under the case
  ret.add(rod(0.075, 0.05, [-1.0, BOTTOM_TURN, -0.04], "x", "clayDark"));               // grommet where it passes through the shell
  ret.add(union(RETURN_X, PIPE_Z, 0.085));
  const returnFlow = flowRibbon({
    curves: [beside(route([[RETURN_X, -0.1, PIPE_Z], ...R_PATH.slice(1, 4), [RISER_X, BOTTOM_TURN + 0.02, 0.0]]), R_WATER)],
    radius: 0.03, color: WARM_WATER, speed: 0.7, particleCount: 10, opacity: 0.9,
  });
  ret.add(returnFlow.group);
  stage.registerPart("return_pipe", ret, { anchor: [RISER_X, 0.5, PIPE_Z + 0.06], accent: "gold" });

  // the rest of the return: back along the floor from the emitter and up to the union under the boiler
  const returnRun = new THREE.Group(); returnRun.name = "part_return_run";
  returnRun.add(tube([[0.75, RETURN_Y, PIPE_Z], [RETURN_X, RETURN_Y, PIPE_Z], [RETURN_X, STUB_END, PIPE_Z]], R_WATER));
  const returnRunFlow = flowRibbon({
    curves: [beside(route([[0.75, RETURN_Y, PIPE_Z], [RETURN_X, RETURN_Y, PIPE_Z], [RETURN_X, UNION_Y - 0.1, PIPE_Z]]), R_WATER)],
    radius: 0.03, color: WARM_WATER, speed: 0.7, particleCount: 18, opacity: 0.9,
  });
  returnRun.add(returnRunFlow.group);
  stage.registerPart("return_run", returnRun, { anchor: [-0.4, RETURN_Y + 0.02, PIPE_Z + 0.06], accent: "gold" });

  // Short stubs of the supply, return and drain below their unions, shown faintly in the close-up steps only
  // (the wide steps show the whole run instead). They stop above the bottom of the mounting board.
  // Each stub fades out downward in three pieces, so it reads as a pipe that carries on out of the picture.
  const STUB_Y = -0.88, FADE = [0.5, 0.26, 0.1];
  const stubs = new THREE.Group(); stubs.name = "part_pipe_stubs";
  const fadingStub = (x, z, r, tone) => FADE.forEach((op, i) => {
    const h = (STUB_END - STUB_Y) / FADE.length, y = STUB_END - h * (i + 0.5);
    const m = solid(new THREE.CylinderGeometry(r, r, h, 28, 1, true), tone);              // open ended, so the joins do not show
    m.position.set(x, y, z);
    m.traverse((o) => {
      if (o.isLineSegments || o.isLine) o.visible = false;                              // no edge rings at the joins
      if (o.isMesh && o.material) { o.material = o.material.clone(); o.material.transparent = true; o.material.opacity = op; o.material.depthWrite = false; o.castShadow = false; }
    });
    stubs.add(m);
  });
  fadingStub(SUPPLY_X, PIPE_Z, R_WATER, "clayMid");
  fadingStub(RETURN_X, PIPE_Z, R_WATER, "clayMid");
  fadingStub(DRAIN_X, 0, 0.032, "clayLight");
  const stubFlows = [
    flowRibbon({ curves: [beside([[SUPPLY_X, UNION_Y - 0.1, PIPE_Z], [SUPPLY_X, STUB_Y + 0.12, PIPE_Z]], R_WATER)], radius: 0.03, color: FLOW.hotWater, speed: 0.7, particleCount: 4, opacity: 0.55 }),
    flowRibbon({ curves: [beside([[RETURN_X, STUB_Y + 0.12, PIPE_Z], [RETURN_X, UNION_Y - 0.1, PIPE_Z]], R_WATER)], radius: 0.03, color: WARM_WATER, speed: 0.7, particleCount: 4, opacity: 0.55 }),
  ];
  stubFlows.forEach((f) => stubs.add(f.group));
  stage.registerPart("pipe_stubs", stubs, { anchor: [RETURN_X, -0.7, PIPE_Z + 0.06], accent: "gold" });

  /* ---------------------------------------------------------------- relief valve, on the supply close to the boiler */
  const relief = new THREE.Group(); relief.name = "part_relief_valve";
  relief.add(rod(0.04, 0.14, [-0.86, -0.5, PIPE_Z], "x", "clayDark"));
  relief.add(plate(0.15, 0.2, 0.15, [-0.99, -0.5, PIPE_Z], "clayDark"));                 // valve body
  relief.add(rod(0.055, 0.08, [-0.99, -0.36, PIPE_Z], "y", "clayMid"));                  // spring cap
  relief.add(plate(0.2, 0.025, 0.05, [-0.97, -0.31, PIPE_Z], "graphite"));               // test lever
  relief.add(pipe({ points: [[-0.99, -0.6, PIPE_Z], [-0.99, -1.2, PIPE_Z], [-0.99, -1.75, PIPE_Z]], r: 0.035, tone: "clayMid", flanges: false })); // discharge pipe toward the floor
  relief.add(rod(0.055, 0.08, [-0.99, -1.77, PIPE_Z], "y", "clayDark"));                 // its open end fitting, about 130 mm above the floor
  stage.registerPart("relief_valve", relief, { anchor: [-0.99, -0.48, PIPE_Z + 0.08], accent: "ember" });

  /* ---------------------------------------------------------------- expansion tank (cut open) and pressure gauge */
  const tank = new THREE.Group(); tank.name = "part_expansion_tank";
  tank.add(rod(0.045, 0.22, [TANK.x, -1.0, PIPE_Z], "y", "clayDark"));                   // tee down from the supply pipe
  const tankShell = cutawayCylinder({ axis: "y", x0: TANK.yBot, length: TANK.yTop - TANK.yBot, rOuter: TANK.r, rInner: TANK.r - 0.02, openDeg: OPEN_DEG, tone: "clayLight" });
  tankShell.position.set(TANK.x, 0, PIPE_Z);
  tank.add(tankShell);
  const dome = (y, flip) => { const m = solid(new THREE.SphereGeometry(TANK.r, 32, 10, 0, Math.PI * 2, 0, Math.PI / 2).scale(1, 0.28, 1), "clayLight"); m.position.set(TANK.x, y, PIPE_Z); if (flip) m.rotation.x = Math.PI; return m; };
  tank.add(dome(TANK.yTop, false), dome(TANK.yBot, true));
  tank.add(rod(0.02, 0.07, [TANK.x, TANK.yBot - 0.11, PIPE_Z], "y", "graphite"));        // air valve
  const tankAir = gasVolume({ height: 0.4, radius: TANK.r - 0.03, y0: TANK.yBot, openDeg: OPEN_DEG, color: 0xd8e1ec, opacity: 0.32 });
  const tankWater = gasVolume({ height: 0.1, radius: TANK.r - 0.03, y0: 0, openDeg: OPEN_DEG, color: WARM_WATER, opacity: 0.7 });
  [tankAir, tankWater].forEach((v) => { v.group.position.x = TANK.x; v.group.position.z = PIPE_Z; tank.add(v.group); });
  const diaphragm = solid(new THREE.CylinderGeometry(TANK.r - 0.022, TANK.r - 0.022, 0.02, 36), "graphite");
  diaphragm.position.set(TANK.x, TANK.yTop - 0.05, PIPE_Z);
  tank.add(diaphragm);
  // pressure gauge on the supply pipe
  const GAUGE = [-0.45, -0.66, PIPE_Z];
  tank.add(rod(0.02, 0.12, [GAUGE[0], -0.8, PIPE_Z], "y", "graphite"));
  tank.add(rod(0.13, 0.06, GAUGE, "z", "clayDark"));
  tank.add(rod(0.11, 0.065, GAUGE, "z", "clayLight"));
  const needle = new THREE.Group();
  const hand = plate(0.014, 0.1, 0.008, [0, 0.045, 0], "graphite");
  needle.add(hand); needle.position.set(GAUGE[0], GAUGE[1], PIPE_Z + 0.038);
  tank.add(needle);
  stage.registerPart("expansion_tank", tank, { anchor: [TANK.x - 0.3, -1.43, PIPE_Z + 0.15], accent: "teal" });

  /* ---------------------------------------------------------------- circulator (its front cover is off) */
  const pump = new THREE.Group(); pump.name = "part_circulator";
  const volute = cutawayCylinder({ axis: "z", x0: -0.06, length: 0.14, rOuter: 0.22, rInner: 0.19, openDeg: 0, tone: "clayMid" });
  volute.position.set(PUMP.x, SUPPLY_Y, PIPE_Z);
  pump.add(volute);
  pump.add(rod(0.22, 0.02, [PUMP.x, SUPPLY_Y, PIPE_Z - 0.07], "z", "clayDark"));
  pump.add(rod(0.17, 0.34, [PUMP.x, SUPPLY_Y, PIPE_Z - 0.25], "z", "graphite", { metalness: 0.3 })); // motor, toward the wall
  pump.add(plate(0.22, 0.12, 0.18, [PUMP.x, SUPPLY_Y + 0.2, PIPE_Z - 0.25], "clayDark"));           // wiring box
  pump.add(rod(0.1, 0.04, [PUMP.x - 0.24, SUPPLY_Y, PIPE_Z], "x", "clayDark"), rod(0.1, 0.04, [PUMP.x + 0.24, SUPPLY_Y, PIPE_Z], "x", "clayDark"));
  const impeller = new THREE.Group();
  impeller.add(rod(0.17, 0.02, [0, 0, -0.04], "z", "clayLight"));
  impeller.add(rod(0.05, 0.09, [0, 0, 0], "z", "graphite"));
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * Math.PI * 2;
    const vane = plate(0.12, 0.02, 0.06, [Math.cos(a) * 0.105, Math.sin(a) * 0.105, 0], "clayDark");
    vane.rotation.z = a + 0.6;
    impeller.add(vane);
  }
  impeller.position.set(PUMP.x, SUPPLY_Y, PIPE_Z + 0.01);
  pump.add(impeller);
  stage.registerPart("circulator", pump, { anchor: [PUMP.x + 0.16, SUPPLY_Y + 0.16, PIPE_Z + 0.08], accent: "orange" });

  /* ---------------------------------------------------------------- emitter: a radiator, or tubing in a floor slab */
  // Only one of the two is shown, to match the variant. The registered group is moved so that its label lands
  // on whichever one is showing; the contents are moved back by the same amount, so nothing shifts on screen.
  const emitter = new THREE.Group(); emitter.name = "part_emitter";
  const emitterBody = new THREE.Group(); emitter.add(emitterBody);

  const radiator = new THREE.Group();
  const RX = (RAD.x0 + RAD.x1) / 2, RY = (RAD.yTop + RAD.yBot) / 2, RW = RAD.x1 - RAD.x0, RH = RAD.yTop - RAD.yBot;
  radiator.add(plate(RW, RH, 0.04, [RX, RY, PIPE_Z + 0.1]));                             // front panel
  radiator.add(plate(RW, RH, 0.04, [RX, RY, PIPE_Z - 0.1]));                             // back panel
  const convector = finArray({ count: 36, spacing: 0.048, w: 0.008, h: RH - 0.14, d: 0.15, axis: "x", tone: "clayMid" });
  convector.position.set(RX, RY, PIPE_Z);
  radiator.add(convector);
  const flutes = finArray({ count: 17, spacing: 0.1, w: 0.04, h: RH - 0.1, d: 0.014, axis: "x", tone: "clayLight" });
  flutes.position.set(RX, RY, PIPE_Z + 0.126);
  radiator.add(flutes);
  radiator.add(plate(0.03, RH, 0.24, [RAD.x0, RY, PIPE_Z]), plate(0.03, RH, 0.24, [RAD.x1, RY, PIPE_Z]));
  [RAD.x0 + 0.35, RAD.x1 - 0.35].forEach((x) => radiator.add(plate(0.06, 0.27, 0.26, [x, FLOOR_Y + 0.125, PIPE_Z], "clayDark"))); // feet
  radiator.add(rod(R_WATER, 0.4, [1.12, SUPPLY_Y, PIPE_Z], "x", "clayMid"));             // supply into the top corner
  radiator.add(rod(0.07, 0.1, [1.12, SUPPLY_Y, PIPE_Z], "x", "clayDark"));               // radiator valve
  radiator.add(rod(0.06, 0.16, [1.12, SUPPLY_Y, PIPE_Z + 0.13], "z", "clayLight"));      // its knob
  const RAD_RETURN = [[RAD.x0, -1.85, PIPE_Z], [1.02, -1.85, PIPE_Z], [0.9, RETURN_Y, PIPE_Z], [0.75, RETURN_Y, PIPE_Z]];
  radiator.add(pipe({ points: RAD_RETURN, r: R_WATER, tone: "clayMid", flanges: false }));
  const RZ = PIPE_Z + 0.17;
  const radFlow = flowRibbon({
    curves: [1.7, 2.15, 2.6, 3.0].map((x) => [[0.95, SUPPLY_Y, RZ], [x - 0.14, SUPPLY_Y, RZ], [x, SUPPLY_Y - 0.12, RZ], [x, -1.72, RZ], [x - 0.14, -1.85, RZ], [1.2, -1.85, RZ], [1.0, -1.88, RZ], [0.88, RETURN_Y, RZ], [0.75, RETURN_Y, RZ]]),
    radius: 0.03, color: WARM_WATER, colorStops: { start: FLOW.hotWater, mid: mixHex(FLOW.hotWater, WARM_WATER, 0.5), end: WARM_WATER, midAt: 0.5 },
    speed: 0.6, particleCount: 26, opacity: 0.85,
  });
  radiator.add(radFlow.group);

  const floor = new THREE.Group();
  floor.add(plate(2.4, 0.15, 1.8, [2.15, FLOOR_Y + 0.075, 0.4], "clayMid"));             // slab under the tubing
  floor.add(plate(0.85, 0.14, 1.8, [2.925, -1.98, 0.4], "clayLight"));                   // finished floor, left on at one end
  const LOOP = floorLoopPoints();
  floor.add(pipe({ points: LOOP, r: 0.04, tone: "clayLight", flanges: false, tubularSegments: 420, radialSegments: 10, roughness: 0.4 }));
  const FLOOR_SUPPLY = [[PUMP.x + 0.4, SUPPLY_Y, PIPE_Z], [1.15, SUPPLY_Y, PIPE_Z], [1.15, TUBE_Y, PIPE_Z], [1.15, TUBE_Y, 0.3]];
  floor.add(tube(FLOOR_SUPPLY, 0.045));
  const FLOOR_RETURN = [[0.98, TUBE_Y, -0.2], [0.88, -1.995, -0.16], [0.82, RETURN_Y, 0.0], [0.75, RETURN_Y, PIPE_Z]];
  floor.add(pipe({ points: FLOOR_RETURN, r: 0.045, tone: "clayMid", flanges: false }));
  const floorFlow = flowRibbon({
    curves: [[...shift(route(FLOOR_SUPPLY.slice(0, 3)), 0.03, 0, 0.085), ...shift(LOOP, 0, 0.075, 0), [0.88, -1.92, -0.16], [0.8, -1.93, 0.02], [0.75, RETURN_Y, PIPE_Z + 0.085]]],
    radius: 0.028, color: WARM_WATER, colorStops: { start: FLOW.hotWater, mid: mixHex(FLOW.hotWater, WARM_WATER, 0.5), end: WARM_WATER, midAt: 0.5 },
    speed: 0.9, particleCount: 40, opacity: 0.9,
  });
  floor.add(floorFlow.group);
  floor.visible = false;

  emitterBody.add(radiator, floor);
  stage.registerPart("emitter", emitter, { anchor: [0, 0, 0], accent: "orange" });
  const placeEmitter = (a) => { emitter.position.set(a[0], a[1], a[2]); emitterBody.position.set(-a[0], -a[1], -a[2]); };
  placeEmitter(ANCHOR_RAD);

  const TANK_H = TANK.yTop - TANK.yBot;
  return sceneHandle(stage, (d, sim, t) => {
    const flame = Number(sim.flameNorm ?? 0.5), flow = Number(sim.flowNorm ?? 0.5), wet = Number(sim.condenseNorm ?? 0);
    const inFloor = sim.variant === "infloor";

    // The floor and its shadow belong to the wide views. The close-up steps hide the wall, and the floor with it.
    ground.visible = Number(wall.userData.revealAlpha ?? 1) > 0.5;

    // burner: a bigger, brighter flame at a higher firing rate
    const flick = 0.94 + 0.06 * Math.sin(t * 15);
    flameHalo.scale.set(0.85 + 0.55 * flame * flick, 1, 0.85 + 0.55 * flame * flick);
    flameHalo.material.opacity = flame > 0.01 ? 0.22 + 0.4 * flame * flick : 0;
    flameCore.material.opacity = flame > 0.01 ? 0.45 + 0.5 * flame : 0.05;
    gasFlow.update(d, { speedScale: 0.4 + 1.2 * flame, opacityScale: flame > 0.01 ? 0.6 + 0.5 * flame : 0.05 });
    intakeAir.update(d, { speedScale: 0.4 + 1.2 * flame, opacityScale: flame > 0.01 ? 0.6 + 0.5 * flame : 0.05 });
    exhaust.update(d, { speedScale: 0.4 + 1.2 * flame, opacityScale: flame > 0.01 ? 0.6 + 0.5 * flame : 0.05 });

    // condensate only runs when the model says the exhaust is condensing
    const dripState = { speedScale: 0.6 + 0.8 * wet, opacityScale: wet > 0 ? 0.45 + 0.75 * wet : 0.03 };
    drip.update(d, dripState); drainDrip.update(d, dripState);

    // water: the circulator and the ribbons move faster at a higher flow
    impeller.rotation.z -= d * (2 + 9 * flow);
    const water = { speedScale: 0.35 + 1.1 * flow, opacityScale: 1 };
    [supplyFlow, supplyRunFlow, returnFlow, returnRunFlow, radFlow, floorFlow, ...stubFlows].forEach((f) => f.update(d, water));

    // emitter: show the one that matches the variant
    if (floor.visible !== inFloor) {
      floor.visible = inFloor; radiator.visible = !inFloor;
      placeEmitter(inFloor ? ANCHOR_FLOOR : ANCHOR_RAD);
    }

    // expansion tank: the water above the diaphragm grows as the loop warms, and the gauge needle follows
    const fill = Math.max(0.012, Math.min(0.9, Number(sim.tankFillNorm ?? 0.15)));
    const yD = TANK.yTop - fill * TANK_H;
    diaphragm.position.y = yD;
    tankWater.group.position.y = yD;
    tankWater.setHeight(TANK.yTop - yD);
    tankAir.setHeight(Math.max(0.02, yD - TANK.yBot));
    const kPa = Number(sim.pressureKPa ?? 117);
    needle.rotation.z = THREE.MathUtils.degToRad(135 - 270 * Math.max(0, Math.min(1, kPa / 300)));
  });
}

globalThis.STUDIO_SCENE = { mount };
