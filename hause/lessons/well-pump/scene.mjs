import * as THREE from "three";
import { baseMount, createStudioStage, cutawayCylinder, flowRibbon, gasVolume, pipe } from "lesson-engine";
import { FLOW, glow, plate, rod, sceneHandle, solid } from "../_shared/scene-kit.mjs";

/**
 * Private well water system for an acreage, drawn as one section through the yard and the basement wall.
 *
 * VERIFIED_ARCHITECTURE (one common layout; makers and installers differ, see the Evidence limits):
 *   - Yard (left): a drilled well lined with steel casing. The casing stands a little above the ground and is
 *     closed with a vented well cap. Its lower end is a slotted screen in a water-bearing layer (the aquifer),
 *     drawn here as sand and gravel; many wells in rock have an open hole there instead. Water stands in the
 *     casing up to the static water level.
 *   - A submersible pump hangs near the bottom of the well, just above the screen: the sealed motor below, the
 *     intake in the middle and the pump stages above. Water comes in through the screen below the motor and
 *     flows up past it to the intake, which keeps the motor cool. The pump pushes water up the drop pipe.
 *   - Well below the frost line the drop pipe turns through a pitless adapter: a fitting that passes through the
 *     side of the casing, so the water leaves the well underground. The buried water line runs from there in a
 *     trench to the house and enters through a sleeve in the foundation wall.
 *   - The pump's power cable runs down inside the casing beside the drop pipe. At the top it leaves through the
 *     well cap, runs down the outside of the casing to the trench, lies beside the water line and enters through
 *     the same sleeve.
 *   - Basement (right): the line feeds a horizontal tank tee, and the tee feeds the bottom of a bladder pressure
 *     tank. Along the tee, in flow order: the pressure switch, the pressure gauge, the relief valve (its
 *     discharge pipe ends just above the floor), the house supply riser (with a shut-off valve and a union; it
 *     turns back to the basement wall and runs up it), then the elbow that rises into the port in the bottom of
 *     the tank. The pressure switch is wired to the pump cable and to
 *     a cable from the house panel.
 *   - The tank is drawn cut open: the water is inside a rubber bladder at the bottom, the air charge fills the
 *     rest of the steel shell above it, with the air valve on top. The tank is drawn larger than 120 L.
 *   - The close-up steps cut the basement walls, the house supply riser and the panel cable at one height,
 *     the top of the cut walls, shown by a flat cut face on the pipe and the cable where they meet the wall top.
 *   - Canonical numbers used by the model: pump 40 L/min, cut-in 280 kPa, cut-out 420 kPa, relief 520 kPa,
 *     tank 120 L with a 265 kPa air charge when healthy; healthy tank 36.5 L of water at cut-out and 4.9 L at
 *     cut-in; the waterlogged tank (100 kPa charge) 75.4 L and 58.5 L.
 *   - Colours follow the house model: water in pipes cold-water blue, groundwater drain blue, electricity yellow.
 *
 * Animation: the scene plays the model's on and off cycle on a shortened clock. The share of each cycle the pump
 * runs is the model's; one full cycle lasts a few seconds, faster when the model gives more starts an hour.
 *
 * Coordinates: 1 unit is about 1 m near the surface; below the trench the depths are compressed, so the well is
 * drawn much shorter than a real one and the water-bearing layer and the static water level sit far closer to the
 * surface, and to the basement floor, than they would. Y is up, the ground surface is at Y 0. The section is cut through the well, the trench and the tank, in the
 * plane Z 0; the camera looks from +Z. The yard soil's cut face is at Z -0.25, behind the well and the line.
 * The yard runs X -4.1..1.0, the foundation wall X 1.0..1.25, the basement X 1.25..3.6 with its floor at Y -2.65.
 */

const CAMERA_PRESETS = {
  hero: { position: [1.6, 1.4, 11], target: [0.1, -2.35, 0], zoom: 0.53 },
  well: { position: [-0.4, 1.2, 11], target: [-1.3, -2.8, 0], zoom: 0.54 },
  frost: { position: [1.4, 1.8, 11], target: [-0.5, -2.6, 0], zoom: 0.54 },
  tank: { position: [4.6, 1.2, 10], target: [2.45, -2.15, 0], zoom: 1.1 },
  switch: { position: [3.9, 1.0, 10], target: [2.2, -2.2, 0], zoom: 1.1 },
  tryit: { position: [4.4, 1.2, 10], target: [2.15, -2.06, 0], zoom: 1.0 },
};

/* ------------------------------------------------------------------ fixed positions */

const WELL = { x: -2.45, r: 0.17, ri: 0.15, top: 0.45, bottom: -4.4 };
const SCREEN_TOP = -3.96, STATIC_Y = -2.55;           // the screen sits below the pump motor; the pump hangs well under the water
const SOIL = { x0: -3.45, x1: 1.0, z0: -1.6, z1: -0.25, bottom: -4.55 };
const AQ_TOP = -3.05, TILL_TOP = -0.3, FROST_Y = -1.8;
const LINE_Y = -2.4, CABLE_Y = -2.29;
const DROP_X = WELL.x - 0.03;
const PIT_X = WELL.x + 0.36;                        // outer end of the pitless adapter, where the buried line starts
const WALL = { x0: 1.0, x1: 1.25, top: 0.3, zf: 0.45 };
const FLOOR_Y = -2.65, ROOM_X1 = 3.75;
const SWITCH_X = 1.78, GAUGE_X = 2.03, RELIEF_X = 2.25, RISER_X = 2.47;
const CUT_Y = -1.05;                                 // close-up steps cut the basement walls, riser and cable here
const UNION_Y = -1.55;                               // union on the house supply
const OFF_Y = -1.36;                                 // the house supply turns back to the wall here
const BACK_Z = SOIL.z0 + 0.2;                        // face of the basement back wall
const RISER_Z = BACK_Z + 0.06;                       // the house supply runs up the back wall at this depth
const BOX = { x: SWITCH_X + 0.05, y: -1.5 };         // electrical box on the back wall, for the power from the house panel
const TANK = { x: 3.0, z: 0, r: 0.36, y0: -2.15, y1: -0.95 };
const PORT_Y = TANK.y0 - 0.07;                       // bottom of the water port under the tank
const PY = -3.8;                                     // bottom of the pump motor, above the screen
const OPEN = 130, START = 125;                      // every cutaway opening: 130 degrees wide, centred on the camera (+Z)

/* ------------------------------------------------------------------ small helpers */

// Rounds each corner of a polyline, so a pipe drawn through the points gets neat elbows.
function route(pts, f = 0.1) {
  const out = [pts[0]];
  for (let i = 1; i < pts.length - 1; i++) {
    const p = new THREE.Vector3(...pts[i]);
    const a = new THREE.Vector3(...pts[i - 1]).sub(p), b = new THREE.Vector3(...pts[i + 1]).sub(p);
    const fa = Math.min(f, a.length() * 0.3), fb = Math.min(f, b.length() * 0.3);
    const pa = p.clone().addScaledVector(a.normalize(), fa), pb = p.clone().addScaledVector(b.normalize(), fb);
    const pa2 = p.clone().addScaledVector(a, fa * 2), pb2 = p.clone().addScaledVector(b, fb * 2);
    const mid = pa.clone().multiplyScalar(0.25).addScaledVector(p, 0.5).addScaledVector(pb, 0.25);
    out.push(pa2.toArray(), pa.toArray(), mid.toArray(), pb.toArray(), pb2.toArray());
  }
  out.push(pts[pts.length - 1]);
  return out;
}
const shift = (pts, dx, dy, dz) => pts.map(([x, y, z]) => [x + dx, y + dy, z + dz]);
// Resamples a polyline at even steps along its length, so a flow ribbon's fade and particles spread evenly.
function even(pts, step = 0.04) {
  const v = pts.map((p) => new THREE.Vector3(...p));
  const cum = [0];
  for (let i = 1; i < v.length; i++) cum.push(cum[i - 1] + v[i].distanceTo(v[i - 1]));
  const total = cum[cum.length - 1], n = Math.max(2, Math.round(total / step));
  const out = [];
  for (let k = 0, i = 1; k <= n; k++) {
    const s = (k / n) * total;
    while (i < v.length - 1 && cum[i] < s) i++;
    const seg = Math.max(1e-9, cum[i] - cum[i - 1]);
    out.push(v[i - 1].clone().lerp(v[i], Math.min(1, Math.max(0, (s - cum[i - 1]) / seg))).toArray());
  }
  return out;
}
// Cables and conduit stay dark charcoal in both themes: they sit on the pale soil and wall, not on the page ground.
function keepDark(obj, shadow = true) {
  obj.traverse((o) => {
    if (!o.isMesh) return;
    o.userData.keepDark = true;
    if (o.material) o.material.userData.keepDark = true;
    if (!shadow) o.castShadow = false;
  });
  return obj;
}
const tube = (pts, r, tone = "clayMid", extra = {}) =>
  pipe({ points: route(pts), r, tone, flanges: false, tubularSegments: Math.max(40, pts.length * 30), radialSegments: 14, ...extra });
// a soil layer: a block behind the cut face, tinted, whose front face is the cut
const soil = (x0, x1, y0, y1, tint, z0 = SOIL.z0, z1 = SOIL.z1) =>
  plate(x1 - x0, y1 - y0, z1 - z0, [(x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2], "clayLight", { tintHex: tint, lockColor: true, bevel: 0.004 });

export function mount(canvas, ctx = {}) {
  const stage = createStudioStage(canvas, {
    theme: ctx.theme === "dark" ? "dark" : "light",
    frustumSize: 4.8,
    cameraPresets: CAMERA_PRESETS,
    initialCamera: "hero",
    pixelRatioCap: 2,
  });
  const ground0 = baseMount({ y: SOIL.bottom - 0.02, radius: 4.6 });
  ground0.position.x = 0.1;
  stage.root.add(ground0);


  /* ---------------------------------------------------------------- the ground, cut open */
  const ground = new THREE.Group(); ground.name = "part_ground";
  ground.add(soil(SOIL.x0, SOIL.x1, -0.07, 0, 0xa7b98c));                       // grass and topsoil
  ground.add(soil(SOIL.x0, SOIL.x1, TILL_TOP, -0.07, 0xc2ab8c));                // dark topsoil
  ground.add(soil(SOIL.x0, SOIL.x1, AQ_TOP, TILL_TOP, 0xd9c9ad));               // clay till
  ground.add(soil(SOIL.x0, SOIL.x1, SOIL.bottom, AQ_TOP, 0xb3c3cf));            // sand and gravel that hold water
  // under the basement: the same layers, cut flush with the floor slab and the wall
  ground.add(soil(WALL.x0, ROOM_X1, AQ_TOP, -2.95, 0xd9c9ad, SOIL.z0, WALL.zf));
  ground.add(soil(WALL.x0, ROOM_X1, SOIL.bottom, AQ_TOP, 0xb3c3cf, SOIL.z0, WALL.zf));
  // pebbles on the cut face of the water-bearing layer (a fixed pattern, so every view is the same)
  const pebbleGeo = new THREE.SphereGeometry(1, 10, 8);
  const pebbleMat = new THREE.MeshStandardMaterial({ color: 0x8e9ba6, roughness: 0.9 });
  pebbleMat.userData.keepDark = true;
  const pebbles = new THREE.Group();
  let seed = 7;
  const rnd = () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; };
  for (let i = 0; i < 90; i++) {
    let x = SOIL.x0 + 0.1 + rnd() * (SOIL.x1 - SOIL.x0 - 0.2);
    if (Math.abs(x - WELL.x) < 0.26) x += 0.55;
    const s = 0.025 + rnd() * 0.03;
    const m = new THREE.Mesh(pebbleGeo, pebbleMat);
    m.position.set(x, SOIL.bottom + 0.08 + rnd() * (AQ_TOP - SOIL.bottom - 0.16), SOIL.z1 + 0.004);
    m.scale.set(s * 1.3, s, s * 0.5);
    pebbles.add(m);
  }
  ground.add(pebbles);
  stage.registerPart("ground", ground, { anchor: [-3.8, -1.0, SOIL.z1], accent: "teal" });

  // frost line: a row of dashes on the cut face
  const frost = new THREE.Group(); frost.name = "part_frost_line";
  for (let x = SOIL.x0 + 0.12; x < SOIL.x1 - 0.1; x += 0.28) frost.add(plate(0.16, 0.03, 0.02, [x, FROST_Y, SOIL.z1 + 0.012], "clayDark"));
  stage.registerPart("frost_line", frost, { anchor: [-1.0, FROST_Y, SOIL.z1 + 0.02], accent: "cobalt" });

  /* ---------------------------------------------------------------- casing, screen and cap */
  const casing = new THREE.Group(); casing.name = "part_casing";
  const casingCut = cutawayCylinder({ axis: "y", x0: SCREEN_TOP, length: WELL.top - SCREEN_TOP, rOuter: WELL.r, rInner: WELL.ri, openDeg: OPEN, startDeg: START, tone: "clayMid", metalness: 0.35, roughness: 0.45 });
  casingCut.position.set(WELL.x, 0, 0);
  casing.add(casingCut);
  // the screen: a slotted length at the bottom, drawn as rings with gaps between them
  for (let y = WELL.bottom + 0.03; y < SCREEN_TOP; y += 0.075) {
    const ringCut = cutawayCylinder({ axis: "y", x0: y, length: 0.04, rOuter: WELL.r - 0.005, rInner: WELL.ri, openDeg: OPEN, startDeg: START, tone: "clayLight", segments: 48 });
    ringCut.position.set(WELL.x, 0, 0);
    casing.add(ringCut);
  }
  [-0.13, 0.13].forEach((dx) => casing.add(plate(0.025, SCREEN_TOP - WELL.bottom, 0.025, [WELL.x + dx, (SCREEN_TOP + WELL.bottom) / 2, -0.07], "clayLight")));
  casing.add(rod(WELL.r, 0.03, [WELL.x, WELL.bottom - 0.015, 0], "y", "clayMid"));          // plug at the bottom
  casing.add(rod(WELL.r + 0.035, 0.09, [WELL.x, WELL.top + 0.045, 0], "y", "clayLight"));   // well cap
  casing.add(rod(0.06, 0.06, [WELL.x - 0.08, WELL.top + 0.12, 0], "y", "clayDark"));        // screened vent
  stage.registerPart("casing", casing, { anchor: [WELL.x - WELL.r, -0.9, 0.06], accent: "teal" });

  /* ---------------------------------------------------------------- water in the well */
  const wellWater = new THREE.Group(); wellWater.name = "part_well_water";
  const column = gasVolume({ height: STATIC_Y - WELL.bottom, radius: WELL.ri - 0.01, y0: WELL.bottom, openDeg: OPEN, startDeg: START, color: FLOW.drain, opacity: 0.32 });
  column.group.position.set(WELL.x, 0, 0);
  wellWater.add(column.group);
  stage.registerPart("well_water", wellWater, { anchor: [WELL.x - 0.1, STATIC_Y - 0.05, 0.1], accent: "cobalt" });

  /* ---------------------------------------------------------------- submersible pump */
  const pump = new THREE.Group(); pump.name = "part_pump";
  pump.add(rod(0.085, 0.42, [DROP_X, PY + 0.21, 0], "y", "clayMid", { metalness: 0.45, roughness: 0.35 }));   // sealed motor
  pump.add(solid(new THREE.SphereGeometry(0.085, 20, 10, 0, Math.PI * 2, Math.PI / 2, Math.PI / 2).translate(DROP_X, PY + 0.00, 0), "clayMid"));
  pump.add(rod(0.07, 0.1, [DROP_X, PY + 0.47, 0], "y", "clayDark"));                                      // intake
  pump.add(rod(0.08, 0.4, [DROP_X, PY + 0.72, 0], "y", "clayLight", { metalness: 0.45, roughness: 0.35 }));  // pump stages
  [PY + 0.59, PY + 0.69, PY + 0.79, PY + 0.87].forEach((y) => { const m = solid(new THREE.TorusGeometry(0.08, 0.008, 8, 32).rotateX(Math.PI / 2), "clayDark"); m.position.set(DROP_X, y, 0); pump.add(m); });
  pump.add(solid(new THREE.CylinderGeometry(0.045, 0.08, 0.06, 24).translate(DROP_X, PY + 0.95, 0), "clayMid")); // discharge head
  stage.registerPart("pump", pump, { anchor: [DROP_X - 0.085, PY + 0.35, 0.04], accent: "orange" });

  /* ---------------------------------------------------------------- drop pipe and pitless adapter */
  const drop = new THREE.Group(); drop.name = "part_drop_pipe";
  const DROP = [[DROP_X, PY + 0.98, 0], [DROP_X, LINE_Y, 0], [WELL.x + 0.1, LINE_Y, 0]];
  drop.add(tube(DROP, 0.035, "clayLight", { roughness: 0.45 }));
  stage.registerPart("drop_pipe", drop, { anchor: [DROP_X - 0.03, -2.6, 0.03], accent: "orange" });

  const pitless = new THREE.Group(); pitless.name = "part_pitless";
  pitless.add(plate(0.05, 0.2, 0.13, [WELL.x + 0.125, LINE_Y, 0], "clayDark"));                       // slide body on the inside wall
  pitless.add(rod(0.045, 0.28, [WELL.x + 0.24, LINE_Y, 0], "x", "clayMid"));                            // through the casing
  pitless.add(plate(0.035, 0.24, 0.22, [WELL.x + WELL.r + 0.017, LINE_Y, 0], "clayDark"));              // saddle clamped to the outside
  pitless.add(rod(0.06, 0.08, [PIT_X - 0.03, LINE_Y, 0], "x", "clayDark"));                             // outlet fitting
  stage.registerPart("pitless", pitless, { anchor: [WELL.x + 0.11, LINE_Y - 0.04, 0.066], accent: "orange" });

  /* ---------------------------------------------------------------- buried water line */
  const line = new THREE.Group(); line.name = "part_water_line";
  line.add(rod(0.04, WALL.x1 - 0.03 - PIT_X + 0.02, [(WALL.x1 - 0.03 + PIT_X) / 2, LINE_Y, 0], "x", "clayMid", { roughness: 0.5 }));
  stage.registerPart("water_line", line, { anchor: [-0.5, LINE_Y, 0.04], accent: "cobalt" });

  /* ---------------------------------------------------------------- pump power cable, well to the wall */
  const cable = new THREE.Group(); cable.name = "part_cable";
  const CX = WELL.x + 0.08, CZ = 0.05, OUT_X = WELL.x + 0.44;
  const CABLE = [
    [DROP_X + 0.07, PY + 0.35, 0.03], [CX, PY + 0.6, CZ], [CX, LINE_Y - 0.04, CZ], [CX, WELL.top + 0.12, CZ], [CX, WELL.top + 0.2, CZ],
    [OUT_X, WELL.top + 0.2, CZ], [OUT_X, 0.0, CZ], [OUT_X, CABLE_Y, CZ], [WALL.x0 + 0.02, CABLE_Y, CZ],
  ];
  cable.add(keepDark(tube(CABLE, 0.014, "graphite", { roughness: 0.6 })));
  cable.add(rod(0.03, 0.05, [CX, WELL.top + 0.1, CZ], "y", "clayDark"));                                // grommet in the cap
  cable.add(rod(0.028, WELL.top + 0.1, [OUT_X, (WELL.top + 0.1) / 2, CZ], "y", "clayDark"));          // conduit down into the ground
  stage.registerPart("cable", cable, { anchor: [OUT_X, -0.6, CZ + 0.02], accent: "gold" });

  /* ---------------------------------------------------------------- the house: foundation wall, footing, floor */
  // Split at CUT_Y: the close-up steps show only the lower part, as if the walls were cut away above.
  const house = new THREE.Group(); house.name = "part_house";
  const zMid = (SOIL.z0 + WALL.zf) / 2, zLen = WALL.zf - SOIL.z0;
  house.add(plate(WALL.x1 - WALL.x0, CUT_Y - FLOOR_Y + 0.1, zLen, [(WALL.x0 + WALL.x1) / 2, (CUT_Y + FLOOR_Y - 0.1) / 2, zMid], "clayMid"));
  house.add(plate(0.7, 0.2, zLen, [WALL.x0 + 0.17, FLOOR_Y - 0.2, zMid], "clayMid"));                   // footing
  house.add(plate(ROOM_X1 - WALL.x1, 0.1, zLen, [(WALL.x1 + ROOM_X1) / 2, FLOOR_Y - 0.05, zMid], "clayLight"));  // floor slab
  house.add(plate(ROOM_X1 - WALL.x0, 0.2, zLen, [(WALL.x0 + ROOM_X1) / 2, -2.85, zMid], "clayLight", { tintHex: 0xc9c3b6, lockColor: true })); // gravel under the slab
  house.add(plate(ROOM_X1 - WALL.x1, CUT_Y - FLOOR_Y, 0.2, [(WALL.x1 + ROOM_X1) / 2, (CUT_Y + FLOOR_Y) / 2, SOIL.z0 + 0.1], "clayMid")); // back wall
  // sleeve through the wall for the line and the cable
  house.add(rod(0.095, WALL.x1 - WALL.x0 + 0.06, [(WALL.x0 + WALL.x1) / 2, LINE_Y + 0.05, 0], "x", "clayDark"));
  stage.registerPart("house", house, { anchor: [WALL.x0, -1.6, 0.3], accent: "cobalt" });

  // the walls above the cut, the main floor, and the pipe and cable that run up into it
  const upper = new THREE.Group(); upper.name = "part_house_upper";
  upper.add(plate(WALL.x1 - WALL.x0, WALL.top - CUT_Y, zLen, [(WALL.x0 + WALL.x1) / 2, (WALL.top + CUT_Y) / 2, zMid], "clayMid"));
  upper.add(plate(ROOM_X1 - WALL.x1, WALL.top - CUT_Y, 0.2, [(WALL.x1 + ROOM_X1) / 2, (WALL.top + CUT_Y) / 2, SOIL.z0 + 0.1], "clayMid"));
  upper.add(plate(ROOM_X1 - WALL.x0, 0.14, 0.5, [(WALL.x0 + ROOM_X1) / 2, WALL.top + 0.07, SOIL.z0 + 0.25], "clayLight"));      // main floor, back strip
  upper.add(plate(0.3, 0.12, zLen, [WALL.x0 + 0.13, WALL.top + 0.06, zMid], "clayLight", { tintHex: 0xd8c3a0, lockColor: true })); // sill plate
  // the house supply carries on straight up the back wall to the main floor
  upper.add(rod(0.035, WALL.top - CUT_Y + 0.01, [RISER_X, (WALL.top + CUT_Y - 0.01) / 2, RISER_Z], "y", "clayLight", { metalness: 0.25 }));
  upper.add(rod(0.06, 0.04, [RISER_X, WALL.top - 0.01, RISER_Z], "y", "clayDark"));                    // collar at the floor
  const PANEL_UP = [[BOX.x, CUT_Y - 0.01, BACK_Z + 0.03], [BOX.x, WALL.top, BACK_Z + 0.03]];
  upper.add(keepDark(tube(PANEL_UP, 0.014, "graphite", { roughness: 0.6 }), false));
  stage.registerPart("house_upper", upper, { anchor: [ROOM_X1 - 0.3, WALL.top + 0.14, SOIL.z0 + 0.3], accent: "cobalt" });

  /* ---------------------------------------------------------------- tank tee, house riser and piping */
  const tee = new THREE.Group(); tee.name = "part_tee";
  const TEE_END = TANK.x - 0.24;
  // the tee runs along the floor, then an elbow rises into the water port in the bottom of the tank
  tee.add(tube([[WALL.x1 - 0.03, LINE_Y, 0], [TEE_END + 0.06, LINE_Y, 0], [TANK.x, LINE_Y, 0], [TANK.x, PORT_Y + 0.03, 0]], 0.04, "clayLight", { metalness: 0.25 }));
  tee.add(rod(0.07, 0.05, [TEE_END, LINE_Y, 0], "x", "clayDark"));                                     // grommet where it enters the tank stand
  [SWITCH_X, GAUGE_X, RELIEF_X, RISER_X].forEach((x) => tee.add(rod(0.058, 0.09, [x, LINE_Y, 0], "x", "clayDark"))); // tee fittings
  // the house supply: up through a shut-off valve and a union, back to the wall, then straight up the wall
  // to the cut, level with the top of the cut walls and the panel cable beside it
  tee.add(tube([[RISER_X, LINE_Y, 0], [RISER_X, OFF_Y, 0], [RISER_X, OFF_Y, RISER_Z], [RISER_X, CUT_Y, RISER_Z]], 0.035, "clayLight", { metalness: 0.25 }));
  tee.add(plate(0.1, 0.12, 0.1, [RISER_X, -1.75, 0], "clayDark"));                                     // shut-off valve
  tee.add(plate(0.04, 0.03, 0.18, [RISER_X, -1.67, 0.08], "clayLight"));                               // its handle, in line (open)
  tee.add(rod(0.055, 0.07, [RISER_X, UNION_Y, 0], "y", "clayDark"));                                   // union
  stage.registerPart("tee", tee, { anchor: [RISER_X - 0.035, -2.05, 0.04], accent: "cobalt" });

  // close-ups only: the riser and the panel cable end at a flat cut face, level with the cut walls
  const stubs = new THREE.Group(); stubs.name = "part_stubs";
  stubs.add(rod(0.036, 0.012, [RISER_X, CUT_Y + 0.006, RISER_Z], "y", "clayLight"));                   // flat cut face of the pipe wall
  const bore = new THREE.Mesh(new THREE.CylinderGeometry(0.026, 0.026, 0.016, 24), new THREE.MeshStandardMaterial({ color: FLOW.coldWater, roughness: 0.4 }));
  bore.position.set(RISER_X, CUT_Y + 0.006, RISER_Z); stubs.add(bore);                                 // the water inside, seen in section
  stubs.add(rod(0.022, 0.016, [BOX.x, CUT_Y, BACK_Z + 0.03], "y", "clayLight"));                     // cut face of the cable
  stage.registerPart("stubs", stubs, { anchor: [RISER_X, CUT_Y, RISER_Z + 0.04], accent: "cobalt" });

  /* ---------------------------------------------------------------- pressure tank, cut open */
  const tank = new THREE.Group(); tank.name = "part_tank";
  const H = TANK.y1 - TANK.y0;
  const shell = cutawayCylinder({ axis: "y", x0: TANK.y0, length: H, rOuter: TANK.r, rInner: TANK.r - 0.016, openDeg: OPEN, startDeg: START, tone: "clayMid", metalness: 0.2, roughness: 0.45 });
  shell.position.set(TANK.x, 0, TANK.z);
  tank.add(shell);
  const top = solid(new THREE.SphereGeometry(TANK.r, 36, 10, 0, Math.PI * 2, 0, Math.PI / 2).scale(1, 0.3, 1), "clayMid");
  top.position.set(TANK.x, TANK.y1, TANK.z); tank.add(top);
  const bottomPlate = solid(new THREE.CylinderGeometry(TANK.r, TANK.r, 0.02, 36), "clayMid");
  bottomPlate.position.set(TANK.x, TANK.y0 + 0.01, TANK.z); tank.add(bottomPlate);
  // darker seams where the shell meets its top and bottom, so the tank's outline holds against the pale wall
  [TANK.y1, TANK.y0 + 0.01].forEach((y) => {
    const seam = solid(new THREE.TorusGeometry(TANK.r + 0.002, 0.009, 8, 64).rotateX(Math.PI / 2), "clayDark");
    seam.position.set(TANK.x, y, TANK.z); tank.add(seam);
  });
  const skirt = cutawayCylinder({ axis: "y", x0: FLOOR_Y, length: TANK.y0 - FLOOR_Y, rOuter: 0.24, rInner: 0.225, openDeg: OPEN, startDeg: START, tone: "clayMid" });
  skirt.position.set(TANK.x, 0, TANK.z);
  tank.add(skirt);
  tank.add(rod(0.058, 0.07, [TANK.x, PORT_Y + 0.035, 0], "y", "clayDark"));                           // water port in the bottom
  tank.add(rod(0.085, 0.014, [TANK.x, TANK.y0 - 0.006, 0], "y", "clayMid"));                          // its flange on the tank
  tank.add(rod(0.018, 0.08, [TANK.x, TANK.y1 + 0.12, 0], "y", "clayDark"));                           // air valve on top
  tank.add(rod(0.026, 0.03, [TANK.x, TANK.y1 + 0.17, 0], "y", "clayMid"));                            // its cap
  stage.registerPart("tank", tank, { anchor: [TANK.x + 0.2, TANK.y1 - 0.1, 0.22], accent: "teal" });

  // water side: inside the rubber bladder at the bottom of the tank
  const bladder = new THREE.Group(); bladder.name = "part_bladder";
  const RB = TANK.r - 0.03, RUBBER = 0x4b5262;
  // the water: the same blue as the water flows, nearly opaque so it reads as one fluid with them
  const water = gasVolume({ height: 0.3, radius: RB - 0.012, y0: TANK.y0 + 0.02, openDeg: OPEN, startDeg: START, color: FLOW.coldWater, opacity: 0.9 });
  water.group.position.set(TANK.x, 0, TANK.z);
  water.group.traverse((o) => { if (o.isMesh) { o.material.emissiveIntensity = 0.12; o.material.userData.baseOpacity = 0.9; } });
  bladder.add(water.group);
  // the rubber bag: a thin wall cut open like the shell, closed by a rounded top that is cut open the same way
  const bagWall = cutawayCylinder({ axis: "y", x0: 0, length: 1, rOuter: RB, rInner: RB - 0.008, openDeg: OPEN, startDeg: START, tone: "clayMid", roughness: 0.85, segments: 60 });
  const bagScale = new THREE.Group(); bagScale.position.set(TANK.x, TANK.y0 + 0.02, TANK.z); bagScale.add(bagWall);
  bladder.add(bagScale);
  // a sphere's phi runs the other way round from the cutaway's angle: the solid part is phi 155 to 385 degrees
  const PHI0 = THREE.MathUtils.degToRad(180 - (START + 30) - (360 - OPEN) + 360), PHIL = THREE.MathUtils.degToRad(360 - OPEN);
  const bagTop = solid(new THREE.SphereGeometry(RB, 40, 10, PHI0, PHIL, 0, Math.PI / 2).scale(1, 0.55, 1), "clayMid", { roughness: 0.85, side: THREE.DoubleSide });
  // dark rubber, kept dark in both themes: it sits inside the pale tank, not on the dark ground
  [bagWall.userData.shellMesh, bagTop].forEach((m) => {
    m.material.color.setHex(RUBBER); m.material.userData.baseColorHex = RUBBER; m.material.userData.keepDark = true; m.userData.keepDark = true;
  });
  bagTop.position.set(TANK.x, TANK.y0 + 0.3, TANK.z);
  bladder.add(bagTop);
  // the water fills the bag right up into its rounded top
  const domeWaterMat = new THREE.MeshStandardMaterial({ color: FLOW.coldWater, emissive: FLOW.coldWater, emissiveIntensity: 0.12, roughness: 0.3, transparent: true, opacity: 0.9, depthWrite: false, side: THREE.DoubleSide });
  const domeWater = new THREE.Mesh(new THREE.SphereGeometry(RB - 0.012, 40, 10, PHI0, PHIL, 0, Math.PI / 2).scale(1, 0.53, 1), domeWaterMat);
  domeWater.renderOrder = 3;
  domeWater.position.copy(bagTop.position);
  bladder.add(domeWater);
  const bladderAnchor = new THREE.Vector3(TANK.x + 0.26, TANK.y0 + 0.1, 0.16);
  stage.registerPart("bladder", bladder, { anchor: bladderAnchor.toArray(), accent: "cobalt" });

  // air side: the trapped air above the bladder, in the steel shell
  const airPart = new THREE.Group(); airPart.name = "part_tank_air";
  const air = gasVolume({ height: 0.6, radius: TANK.r - 0.02, y0: 0, openDeg: OPEN, startDeg: START, color: 0xdfe6ef, opacity: 0.32 });
  air.group.position.set(TANK.x, 0, TANK.z);
  airPart.add(air.group);
  stage.registerPart("tank_air", airPart, { anchor: [TANK.x + 0.27, TANK.y1 - 0.22, 0.16], accent: "gold" });

  /* ---------------------------------------------------------------- pressure switch */
  const sw = new THREE.Group(); sw.name = "part_switch";
  sw.add(rod(0.02, 0.24, [SWITCH_X, LINE_Y + 0.14, 0], "y", "clayDark"));                             // stem from the tee
  sw.add(plate(0.22, 0.24, 0.13, [SWITCH_X, -2.02, 0], "clayLight"));                                 // switch housing
  sw.add(plate(0.16, 0.06, 0.02, [SWITCH_X, -1.96, 0.07], "clayMid"));                                // cover label strip
  const lamp = glow(new THREE.SphereGeometry(0.022, 14, 10), FLOW.power);
  lamp.position.set(SWITCH_X + 0.06, -2.08, 0.07); sw.add(lamp);
  // cables: pump cable in from the sleeve below; house power from the panel above
  const SW_CABLE = [[WALL.x1 - 0.02, CABLE_Y, CZ], [SWITCH_X - 0.06, CABLE_Y, CZ], [SWITCH_X - 0.06, -2.14, CZ]];
  sw.add(keepDark(tube(SW_CABLE, 0.014, "graphite", { roughness: 0.6 })));
  const PANEL = [[BOX.x, -1.9, 0], [BOX.x, BOX.y, 0], [BOX.x, BOX.y, SOIL.z0 + 0.24]];
  sw.add(keepDark(tube(PANEL, 0.014, "graphite", { roughness: 0.6 }), false));
  // the power cable from the house panel, down the back wall to the electrical box
  sw.add(keepDark(tube([[BOX.x, CUT_Y - 0.01, BACK_Z + 0.03], [BOX.x, BOX.y + 0.08, BACK_Z + 0.03]], 0.014, "graphite", { roughness: 0.6 }), false));
  sw.add(plate(0.16, 0.2, 0.07, [BOX.x, BOX.y, SOIL.z0 + 0.235], "clayDark"));                       // electrical box on the back wall
  stage.registerPart("switch", sw, { anchor: [SWITCH_X - 0.11, -2.0, 0.05], accent: "orange" });

  /* ---------------------------------------------------------------- pressure gauge */
  const gauge = new THREE.Group(); gauge.name = "part_gauge";
  const GY = -1.97;
  gauge.add(rod(0.018, GY - LINE_Y - 0.06, [GAUGE_X, (GY + LINE_Y) / 2 - 0.03, 0], "y", "clayDark"));
  gauge.add(rod(0.095, 0.05, [GAUGE_X, GY, 0.02], "z", "clayDark"));
  gauge.add(rod(0.08, 0.052, [GAUGE_X, GY, 0.025], "z", "clayLight"));
  const needle = new THREE.Group();
  needle.add(plate(0.012, 0.075, 0.006, [0, 0.033, 0], "graphite"));
  needle.position.set(GAUGE_X, GY, 0.056);
  gauge.add(needle);
  stage.registerPart("gauge", gauge, { anchor: [GAUGE_X, GY + 0.09, 0.05], accent: "teal" });

  /* ---------------------------------------------------------------- relief valve */
  const relief = new THREE.Group(); relief.name = "part_relief";
  relief.add(rod(0.02, 0.08, [RELIEF_X, LINE_Y + 0.07, 0], "y", "clayDark"));
  relief.add(plate(0.09, 0.13, 0.09, [RELIEF_X, -2.24, 0], "clayDark"));                              // valve body
  relief.add(rod(0.03, 0.08, [RELIEF_X, -2.14, 0], "y", "clayMid"));                                  // spring cap
  relief.add(tube([[RELIEF_X, -2.25, 0.04], [RELIEF_X, -2.25, 0.2], [RELIEF_X, FLOOR_Y + 0.17, 0.2]], 0.025, "clayMid"));
  relief.add(rod(0.038, 0.05, [RELIEF_X, FLOOR_Y + 0.15, 0.2], "y", "clayDark"));                     // open end fitting above the floor
  stage.registerPart("relief", relief, { anchor: [RELIEF_X + 0.045, -2.22, 0.05], accent: "ember" });

  /* ---------------------------------------------------------------- flows */
  // groundwater into the screen, then up the drop pipe, along the line and into the basement (pump running)
  const wellFlow = new THREE.Group(); wellFlow.name = "part_well_flow";
  // in through the screen, below the motor, then up past the motor to the intake
  const seep = flowRibbon({
    curves: [-0.8, -0.45, 0.45, 0.8].map((dx, i) => {
      const y = SCREEN_TOP - 0.14 - (i % 2) * 0.16, s = Math.sign(dx);
      return [
        [WELL.x + dx, y - 0.04, 0.02], [WELL.x + dx * 0.6, y, 0.04], [WELL.x + s * 0.21, y + 0.01, 0.07],
        [WELL.x + s * 0.1, y + 0.08, 0.1], [WELL.x + s * 0.1, PY + 0.1, 0.1], [WELL.x + s * 0.09, PY + 0.45, 0.085],
      ];
    }),
    radius: 0.02, color: FLOW.drain, speed: 0.5, particleCount: 10, opacity: 0.9,
  });
  const UP = [[DROP_X, PY + 1.0, 0.07], [DROP_X, LINE_Y - 0.06, 0.07], [DROP_X + 0.07, LINE_Y, 0.07], [PIT_X, LINE_Y, 0.07], [WALL.x0 - 0.05, LINE_Y, 0.07]];
  const lift = flowRibbon({ curves: [route(UP, 0.06)], radius: 0.026, color: FLOW.coldWater, speed: 0.8, particleCount: 26, opacity: 0.95 });
  wellFlow.add(seep.group, lift.group);
  stage.registerPart("well_flow", wellFlow, { anchor: [-1.5, LINE_Y, 0.07], accent: "cobalt" });

  const houseFlow = new THREE.Group(); houseFlow.name = "part_house_flow";
  // ribbons ride just in front of each pipe (and on top of the run back to the wall), clear of every fitting
  const Z = 0.075;
  const fromWall = flowRibbon({ curves: [[[WALL.x1 - 0.05, LINE_Y, Z], [RISER_X, LINE_Y, Z]]], radius: 0.026, color: FLOW.coldWater, speed: 0.8, particleCount: 6, opacity: 0.95 });
  // along the tee, up the elbow, and just inside the water port under the tank
  // a smooth quarter circle at the elbow, so the ribbon bends cleanly instead of crossing over itself
  const ER = 0.11, TZ = 0.075;
  const elbow = Array.from({ length: 9 }, (_, i) => {
    const a = (i / 8) * (Math.PI / 2);
    return [TANK.x - ER + ER * Math.sin(a), LINE_Y + ER - ER * Math.cos(a), TZ];
  });
  const TANK_PATH = [[RISER_X, LINE_Y, TZ], [(RISER_X + TANK.x - ER) / 2, LINE_Y, TZ], ...elbow, [TANK.x, PORT_Y, 0.035], [TANK.x, PORT_Y + 0.05, 0.0]];
  const intoTank = flowRibbon({ curves: [TANK_PATH], radius: 0.021, color: FLOW.coldWater, speed: 0.8, particleCount: 14, opacity: 0.95, swirlAmp: 0 });
  const outOfTank = flowRibbon({ curves: [[...TANK_PATH].reverse()], radius: 0.021, color: FLOW.coldWater, speed: 0.8, particleCount: 14, opacity: 0.95, swirlAmp: 0 });
  // up the house supply; in the close-ups it stops just inside the cut face
  // Two overlapping ribbons, because a ribbon fades out over the last part of its length: one up the riser and
  // round the bend, one along the run back to the wall and up it. In the close-ups the second stops well inside
  // the pipe, below the cut face, with no turn at its end.
  const RY = OFF_Y + 0.055, RZF = RISER_Z + 0.07;
  const riser = { radius: 0.018, color: FLOW.coldWater, speed: 0.7, opacity: 0.95, swirlAmp: 0.006 };
  const toHouse = flowRibbon({ ...riser, particleCount: 8, curves: [even(route([[RISER_X, LINE_Y + 0.03, Z], [RISER_X, RY, Z], [RISER_X, RY, -0.4]], 0.1), 0.03)] });
  const toWall = flowRibbon({ ...riser, particleCount: 10, curves: [even(route([[RISER_X, RY, -0.2], [RISER_X, RY, RZF], [RISER_X, CUT_Y - 0.1, RZF]], 0.1), 0.03)] });
  houseFlow.add(fromWall.group, intoTank.group, outOfTank.group, toHouse.group, toWall.group);
  // with the full house shown, the water carries on up the wall to the main floor
  const toHouseUp = flowRibbon({ ...riser, particleCount: 8, curves: [even([[RISER_X, CUT_Y - 0.28, RZF], [RISER_X, WALL.top - 0.06, RZF]], 0.03)] });
  upper.add(toHouseUp.group);
  stage.registerPart("house_flow", houseFlow, { anchor: [RISER_X + 0.05, -1.3, 0.06], accent: "cobalt" });

  // electricity to the pump while it runs
  const power = flowRibbon({ curves: [shift([...CABLE].reverse(), 0, 0, 0.022), shift(SW_CABLE.slice().reverse(), 0, 0, 0.022)], radius: 0.012, color: FLOW.power, speed: 0.9, particleCount: 24, opacity: 0.95 });
  cable.add(power.group);

  // flows are light, not solid: they cast no shadow (a ribbon's shadow showed as a dark smear on the basement wall)
  [seep, lift, fromWall, intoTank, outOfTank, toHouse, toWall, toHouseUp, power].forEach((f) => f.group.traverse((o) => { o.castShadow = false; o.receiveShadow = false; }));
  [column.group, water.group, air.group].forEach((g) => g.traverse((o) => { o.castShadow = false; }));

  /* ---------------------------------------------------------------- animation */
  const ATM = 89, TANK_L = 120;
  let phase = 0;
  return sceneHandle(stage, (d, sim, t) => {
    const full = Number(sim.fullNorm ?? 0.3), low = Number(sim.lowNorm ?? 0.04);
    const share = Math.max(0.02, Math.min(0.95, Number(sim.runShare ?? 0.15)));
    const starts = Math.max(0.5, Number(sim.startsPerHour ?? 10));
    const use = Number(sim.useNorm ?? 0.2);
    const charge = Number(sim.airChargeKPa ?? 265);

    // one cycle on a shortened clock: about 3600 / starts / 45 seconds, kept between 2.4 and 10 s
    const period = Math.max(2.4, Math.min(10, 3600 / starts / 45));
    phase = (phase + d / period) % 1;
    const on = phase < share;
    const k = on ? phase / share : 1 - (phase - share) / (1 - share); // 0 at cut-in, 1 at cut-out
    const fillShare = low + (full - low) * k;

    // tank: water in the bladder below, air above
    const hw = Math.max(0.015, fillShare * (H - 0.04));
    water.setHeight(hw);
    bagScale.scale.y = hw;
    bagTop.position.y = TANK.y0 + 0.02 + hw;
    domeWater.position.y = bagTop.position.y;
    air.group.position.y = TANK.y0 + 0.02 + hw;
    air.setHeight(Math.max(0.02, H - 0.04 - hw));
    // gauge: Boyle's law for the water share shown, as the model works it
    const airL = TANK_L * (1 - fillShare);
    const kPa = Math.max(charge, ((charge + ATM) * TANK_L) / Math.max(1, airL) - ATM);
    needle.rotation.z = THREE.MathUtils.degToRad(135 - 270 * Math.max(0, Math.min(1, kPa / 700)));

    lamp.visible = on;
    // the round base and its shadow show only with the yard, so the close-ups have no stray shadow below the basement
    ground0.visible = ground.visible;
    const flowOn = { speedScale: 1, opacityScale: on ? 1 : 0.0 };
    seep.update(d, flowOn); lift.update(d, flowOn); intoTank.update(d, flowOn);
    // the line from the wall stays full of still water while the pump rests: a faint, unmoving tint
    fromWall.update(d, on ? flowOn : { speedScale: 0, opacityScale: 0.3 });
    power.update(d, flowOn);
    outOfTank.update(d, { speedScale: 0.4 + 0.9 * use, opacityScale: on ? 0 : 1 });
    [toHouse, toWall, toHouseUp].forEach((f) => f.update(d, { speedScale: 0.4 + 0.9 * use, opacityScale: 0.75 + 0.25 * use }));
  });
}

globalThis.STUDIO_SCENE = { mount };
