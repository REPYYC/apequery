import * as THREE from "three";
import { addArchitecturalEdges, airVolume, createStudioStage, cutawayCylinder, flowRibbon } from "lesson-engine";
import { FLOW, plate, rod, sceneHandle, solid } from "../_shared/scene-kit.mjs";

/**
 * Central air conditioner, drawn as a section through the side yard, the outside wall and the basement
 * mechanical room of a detached house, with the duct trunk rising to the main floor. Everything in front of the
 * cut plane is removed. The soil, the foundation wall, the footing, the basement floor, the floor framing and the
 * main-floor wall show as cut faces, shaded the way an architect shades a section: soil with diagonal hatching,
 * concrete with stipple, gravel with small stones, framing lumber with a cross, wall insulation with loops.
 *
 * VERIFIED_ARCHITECTURE (one common layout; makers and installers differ, see the Evidence limits):
 *   - Outdoor condensing unit on a concrete pad in the side yard. The outdoor coil (copper tubes through thin
 *     aluminium fins) wraps the back and both sides. The fan motor hangs from a bracket bolted under the top
 *     grille, as on most top-discharge units, so lifting the top off lifts the fan and motor with it. The fan
 *     pulls outdoor air in through the coil and blows it up and out. The compressor stands in the middle.
 *     The front corner nearest the house holds the electrical box and the two service valves where the line set
 *     connects. The plain front panel comes off for service; the close-ups draw it off and keep the top on.
 *   - An electrical disconnect box on the house wall beside the unit, fed through the wall, with a flexible
 *     conduit (a whip) to a knockout in the unit's corner panel.
 *   - Line set: a larger suction line in dark foam insulation and a smaller bare copper liquid line. Both leave
 *     the service valves, rise, pass through one sealed sleeve in the rim joist (the board on top of the
 *     foundation wall), drop down the inside of the wall and run to the indoor coil.
 *   - Indoor: an upflow gas furnace on the basement floor. Its doors are off, so the blower shows at the bottom
 *     and the idle heat exchanger above it. Return air comes down a return drop from a floor grille, through a
 *     filter in a slot, and into the side of the blower compartment. The blower pushes it up through the
 *     furnace into a cased A-shaped coil sitting on top. The coil case is drawn with its front off; it stands a
 *     little taller than the A, and a cap closes the top of the A where the two slabs meet. The liquid
 *     line enters the case and feeds an expansion device and a distributor at the bottom of the A; the suction
 *     line leaves from a header over the top. A drain pan sits under the coil, and a condensate line with a
 *     trap runs from the pan to a floor drain. Above the coil a plenum box feeds the supply trunk, which runs
 *     toward the outside wall under the floor joists; a boot rises between two joists to a floor register.
 *   - A thermostat on the main-floor wall. Its cable runs inside the wall and the floor and comes down to the
 *     furnace. The control wire to the outdoor unit, the furnace's gas line, vent pipes and power are not drawn.
 *   - Flows (colours follow the house model): refrigerant hot gas pink from the compressor into the outdoor
 *     coil, turning to violet liquid as it gives up heat; violet liquid back along the liquid line; cold
 *     refrigerant light blue from the expansion device through the indoor coil and back along the suction line.
 *     House air: in this lesson the return air is drawn in a warm amber (RETURN_AIR below, a local override of
 *     the shared violet-blue), because here it is the warm house air, so it does not look as cold as the light
 *     blue cooled supply air; the supply streaks turn from amber to light blue as they pass the coil. Outdoor
 *     air mint in through the coil faces up to the fan, then a soft warm haze rising from the top grille.
 *     Condensate in the drain colour. Air is drawn as wide soft streaks inside the ducts; refrigerant as thin
 *     streaks that stay on the drawn copper tubes.
 *   - Canonical numbers used by the model: 10.5 kW rated at 35 C outdoors, 570 L/s design airflow, 24 C return
 *     air, supply air about 12.8 C and coil about 5.3 C at 30 C outdoors, about 4.9 L/h of condensate.
 *
 * Coordinates: 1 unit is about 0.5 m across the drawing, but heights in the basement and the distance between
 * the outdoor unit and the furnace are squeezed to fit. Y is up and the basement floor is at Y -2.7; the ground
 * outdoors is at Y 0.3. X runs from the yard (-X) through the foundation wall (X -3.3..-2.9) into the basement
 * (+X). The cut plane is Z 0, the section runs back to Z -2.0, and the camera looks from +Z, a little from the
 * right and above, so the inside faces of the basement and the right side of the outdoor unit show.
 */

/* ------------------------------------------------------------------ layout */
const D = 2.0;                                   // section depth behind the cut plane
const GRADE = 0.3;                               // outdoor ground
const X_L = -6.8, X_R = 2.45;                    // left and right edges of the drawn section
const STRIP = -4.2, YARD_BOT = -0.45;            // the yard is cut shallow left of STRIP, deep beside the wall
const WALL = { x0: -3.3, x1: -2.9, y0: -3.06, top: 0.75 };
const FOOT = { x0: -3.6, x1: -2.6, y0: -3.4, y1: -3.06 };
const FLOOR = -2.7, SLAB_BOT = -2.86, GRAVEL_BOT = -3.06, SOIL_BOT = -3.4;
const SILL_TOP = 0.83, JOIST_TOP = 1.3, SUB_TOP = 1.36, TOP = 2.75;
const RIM_X1 = -3.21;                            // rim joist X -3.3..-3.21
const SIDING_X0 = -3.36;
const UWALL_X1 = -3.0;                           // main-floor wall X -3.3..-3.0
const JOISTS = [-2.6, -1.8, -1.0, -0.2, 0.6, 1.4, 2.2];
const JW = 0.09;

const OU = { x0: -6.05, x1: -4.45, z0: -1.9, z1: -0.4, y0: 0.44, y1: 1.95 };   // outdoor cabinet
const FAN = { x: -5.25, z: -1.15, r: 0.5 };
const COMP = { x: -5.45, z: -1.05, r: 0.22, y0: 0.5, y1: 1.12 };
const LINE_Y = 1.05;                             // height of the line set where it passes through the rim
const SUC = { r: 0.05, z: -0.55, xOut: -4.0, xIn: -2.72, yIn: -0.45 };   // suction line in its insulation
const LIQ = { r: 0.02, z: -0.41, xOut: -3.9, xIn: -2.84, yIn: -0.62 };    // bare liquid line

const FURN = { x0: -0.6, x1: 0.6, z0: -1.6, z1: -0.3, y1: -1.3 };          // furnace, from the floor up
const CASE = { y0: -1.3, y1: 0.0 };                                         // coil case on top of the furnace, taller than the A
const PLEN = { y0: CASE.y1, y1: SILL_TOP, z0: -1.55, z1: -0.35 };           // supply plenum
const TRUNK = { x0: -2.5, y0: 0.15, y1: SILL_TOP, z0: -1.45, z1: -0.75 };   // supply trunk under the joists
const BOOT = { x0: -2.45, x1: -2.1, z0: -1.25, z1: -0.95 };
const RET = { x0: 1.52, x1: 2.08, z0: -1.35, z1: -0.55, runY0: -2.6, runY1: -1.9 }; // return drop and run
const FILTER_Y = -1.16;
const DRAIN = { x: -1.25, z: -0.5 };                                         // floor drain
const STAT = { x: 0.85, y: 2.2 };                                            // thermostat on the main-floor wall

// A-coil: two slabs leaning together; feet in the drain pan, apex at the top
const SLAB_T = 0.13;
const A_FOOT = { x: 0.42, y: -1.08 }, A_APEX = { x: 0.06, y: -0.36 };
const A_Z0 = -1.5, A_Z1 = -0.41;

const COLOUR = {
  soil: 0xa48f77, grass: 0x8aa570, gravel: 0xbab4a7, concrete: 0xd5d2c9, wood: 0xdcc296, woodCut: 0xcdb084,
  insul: 0xeedfb4, siding: 0xe9e6dc,
  unit: 0x93aaa6, unitDark: 0x76898a, fin: 0xd5dadf, copper: 0xc8794a, brass: 0xc9a54a,
  steel: 0x9aa3ab, furnace: 0x9fb2c8, duct: 0xc9d0d6, pvc: 0xf2f2ee, comp: 0x6f8273,
  foam: 0x3a3e44, foamDarkTheme: 0x6b6f75, whip: 0x6b6f75, cable: 0x7a5c3e, ice: 0xeef8ff, pad: 0xc9c6bd,
};

// Local flow colours (the shared FLOW table is not changed).
// Return air is the warm house air on its way back to the coil. The shared violet-blue reads as cold beside the
// light blue cooled air, so this lesson draws it in a warm amber, and the supply streaks turn from amber to light
// blue as they pass the coil.
const RETURN_AIR = 0xd99545;
// Outdoor air drawn in through the coil: the shared mint in the dark theme; a deeper mint on the light ground,
// where the pale mint washes out.
const INTAKE_LIGHT = 0x1a9a6a;
// The air leaving the top of the outdoor unit: a soft warm haze, not streaks. On the dark ground a paler peach
// keeps the thin haze from reading as brown smoke.
const EXHAUST = 0xf2a06a, EXHAUST_PALE = 0xffdcc4, EXHAUST_DARK = 0xffc39a;

const CAMERA_PRESETS = {
  hero: { position: [1.4, 2.5, 12], target: [-2.15, -0.85, -1.0], zoom: 0.57 },
  indoor: { position: [2.6, 1.82, 12], target: [-0.35, -1.31, -1.0], zoom: 0.8 },
  compressor: { position: [-6.2, 2.85, 12], target: [-4.6, 0.6, -1.0], zoom: 1.05 },
  outdoor: { position: [-6.2, 3.2, 12], target: [-4.6, 0.75, -1.0], zoom: 1.05 },
  drain: { position: [2.45, 1.82, 12], target: [-0.5, -1.31, -1.0], zoom: 0.8 },
  airflow: { position: [2.75, 1.82, 12], target: [-0.2, -1.31, -1.0], zoom: 0.8 },
  problems: { position: [2.6, 1.82, 12], target: [-0.35, -1.31, -1.0], zoom: 0.8 },
  tryit: { position: [2.1, 1.82, 12], target: [-0.85, -1.31, -1.0], zoom: 0.8 },
};

/* ------------------------------------------------------------------ materials */

// a standard material in a fixed colour; lock keeps the colour when another part is in focus
function mat(hex, { rough = 0.7, metal = 0.05, lock = false, side, map } = {}) {
  const m = new THREE.MeshStandardMaterial({ color: hex, roughness: rough, metalness: metal, polygonOffset: true, polygonOffsetFactor: 1, polygonOffsetUnits: 1 });
  if (side) m.side = side;
  if (map) m.map = map;
  if (lock) m.userData.lockColor = true;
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
// a short collar or fitting around a pipe, lying along an axis
function collar(at, axis, rOut, len, material) {
  const g = new THREE.CylinderGeometry(rOut, rOut, len, 24);
  if (axis === "x") g.rotateZ(Math.PI / 2);
  if (axis === "z") g.rotateX(Math.PI / 2);
  const m = mesh(g, material, 40);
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
// a refrigerant, drain or air streak that is drawn over the tube it runs in, so it shows through the tube wall
function onTop(ribbon, order = 12) {
  ribbon.group.traverse((o) => {
    if (!o.isMesh) return;
    o.renderOrder = order;
    for (const m of Array.isArray(o.material) ? o.material : [o.material]) m.depthTest = false;
  });
  return ribbon;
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
    wallFace: mat(0xeceae3, { rough: 0.9, lock: true }),
    siding: mat(COLOUR.siding, { rough: 0.8, lock: true }),
    unit: mat(COLOUR.unit, { rough: 0.55, metal: 0.15 }),
    unitDark: mat(COLOUR.unitDark, { rough: 0.55, metal: 0.15 }),
    fin: mat(COLOUR.fin, { rough: 0.45, metal: 0.35, lock: true }),
    copper: mat(COLOUR.copper, { rough: 0.35, metal: 0.55, lock: true }),
    brass: mat(COLOUR.brass, { rough: 0.35, metal: 0.55, lock: true }),
    steel: mat(COLOUR.steel, { rough: 0.5, metal: 0.35 }),
    furnace: mat(COLOUR.furnace, { rough: 0.55, metal: 0.15 }),
    duct: mat(COLOUR.duct, { rough: 0.5, metal: 0.3, side: THREE.DoubleSide }),
    pvc: mat(COLOUR.pvc, { rough: 0.45 }),
    comp: mat(COLOUR.comp, { rough: 0.5, metal: 0.2 }),
    pad: mat(COLOUR.pad, { rough: 0.9, lock: true }),
  };
  // the whip and the thermostat cable stay a mid-dark tone in both themes
  const keepDark = (hex) => { const m = mat(hex, { rough: 0.8, lock: true }); m.userData.keepDark = true; return m; };
  // The suction line's foam is near black in the light theme, as real foam is. In the dark theme it takes a
  // mid grey (the stage's darkTintHex), so the line still stands out from the dark ground.
  M.foam = mat(COLOUR.foam, { rough: 0.85, lock: true });
  M.foam.userData.darkTintHex = COLOUR.foamDarkTheme;
  M.whip = keepDark(COLOUR.whip);
  M.cable = keepDark(COLOUR.cable);
  M.grate = keepDark(0x6b6f75);

  /* ---------------------------------------------------------------- the yard, the foundation and the basement floor */
  // The context is split into pieces so a close-up can show only the slice around the part it is about.
  const yard = new THREE.Group(); yard.name = "part_yard";
  yard.add(prism(rect(X_L, WALL.x0, YARD_BOT, GRADE), -D, 0, M.soilCut, M.soil));                                 // the top of the yard, cut
  yard.add(boxMesh(X_L, WALL.x0, GRADE, GRADE + 0.03, -D, 0, M.grass));
  yard.add(boxMesh(-6.25, -4.25, GRADE + 0.03, GRADE + 0.12, -2.0, -0.22, M.pad));                // concrete pad
  stage.registerPart("yard", yard, { anchor: [-5.4, GRADE + 0.03, 0], accent: "gold" });

  const ground = new THREE.Group(); ground.name = "part_ground";
  ground.add(prism([[STRIP, SOIL_BOT], [FOOT.x0, SOIL_BOT], [FOOT.x0, FOOT.y1], [WALL.x0, FOOT.y1], [WALL.x0, YARD_BOT], [STRIP, YARD_BOT]], -D, 0, M.soilCut, M.soil)); // soil beside the wall
  ground.add(prism(rect(FOOT.x0, FOOT.x1, FOOT.y0, FOOT.y1), -D - 0.2, 0, M.concreteCut, M.concrete));             // footing
  ground.add(prism(rect(WALL.x0, WALL.x1, WALL.y0, SLAB_BOT), -D - 0.2, 0, M.concreteCut, M.concrete));           // foundation wall, lowest part
  ground.add(prism(rect(WALL.x1, X_R, GRAVEL_BOT, SLAB_BOT), -D, 0, M.gravelCut, M.gravel));                     // gravel
  ground.add(prism(rect(FOOT.x1, X_R, SOIL_BOT, GRAVEL_BOT), -D, 0, M.soilCut, M.soil));                         // soil under the floor
  stage.registerPart("ground", ground, { anchor: [-3.9, -2.0, 0], accent: "gold" });

  const wallTop = new THREE.Group(); wallTop.name = "part_wall_top";
  wallTop.add(prism(rect(WALL.x0, WALL.x1, YARD_BOT, WALL.top), -D - 0.2, 0, M.concreteCut, M.concrete));        // foundation wall, top
  stage.registerPart("wall_top", wallTop, { anchor: [WALL.x0 + 0.2, 0.2, 0], accent: "gold" });

  const foundation = new THREE.Group(); foundation.name = "part_foundation";
  foundation.add(prism(rect(WALL.x0, WALL.x1, SLAB_BOT, YARD_BOT), -D - 0.2, 0, M.concreteCut, M.concrete));     // foundation wall
  foundation.add(prism(rect(WALL.x1, X_R, SLAB_BOT, FLOOR), -D, 0, M.concreteCut, M.concrete));                   // floor slab
  foundation.add(boxMesh(WALL.x1, X_R, FLOOR, SILL_TOP, -D - 0.2, -D, M.wallFace));                               // basement back wall
  // floor drain in the slab, beside the furnace
  foundation.add(collar([DRAIN.x, FLOOR + 0.004, DRAIN.z], "y", 0.13, 0.012, M.concrete));
  const grate = mesh(new THREE.CylinderGeometry(0.1, 0.1, 0.012, 28), M.grate, 40);
  grate.position.set(DRAIN.x, FLOOR + 0.012, DRAIN.z);
  foundation.add(grate);
  stage.registerPart("foundation", foundation, { anchor: [WALL.x0 + 0.2, -1.6, 0], accent: "gold" });

  // the sill, the rim joist and the first strip of subfloor: the wall's own framing, drawn with the outdoor close-ups too
  const RIM_SUB = UWALL_X1 + 0.12;
  const rim = new THREE.Group(); rim.name = "part_rim";
  rim.add(cutBox(WALL.x0, WALL.x0 + 0.26, WALL.top, SILL_TOP, -D - 0.2, 0, M.wood, M.woodCut));                  // sill plate
  rim.add(cutBox(WALL.x0, RIM_X1, SILL_TOP, JOIST_TOP, -D - 0.2, 0, M.wood, M.woodCut));                        // rim joist
  rim.add(cutBox(WALL.x0, RIM_SUB, JOIST_TOP, SUB_TOP, -D - 0.2, 0, M.wood, M.subCut));                         // subfloor at the wall
  stage.registerPart("rim", rim, { anchor: [WALL.x0 + 0.05, (SILL_TOP + JOIST_TOP) / 2, 0], accent: "gold" });

  const framing = new THREE.Group(); framing.name = "part_framing";
  framing.add(instances(new THREE.BoxGeometry(JW, JOIST_TOP - SILL_TOP, D), [M.wood, M.wood, M.wood, M.wood, M.woodCut, M.wood], JOISTS.map((x) => [[x, (SILL_TOP + JOIST_TOP) / 2, -D / 2]])));
  // subfloor, with openings for the supply register and the return grille
  const subX = [[RIM_SUB, BOOT.x0 - 0.03], [BOOT.x1 + 0.03, RET.x0 - 0.02], [RET.x1 + 0.02, X_R]];
  subX.forEach(([a, b]) => framing.add(cutBox(a, b, JOIST_TOP, SUB_TOP, -D - 0.2, 0, M.wood, M.subCut)));
  framing.add(cutBox(BOOT.x0 - 0.03, BOOT.x1 + 0.03, JOIST_TOP, SUB_TOP, -D - 0.2, BOOT.z0 - 0.03, M.wood, M.subCut, 0));
  framing.add(cutBox(BOOT.x0 - 0.03, BOOT.x1 + 0.03, JOIST_TOP, SUB_TOP, BOOT.z1 + 0.03, 0, M.wood, M.subCut, 0));
  framing.add(cutBox(RET.x0 - 0.02, RET.x1 + 0.02, JOIST_TOP, SUB_TOP, -D - 0.2, RET.z0 - 0.02, M.wood, M.subCut, 0));
  framing.add(cutBox(RET.x0 - 0.02, RET.x1 + 0.02, JOIST_TOP, SUB_TOP, RET.z1 + 0.02, 0, M.wood, M.subCut, 0));
  stage.registerPart("framing", framing, { anchor: [JOISTS[3], JOIST_TOP - 0.1, 0], accent: "gold" });

  const houseWall = new THREE.Group(); houseWall.name = "part_house_wall";
  houseWall.add(prism(rect(WALL.x0, UWALL_X1, SUB_TOP, TOP), -D - 0.2, 0, M.insulCut, M.wallFace));             // main-floor outside wall
  houseWall.add(cutBox(SIDING_X0, WALL.x0, 0.8, TOP, -D - 0.2, 0, M.siding, M.subCut));                          // siding
  stage.registerPart("house_wall", houseWall, { anchor: [WALL.x0 + 0.1, 2.4, 0], accent: "gold" });

  const house = new THREE.Group(); house.name = "part_house";
  house.add(boxMesh(UWALL_X1, X_R, SUB_TOP, TOP, -D - 0.15, -D, M.wallFace));                                    // main-floor back wall
  stage.registerPart("house", house, { anchor: [-1.2, 2.6, -D], accent: "gold" });

  /* ---------------------------------------------------------------- outdoor unit: cabinet, coil, fan, compressor */
  const cabinet = new THREE.Group(); cabinet.name = "part_cabinet";
  cabinet.add(boxMesh(OU.x0, OU.x1, OU.y0, OU.y0 + 0.06, OU.z0, OU.z1, M.unitDark));                               // base pan
  [[OU.x0, OU.z0], [OU.x1, OU.z0], [OU.x0, OU.z1], [OU.x1, OU.z1]].forEach(([x, z]) => {
    cabinet.add(boxMesh(x - 0.035, x + 0.035, OU.y0, OU.y1, z - 0.035, z + 0.035, M.unit));                        // corner posts
  });
  cabinet.add(boxMesh(OU.x0, OU.x1, OU.y1 - 0.06, OU.y1, OU.z0 - 0.03, OU.z0 + 0.03, M.unit));                    // top frame
  cabinet.add(boxMesh(OU.x0, OU.x1, OU.y1 - 0.06, OU.y1, OU.z1 - 0.03, OU.z1 + 0.03, M.unit));
  cabinet.add(boxMesh(OU.x0 - 0.03, OU.x0 + 0.03, OU.y1 - 0.06, OU.y1, OU.z0, OU.z1, M.unit));
  cabinet.add(boxMesh(OU.x1 - 0.03, OU.x1 + 0.03, OU.y1 - 0.06, OU.y1, OU.z0, OU.z1, M.unit));
  // the service corner: a solid panel on the house side, front end, with a knockout for the power whip
  cabinet.add(boxMesh(OU.x1 - 0.03, OU.x1, OU.y0 + 0.06, OU.y1 - 0.06, -0.86, OU.z1, M.unit));
  // the electrical box inside the service corner
  cabinet.add(boxMesh(OU.x1 - 0.32, OU.x1 - 0.05, 1.36, 1.78, -0.8, -0.5, M.unitDark));
  stage.registerPart("cabinet", cabinet, { anchor: [OU.x0, 1.6, OU.z1], accent: "orange" });

  const coil = new THREE.Group(); coil.name = "part_condenser_coil";
  {
    const FY0 = OU.y0 + 0.08, FY1 = OU.y1 - 0.1, FH = FY1 - FY0, FT = 0.1, step = 0.045;
    const list = [];
    for (let x = OU.x0 + 0.06; x <= OU.x1 - 0.06; x += step) list.push([[x, (FY0 + FY1) / 2, OU.z0 + FT / 2]]);                     // back
    for (let z = OU.z0 + 0.06; z <= OU.z1 - 0.08; z += step) list.push([[OU.x0 + FT / 2, (FY0 + FY1) / 2, z], [0, Math.PI / 2, 0]]); // left
    for (let z = OU.z0 + 0.06; z <= -0.9; z += step) list.push([[OU.x1 - FT / 2, (FY0 + FY1) / 2, z], [0, Math.PI / 2, 0]]);         // right, up to the service corner
    coil.add(instances(new THREE.BoxGeometry(0.012, FH, FT), M.fin, list));
    // copper tubes through the fins, in rows
    const rows = [];
    for (let k = 0; k < 7; k++) {
      const y = FY0 + 0.08 + k * ((FH - 0.16) / 6);
      rows.push([[(OU.x0 + OU.x1) / 2, y, OU.z0 + FT / 2], [0, 0, Math.PI / 2], [1, OU.x1 - OU.x0 - 0.06, 1]]);
      rows.push([[OU.x0 + FT / 2, y, (OU.z0 + OU.z1) / 2], [Math.PI / 2, 0, 0], [1, OU.z1 - OU.z0 - 0.06, 1]]);
      rows.push([[OU.x1 - FT / 2, y, (OU.z0 - 0.86) / 2], [Math.PI / 2, 0, 0], [1, -0.86 - OU.z0 - 0.04, 1]]);
    }
    coil.add(instances(new THREE.CylinderGeometry(0.014, 0.014, 1, 8), M.copper, rows));
  }
  stage.registerPart("condenser_coil", coil, { anchor: [OU.x0 - 0.005, 1.2, -0.95], accent: "ember" });

  const servicePanel = new THREE.Group(); servicePanel.name = "part_service_panel";
  // a plain removable panel: the coil is on the other three sides, so this face has no air openings
  servicePanel.add(boxMesh(OU.x0 + 0.035, OU.x1 - 0.035, OU.y0 + 0.06, OU.y1 - 0.06, OU.z1 - 0.01, OU.z1 + 0.02, M.unit));
  servicePanel.add(boxMesh(OU.x0 + 0.1, OU.x1 - 0.1, OU.y0 + 0.12, OU.y1 - 0.12, OU.z1 + 0.02, OU.z1 + 0.026, M.unit, 20));   // pressed-in face
  servicePanel.add(boxMesh(OU.x0 + 0.62, OU.x0 + 0.98, OU.y1 - 0.3, OU.y1 - 0.26, OU.z1 + 0.026, OU.z1 + 0.06, M.unitDark, 20)); // lifting handle
  stage.registerPart("service_panel", servicePanel, { anchor: [OU.x0 + 0.35, 1.6, OU.z1 + 0.02], accent: "orange" });

  const top = new THREE.Group(); top.name = "part_cabinet_top";
  {
    const s = new THREE.Shape(rect(OU.x0 - 0.02, OU.x1 + 0.02, OU.z0 - 0.02, OU.z1 + 0.02).map(([x, y]) => new THREE.Vector2(x, y)));
    const hole = new THREE.Path(); hole.absarc(FAN.x, FAN.z, FAN.r + 0.04, 0, Math.PI * 2, true); s.holes.push(hole);
    const g = new THREE.ExtrudeGeometry(s, { depth: 0.04, bevelEnabled: false, curveSegments: 40 });
    g.rotateX(Math.PI / 2); // shape (x, s) extruded by e -> world (x, -e, s): a flat sheet that hangs 0.04 down from its position
    const m = mesh(g, M.unit, 30);
    m.position.y = OU.y1 + 0.04;
    top.add(m);
    // fan guard: rings and spokes over the opening
    [0.18, 0.34, FAN.r + 0.04].forEach((r) => {
      const ring = mesh(new THREE.TorusGeometry(r, 0.012, 6, 48).rotateX(Math.PI / 2), M.unitDark, 0);
      ring.position.set(FAN.x, OU.y1 + 0.06, FAN.z);
      top.add(ring);
    });
    const spokes = [];
    for (let k = 0; k < 6; k++) spokes.push([[FAN.x, OU.y1 + 0.065, FAN.z], [0, (k * Math.PI) / 6, 0]]);
    top.add(instances(new THREE.BoxGeometry(2 * FAN.r + 0.08, 0.012, 0.012), M.unitDark, spokes));
    // the fan bracket, bolted under the top: two bars across the opening that hold the motor
    top.add(boxMesh(OU.x0 + 0.035, OU.x1 - 0.035, OU.y1 - 0.04, OU.y1, FAN.z - 0.14, FAN.z - 0.1, M.unitDark, 0));
    top.add(boxMesh(OU.x0 + 0.035, OU.x1 - 0.035, OU.y1 - 0.04, OU.y1, FAN.z + 0.1, FAN.z + 0.14, M.unitDark, 0));
  }
  stage.registerPart("cabinet_top", top, { anchor: [OU.x0 + 0.18, OU.y1 + 0.04, OU.z1 - 0.12], accent: "orange" });

  const fan = new THREE.Group(); fan.name = "part_fan";
  const blades = new THREE.Group();
  {
    const bladeGeo = new THREE.BoxGeometry(FAN.r - 0.06, 0.012, 0.2);
    for (let k = 0; k < 3; k++) {
      const b = mesh(bladeGeo, M.unitDark, 0);
      const a = (k / 3) * Math.PI * 2;
      b.position.set(Math.cos(a) * (FAN.r / 2 + 0.03), 0, Math.sin(a) * (FAN.r / 2 + 0.03));
      b.rotation.set(0.35, -a, 0, "YXZ");
      blades.add(b);
    }
    blades.add(mesh(new THREE.CylinderGeometry(0.07, 0.07, 0.06, 20), M.steel, 0));
  }
  blades.position.set(FAN.x, OU.y1 - 0.32, FAN.z);
  fan.add(blades);
  fan.add(rod(0.11, 0.18, [FAN.x, OU.y1 - 0.13, FAN.z], "y", "clayDark"));       // motor, hung from the bracket under the top
  fan.add(rod(0.015, 0.1, [FAN.x, OU.y1 - 0.27, FAN.z], "y", "clayDark"));       // shaft
  stage.registerPart("fan", fan, { anchor: [FAN.x - FAN.r + 0.1, OU.y1 - 0.32, FAN.z + 0.12], accent: "orange" });

  const compressor = new THREE.Group(); compressor.name = "part_compressor";
  compressor.add(mesh(new THREE.CylinderGeometry(COMP.r, COMP.r, COMP.y1 - COMP.y0, 32).translate(COMP.x, (COMP.y0 + COMP.y1) / 2, COMP.z), M.comp, 40));
  compressor.add(mesh(new THREE.SphereGeometry(COMP.r, 32, 12, 0, Math.PI * 2, 0, Math.PI / 2).scale(1, 0.75, 1).translate(COMP.x, COMP.y1, COMP.z), M.comp, 0));
  compressor.add(boxMesh(COMP.x - 0.26, COMP.x + 0.26, OU.y0 + 0.06, COMP.y0, COMP.z - 0.2, COMP.z + 0.2, M.unitDark));   // mounting feet
  // copper inside the unit: suction in from the valve, hot gas out of the top to the coil, liquid back to the valve
  const SUC_IN = [[OU.x1 + 0.02, 0.62, SUC.z], [OU.x1 - 0.35, 0.62, SUC.z], [COMP.x + 0.4, 0.72, COMP.z + 0.05], [COMP.x + COMP.r - 0.01, 0.74, COMP.z]];
  const DISCH = [[COMP.x, COMP.y1 + 0.14, COMP.z], [COMP.x, 1.58, COMP.z], [OU.x1 - 0.28, 1.68, -0.95], [OU.x1 - 0.14, 1.68, -0.95]];
  const LIQ_IN = [[OU.x0 + 0.14, 0.62, OU.z1 - 0.12], [OU.x0 + 0.14, 0.52, OU.z1 - 0.1], [OU.x1 - 0.3, 0.52, OU.z1 - 0.06], [OU.x1 + 0.02, 0.48, LIQ.z]];
  compressor.add(tube(SUC_IN, 0.026, M.copper, 0.1));
  compressor.add(tube(DISCH, 0.02, M.copper, 0.1));
  compressor.add(tube(LIQ_IN, 0.016, M.copper, 0.1));
  stage.registerPart("compressor", compressor, { anchor: [COMP.x, 0.62, COMP.z + COMP.r], accent: "ember" });

  const valves = new THREE.Group(); valves.name = "part_service_valves";
  valves.add(boxMesh(OU.x1, OU.x1 + 0.09, 0.56, 0.68, SUC.z - 0.06, SUC.z + 0.06, M.brass));
  valves.add(collar([OU.x1 + 0.045, 0.72, SUC.z], "y", 0.025, 0.06, M.brass));          // valve cap
  valves.add(boxMesh(OU.x1, OU.x1 + 0.08, 0.43, 0.53, LIQ.z - 0.05, LIQ.z + 0.05, M.brass));
  valves.add(collar([OU.x1 + 0.04, 0.565, LIQ.z], "y", 0.02, 0.05, M.brass));
  stage.registerPart("service_valves", valves, { anchor: [OU.x1 + 0.08, 0.45, LIQ.z + 0.05], accent: "orange" });

  /* ---------------------------------------------------------------- disconnect box and power whip */
  const power = new THREE.Group(); power.name = "part_disconnect";
  const DB = { x0: SIDING_X0 - 0.14, y0: 1.45, y1: 1.95, z0: -0.38, z1: -0.08 };
  const DBZ = (DB.z0 + DB.z1) / 2;
  power.add(boxMesh(DB.x0, SIDING_X0, DB.y0, DB.y1, DB.z0, DB.z1, mat(0xa7adb3, { rough: 0.5, metal: 0.25 })));
  power.add(boxMesh(DB.x0 + 0.03, DB.x0 + 0.08, DB.y1 - 0.18, DB.y1 - 0.06, DB.z1, DB.z1 + 0.05, M.unitDark, 0));        // lever on the side
  // feed from inside the house: through the wall in a fitting, then down into the top of the box
  power.add(tube([[SIDING_X0 + 0.03, 2.2, DBZ], [DB.x0 + 0.07, 2.2, DBZ], [DB.x0 + 0.07, DB.y1, DBZ]], 0.025, M.steel, 0.06));
  power.add(collar([SIDING_X0 - 0.01, 2.2, DBZ], "x", 0.045, 0.03, M.steel));
  power.add(collar([DB.x0 + 0.07, DB.y1 + 0.015, DBZ], "y", 0.04, 0.03, M.steel));
  // whip from the bottom of the box to the knockout in the unit's service corner
  const WHIP = [[DB.x0 + 0.07, DB.y0, DBZ], [DB.x0 + 0.05, 1.3, DBZ - 0.04], [-3.95, 1.36, -0.5], [OU.x1 + 0.2, 1.56, -0.64], [OU.x1 + 0.02, 1.58, -0.66]];
  power.add(mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(WHIP.map((p) => new THREE.Vector3(...p))), 48, 0.024, 10, false), M.whip, 0));
  power.add(collar([DB.x0 + 0.07, DB.y0 - 0.015, DBZ], "y", 0.04, 0.03, M.steel));
  power.add(collar([OU.x1 + 0.02, 1.58, -0.66], "x", 0.042, 0.04, M.steel));
  stage.registerPart("disconnect", power, { anchor: [DB.x0 + 0.06, DB.y1 - 0.1, DB.z1], accent: "gold" });

  /* ---------------------------------------------------------------- line set: through the rim joist to the indoor coil */
  const SUC_PTS = [[OU.x1 + 0.09, 0.62, SUC.z], [SUC.xOut, 0.62, SUC.z], [SUC.xOut, LINE_Y, SUC.z], [SUC.xIn, LINE_Y, SUC.z], [SUC.xIn, SUC.yIn, SUC.z], [FURN.x0 - 0.02, SUC.yIn, SUC.z]];
  const LIQ_PTS = [[OU.x1 + 0.08, 0.48, LIQ.z], [LIQ.xOut, 0.48, LIQ.z], [LIQ.xOut, LINE_Y, LIQ.z], [LIQ.xIn, LINE_Y, LIQ.z], [LIQ.xIn, LIQ.yIn, LIQ.z], [FURN.x0 - 0.02, LIQ.yIn, LIQ.z]];
  // The lines are drawn in two parts that meet inside the wall, so each close-up can show its own side.
  const atX = (pts, x) => { const i = pts.findIndex((p) => p[0] >= x); return [...pts.slice(0, i), [x, pts[i][1], pts[i][2]]]; };
  const fromX = (pts, x) => { const i = pts.findIndex((p) => p[0] > x); return [[x, pts[i - 1][1], pts[i - 1][2]], ...pts.slice(i)]; };
  const WALL_MID = (SIDING_X0 + RIM_X1) / 2;
  const lineOut = new THREE.Group(); lineOut.name = "part_line_out";
  lineOut.add(tube(atX(SUC_PTS, WALL_MID), SUC.r, M.foam, 0.14, 80));
  lineOut.add(tube(atX(LIQ_PTS, WALL_MID), LIQ.r, M.copper, 0.12, 80));
  // one sealed sleeve through the siding and the rim joist, with sealant at both faces
  const SLEEVE = { y: LINE_Y, z: (SUC.z + LIQ.z) / 2 };
  lineOut.add(collar([SIDING_X0 - 0.015, SLEEVE.y, SLEEVE.z], "x", 0.13, 0.03, M.pvc));
  // flare nuts at the valves
  lineOut.add(collar([OU.x1 + 0.11, 0.62, SUC.z], "x", 0.04, 0.05, M.brass));
  lineOut.add(collar([OU.x1 + 0.1, 0.48, LIQ.z], "x", 0.03, 0.04, M.brass));
  stage.registerPart("line_out", lineOut, { anchor: [SUC.xOut + SUC.r, 0.86, SUC.z], accent: "orange" });

  const lineSet = new THREE.Group(); lineSet.name = "part_line_set";
  lineSet.add(tube(fromX(SUC_PTS, WALL_MID), SUC.r, M.foam, 0.14, 100));
  lineSet.add(tube(fromX(LIQ_PTS, WALL_MID), LIQ.r, M.copper, 0.12, 100));
  lineSet.add(collar([RIM_X1 + 0.015, SLEEVE.y, SLEEVE.z], "x", 0.13, 0.03, M.pvc));
  // grommets where the lines enter the coil case
  lineSet.add(collar([FURN.x0 - 0.035, SUC.yIn, SUC.z], "x", 0.07, 0.03, M.unitDark));
  lineSet.add(collar([FURN.x0 - 0.035, LIQ.yIn, LIQ.z], "x", 0.04, 0.03, M.unitDark));
  // frost on the suction line, shown only when the coil is below freezing
  const frost = tube([[FURN.x0 - 0.05, SUC.yIn, SUC.z], [-1.7, SUC.yIn, SUC.z]], SUC.r + 0.014, mat(COLOUR.ice, { rough: 0.3, lock: true }), 0.1, 8);
  frost.visible = false;
  lineSet.add(frost);
  stage.registerPart("line_set", lineSet, { anchor: [-2.0, SUC.yIn + SUC.r, SUC.z + 0.02], accent: "orange" });

  /* ---------------------------------------------------------------- furnace: blower at the bottom, idle heat exchanger above */
  const furnace = new THREE.Group(); furnace.name = "part_furnace";
  furnace.add(boxMesh(FURN.x0, FURN.x1, FLOOR, FURN.y1, FURN.z0, FURN.z0 + 0.03, M.furnace));                      // back
  furnace.add(boxMesh(FURN.x0, FURN.x0 + 0.03, FLOOR, FURN.y1, FURN.z0, FURN.z1, M.furnace));                      // left side
  // right side, with the return opening into the blower compartment
  furnace.add(boxMesh(FURN.x1 - 0.03, FURN.x1, -1.95, FURN.y1, FURN.z0, FURN.z1, M.furnace));
  furnace.add(boxMesh(FURN.x1 - 0.03, FURN.x1, FLOOR, RET.runY0 + 0.05, FURN.z0, FURN.z1, M.furnace));
  furnace.add(boxMesh(FURN.x1 - 0.03, FURN.x1, FLOOR, -1.95, FURN.z0, RET.z0 - 0.08, M.furnace));
  furnace.add(boxMesh(FURN.x1 - 0.03, FURN.x1, FLOOR, -1.95, -0.47, FURN.z1, M.furnace));
  // front frame (the doors are off) and the deck between the blower and the heat exchanger
  furnace.add(boxMesh(FURN.x0, FURN.x0 + 0.06, FLOOR, FURN.y1, FURN.z1 - 0.03, FURN.z1, M.furnace));
  furnace.add(boxMesh(FURN.x1 - 0.06, FURN.x1, FLOOR, FURN.y1, FURN.z1 - 0.03, FURN.z1, M.furnace));
  furnace.add(boxMesh(FURN.x0, FURN.x1, FLOOR, FLOOR + 0.05, FURN.z0, FURN.z1, M.furnace));
  furnace.add(boxMesh(FURN.x0, -0.22, -1.97, -1.93, FURN.z0, FURN.z1, M.furnace));
  furnace.add(boxMesh(0.22, FURN.x1, -1.97, -1.93, FURN.z0, FURN.z1, M.furnace));
  // blower: scroll housing open to the front, wheel and motor
  const BY = -2.33, BZ = -0.95;
  const blower = new THREE.Group(); blower.name = "part_blower";
  const scroll = cutawayCylinder({ axis: "z", x0: -0.45, length: 0.9, rOuter: 0.33, rInner: 0.31, openDeg: 70, startDeg: 55, tone: "clayMid", segments: 56 });
  scroll.position.set(0, BY, BZ);
  blower.add(scroll);
  const wheel = new THREE.Group();
  {
    const n = 36, list = [];
    for (let i = 0; i < n; i++) { const a = (i / n) * Math.PI * 2; list.push([[Math.cos(a) * 0.23, Math.sin(a) * 0.23, 0], [0, 0, a + 0.55]]); }
    wheel.add(instances(new THREE.BoxGeometry(0.06, 0.008, 0.76), M.steel, list));
    [-0.38, 0.38].forEach((z) => { const r = mesh(new THREE.TorusGeometry(0.245, 0.012, 8, 40), M.steel, 0); r.position.z = z; wheel.add(r); });
  }
  wheel.position.set(0, BY, BZ);
  blower.add(wheel);
  blower.add(rod(0.12, 0.42, [0, BY, BZ + 0.02], "z", "clayDark"));                                              // motor inside the wheel
  stage.registerPart("blower", blower, { anchor: [-0.3, BY - 0.05, BZ + 0.45], accent: "orange" });
  // heat exchanger cells, idle in summer
  furnace.add(instances(new THREE.BoxGeometry(0.09, 0.5, 1.0), M.steel, [-0.36, -0.12, 0.12, 0.36].map((x) => [[x, -1.66, -0.98]])));
  stage.registerPart("furnace", furnace, { anchor: [FURN.x1, -1.5, FURN.z1], accent: "orange" });

  /* ---------------------------------------------------------------- indoor coil: case, A-coil, drain pan */
  const coilCase = new THREE.Group(); coilCase.name = "part_coil_case";
  coilCase.add(boxMesh(FURN.x0, FURN.x1, CASE.y0, CASE.y1, FURN.z0, FURN.z0 + 0.03, M.furnace));
  coilCase.add(boxMesh(FURN.x0, FURN.x0 + 0.03, CASE.y0, CASE.y1, FURN.z0, FURN.z1, M.furnace));
  coilCase.add(boxMesh(FURN.x1 - 0.03, FURN.x1, CASE.y0, CASE.y1, FURN.z0, FURN.z1, M.furnace));
  coilCase.add(boxMesh(FURN.x0, FURN.x1, CASE.y1 - 0.08, CASE.y1, FURN.z1 - 0.03, FURN.z1, M.furnace));             // front rail at the top
  const caseG = new THREE.Group(); caseG.name = "part_indoor_coil";
  const slabDir = (side) => {
    const fx = side * A_FOOT.x, ax = side * A_APEX.x;
    const len = Math.hypot(ax - fx, A_APEX.y - A_FOOT.y), ang = Math.atan2(A_APEX.y - A_FOOT.y, ax - fx);
    return { cx: (fx + ax) / 2, cy: (A_FOOT.y + A_APEX.y) / 2, len, ang, ux: Math.cos(ang), uy: Math.sin(ang), nx: -Math.sin(ang), ny: Math.cos(ang) };
  };
  const SL = [slabDir(-1), slabDir(1)];
  // The case's label dot sits on the front end of the left slab, near its foot, so the label names the coil inside.
  {
    const s = SL[0], u = -s.len / 2 + 0.12;
    stage.registerPart("coil_case", coilCase, { anchor: [s.cx + s.ux * u, s.cy + s.uy * u, A_Z1 + 0.012], accent: "gold" });
  }
  {
    const fins = [], sheets = [], bends = [];
    for (const s of SL) {
      for (let z = A_Z0 + 0.02; z <= A_Z1 - 0.02; z += 0.034) fins.push([[s.cx, s.cy, z], [0, 0, s.ang]]);
      [A_Z0 - 0.01, A_Z1 + 0.01].forEach((z) => sheets.push([[s.cx, s.cy, z], [0, 0, s.ang]]));
      for (let k = -2; k <= 2; k++) bends.push([[s.cx + s.ux * k * 0.15, s.cy + s.uy * k * 0.15, A_Z1 + 0.03], [0, 0, s.ang + Math.PI / 2]]);
    }
    caseG.add(instances(new THREE.BoxGeometry(SL[0].len, SLAB_T, 0.006), M.fin, fins));
    caseG.add(instances(new THREE.BoxGeometry(SL[0].len + 0.04, SLAB_T + 0.02, 0.02), M.steel, sheets));
    caseG.add(instances(new THREE.CylinderGeometry(0.014, 0.014, SLAB_T - 0.02, 8), M.copper, bends));
    // the apex cap: a bent strip of sheet metal over the top ends of both slabs, the full depth of the coil
    const capY = A_APEX.y + SLAB_T / 2 * Math.abs(SL[1].ux) + 0.012;
    caseG.add(boxMesh(-0.15, 0.15, capY - 0.025, capY + 0.012, A_Z0 - 0.02, A_Z1 + 0.02, M.steel, 30));
  }
  // ice on the outer faces of both slabs, shown only when the coil is below freezing
  const iceMat = mat(COLOUR.ice, { rough: 0.25, lock: true });
  // the outward normal of each slab (the side the air leaves from)
  const OUTN = SL.map((s, i) => (i === 0 ? [s.nx, s.ny] : [-s.nx, -s.ny]));
  const ice = SL.map((s, i) => {
    const m = mesh(new THREE.BoxGeometry(s.len + 0.02, 0.06, A_Z1 - A_Z0 + 0.04), iceMat, 0);
    const off = SLAB_T / 2 + 0.03;
    m.position.set(s.cx + OUTN[i][0] * off, s.cy + OUTN[i][1] * off, (A_Z0 + A_Z1) / 2);
    m.rotation.z = s.ang;
    m.visible = false;
    caseG.add(m);
    return m;
  });
  // frost over the front of each slab as well, so the ice reads from the front
  const frontIce = SL.map((s) => {
    const m = mesh(new THREE.BoxGeometry(s.len - 0.02, SLAB_T + 0.05, 0.02), iceMat, 0);
    m.position.set(s.cx, s.cy, A_Z1 + 0.025);
    m.rotation.z = s.ang;
    m.visible = false;
    caseG.add(m);
    return m;
  });
  // the anchor sits on the outer face of the right slab, near its foot, so a label to the right clears the case
  const COIL_AT = (() => { const s = SL[1], u = -s.len / 2 + 0.12, off = SLAB_T / 2 + 0.01; return [s.cx + s.ux * u + OUTN[1][0] * off, s.cy + s.uy * u + OUTN[1][1] * off, A_Z1 + 0.02]; })();
  stage.registerPart("indoor_coil", caseG, { anchor: COIL_AT, accent: "cobalt" });

  const pan = new THREE.Group(); pan.name = "part_drain_pan";
  {
    // two trays under the feet of the A, joined at the front and back, with the air opening between them
    const panMat = mat(0x4f5a66, { rough: 0.6, lock: false });
    const PY0 = CASE.y0 + 0.02, PY1 = CASE.y0 + 0.13;
    [[-0.57, -0.27], [0.27, 0.57]].forEach(([a, b]) => {
      pan.add(boxMesh(a, b, PY0, PY0 + 0.02, FURN.z0 + 0.05, FURN.z1 - 0.04, panMat, 0));
      pan.add(boxMesh(a, a + 0.02, PY0, PY1, FURN.z0 + 0.05, FURN.z1 - 0.04, panMat, 0));
      pan.add(boxMesh(b - 0.02, b, PY0, PY1, FURN.z0 + 0.05, FURN.z1 - 0.04, panMat, 0));
    });
    pan.add(boxMesh(-0.57, 0.57, PY0, PY1, FURN.z1 - 0.06, FURN.z1 - 0.04, panMat, 30));
    pan.add(boxMesh(-0.57, 0.57, PY0, PY1, FURN.z0 + 0.05, FURN.z0 + 0.07, panMat, 0));
    // a little water standing in each tray
    const water = mat(FLOW.drain, { rough: 0.2, lock: true });
    [[-0.55, -0.29], [0.29, 0.55]].forEach(([a, b]) => pan.add(boxMesh(a, b, PY0 + 0.02, PY0 + 0.05, FURN.z0 + 0.07, FURN.z1 - 0.06, water, 0)));
  }
  stage.registerPart("drain_pan", pan, { anchor: [0.43, CASE.y0 + 0.13, FURN.z1 - 0.04], accent: "teal" });

  /* ---------------------------------------------------------------- expansion device, distributor and suction header */
  // the liquid line comes in high on the side of the case and drops into the valve; the valve feeds the distributor
  const TXV = { x: -0.3, y: -0.82, z: -0.33 };
  const expansion = new THREE.Group(); expansion.name = "part_expansion_device";
  const LIQ_CASE = [[FURN.x0 - 0.02, LIQ.yIn, LIQ.z], [FURN.x0 + 0.1, LIQ.yIn, LIQ.z], [TXV.x - 0.06, LIQ.yIn, TXV.z], [TXV.x, LIQ.yIn, TXV.z], [TXV.x, TXV.y + 0.06, TXV.z]];
  expansion.add(tube(LIQ_CASE, LIQ.r, M.copper, 0.06));
  expansion.add(boxMesh(TXV.x - 0.05, TXV.x + 0.05, TXV.y - 0.07, TXV.y + 0.06, TXV.z - 0.04, TXV.z + 0.04, M.brass));        // valve body
  expansion.add(collar([TXV.x - 0.075, TXV.y + 0.01, TXV.z], "x", 0.05, 0.035, M.brass));                                    // power head
  const DIST = { x: -0.02, y: -0.99 };
  const OUTLET = [[TXV.x, TXV.y - 0.07, TXV.z], [TXV.x, TXV.y - 0.12, TXV.z], [DIST.x - 0.06, DIST.y + 0.08, TXV.z], [DIST.x, DIST.y + 0.06, TXV.z]];
  expansion.add(tube(OUTLET, 0.016, M.copper, 0.05, 24));
  expansion.add(mesh(new THREE.ConeGeometry(0.045, 0.09, 20).translate(DIST.x, DIST.y, TXV.z), M.brass, 0));                // distributor
  // feeder tubes from the distributor to the front of each slab, near its foot
  const FEED = SL.map((s) => [s.cx - s.ux * (s.len / 2 - 0.08), s.cy - s.uy * (s.len / 2 - 0.08)]);
  FEED.forEach(([fx, fy]) => expansion.add(tube([[DIST.x, DIST.y - 0.03, TXV.z], [(DIST.x + fx) / 2, DIST.y - 0.07, TXV.z - 0.01], [fx, fy, A_Z1 + 0.03]], 0.008, M.copper, 0.05, 24)));
  // sensing bulb on the suction header, joined to the power head by a thin tube
  expansion.add(tube([[TXV.x - 0.1, TXV.y + 0.01, TXV.z], [TXV.x - 0.13, -0.6, TXV.z], [-0.4, -0.36, -0.36]], 0.005, M.copper, 0.08, 24));
  stage.registerPart("expansion_device", expansion, { anchor: [TXV.x - 0.1, TXV.y + 0.01, TXV.z], accent: "orange" });

  const HEADER = [[0.1, -0.33, A_Z1 + 0.04], [0.0, -0.31, -0.36], [-0.36, -0.31, -0.36], [-0.5, SUC.yIn, SUC.z], [FURN.x0 - 0.02, SUC.yIn, SUC.z]];
  caseG.add(tube(HEADER, 0.022, M.copper, 0.08, 40));
  caseG.add(collar([-0.36, -0.31, -0.36], "x", 0.03, 0.06, M.brass));                                                       // bulb strap

  /* ---------------------------------------------------------------- condensate line, trap and floor drain */
  const DR_Y = CASE.y0 + 0.08;
  const DRAIN_PTS = [[FURN.x0 + 0.05, DR_Y, DRAIN.z], [-0.82, DR_Y, DRAIN.z], [-0.82, -1.86, DRAIN.z], [-0.82, -2.0, DRAIN.z], [-1.08, -2.0, DRAIN.z], [-1.08, -1.86, DRAIN.z], [-1.08, -1.7, DRAIN.z], [DRAIN.x, -1.7, DRAIN.z], [DRAIN.x, FLOOR + 0.12, DRAIN.z]];
  const condensate = new THREE.Group(); condensate.name = "part_condensate_line";
  condensate.add(tube(DRAIN_PTS, 0.028, M.pvc, 0.1, 96));
  condensate.add(collar([FURN.x0 - 0.01, DR_Y, DRAIN.z], "x", 0.045, 0.04, M.pvc));          // fitting at the pan's outlet
  condensate.add(collar([DRAIN.x, FLOOR + 0.13, DRAIN.z], "y", 0.04, 0.03, M.pvc));          // open end, above the drain grate
  stage.registerPart("condensate_line", condensate, { anchor: [-0.95, -2.03, DRAIN.z + 0.03], accent: "teal" });

  /* ---------------------------------------------------------------- ducts: plenum, supply trunk and boot, return drop, filter */
  const supply = new THREE.Group(); supply.name = "part_supply_duct";
  supply.add(boxMesh(FURN.x0 + 0.02, FURN.x1 - 0.02, PLEN.y0, PLEN.y1, PLEN.z0, PLEN.z0 + 0.02, M.duct, 30));                   // plenum back
  supply.add(boxMesh(FURN.x0 + 0.02, FURN.x1 - 0.02, PLEN.y1 - 0.02, PLEN.y1, PLEN.z0, PLEN.z1, M.duct, 0));                     // plenum top
  supply.add(boxMesh(TRUNK.x0, BOOT.x0, TRUNK.y1 - 0.02, TRUNK.y1, TRUNK.z0, TRUNK.z1, M.duct, 0));                              // trunk top, with the boot opening
  supply.add(boxMesh(BOOT.x1, FURN.x0 + 0.02, TRUNK.y1 - 0.02, TRUNK.y1, TRUNK.z0, TRUNK.z1, M.duct, 0));
  supply.add(boxMesh(FURN.x1 - 0.04, FURN.x1 - 0.02, PLEN.y0, PLEN.y1, PLEN.z0, PLEN.z1, M.duct, 30));                           // plenum right
  supply.add(boxMesh(FURN.x0 + 0.02, FURN.x0 + 0.04, PLEN.y0, TRUNK.y0, PLEN.z0, PLEN.z1, M.duct, 30));                           // plenum left, below the trunk
  supply.add(boxMesh(FURN.x0 + 0.02, FURN.x0 + 0.04, TRUNK.y0, PLEN.y1, PLEN.z0, TRUNK.z0, M.duct, 0));
  supply.add(boxMesh(FURN.x0 + 0.02, FURN.x0 + 0.04, TRUNK.y0, PLEN.y1, TRUNK.z1, PLEN.z1, M.duct, 0));
  supply.add(boxMesh(FURN.x0 + 0.02, FURN.x1 - 0.02, PLEN.y0, PLEN.y0 + 0.05, PLEN.z1 - 0.02, PLEN.z1, M.duct, 0));             // front lip
  supply.add(boxMesh(TRUNK.x0, FURN.x0 + 0.02, TRUNK.y0, TRUNK.y1, TRUNK.z0, TRUNK.z0 + 0.02, M.duct, 30));                      // trunk back
  supply.add(boxMesh(TRUNK.x0, FURN.x0 + 0.02, TRUNK.y0, TRUNK.y0 + 0.02, TRUNK.z0, TRUNK.z1, M.duct, 30));                      // trunk bottom
  supply.add(boxMesh(TRUNK.x0, FURN.x0 + 0.02, TRUNK.y0, TRUNK.y0 + 0.07, TRUNK.z1 - 0.02, TRUNK.z1, M.duct, 0));                // trunk front lip
  supply.add(boxMesh(TRUNK.x0, TRUNK.x0 + 0.02, TRUNK.y0, TRUNK.y1, TRUNK.z0, TRUNK.z1, M.duct, 30));                            // end cap
  // boot up between two joists to the floor register
  supply.add(boxMesh(BOOT.x0, BOOT.x1, TRUNK.y1, SUB_TOP, BOOT.z0, BOOT.z0 + 0.02, M.duct, 30));
  supply.add(boxMesh(BOOT.x0, BOOT.x0 + 0.02, TRUNK.y1, SUB_TOP, BOOT.z0, BOOT.z1, M.duct, 30));
  supply.add(boxMesh(BOOT.x1 - 0.02, BOOT.x1, TRUNK.y1, SUB_TOP, BOOT.z0, BOOT.z1, M.duct, 30));
  {
    const reg = mat(0xe4e2da, { rough: 0.6 });
    supply.add(boxMesh(BOOT.x0 - 0.04, BOOT.x1 + 0.04, SUB_TOP, SUB_TOP + 0.015, BOOT.z0 - 0.04, BOOT.z1 + 0.04, reg));
    const slats = [];
    for (let k = 0; k < 6; k++) slats.push([[(BOOT.x0 + BOOT.x1) / 2, SUB_TOP + 0.02, BOOT.z0 + 0.03 + k * 0.048]]);
    supply.add(instances(new THREE.BoxGeometry(BOOT.x1 - BOOT.x0 - 0.02, 0.012, 0.018), M.unitDark, slats));
  }
  stage.registerPart("supply_duct", supply, { anchor: [-1.6, TRUNK.y0 + 0.07, TRUNK.z1], accent: "cobalt" });

  const ret = new THREE.Group(); ret.name = "part_return_duct";
  ret.add(boxMesh(RET.x0, RET.x1, RET.runY1, SUB_TOP, RET.z0, RET.z0 + 0.02, M.duct, 30));       // drop: back
  ret.add(boxMesh(RET.x0, RET.x0 + 0.02, RET.runY1, SUB_TOP, RET.z0, RET.z1, M.duct, 30));       // left
  ret.add(boxMesh(RET.x1 - 0.02, RET.x1, RET.runY0, SUB_TOP, RET.z0, RET.z1, M.duct, 30));       // right
  ret.add(boxMesh(FURN.x1, RET.x1, RET.runY0, RET.runY0 + 0.02, -1.45, -0.45, M.duct, 30));      // run: bottom
  ret.add(boxMesh(FURN.x1, RET.x1, RET.runY0, RET.runY1, -1.45, -1.43, M.duct, 30));             // back
  ret.add(boxMesh(FURN.x1, RET.x0, RET.runY1 - 0.02, RET.runY1, -1.45, -0.45, M.duct, 30));      // top, up to the drop
  ret.add(boxMesh(FURN.x1, RET.x1, RET.runY0, RET.runY0 + 0.07, -0.47, -0.45, M.duct, 0));       // front lip
  {
    const grille = mat(0xe4e2da, { rough: 0.6 });
    ret.add(boxMesh(RET.x0 - 0.04, RET.x1 + 0.04, SUB_TOP, SUB_TOP + 0.015, RET.z0 - 0.04, RET.z1 + 0.04, grille));
    const slats = [];
    for (let k = 0; k < 10; k++) slats.push([[(RET.x0 + RET.x1) / 2, SUB_TOP + 0.02, RET.z0 + 0.03 + k * 0.083]]);
    ret.add(instances(new THREE.BoxGeometry(RET.x1 - RET.x0 - 0.02, 0.012, 0.022), M.unitDark, slats));
  }
  stage.registerPart("return_duct", ret, { anchor: [RET.x1, -0.6, RET.z1 - 0.06], accent: "cobalt" });

  const filter = new THREE.Group(); filter.name = "part_filter";
  {
    // a cardboard frame, open in the middle, around pleated media folded back and forth like a paper fan
    const frame = mat(0xc9b48e, { rough: 0.85 });
    const FX0 = RET.x0 + 0.02, FX1 = RET.x1 - 0.02, FZ0 = RET.z0 + 0.02, FZ1 = RET.z1 + 0.03, FH = 0.05, FW = 0.03;
    filter.add(boxMesh(FX0, FX0 + FW, FILTER_Y - FH, FILTER_Y + FH, FZ0, FZ1, frame, 30));                       // sides
    filter.add(boxMesh(FX1 - FW, FX1, FILTER_Y - FH, FILTER_Y + FH, FZ0, FZ1, frame, 30));
    filter.add(boxMesh(FX0, FX1, FILTER_Y + FH - 0.015, FILTER_Y + FH, FZ1 - 0.03, FZ1, frame, 0));            // front edge, top and bottom strips
    filter.add(boxMesh(FX0, FX1, FILTER_Y - FH, FILTER_Y - FH + 0.015, FZ1 - 0.03, FZ1, frame, 0));
    filter.add(boxMesh(FX0, FX1, FILTER_Y - FH, FILTER_Y + FH, FZ0, FZ0 + 0.03, frame, 0));                    // back edge
    const P = 0.03, PH = 0.07, pleats = [];
    const ang = Math.atan2(P, PH), len = Math.hypot(P, PH);
    for (let x = FX0 + FW, k = 0; x + P <= FX1 - FW + 1e-6; x += P, k++) pleats.push([[x + P / 2, FILTER_Y, (FZ0 + FZ1) / 2], [0, 0, k % 2 ? ang : -ang]]);
    filter.add(instances(new THREE.BoxGeometry(0.006, len, FZ1 - FZ0 - 0.04), mat(0xf3efe2, { rough: 0.9 }), pleats));
  }
  stage.registerPart("filter", filter, { anchor: [RET.x0 + 0.12, FILTER_Y + 0.05, RET.z1 + 0.03], accent: "teal" });

  /* ---------------------------------------------------------------- thermostat and its cable */
  const stat = new THREE.Group(); stat.name = "part_thermostat";
  stat.add(boxMesh(STAT.x - 0.13, STAT.x + 0.13, STAT.y - 0.09, STAT.y + 0.09, -D, -D + 0.04, mat(0xf3f2ee, { rough: 0.5 })));
  stat.add(boxMesh(STAT.x - 0.08, STAT.x + 0.08, STAT.y - 0.03, STAT.y + 0.05, -D + 0.04, -D + 0.045, mat(0x2b6f73, { rough: 0.3, lock: true }), 0));
  // the cable comes down inside the wall and the floor and drops to the furnace through a grommet
  const CAB = [[0.86, SUB_TOP - 0.07, -D + 0.12], [0.86, -1.55, -D + 0.12], [0.86, -1.55, -1.3], [FURN.x1 + 0.02, -1.55, -1.3]];
  stat.add(tube(CAB, 0.012, M.cable, 0.08, 48));
  stat.add(collar([0.86, SUB_TOP - 0.065, -D + 0.12], "y", 0.03, 0.02, M.unitDark));      // grommet where it leaves the wall plate
  stat.add(collar([FURN.x1 + 0.01, -1.55, -1.3], "x", 0.03, 0.02, M.unitDark));           // grommet into the furnace
  stage.registerPart("thermostat", stat, { anchor: [STAT.x, STAT.y + 0.09, -D + 0.04], accent: "orange" });

  /* ---------------------------------------------------------------- flows */
  const REF_R = 0.016;
  // outdoors: hot gas from the compressor into the coil, giving up heat as it goes round, and liquid back out
  const coilPath = [
    [OU.x1 - 0.14, 1.68, -0.95], [OU.x1 - 0.14, 1.68, OU.z0 + 0.14], [OU.x0 + 0.14, 1.68, OU.z0 + 0.14], [OU.x0 + 0.14, 1.68, OU.z1 - 0.12],
    [OU.x0 + 0.14, 1.24, OU.z1 - 0.12], [OU.x0 + 0.14, 1.24, OU.z0 + 0.14], [OU.x1 - 0.14, 1.24, OU.z0 + 0.14], [OU.x1 - 0.14, 1.24, -0.95],
    [OU.x1 - 0.14, 0.8, -0.95], [OU.x1 - 0.14, 0.8, OU.z0 + 0.14], [OU.x0 + 0.14, 0.8, OU.z0 + 0.14], [OU.x0 + 0.14, 0.8, OU.z1 - 0.12], [OU.x0 + 0.14, 0.62, OU.z1 - 0.12],
  ];
  const hotGas = flowRibbon({ curves: [samples(elbowPath(DISCH, 0.1), 30)], radius: REF_R, color: FLOW.refHotGas, speed: 0.5, particleCount: 6, opacity: 0.95 });
  const coilFlow = flowRibbon({ curves: [samples(elbowPath(coilPath, 0.12), 160)], radius: REF_R, color: FLOW.refLiquid, colorStops: { start: FLOW.refHotGas, mid: FLOW.refHotGas, end: FLOW.refLiquid, midAt: 0.5 }, speed: 0.12, particleCount: 26, opacity: 0.95 });
  const liqOut = flowRibbon({ curves: [samples(elbowPath(LIQ_IN, 0.1), 40)], radius: REF_R, color: FLOW.refLiquid, speed: 0.4, particleCount: 8, opacity: 0.95 });
  const sucOut = flowRibbon({ curves: [samples(elbowPath(SUC_IN, 0.1), 30)], radius: REF_R, color: FLOW.refCoolGas, speed: 0.5, particleCount: 6, opacity: 0.95 });
  const refOut = new THREE.Group(); refOut.add(hotGas.group, coilFlow.group, liqOut.group, sucOut.group);
  stage.registerPart("ref_outdoor", refOut, { anchor: [OU.x0 + 0.14, 1.24, OU.z1 - 0.12], accent: "ember" });

  // the line set: liquid in, cold gas back. Each side of the wall has its own ribbons, which stop at the wall faces.
  const liqLineOut = onTop(flowRibbon({ curves: [samples(elbowPath(atX(LIQ_PTS, SIDING_X0), 0.12), 60)], radius: REF_R, color: FLOW.refLiquid, speed: 0.22, particleCount: 8, opacity: 0.95 }));
  const sucLineOut = onTop(flowRibbon({ curves: [samples(elbowPath(atX(SUC_PTS, SIDING_X0), 0.14), 60).reverse()], radius: REF_R * 1.3, color: FLOW.refCoolGas, speed: 0.22, particleCount: 8, opacity: 0.95 }));
  const refLineOut = new THREE.Group(); refLineOut.add(liqLineOut.group, sucLineOut.group);
  stage.registerPart("ref_line_out", refLineOut, { anchor: [SUC.xOut, 0.8, SUC.z], accent: "orange" });
  const liqLine = onTop(flowRibbon({ curves: [samples(elbowPath(fromX(LIQ_PTS, RIM_X1 + 0.02), 0.12), 80)], radius: REF_R, color: FLOW.refLiquid, speed: 0.22, particleCount: 12, opacity: 0.95 }));
  const sucLine = onTop(flowRibbon({ curves: [samples(elbowPath(fromX(SUC_PTS, RIM_X1 + 0.02), 0.14), 80).reverse()], radius: REF_R * 1.3, color: FLOW.refCoolGas, speed: 0.22, particleCount: 12, opacity: 0.95 }));
  const refLine = new THREE.Group(); refLine.add(liqLine.group, sucLine.group);
  stage.registerPart("ref_line", refLine, { anchor: [-1.8, LIQ.yIn, LIQ.z], accent: "orange" });

  // indoors: liquid through the expansion device, then cold through both slabs to the suction header
  const zig = (s) => {
    const pts = [];
    const n = 9;
    for (let k = 0; k <= n; k++) {
      const u = -s.len / 2 + 0.06 + (k / n) * (s.len - 0.12), w = (k % 2 ? 1 : -1) * 0.04;
      pts.push([s.cx + s.ux * u + s.nx * w, s.cy + s.uy * u + s.ny * w, A_Z1 + 0.035]);
    }
    return pts;
  };
  const coldCurves = SL.map((s, i) => {
    const pts = [[TXV.x, LIQ.yIn, TXV.z], [TXV.x, TXV.y, TXV.z], [TXV.x, TXV.y - 0.12, TXV.z], [DIST.x - 0.06, DIST.y + 0.08, TXV.z], [DIST.x, DIST.y, TXV.z],
      [(DIST.x + FEED[i][0]) / 2, DIST.y - 0.07, TXV.z - 0.01], [FEED[i][0], FEED[i][1], A_Z1 + 0.035], ...zig(s).slice(1),
      [(i === 0 ? -1 : 1) * 0.08, -0.33, A_Z1 + 0.04], [0.0, -0.31, -0.36], [-0.36, -0.31, -0.36], [-0.5, SUC.yIn, SUC.z], [FURN.x0 - 0.02, SUC.yIn, SUC.z]];
    return samples(new THREE.CatmullRomCurve3(pts.map((p) => new THREE.Vector3(...p)), false, "catmullrom", 0.2), 120);
  });
  const coldRef = onTop(flowRibbon({ curves: coldCurves, radius: REF_R, color: FLOW.refCoolGas, colorStops: { start: FLOW.refLiquid, mid: FLOW.refCoolGas, end: FLOW.refCoolGas, midAt: 0.1 }, speed: 0.16, particleCount: 24, opacity: 0.95 }));
  const refIn = new THREE.Group(); refIn.add(coldRef.group);
  stage.registerPart("ref_indoor", refIn, { anchor: [SL[1].cx + 0.05, SL[1].cy, A_Z1 + 0.04], accent: "cobalt" });

  // house air: down the return, through the filter and the blower, up through the coil, out to the register
  const retCurves = [
    [[1.4, 1.85, -1.05], [1.62, 1.66, -1.0], [1.8, 1.45, -0.95], [1.82, 0.6, -0.95], [1.82, -0.5, -0.95], [1.8, FILTER_Y, -0.95], [1.75, -1.85, -0.95], [1.45, -2.25, -0.95], [0.7, -2.27, -0.95], [0.3, -2.25, -0.95], [0.12, -2.0, -0.95], [0.05, -1.75, -0.95], [0.02, -1.35, -0.95], [0.0, -1.0, -0.95], [0.0, -0.8, -0.95]],
    [[1.55, 1.9, -0.8], [1.66, 1.68, -0.75], [1.68, 1.45, -0.75], [1.66, 0.4, -0.75], [1.66, -0.6, -0.75], [1.66, FILTER_Y, -0.75], [1.62, -1.9, -0.75], [1.35, -2.35, -0.75], [0.7, -2.4, -0.75], [0.3, -2.38, -0.75], [0.0, -2.05, -0.8], [-0.08, -1.7, -0.8], [-0.06, -1.3, -0.8], [-0.04, -0.98, -0.8], [-0.02, -0.78, -0.8]],
  ];
  const returnAir = flowRibbon({ curves: retCurves, radius: 0.05, color: RETURN_AIR, speed: 0.1, particleCount: 26, opacity: 0.6 });
  const supCurves = [-1, 1].map((side, i) => {
    const z = i === 0 ? -1.02 : -1.18;
    return [[side * 0.04, -0.86, z], [side * 0.18, -0.74, z], [side * 0.45, -0.62, z], [side * 0.5, -0.38, z], [side * 0.32, -0.05, z], [side * 0.1, 0.35, z], [-0.35, 0.5, z],
      [-0.9, 0.48, z], [-1.6, 0.46, z], [-2.1, 0.48, z], [-2.27, 0.75, z], [-2.27, 1.2, z], [-2.25, 1.52, z], [-2.15, 1.72, z], [-2.0, 1.88, z]];
  });
  const cooledAir = flowRibbon({ curves: supCurves, radius: 0.05, color: FLOW.coolAir, colorStops: { start: RETURN_AIR, mid: FLOW.coolAir, end: FLOW.coolAir, midAt: 0.08 }, speed: 0.1, particleCount: 26, opacity: 0.6 });
  const houseAir = new THREE.Group(); houseAir.add(returnAir.group, cooledAir.group);
  stage.registerPart("house_air", houseAir, { anchor: [-1.3, 0.47, -1.1], accent: "cobalt" });

  // outdoor air: in through the coil faces and up to the fan (mint), then out of the top as a soft warm haze
  const FAN_Y = OU.y1 - 0.34;                       // just under the fan blades
  const intoFan = (x, y, z) => [[x, y, z], [-5.0, y + (FAN_Y - y) * 0.55, (z + FAN.z) / 2], [FAN.x + 0.1, FAN_Y - 0.05, FAN.z], [FAN.x, FAN_Y + 0.02, FAN.z]];
  const outCurves = [
    // three streams from the gap beside the house into the right coil face (the side the hero camera sees)
    [[-3.45, 1.6, -1.15], [-3.9, 1.56, -1.12], [-4.42, 1.5, -1.1], ...intoFan(-4.7, 1.5, -1.12)],
    [[-3.45, 1.2, -1.5], [-3.9, 1.18, -1.48], [-4.42, 1.15, -1.45], ...intoFan(-4.7, 1.15, -1.42)],
    [[-3.45, 0.82, -1.75], [-3.9, 0.82, -1.7], [-4.42, 0.84, -1.62], ...intoFan(-4.7, 0.86, -1.55)],
    // one from the front left, round into the left coil face
    [[-6.78, 0.95, -0.25], [-6.55, 1.02, -0.62], [-6.3, 1.1, -0.88], [-6.06, 1.17, -1.0], [-5.75, 1.3, -1.08], [-5.5, FAN_Y - 0.1, -1.12], [FAN.x - 0.12, FAN_Y - 0.04, FAN.z], [FAN.x, FAN_Y + 0.02, FAN.z]],
  ];
  const outdoorAir = flowRibbon({ curves: outCurves, radius: 0.05, color: FLOW.freshAir, speed: 0.2, particleCount: 20, opacity: 0.66 });
  // the warm haze rising out of the fan guard (airVolume runs along +X, so it is turned to point up)
  const exhaust = airVolume({ x0: 0, length: 0.95, rInner: 0.05, rOuter: FAN.r - 0.06, rInnerEnd: 0.14, rOuterEnd: FAN.r + 0.18, intakeFlare: 0.02, color: EXHAUST, secondaryColor: EXHAUST_PALE, opacity: 0.17, speed: 0.4, puffCount: 40, swirl: 0.3 });
  const exhaustUp = new THREE.Group();
  exhaustUp.add(exhaust.group);
  exhaustUp.rotation.z = Math.PI / 2;
  exhaustUp.position.set(FAN.x, OU.y1 + 0.05, FAN.z);
  const outdoorFlow = new THREE.Group(); outdoorFlow.add(outdoorAir.group, exhaustUp);
  stage.registerPart("outdoor_air", outdoorFlow, { anchor: [FAN.x, OU.y1 + 0.5, FAN.z], accent: "ember" });

  // condensate: water running off the slabs into the pan, then down the line and the trap into the floor drain
  // each drip starts on the outer face of a slab, runs down that face to its foot and falls into the tray below
  const dripCurves = SL.map((s, i) => {
    const off = SLAB_T / 2 + 0.012, on = (u) => [s.cx + s.ux * u + OUTN[i][0] * off, s.cy + s.uy * u + OUTN[i][1] * off, A_Z1 + 0.04];
    const foot = on(-s.len / 2 + 0.02);
    return [on(0.05), on(-s.len / 4), foot, [foot[0], CASE.y0 + 0.07, A_Z1 + 0.04]];
  });
  const drip = onTop(flowRibbon({ curves: dripCurves, radius: 0.018, color: FLOW.drain, speed: 0.35, particleCount: 8, opacity: 0.95 }), 11);
  const drainLine = onTop(flowRibbon({ curves: [[[-0.45, DR_Y - 0.02, DRAIN.z], ...samples(elbowPath(DRAIN_PTS, 0.1), 90), [DRAIN.x, FLOOR + 0.03, DRAIN.z]]], radius: 0.014, color: FLOW.drain, speed: 0.18, particleCount: 14, opacity: 0.95 }), 11);
  const condFlow = new THREE.Group(); condFlow.add(drip.group, drainLine.group);
  stage.registerPart("condensate_flow", condFlow, { anchor: [DRAIN.x, -2.3, DRAIN.z + 0.02], accent: "teal" });

  /* ---------------------------------------------------------------- animation from the model */
  const num = (v, f) => (Number.isFinite(Number(v)) ? Number(v) : f);
  let theme = ctx.theme === "dark" ? "dark" : "light";
  const handle = sceneHandle(stage, (d, sim) => {
    const blow = Math.max(0, Math.min(1, num(sim.blowerNorm, 0.91)));
    const cool = Math.max(0, Math.min(1, num(sim.coolNorm, 0.92)));
    const charge = Math.max(0, Math.min(1, num(sim.chargeNorm, 1)));
    const iceN = Math.max(0, Math.min(1, num(sim.iceNorm, 0)));
    const wet = Math.max(0, Math.min(1, num(sim.wetNorm, 0.8)));
    const iced = Boolean(sim.iced);

    blades.rotation.y -= d * 9;
    wheel.rotation.z -= d * (3 + 9 * blow);

    const ref = { speedScale: 0.5 + 0.8 * cool, opacityScale: 0.65 + 0.35 * charge, radiusScale: 0.7 + 0.3 * charge };
    [hotGas, coilFlow, liqOut, sucOut, liqLineOut, sucLineOut, liqLine, sucLine, coldRef].forEach((r) => r.update(d, ref));
    [returnAir, cooledAir].forEach((r) => r.update(d, { speedScale: 0.4 + 1.0 * blow, opacityScale: 0.6 + 0.45 * blow }));
    outdoorAir.update(d, { speedScale: 1, opacityScale: 1, colorHex: theme === "dark" ? FLOW.freshAir : INTAKE_LIGHT });
    exhaust.update(d, { speedScale: 1, opacityScale: theme === "dark" ? 1.25 : 1.35, colorHex: theme === "dark" ? EXHAUST_DARK : EXHAUST });
    // when the coil ices, most of the water freezes on the fins instead of running off, so less drains
    const drain = iced ? 0.25 : 1;
    [drip, drainLine].forEach((r) => r.update(d, { speedScale: (0.4 + 0.8 * wet) * (iced ? 0.5 : 1), opacityScale: (0.5 + 0.5 * wet) * drain }));

    ice.forEach((m) => { m.visible = iced; m.scale.y = 0.5 + 0.8 * iceN; });
    frontIce.forEach((m) => { m.visible = iced; });
    frost.visible = iced;
  });
  // remember the theme, so the intake air can take its light-ground colour
  const setTheme = handle.setTheme;
  handle.setTheme = (t) => { theme = t === "dark" ? "dark" : "light"; setTheme(t); };
  return handle;
}

globalThis.STUDIO_SCENE = { mount };
