import * as THREE from "three";
import { addArchitecturalEdges, createStudioStage, flowRibbon } from "lesson-engine";
import { FLOW, glow, sceneHandle } from "../_shared/scene-kit.mjs";

/**
 * Ductless mini-split, drawn as a section through the outside wall of a main-floor room, the yard in front of it
 * and the top of the basement wall below. Everything in front of the cut plane is removed. The soil, the
 * foundation wall, the floor framing, the wall and the ceiling show as cut faces, shaded the way an architect
 * shades a section: soil with diagonal hatching, concrete with stipple, gravel with small stones, framing lumber
 * with a cross, wall insulation with loops, snow (in the Heating version) plain white.
 *
 * VERIFIED_ARCHITECTURE (one common layout; makers and installers differ, see the Evidence limits):
 *   - Outdoor unit on a metal ground stand in a gravel bed beside the house, its base about 0.5 m above the
 *     ground so it sits well above the snow and meltwater can drip away under it. It stands about 0.25 m out
 *     from the wall, back to the wall, its long side along the wall, and close in under the eave rather than at
 *     the roof's drip line. The fan grille faces away from the house.
 *     Inside, a partition splits it in two. The fan side holds a large propeller fan behind the front grille,
 *     its motor on a bracket behind it, and a finned coil that wraps the back and the far end. The other side
 *     holds the inverter-driven compressor (a vertical cylinder on rubber feet) with its accumulator, the
 *     reversing valve above it, the electronic expansion valve in the liquid pipe, and the inverter board at the
 *     top. Two service valves stand on a strip at the back corner of the near end; the line set connects there
 *     with flare nuts. The near end panel is drawn off in every step; the front and top panels are drawn off in
 *     the close-ups.
 *   - Line set: a small liquid line and a larger vapour line, each in its own black foam, the power and control
 *     cable between the units, and the condensate drain hose. They leave the back of the indoor head, pass through
 *     one sleeved hole of about 75 mm in the wall, sloped down to the outside, and run down the outside wall in a
 *     plastic line-set cover. At the bottom the cover turns out toward the unit; the pipes and cable leave its end
 *     and loop to the service valves and a cable gland; the drain hose drops out of the elbow and ends over the
 *     gravel. The cut plane passes through the middle of the hole, so the sleeve shows cut in half. The cover's
 *     lid is drawn off in the close-ups.
 *   - A disconnect switch on the wall above the unit, fed through the wall, with a flexible conduit to a gland
 *     on the unit's valve strip.
 *   - Indoor head high on the wall, 15 cm under the ceiling, hung on a mounting plate. Its near end is drawn off
 *     (it sits on the cut plane), so its cross-section shows: a top intake grille, filter screens under it and
 *     behind the hinged front panel, a coil folded in three slabs over a long crossflow fan (a drum of small
 *     curved blades), a curved scroll that leads the air down to the outlet, a drain pan under the front slab
 *     and a gutter under the rear slab, and a motorised vane across the outlet. In the layers step the front
 *     panel lifts away. The copper pipes and the drain hose run along the back of the head into the hole.
 *   - Flows (colours follow the house model). Refrigerant: pink hot gas, violet warm liquid, light blue cold.
 *     Heating: the compressor sends hot gas through the reversing valve up the vapour line to the indoor coil,
 *     where it gives up heat and turns to liquid; the liquid comes back down the small line, the expansion valve
 *     drops its pressure, and it boils cold in the outdoor coil, then returns through the reversing valve to the
 *     compressor. Cooling: the reversing valve sends the hot gas to the outdoor coil instead, and the cold
 *     refrigerant goes indoors along the small line and comes back as cool gas in the vapour line.
 *     Room air: in at the top grille, out at the bottom, in local colours kept clear of the refrigerant's pink,
 *     violet and light blue. Heating: teal room air turning orange as it is warmed, aimed down. Cooling: warm
 *     amber room air turning teal as it is cooled, aimed level. Outdoor air: mint, in through the back and end coil, out of
 *     the front grille. Condensate (cooling): drain blue, from the coil into the pan, down the hose, out over
 *     the gravel.
 *
 * Coordinates: 1 unit is 0.5 m. Y is up; the ground is at Y 0 and the room floor at Y 1.4. X runs from the
 * yard (-X) through the wall (X -0.37..0, inside face at 0) into the room (+X). The cut plane is Z 0 and the
 * section runs back to Z -2.4. The camera looks from +Z, mostly from the yard side for the outdoor views and
 * from the room side for the indoor head.
 */

/* ------------------------------------------------------------------ layout */
const D = 2.4;                                   // section depth behind the cut plane
const X_L = -3.2, X_R = 1.7;                     // left and right edges of the drawn section
const BOT = -0.3, GRADE = 0;
const SID0 = -0.37, SID1 = -0.335, SHT1 = -0.31, CAV1 = -0.026, IN = 0;  // wall layers, outside to inside
const FND = { x0: -0.31, x1: 0.09, top: 0.8 };   // foundation wall
const SILL_TOP = 0.876, JOIST_TOP = 1.35, FLOOR = 1.4;
const CEIL = 6.2, CJ_TOP = 6.57, TOP = 6.55;
// The drawing is registered in two bands, split at this height, so the close-ups can show the bottom of the wall
// with the outdoor unit, or the top of the wall with the head, and nothing they do not frame.
const Y_S = 4.7;
const JOISTS = [-0.45, -1.25, -2.05];
const HOLE = { yIn: 5.42, yOut: 5.33, r: 0.075 };
const holeY = (x) => HOLE.yOut + ((x - SID0) / (IN - SID0)) * (HOLE.yIn - HOLE.yOut);

const U = { x0: -1.53, x1: -0.87, y0: 1.0, y1: 2.3, z0: -2.05, z1: -0.35 };   // outdoor cabinet
const PART_Z = -0.85;                                                       // partition
const FAN = { x: -1.38, y: 1.66, z: -1.45, r: 0.41 };
const COMP = { x: -1.27, z: -0.6, r: 0.13, y0: 1.1, y1: 1.7 };
const ACC = { x: -1.06, z: -0.72, r: 0.05, y0: 1.18, y1: 1.56 };
const RV = { x: -1.1, y: 1.86, z: -0.56 };
const EEV = { x: -0.98, y: 1.36, z: -0.62 };
const VALVE = { x: -0.96, gasY: 1.24, liqY: 1.46, z: U.z1 };
const COV = { x0: -0.52, x1: SID0, z0: -0.2, z1: -0.005, y0: 1.58, y1: 5.18, endX: -0.8 };  // line-set cover
const HEAD = { x: IN, y: 5.3, z0: -1.8, z1: 0 };
const DISC = { x0: SID0 - 0.12, y0: 2.6, y1: 3.0, z0: -1.05, z1: -0.75 };

// pipe layout inside the cover (x, z) and their radii. The two refrigerant lines run side by side across the
// cover's depth, so a view along the wall shows them as two tubes; the drain hose and the cable run behind them.
const LS = {
  vap: { x: -0.405, z: -0.075, r: 0.03 },
  liq: { x: -0.468, z: -0.075, r: 0.024 },
  drn: { x: -0.41, z: -0.16, r: 0.017 },
  cab: { x: -0.47, z: -0.17, r: 0.011 },
};
// the height of each line's run along the cover's elbow: the outer line (nearer the yard) takes the inside of the
// bend, so it runs above the line next to the siding and the two never cross
const ELBOW_Y = 1.66;
const runY = (k) => ELBOW_Y - (LS[k].x + 0.44) * 1.2;

const COLOUR = {
  soil: 0xa48f77, grass: 0x8aa570, gravel: 0xbab4a7, concrete: 0xd5d2c9, wood: 0xdcc296, woodCut: 0xcdb084,
  insul: 0xeedfb4, siding: 0xe2ddd0, drywall: 0xe9e5da, snow: 0xf6f9fc,
  unit: 0x93aaa6, unitDark: 0x6f8584, fin: 0xd5dadf, copper: 0xc8794a, brass: 0xc9a54a, steel: 0x9aa3ab,
  comp: 0x6f8273, head: 0xf1f4f6, headIn: 0xc4ccd3, fanBlade: 0x7d8a96, filter: 0xb9c2ca, foam: 0x34383e,
  foamDarkTheme: 0x6f747b, cable: 0x6b6f75, cover: 0xe8e6df, pvc: 0xf2f2ee, frost: 0xeef6ff, board: 0x2f6b4f,
};
// Room air. The shared air colours (violet-blue return, light blue cooled air) are almost the refrigerant's violet
// and light blue, and here the air runs right through the head beside the refrigerant. So this lesson draws room
// air in its own colours (a local override, not the shared table): cooler room air in teal, warm room air in amber,
// and the heated air in the shared orange. Heating: teal in, orange out. Cooling: amber in, teal out.
const ROOM_COOL = 0x12a886;
const ROOM_WARM = 0xd99545;
// outdoor air: the shared mint on the dark ground, a deeper mint on the light ground, where the pale mint washes out
const MINT_LIGHT = 0x1a9a6a;

// a camera 13 units from its target, turned toward the yard (negative yaw) or the room (positive), looking down
// The overviews turn toward the room, so the head shows its long front. The stage will not zoom out past 0.45, so the
// stage's frustum is a little wider (4.7) to fit the whole wall height, and the close-ups zoom in to match.
const view = (target, yaw, pitch, zoom) => {
  const y = (yaw * Math.PI) / 180, p = (pitch * Math.PI) / 180, R = 13;
  return { position: [target[0] + R * Math.sin(y) * Math.cos(p), target[1] + R * Math.sin(p), target[2] + R * Math.cos(y) * Math.cos(p)], target, zoom };
};
const CAMERA_PRESETS = {
  hero: view([-0.7, 2.17, -1.0], 12, 6, 0.45),
  outdoor: view([-1.55, 0.76, -1.3], -45, 5, 0.95),
  lineset: view([-0.75, 0.75, -0.8], 8, 5, 1.02),
  head: view([0.2, 5.6, -0.8], 18, 7, 1.1),
  inverter: view([-0.95, 0.69, -0.8], 8, 5, 1.07),
  problems: view([-1.2, 0.85, -1.1], -24, 5, 0.97),
  cooling: view([-0.7, 2.17, -1.0], 12, 6, 0.45),
  tryit: view([-0.7, 2.17, -1.0], 12, 6, 0.45),
};

/* ------------------------------------------------------------------ materials and helpers */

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
  const rnd = (seed) => () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; };
  const soil = hatch(128, (g, s) => {
    g.strokeStyle = "#857b70"; g.lineWidth = 3;
    for (let k = -s; k <= s; k += s / 4) { g.beginPath(); g.moveTo(k, s); g.lineTo(k + s, 0); g.stroke(); }
    g.fillStyle = "#8f8578";
    [[20, 30], [84, 22], [52, 70], [104, 96], [30, 108]].forEach(([x, y]) => { g.beginPath(); g.arc(x, y, 3.2, 0, Math.PI * 2); g.fill(); });
  }, 0.5);
  const concrete = hatch(128, (g) => {
    const r = rnd(7);
    g.fillStyle = "#9c9890";
    for (let i = 0; i < 70; i++) { g.beginPath(); g.arc(r() * 128, r() * 128, 1.1 + r() * 1.3, 0, Math.PI * 2); g.fill(); }
    g.strokeStyle = "#a39f97"; g.lineWidth = 1.6;
    for (let i = 0; i < 9; i++) {
      const x = r() * 118 + 5, y = r() * 118 + 5, k = 4 + r() * 3;
      g.beginPath(); g.moveTo(x, y - k); g.lineTo(x + k, y + k * 0.7); g.lineTo(x - k, y + k * 0.7); g.closePath(); g.stroke();
    }
  }, 0.55);
  const gravel = hatch(128, (g) => {
    const r = rnd(3);
    g.strokeStyle = "#8d877b"; g.lineWidth = 2;
    for (let i = 0; i < 26; i++) { g.beginPath(); g.ellipse(r() * 128, r() * 128, 5 + r() * 5, 4 + r() * 3, r() * 3, 0, Math.PI * 2); g.stroke(); }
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
  const snow = hatch(64, (g) => {
    const r = rnd(11);
    g.fillStyle = "#d9e4ee";
    for (let i = 0; i < 14; i++) { g.beginPath(); g.arc(r() * 64, r() * 64, 1.2 + r() * 1.2, 0, Math.PI * 2); g.fill(); }
  }, 0.4);
  return { soil, concrete, gravel, woodX, insul, snow };
}

// a prism: a polygon in the XY plane extruded from z0 to z1; the end caps take capMat (the hatched cut face)
function prism(pts, z0, z1, capMat, sideMat, edge = 30) {
  const s = new THREE.Shape(pts.map(([x, y]) => new THREE.Vector2(x, y)));
  const g = new THREE.ExtrudeGeometry(s, { depth: z1 - z0, bevelEnabled: false, curveSegments: 24 });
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

// a strip of thickness t along a polyline in the XY plane (a bent sheet seen end on), as a polygon
function stripPts(pts, t) {
  const n = pts.length, left = [], right = [];
  for (let i = 0; i < n; i++) {
    const a = pts[Math.max(0, i - 1)], b = pts[Math.min(n - 1, i + 1)];
    const dx = b[0] - a[0], dy = b[1] - a[1], L = Math.hypot(dx, dy) || 1;
    const nx = -dy / L, ny = dx / L;
    left.push([pts[i][0] + nx * t / 2, pts[i][1] + ny * t / 2]);
    right.push([pts[i][0] - nx * t / 2, pts[i][1] - ny * t / 2]);
  }
  return [...left, ...right.reverse()];
}
// points along an arc in the XY plane, angles in degrees
const arcPts = (cx, cy, r, a0, a1, n = 18) => Array.from({ length: n + 1 }, (_, i) => { const a = ((a0 + (a1 - a0) * (i / n)) * Math.PI) / 180; return [cx + r * Math.cos(a), cy + r * Math.sin(a)]; });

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
const tube = (pts, r, material, rad = 0.08, seg = 64) => mesh(new THREE.TubeGeometry(elbowPath(pts, rad), seg, r, 12, false), material, 0);
// a short collar or fitting around a pipe, lying along an axis
function collar(at, axis, rOut, len, material, edge = 40) {
  const g = new THREE.CylinderGeometry(rOut, rOut, len, 24);
  if (axis === "x") g.rotateZ(Math.PI / 2);
  if (axis === "z") g.rotateX(Math.PI / 2);
  const m = mesh(g, material, edge);
  m.position.set(at[0], at[1], at[2]);
  return m;
}
// instanced copies of one geometry, from a list of [position, rotation, scale]; the mesh sits at their middle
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
// a streak drawn over whatever it runs inside (a tube, a cover), so it shows through the wall of it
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
    frustumSize: 4.7,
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
    plainCut: mat(COLOUR.woodCut, { rough: 0.85, lock: true }),
    insulCut: mat(COLOUR.insul, { rough: 0.95, lock: true, map: H.insul }),
    drywall: mat(COLOUR.drywall, { rough: 0.9, lock: true }),
    siding: mat(COLOUR.siding, { rough: 0.8, lock: true }),
    snowCut: mat(COLOUR.snow, { rough: 0.9, lock: true, map: H.snow }),
    snow: mat(COLOUR.snow, { rough: 0.9, lock: true }),
    unit: mat(COLOUR.unit, { rough: 0.55, metal: 0.15 }),
    unitDark: mat(COLOUR.unitDark, { rough: 0.55, metal: 0.15 }),
    fin: mat(COLOUR.fin, { rough: 0.45, metal: 0.35, lock: true }),
    copper: mat(COLOUR.copper, { rough: 0.35, metal: 0.55, lock: true }),
    brass: mat(COLOUR.brass, { rough: 0.35, metal: 0.55, lock: true }),
    steel: mat(COLOUR.steel, { rough: 0.5, metal: 0.35 }),
    comp: mat(COLOUR.comp, { rough: 0.5, metal: 0.2 }),
    head: mat(COLOUR.head, { rough: 0.45 }),
    headCut: mat(0xd8dee3, { rough: 0.5 }),
    headIn: mat(COLOUR.headIn, { rough: 0.5 }),
    blade: mat(COLOUR.fanBlade, { rough: 0.5, metal: 0.1 }),
    filter: mat(COLOUR.filter, { rough: 0.8, lock: true }),
    cover: mat(COLOUR.cover, { rough: 0.6 }),
    pvc: mat(COLOUR.pvc, { rough: 0.45 }),
  };
  // The foam on the refrigerant lines is near black in the light theme, as real foam is. In the dark theme it takes
  // a mid grey (the stage's darkTintHex), so the lines still stand out from the dark ground.
  M.foam = mat(COLOUR.foam, { rough: 0.85, lock: true });
  M.foam.userData.darkTintHex = COLOUR.foamDarkTheme;
  // the cable and the flexible conduit keep a mid-dark tone in both themes
  const keepDark = (hex) => { const m = mat(hex, { rough: 0.8, lock: true }); m.userData.keepDark = true; return m; };
  M.cable = keepDark(COLOUR.cable);
  M.whip = keepDark(0x5d6670);

  /* ---------------------------------------------------------------- yard, snow, foundation, floor, wall, ceiling */
  const yard = new THREE.Group(); yard.name = "part_yard";
  yard.add(prism(rect(X_L, FND.x0, BOT, -0.12), -D, 0, M.soilCut, M.soil));                              // soil
  yard.add(prism(rect(-2.4, FND.x0, -0.12, 0.02), -D, 0, M.gravelCut, M.gravel));                        // gravel bed by the wall
  yard.add(prism(rect(X_L, -2.4, -0.12, 0.0), -D, 0, M.soilCut, M.soil));                                // topsoil beyond it
  yard.add(boxMesh(X_L, -2.4, 0.0, 0.03, -D, 0, M.grass));
  // snow, shown in the Heating version only: a layer over the yard that piles up a little against the wall
  const snow = new THREE.Group();
  snow.add(prism([[X_L, 0.03], [-2.4, 0.03], [-2.4, 0.02], [FND.x0, 0.02], [SID0, 0.02], [SID0, 0.3], [-0.6, 0.25], [-1.6, 0.22], [X_L, 0.2]], -D, 0, M.snowCut, M.snow, 20));
  yard.add(snow);
  stage.registerPart("yard", yard, { anchor: [-3.0, 0.2, 0], accent: "gold" });

  const floor = new THREE.Group(); floor.name = "part_floor";
  floor.add(prism(rect(FND.x0, FND.x1, BOT, FND.top), -D, 0, M.concreteCut, M.concrete));                  // foundation wall
  floor.add(cutBox(FND.x0, FND.x0 + 0.29, FND.top, SILL_TOP, -D, 0, M.wood, M.woodCut));                  // sill plate
  floor.add(cutBox(FND.x0, FND.x0 + 0.076, SILL_TOP, JOIST_TOP, -D, 0, M.wood, M.woodCut));              // rim joist
  floor.add(cutBox(FND.x0, X_R, JOIST_TOP, FLOOR, -D, 0, M.wood, M.plainCut));                           // subfloor
  // floor joists running in from the rim, seen from the side between the cut and the back of the section
  floor.add(instances(new THREE.BoxGeometry(X_R - FND.x0 - 0.076, JOIST_TOP - SILL_TOP, 0.076), M.wood, JOISTS.map((z) => [[(FND.x0 + 0.076 + X_R) / 2, (SILL_TOP + JOIST_TOP) / 2, z]])));
  floor.add(boxMesh(FND.x1, X_R, BOT, JOIST_TOP, -D - 0.08, -D, M.drywall));                              // basement back wall
  floor.add(boxMesh(IN, X_R, FLOOR, Y_S, -D - 0.08, -D, M.drywall));                                      // room back wall, lower part
  floor.add(cutBox(SHT1, CAV1, FLOOR, FLOOR + 0.076, -D, 0, M.wood, M.woodCut));                        // bottom plate
  stage.registerPart("floor", floor, { anchor: [1.2, FLOOR + 0.05, 0], accent: "gold" });

  const house = new THREE.Group(); house.name = "part_house";
  house.add(boxMesh(IN, X_R, Y_S, CEIL, -D - 0.08, -D, M.drywall));                                       // room back wall, upper part
  house.add(cutBox(IN, X_R, CEIL, CEIL + 0.025, -D, 0, M.drywall, M.plainCut));                         // ceiling board
  house.add(prism(rect(SHT1, X_R, CEIL + 0.025, TOP), -D, 0, M.insulCut, M.drywall));                     // attic insulation over it
  house.add(cutBox(SHT1, CAV1, CEIL - 0.152, CEIL + 0.025, -D, 0, M.wood, M.woodCut));                  // top plates
  stage.registerPart("house", house, { anchor: [1.2, CEIL, 0], accent: "gold" });

  // the outside wall, cut through the middle of the hole: each layer is three pieces, and the band around the
  // hole only reaches back from the groove, so the sleeve shows cut in half
  const wall = new THREE.Group(); wall.name = "part_wall";
  const wallTop = new THREE.Group(); wallTop.name = "part_wall_top";
  const layers = [
    [SID0, SID1, FND.top - 0.12, TOP, M.plainCut, M.siding],
    [SID1, SHT1, FLOOR - 0.5, TOP, M.plainCut, M.wood],
    [SHT1, CAV1, FLOOR + 0.076, CEIL - 0.152, M.insulCut, M.drywall],
    [CAV1, IN, FLOOR + 0.076, CEIL, M.plainCut, M.drywall],
  ];
  for (const [x0, x1, y0, y1, cut, side] of layers) {
    const t0 = holeY(x0), t1 = holeY(x1), r = HOLE.r;
    wall.add(prism(rect(x0, x1, y0, Y_S), -D, 0, cut, side));
    wallTop.add(prism([[x0, Y_S], [x1, Y_S], [x1, t1 - r], [x0, t0 - r]], -D, 0, cut, side));
    wallTop.add(prism([[x0, t0 + r], [x1, t1 + r], [x1, y1], [x0, y1]], -D, 0, cut, side));
    wallTop.add(prism([[x0, t0 - r], [x1, t1 - r], [x1, t1 + r], [x0, t0 + r]], -D, -r, cut, side, 0));
  }
  stage.registerPart("wall", wall, { anchor: [SHT1 + 0.1, 3.6, 0], accent: "gold" });
  stage.registerPart("wall_top", wallTop, { anchor: [SHT1 + 0.1, 6.0, 0], accent: "gold" });

  /* ---------------------------------------------------------------- stand */
  const stand = new THREE.Group(); stand.name = "part_stand";
  {
    const legs = [], rails = [];
    for (const z of [-0.55, -1.85]) {
      rails.push([[(U.x0 + U.x1) / 2, U.y0 - 0.03, z]]);
      for (const x of [U.x0 + 0.06, U.x1 - 0.06]) legs.push([[x, (0.1 + U.y0 - 0.06) / 2, z]]);
    }
    stand.add(instances(new THREE.BoxGeometry(U.x1 - U.x0 + 0.14, 0.06, 0.07), M.steel, rails));
    stand.add(instances(new THREE.BoxGeometry(0.06, U.y0 - 0.06 - 0.1, 0.06), M.steel, legs));
    // a cross brace on each frame and a concrete block under each foot
    for (const z of [-0.55, -1.85]) {
      const len = Math.hypot(U.x1 - U.x0 - 0.12, U.y0 - 0.25), ang = Math.atan2(U.y0 - 0.25, U.x1 - U.x0 - 0.12);
      const b = mesh(new THREE.BoxGeometry(len, 0.03, 0.03), M.steel, 0);
      b.position.set((U.x0 + U.x1) / 2, (U.y0 + 0.15) / 2, z); b.rotation.z = ang;
      stand.add(b);
    }
    stand.add(instances(new THREE.BoxGeometry(0.16, 0.1, 0.16), M.concrete, legs.map(([p]) => [[p[0], 0.06, p[2]]])));
  }
  stage.registerPart("stand", stand, { anchor: [U.x0 + 0.06, 0.62, -0.52], accent: "gold" });

  /* ---------------------------------------------------------------- outdoor unit: cabinet, panels */
  const cabinet = new THREE.Group(); cabinet.name = "part_cabinet";
  cabinet.add(boxMesh(U.x0, U.x1, U.y0, U.y0 + 0.05, U.z0, U.z1, M.unitDark));                                 // base pan
  for (const [x, z] of [[U.x0, U.z0], [U.x0, U.z1], [U.x1, U.z0]]) cabinet.add(boxMesh(x - 0.0 + (x === U.x0 ? 0 : -0.05), x + (x === U.x0 ? 0.05 : 0), U.y0, U.y1, z + (z === U.z0 ? 0 : -0.05), z + (z === U.z0 ? 0.05 : 0), M.unit));
  cabinet.add(boxMesh(U.x0, U.x1, U.y1 - 0.04, U.y1, U.z1 - 0.04, U.z1, M.unit));                              // top rail, near end
  cabinet.add(boxMesh(U.x0, U.x0 + 0.04, U.y1 - 0.04, U.y1, U.z0, U.z1, M.unit));                              // top rail, front
  cabinet.add(boxMesh(U.x0, U.x1 - 0.1, U.y0, U.y1, PART_Z - 0.012, PART_Z + 0.012, M.unitDark));              // partition
  cabinet.add(boxMesh(U.x1 - 0.02, U.x1, U.y0, U.y1, PART_Z, U.z1 - 0.02, M.unit));                             // back panel of the compressor side
  // the valve strip: the one piece of the near end panel that stays, with the valves and glands on it
  cabinet.add(boxMesh(U.x1 - 0.17, U.x1, U.y0, U.y1, U.z1 - 0.02, U.z1, M.unit));
  stage.registerPart("cabinet", cabinet, { anchor: [U.x0 + 0.02, U.y1 - 0.2, U.z1 - 0.02], accent: "orange" });

  const front = new THREE.Group(); front.name = "part_front_panel";
  {
    // the front sheet with a round opening for the fan, a bell mouth and a grille of rings and spokes
    const s = new THREE.Shape(rect(U.z0, U.z1, U.y0 + 0.05, U.y1).map(([z, y]) => new THREE.Vector2(z, y)));
    const hole = new THREE.Path(); hole.absarc(FAN.z, FAN.y, FAN.r + 0.02, 0, Math.PI * 2, true); s.holes.push(hole);
    const g = new THREE.ExtrudeGeometry(s, { depth: 0.025, bevelEnabled: false, curveSegments: 48 });
    g.rotateY(-Math.PI / 2); // shape (z, y) -> world (x = -e, y, z = shape x)... the sheet lies in the YZ plane
    const sheet = mesh(g, M.unit, 30);
    sheet.position.x = U.x0 + 0.025;
    front.add(sheet);
    const ring = (r, t, x) => { const m = mesh(new THREE.TorusGeometry(r, t, 8, 56).rotateY(Math.PI / 2), M.unitDark, 0); m.position.set(x, FAN.y, FAN.z); return m; };
    front.add(ring(FAN.r + 0.02, 0.022, U.x0 + 0.01));
    [0.14, 0.27, FAN.r - 0.02].forEach((r) => front.add(ring(r, 0.009, U.x0 - 0.02)));
    const spokes = [];
    for (let k = 0; k < 4; k++) spokes.push([[U.x0 - 0.02, FAN.y, FAN.z], [(k * Math.PI) / 4, 0, 0]]);
    front.add(instances(new THREE.BoxGeometry(0.012, 2 * FAN.r + 0.02, 0.012), M.unitDark, spokes));
  }
  stage.registerPart("front_panel", front, { anchor: [U.x0 - 0.02, FAN.y + FAN.r - 0.06, FAN.z + 0.28], accent: "orange" });

  const top = new THREE.Group(); top.name = "part_top_panel";
  top.add(boxMesh(U.x0 - 0.01, U.x1 + 0.01, U.y1, U.y1 + 0.03, U.z0 - 0.01, U.z1 + 0.01, M.unit));
  stage.registerPart("top_panel", top, { anchor: [U.x0 + 0.2, U.y1 + 0.03, U.z1 - 0.2], accent: "orange" });

  /* ---------------------------------------------------------------- outdoor coil: back and far end */
  const coil = new THREE.Group(); coil.name = "part_outdoor_coil";
  const CT = 0.08;                                   // coil depth
  const CY0 = U.y0 + 0.07, CY1 = U.y1 - 0.06, CH = CY1 - CY0;
  {
    const list = [];
    for (let z = U.z0 + 0.06; z <= PART_Z - 0.03; z += 0.03) list.push([[U.x1 - 0.02 - CT / 2, (CY0 + CY1) / 2, z]]);                        // back
    for (let x = U.x0 + 0.06; x <= U.x1 - 0.02 - CT - 0.01; x += 0.03) list.push([[x, (CY0 + CY1) / 2, U.z0 + 0.02 + CT / 2], [0, Math.PI / 2, 0]]); // far end
    coil.add(instances(new THREE.BoxGeometry(CT, CH, 0.006), M.fin, list));
    const rows = [];
    for (let k = 0; k < 8; k++) {
      const y = CY0 + 0.06 + k * ((CH - 0.12) / 7);
      for (const dx of [-0.02, 0.02]) rows.push([[U.x1 - 0.02 - CT / 2 + dx, y, (U.z0 + 0.04 + PART_Z) / 2], [Math.PI / 2, 0, 0], [1, PART_Z - U.z0 - 0.02, 1]]);
      for (const dz of [-0.02, 0.02]) rows.push([[(U.x0 + 0.04 + U.x1 - 0.1) / 2, y, U.z0 + 0.02 + CT / 2 + dz], [0, 0, Math.PI / 2], [1, U.x1 - U.x0 - 0.14, 1]]);
    }
    coil.add(instances(new THREE.CylinderGeometry(0.011, 0.011, 1, 8), M.copper, rows));
    // the coil's end on the compressor side: a header at the top and a distributor at the bottom
    coil.add(collar([U.x1 - 0.06, (CY0 + CY1) / 2 + 0.25, PART_Z + 0.04], "y", 0.022, 0.55, M.copper));
    coil.add(collar([U.x1 - 0.06, CY0 + 0.12, PART_Z + 0.04], "y", 0.03, 0.08, M.brass));
  }
  stage.registerPart("outdoor_coil", coil, { anchor: [U.x0 + 0.14, 1.95, U.z0 + 0.03 + CT], accent: "cobalt" });

  /* ---------------------------------------------------------------- outdoor fan and motor */
  const fan = new THREE.Group(); fan.name = "part_outdoor_fan";
  const blades = new THREE.Group();
  {
    const bladeShape = new THREE.Shape();
    bladeShape.moveTo(0.06, -0.05); bladeShape.quadraticCurveTo(0.24, -0.14, FAN.r - 0.02, -0.05);
    bladeShape.quadraticCurveTo(FAN.r + 0.01, 0.06, FAN.r - 0.06, 0.12); bladeShape.quadraticCurveTo(0.2, 0.08, 0.06, 0.05); bladeShape.closePath();
    const bg = new THREE.ShapeGeometry(bladeShape, 10);
    for (let k = 0; k < 3; k++) {
      const b = mesh(bg, mat(0x55636b, { rough: 0.5, side: THREE.DoubleSide }), 0);
      b.rotation.set(0.32, 0, (k / 3) * Math.PI * 2, "ZXY");
      const holder = new THREE.Group(); holder.add(b); holder.rotation.y = Math.PI / 2;
      blades.add(holder);
    }
    blades.add(collar([0, 0, 0], "x", 0.065, 0.1, M.steel));
  }
  blades.position.set(FAN.x, FAN.y, FAN.z);
  fan.add(blades);
  fan.add(collar([FAN.x + 0.14, FAN.y, FAN.z], "x", 0.09, 0.13, mat(0x5d6b73, { rough: 0.5 })));             // motor
  fan.add(collar([FAN.x + 0.06, FAN.y, FAN.z], "x", 0.012, 0.1, M.steel));                                   // shaft
  fan.add(boxMesh(FAN.x + 0.205, FAN.x + 0.235, U.y0 + 0.05, U.y1 - 0.04, FAN.z - 0.04, FAN.z + 0.04, M.unitDark)); // motor bracket
  stage.registerPart("outdoor_fan", fan, { anchor: [FAN.x - 0.03, FAN.y - 0.14, FAN.z - 0.33], accent: "orange" });

  /* ---------------------------------------------------------------- compressor side */
  const compressor = new THREE.Group(); compressor.name = "part_compressor";
  compressor.add(mesh(new THREE.CylinderGeometry(COMP.r, COMP.r, COMP.y1 - COMP.y0, 32).translate(COMP.x, (COMP.y0 + COMP.y1) / 2, COMP.z), M.comp, 40));
  compressor.add(mesh(new THREE.SphereGeometry(COMP.r, 32, 12, 0, Math.PI * 2, 0, Math.PI / 2).scale(1, 0.6, 1).translate(COMP.x, COMP.y1, COMP.z), M.comp, 0));
  compressor.add(instances(new THREE.CylinderGeometry(0.035, 0.035, 0.05, 12), mat(0x4a4f55, { rough: 0.9 }), [[-1, -1], [1, -1], [-1, 1], [1, 1]].map(([a, b]) => [[COMP.x + a * 0.1, U.y0 + 0.075, COMP.z + b * 0.1]]))); // rubber feet
  compressor.add(boxMesh(COMP.x - 0.15, COMP.x + 0.15, U.y0 + 0.1, COMP.y0, COMP.z - 0.15, COMP.z + 0.15, M.unitDark, 20));  // mounting plate
  // accumulator beside it, feeding the compressor's side
  compressor.add(mesh(new THREE.CylinderGeometry(ACC.r, ACC.r, ACC.y1 - ACC.y0, 24).translate(ACC.x, (ACC.y0 + ACC.y1) / 2, ACC.z), M.comp, 40));
  stage.registerPart("compressor", compressor, { anchor: [COMP.x - COMP.r * 0.8, COMP.y0 + 0.3, COMP.z + COMP.r * 0.6], accent: "ember" });

  const rv = new THREE.Group(); rv.name = "part_reversing_valve";
  rv.add(collar([RV.x, RV.y, RV.z], "z", 0.034, 0.2, M.brass));
  rv.add(boxMesh(RV.x - 0.04, RV.x + 0.04, RV.y + 0.03, RV.y + 0.1, RV.z + 0.05, RV.z + 0.12, mat(0x3f4a52, { rough: 0.6 }), 20)); // solenoid coil
  stage.registerPart("reversing_valve", rv, { anchor: [RV.x - 0.03, RV.y + 0.02, RV.z + 0.1], accent: "orange" });

  const eev = new THREE.Group(); eev.name = "part_expansion_valve";
  eev.add(collar([EEV.x, EEV.y, EEV.z], "y", 0.022, 0.1, M.brass));
  eev.add(collar([EEV.x, EEV.y + 0.1, EEV.z], "y", 0.042, 0.1, mat(0x3f4a52, { rough: 0.6 })));             // stepper motor head
  stage.registerPart("expansion_valve", eev, { anchor: [EEV.x, EEV.y + 0.12, EEV.z + 0.04], accent: "cobalt" });

  const inverter = new THREE.Group(); inverter.name = "part_inverter";
  inverter.add(boxMesh(-1.47, -1.0, 2.0, 2.25, -0.8, -0.42, mat(0x7b8a8d, { rough: 0.6 })));                 // electrical box
  inverter.add(boxMesh(-1.44, -1.03, 2.03, 2.22, -0.42, -0.41, mat(COLOUR.board, { rough: 0.6, lock: true }), 0)); // circuit board facing the open end
  const lamps = [];
  for (let k = 0; k < 5; k++) {
    const l = glow(new THREE.CircleGeometry(0.018, 16), 0xb7e23a, 1);
    l.position.set(-1.38 + k * 0.05, 2.08, -0.405);
    inverter.add(l); lamps.push(l);
  }
  stage.registerPart("inverter", inverter, { anchor: [-1.42, 2.15, -0.405], accent: "orange" });

  // copper inside the unit
  const ref = new THREE.Group(); ref.name = "part_unit_piping";
  const DISCH = [[COMP.x, COMP.y1 + 0.07, COMP.z], [COMP.x, RV.y + 0.07, COMP.z], [RV.x, RV.y + 0.07, RV.z], [RV.x, RV.y + 0.03, RV.z]];
  const RV_ACC = [[RV.x, RV.y - 0.03, RV.z], [RV.x, 1.72, RV.z], [ACC.x, 1.68, ACC.z], [ACC.x, ACC.y1, ACC.z]];
  const ACC_COMP = [[ACC.x, ACC.y0, ACC.z], [ACC.x, ACC.y0 - 0.05, ACC.z], [COMP.x + COMP.r + 0.04, ACC.y0 - 0.05, COMP.z - 0.06], [COMP.x + COMP.r - 0.01, ACC.y0 - 0.05, COMP.z - 0.06]];
  const RV_COIL = [[RV.x, RV.y - 0.03, RV.z - 0.08], [RV.x, RV.y - 0.08, RV.z - 0.08], [U.x1 - 0.06, RV.y - 0.08, PART_Z + 0.04]];
  const RV_GAS = [[RV.x, RV.y - 0.03, RV.z + 0.08], [RV.x, RV.y - 0.1, RV.z + 0.08], [RV.x, VALVE.gasY, -0.45], [VALVE.x, VALVE.gasY, -0.45], [VALVE.x, VALVE.gasY, U.z1 - 0.02]];
  const LIQ_EEV = [[VALVE.x, VALVE.liqY, U.z1 - 0.02], [VALVE.x, VALVE.liqY, -0.5], [-0.935, EEV.y, -0.56], [-0.935, EEV.y, EEV.z], [EEV.x + 0.02, EEV.y, EEV.z]];
  const EEV_COIL = [[EEV.x, EEV.y - 0.05, EEV.z], [EEV.x, CY0 + 0.12, EEV.z], [U.x1 - 0.06, CY0 + 0.12, PART_Z + 0.04]];
  [[DISCH, 0.02], [RV_ACC, 0.022], [ACC_COMP, 0.022], [RV_COIL, 0.022], [RV_GAS, 0.022], [LIQ_EEV, 0.014], [EEV_COIL, 0.014]].forEach(([p, r]) => ref.add(tube(p, r, M.copper, 0.05, 40)));
  stage.registerPart("unit_piping", ref, { anchor: [-1.15, 1.25, -0.45], accent: "orange" });

  const valves = new THREE.Group(); valves.name = "part_service_valves";
  valves.add(boxMesh(VALVE.x - 0.05, VALVE.x + 0.05, VALVE.gasY - 0.055, VALVE.gasY + 0.055, U.z1, U.z1 + 0.09, M.brass));
  valves.add(boxMesh(VALVE.x - 0.04, VALVE.x + 0.04, VALVE.liqY - 0.045, VALVE.liqY + 0.045, U.z1, U.z1 + 0.08, M.brass));
  valves.add(collar([VALVE.x - 0.075, VALVE.gasY, U.z1 + 0.045], "x", 0.022, 0.05, M.brass));                   // stem caps
  valves.add(collar([VALVE.x - 0.065, VALVE.liqY, U.z1 + 0.04], "x", 0.018, 0.05, M.brass));
  // flare nuts, where the line set screws on
  valves.add(collar([VALVE.x, VALVE.gasY, U.z1 + 0.115], "z", 0.045, 0.05, M.brass));
  valves.add(collar([VALVE.x, VALVE.liqY, U.z1 + 0.1], "z", 0.036, 0.04, M.brass));
  // cable glands for the control cable and the power conduit
  valves.add(collar([VALVE.x, 1.86, U.z1 + 0.02], "z", 0.026, 0.04, mat(0x50565c, { rough: 0.7 })));
  valves.add(collar([VALVE.x, 2.08, U.z1 + 0.02], "z", 0.038, 0.04, mat(0x50565c, { rough: 0.7 })));
  stage.registerPart("service_valves", valves, { anchor: [VALVE.x + 0.05, VALVE.gasY - 0.03, U.z1 + 0.09], accent: "orange" });

  /* ---------------------------------------------------------------- disconnect switch and its conduit */
  const power = new THREE.Group(); power.name = "part_disconnect";
  const DZ = (DISC.z0 + DISC.z1) / 2;
  power.add(boxMesh(DISC.x0, SID0, DISC.y0, DISC.y1, DISC.z0, DISC.z1, mat(0xa7adb3, { rough: 0.5, metal: 0.25 })));
  power.add(boxMesh(DISC.x0 - 0.04, DISC.x0, DISC.y1 - 0.16, DISC.y1 - 0.06, DZ - 0.03, DZ + 0.03, mat(0x50565c, { rough: 0.6 }), 0)); // handle
  power.add(tube([[SID0 + 0.02, DISC.y1 + 0.15, DZ], [DISC.x0 + 0.06, DISC.y1 + 0.15, DZ], [DISC.x0 + 0.06, DISC.y1, DZ]], 0.022, M.steel, 0.05)); // feed through the wall
  // where the feed goes into the wall: a square entry fitting on the siding with a collar on the conduit
  power.add(boxMesh(SID0 - 0.018, SID0, DISC.y1 + 0.085, DISC.y1 + 0.215, DZ - 0.065, DZ + 0.065, M.steel));
  power.add(collar([SID0 - 0.03, DISC.y1 + 0.15, DZ], "x", 0.036, 0.025, M.steel));
  power.add(collar([DISC.x0 + 0.06, DISC.y1 + 0.012, DZ], "y", 0.035, 0.025, M.steel));
  const WHIP = [[DISC.x0 + 0.06, DISC.y0, DZ], [DISC.x0 + 0.04, 2.42, DZ + 0.05], [-0.7, 2.24, -0.5], [VALVE.x + 0.02, 2.1, U.z1 + 0.18], [VALVE.x, 2.08, U.z1 + 0.04]];
  power.add(mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(WHIP.map((p) => new THREE.Vector3(...p))), 48, 0.022, 10, false), M.whip, 0));
  power.add(collar([DISC.x0 + 0.06, DISC.y0 - 0.012, DZ], "y", 0.035, 0.025, M.steel));
  power.add(collar([VALVE.x, 2.08, U.z1 + 0.055], "z", 0.032, 0.03, M.steel));                                  // connector into the unit's gland
  stage.registerPart("disconnect", power, { anchor: [DISC.x0, DISC.y1 - 0.1, DISC.z1], accent: "gold" });

  /* ---------------------------------------------------------------- line set: head, sleeve, cover, valves */
  // each line's route: through the head's back, the hole, down the cover, out of its end to the valve
  const inHole = (dy, dz, x) => [x, holeY(x) + dy, dz];
  const route = (k, dy, dz, headPts, tail) => {
    const p = LS[k];
    return [...headPts, inHole(dy, dz, IN), inHole(dy, dz, SID0), [-0.4, holeY(SID0) + dy - 0.04, (dz + p.z) / 2], [p.x, COV.y1 - 0.05, p.z], [p.x, Y_S, p.z], [p.x, ELBOW_Y + 0.12, p.z], [p.x - 0.1, runY(k), p.z], [COV.endX + 0.02, runY(k), p.z], ...tail];
  };
  const hx = (u) => HEAD.x + u, hy = (v) => HEAD.y + v;
  const VAP_PTS = route("vap", 0.025, -0.035,
    [[hx(0.125), hy(0.43), -0.05], [hx(0.06), hy(0.36), -0.045], [hx(0.06), hy(0.15), -0.04]],
    [[-0.86, runY("vap") - 0.01, LS.vap.z], [VALVE.x, VALVE.gasY + 0.05, -0.1], [VALVE.x, VALVE.gasY, -0.14], [VALVE.x, VALVE.gasY, U.z1 + 0.14]]);
  const LIQ_PTS = route("liq", -0.025, -0.03,
    [[hx(0.09), hy(0.34), -0.06], [hx(0.075), hy(0.24), -0.05], [hx(0.05), hy(0.1), -0.035]],
    [[-0.86, runY("liq") - 0.02, LS.liq.z - 0.02], [VALVE.x, VALVE.liqY + 0.04, -0.16], [VALVE.x, VALVE.liqY, -0.18], [VALVE.x, VALVE.liqY, U.z1 + 0.12]]);
  // a route split where it crosses the band height: [upper part, lower part], sharing the split point
  const split = (pts) => { const i = pts.findIndex((q) => q[1] === Y_S); return [pts.slice(0, i + 1), pts.slice(i)]; };
  const lineSet = new THREE.Group(); lineSet.name = "part_line_set";
  const lineUp = new THREE.Group(); lineUp.name = "part_line_set_up";
  for (const [pts, r] of [[VAP_PTS, LS.vap.r], [LIQ_PTS, LS.liq.r]]) {
    const [up, low] = split(pts);
    lineUp.add(tube(up, r, M.foam, 0.07, 120));
    lineSet.add(tube(low, r, M.foam, 0.07, 120));
  }
  // bare copper where the lines meet the flare nuts and the coil
  lineSet.add(tube([[VALVE.x, VALVE.gasY, -0.17], [VALVE.x, VALVE.gasY, U.z1 + 0.13]], 0.016, M.copper, 0.02, 4));
  lineSet.add(tube([[VALVE.x, VALVE.liqY, -0.2], [VALVE.x, VALVE.liqY, U.z1 + 0.11]], 0.01, M.copper, 0.02, 4));
  // control cable: from the head's terminal, with the lines, out of the cover's end to its gland
  const CAB_PTS = route("cab", -0.05, -0.03,
    [[hx(0.05), hy(0.24), -0.03], [hx(0.04), hy(0.12), -0.05]],
    [[-0.86, runY("cab") + 0.02, -0.18], [VALVE.x, 1.9, -0.2], [VALVE.x, 1.86, U.z1 + 0.04]]);
  {
    const [up, low] = split(CAB_PTS);
    lineUp.add(tube(up, LS.cab.r, M.cable, 0.06, 120));
    lineSet.add(tube(low, LS.cab.r, M.cable, 0.06, 120));
  }
  // the sleeve through the wall, cut in half, with a flange at each face
  {
    const len = Math.hypot(IN - SID0, HOLE.yIn - HOLE.yOut), ang = Math.atan2(HOLE.yIn - HOLE.yOut, IN - SID0);
    const half = (r, l, at) => {
      const g = new THREE.CylinderGeometry(r, r, l, 28, 1, true, Math.PI / 2, Math.PI);
      g.rotateZ(Math.PI / 2); g.rotateZ(ang);
      const m = mesh(g, mat(0xd8d4c8, { rough: 0.6, side: THREE.DoubleSide }), 0);
      m.position.set(at[0], at[1], 0);
      return m;
    };
    lineUp.add(half(HOLE.r, len, [(IN + SID0) / 2, (HOLE.yIn + HOLE.yOut) / 2]));
    lineUp.add(half(HOLE.r + 0.03, 0.012, [IN + 0.006, HOLE.yIn]));
  }
  stage.registerPart("line_set", lineSet, { anchor: [LS.vap.x, 2.45, LS.vap.z + LS.vap.r], accent: "orange" });

  const cover = new THREE.Group(); cover.name = "part_cover";
  const coverUp = new THREE.Group(); coverUp.name = "part_cover_up";
  {
    // a U channel screwed to the siding, an inlet cap over the hole and an elbow out toward the unit
    cover.add(boxMesh(COV.x0 + 0.01, COV.x1, COV.y0 + 0.17, Y_S, COV.z0, COV.z0 + 0.01, M.cover));             // far side
    cover.add(boxMesh(COV.x0 + 0.01, COV.x1, COV.y0 + 0.17, Y_S, COV.z1 - 0.01, COV.z1, M.cover));             // near side
    coverUp.add(boxMesh(COV.x0 + 0.01, COV.x1, Y_S, COV.y1, COV.z0, COV.z0 + 0.01, M.cover));
    coverUp.add(boxMesh(COV.x0 + 0.01, COV.x1, Y_S, COV.y1, COV.z1 - 0.01, COV.z1, M.cover));
    coverUp.add(boxMesh(COV.x0 - 0.01, COV.x1, COV.y1, COV.y1 + 0.32, COV.z0 - 0.01, COV.z1, M.cover));        // inlet cap over the hole
    cover.add(boxMesh(COV.endX, COV.x1, COV.y0, COV.y0 + 0.17, COV.z0, COV.z0 + 0.01, M.cover));              // elbow: far side
    cover.add(boxMesh(COV.endX, COV.x1, COV.y0, COV.y0 + 0.17, COV.z1 - 0.01, COV.z1, M.cover));              // elbow: near side
    cover.add(boxMesh(COV.endX, COV.x0 + 0.01, COV.y0 + 0.16, COV.y0 + 0.17, COV.z0, COV.z1, M.cover));        // elbow: top
    cover.add(boxMesh(COV.endX, COV.x1, COV.y0 - 0.01, COV.y0, COV.z0, COV.z1, M.cover));                      // elbow: bottom
    // end fitting: a collar round the open end
    cover.add(boxMesh(COV.endX - 0.03, COV.endX, COV.y0 + 0.15, COV.y0 + 0.18, COV.z0 - 0.01, COV.z1, M.cover));
    cover.add(boxMesh(COV.endX - 0.03, COV.endX, COV.y0 - 0.02, COV.y0 + 0.01, COV.z0 - 0.01, COV.z1, M.cover));
    cover.add(boxMesh(COV.endX - 0.03, COV.endX, COV.y0 - 0.02, COV.y0 + 0.18, COV.z0 - 0.01, COV.z0 + 0.01, M.cover));
    cover.add(boxMesh(COV.endX - 0.03, COV.endX, COV.y0 - 0.02, COV.y0 + 0.18, COV.z1 - 0.02, COV.z1, M.cover));
  }
  stage.registerPart("cover", cover, { anchor: [COV.endX, COV.y0 + 0.1, COV.z1], accent: "gold" });
  stage.registerPart("cover_up", coverUp, { anchor: [COV.x0, COV.y1 + 0.2, COV.z1], accent: "gold" });

  const lid = new THREE.Group(); lid.name = "part_cover_lid";
  lid.add(boxMesh(COV.x0 - 0.01, COV.x0 + 0.01, COV.y0 + 0.17, Y_S, COV.z0 - 0.01, COV.z1, M.cover));
  stage.registerPart("cover_lid", lid, { anchor: [COV.x0 - 0.01, 3.0, -0.1], accent: "gold" });
  const lidUp = new THREE.Group(); lidUp.name = "part_cover_lid_up";
  lidUp.add(boxMesh(COV.x0 - 0.01, COV.x0 + 0.01, Y_S, COV.y1, COV.z0 - 0.01, COV.z1, M.cover));
  stage.registerPart("cover_lid_up", lidUp, { anchor: [COV.x0 - 0.01, 4.8, -0.1], accent: "gold" });

  /* ---------------------------------------------------------------- condensate hose */
  const DRN_PTS = route("drn", -0.005, -0.057,
    [[hx(0.405), hy(0.165), -0.07], [hx(0.33), hy(0.09), -0.06], [hx(0.2), hy(0.05), -0.055], [hx(0.04), hy(0.06), -0.055]],
    []).slice(0, -2);
  // the hose leaves the cover through the bottom of the elbow and ends over the gravel
  const DRN_ALL = [...DRN_PTS.slice(0, -1), [LS.drn.x, ELBOW_Y - 0.06, LS.drn.z], [LS.drn.x, 0.52, LS.drn.z], [LS.drn.x - 0.12, 0.4, LS.drn.z]];
  const drain = new THREE.Group(); drain.name = "part_drain_hose";
  {
    const [up, low] = split(DRN_ALL);
    lineUp.add(tube(up, LS.drn.r, M.pvc, 0.07, 120));
    drain.add(tube(low, LS.drn.r, M.pvc, 0.07, 120));
  }
  drain.add(collar([LS.drn.x - 0.115, 0.405, LS.drn.z], "x", LS.drn.r + 0.008, 0.03, M.pvc));                 // open end, above the gravel
  drain.add(collar([LS.drn.x, COV.y0 - 0.005, LS.drn.z], "y", LS.drn.r + 0.01, 0.025, M.pvc));                // grommet in the bottom of the elbow
  // inside the head: flare nuts where the lines meet the coil's own pipes, the drain hose on the pan's spigot,
  // and the cable on its terminal block
  const fitting = (a, b, r, len, material) => {
    const dir = new THREE.Vector3(b[0] - a[0], b[1] - a[1], b[2] - a[2]).normalize();
    const m = mesh(new THREE.CylinderGeometry(r, r, len, 16), material, 0);
    m.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir);
    m.position.set(a[0] + (dir.x * len) / 2, a[1] + (dir.y * len) / 2, a[2] + (dir.z * len) / 2);
    return m;
  };
  lineUp.add(fitting(VAP_PTS[0], VAP_PTS[1], LS.vap.r + 0.006, 0.035, M.brass));
  lineUp.add(fitting(LIQ_PTS[0], LIQ_PTS[1], LS.liq.r + 0.006, 0.03, M.brass));
  lineUp.add(fitting(DRN_ALL[0], DRN_ALL[1], LS.drn.r + 0.006, 0.03, M.pvc));
  lineUp.add(boxMesh(hx(0.035), hx(0.075), hy(0.215), hy(0.27), CAB_PTS[0][2] - 0.04, CAB_PTS[0][2] + 0.02, mat(0x50565c, { rough: 0.7 }), 0));
  stage.registerPart("line_set_up", lineUp, { anchor: [LS.vap.x, 4.9, LS.vap.z + LS.vap.r], accent: "orange" });
  stage.registerPart("drain_hose", drain, { anchor: [LS.drn.x - LS.drn.r, 0.7, LS.drn.z + 0.01], accent: "teal" });

  /* ---------------------------------------------------------------- indoor head */
  const HZ0 = HEAD.z0, HL = HEAD.z1 - HEAD.z0;
  const prof = (pts, material, z0 = HZ0, z1 = HEAD.z1, edge = 30, cap = M.headCut) => {
    const m = prism(pts.map(([u, v]) => [hx(u), hy(v)]), z0, z1, cap, material, edge);
    return m;
  };
  const head = new THREE.Group(); head.name = "part_head";
  head.add(prof(rect(0, 0.03, 0.0, 0.6), M.head));                                                           // back and mounting plate
  head.add(prof(rect(0.03, 0.11, 0.565, 0.6), M.head));                                                      // top, rear strip
  head.add(prof(rect(0.03, 0.2, 0.0, 0.025), M.head));
  const ZE = HEAD.z1 - 0.1;  // the last 5 cm of the head hold the pipe and drain connections, clear of the scroll                                                       // underside behind the outlet
  head.add(prof(stripPts([[0.12, 0.325], ...arcPts(0.25, 0.22, 0.125, 140, 250, 14), [0.19, 0.025]], 0.014), M.headIn, HZ0, ZE));   // scroll
  head.add(prof(stripPts([[0.36, 0.14], [0.39, 0.1], [0.445, 0.06]], 0.012), M.headIn, HZ0, ZE));                    // tongue under the front slab
  head.add(prof([[0.43, 0.06], [0.475, 0.08], [0.475, 0.13], [0.445, 0.13], [0.445, 0.07]], M.head));       // lower front lip
  head.add(instances(new THREE.BoxGeometry(0.012, 0.035, HL - 0.02), M.head, Array.from({ length: 9 }, (_, k) => [[hx(0.125 + k * 0.028), hy(0.5825), (HZ0 + HEAD.z1) / 2 - 0.01]]))); // top grille bars
  // far end cap
  head.add(prof([[0, 0], [0.2, 0], [0.2, 0.02], [0.445, 0.06], [0.475, 0.13], [0.48, 0.2], [0.48, 0.47], [0.47, 0.54], [0.43, 0.59], [0.36, 0.605], [0, 0.605]], M.head, HZ0 - 0.02, HZ0));
  stage.registerPart("head", head, { anchor: [hx(0.475), hy(0.42), HZ0 + 0.15], accent: "orange" });   // on the front, at the far end

  const panel = new THREE.Group(); panel.name = "part_head_panel";
  panel.add(prof(stripPts([[0.35, 0.6], [0.42, 0.588], [0.458, 0.545], [0.47, 0.47], [0.47, 0.2], [0.462, 0.145], [0.45, 0.13]], 0.016), M.head));
  stage.registerPart("head_panel", panel, { anchor: [hx(0.478), hy(0.38), -0.25], accent: "orange" });

  const filters = new THREE.Group(); filters.name = "part_filters";
  filters.add(prof(stripPts([[0.115, 0.548], [0.33, 0.548], [0.41, 0.515], [0.437, 0.46], [0.437, 0.2]], 0.008), M.filter, HZ0 + 0.04, HEAD.z1 - 0.01));
  {
    // a mesh pattern: thin ribs across the filter screens
    const ribs = [];
    for (let z = HZ0 + 0.1; z < HEAD.z1 - 0.05; z += 0.12) ribs.push([[hx(0.22), hy(0.552), z]], [[hx(0.441), hy(0.33), z], [0, 0, Math.PI / 2]]);
    filters.add(instances(new THREE.BoxGeometry(0.22, 0.006, 0.01), mat(0x8e98a2, { rough: 0.8, lock: true }), ribs));
  }
  stage.registerPart("filters", filters, { anchor: [hx(0.2), hy(0.553), -0.03], accent: "teal" });

  const icoil = new THREE.Group(); icoil.name = "part_indoor_coil";
  const SLABS = [[[0.075, 0.335], [0.155, 0.515]], [[0.175, 0.512], [0.37, 0.468]], [[0.405, 0.45], [0.405, 0.195]]];
  const ST = 0.046;
  {
    const fins = [], tubes = [];
    for (const [[u0, v0], [u1, v1]] of SLABS) {
      const len = Math.hypot(u1 - u0, v1 - v0), ang = Math.atan2(v1 - v0, u1 - u0);
      const cu = (u0 + u1) / 2, cv = (v0 + v1) / 2;
      for (let z = HZ0 + 0.04; z <= HEAD.z1 - 0.1; z += 0.03) fins.push([[hx(cu), hy(cv), z], [0, 0, ang], [len, 1, 1]]);
      const n = Math.max(2, Math.round(len / 0.07));
      for (let k = 0; k < n; k++) {
        const s = (k + 0.5) / n - 0.5;
        for (const w of [-0.012, 0.012]) tubes.push([[hx(cu + s * len * Math.cos(ang) - w * Math.sin(ang)), hy(cv + s * len * Math.sin(ang) + w * Math.cos(ang)), (HZ0 + HEAD.z1) / 2 - 0.04], [Math.PI / 2, 0, 0]]);
      }
    }
    icoil.add(instances(new THREE.BoxGeometry(1, ST, 0.005), M.fin, fins));
    icoil.add(instances(new THREE.CylinderGeometry(0.008, 0.008, HL - 0.06, 8), M.copper, tubes));
  }
  stage.registerPart("indoor_coil", icoil, { anchor: [hx(0.2), hy(0.505), -0.06], accent: "ember" });

  const xfan = new THREE.Group(); xfan.name = "part_crossflow_fan";
  const FC = { u: 0.25, v: 0.22, r: 0.085 };
  const drum = new THREE.Group();
  {
    const list = [];
    const N = 28;
    for (let i = 0; i < N; i++) { const a = (i / N) * Math.PI * 2; list.push([[Math.cos(a) * 0.07, Math.sin(a) * 0.07, 0], [0, 0, a + 1.1]]); }
    drum.add(instances(new THREE.BoxGeometry(0.03, 0.005, HL - 0.26), M.blade, list));
    const discs = [];
    for (let z = -(HL - 0.26) / 2; z <= (HL - 0.26) / 2 + 1e-6; z += (HL - 0.26) / 9) discs.push([[0, 0, z], [Math.PI / 2, 0, 0]]);
    drum.add(instances(new THREE.CylinderGeometry(FC.r, FC.r, 0.008, 28), M.blade, discs));
  }
  drum.position.set(hx(FC.u), hy(FC.v), (HZ0 + 0.14 + HEAD.z1 - 0.12) / 2);
  xfan.add(drum);
  xfan.add(collar([hx(FC.u), hy(FC.v), HZ0 + 0.07], "z", 0.065, 0.1, mat(0x5d6b73, { rough: 0.5 })));        // motor at the far end
  stage.registerPart("crossflow_fan", xfan, { anchor: [hx(FC.u), hy(FC.v - FC.r), -0.12], accent: "orange" });

  const pan = new THREE.Group(); pan.name = "part_drain_pan";
  pan.add(prof([[0.365, 0.15], [0.448, 0.15], [0.448, 0.19], [0.44, 0.19], [0.44, 0.158], [0.373, 0.158], [0.373, 0.185], [0.365, 0.185]], M.headIn, HZ0 + 0.02, HEAD.z1 - 0.1));
  pan.add(prof([[0.05, 0.29], [0.115, 0.29], [0.115, 0.312], [0.109, 0.312], [0.109, 0.296], [0.056, 0.296], [0.056, 0.312], [0.05, 0.312]], M.headIn, HZ0 + 0.02, HEAD.z1 - 0.1));
  const panWater = prof(rect(0.373, 0.44, 0.158, 0.172), mat(FLOW.drain, { rough: 0.2, lock: true }), HZ0 + 0.03, HEAD.z1 - 0.11, 0, mat(FLOW.drain, { rough: 0.2, lock: true }));
  pan.add(panWater);
  stage.registerPart("drain_pan", pan, { anchor: [hx(0.448), hy(0.17), -0.04], accent: "teal" });

  const vane = new THREE.Group(); vane.name = "part_vane";
  const flap = new THREE.Group();
  flap.add(mesh(new THREE.BoxGeometry(0.2, 0.012, HL - 0.2).translate(0.1, 0, 0), M.head, 30));
  flap.position.set(hx(0.215), hy(0.02), (HZ0 + HEAD.z1) / 2 - 0.05);
  vane.add(flap);
  stage.registerPart("vane", vane, { anchor: [hx(0.3), hy(-0.02), -0.06], accent: "orange" });

  /* ---------------------------------------------------------------- problems: frost on the outdoor coil, meltwater */
  const frost = new THREE.Group(); frost.name = "part_frost";
  {
    const fm = mat(COLOUR.frost, { rough: 0.3, lock: true });
    frost.add(boxMesh(U.x1 - 0.02 - CT - 0.02, U.x1 - 0.02 - CT, CY0, CY1, U.z0 + 0.04, PART_Z - 0.02, fm, 0));       // inner face of the back coil
    frost.add(boxMesh(U.x0 + 0.05, U.x1 - 0.12, CY0, CY1, U.z0 + 0.02 + CT, U.z0 + 0.04 + CT, fm, 0));             // inner face of the end coil
    // a ridge of ice built up on the ground under the unit, from meltwater that refroze
    frost.add(prism([[U.x0 + 0.02, 0.2], [U.x0 + 0.16, 0.29], [U.x1 - 0.16, 0.3], [U.x1 - 0.02, 0.2]], -1.95, -0.4, mat(0xd6e8f5, { rough: 0.6, lock: true }), mat(0xe2eef8, { rough: 0.6, lock: true }), 20));
  }
  const melt = onTop(flowRibbon({ curves: [-0.7, -1.2, -1.7].map((z) => [[U.x0 + 0.33, U.y0 - 0.005, z], [U.x0 + 0.33, 0.65, z], [U.x0 + 0.33, 0.31, z]]), radius: 0.014, color: FLOW.drain, speed: 0.35, particleCount: 8, opacity: 0.95 }), 11);
  // drain holes in the base pan, where the meltwater leaves
  frost.add(instances(new THREE.CylinderGeometry(0.022, 0.022, 0.012, 14), mat(0x3e464d, { rough: 0.8, lock: true }), [-0.7, -1.2, -1.7].map((z) => [[U.x0 + 0.33, U.y0 - 0.002, z]])));
  frost.add(melt.group);
  stage.registerPart("frost", frost, { anchor: [U.x1 - 0.1 - CT, 1.45, PART_Z - 0.05], accent: "cobalt" });

  /* ---------------------------------------------------------------- flows: refrigerant */
  const REF_R = 0.016;
  const rib = (pts, color, stops, o = {}) => { const r = flowRibbon({ curves: [samples(elbowPath(pts, o.rad ?? 0.06), o.n ?? 60)], radius: o.r ?? REF_R, color, colorStops: stops, speed: o.speed ?? 0.3, particleCount: o.count ?? 8, opacity: 0.95 }); return o.top === false ? r : onTop(r); };
  const rev = (pts) => [...pts].reverse();
  // outdoor coil path: in passes along the inside faces of the back coil and the far end coil, from the header to the
  // distributor. It is drawn with depth, so the fan and the cabinet hide it where they stand in front of the coil.
  const OC = [];
  {
    const xb = U.x1 - 0.04 - CT, zb = U.z0 + 0.04 + CT;
    const ys = [2.1, 1.85, 1.6, 1.35, 1.12];
    OC.push([U.x1 - 0.06, ys[0], PART_Z + 0.04]);
    ys.forEach((y, i) => {
      if (i % 2 === 0) OC.push([xb, y, PART_Z - 0.04], [xb, y, zb], [U.x0 + 0.08, y, zb]);
      else OC.push([U.x0 + 0.08, y, zb], [xb, y, zb], [xb, y, PART_Z - 0.04]);
    });
    OC.push([U.x1 - 0.06, CY0 + 0.12, PART_Z + 0.04]);
  }
  // heating
  const H_out = new THREE.Group(), C_out = new THREE.Group();
  const hDis = rib([...DISCH, ...RV_GAS.slice(1)], FLOW.refHotGas, undefined, { n: 60 });
  const hSuc = rib([...rev(RV_COIL), ...RV_ACC.slice(1), ...ACC_COMP.slice(1)], FLOW.refCoolGas, undefined, { n: 60 });
  const hLiq = rib([...LIQ_EEV, ...EEV_COIL.slice(1)], FLOW.refCoolGas, { start: FLOW.refLiquid, mid: FLOW.refLiquid, end: FLOW.refCoolGas, midAt: 0.45 }, { n: 50 });
  const hCoil = rib(rev(OC), FLOW.refCoolGas, undefined, { n: 200, speed: 0.12, count: 26, rad: 0.05, top: false });
  H_out.add(hDis.group, hSuc.group, hLiq.group, hCoil.group);
  // cooling
  const cDis = rib([...DISCH, ...RV_COIL.slice(1)], FLOW.refHotGas, undefined, { n: 60 });
  const cSuc = rib([...rev(RV_GAS), ...RV_ACC.slice(1), ...ACC_COMP.slice(1)], FLOW.refCoolGas, undefined, { n: 60 });
  const cLiq = rib([...rev(EEV_COIL), ...rev(LIQ_EEV).slice(1)], FLOW.refCoolGas, { start: FLOW.refLiquid, mid: FLOW.refLiquid, end: FLOW.refCoolGas, midAt: 0.5 }, { n: 50 });
  const cCoil = rib(OC, FLOW.refLiquid, { start: FLOW.refHotGas, mid: FLOW.refHotGas, end: FLOW.refLiquid, midAt: 0.45 }, { n: 200, speed: 0.12, count: 26, rad: 0.05, top: false });
  C_out.add(cDis.group, cSuc.group, cLiq.group, cCoil.group);
  const refOut = new THREE.Group(); refOut.add(H_out, C_out);
  stage.registerPart("ref_outdoor", refOut, { anchor: [U.x0 + 0.08, 1.6, U.z0 + 0.06], accent: "cobalt" });

  // the line set: heating sends hot gas up the vapour line and brings liquid down the small line
  const VAP_RUN = VAP_PTS.slice(3), LIQ_RUN = LIQ_PTS.slice(3);
  const H_line = new THREE.Group(), C_line = new THREE.Group();
  const hVap = rib(rev(VAP_RUN), FLOW.refHotGas, undefined, { n: 160, speed: 0.16, count: 16, r: REF_R * 1.2 });
  const hLq = rib(LIQ_RUN, FLOW.refLiquid, undefined, { n: 160, speed: 0.16, count: 16 });
  H_line.add(hVap.group, hLq.group);
  const cVap = rib(VAP_RUN, FLOW.refCoolGas, undefined, { n: 160, speed: 0.16, count: 16, r: REF_R * 1.2 });
  const cLq = rib(rev(LIQ_RUN), FLOW.refCoolGas, undefined, { n: 160, speed: 0.16, count: 16 });
  C_line.add(cVap.group, cLq.group);
  const refLine = new THREE.Group(); refLine.add(H_line, C_line);
  stage.registerPart("ref_line", refLine, { anchor: [LS.liq.x, 4.4, LS.liq.z], accent: "orange" });

  // the indoor coil: in through the rear slab, over the top, down the front slab, back along the coil's end
  const IC = [[hx(0.125), hy(0.43), -0.05], [hx(0.115), hy(0.42), -0.055], [hx(0.155), hy(0.5), -0.055], [hx(0.37), hy(0.47), -0.055], [hx(0.405), hy(0.44), -0.055], [hx(0.405), hy(0.2), -0.055], [hx(0.3), hy(0.12), -0.055], [hx(0.16), hy(0.2), -0.06], [hx(0.09), hy(0.3), -0.06]];
  const H_in = new THREE.Group(), C_in = new THREE.Group();
  const hIc = rib([...rev(VAP_PTS.slice(0, 3)), ...IC.slice(1), ...LIQ_PTS.slice(0, 3)], FLOW.refLiquid, { start: FLOW.refHotGas, mid: FLOW.refHotGas, end: FLOW.refLiquid, midAt: 0.5 }, { n: 80, speed: 0.1, count: 12, rad: 0.03 });
  H_in.add(hIc.group);
  const cIc = rib([...rev(LIQ_PTS.slice(0, 3)), ...rev(IC).slice(1), ...VAP_PTS.slice(0, 3)], FLOW.refCoolGas, undefined, { n: 80, speed: 0.1, count: 12, rad: 0.03 });
  C_in.add(cIc.group);
  const refIn = new THREE.Group(); refIn.add(H_in, C_in);
  stage.registerPart("ref_indoor", refIn, { anchor: [hx(0.3), hy(0.48), -0.05], accent: "ember" });

  /* ---------------------------------------------------------------- flows: room air, outdoor air, condensate */
  const AIR_Z = [-0.05, -0.5, -1.0, -1.45];
  const roomPath = (z, heating) => [[hx(0.75), hy(0.8), z], [hx(0.4), hy(0.74), z], [hx(0.24), hy(0.66), z], [hx(0.24), hy(0.5), z], [hx(0.25), hy(0.32), z], [hx(0.22), hy(0.2), z], [hx(0.26), hy(0.08), z], [hx(0.34), hy(-0.02), z],
    ...(heating ? [[hx(0.46), hy(-0.2), z], [hx(0.56), hy(-0.55), z], [hx(0.62), hy(-1.0), z]] : [[hx(0.5), hy(-0.07), z], [hx(0.85), hy(-0.12), z], [hx(1.35), hy(-0.12), z]])];
  const smooth = (pts, n) => samples(new THREE.CatmullRomCurve3(pts.map((p) => new THREE.Vector3(...p)), false, "catmullrom", 0.3), n);
  const roomHeat = flowRibbon({ curves: AIR_Z.map((z) => smooth(roomPath(z, true), 70)), radius: 0.03, color: FLOW.supplyAir, colorStops: { start: ROOM_COOL, mid: ROOM_COOL, end: FLOW.supplyAir, midAt: 0.42 }, speed: 0.22, particleCount: 18, opacity: 0.75 });
  const roomCool = flowRibbon({ curves: AIR_Z.map((z) => smooth(roomPath(z, false), 70)), radius: 0.03, color: ROOM_COOL, colorStops: { start: ROOM_WARM, mid: ROOM_WARM, end: ROOM_COOL, midAt: 0.42 }, speed: 0.22, particleCount: 18, opacity: 0.75 });
  const roomAir = new THREE.Group(); roomAir.add(roomHeat.group, roomCool.group);
  stage.registerPart("room_air", roomAir, { anchor: [hx(0.75), hy(0.8), -0.05], accent: "orange" });

  // outdoor air: from behind the unit and beside its far end, through the coil, the fan and out of the grille
  const outPath = (y, z, side) => side
    ? [[U.x0 + 0.25, y, U.z0 - 0.35], [U.x0 + 0.3, y, U.z0 + 0.05], [U.x0 + 0.3, FAN.y + (y - FAN.y) * 0.5, FAN.z - 0.2], [FAN.x + 0.05, FAN.y + (y - FAN.y) * 0.3, FAN.z - 0.1], [U.x0 - 0.3, FAN.y + (y - FAN.y) * 0.4, FAN.z - 0.15], [-2.6, FAN.y + (y - FAN.y) * 0.6, FAN.z - 0.2]]
    : [[-0.5, y, z], [U.x1 - 0.04, y, z], [U.x1 - 0.2, FAN.y + (y - FAN.y) * 0.5, (z + FAN.z) / 2], [FAN.x + 0.05, FAN.y + (y - FAN.y) * 0.3, FAN.z + (z - FAN.z) * 0.3], [U.x0 - 0.3, FAN.y + (y - FAN.y) * 0.4, FAN.z + (z - FAN.z) * 0.5], [-2.6, FAN.y + (y - FAN.y) * 0.6, FAN.z + (z - FAN.z) * 0.7]];
  const outCurves = [outPath(1.95, -1.1, false), outPath(1.4, -1.25, false), outPath(1.75, -1.75, false), outPath(1.5, 0, true)].map((p) => smooth(p, 60));
  const outdoorAir = flowRibbon({ curves: outCurves, radius: 0.04, color: FLOW.freshAir, speed: 0.22, particleCount: 18, opacity: 0.7 });
  const outdoorFlow = new THREE.Group(); outdoorFlow.add(outdoorAir.group);
  stage.registerPart("outdoor_air", outdoorFlow, { anchor: [-2.3, FAN.y + 0.15, FAN.z + 0.1], accent: "cobalt" });

  // condensate in cooling: off the front slab into the pan, along the hose, through the wall, out over the gravel
  const dripCurves = [-0.3, -0.8, -1.3].map((z) => [[hx(0.405), hy(0.3), z], [hx(0.405), hy(0.2), z], [hx(0.405), hy(0.165), z]]);
  const drip = onTop(flowRibbon({ curves: dripCurves, radius: 0.012, color: FLOW.drain, speed: 0.3, particleCount: 6, opacity: 0.95 }), 11);
  const drainFlow = onTop(flowRibbon({ curves: [samples(elbowPath(DRN_ALL, 0.07), 220)], radius: 0.012, color: FLOW.drain, speed: 0.12, particleCount: 18, opacity: 0.95 }), 11);
  const condFlow = new THREE.Group(); condFlow.add(drip.group, drainFlow.group);
  stage.registerPart("condensate_flow", condFlow, { anchor: [LS.drn.x - 0.12, 0.42, LS.drn.z], accent: "teal" });

  /* ---------------------------------------------------------------- animation from the model */
  const num = (v, f) => (Number.isFinite(Number(v)) ? Number(v) : f);
  let theme = ctx.theme === "dark" ? "dark" : "light";
  let fanOn = 1;                      // eased 0..1, so the fans slow and start rather than jump
  const handle = sceneHandle(stage, (d, sim, t) => {
    const heating = sim.heating !== false;
    const running = sim.running !== false;
    const speed = Math.max(0, Math.min(1, num(sim.speedNorm, 0.79)));
    const onShare = Math.max(0, Math.min(1, num(sim.onShare, 1)));
    // cycling: on for its share of an 8 second cycle, then stopped
    const PERIOD = 8;
    const on = running && (!sim.cycling || ((t % PERIOD) / PERIOD) < onShare);
    fanOn += ((on ? 1 : 0) - fanOn) * Math.min(1, d * 2.5);

    blades.rotation.x -= d * (14 * (0.35 + 0.65 * speed)) * fanOn;
    drum.rotation.z += d * (20 * (0.35 + 0.65 * speed)) * fanOn;
    flap.rotation.z = heating ? -0.95 : -0.2;

    H_out.visible = H_line.visible = H_in.visible = heating;
    C_out.visible = C_line.visible = C_in.visible = !heating;
    roomHeat.group.visible = heating;
    roomCool.group.visible = !heating;
    snow.visible = heating;
    frost.userData.hiddenBySim = !heating || sim.frost !== true;
    panWater.visible = !heating && running;

    const lit = on ? Math.max(1, Math.ceil(speed * 5 - 1e-6)) : 0;
    lamps.forEach((l, k) => { l.visible = k < lit; });

    const ref = { speedScale: (0.4 + 0.9 * speed) * fanOn + 0.02, opacityScale: 0.15 + 0.85 * fanOn };
    [hDis, hSuc, hLiq, hCoil, cDis, cSuc, cLiq, cCoil, hVap, hLq, cVap, cLq, hIc, cIc].forEach((r) => r.update(d, ref));
    const air = { speedScale: (0.4 + 0.9 * speed) * fanOn + 0.02, opacityScale: 0.1 + 0.9 * fanOn };
    [roomHeat, roomCool].forEach((r) => r.update(d, air));
    outdoorAir.update(d, { ...air, colorHex: theme === "dark" ? FLOW.freshAir : MINT_LIGHT });
    const wet = !heating && running ? Math.min(1, 0.35 + num(sim.condensateLph, 0.5)) : 0;
    [drip, drainFlow].forEach((r) => r.update(d, { speedScale: 0.6 + 0.6 * wet, opacityScale: wet }));
    melt.update(d, { speedScale: 1, opacityScale: heating && sim.frost === true ? 1 : 0 });
  });
  const setTheme = handle.setTheme;
  handle.setTheme = (th) => { theme = th === "dark" ? "dark" : "light"; setTheme(th); };
  return handle;
}

globalThis.STUDIO_SCENE = { mount };
