import * as THREE from "three";
import { addArchitecturalEdges, baseMount, createStudioStage, flowRibbon } from "lesson-engine";
import { FLOW, sceneHandle } from "../_shared/scene-kit.mjs";

/**
 * Natural gas from the street main to the appliances in a house: the buried service line, the riser, the
 * meter set on the outside wall and the low-pressure piping inside. Drawn as a section through the side yard
 * and the house, with the house cut further back so the basement and the kitchen show.
 *
 * VERIFIED_ARCHITECTURE (one common Canadian layout; utilities, gas fitters and makers differ, see the Evidence limits):
 *   - Street (left): a gas main runs under the street (in many places under the boulevard or a back lane),
 *     along the street, so the section cuts across it. A short length of it is drawn standing out of the soil
 *     cut, and its cut end shows the gas inside. A tee on top of the main feeds the service line.
 *   - Yard: the plastic service line runs through the soil to the house, about 0.6 m deep. Beside the side wall
 *     of the house it turns up into the riser, a steel casing that brings the line up out of the ground.
 *   - Meter set, on the side wall, in flow order: the utility's shutoff valve on the riser (a quarter turn
 *     valve with a lever), the riser elbow, the service regulator (a valve body, a round diaphragm case above
 *     it and a spring bonnet on top; its vent leaves the diaphragm case, turns down and ends in a screen), the
 *     meter inlet (top left of the meter), the diaphragm meter, the meter outlet (top right), and the outlet
 *     pipe, which turns down and goes into the house through a sealed sleeve in the siding and rim board.
 *     The meter hangs on its pipes and rests on a bracket against the wall.
 *   - Inside the meter (layers step): an upper part with the valves and a crank, and two measuring chambers
 *     below, each closed by a flexible diaphragm. The diaphragms fill and empty in turn and drive the crank,
 *     which turns the dials. Inside the regulator: a spring pushes down on a diaphragm; the diaphragm is joined
 *     by a stem to a valve disc beside the orifice in the body. House pressure under the diaphragm pushes up
 *     against the spring, and the two balance so the valve opens just enough to hold the house pressure. Real
 *     regulators link the diaphragm to the valve in different ways; the drawing does not show a particular one.
 *   - Inside, the house pipe (black steel) runs along the basement ceiling under the floor joists, hung from them.
 *     Branches, in order: the furnace (a tee, down to an appliance shutoff valve, then a tee whose side outlet
 *     goes into the furnace and whose bottom outlet is a capped sediment trap, the drip leg), the water heater
 *     (the same), and, in the newer house only, the range on the main floor: the pipe passes up through the floor,
 *     ends in a shutoff valve, and a flexible stainless connector joins the valve to the range. The older house
 *     has an electric range and its run ends at the water heater.
 *   - The furnace's supply plenum rises to a trunk duct under the joists, which runs back behind the cut wall.
 *     The furnace and the gas water heater each have a simple metal flue: the water heater's rises from a draft
 *     hood on its top, and both turn back into a chimney collar in the back wall. Water pipes are not drawn.
 *   - The steel house pipe keeps its own dark steel colour when it is in focus; the gas yellow ribbon beside it
 *     carries the highlight.
 *   - Flows: gas in the house model's gas yellow (a deeper gold in the light theme so it reads on pale parts),
 *     drawn beside each pipe on the camera side, from the tee on the main to each appliance. It stops where the
 *     gas goes into a housing (regulator, meter, appliance) and starts again where it comes out. In the layers
 *     step a ribbon runs through the opened regulator and meter.
 *   - The house cut: at the side yard the soil is cut through the service line (Z -0.6) and the side wall stands
 *     whole behind it with the meter set on it. From X 2.7 on, the house is cut further back (Z -1.3), behind the
 *     side wall, so the basement, the floor framing and the kitchen show. The step between the two cuts shows the
 *     cut soil, the cut foundation wall and the cut framed wall. The house pipe passes through the wall at X 2.05,
 *     behind that step, and comes into view along the basement ceiling.
 *
 * Coordinates: 1 unit is about 0.5 m, but the yard and the street are squeezed to a few metres, the basement is
 * squeezed in height, and the pipes, valves, regulator and meter are drawn about twice their real size. Y is up and
 * the ground outdoors is Y 0. X runs from the street (-X) along the side of the house (+X). Z runs from the side
 * yard (+Z) into the house (-Z); the outside face of the side wall is Z -0.85 and the camera looks from +Z, a
 * little from the right and above.
 */

/* ------------------------------------------------------------------ layout */

const X_ST = -5.8, X_CURB = -4.1, X_IN = 6.4, XC = 2.7;     // street end, curb, right end, the step in the cut
const ZP = -0.6;                                             // soil cut face outdoors, and the plane of the meter set
const ZH = -1.3;                                             // house cut, from X 2.7 on
const DEEP = -4.0;                                           // back of the section
const W = { out: -0.85, in: -1.25 };                         // side foundation wall faces
const BACK = { in: -3.6, out: -4.0 };                        // back wall faces
const FTOP = 0.4, SILL = 0.45, JOIST_TOP = 0.9, FLOOR = 0.95, TOP = 3.0;
const SLAB = { y0: -3.45, y1: -3.3 }, GRAVEL_Y0 = -3.65, FOOT_Y0 = -3.95, SOIL_BOT = -4.2;
const YARD_BOT = SOIL_BOT;
const JOISTS = [0.85, 1.65, 2.45, 3.25, 4.05, 4.85, 5.65];  // joist centres (0.1 wide), running along Z
const MAIN = { x: -4.95, y: -1.8, r: 0.2, front: ZP + 0.4 };   // the main sticks out of the soil cut a little, so a length of it shows
const SL_Y = -1.25;                                          // depth of the service line
const RX = 0.55;                                             // riser
const RISER_TOP = 1.55, VALVE_Y = 0.5;
const REG = { x: 0.9, y: 1.55 };
const MET = { x0: 1.1, x1: 1.9, y0: 0.55, y1: 1.35, z0: -0.8, z1: -0.4, inX: 1.25, outX: 1.75 };
const OUT = { x: 2.05, y: 0.65, top: 1.62 };                 // outlet pipe: across the top, down, into the wall
const RUN_Y = 0.3, RUN_Z = -1.5;                             // house pipe under the joists
const FURN = { x0: 3.0, x1: 4.1, y0: SLAB.y1, y1: -1.0, z0: -3.3, z1: -1.8, bx: 4.35, bz: -2.15, ty: -1.75 };
const WH = { x: 5.15, z: -2.55, r: 0.48, y0: SLAB.y1, y1: -0.45, bx: 5.85, ty: -2.75 };
const RNG = { x0: 4.45, x1: 5.95, y0: FLOOR, y1: 2.72, z0: -3.55, z1: -2.25, sx: 6.08, sz: -3.15 };
const R = { svc: 0.045, riser: 0.055, out: 0.05, run34: 0.044, run1: 0.056, br: 0.034 };

const COL = {
  soil: 0xa08e79, concrete: 0xdcd9d1, grass: 0x8aa570, wood: 0xd9c29a, siding: 0xbcc6cc, drywall: 0xeeece6,
  insul: 0xefc8bb, asphalt: 0x8e8f91, snow: 0xf7fafc, ice: 0xcfe8f6,
  plastic: 0xc9bfa6, mainPipe: 0x8f969c, riser: 0x7d848c, steel: 0x3e4247, fitting: 0x4d5258, handle: 0xc0392b,
  regulator: 0x6f8fae, regDark: 0x587894, meter: 0xc7cdd3, meterDark: 0x8a939b, face: 0xf4f2ec, flex: 0xc8ced4,
  furnace: 0xe4e2dc, heater: 0xd6dde3, range: 0xeeeeea, cooktop: 0x3a3d42, glass: 0x2c3036, flag: 0xf2c230,
  diaphragm: 0x6b5a4a, brass: 0xc9a25a,
};
const GAS_DARK = FLOW.gas, GAS_LIGHT = 0xe3ad00;

// the camera looks along this direction (from the target toward the camera); flow ribbons sit on this side
const VIEW = new THREE.Vector3(0.24, 0.24, 0.94).normalize();
const at = (target, dist = 12) => [target[0] + VIEW.x * dist, target[1] + VIEW.y * dist, target[2] + VIEW.z * dist];
const preset = (target, zoom) => ({ position: at(target), target, zoom });
const CAMERA_PRESETS = {
  hero: preset([0.3, -1.1, -1.42], 0.64),
  service: preset([0.1, -1.1, -1.32], 0.64),
  regulator: preset([1.05, 1.15, -0.6], 2.1),
  layers: preset([1.2, 1.1, -0.6], 2.4),
  inside: preset([0.6, -1.2, -1.25], 0.66),
  size: preset([0.4, -1.2, -1.25], 0.66),
  problems: preset([-1.3, -0.05, -0.8], 1.22),
  tryit: preset([-1.0, -1.2, -0.9], 0.66),
};

/* ------------------------------------------------------------------ geometry helpers */

const bxg = (x0, x1, y0, y1, z0, z1) => new THREE.BoxGeometry(x1 - x0, y1 - y0, z1 - z0).translate((x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2);
function cylg(r, len, c, axis = "y", seg = 20, r2 = r) {
  const g = new THREE.CylinderGeometry(r2, r, len, seg);
  if (axis === "x") g.rotateZ(-Math.PI / 2);
  if (axis === "z") g.rotateX(Math.PI / 2);
  return g.translate(c[0], c[1], c[2]);
}
// a plain mesh in its own colour. lock: keeps its colour when its part is in focus; keep: stays dark in the dark theme
function mk(geo, hex, o = {}) {
  const mat = new THREE.MeshStandardMaterial({ color: hex, roughness: o.rough ?? 0.6, metalness: o.metal ?? 0.1, side: o.side ?? THREE.FrontSide });
  if (o.lock) mat.userData.lockColor = true;
  if (o.keep) mat.userData.keepDark = true;
  const m = new THREE.Mesh(geo, mat);
  if (o.keep) m.userData.keepDark = true;
  m.castShadow = o.shadow ?? true; m.receiveShadow = true;
  if (o.edge) addArchitecturalEdges(m, o.edge);
  return m;
}
// several geometries in one, so a set of boards or fittings is one mesh
function mergeGeos(geos) {
  const list = geos.map((g) => (g.index ? g : (() => { const n = g.attributes.position.count; g.setIndex([...Array(n).keys()]); return g; })()));
  let nv = 0, ni = 0;
  for (const g of list) { nv += g.attributes.position.count; ni += g.index.count; }
  const pos = new Float32Array(nv * 3), nor = new Float32Array(nv * 3), uv = new Float32Array(nv * 2), idx = new Uint32Array(ni);
  let ov = 0, oi = 0;
  for (const g of list) {
    if (!g.attributes.normal) g.computeVertexNormals();
    pos.set(g.attributes.position.array, ov * 3);
    nor.set(g.attributes.normal.array, ov * 3);
    if (g.attributes.uv) uv.set(g.attributes.uv.array, ov * 2);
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

// Section shading for the cut faces, drawn on small canvases the way an architect hatches a cut drawing.
const SECTION = {
  concrete: { base: "#e1ded6", ink: "#9f9a90", scale: 0.6 },
  soil: { base: "#a8957f", ink: "#76644f", scale: 0.5 },
  gravel: { base: "#c7c2b7", ink: "#858075", scale: 0.4 },
  wood: { base: "#dcc59c", ink: "#a5865a", scale: 0.25 },
  insul: { base: "#efcabd", ink: "#c99a8a", scale: 0.3 },
  asphalt: { base: "#8f9092", ink: "#5f6063", scale: 0.4 },
  siding: { base: "#c3ccd2", ink: "#8d979e", scale: 0.2 },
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
  if (kind === "concrete" || kind === "asphalt") {
    for (let i = 0; i < 70; i++) { g.beginPath(); g.arc(rnd() * N, rnd() * N, 0.8 + rnd() * 1.2, 0, Math.PI * 2); g.fill(); }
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
    g.lineWidth = 1.3;
    g.beginPath(); g.moveTo(0, 0); g.lineTo(N, N); g.moveTo(N, 0); g.lineTo(0, N); g.stroke();
  } else if (kind === "insul") {
    g.lineWidth = 1.4;
    g.beginPath(); for (let x = 0; x <= N; x += 4) g.lineTo(x, N / 2 + Math.sin(x / 8) * N * 0.35); g.stroke();
  } else if (kind === "siding") {
    for (let y = 0; y < N; y += 32) { g.beginPath(); g.moveTo(0, y); g.lineTo(N, y); g.stroke(); }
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
// A section face. ["z", z]: pts are [x, y] corners facing +Z. ["x+", x]: pts are [-z, y], facing +X.
// ["y+", y]: pts are [x, -z], facing up. Texture coordinates are world units, so neighbouring faces line up.
function cutFace(pts, kind, plane = ["z", 0]) {
  const g = new THREE.ShapeGeometry(new THREE.Shape(pts.map(([a, b]) => new THREE.Vector2(a, b))));
  if (plane[0] === "z") g.translate(0, 0, plane[1] + 0.003);
  else if (plane[0] === "x+") { g.rotateY(Math.PI / 2); g.translate(plane[1] + 0.003, 0, 0); }
  else if (plane[0] === "y+") { g.rotateX(-Math.PI / 2); g.translate(0, plane[1] + 0.003, 0); }
  const m = new THREE.Mesh(g, sectionMaterial(kind));
  m.receiveShadow = true;
  return m;
}
const rect = (a0, a1, b0, b1) => [[a0, b0], [a1, b0], [a1, b1], [a0, b1]];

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
const tubeGeo = (pts, r, rad = 0.06, radial = 14) => {
  const path = elbowPath(pts, rad);
  return new THREE.TubeGeometry(path, Math.max(8, Math.round(path.getLength() * 40)), r, radial, false);
};
// A run of pipe: the tube, a fitting at every corner, and a collar at each end, all in one mesh.
function pipeRun(pts, r, hex, o = {}) {
  const geos = [tubeGeo(pts, r, o.rad ?? r * 1.6)];
  if (o.fittings !== false) for (let i = 1; i < pts.length - 1; i++) geos.push(new THREE.SphereGeometry(r * 1.32, 16, 10).translate(...pts[i]));
  const ends = o.ends ?? [true, true];
  [0, pts.length - 1].forEach((k, j) => {
    if (!ends[j]) return;
    const a = new THREE.Vector3(...pts[k]), b = new THREE.Vector3(...pts[k === 0 ? 1 : k - 1]);
    const dir = b.clone().sub(a).normalize();
    const c = a.clone().addScaledVector(dir, r * 0.9);
    const g = new THREE.CylinderGeometry(r * 1.3, r * 1.3, r * 1.8, 16);
    g.applyQuaternion(new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir));
    geos.push(g.translate(c.x, c.y, c.z));
  });
  return mk(mergeGeos(geos), hex, { rough: o.rough ?? 0.5, metal: o.metal ?? 0.35, edge: 50, lock: o.lock });
}
// A ribbon path beside a run, on the camera side of it, sampled evenly.
function beside(pts, { off = 0.08, rad = 0.06, view = VIEW } = {}) {
  const path = elbowPath(pts, rad);
  const n = Math.max(10, Math.round(path.getLength() * 24));
  const out = [];
  for (let i = 0; i <= n; i++) {
    const u = i / n;
    const p = path.getPointAt(u), T = path.getTangentAt(u).normalize();
    const toCam = view.clone().sub(T.clone().multiplyScalar(view.dot(T)));
    if (toCam.lengthSq() < 1e-6) toCam.set(0, 0, 1);
    toCam.normalize();
    p.add(toCam.multiplyScalar(off));
    out.push([p.x, p.y, p.z]);
  }
  return out;
}
// a quarter turn valve on a straight run: body, two hex ends and a lever (open: lever along the pipe)
function valve(c, axis, r, leverDir = [0, 0, 1]) {
  const g = new THREE.Group();
  g.add(mk(cylg(r * 2.0, r * 4.2, c, axis, 20), COL.brass, { metal: 0.45, rough: 0.4, edge: 40 }));
  const d = { x: [1, 0, 0], y: [0, 1, 0], z: [0, 0, 1] }[axis];
  [-1, 1].forEach((s) => g.add(mk(cylg(r * 1.75, r * 0.9, [c[0] + d[0] * s * r * 2.4, c[1] + d[1] * s * r * 2.4, c[2] + d[2] * s * r * 2.4], axis, 6), COL.brass, { metal: 0.45, rough: 0.4 })));
  const stem = [c[0] + leverDir[0] * r * 2.6, c[1] + leverDir[1] * r * 2.6, c[2] + leverDir[2] * r * 2.6];
  const la = leverDir[0] ? "x" : leverDir[1] ? "y" : "z";
  g.add(mk(cylg(r * 0.6, r * 1.6, stem, la, 10), COL.fitting, { metal: 0.4 }));
  // lever handle, lying along the pipe (open)
  const hl = r * 7;
  const hc = [stem[0] + leverDir[0] * r * 0.9 + d[0] * hl * 0.35, stem[1] + leverDir[1] * r * 0.9 + d[1] * hl * 0.35, stem[2] + leverDir[2] * r * 0.9 + d[2] * hl * 0.35];
  const hs = { x: [hl, r * 1.1, r * 0.5], y: [r * 1.1, hl, r * 0.5], z: [r * 1.1, r * 0.5, hl] }[axis];
  if (axis !== "z" && leverDir[0]) { hs[0] = r * 0.5; hs[2] = r * 1.1; }
  g.add(mk(new THREE.BoxGeometry(hs[0], hs[1], hs[2]).translate(...hc), COL.handle, { rough: 0.45, edge: 40, keep: true }));
  return g;
}
// a cap on the end of a pipe pointing along -Y (the bottom of a drip leg)
const capY = (x, y, z, r) => mk(mergeGeos([cylg(r * 1.35, r * 1.6, [x, y, z], "y", 6), cylg(r * 1.1, r * 0.5, [x, y - r * 1.0, z], "y", 16)]), COL.fitting, { metal: 0.35, edge: 40 });
// A flexible corrugated tube along a path (the appliance connector).
function corrugated(pts, r, hex) {
  const path = elbowPath(pts, 0.08);
  const segs = Math.round(path.getLength() * 90), rad = 12;
  const tube = new THREE.TubeGeometry(path, segs, r, rad, false);
  const p = tube.attributes.position, nrm = tube.attributes.normal;
  for (let i = 0; i <= segs; i++) {
    const k = 1 + 0.22 * Math.cos(i * Math.PI * 0.5);
    for (let j = 0; j <= rad; j++) {
      const v = i * (rad + 1) + j;
      const c = path.getPointAt(i / segs);
      p.setXYZ(v, c.x + (p.getX(v) - c.x) * k, c.y + (p.getY(v) - c.y) * k, c.z + (p.getZ(v) - c.z) * k);
    }
  }
  tube.computeVertexNormals();
  void nrm;
  return mk(tube, hex, { metal: 0.6, rough: 0.35 });
}
// The back half (Z <= cz) of a hollow upright cylinder, open toward the camera, with its cut faces.
function halfShellY(cx, cz, r, t, y0, y1, hex, o = {}) {
  const h = y1 - y0, cy = (y0 + y1) / 2;
  const geos = [
    new THREE.CylinderGeometry(r, r, h, 32, 1, true, Math.PI / 2, Math.PI),
    new THREE.CylinderGeometry(r - t, r - t, h, 32, 1, true, Math.PI / 2, Math.PI),
    bxg(r - t, r, -h / 2, h / 2, -0.002, 0.002), bxg(-r, -r + t, -h / 2, h / 2, -0.002, 0.002),
  ];
  if (o.top) geos.push(new THREE.CircleGeometry(r, 32, 0, Math.PI).rotateX(-Math.PI / 2).translate(0, h / 2, 0));
  if (o.bottom) geos.push(new THREE.CircleGeometry(r, 32, 0, Math.PI).rotateX(Math.PI / 2).rotateY(Math.PI).translate(0, -h / 2, 0));
  const g = mergeGeos(geos).translate(cx, cy, cz);
  return mk(g, hex, { side: THREE.DoubleSide, metal: 0.25, rough: 0.5, edge: 40 });
}
// the back half (Z <= 0) of an upright disc, centred at c
const halfDiscY = (r, h, c) => new THREE.CylinderGeometry(r, r, h, 32, 1, false, Math.PI / 2, Math.PI).translate(c[0], c[1], c[2]);
// the back half of each turn of an upright coil spring, as a cut drawing shows it
function halfSpringY(r, wire, y0, y1, turns, c) {
  const geos = [];
  const pitch = (y1 - y0) / turns;
  for (let k = 0; k < turns; k++) {
    const pts = [];
    for (let i = 0; i <= 16; i++) {
      const a = Math.PI / 2 + (i / 16) * Math.PI;
      pts.push(new THREE.Vector3(c[0] + r * Math.sin(a), y0 + pitch * (k + (a - Math.PI / 2) / (2 * Math.PI)) + pitch * 0.25, c[2] + r * Math.cos(a)));
    }
    geos.push(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 16, wire, 8, false));
  }
  return mergeGeos(geos);
}
const part = (name) => { const g = new THREE.Group(); g.name = "part_" + name; return g; };

// the face of the meter index: four small dials and a larger test dial, drawn on a canvas
function indexTexture() {
  if (typeof document === "undefined") return null;
  const c = document.createElement("canvas"); c.width = 256; c.height = 192;
  const g = c.getContext("2d");
  g.fillStyle = "#f4f2ec"; g.fillRect(0, 0, 256, 192);
  g.strokeStyle = "#3a3d42"; g.fillStyle = "#3a3d42"; g.lineWidth = 3;
  [40, 96, 152, 208].forEach((x, i) => {
    g.beginPath(); g.arc(x, 52, 22, 0, Math.PI * 2); g.stroke();
    for (let k = 0; k < 10; k++) { const a = (k / 10) * Math.PI * 2; g.fillRect(x + Math.sin(a) * 17 - 1, 52 - Math.cos(a) * 17 - 1, 3, 3); }
    const a = (i * 2.3 + 0.6);
    g.beginPath(); g.moveTo(x, 52); g.lineTo(x + Math.sin(a) * 15, 52 - Math.cos(a) * 15); g.stroke();
  });
  g.beginPath(); g.arc(128, 132, 44, 0, Math.PI * 2); g.stroke();
  for (let k = 0; k < 20; k++) { const a = (k / 20) * Math.PI * 2; g.fillRect(128 + Math.sin(a) * 38 - 1.5, 132 - Math.cos(a) * 38 - 1.5, 3, 3); }
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

/* ------------------------------------------------------------------ scene */

export function mount(canvas, ctx = {}) {
  const stage = createStudioStage(canvas, {
    theme: ctx.theme === "dark" ? "dark" : "light",
    frustumSize: 9,
    cameraPresets: CAMERA_PRESETS,
    initialCamera: "hero",
    pixelRatioCap: 2,
  });
  const ground0 = baseMount({ y: SOIL_BOT - 0.02, radius: 6.4 });
  ground0.position.set(0.3, 0, -1.8);
  stage.root.add(ground0);
  const setting = new THREE.Group(); setting.name = "setting";   // the house and the ground: context, not registered
  stage.root.add(setting);
  const S = (...m) => setting.add(...m);

  /* ---------------------------------------------------------------- street and yard: soil cut at Z -0.6 */
  {
    // yard and street soil, from the street to the front corner of the house
    // soil under the street stops under the asphalt and the curb, so their tops never fight with the soil top
    S(earthBox(X_ST, X_CURB, YARD_BOT, -0.15, DEEP, ZP, COL.soil), earthBox(X_CURB, X_CURB + 0.14, YARD_BOT, -0.2, DEEP, ZP, COL.soil));
    S(earthBox(X_CURB + 0.14, 0, YARD_BOT, 0, DEEP, ZP, COL.soil));
    S(cutFace(rect(X_ST, X_CURB, YARD_BOT, -0.15), "soil", ["z", ZP]), cutFace(rect(X_CURB, 0, YARD_BOT, 0), "soil", ["z", ZP]));
    S(earthBox(X_ST, X_CURB, -0.15, 0, DEEP, ZP, COL.asphalt), cutFace(rect(X_ST, X_CURB, -0.15, 0), "asphalt", ["z", ZP]));
    S(earthBox(X_CURB, X_CURB + 0.14, -0.2, 0.08, DEEP, ZP, COL.concrete), cutFace(rect(X_CURB, X_CURB + 0.14, -0.2, 0.08), "concrete", ["z", ZP]));
    S(earthBox(X_CURB + 0.14, 0, 0, 0.03, DEEP, ZP, COL.grass, 0));
    // side yard: a strip of soil between the cut and the side wall, from the corner to the step in the cut
    S(earthBox(0, XC, GRAVEL_Y0, 0, W.out, ZP, COL.soil), earthBox(0, XC, SOIL_BOT, GRAVEL_Y0, DEEP, ZP, COL.soil));
    S(cutFace(rect(0, XC, SOIL_BOT, 0), "soil", ["z", ZP]));
    S(cutFace([[-ZP, GRAVEL_Y0], [-W.out, GRAVEL_Y0], [-W.out, 0], [-ZP, 0]], "soil", ["x+", XC]));
    S(cutFace([[-ZP, SOIL_BOT], [-ZH, SOIL_BOT], [-ZH, FOOT_Y0], [-ZP, FOOT_Y0]], "soil", ["x+", XC]));
    S(cutFace([[-ZP, FOOT_Y0], [0.7, FOOT_Y0], [0.7, GRAVEL_Y0], [-ZP, GRAVEL_Y0]], "soil", ["x+", XC]));
    S(earthBox(0, XC, 0, 0.03, W.out, ZP, COL.grass, 0));
    // under the basement, cut at Z -1.3 from the step on
    S(earthBox(XC, X_IN, SOIL_BOT, GRAVEL_Y0, DEEP, ZH, COL.soil), cutFace(rect(XC, X_IN, SOIL_BOT, FOOT_Y0), "soil", ["z", ZH]));
    S(cutFace([[-ZH, SOIL_BOT], [-DEEP, SOIL_BOT], [-DEEP, FOOT_Y0], [-ZH, FOOT_Y0]], "soil", ["x+", X_IN]));
    S(cutFace([[1.45, FOOT_Y0], [3.45, FOOT_Y0], [3.45, GRAVEL_Y0], [1.45, GRAVEL_Y0]], "soil", ["x+", X_IN]));
    S(cutFace([[-ZH, FOOT_Y0], [1.45, FOOT_Y0], [1.45, GRAVEL_Y0], [-ZH, GRAVEL_Y0]], "concrete", ["x+", X_IN]));
    S(cutFace([[3.45, FOOT_Y0], [-DEEP, FOOT_Y0], [-DEEP, GRAVEL_Y0], [3.45, GRAVEL_Y0]], "concrete", ["x+", X_IN]));
    S(earthBox(0.4, X_IN, GRAVEL_Y0, SLAB.y0, BACK.in, ZH, 0xbdb8ad), cutFace(rect(XC, X_IN, GRAVEL_Y0, SLAB.y0), "gravel", ["z", ZH]));
    S(cutFace([[-ZH, GRAVEL_Y0], [-BACK.in, GRAVEL_Y0], [-BACK.in, SLAB.y0], [-ZH, SLAB.y0]], "gravel", ["x+", X_IN]));
  }

  /* ---------------------------------------------------------------- the house: foundation, slab, framing, walls */
  {
    // side foundation wall, whole from the corner to the step, where it is cut
    S(earthBox(0, XC, GRAVEL_Y0, FTOP, W.in, W.out, COL.concrete));
    S(cutFace([[-W.out, GRAVEL_Y0], [-W.in, GRAVEL_Y0], [-W.in, FTOP], [-W.out, FTOP]], "concrete", ["x+", XC]));
    S(earthBox(0, XC, FOOT_Y0, GRAVEL_Y0, -1.45, -0.7, COL.concrete), cutFace([[0.7, FOOT_Y0], [-ZH, FOOT_Y0], [-ZH, GRAVEL_Y0], [0.7, GRAVEL_Y0]], "concrete", ["x+", XC]));
    S(earthBox(XC, X_IN, FOOT_Y0, GRAVEL_Y0, -1.45, ZH, COL.concrete), cutFace(rect(XC, X_IN, FOOT_Y0, GRAVEL_Y0), "concrete", ["z", ZH]));
    // front foundation wall (mostly hidden) and back foundation wall
    S(earthBox(0, 0.4, GRAVEL_Y0, FTOP, BACK.out, W.in, COL.concrete));
    S(earthBox(0, X_IN, GRAVEL_Y0, FTOP, BACK.out, BACK.in, COL.concrete));
    S(cutFace([[-BACK.in, GRAVEL_Y0], [-BACK.out, GRAVEL_Y0], [-BACK.out, FTOP], [-BACK.in, FTOP]], "concrete", ["x+", X_IN]));
    S(earthBox(0, X_IN, FOOT_Y0, GRAVEL_Y0, DEEP, -3.45, COL.concrete));
    // floor slab, cut at Z -1.3
    S(earthBox(0.4, X_IN, SLAB.y0, SLAB.y1, BACK.in, ZH, COL.concrete), cutFace(rect(XC, X_IN, SLAB.y0, SLAB.y1), "concrete", ["z", ZH]));
    S(cutFace([[-ZH, SLAB.y0], [-BACK.in, SLAB.y0], [-BACK.in, SLAB.y1], [-ZH, SLAB.y1]], "concrete", ["x+", X_IN]));
    // sills on the foundation walls
    S(earthBox(0, XC, FTOP, SILL, W.in, W.out - 0.04, COL.wood), cutFace([[-W.out + 0.04, FTOP], [-W.in, FTOP], [-W.in, SILL], [-W.out + 0.04, SILL]], "wood", ["x+", XC]));
    S(earthBox(0, X_IN, FTOP, SILL, BACK.out, BACK.in, COL.wood));
    // rim board on the side wall, and the floor joists running from the side wall to the back wall
    S(earthBox(0, XC, SILL, JOIST_TOP, -0.92, -0.88, COL.wood), cutFace([[0.88, SILL], [0.92, SILL], [0.92, JOIST_TOP], [0.88, JOIST_TOP]], "wood", ["x+", XC]));
    S(earthBox(0, X_IN, SILL, JOIST_TOP, BACK.out + 0.04, BACK.out + 0.08, COL.wood));
    const jGeos = [], jFaces = [];
    JOISTS.forEach((x) => {
      const z1 = x < XC ? -0.92 : ZH;
      jGeos.push(bxg(x - 0.05, x + 0.05, SILL, JOIST_TOP, BACK.out + 0.08, z1));
      if (x > XC) jFaces.push(rect(x - 0.05, x + 0.05, SILL, JOIST_TOP));
    });
    S(earth(mergeGeos(jGeos), COL.wood));
    jFaces.forEach((f) => S(cutFace(f, "wood", ["z", ZH])));
    // subfloor and the kitchen floor
    S(earthBox(0, XC, JOIST_TOP, FLOOR, BACK.out, -0.88, COL.wood), earthBox(XC, X_IN, JOIST_TOP, FLOOR, BACK.out, ZH, COL.wood));
    S(cutFace(rect(XC, X_IN, JOIST_TOP, FLOOR), "wood", ["z", ZH]));
    S(cutFace([[0.88, JOIST_TOP], [-ZH, JOIST_TOP], [-ZH, FLOOR], [0.88, FLOOR]], "wood", ["x+", XC]));
    S(cutFace([[-ZH, JOIST_TOP], [-BACK.out, JOIST_TOP], [-BACK.out, FLOOR], [-ZH, FLOOR]], "wood", ["x+", X_IN]));
    // side wall above the foundation: siding, sheathing, insulated studs, drywall. Whole up to the step.
    S(earthBox(0, XC, SILL, TOP, W.out, -0.82, COL.siding));
    S(earthBox(0, XC, SILL, TOP, -0.88, W.out, COL.wood, 0));
    S(earthBox(0, XC, FLOOR, TOP, -1.18, -0.88, COL.insul, 0));
    S(earthBox(0, XC, FLOOR, TOP, -1.21, -1.18, COL.drywall, 0));
    S(cutFace([[0.82, SILL], [0.85, SILL], [0.85, TOP], [0.82, TOP]], "siding", ["x+", XC]));
    S(cutFace([[0.85, SILL], [0.88, SILL], [0.88, TOP], [0.85, TOP]], "wood", ["x+", XC]));
    S(cutFace([[0.88, FLOOR], [1.18, FLOOR], [1.18, TOP], [0.88, TOP]], "insul", ["x+", XC]));
    S(cutFace([[1.18, FLOOR], [1.21, FLOOR], [1.21, TOP], [1.18, TOP]], "concrete", ["x+", XC]));
    S(cutFace([[0, 0.82], [XC, 0.82], [XC, 1.21], [0, 1.21]], "insul", ["y+", TOP]));
    // corner trim at the front corner
    S(earthBox(-0.05, 0.08, SILL, TOP, W.out, -0.8, 0xe9e6de));
    // kitchen back wall, cut along the top and at the right end
    S(earthBox(0, X_IN, FLOOR, TOP, -3.9, BACK.in, COL.insul, 0));
    S(earthBox(0, X_IN, FLOOR, TOP, BACK.in, BACK.in + 0.03, COL.drywall, 0));
    S(cutFace([[0, -BACK.in - 0.03], [X_IN, -BACK.in - 0.03], [X_IN, 3.9], [0, 3.9]], "insul", ["y+", TOP]));
    S(cutFace([[-BACK.in - 0.03, FLOOR], [3.9, FLOOR], [3.9, TOP], [-BACK.in - 0.03, TOP]], "insul", ["x+", X_IN]));
  }

  /* ---------------------------------------------------------------- the gas main under the street, cut across */
  const main = part("main");
  main.add(mk(cylg(MAIN.r, MAIN.front - DEEP, [MAIN.x, MAIN.y, (MAIN.front + DEEP) / 2], "z", 40), COL.mainPipe, { metal: 0.2, rough: 0.6, edge: 40 }));
  {
    const ring = new THREE.Mesh(new THREE.RingGeometry(MAIN.r - 0.035, MAIN.r, 40), new THREE.MeshBasicMaterial({ color: 0x5d6368 }));
    const core = new THREE.Mesh(new THREE.CircleGeometry(MAIN.r - 0.035, 40), new THREE.MeshBasicMaterial({ color: GAS_DARK }));
    ring.position.set(MAIN.x, MAIN.y, MAIN.front + 0.002); core.position.set(MAIN.x, MAIN.y, MAIN.front + 0.001);
    ring.userData.keepDark = true;
    main.add(ring, core);
    main.userData.core = core;
  }
  // tapping tee on top of the main, with its outlet turning toward the house
  main.add(mk(mergeGeos([bxg(MAIN.x - 0.12, MAIN.x + 0.12, MAIN.y + MAIN.r - 0.04, MAIN.y + MAIN.r + 0.06, ZP - 0.09, ZP + 0.05), cylg(0.06, 0.14, [MAIN.x, MAIN.y + MAIN.r + 0.12, ZP], "y", 18)]), 0x6d757c, { metal: 0.3, edge: 40 }));
  stage.registerPart("main", main, { anchor: [MAIN.x + MAIN.r * 0.55, MAIN.y - MAIN.r * 0.45, MAIN.front + 0.01], accent: "teal" });

  /* ---------------------------------------------------------------- the plastic service line and the riser */
  const service = part("service_line");
  const SVC = [[MAIN.x, MAIN.y + MAIN.r + 0.2, ZP], [MAIN.x, SL_Y, ZP], [RX, SL_Y, ZP], [RX, -0.95, ZP]];
  service.add(pipeRun(SVC, R.svc, COL.plastic, { rad: 0.3, metal: 0.02, rough: 0.7, lock: true, fittings: false }));
  // the buried part of the riser, with the fitting where the plastic line joins the steel casing. It belongs to the
  // ground drawing (always shown), so in the close-ups of the meter set the riser always runs on into the soil.
  S(pipeRun([[RX, -1.0, ZP], [RX, 0.0, ZP]], R.riser, COL.riser, { ends: [true, false], fittings: false, lock: true }));
  S(mk(cylg(R.riser * 1.5, 0.12, [RX, -0.98, ZP], "y", 20), COL.fitting, { metal: 0.3, lock: true }));
  stage.registerPart("service_line", service, { anchor: [-2.0, SL_Y + 0.02, ZP + R.svc], accent: "orange" });

  const riser = part("riser");
  riser.add(pipeRun([[RX, 0.0, ZP], [RX, RISER_TOP, ZP], [REG.x - 0.13, REG.y, ZP]], R.riser, COL.riser, { rad: 0.12, ends: [false, false], lock: true }));
  stage.registerPart("riser", riser, { anchor: [RX + R.riser, 0.25, ZP + 0.02], accent: "orange" });

  const svcValve = part("service_valve");
  svcValve.add(valve([RX, VALVE_Y, ZP], "y", R.riser * 0.95, [0, 0, 1]));
  stage.registerPart("service_valve", svcValve, { anchor: [RX + 0.1, VALVE_Y, ZP + 0.08], accent: "orange" });

  /* ---------------------------------------------------------------- the service regulator */
  const RB = { x0: REG.x - 0.13, x1: REG.x + 0.13, y0: REG.y - 0.11, y1: REG.y + 0.09 };
  const CASE = { r: 0.21, y0: REG.y + 0.09, y1: REG.y + 0.23 };
  const BON = { r: 0.075, y0: CASE.y1, y1: CASE.y1 + 0.17 };
  const regulator = part("regulator");
  regulator.add(mk(bxg(RB.x0, RB.x1, RB.y0, RB.y1, ZP - 0.09, ZP + 0.09), COL.regDark, { metal: 0.3, rough: 0.45, edge: 30 }));
  regulator.add(mk(mergeGeos([cylg(CASE.r, CASE.y1 - CASE.y0, [REG.x, (CASE.y0 + CASE.y1) / 2, ZP], "y", 40), cylg(CASE.r + 0.015, 0.025, [REG.x, (CASE.y0 + CASE.y1) / 2, ZP], "y", 40)]), COL.regulator, { metal: 0.3, rough: 0.45, edge: 30 }));
  regulator.add(mk(mergeGeos([cylg(BON.r, BON.y1 - BON.y0, [REG.x, (BON.y0 + BON.y1) / 2, ZP], "y", 28), cylg(BON.r * 0.7, 0.04, [REG.x, BON.y1 + 0.02, ZP], "y", 6)]), COL.regulator, { metal: 0.3, rough: 0.45, edge: 30 }));
  [RB.x0, RB.x1].forEach((x) => regulator.add(mk(cylg(R.riser * 1.4, 0.05, [x + (x < REG.x ? -0.025 : 0.025), REG.y, ZP], "x", 6), COL.regDark, { metal: 0.3 })));
  stage.registerPart("regulator", regulator, { anchor: [REG.x, BON.y1 + 0.03, ZP], accent: "orange" });

  // the same regulator cut open: the back half of the case, the spring, the diaphragm, the stem and the valve
  const regIn = part("reg_inside");
  regIn.add(halfShellY(REG.x, ZP, CASE.r, 0.02, CASE.y0, CASE.y1, COL.regulator, { top: true, bottom: true }));
  regIn.add(halfShellY(REG.x, ZP, BON.r, 0.015, BON.y0, BON.y1, COL.regulator, { top: true }));
  {
    // the valve body, cut: back wall, top, bottom, and the baffle; gas passes under the baffle through the orifice
    const body = mergeGeos([bxg(RB.x0, RB.x1, RB.y0, RB.y1, ZP - 0.09, ZP - 0.07), bxg(RB.x0, RB.x1, RB.y0, RB.y0 + 0.02, ZP - 0.09, ZP), bxg(RB.x0, RB.x1, RB.y1 - 0.02, RB.y1, ZP - 0.09, ZP),
      bxg(REG.x - 0.015, REG.x + 0.015, REG.y - 0.02, RB.y1, ZP - 0.09, ZP)]);
    regIn.add(mk(body, COL.regDark, { metal: 0.3, side: THREE.DoubleSide, edge: 30 }));
    [RB.x0, RB.x1].forEach((x) => regIn.add(mk(cylg(R.riser * 1.4, 0.05, [x + (x < REG.x ? -0.025 : 0.025), REG.y, ZP], "x", 6), COL.regDark, { metal: 0.3 })));
  }
  const regMove = new THREE.Group();   // diaphragm, stem and valve disc move together
  const SX = REG.x + 0.045;            // the stem, just downstream of the baffle
  regMove.add(mk(halfDiscY(CASE.r - 0.03, 0.012, [REG.x, CASE.y0 + 0.05, ZP]), COL.diaphragm, { rough: 0.8, lock: true }));
  regMove.add(mk(halfDiscY(0.07, 0.02, [REG.x, CASE.y0 + 0.066, ZP]), COL.fitting, { metal: 0.4 }));
  regMove.add(mk(halfDiscY(0.011, CASE.y0 + 0.05 - REG.y, [SX, (CASE.y0 + 0.05 + REG.y) / 2, ZP]), COL.fitting, { metal: 0.5 }));
  regMove.add(mk(halfDiscY(0.03, 0.018, [SX, REG.y - 0.004, ZP]), COL.diaphragm, { lock: true }));
  regIn.add(regMove);
  regIn.add(mk(halfSpringY(0.045, 0.008, CASE.y0 + 0.076, BON.y1 - 0.015, 6, [REG.x, 0, ZP]), 0x4b4e54, { metal: 0.35, rough: 0.42 }));
  stage.registerPart("reg_inside", regIn, { anchor: [REG.x + 0.1, CASE.y0 + 0.07, ZP], accent: "orange" });

  // the regulator vent: out of the front of the diaphragm case, turned down, with a screen over the opening
  const vent = part("reg_vent");
  const VENT = [[REG.x, CASE.y0 + 0.07, ZP + CASE.r - 0.02], [REG.x, CASE.y0 + 0.07, ZP + 0.33], [REG.x, REG.y - 0.08, ZP + 0.33]];
  vent.add(pipeRun(VENT, 0.032, COL.regulator, { rad: 0.06, ends: [true, false] }));
  vent.add(mk(cylg(0.05, 0.06, [REG.x, REG.y - 0.09, ZP + 0.33], "y", 20), COL.regDark, { metal: 0.3 }));
  const screen = new THREE.Mesh(new THREE.CircleGeometry(0.04, 20).rotateX(Math.PI / 2), new THREE.MeshStandardMaterial({ color: 0x55595e, roughness: 0.7, side: THREE.DoubleSide }));
  screen.position.set(REG.x, REG.y - 0.121, ZP + 0.33); screen.userData.keepDark = true; screen.material.userData.keepDark = true;
  vent.add(screen);
  stage.registerPart("reg_vent", vent, { anchor: [REG.x - 0.03, CASE.y0 + 0.07, ZP + 0.33], accent: "teal" });

  // pipe from the regulator down into the meter inlet
  const toMeter = part("meter_pipes");
  toMeter.add(pipeRun([[RB.x1 + 0.05, REG.y, ZP], [MET.inX, REG.y, ZP], [MET.inX, MET.y1 + 0.07, ZP]], R.out, COL.riser, { rad: 0.08, lock: true }));
  // outlet: up from the meter, across, down the wall and in through the sleeve
  const OUTP = [[MET.outX, MET.y1 + 0.07, ZP], [MET.outX, OUT.top, ZP], [OUT.x, OUT.top, ZP], [OUT.x, OUT.y, ZP], [OUT.x, OUT.y, -0.95]];
  toMeter.add(pipeRun(OUTP, R.out, COL.steel, { rad: 0.08, ends: [true, false], lock: true }));
  stage.registerPart("meter_pipes", toMeter, { anchor: [(MET.outX + OUT.x) / 2, OUT.top + R.out, ZP + 0.02], accent: "orange" });

  const sleeve = part("sleeve");
  sleeve.add(mk(cylg(0.085, 0.07, [OUT.x, OUT.y, -0.81], "z", 28), COL.meterDark, { metal: 0.3, edge: 40 }));
  sleeve.add(mk(new THREE.TorusGeometry(0.07, 0.016, 10, 28).translate(OUT.x, OUT.y, -0.775), 0x9a9890, { rough: 0.9 }));   // sealant bead
  stage.registerPart("sleeve", sleeve, { anchor: [OUT.x + 0.09, OUT.y - 0.04, -0.77], accent: "teal" });

  /* ---------------------------------------------------------------- the meter */
  const mx = (MET.x0 + MET.x1) / 2, my = (MET.y0 + MET.y1) / 2, ZM = (MET.z0 + MET.z1) / 2;
  const meter = part("meter");
  {
    const t = 0.02;
    // the back half of the case (cut at its middle), the hubs on top and the bracket against the wall
    meter.add(mk(mergeGeos([
      bxg(MET.x0, MET.x1, MET.y0, MET.y1, MET.z0, MET.z0 + t),
      bxg(MET.x0, MET.x0 + t, MET.y0, MET.y1, MET.z0, ZM), bxg(MET.x1 - t, MET.x1, MET.y0, MET.y1, MET.z0, ZM),
      bxg(MET.x0, MET.x1, MET.y1 - t, MET.y1, MET.z0, ZM), bxg(MET.x0, MET.x1, MET.y0, MET.y0 + t, MET.z0, ZM),
    ]), COL.meter, { metal: 0.35, rough: 0.45, edge: 30 }));
    meter.add(mk(mergeGeos([MET.inX, MET.outX].map((x) => cylg(0.075, 0.08, [x, MET.y1 + 0.03, ZP], "y", 24))), COL.meterDark, { metal: 0.35 }));
    meter.add(mk(bxg(mx - 0.2, mx + 0.2, my - 0.05, my + 0.05, -0.85, MET.z0), COL.meterDark, { metal: 0.3 }));
  }
  stage.registerPart("meter", meter, { anchor: [(MET.x0 + MET.x1) / 2, MET.y0 + 0.02, MET.z1], accent: "orange" });

  const cover = part("meter_cover");
  const idxTex = indexTexture();
  {
    const t = 0.02;
    cover.add(mk(mergeGeos([
      bxg(MET.x0, MET.x1, MET.y0, MET.y1, MET.z1 - t, MET.z1),
      bxg(MET.x0, MET.x0 + t, MET.y0, MET.y1, ZM, MET.z1), bxg(MET.x1 - t, MET.x1, MET.y0, MET.y1, ZM, MET.z1),
      bxg(MET.x0, MET.x1, MET.y1 - t, MET.y1, ZM, MET.z1), bxg(MET.x0, MET.x1, MET.y0, MET.y0 + t, ZM, MET.z1),
    ]), COL.meter, { metal: 0.35, rough: 0.45, edge: 30 }));
    // joint flange around the middle of the case
    cover.add(mk(mergeGeos([bxg(MET.x0 - 0.015, MET.x1 + 0.015, MET.y0 - 0.015, MET.y0, ZM - 0.012, ZM + 0.012), bxg(MET.x0 - 0.015, MET.x1 + 0.015, MET.y1, MET.y1 + 0.015, ZM - 0.012, ZM + 0.012),
      bxg(MET.x0 - 0.015, MET.x0, MET.y0, MET.y1, ZM - 0.012, ZM + 0.012), bxg(MET.x1, MET.x1 + 0.015, MET.y0, MET.y1, ZM - 0.012, ZM + 0.012)]), COL.meterDark, { metal: 0.35 }));
    // index window with the dials
    const IW = { x0: mx - 0.2, x1: mx + 0.2, y0: my - 0.02, y1: my + 0.28 };
    cover.add(mk(bxg(IW.x0 - 0.03, IW.x1 + 0.03, IW.y0 - 0.03, IW.y1 + 0.03, MET.z1, MET.z1 + 0.015), COL.meterDark, { metal: 0.3, edge: 40 }));
    const faceMat = new THREE.MeshStandardMaterial({ color: 0xffffff, map: idxTex, roughness: 0.7, emissive: 0x222222 });
    faceMat.userData.lockColor = true;
    const face = new THREE.Mesh(new THREE.PlaneGeometry(IW.x1 - IW.x0, IW.y1 - IW.y0), faceMat);
    face.position.set(mx, (IW.y0 + IW.y1) / 2, MET.z1 + 0.017);
    cover.add(face);
    // the test dial hand turns with the gas flow
    const hand = new THREE.Mesh(new THREE.BoxGeometry(0.008, 0.06, 0.004).translate(0, 0.026, 0), new THREE.MeshStandardMaterial({ color: 0xc0392b, roughness: 0.5 }));
    hand.position.set(mx, IW.y0 + (IW.y1 - IW.y0) * (60 / 192), MET.z1 + 0.02);
    cover.add(hand);
    cover.userData.hand = hand;
    // a ribbed lower panel
    const ribs = [];
    for (let k = 0; k < 6; k++) ribs.push(bxg(MET.x0 + 0.08, MET.x1 - 0.08, MET.y0 + 0.06 + k * 0.035, MET.y0 + 0.075 + k * 0.035, MET.z1, MET.z1 + 0.01));
    cover.add(mk(mergeGeos(ribs), COL.meterDark, { metal: 0.3 }));
  }
  stage.registerPart("meter_cover", cover, { anchor: [MET.x1 - 0.04, MET.y0 + 0.2, MET.z1 + 0.01], accent: "orange" });

  // inside the meter: valves and crank above a partition, two measuring chambers with diaphragms below
  const inside = part("meter_inside");
  const PART_Y = my + 0.12;
  // partition between the valve space and the chambers, with a port above each chamber; a wall between the chambers
  inside.add(mk(mergeGeos([[MET.x0, 1.33], [1.41, 1.59], [1.67, MET.x1]].map(([a, b]) => bxg(a, b, PART_Y - 0.01, PART_Y + 0.01, MET.z0, ZM)).concat([bxg(mx - 0.01, mx + 0.01, MET.y0, PART_Y, MET.z0, ZM)])), COL.meterDark, { metal: 0.3, edge: 30 }));
  const diaphragms = [];
  [MET.x0 + 0.2, MET.x1 - 0.2].forEach((x, i) => {
    const g = new THREE.Group();
    g.add(mk(cylg(0.15, 0.012, [0, 0, 0], "x", 32), COL.diaphragm, { rough: 0.8, lock: true }));
    g.add(mk(new THREE.TorusGeometry(0.15, 0.018, 8, 32).rotateY(Math.PI / 2), COL.diaphragm, { rough: 0.8, lock: true }));
    g.add(mk(cylg(0.07, 0.03, [0, 0, 0], "x", 24), COL.fitting, { metal: 0.4 }));
    g.add(mk(cylg(0.008, PART_Y - (my - 0.12) + 0.08, [0, (PART_Y - my + 0.12) / 2 + 0.04, 0], "y", 8), COL.fitting, { metal: 0.5 }));   // flag rod up to the crank
    g.position.set(x, my - 0.12, ZM - 0.1);
    g.scale.set(1, 1, 0.45);
    g.userData.x = x; g.userData.phase = i * Math.PI / 2;   // a quarter cycle apart, so the crank never stalls
    inside.add(g); diaphragms.push(g);
  });
  // chamber walls behind the diaphragms
  inside.add(mk(mergeGeos([MET.x0 + 0.2, MET.x1 - 0.2].map((x) => bxg(x - 0.1, x + 0.1, MET.y0 + 0.03, PART_Y - 0.03, MET.z0 + 0.02, MET.z0 + 0.04))), 0xb7bec5, { metal: 0.3 }));
  const crank = new THREE.Group();
  crank.add(mk(cylg(0.05, 0.02, [0, 0, 0], "z", 24), COL.brass, { metal: 0.5 }));
  crank.add(mk(bxg(0, 0.07, -0.008, 0.008, 0.012, 0.022), COL.brass, { metal: 0.5 }));
  crank.position.set(mx, PART_Y + 0.08, ZM - 0.1);
  inside.add(crank);
  // two slide valves on the partition
  inside.add(mk(mergeGeos([1.37, 1.63].map((x) => bxg(x - 0.06, x + 0.06, PART_Y + 0.01, PART_Y + 0.035, MET.z0 + 0.01, ZM - 0.1))), COL.brass, { metal: 0.45 }));
  stage.registerPart("meter_inside", inside, { anchor: [MET.x0 + 0.2 + 0.02, my - 0.12, ZM - 0.08], accent: "orange" });

  /* ---------------------------------------------------------------- inside the house: the house pipe, two sizes */
  const housePipe = part("house_pipe");
  const RUN_END = WH.bx;
  const IN_PATH = [[OUT.x, OUT.y, -0.95], [OUT.x, OUT.y, RUN_Z], [OUT.x, RUN_Y, RUN_Z], [RUN_END, RUN_Y, RUN_Z]];
  const sizes = {};
  [["three4", R.run34], ["one", R.run1]].forEach(([name, r]) => {
    const g = new THREE.Group();
    g.add(pipeRun(IN_PATH, r, COL.steel, { rad: 0.1, ends: [false, false], lock: true }));
    // tees at the furnace and water heater branches, and hangers from the joists
    const geos = [FURN.bx, RUN_END].map((x) => new THREE.SphereGeometry(r * 1.35, 16, 10).translate(x, RUN_Y, RUN_Z));
    geos.push(cylg(r * 1.3, 0.08, [RUN_END + 0.03, RUN_Y, RUN_Z], "x", 6));
    JOISTS.filter((x) => x > XC).forEach((x) => {
      geos.push(bxg(x - 0.015, x + 0.015, RUN_Y + r, SILL, RUN_Z - 0.01, RUN_Z + 0.01));
      geos.push(new THREE.TorusGeometry(r + 0.008, 0.007, 6, 20).rotateY(Math.PI / 2).translate(x, RUN_Y, RUN_Z));
    });
    g.add(mk(mergeGeos(geos), COL.fitting, { metal: 0.35, edge: 50, lock: true }));
    housePipe.add(g);
    sizes[name] = g;
  });
  stage.registerPart("house_pipe", housePipe, { anchor: [3.65, RUN_Y - 0.05, RUN_Z + 0.05], accent: "orange" });

  // branches: furnace, water heater; in the newer house the range as well
  const FB = [[FURN.bx, RUN_Y, RUN_Z], [FURN.bx, RUN_Y, FURN.bz], [FURN.bx, FURN.ty, FURN.bz]];
  const WB_OLD = [[RUN_END, RUN_Y, RUN_Z], [RUN_END, RUN_Y, WH.z], [RUN_END, WH.ty, WH.z]];
  const RB_PATH = [[RUN_END, RUN_Y, RUN_Z], [RNG.sx, RUN_Y, RUN_Z], [RNG.sx, RUN_Y, RNG.sz], [RNG.sx, 1.18, RNG.sz]];
  const branches = part("branches");
  branches.add(pipeRun(FB, R.br, COL.steel, { rad: 0.07, ends: [false, false], lock: true }));
  branches.add(pipeRun(WB_OLD, R.br, COL.steel, { rad: 0.07, ends: [false, false], lock: true }));
  // tees at the bottom of each drop: side outlet into the appliance
  branches.add(pipeRun([[FURN.bx, FURN.ty, FURN.bz], [FURN.x1 + 0.01, FURN.ty, FURN.bz]], R.br, COL.steel, { fittings: false, ends: [false, true], lock: true }));
  branches.add(pipeRun([[WH.bx, WH.ty, WH.z], [WH.x + WH.r + 0.13, WH.ty, WH.z]], R.br, COL.steel, { fittings: false, ends: [false, true], lock: true }));
  branches.add(mk(mergeGeos([new THREE.SphereGeometry(R.br * 1.4, 14, 10).translate(FURN.bx, FURN.ty, FURN.bz), new THREE.SphereGeometry(R.br * 1.4, 14, 10).translate(WH.bx, WH.ty, WH.z)]), COL.fitting, { metal: 0.35, lock: true }));
  stage.registerPart("branches", branches, { anchor: [FURN.bx + R.br, -0.4, FURN.bz], accent: "orange" });

  const rangeBranch = part("range_branch");
  rangeBranch.add(pipeRun(RB_PATH, R.br, COL.steel, { rad: 0.07, ends: [false, false], lock: true }));
  rangeBranch.add(mk(cylg(0.07, 0.03, [RNG.sx, FLOOR + 0.015, RNG.sz], "y", 24), COL.fitting, { metal: 0.3 }));   // floor flange where the pipe comes up
  rangeBranch.add(valve([RNG.sx, 1.22, RNG.sz], "y", R.br, [1, 0, 0]));
  const FLEX = [[RNG.sx, 1.31, RNG.sz], [RNG.sx, 1.42, RNG.sz + 0.02], [RNG.sx + 0.12, 1.5, -2.95], [RNG.sx + 0.14, 1.32, -2.72], [RNG.x1 + 0.12, 1.16, -2.62], [RNG.x1 + 0.03, 1.16, -2.62]];
  rangeBranch.add(corrugated(FLEX, 0.026, COL.flex));
  rangeBranch.add(mk(mergeGeos([cylg(0.04, 0.05, [RNG.x1 + 0.025, 1.16, -2.62], "x", 6), cylg(0.04, 0.05, [RNG.sx, 1.3, RNG.sz], "y", 6)]), COL.brass, { metal: 0.45 }));
  stage.registerPart("range_connector", rangeBranch, { anchor: [RNG.sx + 0.16, 1.4, -2.85], accent: "orange" });

  /* ---------------------------------------------------------------- appliance shutoff valves and sediment traps */
  const shutoffs = part("shutoffs");
  shutoffs.add(valve([FURN.bx, -0.9, FURN.bz], "y", R.br, [1, 0, 0]));
  shutoffs.add(valve([WH.bx, -1.5, WH.z], "y", R.br, [1, 0, 0]));
  stage.registerPart("shutoffs", shutoffs, { anchor: [WH.bx + 0.1, -1.5, WH.z + 0.03], accent: "orange" });

  const traps = part("drip_legs");
  traps.add(pipeRun([[FURN.bx, FURN.ty, FURN.bz], [FURN.bx, FURN.ty - 0.4, FURN.bz]], R.br, COL.steel, { fittings: false, ends: [false, false], lock: true }));
  traps.add(pipeRun([[WH.bx, WH.ty, WH.z], [WH.bx, WH.ty - 0.3, WH.z]], R.br, COL.steel, { fittings: false, ends: [false, false], lock: true }));
  traps.add(capY(FURN.bx, FURN.ty - 0.42, FURN.bz, R.br));
  traps.add(capY(WH.bx, WH.ty - 0.32, WH.z, R.br));
  stage.registerPart("drip_legs", traps, { anchor: [WH.bx + 0.05, WH.ty - 0.34, WH.z + 0.03], accent: "orange" });

  /* ---------------------------------------------------------------- appliances */
  const furnace = part("furnace");
  furnace.add(mk(bxg(FURN.x0, FURN.x1, FURN.y0, FURN.y1, FURN.z0, FURN.z1), COL.furnace, { rough: 0.55, edge: 30 }));
  furnace.add(mk(mergeGeos([
    bxg(FURN.x0 + 0.06, FURN.x1 - 0.06, -2.05, FURN.y1 - 0.08, FURN.z1, FURN.z1 + 0.015),
    bxg(FURN.x0 + 0.06, FURN.x1 - 0.06, FURN.y0 + 0.08, -2.15, FURN.z1, FURN.z1 + 0.015),
  ]), 0xd2cfc7, { rough: 0.5, edge: 30 }));
  furnace.add(mk(mergeGeos(Array.from({ length: 5 }, (_, k) => bxg(FURN.x0 + 0.25, FURN.x1 - 0.25, -1.4 - k * 0.07, -1.38 - k * 0.07, FURN.z1 + 0.015, FURN.z1 + 0.02))), 0x8a8780, {}));
  furnace.add(mk(cylg(0.05, 0.03, [FURN.x1 + 0.012, FURN.ty, FURN.bz], "x", 20), 0x6a6d72, {}));   // grommet where the gas pipe enters
  // supply plenum and the trunk duct under the joists, running back behind the cut wall
  S(mk(bxg(FURN.x0 + 0.05, FURN.x1 - 0.05, FURN.y1, 0.0, -3.25, -2.55), 0xc9ccce, { metal: 0.35, rough: 0.45, edge: 30, lock: true }));
  S(mk(bxg(1.2, FURN.x1 - 0.05, 0.0, SILL, -3.4, -2.45), 0xc9ccce, { metal: 0.35, rough: 0.45, edge: 30, lock: true }));
  // the furnace flue: up from the top, across and back into a chimney collar in the back wall
  const FLUE = { r: 0.06, hex: 0xb4b9be };
  const furnFlue = [[3.35, FURN.y1, -2.15], [3.35, -0.3, -2.15], [2.88, -0.3, -2.15], [2.88, -0.3, BACK.in + 0.005]];
  furnace.add(pipeRun(furnFlue, FLUE.r, FLUE.hex, { rad: 0.1, metal: 0.45, rough: 0.4 }));
  furnace.add(mk(cylg(FLUE.r * 1.8, 0.03, [2.88, -0.3, BACK.in + 0.015], "z", 24), 0x9aa0a6, { metal: 0.4 }));
  stage.registerPart("furnace", furnace, { anchor: [FURN.x0 + 0.08, -1.25, FURN.z1 + 0.02], accent: "orange" });

  const heater = part("water_heater");
  heater.add(mk(cylg(WH.r, WH.y1 - WH.y0 - 0.1, [WH.x, (WH.y0 + WH.y1) / 2 + 0.05, WH.z], "y", 40), COL.heater, { rough: 0.5, edge: 40 }));
  heater.add(mk(cylg(WH.r - 0.02, 0.1, [WH.x, WH.y0 + 0.05, WH.z], "y", 40), 0xb9c2c9, { rough: 0.5 }));
  heater.add(mk(new THREE.SphereGeometry(WH.r, 40, 10, 0, Math.PI * 2, 0, 0.35).translate(WH.x, WH.y1 - WH.r * Math.cos(0.35), WH.z), COL.heater, { rough: 0.5 }));
  heater.add(mk(bxg(WH.x + WH.r - 0.03, WH.x + WH.r + 0.12, WH.ty - 0.13, WH.ty + 0.13, WH.z - 0.12, WH.z + 0.12), 0x2f3338, { rough: 0.5, edge: 40 }));   // gas control valve
  heater.add(mk(cylg(0.045, 0.03, [WH.x + WH.r + 0.05, WH.ty + 0.04, WH.z + 0.13], "z", 20), COL.handle, {}));
  heater.add(mk(bxg(WH.x - 0.18, WH.x + 0.18, WH.y0 + 0.15, WH.y0 + 0.38, WH.z + WH.r - 0.02, WH.z + WH.r + 0.005), 0xa9b2b9, { edge: 40 }));   // burner access cover
  // draft hood on the top, and the flue up, then back into a chimney collar in the back wall
  heater.add(mk(mergeGeos([cylg(0.14, 0.05, [WH.x, WH.y1 + 0.04, WH.z], "y", 28), cylg(0.12, 0.08, [WH.x, WH.y1 + 0.12, WH.z], "y", 28, 0.075)]), FLUE.hex, { metal: 0.45, rough: 0.4, edge: 40 }));
  for (const dx of [-0.1, 0.1]) heater.add(mk(bxg(WH.x + dx - 0.01, WH.x + dx + 0.01, WH.y1 - 0.03, WH.y1 + 0.02, WH.z - 0.01, WH.z + 0.01), FLUE.hex, { metal: 0.45 }));
  heater.add(pipeRun([[WH.x, WH.y1 + 0.16, WH.z], [WH.x, 0.12, WH.z], [WH.x, 0.12, BACK.in + 0.005]], FLUE.r, FLUE.hex, { rad: 0.1, metal: 0.45, rough: 0.4 }));
  heater.add(mk(cylg(FLUE.r * 1.8, 0.03, [WH.x, 0.12, BACK.in + 0.015], "z", 24), 0x9aa0a6, { metal: 0.4 }));
  stage.registerPart("water_heater", heater, { anchor: [WH.x - 0.12, -1.1, WH.z + WH.r * 0.97], accent: "orange" });

  const range = part("range");
  range.add(mk(bxg(RNG.x0, RNG.x1, RNG.y0, RNG.y1, RNG.z0, RNG.z1), COL.range, { rough: 0.4, edge: 30 }));
  range.add(mk(bxg(RNG.x0, RNG.x1, RNG.y1, RNG.y1 + 0.24, RNG.z0, RNG.z0 + 0.1), COL.range, { rough: 0.4, edge: 30 }));             // backguard
  range.add(mk(bxg(RNG.x0 + 0.05, RNG.x1 - 0.05, RNG.y1, RNG.y1 + 0.012, RNG.z0 + 0.12, RNG.z1 - 0.05), COL.cooktop, { rough: 0.4, keep: true }));   // cooktop
  range.add(mk(bxg(RNG.x0 + 0.15, RNG.x1 - 0.15, 1.2, 2.2, RNG.z1, RNG.z1 + 0.02), 0xdedfdb, { rough: 0.4, edge: 30 }));             // oven door
  range.add(mk(bxg(RNG.x0 + 0.35, RNG.x1 - 0.35, 1.55, 2.0, RNG.z1 + 0.02, RNG.z1 + 0.025), COL.glass, { rough: 0.2, keep: true }));    // window
  range.add(mk(cylg(0.025, RNG.x1 - RNG.x0 - 0.5, [(RNG.x0 + RNG.x1) / 2, 2.32, RNG.z1 + 0.08], "x", 12), 0xa9adb2, { metal: 0.6 }));   // handle
  range.add(mk(mergeGeos(Array.from({ length: 5 }, (_, k) => cylg(0.045, 0.05, [RNG.x0 + 0.25 + k * 0.25, 2.55, RNG.z1 + 0.02], "z", 16))), 0x5c6066, {}));   // knobs
  const grates = mk(mergeGeos([
    ...[[0.4, 0.45], [1.1, 0.45], [0.4, 0.95], [1.1, 0.95]].flatMap(([dx, dz]) => [cylg(0.09, 0.04, [RNG.x0 + dx, RNG.y1 + 0.03, RNG.z1 - dz], "y", 20), new THREE.TorusGeometry(0.17, 0.014, 6, 24).rotateX(Math.PI / 2).translate(RNG.x0 + dx, RNG.y1 + 0.06, RNG.z1 - dz)]),
  ]), 0x2d3035, { keep: true, metal: 0.3 });
  range.add(grates);
  const rings = mk(mergeGeos([[0.4, 0.45], [1.1, 0.45], [0.4, 0.95], [1.1, 0.95]].map(([dx, dz]) => new THREE.RingGeometry(0.12, 0.14, 28).rotateX(-Math.PI / 2).translate(RNG.x0 + dx, RNG.y1 + 0.014, RNG.z1 - dz))), 0x8c9096, { shadow: false });
  range.add(rings);   // electric cooktop: the marked cooking zones on the glass
  stage.registerPart("range", range, { anchor: [RNG.x0 + 0.1, 2.1, RNG.z1 + 0.02], accent: "orange" });

  /* ---------------------------------------------------------------- the what goes wrong step: snow, ice and locate flags */
  const snow = part("snow");
  {
    const snowMat = { lock: true, rough: 0.95 };
    snow.add(mk(new THREE.SphereGeometry(1, 24, 10, 0, Math.PI * 2, 0, Math.PI / 2).scale(1.35, 0.45, 0.14).translate(1.3, 0.02, -0.72), COL.snow, snowMat));
    snow.add(mk(new THREE.SphereGeometry(1, 20, 8, 0, Math.PI * 2, 0, Math.PI / 2).scale(0.44, 0.09, 0.22).translate(mx, MET.y1 + 0.005, ZM), COL.snow, snowMat));
    snow.add(mk(new THREE.SphereGeometry(1, 20, 8, 0, Math.PI * 2, 0, Math.PI / 2).scale(0.23, 0.07, 0.23).translate(REG.x, CASE.y1 + 0.005, ZP), COL.snow, snowMat));
    // ice closing the vent opening, with two icicles
    // ice over the vent opening, with icicles (drawn large so it can be seen)
    snow.add(mk(mergeGeos([new THREE.SphereGeometry(0.085, 16, 10).scale(1, 0.75, 1).translate(REG.x, REG.y - 0.125, ZP + 0.33),
      new THREE.ConeGeometry(0.028, 0.2, 10).rotateX(Math.PI).translate(REG.x - 0.035, REG.y - 0.24, ZP + 0.35),
      new THREE.ConeGeometry(0.022, 0.15, 10).rotateX(Math.PI).translate(REG.x + 0.04, REG.y - 0.215, ZP + 0.31),
      new THREE.ConeGeometry(0.018, 0.11, 10).rotateX(Math.PI).translate(REG.x + 0.005, REG.y - 0.2, ZP + 0.39)]), COL.ice, { lock: true, rough: 0.2 }));
  }
  stage.registerPart("snow", snow, { anchor: [0.95, 0.3, -0.64], accent: "cobalt" });

  const flags = part("locate_flags");
  {
    const stems = [], cloth = [];
    [-3.8, -2.9, -2.0].forEach((x) => {
      stems.push(cylg(0.008, 0.5, [x, 0.25, ZP - 0.06], "y", 6));
      cloth.push(bxg(x, x + 0.2, 0.38, 0.5, ZP - 0.065, ZP - 0.055));
    });
    flags.add(mk(mergeGeos(stems), 0x7b8087, { metal: 0.4 }));
    flags.add(mk(mergeGeos(cloth), COL.flag, { lock: true, side: THREE.DoubleSide }));
  }
  stage.registerPart("locate_flags", flags, { anchor: [-2.9, 0.44, ZP - 0.05], accent: "gold" });

  /* ---------------------------------------------------------------- gas flow ribbons */
  const ribbon = (curves, n = 12, r = 0.027) => flowRibbon({ curves, radius: r, color: GAS_DARK, speed: 0.45, particleCount: n, opacity: 0.9 });
  const OFF = 0.085;
  const gasOut = part("gas_out");
  // broken at the service valve: the gas goes through the valve, the ribbon goes round it
  const gasStreet = part("gas_street");
  const rSvc = ribbon([beside([...SVC.slice(0, 3), [RX, -0.03, ZP]], { off: OFF, rad: 0.3 })], 26);
  gasStreet.add(rSvc.group);
  stage.registerPart("gas_street", gasStreet, { anchor: [-3.2, SL_Y + 0.08, ZP + 0.09], accent: "gold" });
  const rRiser = ribbon([[[RX + 0.02, 0.03, ZP + 0.083], [RX + 0.02, VALVE_Y - 0.17, ZP + 0.083]], beside([[RX, VALVE_Y + 0.17, ZP], [RX, RISER_TOP, ZP], [RB.x0 - 0.05, REG.y, ZP]], { off: OFF, rad: 0.12 })], 6);
  const rReg = ribbon([beside([[RB.x1 + 0.05, REG.y, ZP], [MET.inX, REG.y, ZP], [MET.inX, MET.y1 + 0.08, ZP]], { off: OFF, rad: 0.08 })], 6);
  const rOut = ribbon([beside(OUTP.slice(0, 4).concat([[OUT.x, OUT.y, -0.74]]), { off: OFF, rad: 0.08 })], 10);
  gasOut.add(rRiser.group, rReg.group, rOut.group);
  stage.registerPart("gas_out", gasOut, { anchor: [OUT.x + 0.08, 1.1, ZP + 0.05], accent: "gold" });

  const gasIn = part("gas_in");
  const inRun = [[OUT.x, RUN_Y, RUN_Z], [RUN_END, RUN_Y, RUN_Z]];
  const rRun = ribbon([beside(inRun, { off: 0.1 })], 12);
  const BOFF = 0.095;
  const rFurn = ribbon([beside([...FB.slice(0, 2), [FURN.bx, -0.9 + 0.17, FURN.bz]], { off: BOFF, rad: 0.07 }), beside([[FURN.bx, -0.9 - 0.17, FURN.bz], [FURN.bx, FURN.ty, FURN.bz], [FURN.x1 + 0.05, FURN.ty, FURN.bz]], { off: BOFF, rad: 0.07 })], 8);
  const rWH = ribbon([beside([...WB_OLD.slice(0, 2), [WH.bx, -1.5 + 0.17, WH.z]], { off: BOFF, rad: 0.07 }), beside([[WH.bx, -1.5 - 0.17, WH.z], [WH.bx, WH.ty, WH.z], [WH.x + WH.r + 0.16, WH.ty, WH.z]], { off: BOFF, rad: 0.07 })], 8);
  const rRange = ribbon([beside([...RB_PATH.slice(0, 3), [RNG.sx, SILL + 0.3, RNG.sz]], { off: BOFF, rad: 0.07 }), beside(FLEX.slice(1), { off: 0.06, rad: 0.08 })], 12);
  gasIn.add(rRun.group, rFurn.group, rWH.group, rRange.group);
  stage.registerPart("gas_in", gasIn, { anchor: [3.0, RUN_Y + 0.08, RUN_Z + 0.08], accent: "gold" });

  // through the opened regulator and meter (layers step only)
  const gasInside = part("gas_inside");
  const RZ = ZP - 0.035;
  const rRegIn = ribbon([[[RB.x0 - 0.02, REG.y, RZ], [REG.x - 0.07, REG.y - 0.01, RZ], [REG.x - 0.03, RB.y0 + 0.042, RZ], [REG.x + 0.03, RB.y0 + 0.042, RZ], [REG.x + 0.09, REG.y - 0.01, RZ], [RB.x1 + 0.02, REG.y, RZ]]], 6, 0.015);
  const MZ = ZM - 0.04;
  const rMetIn = ribbon([
    [[MET.inX, MET.y1 + 0.04, MZ], [MET.inX, PART_Y + 0.08, MZ], [1.37, PART_Y + 0.03, MZ], [1.37, PART_Y - 0.08, MZ], [1.42, my - 0.12, MZ]],
    [[1.58, my - 0.12, MZ], [1.63, PART_Y - 0.08, MZ], [1.63, PART_Y + 0.03, MZ], [MET.outX, PART_Y + 0.08, MZ], [MET.outX, MET.y1 + 0.04, MZ]],
  ], 10, 0.015);
  gasInside.add(rRegIn.group, rMetIn.group);
  stage.registerPart("gas_inside", gasInside, { anchor: [mx, MET.y0 + 0.1, ZM - 0.05], accent: "gold" });

  /* ---------------------------------------------------------------- per-frame updates */
  const ALL_RIBBONS = [rSvc, rRiser, rReg, rOut, rRun, rFurn, rWH, rRange, rRegIn, rMetIn];
  let theme = ctx.theme === "dark" ? "dark" : "light";
  let shown = null, dialA = 0, cyc = 0;
  const num = (v, f) => (Number.isFinite(Number(v)) ? Number(v) : f);
  const handle = sceneHandle(stage, (d, sim) => {
    const v = sim.variant === "one" ? "one" : "three4";
    if (shown !== v) {
      shown = v;
      sizes.three4.visible = v === "three4";
      sizes.one.visible = v === "one";
      rangeBranch.children.forEach((c) => { c.visible = v === "one"; });
      rRange.group.visible = v === "one";
      grates.visible = v === "one";
      rings.visible = v !== "one";
    }
    const flow = Math.max(0, Math.min(1, num(sim.flowNorm, 0.475)));
    const starve = Math.max(0, Math.min(1, num(sim.starveNorm, 0)));
    const lpm = num(sim.meterLpm, 61);
    const hex = theme === "dark" ? GAS_DARK : GAS_LIGHT;
    const base = { speedScale: 0.35 + 1.6 * flow, opacityScale: 1, colorHex: hex };
    ALL_RIBBONS.forEach((r) => r.update(d, base));
    // the farthest appliance gets weaker flow when its pressure is too low
    const far = v === "one" ? rRange : rWH;
    far.update(0, { speedScale: 0.35 + 1.6 * flow, opacityScale: 1 - 0.75 * starve, colorHex: hex });
    main.userData.core.material.color.setHex(hex);
    // meter: the test dial turns with the litres a minute; the diaphragms fill and empty in turn
    dialA -= d * lpm * 0.05;
    cover.userData.hand.rotation.z = dialA;
    cyc += d * lpm * 0.04;
    diaphragms.forEach((g) => { g.position.x = g.userData.x + Math.sin(cyc + g.userData.phase) * 0.035; });
    crank.rotation.z = -cyc;
    // regulator: the diaphragm and the valve sit a little lower when more gas flows (a small shift, for life only)
    regMove.position.y = -0.012 * flow;
  });
  const setTheme = handle.setTheme;
  handle.setTheme = (t) => { theme = t === "dark" ? "dark" : "light"; setTheme(t); };
  return handle;
}

globalThis.STUDIO_SCENE = { mount };
