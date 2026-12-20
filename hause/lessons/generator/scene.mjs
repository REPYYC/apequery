import * as THREE from "three";
import { addArchitecturalEdges, flowRibbon, createStudioStage } from "lesson-engine";
import { FLOW, glow, sceneHandle } from "../_shared/scene-kit.mjs";

/**
 * Home standby generator, drawn as a section through the side yard, the outside wall, the main floor and the
 * basement of a detached house. Everything in front of the cut plane is removed. The soil, the foundation wall,
 * the footing, the basement floor, the floor framing and the main-floor wall show as cut faces, shaded the way an
 * architect shades a section: soil with diagonal hatching, concrete with stipple, gravel with small stones,
 * framing lumber with a cross, wall insulation with loops. A main-floor window is cut through as well.
 *
 * VERIFIED_ARCHITECTURE (one common layout; makers, utilities and installers differ, see the Evidence limits):
 *   - Outdoors: an air-cooled standby generator on a concrete pad in the side yard, set out from the wall. Its
 *     enclosure has a lift-up lid and a removable front side panel (the layers step takes both away). Inside:
 *     a two-cylinder engine with cooling fins, a flywheel fan housing, an air cleaner and a dipstick; an
 *     alternator bolted to the engine on the same shaft (drawn partly cut open to show its copper windings and
 *     the spinning rotor); a controller with a small display; a 12 V starting battery cabled to the starter;
 *     a gas regulator with a shutoff solenoid; and a connection box with the generator's own main breaker.
 *     Cooling and combustion air comes in through louvres in the end facing the house. The exhaust runs from
 *     the cylinder heads to a muffler at the far end and leaves through a tailpipe pointing away from the house.
 *   - On the outside wall: the gas meter set (service riser from the ground, service valve, pressure regulator
 *     with its vent turned down, then a loop over into the meter's inlet hub). The meter hangs on the piping with a
 *     bracket to the wall; no pipe passes through its case. Its outlet hub rises to a tee: one line goes through a
 *     sealed sleeve in the rim joist, drops below the joists inside, runs along them on hangers and passes through
 *     a sleeve in the basement wall toward the furnace and water heater (beyond the drawn section); the other is
 *     the generator branch, which has its own shutoff valve, then a sediment trap (a tee with a capped drip leg
 *     below it) and a short flexible connector into the generator's gas inlet fitting.
 *   - The utility meter on a meter base, fed by an underground service that rises in conduit. The service
 *     conductors leave the back of the meter base through the rim joist into the basement.
 *   - The generator's power conductors leave the connection box down through the base and the pad into a buried
 *     conduit (hidden in the soil, like the utility service), which comes up out of the ground beside the house
 *     and turns into a sealed fitting in the foundation wall above grade. So nothing crosses the gas meter set.
 *   - Basement, on the back wall: the automatic transfer switch (drawn with its cover off) beside the main panel.
 *     Inside the switch one moving contact bar slides between the utility contacts (top) and the generator
 *     contacts (bottom). Being one bar, it can touch only one set at a time: break before make.
 *     Whole house: utility feed into the top of the switch, generator feed into its side, and the switch feeds
 *     the main panel through a short nipple. Essential circuits: the utility feeds the main panel, a breaker in
 *     the main panel feeds the switch's utility side, and the switch feeds a small essentials subpanel.
 *   - A carbon monoxide alarm on the main floor, near the window on the generator side.
 *   - Flows: natural gas in the shared gas yellow (to the generator only while its engine runs, to the house only
 *     while the house has power); utility power in a local violet; generator power in a local
 *     teal (two colours so the two sources are never confused); exhaust red fading to grey as it leaves the
 *     tailpipe and the drawn yard.
 *
 * Coordinates: 1 unit is about 0.5 m across the drawing, but heights and the distances between the generator,
 * the wall and the panels are squeezed to fit. Y is up; the ground outdoors is at Y 0.3 and the basement floor at
 * Y -2.7. X runs from the yard (-X) through the foundation wall (X -3.3..-2.9) into the basement (+X). The cut plane
 * is Z 0, the section runs back to Z -2.2, and the camera looks from +Z, a little from the right and above.
 */

/* ------------------------------------------------------------------ layout */
const D = 2.2;                                   // section depth behind the cut plane
const GRADE = 0.3;                               // outdoor ground
const X_L = -7.7, X_R = 1.0;                     // left and right edges of the drawn section
const STRIP = -4.3, YARD_BOT = -0.45;            // the yard is cut shallow left of STRIP, deep beside the wall
const WALL = { x0: -3.3, x1: -2.9, y0: -3.06, top: 0.75 };
const FOOT = { x0: -3.6, x1: -2.6, y0: -3.4, y1: -3.06 };
const FLOOR = -2.7, SLAB_BOT = -2.86, GRAVEL_BOT = -3.06, SOIL_BOT = -3.4;
const SILL_TOP = 0.83, JOIST_TOP = 1.3, SUB_TOP = 1.36, TOP = 2.75;
const RIM_X1 = -3.21;                            // rim joist X -3.3..-3.21
const SIDING_X0 = -3.36;
const UWALL_X1 = -3.0;                           // main-floor wall X -3.3..-3.0
const JOISTS = [-2.6, -1.8, -1.0, -0.2, 0.6];
const JW = 0.09;
const WIN = { y0: 1.8, y1: 2.35, z0: -0.6 };     // main-floor window, cut through at the section plane

const GEN = { x0: -7.0, x1: -4.6, y0: 0.45, y1: 1.8, z0: -1.85, z1: -0.6 };   // generator enclosure
const T = 0.03;                                                               // panel thickness
const ENG = { x0: -6.3, x1: -5.5, y0: 0.55, y1: 1.05, z0: -1.55, z1: -0.95, cz: -1.25 };
const CYL_X = [-6.1, -5.7];
const ALT = { x0: -5.45, x1: -4.98, cy: 0.9, cz: -1.25, r: 0.29 };
const MUF = { x: -6.72, y: 1.38, r: 0.15, z0: -1.55, z1: -0.95 };
const CTRL = { x0: -4.98, x1: -4.7, y0: 1.25, y1: 1.62, z0: -0.8, z1: -0.66 };
const BOX = { x0: -4.9, x1: -4.63, y0: 0.55, y1: 0.85, z0: -1.62, z1: -1.28 }; // connection box and main breaker
const BAT = { x0: -6.3, x1: -6.0, y0: 0.5, y1: 0.76, z0: -0.92, z1: -0.66 };
const TAIL_Y = MUF.y, TAIL_Z = -1.25, TAIL_X = -7.2;

const MZ = -0.8;                                  // gas meter set and generator gas inlet
const GZ = -1.45;                                 // generator power conduit
const UZ = -2.04;                                 // utility meter, service conduit, and the conduits on the back wall
const RX = -4.2, RISER_TOP = 1.4;                // gas service riser, up to the loop into the meter inlet
const GAS_TOP = 1.2, BRANCH_Y = 1.55, DROP_X = -4.42, INLET_Y = 0.62;
const HUB_Y = 1.135;                              // top of the meter's inlet and outlet swivel nuts
const COND_Y = 0.5;                               // the generator conduit through the foundation wall, above grade
const CX = -3.4;                                  // where the buried generator conduit comes up beside the wall
const HANG = 0.77, HOUSE_RUN_X = -2.78, HOUSE_BACK_X = -0.6;   // the house gas line inside, hung below the joists
const METER = { x0: -4.02, x1: -3.64, y0: 0.66, y1: 1.04, z0: -0.98, z1: -0.62, inX: -3.94, outX: -3.72 };
const EMETER = { x0: -3.64, x1: -3.38, y0: 1.0, y1: 1.72, z0: -2.18, z1: -1.9, cy: 1.36 };

const ATS = { x0: -2.55, x1: -1.95, y0: -1.45, y1: -0.15, z0: -D, z1: -1.88 };
const CON = { xa: -2.42, xb: -2.18, uy: -0.5, gy: -1.1, upY: -0.58, downY: -1.02, strip: -2.06 };
const MAIN = { x0: -1.6, x1: -0.85, y0: -1.55, y1: -0.05, z0: -D, z1: -1.98 };
const SUB = { x0: -0.5, x1: -0.05, y0: -1.25, y1: -0.25, z0: -D, z1: -2.0 };
const CO = { x: -2.35, y: 2.2 };

const COLOUR = {
  soil: 0xa48f77, grass: 0x8aa570, gravel: 0xbab4a7, concrete: 0xd5d2c9, wood: 0xdcc296, woodCut: 0xcdb084,
  insul: 0xeedfb4, siding: 0xe9e6dc, wallFace: 0xeceae3, glass: 0xbfd8e6,
  encl: 0x8fae9c, enclDark: 0x6c8a79, lid: 0x9dbaa9,
  engine: 0x55698a, engineDark: 0x45566f, fins: 0x9aa3ab, alt: 0x2f7f8a, copper: 0xc8794a, steel: 0x9aa3ab,
  exhaust: 0x8d8478, oil: 0xc8602f, brass: 0xc9a54a, lever: 0xe2b93b,
  pipe: 0x6d737b, conduit: 0x858b94, flex: 0xb8bec5, meter: 0xb9c0c7, ats: 0x9fb1c4, panel: 0xc3c9cf,
  insulator: 0x5a5f66, battery: 0x55606b, cableRed: 0xb03a2e, cableBlack: 0x4d525a, ctrl: 0x46505a,
  snow: 0xf3f6fa, pad: 0xc9c6bd,
};

// Local flow colours (the shared FLOW table is not changed). Utility power and generator power must never be
// confused, so each has its own colour, and both differ from the gas yellow. Each has a deeper shade for the
// light ground, where the pale shade washes out.
const UTIL = { dark: 0xa494ff, light: 0x6550e0 };
const GENP = { dark: 0x2fd6b5, light: 0x00b386 };
const GAS = { dark: FLOW.gas, light: 0xe3a600 };
const SMOKE = { dark: FLOW.flueCool, light: 0x7d848e };   // the exhaust's last colour, readable on both grounds

const CAMERA_PRESETS = {
  hero: { position: [-3.0, 2.1, 12], target: [-3.6, -1.25, -1.1], zoom: 0.57 },
  ats: { position: [-2.4, 1.25, 12], target: [-3.0, -1.75, -1.6], zoom: 0.66 },
  gas: { position: [-4.0, 2.65, 12], target: [-4.6, 0.8, -1.0], zoom: 0.95 },
  inside: { position: [-5.2, 3.6, 12], target: [-5.8, 0.65, -1.2], zoom: 1.0 },
  power: { position: [-2.3, 1.3, 12], target: [-2.9, -1.05, -1.4], zoom: 0.68 },
  grid: { position: [-2.6, 0.95, 12], target: [-3.2, -1.4, -1.4], zoom: 0.62 },
  problems: { position: [-4.3, 2.75, 12], target: [-4.9, 0.8, -1.1], zoom: 0.78 },
  tryit: { position: [-3.45, 2.1, 12], target: [-4.05, -1.25, -1.1], zoom: 0.57 },
};

/* ------------------------------------------------------------------ materials */

// a standard material in a fixed colour; lock keeps the colour when another part is in focus
function mat(hex, { rough = 0.7, metal = 0.05, lock = false, side, map, keep = false, opacity } = {}) {
  const m = new THREE.MeshStandardMaterial({ color: hex, roughness: rough, metalness: metal, polygonOffset: true, polygonOffsetFactor: 1, polygonOffsetUnits: 1 });
  if (side) m.side = side;
  if (map) m.map = map;
  if (lock) m.userData.lockColor = true;
  if (keep) m.userData.keepDark = true;
  if (opacity !== undefined) { m.transparent = true; m.opacity = opacity; m.depthWrite = false; }
  return m;
}
function mesh(geo, material, edge = 30) {
  const m = new THREE.Mesh(geo, material);
  m.castShadow = true; m.receiveShadow = true;
  if (edge) addArchitecturalEdges(m, edge);
  return m;
}
const boxMesh = (x0, x1, y0, y1, z0, z1, material, edge = 30) => {
  const m = mesh(new THREE.BoxGeometry(x1 - x0, y1 - y0, z1 - z0), material, edge);
  m.position.set((x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2);
  return m;
};

// Section hatching, drawn once on a small canvas and tiled in world units over every cut face.
function hatch(size, draw, tile) {
  const c = document.createElement("canvas");
  c.width = c.height = size;
  const g = c.getContext("2d");
  g.fillStyle = "#ffffff";
  g.fillRect(0, 0, size, size);
  draw(g, size);
  const t = new THREE.CanvasTexture(c);
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 4;
  if (tile) t.repeat.set(1 / tile, 1 / tile);
  return t;
}
function makeHatches() {
  const soil = hatch(128, (g, s) => {
    g.strokeStyle = "#857b70"; g.lineWidth = 3;
    for (let k = -s; k <= s; k += s / 4) { g.beginPath(); g.moveTo(k, s); g.lineTo(k + s, 0); g.stroke(); }
    g.fillStyle = "#8f8578";
    [[20, 30], [84, 22], [52, 70], [104, 96], [30, 108]].forEach(([x, y]) => { g.beginPath(); g.arc(x, y, 3.2, 0, Math.PI * 2); g.fill(); });
  }, 0.5);
  const concrete = hatch(128, (g) => {
    let seed = 7; const rnd = () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; };
    g.fillStyle = "#9c9890";
    for (let i = 0; i < 70; i++) { g.beginPath(); g.arc(rnd() * 128, rnd() * 128, 1.1 + rnd() * 1.3, 0, Math.PI * 2); g.fill(); }
    g.strokeStyle = "#a39f97"; g.lineWidth = 1.6;
    for (let i = 0; i < 9; i++) {
      const x = rnd() * 118 + 5, y = rnd() * 118 + 5, r = 4 + rnd() * 3;
      g.beginPath(); g.moveTo(x, y - r); g.lineTo(x + r, y + r * 0.7); g.lineTo(x - r, y + r * 0.7); g.closePath(); g.stroke();
    }
  }, 0.55);
  const gravel = hatch(128, (g) => {
    let seed = 3; const rnd = () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; };
    g.strokeStyle = "#8d877b"; g.lineWidth = 2;
    for (let i = 0; i < 26; i++) { g.beginPath(); g.ellipse(rnd() * 128, rnd() * 128, 5 + rnd() * 5, 4 + rnd() * 3, rnd() * 3, 0, Math.PI * 2); g.stroke(); }
  }, 0.3);
  const woodX = hatch(64, (g, s) => {
    g.strokeStyle = "#9b7f55"; g.lineWidth = 3;
    g.beginPath(); g.moveTo(3, 3); g.lineTo(s - 3, s - 3); g.moveTo(s - 3, 3); g.lineTo(3, s - 3); g.stroke();
    g.strokeRect(1.5, 1.5, s - 3, s - 3);
  });
  const insul = hatch(128, (g, s) => {
    g.strokeStyle = "#b9a66f"; g.lineWidth = 3;
    for (let row = 0; row < 4; row++) {
      const y = row * 32 + 16;
      g.beginPath();
      for (let x = 0; x <= s; x += 2) g.lineTo(x, y + Math.sin((x / s) * Math.PI * 4) * 11);
      g.stroke();
    }
  }, 0.3);
  return { soil, concrete, gravel, woodX, insul };
}

/* ------------------------------------------------------------------ geometry helpers */

// a prism: a polygon in the XY plane extruded from z0 to z1; the end caps take capMat (the hatched cut face)
function prism(pts, z0, z1, capMat, sideMat, edge = 30) {
  const s = new THREE.Shape(pts.map(([x, y]) => new THREE.Vector2(x, y)));
  const g = new THREE.ExtrudeGeometry(s, { depth: z1 - z0, bevelEnabled: false });
  g.translate(0, 0, z0);
  return mesh(g, [capMat, sideMat], edge);
}
const rect = (x0, x1, y0, y1) => [[x0, y0], [x1, y0], [x1, y1], [x0, y1]];

// a box whose +Z face (the cut) shows a different material
function cutBox(x0, x1, y0, y1, z0, z1, sideMat, cutMat, edge = 30) {
  const m = mesh(new THREE.BoxGeometry(x1 - x0, y1 - y0, z1 - z0), [sideMat, sideMat, sideMat, sideMat, cutMat, sideMat], edge);
  m.position.set((x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2);
  return m;
}

// straight runs joined by rounded elbows
function elbowPath(pts, rad = 0.12) {
  const P = pts.map((p) => new THREE.Vector3(p[0], p[1], p[2]));
  const path = new THREE.CurvePath();
  let prev = P[0];
  for (let i = 1; i < P.length - 1; i++) {
    const r = Math.min(rad, P[i].distanceTo(P[i - 1]) / 2, P[i].distanceTo(P[i + 1]) / 2);
    const a = P[i].clone().add(P[i - 1].clone().sub(P[i]).setLength(r));
    const b = P[i].clone().add(P[i + 1].clone().sub(P[i]).setLength(r));
    path.add(new THREE.LineCurve3(prev, a));
    path.add(new THREE.QuadraticBezierCurve3(a, P[i], b));
    prev = b;
  }
  path.add(new THREE.LineCurve3(prev, P[P.length - 1]));
  return path;
}
const samples = (curve, n) => curve.getSpacedPoints(n).map((v) => [v.x, v.y, v.z]);
const tube = (pts, r, material, rad = 0.12, seg = 64) => mesh(new THREE.TubeGeometry(elbowPath(pts, rad), seg, r, 12, false), material, 0);
const smooth = (pts, r, material, seg = 48) => mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts.map((p) => new THREE.Vector3(...p))), seg, r, 10, false), material, 0);
// a short collar or fitting around a pipe, lying along an axis
function collar(at, axis, rOut, len, material, edge = 40) {
  const g = new THREE.CylinderGeometry(rOut, rOut, len, 24);
  if (axis === "x") g.rotateZ(Math.PI / 2);
  if (axis === "z") g.rotateX(Math.PI / 2);
  const m = mesh(g, material, edge);
  m.position.set(at[0], at[1], at[2]);
  return m;
}
// instanced copies of one geometry, from a list of [position, rotation, scale]
// The mesh sits at the middle of its copies, so the stage measures its screen bounds in the right place.
function instances(geo, material, list) {
  const im = new THREE.InstancedMesh(geo, material, list.length);
  const c = [0, 1, 2].map((k) => list.reduce((a, [p]) => a + p[k], 0) / list.length);
  im.position.set(c[0], c[1], c[2]);
  const d = new THREE.Object3D();
  list.forEach(([p, r = [0, 0, 0], s = [1, 1, 1]], i) => {
    d.position.set(p[0] - c[0], p[1] - c[1], p[2] - c[2]); d.rotation.set(r[0], r[1], r[2]); d.scale.set(s[0], s[1], s[2]);
    d.updateMatrix(); im.setMatrixAt(i, d.matrix);
  });
  im.castShadow = true; im.receiveShadow = true;
  return im;
}
// a flow that is drawn over the pipe or conduit it runs in, so it shows through the wall of the pipe
function onTop(ribbon, order = 12) {
  ribbon.group.traverse((o) => {
    if (!o.isMesh) return;
    o.renderOrder = order;
    for (const m of Array.isArray(o.material) ? o.material : [o.material]) m.depthTest = false;
  });
  return ribbon;
}
// a cylinder along X, open on one side so the inside shows (the open side faces the camera and up)
function openCylX(r, x0, x1, cy, cz, material, openDeg = 115) {
  const open = (openDeg * Math.PI) / 180, mid = -Math.PI / 4;   // -45 degrees: toward +Y and +Z after the turn
  const g = new THREE.CylinderGeometry(r, r, x1 - x0, 40, 1, true, mid + open / 2, Math.PI * 2 - open);
  g.rotateZ(-Math.PI / 2);
  const m = mesh(g, material, 0);
  m.position.set((x0 + x1) / 2, cy, cz);
  return m;
}

export function mount(canvas, ctx = {}) {
  const stage = createStudioStage(canvas, {
    theme: ctx.theme === "dark" ? "dark" : "light",
    frustumSize: 6.0,
    cameraPresets: CAMERA_PRESETS,
    initialCamera: "hero",
    pixelRatioCap: 2,
  });
  const H = makeHatches();
  const M = {
    soilCut: mat(COLOUR.soil, { rough: 0.95, lock: true, map: H.soil }),
    soil: mat(COLOUR.soil, { rough: 0.95, lock: true }),
    grass: mat(COLOUR.grass, { rough: 0.95, lock: true }),
    gravelCut: mat(COLOUR.gravel, { rough: 0.95, lock: true, map: H.gravel }),
    gravel: mat(COLOUR.gravel, { rough: 0.95, lock: true }),
    concreteCut: mat(COLOUR.concrete, { rough: 0.9, lock: true, map: H.concrete }),
    concrete: mat(COLOUR.concrete, { rough: 0.9, lock: true }),
    woodCut: mat(COLOUR.woodCut, { rough: 0.85, lock: true, map: H.woodX }),
    wood: mat(COLOUR.wood, { rough: 0.85, lock: true }),
    subCut: mat(COLOUR.woodCut, { rough: 0.85, lock: true }),
    insulCut: mat(COLOUR.insul, { rough: 0.95, lock: true, map: H.insul }),
    wallFace: mat(COLOUR.wallFace, { rough: 0.9, lock: true }),
    siding: mat(COLOUR.siding, { rough: 0.8, lock: true }),
    glass: mat(COLOUR.glass, { rough: 0.1, metal: 0.1, lock: true, opacity: 0.55 }),
    pad: mat(COLOUR.pad, { rough: 0.9, lock: true }),
    encl: mat(COLOUR.encl, { rough: 0.55, metal: 0.15 }),
    enclDark: mat(COLOUR.enclDark, { rough: 0.55, metal: 0.15 }),
    lid: mat(COLOUR.lid, { rough: 0.5, metal: 0.15 }),
    engine: mat(COLOUR.engine, { rough: 0.5, metal: 0.25 }),
    engineDark: mat(COLOUR.engineDark, { rough: 0.5, metal: 0.25 }),
    fins: mat(COLOUR.fins, { rough: 0.45, metal: 0.4 }),
    alt: mat(COLOUR.alt, { rough: 0.5, metal: 0.25, side: THREE.DoubleSide }),
    copper: mat(COLOUR.copper, { rough: 0.35, metal: 0.55, lock: true, side: THREE.DoubleSide }),
    steel: mat(COLOUR.steel, { rough: 0.45, metal: 0.4 }),
    exhaust: mat(COLOUR.exhaust, { rough: 0.6, metal: 0.4 }),
    oil: mat(COLOUR.oil, { rough: 0.5, lock: true }),
    brass: mat(COLOUR.brass, { rough: 0.35, metal: 0.55, lock: true }),
    lever: mat(COLOUR.lever, { rough: 0.5, lock: true }),
    flex: mat(COLOUR.flex, { rough: 0.35, metal: 0.6, lock: true }),
    meter: mat(COLOUR.meter, { rough: 0.5, metal: 0.25 }),
    ats: mat(COLOUR.ats, { rough: 0.55, metal: 0.2 }),
    panel: mat(COLOUR.panel, { rough: 0.55, metal: 0.2, lock: true }),   // panels keep their grey when in focus
    deadFront: mat(0xd8dce0, { rough: 0.5, lock: true }),
    white: mat(0xf3f2ee, { rough: 0.5 }),
    snow: mat(COLOUR.snow, { rough: 0.9, lock: true }),
  };
  // thin pipes, conduits, cables and dark parts keep a mid tone in both themes, so they read on both grounds
  const keepDark = (hex, o = {}) => mat(hex, { rough: 0.6, lock: true, keep: true, ...o });
  M.pipe = keepDark(COLOUR.pipe, { metal: 0.3 });
  M.conduit = keepDark(COLOUR.conduit, { metal: 0.2, rough: 0.5 });
  M.insulator = keepDark(COLOUR.insulator);
  M.battery = keepDark(COLOUR.battery);
  M.cableRed = keepDark(COLOUR.cableRed);
  M.cableBlack = keepDark(COLOUR.cableBlack);
  M.ctrl = keepDark(COLOUR.ctrl);
  M.screen = keepDark(0x16302f, { rough: 0.3 });
  M.hose = keepDark(0x5b6068);

  /* ---------------------------------------------------------------- the yard, the foundation and the basement */
  const yard = new THREE.Group(); yard.name = "part_yard";
  yard.add(prism(rect(X_L, WALL.x0, YARD_BOT, GRADE), -D, 0, M.soilCut, M.soil));                                  // the top of the yard, cut
  yard.add(boxMesh(X_L, WALL.x0, GRADE, GRADE + 0.03, -D, 0, M.grass));
  yard.add(boxMesh(GEN.x0 - 0.15, GEN.x1 + 0.15, GRADE + 0.03, GEN.y0, GEN.z0 - 0.15, GEN.z1 + 0.15, M.pad));        // concrete pad
  stage.registerPart("yard", yard, { anchor: [-7.4, GRADE + 0.03, 0], accent: "gold" });

  const ground = new THREE.Group(); ground.name = "part_ground";
  ground.add(prism([[STRIP, SOIL_BOT], [FOOT.x0, SOIL_BOT], [FOOT.x0, FOOT.y1], [WALL.x0, FOOT.y1], [WALL.x0, YARD_BOT], [STRIP, YARD_BOT]], -D, 0, M.soilCut, M.soil)); // soil beside the wall
  ground.add(prism(rect(FOOT.x0, FOOT.x1, FOOT.y0, FOOT.y1), -D - 0.2, 0, M.concreteCut, M.concrete));             // footing
  ground.add(prism(rect(WALL.x0, WALL.x1, WALL.y0, SLAB_BOT), -D - 0.2, 0, M.concreteCut, M.concrete));           // foundation wall, lowest part
  ground.add(prism(rect(WALL.x1, X_R, GRAVEL_BOT, SLAB_BOT), -D, 0, M.gravelCut, M.gravel));                     // gravel
  ground.add(prism(rect(FOOT.x1, X_R, SOIL_BOT, GRAVEL_BOT), -D, 0, M.soilCut, M.soil));                         // soil under the floor
  stage.registerPart("ground", ground, { anchor: [-3.9, -2.0, 0], accent: "gold" });

  const foundation = new THREE.Group(); foundation.name = "part_foundation";
  foundation.add(prism(rect(WALL.x0, WALL.x1, SLAB_BOT, YARD_BOT), -D - 0.2, 0, M.concreteCut, M.concrete));     // foundation wall, below the yard slice
  foundation.add(prism(rect(WALL.x1, X_R, SLAB_BOT, FLOOR), -D, 0, M.concreteCut, M.concrete));                   // floor slab
  foundation.add(boxMesh(WALL.x1, X_R, FLOOR, SILL_TOP, -D - 0.2, -D, M.wallFace));                               // basement back wall
  stage.registerPart("foundation", foundation, { anchor: [WALL.x0 + 0.2, -1.6, 0], accent: "gold" });

  const wallTop = new THREE.Group(); wallTop.name = "part_wall_top";
  wallTop.add(prism(rect(WALL.x0, WALL.x1, YARD_BOT, WALL.top), -D - 0.2, 0, M.concreteCut, M.concrete));        // foundation wall, top
  stage.registerPart("wall_top", wallTop, { anchor: [WALL.x0 + 0.2, 0.2, 0], accent: "gold" });

  // the sill, the rim joist and the first strip of subfloor
  const RIM_SUB = UWALL_X1 + 0.12;
  const rim = new THREE.Group(); rim.name = "part_rim";
  rim.add(cutBox(WALL.x0, WALL.x0 + 0.26, WALL.top, SILL_TOP, -D - 0.2, 0, M.wood, M.woodCut));                  // sill plate
  rim.add(cutBox(WALL.x0, RIM_X1, SILL_TOP, JOIST_TOP, -D - 0.2, 0, M.wood, M.woodCut));                        // rim joist
  rim.add(cutBox(WALL.x0, RIM_SUB, JOIST_TOP, SUB_TOP, -D - 0.2, 0, M.wood, M.subCut));                         // subfloor at the wall
  stage.registerPart("rim", rim, { anchor: [WALL.x0 + 0.05, (SILL_TOP + JOIST_TOP) / 2, 0], accent: "gold" });

  const framing = new THREE.Group(); framing.name = "part_framing";
  framing.add(instances(new THREE.BoxGeometry(JW, JOIST_TOP - SILL_TOP, D), [M.wood, M.wood, M.wood, M.wood, M.woodCut, M.wood], JOISTS.map((x) => [[x, (SILL_TOP + JOIST_TOP) / 2, -D / 2]])));
  framing.add(cutBox(RIM_SUB, X_R, JOIST_TOP, SUB_TOP, -D - 0.2, 0, M.wood, M.subCut));
  stage.registerPart("framing", framing, { anchor: [JOISTS[2], JOIST_TOP - 0.1, 0], accent: "gold" });

  // main-floor outside wall and siding, with the window cut through at the section plane
  const houseWall = new THREE.Group(); houseWall.name = "part_house_wall";
  houseWall.add(prism(rect(WALL.x0, UWALL_X1, SUB_TOP, TOP), -D - 0.2, WIN.z0, M.insulCut, M.wallFace));          // behind the window
  houseWall.add(prism(rect(WALL.x0, UWALL_X1, SUB_TOP, WIN.y0 - 0.06), WIN.z0, 0, M.insulCut, M.wallFace));       // below the window
  houseWall.add(prism(rect(WALL.x0, UWALL_X1, WIN.y1 + 0.06, TOP), WIN.z0, 0, M.insulCut, M.wallFace));           // above the window
  houseWall.add(cutBox(SIDING_X0, WALL.x0, 0.8, TOP, -D - 0.2, WIN.z0, M.siding, M.subCut));                       // siding
  houseWall.add(cutBox(SIDING_X0, WALL.x0, 0.8, WIN.y0 - 0.06, WIN.z0, 0, M.siding, M.subCut));
  houseWall.add(cutBox(SIDING_X0, WALL.x0, WIN.y1 + 0.06, TOP, WIN.z0, 0, M.siding, M.subCut));
  stage.registerPart("house_wall", houseWall, { anchor: [WALL.x0 + 0.1, 1.55, 0], accent: "gold" });

  const window_ = new THREE.Group(); window_.name = "part_window";
  window_.add(cutBox(SIDING_X0 - 0.05, UWALL_X1 + 0.03, WIN.y0 - 0.06, WIN.y0, WIN.z0, 0, M.wood, M.woodCut));      // sill
  window_.add(cutBox(SIDING_X0, UWALL_X1, WIN.y1, WIN.y1 + 0.06, WIN.z0, 0, M.wood, M.woodCut));                   // head
  window_.add(boxMesh(WALL.x0, UWALL_X1, WIN.y0, WIN.y1, WIN.z0 - 0.04, WIN.z0, M.wood));                          // jamb at the back of the cut
  [-3.2, -3.1].forEach((x) => window_.add(boxMesh(x - 0.008, x + 0.008, WIN.y0, WIN.y1, WIN.z0, 0, M.glass, 0)));   // double glazing
  stage.registerPart("window", window_, { anchor: [-3.15, WIN.y1 - 0.08, 0], accent: "cobalt" });

  const house = new THREE.Group(); house.name = "part_house";
  house.add(boxMesh(UWALL_X1, -1.5, SUB_TOP, TOP, -D - 0.15, -D, M.wallFace));                                      // main-floor back wall, near the window
  stage.registerPart("house", house, { anchor: [-1.7, 2.5, -D], accent: "gold" });
  // the first stretch of main floor under that wall, for close-ups that leave out the basement and the rest of the floor
  const floorNear = new THREE.Group(); floorNear.name = "part_floor_near";
  floorNear.add(instances(new THREE.BoxGeometry(JW, JOIST_TOP - SILL_TOP, D), [M.wood, M.wood, M.wood, M.wood, M.woodCut, M.wood], JOISTS.slice(0, 2).map((x) => [[x, (SILL_TOP + JOIST_TOP) / 2, -D / 2]])));
  floorNear.add(cutBox(RIM_SUB, -1.5, JOIST_TOP, SUB_TOP, -D - 0.2, 0, M.wood, M.subCut));
  stage.registerPart("floor_near", floorNear, { anchor: [JOISTS[0], JOIST_TOP - 0.1, 0], accent: "gold" });
  const houseFar = new THREE.Group(); houseFar.name = "part_house_far";
  houseFar.add(boxMesh(-1.5, X_R, SUB_TOP, TOP, -D - 0.15, -D, M.wallFace));
  stage.registerPart("house_far", houseFar, { anchor: [-0.4, 2.5, -D], accent: "gold" });

  const coAlarm = new THREE.Group(); coAlarm.name = "part_co_alarm";
  coAlarm.add(collar([CO.x, CO.y, -D + 0.025], "z", 0.11, 0.05, M.white));
  coAlarm.add(collar([CO.x, CO.y, -D + 0.055], "z", 0.07, 0.012, mat(0xd9dcd5, { rough: 0.5 }), 0));
  coAlarm.add(mesh(new THREE.SphereGeometry(0.014, 10, 8).translate(CO.x + 0.06, CO.y - 0.05, -D + 0.052), mat(0x2fbf6b, { lock: true }), 0));
  stage.registerPart("co_alarm", coAlarm, { anchor: [CO.x, CO.y + 0.11, -D + 0.05], accent: "ember" });

  /* ---------------------------------------------------------------- the generator enclosure */
  const encl = new THREE.Group(); encl.name = "part_enclosure";
  encl.add(boxMesh(GEN.x0, GEN.x1, GEN.y0, GEN.y0 + 0.05, GEN.z0, GEN.z1, M.enclDark));                             // base frame
  encl.add(boxMesh(GEN.x0, GEN.x1, GEN.y0 + 0.05, GEN.y1, GEN.z0, GEN.z0 + T, M.encl));                             // back panel
  encl.add(boxMesh(GEN.x0, GEN.x0 + T, GEN.y0 + 0.05, GEN.y1, GEN.z0, GEN.z1, M.encl));                             // far end, exhaust side
  encl.add(boxMesh(GEN.x1 - T, GEN.x1, GEN.y0 + 0.05, 0.95, GEN.z0, GEN.z1, M.encl));                               // house end, below the louvres
  encl.add(boxMesh(GEN.x1 - T, GEN.x1, 1.72, GEN.y1, GEN.z0, GEN.z1, M.encl));                                      // house end, above the louvres
  encl.add(boxMesh(GEN.x1 - T, GEN.x1, 0.95, 1.72, GEN.z0, GEN.z0 + 0.06, M.encl));
  encl.add(boxMesh(GEN.x1 - T, GEN.x1, 0.95, 1.72, GEN.z1 - 0.06, GEN.z1, M.encl));
  [GEN.x0, GEN.x1 - 0.05].forEach((x) => encl.add(boxMesh(x, x + 0.05, GEN.y0 + 0.05, GEN.y1, GEN.z1 - 0.05, GEN.z1, M.enclDark)));  // front corner posts
  encl.add(boxMesh(GEN.x0, GEN.x1, GEN.y1 - 0.05, GEN.y1, GEN.z1 - 0.05, GEN.z1, M.enclDark));                       // front top rail
  stage.registerPart("enclosure", encl, { anchor: [GEN.x0 + 0.03, 0.75, GEN.z1], accent: "orange" });

  const louvres = new THREE.Group(); louvres.name = "part_louvres";
  {
    const list = [];
    for (let y = 1.0; y <= 1.69; y += 0.085) list.push([[GEN.x1 - 0.005, y, (GEN.z0 + GEN.z1) / 2], [0, 0, -0.55]]);
    louvres.add(instances(new THREE.BoxGeometry(0.075, 0.016, GEN.z1 - GEN.z0 - 0.12), M.enclDark, list));
    louvres.add(boxMesh(GEN.x1 - 0.04, GEN.x1 - T, 0.97, 1.71, GEN.z0 + 0.06, GEN.z1 - 0.06, keepDark(0x3f4a46, { rough: 0.9 }), 0)); // insect screen behind the slats
  }
  stage.registerPart("louvres", louvres, { anchor: [GEN.x1 + 0.02, 1.35, GEN.z1 - 0.1], accent: "teal" });

  const lid = new THREE.Group(); lid.name = "part_lid";
  lid.add(boxMesh(GEN.x0 - 0.05, GEN.x1 + 0.05, GEN.y1, GEN.y1 + 0.05, GEN.z0 - 0.05, GEN.z1 + 0.05, M.lid));
  lid.add(boxMesh(GEN.x0 + 0.1, GEN.x1 - 0.1, GEN.y1 + 0.05, GEN.y1 + 0.09, GEN.z0 + 0.1, GEN.z1 - 0.1, M.lid, 20));
  lid.add(boxMesh(GEN.x0 - 0.05, GEN.x1 + 0.05, GEN.y1 - 0.1, GEN.y1, GEN.z1 + 0.03, GEN.z1 + 0.05, M.lid, 20));       // front lip
  stage.registerPart("lid", lid, { anchor: [GEN.x0 + 0.5, GEN.y1 + 0.09, GEN.z1 - 0.15], accent: "orange" });

  const side = new THREE.Group(); side.name = "part_side_panel";
  side.add(boxMesh(GEN.x0 + 0.05, GEN.x1 - 0.05, GEN.y0 + 0.05, GEN.y1 - 0.05, GEN.z1 - 0.025, GEN.z1, M.encl));
  {
    const grooves = [];
    for (let y = 0.65; y <= 1.6; y += 0.16) grooves.push([[(GEN.x0 + GEN.x1) / 2 - 0.25, y, GEN.z1 + 0.004]]);
    side.add(instances(new THREE.BoxGeometry(1.5, 0.018, 0.008), M.enclDark, grooves));
    side.add(boxMesh(GEN.x1 - 0.38, GEN.x1 - 0.22, 1.18, 1.3, GEN.z1, GEN.z1 + 0.03, M.ctrl, 20));                   // latch
  }
  stage.registerPart("side_panel", side, { anchor: [GEN.x0 + 0.4, 1.2, GEN.z1 + 0.005], accent: "orange" });

  /* ---------------------------------------------------------------- engine, alternator, muffler */
  const engine = new THREE.Group(); engine.name = "part_engine";
  const engineBody = new THREE.Group();
  engineBody.add(boxMesh(ENG.x0, ENG.x1, ENG.y0, ENG.y1, ENG.z0, ENG.z1, M.engine));                                   // crankcase
  engineBody.add(boxMesh(ENG.x0 + 0.05, ENG.x0 + 0.15, GEN.y0 + 0.05, ENG.y0, -1.4, -1.1, M.engineDark));              // mounts
  engineBody.add(boxMesh(ENG.x1 - 0.15, ENG.x1 - 0.05, GEN.y0 + 0.05, ENG.y0, -1.4, -1.1, M.engineDark));
  engineBody.add(collar([ENG.x0 - 0.06, 0.85, ENG.cz], "x", 0.3, 0.12, M.engineDark));                                // flywheel fan housing
  {
    const fins = [];
    for (const x of CYL_X) for (let y = 1.08; y <= 1.41; y += 0.041) fins.push([[x, y, ENG.cz]]);
    engineBody.add(instances(new THREE.CylinderGeometry(0.17, 0.17, 0.018, 20), M.fins, fins));                       // cooling fins
    CYL_X.forEach((x) => engineBody.add(collar([x, 1.24, ENG.cz], "y", 0.12, 0.36, M.engineDark, 0)));                  // barrels
    CYL_X.forEach((x) => engineBody.add(boxMesh(x - 0.15, x + 0.15, 1.42, 1.56, -1.42, -1.08, M.engine)));               // heads
  }
  engineBody.add(collar([-5.9, 1.65, ENG.cz], "y", 0.16, 0.12, M.ctrl));                                               // air cleaner
  engineBody.add(collar([-5.66, 0.92, ENG.z1 + 0.055], "z", 0.055, 0.11, M.oil));                                       // oil filter
  engineBody.add(collar([-5.8, 0.66, ENG.z1 + 0.06], "x", 0.06, 0.2, M.engineDark));                                     // starter
  engineBody.add(collar([-6.18, 1.15, -1.0], "y", 0.012, 0.2, M.steel, 0));                                              // dipstick
  engineBody.add(mesh(new THREE.TorusGeometry(0.035, 0.01, 8, 20).translate(-6.18, 1.28, -1.0), M.lever, 0));
  engine.add(engineBody);
  stage.registerPart("engine", engine, { anchor: [-6.0, 0.8, ENG.z1], accent: "orange" });

  const alternator = new THREE.Group(); alternator.name = "part_alternator";
  alternator.add(openCylX(ALT.r, ALT.x0, ALT.x1, ALT.cy, ALT.cz, M.alt));                                              // housing, cut open
  alternator.add(openCylX(ALT.r - 0.05, ALT.x0 + 0.03, ALT.x1 - 0.03, ALT.cy, ALT.cz, M.copper, 70));                 // copper stator windings
  alternator.add(collar([ALT.x0 - 0.025, ALT.cy, ALT.cz], "x", 0.26, 0.05, M.steel));                                   // adaptor ring to the engine
  alternator.add(collar([ALT.x1 + 0.03, ALT.cy, ALT.cz], "x", 0.22, 0.06, M.alt));                                      // end bell
  alternator.add(collar([ALT.x0 + 0.02, ALT.cy, ALT.cz], "x", ALT.r, 0.04, M.alt, 0));                                  // end rings close the open housing
  alternator.add(collar([ALT.x1 - 0.02, ALT.cy, ALT.cz], "x", ALT.r, 0.04, M.alt, 0));
  const rotor = new THREE.Group();
  rotor.add(collar([0, 0, 0], "x", 0.1, ALT.x1 - ALT.x0 - 0.1, M.steel, 0));
  {
    const poles = [];
    for (let k = 0; k < 4; k++) { const a = (k / 4) * Math.PI * 2; poles.push([[0, Math.cos(a) * 0.15, Math.sin(a) * 0.15], [a, 0, 0]]); }
    rotor.add(instances(new THREE.BoxGeometry(ALT.x1 - ALT.x0 - 0.12, 0.07, 0.1), mat(0xb5462f, { rough: 0.5, lock: true }), poles));
  }
  rotor.position.set((ALT.x0 + ALT.x1) / 2, ALT.cy, ALT.cz);
  alternator.add(rotor);
  stage.registerPart("alternator", alternator, { anchor: [(ALT.x0 + ALT.x1) / 2 - 0.05, ALT.cy - ALT.r + 0.03, ALT.cz + 0.25], accent: "teal" });

  const muffler = new THREE.Group(); muffler.name = "part_muffler";
  muffler.add(collar([MUF.x, MUF.y, (MUF.z0 + MUF.z1) / 2], "z", MUF.r, MUF.z1 - MUF.z0, M.exhaust));
  const EXH = [[CYL_X[1], 1.5, -1.08], [CYL_X[1], 1.5, -0.99], [-6.42, 1.5, -0.99], [MUF.x + MUF.r, 1.44, -1.05]];
  muffler.add(tube(EXH, 0.035, M.exhaust, 0.08, 40));
  muffler.add(tube([[CYL_X[0], 1.5, -1.08], [CYL_X[0], 1.5, -0.99]], 0.035, M.exhaust, 0.05, 8));
  CYL_X.forEach((x) => muffler.add(collar([x, 1.5, -1.07], "z", 0.05, 0.03, M.exhaust)));                              // flanges on the heads
  muffler.add(tube([[MUF.x - MUF.r + 0.01, TAIL_Y, TAIL_Z], [TAIL_X, TAIL_Y, TAIL_Z]], 0.04, M.exhaust, 0.05, 8));      // tailpipe
  muffler.add(collar([GEN.x0, TAIL_Y, TAIL_Z], "x", 0.07, 0.04, M.steel));                                                // grommet in the end panel
  muffler.add(collar([TAIL_X + 0.01, TAIL_Y, TAIL_Z], "x", 0.05, 0.03, M.exhaust));                                       // outlet lip
  stage.registerPart("muffler", muffler, { anchor: [MUF.x, MUF.y - 0.05, MUF.z1], accent: "ember" });

  /* ---------------------------------------------------------------- controller, battery, connection box */
  const controller = new THREE.Group(); controller.name = "part_controller";
  controller.add(boxMesh(CTRL.x0, CTRL.x1, CTRL.y0, CTRL.y1, CTRL.z0, CTRL.z1, M.ctrl));
  controller.add(boxMesh(CTRL.x1, GEN.x1 - T, 1.35, 1.5, CTRL.z0 + 0.02, CTRL.z1 - 0.04, M.ctrl, 0));                   // bracket to the end panel
  controller.add(boxMesh(CTRL.x0 + 0.03, CTRL.x1 - 0.03, 1.44, 1.58, CTRL.z1, CTRL.z1 + 0.006, M.screen, 0));            // display
  const screenGlow = [];
  [1.54, 1.5, 1.47].forEach((y, i) => {
    const g = glow(new THREE.BoxGeometry(0.15 - i * 0.04, 0.012, 0.004), 0x67f0c8, 0.95);
    g.position.set(CTRL.x0 + 0.06 + (0.15 - i * 0.04) / 2, y, CTRL.z1 + 0.009);
    controller.add(g); screenGlow.push(g);
  });
  controller.add(instances(new THREE.BoxGeometry(0.045, 0.03, 0.012), M.white, [0, 1, 2].map((k) => [[CTRL.x0 + 0.06 + k * 0.08, 1.33, CTRL.z1 + 0.006]])));   // buttons
  // connection box with the generator's own main breaker, where the power conduit leaves
  controller.add(boxMesh(BOX.x0, BOX.x1, BOX.y0, BOX.y1, BOX.z0, BOX.z1, M.ctrl));
  controller.add(boxMesh(BOX.x0 + 0.08, BOX.x0 + 0.17, 0.66, 0.76, BOX.z1, BOX.z1 + 0.03, M.white, 0));                  // breaker handle
  // the alternator's output leads into the box
  controller.add(smooth([[ALT.x1 + 0.04, ALT.cy - 0.12, ALT.cz - 0.12], [-4.92, 0.78, -1.38], [BOX.x0, 0.75, -1.45]], 0.018, M.cableBlack, 16));
  stage.registerPart("controller", controller, { anchor: [CTRL.x0 + 0.03, CTRL.y1 - 0.02, CTRL.z1 + 0.006], accent: "orange" });

  const battery = new THREE.Group(); battery.name = "part_battery";
  battery.add(boxMesh(BAT.x0, BAT.x1, BAT.y0, BAT.y1, BAT.z0, BAT.z1, M.battery));
  battery.add(collar([-6.06, BAT.y1 + 0.02, -0.79], "y", 0.025, 0.04, M.cableRed, 0));                                   // + post
  battery.add(collar([-6.24, BAT.y1 + 0.02, -0.79], "y", 0.025, 0.04, M.cableBlack, 0));                                 // - post
  battery.add(smooth([[-6.06, BAT.y1 + 0.04, -0.79], [-6.0, 0.86, -0.8], [-5.88, 0.8, -0.86], [-5.8, 0.72, -0.88]], 0.014, M.cableRed, 20));  // to the starter
  battery.add(smooth([[-6.24, BAT.y1 + 0.04, -0.79], [-6.25, 0.88, -0.84], [-6.22, 0.92, ENG.z1 + 0.01]], 0.014, M.cableBlack, 16));          // to the engine block
  battery.add(collar([-6.22, 0.92, ENG.z1 + 0.015], "z", 0.025, 0.02, M.steel, 0));                                      // ground lug
  stage.registerPart("battery", battery, { anchor: [(BAT.x0 + BAT.x1) / 2 + 0.05, BAT.y0 + 0.1, BAT.z1], accent: "orange" });

  /* ---------------------------------------------------------------- gas: meter set, branch, sediment trap, flex, regulator */
  const gasMeter = new THREE.Group(); gasMeter.name = "part_gas_meter";
  // service riser from the ground, service valve, regulator, then a loop over and down into the meter inlet
  const RISER = [[RX, GRADE, MZ], [RX, RISER_TOP, MZ], [METER.inX, RISER_TOP, MZ], [METER.inX, HUB_Y, MZ]];
  gasMeter.add(tube(RISER, 0.03, M.pipe, 0.08, 40));
  gasMeter.add(collar([RX, GRADE + 0.04, MZ], "y", 0.06, 0.05, M.pipe));                                                 // where the riser leaves the ground
  gasMeter.add(boxMesh(RX - 0.05, RX + 0.05, 0.42, 0.48, MZ - 0.05, MZ + 0.05, M.brass, 20));                             // service valve
  gasMeter.add(collar([RX, 0.72, MZ], "y", 0.09, 0.08, M.meter));                                                          // pressure regulator
  gasMeter.add(mesh(new THREE.ConeGeometry(0.075, 0.07, 20).translate(RX, 0.795, MZ), M.meter, 0));
  gasMeter.add(tube([[RX, 0.72, MZ + 0.08], [RX, 0.72, MZ + 0.17], [RX, 0.62, MZ + 0.17]], 0.02, M.pipe, 0.04, 12));     // regulator vent, turned down
  gasMeter.add(collar([RX, 0.61, MZ + 0.17], "y", 0.03, 0.03, M.pipe));                                                    // its screened cap
  // the meter: a case with a rounded top, an index window on the front, and two swivel hubs on top
  gasMeter.add(boxMesh(METER.x0, METER.x1, METER.y0, METER.y1, METER.z0, METER.z1, M.meter));
  {
    const top = new THREE.CylinderGeometry((METER.z1 - METER.z0) / 2, (METER.z1 - METER.z0) / 2, METER.x1 - METER.x0, 28, 1, false, 0, Math.PI);
    top.rotateZ(Math.PI / 2); top.scale(1, 0.32, 1);
    top.translate((METER.x0 + METER.x1) / 2, METER.y1, (METER.z0 + METER.z1) / 2);
    gasMeter.add(mesh(top, M.meter, 0));
  }
  gasMeter.add(boxMesh(METER.x0 + 0.04, METER.x1 - 0.04, 0.86, 0.99, METER.z1, METER.z1 + 0.008, keepDark(0x3a4249, { rough: 0.3 }), 0));   // index window
  gasMeter.add(instances(new THREE.CylinderGeometry(0.022, 0.022, 0.006, 16).rotateX(Math.PI / 2), M.white,
    [0, 1, 2, 3].map((k) => [[METER.x0 + 0.08 + k * 0.073, 0.925, METER.z1 + 0.011]])));                                // index dials
  gasMeter.add(boxMesh(METER.x0 + 0.08, METER.x1 - 0.08, 0.72, 0.79, METER.z1, METER.z1 + 0.006, M.white, 0));          // name plate
  gasMeter.add(collar([METER.inX, HUB_Y - 0.025, MZ], "y", 0.045, 0.05, M.brass));                                          // swivel nuts
  gasMeter.add(collar([METER.outX, HUB_Y - 0.025, MZ], "y", 0.045, 0.05, M.brass));
  gasMeter.add(boxMesh(METER.x1, SIDING_X0, 0.84, 0.88, MZ - 0.04, MZ + 0.04, M.steel, 0));                                // bracket to the wall
  stage.registerPart("gas_meter", gasMeter, { anchor: [METER.x0 + 0.05, 0.7, METER.z1], accent: "gold" });

  const branch = new THREE.Group(); branch.name = "part_gas_branch";
  branch.add(tube([[METER.outX, HUB_Y, MZ], [METER.outX, BRANCH_Y, MZ], [DROP_X, BRANCH_Y, MZ], [DROP_X, INLET_Y, MZ]], 0.03, M.pipe, 0.08, 60));
  branch.add(collar([METER.outX, GAS_TOP, MZ], "y", 0.045, 0.1, M.pipe));                                                  // tee for the house line
  branch.add(boxMesh(DROP_X - 0.05, DROP_X + 0.05, 1.0, 1.12, MZ - 0.05, MZ + 0.05, M.brass, 20));                         // shutoff valve
  branch.add(boxMesh(DROP_X - 0.015, DROP_X + 0.015, 1.02, 1.22, MZ + 0.05, MZ + 0.08, M.lever, 0));                       // its handle, in line with the pipe: open
  branch.add(collar([DROP_X, INLET_Y, MZ], "y", 0.045, 0.1, M.pipe));                                                       // sediment trap tee
  branch.add(tube([[DROP_X, INLET_Y, MZ], [DROP_X, 0.44, MZ]], 0.03, M.pipe, 0.05, 6));                                    // drip leg
  branch.add(collar([DROP_X, 0.43, MZ], "y", 0.04, 0.04, M.pipe));                                                          // its cap
  branch.add(tube([[DROP_X - 0.04, INLET_Y, MZ], [GEN.x1 + 0.03, INLET_Y, MZ]], 0.024, M.flex, 0.05, 8));                   // flexible connector
  {
    const rings = [];
    for (let x = DROP_X - 0.07; x >= GEN.x1 + 0.05; x -= 0.025) rings.push([[x, INLET_Y, MZ]]);
    branch.add(instances(new THREE.CylinderGeometry(0.03, 0.03, 0.01, 14).rotateZ(Math.PI / 2), M.flex, rings));          // corrugations
  }
  branch.add(collar([DROP_X - 0.05, INLET_Y, MZ], "x", 0.035, 0.03, M.brass));
  branch.add(collar([GEN.x1 + 0.02, INLET_Y, MZ], "x", 0.04, 0.04, M.brass));                                              // inlet fitting on the enclosure
  stage.registerPart("gas_branch", branch, { anchor: [DROP_X - 0.03, 1.2, MZ + 0.08], accent: "orange" });

  // the house line: from the tee through a sealed sleeve in the rim joist
  const houseGas = new THREE.Group(); houseGas.name = "part_house_gas";
  houseGas.add(tube([[METER.outX, GAS_TOP, MZ], [RIM_X1, GAS_TOP, MZ]], 0.03, M.pipe, 0.08, 8));
  houseGas.add(collar([SIDING_X0 - 0.015, GAS_TOP, MZ], "x", 0.06, 0.03, M.pipe));                                          // sealed sleeve, outside
  stage.registerPart("house_gas", houseGas, { anchor: [-3.5, GAS_TOP + 0.03, MZ + 0.02], accent: "gold" });
  // inside: down below the joists, hung along them, and back through a sleeve in the basement wall toward the
  // furnace and the water heater, which are beyond the drawn section
  const HOUSE_IN = [[RIM_X1, GAS_TOP, MZ], [HOUSE_RUN_X, GAS_TOP, MZ], [HOUSE_RUN_X, HANG, MZ], [HOUSE_BACK_X, HANG, MZ], [HOUSE_BACK_X, HANG, -D]];
  const houseGasIn = new THREE.Group(); houseGasIn.name = "part_house_gas_in";
  houseGasIn.add(tube(HOUSE_IN, 0.03, M.pipe, 0.1, 80));
  houseGasIn.add(collar([RIM_X1 + 0.015, GAS_TOP, MZ], "x", 0.06, 0.03, M.pipe));                                           // sealed sleeve, inside
  houseGasIn.add(collar([HOUSE_BACK_X, HANG, -D + 0.015], "z", 0.06, 0.03, M.pipe));                                        // sleeve in the basement wall
  houseGasIn.add(collar([HOUSE_BACK_X, HANG, -D + 0.004], "z", 0.1, 0.008, M.steel, 0));                                     // and its plate on the wall face
  JOISTS.slice(0, 4).forEach((x) => houseGasIn.add(boxMesh(x - 0.015, x + 0.015, HANG, SILL_TOP, MZ - 0.035, MZ + 0.035, M.steel, 0)));   // pipe hangers
  houseGasIn.add(boxMesh(HOUSE_BACK_X - 0.035, HOUSE_BACK_X + 0.035, HANG, SILL_TOP, -1.6, -1.57, M.steel, 0));
  stage.registerPart("house_gas_in", houseGasIn, { anchor: [-1.4, HANG - 0.03, MZ + 0.03], accent: "gold" });

  const fuel = new THREE.Group(); fuel.name = "part_fuel_line";
  fuel.add(boxMesh(-4.86, -4.66, 0.55, 0.71, -0.9, -0.7, M.brass));                                                         // regulator
  fuel.add(collar([-4.76, 0.76, MZ], "y", 0.04, 0.09, M.ctrl));                                                              // shutoff solenoid
  fuel.add(tube([[GEN.x1 - T, INLET_Y, MZ], [-4.66, INLET_Y, MZ]], 0.022, M.pipe, 0.03, 4));
  const HOSE = [[-4.86, 0.63, MZ], [-5.1, 0.63, MZ], [-5.1, 1.32, MZ], [-5.42, 1.62, -1.05], [-5.74, 1.65, -1.2]];
  fuel.add(tube(HOSE, 0.02, M.hose, 0.1, 48));
  fuel.add(collar([-5.745, 1.65, -1.2], "x", 0.03, 0.03, M.brass));                                                          // mixer fitting on the air cleaner
  stage.registerPart("fuel_line", fuel, { anchor: [-4.86, 0.63, -0.7], accent: "gold" });

  /* ---------------------------------------------------------------- power: utility meter, generator conduit */
  const uMeter = new THREE.Group(); uMeter.name = "part_utility_meter";
  uMeter.add(boxMesh(EMETER.x0, EMETER.x1, EMETER.y0, EMETER.y1, EMETER.z0, EMETER.z1, M.meter));                          // meter base
  uMeter.add(collar([EMETER.x0 - 0.025, EMETER.cy, UZ], "x", 0.17, 0.05, M.steel));                                         // ring
  uMeter.add(mesh(new THREE.SphereGeometry(0.15, 24, 12, 0, Math.PI * 2, 0, Math.PI / 2).rotateZ(Math.PI / 2).translate(EMETER.x0 - 0.05, EMETER.cy, UZ), mat(0xd7e4ec, { rough: 0.15, metal: 0.1, opacity: 0.7 }), 0)); // glass cover
  uMeter.add(tube([[(EMETER.x0 + EMETER.x1) / 2, GRADE, UZ], [(EMETER.x0 + EMETER.x1) / 2, EMETER.y0, UZ]], 0.04, M.conduit, 0.05, 6));   // service riser
  uMeter.add(collar([(EMETER.x0 + EMETER.x1) / 2, GRADE + 0.04, UZ], "y", 0.065, 0.05, M.conduit));
  uMeter.add(collar([(EMETER.x0 + EMETER.x1) / 2, EMETER.y0 - 0.02, UZ], "y", 0.06, 0.04, M.conduit));
  uMeter.add(tube([[EMETER.x1, 1.1, UZ], [RIM_X1, 1.1, UZ]], 0.04, M.conduit, 0.05, 4));                                   // through the wall
  uMeter.add(collar([RIM_X1 + 0.02, 1.1, UZ], "x", 0.065, 0.04, M.conduit));
  stage.registerPart("utility_meter", uMeter, { anchor: [EMETER.x0 - 0.2, EMETER.cy + 0.04, UZ + 0.05], accent: "cobalt" });

  // the generator's power conduit: down from the connection box through the base and the pad, buried in the
  // yard (not visible in the cut), and up beside the house into a sealed fitting in the foundation wall
  const genConduit = new THREE.Group(); genConduit.name = "part_gen_conduit";
  genConduit.add(tube([[-4.76, BOX.y0, GZ], [-4.76, GRADE - 0.05, GZ]], 0.04, M.conduit, 0.05, 6));
  genConduit.add(collar([-4.76, BOX.y0 - 0.02, GZ], "y", 0.06, 0.04, M.conduit));                                          // fitting under the connection box
  genConduit.add(tube([[CX, GRADE - 0.05, GZ], [CX, COND_Y, GZ], [WALL.x1, COND_Y, GZ]], 0.04, M.conduit, 0.06, 20));
  genConduit.add(collar([CX, GRADE + 0.04, GZ], "y", 0.065, 0.05, M.conduit));                                              // where it comes out of the ground
  genConduit.add(collar([WALL.x0 - 0.02, COND_Y, GZ], "x", 0.075, 0.04, M.conduit));                                       // sealed fitting, outside face
  stage.registerPart("gen_conduit", genConduit, { anchor: [CX - 0.04, 0.4, GZ + 0.04], accent: "teal" });

  /* ---------------------------------------------------------------- basement: transfer switch, main panel, subpanel */
  const wholeOnly = [], essentialOnly = [];
  const whole = (m) => { wholeOnly.push(m); return m; };
  const essential = (m) => { essentialOnly.push(m); return m; };

  const feeds = new THREE.Group(); feeds.name = "part_feeders";
  // the generator conduit inside: from the wall to the side of the transfer switch
  feeds.add(tube([[WALL.x1, COND_Y, GZ], [-2.72, COND_Y, GZ], [-2.72, COND_Y, UZ], [-2.72, CON.gy, UZ], [ATS.x0, CON.gy, UZ]], 0.04, M.conduit, 0.1, 60));
  feeds.add(collar([WALL.x1 + 0.02, COND_Y, GZ], "x", 0.075, 0.04, M.conduit));
  feeds.add(collar([ATS.x0 - 0.02, CON.gy, UZ], "x", 0.06, 0.04, M.conduit));
  // the utility service: into the top of the switch (whole house) or the top of the main panel (essential circuits)
  const UT = [[RIM_X1, 1.1, UZ], [-2.8, 1.1, UZ], [-2.8, 0.72, UZ]];
  feeds.add(whole(tube([...UT, [-2.25, 0.72, UZ], [-2.25, ATS.y1, UZ]], 0.04, M.conduit, 0.1, 60)));
  feeds.add(whole(collar([-2.25, ATS.y1 + 0.02, UZ], "y", 0.06, 0.04, M.conduit)));
  feeds.add(essential(tube([...UT, [-1.22, 0.72, UZ], [-1.22, MAIN.y1, UZ]], 0.04, M.conduit, 0.1, 60)));
  feeds.add(essential(collar([-1.22, MAIN.y1 + 0.02, UZ], "y", 0.06, 0.04, M.conduit)));
  // essential circuits: a breaker in the main panel feeds the switch's utility side
  feeds.add(essential(tube([[-1.45, MAIN.y1, UZ], [-1.45, 0.25, UZ], [-2.25, 0.25, UZ], [-2.25, ATS.y1, UZ]], 0.035, M.conduit, 0.1, 40)));
  feeds.add(essential(collar([-1.45, MAIN.y1 + 0.02, UZ], "y", 0.055, 0.04, M.conduit)));
  feeds.add(essential(collar([-2.25, ATS.y1 + 0.02, UZ], "y", 0.055, 0.04, M.conduit)));
  // the switch output: a nipple to the main panel (whole house) or a conduit to the essentials subpanel
  feeds.add(whole(tube([[ATS.x1, -0.8, UZ], [MAIN.x0, -0.8, UZ]], 0.04, M.conduit, 0.05, 4)));
  feeds.add(whole(collar([ATS.x1 + 0.02, -0.8, UZ], "x", 0.06, 0.04, M.conduit)));
  feeds.add(whole(collar([MAIN.x0 - 0.02, -0.8, UZ], "x", 0.06, 0.04, M.conduit)));
  const SUB_RUN = [[CON.strip, ATS.y0, UZ], [CON.strip, -1.75, UZ], [(SUB.x0 + SUB.x1) / 2, -1.75, UZ], [(SUB.x0 + SUB.x1) / 2, SUB.y0, UZ]];
  feeds.add(essential(tube(SUB_RUN, 0.035, M.conduit, 0.1, 50)));
  feeds.add(essential(collar([CON.strip, ATS.y0 - 0.02, UZ], "y", 0.055, 0.04, M.conduit)));
  feeds.add(essential(collar([(SUB.x0 + SUB.x1) / 2, SUB.y0 - 0.02, UZ], "y", 0.055, 0.04, M.conduit)));
  stage.registerPart("feeders", feeds, { anchor: [-2.72, -0.2, UZ + 0.04], accent: "teal" });

  const ats = new THREE.Group(); ats.name = "part_transfer_switch";
  ats.add(boxMesh(ATS.x0, ATS.x1, ATS.y0, ATS.y1, ATS.z0, ATS.z0 + 0.02, M.ats));                                          // back
  ats.add(boxMesh(ATS.x0, ATS.x0 + T, ATS.y0, ATS.y1, ATS.z0, ATS.z1, M.ats));                                             // sides, top, bottom
  ats.add(boxMesh(ATS.x1 - T, ATS.x1, ATS.y0, ATS.y1, ATS.z0, ATS.z1, M.ats));
  ats.add(boxMesh(ATS.x0, ATS.x1, ATS.y1 - T, ATS.y1, ATS.z0, ATS.z1, M.ats));
  ats.add(boxMesh(ATS.x0, ATS.x1, ATS.y0, ATS.y0 + T, ATS.z0, ATS.z1, M.ats));
  ats.add(boxMesh(ATS.x0 + 0.07, ATS.x1 - 0.07, ATS.y0 + 0.08, ATS.y1 - 0.08, ATS.z0 + 0.02, ATS.z0 + 0.045, M.insulator, 0)); // insulating board
  {
    const fixed = [];
    for (const y of [CON.uy, CON.gy]) for (const x of [CON.xa, CON.xb]) fixed.push([[x, y, -2.105]]);
    ats.add(instances(new THREE.BoxGeometry(0.08, 0.06, 0.09), M.copper, fixed));                                          // fixed contacts
  }
  ats.add(boxMesh(-2.31, -2.19, -0.3, -0.22, -2.15, -2.09, M.copper, 0));                                                    // incoming lug at the top
  ats.add(tube([[-2.25, -0.3, -2.12], [-2.25, -0.38, -2.12], [CON.xa, -0.4, -2.12], [CON.xa, CON.uy + 0.03, -2.12]], 0.012, M.copper, 0.04, 16));   // to the utility contacts
  ats.add(boxMesh(CON.strip - 0.02, CON.strip + 0.02, CON.gy - 0.03, CON.uy + 0.03, -2.15, -2.1, M.copper, 0));                                  // load strip
  ats.add(boxMesh(ATS.x0 + 0.1, ATS.x0 + 0.28, ATS.y0 + 0.1, ATS.y0 + 0.2, -2.16, -2.12, mat(0x2f8f5b, { rough: 0.5, lock: true }), 0));         // sensing board

  ats.add(collar([-2.3, (CON.uy + CON.gy) / 2, -2.1], "y", 0.015, CON.uy - CON.gy + 0.24, M.steel, 0));                      // guide rod for the contact bar
  stage.registerPart("transfer_switch", ats, { anchor: [ATS.x1 - 0.015, ATS.y0 + 0.12, ATS.z1], accent: "orange" });
  // the moving contact bar is its own part, so its label follows it up and down
  const carrier = new THREE.Group(); carrier.name = "part_interlock";
  carrier.add(boxMesh(CON.xa - 0.06, CON.strip + 0.03, -0.05, 0.05, -2.08, -2.03, M.copper, 0));                          // the moving contacts, drawn as one copper bar
  carrier.add(boxMesh(-2.36, -2.24, -0.07, 0.07, -2.11, -2.02, M.insulator, 0));                                             // its insulating block on the rod
  carrier.position.y = CON.upY;
  stage.registerPart("interlock", carrier, { anchor: [CON.xb + 0.07, 0, -2.03], accent: "orange" });

  const mainPanel = new THREE.Group(); mainPanel.name = "part_main_panel";
  mainPanel.add(boxMesh(MAIN.x0, MAIN.x1, MAIN.y0, MAIN.y1, MAIN.z0, MAIN.z1, M.panel));
  mainPanel.add(boxMesh(MAIN.x0 + 0.08, MAIN.x1 - 0.08, MAIN.y0 + 0.08, MAIN.y1 - 0.08, MAIN.z1, MAIN.z1 + 0.008, M.deadFront, 20)); // dead front
  {
    const list = [];
    for (let r = 0; r < 8; r++) for (const x of [-1.32, -1.13]) list.push([[x, -0.5 - r * 0.115, MAIN.z1 + 0.02]]);
    mainPanel.add(instances(new THREE.BoxGeometry(0.15, 0.06, 0.025), M.ctrl, list));                                       // breakers
  }
  mainPanel.add(boxMesh(-1.31, -1.14, -0.33, -0.18, MAIN.z1 + 0.008, MAIN.z1 + 0.035, M.ctrl, 0));                          // main breaker
  stage.registerPart("main_panel", mainPanel, { anchor: [MAIN.x1 - 0.06, MAIN.y0 + 0.2, MAIN.z1 + 0.008], accent: "orange" });

  const subPanel = new THREE.Group(); subPanel.name = "part_sub_panel";
  const subBody = new THREE.Group();
  subBody.add(boxMesh(SUB.x0, SUB.x1, SUB.y0, SUB.y1, SUB.z0, SUB.z1, M.panel));
  subBody.add(boxMesh(SUB.x0 + 0.06, SUB.x1 - 0.06, SUB.y0 + 0.06, SUB.y1 - 0.06, SUB.z1, SUB.z1 + 0.008, M.deadFront, 20));
  {
    const list = [];
    for (let r = 0; r < 5; r++) for (const x of [-0.37, -0.18]) list.push([[x, -0.42 - r * 0.115, SUB.z1 + 0.02]]);
    subBody.add(instances(new THREE.BoxGeometry(0.14, 0.06, 0.025), M.ctrl, list));
  }
  subPanel.add(essential(subBody));
  stage.registerPart("sub_panel", subPanel, { anchor: [SUB.x1 - 0.05, SUB.y0 + 0.15, SUB.z1 + 0.008], accent: "orange" });

  /* ---------------------------------------------------------------- winter: snow drifted against the exhaust end */
  const snow = new THREE.Group(); snow.name = "part_snow";
  {
    const s = new THREE.Shape();
    s.moveTo(X_L + 0.05, GRADE + 0.03);
    s.quadraticCurveTo(-7.35, GRADE + 0.1, -7.2, 0.72);
    s.quadraticCurveTo(-7.08, 1.1, GEN.x0 - 0.01, 1.24);
    s.lineTo(GEN.x0 - 0.01, GRADE + 0.03);
    s.closePath();
    const g = new THREE.ExtrudeGeometry(s, { depth: GEN.z1 - GEN.z0 + 0.3, bevelEnabled: true, bevelThickness: 0.06, bevelSize: 0.05, bevelSegments: 3, curveSegments: 14 });
    g.translate(0, 0, GEN.z0 - 0.15);
    snow.add(mesh(g, M.snow, 0));
    snow.add(boxMesh(GEN.x0 - 0.05, GEN.x1 + 0.05, GEN.y1 + 0.05, GEN.y1 + 0.13, GEN.z0 - 0.05, GEN.z1 + 0.05, M.snow, 0));   // snow on the lid
  }
  stage.registerPart("snow", snow, { anchor: [-7.25, 0.72, GEN.z1 + 0.12], accent: "cobalt" });

  /* ---------------------------------------------------------------- flows */
  const PR = 0.03;    // power streak radius
  const ribbons = [];
  const rib = (opts, top = true) => { const r = flowRibbon({ speed: 0.25, opacity: 0.95, ...opts }); if (top) onTop(r); ribbons.push(r); return r; };
  const along = (pts, n = 60, rad = 0.1) => samples(elbowPath(pts, rad), n);

  // gas, outside: up the riser into the meter inlet; out of the meter outlet to the house line and to the generator
  // branch. Inside the meter case the flow is not drawn, so no streak crosses the case.
  const gasSupply = rib({ curves: [along(RISER, 50, 0.08)], radius: 0.022, color: GAS.dark, speed: 0.16, particleCount: 8 });
  const gasToGen = rib({ curves: [along([[METER.outX, HUB_Y, MZ], [METER.outX, BRANCH_Y, MZ], [DROP_X, BRANCH_Y, MZ], [DROP_X, INLET_Y, MZ], [GEN.x1 + 0.03, INLET_Y, MZ]], 70, 0.08)], radius: 0.022, color: GAS.dark, speed: 0.16, particleCount: 10 });
  const gasToHouse = rib({ curves: [along([[METER.outX, HUB_Y, MZ], [METER.outX, GAS_TOP, MZ], [RIM_X1, GAS_TOP, MZ]], 30, 0.06)], radius: 0.022, color: GAS.dark, speed: 0.16, particleCount: 5 });
  const gasFlow = new THREE.Group(); gasFlow.add(gasSupply.group, gasToGen.group, gasToHouse.group);
  stage.registerPart("gas_flow", gasFlow, { anchor: [DROP_X, 0.85, MZ + 0.03], accent: "gold" });
  // gas, inside the house: along the house line to the wall sleeve
  const gasHouseIn = rib({ curves: [along(HOUSE_IN, 80, 0.1)], radius: 0.022, color: GAS.dark, speed: 0.16, particleCount: 12 });
  const houseGasFlow = new THREE.Group(); houseGasFlow.add(gasHouseIn.group);
  stage.registerPart("house_gas_flow", houseGasFlow, { anchor: [-1.0, HANG, MZ], accent: "gold" });
  // gas, inside the enclosure: through the regulator and the hose to the mixer on the air cleaner
  const gasIn = rib({ curves: [along([[GEN.x1 + 0.03, INLET_Y, MZ], [-4.66, INLET_Y, MZ], [-4.86, 0.63, MZ], ...HOSE.slice(1)], 60, 0.1)], radius: 0.02, color: GAS.dark, speed: 0.16, particleCount: 10 });
  const gasFlowIn = new THREE.Group(); gasFlowIn.add(gasIn.group);
  stage.registerPart("gas_flow_in", gasFlowIn, { anchor: [-5.1, 1.0, MZ], accent: "gold" });

  // exhaust, inside: from the heads through the muffler to the tailpipe
  const exhIn = rib({ curves: [along([...EXH, [MUF.x, MUF.y, -1.25], [TAIL_X + 0.02, TAIL_Y, TAIL_Z]], 50, 0.08)], radius: 0.022, color: FLOW.flueHot, speed: 0.4, particleCount: 10 });
  const exhaustIn = new THREE.Group(); exhaustIn.add(exhIn.group);
  stage.registerPart("exhaust_flow_in", exhaustIn, { anchor: [MUF.x, MUF.y + MUF.r, -1.0], accent: "ember" });
  // exhaust, outside: out of the tailpipe, away from the house, rising and cooling until it leaves the drawing
  // every streak starts inside the tailpipe, so the plume leaves the outlet itself (the pipe hides the first bit)
  const plume = (dy, dz) => [[TAIL_X + 0.12, TAIL_Y, TAIL_Z], [TAIL_X - 0.2, TAIL_Y + 0.02 + dy * 0.15, TAIL_Z + dz * 0.4], [TAIL_X - 0.45, TAIL_Y + 0.22 + dy * 0.5, TAIL_Z + dz], [TAIL_X - 0.6, TAIL_Y + 0.6 + dy, TAIL_Z + dz * 1.3], [TAIL_X - 0.68, TAIL_Y + 1.05 + dy * 1.3, TAIL_Z + dz * 1.5]];
  const exhOut = rib({ curves: [plume(0, 0), plume(0.12, 0.18), plume(-0.1, -0.15)].map((p) => samples(new THREE.CatmullRomCurve3(p.map((q) => new THREE.Vector3(...q))), 50)), radius: 0.045, color: SMOKE.dark, colorStops: { start: FLOW.flueHot, mid: 0xe8705f, end: SMOKE.dark, midAt: 0.45 }, speed: 0.3, particleCount: 24, opacity: 0.85, swirlAmp: 0.05 }, false);
  const exhaustFlow = new THREE.Group(); exhaustFlow.add(exhOut.group);
  stage.registerPart("exhaust_flow", exhaustFlow, { anchor: [TAIL_X - 0.5, TAIL_Y + 0.22, TAIL_Z], accent: "ember" });

  // utility power, outside: up the service riser, through the meter, and through the wall
  const utilOut = rib({ curves: [along([[(EMETER.x0 + EMETER.x1) / 2, GRADE + 0.02, UZ], [(EMETER.x0 + EMETER.x1) / 2, EMETER.cy, UZ], [EMETER.x1 - 0.05, EMETER.cy, UZ], [EMETER.x1 - 0.05, 1.1, UZ], [RIM_X1, 1.1, UZ]], 50, 0.06)], radius: PR, color: UTIL.dark, particleCount: 10 });
  const utilFlow = new THREE.Group(); utilFlow.add(utilOut.group);
  stage.registerPart("utility_flow", utilFlow, { anchor: [(EMETER.x0 + EMETER.x1) / 2, 0.6, UZ + 0.04], accent: "cobalt" });

  // generator power, inside the enclosure: from the alternator windings into the connection box and out
  const genInside = rib({ curves: [along([[-5.25, ALT.cy + 0.2, ALT.cz + 0.12], [ALT.x1 + 0.04, ALT.cy - 0.12, ALT.cz - 0.12], [-4.92, 0.78, -1.38], [-4.76, 0.7, GZ], [-4.76, GRADE + 0.02, GZ]], 30, 0.06)], radius: PR, color: GENP.dark, particleCount: 6 });
  const genFlowIn = new THREE.Group(); genFlowIn.add(genInside.group);
  stage.registerPart("gen_flow_in", genFlowIn, { anchor: [ALT.x1 + 0.04, ALT.cy - 0.12, ALT.cz - 0.12], accent: "teal" });
  // generator power, outside: up out of the ground beside the house and into the foundation wall
  const genOut = rib({ curves: [along([[CX, GRADE + 0.02, GZ], [CX, COND_Y, GZ], [WALL.x0, COND_Y, GZ]], 20, 0.06)], radius: PR, color: GENP.dark, particleCount: 4 });
  const genFlow = new THREE.Group(); genFlow.add(genOut.group);
  stage.registerPart("gen_flow", genFlow, { anchor: [CX, 0.42, GZ + 0.04], accent: "teal" });

  // power in the basement: each source into the switch, and from the switch to the panel it feeds
  const UT_IN = [[RIM_X1, 1.1, UZ], [-2.8, 1.1, UZ], [-2.8, 0.72, UZ]];
  const INTO_UTIL = [[-2.25, -0.3, -2.03], [-2.25, -0.38, -2.03], [CON.xa, -0.4, -2.03], [CON.xa, CON.uy, -2.03]];
  const LOAD_MAIN = [[CON.strip, -0.8, -2.03], [ATS.x1, -0.8, UZ], [MAIN.x0, -0.8, UZ]];
  const LOAD_SUB = [[CON.strip, ATS.y0, UZ], [CON.strip, -1.75, UZ], [(SUB.x0 + SUB.x1) / 2, -1.75, UZ], [(SUB.x0 + SUB.x1) / 2, SUB.y0, UZ]];
  const utilWhole = rib({ curves: [along([...UT_IN, [-2.25, 0.72, UZ], [-2.25, ATS.y1, UZ], ...INTO_UTIL, [CON.xa, CON.upY, -2.03], [CON.strip, CON.upY, -2.03], ...LOAD_MAIN], 120, 0.08)], radius: PR, color: UTIL.dark, particleCount: 18 });
  const utilEss = rib({ curves: [
    along([...UT_IN, [-1.22, 0.72, UZ], [-1.22, MAIN.y1, UZ]], 60, 0.08),
    along([[-1.45, MAIN.y1, UZ], [-1.45, 0.25, UZ], [-2.25, 0.25, UZ], [-2.25, ATS.y1, UZ], ...INTO_UTIL, [CON.xa, CON.upY, -2.03], [CON.strip, CON.upY, -2.03], [CON.strip, CON.gy, -2.03], ...LOAD_SUB], 120, 0.08),
  ], radius: PR, color: UTIL.dark, particleCount: 20 });
  const GEN_IN = [[WALL.x1, COND_Y, GZ], [-2.72, COND_Y, GZ], [-2.72, COND_Y, UZ], [-2.72, CON.gy, UZ], [CON.xa, CON.gy, -2.03], [CON.xa, CON.downY, -2.03], [CON.strip, CON.downY, -2.03]];
  const genWhole = rib({ curves: [along([...GEN_IN, [CON.strip, -0.82, -2.03], ...LOAD_MAIN.slice(1)], 120, 0.08)], radius: PR, color: GENP.dark, particleCount: 18 });
  const genEss = rib({ curves: [along([...GEN_IN, [CON.strip, CON.gy, -2.03], ...LOAD_SUB], 120, 0.08)], radius: PR, color: GENP.dark, particleCount: 18 });
  const housePower = new THREE.Group(); housePower.add(utilWhole.group, utilEss.group, genWhole.group, genEss.group);
  stage.registerPart("house_power", housePower, { anchor: [-2.72, 0.1, UZ + 0.04], accent: "teal" });

  /* ---------------------------------------------------------------- animation from the model */
  const num = (v, f) => (Number.isFinite(Number(v)) ? Number(v) : f);
  const clamp01 = (v) => Math.max(0, Math.min(1, v));
  let theme = ctx.theme === "dark" ? "dark" : "light";
  let carrierY = CON.downY;
  let shownVariant = null;
  let t = 0;
  const handle = sceneHandle(stage, (d, sim) => {
    t += d;
    const variant = sim.variant === "essential" ? "essential" : "whole";
    if (variant !== shownVariant) {
      shownVariant = variant;
      wholeOnly.forEach((m) => { m.visible = variant === "whole"; });
      essentialOnly.forEach((m) => { m.visible = variant === "essential"; });
    }
    const util = num(sim.utilityNorm, 0) > 0.5;
    const running = num(sim.engineNorm, 1) > 0.5;
    const houseGas = num(sim.houseGasNorm, 1) > 0.5;
    const feeding = num(sim.genFeedNorm, 1) > 0.5;
    const gas = clamp01(num(sim.gasNorm, 0.48));
    const load = clamp01(num(sim.loadNorm, 0.37));
    const ats = clamp01(num(sim.atsNorm, 1));
    const dark = theme === "dark";

    // the engine shakes a little and the rotor spins whenever it runs; with the engine off both are still
    if (running) {
      rotor.rotation.x -= d * 14;
      engineBody.position.set(Math.sin(t * 61) * 0.004, Math.sin(t * 47) * 0.003, 0);
    } else engineBody.position.set(0, 0, 0);
    // the one contact bar slides to the side the switch has picked
    const targetY = CON.upY + (CON.downY - CON.upY) * ats;
    carrierY += (targetY - carrierY) * Math.min(1, d * 6);
    carrier.position.y = carrierY;
    screenGlow.forEach((g, i) => { g.material.opacity = 0.75 + 0.2 * Math.sin(t * 3 + i); });

    const gasHex = dark ? GAS.dark : GAS.light;
    gasSupply.group.visible = running || houseGas;
    gasToGen.group.visible = running;
    gasIn.group.visible = running;
    gasToHouse.group.visible = houseGas;
    gasHouseIn.group.visible = houseGas;
    [gasSupply, gasToGen, gasIn, gasToHouse, gasHouseIn].forEach((r) => r.update(d, { speedScale: 0.35 + 1.3 * gas, opacityScale: 1, colorHex: gasHex }));
    exhIn.group.visible = running;
    exhOut.group.visible = running;
    exhIn.update(d, { speedScale: 0.5 + 1.2 * gas, opacityScale: 1 });
    exhOut.update(d, { speedScale: 0.5 + 1.0 * gas, opacityScale: 0.75 + 0.35 * gas, colorHex: dark ? SMOKE.dark : SMOKE.light });

    const utilHex = dark ? UTIL.dark : UTIL.light;
    const genHex = dark ? GENP.dark : GENP.light;
    utilOut.group.visible = util;
    utilWhole.group.visible = util && variant === "whole";
    utilEss.group.visible = util && variant === "essential";
    [utilOut, utilWhole, utilEss].forEach((r) => r.update(d, { speedScale: 1, opacityScale: 1, colorHex: utilHex }));
    genInside.group.visible = feeding;
    genOut.group.visible = feeding;
    genWhole.group.visible = feeding && variant === "whole";
    genEss.group.visible = feeding && variant === "essential";
    [genInside, genOut, genWhole, genEss].forEach((r) => r.update(d, { speedScale: 0.45 + 1.4 * load, opacityScale: 1, colorHex: genHex }));
  });
  // remember the theme, so the flows can take their light-ground shades
  const setTheme = handle.setTheme;
  handle.setTheme = (th) => { theme = th === "dark" ? "dark" : "light"; setTheme(th); };
  return handle;
}

globalThis.STUDIO_SCENE = { mount };
