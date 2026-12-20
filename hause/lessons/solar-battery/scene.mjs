import * as THREE from "three";
import { addArchitecturalEdges, createStudioStage, finArray, flowRibbon } from "lesson-engine";
import { glow, sceneHandle } from "../_shared/scene-kit.mjs";

/**
 * Rooftop solar panels and a home battery, drawn as a section through the side yard, the outside wall, the
 * garage and its roof. Everything in front of the cut plane is removed. The soil, the foundation, the garage
 * floor, the wall, the ceiling joists, the rafters, the roof sheathing and the shingles show as cut faces,
 * shaded the way an architect shades a section: soil with diagonal hatching, concrete with stipple, lumber
 * with a cross, wall insulation with loops. The two front solar modules are cut through as well, so the layers
 * of a module and the inside of its junction box show.
 *
 * VERIFIED_ARCHITECTURE (one common layout; makers and installers differ, see the Evidence limits):
 *   - Roof: rafters, plywood sheathing and asphalt shingles. Each roof attachment is a flashing plate slid
 *     under the shingles with a foot on top, held by a lag screw driven down into a rafter (drawn cut through
 *     at the front rafter). Two aluminium rails cross the rafters under each row of modules.
 *   - Modules: dark cells under glass, a white backsheet below, an aluminium frame round the edge. A junction
 *     box on the back holds the bypass diodes; its two leads plug into a rapid shutdown device clipped to the
 *     rail under the module. The devices are joined in a string by outdoor cable that runs under the modules to
 *     a junction box on the roof beside the array.
 *   - DC conduit: out of the back of the roof junction box, along the roof to a flashing boot near the back
 *     wall, then straight down through the attic (in front of the gable wall), through the garage ceiling and
 *     into the DC fitting on top of the inverter on the back wall.
 *   - Ceiling: drywall nailed under ceiling joists that run the same way as the rafters, one joist beside each
 *     rafter. Only the front joist is cut by the section; the ones behind it are drawn whole. The gable wall
 *     at the back of the attic rises from the ceiling to the underside of the roof sheathing, so the high side
 *     of the roof rests on it.
 *   - Back wall of the garage, left to right: the backup switch (often called a gateway; drawn with its cover
 *     off so the switch shows), the main electrical panel (door off, breakers showing), the battery cabinet on
 *     the floor, and the inverter. The battery is joined to the inverter (DC); the inverter's AC output goes to
 *     a breaker in the main panel; the panel feeds the house circuits (drawn: one conduit out of the bottom of
 *     the panel along the wall to a garage outlet). A steel post stands in front of the battery cabinet to
 *     guard it from cars.
 *   - Grid: the utility's underground conduit comes in from the street (the left edge of the drawing), rises
 *     beside the wall to the two-way meter on the outside wall, goes into the wall behind the meter, runs back
 *     inside the wall to the back corner, comes out of the drywall there and runs straight into the side of the
 *     backup switch, then on to the main panel. The soil in front of the buried conduit is cut back in a narrow slot so the
 *     conduit shows (a stepped section).
 *   - Flows, in local colours chosen for this lesson so they read on both grounds: solar DC orange, AC from
 *     the inverter to the house magenta, battery charge and discharge green (moving into the battery while it
 *     charges, out of it while it discharges), grid blue (in from the street when the house takes power, out
 *     when it sends power). Sunlight is drawn as soft yellow streaks onto the modules. Each electrical flow is
 *     drawn over the conductor it runs in, so it shows through the conduit wall. The DC run
 *     and the grid run inside the garage are hidden where the roof, the ceiling or the wall hides their conduit;
 *     the DC run keeps a faint trace there so it reads as one run.
 *   - Canonical numbers used by the model: 8.0 kW array, 7.0 kW of AC in full sun, a 10 kWh battery that
 *     takes in or gives the house up to 5 kW. Battery power to the house goes through the inverter too, so the
 *     cells drain the house's share divided by 0.96.
 *
 * Coordinates: 1 unit is about 0.6 m across the drawing, but the wall is squeezed in height, the equipment
 * and the small roof parts (junction box, rapid shutdown device, attachments) are drawn larger than life, and
 * only four of the twenty modules are drawn. Y is up and the garage floor is at Y 0. X runs from the yard
 * (-X) through the outside wall (X -2.06..-1.66) into the garage (+X). The roof slopes up from the eave over
 * the wall toward +X at 18.4 degrees (a 4 in 12 pitch). The cut plane is Z 0, the section runs back to the
 * garage's back wall at Z -2.4, and the camera looks from +Z, above and a little from the left.
 */

/* ------------------------------------------------------------------ layout */
const D = 2.4;                                   // section depth: the back wall's inside face is at Z -D
const X_L = -3.7, X_R = 3.5;                     // left (street side) and right edges of the drawn section
const GRADE = -0.15, SOIL_BOT = -1.0;
const SLAB = { y0: -0.25, y1: 0 };
const WALL = { siding: -2.06, sheath: -2.02, stud: -1.98, dry: -1.70, inside: -1.66, y0: 0.2, plate: 3.25, top: 3.4 };
const FOUND = { x0: -2.02, x1: -1.66, y0: -0.7, y1: 0.2 };
const FOOT = { x0: -2.22, x1: -1.46, y0: -0.86, y1: -0.7 };
const CEIL = { dry: 3.36, top: 3.4, joist: 3.64 };
const TH = Math.atan(4 / 12), CS = Math.cos(TH), SN = Math.sin(TH);
const N = { shingle: -0.05, sheath: -0.11, rafter: -0.41 };
// the roof's local frame: s along the slope, n square to it, n 0 on the shingles. Y0 is set so the underside of
// each rafter sits on the outer corner of the wall's top plates (X -1.98, Y 3.4).
const X0 = -2.3;
const S_SEAT = (-1.98 - X0 + N.rafter * SN) / CS;
const Y0 = 3.4 - S_SEAT * SN - N.rafter * CS;
// where the underside of the rafters meets a given height
const rafterX = (y) => -1.98 + (y - 3.4) / Math.tan(TH);
const TAIL_X = -2.6;                             // rafter tails, plumb cut, with the fascia board on them
const RAFTER_Z = [-0.035, -0.845, -1.655, -2.365];
const RAFTER_W = 0.07;
const JOIST_Z = RAFTER_Z;                       // one ceiling joist beside each rafter

// modules: s along the slope, z across; the front column is cut by the section plane
const MOD = { lower: [0.55, 2.55], upper: [2.63, 4.63], zFront: [-0.6, 0], zBack: [-1.86, -0.66], n0: 0.2, n1: 0.3 };
const RAILS = [0.95, 2.15, 3.03, 4.23];
const RAIL_Z = [-2.0, -0.015];
const JBOX = { lower: 1.56, upper: 3.64, hs: 0.21, n0: 0.09, z0: -0.36 };   // junction boxes, cut open at Z 0
const RSD = { lower: [1.78, 2.1], upper: [3.86, 4.18], n0: 0.075, n1: 0.17, z0: -0.82, z1: -0.46 };
const WIRE = { n: 0.05, z: -0.64 };
const RBOX = { s0: 4.95, s1: 5.35, n1: 0.16, z0: -0.82, z1: -0.42 };       // roof junction box
const COND = { s: 5.15, n: 0.09, z: -2.2 };    // the DC conduit: along the roof at s, back to z, then down

// equipment on the back wall
const BACK = -D;                                 // inside face of the back wall
// The equipment sits low enough that the ceiling, seen from above, does not hide its top.
const GW = { x0: -1.08, x1: -0.43, y0: 0.6, y1: 1.5, d: 0.28 };
const PNL = { x0: -0.3, x1: 0.35, y0: 0.7, y1: 2.0, d: 0.2 };
const BAT = { x0: 0.6, x1: 1.75, y0: 0.06, y1: 1.62, d: 0.46 };
const INV = { x0: 2.08, x1: 3.02, y0: 1.05, y1: 2.05, d: 0.3 };
const MET = { z: -0.48, y: 1.15 };               // meter on the outside wall
const TRENCH = { x: -2.24, y: -0.5, r: 0.055, z: -0.48, slot: 0.6 };

const COLOUR = {
  soil: 0xa48f77, grass: 0x8aa570, concrete: 0xd5d2c9, wood: 0xdcc296, woodCut: 0xcdb084, insul: 0xeedfb4,
  siding: 0xe6e3da, drywall: 0xeceae3, shingle: 0x9a9da3, shingleCut: 0x8f9297,
  frame: 0xb9c0c8, rail: 0xc3c9d0, backsheet: 0xf4f5f2, glass: 0xdcecf8, flashing: 0xa9b0b8, steel: 0x7d848c,
  cable: 0x6b7078, connector: 0x5f646b, rsd: 0x8f979f, jbox: 0x80878f,
  conduit: 0xb3b8bf, fitting: 0x9aa1a9,
  inverter: 0xe4e7ea, invFront: 0xf1f3f4, battery: 0xd9dee3, batFront: 0xeef1f3, gateway: 0xd3d8dd, panel: 0xc8cdd2,
  breaker: 0x41464d, copper: 0xc8794a, meterBase: 0xbcc2c8, meterFace: 0xf6f6f2, diode: 0x2d3036, band: 0xd8dde2,
  snow: 0xf7fafc, pcb: 0x6fa48a,
};
// Local flow colours, one pair per flow: the first for the dark ground, the second for the light ground.
const FLOWC = {
  dc: [0xffa033, 0xe07800],      // solar DC
  ac: [0xf472b6, 0xd02a7c],      // AC from the inverter to the house
  batt: [0x34d399, 0x059669],    // battery charge and discharge
  grid: [0x60a5fa, 0x2563eb],    // grid import and export
  sun: [0xffe27a, 0xe0a800],     // sunlight
};

const CAMERA_PRESETS = {
  hero: { position: [-2.4, 6.0, 12], target: [0.0, 1.12, -1.2], zoom: 0.62 },
  cells: { position: [-2.9, 10.6, 8.0], target: [0.6, 3.6, -1.0], zoom: 1.0 },
  dc: { position: [-3.4, 7.1, 11], target: [0.0, 0.85, -1.2], zoom: 0.55 },
  equipment: { position: [-0.6, 4.6, 12], target: [0.1, 1.12, -1.2], zoom: 0.62 },
  backup: { position: [-3.0, 5.0, 12], target: [0.0, 1.12, -1.2], zoom: 0.62 },
  outage: { position: [-3.0, 5.6, 12], target: [0.0, 1.12, -1.2], zoom: 0.62 },
  problems: { position: [-3.4, 6.6, 11], target: [0.0, 0.85, -1.2], zoom: 0.55 },
  tryit: { position: [-2.4, 5.6, 12], target: [0.0, 1.12, -1.2], zoom: 0.62 },
};

/* ------------------------------------------------------------------ roof frame */
const L2W = (s, n) => [X0 + s * CS - n * SN, Y0 + s * SN + n * CS];
const sAt = (x, n) => (x - X0 + n * SN) / CS;
const rafterBottomY = (x) => L2W(sAt(x, N.rafter), N.rafter)[1];
// a group that carries the roof's local frame: x along the slope, y square to it, z unchanged
function roofGroup(name) {
  const g = new THREE.Group(); g.name = name;
  g.position.set(X0, Y0, 0); g.rotation.z = TH;
  return g;
}
// a band of the roof between n1 and n2, cut plumb at xa and xb, as a world-space polygon
function roofBand(n1, n2, xa, xb) {
  return [L2W(sAt(xa, n1), n1), L2W(sAt(xb, n1), n1), L2W(sAt(xb, n2), n2), L2W(sAt(xa, n2), n2)];
}

/* ------------------------------------------------------------------ materials */
function mat(hex, { rough = 0.7, metal = 0.05, lock = false, side, map, keepDark = false } = {}) {
  const m = new THREE.MeshStandardMaterial({ color: hex, roughness: rough, metalness: metal, polygonOffset: true, polygonOffsetFactor: 1, polygonOffsetUnits: 1 });
  if (side) m.side = side;
  if (map) m.map = map;
  if (lock) m.userData.lockColor = true;
  if (keepDark) m.userData.keepDark = true;
  return m;
}
function canvasTex(w, h, draw, repeat) {
  if (typeof document === "undefined") return null;
  const c = document.createElement("canvas");
  c.width = w; c.height = h;
  const g = c.getContext("2d");
  draw(g, w, h);
  const t = new THREE.CanvasTexture(c);
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 4;
  if (repeat) t.repeat.set(repeat[0], repeat[1]);
  return t;
}
// Section hatching, drawn once on a small canvas and tiled in world units over every cut face.
function hatch(size, tile, draw) {
  return canvasTex(size, size, (g, s) => { g.fillStyle = "#ffffff"; g.fillRect(0, 0, s, s); draw(g, s); }, [1 / tile, 1 / tile]);
}
function makeTextures() {
  let seed = 7;
  const rnd = () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; };
  return {
    soil: hatch(128, 0.45, (g, s) => {
      g.strokeStyle = "#857b70"; g.lineWidth = 3;
      for (let k = -s; k <= s; k += s / 4) { g.beginPath(); g.moveTo(k, s); g.lineTo(k + s, 0); g.stroke(); }
    }),
    concrete: hatch(128, 0.5, (g) => {
      g.fillStyle = "#9c9890";
      for (let i = 0; i < 70; i++) { g.beginPath(); g.arc(rnd() * 128, rnd() * 128, 1.1 + rnd() * 1.3, 0, Math.PI * 2); g.fill(); }
      g.strokeStyle = "#a39f97"; g.lineWidth = 1.6;
      for (let i = 0; i < 9; i++) {
        const x = rnd() * 118 + 5, y = rnd() * 118 + 5, r = 4 + rnd() * 3;
        g.beginPath(); g.moveTo(x, y - r); g.lineTo(x + r, y + r * 0.7); g.lineTo(x - r, y + r * 0.7); g.closePath(); g.stroke();
      }
    }),
    wood: hatch(64, 0.3, (g, s) => {
      g.strokeStyle = "#9b7f55"; g.lineWidth = 2.5;
      g.beginPath(); g.moveTo(0, 0); g.lineTo(s, s); g.moveTo(s, 0); g.lineTo(0, s); g.stroke();
    }),
    insul: hatch(128, 0.28, (g, s) => {
      g.strokeStyle = "#b9a66f"; g.lineWidth = 3;
      for (let row = 0; row < 4; row++) {
        const y = row * 32 + 16;
        g.beginPath();
        for (let x = 0; x <= s; x += 2) g.lineTo(x, y + Math.sin((x / s) * Math.PI * 4) * 11);
        g.stroke();
      }
    }),
    // module cells: 10 along the slope by 6 across, dark blue with fine silver lines, two bus bars each
    cells: canvasTex(400, 240, (g, w, h) => {
      g.fillStyle = "#cfd6de"; g.fillRect(0, 0, w, h);
      const cw = w / 10, ch = h / 6;
      for (let i = 0; i < 10; i++) for (let j = 0; j < 6; j++) {
        const x = i * cw + 1.5, y = j * ch + 1.5, a = cw - 3, b = ch - 3;
        g.fillStyle = "#1f3f7a"; g.fillRect(x, y, a, b);
        g.fillStyle = "#2c5296"; g.fillRect(x + 2, y + 2, a - 4, b - 4);
        g.fillStyle = "#c3ccd8"; g.fillRect(x, y + b * 0.3, a, 1.2); g.fillRect(x, y + b * 0.7, a, 1.2);
      }
    }),
    siding: canvasTex(64, 128, (g, w, h) => {
      g.fillStyle = "#ffffff"; g.fillRect(0, 0, w, h);
      g.fillStyle = "#c9c5ba";
      for (let y = 0; y < h; y += 16) g.fillRect(0, y, w, 2);
    }),
  };
}

/* ------------------------------------------------------------------ geometry helpers */
function mesh(geo, material, edge = 30) {
  const m = new THREE.Mesh(geo, material);
  m.castShadow = true; m.receiveShadow = true;
  if (edge) addArchitecturalEdges(m, edge);
  return m;
}
const box = (x0, x1, y0, y1, z0, z1, material, edge = 30) => {
  const m = mesh(new THREE.BoxGeometry(Math.abs(x1 - x0), Math.abs(y1 - y0), Math.abs(z1 - z0)), material, edge);
  m.position.set((x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2);
  return m;
};
// a polygon in the XY plane extruded from z0 to z1; its end caps take capMat (the hatched cut face)
function prism(pts, z0, z1, capMat, sideMat, edge = 30) {
  const s = new THREE.Shape(pts.map(([x, y]) => new THREE.Vector2(x, y)));
  const g = new THREE.ExtrudeGeometry(s, { depth: z1 - z0, bevelEnabled: false });
  g.translate(0, 0, z0);
  return mesh(g, [capMat, sideMat], edge);
}
const rect = (x0, x1, y0, y1) => [[x0, y0], [x1, y0], [x1, y1], [x0, y1]];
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
const samples = (pts, rad, n = 60) => elbowPath(pts, rad).getSpacedPoints(n).map((v) => [v.x, v.y, v.z]);
const tube = (pts, r, material, rad = 0.12, seg = 64) => mesh(new THREE.TubeGeometry(elbowPath(pts, rad), seg, r, 12, false), material, 0);
// a short collar or fitting on a pipe, along an axis or a direction vector
function collar(at, axis, rOut, len, material) {
  const g = new THREE.CylinderGeometry(rOut, rOut, len, 24);
  const m = mesh(g, material, 40);
  if (axis === "x") m.rotation.z = Math.PI / 2;
  else if (axis === "z") m.rotation.x = Math.PI / 2;
  else if (Array.isArray(axis)) m.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), new THREE.Vector3(...axis).normalize());
  m.position.set(at[0], at[1], at[2]);
  return m;
}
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
// a flow drawn over the conductor it runs in, so it shows through the conduit wall
function onTop(ribbon, order = 12) {
  ribbon.group.traverse((o) => {
    if (!o.isMesh) return;
    o.renderOrder = order;
    for (const m of Array.isArray(o.material) ? o.material : [o.material]) m.depthTest = false;
  });
  return ribbon;
}
// A conduit whose flow shows through its wall: it does not write depth and is drawn after the other solid
// parts, so a depth-tested flow inside it shows, while walls, roof and ceiling still hide both.
function seeThrough(m) {
  m.material = m.material.clone();
  m.material.depthWrite = false;
  m.renderOrder = 1;
  return m;
}
// world point of a roof-local point
const roofPt = (s, n, z) => { const [x, y] = L2W(s, n); return [x, y, z]; };

export function mount(canvas, ctx = {}) {
  let theme = ctx.theme === "dark" ? "dark" : "light";
  const stage = createStudioStage(canvas, {
    theme,
    frustumSize: 7.0,
    cameraPresets: CAMERA_PRESETS,
    initialCamera: "hero",
    pixelRatioCap: 2,
  });
  const T = makeTextures();
  const M = {
    soilCut: mat(COLOUR.soil, { rough: 0.95, lock: true, map: T.soil }),
    soil: mat(COLOUR.soil, { rough: 0.95, lock: true }),
    grass: mat(COLOUR.grass, { rough: 0.95, lock: true }),
    concCut: mat(COLOUR.concrete, { rough: 0.9, lock: true, map: T.concrete }),
    conc: mat(COLOUR.concrete, { rough: 0.9, lock: true }),
    woodCut: mat(COLOUR.woodCut, { rough: 0.85, lock: true, map: T.wood }),
    wood: mat(COLOUR.wood, { rough: 0.85, lock: true }),
    plyCut: mat(COLOUR.woodCut, { rough: 0.85, lock: true }),
    insulCut: mat(COLOUR.insul, { rough: 0.95, lock: true, map: T.insul }),
    dry: mat(COLOUR.drywall, { rough: 0.9, lock: true }),
    siding: mat(COLOUR.siding, { rough: 0.8, lock: true, map: T.siding }),
    sidingCut: mat(COLOUR.siding, { rough: 0.8, lock: true }),
    shingle: mat(COLOUR.shingle, { rough: 0.95, lock: true }),
    shingleCut: mat(COLOUR.shingleCut, { rough: 0.95, lock: true }),
    frame: mat(COLOUR.frame, { rough: 0.35, metal: 0.45 }),
    rail: mat(COLOUR.rail, { rough: 0.4, metal: 0.4 }),
    backsheet: mat(COLOUR.backsheet, { rough: 0.7, lock: true }),
    cells: mat(0xffffff, { rough: 0.3, metal: 0.15, lock: true, map: T.cells }),
    flashing: mat(COLOUR.flashing, { rough: 0.45, metal: 0.4 }),
    steel: mat(COLOUR.steel, { rough: 0.4, metal: 0.5 }),
    cable: mat(COLOUR.cable, { rough: 0.7 }),
    connector: mat(COLOUR.connector, { rough: 0.6 }),
    rsd: mat(COLOUR.rsd, { rough: 0.6, metal: 0.1 }),
    jbox: mat(COLOUR.jbox, { rough: 0.6 }),
    diode: mat(COLOUR.diode, { rough: 0.5, keepDark: true }),
    bezel: mat(0x2b3036, { rough: 0.5, keepDark: true }),
    bollard: mat(0xe0b020, { rough: 0.5, metal: 0.2, lock: true }),
    band: mat(COLOUR.band, { rough: 0.4, metal: 0.3 }),
    copper: mat(COLOUR.copper, { rough: 0.35, metal: 0.55, lock: true }),
    conduit: mat(COLOUR.conduit, { rough: 0.4, metal: 0.4 }),
    fitting: mat(COLOUR.fitting, { rough: 0.4, metal: 0.4 }),
    inverter: mat(COLOUR.inverter, { rough: 0.55, metal: 0.1 }),
    invFront: mat(COLOUR.invFront, { rough: 0.5, metal: 0.05 }),
    battery: mat(COLOUR.battery, { rough: 0.55, metal: 0.1 }),
    batFront: mat(COLOUR.batFront, { rough: 0.5 }),
    gateway: mat(COLOUR.gateway, { rough: 0.55, metal: 0.15 }),
    panel: mat(COLOUR.panel, { rough: 0.55, metal: 0.2 }),
    breaker: mat(COLOUR.breaker, { rough: 0.6, keepDark: true }),
    meterBase: mat(COLOUR.meterBase, { rough: 0.5, metal: 0.3 }),
    meterFace: mat(COLOUR.meterFace, { rough: 0.6, lock: true }),
    pcb: mat(COLOUR.pcb, { rough: 0.6, lock: true }),
    snow: mat(COLOUR.snow, { rough: 0.9, lock: true }),
  };
  const glassMat = () => {
    const g = new THREE.MeshStandardMaterial({ color: COLOUR.glass, roughness: 0.08, metalness: 0.1, transparent: true, opacity: 0.3, depthWrite: false });
    g.userData.isGlass = true; g.userData.baseOpacity = 0.3; g.userData.baseTransparent = true;
    return g;
  };

  /* ---------------------------------------------------------------- the yard, the foundation and the garage floor */
  const ground = new THREE.Group(); ground.name = "part_ground";
  // Soil in the yard. A narrow slot is cut back in front of the buried conduit, so it shows (a stepped section).
  const sX0 = TRENCH.x - 0.11, sX1 = TRENCH.x + 0.11, sY0 = TRENCH.y - 0.11, sY1 = TRENCH.y + 0.11, sZ = -TRENCH.slot;
  ground.add(prism(rect(X_L, WALL.siding, SOIL_BOT, GRADE), -D, sZ, M.soilCut, M.soil));          // behind the slot
  ground.add(prism(rect(X_L, sX0, sY1, GRADE), sZ, 0, M.soilCut, M.soil));                         // in front: above the run
  ground.add(prism(rect(X_L, WALL.siding, SOIL_BOT, sY0), sZ, 0, M.soilCut, M.soil));              // below the run
  ground.add(prism(rect(sX1, WALL.siding, sY0, GRADE), sZ, 0, M.soilCut, M.soil));                 // between the riser and the wall
  ground.add(box(X_L, WALL.siding, GRADE, GRADE + 0.03, -D, sZ, M.grass));
  ground.add(box(X_L, sX0, GRADE, GRADE + 0.03, sZ, 0, M.grass));
  ground.add(box(sX1, WALL.siding, GRADE, GRADE + 0.03, sZ, 0, M.grass));
  ground.add(prism(rect(FOUND.x0, FOUND.x1, FOUND.y0, FOUND.y1), -D - 0.15, 0, M.concCut, M.conc));  // foundation wall
  ground.add(prism(rect(FOOT.x0, FOOT.x1, FOOT.y0, FOOT.y1), -D - 0.15, 0, M.concCut, M.conc));      // footing
  ground.add(prism(rect(WALL.inside, X_R, SLAB.y0, SLAB.y1), -D, 0, M.concCut, M.conc));             // garage floor slab
  ground.add(prism(rect(FOUND.x1, X_R, SOIL_BOT, SLAB.y0), -D, 0, M.soilCut, M.soil));               // fill under the slab
  ground.add(prism(rect(FOOT.x0, FOUND.x0, SOIL_BOT, FOOT.y0), -D, 0, M.soilCut, M.soil));
  ground.add(prism(rect(FOUND.x0, FOUND.x1, SOIL_BOT, FOOT.y0), -D, 0, M.soilCut, M.soil));
  stage.registerPart("ground", ground, { anchor: [-3.2, -0.7, 0], accent: "gold" });

  /* ---------------------------------------------------------------- the outside wall, ceiling and back wall */
  const house = new THREE.Group(); house.name = "part_house";
  house.add(prism(rect(WALL.siding, WALL.sheath, WALL.y0 - 0.15, WALL.plate), -D - 0.15, 0, M.sidingCut, M.siding));   // siding
  house.add(prism(rect(WALL.sheath, WALL.stud, WALL.y0, WALL.plate), -D - 0.15, 0, M.plyCut, M.wood));              // sheathing
  house.add(prism(rect(WALL.stud, WALL.dry, WALL.y0 + 0.05, WALL.plate), -D, 0, M.insulCut, M.dry));               // insulated stud cavity
  house.add(prism(rect(WALL.stud, WALL.dry, WALL.y0, WALL.y0 + 0.05), -D, 0, M.woodCut, M.wood));                  // bottom plate
  house.add(prism(rect(WALL.stud, WALL.inside, WALL.plate, WALL.top), -D, 0, M.woodCut, M.wood));                  // top plates
  house.add(prism(rect(WALL.dry, WALL.inside, WALL.y0, WALL.plate), -D, 0, M.dry, M.dry));                         // drywall
  // ceiling joists (the front one is cut) and the ceiling under them
  const joistPts = [[WALL.stud, CEIL.top], [X_R, CEIL.top], [X_R, CEIL.joist], [rafterX(CEIL.joist), CEIL.joist]];
  JOIST_Z.forEach((zc, i) => house.add(prism(joistPts, Math.max(BACK, zc - RAFTER_W / 2), i === 0 ? 0 : zc + RAFTER_W / 2, i === 0 ? M.woodCut : M.wood, M.wood)));
  house.add(prism(rect(WALL.inside, X_R, CEIL.dry, CEIL.top), -D, 0, M.dry, M.dry));
  // back wall of the garage, and the gable wall above the ceiling
  house.add(box(WALL.inside, X_R, SLAB.y1, CEIL.dry, BACK - 0.14, BACK, M.dry));
  // the gable wall closes the back of the attic: from the ceiling drywall up to the underside of the sheathing
  const sheathY = (x) => L2W(sAt(x, N.sheath), N.sheath)[1];
  house.add(prism([[WALL.stud, CEIL.dry], [X_R, CEIL.dry], [X_R, sheathY(X_R)], [WALL.stud, sheathY(WALL.stud)]], BACK - 0.14, BACK, M.dry, M.dry));
  stage.registerPart("house", house, { anchor: [WALL.dry - 0.1, 0.9, 0], accent: "gold" });

  /* ---------------------------------------------------------------- the roof: rafters, sheathing, shingles */
  const roof = new THREE.Group(); roof.name = "part_roof";
  const rafterShape = roofBand(N.rafter, N.sheath, TAIL_X, X_R);
  RAFTER_Z.forEach((zc, i) => roof.add(prism(rafterShape, zc - RAFTER_W / 2, i === 0 ? 0 : zc + RAFTER_W / 2, M.woodCut, M.wood)));
  roof.add(prism(roofBand(N.sheath, N.shingle, TAIL_X - 0.04, X_R), -D - 0.08, 0, M.plyCut, M.wood));
  roof.add(prism(roofBand(N.shingle, 0, TAIL_X - 0.06, X_R), -D - 0.08, 0, M.shingleCut, M.shingle));
  {
    // fascia board on the rafter tails
    const [, yTop] = L2W(sAt(TAIL_X, N.sheath), N.sheath);
    roof.add(prism(rect(TAIL_X - 0.04, TAIL_X, rafterBottomY(TAIL_X) - 0.04, yTop), -D - 0.08, 0, M.woodCut, M.wood));
  }
  stage.registerPart("roof", roof, { anchor: [...L2W(0.25, N.shingle - 0.02), 0], accent: "gold" });

  /* ---------------------------------------------------------------- racking: flashing, feet, lag screws, rails */
  const racking = roofGroup("part_racking");
  {
    const spots = [];
    RAILS.forEach((s) => RAFTER_Z.slice(0, 3).forEach((z) => spots.push([s, z])));
    racking.add(instances(new THREE.BoxGeometry(0.3, 0.012, 0.28), M.flashing, spots.map(([s, z]) => [[s - 0.02, 0.006, Math.min(z, -0.14)]])));
    racking.add(instances(new THREE.BoxGeometry(0.07, 0.09, 0.06), M.steel, spots.map(([s, z]) => [[s, 0.057, z]])));
    // the lag screws at the front rafter, drawn cut through in the section
    RAILS.forEach((s) => {
      const lag = new THREE.Mesh(new THREE.BoxGeometry(0.026, 0.36, 0.004), M.steel);
      lag.position.set(s, -0.16, 0.003);
      racking.add(lag);
      const head = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.02, 0.004), M.steel);
      head.position.set(s, 0.022, 0.003);
      racking.add(head);
    });
    // rails along the roof, square to the rafters
    RAILS.forEach((s) => racking.add(box(s - 0.045, s + 0.045, 0.1, 0.2, RAIL_Z[0], RAIL_Z[1], M.rail, 30)));
  }
  stage.registerPart("racking", racking, { anchor: [RAILS[0] + 0.045, 0.16, -0.02], accent: "teal" });

  /* ---------------------------------------------------------------- the modules */
  // one module: frame, backsheet, cells and glass, in the roof's local frame. cutFront leaves the +Z frame side
  // off, because the section plane cuts through the module there.
  function addModule(group, [s0, s1], [z0, z1], cutFront) {
    const f = 0.05;
    group.add(box(s0, s0 + f, MOD.n0, MOD.n1, z0, z1, M.frame, 30));
    group.add(box(s1 - f, s1, MOD.n0, MOD.n1, z0, z1, M.frame, 30));
    group.add(box(s0 + f, s1 - f, MOD.n0, MOD.n1, z0, z0 + f, M.frame, 30));
    if (!cutFront) group.add(box(s0 + f, s1 - f, MOD.n0, MOD.n1, z1 - f, z1, M.frame, 30));
    const zi0 = z0 + f, zi1 = cutFront ? z1 : z1 - f;
    group.add(box(s0 + f, s1 - f, 0.215, 0.232, zi0, zi1, M.backsheet, 0));
    const cellMat = M.cells.clone();
    if (M.cells.map) {
      cellMat.map = M.cells.map.clone();
      cellMat.map.repeat.set(1, (zi1 - zi0) / 1.1);
      cellMat.map.needsUpdate = true;
    }
    cellMat.userData = { ...M.cells.userData };
    const cellLayer = box(s0 + f, s1 - f, 0.232, 0.256, zi0, zi1, cellMat, 0);
    group.add(cellLayer);
    group.add(box(s0 + f, s1 - f, 0.256, 0.29, zi0, zi1, glassMat(), 0));
  }
  // a junction box hung under a module, open at the cut plane, with its three bypass diodes inside
  function addJbox(group, sc, leadsTo) {
    const s0 = sc - JBOX.hs, s1 = sc + JBOX.hs, n0 = JBOX.n0, n1 = 0.215, z0 = JBOX.z0, w = 0.015;
    group.add(box(s0, s1, n0, n0 + w, z0, 0, M.jbox, 30));            // bottom
    group.add(box(s0, s0 + w, n0, n1, z0, 0, M.jbox, 30));            // ends
    group.add(box(s1 - w, s1, n0, n1, z0, 0, M.jbox, 30));
    group.add(box(s0, s1, n0, n1, z0, z0 + w, M.jbox, 30));            // back
    group.add(box(s0 + w, s1 - w, n1 - 0.012, n1, z0 + w, 0, M.copper, 0)); // terminal strip under the backsheet
    [-0.11, 0, 0.11].forEach((ds) => {
      const body = new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.022, 0.085, 16).rotateZ(Math.PI / 2), M.diode);
      body.position.set(sc + ds, 0.15, -0.13);
      group.add(body);
      const bandM = new THREE.Mesh(new THREE.CylinderGeometry(0.0235, 0.0235, 0.014, 16).rotateZ(Math.PI / 2), M.band);
      bandM.position.set(sc + ds + 0.03, 0.15, -0.13);
      group.add(bandM);
      group.add(box(sc + ds - 0.006, sc + ds + 0.006, 0.17, n1 - 0.012, -0.135, -0.125, M.copper, 0)); // leg up to the strip
    });
    if (leadsTo) {
      // two leads out of the back of the box to the plugs of the rapid shutdown device
      [-0.55, -0.72].forEach((zp, k) => {
        const sOut = sc + (k ? 0.08 : -0.08);
        group.add(tube([[sOut, 0.13, z0], [sOut, 0.13, z0 - 0.06], [leadsTo - 0.12, 0.12, zp], [leadsTo - 0.06, 0.12, zp]], 0.012, M.cable, 0.08, 24));
      });
    }
  }
  const modules = roofGroup("part_modules");
  addModule(modules, MOD.upper, MOD.zFront, true);
  addModule(modules, MOD.upper, MOD.zBack, false);
  addModule(modules, MOD.lower, MOD.zBack, false);
  stage.registerPart("modules", modules, { anchor: [0.9, MOD.n1 - 0.005, -1.6], accent: "orange" });

  // the lower front module: the one the layers step lifts away
  const liftMod = roofGroup("part_module_lift");
  addModule(liftMod, MOD.lower, MOD.zFront, true);
  addJbox(liftMod, JBOX.lower, RSD.lower[0]);
  stage.registerPart("module_lift", liftMod, { anchor: [1.3, MOD.n1, -0.3], accent: "orange" });

  // the junction box of the upper front module, with its bypass diodes
  const jbox = roofGroup("part_jbox");
  addJbox(jbox, JBOX.upper, RSD.upper[0]);
  stage.registerPart("jbox", jbox, { anchor: [JBOX.upper - 0.1, 0.11, -0.01], accent: "orange" });

  /* ---------------------------------------------------------------- rapid shutdown devices and the string cable */
  const rsd = roofGroup("part_rsd");
  [RSD.lower, RSD.upper].forEach(([s0, s1]) => {
    rsd.add(box(s0, s1, RSD.n0, RSD.n1, RSD.z0, RSD.z1, M.rsd, 30));
    // the clip that holds it on the rail flange
    rsd.add(box(s1 - 0.01, s1 + 0.1, RSD.n1, RSD.n1 + 0.02, RSD.z0 + 0.06, RSD.z1 - 0.06, M.steel, 30));
    // module plugs: short pigtails ending in connectors
    [-0.55, -0.72].forEach((zp) => {
      rsd.add(box(s0 - 0.06, s0, 0.112, 0.128, zp - 0.008, zp + 0.008, M.cable, 0));
      rsd.add(collar(roofPt(0, 0, 0), "x", 0.02, 0.05, M.connector));
      const c = rsd.children[rsd.children.length - 1];
      c.position.set(s0 - 0.085, 0.12, zp);
    });
  });
  // string cable: lower device -> upper device -> roof junction box, under the modules
  const stringPts = [
    [RSD.lower[1], 0.12, WIRE.z], [RSD.lower[1] + 0.12, WIRE.n, WIRE.z], [RSD.upper[0] - 0.12, WIRE.n, WIRE.z], [RSD.upper[0], 0.12, WIRE.z - 0.1],
  ];
  const stringPts2 = [[RSD.upper[1], 0.12, WIRE.z], [RSD.upper[1] + 0.12, WIRE.n, WIRE.z], [RBOX.s0 - 0.1, WIRE.n, WIRE.z], [RBOX.s0, 0.07, WIRE.z]];
  rsd.add(tube(stringPts, 0.014, M.cable, 0.08, 40));
  rsd.add(tube(stringPts2, 0.014, M.cable, 0.08, 40));
  // the junction box on the roof beside the array, where the string cable meets the conduit
  rsd.add(box(RBOX.s0 - 0.03, RBOX.s1 + 0.03, 0, 0.012, RBOX.z0 - 0.05, RBOX.z1 + 0.05, M.flashing, 30));      // flashing under it
  rsd.add(box(RBOX.s0, RBOX.s1, 0.012, RBOX.n1, RBOX.z0, RBOX.z1, M.rsd, 30));
  rsd.add(collar([RBOX.s0 - 0.015, 0.07, WIRE.z], "x", 0.03, 0.03, M.fitting));                                     // cable gland
  stage.registerPart("rsd", rsd, { anchor: [RSD.lower[1] - 0.06, RSD.n1, RSD.z1], accent: "orange" });

  /* ---------------------------------------------------------------- roof junction box and the DC conduit to the inverter */
  const dcRun = new THREE.Group(); dcRun.name = "part_dc_conduit";
  // conduit: out of the back of the box, along the roof toward the back wall, down through a boot into the attic,
  // straight down in front of the gable wall, through the ceiling and into the top of the inverter
  const COND_R = 0.042;
  const p1 = roofPt(COND.s, COND.n, RBOX.z0), p2 = roofPt(COND.s, COND.n, COND.z);
  const INV_X = p2[0];
  const dcPts = [p1, p2, [INV_X, INV.y1, COND.z]];
  dcRun.add(seeThrough(tube(dcPts, COND_R, M.conduit, 0.12, 120)));
  dcRun.add(collar([p1[0], p1[1], p1[2] - 0.02], "z", COND_R + 0.016, 0.05, M.fitting));                          // fitting on the box
  {
    // flashing boot where the conduit goes down through the roof
    const by = L2W(sAt(INV_X, 0), 0)[1];
    const boot = mesh(new THREE.CylinderGeometry(COND_R + 0.02, COND_R + 0.1, 0.1, 24), M.flashing, 40);
    boot.position.set(INV_X, by + 0.03, COND.z);
    dcRun.add(boot);
    // straps holding the conduit on the roof
    [0.35, 0.85].forEach((f) => dcRun.add(collar([p1[0], p1[1], p1[2] + (p2[2] - p1[2]) * f], "z", COND_R + 0.012, 0.035, M.fitting)));
  }
  dcRun.add(collar([INV_X, CEIL.top + 0.02, COND.z], "y", COND_R + 0.02, 0.04, M.fitting));                        // on top of the ceiling
  dcRun.add(collar([INV_X, CEIL.dry - 0.02, COND.z], "y", COND_R + 0.02, 0.04, M.fitting));                        // under the ceiling
  dcRun.add(collar([INV_X, INV.y1 + 0.03, COND.z], "y", COND_R + 0.018, 0.06, M.fitting));                         // DC input on the inverter
  stage.registerPart("dc_conduit", dcRun, { anchor: [INV_X + COND_R, 3.75, COND.z], accent: "orange" });

  /* ---------------------------------------------------------------- inverter */
  const inverter = new THREE.Group(); inverter.name = "part_inverter";
  inverter.add(box(INV.x0, INV.x1, INV.y0, INV.y1, BACK, BACK + INV.d - 0.03, M.inverter, 30));
  inverter.add(box(INV.x0 + 0.03, INV.x1 - 0.03, INV.y0 + 0.03, INV.y1 - 0.03, BACK + INV.d - 0.03, BACK + INV.d, M.invFront, 30));
  const invFins = finArray({ count: 6, spacing: 0.04, w: 0.012, h: 1.0, d: 0.22, axis: "x", tone: "clayMid" });
  invFins.position.set(INV.x1 + 0.12, (INV.y0 + INV.y1) / 2, BACK + 0.14);
  inverter.add(invFins);
  // display: a dark bezel with a lit screen, and a row of status lights under it
  const ICX = (INV.x0 + INV.x1) / 2;
  inverter.add(box(ICX - 0.22, ICX + 0.22, INV.y1 - 0.42, INV.y1 - 0.16, BACK + INV.d, BACK + INV.d + 0.012, M.bezel, 0));
  const invScreen = glow(new THREE.PlaneGeometry(0.36, 0.18), 0x46c37b, 0.95);
  invScreen.position.set(ICX, INV.y1 - 0.29, BACK + INV.d + 0.014);
  inverter.add(invScreen);
  inverter.add(box(INV.x0 + 0.2, INV.x1 - 0.2, INV.y0 + 0.16, INV.y0 + 0.22, BACK + INV.d, BACK + INV.d + 0.01, M.panel, 0));
  stage.registerPart("inverter", inverter, { anchor: [INV.x0 + 0.12, INV.y0 + 0.35, BACK + INV.d], accent: "orange" });

  /* ---------------------------------------------------------------- battery */
  const battery = new THREE.Group(); battery.name = "part_battery";
  battery.add(box(BAT.x0, BAT.x1, BAT.y0 + 0.06, BAT.y1, BACK, BACK + BAT.d - 0.03, M.battery, 30));
  battery.add(box(BAT.x0 + 0.04, BAT.x1 - 0.04, BAT.y0 + 0.1, BAT.y1 - 0.04, BACK + BAT.d - 0.03, BACK + BAT.d, M.batFront, 30));
  [BAT.x0 + 0.1, BAT.x1 - 0.1].forEach((x) => battery.add(box(x - 0.05, x + 0.05, BAT.y0 - 0.06, BAT.y0 + 0.06, BACK + 0.06, BACK + BAT.d - 0.06, M.steel, 30))); // feet
  // charge lights on a dark strip, so they read on both grounds
  const LED_Y = BAT.y1 - 0.28, BCX = (BAT.x0 + BAT.x1) / 2;
  battery.add(box(BCX - 0.36, BCX + 0.36, LED_Y - 0.06, LED_Y + 0.06, BACK + BAT.d, BACK + BAT.d + 0.01, M.bezel, 0));
  const leds = [];
  for (let i = 0; i < 5; i++) {
    const led = glow(new THREE.PlaneGeometry(0.11, 0.05), 0x34d399, 0.95);
    led.position.set(BCX - 0.26 + i * 0.13, LED_Y, BACK + BAT.d + 0.013);
    battery.add(led); leds.push(led);
  }
  // a steel post (bollard) in front of the cabinet, set in the floor, to guard it from cars
  {
    const x = BAT.x0 - 0.02, z = BACK + BAT.d + 0.8, h = 0.78;
    const post = mesh(new THREE.CylinderGeometry(0.06, 0.06, h, 20), M.bollard, 40);
    post.position.set(x, h / 2, z);
    battery.add(post);
    const cap = mesh(new THREE.SphereGeometry(0.06, 16, 8, 0, Math.PI * 2, 0, Math.PI / 2), M.bollard, 0);
    cap.position.set(x, h, z);
    battery.add(cap);
    battery.add(collar([x, 0.015, z], "y", 0.09, 0.03, M.steel));
  }
  stage.registerPart("battery", battery, { anchor: [BAT.x1 - 0.1, 0.42, BACK + BAT.d], accent: "orange" });

  /* ---------------------------------------------------------------- backup switch (gateway), cover off */
  const gateway = new THREE.Group(); gateway.name = "part_gateway";
  {
    const z0 = BACK, z1 = BACK + GW.d, w = 0.03;
    gateway.add(box(GW.x0, GW.x1, GW.y0, GW.y1, z0, z0 + w, M.gateway, 30));
    gateway.add(box(GW.x0, GW.x0 + w, GW.y0, GW.y1, z0, z1, M.gateway, 30));
    gateway.add(box(GW.x1 - w, GW.x1, GW.y0, GW.y1, z0, z1, M.gateway, 30));
    gateway.add(box(GW.x0, GW.x1, GW.y1 - w, GW.y1, z0, z1, M.gateway, 30));
    gateway.add(box(GW.x0, GW.x1, GW.y0, GW.y0 + w, z0, z1, M.gateway, 30));
    gateway.add(box(GW.x0 + 0.08, GW.x1 - 0.08, GW.y0 + 0.08, GW.y0 + 0.3, z0 + w, z0 + w + 0.025, M.pcb, 0));   // control board
  }
  // the switch: a fixed contact on the grid side (top), and a hinged blade from the house side (bottom)
  const SWX = (GW.x0 + GW.x1) / 2, SWZ = BACK + 0.16, SW_Y0 = GW.y0 + 0.42, SW_Y1 = GW.y1 - 0.18;
  gateway.add(box(SWX - 0.16, SWX + 0.16, SW_Y0 - 0.08, SW_Y1 + 0.06, BACK + 0.03, BACK + 0.09, M.breaker, 30));     // insulating base
  gateway.add(box(SWX - 0.06, SWX + 0.06, SW_Y1 - 0.03, SW_Y1 + 0.05, BACK + 0.09, SWZ + 0.03, M.copper, 30));     // grid-side contact
  gateway.add(box(SWX - 0.06, SWX + 0.06, SW_Y0 - 0.05, SW_Y0 + 0.03, BACK + 0.09, SWZ + 0.03, M.copper, 30));     // hinge on the house side
  const blade = new THREE.Group();
  blade.add(box(-0.025, 0.025, 0, SW_Y1 - SW_Y0 - 0.02, -0.015, 0.015, M.copper, 30));
  blade.position.set(SWX, SW_Y0, SWZ);
  gateway.add(blade);
  const gwLamp = glow(new THREE.CircleGeometry(0.035, 20), 0x46c37b, 0.95);
  gwLamp.position.set(GW.x1 - 0.11, GW.y1 - 0.1, BACK + 0.035);
  gateway.add(gwLamp);
  stage.registerPart("gateway", gateway, { anchor: [GW.x1 - 0.005, GW.y1, BACK + 0.03], accent: "orange" });

  /* ---------------------------------------------------------------- main panel, door off */
  const panel = new THREE.Group(); panel.name = "part_panel";
  panel.add(box(PNL.x0, PNL.x1, PNL.y0, PNL.y1, BACK, BACK + PNL.d - 0.02, M.panel, 30));
  panel.add(box(PNL.x0 + 0.04, PNL.x1 - 0.04, PNL.y0 + 0.04, PNL.y1 - 0.04, BACK + PNL.d - 0.02, BACK + PNL.d, M.gateway, 30));   // dead front
  {
    const cx = (PNL.x0 + PNL.x1) / 2, list = [];
    for (let r = 0; r < 6; r++) [-0.1, 0.1].forEach((dx) => list.push([[cx + dx, PNL.y1 - 0.58 - r * 0.13, BACK + PNL.d + 0.02]]));
    panel.add(instances(new THREE.BoxGeometry(0.15, 0.09, 0.04), M.breaker, list));
    panel.add(box(cx - 0.17, cx + 0.17, PNL.y1 - 0.4, PNL.y1 - 0.2, BACK + PNL.d, BACK + PNL.d + 0.045, M.breaker, 30)); // main breaker
  }
  stage.registerPart("panel", panel, { anchor: [PNL.x0 + 0.24, PNL.y0 + 0.1, BACK + PNL.d], accent: "orange" });

  /* ---------------------------------------------------------------- the two-way meter on the outside wall */
  const meter = new THREE.Group(); meter.name = "part_meter";
  const MX = WALL.siding;
  meter.add(box(MX - 0.14, MX, MET.y - 0.42, MET.y + 0.34, MET.z - 0.21, MET.z + 0.21, M.meterBase, 30));             // meter base
  {
    const ring = mesh(new THREE.CylinderGeometry(0.19, 0.19, 0.05, 32).rotateZ(Math.PI / 2), M.meterBase, 40);
    ring.position.set(MX - 0.165, MET.y, MET.z);
    meter.add(ring);
    const face = mesh(new THREE.CylinderGeometry(0.165, 0.165, 0.02, 32).rotateZ(Math.PI / 2), M.meterFace, 40);
    face.position.set(MX - 0.2, MET.y, MET.z);
    meter.add(face);
    const dome = new THREE.Mesh(new THREE.CylinderGeometry(0.17, 0.17, 0.2, 32).rotateZ(Math.PI / 2), glassMat());
    dome.position.set(MX - 0.29, MET.y, MET.z);
    meter.add(dome);
    const disp = glow(new THREE.PlaneGeometry(0.1, 0.05), 0x2f3a33, 0.95);
    disp.rotation.y = -Math.PI / 2;
    disp.position.set(MX - 0.212, MET.y + 0.05, MET.z);
    meter.add(disp);
  }
  // utility conduit: in from the street along the slot, up beside the wall into the bottom of the meter base
  meter.add(tube([[X_L, TRENCH.y, TRENCH.z], [TRENCH.x, TRENCH.y, TRENCH.z], [TRENCH.x, MET.y - 0.42, TRENCH.z]], TRENCH.r, M.conduit, 0.2, 60));
  meter.add(collar([TRENCH.x, MET.y - 0.45, TRENCH.z], "y", TRENCH.r + 0.018, 0.06, M.fitting));
  meter.add(collar([TRENCH.x, GRADE + 0.04, TRENCH.z], "y", TRENCH.r + 0.012, 0.05, M.fitting));                    // where it leaves the ground
  meter.add(box(TRENCH.x + TRENCH.r, MX, MET.y - 0.85, MET.y - 0.8, TRENCH.z - 0.03, TRENCH.z + 0.03, M.steel, 30)); // strap
  stage.registerPart("meter", meter, { anchor: [MX - 0.39, MET.y + 0.05, MET.z], accent: "cobalt" });

  /* ---------------------------------------------------------------- the conductors between the boxes on the wall */
  const wiring = new THREE.Group(); wiring.name = "part_wiring";
  const WZ = BACK + 0.14;
  // the grid run goes into the wall behind the meter, turns back inside the stud cavity, and comes out of the
  // drywall in the back corner, straight into the side of the backup switch
  const GY = MET.y + 0.2, GX = (WALL.stud + WALL.dry) / 2;
  const gridPts = [[MX, GY, MET.z], [GX, GY, MET.z], [GX, GY, WZ], [GW.x0, GY, WZ]];
  wiring.add(seeThrough(tube(gridPts, 0.04, M.conduit, 0.12, 70)));
  wiring.add(collar([WALL.inside + 0.02, GY, WZ], "x", 0.058, 0.04, M.fitting));
  wiring.add(collar([GW.x0 - 0.02, GY, WZ], "x", 0.056, 0.04, M.fitting));
  const GPY = 1.28;                               // the run from the backup switch to the main panel
  const gwPanelPts = [[GW.x1, GPY, WZ], [PNL.x0, GPY, WZ]];
  wiring.add(seeThrough(tube(gwPanelPts, 0.04, M.conduit, 0.1, 8)));
  wiring.add(collar([GW.x1 + 0.02, GPY, WZ], "x", 0.056, 0.04, M.fitting));
  wiring.add(collar([PNL.x0 - 0.02, GPY, WZ], "x", 0.056, 0.04, M.fitting));
  const ACY = 1.85;                               // AC from the inverter to its breaker in the main panel
  const acPts = [[INV.x0, ACY, WZ], [PNL.x1, ACY, WZ]];
  wiring.add(tube(acPts, 0.04, M.conduit, 0.1, 30));
  wiring.add(collar([INV.x0 - 0.02, ACY, WZ], "x", 0.056, 0.04, M.fitting));
  wiring.add(collar([PNL.x1 + 0.02, ACY, WZ], "x", 0.056, 0.04, M.fitting));
  const BX = INV.x0 + 0.28, BY = 0.75;
  const battPts = [[BAT.x1, BY, WZ], [BX, BY, WZ], [BX, INV.y0, WZ]];
  wiring.add(tube(battPts, 0.04, M.conduit, 0.12, 30));
  wiring.add(collar([BAT.x1 + 0.02, BY, WZ], "x", 0.056, 0.04, M.fitting));
  wiring.add(collar([BX, INV.y0 - 0.02, WZ], "y", 0.056, 0.04, M.fitting));
  stage.registerPart("wiring", wiring, { anchor: [1.2, ACY + 0.04, WZ + 0.04], accent: "teal" });

  /* ---------------------------------------------------------------- house circuits: a garage outlet circuit */
  // Only one circuit is drawn: a conduit out of the bottom of the panel, down and along the wall (under the
  // backup switch) to an outlet.
  const circuits = new THREE.Group(); circuits.name = "part_circuits";
  const HX = PNL.x0 + 0.13, HY = 0.36, OUT = { x0: -1.18, x1: -0.94, y0: HY - 0.13, y1: HY + 0.13 };
  const housePts = [[HX, PNL.y0, WZ], [HX, HY, WZ], [OUT.x1, HY, WZ]];
  circuits.add(tube(housePts, 0.035, M.conduit, 0.12, 50));
  circuits.add(collar([HX, PNL.y0 - 0.02, WZ], "y", 0.05, 0.04, M.fitting));
  circuits.add(collar([OUT.x1 + 0.02, HY, WZ], "x", 0.05, 0.04, M.fitting));
  circuits.add(box(OUT.x0, OUT.x1, OUT.y0, OUT.y1, BACK, BACK + 0.2, M.gateway, 30));                              // outlet box
  circuits.add(box(OUT.x0 + 0.03, OUT.x1 - 0.03, OUT.y0 + 0.03, OUT.y1 - 0.03, BACK + 0.2, BACK + 0.215, M.meterFace, 0)); // cover plate
  [0.05, -0.05].forEach((dy) => [-0.025, 0.025].forEach((dx) => circuits.add(box((OUT.x0 + OUT.x1) / 2 + dx - 0.007, (OUT.x0 + OUT.x1) / 2 + dx + 0.007, HY + dy - 0.022, HY + dy + 0.022, BACK + 0.215, BACK + 0.222, M.bezel, 0))));
  stage.registerPart("circuits", circuits, { anchor: [-0.62, HY + 0.035, WZ], accent: "orange" });

  /* ---------------------------------------------------------------- snow on the upper modules (what goes wrong) */
  const snow = roofGroup("part_snow");
  {
    const g = new THREE.CapsuleGeometry(0.1, 1.0, 6, 12);
    snow.add(mesh(new THREE.BoxGeometry(1.55, 0.08, 1.1), M.snow, 0));
    snow.children[0].position.set(MOD.upper[0] + 1.15, MOD.n1 + 0.04, (MOD.zBack[0] + MOD.zBack[1]) / 2);
    const lip = mesh(g.rotateX(Math.PI / 2), M.snow, 0);
    lip.position.set(MOD.upper[0] + 0.38, MOD.n1 + 0.035, (MOD.zBack[0] + MOD.zBack[1]) / 2);
    lip.scale.set(1.0, 0.4, 1.0);
    snow.add(lip);
    const slab2 = mesh(new THREE.BoxGeometry(1.2, 0.07, 0.5), M.snow, 0);
    slab2.position.set(MOD.upper[0] + 1.25, MOD.n1 + 0.035, -0.32);
    snow.add(slab2);
  }
  stage.registerPart("snow", snow, { anchor: [MOD.upper[0] + 0.5, MOD.n1 + 0.08, -1.72], accent: "cobalt" });

  /* ---------------------------------------------------------------- flows */
  const ribbons = {};
  // solar DC: from each front module's junction box to its rapid shutdown device, along the string cable to the
  // roof junction box, then down the conduit to the inverter. The roof part runs under the modules, so it is
  // drawn with depth (hidden where a module covers it); the conduit part is drawn over the conduit.
  const toW = (pts) => pts.map(([s, n, z]) => roofPt(s, n, z));
  const roofDCpts = [
    [JBOX.upper + 0.08, 0.13, JBOX.z0 + 0.03], [JBOX.upper + 0.08, 0.13, -0.42], [RSD.upper[0] - 0.12, 0.12, -0.55], [RSD.upper[0] + 0.02, 0.125, -0.6],
    [RSD.upper[1], 0.125, WIRE.z], [RSD.upper[1] + 0.12, WIRE.n, WIRE.z], [RBOX.s0 - 0.1, WIRE.n, WIRE.z], [RBOX.s0 + 0.05, 0.07, WIRE.z],
  ];
  ribbons.dcRoof = flowRibbon({ curves: [samples(toW(roofDCpts), 0.06, 50)], radius: 0.02, color: FLOWC.dc[0], speed: 0.5, particleCount: 10, opacity: 0.95 });
  // The conduit run is drawn twice: once with depth, so the roof deck and the ceiling hide it where they hide the
  // conduit, and once as a faint ghost drawn over everything, so the run reads as continuous but passing through
  // the roof and the ceiling rather than in front of them.
  const dcRunCurve = samples([roofPt(COND.s, COND.n, RBOX.z0 + 0.15), ...dcPts], 0.12, 120);
  ribbons.dcRun = flowRibbon({ curves: [dcRunCurve], radius: 0.026, color: FLOWC.dc[0], speed: 0.35, particleCount: 22, opacity: 0.95 });
  ribbons.dcGhost = onTop(flowRibbon({ curves: [dcRunCurve], radius: 0.02, color: FLOWC.dc[0], speed: 0.35, particleCount: 0, opacity: 0.22 }), 11);
  const stringFlow = new THREE.Group(); stringFlow.add(ribbons.dcRoof.group);
  stage.registerPart("string_flow", stringFlow, { anchor: roofPt(RBOX.s0 - 0.3, WIRE.n, WIRE.z), accent: "orange" });
  const dcFlow = new THREE.Group(); dcFlow.add(ribbons.dcRun.group, ribbons.dcGhost.group);
  stage.registerPart("dc_flow", dcFlow, { anchor: [INV_X, 2.3, COND.z], accent: "orange" });
  // the lower module's own share, which goes with it when it is lifted away
  const lowerDCpts = [
    [JBOX.lower + 0.08, 0.13, JBOX.z0 + 0.03], [JBOX.lower + 0.08, 0.13, -0.42], [RSD.lower[0] - 0.12, 0.12, -0.55], [RSD.lower[0] + 0.02, 0.125, -0.6],
    [RSD.lower[1], 0.125, WIRE.z], [RSD.lower[1] + 0.12, WIRE.n, WIRE.z], [RSD.upper[0] - 0.12, WIRE.n, WIRE.z], [RSD.upper[0], 0.12, WIRE.z - 0.1],
  ];
  ribbons.dcLower = flowRibbon({ curves: [samples(lowerDCpts, 0.06, 50)], radius: 0.02, color: FLOWC.dc[0], speed: 0.5, particleCount: 10, opacity: 0.95 });
  liftMod.add(ribbons.dcLower.group);

  // AC from the inverter to the panel, and from the panel to the house circuits
  ribbons.acInv = onTop(flowRibbon({ curves: [acPts], radius: 0.024, color: FLOWC.ac[0], speed: 0.45, particleCount: 10, opacity: 0.95 }));
  ribbons.acHouse = onTop(flowRibbon({ curves: [samples([[HX, PNL.y0 + 0.1, WZ], ...housePts.slice(1), [(OUT.x0 + OUT.x1) / 2, HY, WZ]], 0.12, 60)], radius: 0.022, color: FLOWC.ac[0], speed: 0.4, particleCount: 18, opacity: 0.95 }));
  const acFlow = new THREE.Group(); acFlow.add(ribbons.acInv.group, ribbons.acHouse.group);
  stage.registerPart("ac_flow", acFlow, { anchor: [HX, 0.55, WZ], accent: "orange" });

  // battery: drawn from the battery toward the inverter; it runs backward while the battery charges
  ribbons.batt = onTop(flowRibbon({ curves: [samples(battPts, 0.12, 30)], radius: 0.024, color: FLOWC.batt[0], speed: 0.45, particleCount: 9, opacity: 0.95 }));
  const battFlow = new THREE.Group(); battFlow.add(ribbons.batt.group);
  stage.registerPart("batt_flow", battFlow, { anchor: [BX, 0.9, WZ], accent: "teal" });

  // grid: drawn from the street toward the house; it runs backward while the house sends power out
  const streetPts = samples([[X_L + 0.02, TRENCH.y, TRENCH.z], [TRENCH.x, TRENCH.y, TRENCH.z], [TRENCH.x, MET.y - 0.42, TRENCH.z]], 0.2, 60);
  // Outside, drawn over everything: from the street along the buried conduit, up the riser, through the meter
  // and into the wall behind it.
  ribbons.grid = onTop(flowRibbon({ curves: [[...streetPts, [TRENCH.x, GY, MET.z], [MX, GY, MET.z], [GX, GY, MET.z]]], radius: 0.026, color: FLOWC.grid[0], speed: 0.25, particleCount: 18, opacity: 0.95 }));
  // Inside, drawn with depth: it starts inside the wall, so the wall hides its run back to the corner; it shows
  // through the conduits (which do not write depth) from the drywall straight into the backup switch and on to
  // the main panel, and it ends inside the panel.
  ribbons.gridIn = flowRibbon({ curves: [samples([[GX, GY, -1.3], [GX, GY, WZ], [GW.x0, GY, WZ], [GW.x1, GPY, WZ], [PNL.x0 + 0.45, GPY, WZ]], 0.12, 60)], radius: 0.03, color: FLOWC.grid[0], speed: 0.25, particleCount: 10, opacity: 0.95 });
  const gridFlow = new THREE.Group(); gridFlow.add(ribbons.grid.group, ribbons.gridIn.group);
  stage.registerPart("grid_flow", gridFlow, { anchor: [TRENCH.x, 0.5, TRENCH.z], accent: "cobalt" });

  // sunlight onto the modules, from the upper left
  const sunDir = new THREE.Vector3(0.55, -0.8, 0.1).normalize();
  // the streaks land along the back edge of the array, so on screen they come in from above it and do not cross
  // the cells of the panels in front
  const sunCurves = [[1.1, -1.78], [2.1, -1.8], [3.2, -1.78], [4.2, -1.8]].map(([s, z]) => {
    const end = new THREE.Vector3(...roofPt(s, MOD.n1 + 0.02, z));
    const start = end.clone().addScaledVector(sunDir, -0.8);
    return [start.toArray(), start.clone().lerp(end, 0.5).toArray(), end.toArray()];
  });
  ribbons.sun = flowRibbon({ curves: sunCurves, radius: 0.035, color: FLOWC.sun[0], speed: 0.4, particleCount: 10, opacity: 0.55, swirlAmp: 0.01 });
  const sunG = new THREE.Group(); sunG.add(ribbons.sun.group);
  stage.registerPart("sunlight", sunG, { anchor: sunCurves[1][1], accent: "gold" });

  const num = (v, f) => (Number.isFinite(Number(v)) ? Number(v) : f);
  const off = { speedScale: 0.1, opacityScale: 0.02 };
  let bladeAngle = 0;
  const handle = sceneHandle(stage, (d, sim, t) => {
    const k = theme === "dark" ? 0 : 1;
    const sun = Math.max(0, Math.min(1, num(sim.sunNorm, 1)));
    const dc = Math.max(0, Math.min(1, num(sim.dcNorm, 1)));
    const batt = Math.max(-1, Math.min(1, num(sim.battNorm, 1)));
    const grid = Math.max(-1, Math.min(1, num(sim.gridNorm, -0.33)));
    const load = Math.max(0, Math.min(1, num(sim.loadNorm, 0.125)));
    const powered = sim.powered !== undefined ? Boolean(sim.powered) : true;
    const outage = Boolean(sim.outage);

    const flow = (r, on, mag, colour, sign = 1) => r.update(d, on ? { speedScale: sign * (0.5 + 1.4 * mag), opacityScale: 0.6 + 0.5 * Math.min(1, mag * 1.5), colorHex: colour } : { ...off, colorHex: colour });
    flow(ribbons.dcRoof, dc > 0.005, dc, FLOWC.dc[k]);
    flow(ribbons.dcRun, dc > 0.005, dc, FLOWC.dc[k]);
    flow(ribbons.dcGhost, dc > 0.005, dc, FLOWC.dc[k]);
    flow(ribbons.dcLower, dc > 0.005, dc, FLOWC.dc[k]);
    // AC out of the inverter (from the model): the sun's AC less what charges the battery on the DC side, plus
    // whatever the battery gives
    const invOut = powered ? Math.max(0, num(sim.invAcKW, 2)) : 0;
    flow(ribbons.acInv, invOut > 0.05, Math.min(1, invOut / 7), FLOWC.ac[k]);
    flow(ribbons.acHouse, powered, load, FLOWC.ac[k]);
    flow(ribbons.batt, Math.abs(batt) > 0.01, Math.abs(batt), FLOWC.batt[k], batt > 0 ? -1 : 1);
    flow(ribbons.grid, !outage && Math.abs(grid) > 0.01, Math.abs(grid), FLOWC.grid[k], grid >= 0 ? 1 : -1);
    flow(ribbons.gridIn, !outage && Math.abs(grid) > 0.01, Math.abs(grid), FLOWC.grid[k], grid >= 0 ? 1 : -1);
    ribbons.sun.update(d, sun > 0.005 ? { speedScale: 0.6 + 0.6 * sun, opacityScale: 0.25 + 0.75 * sun, colorHex: FLOWC.sun[k] } : { ...off, colorHex: FLOWC.sun[k] });

    // the backup switch opens when the grid is down
    const target = outage ? -0.62 : 0;
    bladeAngle += (target - bladeAngle) * Math.min(1, d * 6);
    blade.rotation.z = bladeAngle;
    gwLamp.material.color.setHex(outage ? 0xf59e0b : 0x46c37b);

    // battery lights: they chase upward while it charges, downward while it discharges
    leds.forEach((led, i) => {
      const phase = batt > 0.01 ? (t * 2.2 - i * 0.35) : batt < -0.01 ? (t * 2.2 + i * 0.35) : 0;
      const lit = Math.abs(batt) > 0.01 ? 0.35 + 0.6 * (0.5 + 0.5 * Math.sin(phase * Math.PI)) : 0.55;
      led.material.opacity = powered ? lit : 0.12;
      led.material.color.setHex(theme === "dark" ? 0x34d399 : 0x22c55e);
    });
    invScreen.material.opacity = powered && (dc > 0.005 || Math.abs(batt) > 0.01) ? 0.95 : 0.25;
  });
  const setTheme = handle.setTheme;
  handle.setTheme = (t) => { theme = t === "dark" ? "dark" : "light"; setTheme(t); };
  return handle;
}

globalThis.STUDIO_SCENE = { mount };
