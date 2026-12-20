import * as THREE from "three";
import { addArchitecturalEdges, baseMount, createStudioStage, flowRibbon, projectObjectAnchor } from "lesson-engine";
import { FLOW, sceneHandle } from "../_shared/scene-kit.mjs";

/**
 * A bathroom on the top floor of a house and the attic above it, drawn cut open like an architect's section. The
 * cut plane is Z 0 and faces the camera. It runs through the middle of the fan housing, the duct and the wall hood,
 * so all three show cut in half, and every layer the plane passes through (floor, walls, ceiling, insulation, duct
 * insulation, roof) shows as a shaded cut face there. The slice runs 1.42 m back into the house, to the back wall of
 * the bathroom (Z -1.42). The left edge of the drawing is the hall wall (X 0.385); the right side is the gable end
 * wall of the house, with the hood outside it.
 *
 * VERIFIED_ARCHITECTURE (one common Canadian layout; houses and fans differ, see the Evidence limits):
 *   - Bathroom: 2.5 m wide (X 0.5 to 2.987) with a 2.4 m ceiling. Floor tile on a subfloor over floor joists. On the
 *     back wall, from left to right: the door (with a 20 mm gap under it), the fan switch with its timer dial, the
 *     vanity with its mirror, and the shower, which has a tray, tiled walls and a glass screen 2 m high, open above.
 *   - Ceiling: drywall under the bottom chords of the roof trusses, with a plastic air barrier sheet on top of it
 *     (drawn blue-grey). About 300 mm of loose-fill insulation lies on top.
 *   - Roof trusses every 600 mm (X 0.6, 1.2, 1.8, 2.4), each with a bottom chord, a sloping 2x6 top chord and one
 *     upright web behind the cut. The ridge is in front of the cut plane, so the roof slopes down toward the back:
 *     the underside of the roof sheathing is at Y = 1.05 + Z/3. The gable end truss stands on the gable wall.
 *   - Fan: a steel housing 250 mm wide, screwed to the side of the truss at X 1.8, just outside the shower. Its
 *     bottom is flush with the ceiling, and a bead of sealant joins it to the air barrier. Inside, a plastic scroll
 *     wraps a blower wheel (axis front to back) with the motor in its middle. Air comes up through the grille,
 *     enters the eye of the wheel, is flung out round the scroll and leaves through the round duct collar on the
 *     right side. A hinged backdraft damper flap sits in the collar. A cable from the switch comes up through a
 *     grommet in the top plate of the back wall and lies on the ceiling to a connector on the back of the housing.
 *   - Duct: an insulated flexible duct, 100 mm inside, with a foil liner, a fibreglass layer and an outer jacket.
 *     It is clamped over the collar, turns up through the insulation at one elbow, turns again over the
 *     insulation at a second elbow, hangs from a strap on the truss at X 2.4 and slopes down about 7 % toward the gable wall. There it
 *     is clamped over the metal tail of the wall hood, which passes through the sheathing and siding. The hood has
 *     a gravity flap and is open at the bottom.
 *   - Flows: moist air from the shower (orange) rises over the glass, crosses under the ceiling into the grille, goes
 *     through the wheel, along the duct and out of the hood. Make-up air from the hall (violet-blue) comes in under
 *     the door. In the what-goes-wrong step the duct has come off the collar and lies on the insulation, and the
 *     fan blows moist air into the attic (orange), where frost forms on the underside of the roof and on nail tips;
 *     mould shows on the bathroom wall.
 *
 * Coordinates: 1 unit is 1 m. Y is up; the top of the ceiling drywall is Y 0 and the floor Y -2.4. X runs from the
 * hall wall (left) to the gable wall (right): the inside face of the gable drywall is X 2.987, the outside of the
 * siding X 3.172. The duct is drawn far shorter than a real run, which is often several metres.
 */

const XL = 0.385, ZB = -1.42, YF = -2.4;
const yU = (z) => 1.05 + z / 3;                // underside of the roof sheathing
const yTC = (z) => yU(z) - 0.1476;              // underside of a 2x6 top chord (140 mm square to the slope)
const TRUSS_X = [0.6, 1.2, 1.8, 2.4], TT = 0.038;
const GT = { x0: 3.102, x1: 3.14 };             // gable end truss
const T = 0.30;                                 // insulation depth
const H = { x0: 1.83, x1: 2.08, y0: -0.0127, y1: 0.19, z0: -0.125 }; // fan housing
const C = { x: 1.94, y: 0.085 };                // wheel centre
const COL = { x0: 2.08, x1: 2.15, y: 0.12, r: 0.05 }; // duct collar
const RJ = 0.08, RL = 0.052;                    // duct jacket and liner radii
const SLOPE = 0.0673;
const yDuct = (x) => 0.45977 - SLOPE * (x - 2.3767);
const TAIL = { x0: 2.84, x1: 3.205 };
const ZF = 0.02;                                // flows drawn in front of the cut plane

const COLOUR = {
  wood: 0xdcc296, osb: 0xd4b27e, gypsum: 0xeeece6, fill: 0xf0d79c, batt: 0xf2d89c, paint: 0xdfe6dc, siding: 0xc9d0c8,
  shingle: 0x76706a, tile: 0xcfd6dc, floor: 0xc8c3ba, barrier: 0x6f86a0, steel: 0xb8bfc6, scroll: 0x59626e,
  wheel: 0xeef0f2, motor: 0x7d848c, jacket: 0x9aa3ad, liner: 0xd8dde2, plastic: 0xf3f2ee, seal: 0xd9672e,
  cable: 0xf4f2ec, door: 0xf1eee6, glass: 0xbfe0f0, chrome: 0xc9ced4, vanity: 0x8a9aa8, mirror: 0xa9c4d6,
  frost: 0xffffff, mould: 0x3a4632,
};
// The shared stale-air tan is too pale on the light tile of the shower in the dark theme, so this lesson uses a
// deeper tan there (still the stale-air hue).
const MOIST_DARK = 0xcf8f52, MOIST_LIGHT = 0x9a6436;
const MAKEUP_DARK = FLOW.returnAir, MAKEUP_LIGHT = 0x4a55c8;

// Camera presets: azimuth (degrees, positive looks from the right) and elevation.
function view(az, el, target, zoom) {
  const a = (az * Math.PI) / 180, e = (el * Math.PI) / 180, R = 14;
  return { position: [target[0] + R * Math.sin(a) * Math.cos(e), target[1] + R * Math.sin(e), target[2] + R * Math.cos(a) * Math.cos(e)], target, zoom };
}
const CAMERA_PRESETS = {
  hero: view(14, 8, [1.9, -1.24, -0.7], 0.5),
  steam: view(12, 7, [1.8, -1.38, -0.7], 0.56),
  fan: view(18, 10, [2.02, 0.16, -0.2], 1.1),
  duct: view(14, 9, [2.2, 0.06, -0.5], 0.95),
  outlet: view(14, 8, [1.9, -1.16, -0.7], 0.45),
  length: view(18, 9, [2.2, 0.06, -0.5], 0.95),
  problems: view(12, 9, [2.2, 0.06, -0.6], 0.95),
  tryit: view(14, 9, [2.2, 0.06, -0.5], 0.95),
};

/* ------------------------------------------------------------------ materials and section shading */

function natural(hex, o = {}) {
  const m = new THREE.MeshStandardMaterial({ color: hex, roughness: 0.9, metalness: 0, ...o });
  m.userData.lockColor = true;
  return m;
}
function equip(hex, o = {}) {
  return new THREE.MeshStandardMaterial({ color: hex, roughness: 0.6, metalness: 0.1, ...o });
}
function seeThrough(m, opacity) {
  Object.assign(m, { transparent: true, opacity, depthWrite: false });
  m.userData.baseOpacity = opacity; m.userData.baseTransparent = true;
  return m;
}

const SECTION = {
  wood: { base: "#dcc296", ink: "#a98657", scale: 0.12 },
  osb: { base: "#d4b27e", ink: "#9c7a48", scale: 0.08 },
  gypsum: { base: "#eeece6", ink: "#b2ada3", scale: 0.06 },
  fill: { base: "#f0d79c", ink: "#c09a4a", scale: 0.14 },
  batt: { base: "#f2d89c", ink: "#c09a4a", scale: 0.1 },
  siding: { base: "#c9d0c8", ink: "#8d968c", scale: 0.06 },
  shingle: { base: "#76706a", ink: "#4c4844", scale: 0.05 },
  tile: { base: "#cfd6dc", ink: "#8d98a2", scale: 0.05 },
  metal: { base: "#9aa3ad", ink: "#5f6873", scale: 0.03 },
  copper: { base: "#c9834a", ink: "#8a4f22", scale: 0.02 },
};
const hatchCache = {};
function hatchTexture(kind) {
  if (kind in hatchCache) return hatchCache[kind];
  if (typeof document === "undefined") return (hatchCache[kind] = null);
  const S = SECTION[kind], N = 128;
  const c = document.createElement("canvas"); c.width = c.height = N;
  const g = c.getContext("2d");
  let seed = 7;
  const rnd = () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; };
  g.fillStyle = S.base; g.fillRect(0, 0, N, N);
  g.strokeStyle = S.ink; g.fillStyle = S.ink; g.lineWidth = 1.6;
  if (kind === "wood") {
    g.lineWidth = 1.3;
    for (let k = 0; k < 7; k++) { g.beginPath(); g.arc(N * 0.15, N * 1.1, 22 + k * 19, 0, Math.PI * 2); g.stroke(); }
  } else if (kind === "osb") {
    for (let i = 0; i < 26; i++) { const x = rnd() * N, y = rnd() * N, a = rnd() * 3; g.beginPath(); g.moveTo(x, y); g.lineTo(x + 16 * Math.cos(a), y + 6 * Math.sin(a)); g.stroke(); }
  } else if (kind === "gypsum") {
    for (let i = 0; i < 60; i++) { g.beginPath(); g.arc(rnd() * N, rnd() * N, 0.9 + rnd(), 0, Math.PI * 2); g.fill(); }
  } else if (kind === "fill") {
    g.lineWidth = 1.5;
    for (let i = 0; i < 30; i++) { g.beginPath(); g.arc(rnd() * N, rnd() * N, 3 + rnd() * 4, rnd() * 3, rnd() * 3 + 3.5); g.stroke(); }
  } else if (kind === "batt") {
    g.lineWidth = 2; g.beginPath();
    for (let k = 0; k <= 64; k++) { const t = k / 64, a = t * Math.PI * 8; g.lineTo(N / 2 + Math.cos(a) * N * 0.36, t * N + Math.sin(a) * 6); }
    g.stroke();
  } else if (kind === "shingle") {
    g.fillStyle = "#9a948d";
    for (let i = 0; i < 70; i++) { g.beginPath(); g.arc(rnd() * N, rnd() * N, 1.2, 0, Math.PI * 2); g.fill(); }
  } else if (kind === "tile") {
    g.lineWidth = 3; g.strokeRect(0, 0, N, N);
  } else {
    for (let x = -N; x < N * 2; x += 24) { g.beginPath(); g.moveTo(x, N); g.lineTo(x + N * 0.7, 0); g.stroke(); }
  }
  const t = new THREE.CanvasTexture(c);
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.colorSpace = THREE.SRGBColorSpace;
  t.repeat.set(1 / S.scale, 1 / S.scale);
  return (hatchCache[kind] = t);
}
const sectionMats = {};
function sectionMat(kind, offset = false) {
  const key = kind + (offset ? "-o" : "");
  if (sectionMats[key]) return sectionMats[key];
  const t = hatchTexture(kind);
  const m = new THREE.MeshStandardMaterial({ color: t ? 0xffffff : new THREE.Color(SECTION[kind].base).getHex(), map: t, roughness: 0.95, metalness: 0 });
  if (offset) Object.assign(m, { polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2 });
  m.userData.lockColor = true;
  return (sectionMats[key] = m);
}

const shapeOf = (pts) => new THREE.Shape(pts.map(([x, y]) => new THREE.Vector2(x, y)));
// An extruded section: the polygon [x, y] (or several) runs from Z z0 to Z z1. The ends get the cap material
// (the section shading at the cut), the long faces the side material.
function prismGeo(pts, z0, z1) {
  const shapes = Array.isArray(pts[0][0]) ? pts.map(shapeOf) : shapeOf(pts);
  const g = new THREE.ExtrudeGeometry(shapes, { depth: z1 - z0, bevelEnabled: false, steps: 1, curveSegments: 6 });
  g.translate(0, 0, z0);
  return g;
}
function prism(pts, z0, z1, capMat, sideMat, edge = 30) {
  const m = new THREE.Mesh(prismGeo(pts, z0, z1), [capMat, sideMat]);
  m.castShadow = true; m.receiveShadow = true;
  if (edge) addArchitecturalEdges(m, edge);
  return m;
}
// The same, for a polygon [z, y] run from X x0 to X x1 (sloping roof parts, gable studs).
function prismX(pts, x0, x1, capMat, sideMat, edge = 30) {
  const g = new THREE.ExtrudeGeometry(shapeOf(pts), { depth: x1 - x0, bevelEnabled: false, steps: 1 });
  g.rotateY(-Math.PI / 2);
  g.translate(x1, 0, 0);
  const m = new THREE.Mesh(g, [capMat, sideMat]);
  m.castShadow = true; m.receiveShadow = true;
  if (edge) addArchitecturalEdges(m, edge);
  return m;
}
// Room surfaces do not take the key light's shadow: the ceiling would throw a hard-edged shadow down the back wall
// and the door, and the lit patch under it reads as a band of haze lying on the floor.
function unshadowed(obj) {
  obj.traverse((o) => { if (o.isMesh) o.receiveShadow = false; });
  return obj;
}
const rect = (x0, x1, y0, y1) => [[x0, y0], [x1, y0], [x1, y1], [x0, y1]];
// a section face in the cut plane (Z 0), for faces the prisms above do not cap
function frontFace(x0, x1, y0, y1, kind) {
  const g = new THREE.PlaneGeometry(x1 - x0, y1 - y0);
  const uv = g.attributes.uv;
  for (let i = 0; i < uv.count; i++) uv.setXY(i, uv.getX(i) * (x1 - x0) + x0, uv.getY(i) * (y1 - y0) + y0);
  const m = new THREE.Mesh(g, sectionMat(kind, true));
  m.position.set((x0 + x1) / 2, (y0 + y1) / 2, 0.0015);
  return m;
}
const basic = (hex, o = {}) => new THREE.MeshBasicMaterial({ color: hex, side: THREE.DoubleSide, ...o });

// frost: white with fine pale blue crystals
let frostTex = null;
function frostTexture() {
  if (frostTex || typeof document === "undefined") return frostTex;
  const c = document.createElement("canvas"); c.width = c.height = 128;
  const g = c.getContext("2d");
  g.fillStyle = "#f4f9ff"; g.fillRect(0, 0, 128, 128);
  g.strokeStyle = "#9fc3e4"; g.lineWidth = 1.2;
  let seed = 3;
  const rnd = () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; };
  for (let i = 0; i < 40; i++) {
    const x = rnd() * 128, y = rnd() * 128, r = 3 + rnd() * 4;
    for (let k = 0; k < 3; k++) { const a = (k * Math.PI) / 3 + rnd() * 0.3; g.beginPath(); g.moveTo(x - r * Math.cos(a), y - r * Math.sin(a)); g.lineTo(x + r * Math.cos(a), y + r * Math.sin(a)); g.stroke(); }
  }
  frostTex = new THREE.CanvasTexture(c);
  frostTex.wrapS = frostTex.wrapT = THREE.RepeatWrapping; frostTex.colorSpace = THREE.SRGBColorSpace;
  frostTex.repeat.set(4, 4);
  return frostTex;
}

/* ------------------------------------------------------------------ the half duct */

// a polyline path in the XY plane, sampled densely: lines and arcs
function pathBuilder() {
  const pts = [];
  const push = (x, y) => { const l = pts[pts.length - 1]; if (!l || Math.hypot(l.x - x, l.y - y) > 1e-6) pts.push(new THREE.Vector2(x, y)); };
  return {
    pts,
    line(a, b, n = 6) { for (let i = 0; i <= n; i++) push(a[0] + ((b[0] - a[0]) * i) / n, a[1] + ((b[1] - a[1]) * i) / n); return this; },
    arc(c, r, a0, a1, n = 14) { for (let i = 0; i <= n; i++) { const a = ((a0 + ((a1 - a0) * i) / n) * Math.PI) / 180; push(c[0] + r * Math.cos(a), c[1] + r * Math.sin(a)); } return this; },
  };
}
function frames(pts) {
  return pts.map((p, i) => {
    const a = pts[Math.max(0, i - 1)], b = pts[Math.min(pts.length - 1, i + 1)];
    const t = b.clone().sub(a).normalize();
    return { p, t, n: new THREE.Vector2(-t.y, t.x) };
  });
}
// the back half (Z <= 0) of a tube of radius r along the path
function halfTubeGeo(pts, r, seg = 16) {
  const F = frames(pts), pos = [], nor = [], uv = [], idx = [];
  let s = 0;
  F.forEach((f, i) => {
    if (i > 0) s += f.p.distanceTo(F[i - 1].p);
    for (let j = 0; j <= seg; j++) {
      const phi = (j / seg) * Math.PI, cx = Math.cos(phi), sz = -Math.sin(phi);
      pos.push(f.p.x + r * cx * f.n.x, f.p.y + r * cx * f.n.y, r * sz);
      nor.push(cx * f.n.x, cx * f.n.y, sz);
      uv.push(s, j / seg);
      if (i > 0 && j < seg) { const a = (i - 1) * (seg + 1) + j, b = i * (seg + 1) + j; idx.push(a, b, b + 1, a, b + 1, a + 1); }
    }
  });
  const g = new THREE.BufferGeometry();
  g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute("normal", new THREE.Float32BufferAttribute(nor, 3));
  g.setAttribute("uv", new THREE.Float32BufferAttribute(uv, 2));
  g.setIndex(idx);
  return g;
}
// the cut faces of the tube wall between radii r1 and r2, on both sides, lying in the cut plane
function tubeCutGeo(pts, r1, r2) {
  const F = frames(pts), pos = [], uv = [], idx = [];
  let k = 0;
  for (const side of [1, -1]) {
    F.forEach((f, i) => {
      for (const r of [r1, r2]) {
        const x = f.p.x + side * r * f.n.x, y = f.p.y + side * r * f.n.y;
        pos.push(x, y, 0.001); uv.push(x, y);
      }
      if (i > 0) { const a = k + (i - 1) * 2, b = k + i * 2; if (side > 0) idx.push(a, b, b + 1, a, b + 1, a + 1); else idx.push(a, b + 1, b, a, a + 1, b + 1); }
    });
    k += F.length * 2;
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute("uv", new THREE.Float32BufferAttribute(uv, 2));
  g.setIndex(idx);
  g.computeVertexNormals();
  return g;
}
// a half ring across the tube at one end, from r1 to r2
function tubeEndGeo(pts, atEnd, r1, r2, seg = 16) {
  const F = frames(pts), f = atEnd ? F[F.length - 1] : F[0];
  const pos = [], idx = [];
  for (let j = 0; j <= seg; j++) {
    const phi = (j / seg) * Math.PI, cx = Math.cos(phi), sz = -Math.sin(phi);
    for (const r of [r1, r2]) pos.push(f.p.x + r * cx * f.n.x, f.p.y + r * cx * f.n.y, r * sz);
    if (j < seg) { const a = j * 2; idx.push(a, a + 2, a + 3, a, a + 3, a + 1); }
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3));
  g.setIndex(idx);
  g.computeVertexNormals();
  return g;
}
const stripeCache = {};
function stripeTexture(hex, ink) {
  const key = hex + ink;
  if (key in stripeCache) return stripeCache[key];
  if (typeof document === "undefined") return (stripeCache[key] = null);
  const c = document.createElement("canvas"); c.width = 64; c.height = 8;
  const g = c.getContext("2d");
  g.fillStyle = hex; g.fillRect(0, 0, 64, 8);
  g.fillStyle = ink; g.fillRect(0, 0, 6, 8);
  const t = new THREE.CanvasTexture(c);
  t.wrapS = t.wrapT = THREE.RepeatWrapping; t.colorSpace = THREE.SRGBColorSpace;
  t.repeat.set(1 / 0.064, 1);
  return (stripeCache[key] = t);
}
// an insulated flexible duct along the path: foil liner, fibreglass, jacket, cut in half
function flexDuct(pts, group) {
  const lt = stripeTexture("#d8dde2", "#a3abb4"), jt = stripeTexture("#9aa3ad", "#838c96");
  const linerMat = new THREE.MeshStandardMaterial({ color: lt ? 0xffffff : COLOUR.liner, map: lt, roughness: 0.4, metalness: 0.3, side: THREE.DoubleSide });
  linerMat.userData.lockColor = true;
  const jacketMat = new THREE.MeshStandardMaterial({ color: jt ? 0xffffff : COLOUR.jacket, map: jt, roughness: 0.7, metalness: 0.05, side: THREE.DoubleSide });
  const liner = new THREE.Mesh(halfTubeGeo(pts, RL), linerMat);
  const jacket = new THREE.Mesh(halfTubeGeo(pts, RJ), jacketMat);
  jacket.castShadow = true;
  const cut = new THREE.Mesh(tubeCutGeo(pts, RL + 0.002, RJ), sectionMat("batt", true));
  const endMat = natural(COLOUR.batt, { side: THREE.DoubleSide });
  group.add(liner, jacket, cut, new THREE.Mesh(tubeEndGeo(pts, false, RL, RJ), endMat), new THREE.Mesh(tubeEndGeo(pts, true, RL, RJ), endMat));
}
// a band (clamp or tape) round the duct at path index i, w long, back half only
function band(pts, i, r, w, mat) {
  const f = frames(pts)[i];
  const a = f.p.clone().addScaledVector(f.t, -w / 2), b = f.p.clone().addScaledVector(f.t, w / 2);
  return new THREE.Mesh(halfTubeGeo([a, b], r), mat);
}

/* ------------------------------------------------------------------ the scene */
export function mount(canvas, ctx = {}) {
  const stage = createStudioStage(canvas, {
    theme: ctx.theme === "dark" ? "dark" : "light",
    frustumSize: 2.65,
    cameraPresets: CAMERA_PRESETS,
    initialCamera: "hero",
    pixelRatioCap: 2,
  });
  stage.root.add(baseMount({ y: -2.7, radius: 2.6 }));
  // Every labelled part gets its own copies of its materials: the stage fades and tints a part through its
  // materials, and a material shared with another part would fade or tint that part too.
  const register = (id, obj, opts) => {
    obj.traverse((o) => {
      if (!o.isMesh) return;
      for (let q = o; q; q = q.parent) if (q.userData?.isFlowRibbon) return;
      const copy = (m) => { const c = m.clone(); c.userData = { ...m.userData }; return c; };
      o.material = Array.isArray(o.material) ? o.material.map(copy) : copy(o.material);
    });
    return stage.registerPart(id, obj, opts);
  };
  let theme = ctx.theme === "dark" ? "dark" : "light";

  const M = {
    wood: natural(COLOUR.wood), osb: natural(COLOUR.osb), gypsum: natural(COLOUR.gypsum), fill: natural(COLOUR.fill),
    batt: natural(COLOUR.batt), paint: natural(COLOUR.paint), siding: natural(COLOUR.siding), shingle: natural(COLOUR.shingle),
    floor: natural(COLOUR.floor), tile: natural(COLOUR.tile),
  };

  /* ---------------------------------------------------------------- house: floor, walls, trusses, roof (not labelled) */
  const house = new THREE.Group(); house.name = "house";
  {
    // floor: tile, subfloor, joists running front to back, and the drywall ceiling of the floor below
    house.add(unshadowed(prism(rect(0.5, 2.987, -2.41, YF), ZB, 0, sectionMat("tile"), M.floor)));
    house.add(prism(rect(XL, GT.x1, -2.429, -2.41), ZB, 0, sectionMat("osb"), M.osb));
    for (const x of [0.6, 1.0, 1.4, 1.8, 2.2, 2.6]) house.add(prism(rect(x - 0.019, x + 0.019, -2.664, -2.429), ZB, 0, sectionMat("wood"), M.wood));
    house.add(prism(rect(GT.x0, GT.x1, -2.664, -2.429), ZB, 0, sectionMat("wood"), M.wood));
    house.add(prism(rect(XL, GT.x1, -2.677, -2.664), ZB, 0, sectionMat("gypsum"), M.gypsum));
    // hall wall on the left: plates, drywall both sides, sound batts in the stud space
    house.add(prism(rect(XL, 0.5, -2.41, -2.372), ZB, 0, sectionMat("wood"), M.wood));
    house.add(prism(rect(XL, 0.5, -0.076, 0), ZB, 0, sectionMat("wood"), M.wood));
    house.add(prism(rect(XL, 0.3977, -2.372, -0.076), ZB, 0, sectionMat("gypsum"), M.paint));
    house.add(unshadowed(prism(rect(0.4873, 0.5, -2.372, -0.076), ZB, 0, sectionMat("gypsum"), M.paint)));
    house.add(prism(rect(0.3977, 0.4873, -2.372, -0.076), ZB, 0, sectionMat("batt"), M.batt));
    // back wall of the bathroom (behind the room, not cut): painted face, door opening
    const bw = [rect(0.5, 0.62, YF, 0), rect(1.30, 2.987, YF, 0), rect(0.62, 1.30, -0.37, 0)];
    for (const p of bw) house.add(unshadowed(prism(p, ZB, -1.305, M.paint, M.paint, 0)));
    // gable wall: drywall, 2x6 framing with batts and a double top plate, sheathing, siding
    house.add(unshadowed(prism(rect(2.987, 3.0, YF, -0.0127), ZB, 0, sectionMat("gypsum"), M.paint)));
    house.add(prism(rect(3.0, 3.14, -2.41, -2.372), ZB, 0, sectionMat("wood"), M.wood));
    house.add(prism(rect(3.0, 3.14, -2.372, -0.076), ZB, 0, sectionMat("batt"), M.batt));
    house.add(prism(rect(3.0, 3.14, -0.076, -0.038), ZB, 0, sectionMat("wood"), M.wood));
    house.add(prism(rect(3.0, 3.14, -0.038, 0), ZB, 0, sectionMat("wood"), M.wood));
    const gable = (y0) => [[ZB, y0], [0, y0], [0, 0.35], [-0.055, 0.35], [-0.055, 0.465], [0, 0.465], [0, yU(0)], [ZB, yU(ZB)]];
    house.add(prismX(gable(-2.68), 3.14, 3.152, M.osb, M.osb));
    house.add(prismX(gable(-2.69), 3.152, 3.172, M.siding, M.siding));
    for (const [y0, y1] of [[-2.68, 0.35], [0.465, yU(0)]]) house.add(frontFace(3.14, 3.152, y0, y1, "osb"));
    for (const [y0, y1] of [[-2.69, 0.35], [0.465, yU(0)]]) house.add(frontFace(3.152, 3.172, y0, y1, "siding"));
    // roof trusses: bottom chord (cut), top chord (cut), one upright web behind the cut
    const chordPts = (lo, hi) => [[ZB, lo(ZB)], [0, lo(0)], [0, hi(0)], [ZB, hi(ZB)]];
    for (const x of [...TRUSS_X, GT.x0 + TT / 2]) {
      const x0 = x - TT / 2, x1 = x + TT / 2;
      house.add(prism(rect(x0, x1, 0.0015, 0.0905), ZB, 0, sectionMat("wood"), M.wood));
      house.add(prismX(chordPts(yTC, yU), x0, x1, M.wood, M.wood));
      house.add(frontFace(x0, x1, yTC(0), yU(0), "wood"));
      const studs = x > 3 ? [-0.45, -1.05] : [-0.9];
      for (const z of studs) house.add(prismX([[z - 0.0445, 0.0905], [z + 0.0445, 0.0905], [z + 0.0445, yTC(z + 0.0445)], [z - 0.0445, yTC(z - 0.0445)]], x0, x1, M.wood, M.wood));
    }
    // roof: sheathing and shingles, out over the gable to a rake board
    const deck = (a, b) => [[ZB, yU(ZB) + a], [0, yU(0) + a], [0, yU(0) + b], [ZB, yU(ZB) + b]];
    // the underside of the roof gets no direct light; a little glow keeps it from going black
    house.add(prismX(deck(0, 0.018), XL, 3.36, sectionMat("osb"), natural(COLOUR.osb, { emissive: 0x7a5c34 })));
    house.add(prismX(deck(0.018, 0.034), XL, 3.36, sectionMat("shingle"), M.shingle));
    house.add(frontFace(XL, 3.36, yU(0), yU(0) + 0.018, "osb"));
    house.add(frontFace(XL, 3.36, yU(0) + 0.018, yU(0) + 0.034, "shingle"));
    house.add(prismX(deck(-0.12, 0.04), 3.36, 3.38, M.wood, M.wood));
    house.add(frontFace(3.36, 3.38, yU(0) - 0.12, yU(0) + 0.04, "wood"));
  }
  stage.root.add(house);

  /* ---------------------------------------------------------------- ceiling: drywall and air barrier */
  const ceiling = new THREE.Group(); ceiling.name = "part_ceiling";
  {
    const bar = natural(COLOUR.barrier);
    for (const [x0, x1, z1] of [[0.5, H.x0, 0], [H.x0, H.x1, H.z0], [H.x1, 2.987, 0]]) {
      ceiling.add(prism(rect(x0, x1, -0.0127, 0), -1.305, z1, sectionMat("gypsum"), M.gypsum));
      ceiling.add(prism(rect(x0, x1, 0, 0.0015), -1.305, z1, bar, bar, 0));
    }
    ceiling.add(prism(rect(XL, 3.14, 0, 0.0015), ZB, -1.305, bar, bar, 0));
  }
  stage.root.add(ceiling);

  /* ---------------------------------------------------------------- attic insulation, cut round the housing and duct */
  // The part from the truss at X 1.8 to the gable is a labelled part, so the layers step can take it away round the
  // fan; the rest, toward the hall wall, always stays.
  const XS = TRUSS_X[2] - TT / 2;
  const insulation = new THREE.Group(); insulation.name = "part_insulation";
  const insulationRest = new THREE.Group();
  {
    const ch = (c) => rect(c - TT / 2, c + TT / 2, 0.0905, T);
    const [c0, c1, c2, c3] = TRUSS_X, h = TT / 2;
    // Z -0.08 to 0: round the chords, the housing and the duct
    const left = [rect(XL, c0 - h, 0, T), ch(c0), rect(c0 + h, c1 - h, 0, T), ch(c1), rect(c1 + h, XS, 0, T)];
    // under the first bend: outer edge of the jacket round the bend centre
    const below = [[H.x1, 0], [2.35, 0], [2.35, 0.22]];
    for (let i = 0; i <= 10; i++) { const t = (-(i / 10) * 90 * Math.PI) / 180; below.push([2.17 + 0.18 * Math.cos(t), 0.22 + 0.18 * Math.sin(t)]); }
    below.push([H.x1, 0.04]);
    const keep = [ch(c2), rect(c2 + h, H.x1, H.y1, T), below, [[H.x1, 0.2], [2.17, 0.2], [2.19, 0.22], [2.19, T], [H.x1, T]], rect(2.35, c3 - h, 0, T), ch(c3), rect(c3 + h, GT.x0, 0, T)];
    insulationRest.add(prism(left, -0.08, 0, sectionMat("fill"), M.fill));
    insulation.add(prism(keep, -0.08, 0, sectionMat("fill"), M.fill));
    // behind the duct, round the housing only
    insulationRest.add(prism(rect(XL, XS, 0, T), ZB, -0.08, M.fill, M.fill));
    insulation.add(prism([rect(XS, H.x1, H.y1, T), rect(H.x1, GT.x0, 0, T)], -0.14, -0.08, M.fill, M.fill));
    insulation.add(prism(rect(XS, GT.x0, 0, T), ZB, -0.14, M.fill, M.fill));
  }
  stage.root.add(insulationRest);
  register("insulation", insulation, { anchor: [2.75, T, -0.04], accent: "gold" });

  /* ---------------------------------------------------------------- fan housing, scroll and collar */
  const housing = new THREE.Group(); housing.name = "part_housing";
  const steelCut = sectionMat("metal");
  {
    const st = equip(COLOUR.steel, { metalness: 0.4, roughness: 0.45, side: THREE.DoubleSide });
    const t = 0.003;
    housing.add(prism(rect(H.x0, H.x0 + t, H.y0, H.y1), H.z0, 0, steelCut, st, 0));
    housing.add(prism(rect(H.x0, H.x1, H.y1 - t, H.y1), H.z0, 0, steelCut, st, 0));
    housing.add(prism(rect(H.x0, H.x1, H.y0, H.y1), H.z0, H.z0 + t, st, st, 0));
    // right wall with the opening for the collar
    housing.add(prism(rect(H.x1 - t, H.x1, H.y0, COL.y - COL.r), H.z0, 0, steelCut, st, 0));
    housing.add(prism(rect(H.x1 - t, H.x1, COL.y + COL.r, H.y1), H.z0, 0, steelCut, st, 0));
    housing.add(prism(rect(H.x1 - t, H.x1, COL.y - COL.r, COL.y + COL.r), H.z0, -COL.r, st, st, 0));
    // mounting bracket screwed to the truss
    housing.add(prism(rect(1.819, H.x0, 0.02, 0.17), -0.11, -0.02, steelCut, st, 0));
    // scroll: a plastic wall that spirals out round the wheel to the collar
    const sc = equip(COLOUR.scroll, { roughness: 0.7, metalness: 0 });
    const inner = [[H.x1 - t, 0.07, 0, -1], [2.005, 0.0735, 0, -1]];
    for (let d = -10; d >= -270; d -= 10) {
      const r = 0.066 + (0.019 * (-10 - d)) / 260, a = (d * Math.PI) / 180;
      inner.push([C.x + r * Math.cos(a), C.y + r * Math.sin(a), Math.cos(a), Math.sin(a)]);
    }
    inner.push([H.x1 - t, 0.17, 0, 1]);
    const wall = inner.map(([x, y]) => [x, y]).concat(inner.slice().reverse().map(([x, y, nx, ny]) => [x + 0.004 * nx, y + 0.004 * ny]));
    housing.add(prism(wall, H.z0 + t, 0, equip(0x3f464f, { roughness: 0.7, metalness: 0 }), sc, 20));
    // round collar on the right side
    const collar = new THREE.Mesh(new THREE.CylinderGeometry(COL.r, COL.r, COL.x1 - COL.x0, 24, 1, true, Math.PI / 2, Math.PI), st);
    collar.rotation.z = -Math.PI / 2; collar.position.set((COL.x0 + COL.x1) / 2, COL.y, 0);
    housing.add(collar);
    // cable connector on the back of the housing
    const conn = new THREE.Mesh(new THREE.CylinderGeometry(0.009, 0.009, 0.02, 12), equip(0x8b939c, { metalness: 0.5 }));
    conn.rotation.x = Math.PI / 2; conn.position.set(1.96, 0.05, H.z0 - 0.009);
    housing.add(conn);
  }
  register("housing", housing, { anchor: [H.x0 + 0.0015, 0.16, 0.002], accent: "orange" });

  /* ---------------------------------------------------------------- blower wheel and motor */
  const blower = new THREE.Group(); blower.name = "part_blower";
  const wheel = new THREE.Group();
  {
    const wm = equip(COLOUR.wheel, { roughness: 0.55, metalness: 0 });
    const blades = [];
    for (let i = 0; i < 24; i++) {
      const a = (i / 24) * Math.PI * 2, b = a + 0.32;
      const p = (r, ang) => [r * Math.cos(ang), r * Math.sin(ang)];
      blades.push([p(0.045, a), p(0.058, b), p(0.058, b + 0.09), p(0.045, a + 0.08)]);
    }
    wheel.add(prism(blades, -0.1, 0, wm, wm, 0));
    const plate = new THREE.Mesh(new THREE.RingGeometry(0.033, 0.058, 32), equip(COLOUR.wheel, { side: THREE.DoubleSide }));
    plate.position.z = -0.1;
    wheel.add(plate);
    wheel.position.set(C.x, C.y, 0);
    blower.add(wheel);
    // motor inside the wheel, mounted to the back of the housing
    const mm = equip(COLOUR.motor, { metalness: 0.5, roughness: 0.4 });
    const motor = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.03, 0.072, 24), mm);
    motor.rotation.x = Math.PI / 2; motor.position.set(C.x, C.y, -0.086);
    const face = new THREE.Mesh(new THREE.CircleGeometry(0.03, 24), equip(0x5d646c, { metalness: 0.5 }));
    face.position.set(C.x, C.y, -0.0498);
    const shaft = new THREE.Mesh(new THREE.CylinderGeometry(0.006, 0.006, 0.03, 12), equip(0xd0d4d8, { metalness: 0.7 }));
    shaft.rotation.x = Math.PI / 2; shaft.position.set(C.x, C.y, -0.035);
    blower.add(motor, face, shaft);
  }
  register("blower", blower, { anchor: [C.x, C.y + 0.058, -0.01], accent: "orange" });

  /* ---------------------------------------------------------------- backdraft damper in the collar */
  const damper = new THREE.Group(); damper.name = "part_damper";
  const damperPivot = new THREE.Group();
  {
    const dm = equip(0x7f8892, { roughness: 0.45, metalness: 0.4, side: THREE.DoubleSide });
    const flap = new THREE.Mesh(new THREE.CylinderGeometry(0.047, 0.047, 0.004, 24, 1, false, Math.PI / 2, Math.PI), dm);
    flap.rotation.z = Math.PI / 2;  // disc in the YZ plane, back half
    flap.position.set(0, -0.047, 0);
    damperPivot.add(flap);
    damperPivot.position.set(2.115, COL.y + 0.047, 0);
    damper.add(damperPivot);
  }
  register("damper", damper, { anchor: [2.115, COL.y + 0.02, 0.002], accent: "cobalt" });

  /* ---------------------------------------------------------------- grille */
  const grille = new THREE.Group(); grille.name = "part_grille";
  {
    const gm = equip(COLOUR.plastic, { roughness: 0.6, metalness: 0 });
    const slats = [];
    for (let x = 1.795; x < 2.115; x += 0.022) slats.push(rect(x, x + 0.012, -0.028, -0.0135));
    grille.add(prism([rect(1.78, 1.795, -0.03, -0.0135), rect(2.115, 2.13, -0.03, -0.0135), ...slats], -0.17, 0, gm, gm, 0));
    grille.add(prism(rect(1.78, 2.13, -0.03, -0.0135), -0.185, -0.17, gm, gm, 0));
  }
  register("grille", grille, { anchor: [1.955, -0.03, 0.002], accent: "orange" });

  /* ---------------------------------------------------------------- seal round the housing */
  const seal = new THREE.Group(); seal.name = "part_seal";
  {
    const sm = equip(COLOUR.seal, { roughness: 0.8, metalness: 0 });
    seal.add(prism([rect(1.819, H.x0, 0, 0.012), rect(H.x1, H.x1 + 0.009, 0, 0.012)], H.z0 - 0.009, 0, sm, sm, 0));
    seal.add(prism(rect(1.819, H.x1 + 0.009, 0, 0.012), H.z0 - 0.009, H.z0, sm, sm, 0));
  }
  register("seal", seal, { anchor: [H.x1 + 0.0045, 0.012, 0.002], accent: "teal" });

  /* ---------------------------------------------------------------- cable from the switch */
  const cable = new THREE.Group(); cable.name = "part_cable";
  {
    const cm = equip(COLOUR.cable, { roughness: 0.7, metalness: 0 });
    const pts = [[1.96, -0.03, -1.36], [1.96, 0.007, -1.33], [1.96, 0.008, -1.0], [1.96, 0.008, -0.45], [1.96, 0.012, -0.25], [1.96, 0.04, -0.16], [1.96, 0.05, -0.143]];
    const curve = new THREE.CatmullRomCurve3(pts.map((p) => new THREE.Vector3(...p)));
    cable.add(new THREE.Mesh(new THREE.TubeGeometry(curve, 40, 0.0055, 8, false), cm));
    // grommet where it comes up through the top plate of the back wall
    const gr = new THREE.Mesh(new THREE.TorusGeometry(0.011, 0.004, 8, 20), equip(0x3c4148));
    gr.material.userData.keepDark = true;
    gr.rotation.x = Math.PI / 2; gr.position.set(1.96, 0.002, -1.36);
    cable.add(gr);
  }
  register("cable", cable, { anchor: [1.96, 0.014, -0.7], accent: "gold" });

  /* ---------------------------------------------------------------- the duct */
  const ductPath = pathBuilder()
    .line([2.10, COL.y], [2.17, COL.y], 3)
    .arc([2.17, 0.22], 0.1, -90, 0)
    .line([2.27, 0.22], [2.27, 0.36], 4)
    .arc([2.37, 0.36], 0.1, 180, 86.15)
    .line([2.3767, 0.45977], [2.90, yDuct(2.90)], 12).pts;
  const duct = new THREE.Group(); duct.name = "part_duct";
  {
    flexDuct(ductPath, duct);
    const tape = equip(0x7b858f, { roughness: 0.5, metalness: 0.3, side: THREE.DoubleSide });
    duct.add(band(ductPath, 1, RJ + 0.003, 0.022, tape));
    duct.add(band(ductPath, ductPath.length - 2, RJ + 0.003, 0.022, tape));
  }
  register("duct", duct, { anchor: [2.62, yDuct(2.62) + RJ, -0.01], accent: "teal" });

  const strap = new THREE.Group(); strap.name = "part_strap";
  {
    // hanger strap round the duct, nailed to the side of the truss
    const sm = equip(0x8c949c, { metalness: 0.5, roughness: 0.4, side: THREE.DoubleSide });
    const xs = 2.372, yc = yDuct(xs);
    const loop = new THREE.Mesh(new THREE.CylinderGeometry(RJ + 0.004, RJ + 0.004, 0.018, 20, 1, true, Math.PI / 2, Math.PI), sm);
    loop.rotation.z = Math.PI / 2; loop.position.set(xs, yc, 0);
    strap.add(loop);
    strap.add(prism(rect(xs - 0.009, xs + 0.009, yc, yTC(-0.084)), -RJ - 0.006, -RJ - 0.003, sm, sm, 0));
  }
  register("strap", strap, { anchor: [2.372, 0.8, -RJ - 0.002], accent: "gold" });

  /* ---------------------------------------------------------------- wall hood with its tail and flap */
  const hood = new THREE.Group(); hood.name = "part_hood";
  const hoodPivot = new THREE.Group();
  {
    const tm = equip(0xb3bac2, { metalness: 0.5, roughness: 0.4, side: THREE.DoubleSide });
    const tailPts = pathBuilder().line([TAIL.x0, yDuct(TAIL.x0)], [TAIL.x1, yDuct(TAIL.x1)], 8).pts;
    hood.add(new THREE.Mesh(halfTubeGeo(tailPts, 0.05), tm));
    hood.add(new THREE.Mesh(tubeCutGeo(tailPts, 0.047, 0.05), steelCut));
    const pm = equip(COLOUR.plastic, { roughness: 0.6, metalness: 0, side: THREE.DoubleSide });
    const pc = natural(0xd9d8d2);
    const y0 = 0.29, y1 = 0.55, xo = 3.34;
    hood.add(prism(rect(3.172, 3.182, 0.26, 0.58), -0.15, 0, pc, pm, 0));   // flange on the siding
    hood.add(prism(rect(3.182, xo, y1 - 0.012, y1), -0.13, 0, pc, pm, 0));  // top
    hood.add(prism(rect(xo - 0.012, xo, y0, y1), -0.13, 0, pc, pm, 0));     // outer face
    hood.add(prism(rect(3.182, xo, y0, y1), -0.13, -0.118, pm, pm, 0));     // side
    // gravity flap over the end of the tail
    const fm = equip(0x7f8892, { roughness: 0.45, metalness: 0.4, side: THREE.DoubleSide });
    const flap = new THREE.Mesh(new THREE.CylinderGeometry(0.056, 0.056, 0.004, 24, 1, false, Math.PI / 2, Math.PI), fm);
    flap.rotation.z = Math.PI / 2; flap.position.set(0, -0.056, 0);
    hoodPivot.add(flap);
    hoodPivot.position.set(TAIL.x1 + 0.004, yDuct(TAIL.x1) + 0.054, 0);
    hood.add(hoodPivot);
  }
  register("hood", hood, { anchor: [3.335, 0.46, 0.002], accent: "teal" });

  /* ---------------------------------------------------------------- the duct off its collar (what goes wrong) */
  const loosePath = (() => {
    const c = new THREE.CatmullRomCurve3([[2.44, 0.381], [2.6, 0.381], [2.72, 0.39], [2.8, 0.414], [2.84, yDuct(2.84)], [2.90, yDuct(2.90)]].map(([x, y]) => new THREE.Vector3(x, y, 0)));
    return c.getPoints(30).map((v) => new THREE.Vector2(v.x, v.y));
  })();
  const looseDuct = new THREE.Group(); looseDuct.name = "part_loose_duct";
  {
    flexDuct(loosePath, looseDuct);
    const tape = equip(0x7b858f, { roughness: 0.5, metalness: 0.3, side: THREE.DoubleSide });
    looseDuct.add(band(loosePath, loosePath.length - 2, RJ + 0.003, 0.022, tape));
  }
  register("loose_duct", looseDuct, { anchor: [2.47, 0.381 + RJ, -0.01], accent: "ember" });

  /* ---------------------------------------------------------------- frost under the roof (what goes wrong) */
  const frost = new THREE.Group(); frost.name = "part_frost";
  {
    const fm = seeThrough(basic(0xffffff, { map: frostTexture() }), 0.92);
    fm.userData.lockColor = true;
    for (const [x0, x1] of [[1.83, 2.37], [2.43, 3.08]]) {
      const g = new THREE.BufferGeometry();
      const z0 = -0.75, z1 = -0.004;
      g.setAttribute("position", new THREE.Float32BufferAttribute([x0, yU(z0) - 0.003, z0, x1, yU(z0) - 0.003, z0, x1, yU(z1) - 0.003, z1, x0, yU(z1) - 0.003, z1], 3));
      g.setAttribute("uv", new THREE.Float32BufferAttribute([0, 0, (x1 - x0) * 2, 0, (x1 - x0) * 2, 1.5, 0, 1.5], 2));
      g.setIndex([0, 1, 2, 0, 2, 3]); g.computeVertexNormals();
      frost.add(new THREE.Mesh(g, fm));
    }
    const nm = equip(0x9aa1a8, { metalness: 0.6, roughness: 0.4 });
    const tip = basic(0xffffff);
    for (const x of [1.95, 2.15, 2.55, 2.8, 3.0]) for (const z of [-0.12, -0.42]) {
      const nail = new THREE.Mesh(new THREE.ConeGeometry(0.0035, 0.024, 8), nm);
      nail.rotation.x = Math.PI; nail.position.set(x, yU(z) - 0.012, z);
      const ice = new THREE.Mesh(new THREE.SphereGeometry(0.008, 10, 8), tip);
      ice.position.set(x, yU(z) - 0.026, z);
      frost.add(nail, ice);
    }
  }
  register("frost", frost, { anchor: [2.75, yU(-0.004) - 0.004, -0.004], accent: "cobalt" });

  /* ---------------------------------------------------------------- mould on the bathroom wall (what goes wrong) */
  const mould = new THREE.Group(); mould.name = "part_mould";
  {
    let seed = 5;
    const rnd = () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; };
    const spots = [];
    for (let i = 0; i < 110; i++) {
      const x = 2.12 + Math.pow(rnd(), 0.8) * 0.85, y = -0.03 - Math.pow(rnd(), 1.5) * 0.34, r = 0.007 + rnd() * 0.016;
      const s = new THREE.Shape(); s.absarc(x, y, r, 0, Math.PI * 2, false); spots.push(s);
    }
    const mm = new THREE.MeshStandardMaterial({ color: COLOUR.mould, roughness: 1, metalness: 0 });
    mm.userData.keepDark = true; mm.userData.lockColor = true;
    const m = new THREE.Mesh(new THREE.ShapeGeometry(spots, 10), mm);
    m.userData.keepDark = true;
    m.position.z = -1.3035;
    mould.add(m);
  }
  register("mould", mould, { anchor: [2.62, -0.25, -1.303], accent: "ember" });

  /* ---------------------------------------------------------------- shower */
  const shower = new THREE.Group(); shower.name = "part_shower";
  {
    const tray = equip(0xf4f4f2, { roughness: 0.35, metalness: 0 });
    shower.add(prism(rect(2.08, 2.987, YF - 0.01, YF + 0.08), -1.305, -0.4, tray, tray));
    const tm = natural(COLOUR.tile);
    const tileFace = (w, h) => {
      const t = hatchTexture("tile");
      const m = new THREE.MeshStandardMaterial({ color: t ? 0xffffff : COLOUR.tile, map: t ? t.clone() : null, roughness: 0.4 });
      if (m.map) { m.map.repeat.set(w / 0.15, h / 0.15); m.map.needsUpdate = true; }
      m.userData.lockColor = true;
      return m;
    };
    const back = new THREE.Mesh(new THREE.BoxGeometry(0.907, 2.32 - 0.4, 0.008), [tm, tm, tm, tm, tileFace(0.907, 1.92), tm]);
    back.position.set(2.5335, (YF + 0.08 - 0.4) / 2, -1.301);
    shower.add(back);
    // glass screen, open above 2 m, in a slim frame
    const gm = seeThrough(new THREE.MeshPhysicalMaterial({ color: COLOUR.glass, roughness: 0.05, metalness: 0, side: THREE.DoubleSide }), 0.22);
    const glassF = new THREE.Mesh(new THREE.BoxGeometry(0.9, 1.92, 0.008), gm);
    glassF.position.set(2.537, (YF + 0.08 - 0.4) / 2, -0.404);
    const glassS = new THREE.Mesh(new THREE.BoxGeometry(0.008, 1.92, 0.9), gm);
    glassS.position.set(2.084, (YF + 0.08 - 0.4) / 2, -0.851);
    shower.add(glassF, glassS);
    const fr = equip(COLOUR.chrome, { metalness: 0.7, roughness: 0.3 });
    const top = new THREE.Mesh(new THREE.BoxGeometry(0.91, 0.016, 0.016), fr); top.position.set(2.533, -0.4, -0.404);
    const post = new THREE.Mesh(new THREE.BoxGeometry(0.016, 1.92, 0.016), fr); post.position.set(2.084, (YF + 0.08 - 0.4) / 2, -0.404);
    const topS = new THREE.Mesh(new THREE.BoxGeometry(0.016, 0.016, 0.9), fr); topS.position.set(2.084, -0.4, -0.851);
    shower.add(top, post, topS);
    // shower head on an arm from the back wall, mixing valve below
    const arm = new THREE.Mesh(new THREE.CylinderGeometry(0.01, 0.01, 0.2, 12), fr);
    arm.rotation.x = Math.PI / 2; arm.position.set(2.55, -0.6, -1.197);
    const head = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.035, 0.03, 24), fr);
    head.position.set(2.55, -0.62, -1.1);
    const valve = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.035, 0.03, 20), fr);
    valve.rotation.x = Math.PI / 2; valve.position.set(2.55, -1.25, -1.285);
    shower.add(arm, head, valve);
    // water falling from the head
    const wm = seeThrough(basic(0xcfeaff), 0.5);
    const streaks = [];
    for (let i = 0; i < 9; i++) {
      const a = (i / 9) * Math.PI * 2, r = 0.03 + (i % 3) * 0.012;
      const s = new THREE.Mesh(new THREE.CylinderGeometry(0.0025, 0.0025, 1.6, 6), wm);
      s.position.set(2.55 + r * Math.cos(a) * 2.2, -0.64 - 0.8, -1.1 + r * Math.sin(a) * 2.2);
      streaks.push(s);
    }
    shower.add(...streaks);
  }
  stage.root.add(unshadowed(shower));

  /* ---------------------------------------------------------------- vanity, mirror and the fog on it */
  const vanity = new THREE.Group(); vanity.name = "part_vanity";
  {
    const cab = equip(COLOUR.vanity, { roughness: 0.6, metalness: 0 });
    vanity.add(prism(rect(1.5, 2.0, YF, -1.56), -1.305, -0.8, cab, cab));
    const top = equip(0xeeeeea, { roughness: 0.3, metalness: 0 });
    vanity.add(prism(rect(1.49, 2.01, -1.56, -1.53), -1.305, -0.78, top, top));
    const tap = new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.012, 0.12, 12), equip(COLOUR.chrome, { metalness: 0.7, roughness: 0.3 }));
    tap.position.set(1.75, -1.47, -1.2);
    vanity.add(tap);
    const mir = new THREE.Mesh(new THREE.BoxGeometry(0.4, 0.68, 0.008), equip(COLOUR.mirror, { metalness: 0.6, roughness: 0.15 }));
    mir.position.set(1.75, -0.96, -1.3);
    vanity.add(mir);
  }
  stage.root.add(unshadowed(vanity));

  const fog = new THREE.Group(); fog.name = "part_fog";
  {
    const fm = seeThrough(natural(0xffffff), 0.7);
    const f = new THREE.Mesh(new THREE.PlaneGeometry(0.4, 0.68), fm);
    f.position.set(1.75, -0.96, -1.295);
    fog.add(f);
  }
  register("fog", fog, { anchor: [1.75, -0.8, -1.294], accent: "cobalt" });

  /* ---------------------------------------------------------------- door and switch */
  const door = new THREE.Group(); door.name = "part_door";
  {
    const dm = equip(COLOUR.door, { roughness: 0.6, metalness: 0 });
    door.add(prism(rect(0.625, 1.295, YF + 0.02, -0.375), -1.36, -1.325, dm, dm));
    const cs = natural(0xf6f5f1);
    door.add(prism([rect(0.57, 0.62, YF, -0.32), rect(1.30, 1.35, YF, -0.32), rect(0.57, 1.35, -0.37, -0.32)], -1.305, -1.29, cs, cs));
    const knob = new THREE.Mesh(new THREE.SphereGeometry(0.025, 16, 12), equip(COLOUR.chrome, { metalness: 0.7, roughness: 0.3 }));
    knob.position.set(1.22, -1.4, -1.31);
    door.add(knob);
  }
  stage.root.add(unshadowed(door));

  // the gap under the door, where make-up air comes in: the hall floor behind it is in shadow
  const doorGap = new THREE.Group(); doorGap.name = "part_door_gap";
  {
    const gm = new THREE.MeshStandardMaterial({ color: 0x2a2d31, roughness: 1, metalness: 0, side: THREE.DoubleSide });
    gm.userData.keepDark = true;
    const gap = new THREE.Mesh(new THREE.PlaneGeometry(0.67, 0.02), gm);
    gap.userData.keepDark = true;
    gap.position.set(0.96, YF + 0.01, -1.4);
    doorGap.add(gap);
  }
  register("door_gap", doorGap, { anchor: [0.96, YF + 0.01, -1.39], accent: "cobalt" });

  const sw = new THREE.Group(); sw.name = "part_switch";
  {
    const pm = equip(0xf7f6f2, { roughness: 0.5, metalness: 0 });
    sw.add(prism(rect(1.365, 1.435, -1.27, -1.13), -1.305, -1.297, pm, pm));
    const dial = new THREE.Mesh(new THREE.CylinderGeometry(0.019, 0.019, 0.012, 20), equip(0x5b6470, { roughness: 0.5 }));
    dial.rotation.x = Math.PI / 2; dial.position.set(1.4, -1.17, -1.291);
    const rocker = new THREE.Mesh(new THREE.BoxGeometry(0.026, 0.03, 0.008), equip(0xe4e2dc));
    rocker.position.set(1.4, -1.235, -1.294);
    sw.add(dial, rocker);
  }
  stage.root.add(unshadowed(sw));

  /* ---------------------------------------------------------------- flows */
  // moist air: from the shower up over the glass, under the ceiling to the grille. The ribbon fades in over its first
// 14 % and out over its last 16 % of control-point segments, so the first and last segments are kept short: the
// air shows at full strength from the spray right up to the grille.
  const steamFlow = new THREE.Group(); steamFlow.name = "part_steam_flow";
  const steamCurves = [
    [[2.5, -1.98, -0.9], [2.5, -1.9, -0.89], [2.51, -1.7, -0.88], [2.52, -1.2, -0.86], [2.5, -0.55, -0.82], [2.44, -0.27, -0.66], [2.34, -0.17, -0.38], [2.18, -0.1, -0.14], [2.04, -0.07, 0.0], [1.98, -0.06, ZF], [1.965, -0.045, ZF], [1.96, -0.032, ZF]],
    [[2.78, -1.98, -0.72], [2.78, -1.9, -0.71], [2.77, -1.6, -0.7], [2.76, -1.0, -0.7], [2.72, -0.5, -0.64], [2.62, -0.25, -0.46], [2.46, -0.12, -0.2], [2.24, -0.07, -0.02], [2.08, -0.055, ZF], [2.02, -0.05, ZF], [2.005, -0.04, ZF], [2.0, -0.03, ZF]],
  ];
  const steamRibbon = flowRibbon({ curves: steamCurves, radius: 0.026, color: MOIST_DARK, speed: 0.22, particleCount: 30, opacity: 0.95 });
  steamFlow.add(steamRibbon.group);
  register("steam_flow", steamFlow, { anchor: [2.52, -0.6, -0.8], accent: "ember" });

  // the same moist air through the fan, the duct and out of the hood
  const ductFlow = new THREE.Group(); ductFlow.name = "part_duct_flow";
  const zd = -0.02;
  const ductCurve = [[1.96, -0.06, ZF], [1.955, 0.0, ZF], [1.945, 0.05, 0.012], [1.94, 0.085, -0.012], [1.955, 0.125, zd], [2.0, 0.145, zd], [2.06, 0.135, zd]];
  ductPath.forEach((p, i) => { if (i % 2 === 0 || i === ductPath.length - 1) ductCurve.push([p.x, p.y, zd]); });
  for (const x of [3.0, 3.18]) ductCurve.push([x, yDuct(x), zd]);
  ductCurve.push([3.25, 0.39, zd], [3.275, 0.33, zd], [3.28, 0.26, zd], [3.3, 0.14, zd], [3.36, 0.04, zd]);
  const ductRibbon = flowRibbon({ curves: [ductCurve], radius: 0.016, color: MOIST_DARK, speed: 0.3, particleCount: 26, opacity: 0.95 });
  ductFlow.add(ductRibbon.group);
  register("duct_flow", ductFlow, { anchor: [2.7, yDuct(2.7), zd], accent: "ember" });

  // make-up air from the hall: in under the door, across the room and up to the grille, where it leaves with the
  // moist air (the short last segments keep it at full strength until it reaches the grille)
  const makeupFlow = new THREE.Group(); makeupFlow.name = "part_makeup_flow";
  const makeupCurves = [
    [[0.9, YF + 0.01, -1.62], [0.9, YF + 0.01, -1.55], [0.9, YF + 0.01, -1.42], [0.93, YF + 0.015, -1.15], [1.05, YF + 0.05, -0.8], [1.25, YF + 0.25, -0.5], [1.45, -1.6, -0.32], [1.62, -1.0, -0.22], [1.75, -0.5, -0.15], [1.83, -0.18, -0.08], [1.86, -0.07, -0.04], [1.87, -0.045, -0.03], [1.875, -0.032, -0.025]],
    [[1.15, YF + 0.01, -1.62], [1.15, YF + 0.01, -1.55], [1.15, YF + 0.01, -1.42], [1.17, YF + 0.015, -1.12], [1.3, YF + 0.06, -0.78], [1.5, YF + 0.3, -0.5], [1.66, -1.55, -0.3], [1.78, -0.95, -0.2], [1.86, -0.48, -0.13], [1.9, -0.18, -0.08], [1.91, -0.07, -0.06], [1.915, -0.045, -0.055], [1.918, -0.032, -0.05]],
  ];
  const makeupRibbon = flowRibbon({ curves: makeupCurves, radius: 0.013, color: MAKEUP_DARK, speed: 0.22, particleCount: 26, opacity: 0.95 });
  makeupFlow.add(makeupRibbon.group);
  register("makeup_flow", makeupFlow, { anchor: [1.05, YF + 0.04, -0.85], accent: "cobalt" });

  // moist air blown out of the open collar into the attic (what goes wrong)
  const atticFlow = new THREE.Group(); atticFlow.name = "part_attic_flow";
  const up = [[2.14, COL.y, zd], [2.17, COL.y + 0.003, zd], [2.24, 0.15, zd], [2.27, 0.24, zd], [2.27, 0.33, zd]];
  const atticCurves = [
    [...up, [2.24, 0.55, zd], [2.14, 0.8, zd], [2.04, 0.98, zd], [1.95, yU(zd) - 0.022, zd], [1.87, yU(zd) - 0.025, zd]],
    [...up, [2.3, 0.5, zd], [2.4, 0.72, zd], [2.56, 0.88, zd], [2.72, yU(zd) - 0.03, zd], [2.95, yU(zd) - 0.025, zd]],
  ];
  const atticRibbon = flowRibbon({ curves: atticCurves, radius: 0.02, color: MOIST_DARK, speed: 0.28, particleCount: 30, opacity: 0.95 });
  atticFlow.add(atticRibbon.group);
  register("attic_flow", atticFlow, { anchor: [2.27, 0.4, zd], accent: "ember" });

  /* ---------------------------------------------------------------- per-frame updates */
  const num = (v, f) => (Number.isFinite(Number(v)) ? Number(v) : f);
  let currentStep = null, damperA = 0, hoodA = 0;

  const handle = sceneHandle(stage, (d, sim) => {
    const tab = currentStep?.tab || "";
    const flow = Math.max(0, Math.min(1, num(sim.flowNorm, 0.6)));
    const loose = tab === "Problems";
    // the wheel turns with the airflow; the damper opens with it; the hood flap only opens when air reaches it
    wheel.rotation.z -= d * (14 + 22 * flow);
    const k = Math.min(1, d * 6);
    damperA += ((0.35 + 0.9 * flow) - damperA) * k;
    hoodA += ((loose ? 0 : 0.3 + 0.8 * flow) - hoodA) * k;
    damperPivot.rotation.z = damperA;
    hoodPivot.rotation.z = hoodA;

    const dark = theme === "dark";
    const moist = dark ? MOIST_DARK : MOIST_LIGHT;
    const sp = 0.5 + 0.8 * flow;
    steamRibbon.update(d, { speedScale: sp, opacityScale: 1, colorHex: moist });
    ductRibbon.update(d, { speedScale: sp, opacityScale: 1, colorHex: moist });
    atticRibbon.update(d, { speedScale: sp, opacityScale: 1, colorHex: moist });
    makeupRibbon.update(d, { speedScale: sp, opacityScale: 1, colorHex: dark ? MAKEUP_DARK : MAKEUP_LIGHT });
  });

  // The director passes the current step as a fourth argument.
  const baseUpdate = handle.update;
  handle.update = (dt, sim, params, step) => { currentStep = step || null; baseUpdate(dt, sim); };
  const baseTheme = handle.setTheme;
  handle.setTheme = (t) => { theme = t === "dark" ? "dark" : "light"; baseTheme(t); };
  // some labels sit on another spot of their part in some steps
  const baseCallout = handle.getCalloutPos;
  const partObj = { duct, hood, insulation, blower, housing };
  // In the Try it view the duct's usual spot lines up with the upright web of the truss behind it, so the leader
  // would run down the web; there the label sits on the duct a little nearer the wall.
  const STEP_ANCHORS = { duct: { "Try it": [2.72, yDuct(2.72) + RJ, -0.01] } };
  const tmpV = new THREE.Vector3();
  handle.getCalloutPos = (id) => {
    const alt = STEP_ANCHORS[id]?.[currentStep?.tab || ""];
    if (!alt) return baseCallout(id);
    const base = baseCallout(id);
    return projectObjectAnchor(partObj[id], tmpV.set(alt[0], alt[1], alt[2]), stage.camera, canvas.clientWidth || canvas.width || 800, canvas.clientHeight || canvas.height || 600, base ? base.visible !== false : true);
  };
  return handle;
}

globalThis.STUDIO_SCENE = { mount };
