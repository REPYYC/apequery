import * as THREE from "three";
import { addArchitecturalEdges, baseMount, createStudioStage, cutawayCylinder, flowRibbon } from "lesson-engine";
import { FLOW, plate, sceneHandle } from "../_shared/scene-kit.mjs";

/**
 * The sewer line from a house to the street, drawn as one long section like an architect's cut drawing: the
 * basement on the left, the front yard in the middle and the street on the right. Everything in front of the cut
 * plane is removed, so the soil, the foundation, the floor slab and the road all show as cut faces. Pipes that lie
 * in the cut plane are cut down the middle, so the water inside them shows.
 *
 * VERIFIED_ARCHITECTURE (one common layout for a city house with a basement; houses and cities differ, see the
 * Evidence limits):
 *   - House: a one-storey house over a basement. The main stack brings waste down from the floors above (and
 *     carries on up through the roof as a vent). Under the basement floor it turns into the building drain, which
 *     slopes toward the street. The basement floor drain (grate, body and trap) joins it just downstream. It is the
 *     lowest opening in the house. Further on a dashed outline marks where a backwater valve would sit, and then
 *     the main cleanout rises to a capped fitting at the floor, just inside the front foundation wall.
 *   - The drain passes through the foundation wall in a sealed sleeve, above the footing, and becomes the sewer
 *     line (the lateral). It lies in a trench: a bed of sand under and around the pipe, then backfill, then topsoil
 *     and lawn. It keeps sloping down under the front yard, past a tree, under the property line (a stake and a
 *     dashed line), the sidewalk, the boulevard and the curb, and joins the larger city main under the street
 *     through a saddle on the main's upper side. The main runs along the street, so it is cut across and shows
 *     as a ring.
 *   - Two kinds of pipe, switched by the model's variant: clay tile in short lengths with a bell joint about every
 *     0.9 m (16 joints in the run), and plastic pipe in long lengths with 4 sealed couplings.
 *   - Trouble, sized by the model's blockage: tree roots that grow in at a clay joint under the tree (clay only;
 *     on the plastic line the root stops at the sealed pipe), grease lining the pipe just before the tree, and a
 *     belly (a sag) further on that holds standing water and settled solids.
 *   - Flows: house waste water in the house model's drain and waste colour (FLOW.waste), down the stack, along the
 *     drain and the sewer line, into the main. When the model says the line backs up, the pipe behind the blockage
 *     fills (clay: behind the roots, plastic: behind the belly) and water comes up at the basement floor drain.
 *   - The layers step takes the yard apart in three stairs between the house and the tree: topsoil off, then
 *     backfill off, then the top of the sand bed off, so the pipe and a joint lie open.
 *   - The camera step adds an inspection camera: a reel and screen on the basement floor, a push cable down the
 *     open cleanout and along the pipe, and a lit camera head just short of the tree.
 *   - The signs step adds drawn signs that do not follow the model: a wet, greener strip of lawn over the line and
 *     a small pool at the floor drain.
 *
 * Coordinates: Y is up. The lawn (grade) is at Y 0, the basement floor at Y -1.6 and the bottom of the section at
 * Y -3.7. X runs from the basement (-X) to the middle of the street (+X). The cut plane is Z 0, the section runs
 * back to Z -1.6 and the camera looks from +Z. Depths are near 1 unit to 1 m, but the 15 m run from the house to
 * the main is squeezed into about 10.6 units, so the slope is drawn about twice as steep as the real 2 per cent,
 * and the pipes are drawn about twice as fat as real so that what is inside them can be seen.
 */

const DEPTH = 1.6;
const X_L = -8.3, X_R = 6.8;
const GRADE = 0, TOPSOIL = -0.3, BOT = -3.55;
const FLOOR = -1.6, SLAB_BOT = -1.72, GRAVEL_BOT = -1.85;
const WALL = { x0: -5.3, x1: -5.0, y0: -2.5, top: 0.35 };
const FOOT = { x0: -5.5, x1: -4.8, y0: -2.8, y1: -2.5 };
const FRAME = { sill: 0.4, joist: 0.62, sub: 0.66 };
const ROOF = { eave: 1.36, ridge: 1.78, xr: -4.78, t: 0.08, z: -1.0 };
ROOF.ridgeX = (X_L + ROOF.xr) / 2;
const roofY = (x) => ROOF.eave + (ROOF.ridge - ROOF.eave) * (1 - Math.abs(x - ROOF.ridgeX) / (ROOF.xr - ROOF.ridgeX));

const STACK_X = -7.7;
const R_O = 0.13, R_I = 0.112;                                   // drain and sewer pipe, drawn fat
const SLOPE = 0.04;
const lineY = (x) => -2.1 - SLOPE * (x - STACK_X);              // centre line at the design slope
const BELLY = { x0: 0.5, x1: 1.9, dip: 0.11 };
const bellyDip = (x) => (x > BELLY.x0 && x < BELLY.x1 ? BELLY.dip * Math.sin((Math.PI * (x - BELLY.x0)) / (BELLY.x1 - BELLY.x0)) ** 2 : 0);
const pipeY = (x) => lineY(x) - bellyDip(x);                    // centre line as built, with the sag
const FD = { x: -6.9, r: 0.1 };                                 // floor drain
const VALVE = { x0: -6.22, x1: -5.8 };                          // where a backwater valve would sit
const CO_X = -5.55;                                             // main cleanout
const OUT_X = -4.86;                                            // coupling just outside the wall: drain becomes sewer line
const BED = 0.25;                                                // sand bed, above and below the pipe centre
const TR_Z = -0.5;                                              // the trench runs back this far from the cut
const PEEL = { a: -3.7, b: -3.0, c: -2.3, d: -1.5 };             // three stairs
const GREASE = { x0: -1.5, x1: -0.95 };
const TREE = { x: -0.7, z: -0.4 };
const ROOT_X = -0.62;                                           // the clay joint the roots grow into
const PLASTIC_BLOCK_X = 1.25;                                   // on the plastic line the belly is where it shuts
const PROP_X = 2.4;                                             // property line
const WALK = { x0: 2.65, x1: 3.45, y0: -0.08, y1: 0.05 };
const CURB = { x0: 4.0, x1: 4.25, y0: -0.36, y1: 0.08 };
const ROAD = { top: -0.06, asphalt: -0.17, base: -0.42 };
const MAIN = { x: 5.95, y: -3.05, rO: 0.32, rI: 0.28 };
const SADDLE = { x: MAIN.x - 0.226, y: MAIN.y + 0.226 };              // on the main's upper side, facing the house
const CLAY_JOINTS = Array.from({ length: 16 }, (_, k) => Number((-4.34 + 0.62 * k).toFixed(2)));   // -4.34 ... 4.96
const PLASTIC_JOINTS = [-1.86, 0.22, 2.3, 4.38];
const JOINT_X = -1.86;                                          // a joint both kinds of pipe share, in the third stair

const WASTE = FLOW.waste;
const COLOUR = {
  grass: 0x8fb06e, wood: 0xd8bc90, woodDark: 0xc4a678, drain: 0xd9dcdf, clay: 0xc67f58, clayBell: 0xa9643e,
  plastic: 0xeeeae0, plasticBell: 0xc9cfc0, brass: 0xb59a52, main: 0xc9ccd0, asphalt: 0x6d7178, concrete: 0xd9d5cc,
  root: 0x6b4a2e, rootMass: 0xb08a5a, grease: 0xe9cf5e, sediment: 0x9a8460, bore: 0x4d4a48, pool: 0x7f9a6a, backup: 0x86a56c,
  bark: 0x7a5a3c, leaf: 0x6f9a55, leafLight: 0x86b066, cable: 0xf5b53d, sand: 0xd6c9a0, fill: 0xa08a70,
};

const view = (tx, ty, tz, zoom, dy = 2.0, dx = 0.9) => ({ position: [tx + dx, ty + dy, 12], target: [tx, ty, tz], zoom });
const CAMERA_PRESETS = {
  hero: view(-0.75, -1.02, -0.6, 0.385),
  path: view(-0.75, -1.02, -0.6, 0.385, 1.6),
  slope: view(-0.75, -1.25, -0.5, 0.42, 1.2),
  layers: view(-4.53, -1.84, -0.4, 0.62, 3.2, 0.6),
  camera: view(-4.53, -1.8, -0.4, 0.63, 1.6, 0.8),
  trouble: view(0.2, -1.54, -0.3, 0.6, 0.4, 0.3),
  signs: view(-0.75, -1.25, -0.5, 0.42, 2.0),
  tryit: view(-5.66, -1.72, -0.4, 0.6, 1.6, 0.6),
};

/* ------------------------------------------------------------------ geometry helpers */

const box = (x0, x1, y0, y1, z0, z1, tone = "clayLight") => plate(x1 - x0, y1 - y0, z1 - z0, [(x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2], tone);
const rect = (x0, x1, y0, y1) => [[x0, y0], [x1, y0], [x1, y1], [x0, y1]];

// a material in a fixed natural colour that keeps that colour when another part is in focus
function natural(hex, o = {}) {
  const m = new THREE.MeshStandardMaterial({ color: hex, roughness: 0.9, metalness: 0, ...o });
  m.userData.lockColor = true;
  return m;
}
// an equipment material that takes the focus accent
const kit = (hex, o = {}) => new THREE.MeshStandardMaterial({ color: hex, roughness: 0.6, metalness: 0.02, ...o });
// an unlit decal colour: used for what sits inside the cut pipes, so the shade of the soil around does not dull it
const flat = (hex, opacity = 1) => new THREE.MeshBasicMaterial({ color: hex, transparent: opacity < 1, opacity, depthWrite: opacity >= 1, side: THREE.DoubleSide });
function meshOf(geo, mat, edge = 0) {
  const m = new THREE.Mesh(geo, mat);
  m.castShadow = true; m.receiveShadow = true;
  if (edge) addArchitecturalEdges(m, edge);
  return m;
}
function natBox(x0, x1, y0, y1, z0, z1, hex, edge = true) {
  const m = meshOf(new THREE.BoxGeometry(x1 - x0, y1 - y0, z1 - z0), natural(hex), edge ? 30 : 0);
  m.position.set((x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2);
  return m;
}
function kitBox(x0, x1, y0, y1, z0, z1, hex) {
  const m = meshOf(new THREE.BoxGeometry(x1 - x0, y1 - y0, z1 - z0), kit(hex), 30);
  m.position.set((x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2);
  return m;
}
const keepDark = (obj) => { obj.traverse((o) => { if (o.isMesh) { o.userData.keepDark = true; (Array.isArray(o.material) ? o.material : [o.material]).forEach((m) => { m.userData.keepDark = true; }); } }); return obj; };
const recolour = (group, hex) => { group.traverse((o) => { if (o.isMesh && o.material && o.material.color) o.material.color.setHex(hex); }); return group; };

// A solid running back from z0 to z1 whose front face is the polygon `pts` ([x, y] corners). The front and back
// faces use capMat (texture coordinates are world X and Y, so neighbouring faces line up); the sides use sideMat.
function prism(pts, z0, z1, capMat, sideMat) {
  const g = new THREE.ExtrudeGeometry(new THREE.Shape(pts.map(([x, y]) => new THREE.Vector2(x, y))), { depth: z1 - z0, bevelEnabled: false });
  g.translate(0, 0, z0);
  const m = new THREE.Mesh(g, [capMat, sideMat]);
  m.castShadow = true; m.receiveShadow = true;
  return m;
}
// A flat layer from y0 to y1, running back from the cut plane to zBack, with half-round notches at the cut plane
// where something passes up through it (pipes through the floor).
function slabGeo(x0, x1, y0, y1, zBack, notches = []) {
  const s = new THREE.Shape();
  s.moveTo(x0, 0);
  [...notches].sort((a, b) => a.x - b.x).forEach(({ x, r }) => { s.lineTo(x - r, 0); s.absarc(x, 0, r, Math.PI, 0, true); });
  s.lineTo(x1, 0); s.lineTo(x1, zBack); s.lineTo(x0, zBack); s.closePath();
  const g = new THREE.ExtrudeGeometry(s, { depth: y1 - y0, bevelEnabled: false, curveSegments: 32 });
  g.rotateX(-Math.PI / 2);
  g.translate(0, y0, 0);
  return g;
}

// straight runs joined by rounded elbows
function elbowPath(pts, rad = 0.12) {
  const P = pts.map((p) => new THREE.Vector3(p[0], p[1], p[2] ?? 0));
  const path = new THREE.CurvePath();
  let prev = P[0];
  for (let i = 1; i < P.length - 1; i++) {
    const r = Math.min(rad, P[i].distanceTo(P[i - 1]) * 0.45, P[i].distanceTo(P[i + 1]) * 0.45);
    const a = P[i].clone().add(P[i - 1].clone().sub(P[i]).setLength(r));
    const b = P[i].clone().add(P[i + 1].clone().sub(P[i]).setLength(r));
    path.add(new THREE.LineCurve3(prev, a));
    path.add(new THREE.QuadraticBezierCurve3(a, P[i], b));
    prev = b;
  }
  path.add(new THREE.LineCurve3(prev, P[P.length - 1]));
  return path;
}
// a smooth curve through [x, y] points in the cut plane
function smooth(pts) {
  const c = new THREE.CatmullRomCurve3(pts.map(([x, y]) => new THREE.Vector3(x, y, 0)), false, "centripetal");
  c.arcLengthDivisions = 1200;
  return c;
}
// points along the pipe centre line from x0 to x1 (dy lifts or lowers them inside the pipe)
function runPts(x0, x1, dy = 0, step = 0.05, y = pipeY) {
  const a = [];
  const n = Math.max(1, Math.round((x1 - x0) / step));
  for (let i = 0; i <= n; i++) { const x = x0 + ((x1 - x0) * i) / n; a.push([x, y(x) + dy]); }
  return a;
}
const xyz = (pts, z) => pts.map(([x, y]) => [x, y, z]);
const pathXY = (curve, n) => curve.getSpacedPoints(n).map((v) => [v.x, v.y]);

// The back half of a pipe whose centre line runs in the cut plane (Z 0), with its cut faces, inner wall and ends.
// The raw arrays are returned so that many pieces can be merged into one mesh.
function halfPipeData(curve, rO, rI, n = 48, m = 14) {
  const pos = [], idx = [];
  const ring = (c, t, r, j) => {
    const nrm = new THREE.Vector3(-t.y, t.x, 0).normalize();
    const phi = Math.PI + (j / m) * Math.PI;                 // sin(phi) <= 0, so the ring stays at Z <= 0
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
  grid((i, j) => ring(C[i], T[i], rO, j), n, m);                                   // outer wall
  grid((i, j) => ring(C[i], T[i], rI, j), n, m);                                   // inner wall
  [0, m].forEach((j) => grid((i, k) => ring(C[i], T[i], k ? rO : rI, j), n, 1));    // the two cut faces
  [0, n].forEach((i) => grid((k, j) => ring(C[i], T[i], k ? rO : rI, j), 1, m));    // the two ends
  return { pos, idx };
}
function mergeData(list) {
  const pos = [], idx = [];
  for (const d of list) { const off = pos.length / 3; for (const v of d.pos) pos.push(v); for (const i of d.idx) idx.push(i + off); }
  const g = new THREE.BufferGeometry();
  g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3));
  g.setIndex(idx);
  g.computeVertexNormals();
  return g;
}
const halfPipeGeo = (curve, rO, rI, n, m) => mergeData([halfPipeData(curve, rO, rI, n, m)]);
function halfPipe(curve, rO, rI, mat, n = 0) {
  return meshOf(halfPipeGeo(curve, rO, rI, n || Math.max(12, Math.round(curve.getLength() * 30))), mat, 40);
}
// half collars (bells, couplings, seals) around a pipe in the cut plane, merged into one mesh. Each sits at
// centre [x, y], points along the direction `ang` and is `len` long.
function collars(list, rO, rI, mat) {
  const data = list.map(({ x, y, ang = 0, len = 0.09 }) => {
    const dx = (Math.cos(ang) * len) / 2, dy = (Math.sin(ang) * len) / 2;
    return halfPipeData(new THREE.LineCurve3(new THREE.Vector3(x - dx, y - dy, 0), new THREE.Vector3(x + dx, y + dy, 0)), rO, rI, 1, 14);
  });
  return meshOf(mergeData(data), mat, 40);
}
const slopeAt = (x) => Math.atan2(pipeY(x + 0.02) - pipeY(x - 0.02), 0.04);
const onPipe = (x, len = 0.09) => ({ x, y: pipeY(x), ang: slopeAt(x), len });
// a short ring cut in half at the plane, standing on the Y axis (risers, caps, the floor drain body)
function halfRingY(x, y0, y1, rO, rI, hex, z = 0) {
  const c = cutawayCylinder({ axis: "y", x0: y0, length: y1 - y0, rOuter: rO, rInner: rI, openDeg: 180, startDeg: 150, tone: "clayLight", segments: 40 });
  c.position.set(x, 0, z);
  if (hex !== undefined) recolour(c, hex);
  return c;
}
// a tube that lies on the cut face and thins from r0 to r1 (tree roots)
function taperTube(pts, r0, r1, z, mat, n = 40, m = 8) {
  const curve = smooth(pts);
  const pos = [], idx = [];
  for (let i = 0; i <= n; i++) {
    const c = curve.getPointAt(i / n), t = curve.getTangentAt(i / n), r = r0 + ((r1 - r0) * i) / n;
    const nx = -t.y, ny = t.x;
    for (let j = 0; j <= m; j++) { const a = (j / m) * Math.PI * 2; pos.push(c.x + nx * r * Math.cos(a), c.y + ny * r * Math.cos(a), z + r * Math.sin(a)); }
  }
  for (let i = 0; i < n; i++) for (let j = 0; j < m; j++) { const a = i * (m + 1) + j, b = a + m + 1; idx.push(a, b, a + 1, a + 1, b, b + 1); }
  const m3 = meshOf(mergeData([{ pos, idx }]), mat);
  return m3;
}
// a flat filled polygon standing in the cut plane at depth z
function polyMesh(pts, z, mat) {
  const m = new THREE.Mesh(new THREE.ShapeGeometry(new THREE.Shape(pts.map(([x, y]) => new THREE.Vector2(x, y)))), mat);
  m.position.z = z;
  return m;
}
// the dark inside of a cut pipe: a flat band along its centre line, just behind the cut, so what is in the pipe stands out
function boreBand(curve, r, n, z = -0.012) {
  const pos = [], idx = [];
  for (let i = 0; i <= n; i++) {
    const c = curve.getPointAt(i / n), t = curve.getTangentAt(i / n), l = Math.hypot(t.x, t.y) || 1;
    pos.push(c.x - (t.y / l) * r, c.y + (t.x / l) * r, z, c.x + (t.y / l) * r, c.y - (t.x / l) * r, z);
    if (i < n) { const a = i * 2; idx.push(a, a + 1, a + 2, a + 1, a + 3, a + 2); }
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3));
  g.setIndex(idx);
  return new THREE.Mesh(g, new THREE.MeshBasicMaterial({ color: 0x4d4a48, side: THREE.DoubleSide }));
}
// a dashed line on the cut face, as one instanced mesh
function dashes(segments, { dash = 0.08, gap = 0.06, t = 0.016, color = 0xffffff, z = 0.016 } = {}) {
  const items = [];
  for (const [[x0, y0], [x1, y1]] of segments) {
    const len = Math.hypot(x1 - x0, y1 - y0), ang = Math.atan2(y1 - y0, x1 - x0);
    const n = Math.max(1, Math.round((len + gap) / (dash + gap)));
    const d = (len - (n - 1) * gap) / n;
    for (let i = 0; i < n; i++) { const s = i * (d + gap) + d / 2; items.push([x0 + Math.cos(ang) * s, y0 + Math.sin(ang) * s, ang, d]); }
  }
  const mesh = new THREE.InstancedMesh(new THREE.BoxGeometry(1, t, 0.004), new THREE.MeshBasicMaterial({ color }), items.length);
  const o = new THREE.Object3D();
  items.forEach(([x, y, ang, d], i) => { o.position.set(x, y, z); o.rotation.set(0, 0, ang); o.scale.set(d, 1, 1); o.updateMatrix(); mesh.setMatrixAt(i, o.matrix); });
  return mesh;
}

/* ------------------------------------------------------------------ section shading */

// The cut faces of the soil and the concrete are drawn on canvases in world coordinates, hatched the way an
// architect shades a cut drawing. The soil canvas also has holes cut where pipes pass, so they show through.
const EC = { x0: X_L, x1: X_R, y0: BOT, y1: 0.8, ppu: 140 };
const HATCH = {
  topsoil: { base: "#8e7a63", ink: "#65533f" },
  soil: { base: "#b49f84", ink: "#857057" },
  fill: { base: "#a7957d", ink: "#7d6a55" },
  sand: { base: "#dccf9f", ink: "#a8985f" },
  gravel: { base: "#cdc8bc", ink: "#8b867b" },
  concrete: { base: "#e2ded5", ink: "#a29d92" },
  asphalt: { base: "#6d7178", ink: "#43464c" },
};
function paintPattern(g, kind, W, H, seed0 = 7) {
  const S = HATCH[kind];
  let seed = seed0;
  const rnd = () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; };
  g.fillStyle = S.base; g.fillRect(0, 0, W, H);
  g.strokeStyle = S.ink; g.fillStyle = S.ink; g.lineWidth = 1.5;
  const step = EC.ppu * 0.13;
  if (kind === "soil") {
    g.beginPath();
    for (let x = -H; x < W; x += step) { g.moveTo(x, H); g.lineTo(x + H, 0); }
    g.stroke();
    for (let i = 0; i < (W * H) / 1400; i++) { g.beginPath(); g.arc(rnd() * W, rnd() * H, 1.2, 0, Math.PI * 2); g.fill(); }
  } else if (kind === "fill") {
    // dug and put back: no layering, loose clods
    for (let i = 0; i < (W * H) / 900; i++) { g.beginPath(); g.ellipse(rnd() * W, rnd() * H, 2 + rnd() * 3.5, 1.4 + rnd() * 2, rnd() * 3, 0, Math.PI * 2); g.stroke(); }
    for (let i = 0; i < (W * H) / 700; i++) { g.beginPath(); g.arc(rnd() * W, rnd() * H, 1, 0, Math.PI * 2); g.fill(); }
  } else if (kind === "sand") {
    for (let i = 0; i < (W * H) / 90; i++) { g.beginPath(); g.arc(rnd() * W, rnd() * H, 0.7 + rnd() * 0.5, 0, Math.PI * 2); g.fill(); }
  } else if (kind === "topsoil") {
    for (let i = 0; i < (W * H) / 260; i++) { g.beginPath(); g.arc(rnd() * W, rnd() * H, 0.9 + rnd() * 1.4, 0, Math.PI * 2); g.fill(); }
    g.lineWidth = 1.2;
    for (let i = 0; i < (W * H) / 1500; i++) { const x = rnd() * W, y = rnd() * H; g.beginPath(); g.moveTo(x, y); g.lineTo(x + 4 - rnd() * 8, y + 7); g.stroke(); }
  } else if (kind === "gravel") {
    for (let i = 0; i < (W * H) / 500; i++) { g.beginPath(); g.ellipse(rnd() * W, rnd() * H, 3 + rnd() * 4, 2.4 + rnd() * 3, rnd() * 3, 0, Math.PI * 2); g.stroke(); }
  } else if (kind === "concrete" || kind === "asphalt") {
    for (let i = 0; i < (W * H) / 900; i++) { g.beginPath(); g.arc(rnd() * W, rnd() * H, 0.8 + rnd() * 1.1, 0, Math.PI * 2); g.fill(); }
    for (let i = 0; i < (W * H) / 7000; i++) {
      const x = rnd() * W, y = rnd() * H, r = 3 + rnd() * 3, a = rnd() * 6;
      g.beginPath(); for (let k = 0; k < 3; k++) g.lineTo(x + r * Math.cos(a + k * 2.1), y + r * Math.sin(a + k * 2.1)); g.closePath(); g.stroke();
    }
  }
}
const patternCache = {};
function patternCanvas(kind) {
  if (patternCache[kind]) return patternCache[kind];
  const c = document.createElement("canvas"); c.width = c.height = 256;
  paintPattern(c.getContext("2d"), kind, 256, 256, kind.length * 13 + 5);
  return (patternCache[kind] = c);
}
const PX = (x) => (x - EC.x0) * EC.ppu, PY = (y) => (EC.y1 - y) * EC.ppu;
function fillRegion(g, kind, pts) {
  g.save();
  g.beginPath(); pts.forEach(([x, y], i) => (i ? g.lineTo(PX(x), PY(y)) : g.moveTo(PX(x), PY(y)))); g.closePath();
  g.clip();
  g.fillStyle = g.createPattern(patternCanvas(kind), "repeat");
  g.fillRect(0, 0, g.canvas.width, g.canvas.height);
  g.restore();
}
// the band of sand round the pipe, as a polygon from x0 to x1
const bedBand = (x0, x1) => [...runPts(x0, x1, -BED, 0.1), ...runPts(x0, x1, BED, 0.1).reverse()];
const BED_END = MAIN.x + 0.6;
// the soil section: native soil, the gravel under the floor slab, topsoil, the road base, and the sewer trench
// (backfill over a bed of sand) from the house to the main
function paintEarth(g) {
  fillRegion(g, "soil", rect(X_L, X_R, BOT, GRADE));
  fillRegion(g, "gravel", rect(X_L, WALL.x1, GRAVEL_BOT, SLAB_BOT));
  fillRegion(g, "fill", [...runPts(FOOT.x1, BED_END, BED, 0.1, lineY), [BED_END, TOPSOIL], [FOOT.x1, TOPSOIL]]);
  fillRegion(g, "topsoil", rect(WALL.x1, CURB.x1, TOPSOIL, GRADE));
  fillRegion(g, "gravel", rect(CURB.x1, X_R, ROAD.base, ROAD.asphalt));
  fillRegion(g, "sand", bedBand(FOOT.x1, MAIN.x - 0.6));
  fillRegion(g, "sand", rect(MAIN.x - 0.62, BED_END, MAIN.y - MAIN.rO - 0.14, MAIN.y + MAIN.rO + 0.2));
}
// holes in the soil face, so what lies in the cut plane shows
function carveEarth(g, holes) {
  g.save();
  g.globalCompositeOperation = "destination-out";
  g.fillStyle = "#000"; g.strokeStyle = "#000"; g.lineJoin = "round"; g.lineCap = "butt";
  for (const h of holes) {
    if (h.rect) { const [x0, x1, y0, y1] = h.rect; g.fillRect(PX(x0), PY(y1), (x1 - x0) * EC.ppu, (y1 - y0) * EC.ppu); }
    if (h.circle) { const [x, y, r] = h.circle; g.beginPath(); g.arc(PX(x), PY(y), r * EC.ppu, 0, Math.PI * 2); g.fill(); }
    if (h.path) {
      g.lineWidth = 2 * h.r * EC.ppu;
      g.beginPath(); h.path.forEach(([x, y], i) => (i ? g.lineTo(PX(x), PY(y)) : g.moveTo(PX(x), PY(y)))); g.stroke();
    }
  }
  g.restore();
}
function canvasTexture(c) {
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 4;
  return t;
}
function worldTexture(c) {
  const t = canvasTexture(c);
  const W = EC.x1 - EC.x0, H = EC.y1 - EC.y0;
  t.repeat.set(1 / W, 1 / H);
  t.offset.set(-EC.x0 / W, -EC.y0 / H);
  return t;
}
function sectionMat(tex, alpha) {
  const m = new THREE.MeshStandardMaterial({ color: 0xffffff, map: tex, roughness: 0.95, metalness: 0, side: THREE.DoubleSide, alphaTest: alpha ? 0.5 : 0 });
  m.userData.lockColor = true;
  return m;
}
function tiledMat(kind, size = 1.8) {
  const t = canvasTexture(patternCanvas(kind));
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.repeat.set(1 / size, 1 / size);
  return sectionMat(t, false);
}

/* ------------------------------------------------------------------ the scene */

export function mount(canvas, ctx = {}) {
  const stage = createStudioStage(canvas, {
    theme: ctx.theme === "dark" ? "dark" : "light",
    frustumSize: 4.4,
    cameraPresets: CAMERA_PRESETS,
    initialCamera: "hero",
    pixelRatioCap: 2,
  });
  const ground0 = baseMount({ y: BOT - 0.02, radius: 9.4 });
  ground0.position.x = -0.75;
  ground0.scale.z = 0.42;
  stage.root.add(ground0);
  const hasDoc = typeof document !== "undefined";
  const group = (name) => { const g = new THREE.Group(); g.name = "part_" + name; return g; };

  const ZF = -0.014;   // flows run inside the half pipes, just behind the cut
  const onTopFlow = (f) => { f.group.traverse((o) => { if (!o.isMesh) return; o.renderOrder = 12; for (const m of Array.isArray(o.material) ? o.material : [o.material]) m.depthTest = false; }); return f; };

  /* ---------------------------------------------------------------- routes of everything that lies in the cut plane */
  const DRAIN_CURVE = elbowPath([[STACK_X, GRADE], [STACK_X, lineY(STACK_X)], [OUT_X, lineY(OUT_X)]], 0.26);
  const SEWER_PTS = [...runPts(OUT_X, 5.4), [5.5, lineY(5.5) - 0.006], [5.6, lineY(5.6) - 0.045], [5.68, SADDLE.y + 0.05], [SADDLE.x + 0.035, SADDLE.y - 0.035]];
  const SEWER_CURVE = smooth(SEWER_PTS);
  const TRAP_PTS = [[FD.x, FLOOR - 0.06], [FD.x, -1.93], [FD.x + 0.16, -1.93], [FD.x + 0.16, -1.84], [FD.x + 0.32, -1.84], [FD.x + 0.47, lineY(FD.x + 0.47) + R_O - 0.008]];
  const TRAP_CURVE = elbowPath(TRAP_PTS, 0.05);
  const CO_CURVE = elbowPath([[CO_X - 0.2, lineY(CO_X - 0.2) + 0.03], [CO_X, lineY(CO_X) + 0.22], [CO_X, FLOOR + 0.02]], 0.06);

  /* ---------------------------------------------------------------- soil, cut */
  const soil = group("soil");
  const trench = group("trench");          // what stays of the three stairs
  const peelTop = group("peel_top"), peelFill = group("peel_fill"), peelBed = group("peel_bed");
  const street = group("street");
  {
    const holes = [
      { rect: [WALL.x0, WALL.x1, FOOT.y1, GRADE + 0.1] }, { rect: [FOOT.x0, FOOT.x1, FOOT.y0, FOOT.y1] },
      { path: pathXY(DRAIN_CURVE, 80).filter(([, y]) => y < SLAB_BOT + 0.02), r: R_O + 0.006 },
      { path: pathXY(SEWER_CURVE, 400), r: R_O + 0.006 },
      { path: pathXY(TRAP_CURVE, 40), r: 0.058 }, { rect: [FD.x - FD.r - 0.01, FD.x + FD.r + 0.01, -1.84, SLAB_BOT + 0.01] },
      { path: pathXY(CO_CURVE, 20), r: 0.068 },
      { circle: [MAIN.x, MAIN.y, MAIN.rO + 0.004] },
      { rect: [WALK.x0, WALK.x1, WALK.y0, GRADE + 0.1] }, { rect: [CURB.x0, CURB.x1 + 0.12, CURB.y0, GRADE + 0.1] },
      { rect: [CURB.x1, X_R, ROAD.asphalt, GRADE + 0.1] },
    ];
    let capCut = new THREE.MeshStandardMaterial({ color: 0xb49f84 }), capSolid = capCut, capNative = capCut;
    if (hasDoc) {
      const c = document.createElement("canvas");
      c.width = Math.round((EC.x1 - EC.x0) * EC.ppu); c.height = Math.round((EC.y1 - EC.y0) * EC.ppu);
      paintEarth(c.getContext("2d"));
      carveEarth(c.getContext("2d"), holes);
      capCut = sectionMat(worldTexture(c), true);
      capNative = tiledMat("soil", 256 / EC.ppu); capNative.color.setHex(0xb4aa9c);
    }
    capCut.userData.lockColor = true; capNative.userData.lockColor = true;
    const side = natural(0xa8937a, { side: THREE.DoubleSide });
    const fillSide = natural(COLOUR.fill, { side: THREE.DoubleSide });
    const sandSide = natural(COLOUR.sand, { side: THREE.DoubleSide });
    const topSide = natural(0x8e7a63, { side: THREE.DoubleSide });
    const add = (grp, pts, z0, z1, cap, sd = side) => grp.add(prism(pts, z0, z1, cap, sd));
    const grassMat = natural(COLOUR.grass, { roughness: 0.95 });
    const lawn = (x0, x1, z0, z1, grp) => { const m = new THREE.Mesh(new THREE.BoxGeometry(x1 - x0, 0.04, z1 - z0), grassMat); m.position.set((x0 + x1) / 2, 0.02, (z0 + z1) / 2); m.receiveShadow = true; grp.add(m); };

    add(soil, rect(X_L, WALL.x1, BOT, SLAB_BOT), -DEPTH - 0.15, 0, capCut);          // under the basement
    add(soil, rect(WALL.x1, PEEL.a, BOT, GRADE), -DEPTH, 0, capCut);                 // beside the house
    add(soil, rect(PEEL.d, CURB.x1, BOT, GRADE), -DEPTH, 0, capCut);                 // the rest of the yard, to the curb
    add(street, rect(CURB.x1, X_R, BOT, ROAD.asphalt), -DEPTH, 0, capCut);           // under the road
    lawn(WALL.x1, PEEL.a, -DEPTH, 0, soil);
    lawn(PEEL.d, WALK.x0, -DEPTH, 0, soil);
    lawn(WALK.x1, CURB.x0, -DEPTH, 0, soil);

    // the three stairs. Below and behind the trench the native soil stays; the trench itself is in layers.
    const lowY = (x) => pipeY(x) - BED, topY = (x) => pipeY(x) + BED;
    const band = (x0, x1, f0, f1) => [[x0, typeof f0 === "function" ? f0(x0) : f0], [x1, typeof f0 === "function" ? f0(x1) : f0], [x1, typeof f1 === "function" ? f1(x1) : f1], [x0, typeof f1 === "function" ? f1(x0) : f1]];
    add(trench, band(PEEL.a, PEEL.d, BOT, lowY), -DEPTH, 0, capCut);                               // native soil under the trench
    add(trench, band(PEEL.a, PEEL.d, lowY, GRADE), -DEPTH, TR_Z, capNative);                       // native soil behind the trench
    lawn(PEEL.a, PEEL.d, -DEPTH, TR_Z, trench);
    add(trench, band(PEEL.a, PEEL.d, lowY, pipeY), TR_Z, 0, capCut, sandSide);                     // the bed under the pipe
    add(trench, band(PEEL.a, PEEL.c, pipeY, topY), TR_Z, 0, capCut, sandSide);                     // the bed over the pipe, stairs one and two
    add(trench, band(PEEL.a, PEEL.b, topY, TOPSOIL), TR_Z, 0, capCut, fillSide);                   // backfill, stair one
    add(peelBed, band(PEEL.c, PEEL.d, pipeY, topY), TR_Z, 0, capCut, sandSide);
    add(peelFill, band(PEEL.b, PEEL.d, topY, TOPSOIL), TR_Z, 0, capCut, fillSide);
    add(peelTop, band(PEEL.a, PEEL.d, TOPSOIL, GRADE), TR_Z, 0, capCut, topSide);
    lawn(PEEL.a, PEEL.d, TR_Z, 0, peelTop);

    // sidewalk, curb and road
    const conc = hasDoc ? tiledMat("concrete", 1.6) : natural(COLOUR.concrete);
    const concSide = natural(COLOUR.concrete);
    street.add(prism(rect(WALK.x0, WALK.x1, WALK.y0, WALK.y1), -DEPTH, 0, conc, concSide));
    street.add(prism([[CURB.x0, CURB.y0], [CURB.x1 + 0.12, CURB.y0], [CURB.x1 + 0.12, ROAD.top - 0.02], [CURB.x1, ROAD.top], [CURB.x1 - 0.03, CURB.y1], [CURB.x0, CURB.y1]], -DEPTH, 0, conc, concSide));
    const asph = hasDoc ? tiledMat("asphalt", 1.6) : natural(COLOUR.asphalt);
    asph.userData.keepDark = true;
    const asphSide = natural(COLOUR.asphalt); asphSide.userData.keepDark = true;
    const road = prism(rect(CURB.x1 + 0.12, X_R, ROAD.asphalt, ROAD.top), -DEPTH, 0, asph, asphSide);
    road.userData.keepDark = true;
    street.add(road);
    // a painted centre line at the cut end of the road: the section stops in the middle of the street
    street.add(natBox(X_R - 0.09, X_R - 0.01, ROAD.top, ROAD.top + 0.004, -DEPTH + 0.1, -0.1, 0xe9d36a, false));
  }
  stage.registerPart("soil", soil, { anchor: [3.0, -1.4, 0.01], accent: "gold" });
  stage.registerPart("trench", trench, { anchor: [(PEEL.b + PEEL.c) / 2, pipeY(-2.65) + BED, -0.25], accent: "gold" });
  stage.registerPart("peel_top", peelTop, { anchor: [-2.6, 0.04, -0.25], accent: "gold" });
  stage.registerPart("peel_fill", peelFill, { anchor: [-2.2, -1.0, 0.01], accent: "gold" });
  stage.registerPart("peel_bed", peelBed, { anchor: [-1.9, pipeY(-1.9) + 0.15, 0.01], accent: "gold" });
  stage.registerPart("street", street, { anchor: [5.2, ROAD.top, -0.4], accent: "gold" });

  /* ---------------------------------------------------------------- the house: footing, wall, floor slab, floor above */
  const house = group("house");
  const mainFloor = group("main_floor");
  {
    const conc = hasDoc ? tiledMat("concrete", 1.6) : natural(COLOUR.concrete);
    const concSide = natural(COLOUR.concrete);
    // the foundation wall, in two pieces above and below the drain's sleeve
    const sl = R_O + 0.03, yIn = lineY(WALL.x0), yOut = lineY(WALL.x1);
    house.add(prism([[WALL.x0, yIn + sl], [WALL.x1, yOut + sl], [WALL.x1, GRADE], [WALL.x0, GRADE]], -DEPTH - 0.15, 0, conc, concSide));
    mainFloor.add(prism(rect(WALL.x0, WALL.x1, GRADE, WALL.top), -DEPTH - 0.15, 0, conc, concSide));
    house.add(prism([[WALL.x0, FOOT.y1], [WALL.x1, FOOT.y1], [WALL.x1, yOut - sl], [WALL.x0, yIn - sl]], -DEPTH - 0.15, 0, conc, concSide));
    house.add(prism(rect(FOOT.x0, FOOT.x1, FOOT.y0, FOOT.y1), -DEPTH - 0.15, 0, conc, concSide));
    // floor slab, with notches where the stack, the floor drain and the cleanout pass through
    const notches = [{ x: STACK_X, r: R_O + 0.006 }, { x: FD.x, r: FD.r + 0.006 }, { x: CO_X, r: 0.066 }];
    const slab = meshOf(slabGeo(X_L, WALL.x0, SLAB_BOT, FLOOR, DEPTH, notches), concSide, 30);
    house.add(slab);
    const xs = [X_L, ...notches.flatMap((n) => [n.x - n.r, n.x + n.r]), WALL.x0];
    for (let i = 0; i < xs.length; i += 2) house.add(polyMesh(rect(xs[i], xs[i + 1], SLAB_BOT, FLOOR), 0.002, conc));
    // the basement's back wall
    house.add(box(X_L, WALL.x0, FLOOR, GRADE, -DEPTH - 0.15, -DEPTH, "clayMid"));
    mainFloor.add(box(X_L, WALL.x0, GRADE, FRAME.joist, -DEPTH - 0.15, -DEPTH, "clayMid"));
    // floor framing above: sill plate, rim joist, joists, subfloor (cut)
    mainFloor.add(natBox(WALL.x0 + 0.02, WALL.x1, WALL.top, FRAME.sill, -DEPTH - 0.15, 0, COLOUR.woodDark));
    mainFloor.add(natBox(WALL.x1 - 0.06, WALL.x1, FRAME.sill, FRAME.joist, -DEPTH - 0.15, 0, COLOUR.wood));
    [-0.4, -0.8, -1.2, -1.6].forEach((z) => mainFloor.add(natBox(X_L, WALL.x1 - 0.06, FRAME.sill, FRAME.joist, z - 0.025, z + 0.025, COLOUR.wood)));
    const sub = meshOf(slabGeo(X_L, WALL.x1, FRAME.joist, FRAME.sub, DEPTH + 0.15, [{ x: STACK_X, r: R_O + 0.006 }]), natural(COLOUR.woodDark), 30);
    mainFloor.add(sub);
  }
  stage.registerPart("house", house, { anchor: [-6.4, -0.5, -1.5], accent: "cobalt" });
  stage.registerPart("main_floor", mainFloor, { anchor: [-6.4, 0.64, -0.3], accent: "cobalt" });

  const drainMat = () => kit(COLOUR.drain, { roughness: 0.5, side: THREE.DoubleSide });

  // the storey above, cut like the rest, with the stack carrying on up through the roof as the plumbing vent
  const houseTop = group("house_top");
  {
    const Z0 = ROOF.z;
    houseTop.add(prism(rect(WALL.x0 + 0.06, WALL.x1, FRAME.sub, ROOF.eave), Z0, 0, natural(0xcfc4b0), natural(0xe4ddd0)));   // outside wall, cut
    houseTop.add(box(X_L, WALL.x0 + 0.06, FRAME.sub, ROOF.eave, Z0, Z0 + 0.12, "clayMid"));                              // back wall
    const wx0 = -6.9, wx1 = -6.0, wy0 = 0.86, wy1 = 1.2, wz = Z0 + 0.12;
    houseTop.add(natBox(wx0 - 0.03, wx1 + 0.03, wy0 - 0.03, wy1 + 0.03, wz, wz + 0.02, 0xf2f0ea, false));
    houseTop.add(natBox(wx0, wx1, wy0, wy1, wz + 0.02, wz + 0.024, 0x9fc4dc, false));
    houseTop.add(natBox((wx0 + wx1) / 2 - 0.012, (wx0 + wx1) / 2 + 0.012, wy0, wy1, wz + 0.02, wz + 0.03, 0xf2f0ea, false));
    houseTop.add(natBox(X_L, WALL.x1, ROOF.eave - 0.05, ROOF.eave, Z0, 0, 0xd8d0c0));                                    // ceiling, cut
    const T = ROOF.t, k = T / Math.cos(Math.atan((ROOF.ridge - ROOF.eave) / (ROOF.xr - ROOF.ridgeX)));
    const roofPts = [[X_L, roofY(X_L)], [ROOF.ridgeX, ROOF.ridge], [ROOF.xr, roofY(ROOF.xr)], [ROOF.xr, roofY(ROOF.xr) + k], [ROOF.ridgeX, ROOF.ridge + k], [X_L, roofY(X_L) + k]];
    const roof = prism(roofPts, Z0 - 0.1, 0.0, natural(0x8b8478), natural(0x9a938a, { side: THREE.DoubleSide }));
    addArchitecturalEdges(roof, 30);
    houseTop.add(roof);
    const ventTop = roofY(STACK_X) + k + 0.2;
    houseTop.add(halfPipe(elbowPath([[STACK_X, FRAME.sub], [STACK_X, ventTop]], 0.01), R_O * 0.8, R_I * 0.8, drainMat(), 20));
    houseTop.add(halfRingY(STACK_X, roofY(STACK_X) + k - 0.01, roofY(STACK_X) + k + 0.03, R_O + 0.03, R_O * 0.8 + 0.001, 0x9b9991));
    houseTop.add(halfRingY(STACK_X, FRAME.sub - 0.01, FRAME.sub + 0.05, R_O + 0.014, R_O * 0.8, 0xc9ccd0));   // reducer where the vent leaves the stack
  }
  stage.registerPart("house_top", houseTop, { anchor: [ROOF.ridgeX, ROOF.ridge + 0.1, 0.0], accent: "cobalt" });

  /* ---------------------------------------------------------------- stack, building drain, floor drain, cleanout */
  const stack = group("stack");
  stack.add(halfPipe(elbowPath([[STACK_X, FRAME.sub], [STACK_X, GRADE]], 0.01), R_O, R_I, drainMat(), 20));
  stack.add(halfRingY(STACK_X, GRADE - 0.04, GRADE + 0.04, R_O + 0.014, R_O - 0.004, 0xc9ccd0));      // coupling on the stack
  stage.registerPart("stack", stack, { anchor: [STACK_X + R_O, -0.9, 0.01], accent: "orange" });

  const drain = group("building_drain");
  drain.add(halfPipe(DRAIN_CURVE, R_O, R_I, drainMat(), 150));
  drain.add(boreBand(DRAIN_CURVE, R_I - 0.002, 150));
  drain.add(collars([
    { x: WALL.x0 + 0.15, y: lineY(WALL.x0 + 0.15), ang: -SLOPE, len: 0.3 },                           // sleeve through the wall
  ], R_O + 0.03, R_O + 0.001, natural(0x8f8a80, { side: THREE.DoubleSide })));
  drain.add(collars([WALL.x0 - 0.012, WALL.x1 + 0.012].map((x) => ({ x, y: lineY(x), ang: -SLOPE, len: 0.03 })), R_O + 0.04, R_O + 0.001, natural(0x6f6a62, { side: THREE.DoubleSide })));   // seals at each face
  drain.add(collars([{ x: OUT_X, y: lineY(OUT_X), ang: -SLOPE, len: 0.12 }], R_O + 0.02, R_O - 0.004, natural(0x8d949b, { side: THREE.DoubleSide })));   // coupling to the sewer line
  stage.registerPart("building_drain", drain, { anchor: [-7.2, lineY(-7.2) - R_O, 0.01], accent: "orange" });

  const floorDrain = group("floor_drain");
  floorDrain.add(halfRingY(FD.x, -1.84, FLOOR, FD.r, FD.r - 0.014, 0x9b9991));                      // body through the slab
  floorDrain.add(halfRingY(FD.x, FLOOR - 0.012, FLOOR + 0.01, FD.r + 0.035, 0.001, 0x8a8f96));        // grate
  floorDrain.add(halfPipe(elbowPath([[FD.x, -1.84], ...TRAP_PTS.slice(1)], 0.05), 0.05, 0.04, drainMat(), 60));   // trap, and its arm into the drain
  floorDrain.add(collars([{ x: TRAP_PTS[5][0], y: lineY(TRAP_PTS[5][0]), ang: -SLOPE, len: 0.18 }], R_O + 0.014, R_O - 0.002, kit(0xc9ccd0, { side: THREE.DoubleSide })));   // the wye on the drain
  // the water that always sits in the trap and keeps sewer gas out
  floorDrain.add(polyMesh([[FD.x - 0.04, -1.9], [FD.x + 0.2, -1.9], [FD.x + 0.2, -1.975], [FD.x - 0.04, -1.975]], -0.006, flat(FLOW.drain, 0.9)));
  stage.registerPart("floor_drain", floorDrain, { anchor: [FD.x - 0.07, FLOOR + 0.012, 0.01], accent: "orange" });

  const cleanout = group("cleanout");
  cleanout.add(halfPipe(CO_CURVE, 0.06, 0.05, drainMat(), 30));
  cleanout.add(halfRingY(CO_X, FLOOR - 0.03, FLOOR + 0.02, 0.078, 0.06, 0xc9ccd0));                  // threaded fitting at the floor
  stage.registerPart("cleanout", cleanout, { anchor: [CO_X + 0.07, FLOOR - 0.1, 0.01], accent: "orange" });
  const cleanoutCap = group("cleanout_cap");
  cleanoutCap.add(halfRingY(CO_X, FLOOR + 0.02, FLOOR + 0.055, 0.082, 0.001, COLOUR.brass));
  cleanoutCap.add(halfRingY(CO_X, FLOOR + 0.055, FLOOR + 0.085, 0.028, 0.001, COLOUR.brass));        // its square nut
  stage.registerPart("cleanout_cap", cleanoutCap, { anchor: [CO_X + 0.06, FLOOR + 0.06, 0.01], accent: "orange" });

  // where a backwater valve would sit: a dashed outline round the drain, between the floor drain and the cleanout
  const valveSpot = group("valve_spot");
  {
    const y0 = lineY(VALVE.x1) - R_O - 0.07, y1 = FLOOR + 0.03;
    valveSpot.add(dashes([[[VALVE.x0, y0], [VALVE.x1, y0]], [[VALVE.x1, y0], [VALVE.x1, y1]], [[VALVE.x1, y1], [VALVE.x0, y1]], [[VALVE.x0, y1], [VALVE.x0, y0]]], { dash: 0.07, gap: 0.045, t: 0.02 }));
  }
  stage.registerPart("valve_spot", valveSpot, { anchor: [VALVE.x0, FLOOR + 0.03, 0.02], accent: "teal" });

  /* ---------------------------------------------------------------- the sewer line: clay tile or plastic */
  const sewer = group("sewer");
  const clayPipe = new THREE.Group(), plasticPipe = new THREE.Group();
  {
    const geo = halfPipeGeo(SEWER_CURVE, R_O, R_I, 420);
    const saddleAng = Math.atan2(SEWER_PTS.at(-1)[1] - SEWER_PTS.at(-2)[1], SEWER_PTS.at(-1)[0] - SEWER_PTS.at(-2)[0]);
    const saddle = { x: SADDLE.x - 0.03, y: SADDLE.y + 0.035, ang: saddleAng, len: 0.1 };
    clayPipe.add(meshOf(geo, natural(COLOUR.clay, { roughness: 0.8, side: THREE.DoubleSide }), 40));
    clayPipe.add(collars(CLAY_JOINTS.map((x) => onPipe(x, 0.11)), R_O + 0.028, R_O + 0.001, natural(COLOUR.clayBell, { roughness: 0.8, side: THREE.DoubleSide })));
    clayPipe.add(collars([saddle], R_O + 0.035, R_O + 0.001, natural(0x8d949b, { side: THREE.DoubleSide })));
    plasticPipe.add(meshOf(geo, natural(COLOUR.plastic, { roughness: 0.4, side: THREE.DoubleSide }), 40));
    plasticPipe.add(collars(PLASTIC_JOINTS.map((x) => onPipe(x, 0.16)), R_O + 0.018, R_O + 0.001, natural(COLOUR.plasticBell, { roughness: 0.4, side: THREE.DoubleSide })));
    plasticPipe.add(collars([saddle], R_O + 0.035, R_O + 0.001, natural(0x8d949b, { side: THREE.DoubleSide })));
  }
  sewer.add(clayPipe, plasticPipe, boreBand(SEWER_CURVE, R_I - 0.002, 420));
  stage.registerPart("sewer", sewer, { anchor: [3.4, pipeY(3.4) + R_O, 0.01], accent: "orange" });
  stage.registerPart("joint", group("joint"), { anchor: [JOINT_X, pipeY(JOINT_X) + R_O + 0.02, -0.05], accent: "orange" });

  // the city main, running along the street: cut across, so it shows as a ring with water in the bottom
  const cityMain = group("city_main");
  {
    const gap = (40 * Math.PI) / 180, start = (3 * Math.PI) / 4 + gap / 2, len = Math.PI * 2 - gap;   // open where the saddle comes in
    const mainMat = kit(COLOUR.main, { side: THREE.DoubleSide, roughness: 0.7 });
    const tube = meshOf(new THREE.CylinderGeometry(MAIN.rO, MAIN.rO, DEPTH, 48, 1, true, start + Math.PI / 2, len).rotateX(Math.PI / 2), mainMat);
    tube.position.set(MAIN.x, MAIN.y, -DEPTH / 2);
    const inner = meshOf(new THREE.CylinderGeometry(MAIN.rI, MAIN.rI, DEPTH, 48, 1, true).rotateX(Math.PI / 2), kit(0xaeb3b8, { side: THREE.BackSide, roughness: 0.8 }));
    inner.position.copy(tube.position);
    const ring = meshOf(new THREE.RingGeometry(MAIN.rI, MAIN.rO, 48, 1, start, len), kit(COLOUR.main, { side: THREE.DoubleSide }));
    ring.position.set(MAIN.x, MAIN.y, 0.003);
    cityMain.add(tube, inner, ring);
    // water in the bottom third
    const wy = MAIN.y - MAIN.rI * 0.42, half = Math.sqrt(MAIN.rI ** 2 - (MAIN.rI * 0.42) ** 2), a0 = Math.atan2(-MAIN.rI * 0.42, half);
    const seg = new THREE.Shape();
    seg.absarc(MAIN.x, MAIN.y, MAIN.rI, Math.PI - a0, a0 + Math.PI * 2, false);
    const segMesh = new THREE.Mesh(new THREE.ShapeGeometry(seg, 24), flat(COLOUR.pool, 0.95));
    segMesh.position.z = 0.002;
    cityMain.add(segMesh);
    const surf = new THREE.Mesh(new THREE.PlaneGeometry(half * 2, DEPTH).rotateX(-Math.PI / 2), flat(COLOUR.pool, 0.9));
    surf.position.set(MAIN.x, wy, -DEPTH / 2);
    cityMain.add(surf);
  }
  stage.registerPart("city_main", cityMain, { anchor: [MAIN.x + MAIN.rO * 0.7, MAIN.y + MAIN.rO * 0.7, 0.01], accent: "orange" });

  // the property line: a stake on the lawn and a dashed line down the cut face
  const propLine = group("property_line");
  propLine.add(dashes([[[PROP_X, GRADE], [PROP_X, BOT + 0.15]]], { dash: 0.1, gap: 0.07, t: 0.022 }));
  propLine.add(natBox(PROP_X - 0.02, PROP_X + 0.02, GRADE, 0.42, -0.05, -0.01, 0xe9e4d6, false));
  propLine.add(keepDark(natBox(PROP_X - 0.024, PROP_X + 0.024, 0.34, 0.44, -0.054, -0.006, 0xe8743b, false)));
  stage.registerPart("property_line", propLine, { anchor: [PROP_X, 0.44, -0.03], accent: "gold" });

  /* ---------------------------------------------------------------- the tree and its roots */
  const tree = group("tree");
  const treeRoots = group("tree_roots");   // the roots and a low stump: the close views leave the crown out
  const rootMat = natural(COLOUR.root, { roughness: 0.9 });
  const rootTipClay = new THREE.Group(), rootTipPlastic = new THREE.Group();
  {
    const trunk = meshOf(new THREE.CylinderGeometry(0.09, 0.14, 0.8, 14), natural(COLOUR.bark));
    trunk.position.set(TREE.x, 0.4, TREE.z);
    tree.add(trunk);
    const leaf = natural(COLOUR.leaf, { roughness: 0.95 }), leaf2 = natural(COLOUR.leafLight, { roughness: 0.95 });
    const ball = new THREE.IcosahedronGeometry(1, 2);
    [[0, 1.12, 0, 0.5, leaf], [-0.36, 0.95, 0.08, 0.34, leaf2], [0.37, 0.98, -0.06, 0.36, leaf2], [0.04, 1.45, 0.05, 0.32, leaf2]].forEach(([dx, y, dz, r, m]) => {
      const b = meshOf(ball, m); b.scale.setScalar(r); b.position.set(TREE.x + dx, y, TREE.z + dz); tree.add(b);
    });
    const stump = meshOf(new THREE.CylinderGeometry(0.128, 0.14, 0.16, 14), natural(COLOUR.bark));
    stump.position.set(TREE.x, 0.08, TREE.z);
    const ringsTop = meshOf(new THREE.CylinderGeometry(0.12, 0.12, 0.012, 14), natural(0xcdb48c));
    ringsTop.position.set(TREE.x, 0.166, TREE.z);
    treeRoots.add(stump, ringsTop);
    // roots on the cut face. The middle one heads for the pipe joint.
    const Z = 0.02, jy = pipeY(ROOT_X) + R_O + 0.028;
    treeRoots.add(taperTube([[TREE.x, 0.0], [TREE.x - 0.02, -0.5], [TREE.x + 0.05, -1.2], [ROOT_X + 0.01, -1.8], [ROOT_X, jy + 0.12]], 0.05, 0.022, Z, rootMat));
    treeRoots.add(taperTube([[TREE.x - 0.02, -0.12], [TREE.x - 0.3, -0.45], [TREE.x - 0.52, -1.0], [TREE.x - 0.5, -1.55]], 0.035, 0.008, Z, rootMat));
    treeRoots.add(taperTube([[TREE.x + 0.02, -0.1], [TREE.x + 0.35, -0.4], [TREE.x + 0.75, -0.75], [TREE.x + 0.95, -1.3]], 0.035, 0.008, Z, rootMat));
    treeRoots.add(taperTube([[TREE.x - 0.01, -0.7], [TREE.x - 0.25, -1.15], [TREE.x - 0.28, -1.7], [TREE.x - 0.2, -2.0]], 0.024, 0.006, Z, rootMat));
    treeRoots.add(taperTube([[TREE.x + 0.05, -1.0], [TREE.x + 0.35, -1.5], [TREE.x + 0.42, -2.0]], 0.022, 0.006, Z, rootMat));
    // clay: the root goes in at the joint. Plastic: it meets a sealed pipe and turns along it.
    rootTipClay.add(taperTube([[ROOT_X, jy + 0.13], [ROOT_X, jy], [ROOT_X + 0.01, pipeY(ROOT_X) + R_I - 0.01]], 0.022, 0.014, Z, rootMat, 12));
    rootTipPlastic.add(taperTube([[ROOT_X, jy + 0.13], [ROOT_X + 0.02, jy + 0.04], [ROOT_X + 0.14, jy + 0.0], [ROOT_X + 0.42, jy - 0.02]], 0.022, 0.005, Z, rootMat, 16));
    treeRoots.add(rootTipClay, rootTipPlastic);
  }
  keepDark(tree); keepDark(treeRoots);
  stage.registerPart("tree", tree, { anchor: [TREE.x + 0.1, 0.5, TREE.z + 0.1], accent: "gold" });
  stage.registerPart("tree_roots", treeRoots, { anchor: [TREE.x + 0.36, -0.42, 0.03], accent: "gold" });

  /* ---------------------------------------------------------------- trouble inside the pipe, sized by the blockage */
  const ZD = -0.006;   // decals sit just behind the cut, inside the open half pipe
  // roots: a mass that hangs from the joint and grows down and along the pipe
  const rootsIn = group("roots_in");
  const rootMass = new THREE.Group();
  {
    const pts = [[-0.34, 0], [-0.3, -0.3], [-0.2, -0.62], [-0.12, -0.84], [-0.03, -1.0], [0.06, -0.9], [0.16, -0.97], [0.26, -0.7], [0.36, -0.42], [0.44, -0.16], [0.47, 0]];
    rootMass.add(polyMesh(pts, 0, flat(COLOUR.rootMass)));
    rootMass.position.set(ROOT_X, pipeY(ROOT_X) + R_I, ZD);
    rootMass.rotation.z = slopeAt(ROOT_X);
  }
  rootsIn.add(rootMass);
  stage.registerPart("roots_in", rootsIn, { anchor: [ROOT_X + 0.02, pipeY(ROOT_X) + R_I - 0.02, 0.0], accent: "ember" });

  // grease: a lining on the pipe wall just before the tree, thicker on the bottom
  const grease = group("grease");
  const greaseBot = new THREE.Group(), greaseTop = new THREE.Group();
  {
    const L = GREASE.x1 - GREASE.x0, mid = (GREASE.x0 + GREASE.x1) / 2;
    const lens = (sign) => { const a = []; for (let i = 0; i <= 24; i++) { const u = i / 24; a.push([(u - 0.5) * L, sign * (0.35 + 0.65 * Math.sin(Math.PI * u) ** 0.6) * (0.9 + 0.1 * Math.sin(u * 23))]); } return [[-L / 2, 0], ...a, [L / 2, 0]]; };
    greaseBot.add(polyMesh(lens(1), 0, flat(COLOUR.grease)));
    greaseTop.add(polyMesh(lens(-1), 0, flat(COLOUR.grease)));
    greaseBot.position.set(mid, pipeY(mid) - R_I, ZD); greaseTop.position.set(mid, pipeY(mid) + R_I, ZD);
    greaseBot.rotation.z = greaseTop.rotation.z = slopeAt(mid);
  }
  grease.add(greaseBot, greaseTop);
  stage.registerPart("grease", grease, { anchor: [(GREASE.x0 + GREASE.x1) / 2, pipeY((GREASE.x0 + GREASE.x1) / 2) - R_I + 0.02, 0.0], accent: "gold" });

  // the belly: a sag that holds standing water, with solids settling in it
  const belly = group("belly");
  const lipY = lineY(BELLY.x1) - R_I;                               // the water stands level with the downstream lip
  const bellyXs = []; for (let i = 0; i <= 40; i++) bellyXs.push(BELLY.x0 + ((BELLY.x1 - BELLY.x0) * i) / 40);
  const invert = (x) => pipeY(x) - R_I;
  const sedGeo = new THREE.BufferGeometry();
  {
    const wet = bellyXs.filter((x) => invert(x) < lipY - 0.002);
    belly.add(polyMesh([...wet.map((x) => [x, invert(x)]), ...wet.map((x) => [x, lipY]).reverse()], ZD, flat(COLOUR.pool, 0.92)));
    sedGeo.setAttribute("position", new THREE.Float32BufferAttribute(new Float32Array(bellyXs.length * 2 * 3), 3));
    const idx = []; for (let i = 0; i < bellyXs.length - 1; i++) { const a = i * 2; idx.push(a, a + 2, a + 1, a + 1, a + 2, a + 3); }
    sedGeo.setIndex(idx);
    const sed = new THREE.Mesh(sedGeo, flat(COLOUR.sediment));
    sed.position.z = ZD + 0.002; sed.frustumCulled = false;
    belly.add(sed);
  }
  let sedShown = -1;
  const setSediment = (b) => {
    if (Math.abs(b - sedShown) < 0.002) return;
    sedShown = b;
    const p = sedGeo.attributes.position;
    bellyXs.forEach((x, i) => {
      const u = (x - BELLY.x0) / (BELLY.x1 - BELLY.x0), y0 = invert(x);
      const t = Math.min(2 * R_I - 0.004, (0.012 + b * 2 * R_I * 0.98) * Math.sin(Math.PI * u) ** 0.6);
      p.setXYZ(i * 2, x, y0, 0); p.setXYZ(i * 2 + 1, x, y0 + t, 0);
    });
    p.needsUpdate = true;
  };
  setSediment(0.3);
  stage.registerPart("belly", belly, { anchor: [1.3, invert(1.3) + 0.02, 0.0], accent: "cobalt" });

  /* ---------------------------------------------------------------- flows */
  const WET = -0.045;   // the stream runs along the bottom of the pipe
  const houseFlow = group("flow_house");
  const drainPts = DRAIN_CURVE.getSpacedPoints(90).map((v) => [v.x, v.y + (v.y < -1.9 ? WET * Math.min(1, (v.x - STACK_X) / 0.3) : 0), ZF]);
  const flowStack = onTopFlow(flowRibbon({ curves: [[[STACK_X, FRAME.sub + 0.02, ZF], [STACK_X, 0.3, ZF], [STACK_X, GRADE + 0.02, ZF]]], radius: 0.042, color: WASTE, speed: 0.34, particleCount: 5, opacity: 0.95 }));
  const flowDrain = onTopFlow(flowRibbon({ curves: [drainPts], radius: 0.046, color: WASTE, speed: 0.34, particleCount: 16, opacity: 0.95 }));
  houseFlow.add(flowStack.group, flowDrain.group);
  stage.registerPart("flow_house", houseFlow, { anchor: [-6.3, lineY(-6.3) + WET, 0.01], accent: "orange" });

  const yardFlow = group("flow_yard");
  const seg = (x0, x1) => xyz(runPts(x0, x1, WET, 0.1), ZF);
  const flowA = onTopFlow(flowRibbon({ curves: [seg(OUT_X - 0.02, ROOT_X)], radius: 0.046, color: WASTE, speed: 0.34, particleCount: 18, opacity: 0.95 }));
  const flowB = onTopFlow(flowRibbon({ curves: [seg(ROOT_X, PLASTIC_BLOCK_X)], radius: 0.046, color: WASTE, speed: 0.34, particleCount: 9, opacity: 0.95 }));
  const flowC = onTopFlow(flowRibbon({
    curves: [[...seg(PLASTIC_BLOCK_X, 5.4), [5.56, lineY(5.56) - 0.05, ZF], [5.68, SADDLE.y + 0.03, ZF], [SADDLE.x + 0.06, SADDLE.y - 0.07, ZF], [MAIN.x - 0.06, MAIN.y - 0.02, ZF]]],
    radius: 0.046, color: WASTE, speed: 0.34, particleCount: 20, opacity: 0.95,
  }));
  yardFlow.add(flowA.group, flowB.group, flowC.group);
  stage.registerPart("flow_yard", yardFlow, { anchor: [-3.3, pipeY(-3.3) + WET, 0.01], accent: "orange" });

  // the city's own flow in the main, running away along the street
  const mainFlow = group("main_flow");
  const flowMain = flowRibbon({ curves: [[[MAIN.x, MAIN.y - MAIN.rI * 0.36, -0.05], [MAIN.x, MAIN.y - MAIN.rI * 0.36, -0.8], [MAIN.x, MAIN.y - MAIN.rI * 0.36, -1.55]]], radius: 0.05, color: WASTE, speed: 0.3, particleCount: 6, opacity: 0.9 });
  mainFlow.add(flowMain.group);
  stage.registerPart("main_flow", mainFlow, { anchor: [MAIN.x, MAIN.y - MAIN.rI * 0.5, 0.01], accent: "orange" });

  /* ---------------------------------------------------------------- a backup, when the model says so */
  const backup = group("backup");
  const backupClayOnly = new THREE.Group(), backupPlasticMore = new THREE.Group();
  const puddle = new THREE.Mesh(new THREE.CircleGeometry(1, 40).rotateX(-Math.PI / 2), flat(COLOUR.backup, 0.82));
  {
    const water = flat(COLOUR.backup, 0.95);
    const solidHalf = (curve, r, n) => { const m = new THREE.Mesh(halfPipeGeo(curve, r, 0.0005, n, 10), water); m.position.z = -0.002; return m; };
    // the stack up to floor level, the drain under the slab, the cleanout riser and the floor drain with its trap
    backup.add(solidHalf(elbowPath([[STACK_X, FLOOR], [STACK_X, lineY(STACK_X)], [OUT_X, lineY(OUT_X)]], 0.26), R_I - 0.003, 120));
    backup.add(solidHalf(elbowPath([[CO_X - 0.2, lineY(CO_X - 0.2) + 0.03], [CO_X, lineY(CO_X) + 0.22], [CO_X, FLOOR - 0.03]], 0.06), 0.047, 24));
    backup.add(solidHalf(TRAP_CURVE, 0.037, 50));
    backup.add(polyMesh(rect(FD.x - FD.r + 0.016, FD.x + FD.r - 0.016, -1.84, FLOOR + 0.004), -0.004, water));
    backup.add(solidHalf(smooth(runPts(OUT_X, ROOT_X)), R_I - 0.003, 160));
    backupPlasticMore.add(solidHalf(smooth(runPts(ROOT_X, PLASTIC_BLOCK_X)), R_I - 0.003, 80));
    backup.add(backupClayOnly, backupPlasticMore);
    puddle.position.set(FD.x + 0.1, FLOOR + 0.014, -0.42);
    puddle.scale.set(0.01, 1, 0.01);
    backup.add(puddle);
  }
  stage.registerPart("backup", backup, { anchor: [FD.x + 0.3, FLOOR + 0.02, -0.2], accent: "ember" });

  /* ---------------------------------------------------------------- extras for single steps */

  // slope: a level line from the pipe at the house, and the fall measured down to the pipe near the main
  const slopeMarks = group("slope_marks");
  const SL = { x0: OUT_X, x1: 5.3 };
  {
    const y0 = lineY(SL.x0), y1 = lineY(SL.x1);
    slopeMarks.add(dashes([[[SL.x0, y0], [SL.x1, y0]]], { dash: 0.14, gap: 0.08, t: 0.02 }));
    slopeMarks.add(dashes([[[SL.x1, y0], [SL.x1, y1]], [[SL.x1 - 0.09, y0], [SL.x1 + 0.09, y0]], [[SL.x1 - 0.09, y1], [SL.x1 + 0.09, y1]]], { dash: 1, gap: 0, t: 0.03, color: 0xb7e23a, z: 0.018 }));
  }
  stage.registerPart("slope_marks", slopeMarks, { anchor: [-1.9, lineY(SL.x0) + 0.01, 0.02], accent: "orange" });
  stage.registerPart("fall", group("fall"), { anchor: [SL.x1, (lineY(SL.x0) + lineY(SL.x1)) / 2, 0.02], accent: "orange" });

  // the inspection camera: reel and screen on the floor, push cable down the open cleanout, lit head in the pipe
  const camera = group("camera");
  const CAM_X = -1.75;
  {
    const RX = -6.35, RZ = -0.75;
    const frame = kit(0x8d949b);
    const drum = meshOf(new THREE.TorusGeometry(0.2, 0.05, 10, 28), kit(COLOUR.cable, { roughness: 0.5 }));
    drum.position.set(RX, FLOOR + 0.3, RZ);
    const hub = meshOf(new THREE.CylinderGeometry(0.06, 0.06, 0.14, 14).rotateX(Math.PI / 2), frame); hub.position.copy(drum.position);
    camera.add(drum, hub);
    [[-0.17, 0], [0.17, 0]].forEach(([dx]) => { const leg = meshOf(new THREE.BoxGeometry(0.03, 0.34, 0.03), frame); leg.position.set(RX + dx, FLOOR + 0.17, RZ); leg.rotation.z = -dx * 1.6; camera.add(leg); });
    const foot = meshOf(new THREE.BoxGeometry(0.62, 0.025, 0.3), frame); foot.position.set(RX, FLOOR + 0.013, RZ); camera.add(foot);
    // the screen, on an arm above the reel
    const arm = meshOf(new THREE.BoxGeometry(0.025, 0.4, 0.025), frame); arm.position.set(RX - 0.22, FLOOR + 0.52, RZ); camera.add(arm);
    const scr = meshOf(new THREE.BoxGeometry(0.36, 0.26, 0.04), kit(0x5b616a)); scr.position.set(RX - 0.22, FLOOR + 0.8, RZ); camera.add(scr);
    const pic = new THREE.Mesh(new THREE.PlaneGeometry(0.3, 0.2), flat(0xc9e7b0)); pic.position.set(RX - 0.22, FLOOR + 0.8, RZ + 0.022); camera.add(pic);
    const ringPic = new THREE.Mesh(new THREE.RingGeometry(0.045, 0.075, 24), flat(0x55713f)); ringPic.position.set(RX - 0.22, FLOOR + 0.8, RZ + 0.024); camera.add(ringPic);
    // the push cable
    const UP = 0.045;
    const cablePts = [
      [RX + 0.2, FLOOR + 0.3, RZ], [RX + 0.42, FLOOR + 0.5, RZ + 0.2], [CO_X - 0.12, FLOOR + 0.42, -0.2], [CO_X, FLOOR + 0.16, -0.03], [CO_X, FLOOR - 0.2, -0.03],
      [CO_X + 0.005, lineY(CO_X) + 0.2, -0.03], [CO_X + 0.16, lineY(CO_X + 0.16) + UP + 0.015, -0.03],
      ...runPts(CO_X + 0.3, CAM_X - 0.1, UP, 0.25).map(([x, y]) => [x, y, -0.03]),
    ].map((p) => new THREE.Vector3(...p));
    const cable = meshOf(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(cablePts, false, "centripetal"), 260, 0.02, 8, false), kit(COLOUR.cable, { roughness: 0.5 }));
    camera.add(cable);
    // the head, with its light shining down the pipe toward the tree
    const ang = slopeAt(CAM_X);
    const head = new THREE.Group();
    head.add(meshOf(new THREE.CylinderGeometry(0.05, 0.05, 0.17, 14).rotateZ(Math.PI / 2), kit(0x6b727b)));
    const lens = new THREE.Mesh(new THREE.CircleGeometry(0.03, 16).rotateY(Math.PI / 2), flat(0xfff6c8)); lens.position.x = 0.077; head.add(lens);
    const beam = new THREE.Mesh(new THREE.ConeGeometry(0.1, 0.55, 20, 1, true).rotateZ(Math.PI / 2), flat(0xfff2a8, 0.4));
    beam.position.x = 0.075 + 0.275; head.add(beam);
    head.position.set(CAM_X - 0.03, pipeY(CAM_X) + UP - 0.01, -0.03); head.rotation.z = ang;
    camera.add(head);
  }
  keepDark(camera);
  stage.registerPart("camera", camera, { anchor: [CAM_X - 0.03, pipeY(CAM_X) + 0.06, 0.0], accent: "orange" });
  stage.registerPart("reel", group("reel"), { anchor: [-6.57, FLOOR + 0.93, -0.75], accent: "orange" });

  // drawn signs of a failing line: a wet, greener strip of lawn over the pipe and a small pool at the floor drain
  const signs = group("signs");
  {
    const wet = new THREE.MeshStandardMaterial({ color: 0x5f8f3e, roughness: 0.35 });
    wet.userData.lockColor = true; wet.userData.keepDark = true;
    const strip = new THREE.Mesh(new THREE.BoxGeometry(2.1, 0.012, 0.5), wet);
    strip.position.set(1.05, 0.047, -0.27);
    signs.add(strip);
    const mud = flat(0x6d6a45, 0.85);
    [[0.75, -0.2, 0.26], [1.45, -0.32, 0.2]].forEach(([x, z, r]) => { const m = new THREE.Mesh(new THREE.CircleGeometry(r, 28).rotateX(-Math.PI / 2), mud); m.scale.set(1.5, 1, 0.6); m.position.set(x, 0.056, z); signs.add(m); });
    const pool = new THREE.Mesh(new THREE.CircleGeometry(0.3, 32).rotateX(-Math.PI / 2), flat(COLOUR.backup, 0.82));
    pool.scale.set(1.2, 1, 0.75); pool.position.set(FD.x + 0.08, FLOOR + 0.013, -0.36);
    signs.add(pool);
  }
  stage.registerPart("signs", signs, { anchor: [1.2, 0.06, -0.15], accent: "ember" });
  stage.registerPart("sign_pool", group("sign_pool"), { anchor: [FD.x + 0.25, FLOOR + 0.02, -0.3], accent: "ember" });

  /* ---------------------------------------------------------------- animation from the model */
  const num = (v, f) => (Number.isFinite(Number(v)) ? Number(v) : f);
  let shownB = 0.3, pud = 0;
  const D = 2 * R_I;

  return sceneHandle(stage, (d, sim) => {
    const plastic = sim.variant === "plastic";
    const flow = Math.max(0.1, Math.min(1, num(sim.flowNorm, 0.7)));
    const pass = Math.max(0, Math.min(1, num(sim.passNorm, 1)));
    const backsUp = Boolean(sim.backsUp);
    const rise = num(sim.backupNorm, 0);
    shownB += (Math.max(0, Math.min(0.95, num(sim.blockNorm, 0.3))) - shownB) * Math.min(1, d * 5);
    const b = shownB;

    // which pipe is in the ground
    clayPipe.visible = !plastic; plasticPipe.visible = plastic;
    rootTipClay.visible = !plastic; rootTipPlastic.visible = plastic;

    // trouble grows with the blockage
    rootMass.visible = !plastic && b > 0.01;
    rootMass.scale.set(0.55 + 0.6 * b, Math.max(0.001, b * D), 1);
    const g = 0.012 + b * D;
    greaseBot.scale.set(1, g * 0.6, 1); greaseTop.scale.set(1, g * 0.4, 1);
    setSediment(b);

    // the backup: standing water behind the blockage and a pool that spreads from the floor drain
    backup.userData.hiddenBySim = !backsUp && pud < 0.02;
    backupPlasticMore.visible = plastic;
    pud += ((backsUp ? 0.25 + 0.75 * rise : 0) - pud) * Math.min(1, d * (backsUp ? 0.6 : 3));
    puddle.scale.set(Math.max(0.01, pud * 0.85), 1, Math.max(0.01, pud * 0.5));

    // water on the move: full speed where it runs free, a crawl behind the blockage, and only what gets past beyond it
    const free = { speedScale: 0.55 + 0.9 * flow, opacityScale: 0.6 + 0.5 * flow };
    const held = { speedScale: 0.12, opacityScale: 0.25 };
    const past = { speedScale: (0.55 + 0.9 * flow) * (0.35 + 0.65 * pass), opacityScale: (0.6 + 0.5 * flow) * (0.25 + 0.75 * pass) };
    flowStack.update(d, free);
    flowDrain.update(d, backsUp ? held : free);
    flowA.update(d, backsUp ? held : free);
    flowB.update(d, backsUp ? (plastic ? held : past) : free);
    flowC.update(d, backsUp ? past : free);
    flowMain.update(d, { speedScale: 1, opacityScale: 1 });
  });
}

globalThis.STUDIO_SCENE = { mount };
