import * as THREE from "three";
import { addArchitecturalEdges, baseMount, createStudioStage, flowRibbon } from "lesson-engine";
import { FLOW, glow, sceneHandle, solid } from "../_shared/scene-kit.mjs";

/**
 * A house's drains and vent, drawn as a tall section from the roof down to the soil under the basement floor,
 * like an architect's cut drawing. Everything in front of the cut plane is removed. The ground, the foundation
 * wall, the gravel and the floor slab show as shaded cut faces; the floors, ceiling and roof are cut too. Every
 * drain and vent pipe is cut down the middle, so the water and air inside show.
 *
 * VERIFIED_ARCHITECTURE (one common Canadian layout; plumbers and codes differ, see the Evidence limits):
 *   - Main floor bathroom. A sink sits in a vanity against the plumbing wall. Its drain tailpiece drops into a
 *     P-trap (cut in half, so the water seal shows), whose outlet rises to the crown and turns into the trap
 *     arm. The arm slopes gently down into the wall to a sanitary tee on the main stack.
 *   - A toilet stands on the other side of the same wall. It has its own trap moulded into the bowl; its outlet
 *     drops through the floor into a closet bend that runs under the floor to a wye on the stack, lower down.
 *   - The main stack is a vertical pipe inside the plumbing wall. Upward it runs through the ceiling and the
 *     attic, is enlarged (an increaser) just under the roof so frost is slower to close it, passes through the
 *     roof in a flashed boot and ends a short way above the shingles, open to the sky.
 *   - Downward the stack runs through the basement to a cleanout fitting just above the floor, then through the
 *     floor slab to a long sweep that turns it into the building drain. The building drain runs under the slab,
 *     sloping down to the foundation wall, passes through the wall in a sleeve and goes on toward the city sewer
 *     (it ends at the edge of the drawing).
 *   - A basement floor drain has a grate at the floor, its own trap under the slab and an arm into the top of
 *     the building drain.
 *   - Air admittance valve (second variant only): a small one-way valve on a riser from a tee on the trap arm,
 *     set back from the trap toward the wall, with the valve well above the arm, just under the counter. A light disc lifts off its seat when the drain side pulls, letting room air in.
 *   - Flows: drain water in the drain blue, falling down the stack as a slug; outdoor air drawn in at the roof
 *     and down the stack in outdoor-air mint; room air through the valve in house-air blue; room air pulled
 *     in through a broken sink seal while water falls, also in house-air blue; sewer gas in the stale-air tan,
 *     drawn rising only out of the dry floor-drain trap, where no water is moving.
 *
 *   - The house is drawn across its whole width: an outside wall, foundation wall and footing on each side,
 *     with a gable roof whose ridge is halfway between them. The roof framing bears on each wall's top plate;
 *     two trusses stand behind the cut in the attic.
 *
 * Coordinates: 1 unit is roughly 1 m across the house, but the storeys are squeezed in height, and the pipes
 * and traps are drawn several times larger than life so the water seal can be seen. Y is up; the main floor
 * surface is at Y -0.72 and the top of the basement floor slab at Y -2.97. X runs from outdoors on the left
 * (-X) across the house (+X); the outside faces of the two foundation walls are at X -3.75 and X 2.75. The main stack's centre line is at X 0 in
 * the cut plane. The cut plane is Z 0, the section runs back to Z -1.4, and the camera looks from +Z.
 */

const DEPTH = 1.4;
const X_OUT = -4.45, X_IN = 3.45;                                            // edges of the drawn soil
const FW = { x0: -3.75, x1: -3.45, bot: -4.08, top: -1.06, split: -3.68 };   // foundation wall
const FOOT = { x0: -3.95, x1: -3.25, y0: -4.33, y1: -4.08 };
const FW2 = { x0: 2.45, x1: 2.75 }, FOOT2 = { x0: 2.25, x1: 2.95 };            // foundation wall and footing, right side
const SOIL_BOT = -4.38, GRADE = -1.5;
const SLAB = { top: -2.97, bot: -3.15 }, GRAVEL_BOT = -3.35;
const J1 = { bot: -1.0, top: -0.76 }, FLOOR1 = -0.72;                         // main floor framing
const EXT = { x0: -3.75, x1: -3.55 };                                         // main floor outside wall, left
const EXT2 = { x0: 2.55, x1: 2.75 };                                          // main floor outside wall, right
const CEIL = { y0: 1.31, y1: 1.33, joist: 1.53 };
// a gable roof, its ridge halfway between the two outside walls, bearing on both walls' top plates
const RIDGE = -0.5, EAVE = -4.15, EAVE2 = 3.15, ROOF_T = 0.1;
const roofUnder = (x) => 1.62 + 0.25 * Math.min(x - EXT.x1, EXT2.x0 - x);
const PW = { x0: -0.2, x1: 0.2 };                                             // plumbing wall
const ST = { r: 0.13, ri: 0.115 };                                            // main stack
const VT = { r: 0.18, ri: 0.162, inc0: 1.95, inc1: 2.13, top: 2.9, frost: 2.62 };
// sink trap: inlet leg at X 0.8, outlet leg at X 0.54, bend radius 0.13, arm centre line at the crown Y -0.12
const TRAP = { x: 0.8, xo: 0.54, R: 0.13, r: 0.07, ri: 0.058, yArm: -0.12, yBot: -0.556 };
const WEIR = TRAP.yArm - TRAP.ri;                 // -0.178, the lowest point of the crown, where water spills over
const DIP = TRAP.yBot + TRAP.ri;                  // -0.498, the top of the dip at the bottom of the bend
const MM = (WEIR - DIP) / 50;                     // drawn units per mm of seal: 50 mm is drawn 0.32 units deep
const ARM_END = { x: ST.r, y: -0.15 };
// the valve sits well above the trap arm, on a riser from a tee set back from the trap's crown toward the wall
const AAV = { x: 0.29, y0: 0.045, y1: 0.13, r: 0.06 };
const BASIN = { x: 0.8, top: 0.18, bot: -0.04 };
const SPOUT_Z = -0.2;                                                         // where the faucet's spout ends, over the basin
const TOILET = { x: -0.86, flange: -0.675, wye: -1.18 };
const CLEAN = { y: -2.7 };
const FD = { x: -2.2, xo: -2.4, R: 0.1, r: 0.06, ri: 0.048, yArm: -3.45, yBot: -3.666 };   // floor drain trap
const DRAIN_PTS = [[0, SLAB.top, 0], [0, -3.8, 0], [X_OUT, -3.95, 0]];         // stack foot, sweep, building drain
const drainY = (x) => -3.8 - (-x / -X_OUT) * 0.15;                            // centre line height along the run
const FD_ARM = [[FD.xo, FD.yArm, 0], [-2.62, FD.yArm, 0], [-2.8, drainY(-2.8) + 0.14, 0]];
const WYE = { x0: -3.2, x1: -2.52, t: 0.06, bead: 0.095 };                      // the wye on the building drain: run, wall, bead

const COLOUR = {
  soil: 0x9a8a78, gravel: 0xb7b2a7, concrete: 0xd9d5cc, grass: 0x8aa570, wood: 0xd8bc90, woodDark: 0xc4a678,
  shingle: 0x9b958c, insulation: 0xead8b4, drywall: 0xeeeae2, frost: 0xb9d9ee, vanity: 0xd9cdb8,
};

// camera presets: the same viewing angle everywhere, only the target and zoom change
const view = (x, y, zoom) => ({ position: [x + 2.1, y + 1.9, 10], target: [x, y, -0.5], zoom });
const CAMERA_PRESETS = {
  hero: view(-0.55, -1.4, 0.42),
  sink: view(-1.3, -0.15, 0.87),
  seal: view(-1.5, -0.1, 0.98),
  drain: view(-1.35, -2.35, 0.65),
  vent: view(-0.55, -1.4, 0.43),
  suction: view(0.0, 0.5, 0.65),
  problems: view(-0.55, -1.4, 0.42),
  tryit: view(-0.85, -1.4, 0.43),
};

/* ------------------------------------------------------------------ geometry helpers */

function earth(geo, hex, edge = 30) {
  const mat = new THREE.MeshStandardMaterial({ color: hex, roughness: 0.92, metalness: 0, polygonOffset: true, polygonOffsetFactor: 1, polygonOffsetUnits: 1 });
  mat.userData.lockColor = true;
  const m = new THREE.Mesh(geo, mat);
  m.castShadow = true; m.receiveShadow = true;
  addArchitecturalEdges(m, edge);
  return m;
}
const earthBox = (x0, x1, y0, y1, z0, z1, hex) => {
  const m = earth(new THREE.BoxGeometry(x1 - x0, y1 - y0, z1 - z0), hex);
  m.position.set((x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2);
  return m;
};
// a solid running back from z1 to z0 whose face is the polygon `pts` ([x, y] corners)
function prism(pts, z0, z1, hex) {
  const g = new THREE.ExtrudeGeometry(new THREE.Shape(pts.map(([x, y]) => new THREE.Vector2(x, y))), { depth: z1 - z0, bevelEnabled: false });
  g.translate(0, 0, z0);
  return earth(g, hex);
}
// A horizontal layer from x0 to x1 and y0 to y1, running back from the cut plane, with half-round notches at
// the cut plane where a vertical pipe passes through it.
function layerGeo(x0, x1, y0, y1, notches = [], depth = DEPTH) {
  const s = new THREE.Shape();
  s.moveTo(x0, 0);
  [...notches].sort((a, b) => a.x - b.x).forEach(({ x, r }) => { s.lineTo(x - r, 0); s.absarc(x, 0, r, Math.PI, 0, true); });
  s.lineTo(x1, 0); s.lineTo(x1, depth); s.lineTo(x0, depth); s.closePath();
  const g = new THREE.ExtrudeGeometry(s, { depth: y1 - y0, bevelEnabled: false, curveSegments: 32 });
  g.rotateX(-Math.PI / 2);   // shape (x, s) extruded by e  ->  world (x, e, -s)
  g.translate(0, y0, 0);
  return g;
}

// Section shading for the cut faces, drawn on small canvases the way an architect hatches a cut drawing.
const SECTION = {
  concrete: { base: "#e1ded6", ink: "#9f9a90", scale: 0.6 },
  soil: { base: "#a8957f", ink: "#76644f", scale: 0.5 },
  gravel: { base: "#c7c2b7", ink: "#858075", scale: 0.4 },
  batt: { base: "#ecdcbc", ink: "#b39b72", scale: 0.22 },
  drywall: { base: "#efebe3", ink: "#c9c2b5", scale: 0.4 },
};
const tileCache = {};
function hatchTile(kind) {
  if (kind in tileCache) return tileCache[kind];
  if (typeof document === "undefined") return (tileCache[kind] = null);
  const S = SECTION[kind], N = 128;
  const c = document.createElement("canvas"); c.width = c.height = N;
  const g = c.getContext("2d");
  let seed = 9;
  const rnd = () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; };
  g.fillStyle = S.base; g.fillRect(0, 0, N, N);
  g.strokeStyle = S.ink; g.fillStyle = S.ink; g.lineWidth = 1.6;
  if (kind === "concrete" || kind === "drywall") {
    for (let i = 0; i < (kind === "concrete" ? 70 : 40); i++) { g.beginPath(); g.arc(rnd() * N, rnd() * N, 0.8 + rnd() * 1.2, 0, Math.PI * 2); g.fill(); }
    if (kind === "concrete") for (let i = 0; i < 9; i++) {
      const x = rnd() * N, y = rnd() * N, r = 3 + rnd() * 3, a = rnd() * 6;
      g.beginPath(); for (let k = 0; k < 3; k++) g.lineTo(x + r * Math.cos(a + k * 2.1), y + r * Math.sin(a + k * 2.1)); g.closePath(); g.stroke();
    }
  } else if (kind === "soil") {
    for (let x = -N; x < N * 2; x += 18) { g.beginPath(); g.moveTo(x, N); g.lineTo(x + N, 0); g.stroke(); }
    for (let i = 0; i < 40; i++) { g.beginPath(); g.arc(rnd() * N, rnd() * N, 1.1, 0, Math.PI * 2); g.fill(); }
  } else if (kind === "gravel") {
    for (let i = 0; i < 26; i++) { g.beginPath(); g.ellipse(rnd() * N, rnd() * N, 4 + rnd() * 4, 3 + rnd() * 3, rnd() * 3, 0, Math.PI * 2); g.stroke(); }
  } else if (kind === "batt") {
    g.lineWidth = 2; g.beginPath();
    for (let k = 0; k <= 16; k++) { const x = (k / 16) * N; g.lineTo(x, k % 2 ? N * 0.15 : N * 0.85); }
    g.stroke();
  }
  return (tileCache[kind] = c);
}
const texCache = {};
function sectionMaterial(kind) {
  if (!(kind in texCache)) {
    const c = hatchTile(kind);
    let t = null;
    if (c) {
      t = new THREE.CanvasTexture(c);
      t.wrapS = t.wrapT = THREE.RepeatWrapping;
      t.colorSpace = THREE.SRGBColorSpace;
      t.repeat.set(1 / SECTION[kind].scale, 1 / SECTION[kind].scale);
    }
    texCache[kind] = t;
  }
  const t = texCache[kind];
  const m = new THREE.MeshStandardMaterial({ color: t ? 0xffffff : new THREE.Color(SECTION[kind].base).getHex(), map: t, roughness: 0.95, metalness: 0, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2 });
  m.userData.lockColor = true;
  return m;
}
// a section face: the polygon `pts` ([x, y] corners) in the cut plane, or ([-z, y] corners) on the right-hand
// cut at X_IN. Texture coordinates are world units, so neighbouring faces line up.
function cutFace(pts, kind, side = "front", z = 0.003) {
  const g = new THREE.ShapeGeometry(new THREE.Shape(pts.map(([a, y]) => new THREE.Vector2(a, y))));
  if (side === "front") g.translate(0, 0, z);
  else { g.rotateY(Math.PI / 2); g.translate(X_IN + 0.003, 0, 0); }
  const m = new THREE.Mesh(g, sectionMaterial(kind));
  m.receiveShadow = true;
  return m;
}
const rect = (x0, x1, y0, y1) => [[x0, y0], [x1, y0], [x1, y1], [x0, y1]];

// straight runs joined by rounded elbows
function elbowPath(pts, rad = 0.2) {
  const P = pts.map((p) => new THREE.Vector3(p[0], p[1], p[2] ?? 0));
  const path = new THREE.CurvePath();
  let prev = P[0];
  for (let i = 1; i < P.length - 1; i++) {
    const r = Math.min(rad, P[i].distanceTo(P[i - 1]) * 0.5, P[i].distanceTo(P[i + 1]) * 0.5);
    const a = P[i].clone().add(P[i - 1].clone().sub(P[i]).setLength(r));
    const b = P[i].clone().add(P[i + 1].clone().sub(P[i]).setLength(r));
    path.add(new THREE.LineCurve3(prev, a));
    path.add(new THREE.QuadraticBezierCurve3(a, P[i], b));
    prev = b;
  }
  path.add(new THREE.LineCurve3(prev, P[P.length - 1]));
  return path;
}
const samples = (pts, rad, n, dz = 0, dy = 0) => elbowPath(pts, rad).getSpacedPoints(n).map((v) => [v.x, v.y + dy, v.z + dz]);

// The back half of a pipe whose centre line runs in the cut plane (Z 0): the half behind the plane, with its
// cut faces, its inner wall and both ends shown.
function halfPipeGeo(curve, rO, rI, n = 48, m = 16) {
  const pos = [], idx = [];
  const ring = (c, t, r, j) => {
    const nrm = new THREE.Vector3(-t.y, t.x, 0).normalize();
    const phi = Math.PI + (j / m) * Math.PI;
    return c.clone().addScaledVector(nrm, r * Math.cos(phi)).add(new THREE.Vector3(0, 0, r * Math.sin(phi)));
  };
  const C = [], T = [];
  for (let i = 0; i <= n; i++) { C.push(curve.getPointAt(i / n)); T.push(curve.getTangentAt(i / n)); }
  const grid = (fn, rows, cols) => {
    const start = pos.length / 3;
    for (let i = 0; i <= rows; i++) for (let j = 0; j <= cols; j++) { const p = fn(i, j); pos.push(p.x, p.y, p.z); }
    for (let i = 0; i < rows; i++) for (let j = 0; j < cols; j++) {
      const a = start + i * (cols + 1) + j, b = a + cols + 1;
      idx.push(a, b, a + 1, a + 1, b, b + 1);
    }
  };
  grid((i, j) => ring(C[i], T[i], rO, j), n, m);
  grid((i, j) => ring(C[i], T[i], rI, j), n, m);
  [0, m].forEach((j) => grid((i, k) => ring(C[i], T[i], k ? rO : rI, j), n, 1));
  [0, n].forEach((i) => grid((k, j) => ring(C[i], T[i], k ? rO : rI, j), 1, m));
  const g = new THREE.BufferGeometry();
  g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3));
  g.setIndex(idx);
  g.computeVertexNormals();
  return g;
}
const PIPE_O = { roughness: 0.45, side: THREE.DoubleSide };
const halfPipe = (pts, rO, rI, tone = "clayLight", rad = 0.2, n = 48) =>
  solid(halfPipeGeo(elbowPath(pts, rad), rO, rI, n), tone, PIPE_O, 30);

// A shape turned about the Y axis, keeping only the half behind the cut plane, with its two cut faces filled.
// `profile` is a closed loop of [radius, y] points.
function halfLathe(profile, tone = "clayLight", o = {}, segs = 40) {
  const g = new THREE.Group();
  const mat = new THREE.LatheGeometry(profile.map(([r, y]) => new THREE.Vector2(r, y)), segs, Math.PI / 2, Math.PI);
  g.add(solid(mat, tone, { side: THREE.DoubleSide, ...o }, 40));
  [1, -1].forEach((s) => {
    const cap = new THREE.ShapeGeometry(new THREE.Shape(profile.map(([r, y]) => new THREE.Vector2(s * r, y))));
    g.add(solid(cap, tone, { side: THREE.DoubleSide, ...o }, 40));
  });
  return g;
}
// a ring (pipe hub, collar, coupling) round a vertical pipe at x, from y0 to y1
const ringY = (x, y0, y1, rO, rI, tone = "clayMid") => {
  const g = halfLathe([[rI, y0], [rO, y0], [rO, y1], [rI, y1]], tone);
  g.position.x = x;
  return g;
};
// the same ring round a horizontal pipe, centred at (x, y), from x0 to x1 along X
const ringX = (x0, x1, y, rO, rI, tone = "clayMid") => {
  const g = halfLathe([[rI, x0], [rO, x0], [rO, x1], [rI, x1]], tone);
  g.rotation.z = -Math.PI / 2;     // the lathe's Y axis now points along +X; Z is unchanged
  g.position.y = y;
  return g;
};

// keeps a part's own colours when it is in focus (glass, water)
const lockMat = (m) => { m.userData.lockColor = true; return m; };
const waterMat = (opacity = 0.88) => {
  const m = new THREE.MeshStandardMaterial({ color: FLOW.drain, roughness: 0.2, metalness: 0, transparent: true, opacity, side: THREE.DoubleSide, depthWrite: false });
  m.userData.lockColor = true; m.userData.baseOpacity = opacity; m.userData.baseTransparent = true;
  return m;
};

/* ------------------------------------------------------------------ trap water that follows the model */

// the centre line of a P-trap, from the bottom of its inlet leg round the bend and up to the crown
function trapCurvePoints(xIn, xOut, yTop, yBot, yArm, R, n = 90) {
  return elbowPath([[xIn, yTop, 0], [xIn, yBot, 0], [xOut, yBot, 0], [xOut, yArm, 0], [xOut - 0.12, yArm, 0]], R).getSpacedPoints(n);
}
// the water standing in a trap: inlet side up to lvlIn, outlet side up to lvlOut
function trapWaterGeo(pts, lvlIn, lvlOut, ri) {
  let iBot = 0;
  pts.forEach((p, i) => { if (p.y < pts[iBot].y - 1e-6) iBot = i; });
  const out = [];
  const lerpAt = (a, b, lvl) => a.clone().lerp(b, (lvl - a.y) / (b.y - a.y || 1e-6));
  for (let i = 0; i <= iBot; i++) {
    if (pts[i].y > lvlIn) continue;
    if (!out.length && i > 0) out.push(lerpAt(pts[i - 1], pts[i], lvlIn));
    out.push(pts[i].clone());
  }
  for (let i = iBot + 1; i < pts.length; i++) {
    if (pts[i].y > lvlOut) { out.push(lerpAt(pts[i - 1], pts[i], lvlOut)); break; }
    out.push(pts[i].clone());
  }
  if (out.length < 2) { const b = pts[iBot]; out.splice(0, out.length, b.clone().add(new THREE.Vector3(0.01, 0, 0)), b.clone().add(new THREE.Vector3(-0.01, 0, 0))); }
  const curve = new THREE.CatmullRomCurve3(out, false, "centripetal");
  return halfPipeGeo(curve, ri - 0.004, 0.0005, 40, 12);
}

/* ------------------------------------------------------------------ the shaded cut face below the main floor */

// Soil, footing, foundation wall, gravel and slab share one painted face in the cut plane, with the pipes that
// cross it (the stack foot, the building drain and the floor drain) left open, so their cut halves show.
const BG = { x0: X_OUT, x1: X_IN, y0: SOIL_BOT, y1: FW.top, ppu: 160 };
// the soil between the two footings, under the gravel
const INNER_SOIL = [[FOOT.x1, SOIL_BOT], [FOOT2.x0, SOIL_BOT], [FOOT2.x0, FOOT.y1], [FW2.x0, FOOT.y1], [FW2.x0, GRAVEL_BOT], [FW.x1, GRAVEL_BOT], [FW.x1, FOOT.y1], [FOOT.x1, FOOT.y1]];
function belowGradeFace() {
  if (typeof document === "undefined") return null;
  const W = Math.round((BG.x1 - BG.x0) * BG.ppu), H = Math.round((BG.y1 - BG.y0) * BG.ppu);
  const c = document.createElement("canvas"); c.width = W; c.height = H;
  const g = c.getContext("2d");
  const px = (x) => (x - BG.x0) * BG.ppu, py = (y) => (BG.y1 - y) * BG.ppu;
  const poly = (pts, kind) => {
    const pat = g.createPattern(hatchTile(kind), "repeat");
    const s = (BG.ppu * SECTION[kind].scale) / 128;
    if (pat.setTransform) pat.setTransform(new DOMMatrix().scale(s, s));
    g.fillStyle = pat;
    g.beginPath(); pts.forEach(([x, y], i) => (i ? g.lineTo(px(x), py(y)) : g.moveTo(px(x), py(y)))); g.closePath(); g.fill();
    g.strokeStyle = "rgba(90,80,70,0.55)"; g.lineWidth = 2; g.stroke();
  };
  poly([[X_OUT, SOIL_BOT], [FOOT.x0, SOIL_BOT], [FOOT.x0, FOOT.y1], [FW.x0, FOOT.y1], [FW.x0, GRADE], [X_OUT, GRADE]], "soil");
  poly(INNER_SOIL, "soil");
  poly([[FW2.x1, GRADE], [X_IN, GRADE], [X_IN, SOIL_BOT], [FOOT2.x1, SOIL_BOT], [FOOT2.x1, FOOT.y1], [FW2.x1, FOOT.y1]], "soil");
  poly([[FOOT.x0, SOIL_BOT], [FOOT.x1, SOIL_BOT], [FOOT.x1, FOOT.y1], [FOOT.x0, FOOT.y1]], "soil");
  poly([[FOOT2.x0, SOIL_BOT], [FOOT2.x1, SOIL_BOT], [FOOT2.x1, FOOT.y1], [FOOT2.x0, FOOT.y1]], "soil");
  poly(rect(FOOT.x0, FOOT.x1, FOOT.y0, FOOT.y1), "concrete");
  poly(rect(FOOT2.x0, FOOT2.x1, FOOT.y0, FOOT.y1), "concrete");
  poly(rect(FW.x0, FW.x1, FW.bot, FW.top), "concrete");
  poly(rect(FW2.x0, FW2.x1, FW.bot, FW.top), "concrete");
  poly(rect(FW.x1, FW2.x0, GRAVEL_BOT, SLAB.bot), "gravel");
  poly(rect(FW.x1, FW2.x0, SLAB.bot, SLAB.top), "concrete");
  // open the pipes
  g.globalCompositeOperation = "destination-out";
  g.lineCap = "butt"; g.lineJoin = "round"; g.strokeStyle = "#000";
  const stroke = (pts, rad, r) => {
    const p = elbowPath(pts, rad).getSpacedPoints(160);
    g.lineWidth = 2 * r * BG.ppu;
    g.beginPath(); p.forEach((v, i) => (i ? g.lineTo(px(v.x), py(v.y)) : g.moveTo(px(v.x), py(v.y)))); g.stroke();
  };
  stroke([[0, SLAB.top + 0.05, 0], ...DRAIN_PTS.slice(1)], 0.3, ST.r + 0.006);
  stroke([[FD.x, SLAB.top + 0.05, 0], [FD.x, FD.yBot, 0], [FD.xo, FD.yBot, 0], [FD.xo, FD.yArm, 0], ...FD_ARM.slice(1)], FD.R, FD.r + 0.005);
  // and round the wye on the building drain and the socket the floor-drain arm plugs into, so both fittings show
  stroke([[WYE.x0, drainY(WYE.x0), 0], [WYE.x1, drainY(WYE.x1), 0]], 0.01, ST.r + WYE.t + 0.004);
  {
    const e = new THREE.Vector3(...FD_ARM[2]), dir = e.clone().sub(new THREE.Vector3(...FD_ARM[1])).normalize();
    stroke([e.clone().addScaledVector(dir, -0.2).toArray(), e.clone().addScaledVector(dir, 0.03).toArray()], 0.01, FD.r + WYE.t + 0.004);
  }
  g.fillStyle = "#000"; g.fillRect(px(FD.x - 0.125), py(SLAB.top + 0.02), 0.25 * BG.ppu, (SLAB.top + 0.02 - SLAB.bot - 0.05) * BG.ppu);
  g.globalCompositeOperation = "source-over";
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 4;
  const mat = new THREE.MeshStandardMaterial({ map: t, roughness: 0.95, metalness: 0, alphaTest: 0.5, transparent: false, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2 });
  mat.userData.lockColor = true;
  const m = new THREE.Mesh(new THREE.PlaneGeometry(BG.x1 - BG.x0, BG.y1 - BG.y0), mat);
  m.position.set((BG.x0 + BG.x1) / 2, (BG.y0 + BG.y1) / 2, 0.003);
  m.receiveShadow = true;
  return m;
}

/* ------------------------------------------------------------------ scene */

export function mount(canvas, ctx = {}) {
  let theme = ctx.theme === "dark" ? "dark" : "light";
  const stage = createStudioStage(canvas, {
    theme,
    frustumSize: 5.0,
    cameraPresets: CAMERA_PRESETS,
    initialCamera: "hero",
    pixelRatioCap: 2,
  });
  const ground0 = baseMount({ y: SOIL_BOT - 0.02, radius: 5.4 });
  ground0.position.x = -0.7;
  stage.root.add(ground0);
  const house = new THREE.Group(); house.name = "house";      // the setting: not a part, never dimmed or hidden
  stage.root.add(house);

  /* ---------------------------------------------------------------- ground, footing, foundation wall, slab */
  const face = belowGradeFace();
  if (face) house.add(face);
  const back = -0.22;      // blocks crossed by pipes start just behind the pipes, under the painted face
  house.add(prism([[X_OUT, -3.6], [FW.x0, -3.6], [FW.x0, GRADE], [X_OUT, GRADE]], -DEPTH - 0.25, 0, COLOUR.soil));
  house.add(prism([[X_OUT, SOIL_BOT], [FOOT.x0, SOIL_BOT], [FOOT.x0, FOOT.y1], [FW.x0, FOOT.y1], [FW.x0, -3.6], [X_OUT, -3.6]], -DEPTH - 0.25, back, COLOUR.soil));
  house.add(earthBox(X_OUT, FW.x0, GRADE, GRADE + 0.04, -DEPTH - 0.25, 0, COLOUR.grass));
  house.add(earthBox(FOOT.x0, FOOT.x1, FOOT.y0, FOOT.y1, -DEPTH - 0.25, 0, COLOUR.concrete));
  house.add(earthBox(FW.x0, FW.x1, FW.split, FW.top, -DEPTH - 0.25, 0, COLOUR.concrete));
  house.add(earthBox(FW.x0, FW.x1, FW.bot, FW.split, -DEPTH - 0.25, back, COLOUR.concrete));
  house.add(prism(INNER_SOIL, -DEPTH, back, COLOUR.soil));
  house.add(earth(layerGeo(FW.x1, FW2.x0, GRAVEL_BOT, SLAB.bot, [{ x: 0, r: ST.r + 0.006 }, { x: FD.x, r: FD.r + 0.005 }]), COLOUR.gravel));
  house.add(earth(layerGeo(FW.x1, FW2.x0, SLAB.bot, SLAB.top, [{ x: 0, r: ST.r + 0.006 }, { x: FD.x, r: 0.125 }]), COLOUR.concrete));
  // the basement's back wall
  house.add(earthBox(FW.x1, FW2.x0, SLAB.top, J1.bot, -DEPTH - 0.2, -DEPTH, COLOUR.concrete));
  // the right-hand foundation wall, footing, soil and grass outside it
  house.add(prism([[FW2.x1, GRADE], [X_IN, GRADE], [X_IN, SOIL_BOT], [FOOT2.x1, SOIL_BOT], [FOOT2.x1, FOOT.y1], [FW2.x1, FOOT.y1]], -DEPTH - 0.25, 0, COLOUR.soil));
  house.add(earthBox(FW2.x1, X_IN, GRADE, GRADE + 0.04, -DEPTH - 0.25, 0, COLOUR.grass));
  house.add(earthBox(FOOT2.x0, FOOT2.x1, FOOT.y0, FOOT.y1, -DEPTH - 0.25, 0, COLOUR.concrete));
  house.add(earthBox(FW2.x0, FW2.x1, FW.bot, FW.top, -DEPTH - 0.25, 0, COLOUR.concrete));
  // the cut face where the drawing ends on the right, outside the house
  house.add(cutFace(rect(0, DEPTH + 0.25, SOIL_BOT, GRADE), "soil", "side"));

  /* ---------------------------------------------------------------- main floor framing, outside wall, back wall */
  house.add(earthBox(FW.x0, FW.x0 + 0.25, FW.top, J1.bot, -DEPTH - 0.2, 0, COLOUR.woodDark));        // sill plate
  house.add(earthBox(FW.x0, FW.x0 + 0.05, J1.bot, J1.top, -DEPTH - 0.2, 0, COLOUR.wood));             // rim joist
  [-3.3, -2.7, -2.1, -1.5, -0.95, 0.35, 0.95, 1.55, 2.15].forEach((x) =>
    house.add(earthBox(x - 0.03, x + 0.03, J1.bot, J1.top, -DEPTH - 0.2, 0.002, COLOUR.wood)));       // floor joists, cut
  house.add(earthBox(FW2.x1 - 0.25, FW2.x1, FW.top, J1.bot, -DEPTH - 0.2, 0, COLOUR.woodDark));      // sill plate, right
  house.add(earthBox(FW2.x1 - 0.05, FW2.x1, J1.bot, J1.top, -DEPTH - 0.2, 0, COLOUR.wood));           // rim joist, right
  house.add(earth(layerGeo(FW.x0, EXT2.x1, J1.top, FLOOR1, [{ x: TOILET.flange, r: 0.105 }, { x: 0, r: ST.r + 0.006 }], DEPTH + 0.2), COLOUR.woodDark)); // subfloor
  // the two outside walls: drywall, insulation shown as a cut batt, and siding outside
  [[EXT.x0, EXT.x1, EXT.x0 - 0.04], [EXT2.x0, EXT2.x1, EXT2.x1]].forEach(([x0, x1, xs]) => {
    house.add(earthBox(x0, x1, FLOOR1, CEIL.y1, -DEPTH - 0.2, 0, COLOUR.drywall));
    house.add(cutFace(rect(x0 + 0.015, x1 - 0.015, FLOOR1 + 0.04, CEIL.y1 - 0.04), "batt"));
    house.add(earthBox(xs, xs + 0.04, GRADE + 0.06, CEIL.y1 + 0.06, -DEPTH - 0.2, 0, COLOUR.woodDark)); // siding
  });
  house.add(earthBox(EXT.x1, EXT2.x0, FLOOR1, CEIL.y0, -DEPTH - 0.06, -DEPTH, COLOUR.drywall));      // main floor back wall
  house.add(earthBox(EXT.x1, EXT2.x0, FLOOR1, FLOOR1 + 0.08, -DEPTH, -DEPTH + 0.02, COLOUR.woodDark)); // baseboard

  /* ---------------------------------------------------------------- the plumbing wall the stack runs in */
  const pwall = new THREE.Group();
  pwall.add(earthBox(PW.x0, PW.x0 + 0.02, FLOOR1 + 0.04, CEIL.y0, -DEPTH, 0, COLOUR.drywall));       // drywall, toilet side
  const armHole = { y0: ARM_END.y - 0.085, y1: TRAP.yArm + 0.085, z: -0.09 };
  pwall.add(earthBox(PW.x1 - 0.02, PW.x1, FLOOR1 + 0.04, CEIL.y0, -DEPTH, armHole.z, COLOUR.drywall));  // drywall, sink side
  pwall.add(earthBox(PW.x1 - 0.02, PW.x1, FLOOR1 + 0.04, armHole.y0, armHole.z, 0, COLOUR.drywall));
  pwall.add(earthBox(PW.x1 - 0.02, PW.x1, armHole.y1, CEIL.y0, armHole.z, 0, COLOUR.drywall));
  pwall.add(earth(layerGeo(PW.x0, PW.x1, FLOOR1, FLOOR1 + 0.04, [{ x: 0, r: ST.r + 0.004 }]), COLOUR.wood));     // bottom plate
  pwall.add(earth(layerGeo(PW.x0, PW.x1, CEIL.y0 - 0.04, CEIL.y0, [{ x: 0, r: ST.r + 0.004 }]), COLOUR.wood));   // top plate
  [-0.55, -1.05].forEach((z) => pwall.add(earthBox(PW.x0 + 0.02, PW.x1 - 0.02, FLOOR1 + 0.04, CEIL.y0 - 0.04, z - 0.03, z + 0.03, COLOUR.wood))); // studs
  house.add(pwall);

  /* ---------------------------------------------------------------- ceiling, attic insulation and roof */
  house.add(earth(layerGeo(EXT.x1, EXT2.x0, CEIL.y0, CEIL.y1, [{ x: 0, r: ST.r + 0.006 }], DEPTH), COLOUR.drywall));
  [-3.3, -2.7, -2.1, -1.5, -0.9, -0.35, 0.35, 0.95, 1.55, 2.15].forEach((x) =>
    house.add(earthBox(x - 0.03, x + 0.03, CEIL.y1, Math.min(CEIL.joist, roofUnder(x) - 0.03), -DEPTH, 0.004, COLOUR.wood)));
  {
    const top = (x) => Math.min(1.74, roofUnder(x) - 0.025);
    const band = (x0, x1) => {
      const pts = [[x0, CEIL.y1], [x1, CEIL.y1]];
      for (let k = 12; k >= 0; k--) { const x = x0 + ((x1 - x0) * k) / 12; pts.push([x, top(x)]); }
      return pts;
    };
    house.add(prism(band(EXT.x1, EXT2.x0), -DEPTH, -0.17, COLOUR.insulation));
    [[EXT.x1, -0.17], [0.17, EXT2.x0]].forEach(([a, b]) => {
      house.add(prism(band(a, b), -0.17, 0, COLOUR.insulation));
      house.add(cutFace(band(a, b), "batt", "front", 0.001));
    });
  }
  {
    // roof: sheathing and shingles, cut at the plane, with the gap round the vent pipe filled behind the pipe
    const roofPoly = (x0, x1, y0off, y1off) => {
      const xs = [x0]; if (x0 < RIDGE && x1 > RIDGE) xs.push(RIDGE); xs.push(x1);
      return [...xs.map((x) => [x, roofUnder(x) + y0off]), ...xs.reverse().map((x) => [x, roofUnder(x) + y1off])];
    };
    const roofPart = (x0, x1, z0, z1) => {
      house.add(prism(roofPoly(x0, x1, 0, 0.04), z0, z1, COLOUR.wood));
      house.add(prism(roofPoly(x0, x1, 0.04, ROOF_T), z0, z1, COLOUR.shingle));
    };
    roofPart(EAVE, -0.19, -DEPTH - 0.25, 0);
    roofPart(0.19, EAVE2, -DEPTH - 0.25, 0);
    roofPart(-0.19, 0.19, -DEPTH - 0.25, -0.21);
    [EAVE - 0.03, EAVE2].forEach((x) =>
      house.add(earthBox(x, x + 0.03, roofUnder(x + 0.015) - 0.12, roofUnder(x + 0.015) + ROOF_T, -DEPTH - 0.25, 0, COLOUR.woodDark))); // fascias
    // Each wall's top plate and the raised heel of the roof framing above it, so the roof bears on both walls.
    [[EXT.x0, EXT.x1], [EXT2.x0, EXT2.x1]].forEach(([a, b]) => {
      house.add(prism([[a, CEIL.y1], [b, CEIL.y1], [b, roofUnder(b) + 0.002], [a, roofUnder(a) + 0.002]], -DEPTH - 0.2, 0, COLOUR.woodDark));
    });
    // Two roof trusses behind the cut: a king post at the ridge and a web down to each side.
    const beam = (a, b, z) => {
      const A = new THREE.Vector2(...a), B = new THREE.Vector2(...b), L = A.distanceTo(B);
      const m = earth(new THREE.BoxGeometry(L, 0.05, 0.05), COLOUR.wood, 20);
      m.position.set((A.x + B.x) / 2, (A.y + B.y) / 2, z);
      m.rotation.z = Math.atan2(B.y - A.y, B.x - A.x);
      return m;
    };
    [-0.55, -1.15].forEach((z) => {
      const foot = CEIL.y1 + 0.03;
      house.add(beam([RIDGE, foot], [RIDGE, roofUnder(RIDGE) - 0.01], z));
      house.add(beam([RIDGE, foot], [RIDGE - 1.6, roofUnder(RIDGE - 1.6) - 0.02], z));
      house.add(beam([RIDGE, foot], [RIDGE + 1.6, roofUnder(RIDGE + 1.6) - 0.02], z));
      house.add(beam([EXT.x1, foot], [EXT2.x0, foot], z));
    });
  }

  /* ---------------------------------------------------------------- vanity (furniture, part of the setting) */
  const VAN = { x0: PW.x1, x1: 1.32, y0: -0.66, top: 0.06, z0: -0.48 };
  house.add(earthBox(VAN.x0, VAN.x1, FLOOR1, VAN.y0 - 0.02, VAN.z0, -0.06, COLOUR.woodDark));          // toe kick base
  house.add(earthBox(VAN.x0, VAN.x1, VAN.y0 - 0.02, VAN.y0, VAN.z0, 0, COLOUR.vanity));                // bottom board
  house.add(earthBox(VAN.x0, VAN.x1, VAN.y0, VAN.top, VAN.z0, VAN.z0 + 0.02, COLOUR.vanity));          // side board
  house.add(earthBox(VAN.x1 - 0.025, VAN.x1, VAN.y0, VAN.top, VAN.z0, 0, COLOUR.vanity));              // door, seen edge on
  house.add(earthBox(VAN.x1, VAN.x1 + 0.012, VAN.y0 + 0.35, VAN.y0 + 0.5, -0.2, -0.16, COLOUR.woodDark)); // door handle
  house.add(earth(layerGeo(VAN.x0, VAN.x1 + 0.03, VAN.top, BASIN.top, [{ x: BASIN.x, r: 0.335 }], 0.52), 0xe6e1d8)); // counter

  /* ---------------------------------------------------------------- sink: basin, faucet, tailpiece */
  const sink = new THREE.Group(); sink.name = "part_sink";
  sink.add(halfLathe([[0.33, BASIN.top], [0.3, BASIN.top - 0.06], [0.22, BASIN.bot + 0.03], [0.07, BASIN.bot], [0.05, BASIN.bot], [0.05, BASIN.bot + 0.025], [0.2, BASIN.bot + 0.055], [0.29, BASIN.top - 0.05], [0.31, BASIN.top - 0.005]], "clayLight", { roughness: 0.3 }));
  sink.children[sink.children.length - 1].position.x = BASIN.x;
  sink.add(halfPipe([[BASIN.x, BASIN.bot, 0], [BASIN.x, -0.31, 0]], 0.055, 0.045, "clayLight"));      // tailpiece
  sink.add(ringY(BASIN.x, BASIN.bot - 0.01, BASIN.bot + 0.03, 0.07, 0.045, "clayMid"));                 // drain flange
  {
    // faucet on the deck behind the basin, whole (it stands behind the cut), its spout reaching over the basin
    const fz = -0.43, fx = BASIN.x;
    const body = solid(new THREE.CylinderGeometry(0.035, 0.045, 0.16, 20), "clayMid", { roughness: 0.25, metalness: 0.4 });
    body.position.set(fx, BASIN.top + 0.08, fz);
    const spout = solid(new THREE.TubeGeometry(elbowPath([[fx, BASIN.top + 0.15, fz], [fx, BASIN.top + 0.24, fz], [fx, BASIN.top + 0.24, SPOUT_Z], [fx, BASIN.top + 0.18, SPOUT_Z]], 0.08), 30, 0.022, 10, false), "clayMid", { roughness: 0.25, metalness: 0.4 });
    const handle = solid(new THREE.BoxGeometry(0.13, 0.03, 0.03), "clayMid", { roughness: 0.25, metalness: 0.4 });
    handle.position.set(fx + 0.09, BASIN.top + 0.12, fz);
    sink.add(body, spout, handle);
  }
  stage.registerPart("sink", sink, { anchor: [BASIN.x + 0.3, BASIN.top + 0.01, -0.02], accent: "teal" });

  /* ---------------------------------------------------------------- P-trap with its water seal */
  const trap = new THREE.Group(); trap.name = "part_trap";
  const trapPts = [[TRAP.x, -0.31, 0], [TRAP.x, TRAP.yBot, 0], [TRAP.xo, TRAP.yBot, 0], [TRAP.xo, TRAP.yArm, 0], [TRAP.xo - 0.1, TRAP.yArm, 0]];
  trap.add(solid(halfPipeGeo(elbowPath(trapPts, TRAP.R), TRAP.r, TRAP.ri, 90), "clayLight", PIPE_O, 30));
  trap.add(ringY(TRAP.x, -0.33, -0.28, TRAP.r + 0.02, 0.055, "clayMid"));                              // slip nut on the tailpiece
  trap.add(ringX(TRAP.xo - 0.12, TRAP.xo - 0.06, TRAP.yArm, TRAP.r + 0.02, TRAP.r - 0.005, "clayMid"));  // slip nut at the arm
  const trapCurve = trapCurvePoints(TRAP.x, TRAP.xo, -0.3, TRAP.yBot, TRAP.yArm, TRAP.R);
  const trapWater = new THREE.Mesh(trapWaterGeo(trapCurve, WEIR, WEIR, TRAP.ri), waterMat());
  trapWater.renderOrder = 3;
  trap.add(trapWater);
  stage.registerPart("trap", trap, { anchor: [TRAP.x + TRAP.r, TRAP.yBot + 0.02, 0], accent: "orange" });

  /* ---------------------------------------------------------------- trap arm into the wall */
  const arm = new THREE.Group(); arm.name = "part_trap_arm";
  arm.add(halfPipe([[TRAP.xo - 0.1, TRAP.yArm, 0], [ARM_END.x - 0.01, ARM_END.y, 0]], TRAP.r, TRAP.ri, "clayLight"));
  arm.add(ringX(PW.x1, PW.x1 + 0.015, (TRAP.yArm + ARM_END.y) / 2 + 0.005, TRAP.r + 0.05, TRAP.r, "clayLight"));   // cover plate on the wall
  stage.registerPart("trap_arm", arm, { anchor: [0.39, TRAP.yArm + TRAP.r - 0.012, 0], accent: "orange" });

  /* ---------------------------------------------------------------- air admittance valve (second variant) */
  const aav = new THREE.Group(); aav.name = "part_aav";
  const aavDisc = new THREE.Group();
  {
    const yArmAt = TRAP.yArm + ((AAV.x - (TRAP.xo - 0.1)) / (ARM_END.x - (TRAP.xo - 0.1))) * (ARM_END.y - TRAP.yArm);
    aav.add(halfPipe([[AAV.x, yArmAt + TRAP.r - 0.02, 0], [AAV.x, AAV.y0 + 0.01, 0]], 0.045, 0.036, "clayLight"));   // riser from a tee on the arm
    aav.add(ringX(AAV.x - 0.075, AAV.x + 0.075, yArmAt, TRAP.r + 0.012, TRAP.r, "clayMid"));                      // the tee's hub on the arm
    aav.add(ringY(AAV.x, AAV.y0 - 0.005, AAV.y1, AAV.r, AAV.r - 0.01, "clayMid"));                                // valve body, cut
    aav.add(ringY(AAV.x, AAV.y1, AAV.y1 + 0.012, AAV.r + 0.005, 0.001, "clayMid"));                               // cap
    aav.add(ringY(AAV.x, AAV.y0 + 0.012, AAV.y0 + 0.02, AAV.r - 0.01, 0.036, "clayDark"));                        // the seat
    aav.add(ringY(AAV.x, AAV.y1 - 0.025, AAV.y1 - 0.018, AAV.r - 0.01, AAV.r - 0.025, "clayDark"));               // vent slots ring
    const disc = ringY(0, 0, 0.008, 0.045, 0.001, "clayDark");
    aavDisc.add(disc);
    aavDisc.position.set(AAV.x, AAV.y0 + 0.02, 0);
    aav.add(aavDisc);
  }
  stage.registerPart("aav", aav, { anchor: [AAV.x - AAV.r, AAV.y1 - 0.02, 0], accent: "teal" });

  /* ---------------------------------------------------------------- toilet, with its own trap, and the closet bend */
  const toilet = new THREE.Group(); toilet.name = "part_toilet";
  {
    // bowl and pedestal turned about the bowl's centre and cut in half. On the cut face the moulded trapway
    // shows as a channel: down from the throat of the bowl, up over its weir and down to the floor outlet.
    const tx = TOILET.x;
    const prof = [[0, FLOOR1], [0.24, FLOOR1], [0.2, -0.6], [0.21, -0.5], [0.26, -0.4], [0.29, -0.33], [0.25, -0.33], [0.19, -0.4], [0.09, -0.5], [0.05, -0.6], [0, -0.61]];
    const bowl = halfLathe(prof, "clayLight", { roughness: 0.3 });
    bowl.position.x = tx;
    toilet.add(bowl);
    const chPts = [[0.03, -0.63, 0], [0.03, -0.665, 0], [0.11, -0.665, 0], [0.11, -0.52, 0], [0.185, -0.52, 0], [0.185, FLOOR1 + 0.012, 0]];
    const ch = elbowPath(chPts, 0.035).getSpacedPoints(60);
    const side = (k) => ch.map((p, i) => {
      const q = ch[Math.min(i + 1, ch.length - 1)], o = ch[Math.max(i - 1, 0)];
      const t = new THREE.Vector2(q.x - o.x, q.y - o.y).normalize();
      return new THREE.Vector2(p.x - t.y * 0.03 * k, p.y + t.x * 0.03 * k);
    });
    const outline = [...side(1), ...side(-1).reverse()];
    const chMesh = solid(new THREE.ShapeGeometry(new THREE.Shape(outline)), "clayMid", { roughness: 0.4, side: THREE.DoubleSide }, 40);
    chMesh.position.set(tx, 0, 0.002);
    toilet.add(chMesh);
    const pool = new THREE.Mesh(new THREE.CylinderGeometry(0.068, 0.05, 0.05, 28, 1, false, Math.PI / 2, Math.PI), waterMat(0.85));
    pool.position.set(tx, -0.575, 0);
    toilet.add(pool);
    const poolCut = new THREE.Mesh(new THREE.ShapeGeometry(new THREE.Shape([[-0.068, -0.55], [0.068, -0.55], [0.05, -0.6], [-0.05, -0.6]].map(([x, y]) => new THREE.Vector2(x, y)))), waterMat(0.85));
    poolCut.position.set(tx, 0, 0.003);
    toilet.add(poolCut);
    const seat = halfLathe([[0.16, -0.335], [0.305, -0.335], [0.315, -0.312], [0.3, -0.286], [0.17, -0.286]], "clayDark", { roughness: 0.35 });
    seat.position.x = tx;
    toilet.add(seat);                                                                                  // seat on the rim
    toilet.add(earthBoxTone(tx + 0.25, PW.x0 - 0.01, -0.43, -0.29, -0.2, 0, "clayLight"));             // back of the bowl the tank sits on
    toilet.add(earthBoxTone(tx + 0.22, PW.x0 - 0.01, -0.29, 0.04, -0.21, 0, "clayLight"));             // tank, cut, seated on the bowl
    toilet.add(earthBoxTone(tx + 0.21, PW.x0 - 0.005, 0.04, 0.07, -0.22, 0, "clayLight"));             // tank lid
    toilet.add(earthBoxTone(tx + 0.165, tx + 0.215, -0.286, 0.04, -0.24, 0, "clayDark"));              // seat lid, raised against the tank, cut
    toilet.add(earthBoxTone(tx + 0.15, tx + 0.215, -0.31, -0.286, -0.06, -0.01, "clayDark"));          // the seat's hinge block
    toilet.add(earthBoxTone(tx + 0.27, PW.x0 - 0.05, -0.12, -0.04, -0.15, -0.05, "clayMid"));          // flush valve float, inside
    toilet.add(earthBoxTone(tx + 0.2, tx + 0.22, -0.02, 0.0, -0.24, -0.21, "clayMid"));                // flush handle
    toilet.add(ringY(TOILET.flange, FLOOR1 - 0.02, FLOOR1 + 0.008, 0.15, 0.1, "clayMid"));             // floor flange
    toilet.add(halfPipe([[TOILET.flange, FLOOR1, 0], [TOILET.flange, TOILET.wye, 0], [-ST.r + 0.01, TOILET.wye, 0]], 0.1, 0.088, "clayLight", 0.14)); // closet bend
  }
  stage.registerPart("toilet", toilet, { anchor: [TOILET.x - 0.05, -0.55, 0.004], accent: "teal" });
  function earthBoxTone(x0, x1, y0, y1, z0, z1, tone) {
    const m = solid(new THREE.BoxGeometry(x1 - x0, y1 - y0, z1 - z0), tone, { roughness: 0.35 });
    m.position.set((x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2);
    return m;
  }

  /* ---------------------------------------------------------------- the main stack, from the basement ceiling to the attic */
  const stack = new THREE.Group(); stack.name = "part_stack";
  stack.add(halfPipe([[0, J1.bot, 0], [0, VT.inc0, 0]], ST.r, ST.ri));
  stack.add(ringY(0, -0.3, 0.02, ST.r + 0.02, ST.r - 0.002, "clayMid"));          // sanitary tee for the trap arm
  stage.registerPart("stack", stack, { anchor: [-ST.r - 0.005, 0.75, 0], accent: "orange" });

  // the plumbing wall's near face: covers the stack until the layers step takes it away
  const wallFace = new THREE.Group(); wallFace.name = "part_wall_face";
  {
    const m = new THREE.Mesh(new THREE.PlaneGeometry(PW.x1 - PW.x0, CEIL.y0 - FLOOR1 - 0.04), sectionMaterial("drywall"));
    m.material.userData.lockColor = false;
    m.position.set(0, (CEIL.y0 + FLOOR1 + 0.04) / 2, 0.012);
    wallFace.add(m);
    const edge = earthBoxTone(PW.x0, PW.x1, FLOOR1 + 0.04, CEIL.y0, 0.004, 0.012, "clayLight");
    wallFace.add(edge);
  }
  stage.registerPart("wall_face", wallFace, { anchor: [0, 0.75, 0.012], accent: "gold" });

  /* ---------------------------------------------------------------- roof vent: increaser, boot, terminal and frost */
  const roofVent = new THREE.Group(); roofVent.name = "part_roof_vent";
  roofVent.add(halfLathe([[ST.ri, VT.inc0 - 0.04], [ST.r + 0.012, VT.inc0 - 0.04], [ST.r + 0.012, VT.inc0], [VT.r + 0.012, VT.inc1 - 0.03], [VT.r + 0.012, VT.inc1 + 0.03], [VT.ri, VT.inc1 + 0.03], [VT.ri, VT.inc1], [ST.ri, VT.inc0]], "clayMid"));
  roofVent.add(halfPipe([[0, VT.inc1, 0], [0, VT.top, 0]], VT.r, VT.ri));
  {
    // flashing boot: a flat flange on the shingles and a collar round the pipe
    const slope = -Math.atan(0.25), yR = roofUnder(0) + ROOF_T;   // the stack comes through the right-hand slope
    const flange = solid(layerGeo(-0.38, 0.38, 0, 0.012, [{ x: 0, r: VT.r + 0.004 }], 0.5), "clayMid", { roughness: 0.5, metalness: 0.2 });
    const fg = new THREE.Group(); fg.add(flange); fg.rotation.z = slope; fg.position.set(0, yR, 0);
    roofVent.add(fg);
    roofVent.add(halfLathe([[VT.r + 0.002, yR - 0.06], [VT.r + 0.07, yR - 0.06], [VT.r + 0.012, yR + 0.12], [VT.r + 0.002, yR + 0.12]], "clayMid", { roughness: 0.5, metalness: 0.2 }));
  }
  // frost: a ring of ice inside the top of the pipe; its opening sets the share of the vent left open
  const frostMat = lockMat(new THREE.MeshStandardMaterial({ color: COLOUR.frost, roughness: 0.35, metalness: 0, side: THREE.DoubleSide }));
  frostMat.userData.keepDark = true;
  const frost = new THREE.Group();
  const frostMesh = new THREE.Mesh(new THREE.BufferGeometry(), frostMat);
  const frostCaps = [new THREE.Mesh(new THREE.BufferGeometry(), frostMat), new THREE.Mesh(new THREE.BufferGeometry(), frostMat)];
  frost.add(frostMesh, ...frostCaps);
  frost.traverse((o) => { if (o.isMesh) o.userData.keepDark = true; });
  roofVent.add(frost);
  const frostGeo = {};
  const setFrost = (pct) => {
    const k = Math.round(pct / 5) * 5;
    frost.visible = k < 100;
    if (!frost.visible) return;
    if (!frostGeo[k]) {
      const rIn = Math.max(0.004, VT.ri * Math.sqrt(k / 100)), rOut = VT.ri + 0.001;
      const prof = [[rIn, VT.frost + 0.06], [rOut, VT.frost], [rOut, VT.top], [VT.r + 0.012, VT.top + 0.005], [VT.r + 0.012, VT.top + 0.03], [rIn + 0.015, VT.top + 0.04], [rIn, VT.top + 0.01]];
      frostGeo[k] = {
        lathe: new THREE.LatheGeometry(prof.map(([r, y]) => new THREE.Vector2(r, y)), 36, Math.PI / 2, Math.PI),
        caps: [1, -1].map((s) => new THREE.ShapeGeometry(new THREE.Shape(prof.map(([r, y]) => new THREE.Vector2(s * r, y))))),
      };
    }
    frostMesh.geometry = frostGeo[k].lathe;
    frostCaps[0].geometry = frostGeo[k].caps[0];
    frostCaps[1].geometry = frostGeo[k].caps[1];
  };
  stage.registerPart("roof_vent", roofVent, { anchor: [VT.r + 0.01, VT.top - 0.01, 0], accent: "orange" });

  /* ---------------------------------------------------------------- the stack in the basement (part of the setting) */
  const lowStack = new THREE.Group();
  lowStack.add(halfPipe([[0, J1.bot + 0.002, 0], [0, CLEAN.y + 0.15, 0]], ST.r, ST.ri));
  lowStack.add(halfPipe([[0, CLEAN.y - 0.15, 0], [0, SLAB.top + 0.002, 0]], ST.r, ST.ri));
  lowStack.add(ringY(0, TOILET.wye - 0.14, TOILET.wye + 0.12, ST.r + 0.02, ST.r - 0.002, "clayMid"));   // wye for the toilet
  house.add(lowStack);
  // pipe clamp to the joist above, for the closet bend
  house.add(earthBoxTone(TOILET.flange - 0.005, TOILET.flange + 0.005, -1.0, TOILET.wye + 0.1, -0.13, -0.11, "clayDark"));

  /* ---------------------------------------------------------------- cleanout */
  const clean = new THREE.Group(); clean.name = "part_cleanout";
  clean.add(ringY(0, CLEAN.y - 0.17, CLEAN.y + 0.17, ST.r + 0.02, ST.ri, "clayMid"));
  clean.add(halfPipe([[ST.r - 0.01, CLEAN.y, 0], [0.32, CLEAN.y, 0]], 0.1, 0.088, "clayMid"));
  const plug = ringX(0.32, 0.36, CLEAN.y, 0.115, 0.001, "clayDark");
  clean.add(plug);
  clean.add(earthBoxTone(0.36, 0.41, CLEAN.y - 0.035, CLEAN.y + 0.035, -0.07, 0, "clayDark"));       // square nut on the plug
  stage.registerPart("cleanout", clean, { anchor: [0.41, CLEAN.y + 0.03, 0], accent: "teal" });

  /* ---------------------------------------------------------------- building drain under the slab */
  const bdrain = new THREE.Group(); bdrain.name = "part_building_drain";
  bdrain.add(halfPipe(DRAIN_PTS, ST.r, ST.ri, "clayLight", 0.3, 96));
  bdrain.add(ringX(FW.x1, FW.x1 + 0.04, drainY(FW.x1), ST.r + 0.03, ST.r, "clayMid"));                 // sleeve collar, inside
  bdrain.add(ringX(FW.x0 - 0.04, FW.x0, drainY(FW.x0), ST.r + 0.03, ST.r, "clayMid"));                 // sleeve collar, outside
  // the wye for the floor drain: a barrel round the drain with a hub at each end (its branch is drawn with the floor drain)
  bdrain.add(ringX(WYE.x0, WYE.x1, drainY((WYE.x0 + WYE.x1) / 2), ST.r + WYE.t, ST.r - 0.002, "clayMid"));
  [WYE.x0, WYE.x1 - 0.07].forEach((x) => bdrain.add(ringX(x, x + 0.07, drainY(x + 0.03), ST.r + WYE.bead, ST.r - 0.002, "clayMid")));
  {
    // The wye's own wall where the cut passes through it, drawn in the cut plane: a band above and below the
    // drain with beads at the hubs, and the two walls of the branch rising toward the floor-drain arm.
    const E = new THREE.Vector2(FD_ARM[2][0], FD_ARM[2][1]);
    const d = E.clone().sub(new THREE.Vector2(FD_ARM[1][0], FD_ARM[1][1])).normalize(), n = new THREE.Vector2(-d.y, d.x);
    const at = (t, w) => E.clone().addScaledVector(d, t).addScaledVector(n, w);
    const atY = (y, w) => at((y - E.y - n.y * w) / d.y, w);          // where the branch line at offset w crosses height y
    const quad = (pts) => {
      const m = solid(new THREE.ShapeGeometry(new THREE.Shape(pts.map(([x, y]) => new THREE.Vector2(x, y)))), "clayMid", { roughness: 0.45, side: THREE.DoubleSide }, 40);
      m.position.z = 0.004;
      bdrain.add(m);
    };
    const top = (x) => drainY(x) + ST.r - 0.003, bot = (x) => drainY(x) - ST.r + 0.003;
    const yT = drainY(-2.86) + ST.r - 0.003, yT2 = yT + WYE.t;
    // bands above and below the drain; the top band is open where the branch's bore meets the drain
    const inner = [-1, 1].map((sg) => [atY(yT, sg * FD.r), atY(yT2, sg * FD.r)]).sort((a, b) => a[0].x - b[0].x);
    quad([[WYE.x0, top(WYE.x0)], [inner[0][0].x, yT], [inner[0][1].x, yT2], [WYE.x0, top(WYE.x0) + WYE.t]]);
    quad([[inner[1][0].x, yT], [WYE.x1, top(WYE.x1)], [WYE.x1, top(WYE.x1) + WYE.t], [inner[1][1].x, yT2]]);
    quad([[WYE.x0, bot(WYE.x0) - WYE.t], [WYE.x1, bot(WYE.x1) - WYE.t], [WYE.x1, bot(WYE.x1)], [WYE.x0, bot(WYE.x0)]]);
    // beads at the two hubs of the run
    [WYE.x0, WYE.x1 - 0.07].forEach((x) => [1, -1].forEach((sg) => {
      const y0 = drainY(x + 0.035) + sg * (ST.r - 0.003), y1 = drainY(x + 0.035) + sg * (ST.r + WYE.bead);
      quad([[x, y0], [x + 0.07, y0], [x + 0.07, y1], [x, y1]]);
    }));
    // the branch walls, from the top band up to the socket at the arm, with the socket's bead
    [-1, 1].forEach((sg) => {
      const w0 = sg * FD.r, w1 = sg * (FD.r + WYE.t);
      quad([atY(yT2 - 0.01, w0), atY(yT2 - 0.01, w1), at(-0.2, w1), at(-0.2, w0)].map((v) => [v.x, v.y]));
      quad([at(-0.2, w0), at(-0.2, sg * (FD.r + WYE.bead)), at(-0.14, sg * (FD.r + WYE.bead)), at(-0.14, w0)].map((v) => [v.x, v.y]));
    });
  }
  stage.registerPart("building_drain", bdrain, { anchor: [-1.6, drainY(-1.6) + ST.r, 0], accent: "orange" });

  /* ---------------------------------------------------------------- basement floor drain with its own trap */
  const fdrain = new THREE.Group(); fdrain.name = "part_floor_drain";
  fdrain.add(ringY(FD.x, SLAB.bot, SLAB.top - 0.01, 0.12, 0.1, "clayMid"));                            // drain body in the slab
  fdrain.add(halfLathe([[0.05, SLAB.bot], [0.12, SLAB.bot], [0.12, SLAB.bot + 0.02], [0.05, SLAB.bot + 0.02]], "clayMid").translateX(FD.x));
  const grate = ringY(FD.x, SLAB.top - 0.012, SLAB.top + 0.006, 0.14, 0.001, "clayDark");
  fdrain.add(grate);
  [-0.07, -0.025, 0.025, 0.07].forEach((dx) => fdrain.add(earthBoxTone(FD.x + dx - 0.008, FD.x + dx + 0.008, SLAB.top + 0.004, SLAB.top + 0.008, -0.12, -0.005, "clayMid"))); // slots
  const fdPts = [[FD.x, SLAB.bot + 0.01, 0], [FD.x, FD.yBot, 0], [FD.xo, FD.yBot, 0], [FD.xo, FD.yArm, 0], ...FD_ARM.slice(1)];
  fdrain.add(solid(halfPipeGeo(elbowPath(fdPts, FD.R), FD.r, FD.ri, 90), "clayLight", PIPE_O, 30));
  const fdCurve = trapCurvePoints(FD.x, FD.xo, SLAB.bot, FD.yBot, FD.yArm, FD.R);
  const fdWater = new THREE.Mesh(trapWaterGeo(fdCurve, FD.yArm - FD.ri, FD.yArm - FD.ri, FD.ri), waterMat());
  fdWater.renderOrder = 3;
  fdrain.add(fdWater);
  {
    // the branch of the wye on the building drain, which the floor-drain arm plugs into
    const end = new THREE.Vector3(...FD_ARM[2]), dir = end.clone().sub(new THREE.Vector3(...FD_ARM[1])).normalize();
    // the branch barrel runs from the wye's barrel up the arm, with a socket hub at its top end
    const hub = halfLathe([[FD.r - 0.002, -0.2], [FD.r + WYE.bead, -0.2], [FD.r + WYE.bead, -0.14], [FD.r + WYE.t, -0.14], [FD.r + WYE.t, 0.03], [FD.r - 0.002, 0.03]], "clayMid");
    hub.rotation.z = Math.atan2(-dir.x, dir.y);   // the lathe axis now points down the arm
    hub.position.copy(end);
    fdrain.add(hub);
  }
  stage.registerPart("floor_drain", fdrain, { anchor: [FD.x + 0.14, SLAB.top + 0.01, -0.02], accent: "teal" });

  /* ---------------------------------------------------------------- flows */
  const onTop = (rib, order = 12) => {
    rib.group.traverse((o) => {
      if (!o.isMesh) return;
      o.renderOrder = order;   // drawn after the glassy water, with depth test on, so walls in front still hide it
    });
    return rib;
  };
  const ZI = -0.03;   // inside a cut pipe, just behind the cut plane
  // water from the sink: faucet, basin, tailpiece, trap, arm and into the stack
  const sinkPts = [
    [BASIN.x, BASIN.top + 0.17, SPOUT_Z], [BASIN.x - 0.01, BASIN.top - 0.03, -0.11], [BASIN.x - 0.01, BASIN.bot + 0.05, ZI], [TRAP.x, BASIN.bot - 0.02, ZI],
    ...samples(trapPts, TRAP.R, 40, ZI).slice(1),
    ...samples([[TRAP.xo - 0.1, TRAP.yArm - 0.02, 0], [ARM_END.x - 0.06, ARM_END.y - 0.03, 0], [0.04, ARM_END.y - 0.1, 0], [0.06, -0.85, 0]], 0.08, 20, ZI).slice(1),
  ];
  const sinkWater = onTop(flowRibbon({ curves: [sinkPts], radius: 0.022, color: FLOW.drain, speed: 0.5, particleCount: 26, opacity: 1.0 }));
  const sinkWaterG = new THREE.Group(); sinkWaterG.add(sinkWater.group);
  stage.registerPart("sink_water", sinkWaterG, { anchor: [TRAP.x, -0.25, 0], accent: "cobalt" });

  // water falling down the stack from the toilet, round the sweep and out the building drain
  const fall = (dx) => samples([[TOILET.flange, -0.62, 0], [TOILET.flange + 0.005, TOILET.wye - 0.02, 0], [dx, TOILET.wye - 0.06, 0], [dx, -3.86 + dx * 0.3, 0], [X_OUT + 0.1, -3.95 - ST.ri + 0.035 + (dx > 0 ? 0.012 : 0), 0]], 0.25, 110, ZI);
  const bowlOut = samples([[TOILET.x - 0.15, -0.36, 0], [TOILET.x + 0.03, -0.63, 0], [TOILET.x + 0.03, -0.665, 0], [TOILET.x + 0.11, -0.665, 0], [TOILET.x + 0.11, -0.52, 0], [TOILET.flange, -0.52, 0], [TOILET.flange, -0.62, 0]], 0.035, 24, 0.006);
  const stackWater = onTop(flowRibbon({
    curves: [[...bowlOut, ...fall(-0.088).slice(1)], fall(0.088)],
    radius: 0.024, color: FLOW.drain, speed: 0.7, particleCount: 40, opacity: 1.0,
  }));
  const stackWaterG = new THREE.Group(); stackWaterG.add(stackWater.group);
  stage.registerPart("stack_water", stackWaterG, { anchor: [-0.088, -1.9, 0], accent: "cobalt" });

  // outdoor air drawn in at the roof and down the stack with the falling water
  // The long ribbon starts inside the terminal (its faded start stays in the pipe); the short one shows the air
  // coming in from the sky over the top of the pipe.
  const ventPts = samples([[0.02, VT.top - 0.02, 0], [0.02, -3.73, 0], [X_OUT + 0.1, -3.95 + 0.06, 0]], 0.3, 120, ZI);
  const ventPts2 = [[-0.2, VT.top + 0.3, -0.05], [-0.06, VT.top + 0.12, -0.04], [-0.03, VT.top - 0.08, ZI], [-0.03, 1.0, ZI], [-0.03, -0.9, ZI]];
  const ventAir = onTop(flowRibbon({ curves: [ventPts, ventPts2], radius: 0.028, color: FLOW.freshAir, speed: 0.55, particleCount: 36, opacity: 0.95 }), 11);
  const ventAirG = new THREE.Group(); ventAirG.add(ventAir.group);
  stage.registerPart("vent_air", ventAirG, { anchor: [0, 1.8, 0], accent: "teal" });

  // room air let in by the valve (second variant)
  const roomPts = [[0.62, -0.1, -0.25], [0.48, 0.1, -0.15], [AAV.x + 0.02, AAV.y1 - 0.01, -0.02], [AAV.x, AAV.y0, ZI], [AAV.x, -0.1, ZI], [0.2, -0.16, ZI], [0.06, -0.2, ZI], [0.04, -0.5, ZI], [0.04, -0.9, ZI]];
  const roomAir = onTop(flowRibbon({ curves: [roomPts], radius: 0.026, color: FLOW.returnAir, speed: 0.5, particleCount: 18, opacity: 1.0 }), 13);
  const roomAirG = new THREE.Group(); roomAirG.add(roomAir.group);
  stage.registerPart("room_air", roomAirG, { anchor: [0.5, 0.0, -0.15], accent: "teal" });

  // When the seal is broken while water falls, the model has room air pulled in through the emptied trap:
  // from the room, down the tailpiece, over the little water left in the bend, along the arm and into the stack.
  const trapAirPts = [
    [TRAP.x + 0.16, BASIN.top + 0.8, -0.3], [TRAP.x + 0.07, BASIN.top + 0.35, -0.15], [TRAP.x, BASIN.top + 0.04, -0.04], [TRAP.x, BASIN.bot + 0.02, ZI],
    ...samples([[TRAP.x, -0.31, 0], [TRAP.x, TRAP.yBot + 0.035, 0], [TRAP.xo, TRAP.yBot + 0.035, 0], [TRAP.xo, TRAP.yArm + 0.01, 0], [TRAP.xo - 0.1, TRAP.yArm + 0.01, 0]], TRAP.R - 0.035, 40, ZI),
    ...samples([[TRAP.xo - 0.1, TRAP.yArm + 0.01, 0], [ARM_END.x - 0.04, ARM_END.y + 0.01, 0], [0.03, ARM_END.y - 0.08, 0], [0.03, -0.9, 0]], 0.08, 20, ZI).slice(1),
  ];
  const trapAir = onTop(flowRibbon({ curves: [trapAirPts], radius: 0.024, color: FLOW.returnAir, speed: 0.5, particleCount: 22, opacity: 1.0 }), 13);
  const trapAirG = new THREE.Group(); trapAirG.add(trapAir.group);
  stage.registerPart("trap_air", trapAirG, { anchor: [TRAP.x + 0.07, BASIN.top + 0.35, -0.15], accent: "teal" });

  // sewer gas coming up out of a dry floor drain
  const fdGasPts = [[-2.9, drainY(-2.9) + 0.02, ZI], ...samples([[-2.8, drainY(-2.8) + 0.12, 0], [-2.62, FD.yArm, 0], [FD.xo, FD.yArm, 0], [FD.xo, FD.yBot, 0], [FD.x, FD.yBot, 0], [FD.x, SLAB.top, 0]], FD.R, 30, ZI), [FD.x + 0.05, SLAB.top + 0.35, -0.1], [FD.x + 0.2, SLAB.top + 0.8, -0.3], [FD.x + 0.15, SLAB.top + 1.2, -0.45]];
  const floorGas = onTop(flowRibbon({ curves: [fdGasPts, fdGasPts.map(([x, y, z], i) => [x + (i > 30 ? -0.12 * (i - 30) / 3 : 0), y, z])], radius: 0.05, color: FLOW.staleAir, speed: 0.3, particleCount: 22, opacity: 1.0 }), 13);
  const floorGasG = new THREE.Group(); floorGasG.add(floorGas.group);
  stage.registerPart("floor_gas", floorGasG, { anchor: [FD.x + 0.2, SLAB.top + 0.8, -0.3], accent: "ember" });

  /* ---------------------------------------------------------------- animation from the model */
  const num = (v, f) => (Number.isFinite(Number(v)) ? Number(v) : f);
  let stepIndex = 0, shownIn = WEIR, shownOut = WEIR, builtIn = NaN, builtOut = NaN, discLift = 0;
  const OFF = { speedScale: 0.2, opacityScale: 0 };

  const handle = sceneHandle(stage, (d, sim) => {
    const hasValve = sim.hasValve === true || sim.variant === "aav";
    const waterNorm = Math.max(0, Math.min(1, num(sim.waterNorm, 0.5)));
    const ventAirNorm = Math.max(0, Math.min(1, num(sim.ventAirNorm, 0.5)));
    const valveAirNorm = Math.max(0, Math.min(1, num(sim.valveAirNorm, 0)));
    const broken = sim.broken === true;
    const pulled = Math.max(0, Math.min(50, num(sim.sealPulledMm, 0)));
    setFrost(num(sim.ventPct, 100));

    aav.userData.hiddenBySim = !hasValve;
    roomAirG.userData.hiddenBySim = !hasValve;
    aav.visible = hasValve;

    // trap levels: the sink side is pulled down by the suction, the drain side stays at the weir
    const tIn = broken ? DIP - 0.012 : WEIR - pulled * MM;
    const tOut = broken ? DIP - 0.012 : WEIR;
    const k = Math.min(1, d * 3);
    shownIn += (tIn - shownIn) * k; shownOut += (tOut - shownOut) * k;
    if (!(Math.abs(shownIn - builtIn) < 0.003 && Math.abs(shownOut - builtOut) < 0.003)) {
      trapWater.geometry.dispose();
      trapWater.geometry = trapWaterGeo(trapCurve, shownIn, shownOut, TRAP.ri);
      builtIn = shownIn; builtOut = shownOut;
    }
    discLift += ((hasValve && sim.valveOpen ? 0.022 : 0) - discLift) * Math.min(1, d * 6);
    aavDisc.position.y = AAV.y0 + 0.02 + discLift;

    const dry = stepIndex === 6;
    fdWater.visible = !dry;

    const flowing = waterNorm > 0.001;
    sinkWater.update(d, stepIndex === 1 ? { speedScale: 1, opacityScale: 1 } : OFF);
    stackWater.update(d, flowing ? { speedScale: 0.6 + 0.9 * waterNorm, opacityScale: 0.6 + 0.5 * waterNorm } : OFF);
    ventAir.update(d, flowing && ventAirNorm > 0.005 ? { speedScale: 0.4 + 1.2 * ventAirNorm, opacityScale: 0.45 + 0.8 * Math.min(1, ventAirNorm * 2) } : OFF);
    roomAir.update(d, hasValve && valveAirNorm > 0.005 ? { speedScale: 0.4 + 1.4 * valveAirNorm, opacityScale: 0.6 + 0.8 * Math.min(1, valveAirNorm * 3) } : OFF);
    trapAir.update(d, broken && flowing ? { speedScale: 1.2, opacityScale: 1 } : OFF);
    floorGas.update(d, dry ? { speedScale: 0.8, opacityScale: 1 } : OFF);
  });
  const update = handle.update;
  handle.update = (dt, sim = {}, params, step) => {
    if (step && Number.isFinite(step.step)) stepIndex = step.step;
    update(dt, sim);
  };
  // Sewer gas is a pale tan that would fade into the light page, so it takes a deeper tan in the light theme.
  const GAS_HEX = { dark: FLOW.staleAir, light: 0x9c6a3a };
  const tintRibbon = (rib, hex) => rib.group.traverse((o) => {
    const u = o.isMesh && o.material && o.material.uniforms;
    if (u) ["uColorStart", "uColorMid", "uColorEnd"].forEach((k) => { if (u[k]) u[k].value.setHex(hex); });
  });
  const applyGasTheme = () => tintRibbon(floorGas, GAS_HEX[theme]);
  applyGasTheme();
  const setTheme = handle.setTheme;
  handle.setTheme = (t) => { theme = t === "dark" ? "dark" : "light"; setTheme(t); applyGasTheme(); };
  return handle;
}

globalThis.STUDIO_SCENE = { mount };
