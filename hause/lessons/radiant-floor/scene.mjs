import * as THREE from "three";
import { addArchitecturalEdges, baseMount, createStudioStage, flowRibbon } from "lesson-engine";
import { FLOW, glow, plate, rod, sceneHandle, solid } from "../_shared/scene-kit.mjs";

/**
 * A heated basement floor, drawn as a section like an architect's cut drawing. Everything in front of the cut
 * plane is removed, so the soil, the foundation wall, the gravel, the foam, the concrete floor slab and the
 * floor covering all show as shaded cut faces. The equipment that feeds the floor hangs on the basement's back
 * wall.
 *
 * VERIFIED_ARCHITECTURE (one common Canadian layout; installers and makers differ, see the Evidence limits):
 *   - Setting: soil outdoors against the foundation wall, which stands on a footing. The back wall stands on a
 *     footing too. Inside, gravel, then a plastic soil gas barrier (a thin dark line on the cut faces), then
 *     rigid foam under the slab, then the concrete slab. A strip of foam also stands between the slab edge and
 *     the wall. The covering (tile, wood or carpet with pad, as the covering slider sets) lies on the slab.
 *   - Hydronic slab: 16 mm plastic tubing tied to wire mesh, buried in the concrete. Three loops, each four runs
 *     about 240 mm apart, running from the back wall toward the cut. Each loop goes out along its first run,
 *     turns in the part of the floor that is cut away, comes back, turns at the back, goes out again and comes
 *     back along its last run. So every run is cut at the section face, where the cut ends show the water inside,
 *     hottest in the first run and coolest in the last.
 *   - Near the back wall each loop's two ends run sideways in the slab (leaders) to a corner of the room, where
 *     they rise out of the floor through bend sleeves to the manifold. The leaders of farther loops lie deeper
 *     toward the wall, so no tube crosses another.
 *   - On the back wall, from left to right: the manifold (supply bar above with a flow gauge per loop, return
 *     bar below with a valve per loop), the circulator, the mixing valve and the boiler. The boiler's hot water
 *     goes into the mixing valve's hot port. The valve blends it with water from the return (its cold port, fed
 *     by a tee on the return pipe) and sends the blend through the circulator to the supply bar. The return bar
 *     feeds the return pipe back to the tee and on to the boiler.
 *   - The boiler is a sealed-combustion type with a side-wall vent: its two vent pipes (exhaust and outdoor air)
 *     rise from the case top, turn back through sleeves in the back wall and end in short terminals outdoors.
 *     A notch is cut out of the top of the back wall over the boiler, shaded as a section, so the pipes can be
 *     seen passing through the wall.
 *   - The gas line comes in through the back wall above the outdoor ground line, in a collar. It drops down the
 *     wall beside the boiler, through a shut-off valve, runs under the boiler and rises into its case bottom.
 *   - Thermostat on the back wall, wired to the boiler. A small conduit runs from it into the slab and carries
 *     the floor sensor wire to a sensor between two runs of tubing.
 *   - Electric mat: the same floor as a basement bathroom. The slab is plain concrete and a heating cable on a
 *     plastic mesh is set in thin-set (tile adhesive) under the tile. No electrical panel is in the room: the
 *     cable on the floor's own circuit comes from the panel elsewhere in the house, down from the ceiling (cut
 *     away above the wall top) in a conduit to the thermostat, which has ground fault protection built in. From
 *     the thermostat a conduit runs down the wall; the cold lead (the unheated wire) comes out of it into the
 *     floor, to a splice where the heating cable starts. The cable runs along the back, then back and forth about
 *     120 mm apart toward the cut, and ends in a sealed end cap at the back. The floor sensor wire runs down a
 *     second, smaller conduit of its own and lies between two runs. No fixtures are drawn in the bathroom.
 *   - Flows: water leaving the boiler deep red; blended water to the floor red-orange; water coming back amber.
 *     Gas yellow. Electricity yellow-gold (it blinks with the thermostat, sped up). Heat rising from the floor
 *     into the room as a soft warm glow in the air just above the floor (warm-air orange, FLOW.supplyAir), with
 *     faint bands drifting upward, drawn at the cut, and a warm tint on the floor surface that is stronger over
 *     the tubing. Cold air and a cold floor (the fault step only) are pale blue. The water pipes and the tubing
 *     keep their pale colour when they are in focus, so the coloured ribbons beside them stay easy to tell apart.
 *
 * Coordinates: 1 unit is about 0.5 m, but the floor layers are drawn several times thicker than real and the
 * room is squeezed in height. Y is up; the top of the slab is at Y -1.2. X runs from outdoors (-X) into the
 * basement (+X); the inside face of the foundation wall is at X -3.0 and the section ends at X 3.4. The cut
 * plane is Z 0, the back wall's inside face is at Z -2.0, and the camera looks from +Z.
 */

const DEPTH = 2.0, BACK_T = 0.3;
const X_OUT = -4.1, X_IN = 3.4;
const WALL = { x0: -3.4, x1: -3.0, top: 2.0 };
const FOOT = { x0: -3.62, x1: -2.78, y0: -2.42, y1: -2.02 };
const GRADE_Y = 0.7, SOIL_BOT = -2.42;
const GRAVEL = { y0: -2.02, y1: -1.74 };
const FOAM = { y0: -1.74, y1: -1.6 };
const EDGE = { x0: -3.0, x1: -2.94 };
const SLAB = { x0: -2.94, bot: -1.6, mid: -1.46, top: -1.2, thinset: -1.27 };
const COVER_BACK = -1.95;                     // the covering stops short of the back wall, where wires go down
const TUBE = { y: -1.41, r: 0.042 };
const RUN_X = Array.from({ length: 12 }, (_, i) => Number((-2.0 + 0.47 * i).toFixed(2)));
const LANE = { s: [-1.33, -1.49, -1.65], r: [-1.41, -1.57, -1.73] };
const DROP_X = { s: [-2.7, -2.5, -2.3], r: [-2.6, -2.4, -2.2] };
const DROP_Z = { s: -1.82, r: -1.92 };
const BAR_Y = { s: -0.05, r: -0.35 };
const U_Z = -1.0, U_R = 0.235;
const NOTCH = { x1: -2.1, z: -1.72 };         // bare concrete in the corner under the manifold (hydronic)
const E_X = Array.from({ length: 24 }, (_, i) => Number((-2.6 + 0.24 * i).toFixed(2)));
const CABLE = { y: -1.245, r: 0.024, back: -1.45, u: 0.12, lead: -1.75 };
const STAT = { x: 1.525, y: 0.72, z: -1.975 };
const SENSOR_H = { x: 1.525, z0: -0.88, z1: -0.72 };
const SENSOR_E = { x: 1.84, z0: -0.95, z1: -0.8 };
const BOILER = { x0: -0.95, x1: 0.05, y0: 0.45, y1: 1.75, z0: -1.98, z1: -1.55 };
const PUMP_X = -1.75, VALVE_X = -1.25, R_PIPE = 0.04;
const SUPPLY_X = -0.75, RETURN_X = -0.45, GAS_X = -0.1;
const VENT_X = [-0.65, -0.25], VENT_END = -2.44;                     // vent pipes, and where they end outdoors
const NOTCH_W = { x0: -0.83, x1: -0.07, y: 1.9 };                    // notch in the back wall top over the vents
const GAS = { x: 0.42, yWall: 1.15, yLow: 0.24, z: -1.72 };         // gas line: through the wall above grade
const BACK_FOOT = { z0: -DEPTH - BACK_T - 0.22, z1: -DEPTH + 0.22 }; // footing under the back wall
const STAT2_X = 1.6;                                                 // the sensor wire's own conduit (electric)
const FAULT_LOOP = 2;                          // the loop drawn shut in the "what goes wrong" step

// local flow colours: water from the boiler is a deeper red than the blended floor water, and the return amber
// is pushed toward yellow so the three cannot be mixed up
const BOILER_HOT = 0xd42a46, WARM = 0xffb43c, COLD_CAP = 0x8fa6bf;
const HEAT_DARK = [255, 165, 90], HEAT_LIGHT = [255, 118, 40], COLD_AIR = [110, 160, 225];   // warm air (FLOW.supplyAir), cold air
const COLOUR = { soil: 0xa08e79, gravel: 0xbdb8ad, foam: 0xc6ddd8, concrete: 0xdcd9d1, thinset: 0xcfcbc2, grass: 0x8aa570, tile: 0xf0ede6, wood: 0xd9bf94, carpet: 0xb7aa98, pad: 0x8f8577 };

const CAMERA_PRESETS = {
  hero: { position: [3.46, 3.72, 10.05], target: [-0.29, -0.73, -0.95], zoom: 1.1 },
  source: { position: [2.98, 2.14, 10.38], target: [-0.32, -0.76, -1.02], zoom: 1.1 },
  loops: { position: [3.42, 4.68, 10.18], target: [-0.28, -0.72, -0.92], zoom: 1.1 },
  layers: { position: [2.03, 7.67, 8.71], target: [-0.27, -0.63, -0.79], zoom: 1.1 },
  room: { position: [3.5, 2.6, 9.9], target: [-0.3, -0.75, -1.0], zoom: 1.1 },
  coverings: { position: [3.71, 3.06, 9.82], target: [-0.29, -0.74, -0.98], zoom: 1.1 },
  problems: { position: [3.01, 4.43, 10.08], target: [-0.29, -0.72, -0.92], zoom: 1.1 },
  tryit: { position: [2.31, 3.72, 10.29], target: [-1.09, -0.73, -0.71], zoom: 1.1 },
};

/* ------------------------------------------------------------------ geometry helpers */

const box = (x0, x1, y0, y1, z0, z1, tone = "clayLight") => plate(x1 - x0, y1 - y0, z1 - z0, [(x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2], tone);

// a mesh in a natural colour (soil, gravel, concrete, foam) that keeps its colour when another part is in focus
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
// a solid running back from the cut plane, whose front face is the polygon `pts` ([x, y] corners)
function earthPrism(pts, z0, z1, hex) {
  const s = new THREE.Shape(pts.map(([x, y]) => new THREE.Vector2(x, y)));
  const g = new THREE.ExtrudeGeometry(s, { depth: z1 - z0, bevelEnabled: false });
  g.translate(0, 0, z0);
  return earth(g, hex);
}
// a flat slab in plan (corners [x, -z]) from y0 up to y0 + 1; scale Y to set its thickness
function planSlabGeo(pts) {
  const s = new THREE.Shape(pts.map(([x, d]) => new THREE.Vector2(x, d)));
  const g = new THREE.ExtrudeGeometry(s, { depth: 1, bevelEnabled: false });
  g.rotateX(-Math.PI / 2);                     // shape (x, d) extruded by e  ->  world (x, e, -d)
  return g;
}

// Section shading for the cut faces, drawn on small canvases in the way an architect hatches a cut drawing.
const SECTION = {
  concrete: { base: "#e1ded6", ink: "#9f9a90", scale: 0.6 },
  soil: { base: "#a8957f", ink: "#76644f", scale: 0.5 },
  gravel: { base: "#c7c2b7", ink: "#858075", scale: 0.4 },
  foam: { base: "#cfe4df", ink: "#6e9690", scale: 0.16 },
  thinset: { base: "#d3cfc6", ink: "#a29d93", scale: 0.3 },
};
const hatchCache = {};
function hatchTexture(kind) {
  if (kind in hatchCache) return hatchCache[kind];
  if (typeof document === "undefined") return (hatchCache[kind] = null);
  const S = SECTION[kind], N = 128;
  const c = document.createElement("canvas"); c.width = c.height = N;
  const g = c.getContext("2d");
  let seed = 9;
  const rnd = () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; };
  g.fillStyle = S.base; g.fillRect(0, 0, N, N);
  g.strokeStyle = S.ink; g.fillStyle = S.ink; g.lineWidth = 1.6;
  if (kind === "concrete" || kind === "thinset") {
    // stipple: small dots and a few small stones
    for (let i = 0; i < (kind === "concrete" ? 70 : 90); i++) { g.beginPath(); g.arc(rnd() * N, rnd() * N, 0.8 + rnd() * 1.2, 0, Math.PI * 2); g.fill(); }
    if (kind === "concrete") for (let i = 0; i < 9; i++) {
      const x = rnd() * N, y = rnd() * N, r = 3 + rnd() * 3, a = rnd() * 6;
      g.beginPath(); for (let k = 0; k < 3; k++) g.lineTo(x + r * Math.cos(a + k * 2.1), y + r * Math.sin(a + k * 2.1)); g.closePath(); g.stroke();
    }
  } else if (kind === "soil") {
    for (let x = -N; x < N * 2; x += 18) { g.beginPath(); g.moveTo(x, N); g.lineTo(x + N, 0); g.stroke(); }
    for (let i = 0; i < 40; i++) { g.beginPath(); g.arc(rnd() * N, rnd() * N, 1.1, 0, Math.PI * 2); g.fill(); }
  } else if (kind === "gravel") {
    for (let i = 0; i < 26; i++) { g.beginPath(); g.ellipse(rnd() * N, rnd() * N, 4 + rnd() * 4, 3 + rnd() * 3, rnd() * 3, 0, Math.PI * 2); g.stroke(); }
  } else if (kind === "foam") {
    // insulation: a zigzag across the layer
    g.lineWidth = 2.2; g.beginPath();
    for (let k = 0; k <= 8; k++) g.lineTo((k / 8) * N, k % 2 ? N * 0.12 : N * 0.88);
    g.stroke();
  }
  const t = new THREE.CanvasTexture(c);
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.colorSpace = THREE.SRGBColorSpace;
  t.repeat.set(1 / S.scale, 1 / S.scale);
  return (hatchCache[kind] = t);
}
function sectionMaterial(kind) {
  const t = hatchTexture(kind);
  const m = new THREE.MeshStandardMaterial({ color: t ? 0xffffff : new THREE.Color(SECTION[kind].base).getHex(), map: t, roughness: 0.95, metalness: 0, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2 });
  m.userData.lockColor = true;
  return m;
}
// a section face: the polygon `pts` ([x, y] corners) in the cut plane Z 0, or ([-z, y] corners) on the
// right-hand cut X 3.4. The texture coordinates are world units, so neighbouring faces line up.
function cutFace(pts, kind, side = "front") {
  const g = new THREE.ShapeGeometry(new THREE.Shape(pts.map(([a, y]) => new THREE.Vector2(a, y))));
  if (side === "front") g.translate(0, 0, 0.003);
  else { g.rotateY(Math.PI / 2); g.translate(X_IN + 0.003, 0, 0); }
  const m = new THREE.Mesh(g, sectionMaterial(kind));
  m.receiveShadow = true;
  return m;
}
const rect = (x0, x1, y0, y1) => [[x0, y0], [x1, y0], [x1, y1], [x0, y1]];

// straight runs joined by rounded corners
function elbowPath(pts, rad = 0.06) {
  const P = pts.map((p) => new THREE.Vector3(p[0], p[1], p[2]));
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
const tubeGeo = (pts, r, rad = 0.06, radial = 12) => {
  const path = elbowPath(pts, rad);
  return new THREE.TubeGeometry(path, Math.max(12, Math.round(path.getLength() * 60)), r, radial, false);
};
const tubeMesh = (pts, r, tone = "clayMid", rad = 0.06, o = {}) => solid(tubeGeo(pts, r, rad, 16), tone, { roughness: 0.45, metalness: 0.25, ...o }, 80);
// a ribbon path that follows the same corners, sampled evenly, and shifted by d
const along = (pts, d = [0, 0, 0], rad = 0.06, n = 0) => {
  const path = elbowPath(pts, rad);
  return path.getSpacedPoints(n || Math.max(8, Math.round(path.getLength() * 14))).map((v) => [v.x + d[0], v.y + d[1], v.z + d[2]]);
};
// a half circle at the back of a pair of runs, as a list of points (runs along Z, the bend toward -Z)
function uBend(xa, xb, zStart, y, steps = 10) {
  const cx = (xa + xb) / 2, r = Math.abs(xb - xa) / 2, dir = Math.sign(xb - xa);
  const pts = [];
  for (let i = 0; i <= steps; i++) {
    const a = Math.PI - (i / steps) * Math.PI;                 // from xa round the back to xb
    pts.push([cx + dir * r * Math.cos(a), y, zStart - r * Math.sin(a)]);
  }
  return pts;
}
// several tube geometries in one, so the floor tubing is one mesh
function mergeGeos(geos) {
  let nv = 0, ni = 0;
  for (const g of geos) { nv += g.attributes.position.count; ni += g.index.count; }
  const pos = new Float32Array(nv * 3), nor = new Float32Array(nv * 3), uv = new Float32Array(nv * 2), idx = new Uint32Array(ni);
  let ov = 0, oi = 0;
  for (const g of geos) {
    pos.set(g.attributes.position.array, ov * 3);
    nor.set(g.attributes.normal.array, ov * 3);
    uv.set(g.attributes.uv.array, ov * 2);
    const src = g.index.array;
    for (let k = 0; k < src.length; k++) idx[oi + k] = src[k] + ov;
    ov += g.attributes.position.count; oi += src.length;
    g.dispose();
  }
  const out = new THREE.BufferGeometry();
  out.setAttribute("position", new THREE.BufferAttribute(pos, 3));
  out.setAttribute("normal", new THREE.BufferAttribute(nor, 3));
  out.setAttribute("uv", new THREE.BufferAttribute(uv, 2));
  out.setIndex(new THREE.BufferAttribute(idx, 1));
  return out;
}
// thin dark cable or wire: stays dark in the dark theme too (it always lies on a light wall or floor), and
// keeps its colour in focus so it never reads as a coloured flow
function wire(pts, r = 0.014, rad = 0.05) {
  const m = new THREE.Mesh(tubeGeo(pts, r, rad, 8), new THREE.MeshStandardMaterial({ color: 0x3b3e44, roughness: 0.6, metalness: 0.1 }));
  m.userData.keepDark = true; m.material.userData.keepDark = true; m.material.userData.lockColor = true;
  m.castShadow = true;
  return m;
}
const keepDark = (obj) => { obj.traverse((o) => { if (o.isMesh) { o.userData.keepDark = true; (Array.isArray(o.material) ? o.material : [o.material]).forEach((m) => { m.userData.keepDark = true; }); } }); return obj; };
// keeps a mesh's own colour when its part is in focus (pipes whose coloured ribbon must stay easy to read)
const lock = (m) => { m.material.userData.lockColor = true; return m; };
const lockAll = (obj) => { obj.traverse((o) => { if (o.isMesh) (Array.isArray(o.material) ? o.material : [o.material]).forEach((m) => { m.userData.lockColor = true; }); }); return obj; };
// electrical conduit: a mid-dark grey that stands out from the pale wall in both themes and keeps its colour in focus
const conduit = (r, len, at) => keepDark(lockAll(rod(r, len, at, "y", "graphite", { roughness: 0.55, metalness: 0.15 })));
// cut ends of tubes or cables in the section plane: a ring for the wall and a coloured disc for what is inside
function cutEnds(points, rOut, rIn) {
  // drawn a little in front of the shaded cut face, and pulled forward in depth so the face never covers them
  const onTop = (color) => new THREE.MeshBasicMaterial({ color, polygonOffset: true, polygonOffsetFactor: -6, polygonOffsetUnits: -6 });
  const ring = new THREE.InstancedMesh(new THREE.RingGeometry(rIn, rOut, 24), onTop(0xf4f2ec), points.length);
  const disc = new THREE.InstancedMesh(new THREE.CircleGeometry(rIn, 24), onTop(0xffffff), points.length);
  const d = new THREE.Object3D();
  points.forEach(([x, y], i) => {
    d.position.set(x, y, 0.012); d.updateMatrix();
    ring.setMatrixAt(i, d.matrix); disc.setMatrixAt(i, d.matrix);
    disc.setColorAt(i, new THREE.Color(0xffffff));
  });
  return { ring, disc };
}
const mixHex = (a, b, t) => new THREE.Color(a).lerp(new THREE.Color(b), t).getHex();
// a registered group whose label point can move: the group sits at the label point and its contents are
// shifted back by the same amount, so nothing moves on screen
function movable(name) {
  const group = new THREE.Group(); group.name = "part_" + name;
  const body = new THREE.Group(); group.add(body);
  const place = (a) => { group.position.set(a[0], a[1], a[2]); body.position.set(-a[0], -a[1], -a[2]); };
  return { group, body, place };
}

/* ------------------------------------------------------------------ the floor-top heat tint */

const TINT = { x0: SLAB.x0, x1: X_IN, w: 512, h: 160 };
function makeTintCanvas() {
  if (typeof document === "undefined") return null;
  const c = document.createElement("canvas"); c.width = TINT.w; c.height = TINT.h;
  return c;
}
// Draws the floor surface: a warm tint (stronger over the tubing or cable, softer under a thick covering), a
// cold patch over a loop that has stopped, and the covering's joints (tile grout or wood boards).
function drawTint(c, o) {
  const g = c.getContext("2d");
  const W = TINT.w, H = TINT.h, xw = TINT.x1 - TINT.x0;
  g.clearRect(0, 0, W, H);
  const runs = o.hydronic ? RUN_X : E_X;
  const sigma = (o.hydronic ? 0.13 : 0.08) + 0.5 * o.coverR;
  for (let px = 0; px < W; px++) {
    const x = TINT.x0 + ((px + 0.5) / W) * xw;
    let near = 0;
    runs.forEach((rx) => { near = Math.max(near, Math.exp(-(((x - rx) / sigma) ** 2))); });
    // a little stronger in the dark theme, where the lighting is dimmer
    let a = o.heat * (0.2 + 0.22 * near) * (o.dark ? 1.35 : 1);
    let col = "255,128,72";
    const cold = o.fault && (o.hydronic ? x > (RUN_X[7] + RUN_X[8]) / 2 : true);
    if (cold) { a = 0.24; col = "120,160,215"; }
    g.fillStyle = `rgba(${col},${a.toFixed(3)})`;
    g.fillRect(px, 0, 1, H);
  }
  // covering joints
  const toPx = (x) => ((x - TINT.x0) / xw) * W, zPx = (z) => ((z + DEPTH) / DEPTH) * H;   // z -2 at the top
  g.strokeStyle = "rgba(110,104,94,0.45)"; g.lineWidth = 1.4;
  if (o.band === "tile") {
    for (let x = -2.7; x < TINT.x1; x += 0.6) { g.beginPath(); g.moveTo(toPx(x), 0); g.lineTo(toPx(x), H); g.stroke(); }
    for (let z = -1.8; z < 0; z += 0.6) { g.beginPath(); g.moveTo(0, zPx(z)); g.lineTo(W, zPx(z)); g.stroke(); }
  } else if (o.band === "wood") {
    for (let z = -1.85; z < 0; z += 0.22) { g.beginPath(); g.moveTo(0, zPx(z)); g.lineTo(W, zPx(z)); g.stroke(); }
    for (let z = -1.85, k = 0; z < 0; z += 0.22, k++) for (let x = -2.6 + (k % 3) * 0.7; x < TINT.x1; x += 2.1) {
      g.beginPath(); g.moveTo(toPx(x), zPx(z)); g.lineTo(toPx(x), zPx(z + 0.22)); g.stroke();
    }
  }
  // nothing over the gap at the back wall, or over the bare corner under the manifold
  g.clearRect(0, 0, W, zPx(COVER_BACK));
  if (o.hydronic) g.clearRect(0, 0, toPx(NOTCH.x1), zPx(NOTCH.z));
}
const bandOf = (r) => (r <= 0.05 ? "tile" : r <= 0.15 ? "wood" : "carpet");
const coverThick = (r) => 0.04 + 0.3 * r;

/* ------------------------------------------------------------------ the warm air over the floor */

const HAZE = { h: 1.6, w: 256, rows: 80 };
function makeHaze() {
  if (typeof document === "undefined") return null;
  const c = document.createElement("canvas"); c.width = HAZE.w; c.height = HAZE.rows;
  const g = c.getContext("2d");
  const img = g.createImageData(HAZE.w, HAZE.rows);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return { c, g, img, tex };
}
// alpha falls off with height; faint bands drift upward with time
function drawHaze(hz, o) {
  const { img } = hz, d = img.data, W = HAZE.w, R = HAZE.rows;
  for (let r = 0; r < R; r++) {
    const f = 1 - r / (R - 1);                          // 0 at the floor (bottom row), 1 at the top
    const fall = Math.pow(1 - f, 1.1);
    const warmA = (0.25 + 0.75 * o.heat) * 0.78 * fall * o.alpha;
    const coldA = 0.42 * fall * o.alpha;
    for (let c = 0; c < W; c++) {
      const u = (c + 0.5) / W, i = (r * W + c) * 4;
      const edge = Math.min(1, u / 0.03, (1 - u) / 0.03);
      const cold = o.cold(u);
      // wavy bands that drift upward, like the shimmer over a warm surface
      const band = 0.4 + 0.6 * Math.pow(0.5 + 0.5 * Math.sin(2 * Math.PI * (f * 3.2 - o.t * 0.35) + 0.9 * Math.sin(u * 40 + f * 3)), 1.5);
      const rgb = cold ? COLD_AIR : o.warm;
      d[i] = rgb[0]; d[i + 1] = rgb[1]; d[i + 2] = rgb[2];
      d[i + 3] = Math.round(255 * Math.max(0, Math.min(1, (cold ? coldA : warmA * band) * edge)));
    }
  }
  hz.g.putImageData(img, 0, 0);
  hz.tex.needsUpdate = true;
}

/* ------------------------------------------------------------------ scene */

export function mount(canvas, ctx = {}) {
  let theme = ctx.theme === "dark" ? "dark" : "light";
  const stage = createStudioStage(canvas, {
    theme,
    frustumSize: 9.4,
    cameraPresets: CAMERA_PRESETS,
    initialCamera: "hero",
    pixelRatioCap: 2,
  });
  const ground0 = baseMount({ y: SOIL_BOT - 0.02, radius: 5.4 });
  ground0.position.x = -0.3;
  stage.root.add(ground0);
  const variantParts = [];                    // [group, onlyIn] for parts that exist in one variant only

  /* ---------------------------------------------------------------- soil and gravel */
  const soil = new THREE.Group(); soil.name = "part_soil";
  const OUT = [[X_OUT, SOIL_BOT], [FOOT.x0, SOIL_BOT], [FOOT.x0, FOOT.y1], [WALL.x0, FOOT.y1], [WALL.x0, GRADE_Y], [X_OUT, GRADE_Y]];
  const UNDER = [[FOOT.x1, SOIL_BOT], [X_IN, SOIL_BOT], [X_IN, GRAVEL.y0], [FOOT.x1, GRAVEL.y0]];
  soil.add(earthPrism(OUT, -DEPTH - BACK_T, 0, COLOUR.soil), cutFace(OUT, "soil"));
  soil.add(earthPrism(UNDER, BACK_FOOT.z1, 0, COLOUR.soil), cutFace(UNDER, "soil"));
  soil.add(earthBox(X_OUT, WALL.x0, GRADE_Y, GRADE_Y + 0.05, -DEPTH - BACK_T, 0, COLOUR.grass));
  soil.add(earthBox(EDGE.x0, X_IN, GRAVEL.y0, GRAVEL.y1, -DEPTH, 0, COLOUR.gravel), cutFace(rect(EDGE.x0, X_IN, GRAVEL.y0, GRAVEL.y1), "gravel"));
  soil.add(cutFace(rect(0, -BACK_FOOT.z1, SOIL_BOT, GRAVEL.y0), "soil", "side"), cutFace(rect(0, DEPTH, GRAVEL.y0, GRAVEL.y1), "gravel", "side"));
  stage.registerPart("soil", soil, { anchor: [-3.8, -0.6, 0.004], accent: "gold" });

  /* ---------------------------------------------------------------- footing, foundation wall, back wall */
  const wall = new THREE.Group(); wall.name = "part_wall";
  wall.add(earthBox(FOOT.x0, FOOT.x1, FOOT.y0, FOOT.y1, -DEPTH - BACK_T, 0, COLOUR.concrete), cutFace(rect(FOOT.x0, FOOT.x1, FOOT.y0, FOOT.y1), "concrete"));
  wall.add(earthBox(WALL.x0, WALL.x1, FOOT.y1, WALL.top, -DEPTH - BACK_T, 0, COLOUR.concrete), cutFace(rect(WALL.x0, WALL.x1, FOOT.y1, WALL.top), "concrete"));
  // the back wall runs down to its own footing, like the foundation wall. Hydronic: a notch is cut out of its
  // top over the boiler, so the vent pipes show passing through it. Electric: no notch.
  const backWall = (notch) => {
    const N = NOTCH_W;
    const pts = notch
      ? [[WALL.x1, FOOT.y1], [X_IN, FOOT.y1], [X_IN, WALL.top], [N.x1, WALL.top], [N.x1, N.y], [N.x0, N.y], [N.x0, WALL.top], [WALL.x1, WALL.top]]
      : [[WALL.x1, FOOT.y1], [X_IN, FOOT.y1], [X_IN, WALL.top], [WALL.x1, WALL.top]];
    const g = new THREE.ExtrudeGeometry(new THREE.Shape(pts.map(([x, y]) => new THREE.Vector2(x, y))), { depth: BACK_T, bevelEnabled: false });
    g.translate(0, 0, -DEPTH - BACK_T);
    return solid(g, "clayMid", { roughness: 0.9 }, 30);
  };
  const wallH = new THREE.Group(), wallE = new THREE.Group();
  wallH.add(backWall(true));
  wallE.add(backWall(false));
  {
    // the notch's floor and its left side, shaded as cut concrete
    const N = NOTCH_W;
    const floorG = new THREE.ShapeGeometry(new THREE.Shape(rect(N.x0, N.x1, DEPTH, DEPTH + BACK_T).map(([x, d]) => new THREE.Vector2(x, d))));
    floorG.rotateX(-Math.PI / 2); floorG.translate(0, N.y + 0.002, 0);          // (x, d) -> (x, y, -d)
    const sideG = new THREE.ShapeGeometry(new THREE.Shape(rect(DEPTH, DEPTH + BACK_T, N.y, WALL.top).map(([a, y]) => new THREE.Vector2(a, y))));
    sideG.rotateY(Math.PI / 2); sideG.translate(N.x0 + 0.002, 0, 0);            // (a, y) -> (x0, y, -a), facing +X
    for (const g of [floorG, sideG]) { const m = new THREE.Mesh(g, sectionMaterial("concrete")); m.receiveShadow = true; wallH.add(m); }
  }
  wall.add(wallH, wallE);
  // footing under the back wall, centred under it; the soil under the gravel stops at its inner edge
  wall.add(earthBox(FOOT.x1, X_IN, FOOT.y0, FOOT.y1, BACK_FOOT.z0, BACK_FOOT.z1, COLOUR.concrete));
  wall.add(cutFace(rect(0, BACK_T, FOOT.y1, WALL.top).map(([a, y]) => [a + DEPTH, y]), "concrete", "side"));
  wall.add(cutFace(rect(-BACK_FOOT.z1, -BACK_FOOT.z0, FOOT.y0, FOOT.y1), "concrete", "side"));
  stage.registerPart("wall", wall, { anchor: [-3.2, 0.2, 0.004], accent: "cobalt" });

  /* ---------------------------------------------------------------- rigid foam: under the slab and up its edge */
  const foam = new THREE.Group(); foam.name = "part_foam";
  foam.add(earthBox(EDGE.x0, X_IN, FOAM.y0, FOAM.y1, -DEPTH, 0, COLOUR.foam), cutFace(rect(EDGE.x0, X_IN, FOAM.y0, FOAM.y1), "foam"));
  foam.add(earthBox(EDGE.x0, EDGE.x1, FOAM.y1, SLAB.top, -DEPTH, 0, COLOUR.foam), cutFace(rect(EDGE.x0, EDGE.x1, FOAM.y1, SLAB.top), "foam"));
  foam.add(cutFace(rect(0, DEPTH, FOAM.y0, FOAM.y1), "foam", "side"));
  {
    // plastic soil gas barrier between the gravel and the foam, drawn as a thin dark line on the cut faces
    const polyMat = new THREE.MeshBasicMaterial({ color: 0x3f4a54, polygonOffset: true, polygonOffsetFactor: -4, polygonOffsetUnits: -4 });
    const t = 0.009;
    const front = new THREE.Mesh(new THREE.ShapeGeometry(new THREE.Shape(rect(EDGE.x0, X_IN, FOAM.y0 - t, FOAM.y0 + t).map(([x, y]) => new THREE.Vector2(x, y)))), polyMat);
    front.position.z = 0.005;
    const side = new THREE.Mesh(new THREE.ShapeGeometry(new THREE.Shape(rect(0, DEPTH, FOAM.y0 - t, FOAM.y0 + t).map(([a, y]) => new THREE.Vector2(a, y)))), polyMat);
    side.rotation.y = Math.PI / 2; side.position.x = X_IN + 0.005;
    foam.add(front, side);
  }
  stage.registerPart("foam", foam, { anchor: [0.6, (FOAM.y0 + FOAM.y1) / 2, 0.004], accent: "teal" });

  /* ---------------------------------------------------------------- the slab: lower part, and the layer that buries the heat */
  // hydronic: concrete in two parts, split just under the tubing; electric: plain slab, then thin-set
  const slabM = movable("slab");
  const slabH = new THREE.Group(), slabE = new THREE.Group();
  slabH.add(earthBox(SLAB.x0, X_IN, SLAB.bot, SLAB.mid, -DEPTH, 0, COLOUR.concrete), cutFace(rect(SLAB.x0, X_IN, SLAB.bot, SLAB.mid), "concrete"), cutFace(rect(0, DEPTH, SLAB.bot, SLAB.mid), "concrete", "side"));
  {
    // wire mesh the tubing is tied to, lying on the lower concrete
    const rods = [];
    for (let z = -0.15; z > -DEPTH; z -= 0.3) rods.push([(SLAB.x0 + X_IN) / 2 + 0.02, z, X_IN - SLAB.x0 - 0.12, "x"]);
    for (let x = -2.8; x < X_IN; x += 0.3) rods.push([x, -DEPTH / 2, DEPTH - 0.1, "z"]);
    const steel = new THREE.MeshStandardMaterial({ color: 0x8d8a83, roughness: 0.6, metalness: 0.4 });
    steel.userData.lockColor = true;
    const mesh = new THREE.InstancedMesh(new THREE.CylinderGeometry(0.008, 0.008, 1, 6), steel, rods.length);
    const d = new THREE.Object3D();
    rods.forEach(([a, b, len, axis], i) => {
      d.rotation.set(axis === "z" ? Math.PI / 2 : 0, 0, axis === "x" ? Math.PI / 2 : 0);
      d.position.set(axis === "x" ? a : a, SLAB.mid + 0.009, axis === "x" ? b : b);
      if (axis === "x") d.position.set(a, SLAB.mid + 0.009, b); else d.position.set(a, SLAB.mid + 0.009, b);
      d.scale.set(1, len, 1); d.updateMatrix(); mesh.setMatrixAt(i, d.matrix);
    });
    slabH.add(mesh);
  }
  slabE.add(earthBox(SLAB.x0, X_IN, SLAB.bot, SLAB.thinset, -DEPTH, 0, COLOUR.concrete), cutFace(rect(SLAB.x0, X_IN, SLAB.bot, SLAB.thinset), "concrete"), cutFace(rect(0, DEPTH, SLAB.bot, SLAB.thinset), "concrete", "side"));
  slabM.body.add(slabH, slabE);
  stage.registerPart("slab", slabM.group, { anchor: [0, 0, 0], accent: "cobalt" });

  const topM = movable("slab_top");
  const topH = new THREE.Group(), topE = new THREE.Group();
  topH.add(earthBox(SLAB.x0, X_IN, SLAB.mid, SLAB.top, -DEPTH, 0, COLOUR.concrete), cutFace(rect(SLAB.x0, X_IN, SLAB.mid, SLAB.top), "concrete"), cutFace(rect(0, DEPTH, SLAB.mid, SLAB.top), "concrete", "side"));
  // bend sleeves where the tubing rises out of the floor to the manifold
  [0, 1, 2].forEach((k) => { topH.add(rod(0.05, 0.06, [DROP_X.s[k], SLAB.top + 0.03, DROP_Z.s], "y", "clayDark"), rod(0.05, 0.06, [DROP_X.r[k], SLAB.top + 0.03, DROP_Z.r], "y", "clayDark")); });
  topH.add(rod(0.032, 0.05, [STAT.x, SLAB.top + 0.025, -1.97], "y", "clayDark"));          // where the sensor conduit enters the floor
  topE.add(earthBox(SLAB.x0, X_IN, SLAB.thinset, SLAB.top, -DEPTH, 0, COLOUR.thinset), cutFace(rect(SLAB.x0, X_IN, SLAB.thinset, SLAB.top), "thinset"), cutFace(rect(0, DEPTH, SLAB.thinset, SLAB.top), "thinset", "side"));
  topM.body.add(topH, topE);
  stage.registerPart("slab_top", topM.group, { anchor: [0, 0, 0], accent: "cobalt" });

  /* ---------------------------------------------------------------- the floor covering, and the warm tint on top */
  const covM = movable("covering");
  const coverH = planSlabGeo([[SLAB.x0, 0], [X_IN, 0], [X_IN, -COVER_BACK], [NOTCH.x1, -COVER_BACK], [NOTCH.x1, -NOTCH.z], [SLAB.x0, -NOTCH.z]]);
  const coverE = planSlabGeo([[SLAB.x0, 0], [X_IN, 0], [X_IN, -COVER_BACK], [SLAB.x0, -COVER_BACK]]);
  // one mesh for each covering in each version, each with its own colour and outline; the covering slider shows
  // one of them (tile, wood, or carpet with a pad under it) and sets its thickness
  const BANDS = { tile: [COLOUR.tile, 0.45], wood: [COLOUR.wood, 0.7], carpet: [COLOUR.carpet, 0.98], pad: [COLOUR.pad, 0.95] };
  const coverMeshes = {};
  for (const [vk, geo] of [["h", coverH], ["e", coverE]]) for (const [band, [hex, rough]] of Object.entries(BANDS)) {
    const mat = new THREE.MeshStandardMaterial({ color: hex, roughness: rough, metalness: 0 });
    mat.userData.lockColor = true;                // coverings keep their own colours when in focus
    const m = new THREE.Mesh(geo, mat);
    m.castShadow = true; m.receiveShadow = true;
    addArchitecturalEdges(m, 30);
    m.position.y = SLAB.top; m.visible = false;
    coverMeshes[vk + band] = m;
  }
  const tintCanvas = makeTintCanvas();
  const tintTex = tintCanvas ? new THREE.CanvasTexture(tintCanvas) : null;
  if (tintTex) tintTex.colorSpace = THREE.SRGBColorSpace;
  const tint = new THREE.Mesh(new THREE.PlaneGeometry(TINT.x1 - TINT.x0, DEPTH).rotateX(-Math.PI / 2),
    new THREE.MeshBasicMaterial({ map: tintTex, color: 0xffffff, transparent: true, opacity: 1, depthWrite: false }));
  tint.position.set((TINT.x0 + TINT.x1) / 2, SLAB.top + 0.04, -DEPTH / 2);
  tint.renderOrder = 2;
  covM.body.add(...Object.values(coverMeshes), tint);
  stage.registerPart("covering", covM.group, { anchor: [0, 0, 0], accent: "orange" });

  /* ---------------------------------------------------------------- the heated layer: tubing (hydronic) or cable (electric) */
  const loopsM = movable("loops");
  const loopsH = new THREE.Group(), loopsE = new THREE.Group();
  let cableGlow = null;
  const loopPaths = [0, 1, 2].map((k) => {
    const [p1, p2, p3, p4] = RUN_X.slice(4 * k, 4 * k + 4);
    const y = TUBE.y;
    return {
      a: [[DROP_X.s[k], BAR_Y.s - 0.1, DROP_Z.s], [DROP_X.s[k], y, DROP_Z.s], [DROP_X.s[k], y, LANE.s[k]], [p1, y, LANE.s[k]], [p1, y, 0]],
      b: [[p2, y, 0], [p2, y, U_Z], ...uBend(p2, p3, U_Z, y, 12).slice(1, -1), [p3, y, U_Z], [p3, y, 0]],
      c: [[p4, y, 0], [p4, y, LANE.r[k]], [DROP_X.r[k], y, LANE.r[k]], [DROP_X.r[k], y, DROP_Z.r], [DROP_X.r[k], BAR_Y.r - 0.1, DROP_Z.r]],
    };
  });
  {
    const geos = [];
    loopPaths.forEach((lp) => { geos.push(tubeGeo(lp.a, TUBE.r, 0.05), tubeGeo(lp.b, TUBE.r, 0.03), tubeGeo(lp.c, TUBE.r, 0.05)); });
    loopsH.add(lock(solid(mergeGeos(geos), "clayLight", { roughness: 0.4, metalness: 0.05 }, 80)));
  }
  const capsH = cutEnds(RUN_X.map((x) => [x, TUBE.y]), TUBE.r, TUBE.r * 0.72);
  loopsH.add(capsH.ring, capsH.disc);
  // water in each loop: hot out along the first run, cooling through the middle runs, warm back along the last
  const OVER = [0, TUBE.r + 0.02, 0], BESIDE = [0, 0, TUBE.r + 0.03];
  const loopFlows = loopPaths.map((lp) => {
    const drop = (pts) => pts.slice(0, 2);
    const aPts = [...along(drop(lp.a), BESIDE, 0.05, 12).slice(0, -1), ...along(lp.a.slice(1), OVER, 0.05)];
    const cPts = [...along(lp.c.slice(0, -1), OVER, 0.05), ...along(lp.c.slice(-2), BESIDE, 0.05, 12).slice(1)];
    const mk = (curve, color, stops) => flowRibbon({ curves: [curve], radius: 0.024, color, colorStops: stops, speed: 0.55, particleCount: 8, opacity: 0.95 });
    return [
      mk(aPts, FLOW.hotWater),
      mk(along(lp.b, OVER, 0.03), WARM, { start: mixHex(FLOW.hotWater, WARM, 0.3), mid: mixHex(FLOW.hotWater, WARM, 0.5), end: mixHex(FLOW.hotWater, WARM, 0.72), midAt: 0.5 }),
      mk(cPts, WARM),
    ];
  });
  loopFlows.forEach((fs) => fs.forEach((f) => loopsH.add(f.group)));

  // electric: the cold lead ends at the splice; the heating cable runs along the back, then back and forth
  {
    const y = CABLE.y, geos = [];
    geos.push(tubeGeo([[1.37, y, CABLE.lead], [E_X[0], y, CABLE.lead], [E_X[0], y, 0]], CABLE.r, 0.08, 10));
    for (let i = 1; i < 23; i += 2) geos.push(tubeGeo([[E_X[i], y, 0], [E_X[i], y, CABLE.back], ...uBend(E_X[i], E_X[i + 1], CABLE.back, y, 10).slice(1, -1), [E_X[i + 1], y, CABLE.back], [E_X[i + 1], y, 0]], CABLE.r, 0.02, 10));
    geos.push(tubeGeo([[E_X[23], y, 0], [E_X[23], y, CABLE.back - 0.02]], CABLE.r, 0.02, 10));
    const cable = new THREE.Mesh(mergeGeos(geos), new THREE.MeshStandardMaterial({ color: 0x3b3e44, roughness: 0.55, metalness: 0.1 }));
    cable.name = "heating_cable";
    keepDark(cable);
    cable.material.userData.lockColor = true;     // stays dark when off; the glow below shows it on
    loopsE.add(cable);
    // the same cable drawn glowing orange while the thermostat has it switched on
    cableGlow = new THREE.Mesh(cable.geometry, new THREE.MeshBasicMaterial({ color: 0xff6a30, polygonOffset: true, polygonOffsetFactor: -1, polygonOffsetUnits: -1 }));
    cableGlow.visible = false;
    loopsE.add(cableGlow);
    loopsE.add(rod(0.03, 0.08, [E_X[23], y, CABLE.back - 0.06], "z", "clayDark"));          // sealed end cap
    // plastic mesh the cable is woven onto
    if (typeof document !== "undefined") {
      const c = document.createElement("canvas"); c.width = c.height = 32;
      const g = c.getContext("2d"); g.strokeStyle = "#f4f1ea"; g.lineWidth = 2;
      g.strokeRect(1, 1, 30, 30);
      const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(5.9 / 0.12, 1.75 / 0.12);
      const net = new THREE.Mesh(new THREE.PlaneGeometry(5.9, 1.75).rotateX(-Math.PI / 2), new THREE.MeshStandardMaterial({ map: t, color: 0xffffff, transparent: true, alphaTest: 0.4, roughness: 0.8, side: THREE.DoubleSide }));
      net.material.userData.lockColor = true;
      net.position.set(0.18, SLAB.thinset + 0.004, -0.875);
      loopsE.add(net);
    }
  }
  const capsE = cutEnds(E_X.map((x) => [x, CABLE.y]), CABLE.r, CABLE.r * 0.6);
  loopsE.add(capsE.ring, capsE.disc);
  loopsM.body.add(loopsH, loopsE);
  stage.registerPart("loops", loopsM.group, { anchor: [0, 0, 0], accent: "orange" });

  /* ---------------------------------------------------------------- floor sensor */
  const sensorM = movable("sensor");
  const sensorH = new THREE.Group(), sensorE = new THREE.Group();
  {
    const low = SLAB.mid - 0.07;
    sensorH.add(tubeMesh([[STAT.x, STAT.y - 0.15, -1.97], [STAT.x, low, -1.97], [STAT.x, low, SENSOR_H.z0 - 0.12], [STAT.x, TUBE.y, SENSOR_H.z0]], 0.018, "clayMid", 0.05));
    sensorH.add(rod(0.024, SENSOR_H.z1 - SENSOR_H.z0, [STAT.x, TUBE.y, (SENSOR_H.z0 + SENSOR_H.z1) / 2], "z", "clayDark"));
    // electric: the sensor wire comes down its own small conduit and lies between two runs of cable
    sensorE.add(wire([[STAT2_X, -1.03, -1.972], [STAT2_X, CABLE.y - 0.005, -1.972], [SENSOR_E.x, CABLE.y - 0.005, -1.972], [SENSOR_E.x, CABLE.y - 0.005, SENSOR_E.z0]], 0.011, 0.05));
    sensorE.add(rod(0.02, SENSOR_E.z1 - SENSOR_E.z0, [SENSOR_E.x, CABLE.y - 0.005, (SENSOR_E.z0 + SENSOR_E.z1) / 2], "z", "clayDark"));
  }
  sensorM.body.add(sensorH, sensorE);
  stage.registerPart("sensor", sensorM.group, { anchor: [0, 0, 0], accent: "gold" });

  /* ---------------------------------------------------------------- thermostat */
  const thermo = new THREE.Group(); thermo.name = "part_thermostat";
  // a mid-dark body, so it stands out from the pale wall in both themes
  {
    const body = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.32, 0.06), new THREE.MeshStandardMaterial({ color: 0x5a5f66, roughness: 0.55, metalness: 0.05 }));
    body.position.set(STAT.x, STAT.y, -DEPTH + 0.03);
    body.castShadow = true;
    addArchitecturalEdges(body, 30);
    thermo.add(keepDark(body));
  }
  const statScreen = glow(new THREE.PlaneGeometry(0.15, 0.08), 0x9fe3d6, 0.95);
  statScreen.position.set(STAT.x, STAT.y + 0.05, -DEPTH + 0.062);
  thermo.add(statScreen);
  const statLamp = glow(new THREE.CircleGeometry(0.018, 16), 0xffc94a, 1);
  statLamp.position.set(STAT.x + 0.07, STAT.y - 0.09, -DEPTH + 0.062);
  thermo.add(statLamp);
  const testBtn = box(STAT.x - 0.09, STAT.x - 0.02, STAT.y - 0.115, STAT.y - 0.07, -DEPTH + 0.06, -DEPTH + 0.075, "clayLight");  // ground fault test button (electric)
  thermo.add(testBtn);
  // hydronic: low-voltage wire from the thermostat to the boiler's control, through a grommet in the case side
  const statWire = wire([[STAT.x, STAT.y + 0.16, -1.985], [STAT.x, 1.55, -1.985], [0.25, 1.55, -1.985], [0.25, 1.25, -1.985], [0.25, 1.25, -1.9], [BOILER.x1, 1.25, -1.9]], 0.012, 0.05);
  const statGrommet = rod(0.026, 0.03, [BOILER.x1 + 0.012, 1.25, -1.9], "x", "clayDark");
  thermo.add(statWire, statGrommet);
  stage.registerPart("thermostat", thermo, { anchor: [STAT.x + 0.12, STAT.y + 0.06, -DEPTH + 0.06], accent: "cobalt" });

  /* ---------------------------------------------------------------- heat source: boiler (hydronic) or the floor's circuit (electric) */
  const srcM = movable("source");
  const boiler = new THREE.Group(), circuit = new THREE.Group();
  let gasFlow = null;
  {
    const B = BOILER, cx = (B.x0 + B.x1) / 2;
    boiler.add(box(B.x0, B.x1, B.y0, B.y1, B.z0, B.z1, "clayLight"));
    boiler.add(box(cx - 0.18, cx + 0.18, B.y1 - 0.42, B.y1 - 0.26, B.z1, B.z1 + 0.012, "clayMid"));            // control panel
    const screen = glow(new THREE.PlaneGeometry(0.2, 0.08), 0x9fe3d6, 0.95);
    screen.position.set(cx, B.y1 - 0.34, B.z1 + 0.014);
    boiler.add(screen);
    // collars where the pipes and the gas line pass through the case bottom
    [[SUPPLY_X, -1.82], [RETURN_X, -1.92], [GAS_X, GAS.z]].forEach(([x, z]) => boiler.add(rod(0.06, 0.04, [x, B.y0 - 0.02, z], "y", "clayDark")));
    // two vent pipes (exhaust and outdoor air): up from the case top, back through a sleeve in the back wall
    // (seen in the notch cut out of the wall top) and out the far side, where each ends in a short terminal
    // (the vents and the gas line keep their own colours when the heat source is in focus, so the gas line
    // never reads as a hot-water pipe)
    const fixed = new THREE.Group();
    VENT_X.forEach((x) => {
      fixed.add(tubeMesh([[x, B.y1, -1.76], [x, NOTCH_W.y, -1.76], [x, NOTCH_W.y, VENT_END]], 0.065, "clayLight", 0.1));
      fixed.add(rod(0.08, 0.03, [x, B.y1 + 0.015, -1.76], "y", "clayDark"));                                  // collar on the case top
      fixed.add(rod(0.08, BACK_T + 0.04, [x, NOTCH_W.y, -DEPTH - BACK_T / 2], "z", "clayDark"));              // sleeve through the wall
      fixed.add(rod(0.076, 0.05, [x, NOTCH_W.y, VENT_END], "z", "clayLight"));                                // terminal outdoors
    });
    // gas line: in through the back wall above the outdoor ground line (in a collar), down the wall beside the
    // boiler through a shut-off valve (handle in line with the pipe: open), under the boiler and up into it
    const GAS_PATH = [[GAS.x, GAS.yWall, -DEPTH - 0.04], [GAS.x, GAS.yWall, GAS.z], [GAS.x, GAS.yLow, GAS.z], [GAS_X, GAS.yLow, GAS.z], [GAS_X, B.y0, GAS.z]];
    fixed.add(tubeMesh(GAS_PATH, 0.03, "graphite", 0.07));
    fixed.add(rod(0.075, 0.03, [GAS.x, GAS.yWall, -DEPTH + 0.015], "z", "clayDark"));                         // collar at the wall
    fixed.add(rod(0.048, 0.11, [GAS.x, 0.62, GAS.z], "y", "clayDark"));                                     // shut-off valve
    fixed.add(box(GAS.x + 0.048, GAS.x + 0.072, 0.53, 0.71, GAS.z - 0.02, GAS.z + 0.02, "clayLight"));      // its handle
    boiler.add(lockAll(fixed));
    gasFlow = flowRibbon({ curves: [along([...GAS_PATH.slice(0, -1), [GAS_X, B.y0 - 0.04, GAS.z]], [0, 0, 0.045], 0.07)], radius: 0.016, color: FLOW.gas, speed: 0.4, particleCount: 8, opacity: 0.9 });
    boiler.add(gasFlow.group);
  }
  // electric: no panel in the bathroom. The floor's own circuit comes from the panel elsewhere in the house,
  // down from the ceiling (cut away above the wall top, so the conduit's end shows as a cut) to the thermostat.
  const CIRCUIT_TOP = WALL.top, CIRCUIT_Z = -1.966;
  circuit.add(conduit(0.03, CIRCUIT_TOP - (STAT.y + 0.18), [STAT.x, (CIRCUIT_TOP + STAT.y + 0.18) / 2, CIRCUIT_Z]));
  circuit.add(rod(0.036, 0.04, [STAT.x, STAT.y + 0.18, CIRCUIT_Z], "y", "clayDark"));                         // fitting on the thermostat
  {
    const top = new THREE.Group();
    const ring = new THREE.Mesh(new THREE.RingGeometry(0.014, 0.026, 24).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ color: 0xf4f2ec }));
    const core = new THREE.Mesh(new THREE.CircleGeometry(0.014, 24).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ color: 0x3b3e44 }));
    top.add(ring, core);
    top.position.set(STAT.x, CIRCUIT_TOP + 0.002, CIRCUIT_Z);
    circuit.add(top);
  }
  const powerIn = flowRibbon({ curves: [along([[STAT.x, CIRCUIT_TOP - 0.01, CIRCUIT_Z], [STAT.x, STAT.y + 0.2, CIRCUIT_Z]], [0, 0, 0.036], 0.05)], radius: 0.016, color: FLOW.power, speed: 0.7, particleCount: 10, opacity: 0.95 });
  circuit.add(powerIn.group);
  srcM.body.add(boiler, circuit);
  stage.registerPart("source", srcM.group, { anchor: [0, 0, 0], accent: "ember" });

  /* ---------------------------------------------------------------- piping between the boiler, the mixing valve, the circulator and the manifold */
  const piping = new THREE.Group(); piping.name = "part_piping";
  const ZS = DROP_Z.s, ZR = DROP_Z.r, YS = BAR_Y.s, YR = BAR_Y.r;
  const P_SUP1 = [[-2.1, YS, ZS], [PUMP_X - 0.14, YS, ZS]];
  const P_SUP2 = [[PUMP_X + 0.14, YS, ZS], [VALVE_X - 0.11, YS, ZS]];
  const P_HOT = [[SUPPLY_X, BOILER.y0, ZS], [SUPPLY_X, YS, ZS], [VALVE_X + 0.11, YS, ZS]];
  const P_RET = [[-2.1, YR, ZR], [RETURN_X, YR, ZR], [RETURN_X, BOILER.y0, ZR]];
  const P_BYP = [[VALVE_X, YR, ZR], [VALVE_X, YR + 0.1, ZR], [VALVE_X, YR + 0.12, ZS], [VALVE_X, YS - 0.1, ZS]];
  [P_SUP1, P_SUP2, P_HOT, P_RET, P_BYP].forEach((p) => piping.add(lock(tubeMesh(p, R_PIPE, "clayMid", 0.08))));
  piping.add(lock(rod(R_PIPE + 0.018, 0.08, [VALVE_X, YR, ZR], "x", "clayDark")));       // tee on the return
  const PB = [0, 0, R_PIPE + 0.03];
  const boilerHot = flowRibbon({ curves: [along(P_HOT, PB, 0.08)], radius: 0.026, color: BOILER_HOT, speed: 0.6, particleCount: 8, opacity: 0.95 });
  const supplyMain = flowRibbon({ curves: [along([[VALVE_X - 0.08, YS, ZS], [-2.05, YS, ZS], [-2.75, YS, ZS]], [0, 0, 0.075], 0.05)], radius: 0.026, color: FLOW.hotWater, speed: 0.6, particleCount: 12, opacity: 0.95 });
  const returnMain = flowRibbon({ curves: [along([[-2.6, YR, ZR], ...P_RET.slice(1)], [0, 0, 0.075], 0.08), along(P_BYP, [0.07, 0, 0], 0.05)], radius: 0.026, color: WARM, speed: 0.6, particleCount: 12, opacity: 0.95 });
  piping.add(boilerHot.group, supplyMain.group, returnMain.group);
  stage.registerPart("piping", piping, { anchor: [-0.95, YR, ZR + R_PIPE + 0.01], accent: "ember" });
  variantParts.push([piping, "hydronic"]);

  /* ---------------------------------------------------------------- mixing valve */
  const mixing = new THREE.Group(); mixing.name = "part_mixing";
  mixing.add(rod(0.1, 0.24, [VALVE_X, YS, ZS], "x", "clayLight", { metalness: 0.45, roughness: 0.35 }));
  mixing.add(rod(0.085, 0.14, [VALVE_X, YS - 0.06, ZS], "y", "clayLight", { metalness: 0.45, roughness: 0.35 }));
  mixing.add(rod(0.075, 0.16, [VALVE_X, YS, ZS + 0.17], "z", "clayDark"));               // the setting knob
  mixing.add(box(VALVE_X - 0.012, VALVE_X + 0.012, YS + 0.02, YS + 0.07, ZS + 0.25, ZS + 0.256, "clayLight"));
  [VALVE_X - 0.12, VALVE_X + 0.12].forEach((x) => mixing.add(rod(R_PIPE + 0.016, 0.04, [x, YS, ZS], "x", "clayDark")));
  stage.registerPart("mixing", mixing, { anchor: [VALVE_X, YS + 0.05, ZS + 0.25], accent: "orange" });
  variantParts.push([mixing, "hydronic"]);

  /* ---------------------------------------------------------------- circulator */
  const pump = new THREE.Group(); pump.name = "part_pump";
  pump.add(rod(0.13, 0.16, [PUMP_X, YS, ZS], "z", "clayMid"));                             // pump body
  pump.add(rod(0.1, 0.2, [PUMP_X, YS, ZS + 0.18], "z", "graphite", { metalness: 0.3 }));    // motor
  pump.add(box(PUMP_X - 0.08, PUMP_X + 0.08, YS + 0.12, YS + 0.22, ZS + 0.08, ZS + 0.24, "clayDark"));
  [PUMP_X - 0.15, PUMP_X + 0.15].forEach((x) => pump.add(rod(R_PIPE + 0.02, 0.04, [x, YS, ZS], "x", "clayDark")));
  const spinner = new THREE.Group();
  spinner.add(rod(0.08, 0.012, [0, 0, 0], "z", "clayLight"));
  spinner.add(box(-0.07, 0.07, -0.012, 0.012, 0.006, 0.014, "clayDark"));
  spinner.position.set(PUMP_X, YS, ZS + 0.285);
  pump.add(spinner);
  stage.registerPart("pump", pump, { anchor: [PUMP_X, YS + 0.06, ZS + 0.29], accent: "teal" });
  variantParts.push([pump, "hydronic"]);

  /* ---------------------------------------------------------------- manifold */
  const manifold = new THREE.Group(); manifold.name = "part_manifold";
  manifold.add(rod(0.045, 0.72, [-2.45, YS, ZS], "x", "clayLight", { metalness: 0.45, roughness: 0.35 }));
  manifold.add(rod(0.045, 0.66, [-2.43, YR, ZR], "x", "clayLight", { metalness: 0.45, roughness: 0.35 }));
  manifold.add(rod(0.05, 0.04, [-2.83, YS, ZS], "x", "clayDark"), rod(0.05, 0.04, [-2.78, YR, ZR], "x", "clayDark"));    // end caps
  [-2.76, -2.12].forEach((x) => manifold.add(box(x - 0.02, x + 0.02, YR - 0.08, YS + 0.06, -DEPTH, ZS, "clayDark")));       // brackets
  const floats = [];
  const glassMat = new THREE.MeshStandardMaterial({ color: 0xe8f1f4, transparent: true, opacity: 0.4, roughness: 0.1, depthWrite: false });
  glassMat.userData.lockColor = true; glassMat.userData.baseOpacity = 0.4; glassMat.userData.baseTransparent = true;
  [0, 1, 2].forEach((k) => {
    const xs = DROP_X.s[k], xr = DROP_X.r[k];
    manifold.add(rod(0.04, 0.06, [xs, YS - 0.07, ZS], "y", "clayDark"));                // supply outlet fitting
    manifold.add(rod(0.04, 0.06, [xr, YR - 0.07, ZR], "y", "clayDark"));                // return inlet fitting
    // flow gauge on the supply bar: a clear tube with a float that rises with the flow
    const g = new THREE.Mesh(new THREE.CylinderGeometry(0.026, 0.026, 0.17, 16), glassMat);
    g.position.set(xs, YS + 0.13, ZS);
    manifold.add(g, rod(0.03, 0.025, [xs, YS + 0.225, ZS], "y", "clayDark"));
    const f = glow(new THREE.CylinderGeometry(0.019, 0.019, 0.03, 12), FLOW.hotWater, 1);
    f.position.set(xs, YS + 0.12, ZS);
    manifold.add(f); floats.push(f);
    // valve on the return bar: a cap that a technician turns to shut the loop
    manifold.add(rod(0.028, 0.06, [xr, YR + 0.07, ZR], "y", "clayDark"));
    manifold.add(rod(0.045, 0.02, [xr, YR + 0.105, ZR], "y", "clayMid"));
  });
  stage.registerPart("manifold", manifold, { anchor: [-2.45, YS, ZS + 0.05], accent: "orange" });
  variantParts.push([manifold, "hydronic"]);

  /* ---------------------------------------------------------------- electric feed: conduits down the wall, cold lead */
  const feed = new THREE.Group(); feed.name = "part_feed";
  feed.add(conduit(0.028, STAT.y - 0.16 + 1.0, [STAT.x, (STAT.y - 0.16 - 1.0) / 2, -1.965]));                   // conduit down the wall
  feed.add(rod(0.04, 0.04, [STAT.x, -1.0, -1.965], "y", "clayDark"));                    // bushing at its end
  // a second, smaller conduit of its own for the low-voltage floor sensor wire
  feed.add(conduit(0.02, STAT.y - 0.16 + 1.0, [STAT2_X, (STAT.y - 0.16 - 1.0) / 2, -1.968]));
  feed.add(rod(0.026, 0.035, [STAT2_X, -1.0, -1.968], "y", "clayDark"));
  const COLD = [[1.49, -1.03, -1.972], [1.49, CABLE.y, -1.972], [1.49, CABLE.y, -1.92]];
  feed.add(wire(COLD, 0.016, 0.04));
  feed.add(rod(0.03, 0.12, [1.49, CABLE.y, -1.86], "z", "clayDark"));                    // splice: cold lead to heating cable
  feed.add(tubeMesh([[1.49, CABLE.y, -1.8], [1.49, CABLE.y, CABLE.lead], [1.37, CABLE.y, CABLE.lead]], CABLE.r, "graphite", 0.06));
  keepDark(feed);
  const powerOut = flowRibbon({ curves: [along([[STAT.x, STAT.y - 0.16, -1.965], [STAT.x, -1.0, -1.965], [1.49, -1.06, -1.972], [1.49, CABLE.y, -1.972], [1.49, CABLE.y, -1.8]], [0, 0, 0.04], 0.05)], radius: 0.016, color: FLOW.power, speed: 0.7, particleCount: 8, opacity: 0.95 });
  feed.add(powerOut.group);
  stage.registerPart("feed", feed, { anchor: [STAT.x + 0.03, -0.3, -1.935], accent: "gold" });
  variantParts.push([feed, "electric"]);

  /* ---------------------------------------------------------------- heat rising from the floor into the room */
  const heatFlow = new THREE.Group(); heatFlow.name = "part_heat_flow";
  // A soft warm glow in the air just above the floor, strongest at the floor and fading upward, with faint bands
  // that drift up to show the warmth rising. It is drawn at the cut, across the whole room, so it reads as a
  // layer of warm air over the floor. (A second sheet at the right-hand end was seen almost edge-on and broke
  // into a hard zigzag band, so there is none.)
  const hazes = [
    { len: X_IN - SLAB.x0, side: "front" },
  ].map((o) => {
    const hz = makeHaze();
    const mat = new THREE.MeshBasicMaterial({ map: hz?.tex ?? null, color: 0xffffff, transparent: true, depthWrite: false, side: THREE.DoubleSide, opacity: 1 });
    const m = new THREE.Mesh(new THREE.PlaneGeometry(o.len, HAZE.h), mat);
    if (o.side === "front") m.position.set((SLAB.x0 + X_IN) / 2, 0, -0.012);
    else { m.rotation.y = Math.PI / 2; m.position.set(X_IN - 0.012, 0, -DEPTH / 2); }
    m.renderOrder = 3;
    heatFlow.add(m);
    return { ...o, hz, mesh: m };
  });
  // the label point sits in the warm air, well above the floor's far edge as the camera sees it
  stage.registerPart("heat_flow", heatFlow, { anchor: [1.15, SLAB.top + 0.85, -0.012], accent: "gold" });

  /* ---------------------------------------------------------------- the fault drawn in the "what goes wrong" step */
  // hydronic: a red ring marks the flow gauge of the loop that is shut; electric: a screw driven through the
  // tile into the cable, with a red ring round it
  const faultM = movable("fault");
  const faultH = new THREE.Group(), faultE = new THREE.Group();
  const SCREW = { x: E_X[14], z: -0.3 };
  {
    // round the flow gauge of the shut loop, whose float has dropped
    const ring = glow(new THREE.TorusGeometry(0.065, 0.016, 8, 28), 0xe5484d, 1);
    ring.rotation.x = Math.PI / 2;
    ring.position.set(DROP_X.s[FAULT_LOOP], BAR_Y.s + 0.13, DROP_Z.s);
    faultH.add(ring);
    faultE.add(rod(0.016, 0.3, [SCREW.x, 0, SCREW.z], "y", "clayDark"), rod(0.05, 0.02, [SCREW.x, 0, SCREW.z], "y", "clayDark"));
    keepDark(faultE);
    const halo = glow(new THREE.RingGeometry(0.11, 0.145, 40).rotateX(-Math.PI / 2), 0xe5484d, 0.95);
    halo.position.set(SCREW.x, 0, SCREW.z);
    faultE.add(halo);
  }
  const [screwShaft, screwHead, screwHalo] = faultE.children;
  faultM.body.add(faultH, faultE);
  stage.registerPart("fault", faultM.group, { anchor: [0, 0, 0], accent: "ember" });


  /* ---------------------------------------------------------------- per-frame updates */
  const ALL_SHARED = [[slabM, slabH, slabE], [topM, topH, topE], [loopsM, loopsH, loopsE], [sensorM, sensorH, sensorE], [srcM, boiler, circuit], [null, wallH, wallE]];
  let shownVariant = null, tintKey = "", currentStep = null, hazeT = -1;
  const capColour = new THREE.Color();

  function applyVariant(hyd) {
    ALL_SHARED.forEach(([, h, e]) => { h.visible = hyd; e.visible = !hyd; });
    statWire.visible = hyd; statGrommet.visible = hyd; testBtn.visible = !hyd;
    variantParts.forEach(([g, only]) => { g.userData.hiddenBySim = (only === "hydronic") !== hyd; });
    // label points: on a visible, camera-side surface of whatever is showing
    slabM.place(hyd ? [2.6, (SLAB.bot + SLAB.mid) / 2, 0.004] : [2.6, (SLAB.bot + SLAB.thinset) / 2, 0.004]);
    topM.place(hyd ? [2.6, (SLAB.mid + SLAB.top) / 2 + 0.05, 0.004] : [2.85, (SLAB.thinset + SLAB.top) / 2, 0.004]);
    sensorM.place([STAT.x + 0.02, -0.25, -1.95]);
    // hydronic: on the left of the boiler front, clear of the gas line and the thermostat wire on its right.
    // electric: on the circuit conduit coming down from the ceiling, above the thermostat, beside its ribbon
    srcM.place(hyd ? [BOILER.x0 + 0.17, 1.5, BOILER.z1] : [STAT.x + 0.022, 1.45, CIRCUIT_Z + 0.022]);
  }

  const handle = sceneHandle(stage, (d, sim, t) => {
    const hyd = sim.variant !== "electric";
    if (shownVariant !== hyd) { shownVariant = hyd; applyVariant(hyd); tintKey = ""; }
    const fault = currentStep?.tab === "Problems";
    const heat = Math.max(0, Math.min(1, Number(sim.heatNorm ?? 0.78)));
    const coverR = Number(sim.coverR ?? 0.01);
    const band = bandOf(coverR);

    // floor covering: thickness and look follow the covering slider
    const th = coverThick(coverR);
    const padTh = band === "carpet" ? th * 0.4 : 0;
    for (const [key, m] of Object.entries(coverMeshes)) {
      const kb = key.slice(1);
      m.visible = key[0] === (hyd ? "h" : "e") && (kb === band || (kb === "pad" && band === "carpet"));
      if (kb === "pad") { m.position.y = SLAB.top; m.scale.y = Math.max(0.001, padTh); }
      else { m.position.y = SLAB.top + padTh; m.scale.y = th - padTh; }
    }
    tint.position.y = SLAB.top + th + 0.003;
    covM.place([fault ? 2.55 : 1.4, SLAB.top + th, -0.75]);
    const coverAlpha = Number(covM.group.userData.revealAlpha ?? 1);
    tint.material.opacity = coverAlpha;
    // the fault marker shows on the "what goes wrong" step only
    faultM.body.visible = fault;
    faultH.visible = hyd; faultE.visible = !hyd;
    // the screw stands a little proud of the floor so its head and shank both show
    screwShaft.position.y = SLAB.top + th - 0.09;
    screwHead.position.y = SLAB.top + th + 0.07;
    screwHalo.position.y = SLAB.top + th + 0.006;
    faultM.place(hyd ? [DROP_X.s[FAULT_LOOP], BAR_Y.s + 0.13, DROP_Z.s + 0.08] : [SCREW.x - 0.128, SLAB.top + th + 0.006, SCREW.z]);
    // the tubing label sits at the cut face, except on the layers step, where it points at a run near the back
    const layers = currentStep?.tab === "Layers";
    loopsM.place(hyd ? (layers ? [RUN_X[7], TUBE.y + TUBE.r, -1.15] : [RUN_X[5], TUBE.y, 0.008]) : (layers ? [E_X[13], CABLE.y + CABLE.r, -1.2] : [E_X[11], CABLE.y, 0.008]));

    const key = [hyd, fault, band, coverR.toFixed(2), heat.toFixed(2), theme].join("|");
    if (key !== tintKey && tintCanvas) { tintKey = key; drawTint(tintCanvas, { hydronic: hyd, fault, band, coverR, heat, dark: theme === "dark" }); tintTex.needsUpdate = true; }

    // warm air over the floor: stronger on colder days; cold air over a loop that has stopped or a dead mat
    const hazeAlpha = Number(heatFlow.userData.revealAlpha ?? 1) * Number(heatFlow.userData.focusOpacityScale ?? 1);
    if (t - hazeT > 0.06 || hazeT > t) {
      hazeT = t;
      const warm = theme === "dark" ? HEAT_DARK : HEAT_LIGHT;
      hazes.forEach((h) => {
        if (!h.hz) return;
        // which part of this face is over cold floor: the shut loop is the right-hand third, a dead mat is everywhere
        const cold = (u) => fault && (!hyd || SLAB.x0 + u * h.len > (RUN_X[7] + RUN_X[8]) / 2);
        drawHaze(h.hz, { heat, t, cold, warm, alpha: hazeAlpha });
      });
    }
    hazes.forEach((h) => { h.mesh.position.y = SLAB.top + th + HAZE.h / 2 + 0.005; });

    if (hyd) {
      // water moves round every loop except the one drawn shut
      const water = { speedScale: 1, opacityScale: 1 };
      [boilerHot, supplyMain, returnMain, gasFlow].forEach((f) => f.update(d, water));
      loopFlows.forEach((fs, k) => fs.forEach((f) => f.update(d, { speedScale: 1, opacityScale: fault && k === FAULT_LOOP ? 0 : 1 })));
      spinner.rotation.z -= d * 9;
      floats.forEach((f, k) => { f.position.y = BAR_Y.s + (fault && k === FAULT_LOOP ? 0.07 : 0.15); });
      RUN_X.forEach((_, i) => {
        const k = Math.floor(i / 4), pos = i % 4;
        capColour.setHex(fault && k === FAULT_LOOP ? COLD_CAP : mixHex(FLOW.hotWater, WARM, [0, 0.36, 0.64, 1][pos]));
        capsH.disc.setColorAt(i, capColour);
      });
      capsH.disc.instanceColor.needsUpdate = true;
    } else {
      // the thermostat switches the cable on and off; drawn much faster than real (one cycle every 4 s)
      const share = Math.max(0, Math.min(1, Number(sim.onShare ?? 0.46)));
      const on = !fault && (t % 4) / 4 < share;
      powerIn.update(d, { speedScale: 1, opacityScale: 1 });
      powerOut.update(d, { speedScale: 1, opacityScale: on ? 1 : 0 });
      if (cableGlow) cableGlow.visible = on;
      capColour.setHex(on ? 0xff7a3c : 0x6b675f);
      E_X.forEach((_, i) => capsE.disc.setColorAt(i, capColour));
      capsE.disc.instanceColor.needsUpdate = true;
    }
    statLamp.material.color.setHex(fault && !hyd ? 0xe5484d : hyd ? 0x7df9c0 : (sim.onShare ?? 0) > 0 && (t % 4) / 4 < Number(sim.onShare) && !fault ? 0xffc94a : 0x9b9991);
  });

  // The director passes the current step as a fourth argument; the "what goes wrong" step draws a fault.
  const baseUpdate = handle.update;
  handle.update = (dt, sim, params, step) => { currentStep = step || null; baseUpdate(dt, sim); };
  // the heat streaks take a theme colour
  const baseTheme = handle.setTheme;
  handle.setTheme = (th) => { theme = th === "dark" ? "dark" : "light"; baseTheme(th); };
  // no labels on parts the current variant does not have
  const baseCallout = handle.getCalloutPos;
  handle.getCalloutPos = (id) => {
    const pos = baseCallout(id);
    const part = variantParts.find(([g]) => g.name === "part_" + id);
    if (pos && part && part[0].userData.hiddenBySim) return { ...pos, visible: false };
    return pos;
  };
  return handle;
}

globalThis.STUDIO_SCENE = { mount };
