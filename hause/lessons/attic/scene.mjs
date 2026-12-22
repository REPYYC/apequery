import * as THREE from "three";
import { addArchitecturalEdges, baseMount, createStudioStage, flowRibbon, projectObjectAnchor } from "lesson-engine";
import { FLOW, sceneHandle } from "../_shared/scene-kit.mjs";

/**
 * One side of a house attic in winter, from the outside wall and the roof overhang up to the ridge, with the
 * top-floor ceiling below it, drawn cut open like an architect's section. The front cut plane is Z 0 and faces the
 * camera: every layer it passes through (wall, ceiling, insulation, roof deck, shingles) shows there as a shaded cut
 * face. The slice runs 1.45 m back into the house (Z -1.45) and is cut again at the ridge, X 3.4.
 *
 * VERIFIED_ARCHITECTURE (one common Canadian layout; houses differ, see the Evidence limits):
 *   - Outside wall, from outside in: siding, sheathing, a stud wall with batts, drywall, with a double top plate
 *     whose top is Y 0. An inside partition wall stands under the ceiling at X 2.1; its drywall is left off on the
 *     side facing the camera so the plumbing vent stack inside it shows.
 *   - Roof trusses sit on the top plate 600 mm apart (Z -0.5 and -1.1). Each has a sloping top chord (6 in 12),
 *     a flat bottom chord that the ceiling hangs from, and two webs. The top chord runs past the wall as the
 *     overhang and ends at the fascia board. The front cut plane passes between two trusses, so no truss is cut.
 *   - The lid, bottom to top: ceiling drywall under the bottom chords, then the polyethylene air and vapour
 *     barrier (the poly) on top of the drywall, then loose-fill insulation lying on it between and over the chords,
 *     as deep as the depth control says. Near the ridge a pit can be dug out of the insulation (the peel parts) so the
 *     bottom chord, the poly and the drywall show. Where the roof comes down at the eave there is less room, so
 *     the insulation thins out under the baffle.
 *   - A depth ruler is stapled to the first truss at X 1.05: a strip with a band for each 100 mm, from the top of
 *     the ceiling up to 600 mm. The insulation in front of it hides it up to the depth of the fill.
 *   - Baffles: a foam trough in each space between trusses, under the roof deck from the wall to about 1.15 m in.
 *     Each keeps a channel open above the insulation for outdoor air. Outdoor air comes in through the perforated
 *     soffit under the overhang, up the baffle channel, across the attic above the insulation and out through a
 *     roof vent near the ridge (drawn cut in half by the front plane).
 *   - Roof, bottom to top: wood deck on the top chords, underlay, shingles. At the eave the three can be cut back
 *     in steps (the peel parts) so the top chords and baffles show. Nail tips poke through the underside of the deck.
 *   - Holes in the lid, all in the front space between the cut plane and the first truss:
 *       a recessed ceiling light at X 0.66 (cut in half), with the insulation held back from it;
 *       a bathroom fan at X 1.3 to 1.58 (its box cut open), with an insulated duct that runs up to a hood on the roof;
 *       the plumbing vent stack at X 2.12, up from the partition wall, through the roof in a flashing boot, open on top;
 *       the attic hatch at X 2.32 to 2.87 (cut in half), with boards round it that hold the insulation back.
 *     1970s attic: the hatch is a bare panel resting on its stops with gaps at the edges, and the light is open to
 *     the attic. Modern attic: weatherstripping under the hatch panel, rigid foam on top of it, an airtight cover
 *     over the light and sealant round the stack where it passes the top plate.
 *   - Warm, moist house air (tan) leaks up through the light and round the hatch panel, rises under the roof deck
 *     and leaves with the vent air. Outdoor air is mint. Heat is shown as colours on the cut face of the
 *     insulation: orange at the warm ceiling, pale near 0 C, violet where it is below freezing.
 *   - What goes wrong (shown on one step only): frost on the nail tips, dark stains on the insulation beside the
 *     hatch and the light, insulation pushed into the eave with no baffle so the soffit is blocked, a fan duct that
 *     stops short of the roof and blows into the attic, a low spot in the insulation, and an animal trail.
 *   - Colours: the house is in calm wood, drywall and insulation tones; the baffle, vents, hatch, light, fan,
 *     duct and stack carry fuller colour.
 *
 * Coordinates: 1 unit is 1 m. Y is up; the top of the wall's top plate and of the ceiling drywall is Y 0. X runs
 * from outdoors (-X) into the house (+X); the outside face of the wall framing is X 0, the ridge is cut at X 3.4,
 * so the attic is drawn narrower than a real one. The slope rises 6 in 12: the underside of the roof deck is at
 * Y = 0.189 + 0.5 X. The room below is drawn only 0.45 m tall (the walls are cut short). The ceiling drywall, the
 * poly and the roof layers are drawn thicker than real so they can be seen.
 */

const S = 0.5;
const XR = 3.4, ZB = -1.45;
const ySu = (x) => 0.189 + S * x;             // underside of the roof deck, top of the top chords
const yRu = (x) => 0.089 + S * x;             // underside of the top chords
const ySh = (x) => ySu(x) + 0.022;            // top of the deck
const yUl = (x) => ySh(x) + 0.012;            // top of the underlay
const yT = (x) => yUl(x) + 0.03;              // top of the shingles
const yB = (x) => 0.134 + S * x;              // underside of the baffle
const BAF = { x1: 1.15, t: 0.014 };
const TRUSS_Z = [-0.5, -1.1], TT = 0.038;
const XE = -0.5, XF0 = -0.475, XF1 = -0.45;   // shingle edge, fascia outer and inner faces
const DW = 0.03, POLY = 0.008;                // ceiling drywall and poly, drawn thick
const ROOM = -0.45;
const PEEL = { deck: 0.25, underlay: 0.65, shingles: 1.05 };
const VENT = { x0: 3.0, x1: 3.2, t0: 3.02, t1: 3.18, zb: -0.13, zt: -0.11, top: 2.04 };
const LIGHT = { x: 0.66, r: 0.085, top: 0.17, gx0: 0.54, gx1: 0.78, gz: -0.13 };
const RULER = { x0: 1.0, x1: 1.1, top: 0.62, z: TRUSS_Z[0] + TT / 2 + 0.004 };
const FAN = { x0: 1.3, x1: 1.58, top: 0.18, zb: -0.26, portY: 0.1, z: -0.13 };
const HOOD = { x: 1.9, z: -0.13 };
const STACK = { x: 2.12, z: -0.3, r: 0.038, top: 1.62 };
const PART = { x0: 2.075, x1: 2.164 };        // the partition wall's framing
const HATCH = { x0: 2.32, x1: 2.87, zb: -0.32, bx0: 2.28, bx1: 2.91, bz: -0.36, top: 0.66 };
const PIT = { x0: 2.98, zb: -1.0, px0: 3.18, pzb: -0.5 };
const EAVE = BAF.t + 0.002;
const ZF = 0.016;                              // flows run just in front of the cut plane

const COLOUR = {
  wood: 0xdcc296, osb: 0xd4b27e, gypsum: 0xeeece6, fill: 0xf0d79c, batt: 0xf0d595, shingle: 0xa08070,
  underlay: 0xbcc3cb, siding: 0xc5ccc4, alu: 0xe4e7ea, baffle: 0x5fa8e0, poly: 0x6fb4f0, can: 0xb9bec4,
  trim: 0xf6f5f1, hatch: 0xcfae7c, seal: 0x464b52, vent: 0x8e98a3, frost: 0xffffff, nail: 0x9aa1a8,
  fanBox: 0x7f9fc0, duct: 0xc9ced4, pipe: 0x6f7780, foam: 0x9fd8c8, stain: 0x3a322a, pellet: 0x4a3b2a,
};
const AIR_LIGHT = 0x14a879;                    // outdoor air, deepened for the light theme
const WARM_DARK = 0xe2b386, WARM_LIGHT = 0x9a6436;   // warm house air: a brighter tan on the dark ground

// Camera presets: azimuth (degrees, positive looks from the right, the ridge side) and elevation.
function view(az, el, target) {
  const a = (az * Math.PI) / 180, e = (el * Math.PI) / 180, R = 14;
  return { position: [target[0] + R * Math.sin(a) * Math.cos(e), target[1] + R * Math.sin(e), target[2] + R * Math.cos(a) * Math.cos(e)], target, zoom: 1.0 };
}
// Every preset keeps the whole section clear of the caption bar, the title block and the challenge card.
const CAMERA_PRESETS = {
  hero: view(18, 14, [1.042, 0.328, -0.423]),
  lid: view(24, 27, [1.105, 0.159, -0.257]),
  depth: view(13, 13, [1.016, 0.368, -0.468]),
  layers: view(10, 36, [0.998, 0.307, -0.378]),
  air: view(9, 11, [1.003, 0.405, -0.51]),
  holes: view(16, 15, [1.028, 0.332, -0.432]),
  problems: view(17, 15, [1.033, 0.325, -0.423]),
  tryit: view(13, 13, [0.684, 0.417, -0.404]),
};

/* ------------------------------------------------------------------ materials and section shading */

function natural(hex, o = {}) {
  const m = new THREE.MeshStandardMaterial({ color: hex, roughness: 0.9, metalness: 0, ...o });
  m.userData.lockColor = true;
  if (o.transparent) { m.userData.baseOpacity = o.opacity; m.userData.baseTransparent = true; }
  return m;
}
function equip(hex, o = {}) {
  const m = new THREE.MeshStandardMaterial({ color: hex, roughness: 0.6, metalness: 0.1, ...o });
  if (o.transparent) { m.userData.baseOpacity = o.opacity; m.userData.baseTransparent = true; }
  return m;
}
const basic = (hex, o = {}) => new THREE.MeshBasicMaterial({ color: hex, side: THREE.DoubleSide, ...o });

const SECTION = {
  wood: { base: "#dcc296", ink: "#a98657", scale: 0.12 },
  osb: { base: "#d4b27e", ink: "#9c7a48", scale: 0.08 },
  gypsum: { base: "#eeece6", ink: "#b2ada3", scale: 0.08 },
  fill: { base: "#f0d79c", ink: "#c09a4a", scale: 0.16 },
  batt: { base: "#f2d89c", ink: "#c09a4a", scale: 0.14 },
  shingle: { base: "#a08070", ink: "#6b5346", scale: 0.05 },
  underlay: { base: "#bcc3cb", ink: "#8d949c", scale: 0.05 },
  siding: { base: "#c9d0c8", ink: "#8d968c", scale: 0.08 },
  metal: { base: "#7d8894", ink: "#4f5964", scale: 0.05 },
  soffit: { base: "#e4e7ea", ink: "#8b939b", scale: 0.05 },
  foam: { base: "#a8dccd", ink: "#5fa392", scale: 0.07 },
};
const hatchCache = {};
function hatchTexture(kind) {
  if (kind in hatchCache) return hatchCache[kind];
  if (typeof document === "undefined") return (hatchCache[kind] = null);
  const H = SECTION[kind], N = 128;
  const c = document.createElement("canvas"); c.width = c.height = N;
  const g = c.getContext("2d");
  let seed = 11;
  const rnd = () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; };
  g.fillStyle = H.base; g.fillRect(0, 0, N, N);
  g.strokeStyle = H.ink; g.fillStyle = H.ink; g.lineWidth = 1.6;
  if (kind === "wood") {
    g.lineWidth = 1.3;
    for (let k = 0; k < 7; k++) { g.beginPath(); g.arc(N * 0.15, N * 1.1, 22 + k * 19, 0, Math.PI * 2); g.stroke(); }
  } else if (kind === "osb") {
    for (let i = 0; i < 26; i++) { const x = rnd() * N, y = rnd() * N, a = rnd() * 3; g.beginPath(); g.moveTo(x, y); g.lineTo(x + 16 * Math.cos(a), y + 6 * Math.sin(a)); g.stroke(); }
  } else if (kind === "gypsum") {
    for (let i = 0; i < 60; i++) { g.beginPath(); g.arc(rnd() * N, rnd() * N, 0.9 + rnd(), 0, Math.PI * 2); g.fill(); }
  } else if (kind === "fill") {
    // loose-fill insulation: small curls
    g.lineWidth = 1.5;
    for (let i = 0; i < 30; i++) { g.beginPath(); g.arc(rnd() * N, rnd() * N, 3 + rnd() * 4, rnd() * 3, rnd() * 3 + 3.5); g.stroke(); }
  } else if (kind === "batt") {
    g.lineWidth = 2; g.beginPath();
    for (let k = 0; k <= 64; k++) { const t = k / 64, a = t * Math.PI * 8; g.lineTo(N / 2 + Math.cos(a) * N * 0.36, t * N + Math.sin(a) * 6); }
    g.stroke();
  } else if (kind === "shingle") {
    g.fillStyle = "#c2a797";
    for (let i = 0; i < 70; i++) { g.beginPath(); g.arc(rnd() * N, rnd() * N, 1.2, 0, Math.PI * 2); g.fill(); }
  } else if (kind === "siding" || kind === "metal" || kind === "underlay") {
    for (let y = 0; y < N; y += 32) { g.beginPath(); g.moveTo(0, y); g.lineTo(N, y + 8); g.stroke(); }
  } else if (kind === "soffit") {
    for (let x = 6; x < N; x += 16) { g.fillRect(x, 0, 5, N); }
  } else if (kind === "foam") {
    for (let i = 0; i < 40; i++) { g.beginPath(); g.arc(rnd() * N, rnd() * N, 2 + rnd() * 2, 0, Math.PI * 2); g.stroke(); }
  }
  const t = new THREE.CanvasTexture(c);
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.colorSpace = THREE.SRGBColorSpace;
  t.repeat.set(1 / H.scale, 1 / H.scale);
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

// An extruded section: the polygon [x, y] runs from Z z0 to Z z1. The two ends get the cap material (the section
// shading), the long faces the side material.
function prismGeo(pts, z0, z1) {
  const g = new THREE.ExtrudeGeometry(new THREE.Shape(pts.map(([x, y]) => new THREE.Vector2(x, y))), { depth: z1 - z0, bevelEnabled: false, steps: 1, curveSegments: 4 });
  g.translate(0, 0, z0);
  return g;
}
function prism(pts, z0, z1, capMat, sideMat, edge = 30) {
  const m = new THREE.Mesh(prismGeo(pts, z0, z1), [capMat, sideMat]);
  m.castShadow = true; m.receiveShadow = true;
  if (edge) addArchitecturalEdges(m, edge);
  return m;
}
function setGeo(mesh, geo) {
  mesh.geometry.dispose();
  mesh.geometry = geo;
  for (const c of mesh.children) if (c.isLineSegments) { c.geometry.dispose(); c.geometry = new THREE.EdgesGeometry(geo, 30); }
}
// [a, b] pieces of the run x0 to x1, each no longer than max
function chunks(x0, x1, max) {
  const n = Math.max(1, Math.ceil((x1 - x0) / max - 1e-6));
  return Array.from({ length: n }, (_, i) => [x0 + ((x1 - x0) * i) / n, x0 + ((x1 - x0) * (i + 1)) / n]);
}
const rect = (x0, x1, y0, y1) => [[x0, y0], [x1, y0], [x1, y1], [x0, y1]];
// a band between two sloping lines from x0 to x1
const band = (x0, x1, lo, hi) => [[x0, lo(x0)], [x1, lo(x1)], [x1, hi(x1)], [x0, hi(x0)]];
// a section face in the plane X = XR, facing +X (the cut at the ridge), corners [z, y]
function rightFace(z0, z1, y0, y1, kind) {
  const g = new THREE.PlaneGeometry(z1 - z0, y1 - y0);
  g.rotateY(Math.PI / 2);
  const uv = g.attributes.uv;
  for (let i = 0; i < uv.count; i++) uv.setXY(i, uv.getX(i) * (z1 - z0) + z0, uv.getY(i) * (y1 - y0) + y0);
  const m = new THREE.Mesh(g, sectionMat(kind, true));
  m.position.set(XR + 0.002, (y0 + y1) / 2, (z0 + z1) / 2);
  return m;
}
function tubeMesh(pts, r, mat, n = 40) {
  const curve = new THREE.CatmullRomCurve3(pts.map((p) => new THREE.Vector3(p[0], p[1], p[2])), false, "catmullrom", 0.5);
  const m = new THREE.Mesh(new THREE.TubeGeometry(curve, n, r, 14, false), mat);
  m.castShadow = true;
  return m;
}
function cyl(r0, r1, h, at, mat, axis = "y", seg = 24, open = false) {
  const g = new THREE.CylinderGeometry(r0, r1, h, seg, 1, open);
  if (axis === "x") g.rotateZ(Math.PI / 2);
  if (axis === "z") g.rotateX(Math.PI / 2);
  const m = new THREE.Mesh(g, mat);
  m.position.set(at[0], at[1], at[2]);
  m.castShadow = true;
  return m;
}
const group = (name) => { const g = new THREE.Group(); g.name = "part_" + name; return g; };

/* ------------------------------------------------------------------ heat colours */
const cA = new THREE.Color(), cB = new THREE.Color();
function tempColor(t, out) {
  // square-root scale, so temperatures near 0 C already show a clear tint; colours given in sRGB
  if (t > 0.05) {
    cA.setRGB(1.0, 0.86, 0.5, THREE.SRGBColorSpace); cB.setRGB(0.93, 0.33, 0.08, THREE.SRGBColorSpace);
    return out.copy(cA).lerp(cB, Math.sqrt(Math.min(1, t / 21)));
  }
  cA.setRGB(0.88, 0.84, 1.0, THREE.SRGBColorSpace); cB.setRGB(0.42, 0.22, 0.82, THREE.SRGBColorSpace);
  return out.copy(cA).lerp(cB, Math.sqrt(Math.min(1, -t / 30)));
}
// A grid over [xs] columns between bottom(x) and top(x), in the plane Z z, with a colour per vertex.
function gridGeo(xs, bottom, top, rows, z) {
  const n = xs.length, pos = new Float32Array(n * (rows + 1) * 3), col = new Float32Array(n * (rows + 1) * 3);
  const idx = [];
  for (let i = 0; i < n; i++) for (let j = 0; j <= rows; j++) {
    const k = i * (rows + 1) + j, y0 = bottom(xs[i]), y1 = top(xs[i]);
    pos.set([xs[i], y0 + ((y1 - y0) * j) / rows, z], k * 3);
    if (i < n - 1 && j < rows) { const a = k, b = k + rows + 1; idx.push(a, b, b + 1, a, b + 1, a + 1); }
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute("position", new THREE.BufferAttribute(pos, 3));
  g.setAttribute("color", new THREE.BufferAttribute(col, 3));
  g.setIndex(idx);
  g.userData = { xs, rows };
  return g;
}
const linspace = (a, b, n) => Array.from({ length: n }, (_, i) => a + ((b - a) * i) / (n - 1));
const tmpC = new THREE.Color();
function paint(geo, tempAt) {
  const { xs, rows } = geo.userData, col = geo.attributes.color;
  for (let i = 0; i < xs.length; i++) for (let j = 0; j <= rows; j++) {
    tempColor(tempAt(xs[i], j / rows), tmpC);
    col.setXYZ(i * (rows + 1) + j, tmpC.r, tmpC.g, tmpC.b);
  }
  col.needsUpdate = true;
}

// The top of the shingles: courses that run along the eave, with staggered slots between the tabs. The texture
// follows world units on the sloping faces (u along X, v along Z).
function shingleTexture() {
  if (typeof document === "undefined") return null;
  const N = 128, c = document.createElement("canvas"); c.width = c.height = N;
  const g = c.getContext("2d");
  let seed = 7;
  const rnd = () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; };
  g.fillStyle = "#a08070"; g.fillRect(0, 0, N, N);
  for (let i = 0; i < 500; i++) { g.fillStyle = rnd() > 0.5 ? "#b39485" : "#8d6f60"; g.fillRect(rnd() * N, rnd() * N, 2, 2); }
  g.fillStyle = "#6b5346";
  for (const [u, off] of [[0, 0], [N / 2, N / 4]]) {
    g.fillRect(u, 0, 3, N);
    for (let v = off; v < N; v += N / 2) g.fillRect(u, v, N / 2, 2);
  }
  const t = new THREE.CanvasTexture(c);
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.colorSpace = THREE.SRGBColorSpace;
  t.repeat.set(1 / 0.3, 1 / 0.6);
  return t;
}

// the depth ruler: a band for each 100 mm, alternating, with the depth written on it
function rulerTexture() {
  if (typeof document === "undefined") return null;
  const W = 96, H = 595, c = document.createElement("canvas"); c.width = W; c.height = H;
  const g = c.getContext("2d");
  const py = (mm) => H - (mm / 620) * H;
  g.fillStyle = "#fff8d8"; g.fillRect(0, 0, W, H);
  for (let k = 0; k < 6; k++) {
    g.fillStyle = k % 2 ? "#fff8d8" : "#f2b632";
    g.fillRect(0, py((k + 1) * 100), W, py(k * 100) - py((k + 1) * 100));
  }
  g.fillStyle = "#1d2330";
  for (let mm = 0; mm <= 600; mm += 50) g.fillRect(0, py(mm) - (mm % 100 ? 1 : 2.5), mm % 100 ? W * 0.4 : W, mm % 100 ? 2 : 5);
  g.font = "bold 40px sans-serif"; g.textAlign = "center"; g.textBaseline = "middle";
  for (let k = 1; k <= 6; k++) {
    g.fillStyle = "#fff8d8"; g.fillRect(8, py(k * 100) - 19, W - 16, 38);
    g.fillStyle = "#1d2330"; g.fillText(String(k * 100), W / 2, py(k * 100) + 2, W - 20);
  }
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

/* ------------------------------------------------------------------ the scene */
export function mount(canvas, ctx = {}) {
  const stage = createStudioStage(canvas, {
    theme: ctx.theme === "dark" ? "dark" : "light",
    frustumSize: 3.4,
    cameraPresets: CAMERA_PRESETS,
    initialCamera: "hero",
    pixelRatioCap: 2,
  });
  const base = baseMount({ y: ROOM - 0.02, radius: 2.6 });
  base.position.x = 1.45; base.position.z = -0.7;
  stage.root.add(base);
  let theme = ctx.theme === "dark" ? "dark" : "light";

  const shingleMap = shingleTexture();
  const M = {
    wood: natural(COLOUR.wood), osb: natural(COLOUR.osb), gypsum: natural(COLOUR.gypsum), fill: natural(COLOUR.fill, { roughness: 1 }),
    shingle: natural(shingleMap ? 0xffffff : COLOUR.shingle, { map: shingleMap }), underlay: natural(COLOUR.underlay), siding: natural(COLOUR.siding),
    alu: natural(COLOUR.alu), batt: natural(COLOUR.batt), woodDark: natural(0xd0b383),
  };

  /* ---------------------------------------------------------------- outside wall and the partition wall below the ceiling */
  const wall = group("wall");
  {
    wall.add(prism(rect(0, 0.14, ROOM, -0.076), ZB, 0, sectionMat("batt"), M.batt));
    wall.add(prism(rect(0, 0.14, -0.076, -0.038), ZB, 0, sectionMat("wood"), M.wood));
    wall.add(prism(rect(0, 0.14, -0.038, 0), ZB, 0, sectionMat("wood"), M.wood));
    wall.add(prism(rect(0.14, 0.156, ROOM, -DW), ZB, 0, sectionMat("gypsum"), M.gypsum));
    wall.add(prism(rect(-0.012, 0, ROOM, 0), ZB, 0, sectionMat("osb"), M.osb));
    wall.add(prism(rect(-0.032, -0.012, ROOM, -0.2), ZB, 0, sectionMat("siding"), M.siding));
    // partition wall: double top plate, studs, and drywall on the far side only
    wall.add(prism(rect(PART.x0, PART.x1, -0.076, -0.038), ZB, 0, sectionMat("wood"), M.wood));
    wall.add(prism(rect(PART.x0, PART.x1, -0.038, 0), ZB, 0, sectionMat("wood"), M.wood));
    for (const z of [-0.06, -0.7, -1.3]) wall.add(prism(rect(PART.x0, PART.x1, ROOM, -0.076), z - 0.019, z + 0.019, M.woodDark, M.woodDark));
    wall.add(prism(rect(PART.x0 - 0.016, PART.x0, ROOM, -DW), ZB, 0, sectionMat("gypsum"), M.gypsum));
  }
  stage.registerPart("wall", wall, { anchor: [0.07, -0.42, 0.002], accent: "gold" });

  /* ---------------------------------------------------------------- the ceiling drywall, with its holes */
  const ceiling = group("ceiling");
  {
    const C = (x0, x1, z1 = 0) => ceiling.add(prism(rect(x0, x1, -DW, 0), ZB, z1, sectionMat("gypsum"), M.gypsum));
    C(0.14, LIGHT.x - LIGHT.r);
    C(LIGHT.x - LIGHT.r, LIGHT.x + LIGHT.r, -LIGHT.r);
    C(LIGHT.x + LIGHT.r, FAN.x0 + 0.02);
    C(FAN.x0 + 0.02, FAN.x1 - 0.02, FAN.zb + 0.02);
    C(FAN.x1 - 0.02, PART.x0);
    C(PART.x1, HATCH.x0);
    C(HATCH.x0, HATCH.x1, HATCH.zb);
    C(HATCH.x1, XR);
    ceiling.add(rightFace(ZB, 0, -DW, 0, "gypsum"));
  }
  stage.registerPart("ceiling", ceiling, { anchor: [3.3, 0.001, -0.2], accent: "gold" });

  /* ---------------------------------------------------------------- the poly air and vapour barrier, on top of the drywall */
  const polyMat = natural(COLOUR.poly, { roughness: 0.25, transparent: true, opacity: 0.8, depthWrite: false });
  const poly = group("poly"), peelPoly = group("peel_poly");
  {
    const P = (x0, x1, z0 = ZB, z1 = 0, into = poly) => into.add(prism(rect(x0, x1, 0, POLY), z0, z1, polyMat, polyMat, 0));
    P(0.14, LIGHT.x - LIGHT.r);
    P(LIGHT.x - LIGHT.r, LIGHT.x + LIGHT.r, ZB, -LIGHT.r);
    P(LIGHT.x + LIGHT.r, FAN.x0);
    P(FAN.x0, FAN.x1, ZB, FAN.zb);
    P(FAN.x1, HATCH.bx0);
    P(HATCH.bx0, HATCH.bx1, ZB, HATCH.bz);
    P(HATCH.bx1, PIT.px0);
    P(PIT.px0, XR, ZB, PIT.pzb);
    P(PIT.px0, XR, PIT.pzb, 0, peelPoly);
  }
  stage.registerPart("poly", poly, { anchor: [3.1, POLY + 0.001, -0.2], accent: "teal" });
  stage.registerPart("peel_poly", peelPoly, { anchor: [3.3, POLY + 0.001, -0.2], accent: "teal" });

  /* ---------------------------------------------------------------- roof trusses */
  const trusses = group("trusses");
  {
    // a web from the bottom chord (top at y 0.089) at xb up to the top chord's underside at xt
    const web = (xb, xt) => {
      const p0 = new THREE.Vector2(xb, 0.089), p1 = new THREE.Vector2(xt, yRu(xt));
      const d = p1.clone().sub(p0).normalize(), n = new THREE.Vector2(-d.y, d.x).multiplyScalar(0.0445);
      const hit = (p, lineY) => {
        let lo = -2, hi = 2;
        for (let k = 0; k < 40; k++) { const mid = (lo + hi) / 2, q = p.clone().addScaledVector(d, mid); if ((q.y - lineY(q.x)) * Math.sign(d.y) > 0) hi = mid; else lo = mid; }
        return p.clone().addScaledVector(d, (lo + hi) / 2);
      };
      const a = p0.clone().add(n), b = p0.clone().sub(n);
      return [hit(a, () => 0.089), hit(b, () => 0.089), hit(b, yRu), hit(a, yRu)].map((v) => [v.x, v.y]);
    };
    for (const z of TRUSS_Z) {
      const z0 = z - TT / 2, z1 = z + TT / 2;
      // the top chord, drawn in lengths so each piece keeps a tight outline
      for (const [a, b] of chunks(XF1, XR, 0.7)) trusses.add(prism(band(a, b, yRu, ySu), z0, z1, M.wood, M.wood, 0));
      trusses.add(prism(rect(0, XR, 0, 0.089), z0, z1, M.wood, M.wood));
      trusses.add(prism(web(2.27, 1.7), z0, z1, M.wood, M.wood));
      trusses.add(prism(web(2.27, 3.22), z0, z1, M.wood, M.wood));
      trusses.add(rightFace(z0, z1, yRu(XR), ySu(XR), "wood"));
      trusses.add(rightFace(z0, z1, 0, 0.089, "wood"));
    }
  }
  stage.registerPart("trusses", trusses, { anchor: [3.3, 0.089, TRUSS_Z[0] + 0.01], accent: "gold" });

  /* ---------------------------------------------------------------- the depth ruler, stapled to the first truss */
  const ruler = group("ruler");
  {
    const tex = rulerTexture();
    const rm = new THREE.MeshBasicMaterial({ color: 0xffffff, map: tex });
    rm.userData.lockColor = true;
    const strip = new THREE.Mesh(new THREE.PlaneGeometry(RULER.x1 - RULER.x0, RULER.top), rm);
    strip.position.set((RULER.x0 + RULER.x1) / 2, RULER.top / 2, RULER.z);
    strip.userData.keepDark = true;
    ruler.add(strip);
    // staples at the bottom chord and the top chord
    const sm = equip(0x8d949c, { metalness: 0.5 });
    for (const y of [0.05, RULER.top - 0.03]) {
      const st = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.008, 0.006), sm);
      st.position.set((RULER.x0 + RULER.x1) / 2, y, RULER.z + 0.003);
      ruler.add(st);
    }
  }
  stage.registerPart("ruler", ruler, { anchor: [RULER.x1 - 0.01, 0.56, RULER.z + 0.002], accent: "orange" });

  /* ---------------------------------------------------------------- loose-fill insulation, rebuilt when the depth changes */
  const insulation = group("insulation"), peelIns = group("peel_insulation");
  const insTop = (T) => (x) => Math.max(0.02, Math.min(T, yB(x) - 0.004));
  // the section of the fill from x0 to x1, thinning under the baffle near the eave
  function fillPoly(x0, x1, T) {
    const top = insTop(T), xk = (T + 0.004 - 0.134) / S;
    const pts = [[x0, 0], [x1, 0], [x1, top(x1)]];
    if (xk > x0 + 1e-4 && xk < x1 - 1e-4) pts.push([xk, top(xk)]);
    pts.push([x0, top(x0)]);
    return pts;
  }
  // [x0, x1, z0, z1, 1 for the pit piece, 1 for the piece that becomes the low spot on the what goes wrong step]
  const FILL = [
    [EAVE, LIGHT.gx0, TRUSS_Z[0], 0], [LIGHT.gx0, LIGHT.gx1, TRUSS_Z[0], LIGHT.gz], [LIGHT.gx1, FAN.x0, TRUSS_Z[0], 0],
    [FAN.x0, FAN.x1, TRUSS_Z[0], FAN.zb], [FAN.x1, HATCH.bx0, TRUSS_Z[0], 0], [HATCH.bx0, HATCH.bx1, TRUSS_Z[0], HATCH.bz],
    [HATCH.bx1, PIT.x0, TRUSS_Z[0], 0, 0, 1],
    [EAVE, PIT.x0, PIT.zb, TRUSS_Z[0]], [EAVE, XR, ZB, PIT.zb],
    [PIT.x0, XR, PIT.zb, 0, 1, 1],
  ];
  const T0 = 0.15;
  const fillMeshes = FILL.map(([x0, x1, z0, z1, peel]) => {
    const m = prism(fillPoly(x0, x1, T0), z0, z1, sectionMat("fill"), M.fill);
    (peel ? peelIns : insulation).add(m);
    return m;
  });
  const insRight = rightFace(ZB, PIT.zb, 0, T0, "fill"); insulation.add(insRight);
  const peelRight = rightFace(PIT.zb, 0, 0, T0, "fill"); peelIns.add(peelRight);
  let fillKey = "";
  function setInsulation(T, lowScale) {
    const key = T.toFixed(4) + "|" + lowScale;
    if (key === fillKey) return;
    fillKey = key;
    FILL.forEach(([x0, x1, z0, z1, , low], i) => setGeo(fillMeshes[i], prismGeo(fillPoly(x0, x1, low ? T * lowScale : T), z0, z1)));
    insRight.scale.y = T / T0; insRight.position.y = T / 2;
    peelRight.scale.y = (T * lowScale) / T0; peelRight.position.y = (T * lowScale) / 2;
  }
  stage.registerPart("insulation", insulation, { anchor: [1.9, 0.07, 0.002], accent: "orange" });
  stage.registerPart("peel_insulation", peelIns, { anchor: [3.2, 0.07, 0.002], accent: "orange" });

  /* ---------------------------------------------------------------- baffles, one in each space between trusses */
  const baffleMat = equip(COLOUR.baffle, { roughness: 0.8, metalness: 0 });
  const baffleProf = [[0, 0], [BAF.t, 0], [BAF.t, yB(BAF.t)], [BAF.x1, yB(BAF.x1)], [BAF.x1, yB(BAF.x1) + BAF.t], [0, yB(0) + BAF.t]];
  const baffleFront = group("baffle_front"), baffle = group("baffle");
  baffleFront.add(prism(baffleProf, TRUSS_Z[0] + TT / 2, 0, baffleMat, baffleMat));
  for (const [z0, z1] of [[TRUSS_Z[1] + TT / 2, TRUSS_Z[0] - TT / 2], [ZB, TRUSS_Z[1] - TT / 2]]) baffle.add(prism(baffleProf, z0, z1, baffleMat, baffleMat));
  stage.registerPart("baffle_front", baffleFront, { anchor: [0.8, yB(0.8) + BAF.t / 2, 0.002], accent: "cobalt" });
  stage.registerPart("baffle", baffle, { anchor: [0.1, yB(0.1) + BAF.t, -0.8], accent: "cobalt" });

  // what goes wrong: no baffle in the front space, and insulation pushed into the eave right up to the roof deck
  const blockage = group("blockage");
  blockage.add(prism([[EAVE, 0], [1.0, 0], [1.0, 0.12], [0.9, 0.24], [0.76, 0.4], [0.62, ySu(0.62) - 0.003], [EAVE, ySu(EAVE) - 0.003]], TRUSS_Z[0] + TT / 2, 0.003, sectionMat("fill"), M.fill));
  blockage.add(prism([[-0.34, -0.188], [-0.013, -0.188], [-0.013, ySu(-0.013) - 0.003], [-0.34, ySu(-0.34) - 0.003]], TRUSS_Z[0] + TT / 2, 0.003, sectionMat("fill"), M.fill));
  blockage.add(prism([[-0.013, 0.001], [EAVE, 0.001], [EAVE, ySu(EAVE) - 0.003], [-0.013, ySu(-0.013) - 0.003]], TRUSS_Z[0] + TT / 2, 0.003, sectionMat("fill"), M.fill, 0));
  stage.registerPart("blockage", blockage, { anchor: [0.3, 0.24, 0.005], accent: "ember" });

  /* ---------------------------------------------------------------- roof deck, underlay and shingles, each with a strip that peels back at the eave */
  const deck = group("deck"), peelDeck = group("peel_deck"), underlay = group("underlay"), peelUnderlay = group("peel_underlay");
  const shingles = group("shingles"), peelShingles = group("peel_shingles");
  {
    // long runs are drawn in lengths of 0.7 m or less
    const L = (into, x0, x1, lo, hi, cap, mat, z1 = 0) => { for (const [a, b] of chunks(x0, x1, 0.7)) into.add(prism(band(a, b, lo, hi), ZB, z1, sectionMat(cap), mat, cap === "osb" ? 30 : 0)); };
    L(peelDeck, XF0, PEEL.deck, ySu, ySh, "osb", M.osb);
    L(deck, PEEL.deck, VENT.t0, ySu, ySh, "osb", M.osb);
    L(deck, VENT.t0, VENT.t1, ySu, ySh, "osb", M.osb, VENT.zt);
    L(deck, VENT.t1, XR, ySu, ySh, "osb", M.osb);
    deck.add(rightFace(ZB, 0, ySu(XR), ySh(XR), "osb"));
    L(peelUnderlay, XF0, PEEL.underlay, ySh, yUl, "underlay", M.underlay);
    L(underlay, PEEL.underlay, VENT.t0, ySh, yUl, "underlay", M.underlay);
    L(underlay, VENT.t0, VENT.t1, ySh, yUl, "underlay", M.underlay, VENT.zt);
    L(underlay, VENT.t1, XR, ySh, yUl, "underlay", M.underlay);
    underlay.add(rightFace(ZB, 0, ySh(XR), yUl(XR), "underlay"));
    L(peelShingles, XE, PEEL.shingles, yUl, yT, "shingle", M.shingle);
    L(shingles, PEEL.shingles, VENT.t0, yUl, yT, "shingle", M.shingle);
    L(shingles, VENT.t0, VENT.t1, yUl, yT, "shingle", M.shingle, VENT.zt);
    L(shingles, VENT.t1, XR, yUl, yT, "shingle", M.shingle);
    shingles.add(rightFace(ZB, 0, yUl(XR), yT(XR), "shingle"));
  }
  // nail tips poking through the underside of the deck, and frost on them
  const nailPts = [];
  for (const z of [-0.12, -0.3, -0.78, -1.3]) for (let x = 1.3; x <= 3.3; x += 0.25) nailPts.push([x + (z === -0.3 ? 0.12 : 0), z]);
  const frost = group("frost");
  {
    const ng = new THREE.CylinderGeometry(0.004, 0.004, 0.035, 6); ng.translate(0, -0.0175, 0);
    const nails = new THREE.InstancedMesh(ng, equip(COLOUR.nail, { metalness: 0.6 }), nailPts.length);
    const frosts = new THREE.InstancedMesh(new THREE.SphereGeometry(0.02, 10, 8), basic(COLOUR.frost), nailPts.length);
    const mtx = new THREE.Matrix4();
    nailPts.forEach(([x, z], i) => {
      mtx.makeTranslation(x, ySu(x), z); nails.setMatrixAt(i, mtx);
      mtx.makeTranslation(x, ySu(x) - 0.032, z); frosts.setMatrixAt(i, mtx);
    });
    deck.add(nails);
    frost.add(frosts);
  }
  stage.registerPart("deck", deck, { anchor: [0.45, ySh(0.45), -0.3], accent: "gold" });
  stage.registerPart("peel_deck", peelDeck, { anchor: [0.0, ySh(0.0), -0.3], accent: "gold" });
  stage.registerPart("underlay", underlay, { anchor: [0.85, yUl(0.85), -0.3], accent: "teal" });
  stage.registerPart("peel_underlay", peelUnderlay, { anchor: [0.3, yUl(0.3), -0.3], accent: "teal" });
  stage.registerPart("shingles", shingles, { anchor: [1.4, yT(1.4), -0.9], accent: "ember" });
  stage.registerPart("peel_shingles", peelShingles, { anchor: [0.5, yT(0.5), -0.9], accent: "ember" });
  stage.registerPart("frost", frost, { anchor: [2.55, ySu(2.55) - 0.035, -0.12], accent: "cobalt" });

  /* ---------------------------------------------------------------- fascia and the perforated soffit */
  const soffit = group("soffit");
  {
    soffit.add(prism([[XF0, -0.215], [XF1, -0.215], [XF1, ySu(XF1)], [XF0, ySu(XF0)]], ZB, 0, sectionMat("wood"), M.wood));
    // the soffit panel in section: short pieces of metal with open holes between them
    const gm = equip(0x9aa6b2, { metalness: 0.3, roughness: 0.5 });
    const n = 11, x0 = XF1, x1 = -0.032, pitch = (x1 - x0) / n;
    for (let k = 0; k < n; k++) soffit.add(prism(rect(x0 + k * pitch + 0.008, x0 + (k + 1) * pitch - 0.008, -0.2, -0.188), ZB, 0, sectionMat("metal"), gm, 0));
    soffit.add(prism(rect(-0.032, -0.012, -0.2, -0.15), ZB, 0, sectionMat("wood"), M.wood));
  }
  stage.registerPart("soffit", soffit, { anchor: [-0.24, -0.194, 0.002], accent: "teal" });

  /* ---------------------------------------------------------------- roof vent near the ridge, cut in half by the front plane */
  const roofVent = group("roof_vent");
  {
    const vm = equip(COLOUR.vent, { metalness: 0.45, roughness: 0.45 });
    const cap = sectionMat("metal");
    const w = 0.008, fl = (x) => yT(x) + 0.005;
    roofVent.add(prism(band(VENT.x0 - 0.15, VENT.x0, yT, fl), -0.3, 0, cap, vm, 0));
    roofVent.add(prism(band(VENT.x1, VENT.x1 + 0.15, yT, fl), -0.3, 0, cap, vm, 0));
    roofVent.add(prism(band(VENT.x0, VENT.x1, yT, fl), -0.3, VENT.zb, cap, vm, 0));
    // body: the downslope wall stops short of the hood, leaving the outlet; the upslope and back walls carry the hood
    roofVent.add(prism([[VENT.x0, yT(VENT.x0)], [VENT.x0 + w, yT(VENT.x0 + w)], [VENT.x0 + w, VENT.top - 0.11], [VENT.x0, VENT.top - 0.11]], VENT.zb, 0, cap, vm));
    roofVent.add(prism([[VENT.x1 - w, yT(VENT.x1 - w)], [VENT.x1, yT(VENT.x1)], [VENT.x1, VENT.top], [VENT.x1 - w, VENT.top]], VENT.zb, 0, cap, vm));
    roofVent.add(prism([[VENT.x0, yT(VENT.x0)], [VENT.x1, yT(VENT.x1)], [VENT.x1, VENT.top], [VENT.x0, VENT.top]], VENT.zb, VENT.zb + w, cap, vm));
    const hx = VENT.x0 - 0.11;
    roofVent.add(prism([[hx + 0.008, VENT.top - 0.03], [VENT.x1 + 0.02, VENT.top], [VENT.x1 + 0.02, VENT.top + 0.024], [hx, VENT.top - 0.008], [hx, VENT.top - 0.065], [hx + 0.008, VENT.top - 0.065]], -0.2, 0, cap, vm));
    const scr = new THREE.Mesh(new THREE.BoxGeometry(VENT.t1 - VENT.t0, 0.005, -VENT.zt), equip(0x8d949c));
    scr.position.set((VENT.t0 + VENT.t1) / 2, ySu((VENT.t0 + VENT.t1) / 2) + 0.003, VENT.zt / 2); scr.rotation.z = Math.atan(S);
    roofVent.add(scr);
  }
  stage.registerPart("roof_vent", roofVent, { anchor: [VENT.x0 + 0.1, VENT.top + 0.012, -0.02], accent: "teal" });

  /* ---------------------------------------------------------------- recessed ceiling light, cut in half */
  const light = group("light");
  {
    const cm = equip(COLOUR.can, { metalness: 0.5, roughness: 0.4, side: THREE.DoubleSide });
    const can = new THREE.Mesh(new THREE.CylinderGeometry(LIGHT.r, LIGHT.r, LIGHT.top + DW, 32, 1, true, Math.PI / 2, Math.PI), cm);
    can.position.set(LIGHT.x, (LIGHT.top - DW) / 2, 0);
    light.add(can);
    const lid = new THREE.Mesh(new THREE.CircleGeometry(LIGHT.r, 32, Math.PI, Math.PI), cm);
    lid.rotation.x = Math.PI / 2; lid.position.set(LIGHT.x, LIGHT.top, 0);
    light.add(lid);
    const trim = new THREE.Mesh(new THREE.RingGeometry(LIGHT.r - 0.005, LIGHT.r + 0.03, 32, 1, Math.PI, Math.PI), equip(COLOUR.trim, { side: THREE.DoubleSide }));
    trim.rotation.x = Math.PI / 2; trim.position.set(LIGHT.x, -DW - 0.002, 0);
    light.add(trim);
    const bulb = new THREE.Mesh(new THREE.SphereGeometry(0.035, 16, 10, Math.PI, Math.PI), basic(0xffe6a8));
    bulb.position.set(LIGHT.x, 0.03, 0);
    light.add(bulb);
    const sock = new THREE.Mesh(new THREE.CylinderGeometry(0.018, 0.018, LIGHT.top - 0.065, 12, 1, false, Math.PI / 2, Math.PI), equip(0xd8d8d2));
    sock.position.set(LIGHT.x, 0.065 + (LIGHT.top - 0.065) / 2, 0);
    light.add(sock);
  }
  stage.registerPart("light", light, { anchor: [LIGHT.x, 0.1, -LIGHT.r + 0.001], accent: "orange" });

  /* ---------------------------------------------------------------- bathroom fan (box cut open), its duct and the roof hood */
  const fan = group("fan"), duct = group("duct"), ductLoose = group("duct_loose");
  const ductMat = equip(COLOUR.duct, { metalness: 0.35, roughness: 0.5 });
  const darkMouth = basic(0x23262d);
  {
    const fm = equip(COLOUR.fanBox, { metalness: 0.3, roughness: 0.5, side: THREE.DoubleSide });
    const w = 0.01;
    fan.add(prism(rect(FAN.x0, FAN.x0 + w, -DW, FAN.top), FAN.zb, 0, sectionMat("metal"), fm));
    fan.add(prism(rect(FAN.x1 - w, FAN.x1, -DW, FAN.top), FAN.zb, 0, sectionMat("metal"), fm));
    fan.add(prism(rect(FAN.x0, FAN.x1, FAN.top - w, FAN.top), FAN.zb, 0, sectionMat("metal"), fm));
    fan.add(prism(rect(FAN.x0, FAN.x1, -DW, FAN.top), FAN.zb, FAN.zb + w, fm, fm));
    // blower wheel and motor
    const wheelMat = equip(0x5b6570, { metalness: 0.3 });
    fan.add(cyl(0.062, 0.062, 0.11, [FAN.x0 + 0.1, 0.08, FAN.z], wheelMat, "z", 20));
    fan.add(cyl(0.028, 0.028, 0.04, [FAN.x0 + 0.1, 0.08, FAN.z + 0.07], equip(0xd9a441), "z", 14));
    // grille under the ceiling
    fan.add(prism(rect(FAN.x0 - 0.02, FAN.x1 + 0.02, -DW - 0.014, -DW), FAN.zb - 0.02, 0, sectionMat("metal"), equip(COLOUR.trim)));
    // duct collar on the side of the box
    fan.add(cyl(0.06, 0.06, 0.06, [FAN.x1 + 0.03, FAN.portY, FAN.z], fm, "x", 20));

    // the roof hood, sitting on the shingles; the duct comes up into it
    const hood = new THREE.Group();
    hood.position.set(HOOD.x, yT(HOOD.x), HOOD.z); hood.rotation.z = Math.atan(S);
    const hm = equip(COLOUR.vent, { metalness: 0.45, roughness: 0.45 });
    const box = (wx, wy, wz, at, mat = hm) => { const b = new THREE.Mesh(new THREE.BoxGeometry(wx, wy, wz), mat); b.position.set(at[0], at[1], at[2]); b.castShadow = true; addArchitecturalEdges(b, 30); hood.add(b); return b; };
    box(0.4, 0.006, 0.34, [0, 0.003, 0]);
    box(0.24, 0.1, 0.2, [0.02, 0.055, 0]);
    const mouth = new THREE.Mesh(new THREE.PlaneGeometry(0.16, 0.06), darkMouth);
    mouth.rotation.y = -Math.PI / 2; mouth.position.set(-0.101, 0.05, 0); mouth.userData.keepDark = true;
    hood.add(mouth);
    fan.add(hood);

    // the insulated duct, from the collar on the box up to the roof deck under the hood
    const top = [HOOD.x, ySu(HOOD.x) + 0.01, HOOD.z];
    duct.add(tubeMesh([[FAN.x1 + 0.04, FAN.portY, FAN.z], [FAN.x1 + 0.14, 0.13, FAN.z], [1.8, 0.45, FAN.z], [1.875, 0.9, FAN.z], top], 0.075, ductMat));
    // a collar where the duct meets the deck
    const ring = cyl(0.09, 0.09, 0.03, [HOOD.x - 0.006, ySu(HOOD.x) - 0.012, HOOD.z], equip(COLOUR.vent, { metalness: 0.4 }), "y", 20);
    ring.rotation.z = Math.atan(S);
    duct.add(ring);

    // what goes wrong: a duct that stops short of the roof, open to the attic
    const lt = [1.83, 0.86, FAN.z];
    ductLoose.add(tubeMesh([[FAN.x1 + 0.04, FAN.portY, FAN.z], [FAN.x1 + 0.14, 0.13, FAN.z], [1.78, 0.42, FAN.z], [1.82, 0.7, FAN.z], lt], 0.075, ductMat));
    const lm = new THREE.Mesh(new THREE.CircleGeometry(0.066, 20), darkMouth);
    lm.rotation.x = -Math.PI / 2; lm.position.set(lt[0], lt[1] + 0.002, lt[2]); lm.userData.keepDark = true;
    ductLoose.add(lm);
  }
  const plume = flowRibbon({
    curves: [
      [[1.83, 0.8, FAN.z], [1.84, 0.95, FAN.z], [1.9, ySu(1.9) - 0.07, FAN.z], [2.15, ySu(2.15) - 0.06, FAN.z], [2.5, ySu(2.5) - 0.05, FAN.z]],
      [[1.83, 0.8, FAN.z], [1.82, 0.95, FAN.z], [1.76, ySu(1.76) - 0.07, FAN.z], [1.6, ySu(1.6) - 0.05, FAN.z + 0.02], [1.45, ySu(1.45) - 0.04, FAN.z + 0.02]],
    ],
    radius: 0.04, color: WARM_DARK, speed: 0.35, particleCount: 22, opacity: 0.95,
  });
  ductLoose.add(plume.group);
  stage.registerPart("fan", fan, { anchor: [FAN.x0 + 0.1, 0.08, FAN.z + 0.09], accent: "orange" });
  stage.registerPart("duct", duct, { anchor: [1.86, 0.8, FAN.z + 0.075], accent: "teal" });
  stage.registerPart("duct_loose", ductLoose, { anchor: [1.83, 0.86, FAN.z + 0.07], accent: "ember" });

  /* ---------------------------------------------------------------- plumbing vent stack, up through the partition wall and the roof */
  const stack = group("stack");
  {
    const pm = equip(COLOUR.pipe, { roughness: 0.5 });
    const h = STACK.top - ROOM;
    stack.add(cyl(STACK.r, STACK.r, h, [STACK.x, ROOM + h / 2, STACK.z], pm, "y", 20, true));
    // the open top of the vent, and the cut end at the bottom of the drawing
    const mouthTop = new THREE.Mesh(new THREE.CircleGeometry(STACK.r - 0.006, 18), darkMouth);
    mouthTop.rotation.x = -Math.PI / 2; mouthTop.position.set(STACK.x, STACK.top - 0.003, STACK.z); mouthTop.userData.keepDark = true;
    stack.add(mouthTop);
    const rim = new THREE.Mesh(new THREE.RingGeometry(STACK.r - 0.006, STACK.r, 18), pm);
    rim.rotation.x = -Math.PI / 2; rim.position.set(STACK.x, STACK.top, STACK.z);
    stack.add(rim);
    // flashing boot on the shingles
    const boot = new THREE.Group();
    boot.position.set(STACK.x, yT(STACK.x), STACK.z);
    const bm = equip(0x9aa3ad, { metalness: 0.4, roughness: 0.5 });
    const fl = new THREE.Mesh(new THREE.BoxGeometry(0.3, 0.006, 0.26), bm);
    fl.rotation.z = Math.atan(S); fl.position.y = 0.004; addArchitecturalEdges(fl, 30);
    boot.add(fl);
    boot.add(cyl(STACK.r + 0.006, STACK.r + 0.05, 0.1, [0, 0.05, 0], equip(0x5b6570), "y", 20));
    stack.add(boot);
  }
  stage.registerPart("stack", stack, { anchor: [STACK.x + STACK.r, 0.85, STACK.z + 0.01], accent: "teal" });

  /* ---------------------------------------------------------------- attic hatch, cut in half */
  const hatch = group("hatch");
  {
    const hw = natural(0xd7bc8c);
    // boards round the opening hold the insulation back
    hatch.add(prism(rect(HATCH.bx0, HATCH.x0, -DW, HATCH.top), HATCH.bz, 0, sectionMat("wood"), hw));
    hatch.add(prism(rect(HATCH.x1, HATCH.bx1, -DW, HATCH.top), HATCH.bz, 0, sectionMat("wood"), hw));
    hatch.add(prism(rect(HATCH.x0, HATCH.x1, -DW, HATCH.top), HATCH.bz, HATCH.zb, hw, hw));
    // stops the panel rests on
    hatch.add(prism(rect(HATCH.x0, HATCH.x0 + 0.025, 0, 0.02), HATCH.zb, 0, sectionMat("wood"), hw));
    hatch.add(prism(rect(HATCH.x1 - 0.025, HATCH.x1, 0, 0.02), HATCH.zb, 0, sectionMat("wood"), hw));
    hatch.add(prism(rect(HATCH.x0 + 0.025, HATCH.x1 - 0.025, 0, 0.02), HATCH.zb, HATCH.zb + 0.025, hw, hw));
    // the panel, lying on the stops with gaps at its edges
    const pm = equip(COLOUR.hatch, { roughness: 0.8, metalness: 0 });
    hatch.add(prism(rect(HATCH.x0 + 0.035, HATCH.x1 - 0.035, 0.026, 0.05), HATCH.zb + 0.035, 0, pm, pm));
    // casing round the opening under the ceiling
    hatch.add(prism(rect(HATCH.x0 - 0.06, HATCH.x0, -DW - 0.014, -DW), HATCH.zb - 0.06, 0, sectionMat("wood"), hw));
    hatch.add(prism(rect(HATCH.x1, HATCH.x1 + 0.06, -DW - 0.014, -DW), HATCH.zb - 0.06, 0, sectionMat("wood"), hw));
  }
  stage.registerPart("hatch", hatch, { anchor: [(HATCH.x0 + HATCH.x1) / 2, 0.05, -0.15], accent: "orange" });

  /* ---------------------------------------------------------------- seals: only in the modern attic */
  const seals = group("seals");
  {
    const sm = equip(COLOUR.seal, { roughness: 0.9, metalness: 0 });
    sm.userData.keepDark = true;
    // weatherstripping between the stops and the panel, all the way round
    seals.add(prism(rect(HATCH.x0 + 0.004, HATCH.x0 + 0.03, 0.02, 0.05), HATCH.zb + 0.004, 0, sm, sm, 0));
    seals.add(prism(rect(HATCH.x1 - 0.03, HATCH.x1 - 0.004, 0.02, 0.05), HATCH.zb + 0.004, 0, sm, sm, 0));
    seals.add(prism(rect(HATCH.x0 + 0.03, HATCH.x1 - 0.03, 0.02, 0.05), HATCH.zb + 0.004, HATCH.zb + 0.03, sm, sm, 0));
    // rigid foam on top of the panel: the insulated lid
    const foam = natural(COLOUR.foam, { roughness: 0.7 });
    seals.add(prism(rect(HATCH.x0 + 0.012, HATCH.x1 - 0.012, 0.05, 0.25), HATCH.zb + 0.012, 0, sectionMat("foam"), foam));
    // airtight cover over the light, sealed to the ceiling
    const cover = equip(0x8aa0b4, { roughness: 0.7, metalness: 0, transparent: true, opacity: 0.55, side: THREE.DoubleSide });
    const t = 0.008, cx0 = LIGHT.gx0 + 0.012, cx1 = LIGHT.gx1 - 0.012, ch = 0.24, cz = LIGHT.gz + 0.012;
    seals.add(prism(rect(cx0, cx0 + t, POLY, ch), cz, 0, cover, cover, 0));
    seals.add(prism(rect(cx1 - t, cx1, POLY, ch), cz, 0, cover, cover, 0));
    seals.add(prism(rect(cx0, cx1, ch - t, ch), cz, 0, cover, cover, 0));
    seals.add(prism(rect(cx0, cx1, POLY, ch), cz, cz + t, cover, cover, 0));
    // sealant round the stack where it comes up through the top plate
    seals.add(cyl(STACK.r + 0.035, STACK.r + 0.035, 0.016, [STACK.x, 0.012, STACK.z], sm, "y", 20));
  }
  stage.registerPart("seals", seals, { anchor: [HATCH.x0 + 0.2, 0.25, -0.1], accent: "teal" });

  /* ---------------------------------------------------------------- what goes wrong: stains and an animal trail on the insulation */
  const stains = group("stains"), animals = group("animals");
  {
    const sm = basic(COLOUR.stain, { transparent: true, opacity: 0.9, depthWrite: false });
    sm.userData.baseOpacity = 0.9; sm.userData.baseTransparent = true;
    const blob = (cx, cz, rx, rz, seed) => {
      const pts = [];
      for (let i = 0; i < 22; i++) { const a = (i / 22) * Math.PI * 2, r = 1 + 0.2 * Math.sin(a * 3 + seed) + 0.1 * Math.cos(a * 5 + seed); pts.push(new THREE.Vector2(Math.cos(a) * rx * r, Math.sin(a) * rz * r)); }
      const g = new THREE.ShapeGeometry(new THREE.Shape(pts)); g.rotateX(-Math.PI / 2);
      const m = new THREE.Mesh(g, sm); m.position.set(cx, 0, cz); m.userData.keepDark = true; m.renderOrder = 3;
      stains.add(m);
    };
    blob(STACK.x + 0.02, -0.24, 0.15, 0.22, 1);
    blob(FAN.x0 + 0.14, FAN.zb - 0.1, 0.17, 0.09, 4);
    // a trampled trail with droppings beside it
    const trailPts = [[1.35, 0, -0.72], [1.7, 0, -0.86], [2.1, 0, -0.78], [2.5, 0, -0.9], [2.9, 0, -0.82]];
    const trail = tubeMesh(trailPts, 0.05, natural(0xc9a763, { roughness: 1 }), 30);
    trail.scale.y = 0.12;
    animals.add(trail);
    const pg = new THREE.SphereGeometry(0.014, 8, 6);
    const pellets = new THREE.InstancedMesh(pg, equip(COLOUR.pellet), 16);
    const d = new THREE.Object3D();
    for (let i = 0; i < 16; i++) {
      const t = i / 15, x = 1.4 + 1.45 * t, z = -0.8 + 0.07 * Math.sin(i * 2.4) + (i % 2 ? 0.09 : -0.09);
      d.position.set(x, 0.01, z); d.scale.set(1.6, 0.8, 1); d.rotation.y = i; d.updateMatrix(); pellets.setMatrixAt(i, d.matrix);
    }
    pellets.userData.keepDark = true;
    animals.add(pellets);
  }
  stage.registerPart("stains", stains, { anchor: [STACK.x + 0.03, 0.002, -0.12], accent: "ember" });
  stage.registerPart("animals", animals, { anchor: [2.1, 0.01, -0.78], accent: "ember" });

  /* ---------------------------------------------------------------- heat colours on the cut face of the insulation */
  const heatMap = group("heat_map");
  const hmMat = new THREE.MeshBasicMaterial({ color: 0xffffff, vertexColors: true, transparent: true, opacity: 0.92, side: THREE.DoubleSide, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -6, polygonOffsetUnits: -6 });
  hmMat.userData.lockColor = true; hmMat.userData.baseOpacity = 0.92; hmMat.userData.baseTransparent = true;
  const HZ = 0.004;
  const heatRanges = [[EAVE, LIGHT.gx0], [LIGHT.gx1, FAN.x0], [FAN.x1, HATCH.bx0], [HATCH.bx1, XR]];
  const heatGrid = (i, T) => gridGeo(linspace(heatRanges[i][0], heatRanges[i][1], i === 0 ? 16 : 6), () => 0, insTop(T), 6, HZ);
  const heatMeshes = heatRanges.map((_, i) => { const m = new THREE.Mesh(heatGrid(i, T0), hmMat); m.renderOrder = 2; heatMap.add(m); return m; });
  stage.registerPart("heat_map", heatMap, { anchor: [1.0, 0.07, HZ], accent: "ember" });

  /* ---------------------------------------------------------------- flows */
  // outdoor air: up through the soffit, along the baffle channel, across the attic and out of the roof vent
  const ventAir = group("vent_air");
  const chan = (x) => (yB(x) + BAF.t + ySu(x)) / 2;
  const VX = (VENT.x0 + VENT.x1) / 2;
  const ventCurve = (dx, dz) => [
    [-0.25 + dx, -0.42, ZF + dz], [-0.25 + dx, -0.22, ZF + dz], [-0.22 + dx, -0.1, ZF + dz], [-0.1 + dx * 0.5, chan(-0.1) - 0.01, ZF + dz], [0.02, chan(0.02), ZF + dz],
    [0.6, chan(0.6), ZF + dz], [1.1, chan(1.1), ZF + dz], [1.5 + dx, ySu(1.5) - 0.07 - dx * 0.4, ZF + dz], [2.2 + dx, ySu(2.2) - 0.08 - dx * 0.4, ZF + dz],
    [2.8 + dx * 0.5, ySu(2.8) - 0.08 - dx * 0.3, ZF + dz], [VX - 0.05 + dx * 0.2, ySu(VX - 0.05) - 0.04, ZF + dz], [VX + dx * 0.1, ySu(VX) + 0.02, ZF + dz], [VX + dx * 0.1, VENT.top - 0.17, ZF + dz],
    [VX - 0.05, VENT.top - 0.065, ZF + dz], [VX - 0.18, VENT.top - 0.065 + dx * 0.1, ZF + dz], [VX - 0.32, VENT.top - 0.03 + dx * 0.2, ZF + dz], [VX - 0.48, VENT.top + 0.07 + dx * 0.2, ZF + dz],
  ];
  const ventRibbon = flowRibbon({ curves: [ventCurve(0, 0), ventCurve(0.12, 0.008)], radius: 0.022, color: FLOW.freshAir, speed: 0.32, particleCount: 34, opacity: 0.9 });
  ventAir.add(ventRibbon.group);
  stage.registerPart("vent_air", ventAir, { anchor: [0.6, chan(0.6), ZF], accent: "teal" });

  // warm, moist house air: up through the light and round the hatch panel, rising under the roof deck to the vent
  const leakAir = group("leak_air");
  const under = (x, d) => ySu(x) - d;
  const leakCurves = [
    [[LIGHT.x, -0.42, ZF], [LIGHT.x, -0.1, ZF], [LIGHT.x, 0.14, ZF], [LIGHT.x + 0.03, 0.28, ZF], [0.95, yB(0.95) - 0.07, ZF], [1.3, under(1.3, 0.17), ZF], [2.0, under(2.0, 0.19), ZF], [2.7, under(2.7, 0.19), ZF], [VX - 0.12, under(VX - 0.12, 0.1), ZF], [VX - 0.03, ySu(VX - 0.03) + 0.02, ZF]],
    [[HATCH.x0 + 0.017, -0.42, ZF], [HATCH.x0 + 0.017, -0.05, ZF], [HATCH.x0 + 0.02, 0.1, ZF], [HATCH.x0 + 0.06, 0.5, ZF], [2.55, 0.95, ZF], [2.85, under(2.85, 0.28), ZF], [VX - 0.02, under(VX - 0.02, 0.12), ZF], [VX + 0.02, ySu(VX + 0.02) + 0.02, ZF]],
    [[HATCH.x1 - 0.017, -0.42, ZF], [HATCH.x1 - 0.017, -0.05, ZF], [HATCH.x1 - 0.02, 0.1, ZF], [HATCH.x1 - 0.03, 0.55, ZF], [2.95, 1.1, ZF], [VX + 0.03, under(VX + 0.03, 0.2), ZF], [VX + 0.05, ySu(VX + 0.05) + 0.01, ZF]],
  ];
  const leakRibbon = flowRibbon({ curves: leakCurves, radius: 0.03, color: WARM_DARK, speed: 0.3, particleCount: 40, opacity: 0.95 });
  leakAir.add(leakRibbon.group);
  stage.registerPart("leak_air", leakAir, { anchor: [HATCH.x0 + 0.06, 0.5, ZF], accent: "ember" });

  /* ---------------------------------------------------------------- per-frame updates */
  const num = (v, f) => (Number.isFinite(Number(v)) ? Number(v) : f);
  let currentStep = null, heatKey = "", T = T0;
  const onFill = [stains, animals];

  const handle = sceneHandle(stage, (d, sim) => {
    const tab = currentStep?.tab || "";
    T = Math.max(0.05, Math.min(0.6, num(sim.depthMm, 150) / 1000));
    setInsulation(T, tab === "Problems" ? 0.4 : 1);
    onFill.forEach((g) => { g.position.y = T + 0.004; });
    seals.userData.hiddenBySim = sim.variant !== "modern";

    // heat colours: from the top of the drywall up to the attic air, taken to be at the outdoor temperature
    const lidC = num(sim.lidC, 17.8), outC = num(sim.outdoorC, -30);
    const key = [T, lidC, outC].join("|");
    if (key !== heatKey) {
      heatKey = key;
      heatMeshes.forEach((m, i) => { m.geometry.dispose(); m.geometry = heatGrid(i, T); paint(m.geometry, (x, f) => lidC + (outC - lidC) * f); });
    }

    const dark = theme === "dark";
    const leakNorm = Math.max(0, Math.min(1, num(sim.leakNorm, 1)));
    const warm = dark ? WARM_DARK : WARM_LIGHT;
    ventRibbon.update(d, { speedScale: 1, opacityScale: 1, colorHex: dark ? FLOW.freshAir : AIR_LIGHT });
    leakRibbon.update(d, { speedScale: 0.4 + 0.8 * leakNorm, opacityScale: 0.25 + 0.75 * leakNorm, radiusScale: 0.6 + 0.4 * leakNorm, colorHex: warm });
    plume.update(d, { speedScale: 1, opacityScale: 1, colorHex: warm });
  });

  // The director passes the current step as a fourth argument.
  const baseUpdate = handle.update;
  handle.update = (dt, sim, params, step) => { currentStep = step || null; baseUpdate(dt, sim); };
  const baseTheme = handle.setTheme;
  handle.setTheme = (t) => { theme = t === "dark" ? "dark" : "light"; baseTheme(t); };
  // Labels that follow the top of the insulation as the depth changes, and no label on a part that is not drawn.
  const baseCallout = handle.getCalloutPos;
  const MOVING = {
    insulation: [insulation, () => [1.9, T * 0.5, 0.002]],
    heat_map: [heatMap, () => [1.0, T * 0.5, HZ]],
    ruler: [ruler, () => [RULER.x1 - 0.01, Math.min(RULER.top - 0.02, T + 0.09), RULER.z + 0.002]],
  };
  const tmpV = new THREE.Vector3();
  handle.getCalloutPos = (id) => {
    const mv = MOVING[id];
    let pos = baseCallout(id);
    if (mv) {
      const a = mv[1]();
      pos = projectObjectAnchor(mv[0], tmpV.set(a[0], a[1], a[2]), stage.camera, canvas.clientWidth || canvas.width || 800, canvas.clientHeight || canvas.height || 600, pos ? pos.visible !== false : true);
    }
    if (pos && id === "seals" && seals.userData.hiddenBySim) return { ...pos, visible: false };
    return pos;
  };
  return handle;
}

globalThis.STUDIO_SCENE = { mount };
