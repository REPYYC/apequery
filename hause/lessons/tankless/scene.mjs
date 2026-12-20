import * as THREE from "three";
import { baseMount, createStudioStage, cutawayCylinder, finArray, flowRibbon, pipe } from "lesson-engine";
import { FLOW, clay, glow, plate, rod, sceneHandle, solid } from "../_shared/scene-kit.mjs";

/**
 * Wall-hung condensing gas tankless water heater, drawn as a front cutaway
 * (the front cover and the near side panel are removed, and the heat exchanger casing is open on the same two sides).
 *
 * VERIFIED_ARCHITECTURE (one common up-fired layout; makers differ in detail, see the Evidence limits):
 *   - Water path: cold water enters at the bottom right -> flow sensor -> up the right side -> into the upper
 *     right header of the secondary heat exchanger -> left through its upper bank of tubes (three rows deep) ->
 *     down through the left header -> right through the lower bank -> out of the lower right header -> a short
 *     drop -> three passes back and forth through the finned primary heat exchanger, top to bottom -> past the
 *     outlet temperature sensor -> hot water leaves at the bottom left. The water meets the cooler exhaust first.
 *   - Gas path: gas line at the bottom centre -> gas valve -> manifold along the front of the burner.
 *   - Air path: outdoor air comes through the wall in its own plastic pipe, enters the top right of the sealed
 *     cabinet, is drawn down the right side and across the bottom to the fan, and the fan blows it up into the burner.
 *   - Exhaust path: flames rise from the burner -> up through the primary fins -> right, under the drip tray ->
 *     up into the secondary casing, between the rows of tubes -> left, between the upper and lower banks ->
 *     out the top left in plastic pipe and back through the wall.
 *   - Condensate: water that condenses in the secondary casing collects on its tray, leaves through a spout
 *     at the left end, and trickles down a thin tube just behind the hot pipe, through a trap, out through the
 *     cabinet bottom and back to a drain connection in the wall.
 *   - Water, gas, drain and vent pipes pass through grommets in the cabinet and sleeves in the wall.
 *   - Canonical numbers used by the model: 58.3 kW largest gas input, 95 % efficiency, 49 C set point,
 *     2 L/min to fire, 4 C winter and 15 C summer incoming water.
 *   - Colours follow the house model where they can: cold water blue turning red-orange through the heat
 *     exchanger, gas yellow, outdoor air mint. Three are set here instead, so no two flows look alike: the exhaust
 *     is violet from the flames to the vent (the house red would match the hot water), the flames are a pale
 *     cyan-white (the usual blue would match the cold water), and the condensate is a pale grey-white.
 *
 * Coordinates: 1 unit is about 0.2 m. Y is up, X runs left to right as you face the unit, +Z comes out from the
 * wall toward the camera. The cabinet runs X -1.2..1.2, Y -1.3..1.8, Z -0.6..0.6. The wall is the slab behind it,
 * Z -0.63..-1.43, so the outdoors is at -Z. The camera sits on the +Z side, a little to the left.
 */

const CAMERA_PRESETS = {
  hero: { position: [-2.9, 2.3, 9.6], target: [0, 0.03, 0], zoom: 0.94 },
  tap: { position: [-1.6, 1.9, 9.8], target: [0.1, 0.03, 0], zoom: 0.94 },
  burner: { position: [-3.3, 1.9, 9.4], target: [-0.05, 0.03, 0], zoom: 0.94 },
  exchange: { position: [-2.4, 2.6, 9.6], target: [0, 0.03, 0], zoom: 0.94 },
  hold: { position: [-3.6, 2.0, 9.2], target: [-0.1, 0.03, 0], zoom: 0.94 },
  limit: { position: [-2.9, 2.3, 9.6], target: [-0.3, 0.03, 0], zoom: 0.94 },
};

const ZT = 0.29;                              // plane of the front row of water tubes
const XR = 1.06, XH = -0.94;                  // cold riser, hot pipe
const XLH = -0.86, XRH = 0.72;                // centres of the secondary's left header and right headers
const PASS_Y = [0.94, 0.77, 0.6];             // the three passes of the primary heat exchanger
const SEC_Y = [1.52, 1.3];                    // the two passes of the secondary heat exchanger
const PIPE_Y = -1.65;                         // height at which the pipes below the unit turn into the wall
const IN_WALL_Z = -1.0;                       // pipes turn and run up inside the wall here
const UB = 0.085, UB2 = 0.11;                 // radius of the U-bends, primary and secondary
const RIB = [-0.021, 0.017, 0.07];            // water and gas ribbons ride just in front of their pipes, toward the camera
const SEC_Z = [ZT, 0.0, -0.3];                // the three rows of secondary tubes, front to back
// colours set for this lesson only (see the note at the top)
const EXHAUST_HOT = 0xa65cff, EXHAUST_COOL = 0xb79cf0, FLAME = 0x8fd8ff, FLAME_CORE = 0xf4fcff, CONDENSATE = 0xdfe9f2;

const V = (a) => new THREE.Vector3(a[0], a[1], a[2]);
const arr = (pts) => pts.map((p) => [p.x, p.y, p.z]);

// evenly spaced points along a polyline
function resample(pts, step) {
  const out = [pts[0].clone()];
  let carry = 0;
  for (let i = 1; i < pts.length; i++) {
    const a = pts[i - 1], b = pts[i], len = a.distanceTo(b);
    if (len < 1e-9) continue;
    let dist = step - carry;
    while (dist <= len) { out.push(a.clone().lerp(b, dist / len)); dist += step; }
    carry = len - (dist - step);
  }
  const last = pts[pts.length - 1];
  if (out[out.length - 1].distanceTo(last) > step * 0.3) out.push(last.clone()); else out[out.length - 1].copy(last);
  return out;
}

// a run of pipe given by its corners [x, y, z, bendRadius?]; every turn is a right angle and gets a rounded bend
function route(corners, r0 = 0.09, step = 0.04) {
  const raw = [];
  corners.forEach((c, i) => {
    const p = V(c);
    if (i === 0 || i === corners.length - 1) { raw.push(p); return; }
    const r = c[3] ?? r0;
    const d1 = V(corners[i - 1]).sub(p).normalize(), d2 = V(corners[i + 1]).sub(p).normalize();
    const centre = p.clone().addScaledVector(d1, r).addScaledVector(d2, r);
    for (let k = 0; k <= 6; k++) {
      const a = (k / 6) * Math.PI / 2;
      raw.push(centre.clone().addScaledVector(d2, -r * Math.cos(a)).addScaledVector(d1, -r * Math.sin(a)));
    }
  });
  return resample(raw, step);
}

// evenly spaced points along a smooth curve through hand-placed points
function smooth(points, step = 0.06) {
  const curve = new THREE.CatmullRomCurve3(points.map(V), false, "catmullrom", 0.4);
  return curve.getSpacedPoints(Math.max(8, Math.round(curve.getLength() / step)));
}

const pathLength = (pts) => pts.reduce((sum, p, i) => (i ? sum + p.distanceTo(pts[i - 1]) : 0), 0);
const tube = (pts, r, tone = "clayMid", o = {}) => pipe({ points: arr(pts), r, tone, flanges: false, tubularSegments: Math.max(24, pts.length * 2), radialSegments: 14, ...o });

// plastic vent pipe, drawn see-through so the air or exhaust inside it shows
function clearPipe(pts, r) {
  const mat = clay("clayLight", { roughness: 0.35, metalness: 0.02, side: THREE.DoubleSide }).clone();
  mat.transparent = true; mat.opacity = 0.34; mat.depthWrite = false;
  const curve = new THREE.CatmullRomCurve3(pts, false, "catmullrom", 0.35);
  return new THREE.Mesh(new THREE.TubeGeometry(curve, pts.length * 2, r, 28, false), mat);
}

// the part of a dense path between two distances along it, shifted toward the camera, thinned for a ribbon
function cut(pts, from, to, off = [0, 0, 0]) {
  const out = [];
  let s = 0;
  for (let i = 0; i < pts.length; i++) {
    if (i) s += pts[i].distanceTo(pts[i - 1]);
    if (s >= from - 1e-6 && s <= to + 1e-6) out.push([pts[i].x + off[0], pts[i].y + off[1], pts[i].z + off[2]]);
  }
  return out.filter((_, i) => i % 2 === 0 || i === out.length - 1);
}
// distance along a dense path to the point nearest a landmark
function along(pts, mark) {
  const m = V(mark);
  let s = 0, best = 0, bestD = Infinity;
  for (let i = 0; i < pts.length; i++) {
    if (i) s += pts[i].distanceTo(pts[i - 1]);
    const dd = pts[i].distanceTo(m);
    if (dd < bestD) { bestD = dd; best = s; }
  }
  return best;
}

const mix = (a, b, k) => new THREE.Color(a).lerp(new THREE.Color(b), Math.max(0, Math.min(1, k))).getHex();

/* ---- pipe runs, as corner lists. The same lists build the pipes and the ribbons that ride on them. */
// cold pipe: up the right side and left into the face of the secondary's upper right header
const COLD = [[XR, -0.45, IN_WALL_Z], [XR, PIPE_Y, IN_WALL_Z], [XR, PIPE_Y, ZT], [XR, SEC_Y[0], ZT, UB2], [XRH + 0.05, SEC_Y[0], ZT]];
// the path the water follows through the secondary, used only for its ribbon (the tubes and headers are drawn separately)
const SEC = [[XR, SEC_Y[0], ZT, UB2], [XLH, SEC_Y[0], ZT, 0.07], [XLH, SEC_Y[1], ZT, 0.07], [XRH, SEC_Y[1], ZT, 0.07]];
// out of the bottom of the lower right header, down, and through the primary
const PRI = [
  [XRH, 1.22, ZT], [XRH, PASS_Y[0], ZT],
  [-0.805, PASS_Y[0], ZT, UB], [-0.805, PASS_Y[1], ZT, UB],
  [0.805, PASS_Y[1], ZT, UB], [0.805, PASS_Y[2], ZT, UB],
  [-0.82, PASS_Y[2], ZT],
];
const HOT = [[-0.82, PASS_Y[2], ZT], [XH, PASS_Y[2], ZT, 0.07], [XH, PIPE_Y, ZT], [XH, PIPE_Y, IN_WALL_Z], [XH, -0.45, IN_WALL_Z]];
const WATER = [...COLD.slice(0, 3), ...SEC, [XRH, PASS_Y[0], ZT, UB], ...PRI.slice(2, 6), ...HOT.slice(1)];

const GX = 0.15, GZ = 0.28, MAN_Y = -0.33;   // gas line and manifold
const GAS_IN = [[GX, -0.45, IN_WALL_Z], [GX, PIPE_Y, IN_WALL_Z], [GX, PIPE_Y, GZ], [GX, -1.04, GZ]];
const gasPath = (end) => [[GX, -0.45, IN_WALL_Z], [GX, PIPE_Y, IN_WALL_Z], [GX, PIPE_Y, GZ], [GX, MAN_Y, GZ, 0.06], [end, MAN_Y, GZ]];

const EX_X = -0.55, IN_X = 0.9, VENT_Y = 2.2, VENT_Z = -0.1;
const ventCorners = (x, zEnd) => [[x, 1.8, VENT_Z], [x, VENT_Y, VENT_Z, 0.22], [x, VENT_Y, zEnd]];

const FX = -0.5, FY = -0.82;                  // fan centre
const DX = -0.88, DZ = -0.05;                 // condensate tube, down behind the hot pipe

export function mount(canvas, ctx = {}) {
  const stage = createStudioStage(canvas, {
    theme: ctx.theme === "dark" ? "dark" : "light",
    frustumSize: 6.4,
    cameraPresets: CAMERA_PRESETS,
    initialCamera: "hero",
    pixelRatioCap: 2,
  });
  stage.root.add(baseMount({ y: -1.95, radius: 3.3 }));

  /* ---------------------------------------------------------------- wall the unit hangs on */
  const wall = new THREE.Group(); wall.name = "part_wall";
  wall.add(plate(3.9, 4.43, 0.8, [0, 0.265, -1.03], "clayMid"));
  [[EX_X, VENT_Y], [IN_X, VENT_Y]].forEach(([x, y]) => {
    wall.add(rod(0.2, 0.03, [x, y, -0.615], "z", "clayDark"));    // sleeve, room side
    wall.add(rod(0.2, 0.03, [x, y, -1.445], "z", "clayDark"));    // sleeve, outdoor side
  });
  [XR, GX, XH].forEach((x) => wall.add(rod(0.1, 0.03, [x, PIPE_Y, -0.615], "z", "clayDark"))); // pipe sleeves
  wall.add(rod(0.07, 0.03, [DX, -1.45, -0.615], "z", "clayDark"));          // drain connection
  wall.traverse((o) => { if (o.isMesh) { o.receiveShadow = false; o.castShadow = false; } }); // keep the wall plain, and its shadow off the floor
  stage.registerPart("wall", wall, { anchor: [-1.7, 1.2, -0.62], accent: "cobalt" });

  /* ---------------------------------------------------------------- cabinet (front cover and near side removed) */
  const cabinet = new THREE.Group(); cabinet.name = "part_cabinet";
  cabinet.add(plate(2.44, 3.14, 0.04, [0, 0.25, -0.6]));                     // back panel
  cabinet.add(plate(0.04, 3.14, 1.2, [1.2, 0.25, 0]));                       // far side panel
  cabinet.add(plate(2.44, 0.04, 1.2, [0, 1.8, 0]));                          // top
  cabinet.add(plate(2.44, 0.04, 1.2, [0, -1.3, 0]));                         // bottom
  // heat exchanger casing: back and far side only, so the inside shows
  cabinet.add(plate(1.63, 1.72, 0.03, [0, 0.81, -0.47], "clayMid"));
  cabinet.add(plate(0.03, 1.72, 0.68, [0.8, 0.81, -0.12], "clayMid"));
  cabinet.add(plate(1.63, 0.03, 0.7, [0, 1.68, -0.11], "clayMid"));          // casing top
  // grommets where the pipes pass through the bottom, and collars on the top
  [[XR, ZT], [GX, GZ], [XH, ZT]].forEach(([x, z]) => cabinet.add(rod(0.09, 0.06, [x, -1.3, z], "y", "clayDark")));
  cabinet.add(rod(0.06, 0.06, [DX, -1.3, DZ], "y", "clayDark"));
  [EX_X, IN_X].forEach((x) => cabinet.add(rod(0.19, 0.06, [x, 1.83, VENT_Z], "y", "clayDark")));
  stage.registerPart("cabinet", cabinet, { anchor: [1.2, 1.55, 0.58], accent: "cobalt" });

  /* ---------------------------------------------------------------- cold water in */
  const coldIn = new THREE.Group(); coldIn.name = "part_cold_in";
  coldIn.add(tube(route(COLD), 0.05, "clayMid", { metalness: 0.35 }));
  coldIn.add(rod(0.075, 0.16, [XR, -1.48, ZT], "y", "clayDark"));            // shut-off valve
  coldIn.add(rod(0.02, 0.16, [XR, -1.48, ZT + 0.12], "z"));
  coldIn.add(plate(0.2, 0.035, 0.035, [XR, -1.48, ZT + 0.2], "graphite"));
  stage.registerPart("cold_in", coldIn, { anchor: [XR, -0.3, ZT + 0.05], accent: "cobalt" });

  /* ---------------------------------------------------------------- flow sensor */
  const flowSensor = new THREE.Group(); flowSensor.name = "part_flow_sensor";
  flowSensor.add(rod(0.095, 0.26, [XR, -0.85, ZT], "y", "clayDark"));
  flowSensor.add(rod(0.11, 0.04, [XR, -0.97, ZT], "y", "graphite"));
  flowSensor.add(rod(0.11, 0.04, [XR, -0.73, ZT], "y", "graphite"));
  flowSensor.add(plate(0.1, 0.12, 0.12, [XR - 0.13, -0.85, ZT], "graphite")); // pickup that counts the turns
  flowSensor.add(tube(smooth([[XR - 0.17, -0.85, ZT], [0.8, -0.93, 0.1], [0.7, -0.88, -0.3], [0.66, -0.8, -0.54]], 0.05), 0.013, "graphite"));
  stage.registerPart("flow_sensor", flowSensor, { anchor: [XR, -0.85, ZT + 0.1], accent: "orange" });

  /* ---------------------------------------------------------------- control board */
  const controller = new THREE.Group(); controller.name = "part_controller";
  controller.add(plate(0.62, 0.62, 0.04, [0.62, -0.84, -0.56], "clayDark"));
  controller.add(plate(0.18, 0.18, 0.03, [0.5, -0.72, -0.53], "graphite"));
  controller.add(plate(0.1, 0.22, 0.03, [0.78, -0.98, -0.53], "graphite"));
  controller.add(plate(0.22, 0.08, 0.03, [0.5, -1.02, -0.53], "graphite"));
  const lamp = glow(new THREE.SphereGeometry(0.035, 14, 10), 0x7df9c0);
  lamp.position.set(0.82, -0.64, -0.52); lamp.visible = false; controller.add(lamp);
  stage.registerPart("controller", controller, { anchor: [0.88, -0.72, -0.53], accent: "teal" }); // right edge of the board

  /* ---------------------------------------------------------------- gas valve and manifold */
  const gasValve = new THREE.Group(); gasValve.name = "part_gas_valve";
  gasValve.add(tube(route(GAS_IN), 0.06, "clayDark"));
  gasValve.add(rod(0.085, 0.16, [GX, -1.48, GZ], "y", "graphite"));          // shut-off valve
  gasValve.add(rod(0.02, 0.16, [GX, -1.48, GZ + 0.12], "z"));
  gasValve.add(plate(0.2, 0.035, 0.035, [GX, -1.48, GZ + 0.2], "graphite"));
  gasValve.add(plate(0.32, 0.26, 0.3, [GX, -0.93, GZ], "clayDark"));         // gas valve body
  gasValve.add(rod(0.07, 0.12, [GX + 0.2, -0.93, GZ], "x", "graphite"));     // its coil
  gasValve.add(rod(0.05, 0.5, [GX, -0.56, GZ], "y", "clayDark"));            // up to the manifold
  gasValve.add(rod(0.045, 1.3, [0, MAN_Y, GZ], "x", "clayDark"));            // manifold
  [-0.55, -0.28, 0, 0.28, 0.55].forEach((x) => gasValve.add(rod(0.022, 0.1, [x, MAN_Y + 0.06, GZ], "y")));
  stage.registerPart("gas_valve", gasValve, { anchor: [GX + 0.26, -0.93, GZ + 0.04], accent: "gold" }); // end of the valve's coil

  /* ---------------------------------------------------------------- combustion fan */
  const fan = new THREE.Group(); fan.name = "part_fan";
  const shell = cutawayCylinder({ axis: "z", x0: -0.18, length: 0.36, rOuter: 0.34, rInner: 0.31, openDeg: 0, tone: "clayMid", segments: 64 });
  shell.position.set(FX, FY, 0);
  fan.add(shell);
  fan.add(rod(0.34, 0.02, [FX, FY, -0.17], "z", "clayDark"));                // back of the housing
  fan.add(plate(0.26, 0.38, 0.34, [FX + 0.23, -0.42, 0], "clayMid"));        // outlet, up into the burner
  fan.add(rod(0.13, 0.22, [FX, FY, -0.29], "z", "graphite"));                // motor
  fan.add(rod(0.05, 0.2, [FX, FY, -0.49], "z", "clayDark"));                 // motor mount to the back panel
  const wheel = new THREE.Group();
  const N = 22, blades = new THREE.InstancedMesh(new THREE.BoxGeometry(0.1, 0.012, 0.28), clay("clayLight", { roughness: 0.6, metalness: 0.2 }), N);
  const dummy = new THREE.Object3D();
  for (let i = 0; i < N; i++) {
    const a = (i / N) * Math.PI * 2;
    dummy.position.set(Math.cos(a) * 0.22, Math.sin(a) * 0.22, 0);
    dummy.rotation.set(0, 0, a + 0.6);
    dummy.updateMatrix(); blades.setMatrixAt(i, dummy.matrix);
  }
  blades.castShadow = true; wheel.add(blades);
  const ring = solid(new THREE.TorusGeometry(0.27, 0.018, 10, 48), "graphite", {}, 40); ring.position.z = 0.14; wheel.add(ring);
  wheel.add(solid(new THREE.CylinderGeometry(0.09, 0.09, 0.3, 24).rotateX(Math.PI / 2), "clayDark"));
  wheel.position.set(FX, FY, 0.01);
  fan.add(wheel);
  stage.registerPart("fan", fan, { anchor: [FX - 0.28, FY - 0.1, 0.19], accent: "orange" });   // left rim, so the label sits beside it

  /* ---------------------------------------------------------------- burner and flames */
  const burner = new THREE.Group(); burner.name = "part_burner";
  burner.add(plate(1.5, 0.2, 0.81, [0, -0.13, -0.045], "clayDark"));
  burner.add(plate(1.42, 0.02, 0.66, [0, -0.025, -0.08], "graphite"));       // port plate the flames sit on
  const flames = [];
  [0.1, -0.26].forEach((z, row) => {
    for (let i = 0; i < 7; i++) {
      const g = new THREE.Group();
      const outer = glow(new THREE.ConeGeometry(0.055, 0.38, 16, 1, true), FLAME, 0.8);
      const inner = glow(new THREE.ConeGeometry(0.028, 0.2, 12), FLAME_CORE, 0.95);
      outer.position.y = 0.19; inner.position.y = 0.1;
      g.add(outer, inner); g.position.set(-0.6 + i * 0.2, -0.012, z); g.userData.phase = i * 1.7 + row * 2.3;
      burner.add(g); flames.push(g);
    }
  });
  stage.registerPart("burner", burner, { anchor: [-0.7, -0.13, 0.37], accent: "ember" });   // left end, so the label sits beside it

  /* ---------------------------------------------------------------- primary heat exchanger */
  const primary = new THREE.Group(); primary.name = "part_primary_hx";
  const fins = finArray({ count: 39, spacing: 0.035, w: 0.01, h: 0.55, d: 0.78, axis: "x", tone: "clayMid" });
  fins.position.set(0, 0.765, -0.06);                                         // front edge at Z 0.33, so the tubes run through the fins
  primary.add(fins);
  primary.add(tube(route(PRI), 0.05, "clayLight", { metalness: 0.45, roughness: 0.4 }));
  stage.registerPart("primary_hx", primary, { anchor: [0.83, (PASS_Y[1] + PASS_Y[2]) / 2, ZT + 0.03], accent: "ember" }); // outer edge of the right return bend, so the label sits beside it

  /* ---------------------------------------------------------------- secondary (condensing) heat exchanger */
  const secondary = new THREE.Group(); secondary.name = "part_secondary_hx";
  const metal = { metalness: 0.45, roughness: 0.4 };
  // two banks of straight tubes, three rows deep, each tube running from header to header
  const tubeLen = (XRH - 0.05) - (XLH + 0.05);
  SEC_Y.forEach((y) => SEC_Z.forEach((z) => secondary.add(rod(0.045, tubeLen, [(XRH + XLH) / 2, y, z], "x", "clayLight", metal))));
  // left header: the water turns down here from the upper bank to the lower bank
  secondary.add(plate(0.1, 0.35, 0.7, [XLH, (SEC_Y[0] + SEC_Y[1]) / 2, -0.01], "clayMid", metal));
  // right headers: the upper one takes the cold pipe in, the lower one sends the water down to the primary
  SEC_Y.forEach((y) => secondary.add(plate(0.1, 0.16, 0.7, [XRH, y, -0.01], "clayMid", metal)));
  const tray = plate(1.25, 0.03, 0.7, [-0.19, 1.185, -0.11], "clayDark");    // drip tray, sloped to the spout
  tray.rotation.z = 0.02;
  secondary.add(tray);
  stage.registerPart("secondary_hx", secondary, { anchor: [XLH, (SEC_Y[0] + SEC_Y[1]) / 2, 0.35], accent: "teal" }); // on the left header

  /* ---------------------------------------------------------------- hot water out, with its temperature sensor */
  const hotOut = new THREE.Group(); hotOut.name = "part_hot_out";
  hotOut.add(tube(route(HOT), 0.05, "clayMid", { metalness: 0.35 }));
  hotOut.add(rod(0.075, 0.16, [XH, -1.48, ZT], "y", "clayDark"));            // shut-off valve
  hotOut.add(rod(0.02, 0.16, [XH, -1.48, ZT + 0.12], "z"));
  hotOut.add(plate(0.2, 0.035, 0.035, [XH, -1.48, ZT + 0.2], "graphite"));
  stage.registerPart("hot_out", hotOut, { anchor: [XH, -0.9, ZT + 0.05], accent: "ember" });

  const tempSensor = new THREE.Group(); tempSensor.name = "part_temp_sensor";
  tempSensor.add(rod(0.08, 0.12, [XH, 0.15, ZT], "y", "clayDark"));          // clamp on the hot pipe
  tempSensor.add(plate(0.09, 0.09, 0.09, [XH + 0.11, 0.15, ZT], "graphite"));
  // its lead drops straight down just behind the hot pipe, then runs under the fan to the control board
  tempSensor.add(tube(smooth([[XH + 0.15, 0.15, ZT], [-0.76, 0.1, 0.05], [-0.78, -0.05, -0.25], [-0.78, -0.6, -0.25], [-0.78, -1.15, -0.25], [-0.6, -1.24, -0.42], [0.1, -1.24, -0.56], [0.32, -1.04, -0.56]], 0.05), 0.013, "graphite"));
  stage.registerPart("temp_sensor", tempSensor, { anchor: [XH, 0.15, ZT + 0.08], accent: "orange" });

  /* ---------------------------------------------------------------- plastic vent pipes through the wall */
  const exhaust = new THREE.Group(); exhaust.name = "part_exhaust_vent";
  exhaust.add(rod(0.16, 0.14, [EX_X, 1.74, VENT_Z], "y", "clayDark"));       // outlet from the casing to the top
  exhaust.add(clearPipe(route(ventCorners(EX_X, -1.72), 0.22, 0.05), 0.15));
  stage.registerPart("exhaust_vent", exhaust, { anchor: [EX_X, 2.02, VENT_Z + 0.15], accent: "gold" });

  const intake = new THREE.Group(); intake.name = "part_air_intake";
  intake.add(clearPipe(route(ventCorners(IN_X, -1.72), 0.22, 0.05), 0.15));
  const airPts = [
    ...route(ventCorners(IN_X, -2.5), 0.22, 0.08).reverse(),
    ...smooth([[IN_X, 1.8, VENT_Z], [0.98, 1.5, -0.2], [1.1, 1.15, -0.3], [1.1, 0.3, -0.3], [1.1, -0.5, -0.3], [1.02, -0.98, -0.3], [0.75, -1.17, -0.25], [0.2, -1.2, -0.12], [-0.15, -1.12, 0.2], [-0.36, -0.95, 0.33], [FX, FY, 0.22], [FX, FY, 0.04]], 0.08).slice(1),
  ];
  const intakeAir = flowRibbon({ curves: [arr(airPts)], radius: 0.03, color: FLOW.freshAir, speed: 1.3 / pathLength(airPts), particleCount: 14, opacity: 0.7 });
  intake.add(intakeAir.group);
  stage.registerPart("air_intake", intake, { anchor: [IN_X, 2.02, VENT_Z + 0.15], accent: "teal" });

  /* ---------------------------------------------------------------- condensate spout, trap and drain */
  const condensate = new THREE.Group(); condensate.name = "part_condensate";
  const DRAIN_A = smooth([[-0.8, 1.17, -0.3], [-0.86, 1.13, -0.25], [DX, 1.0, -0.12], [DX, 0.8, DZ], [DX, 0.2, DZ], [DX, -0.92, DZ]], 0.05);
  const DRAIN_B = route([[DX, -1.08, DZ], [DX, -1.45, DZ, 0.06], [DX, -1.45, -0.9]], 0.06, 0.04);
  condensate.add(rod(0.05, 0.07, [-0.84, 1.17, -0.3], "x", "clayDark"));     // spout at the low end of the tray
  condensate.add(tube(DRAIN_A, 0.03, "clayMid", { roughness: 0.4 }));
  condensate.add(plate(0.14, 0.2, 0.13, [DX, -1.0, DZ], "clayDark"));        // trap
  condensate.add(tube(DRAIN_B, 0.03, "clayMid", { roughness: 0.4 }));
  const dripPts = [...DRAIN_A, ...DRAIN_B].filter((_, i) => i % 2 === 0);
  const drip = flowRibbon({ curves: [dripPts.map((p) => [p.x, p.y, p.z + 0.05])], radius: 0.014, color: CONDENSATE, speed: 0.14, particleCount: 8, opacity: 0.42 });
  condensate.add(drip.group);
  stage.registerPart("condensate", condensate, { anchor: [DX, -1.0, DZ + 0.07], accent: "teal" });

  /* ---------------------------------------------------------------- water: cold in, heated in the tubes, hot out */
  const waterPts = route(WATER, 0.09, 0.05);
  const total = pathLength(waterPts);
  const sPass1 = along(waterPts, [0.55, PASS_Y[0], ZT]), sPassEnd = along(waterPts, [-0.72, PASS_Y[2], ZT]);
  const WSPEED = 1.5;                                                         // units per second at full flow
  const coldPts = cut(waterPts, 0, sPass1 + 0.35, RIB);
  const heatPts = cut(waterPts, sPass1 - 1.15, sPassEnd + 0.75, RIB);
  const hotPts = cut(waterPts, sPassEnd - 0.85, total, RIB);
  const lenOf = (pts) => pathLength(pts.map(V));
  const waterCold = flowRibbon({ curves: [coldPts], radius: 0.024, color: FLOW.coldWater, speed: WSPEED / lenOf(coldPts), particleCount: 26, opacity: 0.85 });
  const waterHeat = flowRibbon({ curves: [heatPts], radius: 0.024, color: FLOW.hotWater, colorStops: { start: FLOW.coldWater, mid: FLOW.coldWater, end: FLOW.hotWater, midAt: 0.44 }, speed: WSPEED / lenOf(heatPts), particleCount: 26, opacity: 0.85 });
  const waterHot = flowRibbon({ curves: [hotPts], radius: 0.024, color: FLOW.hotWater, speed: WSPEED / lenOf(hotPts), particleCount: 18, opacity: 0.85 });
  const waterGroup = new THREE.Group(); waterGroup.add(waterCold.group, waterHeat.group, waterHot.group);
  stage.registerPart("water_flow", waterGroup, { anchor: [-0.2, PASS_Y[1], ZT + 0.09], accent: "cobalt" });

  /* ---------------------------------------------------------------- gas: from the wall, through the valve, along the manifold */
  const gasCurves = [-0.62, 0.62].map((end) => cut(route(gasPath(end), 0.09, 0.05), 0, 99, RIB));
  const gasFlow = flowRibbon({ curves: gasCurves, radius: 0.022, color: FLOW.gas, speed: 1.0 / lenOf(gasCurves[0]), particleCount: 20, opacity: 0.85 });
  stage.registerPart("gas_flow", gasFlow.group, { anchor: [GX, -0.56, GZ + 0.09], accent: "gold" });

  /* ---------------------------------------------------------------- exhaust: hot off the flames, cooled by the time it leaves */
  const ventOut = route(ventCorners(EX_X, -2.5), 0.22, 0.08);
  // each strand keeps to a gap between the rows of secondary tubes (rows at Z 0.29, 0 and -0.3)
  const flueCurves = [[0.35, 0.14], [-0.05, -0.15], [-0.45, -0.4]].map(([x0, z]) => arr([
    ...smooth([[x0, 0.12, z], [x0, 0.55, z], [x0, 0.98, z], [x0 + 0.1, 1.1, z], [0.42, 1.12, z], [0.55, 1.17, z], [0.58, 1.28, z], [0.52, 1.41, z], [0.3, 1.43, z], [-0.3, 1.43, z], [-0.47, 1.5, z], [-0.53, 1.6, z], [EX_X, 1.67, (z + VENT_Z) / 2], [EX_X, 1.8, VENT_Z]], 0.08),
    ...ventOut.slice(1),
  ]));
  const flue = flowRibbon({ curves: flueCurves, radius: 0.032, color: EXHAUST_COOL, colorStops: { start: EXHAUST_HOT, mid: EXHAUST_HOT, end: EXHAUST_COOL, midAt: 0.42 }, speed: 0.22, particleCount: 30, opacity: 0.85 });
  stage.registerPart("flue_flow", flue.group, { anchor: [0.58, 1.25, 0.14], accent: "ember" });

  const speedOf = (k) => 0.25 + 1.5 * k;
  return sceneHandle(stage, (d, sim, t) => {
    const flame = Number(sim.flameNorm ?? 0.45), fanK = Number(sim.fanNorm ?? 0.64), flow = Number(sim.flowNorm ?? 0.32), warm = Number(sim.warmNorm ?? 1);
    const firing = flame > 0.01, flowing = flow > 0.001;
    wheel.rotation.z -= d * (firing ? 3 + 15 * fanK : 0);
    flames.forEach((g) => {
      const k = flame * (0.92 + 0.1 * Math.sin(t * 13 + g.userData.phase));
      g.visible = firing;
      g.scale.set(0.8 + 0.3 * k, 0.28 + 1.0 * k, 0.8 + 0.3 * k);
    });
    lamp.visible = firing;
    // the water only turns red-orange as far as the burner has actually warmed it
    const heated = mix(FLOW.coldWater, FLOW.hotWater, warm * warm);
    const water = { speedScale: flowing ? speedOf(flow) : 0, opacityScale: flowing ? 0.75 + 0.35 * flow : 0.05 };
    waterCold.update(d, water);
    waterHeat.update(d, { ...water, colorHex: heated });
    waterHot.update(d, { ...water, colorHex: heated });
    gasFlow.update(d, { speedScale: 0.4 + 0.9 * flame, opacityScale: firing ? 0.6 + 0.5 * flame : 0.03 });
    flue.update(d, { speedScale: 0.4 + 0.9 * flame, opacityScale: firing ? 0.55 + 0.6 * flame : 0.03 });
    intakeAir.update(d, { speedScale: 0.3 + 0.9 * fanK, opacityScale: firing ? 0.7 + 0.4 * fanK : 0.05 });
    drip.update(d, { speedScale: 0.8, opacityScale: firing ? 1 : 0.04 });
  });
}

globalThis.STUDIO_SCENE = { mount };
