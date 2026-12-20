import * as THREE from "three";
import { addArchitecturalEdges, baseMount, createStudioStage, flowRibbon } from "lesson-engine";
import { FLOW, glow, sceneHandle } from "../_shared/scene-kit.mjs";

/**
 * A house's electrical service and panel, drawn as a section like a builder's cut drawing. The cut runs through
 * a basement corner and the main floor above it, so the soil, the concrete foundation, the floor framing and the
 * wood-framed wall all show as shaded cut faces.
 *
 * VERIFIED_ARCHITECTURE (one common Canadian layout for a detached house; utilities, electricians and makers
 * differ, see the Evidence limits):
 *   - Outdoors, the utility's underground cable comes in a conduit (a protective pipe) about 0.6 m deep, rises up
 *     the outside wall and enters the bottom of the meter base. The meter plugs into the meter base. A second
 *     conduit leaves the meter base, turns through the foundation wall above the ground in a sealed fitting and
 *     runs along the basement wall to the panel.
 *   - Two hot wires and one neutral wire come in. Each hot wire is 120 V from the neutral and 240 V from the other
 *     hot wire. The hot wires land on the top of the main breaker. The neutral lands on the neutral bar.
 *   - Inside the panel the main breaker feeds two metal bus bars, one for each hot wire. Tabs on the bars (stabs)
 *     alternate between the two bars from row to row, so a one-pole breaker gets 120 V and a two-pole breaker,
 *     which spans two rows, gets 240 V.
 *   - The neutral bar and the ground bar are joined by a bonding strap in this panel, the main service panel, and
 *     nowhere else in the house. A bare copper grounding wire runs from the ground bar out through the wall to the
 *     grounding electrode: here two rods driven into the soil, joined by the same bare wire. Where rods are used,
 *     Canadian practice usually needs two, about 3 m apart; they are drawn much closer together than that. The
 *     rods sit below the depth of the service conduit so the two do not cross in the cut.
 *   - The circuit followed in the lesson: a 15 A breaker in the top left row. In the newer house it is an arc
 *     fault breaker (AFCI), with a test button; in the older house it is a plain breaker. Its cable leaves
 *     the top of the panel, goes up through the floor framing and the bottom plate of the wall above, and ends
 *     in an outlet box nailed to a stud. A heater is plugged into the outlet. Newer house: the AFCI breaker's own
 *     white pigtail wire lands on the neutral bar, and the circuit's white wire lands on the breaker. Older house:
 *     the circuit's white wire lands straight on the neutral bar.
 *   - Other circuits (a 20 A kitchen circuit, a 15 A lighting circuit, a 30 A two-pole water heater circuit and,
 *     in the newer house only, a 40 A two-pole car charger circuit) leave the top of the panel, run along a floor joist and are cut off where
 *     the section cuts the floor framing.
 *   - Flows: current going out on the hot wire is yellow (FLOW.power); current coming back on the neutral wire is
 *     blue. The service is shown as one yellow ribbon from the street to the main breaker. Ground wires carry
 *     no current in normal use and get no ribbon. Real current is alternating and reverses 60 times a second;
 *     the ribbons show the out and back path, not the reversals.
 *
 * Coordinates: 1 unit is about 0.5 m across, but heights are squeezed and the panel and the outlet are drawn a
 * little larger than real. Y is up; grade (the ground line outdoors) is Y 0. X runs from outdoors (-X) into the
 * house (+X): the side foundation wall is X -0.4 to 0. The cut plane is Z 0; the back wall's inside face is at
 * Z -2.0 in the basement; outdoors the soil is cut at Z -0.24, so the buried conduit and the ground rod sit half
 * in the cut face. The camera looks from +Z, a little from the right and above.
 */

const X_OUT = -1.8, X_IN = 2.2, ZR = -0.24, BACK = -2.4, DEEP = -2.65;
const SOIL_BOT = -2.75;
const FOOT = { x0: -0.65, x1: 0.25, y0: -2.6, y1: -2.25 };
const GRAVEL = { y0: -2.4, y1: -2.25 };
const SLAB = { y0: -2.25, y1: -2.1 };
const FTOP = 0.45;                                  // top of the foundation walls
const JOIST = { y0: 0.5, y1: 0.95, xs: [0.58, 1.32, 2.06], w: 0.08 };
const SUB = { y0: 0.95, y1: 0.99 }, FLOOR_TOP = 1.01, PLATE = { y0: 0.99, y1: 1.06 }, TOP = 2.0;
const W1 = { siding: [-0.46, -0.422], sheath: [-0.422, -0.4], stud: [-0.4, -0.12], dry: [-0.12, -0.095] };
const W2 = { dry: [-2.12, -2.095], stud: [-2.4, -2.12] };
const W2_STUDS = [-0.095, 0.21, 1.01, 1.81];        // left edges of the studs in the back wall above (0.08 wide)
const P0 = [0.5, -0.85, -1.76];                     // the panel: centre of its front face
const BOX = { x0: 0.07, x1: 0.21, y0: 1.33, y1: 1.53, z0: -2.215, z1: -2.095 };
const HEATER = { x0: 0.32, x1: 0.82, y0: FLOOR_TOP, y1: 1.4, z0: -1.75, z1: -1.52 };
const ROW_Y = [0.38, 0.25, 0.12, -0.01, -0.14, -0.27];
const CONDUIT_R = 0.035, CABLE_R = 0.016;
const METER = { x0: -0.66, x1: -0.46, y0: 1.3, y1: 1.9, z0: -0.62, z1: -0.1 };
const RISER = { x: -0.6, z: ZR, yLow: -0.9 };
const LOAD = { x: -0.55, z: -0.48, y: 0.3 };
// two ground rods, their tops below the service conduit (drawn much closer together than the real 3 m or so)
const ROD = { xs: [-0.88, -1.55], z: ZR, y0: -2.5, y1: -1.08 };
// cables leaving the top of the panel: panel x (left to right), and the Z they sit at
const EXIT = { afci: -0.36, gec: -0.3, kitchen: -0.24, light: -0.18, service: 0, ev: 0.22, wh: 0.3 };
const EXIT_Z = { cable: -0.06, gec: -0.14, service: -0.16 };   // panel z (front face is 0)

const NEUTRAL_BLUE = 0x3f7fff;                      // current coming back on the neutral: a clear mid blue
const COL = {
  soil: 0xa08e79, gravel: 0xbdb8ad, concrete: 0xdcd9d1, grass: 0x8aa570, wood: 0xd9c29a, sheath: 0xcdb58a,
  siding: 0xb8c2c8, drywall: 0xeeece6, insul: 0xf0c3b8, floor: 0xc9a97a, ply: 0xd8bf92,
  conduit: 0x878d95, cable: 0x7c828a, copper: 0xc27a3f, black: 0x2b2d31, red: 0xc23a30, white: 0xf3f1eb,
  tin: 0xd8d6cf, steel: 0xe6e4de, inner: 0x8e9196, breaker: 0x3b3d43, handle: 0x55585f,
};

// The camera looks along this direction (from the target toward the camera); flow ribbons sit on this side.
const VIEW = new THREE.Vector3(0.1, 0.2, 0.975).normalize();
const at = (target, dir, dist = 10) => {
  const d = new THREE.Vector3(...dir).normalize();
  return [target[0] + d.x * dist, target[1] + d.y * dist, target[2] + d.z * dist];
};
const CAMERA_PRESETS = {
  hero: { position: at([0.2, -0.95, -1.2], [0.1, 0.2, 0.975]), target: [0.2, -0.95, -1.2], zoom: 0.6 },
  service: { position: at([0.0, -0.95, -1.1], [0.03, 0.2, 0.98]), target: [0.0, -0.95, -1.1], zoom: 0.6 },
  panel: { position: at([0.5, -0.98, -1.8], [0.12, 0.08, 0.99]), target: [0.5, -0.98, -1.8], zoom: 1.1 },
  circuit: { position: at([0.3, -1.2, -1.3], [0.16, 0.2, 0.966]), target: [0.3, -1.2, -1.3], zoom: 0.53 },
  problems: { position: at([0.5, -0.98, -1.8], [-0.1, 0.1, 0.99]), target: [0.5, -0.98, -1.8], zoom: 1.1 },
  tryit: { position: at([0.3, -1.2, -1.3], [0.12, 0.2, 0.972]), target: [0.3, -1.2, -1.3], zoom: 0.53 },
};

/* ------------------------------------------------------------------ geometry helpers */

const bxg = (x0, x1, y0, y1, z0, z1) => new THREE.BoxGeometry(x1 - x0, y1 - y0, z1 - z0).translate((x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2);
function cylg(r, len, c, axis = "y", seg = 18) {
  const g = new THREE.CylinderGeometry(r, r, len, seg);
  if (axis === "x") g.rotateZ(Math.PI / 2);
  if (axis === "z") g.rotateX(Math.PI / 2);
  return g.translate(c[0], c[1], c[2]);
}
// a plain mesh in its own colour. lock: keeps its colour when its part is in focus; keep: stays dark in the dark theme
function mk(geo, hex, o = {}) {
  const mat = new THREE.MeshStandardMaterial({ color: hex, roughness: o.rough ?? 0.7, metalness: o.metal ?? 0.05 });
  if (o.lock) mat.userData.lockColor = true;
  const m = new THREE.Mesh(geo, mat);
  if (o.keep) { m.userData.keepDark = true; mat.userData.keepDark = true; }
  m.castShadow = o.shadow ?? true; m.receiveShadow = true;
  if (o.edge) addArchitecturalEdges(m, o.edge);
  return m;
}
// several geometries in one, so a set of boards or wires is one mesh
function mergeGeos(geos) {
  const list = geos;
  let nv = 0, ni = 0;
  for (const g of list) { nv += g.attributes.position.count; ni += g.index.count; }
  const pos = new Float32Array(nv * 3), nor = new Float32Array(nv * 3), uv = new Float32Array(nv * 2), idx = new Uint32Array(ni);
  let ov = 0, oi = 0;
  for (const g of list) {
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

// a mesh in a natural colour (soil, concrete, wood) that keeps its colour when another part is in focus
function earth(geo, hex, edge = 30) {
  const mat = new THREE.MeshStandardMaterial({ color: hex, roughness: 0.92, metalness: 0, polygonOffset: true, polygonOffsetFactor: 1, polygonOffsetUnits: 1 });
  mat.userData.lockColor = true;
  const m = new THREE.Mesh(geo, mat);
  m.castShadow = true; m.receiveShadow = true;
  if (edge) addArchitecturalEdges(m, edge);
  return m;
}
const earthBox = (x0, x1, y0, y1, z0, z1, hex, edge = 30) => earth(bxg(x0, x1, y0, y1, z0, z1), hex, edge);
// a solid running back from z1 to z0, whose front face is the polygon `pts` ([x, y] corners)
function earthPrism(pts, z0, z1, hex) {
  const s = new THREE.Shape(pts.map(([x, y]) => new THREE.Vector2(x, y)));
  const g = new THREE.ExtrudeGeometry(s, { depth: z1 - z0, bevelEnabled: false });
  g.translate(0, 0, z0);
  return earth(g, hex);
}

// Section shading for the cut faces, drawn on small canvases the way an architect hatches a cut drawing.
const SECTION = {
  concrete: { base: "#e1ded6", ink: "#9f9a90", scale: 0.6 },
  soil: { base: "#a8957f", ink: "#76644f", scale: 0.5 },
  gravel: { base: "#c7c2b7", ink: "#858075", scale: 0.4 },
  wood: { base: "#dcc59c", ink: "#a5865a", scale: 0.25 },
  gypsum: { base: "#efede7", ink: "#b8b4aa", scale: 0.2 },
};
const hatchCache = {};
function hatchTexture(kind) {
  if (kind in hatchCache) return hatchCache[kind];
  if (typeof document === "undefined") return (hatchCache[kind] = null);
  const S = SECTION[kind], N = 128;
  const c = document.createElement("canvas"); c.width = c.height = N;
  const g = c.getContext("2d");
  let seed = 11;
  const rnd = () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; };
  g.fillStyle = S.base; g.fillRect(0, 0, N, N);
  g.strokeStyle = S.ink; g.fillStyle = S.ink; g.lineWidth = 1.6;
  if (kind === "concrete" || kind === "gypsum") {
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
  } else if (kind === "wood") {
    // end grain: a cross, the way a cut board is drawn
    g.lineWidth = 1.3;
    g.beginPath(); g.moveTo(0, 0); g.lineTo(N, N); g.moveTo(N, 0); g.lineTo(0, N); g.stroke();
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
// a section face. plane ["z", z]: pts are [x, y] corners facing +Z. ["x+", x]: pts are [-z, y], facing +X.
// ["x-", x]: pts are [z, y], facing -X. Texture coordinates are world units, so neighbouring faces line up.
function cutFace(pts, kind, plane = ["z", 0]) {
  const g = new THREE.ShapeGeometry(new THREE.Shape(pts.map(([a, y]) => new THREE.Vector2(a, y))));
  if (plane[0] === "z") g.translate(0, 0, plane[1] + 0.003);
  else if (plane[0] === "x+") { g.rotateY(Math.PI / 2); g.translate(plane[1] + 0.003, 0, 0); }
  else { g.rotateY(-Math.PI / 2); g.translate(plane[1] - 0.003, 0, 0); }
  const m = new THREE.Mesh(g, sectionMaterial(kind));
  m.receiveShadow = true;
  return m;
}
const rect = (x0, x1, y0, y1) => [[x0, y0], [x1, y0], [x1, y1], [x0, y1]];
// a board or block cut by the Z 0 plane: its solid and its shaded face
function cutBox(group, x0, x1, y0, y1, z0, hex, kind) {
  group.add(earthBox(x0, x1, y0, y1, z0, 0, hex), cutFace(rect(x0, x1, y0, y1), kind));
}

// straight runs joined by rounded corners
function elbowPath(pts, rad = 0.05) {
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
const tubeGeo = (pts, r, rad = 0.05, radial = 10) => {
  const path = elbowPath(pts, rad);
  return new THREE.TubeGeometry(path, Math.max(8, Math.round(path.getLength() * 50)), r, radial, false);
};
// several runs of the same wire or cable in one mesh
const wires = (paths, r, hex, o = {}) => mk(mergeGeos(paths.map((p) => tubeGeo(p, r, o.rad ?? 0.03, o.radial ?? 8))), hex, { lock: true, rough: 0.5, ...o });
// A ribbon path beside a run: on the camera side of it, shifted sideways by `side` (so two ribbons can ride
// the same cable), sampled evenly. reverse: the flow runs from the last point back to the first.
function beside(pts, { off = 0.03, side = 0, rad = 0.05, reverse = false, view = VIEW } = {}) {
  const path = elbowPath(pts, rad);
  const n = Math.max(10, Math.round(path.getLength() * 30));
  const out = [];
  for (let i = 0; i <= n; i++) {
    const u = i / n;
    const p = path.getPointAt(u), T = path.getTangentAt(u).normalize();
    const toCam = view.clone().sub(T.clone().multiplyScalar(view.dot(T)));
    if (toCam.lengthSq() < 1e-6) toCam.set(0, 1, 0);
    toCam.normalize();
    const sideV = new THREE.Vector3().crossVectors(T, toCam).normalize();
    p.add(toCam.multiplyScalar(off)).add(sideV.multiplyScalar(side));
    out.push([p.x, p.y, p.z]);
  }
  return reverse ? out.reverse() : out;
}
// cut ends of cables or conduit at a cut plane: a ring for the sheath and a disc for what is inside
function cutEnds(points, rOut, rIn, facing, ringHex, coreHex) {
  const onTop = (color) => new THREE.MeshBasicMaterial({ color, polygonOffset: true, polygonOffsetFactor: -6, polygonOffsetUnits: -6 });
  const ring = new THREE.InstancedMesh(new THREE.RingGeometry(rIn, rOut, 24), onTop(ringHex), points.length);
  const disc = new THREE.InstancedMesh(new THREE.CircleGeometry(rIn, 24), onTop(coreHex), points.length);
  const d = new THREE.Object3D();
  points.forEach((p, i) => {
    d.position.set(p[0], p[1], p[2]);
    d.rotation.set(0, 0, 0);
    if (facing === "x+") d.rotation.y = Math.PI / 2;
    if (facing === "x-") d.rotation.y = -Math.PI / 2;
    if (facing === "y+") d.rotation.x = -Math.PI / 2;
    d.updateMatrix();
    ring.setMatrixAt(i, d.matrix); disc.setMatrixAt(i, d.matrix);
  });
  return [ring, disc];
}
// meshes drawn in one house only: newer (AFCI test button and pigtail, car charger circuit) or older
const NEWER_ONLY = [], OLDER_ONLY = [];
const newerOnly = (m) => { NEWER_ONLY.push(m); return m; };
const olderOnly = (m) => { OLDER_ONLY.push(m); return m; };
const part = (name, pos = [0, 0, 0]) => { const g = new THREE.Group(); g.name = "part_" + name; g.position.set(pos[0], pos[1], pos[2]); return g; };
const toWorld = (p) => [p[0] + P0[0], p[1] + P0[1], p[2] + P0[2]];
const exitWorld = (x, z = EXIT_Z.cable) => [P0[0] + x, P0[1] + 0.9, P0[2] + z];

// The main breaker's rating, drawn on its handle.
function labelTexture() {
  if (typeof document === "undefined") return null;
  const c = document.createElement("canvas"); c.width = 128; c.height = 64;
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace;
  return { c, t };
}
function drawLabel(L, text) {
  if (!L) return;
  const g = L.c.getContext("2d");
  g.fillStyle = "#f2f0ea"; g.fillRect(0, 0, 128, 64);
  g.fillStyle = "#24262a"; g.font = "bold 40px sans-serif"; g.textAlign = "center"; g.textBaseline = "middle";
  g.fillText(text, 64, 34);
  L.t.needsUpdate = true;
}

/* ------------------------------------------------------------------ scene */

export function mount(canvas, ctx = {}) {
  NEWER_ONLY.length = 0; OLDER_ONLY.length = 0;
  const stage = createStudioStage(canvas, {
    theme: ctx.theme === "dark" ? "dark" : "light",
    frustumSize: 4.6,
    cameraPresets: CAMERA_PRESETS,
    initialCamera: "hero",
    pixelRatioCap: 2,
  });
  const ground0 = baseMount({ y: SOIL_BOT - 0.02, radius: 3.0 });
  ground0.position.x = 0.2;
  stage.root.add(ground0);

  /* ---------------------------------------------------------------- soil and gravel */
  const soil = part("soil");
  const OUT = [[X_OUT, SOIL_BOT], [FOOT.x0, SOIL_BOT], [FOOT.x0, FOOT.y1], [-0.4, FOOT.y1], [-0.4, 0], [X_OUT, 0]];
  const UNDER = [[FOOT.x0, SOIL_BOT], [X_IN, SOIL_BOT], [X_IN, GRAVEL.y0], [FOOT.x1, GRAVEL.y0], [FOOT.x1, FOOT.y0], [FOOT.x0, FOOT.y0]];
  soil.add(earthPrism(OUT, DEEP, ZR, COL.soil), cutFace(OUT, "soil", ["z", ZR]));
  soil.add(cutFace([[DEEP, SOIL_BOT], [ZR, SOIL_BOT], [ZR, 0], [DEEP, 0]], "soil", ["x-", X_OUT]));
  soil.add(earthPrism(UNDER, DEEP, 0, COL.soil), cutFace(UNDER, "soil"));
  soil.add(earthBox(X_OUT, -0.4, 0, 0.03, DEEP, ZR, COL.grass));
  soil.add(earthBox(FOOT.x1, X_IN, GRAVEL.y0, GRAVEL.y1, -2.0, 0, COL.gravel), cutFace(rect(FOOT.x1, X_IN, GRAVEL.y0, GRAVEL.y1), "gravel"));
  stage.registerPart("soil", soil, { anchor: [-1.3, -1.6, ZR + 0.004], accent: "gold" });

  /* ---------------------------------------------------------------- foundation walls, footing, slab */
  const foundation = part("foundation");
  cutBox(foundation, FOOT.x0, FOOT.x1, FOOT.y0, FOOT.y1, DEEP, COL.concrete, "concrete");
  cutBox(foundation, -0.4, 0, FOOT.y1, FTOP, BACK, COL.concrete, "concrete");
  foundation.add(earthBox(0, X_IN, FOOT.y1, FTOP, BACK, -2.0, COL.concrete));
  foundation.add(cutFace([[2.0, FOOT.y1], [-BACK, FOOT.y1], [-BACK, FTOP], [2.0, FTOP]], "concrete", ["x+", X_IN]));
  cutBox(foundation, 0, X_IN, SLAB.y0, SLAB.y1, -2.0, COL.concrete, "concrete");
  foundation.add(cutFace([[0, SLAB.y0], [2.0, SLAB.y0], [2.0, SLAB.y1], [0, SLAB.y1]], "concrete", ["x+", X_IN]));
  stage.registerPart("foundation", foundation, { anchor: [-0.2, -1.2, 0.004], accent: "cobalt" });

  /* ---------------------------------------------------------------- floor framing */
  const floorF = part("floor_frame");
  cutBox(floorF, -0.4, -0.26, FTOP, JOIST.y0, BACK, COL.wood, "wood");                         // sill
  floorF.add(earthBox(-0.26, X_IN, FTOP, JOIST.y0, BACK, -2.26, COL.wood));                     // back sill
  cutBox(floorF, -0.4, -0.36, JOIST.y0, JOIST.y1, BACK, COL.wood, "wood");                      // rim joist
  floorF.add(earthBox(-0.36, X_IN, JOIST.y0, JOIST.y1, BACK, -2.36, COL.wood));                 // back rim
  JOIST.xs.forEach((x) => cutBox(floorF, x - JOIST.w / 2, x + JOIST.w / 2, JOIST.y0, JOIST.y1, -2.36, COL.wood, "wood"));
  cutBox(floorF, -0.4, X_IN, SUB.y0, SUB.y1, BACK, COL.sheath, "wood");                          // subfloor
  cutBox(floorF, -0.095, X_IN, SUB.y1, FLOOR_TOP, W2.dry[1], COL.floor, "wood");                // flooring
  stage.registerPart("floor_frame", floorF, { anchor: [1.6, JOIST.y0 + 0.2, 0.004], accent: "gold" });

  /* ---------------------------------------------------------------- wood-framed walls on the main floor */
  const wallF = part("wall_frame");
  // side wall, cut by the section: siding, sheathing, a stud, drywall, and insulation in the bays behind
  cutBox(wallF, W1.siding[0], W1.siding[1], JOIST.y0 + 0.05, TOP, BACK - 0.06, COL.siding, "gypsum");
  cutBox(wallF, W1.sheath[0], W1.sheath[1], JOIST.y0, TOP, BACK - 0.02, COL.sheath, "wood");
  cutBox(wallF, W1.stud[0], W1.stud[1], PLATE.y0, PLATE.y1, BACK, COL.wood, "wood");             // bottom plate
  cutBox(wallF, W1.stud[0], W1.stud[1], PLATE.y1, TOP, -0.08, COL.wood, "wood");                 // stud at the cut
  cutBox(wallF, W1.dry[0], W1.dry[1], PLATE.y1, TOP, W2.dry[1], COL.drywall, "gypsum");
  wallF.add(earthBox(W1.stud[0], W1.stud[1], PLATE.y1, TOP - 0.01, W2.stud[1], -0.08, COL.insul, 0));
  // back wall: bottom plate, studs, insulation, and drywall with an opening round the outlet box
  wallF.add(earthBox(W1.dry[1], X_IN, PLATE.y0, PLATE.y1, W2.stud[0], W2.stud[1], COL.wood));
  W2_STUDS.forEach((x) => wallF.add(earthBox(x, x + 0.08, PLATE.y1, TOP, W2.stud[0], W2.stud[1], COL.wood)));
  wallF.add(earthBox(W2_STUDS[1] + 0.08, X_IN, PLATE.y1, TOP - 0.01, W2.stud[0], W2.stud[1] - 0.005, COL.insul, 0));
  wallF.add(earthBox(W2_STUDS[1] + 0.04, X_IN, PLATE.y1, TOP, W2.dry[0], W2.dry[1], COL.drywall));
  wallF.add(earthBox(BOX.x0, W2_STUDS[1] + 0.04, BOX.y1, TOP, W2.dry[0], W2.dry[1], COL.drywall));
  wallF.add(earthBox(X_IN - 0.001, X_IN, PLATE.y0, TOP, W2.stud[0], W2.dry[1], COL.wood, 0));
  stage.registerPart("wall_frame", wallF, { anchor: [1.5, 1.9, W2.dry[1] + 0.003], accent: "gold" });

  /* ---------------------------------------------------------------- outdoors: underground service conduit */
  const svcConduit = part("service_conduit");
  const conduitMat = (o = {}) => ({ lock: true, keep: true, rough: 0.55, ...o });
  const LATERAL = [[X_OUT, RISER.yLow, RISER.z], [RISER.x, RISER.yLow, RISER.z], [RISER.x, METER.y0, RISER.z]];
  svcConduit.add(mk(tubeGeo(LATERAL, CONDUIT_R, 0.16, 16), COL.conduit, conduitMat({ edge: 60 })));
  svcConduit.add(mk(cylg(CONDUIT_R + 0.012, 0.05, [RISER.x, METER.y0 - 0.025, RISER.z]), COL.conduit, conduitMat()));  // fitting under the meter base
  svcConduit.add(...cutEnds([[X_OUT - 0.002, RISER.yLow, RISER.z]], CONDUIT_R, CONDUIT_R - 0.008, "x-", 0x6d737b, 0x4a4c51));
  stage.registerPart("service_conduit", svcConduit, { anchor: [-1.15, RISER.yLow + CONDUIT_R * 0.7, RISER.z + CONDUIT_R * 0.7], accent: "orange" });

  /* ---------------------------------------------------------------- the meter */
  const meter = part("meter");
  meter.add(mk(bxg(METER.x0, METER.x1, METER.y0, METER.y1, METER.z0, METER.z1), COL.steel, { metal: 0.3, rough: 0.45, edge: 30 }));
  const mc = [METER.x0, (METER.y0 + METER.y1) / 2, (METER.z0 + METER.z1) / 2];
  meter.add(mk(cylg(0.2, 0.03, [mc[0] - 0.015, mc[1], mc[2]], "x", 32), COL.steel, { metal: 0.3, rough: 0.4 }));       // ring
  const dome = new THREE.Mesh(new THREE.SphereGeometry(0.18, 28, 16, 0, Math.PI * 2, 0, Math.PI / 2).rotateZ(Math.PI / 2).scale(0.75, 1, 1).translate(mc[0] - 0.03, mc[1], mc[2]),
    new THREE.MeshStandardMaterial({ color: 0xdfeef4, roughness: 0.15, metalness: 0, transparent: true, opacity: 0.55, depthWrite: false }));
  dome.material.userData.lockColor = true;
  meter.add(mk(cylg(0.15, 0.08, [mc[0] - 0.07, mc[1], mc[2]], "x", 28), 0xf2f0ea, { lock: true }));                // face plate inside the glass
  meter.add(mk(cylg(0.05, 0.02, [mc[0] - 0.115, mc[1] - 0.04, mc[2]], "x", 20), 0x9fa3a8, { lock: true }));         // dial
  meter.add(dome);
  stage.registerPart("meter", meter, { anchor: [METER.x1 - 0.06, METER.y1 - 0.12, METER.z1], accent: "orange" });

  /* ---------------------------------------------------------------- service entrance: conduit into the house */
  const entry = part("service_entry");
  const LOAD_RUN = [[LOAD.x, METER.y0, LOAD.z], [LOAD.x, LOAD.y, LOAD.z], [0.07, LOAD.y, LOAD.z], [0.07, LOAD.y, -1.92], [P0[0], LOAD.y, -1.92], [P0[0], P0[1] + 0.9, -1.92]];
  entry.add(mk(tubeGeo(LOAD_RUN, CONDUIT_R, 0.07, 16), COL.conduit, conduitMat({ edge: 60 })));
  entry.add(mk(bxg(LOAD.x - 0.05, LOAD.x + 0.05, LOAD.y - 0.05, LOAD.y + 0.05, LOAD.z - 0.05, LOAD.z + 0.05), COL.conduit, conduitMat({ edge: 30 })));   // LB fitting
  entry.add(mk(cylg(CONDUIT_R + 0.014, 0.04, [-0.42, LOAD.y, LOAD.z], "x"), 0x5d636b, conduitMat()));                // sealed fitting, outside
  entry.add(mk(cylg(CONDUIT_R + 0.014, 0.04, [0.02, LOAD.y, LOAD.z], "x"), 0x5d636b, conduitMat()));                 // and inside
  entry.add(mk(cylg(CONDUIT_R + 0.012, 0.05, [LOAD.x, METER.y0 - 0.025, LOAD.z]), COL.conduit, conduitMat()));
  entry.add(mk(cylg(CONDUIT_R + 0.014, 0.04, [P0[0], P0[1] + 0.92, -1.92]), 0x5d636b, conduitMat()));             // connector on the panel
  stage.registerPart("service_entry", entry, { anchor: [0.3, LOAD.y + CONDUIT_R * 0.8, -1.92 + CONDUIT_R * 0.6], accent: "orange" });

  /* ---------------------------------------------------------------- grounding: wire to two rods in the soil */
  const grounding = part("grounding");
  const gecW = exitWorld(EXIT.gec, EXIT_Z.gec);
  const clampY = ROD.y1 - 0.06;
  const GEC_OUT = [[gecW[0], gecW[1], gecW[2]], [gecW[0], 0.15, gecW[2]], [0.03, 0.15, gecW[2]], [0.03, 0.15, ZR], [-0.43, 0.15, ZR], [-0.43, clampY, ZR], [ROD.xs[1] + 0.02, clampY, ZR]];
  grounding.add(wires([GEC_OUT], 0.011, COL.copper, { metal: 0.5, rough: 0.4 }));
  const rodLen = ROD.y1 - ROD.y0;
  grounding.add(mk(mergeGeos(ROD.xs.map((x) => cylg(0.018, rodLen, [x, (ROD.y0 + ROD.y1) / 2, ROD.z]))), COL.copper, { lock: true, metal: 0.5, rough: 0.4 }));
  grounding.add(mk(mergeGeos(ROD.xs.map((x) => new THREE.ConeGeometry(0.018, 0.05, 16).rotateX(Math.PI).translate(x, ROD.y0 - 0.025, ROD.z))), COL.copper, { lock: true, metal: 0.5 }));
  grounding.add(mk(mergeGeos(ROD.xs.map((x) => cylg(0.03, 0.05, [x, clampY, ROD.z]))), 0x9a7a4a, { lock: true, metal: 0.4 }));   // clamps
  grounding.add(mk(cylg(0.02, 0.42, [-0.2, 0.15, ZR], "x"), 0x5d636b, conduitMat()));                                // sleeve through the wall
  stage.registerPart("grounding", grounding, { anchor: [-0.43 - 0.011, 0.02, ZR + 0.01], accent: "gold" });

  /* ---------------------------------------------------------------- plywood backboard */
  const backboard = part("backboard");
  backboard.add(earthBox(0.0, 1.0, -1.95, 0.32, -2.0, -1.96, COL.ply));
  stage.registerPart("backboard", backboard, { anchor: [0.96, -1.6, -1.96], accent: "gold" });

  /* ---------------------------------------------------------------- the panel: everything below is in panel coordinates */
  const panelGroup = (name) => part(name, P0);
  const box = panelGroup("panel_box");
  box.add(mk(bxg(-0.4, 0.4, -0.9, 0.9, -0.2, -0.19), COL.inner, { lock: true, keep: true }));              // back, painted mid grey inside
  box.add(mk(mergeGeos([bxg(-0.41, -0.4, -0.9, 0.9, -0.2, 0), bxg(0.4, 0.41, -0.9, 0.9, -0.2, 0), bxg(-0.41, 0.41, 0.9, 0.91, -0.2, 0), bxg(-0.41, 0.41, -0.91, -0.9, -0.2, 0)]), COL.steel, { metal: 0.3, rough: 0.45, edge: 30 }));
  // cable connectors in the top
  const conGeos = [EXIT.afci, EXIT.kitchen, EXIT.light, EXIT.wh].map((x) => cylg(0.026, 0.035, [x, 0.92, EXIT_Z.cable]));
  conGeos.push(cylg(0.02, 0.035, [EXIT.gec, 0.92, EXIT_Z.gec]));
  box.add(mk(mergeGeos(conGeos), 0x6d737b, { lock: true, keep: true, metal: 0.4, rough: 0.4 }));
  box.add(newerOnly(mk(cylg(0.026, 0.035, [EXIT.ev, 0.92, EXIT_Z.cable]), 0x6d737b, { lock: true, keep: true, metal: 0.4, rough: 0.4 })));   // charger cable connector
  box.add(olderOnly(mk(cylg(0.024, 0.012, [EXIT.ev, 0.905, EXIT_Z.cable]), 0x9a9da3, { lock: true, metal: 0.4 })));                          // knockout plug where there is no charger
  stage.registerPart("panel_box", box, { anchor: [0.405, 0.5, -0.02], accent: "orange" });

  // the dead front: the inner cover that leaves only the breaker handles showing
  const cover = panelGroup("cover");
  const z0c = 0.004, z1c = 0.018;
  const coverGeos = [
    bxg(-0.42, 0.42, 0.82, 0.92, z0c, z1c), bxg(-0.42, 0.42, 0.45, 0.48, z0c, z1c),
    bxg(-0.42, -0.17, 0.48, 0.82, z0c, z1c), bxg(0.17, 0.42, 0.48, 0.82, z0c, z1c),
    bxg(-0.42, -0.23, -0.34, 0.45, z0c, z1c), bxg(0.23, 0.42, -0.34, 0.45, z0c, z1c), bxg(-0.04, 0.04, -0.34, 0.45, z0c, z1c),
    bxg(-0.42, 0.42, -0.92, -0.34, z0c, z1c),
    bxg(-0.23, -0.04, -0.34, 0.055, z0c - 0.002, z1c - 0.004), bxg(0.04, 0.23, -0.34, -0.075, z0c - 0.002, z1c - 0.004),   // blanks
  ];
  cover.add(mk(mergeGeos(coverGeos), COL.steel, { metal: 0.25, rough: 0.5, edge: 30 }));
  cover.add(olderOnly(mk(bxg(0.04, 0.23, ROW_Y[1] - 0.06, 0.45, z0c - 0.002, z1c - 0.004), COL.steel, { metal: 0.25, rough: 0.5, edge: 30 })));   // blank where the charger breaker sits in the newer house
  stage.registerPart("cover", cover, { anchor: [0.3, -0.62, z1c], accent: "orange" });

  // main breaker
  const main = panelGroup("main_breaker");
  main.add(mk(bxg(-0.16, 0.16, 0.5, 0.78, -0.17, -0.03), COL.breaker, { keep: true, edge: 30 }));
  main.add(mk(bxg(-0.12, 0.12, 0.6, 0.68, -0.03, 0.035), COL.handle, { keep: true }));
  const lugGeos = [bxg(-0.12, -0.04, 0.78, 0.84, -0.15, -0.05), bxg(0.04, 0.12, 0.78, 0.84, -0.15, -0.05)];
  main.add(mk(mergeGeos(lugGeos), COL.tin, { lock: true, metal: 0.5, rough: 0.35 }));
  const mainLabel = labelTexture();
  const labelMesh = new THREE.Mesh(new THREE.PlaneGeometry(0.15, 0.075), new THREE.MeshBasicMaterial({ map: mainLabel?.t ?? null, color: mainLabel ? 0xffffff : 0xf2f0ea }));
  labelMesh.position.set(0, 0.64, 0.0365);
  main.add(labelMesh);
  stage.registerPart("main_breaker", main, { anchor: [0.13, 0.555, -0.03], accent: "orange" });

  // bus bars on an insulating base, with stabs that alternate between the two bars from row to row
  const bus = panelGroup("bus_bars");
  bus.add(mk(bxg(-0.09, 0.09, -0.38, 0.52, -0.19, -0.165), 0x4a4c52, { keep: true }));
  bus.add(mk(mergeGeos([bxg(-0.055, -0.015, -0.34, 0.5, -0.165, -0.15), bxg(0.015, 0.055, -0.34, 0.5, -0.165, -0.15)]), COL.tin, { lock: true, metal: 0.6, rough: 0.3 }));
  const stabGeos = [], postGeos = [];
  ROW_Y.forEach((y, k) => {
    stabGeos.push(bxg(-0.075, 0.075, y - 0.02, y + 0.02, -0.14, -0.132));
    postGeos.push(cylg(0.012, 0.02, [k % 2 ? 0.035 : -0.035, y, -0.142], "z", 12));
  });
  bus.add(mk(mergeGeos(stabGeos), COL.tin, { lock: true, metal: 0.6, rough: 0.3 }));
  bus.add(mk(mergeGeos(postGeos), COL.copper, { lock: true, metal: 0.5, rough: 0.35 }));
  stage.registerPart("bus_bars", bus, { anchor: [0.0, -0.32, -0.13], accent: "orange" });

  // neutral bar (left), with the main neutral lug on top and the bonding strap to the ground bar
  const NB = { x: -0.31, y0: -0.3, y1: 0.55 };
  const neutral = panelGroup("neutral_bar");
  neutral.add(mk(bxg(NB.x - 0.02, NB.x + 0.02, NB.y0, NB.y1, -0.17, -0.145), COL.tin, { lock: true, metal: 0.6, rough: 0.3, edge: 30 }));
  neutral.add(mk(bxg(NB.x - 0.03, NB.x + 0.03, NB.y1, NB.y1 + 0.07, -0.18, -0.12), COL.tin, { lock: true, metal: 0.6, rough: 0.3 }));
  neutral.add(mk(mergeGeos([0.45, 0.3, 0.2, 0.1, 0.0, -0.1, -0.2].map((y) => cylg(0.011, 0.012, [NB.x, y, -0.14], "z", 12))), 0x9a9da3, { lock: true, metal: 0.5 }));
  neutral.add(mk(tubeGeo([[NB.x, NB.y0 + 0.02, -0.16], [NB.x, -0.45, -0.17], [NB.x + 0.03, -0.58, -0.17]], 0.012, 0.05, 8).scale(1, 1, 1), COL.copper, { lock: true, metal: 0.5, rough: 0.35 }));   // bonding strap
  stage.registerPart("neutral_bar", neutral, { anchor: [NB.x + 0.02, 0.05, -0.145], accent: "cobalt" });

  // ground bar (bottom)
  const GB = { x0: -0.3, x1: 0.3, y: -0.6 };
  const groundBar = panelGroup("ground_bar");
  groundBar.add(mk(bxg(GB.x0, GB.x1, GB.y - 0.02, GB.y + 0.02, -0.17, -0.145), COL.tin, { lock: true, metal: 0.6, rough: 0.3, edge: 30 }));
  groundBar.add(mk(mergeGeos([-0.24, -0.16, -0.08, 0.08, 0.16, 0.24].map((x) => cylg(0.011, 0.012, [x, GB.y, -0.14], "z", 12))), 0x9a9da3, { lock: true, metal: 0.5 }));
  stage.registerPart("ground_bar", groundBar, { anchor: [0.0, GB.y - 0.02, -0.145], accent: "teal" });

  // the arc fault breaker the lesson follows (top left), with its test button and white pigtail to the neutral bar
  const afci = panelGroup("afci_breaker");
  const LX = [-0.215, -0.045], RX = [0.045, 0.215];
  afci.add(mk(bxg(LX[0], LX[1], ROW_Y[0] - 0.06, ROW_Y[0] + 0.06, -0.15, -0.03), COL.breaker, { keep: true, edge: 30 }));
  afci.add(mk(bxg(-0.14, -0.1, ROW_Y[0] - 0.025, ROW_Y[0] + 0.025, -0.03, 0.035), COL.handle, { keep: true }));
  afci.add(newerOnly(mk(bxg(-0.2, -0.17, ROW_Y[0] - 0.02, ROW_Y[0] + 0.02, -0.03, -0.012), 0xf0eee6, { lock: true })));          // test button
  afci.add(newerOnly(wires([[[LX[0], ROW_Y[0] - 0.045, -0.1], [-0.25, ROW_Y[0] - 0.06, -0.12], [-0.27, 0.27, -0.14], [NB.x + 0.02, 0.3, -0.14]]], 0.008, COL.white)));   // pigtail
  const afciGlow = glow(new THREE.PlaneGeometry(0.17, 0.12), 0xff5a2a, 0.6);
  afciGlow.material.transparent = true; afciGlow.material.depthWrite = false;
  afciGlow.position.set((LX[0] + LX[1]) / 2, ROW_Y[0], -0.028);
  afci.add(afciGlow);
  stage.registerPart("afci_breaker", afci, { anchor: [LX[1], ROW_Y[0] + 0.06, -0.03], accent: "orange" });   // its top right corner, so the dot leaves the breaker in view

  // the other breakers: kitchen 20 A and lighting 15 A on the left, two-pole charger 40 A and water heater 30 A on the right
  const breakers = panelGroup("breakers");
  const bodyGeos = [], handleGeos = [];
  const addBreaker = (xs, rows) => {
    const y0 = ROW_Y[rows[rows.length - 1]] - 0.06, y1 = ROW_Y[rows[0]] + 0.06;
    bodyGeos.push(bxg(xs[0], xs[1], y0, y1, -0.15, -0.03));
    const hx = (xs[0] + xs[1]) / 2 + (xs[0] < 0 ? -0.0 : 0.0);
    rows.forEach((r) => handleGeos.push(bxg(hx - 0.02, hx + 0.02, ROW_Y[r] - 0.025, ROW_Y[r] + 0.025, -0.03, 0.035)));
    if (rows.length > 1) handleGeos.push(bxg(hx - 0.008, hx + 0.008, ROW_Y[rows[rows.length - 1]], ROW_Y[rows[0]], 0.02, 0.045));   // handle tie
  };
  addBreaker(RX, [0, 1]);
  breakers.add(newerOnly(mk(mergeGeos(bodyGeos.splice(0)), COL.breaker, { keep: true, edge: 30 })));    // 40 A charger breaker, newer house only
  breakers.add(newerOnly(mk(mergeGeos(handleGeos.splice(0)), COL.handle, { keep: true })));
  addBreaker(LX, [1]); addBreaker(LX, [2]); addBreaker(RX, [2, 3]);
  breakers.add(mk(mergeGeos(bodyGeos), COL.breaker, { keep: true, edge: 30 }));
  breakers.add(mk(mergeGeos(handleGeos), COL.handle, { keep: true }));
  stage.registerPart("breakers", breakers, { anchor: [RX[1] - 0.02, ROW_Y[2], -0.03], accent: "orange" });

  // the followed circuit's own wires in the panel: hot to the breaker, neutral to the breaker, bare ground to the ground bar
  const ax = EXIT.afci, top = 0.9;
  const AFCI_HOT = [[ax, top, -0.06], [ax, 0.47, -0.06], [-0.27, 0.42, -0.07], [LX[0], ROW_Y[0] + 0.03, -0.08]];
  const AFCI_NEU = [[ax + 0.014, top, -0.07], [ax + 0.014, 0.49, -0.07], [-0.26, 0.4, -0.085], [LX[0], ROW_Y[0], -0.09]];
  const AFCI_GND = [[ax - 0.012, top, -0.075], [-0.38, 0.6, -0.1], [-0.38, GB.y + 0.05, -0.12], [GB.x0 + 0.06, GB.y, -0.14]];
  const branchWires = panelGroup("branch_wires");
  branchWires.add(wires([AFCI_HOT], 0.009, COL.black, { keep: true }));
  const PLAIN_NEU = [[ax + 0.014, top, -0.07], [ax + 0.014, 0.53, -0.08], [-0.335, 0.48, -0.12], [NB.x + 0.012, 0.45, -0.14]];
  branchWires.add(newerOnly(wires([AFCI_NEU], 0.009, COL.white)));     // to the AFCI breaker
  branchWires.add(olderOnly(wires([PLAIN_NEU], 0.009, COL.white)));    // to the neutral bar
  branchWires.add(wires([AFCI_GND], 0.007, COL.copper, { metal: 0.5, rough: 0.35 }));
  stage.registerPart("branch_wires", branchWires, { anchor: [ax + 0.009, 0.72, -0.06], accent: "orange" });

  // the rest of the wiring in the panel: the service wires, the other circuits and the grounding wire
  const kx = EXIT.kitchen, lx = EXIT.light, ex = EXIT.ev, wx = EXIT.wh;
  const pw = panelGroup("panel_wiring");
  const blackRuns = [
    [[kx, top, -0.06], [kx, 0.52, -0.06], [-0.29, 0.48, -0.07], [-0.29, ROW_Y[1] + 0.03, -0.08], [LX[0], ROW_Y[1] + 0.03, -0.08]],
    [[lx, top, -0.06], [lx, 0.5, -0.06], [-0.255, 0.46, -0.07], [-0.255, ROW_Y[2] + 0.03, -0.08], [LX[0], ROW_Y[2] + 0.03, -0.08]],
    [[ex, top, -0.06], [ex, 0.5, -0.06], [0.27, 0.46, -0.07], [0.27, ROW_Y[0], -0.08], [RX[1], ROW_Y[0], -0.08]],
    [[wx, top, -0.06], [wx, 0.5, -0.06], [0.33, 0.46, -0.07], [0.33, ROW_Y[2], -0.08], [RX[1], ROW_Y[2], -0.08]],
  ];
  const redRuns = [
    [[ex + 0.015, top, -0.07], [ex + 0.015, 0.5, -0.07], [0.285, 0.45, -0.08], [0.285, ROW_Y[1], -0.085], [RX[1], ROW_Y[1], -0.085]],
    [[wx + 0.015, top, -0.07], [wx + 0.015, 0.5, -0.07], [0.345, 0.45, -0.08], [0.345, ROW_Y[3], -0.085], [RX[1], ROW_Y[3], -0.085]],
  ];
  const whiteRuns = [
    [[kx + 0.014, top, -0.07], [kx + 0.014, 0.53, -0.07], [-0.3, 0.47, -0.1], [-0.3, 0.22, -0.13], [NB.x + 0.012, 0.2, -0.14]],
    [[lx + 0.014, top, -0.07], [lx + 0.014, 0.51, -0.07], [-0.27, 0.45, -0.1], [-0.27, 0.12, -0.13], [NB.x + 0.012, 0.1, -0.14]],
  ];
  const copperRuns = [
    [[kx - 0.012, top, -0.075], [-0.365, 0.6, -0.11], [-0.365, GB.y + 0.06, -0.13], [-0.16, GB.y, -0.14]],
    [[lx - 0.012, top, -0.075], [-0.35, 0.6, -0.115], [-0.35, GB.y + 0.07, -0.13], [-0.08, GB.y, -0.14]],
    [[ex - 0.012, top, -0.075], [0.36, 0.6, -0.11], [0.36, GB.y + 0.06, -0.13], [0.16, GB.y, -0.14]],
    [[wx - 0.012, top, -0.075], [0.375, 0.6, -0.115], [0.375, GB.y + 0.07, -0.13], [0.24, GB.y, -0.14]],
  ];
  const GEC_IN = [[EXIT.gec, top, EXIT_Z.gec], [EXIT.gec, 0.62, EXIT_Z.gec], [-0.39, 0.55, -0.16], [-0.39, GB.y + 0.04, -0.16], [GB.x0 + 0.02, GB.y, -0.155]];
  const evBlack = blackRuns.splice(2, 1), evRed = redRuns.splice(0, 1), evCopper = copperRuns.splice(2, 1);
  pw.add(wires(blackRuns, 0.009, COL.black, { keep: true }));
  pw.add(wires(redRuns, 0.009, COL.red, { keep: true }));
  pw.add(wires(whiteRuns, 0.009, COL.white));
  pw.add(wires([...copperRuns, GEC_IN], 0.007, COL.copper, { metal: 0.5, rough: 0.35 }));
  pw.add(newerOnly(wires(evBlack, 0.009, COL.black, { keep: true })), newerOnly(wires(evRed, 0.009, COL.red, { keep: true })), newerOnly(wires(evCopper, 0.007, COL.copper, { metal: 0.5, rough: 0.35 })));
  // service wires: two hot wires to the main breaker's lugs, the neutral to the neutral bar's lug. Thicker for 200 A.
  const svcHot = (sx) => [[sx * 0.02, top, -0.13], [sx * 0.02, 0.88, -0.12], [sx * 0.08, 0.86, -0.1], [sx * 0.08, 0.84, -0.1]];
  const SVC_NEU = [[0, top, -0.17], [0, 0.87, -0.17], [NB.x, 0.87, -0.17], [NB.x, NB.y1 + 0.07, -0.15]];
  const svcSets = [0.017, 0.012].map((r) => {
    const g = new THREE.Group();
    g.add(wires([svcHot(-1)], r, COL.black, { keep: true }), wires([svcHot(1)], r, COL.red, { keep: true }), wires([SVC_NEU], r, COL.white));
    pw.add(g);
    return g;
  });
  stage.registerPart("panel_wiring", pw, { anchor: [0.27, 0.3, -0.07], accent: "orange" });

  /* ---------------------------------------------------------------- the followed circuit's cable, the outlet and the heater */
  const aW = exitWorld(EXIT.afci);
  const CABLE_RUN = [[aW[0], aW[1], aW[2]], [aW[0], 0.75, aW[2]], [aW[0], 0.75, -2.26], [aW[0], 1.22, -2.26], [aW[0], 1.22, -2.16], [aW[0], BOX.y0, -2.16]];
  const branchCable = part("branch_cable");
  branchCable.add(wires([CABLE_RUN], CABLE_R, COL.cable, { keep: true, rad: 0.05, radial: 10 }));
  // hole rings where the cable passes through the subfloor and the plate
  branchCable.add(mk(mergeGeos([cylg(CABLE_R + 0.008, 0.008, [aW[0], SUB.y0 - 0.004, -2.26]), cylg(CABLE_R + 0.008, 0.008, [aW[0], PLATE.y1 + 0.004, -2.26])]), 0x5d636b, { lock: true, keep: true }));
  const cableGlow = new THREE.Mesh(tubeGeo(CABLE_RUN, CABLE_R + 0.016, 0.05, 10), new THREE.MeshBasicMaterial({ color: 0xff5a24, transparent: true, opacity: 0, depthWrite: false }));
  branchCable.add(cableGlow);
  stage.registerPart("branch_cable", branchCable, { anchor: [aW[0] + CABLE_R * 0.7, 0.22, aW[2] + CABLE_R * 0.7], accent: "orange" });

  const outlet = part("outlet");
  outlet.add(mk(bxg(BOX.x0, BOX.x1, BOX.y0, BOX.y1, BOX.z0, BOX.z1 - 0.002), 0x5f86b8, { lock: true, edge: 30 }));
  outlet.add(mk(bxg(BOX.x0 - 0.005, BOX.x1 + 0.005, BOX.y0 - 0.005, BOX.y1 + 0.005, BOX.z1, BOX.z1 + 0.01), 0xf2efe7, { lock: true, edge: 30 }));
  outlet.add(mk(mergeGeos([bxg(0.115, 0.165, 1.455, 1.5, BOX.z1 + 0.01, BOX.z1 + 0.016), bxg(0.115, 0.165, 1.36, 1.405, BOX.z1 + 0.01, BOX.z1 + 0.016)]), 0xe3dfd4, { lock: true }));
  outlet.add(mk(cylg(CABLE_R + 0.006, 0.02, [aW[0], BOX.y0 - 0.01, -2.16]), 0x5d636b, { lock: true, keep: true }));       // clamp at the box
  stage.registerPart("outlet", outlet, { anchor: [BOX.x1 + 0.005, 1.5, BOX.z1 + 0.01], accent: "orange" });

  const heater = part("heater");
  const plugAt = [0.14, 1.382, BOX.z1 + 0.016];
  heater.add(mk(bxg(plugAt[0] - 0.03, plugAt[0] + 0.03, plugAt[1] - 0.025, plugAt[1] + 0.025, plugAt[2], plugAt[2] + 0.05), 0x3a3c41, { keep: true }));
  const CORD = [[plugAt[0], plugAt[1] - 0.025, plugAt[2] + 0.03], [plugAt[0], FLOOR_TOP + 0.012, plugAt[2] + 0.03], [plugAt[0], FLOOR_TOP + 0.012, -1.64], [HEATER.x0, FLOOR_TOP + 0.012, -1.64], [HEATER.x0 + 0.03, FLOOR_TOP + 0.05, -1.64]];
  heater.add(wires([CORD], 0.011, 0x2f3136, { keep: true, rad: 0.05 }));
  heater.add(mk(bxg(HEATER.x0, HEATER.x1, HEATER.y0 + 0.03, HEATER.y1, HEATER.z0, HEATER.z1), 0xe9e6de, { edge: 30, rough: 0.5 }));
  heater.add(mk(mergeGeos([bxg(HEATER.x0 + 0.02, HEATER.x0 + 0.08, HEATER.y0, HEATER.y0 + 0.03, HEATER.z0 + 0.02, HEATER.z1 - 0.02), bxg(HEATER.x1 - 0.08, HEATER.x1 - 0.02, HEATER.y0, HEATER.y0 + 0.03, HEATER.z0 + 0.02, HEATER.z1 - 0.02)]), 0x6b6e75, { keep: true }));
  const G = { x0: HEATER.x0 + 0.05, x1: HEATER.x1 - 0.05, y0: HEATER.y0 + 0.08, y1: HEATER.y1 - 0.07 };
  heater.add(mk(bxg(G.x0, G.x1, G.y0, G.y1, HEATER.z1, HEATER.z1 + 0.004), 0x55585f, { keep: true }));
  const grilleGlow = new THREE.Mesh(mergeGeos([0, 1, 2, 3, 4].map((k) => bxg(G.x0 + 0.02, G.x1 - 0.02, G.y0 + 0.03 + k * 0.05, G.y0 + 0.05 + k * 0.05, HEATER.z1 + 0.004, HEATER.z1 + 0.008))),
    new THREE.MeshBasicMaterial({ color: 0xff6a2a, transparent: true, opacity: 0.5, depthWrite: false }));
  heater.add(grilleGlow);
  heater.add(mk(cylg(0.015, 0.02, [HEATER.x1 - 0.08, HEATER.y1 + 0.01, (HEATER.z0 + HEATER.z1) / 2]), 0x55585f, { keep: true }));   // knob
  stage.registerPart("heater", heater, { anchor: [HEATER.x1 - 0.05, HEATER.y1 - 0.04, HEATER.z1 + 0.004], accent: "orange" });

  /* ---------------------------------------------------------------- the other circuits' cables, cut off at the section */
  const others = part("other_cables");
  const J = JOIST.xs[0];
  const otherPaths = [
    { x: EXIT.light, y: 0.6, side: -1, r: CABLE_R },
    { x: EXIT.kitchen, y: 0.7, side: -1, r: CABLE_R },
    { x: EXIT.ev, y: 0.6, side: 1, r: 0.021 },
    { x: EXIT.wh, y: 0.7, side: 1, r: 0.019 },
  ].map((c) => {
    const s = exitWorld(c.x);
    const along = J + c.side * (JOIST.w / 2 + c.r);
    return { r: c.r, pts: [s, [s[0], c.y, s[2]], [along, c.y, s[2]], [along, c.y, 0]] };
  });
  otherPaths.forEach((p, i) => {
    const cab = wires([p.pts], p.r, COL.cable, { keep: true, rad: 0.05, radial: 10 });
    const ends = cutEnds([[p.pts[3][0], p.pts[3][1], 0.003]], p.r + 0.004, p.r - 0.006, "z", 0x9ca1a8, COL.copper);
    if (i === 2) { newerOnly(cab); ends.forEach(newerOnly); }      // the charger cable, newer house only
    others.add(cab, ...ends);
  });
  stage.registerPart("other_cables", others, { anchor: [J + JOIST.w / 2 + 0.02, 0.6, -0.4], accent: "gold" });

  /* ---------------------------------------------------------------- short stubs for the close-ups, cut off above the panel */
  const stubs = part("stubs");
  const STUB_TOP = 0.24;
  const stubCables = [EXIT.afci, EXIT.kitchen, EXIT.light, EXIT.wh].map((x) => exitWorld(x));
  stubs.add(mk(mergeGeos(stubCables.map((s) => cylg(CABLE_R, STUB_TOP - s[1], [s[0], (s[1] + STUB_TOP) / 2, s[2]]))), COL.cable, { lock: true, keep: true }));
  const evS = exitWorld(EXIT.ev);
  stubs.add(newerOnly(mk(cylg(CABLE_R, STUB_TOP - evS[1], [evS[0], (evS[1] + STUB_TOP) / 2, evS[2]]), COL.cable, { lock: true, keep: true })));
  stubs.add(...cutEnds([[evS[0], STUB_TOP + 0.001, evS[2]]], CABLE_R + 0.002, 0.009, "y+", 0x9ca1a8, COL.copper).map(newerOnly));
  const gecS = exitWorld(EXIT.gec, EXIT_Z.gec);
  stubs.add(mk(cylg(0.011, STUB_TOP - gecS[1], [gecS[0], (gecS[1] + STUB_TOP) / 2, gecS[2]]), COL.copper, { lock: true, metal: 0.5 }));
  stubs.add(mk(cylg(CONDUIT_R, STUB_TOP + 0.06 - (P0[1] + 0.9), [P0[0], (P0[1] + 0.9 + STUB_TOP + 0.06) / 2, -1.92]), COL.conduit, conduitMat()));
  stubs.add(...cutEnds([...stubCables.map((s) => [s[0], STUB_TOP + 0.001, s[2]]), [gecS[0], STUB_TOP + 0.001, gecS[2]]], CABLE_R + 0.002, 0.009, "y+", 0x9ca1a8, COL.copper));
  stubs.add(...cutEnds([[P0[0], STUB_TOP + 0.061, -1.92]], CONDUIT_R, CONDUIT_R - 0.008, "y+", 0x6d737b, 0x3a3c41));
  stage.registerPart("stubs", stubs, { anchor: [P0[0] + CONDUIT_R * 0.7, STUB_TOP, -1.92 + CONDUIT_R * 0.7], accent: "gold" });

  /* ---------------------------------------------------------------- flows */
  // the service: from the street up into the meter, then from the meter into the house and the main breaker
  const serviceFlow = part("service_flow");
  const svcA = beside(LATERAL, { off: CONDUIT_R + 0.012, rad: 0.16 });
  const svcB = beside([...LOAD_RUN, toWorld([0, 0.86, -0.12])], { off: CONDUIT_R + 0.012, rad: 0.07 });
  const svcRibbon = flowRibbon({ curves: [svcA, svcB], radius: 0.016, color: FLOW.power, speed: 0.5, particleCount: 14, opacity: 0.95 });
  serviceFlow.add(svcRibbon.group);
  stage.registerPart("service_flow", serviceFlow, { anchor: [-1.4, RISER.yLow + 0.05, RISER.z + 0.05], accent: "gold" });

  // the branch circuit: out on the hot wire (yellow), back on the neutral wire (blue)
  const currentFlow = part("current_flow");
  const inHot = AFCI_HOT.slice().reverse().map(toWorld);
  const outPath = [...inHot, ...CABLE_RUN.slice(1), [aW[0], BOX.y0 + 0.02, -2.16], [plugAt[0], plugAt[1], plugAt[2] + 0.04], ...CORD.slice(1)];
  const neuIn = AFCI_NEU.slice().reverse().map(toWorld);
  const backPath = [...neuIn, ...CABLE_RUN.slice(1), [aW[0], BOX.y0 + 0.02, -2.16], [plugAt[0], plugAt[1], plugAt[2] + 0.04], ...CORD.slice(1)];
  const hotRibbon = flowRibbon({ curves: [beside(outPath, { off: 0.026, side: 0.014, rad: 0.04 })], radius: 0.014, color: FLOW.power, speed: 0.6, particleCount: 14, opacity: 0.95 });
  const neuRibbon = flowRibbon({ curves: [beside(backPath, { off: 0.026, side: -0.014, rad: 0.04, reverse: true })], radius: 0.014, color: NEUTRAL_BLUE, speed: 0.6, particleCount: 14, opacity: 0.95 });
  // older house: the neutral comes back to the neutral bar, not to the breaker
  const plainBack = [...PLAIN_NEU.slice().reverse().map(toWorld), ...CABLE_RUN.slice(1), [aW[0], BOX.y0 + 0.02, -2.16], [plugAt[0], plugAt[1], plugAt[2] + 0.04], ...CORD.slice(1)];
  const neuRibbonOld = flowRibbon({ curves: [beside(plainBack, { off: 0.026, side: -0.014, rad: 0.04, reverse: true })], radius: 0.014, color: NEUTRAL_BLUE, speed: 0.6, particleCount: 14, opacity: 0.95 });
  currentFlow.add(hotRibbon.group, neuRibbon.group, neuRibbonOld.group);
  stage.registerPart("current_flow", currentFlow, { anchor: [aW[0] + 0.04, 0.4, aW[2] + 0.02], accent: "gold" });

  /* ---------------------------------------------------------------- the fault step: an arc in a damaged cord */
  const fault = part("fault");
  const ARC = [plugAt[0], 1.18, plugAt[2] + 0.03];
  const spark = new THREE.Group();
  spark.add(glow(new THREE.OctahedronGeometry(0.03), 0xfff3b0, 1));
  [0, 1, 2].forEach((k) => { const s = glow(new THREE.PlaneGeometry(0.14, 0.012), 0xffd34d, 0.9); s.rotation.z = (k * Math.PI) / 3; spark.add(s); });
  spark.position.set(ARC[0], ARC[1], ARC[2] + 0.02);
  const faultRing = glow(new THREE.TorusGeometry(0.06, 0.008, 8, 32), 0xe5484d, 1);
  faultRing.position.set(ARC[0], ARC[1], ARC[2] + 0.02);
  fault.add(spark, faultRing);
  stage.registerPart("fault", fault, { anchor: [ARC[0] + 0.06, ARC[1], ARC[2] + 0.02], accent: "ember" });

  /* ---------------------------------------------------------------- the problems step: a scorched screw with two wires under it */
  const wear = panelGroup("wear");
  const term = [LX[0] + 0.012, ROW_Y[1] + 0.03, -0.028];
  const scorch = new THREE.Mesh(new THREE.CircleGeometry(0.045, 24), new THREE.MeshBasicMaterial({ color: 0x4a2a16, transparent: true, opacity: 0.85, depthWrite: false }));
  scorch.scale.set(1.3, 0.8, 1); scorch.position.set(term[0] + 0.03, term[1], term[2]);
  wear.add(scorch);
  wear.add(wires([[[lx - 0.02, top, -0.05], [lx - 0.02, 0.5, -0.05], [-0.24, 0.45, -0.06], [-0.24, ROW_Y[1] + 0.035, -0.065], [LX[0] + 0.005, ROW_Y[1] + 0.035, -0.07]]], 0.009, COL.black, { keep: true }));
  const wearRing = glow(new THREE.TorusGeometry(0.06, 0.008, 8, 32), 0xe5484d, 1);
  wearRing.position.set(term[0] + 0.01, term[1], -0.02);
  wear.add(wearRing);
  stage.registerPart("wear", wear, { anchor: [term[0] + 0.065, term[1], term[2]], accent: "ember" });

  /* ---------------------------------------------------------------- per-frame updates */
  let shownVariant = null;
  const alphaOf = (g) => Number(g.userData.revealAlpha ?? 1) * Number(g.userData.focusOpacityScale ?? 1);
  const handle = sceneHandle(stage, (d, sim, t) => {
    const variant = sim.variant === "older" ? "older" : "newer";
    if (shownVariant !== variant) {
      shownVariant = variant;
      drawLabel(mainLabel, variant === "older" ? "100" : "200");
      svcSets[0].visible = variant !== "older";
      svcSets[1].visible = variant === "older";
      NEWER_ONLY.forEach((m) => { m.visible = variant !== "older"; });
      OLDER_ONLY.forEach((m) => { m.visible = variant === "older"; });
      neuRibbon.group.visible = variant !== "older";
      neuRibbonOld.group.visible = variant === "older";
    }
    const cur = Math.max(0, Math.min(1, Number(sim.currentNorm ?? 0.4)));
    const on = Number(sim.loadW ?? 1200) > 0;
    const branch = { speedScale: 0.35 + 1.8 * cur, opacityScale: on ? 1 : 0 };
    hotRibbon.update(d, branch);
    neuRibbon.update(d, branch);
    neuRibbonOld.update(d, branch);
    const svc = Math.max(0, Math.min(1, Number(sim.serviceNorm ?? 0.2)));
    svcRibbon.update(d, { speedScale: 0.3 + 1.6 * svc, opacityScale: Number(sim.totalKW ?? 1) > 0 ? 1 : 0 });

    // heater grille glows with the load; the cable glows when it carries more than it should for hours
    const load = Math.max(0, Math.min(1, Number(sim.loadNorm ?? 0.4)));
    grilleGlow.material.opacity = (on ? 0.25 + 0.7 * load : 0) * alphaOf(heater);
    const heat = Math.max(0, Math.min(1, Number(sim.heatNorm ?? 0.16)));
    cableGlow.material.opacity = Math.max(0, (heat - 0.24) / 0.76) * 0.7 * alphaOf(branchCable);
    // the breaker warms toward a trip when the current is over its rating
    afciGlow.visible = !!sim.overRating;
    afciGlow.material.opacity = (0.35 + 0.3 * Math.sin(t * 6)) * alphaOf(afci);
    // the arc flickers
    const fa = alphaOf(fault);
    const flick = 0.55 + 0.45 * Math.abs(Math.sin(t * 23) * Math.sin(t * 7.3));
    spark.children.forEach((m) => { m.material.transparent = true; m.material.opacity = flick * fa; });
    spark.rotation.z = t * 3;
    faultRing.material.transparent = true; faultRing.material.opacity = fa;
    const wa = alphaOf(wear);
    scorch.material.opacity = 0.85 * wa;
    wearRing.material.transparent = true; wearRing.material.opacity = wa;
    labelMesh.material.transparent = true; labelMesh.material.opacity = Number(main.userData.revealAlpha ?? 1);
  });
  return handle;
}

globalThis.STUDIO_SCENE = { mount };
