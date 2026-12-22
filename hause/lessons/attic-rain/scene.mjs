import * as THREE from "three";
import { addArchitecturalEdges, baseMount, createStudioStage, flowRibbon, projectObjectAnchor } from "lesson-engine";
import { FLOW, sceneHandle } from "../_shared/scene-kit.mjs";

/**
 * An attic above a bathroom and a hallway in deep winter, drawn cut open like an architect's section. The cut plane is
 * Z 0 and faces the camera: every layer it passes through (outside wall, ceiling, attic insulation, roof deck,
 * underlay, shingles, snow, the fan, its duct, the recessed light, the attic hatch) shows there as a shaded cut face.
 * The slice runs 1.3 m back into the house (Z -1.3) and is cut again on the right at X 4.7, part way up the roof.
 *
 * VERIFIED_ARCHITECTURE (one common Canadian layout; houses differ, see the Evidence limits):
 *   - Outside wall at the left: siding, sheathing, a 2x6 stud wall with batts, drywall, a double top plate at Y 0.
 *   - Rooms: a bathroom next to the outside wall (bathtub and shower head) and a hallway to its right, with a
 *     partition wall between them. Both are drawn only 0.85 m tall.
 *   - Ceiling: drywall under the bottom chords of the trusses, a polyethylene sheet (the poly, the air and vapour
 *     barrier) on top of it, then about 300 mm of loose-fill insulation. The poly is drawn at the right-hand end only,
 *     where the layers step peels the insulation back to show it.
 *   - Roof trusses about 650 mm apart (Z -0.33 and Z -0.98). The cut plane passes between two trusses. Each has a
 *     sloping top chord (5 in 12), a flat bottom chord, webs and steel truss plates.
 *   - Roof, from the attic up: OSB roof deck on the top chords, with the points of the shingle nails coming through
 *     its underside; underlay; shingles; about 120 mm of snow. A foam baffle at the eave keeps a channel open above
 *     the insulation. Outdoor air comes in at the soffit vent, runs up the baffle channel, crosses the attic and
 *     leaves through a roof vent (X 3.0 to 3.2).
 *   - Three ways for house air to get into the attic, all in the ceiling:
 *       the bathroom fan (X 1.25 to 1.5): a metal housing above the ceiling with a blower wheel and a grille below.
 *       Its flexible duct should run up to a hood on the roof (X 2.05 to 2.17). In the leaky version the duct has
 *       come off the hood's collar and lies on the insulation with its open end at X 2.32, so the fan blows damp
 *       bathroom air straight into the attic. In the sealed version it is clamped to the collar and the air leaves
 *       through the hood. The fan, duct, light and hatch are cut in half by the section plane.
 *       the recessed light (X 2.75) in the hallway ceiling, with gaps in and around its can. Sealed version: an
 *       airtight cover over it, sealed to the ceiling.
 *       the attic hatch (X 3.35 to 3.9): a loose panel resting on stops inside a box of boards that holds the
 *       insulation back. Sealed version: weatherstrip under the panel and a slab of rigid foam on top of it.
 *     Insulation is drawn held back from the fan and the light so they can be seen.
 *   - What the model shows. In the cold snap, moist house air rises through the gaps, meets the cold roof deck and
 *     leaves frost on the deck and on the nail points; the frost layer and the frost on the nails grow with the
 *     model's stored frost (drawn much thicker than real). In the thaw the frost melts at once: drips fall from the
 *     deck onto the insulation, the top of the insulation gets wet, and when the model says more than 3 kg has
 *     melted, water goes through the hallway ceiling at X 2.42, leaves a brown stain and drips to the floor.
 *     Afterwards: the stain, matted insulation, rusty nail points and mould on the deck.
 *   - Colours: moist house air warm tan; outdoor air mint (deepened in the light theme); frost icy white;
 *     meltwater light blue (the drain colour). The house is in calm natural tones; the fan, duct, hood, light,
 *     hatch, vent and seals carry fuller colour.
 *
 * Coordinates: 1 unit is 1 m. Y is up; the top of the wall's top plate and of the ceiling drywall is Y 0. X runs
 * from outdoors (-X) into the house (+X); the outside face of the wall framing is X 0. The slope rises 5 in 12: the
 * underside of the roof deck is at Y = 0.1854 + 5/12 X. The rooms are drawn shorter than real and the roof layers
 * and the frost thicker than real. The camera looks at the cut plane from the front, from a little above on most
 * steps and from a little below on the frost, thaw and problems steps, so the underside of the roof deck and of
 * the ceiling show.
 */

const S = 5 / 12, SLOPE = Math.atan(S), COS = Math.cos(SLOPE);
const XR = 4.7, D = 1.3, ZB = -D;
const ySu = (x) => 0.1854 + S * x;            // underside of the roof deck, top of the top chords
const yRu = (x) => 0.089 + S * x;             // underside of the top chords
const ySh = (x) => ySu(x) + 0.022;           // top of the deck
const yUl = (x) => ySh(x) + 0.015;           // top of the underlay
const yT = (x) => yUl(x) + 0.024;            // top of the shingles
const ySn = (x) => yT(x) + 0.13;             // top of about 120 mm of snow
const yB = (x) => 0.1314 + S * x;             // underside of the baffle
const BAF = { x1: 1.2, t: 0.014 };
const TRUSS_Z = [-0.33, -0.98], TT = 0.038;
const XE = -0.645, XF0 = -0.625, XF1 = -0.6;  // shingle edge, fascia outer and inner faces
const T = 0.3;                                // depth of the attic insulation
const FLOOR = { sub1: -0.85, sub0: -0.87, bot: -1.0 };
const WALL = { plateBot: -0.076, botPlate: -0.812 };
const PART = { x0: 2.05, x1: 2.16 };          // the partition between bathroom and hallway
const VENT = { x0: 2.98, x1: 3.24, t0: 3.0, t1: 3.22, zb: -0.13, zt: -0.11, rise: 0.26 };
const HOOD = { x0: 2.02, x1: 2.2, t0: 2.05, t1: 2.17, zb: -0.1, zt: -0.085, rise: 0.15 };
const HOOD_X = (HOOD.t0 + HOOD.t1) / 2;       // 2.11
const FAN = { x0: 1.25, x1: 1.5, top: 0.17, zb: -0.14, gx0: 1.2, gx1: 1.78, gz: -0.17, cy: 0.11 };
const POT = { x: 2.75, r: 0.085, top: 0.17, gx0: 2.6, gx1: 2.9, gz: -0.17 };
const HATCH = { x0: 3.35, x1: 3.9, zb: -0.26, bx0: 3.31, bx1: 3.94, bz: -0.3, top: 0.45 };
const PEEL = { snow: 3.45, shingles: 3.75, underlay: 4.0, deck: 4.25, ins: 4.2, poly: 4.45, z: -0.8 };
const STAIN_X = 2.42;
const SOFFIT_V = { x0: -0.47, x1: -0.16, n: 7 };
const DUCT_R = 0.05;
const ZF = 0.016;                              // flows run just in front of the cut plane
const DRIP_X = [STAIN_X, 3.27, 4.08, 4.5];    // where meltwater drips from the deck onto the insulation

const COLOUR = {
  wood: 0xdcc296, osb: 0xd4b27e, gypsum: 0xeeece6, fill: 0xf0d79c, batt: 0xf0d595, snow: 0xf3f6f9,
  shingle: 0x76706a, underlay: 0xbcc3cb, siding: 0xc5ccc4, alu: 0xe4e7ea, gutter: 0x8f9aa6, poly: 0x9fc4e6,
  baffle: 0x5fa8e0, plate: 0xa9b0b8, stain: 0xb07d3c, can: 0xb9bec4, trim: 0xf6f5f1, hatch: 0xcfae7c,
  seal: 0x2f9e8f, vent: 0x8e98a3, frost: 0xeef7ff, nail: 0x9aa1a8, rust: 0xb5562b, mould: 0x3b4436,
  duct: 0xb7c0ca, housing: 0xa7b1bc, wheel: 0x6f7f92, tub: 0xf4f5f3, chrome: 0xb5bcc4, wet: 0x58789c, foam: 0xb3ddd4,
};
const AIR_LIGHT = 0x14a879;                    // outdoor air, deepened for the light theme
const WARM_DARK = 0xe2b386, WARM_LIGHT = 0x9a6436;     // moist house air: tan that reads on both grounds
const MELT_DARK = FLOW.drain, MELT_LIGHT = 0x1f78d1;

// Camera presets: azimuth (degrees, positive looks from the right) and elevation (negative looks up from below).
const TARGET = [1.95, 0.2, -0.5];
function view(az, el, target = TARGET) {
  const a = (az * Math.PI) / 180, e = (el * Math.PI) / 180, R = 14;
  return { position: [target[0] + R * Math.sin(a) * Math.cos(e), target[1] + R * Math.sin(e), target[2] + R * Math.cos(a) * Math.cos(e)], target, zoom: 1.0 };
}
const CAMERA_PRESETS = {
  hero: view(14, 9),
  moisture: view(10, 7),
  leaks: view(12, 9),
  layers: view(12, 24, [1.95, 0.08, -0.5]),
  frost: view(12, -13),
  thaw: view(14, -12),
  problems: view(10, -15),
  tryit: view(8, -11, [0.95, 0.2, -0.5]),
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
const basic = (hex, o = {}) => new THREE.MeshBasicMaterial({ color: hex, side: THREE.DoubleSide, ...o });
// a see-through or overlay material the stage may fade but must not recolour
function overlay(hex, opacity, o = {}) {
  const m = basic(hex, { transparent: true, opacity, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -4, polygonOffsetUnits: -4, ...o });
  m.userData.baseOpacity = opacity; m.userData.baseTransparent = true; m.userData.lockColor = true;
  return m;
}

const SECTION = {
  wood: { base: "#dcc296", ink: "#a98657", scale: 0.12 },
  osb: { base: "#d4b27e", ink: "#9c7a48", scale: 0.08 },
  gypsum: { base: "#eeece6", ink: "#b2ada3", scale: 0.08 },
  fill: { base: "#f0d79c", ink: "#c09a4a", scale: 0.16 },
  batt: { base: "#f2d89c", ink: "#c09a4a", scale: 0.14 },
  snow: { base: "#f4f7fa", ink: "#bccad6", scale: 0.2 },
  shingle: { base: "#76706a", ink: "#4c4844", scale: 0.05 },
  underlay: { base: "#bcc3cb", ink: "#8d949c", scale: 0.05 },
  siding: { base: "#c9d0c8", ink: "#8d968c", scale: 0.08 },
  metal: { base: "#7d8894", ink: "#4f5964", scale: 0.05 },
  soffit: { base: "#e4e7ea", ink: "#8b939b", scale: 0.05 },
  porcelain: { base: "#f4f5f3", ink: "#b9bfc4", scale: 0.07 },
  foam: { base: "#b8e0d7", ink: "#6fa89b", scale: 0.07 },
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
  } else if (kind === "gypsum" || kind === "snow" || kind === "foam") {
    for (let i = 0; i < (kind === "snow" ? 34 : 60); i++) { g.beginPath(); g.arc(rnd() * N, rnd() * N, 0.9 + rnd(), 0, Math.PI * 2); g.fill(); }
  } else if (kind === "fill") {
    // loose-fill insulation: small curls
    g.lineWidth = 1.5;
    for (let i = 0; i < 30; i++) { g.beginPath(); g.arc(rnd() * N, rnd() * N, 3 + rnd() * 4, rnd() * 3, rnd() * 3 + 3.5); g.stroke(); }
  } else if (kind === "batt") {
    g.lineWidth = 2; g.beginPath();
    for (let k = 0; k <= 64; k++) { const t = k / 64, a = t * Math.PI * 8; g.lineTo(N / 2 + Math.cos(a) * N * 0.36, t * N + Math.sin(a) * 6); }
    g.stroke();
  } else if (kind === "shingle") {
    g.fillStyle = "#9a948d";
    for (let i = 0; i < 70; i++) { g.beginPath(); g.arc(rnd() * N, rnd() * N, 1.2, 0, Math.PI * 2); g.fill(); }
  } else if (kind === "siding" || kind === "metal" || kind === "underlay" || kind === "porcelain") {
    for (let y = 0; y < N; y += 32) { g.beginPath(); g.moveTo(0, y); g.lineTo(N, y + 8); g.stroke(); }
  } else if (kind === "soffit") {
    for (let x = 6; x < N; x += 16) { g.fillRect(x, 0, 5, N); }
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
function prism(pts, z0, z1, capMat, sideMat, edge = 30) {
  const g = new THREE.ExtrudeGeometry(new THREE.Shape(pts.map(([x, y]) => new THREE.Vector2(x, y))), { depth: z1 - z0, bevelEnabled: false, steps: 1, curveSegments: 4 });
  g.translate(0, 0, z0);
  const m = new THREE.Mesh(g, [capMat, sideMat]);
  m.castShadow = true; m.receiveShadow = true;
  if (edge) addArchitecturalEdges(m, edge);
  return m;
}
const rect = (x0, x1, y0, y1) => [[x0, y0], [x1, y0], [x1, y1], [x0, y1]];
// a band between two sloping lines from x0 to x1
const band = (x0, x1, lo, hi) => [[x0, lo(x0)], [x1, lo(x1)], [x1, hi(x1)], [x0, hi(x0)]];
// a section face in the plane X = XR, facing +X (the right-hand cut), corners [z, y]
function rightFace(z0, z1, y0, y1, kind) {
  const g = new THREE.PlaneGeometry(z1 - z0, y1 - y0);
  g.rotateY(Math.PI / 2);
  const uv = g.attributes.uv;
  for (let i = 0; i < uv.count; i++) uv.setXY(i, (uv.getX(i) * (z1 - z0) + z0), uv.getY(i) * (y1 - y0) + y0);
  const m = new THREE.Mesh(g, sectionMat(kind, true));
  m.position.set(XR + 0.002, (y0 + y1) / 2, (z0 + z1) / 2);
  return m;
}
// A roof layer between two sloping lines from x0 to x1. Where a vent or hood passes through (holes: [a, b, z]),
// the layer is left out between the cut plane and Z z.
function roofLayer(into, x0, x1, lo, hi, cap, mat, holes = []) {
  const cuts = [x0, x1];
  for (const [a, b] of holes) { if (a > x0 && a < x1) cuts.push(a); if (b > x0 && b < x1) cuts.push(b); }
  cuts.sort((p, q) => p - q);
  for (let i = 0; i < cuts.length - 1; i++) {
    const a = cuts[i], b = cuts[i + 1], mid = (a + b) / 2;
    const hole = holes.find(([ha, hb]) => mid > ha && mid < hb);
    into.add(prism(band(a, b, lo, hi), ZB, hole ? hole[2] : 0, sectionMat(cap), mat));
  }
}
// Half of a round duct that lies in the cut plane: the half behind the plane, so the inside shows. pts are [x, y].
function halfDuct(pts, r, mat, ribs = 0) {
  const curve = new THREE.CatmullRomCurve3(pts.map(([x, y]) => new THREE.Vector3(x, y, 0)), false, "catmullrom", 0.4);
  const N = Math.max(24, pts.length * 14), R = 10;
  const pos = [], idx = [];
  const p = new THREE.Vector3(), t = new THREE.Vector3();
  for (let i = 0; i <= N; i++) {
    curve.getPointAt(i / N, p); curve.getTangentAt(i / N, t);
    const nx = -t.y, ny = t.x;
    const rr = r * (1 + (ribs ? 0.07 * Math.sin((i / N) * ribs * Math.PI * 2) : 0));
    for (let k = 0; k <= R; k++) {
      const a = (k / R) * Math.PI;
      pos.push(p.x + rr * Math.cos(a) * nx, p.y + rr * Math.cos(a) * ny, -rr * Math.sin(a));
      if (i < N && k < R) { const q = i * (R + 1) + k; idx.push(q, q + R + 1, q + 1, q + 1, q + R + 1, q + R + 2); }
    }
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3));
  g.setIndex(idx); g.computeVertexNormals();
  const m = new THREE.Mesh(g, mat);
  m.castShadow = true;
  return m;
}
// half of a short round band (a clamp or a collar ring) round a duct at [x, y], the duct running along (dx, dy)
function halfRing(x, y, dx, dy, r, len, mat) {
  const l = Math.hypot(dx, dy), ux = dx / l, uy = dy / l;
  return halfDuct([[x - ux * len / 2, y - uy * len / 2], [x + ux * len / 2, y + uy * len / 2]], r, mat);
}
function rodBetween(a, b, r, mat) {
  const A = new THREE.Vector3(...a), B = new THREE.Vector3(...b), d = B.clone().sub(A);
  const m = new THREE.Mesh(new THREE.CylinderGeometry(r, r, d.length(), 10), mat);
  m.position.copy(A).addScaledVector(d, 0.5);
  m.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), d.normalize());
  return m;
}
// an irregular blot (a stain, a wet patch) in the XZ plane
function blotGeo(rx, rz, seed = 1) {
  const pts = [];
  for (let i = 0; i < 28; i++) { const a = (i / 28) * Math.PI * 2; const r = 1 + 0.16 * Math.sin(a * 3 + seed) + 0.09 * Math.cos(a * 5 + seed * 2); pts.push(new THREE.Vector2(Math.cos(a) * rx * r, Math.sin(a) * rz * r)); }
  const g = new THREE.ShapeGeometry(new THREE.Shape(pts));
  g.rotateX(-Math.PI / 2);
  return g;
}
const part = (name) => { const g = new THREE.Group(); g.name = "part_" + name; return g; };

/* ------------------------------------------------------------------ the scene */
export function mount(canvas, ctx = {}) {
  const stage = createStudioStage(canvas, {
    theme: ctx.theme === "dark" ? "dark" : "light",
    frustumSize: 5.9,
    cameraPresets: CAMERA_PRESETS,
    initialCamera: "hero",
    pixelRatioCap: 2,
  });
  stage.root.add(baseMount({ y: FLOOR.bot - 0.02, radius: 2.6 }));
  let theme = ctx.theme === "dark" ? "dark" : "light";
  // a soft light from below and in front, so the underside of the roof deck and of the ceilings can be read on
  // the steps that look up at them
  const upLight = new THREE.DirectionalLight(0xffffff, 1.5);
  upLight.position.set(1.2, -6, 5); upLight.target.position.set(1.9, 0.6, -0.6);
  stage.root.add(upLight, upLight.target);

  const M = {
    wood: natural(COLOUR.wood), osb: natural(COLOUR.osb), gypsum: natural(COLOUR.gypsum), fill: natural(COLOUR.fill),
    snow: natural(COLOUR.snow), shingle: natural(COLOUR.shingle), underlay: natural(COLOUR.underlay), siding: natural(COLOUR.siding),
    alu: natural(COLOUR.alu), batt: natural(COLOUR.batt), floor: natural(0xd9bd8f),
  };
  const ROOF_HOLES = [[VENT.t0, VENT.t1, VENT.zt], [HOOD.t0, HOOD.t1, HOOD.zt]];
  const SNOW_HOLES = [[VENT.x0 - 0.06, VENT.x1, VENT.zb], [HOOD.x0 - 0.05, HOOD.x1, HOOD.zb]];

  /* ---------------------------------------------------------------- outside wall, floor and the partition */
  const wall = part("wall");
  {
    wall.add(prism(rect(0, 0.038, FLOOR.bot, FLOOR.sub0), ZB, 0, sectionMat("wood"), M.wood));
    for (const z of [-0.2, -0.65, -1.1]) wall.add(prism(rect(0.038, XR, FLOOR.bot, FLOOR.sub0), z - 0.019, z + 0.019, sectionMat("wood"), M.wood));
    wall.add(prism(rect(0, XR, FLOOR.sub0, FLOOR.sub1), ZB, 0, sectionMat("osb"), M.floor));
    wall.add(prism(rect(0, 0.14, FLOOR.sub1, WALL.botPlate), ZB, 0, sectionMat("wood"), M.wood));
    wall.add(prism(rect(0, 0.14, WALL.botPlate, WALL.plateBot), ZB, 0, sectionMat("batt"), M.batt));
    wall.add(prism(rect(0, 0.14, WALL.plateBot, -0.038), ZB, 0, sectionMat("wood"), M.wood));
    wall.add(prism(rect(0, 0.14, -0.038, 0), ZB, 0, sectionMat("wood"), M.wood));
    wall.add(prism(rect(0.14, 0.156, FLOOR.sub1, -0.016), ZB, 0, sectionMat("gypsum"), M.gypsum));
    wall.add(prism(rect(-0.012, 0, FLOOR.bot, 0), ZB, 0, sectionMat("osb"), M.osb));
    wall.add(prism(rect(-0.032, -0.012, FLOOR.bot, -0.2), ZB, 0, sectionMat("siding"), M.siding));
    for (const z of [-0.2, -0.65, -1.1]) wall.add(rightFace(z - 0.019, z + 0.019, FLOOR.bot, FLOOR.sub0, "wood"));
    wall.add(rightFace(ZB, 0, FLOOR.sub0, FLOOR.sub1, "osb"));
    // the partition between the bathroom and the hallway: drywall both sides of a wood frame
    wall.add(prism(rect(PART.x0, PART.x0 + 0.013, FLOOR.sub1, -0.016), ZB, 0, sectionMat("gypsum"), M.gypsum));
    wall.add(prism(rect(PART.x1 - 0.013, PART.x1, FLOOR.sub1, -0.016), ZB, 0, sectionMat("gypsum"), M.gypsum));
    wall.add(prism(rect(PART.x0 + 0.013, PART.x1 - 0.013, FLOOR.sub1, -0.016), ZB, 0, sectionMat("wood"), M.wood));
  }
  stage.registerPart("wall", wall, { anchor: [0.07, -0.5, 0.002], accent: "gold" });

  /* ---------------------------------------------------------------- the bathroom: tub, shower head and spray */
  const bath = part("bath");
  const tubMat = natural(COLOUR.tub, { roughness: 0.35 });
  const chrome = equip(COLOUR.chrome, { metalness: 0.6, roughness: 0.3 });
  const TUB = { x0: 0.2, x1: 0.98, top: FLOOR.sub1 + 0.24, floor: FLOOR.sub1 + 0.05 };
  const HEAD = [0.36, -0.3];
  {
    bath.add(prism([[TUB.x0, FLOOR.sub1], [TUB.x1, FLOOR.sub1], [TUB.x1, TUB.top], [TUB.x1 - 0.04, TUB.top], [TUB.x1 - 0.07, TUB.floor], [TUB.x0 + 0.07, TUB.floor], [TUB.x0 + 0.04, TUB.top], [TUB.x0, TUB.top]], ZB + 0.05, 0, sectionMat("porcelain"), tubMat));
    // shower arm out of the wall, and the head
    bath.add(rodBetween([0.156, -0.24, -0.02], [HEAD[0] - 0.03, -0.27, -0.02], 0.009, chrome));
    const head = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.045, 0.04, 16), chrome);
    head.position.set(HEAD[0], HEAD[1], -0.02); head.rotation.z = 0.5;
    bath.add(head);
  }
  const spray = flowRibbon({
    curves: [[[HEAD[0] + 0.01, HEAD[1] - 0.02, ZF], [0.45, -0.5, ZF], [0.52, -0.7, ZF], [0.56, TUB.floor + 0.02, ZF]], [[HEAD[0], HEAD[1] - 0.02, ZF], [0.4, -0.5, ZF], [0.43, -0.7, ZF], [0.44, TUB.floor + 0.02, ZF]]],
    radius: 0.014, color: MELT_DARK, speed: 0.9, particleCount: 14, opacity: 0.9,
  });
  bath.add(spray.group);
  stage.registerPart("bath", bath, { anchor: [0.6, TUB.top - 0.06, 0.002], accent: "cobalt" });

  /* ---------------------------------------------------------------- ceiling drywall, with holes for fan, light and hatch */
  const ceiling = part("ceiling");
  {
    const cy0 = -0.016, cy1 = 0;
    const C = (x0, x1, z1 = 0) => ceiling.add(prism(rect(x0, x1, cy0, cy1), ZB, z1, sectionMat("gypsum"), M.gypsum));
    C(0.14, FAN.x0 + 0.02); C(FAN.x0 + 0.02, FAN.x1 - 0.02, FAN.zb + 0.02); C(FAN.x1 - 0.02, PART.x0);
    C(PART.x0, POT.x - POT.r); C(POT.x - POT.r, POT.x + POT.r, -POT.r); C(POT.x + POT.r, HATCH.x0);
    C(HATCH.x0, HATCH.x1, HATCH.zb); C(HATCH.x1, XR);
    ceiling.add(rightFace(ZB, 0, cy0, cy1, "gypsum"));
  }
  stage.registerPart("ceiling", ceiling, { anchor: [0.7, -0.008, 0.002], accent: "gold" });

  /* ---------------------------------------------------------------- the poly on top of the drywall (drawn where the peel shows it) */
  const polyMat = natural(COLOUR.poly, { roughness: 0.3 });
  const poly = part("poly"), polyPeel = part("poly_peel");
  poly.add(prism(rect(HATCH.bx1, PEEL.poly, 0, 0.008), ZB, 0, polyMat, polyMat, 0));
  poly.add(prism(rect(PEEL.poly, XR, 0, 0.008), ZB, PEEL.z, polyMat, polyMat, 0));
  polyPeel.add(prism(rect(PEEL.poly, XR, 0, 0.008), PEEL.z, 0, polyMat, polyMat, 0));
  stage.registerPart("poly", poly, { anchor: [PEEL.ins + 0.13, 0.009, -0.3], accent: "teal" });
  stage.registerPart("poly_peel", polyPeel, { anchor: [PEEL.poly + 0.1, 0.009, -0.3], accent: "teal" });

  /* ---------------------------------------------------------------- roof trusses */
  const trusses = part("trusses");
  {
    const plateMat = natural(COLOUR.plate, { metalness: 0.4, roughness: 0.5 });
    const plateGeo = {};
    // a web from the bottom chord (y 0.089) at xb up to the top chord's underside at xt
    const web = (xb, xt) => {
      const p0 = new THREE.Vector2(xb, 0.089), p1 = new THREE.Vector2(xt, yRu(xt));
      const d = p1.clone().sub(p0).normalize(), n = new THREE.Vector2(-d.y, d.x).multiplyScalar(0.0445);
      const hit = (p, lineY) => {
        let lo = -3, hi = 3;
        for (let k = 0; k < 40; k++) { const mid = (lo + hi) / 2, q = p.clone().addScaledVector(d, mid); if ((q.y - lineY(q.x)) * Math.sign(d.y) > 0) hi = mid; else lo = mid; }
        return p.clone().addScaledVector(d, (lo + hi) / 2);
      };
      const a = p0.clone().add(n), b = p0.clone().sub(n);
      return [hit(a, () => 0.089), hit(b, () => 0.089), hit(b, yRu), hit(a, yRu)].map((v) => [v.x, v.y]);
    };
    for (const z of TRUSS_Z) {
      const z0 = z - TT / 2, z1 = z + TT / 2;
      trusses.add(prism([[XF1, yRu(XF1)], [XR, yRu(XR)], [XR, ySu(XR)], [XF1, ySu(XF1)]], z0, z1, M.wood, M.wood));
      trusses.add(prism(rect(0, XR, 0, 0.089), z0, z1, M.wood, M.wood));
      trusses.add(prism(web(2.3, 1.35), z0, z1, M.wood, M.wood));
      trusses.add(prism(web(2.3, 3.3), z0, z1, M.wood, M.wood));
      trusses.add(prism(web(4.45, 3.75), z0, z1, M.wood, M.wood));
      for (const [x, y, w, h] of [[0.08, 0.1, 0.32, 0.16], [2.3, 0.07, 0.3, 0.13], [1.35, yRu(1.35) - 0.005, 0.16, 0.12], [3.3, yRu(3.3) - 0.005, 0.16, 0.12], [3.75, yRu(3.75) - 0.005, 0.16, 0.12], [4.45, 0.07, 0.2, 0.13]]) {
        const key = w + "x" + h;
        const geo = plateGeo[key] || (plateGeo[key] = new THREE.BoxGeometry(w, h, 0.002));
        for (const zz of [z1 + 0.0015, z0 - 0.0015]) { const p = new THREE.Mesh(geo, plateMat); p.position.set(x, y, zz); trusses.add(p); }
      }
      trusses.add(rightFace(z0, z1, yRu(XR), ySu(XR), "wood"));
      trusses.add(rightFace(z0, z1, 0, 0.089, "wood"));
    }
  }
  stage.registerPart("trusses", trusses, { anchor: [1.6, yRu(1.6) + 0.05, TRUSS_Z[0] + TT / 2 + 0.002], accent: "gold" });

  /* ---------------------------------------------------------------- attic insulation */
  const insulation = part("insulation"), insPeel = part("ins_peel");
  {
    const top = (x) => Math.max(0.02, Math.min(T, yB(x) - 0.004));
    const xk = (T + 0.004 - 0.1314) / S;     // where the full depth first fits under the baffle
    const eave = [[BAF.t + 0.002, 0], [FAN.gx0, 0], [FAN.gx0, T], [xk, T], [BAF.t + 0.002, top(BAF.t + 0.002)]];
    const I = (pts, z0, z1, into = insulation) => into.add(prism(pts, z0, z1, sectionMat("fill"), M.fill));
    I(eave, ZB, 0);
    I(rect(FAN.gx0, FAN.gx1, 0, T), ZB, FAN.gz);
    I(rect(FAN.gx1, POT.gx0, 0, T), ZB, 0);
    I(rect(POT.gx0, POT.gx1, 0, T), ZB, POT.gz);
    I(rect(POT.gx1, HATCH.bx0, 0, T), ZB, 0);
    I(rect(HATCH.bx0, HATCH.bx1, 0, T), ZB, HATCH.bz);
    I(rect(HATCH.bx1, PEEL.ins, 0, T), ZB, 0);
    I(rect(PEEL.ins, XR, 0.008, T), ZB, PEEL.z);
    insulation.add(rightFace(ZB, PEEL.z, 0.008, T, "fill"));
    I(rect(PEEL.ins, XR, 0.008, T), PEEL.z, 0, insPeel);
    insPeel.add(rightFace(PEEL.z, 0, 0.008, T, "fill"));
  }
  stage.registerPart("insulation", insulation, { anchor: [0.8, 0.15, 0.002], accent: "orange" });
  stage.registerPart("ins_peel", insPeel, { anchor: [4.45, 0.15, 0.002], accent: "orange" });

  /* ---------------------------------------------------------------- soffit, its vent and the baffle */
  const soffit = part("soffit");
  {
    soffit.add(prism(rect(XF1, SOFFIT_V.x0, -0.2, -0.188), ZB, 0, sectionMat("soffit"), M.alu, 0));
    soffit.add(prism(rect(SOFFIT_V.x1, -0.012, -0.2, -0.188), ZB, 0, sectionMat("soffit"), M.alu, 0));
    const gm = equip(0x6f7a86, { metalness: 0.3, roughness: 0.5 });
    for (let k = 0; k < SOFFIT_V.n; k++) {
      const x = SOFFIT_V.x0 + 0.02 + (k * (SOFFIT_V.x1 - SOFFIT_V.x0 - 0.04 - 0.01)) / (SOFFIT_V.n - 1);
      soffit.add(prism(rect(x, x + 0.01, -0.203, -0.191), ZB, 0, sectionMat("metal"), gm, 0));
    }
    soffit.add(prism(rect(SOFFIT_V.x0, SOFFIT_V.x0 + 0.012, -0.206, -0.186), ZB, 0, sectionMat("metal"), gm, 0));
    soffit.add(prism(rect(SOFFIT_V.x1 - 0.012, SOFFIT_V.x1, -0.206, -0.186), ZB, 0, sectionMat("metal"), gm, 0));
    soffit.add(prism(rect(-0.032, -0.012, -0.188, -0.14), ZB, 0, sectionMat("wood"), M.wood));
    // fascia board and gutter
    soffit.add(prism([[XF0, -0.215], [XF1, -0.215], [XF1, ySu(XF1)], [XF0, ySu(XF0)]], ZB, 0, sectionMat("wood"), M.wood));
    const gut = equip(COLOUR.gutter, { metalness: 0.35, roughness: 0.45 });
    soffit.add(prism([[-0.785, -0.045], [-0.773, -0.045], [-0.773, -0.19], [XF0 - 0.008, -0.19], [XF0 - 0.008, -0.06], [XF0, -0.06], [XF0, -0.202], [-0.785, -0.202]], ZB, 0, sectionMat("metal"), gut, 20));
    // the baffle: a foam trough under the deck that keeps the air channel open above the insulation
    const bm = equip(COLOUR.baffle, { roughness: 0.8, metalness: 0 });
    const prof = [[0, 0], [BAF.t, 0], [BAF.t, yB(BAF.t)], [BAF.x1, yB(BAF.x1)], [BAF.x1, yB(BAF.x1) + BAF.t], [0, yB(0) + BAF.t]];
    for (const [z0, z1] of [[TRUSS_Z[0] + TT / 2, 0], [TRUSS_Z[1] + TT / 2, TRUSS_Z[0] - TT / 2], [ZB, TRUSS_Z[1] - TT / 2]]) soffit.add(prism(prof, z0, z1, bm, bm));
  }
  stage.registerPart("soffit", soffit, { anchor: [-0.3, -0.194, 0.002], accent: "teal" });

  /* ---------------------------------------------------------------- roof deck, underlay, shingles, snow: each a main piece and a peel piece */
  const deck = part("deck"), deckPeel = part("deck_peel");
  roofLayer(deck, XF0, PEEL.deck, ySu, ySh, "osb", M.osb, ROOF_HOLES);
  roofLayer(deckPeel, PEEL.deck, XR, ySu, ySh, "osb", M.osb);
  deckPeel.add(rightFace(ZB, 0, ySu(XR), ySh(XR), "osb"));
  stage.registerPart("deck", deck, { anchor: [1.45, ySu(1.45) + 0.011, 0.002], accent: "orange" });
  stage.registerPart("deck_peel", deckPeel, { anchor: [4.5, ySu(4.5) + 0.011, 0.002], accent: "orange" });
  // a label point on the deck's top face, used by the layers step
  stage.registerPart("deck_top", part("deck_top"), { anchor: [4.12, ySh(4.12) + 0.002, -0.35], accent: "orange" });

  const underlay = part("underlay"), underlayPeel = part("underlay_peel");
  roofLayer(underlay, XF0, PEEL.underlay, ySh, yUl, "underlay", M.underlay, ROOF_HOLES);
  roofLayer(underlayPeel, PEEL.underlay, XR, ySh, yUl, "underlay", M.underlay);
  underlayPeel.add(rightFace(ZB, 0, ySh(XR), yUl(XR), "underlay"));
  stage.registerPart("underlay", underlay, { anchor: [3.88, yUl(3.88) + 0.002, -0.35], accent: "teal" });
  stage.registerPart("underlay_peel", underlayPeel, { anchor: [4.4, yUl(4.4), 0.002], accent: "teal" });

  const shingles = part("shingles"), shinglesPeel = part("shingles_peel");
  roofLayer(shingles, XE, PEEL.shingles, yUl, yT, "shingle", M.shingle, ROOF_HOLES);
  roofLayer(shinglesPeel, PEEL.shingles, XR, yUl, yT, "shingle", M.shingle);
  shinglesPeel.add(rightFace(ZB, 0, yUl(XR), yT(XR), "shingle"));
  stage.registerPart("shingles", shingles, { anchor: [3.6, yT(3.6) + 0.002, -0.35], accent: "ember" });
  stage.registerPart("shingles_peel", shinglesPeel, { anchor: [4.3, yT(4.3) - 0.01, 0.002], accent: "ember" });

  const snow = part("snow"), snowPeel = part("snow_peel");
  roofLayer(snow, XE, PEEL.snow, yT, ySn, "snow", M.snow, SNOW_HOLES);
  roofLayer(snowPeel, PEEL.snow, XR, yT, ySn, "snow", M.snow);
  snowPeel.add(rightFace(ZB, 0, yT(XR), ySn(XR), "snow"));
  stage.registerPart("snow", snow, { anchor: [1.0, yT(1.0) + 0.07, 0.002], accent: "cobalt" });
  stage.registerPart("snow_peel", snowPeel, { anchor: [4.0, yT(4.0) + 0.07, 0.002], accent: "cobalt" });

  /* ---------------------------------------------------------------- roof vent and the bathroom fan's roof hood (both cut in half) */
  // A box on the roof over a hole in the deck: a flange on the shingles, three walls, and a hood that slopes down
  // toward the outlet on the downslope side.
  function roofCap(V, colour, into) {
    const vm = equip(colour, { metalness: 0.45, roughness: 0.45 });
    const cap = sectionMat("metal"), w = 0.006, top = yT(V.x1) + V.rise, lip = V.rise * 0.42;
    into.add(prism(band(V.x0 - 0.1, V.x0, yT, (x) => yT(x) + 0.004), V.zb - 0.1, 0, cap, vm, 0));
    into.add(prism(band(V.x1, V.x1 + 0.1, yT, (x) => yT(x) + 0.004), V.zb - 0.1, 0, cap, vm, 0));
    into.add(prism(band(V.x0, V.x1, yT, (x) => yT(x) + 0.004), V.zb - 0.1, V.zb, cap, vm, 0));
    into.add(prism([[V.x0, yT(V.x0)], [V.x0 + w, yT(V.x0 + w)], [V.x0 + w, top - lip], [V.x0, top - lip]], V.zb, 0, cap, vm));
    into.add(prism([[V.x1 - w, yT(V.x1 - w)], [V.x1, yT(V.x1)], [V.x1, top], [V.x1 - w, top]], V.zb, 0, cap, vm));
    into.add(prism([[V.x0, yT(V.x0)], [V.x1, yT(V.x1)], [V.x1, top], [V.x0, top]], V.zb, V.zb + w, cap, vm));
    const hx = V.x0 - V.rise * 0.42;
    into.add(prism([[hx + 0.007, top - 0.03], [V.x1 + 0.02, top], [V.x1 + 0.02, top + 0.02], [hx, top - 0.008], [hx, top - lip * 0.55], [hx + 0.007, top - lip * 0.55]], V.zb - 0.05, 0, cap, vm));
    return top;
  }
  const roofVent = part("roof_vent");
  const VENT_TOP = roofCap(VENT, COLOUR.vent, roofVent);
  {
    const scr = new THREE.Mesh(new THREE.BoxGeometry(VENT.t1 - VENT.t0, 0.004, -VENT.zt), equip(0x7a838d));
    scr.position.set((VENT.t0 + VENT.t1) / 2, ySu((VENT.t0 + VENT.t1) / 2) + 0.002, VENT.zt / 2); scr.rotation.z = SLOPE;
    roofVent.add(scr);
  }
  stage.registerPart("roof_vent", roofVent, { anchor: [VENT.x1 - 0.02, VENT_TOP + 0.01, 0.002], accent: "teal" });

  const ductMat = equip(COLOUR.duct, { metalness: 0.35, roughness: 0.5, side: THREE.DoubleSide });
  const clampMat = equip(0x6c7f96, { metalness: 0.3, roughness: 0.5, side: THREE.DoubleSide });
  const hood = part("hood");
  const HOOD_TOP = roofCap(HOOD, 0x9aa7b5, hood);
  const COLLAR_Y = ySu(HOOD_X) - 0.085;        // bottom of the hood's collar under the deck
  hood.add(halfDuct([[HOOD_X, ySh(HOOD_X)], [HOOD_X, COLLAR_Y]], DUCT_R - 0.004, clampMat));
  hood.add(halfRing(HOOD_X, COLLAR_Y + 0.008, 0, 1, DUCT_R + 0.004, 0.016, clampMat));
  stage.registerPart("hood", hood, { anchor: [HOOD.x1 - 0.03, HOOD_TOP + 0.008, 0.002], accent: "teal" });
  // a label point on the empty collar under the deck
  stage.registerPart("collar", part("collar"), { anchor: [HOOD_X + DUCT_R, COLLAR_Y + 0.03, 0.0], accent: "orange" });

  /* ---------------------------------------------------------------- the bathroom fan, cut in half */
  const fan = part("fan");
  let wheel = null;
  {
    const hm = equip(COLOUR.housing, { metalness: 0.4, roughness: 0.45, side: THREE.DoubleSide });
    const cap = sectionMat("metal"), w = 0.008;
    fan.add(prism(rect(FAN.x0, FAN.x0 + w, 0, FAN.top), FAN.zb, 0, cap, hm));
    fan.add(prism(rect(FAN.x1 - w, FAN.x1, 0, FAN.cy - DUCT_R), FAN.zb, 0, cap, hm));
    fan.add(prism(rect(FAN.x1 - w, FAN.x1, FAN.cy + DUCT_R, FAN.top), FAN.zb, 0, cap, hm, 0));
    fan.add(prism(rect(FAN.x1 - w, FAN.x1, FAN.cy - DUCT_R, FAN.cy + DUCT_R), FAN.zb, -DUCT_R, cap, hm, 0));
    fan.add(prism(rect(FAN.x0, FAN.x1, FAN.top - w, FAN.top), FAN.zb, 0, cap, hm));
    fan.add(prism(rect(FAN.x0, FAN.x1, 0, FAN.top), FAN.zb, FAN.zb + w, cap, hm, 0));
    // the outlet collar the duct clamps to
    fan.add(halfDuct([[FAN.x1, FAN.cy], [FAN.x1 + 0.07, FAN.cy]], DUCT_R - 0.004, clampMat));
    // the blower wheel: a drum of blades on a motor shaft that runs back into the housing
    wheel = new THREE.Group();
    const drum = new THREE.Mesh(new THREE.CylinderGeometry(0.058, 0.058, 0.09, 20, 1, true), equip(COLOUR.wheel, { side: THREE.DoubleSide, roughness: 0.5 }));
    drum.rotation.x = Math.PI / 2; wheel.add(drum);
    const bladeGeo = new THREE.BoxGeometry(0.004, 0.03, 0.09), bladeMat = equip(0x9fb0c2, { roughness: 0.5 });
    for (let k = 0; k < 10; k++) { const a = (k / 10) * Math.PI * 2; const b = new THREE.Mesh(bladeGeo, bladeMat); b.position.set(Math.cos(a) * 0.045, Math.sin(a) * 0.045, 0); b.rotation.z = a + Math.PI / 2 + 0.5; wheel.add(b); }
    const hub = new THREE.Mesh(new THREE.CylinderGeometry(0.018, 0.018, 0.1, 12), equip(0x55606e)); hub.rotation.x = Math.PI / 2; wheel.add(hub);
    wheel.position.set(FAN.x0 + 0.105, 0.085, -0.06);
    fan.add(wheel);
    // the grille under the ceiling, open in the middle
    const gm = natural(COLOUR.trim, { roughness: 0.6 });
    fan.add(prism(rect(FAN.x0 - 0.03, FAN.x0 + 0.03, -0.03, -0.016), FAN.zb - 0.03, 0, sectionMat("porcelain"), gm, 0));
    fan.add(prism(rect(FAN.x1 - 0.03, FAN.x1 + 0.03, -0.03, -0.016), FAN.zb - 0.03, 0, sectionMat("porcelain"), gm, 0));
    fan.add(prism(rect(FAN.x0 + 0.03, FAN.x1 - 0.03, -0.03, -0.016), FAN.zb - 0.03, FAN.zb + 0.02, sectionMat("porcelain"), gm, 0));
    for (const x of [FAN.x0 + 0.075, FAN.x0 + 0.125, FAN.x0 + 0.175]) fan.add(prism(rect(x - 0.006, x + 0.006, -0.028, -0.02), FAN.zb + 0.02, 0, sectionMat("porcelain"), gm, 0));
  }
  stage.registerPart("fan", fan, { anchor: [FAN.x0 + 0.004, 0.13, 0.002], accent: "orange" });

  /* ---------------------------------------------------------------- the fan's flexible duct: loose (leaky) or connected (sealed) */
  const duct = part("duct");
  const LOOSE = [[FAN.x1 + 0.05, FAN.cy], [1.63, 0.115], [1.72, 0.2], [1.8, 0.345], [1.95, 0.395], [2.15, 0.37], [2.32, 0.365]];
  const TIGHT = [[FAN.x1 + 0.05, FAN.cy], [1.63, 0.12], [1.73, 0.26], [1.82, 0.52], [1.99, 0.8], [2.09, 0.9], [HOOD_X, COLLAR_Y + 0.02]];
  const ductLoose = new THREE.Group(), ductTight = new THREE.Group();
  ductLoose.add(halfDuct(LOOSE, DUCT_R, ductMat, 26));
  ductLoose.add(halfRing(FAN.x1 + 0.06, FAN.cy, 1, 0, DUCT_R + 0.006, 0.02, clampMat));
  ductLoose.add(halfRing(2.31, 0.365, 1, 0, DUCT_R + 0.006, 0.02, clampMat));     // the clamp still on the loose end
  ductTight.add(halfDuct(TIGHT, DUCT_R, ductMat, 30));
  ductTight.add(halfRing(FAN.x1 + 0.06, FAN.cy, 1, 0, DUCT_R + 0.006, 0.02, clampMat));
  ductTight.add(halfRing(HOOD_X, COLLAR_Y + 0.03, 0, 1, DUCT_R + 0.008, 0.022, clampMat));
  duct.add(ductLoose, ductTight);
  stage.registerPart("duct", duct, { anchor: [2.3, 0.365 + DUCT_R, 0.0], accent: "orange" });

  /* ---------------------------------------------------------------- recessed light, cut in half */
  let glowMat = null;
  const light = part("light");
  {
    const cm = equip(COLOUR.can, { metalness: 0.5, roughness: 0.4, side: THREE.DoubleSide });
    const can = new THREE.Mesh(new THREE.CylinderGeometry(POT.r, POT.r, POT.top + 0.016, 32, 1, true, Math.PI / 2, Math.PI), cm);
    can.position.set(POT.x, (POT.top - 0.016) / 2, 0);
    light.add(can);
    const lid = new THREE.Mesh(new THREE.CircleGeometry(POT.r, 32, Math.PI, Math.PI), cm);
    lid.rotation.x = Math.PI / 2; lid.position.set(POT.x, POT.top, 0);
    light.add(lid);
    const trim = new THREE.Mesh(new THREE.RingGeometry(POT.r - 0.005, POT.r + 0.03, 32, 1, Math.PI, Math.PI), equip(COLOUR.trim, { side: THREE.DoubleSide }));
    trim.rotation.x = Math.PI / 2; trim.position.set(POT.x, -0.018, 0);
    light.add(trim);
    const bulb = new THREE.Mesh(new THREE.SphereGeometry(0.035, 16, 10, Math.PI, Math.PI), basic(0xffe6a8));
    bulb.position.set(POT.x, 0.03, 0);
    light.add(bulb);
    const sock = new THREE.Mesh(new THREE.CylinderGeometry(0.018, 0.018, POT.top - 0.065, 12, 1, false, Math.PI / 2, Math.PI), equip(0xd8d8d2));
    sock.position.set(POT.x, 0.065 + (POT.top - 0.065) / 2, 0);
    light.add(sock);
    glowMat = basic(0xffd98a, { transparent: true, opacity: 0.28, depthWrite: false });
    glowMat.userData.baseOpacity = 0.28; glowMat.userData.baseTransparent = true;
    const beam = new THREE.Mesh(new THREE.CylinderGeometry(POT.r - 0.01, 0.2, 0.3, 24, 1, true, Math.PI / 2, Math.PI), glowMat);
    beam.position.set(POT.x, -0.02 - 0.15, 0);
    light.add(beam);
  }
  stage.registerPart("light", light, { anchor: [POT.x + POT.r, 0.1, 0.0], accent: "orange" });

  /* ---------------------------------------------------------------- attic hatch */
  const hatch = part("hatch");
  {
    const hw = natural(0xd7bc8c);
    hatch.add(prism(rect(HATCH.bx0, HATCH.x0, -0.016, HATCH.top), HATCH.bz, 0, sectionMat("wood"), hw));
    hatch.add(prism(rect(HATCH.x1, HATCH.bx1, -0.016, HATCH.top), HATCH.bz, 0, sectionMat("wood"), hw));
    hatch.add(prism(rect(HATCH.x0, HATCH.x1, -0.016, HATCH.top), HATCH.bz, HATCH.zb, sectionMat("wood"), hw));
    hatch.add(prism(rect(HATCH.x0, HATCH.x0 + 0.02, 0, 0.019), HATCH.zb, 0, sectionMat("wood"), hw));
    hatch.add(prism(rect(HATCH.x1 - 0.02, HATCH.x1, 0, 0.019), HATCH.zb, 0, sectionMat("wood"), hw));
    hatch.add(prism(rect(HATCH.x0, HATCH.x1, 0, 0.019), HATCH.zb, HATCH.zb + 0.02, sectionMat("wood"), hw));
    const pm = equip(COLOUR.hatch, { roughness: 0.8, metalness: 0 });
    hatch.add(prism(rect(HATCH.x0 + 0.03, HATCH.x1 - 0.03, 0.019, 0.038), HATCH.zb + 0.03, 0, pm, pm));
    hatch.add(prism(rect(HATCH.x0 - 0.05, HATCH.x0, -0.028, -0.016), HATCH.zb - 0.05, 0, sectionMat("wood"), hw));
    hatch.add(prism(rect(HATCH.x1, HATCH.x1 + 0.05, -0.028, -0.016), HATCH.zb - 0.05, 0, sectionMat("wood"), hw));
  }
  stage.registerPart("hatch", hatch, { anchor: [(HATCH.x0 + HATCH.x1) / 2, 0.0285, 0.002], accent: "orange" });

  /* ---------------------------------------------------------------- seals: drawn only in the sealed version */
  const seals = part("seals");
  const sealsBody = new THREE.Group(); seals.add(sealsBody);
  {
    const sm = equip(COLOUR.seal, { roughness: 0.9, metalness: 0 });
    // weatherstrip filling the gaps round the hatch panel, and a slab of rigid foam on top of the panel
    sealsBody.add(prism(rect(HATCH.x0 + 0.02, HATCH.x0 + 0.03, 0.019, 0.038), HATCH.zb + 0.02, 0, sm, sm, 0));
    sealsBody.add(prism(rect(HATCH.x1 - 0.03, HATCH.x1 - 0.02, 0.019, 0.038), HATCH.zb + 0.02, 0, sm, sm, 0));
    sealsBody.add(prism(rect(HATCH.x0 + 0.02, HATCH.x1 - 0.02, 0.019, 0.038), HATCH.zb + 0.02, HATCH.zb + 0.03, sm, sm, 0));
    const fm = natural(COLOUR.foam, { roughness: 0.7 });
    sealsBody.add(prism(rect(HATCH.x0 + 0.03, HATCH.x1 - 0.03, 0.038, 0.14), HATCH.zb + 0.03, 0, sectionMat("foam"), fm));
    // airtight cover over the recessed light, sealed to the ceiling
    const cover = equip(0x8aa0b4, { roughness: 0.7, metalness: 0, transparent: true, opacity: 0.55, side: THREE.DoubleSide });
    cover.userData.baseOpacity = 0.55; cover.userData.baseTransparent = true;
    const t = 0.006, cx0 = POT.gx0 + 0.01, cx1 = POT.gx1 - 0.01, ch = 0.23;
    sealsBody.add(prism(rect(cx0, cx0 + t, 0, ch), POT.gz + 0.01, 0, cover, cover, 0));
    sealsBody.add(prism(rect(cx1 - t, cx1, 0, ch), POT.gz + 0.01, 0, cover, cover, 0));
    sealsBody.add(prism(rect(cx0, cx1, ch - t, ch), POT.gz + 0.01, 0, cover, cover, 0));
    sealsBody.add(prism(rect(cx0, cx1, 0, ch), POT.gz + 0.01, POT.gz + 0.01 + t, cover, cover, 0));
    // sealant where the cover and the fan housing meet the ceiling
    for (const x of [cx0 - 0.012, cx1, FAN.x0 - 0.014, FAN.x1]) sealsBody.add(prism(rect(x, x + 0.014, 0, 0.014), -0.12, 0, sm, sm, 0));
  }
  stage.registerPart("seals", seals, { anchor: [(POT.gx0 + POT.gx1) / 2, 0.227, 0.002], accent: "teal" });

  /* ---------------------------------------------------------------- nail points under the deck */
  const nailPts = [];
  for (const z of [-0.14, -0.52, -0.74, -1.16]) {
    for (let x = 1.36 + (z === -0.52 ? 0.12 : 0); x <= 4.62; x += 0.25) {
      const near = z > -0.2;
      if (near && ((x > HOOD.t0 - 0.06 && x < HOOD.t1 + 0.06) || (x > VENT.t0 - 0.04 && x < VENT.t1 + 0.04))) continue;
      nailPts.push([x, z]);
    }
  }
  const NAIL_LEN = 0.05;
  const mtx = new THREE.Matrix4(), dummy = new THREE.Object3D();
  const nails = part("nails");
  {
    const ng = new THREE.CylinderGeometry(0.0035, 0.001, NAIL_LEN, 6); ng.translate(0, -NAIL_LEN / 2, 0);
    const inst = new THREE.InstancedMesh(ng, equip(COLOUR.nail, { metalness: 0.6, roughness: 0.4 }), nailPts.length);
    nailPts.forEach(([x, z], i) => { mtx.makeTranslation(x, ySu(x), z); inst.setMatrixAt(i, mtx); });
    nails.add(inst);
  }
  stage.registerPart("nails", nails, { anchor: [3.61, ySu(3.61) - NAIL_LEN, -0.14], accent: "gold" });

  /* ---------------------------------------------------------------- frost: a layer under the deck and a crust on each nail point */
  const frost = part("frost");
  const frostBody = new THREE.Group(); frost.add(frostBody);
  // unlit, so the frost stays bright where the deck above it is in shade; the layer is a little bluer than the
  // crust on the nail points so the two can be told apart
  const frostMat = new THREE.MeshBasicMaterial({ color: 0xc6ddf6 });
  const crustMat = new THREE.MeshBasicMaterial({ color: 0xffffff });
  frostMat.userData.lockColor = true; crustMat.userData.lockColor = true;
  // the layer is drawn in a frame that lies along the slope: u up the slope, v square to it, thickness set by scale
  const frostSlope = new THREE.Group();
  frostSlope.position.set(0, ySu(0), 0); frostSlope.rotation.z = SLOPE;
  const frostLayer = new THREE.Group(); frostSlope.add(frostLayer); frostBody.add(frostSlope);
  {
    const F = (x0, x1, z1 = 0) => {
      const u0 = x0 / COS, u1 = x1 / COS;
      const g = new THREE.BoxGeometry(u1 - u0, 1, z1 - ZB); g.translate((u0 + u1) / 2, -0.5, (ZB + z1) / 2);
      const m = new THREE.Mesh(g, frostMat); addArchitecturalEdges(m, 30); frostLayer.add(m);
    };
    F(BAF.x1 + 0.05, HOOD.t0 - 0.01); F(HOOD.t0 - 0.01, HOOD.t1 + 0.01, HOOD.zt - 0.02); F(HOOD.t1 + 0.01, VENT.t0);
    F(VENT.t0, VENT.t1, VENT.zt); F(VENT.t1, XR - 0.01);
  }
  const frostBlobs = new THREE.InstancedMesh(new THREE.SphereGeometry(1, 10, 8), crustMat, nailPts.length);
  frostBody.add(frostBlobs);
  let frostShown = -1;
  function setFrost(norm) {
    if (Math.abs(norm - frostShown) < 1e-4) return;
    frostShown = norm;
    const th = 0.004 + 0.034 * norm;                       // layer thickness, drawn far thicker than real
    frostLayer.scale.y = th;
    const r = 0.012 + 0.02 * norm;
    nailPts.forEach(([x, z], i) => {
      dummy.position.set(x, ySu(x) - NAIL_LEN + r * 0.35, z);
      dummy.scale.set(r, r * 1.35, r); dummy.updateMatrix(); frostBlobs.setMatrixAt(i, dummy.matrix);
    });
    frostBlobs.instanceMatrix.needsUpdate = true;
  }
  setFrost(0.44);
  stage.registerPart("frost", frost, { anchor: [3.86, ySu(3.86) - 0.012, 0.002], accent: "cobalt" });

  /* ---------------------------------------------------------------- after the thaw: rusty nail points and mould on the deck */
  const damage = part("damage");
  const damageBody = new THREE.Group(); damage.add(damageBody);
  {
    const rg = new THREE.CylinderGeometry(0.0055, 0.002, NAIL_LEN + 0.004, 6); rg.translate(0, -(NAIL_LEN + 0.004) / 2, 0);
    const rust = new THREE.InstancedMesh(rg, natural(COLOUR.rust, { roughness: 0.9 }), nailPts.length);
    nailPts.forEach(([x, z], i) => { mtx.makeTranslation(x, ySu(x), z); rust.setMatrixAt(i, mtx); });
    damageBody.add(rust);
    // rust rings on the deck round each nail, and dark mould spots, both on the underside of the deck
    const ringGeo = new THREE.CircleGeometry(0.02, 12); ringGeo.rotateX(Math.PI / 2);
    const rings = new THREE.InstancedMesh(ringGeo, basic(0x8a4b22), nailPts.length);
    const q = new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0, 0, 1), SLOPE), one = new THREE.Vector3(1, 1, 1);
    nailPts.forEach(([x, z], i) => { mtx.compose(new THREE.Vector3(x, ySu(x) - 0.002, z), q, one); rings.setMatrixAt(i, mtx); });
    rings.userData.keepDark = true;
    damageBody.add(rings);
    let seed = 9; const rnd = () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; };
    const spotGeo = new THREE.CircleGeometry(1, 12); spotGeo.rotateX(Math.PI / 2);
    const NS = 150, spots = new THREE.InstancedMesh(spotGeo, basic(COLOUR.mould), NS);
    const sc = new THREE.Vector3();
    for (let i = 0; i < NS; i++) {
      // clusters between the trusses, thicker toward the top of the slope where the moist air collects
      const cx = [2.45, 2.75, 3.55, 3.95, 4.3][i % 5] + (rnd() - 0.5) * 0.3, cz = [-0.16, -0.62, -0.7, -0.2, -1.1][i % 5] + (rnd() - 0.5) * 0.24;
      const r = 0.012 + rnd() * 0.03;
      sc.set(r, 1, r * (0.7 + rnd() * 0.8));
      mtx.compose(new THREE.Vector3(cx, ySu(cx) - 0.003, Math.max(ZB + 0.05, Math.min(-0.03, cz))), q, sc); spots.setMatrixAt(i, mtx);
    }
    spots.userData.keepDark = true;
    damageBody.add(spots);
    // mould showing on the cut edge of the deck
    const edge = overlay(COLOUR.mould, 0.8);
    for (const [a, b] of [[2.32, 2.62], [3.42, 3.7], [3.86, 4.06]]) {
      const m = new THREE.Mesh(new THREE.ShapeGeometry(new THREE.Shape(band(a, b, ySu, (x) => ySu(x) + 0.008).map(([x, y]) => new THREE.Vector2(x, y)))), edge);
      m.position.z = 0.003; m.userData.keepDark = true; damageBody.add(m);
    }
  }
  stage.registerPart("damage", damage, { anchor: [3.95, ySu(3.95) - 0.004, -0.2], accent: "ember" });
  // a label point on a rusty nail point in the front row
  stage.registerPart("rust_nail", part("rust_nail"), { anchor: [4.36, ySu(4.36) - NAIL_LEN + 0.005, -0.14], accent: "ember" });

  /* ---------------------------------------------------------------- wet insulation after the thaw */
  const wet = part("wet");
  const wetBody = new THREE.Group(); wet.add(wetBody);
  const wetMat = overlay(COLOUR.wet, 0.5);
  {
    // a wet band along the top of the insulation on the cut face
    for (const [a, b] of [[FAN.gx1, POT.gx0], [POT.gx1, HATCH.bx0], [HATCH.bx1, XR]]) {
      const m = new THREE.Mesh(new THREE.PlaneGeometry(b - a, 0.075), wetMat);
      m.position.set((a + b) / 2, T - 0.0375, 0.003); wetBody.add(m);
    }
    // wet patches on top of the insulation under each drip
    DRIP_X.forEach((x, i) => {
      for (const z of [-0.3, -0.85]) { const m = new THREE.Mesh(blotGeo(0.17, 0.2, i + z), wetMat); m.position.set(x, T + 0.003, z); wetBody.add(m); }
    });
  }
  stage.registerPart("wet", wet, { anchor: [3.1, T - 0.035, 0.004], accent: "cobalt" });

  /* ---------------------------------------------------------------- meltwater dripping from the deck onto the insulation */
  const melt = part("melt");
  const meltCurves = [];
  DRIP_X.forEach((x) => {
    meltCurves.push([[x, ySu(x) - 0.01, ZF], [x, ySu(x) - 0.2, ZF], [x, T + 0.25, ZF], [x, T + 0.02, ZF]]);
    meltCurves.push([[x + 0.09, ySu(x + 0.09) - 0.01, -0.45], [x + 0.09, T + 0.3, -0.45], [x + 0.09, T + 0.02, -0.45]]);
  });
  const meltRibbon = flowRibbon({ curves: meltCurves, radius: 0.015, color: MELT_DARK, speed: 0.75, particleCount: 26, opacity: 0.95 });
  melt.add(meltRibbon.group);
  stage.registerPart("melt", melt, { anchor: [DRIP_X[2], (ySu(DRIP_X[2]) + T) / 2, ZF], accent: "cobalt" });

  /* ---------------------------------------------------------------- water through the ceiling: wet column, stain, drip and puddle */
  const stain = part("stain");
  const stainBody = new THREE.Group(); stain.add(stainBody);
  const waterMat = overlay(COLOUR.wet, 0.8);
  {
    // the soaked column of insulation and the wet drywall under it, on the cut face
    const col = new THREE.Mesh(new THREE.PlaneGeometry(0.2, T), overlay(COLOUR.wet, 0.55));
    col.position.set(STAIN_X, T / 2, 0.0035); stainBody.add(col);
    const sm = overlay(COLOUR.stain, 0.9), rim = overlay(0x6b4a22, 0.9, { polygonOffsetFactor: -3, polygonOffsetUnits: -3 });
    const dw = new THREE.Mesh(new THREE.PlaneGeometry(0.34, 0.016), sm);
    dw.position.set(STAIN_X, -0.008, 0.0035); stainBody.add(dw);
    // the brown stain on the underside of the hallway ceiling, with a darker ring at its edge
    const g = blotGeo(0.21, 0.3, 2);
    const inner = new THREE.Mesh(g, sm); inner.position.set(STAIN_X, -0.0175, -0.36); stainBody.add(inner);
    const outer = new THREE.Mesh(g, rim); outer.scale.set(1.12, 1, 1.1); outer.position.set(STAIN_X, -0.017, -0.36); stainBody.add(outer);
    // the puddle on the hallway floor
    const pud = new THREE.Mesh(blotGeo(0.16, 0.13, 4), waterMat); pud.position.set(STAIN_X, FLOOR.sub1 + 0.003, -0.14); stainBody.add(pud);
  }
  const ceilDrip = flowRibbon({ curves: [[[STAIN_X, -0.02, ZF], [STAIN_X, -0.3, ZF], [STAIN_X, -0.65, ZF], [STAIN_X, FLOOR.sub1 + 0.01, ZF]], [[STAIN_X - 0.06, -0.02, -0.25], [STAIN_X - 0.06, -0.5, -0.25], [STAIN_X - 0.06, FLOOR.sub1 + 0.01, -0.25]]], radius: 0.016, color: MELT_DARK, speed: 0.9, particleCount: 12, opacity: 0.95 });
  stainBody.add(ceilDrip.group);
  stage.registerPart("stain", stain, { anchor: [STAIN_X + 0.13, -0.008, 0.004], accent: "ember" });

  /* ---------------------------------------------------------------- flows */
  // outdoor air: in at the soffit vent, up the baffle channel, across the attic and out of the roof vent
  const ventAir = part("vent_air");
  const chan = (x) => (yB(x) + BAF.t + ySu(x)) / 2;
  const VX = (VENT.x0 + VENT.x1) / 2;
  const ventCurve = (dx, dz) => [
    [-0.38 + dx, -0.42, ZF + dz], [-0.37 + dx, -0.2, ZF + dz], [-0.3 + dx, -0.1, ZF + dz], [-0.12 + dx * 0.5, 0.04 + dx * 0.4, ZF + dz], [dx * 0.5, chan(dx * 0.5), ZF + dz],
    [0.6, chan(0.6), ZF + dz], [1.2 - dx * 0.3, chan(1.2 - dx * 0.3), ZF + dz], [1.5 + dx, chan(1.5 + dx) - 0.07, ZF + dz], [2.0 + dx, ySu(2.0) - 0.3 - dx * 0.3, ZF + dz], [2.6 + dx, ySu(2.6) - 0.28, ZF + dz],
    [VX - 0.12 + dx * 0.2, ySu(VX - 0.12) - 0.08, ZF + dz], [VX + dx * 0.1, ySu(VX), ZF + dz], [VX + dx * 0.1, VENT_TOP - 0.16, ZF + dz], [VX - 0.05, VENT_TOP - 0.065, ZF + dz], [VX - 0.18, VENT_TOP - 0.06 + dx * 0.1, ZF + dz],
    [VX - 0.32, VENT_TOP - 0.03 + dx * 0.2, ZF + dz], [VX - 0.46, VENT_TOP + 0.06 + dx * 0.2, ZF + dz],
  ];
  const ventRibbon = flowRibbon({ curves: [ventCurve(0, 0), ventCurve(0.13, 0.008)], radius: 0.022, color: FLOW.freshAir, speed: 0.32, particleCount: 30, opacity: 0.85 });
  ventAir.add(ventRibbon.group);
  stage.registerPart("vent_air", ventAir, { anchor: [0.6, chan(0.6), ZF], accent: "teal" });

  // steam from the shower rising to the bathroom ceiling and on to the fan grille
  const steam = part("steam");
  const GX = (FAN.x0 + FAN.x1) / 2;
  const steamRibbon = flowRibbon({
    curves: [
      [[0.5, TUB.top - 0.1, ZF], [0.56, -0.5, ZF], [0.72, -0.25, ZF], [0.95, -0.12, ZF], [GX - 0.1, -0.09, ZF], [GX - 0.03, -0.04, ZF]],
      [[0.78, TUB.top - 0.08, ZF], [0.86, -0.55, ZF], [1.02, -0.32, ZF], [1.22, -0.18, ZF], [GX + 0.01, -0.1, ZF], [GX + 0.03, -0.04, ZF]],
      [[0.32, TUB.top - 0.1, ZF], [0.3, -0.5, ZF], [0.34, -0.2, ZF], [0.5, -0.07, ZF], [0.8, -0.05, ZF], [1.1, -0.05, ZF]],
    ],
    radius: 0.03, color: WARM_DARK, speed: 0.28, particleCount: 30, opacity: 0.95,
  });
  steam.add(steamRibbon.group);
  stage.registerPart("steam", steam, { anchor: [0.72, -0.25, ZF], accent: "ember" });

  // moist house air into the attic
  const moist = part("moist_air");
  const ZD = -0.012;                           // inside the half ducts, just behind the cut plane
  const fanIn = [[GX, -0.2, ZF], [GX, -0.04, ZF], [GX + 0.03, 0.05, ZD], [FAN.x1 - 0.05, FAN.cy, ZD]];
  const fanLoose = flowRibbon({
    curves: [[...fanIn, ...LOOSE.map(([x, y]) => [x, y, ZD]), [2.42, 0.4, ZF], [2.5, 0.62, ZF], [2.52, 0.9, ZF], [2.5, ySu(2.5) - 0.04, ZF]],
      [...fanIn, ...LOOSE.map(([x, y]) => [x, y - 0.012, ZD]), [2.46, 0.36, ZF], [2.62, 0.55, ZF], [2.7, 0.9, ZF], [2.74, ySu(2.74) - 0.04, ZF]]],
    radius: 0.03, color: WARM_DARK, speed: 0.34, particleCount: 40, opacity: 0.95,
  });
  const fanTight = flowRibbon({
    curves: [[...fanIn, ...TIGHT.map(([x, y]) => [x, y, ZD]), [HOOD_X, ySh(HOOD_X), ZD], [HOOD_X, HOOD_TOP - 0.06, ZF], [HOOD_X - 0.06, HOOD_TOP - 0.035, ZF], [HOOD.x0 - 0.1, HOOD_TOP - 0.03, ZF], [HOOD.x0 - 0.3, HOOD_TOP + 0.04, ZF], [HOOD.x0 - 0.5, HOOD_TOP + 0.16, ZF]]],
    radius: 0.03, color: WARM_DARK, speed: 0.34, particleCount: 30, opacity: 0.95,
  });
  const gapLeaks = flowRibbon({
    curves: [
      // through the recessed light
      [[POT.x, -0.4, ZF], [POT.x, -0.1, ZF], [POT.x, 0.12, ZF], [POT.x + 0.01, 0.3, ZF], [POT.x + 0.05, 0.6, ZF], [POT.x + 0.1, 0.95, ZF], [POT.x + 0.12, ySu(POT.x + 0.12) - 0.04, ZF]],
      // round both edges of the hatch panel
      [[HATCH.x0 + 0.025, -0.4, ZF], [HATCH.x0 + 0.025, -0.05, ZF], [HATCH.x0 + 0.025, 0.06, ZF], [HATCH.x0 + 0.05, 0.4, ZF], [HATCH.x0 + 0.1, 0.9, ZF], [HATCH.x0 + 0.13, 1.3, ZF], [HATCH.x0 + 0.15, ySu(HATCH.x0 + 0.15) - 0.04, ZF]],
      [[HATCH.x1 - 0.025, -0.4, ZF], [HATCH.x1 - 0.025, -0.05, ZF], [HATCH.x1 - 0.025, 0.06, ZF], [HATCH.x1 - 0.01, 0.5, ZF], [HATCH.x1 + 0.05, 1.0, ZF], [HATCH.x1 + 0.1, 1.5, ZF], [HATCH.x1 + 0.12, ySu(HATCH.x1 + 0.12) - 0.04, ZF]],
    ],
    radius: 0.03, color: WARM_DARK, speed: 0.3, particleCount: 36, opacity: 0.95,
  });
  moist.add(fanLoose.group, fanTight.group, gapLeaks.group);
  stage.registerPart("moist_air", moist, { anchor: [HATCH.x1 + 0.05, 1.0, ZF], accent: "ember" });

  /* ---------------------------------------------------------------- per-frame updates */
  const num = (v, f) => (Number.isFinite(Number(v)) ? Number(v) : f);
  const COLD = new Set(["Moisture", "Leaks", "Cold snap"]);
  const THAW = new Set(["Overview", "Thaw"]);
  let currentStep = null;
  const hidden = {};

  const handle = sceneHandle(stage, (d, sim) => {
    const tab = currentStep?.tab || "Overview";
    const sealed = sim.variant === "sealed";
    const kg = num(sim.frostKg, 5);
    const some = kg > 0;
    const drips = Boolean(sim.drips);
    const tryIt = tab === "Try it";
    const cold = COLD.has(tab), thaw = THAW.has(tab), after = tab === "Problems";
    const dark = theme === "dark";

    ductLoose.visible = !sealed; ductTight.visible = sealed;
    sealsBody.visible = sealed;
    hidden.seals = !sealed;
    hidden.collar = sealed;

    // frost: on the cold steps and the try-it step
    const showFrost = some && (cold || tryIt);
    frostBody.visible = showFrost; hidden.frost = !showFrost;
    setFrost(Math.max(0, Math.min(1, num(sim.frostNorm, 0.44))));

    // the thaw: drips from the deck, wet insulation, and water through the ceiling above 3 kg
    const melting = some && (thaw || tryIt);
    hidden.melt = !melting;
    const showWet = some && (thaw || after || tryIt);
    wetBody.visible = showWet; hidden.wet = !showWet;
    const showStain = drips && (thaw || after || tryIt);
    stainBody.visible = showStain; hidden.stain = !showStain;
    ceilDrip.group.visible = showStain && !after;
    const showDamage = some && after;
    damageBody.visible = showDamage; hidden.damage = !showDamage; hidden.rust_nail = !showDamage;

    // the recessed light glows on the dark ground instead of greying
    const glowBlend = dark ? THREE.AdditiveBlending : THREE.NormalBlending;
    if (glowMat.blending !== glowBlend) { glowMat.blending = glowBlend; glowMat.needsUpdate = true; }
    glowMat.opacity = dark ? 0.4 : 0.28;

    if (wheel) wheel.rotation.z -= d * 9;

    const leak = Math.max(0, Math.min(1, num(sim.leakNorm, 0.44)));
    const warm = dark ? WARM_DARK : WARM_LIGHT, water = dark ? MELT_DARK : MELT_LIGHT;
    // the leaks stop while the attic is thawing out in the drawing, so the meltwater reads on its own
    const leaking = !(thaw || after);
    spray.update(d, { speedScale: 1, opacityScale: 1, colorHex: water });
    steamRibbon.update(d, { speedScale: 0.7 + 0.6 * leak, opacityScale: 1, colorHex: warm });
    ventRibbon.update(d, { speedScale: 1, opacityScale: 1, colorHex: dark ? FLOW.freshAir : AIR_LIGHT });
    fanLoose.group.visible = !sealed && leaking; fanTight.group.visible = sealed;
    fanLoose.update(d, { speedScale: 0.6 + 0.8 * leak, opacityScale: 0.75 + 0.25 * leak, colorHex: warm });
    fanTight.update(d, { speedScale: 1, opacityScale: 1, colorHex: warm });
    gapLeaks.group.visible = !sealed && leaking;
    gapLeaks.update(d, { speedScale: 0.5 + 0.9 * leak, opacityScale: 0.6 + 0.4 * leak, colorHex: warm });
    meltRibbon.group.visible = melting;
    meltRibbon.update(d, { speedScale: 0.7 + 0.6 * num(sim.meltNorm, 0.6), opacityScale: 1, colorHex: water });
    ceilDrip.update(d, { speedScale: 1, opacityScale: 1, colorHex: water });
    waterMat.color.setHex(dark ? 0x58b7ff : MELT_LIGHT);
  });

  // The director passes the current step as a fourth argument.
  const baseUpdate = handle.update;
  handle.update = (dt, sim, params, step) => { currentStep = step || null; baseUpdate(dt, sim); };
  const baseTheme = handle.setTheme;
  handle.setTheme = (t) => { theme = t === "dark" ? "dark" : "light"; baseTheme(t); };
  // no label on something that is not drawn in this state; some labels sit on another spot of their part on some steps
  const baseCallout = handle.getCalloutPos;
  const partObj = { frost, nails, stain, insulation };
  const STEP_ANCHORS = {
    // seen from below: on the frost layer's underside and on a nail point in the front row
    frost: { "Cold snap": [3.95, ySu(3.95) - 0.03, -0.3], "Try it": [3.95, ySu(3.95) - 0.03, -0.3] },
    stain: { Thaw: [STAIN_X + 0.1, -0.018, -0.3], Problems: [STAIN_X + 0.1, -0.018, -0.3], "Try it": [STAIN_X + 0.1, -0.018, -0.3] },
    insulation: { Problems: [4.3, T - 0.04, 0.004], Layers: [3.0, T + 0.002, -0.4] },
  };
  const tmpV = new THREE.Vector3();
  handle.getCalloutPos = (id) => {
    const alt = STEP_ANCHORS[id]?.[currentStep?.tab || ""];
    let pos;
    if (alt) {
      const base = baseCallout(id);
      pos = projectObjectAnchor(partObj[id], tmpV.set(alt[0], alt[1], alt[2]), stage.camera, canvas.clientWidth || canvas.width || 800, canvas.clientHeight || canvas.height || 600, base ? base.visible !== false : true);
    } else pos = baseCallout(id);
    if (pos && hidden[id]) return { ...pos, visible: false };
    return pos;
  };
  return handle;
}

globalThis.STUDIO_SCENE = { mount };
