import * as THREE from "three";
import { addArchitecturalEdges, baseMount, createStudioStage, flowRibbon } from "lesson-engine";
import { FLOW, sceneHandle } from "../_shared/scene-kit.mjs";

/**
 * The same piece of roof, from the eave up about two metres, drawn four ways. The left end of the drawing is cut
 * straight through the house (the plane X -3.4), so the wall, the attic and every roof layer show there as shaded
 * cut faces. At the left end the layers are also peeled back in a stair-step: deck, then the sheet on the deck,
 * then what the covering sits on, then the covering.
 *
 * VERIFIED_ARCHITECTURE (one common Canadian layout for each covering; roofs differ, see the Evidence limits):
 *   - Setting, pitched roofs: a wood-frame outside wall with siding, its top plates, the ceiling with attic
 *     insulation on it, sloped rafters (the top chords of the trusses) that run out past the wall to form the eave,
 *     a soffit board under the overhang, a fascia board on the rafter ends and an eavestrough on the fascia with a
 *     downspout at the right end. The downspout runs down the wall to the cut at the bottom of the drawing.
 *   - Asphalt shingles, bottom up: wood deck; a metal drip edge and a self-sealing eave membrane along the eave;
 *     underlayment over the rest, lapped over the top of the eave membrane; rows of shingles, each row covering
 *     the top of the row below. The drawing shows the exposed tabs as single pieces.
 *   - Metal panels, bottom up: wood deck; underlayment; hidden clips screwed to the deck along each seam line;
 *     long panels running from the top to the eave, joined side to side in raised standing seams that fold over
 *     the clips. No fastener goes through the flat of a panel.
 *   - Concrete tile, bottom up: wood deck on deeper, closer rafters (the framing must be built for the weight);
 *     underlayment; wood battens across the slope; tiles hung on the battens by a lug at the head, each tile's
 *     tail resting on the head of the tile below.
 *   - Flat roof membrane, bottom up: level joists; wood deck; a vapour barrier sheet; tapered rigid insulation,
 *     thick at the back and thin at the outside wall, so the top slopes to the drain; one membrane in wide sheets
 *     with welded lap seams, turned up the inside of a low parapet wall and over its top under a metal cap. Water
 *     leaves through a scupper, a lined opening through the parapet, into a leader head box and a downspout.
 *   - A plumbing vent pipe comes up through each roof. A boot seals the pipe, and a flashing plate sheds water
 *     around it. On shingles and tile the plate's top half is tucked under the covering above, so only the lower
 *     half shows. On metal and on the membrane the whole flange sits on top and is sealed.
 *   - Rain (drain colour, light blue) runs down the covering, off the eave into the eavestrough, along it to the
 *     downspout and down. On the flat roof it runs across the membrane to the scupper, drops into the leader head
 *     and goes down the downspout.
 *   - Wear comes from the model's wear value (0 new, 1 worn out), in three phases that start near 75, 50 and 25
 *     per cent condition. Asphalt: bald patches where granules are gone and grit in the eavestrough; then curled
 *     tabs; then cracks and missing tabs. Metal: the colour fades and chalks; then rust at the cut edge along the
 *     eave and at the flashing screws; then rust streaks and dried-out sealant at the boot. Tile: moss; then
 *     cracks; then a slipped tile, while the underlayment below darkens and tears. Membrane: seam edges lift;
 *     then blisters; then ponds of standing water.
 *   - Hail marks follow the storm count: bruises on shingles, dents on metal panels, cracked tiles, punctures in
 *     the membrane, and dents in the soft metal of the eavestrough or the parapet cap.
 *   - Upkeep on: litter is cleared, the overhanging branch is cut back to a stub, the sealant at the boot is fresh,
 *     and one worn piece is new (a tab, a tile, or a welded patch). Upkeep off: leaves collect with age.
 *
 * Coordinates: 1 unit is about 0.4 m. Thin sheets are drawn thicker than real, and the taper of the flat roof is
 * drawn steeper than real. Y is up. X runs along the eave from the section plane (X -3.4) to X 3.4. Z runs from
 * the attic (-Z) to outdoors (+Z); the outside face of the wall framing is Z 0. Pitched roofs are built in a slope
 * frame: its origin is the eave edge of the deck top (world Y 0, Z 1.3), local Y is the normal to the deck (n) and
 * local -Z runs up the slope (u). The slope is 24 degrees. The flat roof's membrane uses the same kind of frame
 * with its low edge at the parapet.
 */

const XL = -3.4, XR = 3.4;
const PITCH = (24 * Math.PI) / 180, CP = Math.cos(PITCH), SP = Math.sin(PITCH);
const ZE = 1.3, L = 5.25;                                  // eave overhang beyond the wall, slope length drawn
const ZBACK = ZE - L * CP;                                 // where the slope is cut off at the top (about -3.5)
// the stair-step peel: each layer's main piece starts here; the strip to its left is its own part
const PU = -2.4, PM = -1.5, PC = -0.6;
// flat roof
const YF = 0.5, ZP = -0.42, TLOW = 0.2, THIGH = 0.6, YPAR = 1.3, YBF = -1.0;   // YBF: where the flat roof drawing cuts the wall off
const TAPER = Math.atan((THIGH - TLOW) / (ZP - ZBACK)), CA = Math.cos(TAPER), SA = Math.sin(TAPER);
const LF = (ZP - ZBACK) / CA;
const SCUP = { x0: 1.6, x1: 2.2, y0: YF + TLOW, y1: 1.05 };
// top of each covering above the deck, in the slope frame
const TOP = { asphalt: 0.09, metal: 0.05, tile: 0.26, membrane: 0.025 };
const PIPE = { x: 0.4, u: 3.7, r: 0.1 };
const VARIANT_NAMES = ["asphalt", "metal", "tile", "membrane"];
const PITCHED = ["asphalt", "metal", "tile"];
const LIFT = 0.42;                                         // how far each layer floats up on the layers step

// world position of a point in the slope frame (x along the eave, n off the deck, u up the slope) and the flat frame
const sl = (x, n, u) => [x, n * CP + u * SP, ZE + n * SP - u * CP];
const fl = (x, n, u) => [x, YF + TLOW + n * CA + u * SA, ZP + n * SA - u * CA];
const insTop = (z) => YF + TLOW + ((ZP - z) * (THIGH - TLOW)) / (ZP - ZBACK);   // top of the tapered insulation

const COLOUR = {
  wood: 0xdcc296, woodDark: 0xcdb083, osb: 0xc9a467, drywall: 0xefece5, batt: 0xe9d9a6, siding: 0xcfc9bb,
  soffit: 0xe4e0d6, metal: 0xaab4bf, zinc: 0xc7ced6, underlay: 0x9fb0c2, eaveMembrane: 0x5d6673, vapour: 0x8fb8a8,
  foam: 0xead9a0, batten: 0xd2b37c, pipe: 0xcdd2d8, boot: 0x4b5057, bark: 0x8a6a4c, leaf: 0x7fa66a,
  shingleNew: 0x6c7480, shingleOld: 0xa7a199, bald: 0x3f4147, shingleBase: 0x565d67,
  metalNew: 0x3f8a66, metalOld: 0xa9bfae, rust: 0xb5541e,
  tileNew: 0xb9654a, tileOld: 0xc4a697, moss: 0x5f7f35, crack: 0x33261f,
  memNew: 0xbcc6d1, memOld: 0xa8a396, pond: 0x4a90c8,
  sealNew: 0x8d99a6, sealOld: 0x3a3632,
};

// The camera is orthographic, so presets only re-aim. az turns the view from straight at the eave round toward the
// section end (-X); el is the height of the eye.
function view(az, el, target) {
  const a = (az * Math.PI) / 180, e = (el * Math.PI) / 180, R = 24;
  return { position: [target[0] - R * Math.sin(a) * Math.cos(e), target[1] + R * Math.sin(e), target[2] + R * Math.cos(a) * Math.cos(e)], target, zoom: 1.0 };
}
const CAMERA_PRESETS = {
  hero: view(38, 30, [0.1, -0.55, -0.9]),
  water: view(30, 26, [0.3, -0.7, -0.7]),
  layers: view(44, 32, [-0.4, -0.1, -0.9]),
  wear: view(26, 38, [0.5, -0.5, -0.9]),
  hail: view(24, 40, [0.5, -0.5, -0.9]),
  upkeep: view(30, 28, [0.6, 0.0, -0.9]),
  ground: view(30, 12, [0.3, -0.7, -0.6]),
  tryit: view(36, 30, [-0.9, -0.8, -0.9]),
};

/* ------------------------------------------------------------------ materials and section shading */

const matCache = {};
// natural colours that keep their hue when another part is in focus
function natural(hex, o = {}) {
  const key = hex + JSON.stringify(o);
  if (matCache[key]) return matCache[key];
  const m = new THREE.MeshStandardMaterial({ color: hex, roughness: 0.88, metalness: 0, polygonOffset: true, polygonOffsetFactor: 1, polygonOffsetUnits: 1, ...o });
  m.userData.lockColor = true;
  if (o.transparent) { m.userData.baseOpacity = o.opacity; m.userData.baseTransparent = true; }
  return (matCache[key] = m);
}
// a lit material the scene recolours itself as the roof ages (the stage leaves it alone)
const ageing = (hex, o = {}) => new THREE.MeshLambertMaterial({ color: hex, polygonOffset: true, polygonOffsetFactor: 1, polygonOffsetUnits: 1, ...o });
// a flat mark painted on a surface
const mark = (hex, o = {}) => new THREE.MeshBasicMaterial({ color: hex, polygonOffset: true, polygonOffsetFactor: -3, polygonOffsetUnits: -3, ...o });

const boxGeoCache = {};
function boxGeo(w, h, d) {
  const k = [w, h, d].map((v) => v.toFixed(4)).join();
  return boxGeoCache[k] || (boxGeoCache[k] = new THREE.BoxGeometry(w, h, d));
}
function block(x0, x1, y0, y1, z0, z1, mat, edge = 30) {
  const m = new THREE.Mesh(boxGeo(x1 - x0, y1 - y0, z1 - z0), mat);
  m.position.set((x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2);
  m.castShadow = true; m.receiveShadow = true;
  if (edge) addArchitecturalEdges(m, edge);
  return m;
}
// a block in a slope frame: x, then n (off the deck), then u (up the slope)
const sblock = (x0, x1, n0, n1, u0, u1, mat, edge = 30) => block(x0, x1, n0, n1, -u1, -u0, mat, edge);

const SECTION = {
  wood: { base: "#dcc296", ink: "#a98657", scale: 0.3 },
  osb: { base: "#cfab6e", ink: "#9a7640", scale: 0.12 },
  batt: { base: "#eedfae", ink: "#b89a4a", scale: 0.5 },
  gypsum: { base: "#efece5", ink: "#b2ada3", scale: 0.22 },
  foam: { base: "#efdfa8", ink: "#b39a52", scale: 0.25 },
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
  if (kind === "gypsum") {
    for (let i = 0; i < 50; i++) { g.beginPath(); g.arc(rnd() * N, rnd() * N, 0.8 + rnd() * 1.1, 0, Math.PI * 2); g.fill(); }
  } else if (kind === "wood") {
    g.lineWidth = 1.2;
    for (let k = 0; k < 7; k++) { g.beginPath(); g.arc(N * 0.15, N * 1.1, 22 + k * 19, 0, Math.PI * 2); g.stroke(); }
  } else if (kind === "osb") {
    g.lineWidth = 1.4;
    for (let x = -N; x < N * 2; x += 14) { g.beginPath(); g.moveTo(x, N); g.lineTo(x + N, 0); g.stroke(); }
  } else if (kind === "batt") {
    g.lineWidth = 2;
    g.beginPath();
    for (let k = 0; k <= 64; k++) { const t = k / 64, a = t * Math.PI * 8; g.lineTo(N / 2 + Math.cos(a) * N * 0.38, t * N + Math.sin(a) * 6); }
    g.stroke();
  } else if (kind === "foam") {
    for (let i = 0; i < 90; i++) { g.beginPath(); g.arc(rnd() * N, rnd() * N, 1.6 + rnd() * 1.6, 0, Math.PI * 2); g.stroke(); }
  }
  const t = new THREE.CanvasTexture(c);
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.colorSpace = THREE.SRGBColorSpace;
  t.repeat.set(1 / S.scale, 1 / S.scale);
  return (hatchCache[kind] = t);
}
const sectionMats = {};
function sectionMaterial(kind) {
  if (sectionMats[kind]) return sectionMats[kind];
  const t = hatchTexture(kind);
  const m = new THREE.MeshStandardMaterial({ color: t ? 0xffffff : new THREE.Color(SECTION[kind].base).getHex(), map: t, roughness: 0.95, metalness: 0, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2, side: THREE.DoubleSide });
  m.userData.lockColor = true;
  return (sectionMats[kind] = m);
}
// A rectangular section face in the plane X = at, facing -X. Corners are [z, y] in the frame it is added to.
function cutFace(kind, at, z0, z1, y0, y1) {
  const g = new THREE.PlaneGeometry(z1 - z0, y1 - y0);
  const uv = g.attributes.uv;
  for (let i = 0; i < uv.count; i++) uv.setXY(i, z0 + uv.getX(i) * (z1 - z0), y0 + uv.getY(i) * (y1 - y0));
  g.rotateY(-Math.PI / 2); g.translate(at - 0.004, (y0 + y1) / 2, (z0 + z1) / 2);
  const m = new THREE.Mesh(g, sectionMaterial(kind));
  m.receiveShadow = true;
  return m;
}
// the same for a slope frame: u up the slope, n off the deck
const scutFace = (kind, at, u0, u1, n0, n1) => cutFace(kind, at, -u1, -u0, n0, n1);
// a section face with any outline, points [z, y], in the plane X = at
function cutPoly(kind, at, pts) {
  const s = new THREE.Shape();
  pts.forEach(([z, y], i) => (i ? s.lineTo(z, y) : s.moveTo(z, y)));
  const g = new THREE.ShapeGeometry(s);
  g.rotateY(-Math.PI / 2); g.translate(at - 0.004, 0, 0);
  const m = new THREE.Mesh(g, sectionMaterial(kind));
  m.receiveShadow = true;
  return m;
}
// a solid with the outline pts [z, y], running from x0 to x1
function prism(pts, x0, x1, mat, edge = 30) {
  const s = new THREE.Shape();
  pts.forEach(([z, y], i) => (i ? s.lineTo(z, y) : s.moveTo(z, y)));
  const g = new THREE.ExtrudeGeometry(s, { depth: x1 - x0, bevelEnabled: false });
  g.rotateY(-Math.PI / 2); g.translate(x1, 0, 0);
  const m = new THREE.Mesh(g, mat);
  m.castShadow = true; m.receiveShadow = true;
  if (edge) addArchitecturalEdges(m, edge);
  return m;
}

// wood flakes for the face of the deck (oriented strand board)
function osbTexture() {
  if (typeof document === "undefined") return null;
  const N = 256, c = document.createElement("canvas"); c.width = c.height = N;
  const g = c.getContext("2d");
  g.fillStyle = "#cfab6e"; g.fillRect(0, 0, N, N);
  let seed = 5;
  const rnd = () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; };
  for (let i = 0; i < 260; i++) {
    const x = rnd() * N, y = rnd() * N, w = 10 + rnd() * 22, h = 3 + rnd() * 5, a = (rnd() - 0.5) * 1.2;
    g.fillStyle = `hsl(36, 48%, ${58 + rnd() * 18}%)`;
    g.save(); g.translate(x, y); g.rotate(a); g.fillRect(-w / 2, -h / 2, w, h); g.restore();
  }
  const t = new THREE.CanvasTexture(c);
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.colorSpace = THREE.SRGBColorSpace;
  t.repeat.set(1.6, 1.6);
  return t;
}

// round marks with soft edges: a hail bruise, a dent, a puncture, a blister shadow, a streak
function spotTexture(kind) {
  if (typeof document === "undefined") return null;
  const N = 64, c = document.createElement("canvas"); c.width = c.height = N;
  const g = c.getContext("2d");
  const ring = (r0, r1, stops) => {
    const gr = g.createRadialGradient(N / 2, N / 2, r0, N / 2, N / 2, r1);
    stops.forEach(([t, col]) => gr.addColorStop(t, col));
    g.fillStyle = gr; g.beginPath(); g.arc(N / 2, N / 2, r1, 0, Math.PI * 2); g.fill();
  };
  if (kind === "bruise") ring(0, 30, [[0, "rgba(28,28,32,1)"], [0.5, "rgba(34,34,38,0.95)"], [0.62, "rgba(214,208,196,0.95)"], [0.85, "rgba(214,208,196,0.75)"], [1, "rgba(214,208,196,0)"]]);
  else if (kind === "dent") {
    ring(0, 30, [[0, "rgba(20,40,32,0.6)"], [0.7, "rgba(20,40,32,0.42)"], [1, "rgba(20,40,32,0)"]]);
    g.strokeStyle = "rgba(255,255,255,0.85)"; g.lineWidth = 4;
    g.beginPath(); g.arc(N / 2, N / 2, 22, Math.PI * 0.1, Math.PI * 0.9); g.stroke();
    g.strokeStyle = "rgba(10,20,16,0.8)"; g.lineWidth = 4;
    g.beginPath(); g.arc(N / 2, N / 2, 22, Math.PI * 1.1, Math.PI * 1.9); g.stroke();
  } else if (kind === "puncture") {
    ring(0, 30, [[0, "rgba(16,16,20,1)"], [0.42, "rgba(16,16,20,1)"], [0.5, "rgba(250,250,250,0.95)"], [0.8, "rgba(250,250,250,0.6)"], [1, "rgba(250,250,250,0)"]]);
    g.strokeStyle = "rgba(16,16,20,1)"; g.lineWidth = 3;
    for (let k = 0; k < 5; k++) { const a = k * 1.257 + 0.3; g.beginPath(); g.moveTo(N / 2, N / 2); g.lineTo(N / 2 + Math.cos(a) * 24, N / 2 + Math.sin(a) * 24); g.stroke(); }
  } else if (kind === "streak") {
    const gr = g.createLinearGradient(0, 0, 0, N);
    gr.addColorStop(0, "rgba(72,54,36,0.9)"); gr.addColorStop(0.6, "rgba(72,54,36,0.55)"); gr.addColorStop(1, "rgba(72,54,36,0)");
    g.fillStyle = gr;
    g.beginPath(); g.moveTo(N * 0.2, 0); g.lineTo(N * 0.8, 0); g.lineTo(N * 0.62, N); g.lineTo(N * 0.4, N); g.closePath(); g.fill();
  }
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

// a numbered badge for the upkeep step
function badge(n) {
  let tex = null;
  if (typeof document !== "undefined") {
    const N = 96, c = document.createElement("canvas"); c.width = c.height = N;
    const g = c.getContext("2d");
    g.fillStyle = "#14181d"; g.beginPath(); g.arc(N / 2, N / 2, 46, 0, Math.PI * 2); g.fill();
    g.fillStyle = "#b7e23a"; g.beginPath(); g.arc(N / 2, N / 2, 40, 0, Math.PI * 2); g.fill();
    g.fillStyle = "#14181d"; g.font = "bold 56px system-ui, sans-serif"; g.textAlign = "center"; g.textBaseline = "middle";
    g.fillText(String(n), N / 2, N / 2 + 3);
    tex = new THREE.CanvasTexture(c); tex.colorSpace = THREE.SRGBColorSpace;
  }
  const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: tex, color: tex ? 0xffffff : 0xb7e23a, depthTest: false, depthWrite: false, transparent: true }));
  s.scale.set(0.46, 0.46, 1);
  s.renderOrder = 30;
  return s;
}

/* ------------------------------------------------------------------ helpers */

function elbowPath(pts, rad = 0.12) {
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
function tube(pts, r, mat, rad = 0.1, n = 48) {
  const m = new THREE.Mesh(new THREE.TubeGeometry(elbowPath(pts, rad), n, r, 12, false), mat);
  m.castShadow = true; m.receiveShadow = true;
  return m;
}
const group = (name) => { const g = new THREE.Group(); g.name = "part_" + name; return g; };
const slopeFrame = () => { const g = new THREE.Group(); g.position.set(0, 0, ZE); g.rotation.x = PITCH; return g; };
const flatFrame = () => { const g = new THREE.Group(); g.position.set(0, YF + TLOW, ZP); g.rotation.x = TAPER; return g; };
const clamp01 = (v) => Math.max(0, Math.min(1, v));
const ramp = (v, a, b) => clamp01((v - a) / (b - a));
function rng(seed) {
  let s = seed;
  return () => { s = (s * 16807) % 2147483647; return s / 2147483647; };
}
function instanced(geo, mat, n, shadow = true) {
  const m = new THREE.InstancedMesh(geo, mat, n);
  m.castShadow = shadow; m.receiveShadow = shadow;
  m.frustumCulled = false;
  return m;
}
// flat round marks lying on a surface: a unit disc facing +Y, placed and sized per instance
const discGeo = new THREE.CircleGeometry(1, 18); discGeo.rotateX(-Math.PI / 2);
const _d = new THREE.Object3D(), _c = new THREE.Color(), _c2 = new THREE.Color();
function marks(mat, list, tilt = 0) {
  const m = instanced(discGeo, mat, list.length, false);
  list.forEach(([x, y, z, rx, rz, rot], i) => {
    _d.position.set(x, y, z); _d.rotation.set(tilt, rot || 0, 0); _d.scale.set(rx, 1, rz ?? rx); _d.updateMatrix();
    m.setMatrixAt(i, _d.matrix);
  });
  m.count = 0; m.renderOrder = 4;
  m.userData.keepDark = true;
  return m;
}

/* ------------------------------------------------------------------ the scene */

export function mount(canvas, ctx = {}) {
  const stage = createStudioStage(canvas, {
    theme: ctx.theme === "dark" ? "dark" : "light",
    frustumSize: 10.4,
    cameraPresets: CAMERA_PRESETS,
    initialCamera: "hero",
    pixelRatioCap: 2,
  });
  const base = baseMount({ y: -2.02, radius: 6.2 });
  stage.root.add(base);

  const M = {
    wood: natural(COLOUR.wood), woodDark: natural(COLOUR.woodDark), drywall: natural(COLOUR.drywall), batt: natural(COLOUR.batt, { roughness: 0.98 }),
    siding: natural(COLOUR.siding), soffit: natural(COLOUR.soffit), metal: natural(COLOUR.metal, { roughness: 0.4, metalness: 0.35 }),
    zinc: natural(COLOUR.zinc, { roughness: 0.35, metalness: 0.4 }), underlay: natural(COLOUR.underlay, { roughness: 0.7 }),
    eaveMembrane: natural(COLOUR.eaveMembrane, { roughness: 0.6 }), vapour: natural(COLOUR.vapour, { roughness: 0.5 }),
    foam: natural(COLOUR.foam, { roughness: 0.8 }), batten: natural(COLOUR.batten), pipe: natural(COLOUR.pipe, { roughness: 0.5 }),
    boot: natural(COLOUR.boot, { roughness: 0.7 }), bark: natural(COLOUR.bark), shingleBase: natural(COLOUR.shingleBase),
    white: natural(0xffffff, { roughness: 0.85 }), whiteRough: natural(0xffffff, { roughness: 0.95 }),
  };
  M.bark.userData.keepDark = true; M.eaveMembrane.userData.keepDark = true; M.boot.userData.keepDark = true; M.shingleBase.userData.keepDark = true;
  const osbMap = osbTexture();
  M.osb = new THREE.MeshStandardMaterial({ color: osbMap ? 0xffffff : COLOUR.osb, map: osbMap, roughness: 0.9, metalness: 0, polygonOffset: true, polygonOffsetFactor: 1, polygonOffsetUnits: 1 });
  M.osb.userData.lockColor = true;
  // materials the scene recolours as the roof ages
  const metalMat = ageing(COLOUR.metalNew), memMat = ageing(COLOUR.memNew), sealMat = ageing(COLOUR.sealNew), tileUnderMat = ageing(COLOUR.underlay);

  // every piece that belongs to some coverings only: [object, names]
  const byVariant = [];
  const only = (obj, names) => { byVariant.push([obj, names]); return obj; };
  // pieces that float up on the layers step: [object, base position, direction, level]
  const lifts = [];
  const UPN = new THREE.Vector3(0, CP, SP), UPY = new THREE.Vector3(0, 1, 0);
  const lifted = (obj, level, flat = false) => { lifts.push([obj, obj.position.clone(), flat ? UPY : UPN, level]); return obj; };
  // a slope frame (or a flat-roof group) inside a part, shown for some coverings and lifted on the layers step
  const sub = (part, names, level = 0, kind = "slope") => {
    const g = kind === "slope" ? slopeFrame() : kind === "flat" ? flatFrame() : new THREE.Group();
    part.add(g); only(g, names);
    if (level) lifted(g, level, kind !== "slope");
    return g;
  };

  /* ---------------------------------------------------------------- the house under the roof */
  const house = group("house");
  {
    const p = only(new THREE.Group(), PITCHED); house.add(p);
    p.add(block(XL, XR, -2.0, 0.0, ZP, 0, M.wood, 0));                                     // wall framing zone
    p.add(cutFace("gypsum", XL, ZP, ZP + 0.05, -2.0, -0.06), cutFace("batt", XL, ZP + 0.05, -0.05, -2.0, 0.0), cutFace("osb", XL, -0.05, 0, -2.0, 0.0));
    p.add(block(XL, XR, 0.0, 0.19, ZP + 0.03, -0.03, M.woodDark));                         // top plates
    p.add(cutFace("wood", XL, ZP + 0.03, -0.03, 0.0, 0.19));
    p.add(block(XL, XR, -0.06, 0.0, ZBACK, ZP, M.drywall));                                // ceiling
    p.add(cutFace("gypsum", XL, ZBACK, ZP, -0.06, 0.0));
    const attic = [[-0.5, 0.0], [ZBACK, 0.0], [ZBACK, 0.8], [-1.5, 0.8], [-0.5, 0.42]];    // attic insulation, thinner at the eave
    p.add(prism(attic, XL, XR, M.batt, 0)); p.add(cutPoly("batt", XL, attic));
    p.add(block(XL, XR, -0.47, -0.43, 0.05, 1.2, M.soffit));                               // soffit
    p.add(block(XL, XR, -0.47, -0.05, 1.2, 1.28, M.soffit));                               // fascia
    const boards = instanced(boxGeo(XR - XL, 0.3, 0.05), M.siding, 5);
    for (let i = 0; i < 5; i++) { _d.position.set(0, -1.85 + i * 0.31, 0.035); _d.rotation.set(0.07, 0, 0); _d.scale.set(1, 1, 1); _d.updateMatrix(); boards.setMatrixAt(i, _d.matrix); }
    p.add(boards);

    const f = only(new THREE.Group(), ["membrane"]); house.add(f);
    f.add(block(XL, XR, YBF, SCUP.y0, ZP, 0, M.wood, 0));
    f.add(block(XL, SCUP.x0, SCUP.y0, YPAR, ZP, 0, M.wood, 0), block(SCUP.x1, XR, SCUP.y0, YPAR, ZP, 0, M.wood, 0), block(SCUP.x0, SCUP.x1, SCUP.y1, YPAR, ZP, 0, M.wood, 0));
    f.add(cutFace("gypsum", XL, ZP, ZP + 0.05, YBF, -0.21), cutFace("batt", XL, ZP + 0.05, -0.05, YBF, YPAR), cutFace("osb", XL, -0.05, 0, YBF, YPAR));
    f.add(block(XL, XR, -0.21, -0.15, ZBACK, ZP, M.drywall));                              // ceiling under the joists
    f.add(cutFace("gypsum", XL, ZBACK, ZP, -0.21, -0.15));
    // smooth cladding on the outside, left open at the scupper
    f.add(block(XL, XR, YBF, SCUP.y0, 0, 0.05, M.siding), block(XL, SCUP.x0, SCUP.y0, YPAR, 0, 0.05, M.siding), block(SCUP.x1, XR, SCUP.y0, YPAR, 0, 0.05, M.siding), block(SCUP.x0, SCUP.x1, SCUP.y1, YPAR, 0, 0.05, M.siding));
  }
  stage.registerPart("house", house, { anchor: [XL, -1.2, -0.2], accent: "gold" });

  /* ---------------------------------------------------------------- framing: rafters or joists */
  const framing = group("framing");
  {
    const rafters = (names, xs, depth) => {
      const g = sub(framing, names);
      xs.forEach((x, i) => g.add(sblock(i ? x - 0.05 : XL, i ? x + 0.05 : XL + 0.1, -0.05 - depth, -0.05, 0.1, L, M.wood)));
      g.add(scutFace("wood", XL, 0.1, L, -0.05 - depth, -0.05));
    };
    rafters(["asphalt", "metal"], [XL, -1.85, -0.35, 1.15, 2.65], 0.35);
    rafters(["tile"], [XL, -2.35, -1.35, -0.35, 0.65, 1.65, 2.65], 0.5);                    // deeper and closer, for the weight
    const j = only(new THREE.Group(), ["membrane"]); framing.add(j);
    [XL, -1.85, -0.35, 1.15, 2.65].forEach((x, i) => j.add(block(i ? x - 0.05 : XL, i ? x + 0.05 : XL + 0.1, -0.15, YF - 0.05, ZBACK, ZP, M.wood)));
    j.add(cutFace("wood", XL, ZBACK, ZP, -0.15, YF - 0.05));
  }
  stage.registerPart("framing", framing, { anchor: sl(XL, -0.22, 3.0), accent: "gold" });

  /* ---------------------------------------------------------------- the deck */
  const deck = group("deck");
  {
    const g = sub(deck, PITCHED);
    g.add(sblock(XL, XR, -0.05, 0, 0, L, M.osb), scutFace("osb", XL, 0, L, -0.05, 0));
    const f = only(new THREE.Group(), ["membrane"]); deck.add(f);
    f.add(block(XL, XR, YF - 0.05, YF, ZBACK, ZP, M.osb), cutFace("osb", XL, ZBACK, ZP, YF - 0.05, YF));
  }
  stage.registerPart("deck", deck, { anchor: sl(-2.9, 0, 2.8), accent: "orange" });

  /* ---------------------------------------------------------------- the sheet on the deck */
  // asphalt: underlayment above the eave membrane. metal and tile: underlayment. flat roof: a vapour barrier.
  const underlay = group("underlay"), underlayA = group("underlay_a");
  {
    const mk = (part, x0, x1) => {
      sub(part, ["asphalt"], 1).add(sblock(x0, x1, 0.004, 0.02, 1.7, L, M.underlay));
      sub(part, ["metal"], 1).add(sblock(x0, x1, 0, 0.02, 0, L, M.underlay));
      const t = sub(part, ["tile"], 1); const tm = sblock(x0, x1, 0, 0.02, 0, L, tileUnderMat); t.add(tm);
      const f = sub(part, ["membrane"], 1, "world"); f.add(block(x0, x1, YF, YF + 0.012, ZBACK, ZP, M.vapour));
    };
    mk(underlay, PU, XR); mk(underlayA, XL, PU);
  }
  stage.registerPart("underlay", underlay, { anchor: sl(-1.95, 0.02, 3.2), accent: "teal" });
  stage.registerPart("underlay_a", underlayA, { anchor: sl(-2.9, 0.02, 3.2), accent: "teal" });

  /* ---------------------------------------------------------------- what the covering sits on */
  // asphalt: the eave membrane. metal: hidden clips. tile: battens. flat roof: tapered insulation.
  const mid = group("mid"), midA = group("mid_a");
  {
    sub(mid, ["asphalt"], 1).add(sblock(PU, XR, 0, 0.014, 0, 2.0, M.eaveMembrane));
    sub(midA, ["asphalt"], 1).add(sblock(XL, PU, 0, 0.014, 0, 2.0, M.eaveMembrane));
    // clips: a foot screwed to the deck and a tab that the seam folds over
    const seams = [-1.1, -0.1, 0.9, 1.9, 2.9], us = [0.3, 1.2, 2.1, 3.0, 3.9, 4.8];
    const clips = instanced(boxGeo(0.05, 0.11, 0.2), M.zinc, seams.length * us.length), feet = instanced(boxGeo(0.26, 0.012, 0.2), M.zinc, seams.length * us.length);
    let k = 0;
    seams.forEach((x) => us.forEach((u) => {
      _d.rotation.set(0, 0, 0); _d.scale.set(1, 1, 1);
      _d.position.set(x, 0.075, -u); _d.updateMatrix(); clips.setMatrixAt(k, _d.matrix);
      _d.position.set(x, 0.026, -u); _d.updateMatrix(); feet.setMatrixAt(k++, _d.matrix);
    }));
    sub(mid, ["metal"], 2).add(clips, feet);
    // battens across the slope, one under the head of each row of tiles
    const batt = (x0, x1) => { const m = instanced(boxGeo(x1 - x0, 0.1, 0.1), M.batten, 6); for (let j = 0; j < 6; j++) { _d.position.set((x0 + x1) / 2, 0.07, -((j + 1) * 0.875 - 0.06)); _d.rotation.set(0, 0, 0); _d.scale.set(1, 1, 1); _d.updateMatrix(); m.setMatrixAt(j, _d.matrix); } return m; };
    sub(mid, ["tile"], 2).add(batt(PM, XR));
    sub(midA, ["tile"], 2).add(batt(XL, PM));
    // tapered insulation: thick at the back, thin at the parapet
    const wedge = [[ZP, YF + 0.012], [ZBACK, YF + 0.012], [ZBACK, YF + THIGH], [ZP, YF + TLOW]];
    const fm = sub(mid, ["membrane"], 2, "world"); fm.add(prism(wedge, PM, XR, M.foam), cutPoly("foam", PM, wedge));
    const fa = sub(midA, ["membrane"], 2, "world"); fa.add(prism(wedge, XL, PM, M.foam), cutPoly("foam", XL, wedge));
  }
  stage.registerPart("mid", mid, { anchor: sl(-1.05, 0.1, 2.6), accent: "teal" });
  stage.registerPart("mid_a", midA, { anchor: sl(-2.0, 0.1, 2.6), accent: "teal" });

  /* ---------------------------------------------------------------- the covering */
  const cover = group("cover"), coverA = group("cover_a");

  // --- asphalt: rows of tabs over a base sheet that stands for the hidden top half of each row
  const EXPO = 0.35, TABW = 0.85, TABT = 0.028;
  const tabs = [];                                                   // { x, u0, sx, h, h2, a }
  {
    const r = rng(7);
    for (let j = 0; j < 15; j++) {
      const odd = j % 2 === 1;
      const add = (x, sx) => tabs.push({ x, u0: j * EXPO, sx, h: r(), h2: r(), a: x < PC });
      if (!odd) for (let i = 0; i < 8; i++) add(XL + (i + 0.5) * TABW, 1);
      else { add(XL + TABW / 4, 0.5); for (let i = 0; i < 7; i++) add(XL + (i + 1) * TABW, 1); add(XR - TABW / 4, 0.5); }
    }
  }
  const tabGeo = boxGeo(TABW - 0.03, TABT, EXPO + 0.02);
  const tabMain = instanced(tabGeo, M.white, tabs.filter((t) => !t.a).length), tabPeel = instanced(tabGeo, M.white, tabs.filter((t) => t.a).length);
  const REPLACED_TAB = tabs.findIndex((t) => t.u0 > 1.7 && t.u0 < 1.8 && Math.abs(t.x - 2.2) < 0.45);
  {
    const g = sub(cover, ["asphalt"], 3); g.add(sblock(PC + 0.2, XR, 0.02, 0.034, -0.06, L, M.shingleBase, 0), tabMain);
    const a = sub(coverA, ["asphalt"], 3); a.add(sblock(XL, PC + 0.2, 0.02, 0.034, -0.06, L, M.shingleBase, 0), tabPeel);
  }
  const _m = new THREE.Matrix4(), _t1 = new THREE.Matrix4(), _r = new THREE.Matrix4(), _t2 = new THREE.Matrix4(), _s = new THREE.Matrix4(), _spin = new THREE.Matrix4();
  function updateTabs(w, storms, upkeep) {
    const e2 = ramp(w, 0.45, 0.9), e3 = ramp(w, 0.72, 1);
    let im = 0, ia = 0;
    tabs.forEach((t, idx) => {
      const fresh = upkeep && idx === REPLACED_TAB;
      const curl = fresh ? 0 : e2 * (t.h < 0.38 ? 0.12 + t.h : t.h * 0.08);
      const gone = !fresh && ((e3 > 0.45 && t.h2 < 0.07) || (storms >= 3 && t.h2 > 0.95));
      _t1.makeTranslation(t.x, 0.034, -(t.u0 + EXPO));
      _r.makeRotationX(-(0.08 + curl));
      _t2.makeTranslation(0, TABT / 2, (EXPO + 0.02) / 2);
      _s.makeScale(gone ? 0.0001 : t.sx, gone ? 0.0001 : 1, gone ? 0.0001 : 1);
      _m.copy(_t1).multiply(_r).multiply(_t2).multiply(_s);
      _c.setHex(COLOUR.shingleNew).lerp(_c2.setHex(COLOUR.shingleOld), fresh ? 0 : w * 0.95).multiplyScalar(0.9 + 0.2 * t.h2);
      const mesh = t.a ? tabPeel : tabMain, i = t.a ? ia++ : im++;
      mesh.setMatrixAt(i, _m); mesh.setColorAt(i, _c);
    });
    [tabMain, tabPeel].forEach((m) => { m.instanceMatrix.needsUpdate = true; if (m.instanceColor) m.instanceColor.needsUpdate = true; });
  }

  // --- metal: long pans between raised standing seams
  {
    const pans = (g, xs, ribs) => {
      for (let i = 0; i < xs.length - 1; i++) g.add(sblock(xs[i] + 0.01, xs[i + 1] - 0.01, 0.03, TOP.metal, -0.08, L, metalMat, 40));
      ribs.forEach((x) => g.add(sblock(x - 0.035, x + 0.035, 0.03, 0.15, -0.08, L, metalMat, 40)));
    };
    pans(sub(cover, ["metal"], 3), [PC, -0.1, 0.9, 1.9, 2.9, XR], [-0.1, 0.9, 1.9, 2.9]);
    pans(sub(coverA, ["metal"], 3), [XL, -3.1, -2.1, -1.1, PC], [-3.1, -2.1, -1.1]);
  }

  // --- tile: each tile hangs on a batten at its head and rests on the tile below at its tail
  const TEXPO = 0.875, TLEN = 1.0, TILEW = 0.85, TILET = 0.07, TTILT = 0.07;
  const tiles = [];                                                  // { x, head, sx, h, a }
  {
    const r = rng(23);
    for (let j = 0; j < 6; j++) {
      const odd = j % 2 === 1;
      const add = (x, sx) => tiles.push({ x, j, head: (j + 1) * TEXPO, sx, h: r(), a: x < PC });
      if (!odd) for (let i = 0; i < 8; i++) add(XL + (i + 0.5) * TILEW, 1);
      else { add(XL + TILEW / 4, 0.5); for (let i = 0; i < 7; i++) add(XL + (i + 1) * TILEW, 1); add(XR - TILEW / 4, 0.5); }
    }
  }
  const tileGeo = boxGeo(TILEW - 0.03, TILET, TLEN);
  const tileMain = instanced(tileGeo, M.whiteRough, tiles.filter((t) => !t.a).length), tilePeel = instanced(tileGeo, M.whiteRough, tiles.filter((t) => t.a).length);
  const SLIPPED_TILE = tiles.findIndex((t) => t.j === 3 && Math.abs(t.x - 1.7) < 0.3);
  const REPLACED_TILE = tiles.findIndex((t) => t.j === 2 && Math.abs(t.x - 2.15) < 0.3);
  sub(cover, ["tile"], 3).add(tileMain); sub(coverA, ["tile"], 3).add(tilePeel);
  // a point on the top face of a tile, f of the way from its head to its tail (0..1), dx across it
  const onTile = (t, f, dx = 0, up = 0.006) => [t.x + dx, 0.13 + (TILET + up) * Math.cos(TTILT) + f * TLEN * Math.sin(TTILT), -t.head + f * TLEN * Math.cos(TTILT)];
  function updateTiles(w, upkeep) {
    const e3 = ramp(w, 0.74, 0.92);
    let im = 0, ia = 0;
    tiles.forEach((t, idx) => {
      const fresh = upkeep && idx === REPLACED_TILE, slip = idx === SLIPPED_TILE && !upkeep ? e3 : 0;
      _t1.makeTranslation(t.x + 0.05 * slip, 0.13, -t.head + 0.42 * slip);
      _r.makeRotationX(-TTILT);
      _t2.makeTranslation(0, TILET / 2, TLEN / 2);
      _s.makeScale(t.sx, 1, 1);
      _m.copy(_t1).multiply(_r);
      if (slip) _m.multiply(_spin.makeRotationY(0.16 * slip));
      _m.multiply(_t2).multiply(_s);
      _c.setHex(COLOUR.tileNew).lerp(_c2.setHex(COLOUR.tileOld), fresh ? 0 : w * 0.9).multiplyScalar(0.92 + 0.16 * t.h);
      const mesh = t.a ? tilePeel : tileMain, i = t.a ? ia++ : im++;
      mesh.setMatrixAt(i, _m); mesh.setColorAt(i, _c);
    });
    [tileMain, tilePeel].forEach((m) => { m.instanceMatrix.needsUpdate = true; if (m.instanceColor) m.instanceColor.needsUpdate = true; });
  }

  // --- flat roof: one membrane in wide sheets with welded seams, turned up the parapet and over its top
  const SEAMS = [0.9, 2.9];
  {
    const mem = (part, x0, x1, seams) => {
      const f = sub(part, ["membrane"], 3, "flat");
      f.add(sblock(x0, x1, 0, TOP.membrane, 0, LF, memMat, 40));
      seams.forEach((x) => f.add(sblock(x - 0.07, x + 0.07, TOP.membrane, TOP.membrane + 0.008, 0, LF, memMat, 40)));
      const w = sub(part, ["membrane"], 0, "world");                                       // the upturn stays on the parapet
      const up = (a, b, y0, y1) => { if (b > a) w.add(block(a, b, y0, y1, ZP - 0.03, ZP, memMat, 40)); };
      up(x0, Math.min(x1, SCUP.x0), YF + TLOW, YPAR); up(Math.max(x0, SCUP.x1), x1, YF + TLOW, YPAR); up(Math.max(x0, SCUP.x0), Math.min(x1, SCUP.x1), SCUP.y1, YPAR);
      w.add(block(x0, x1, YPAR, YPAR + 0.02, ZP - 0.03, 0.05, memMat, 40));
    };
    mem(cover, PC, XR, SEAMS); mem(coverA, XL, PC, [-1.1]);
  }
  stage.registerPart("cover", cover, { anchor: sl(2.0, TOP.asphalt, 2.3), accent: "orange" });
  stage.registerPart("cover_a", coverA, { anchor: sl(-1.6, TOP.asphalt, 2.3), accent: "orange" });

  /* ---------------------------------------------------------------- wear: what ageing leaves on each covering */
  const wear = group("wear");
  const W = {};
  {
    // asphalt: bald patches, cracks, and grit washed into the eavestrough
    const r = rng(41), g = sub(wear, ["asphalt"], 3);
    const bald = [[1.3, 0.1, -1.5, 0.11, 0.08, 0.3]];
    for (let i = 0; i < 64; i++) bald.push([PC + 0.35 + r() * (XR - PC - 0.5), 0.1, -(0.15 + r() * (L - 0.3)), 0.045 + r() * 0.075, 0.04 + r() * 0.05, r() * 3]);
    W.bald = marks(mark(COLOUR.bald), bald, -0.08); g.add(W.bald);
    const crackGeo = boxGeo(0.02, 0.004, 0.3), cracks = instanced(crackGeo, mark(COLOUR.bald), 16, false);
    for (let i = 0; i < 16; i++) { _d.position.set(PC + 0.4 + r() * (XR - PC - 0.6), 0.1, -(0.3 + r() * (L - 0.6))); _d.rotation.set(-0.08, (r() - 0.5) * 0.7, 0); _d.scale.set(1, 1, 0.7 + r() * 0.6); _d.updateMatrix(); cracks.setMatrixAt(i, _d.matrix); }
    cracks.count = 0; cracks.userData.keepDark = true; W.cracks = cracks; g.add(cracks);
    W.grit = new THREE.Mesh(boxGeo(XR - XL - 0.1, 1, 0.28), natural(0x8d8a84, { roughness: 1 }));
    W.grit.position.set(0, -0.4, ZE + 0.16);
    only(W.grit, ["asphalt"]); wear.add(W.grit);
  }
  {
    // metal: rust along the cut edge at the eave and at the flashing screws, then streaks below the boot
    const r = rng(53), g = sub(wear, ["metal"], 3);
    const rust = [[1.4, TOP.metal + 0.004, -0.06, 0.09, 0.05, 0]];
    for (let i = 0; i < 26; i++) rust.push([PC + 0.2 + r() * (XR - PC - 0.3), TOP.metal + 0.004, 0.04 - r() * 0.22, 0.04 + r() * 0.06, 0.03 + r() * 0.035, 0]);
    W.rust = marks(mark(COLOUR.rust), rust); g.add(W.rust);
    const sx = PIPE.x, su = PIPE.u;
    W.screwRust = marks(mark(COLOUR.rust), [[sx - 0.3, TOP.metal + 0.02, -(su - 0.38), 0.06], [sx + 0.3, TOP.metal + 0.02, -(su - 0.38), 0.06], [sx - 0.3, TOP.metal + 0.02, -(su + 0.38), 0.06], [sx + 0.3, TOP.metal + 0.02, -(su + 0.38), 0.06]]); g.add(W.screwRust);
    W.streaks = marks(mark(COLOUR.rust, { transparent: true, opacity: 0.75, depthWrite: false }), [[sx - 0.3, TOP.metal + 0.004, -(su - 1.0), 0.035, 0.6], [sx + 0.3, TOP.metal + 0.004, -(su - 0.9), 0.035, 0.5], [sx + 0.05, TOP.metal + 0.004, -(su - 1.15), 0.03, 0.55]]); g.add(W.streaks);
  }
  {
    // tile: moss, cracks, and tears in the underlayment below
    const r = rng(67), g = sub(wear, ["tile"], 3), moss = [], cracks = [];
    const main = tiles.filter((t) => !t.a && t.sx === 1);
    const first = main.find((t) => t.j === 1 && Math.abs(t.x - 1.7) < 0.3);
    moss.push([...onTile(first, 0.85, 0.2), 0.13, 0.09, 0]);
    for (let i = 0; i < 54; i++) { const t = main[Math.floor(r() * main.length)]; moss.push([...onTile(t, 0.55 + r() * 0.42, (r() - 0.5) * 0.7), 0.05 + r() * 0.08, 0.04 + r() * 0.06, r() * 3]); }
    W.moss = marks(mark(COLOUR.moss), moss, -TTILT); g.add(W.moss);
    const crackGeo = boxGeo(0.022, 0.004, 0.42), cm = instanced(crackGeo, mark(COLOUR.crack), 12, false);
    for (let i = 0; i < 12; i++) { const t = main[(i * 7 + 3) % main.length]; if (t === tiles[SLIPPED_TILE] || t === tiles[REPLACED_TILE]) { _d.scale.set(0, 0, 0); } else { const p = onTile(t, 0.45 + (i % 3) * 0.12, (r() - 0.5) * 0.4); _d.position.set(p[0], p[1], p[2]); _d.scale.set(1, 1, 1); } _d.rotation.set(-TTILT, 0.5 + r() * 0.6 * (i % 2 ? 1 : -1), 0); _d.updateMatrix(); cm.setMatrixAt(i, _d.matrix); }
    cm.count = 0; cm.userData.keepDark = true; W.tileCracks = cm; g.add(cm);
    const tears = [];
    for (let i = 0; i < 5; i++) tears.push([PU + 0.2 + r() * (PM - PU - 0.4), 0.024, -(0.6 + i * 0.95), 0.03, 0.2 + r() * 0.15, (r() - 0.5) * 0.8]);
    W.tears = marks(mark(COLOUR.crack), tears); sub(wear, ["tile"], 1).add(W.tears);
  }
  {
    // flat roof: seam edges lift, blisters rise, water ponds
    const g = sub(wear, ["membrane"], 3, "flat");
    W.flaps = SEAMS.map((x) => {
      const hinge = new THREE.Group(); hinge.position.set(x - 0.07, TOP.membrane + 0.01, -1.55);
      hinge.add(block(0, 0.14, 0, 0.012, -0.7, 0.7, memMat, 40));
      const gap = block(x - 0.06, x + 0.07, TOP.membrane + 0.009, TOP.membrane + 0.011, -2.25, -0.85, mark(0x1c1d21), 0); gap.userData.keepDark = true;
      g.add(hinge, gap);
      return { hinge, gap };
    });
    const dome = new THREE.SphereGeometry(1, 14, 8, 0, Math.PI * 2, 0, Math.PI / 2);
    const spots = [[2.3, 2.3, 0.2], [1.5, 1.2, 0.16], [0.1, 2.5, 0.18], [2.6, 0.9, 0.13], [0.2, 1.0, 0.15], [1.4, 2.7, 0.12]];
    W.blisterAt = spots; W.blisters = instanced(dome, memMat, spots.length); g.add(W.blisters);
    W.pondAt = [[2.4, 1.65, 0.62, 0.36], [0.25, 1.75, 0.5, 0.3], [1.5, 2.1, 0.34, 0.22]];
    W.pondRim = instanced(discGeo, mark(0x8f8a78, { transparent: true, opacity: 0.8, depthWrite: false }), 3, false);
    W.ponds = instanced(discGeo, mark(COLOUR.pond, { transparent: true, opacity: 0.72, depthWrite: false, polygonOffsetFactor: -5, polygonOffsetUnits: -5 }), 3, false);
    W.pondRim.renderOrder = 4; W.ponds.renderOrder = 5; W.pondRim.userData.keepDark = true;
    g.add(W.pondRim, W.ponds);
    // a welded patch over a damaged spot, when the roof is kept up
    W.patch = sblock(2.0, 2.5, TOP.membrane, TOP.membrane + 0.014, 1.95, 2.4, natural(0xe6ebf0, { roughness: 0.6 }), 40); g.add(W.patch);
  }
  stage.registerPart("wear", wear, { anchor: sl(1.3, 0.1, 1.5), accent: "ember" });

  /* ---------------------------------------------------------------- hail marks */
  const hail = group("hail");
  const H = {};
  {
    const bruiseMat = new THREE.MeshBasicMaterial({ map: spotTexture("bruise"), color: 0xffffff, transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -4, polygonOffsetUnits: -4 });
    const dentMat = new THREE.MeshBasicMaterial({ map: spotTexture("dent"), color: 0xffffff, transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -4, polygonOffsetUnits: -4 });
    const holeMat = new THREE.MeshBasicMaterial({ map: spotTexture("puncture"), color: 0xffffff, transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -4, polygonOffsetUnits: -4 });
    let r = rng(81);
    const scatter = (n, first, y, rad, x0 = PC + 0.3, tiltFix = 0) => {
      const list = [first];
      for (let i = 1; i < n; i++) list.push([x0 + r() * (XR - x0 - 0.3), y, -(0.3 + r() * (L - 0.7)), rad * (0.8 + r() * 0.5), undefined, r() * 3]);
      return marks(null, list, tiltFix);
    };
    H.bruises = scatter(36, [2.4, 0.105, -3.0, 0.13], 0.105, 0.1, PC + 0.3, -0.08); H.bruises.material = bruiseMat; sub(hail, ["asphalt"], 3).add(H.bruises);
    // dents sit in the flat of a pan, clear of the seams
    r = rng(82);
    const pansAt = [0.4, 1.4, 2.4], dents = [[2.4, TOP.metal + 0.004, -3.0, 0.13]];
    for (let i = 1; i < 32; i++) dents.push([pansAt[i % 3] + (r() - 0.5) * 0.6, TOP.metal + 0.004, -(0.3 + r() * (L - 0.7)), 0.08 + r() * 0.05, undefined, r() * 3]);
    H.dents = marks(dentMat, dents); sub(hail, ["metal"], 3).add(H.dents);
    // cracked tiles: two short dark lines that meet, on a few tiles
    const main = tiles.filter((t) => !t.a && t.sx === 1 && t !== tiles[SLIPPED_TILE] && t !== tiles[REPLACED_TILE]);
    const pick = [main.find((t) => t.j === 3 && Math.abs(t.x - 2.55) < 0.3), ...[5, 11, 17, 2, 22, 9, 14].map((i) => main[i % main.length])];
    const crackGeo = boxGeo(0.03, 0.004, 0.5), tc = instanced(crackGeo, mark(COLOUR.crack), pick.length * 2, false);
    pick.forEach((t, i) => [0, 1].forEach((k) => { const p = onTile(t, k ? 0.68 : 0.32, k ? 0.07 : -0.05); _d.position.set(p[0], p[1], p[2]); _d.rotation.set(-TTILT, k ? -0.35 : 0.3, 0); _d.scale.set(1, 1, 1); _d.updateMatrix(); tc.setMatrixAt(i * 2 + k, _d.matrix); }));
    tc.count = 0; tc.userData.keepDark = true; H.tileCracks = tc; H.tilePick = pick; sub(hail, ["tile"], 3).add(tc);
    r = rng(84);
    const holes = [[2.4, TOP.membrane + 0.004, -1.2, 0.11]];
    for (let i = 1; i < 12; i++) holes.push([PC + 0.4 + r() * (XR - PC - 0.8), TOP.membrane + 0.004, -(0.4 + r() * (LF - 0.8)), 0.08 + r() * 0.03, undefined, r() * 3]);
    H.holes = marks(holeMat, holes); sub(hail, ["membrane"], 3, "flat").add(H.holes);
    // dents in soft metal: the front of the eavestrough, or the top of the parapet cap
    r = rng(85);
    const softDentMat = dentMat.clone();
    const trough = new THREE.InstancedMesh(new THREE.CircleGeometry(1, 18), softDentMat, 16);
    for (let i = 0; i < 16; i++) { _d.position.set(i ? XL + 0.4 + r() * (XR - XL - 0.8) : 1.5, i ? -0.2 - r() * 0.16 : -0.27, ZE + 0.325); _d.rotation.set(0, 0, 0); const s = 0.05 + r() * 0.025; _d.scale.set(s, s, 1); _d.updateMatrix(); trough.setMatrixAt(i, _d.matrix); }
    trough.count = 0; trough.renderOrder = 4; H.troughDents = trough; only(trough, PITCHED); hail.add(trough);
    const cap = [[0.0, YPAR + 0.074, -0.2, 0.07]];
    for (let i = 1; i < 16; i++) cap.push([XL + 0.4 + r() * (XR - XL - 0.8), YPAR + 0.074, ZP + 0.05 + r() * 0.36, 0.05 + r() * 0.025]);
    H.capDents = marks(softDentMat, cap); only(H.capDents, ["membrane"]); hail.add(H.capDents);
  }
  stage.registerPart("hail", hail, { anchor: sl(2.4, 0.105, 3.0), accent: "cobalt" });

  /* ---------------------------------------------------------------- flashing: drip edge, vent pipe, boot, parapet cap */
  const flashing = group("flashing");
  const F = {};
  const pipeY = PIPE.u * SP, pipeZ = ZE - PIPE.u * CP;                // where the pipe comes through a pitched roof
  const fPipeZ = -2.2, fPipeY = insTop(fPipeZ) + TOP.membrane;       // and through the flat roof
  {
    const p = only(new THREE.Group(), PITCHED); flashing.add(p);
    // drip edge: on the deck at the eave, with a lip down into the eavestrough
    const sf = slopeFrame(); p.add(sf);
    sf.add(sblock(XL, XR, 0, 0.012, -0.03, 0.22, M.zinc, 0));
    p.add(block(XL, XR, -0.17, 0.0, ZE, ZE + 0.015, M.zinc, 0));
    // vent pipe, straight up through the roof
    const pipe = new THREE.Mesh(new THREE.CylinderGeometry(PIPE.r, PIPE.r, 1.9, 24), M.pipe); pipe.position.set(PIPE.x, pipeY + 0.1, pipeZ); pipe.castShadow = true; addArchitecturalEdges(pipe, 30); p.add(pipe);
    // the plate, the boot and its sealant ride on top of whichever covering is shown
    F.rise = new THREE.Group(); p.add(F.rise);
    const pf = slopeFrame(); F.rise.add(pf);
    pf.add(sblock(PIPE.x - 0.38, PIPE.x + 0.38, 0, 0.014, PIPE.u - 0.46, PIPE.u, M.zinc));
    F.plateUp = sblock(PIPE.x - 0.38, PIPE.x + 0.38, 0, 0.014, PIPE.u, PIPE.u + 0.46, M.zinc); pf.add(F.plateUp);   // metal roofs only: the whole flange is on top
    const screws = instanced(new THREE.CylinderGeometry(0.035, 0.035, 0.02, 10), M.pipe, 4);
    [[-0.3, -0.38], [0.3, -0.38], [-0.3, 0.38], [0.3, 0.38]].forEach(([dx, du], i) => { _d.position.set(PIPE.x + dx, 0.022, -(PIPE.u + du)); _d.rotation.set(0, 0, 0); _d.scale.set(1, 1, 1); _d.updateMatrix(); screws.setMatrixAt(i, _d.matrix); });
    F.screws = screws; pf.add(screws);
    const boot = new THREE.Mesh(new THREE.CylinderGeometry(PIPE.r + 0.015, 0.27, 0.34, 24), M.boot); boot.position.set(PIPE.x, pipeY + 0.14, pipeZ); boot.castShadow = true; boot.userData.keepDark = true; F.rise.add(boot);
    const seal = new THREE.Mesh(new THREE.TorusGeometry(PIPE.r + 0.02, 0.03, 10, 28), sealMat); seal.rotation.x = Math.PI / 2; seal.position.set(PIPE.x, pipeY + 0.32, pipeZ); F.rise.add(seal);

    const f = only(new THREE.Group(), ["membrane"]); flashing.add(f);
    f.add(block(XL, XR, YPAR + 0.02, YPAR + 0.07, ZP - 0.08, 0.1, M.zinc));                // parapet cap
    f.add(block(XL, XR, YPAR - 0.1, YPAR + 0.07, 0.1, 0.115, M.zinc, 0), block(XL, XR, YPAR - 0.1, YPAR + 0.07, ZP - 0.095, ZP - 0.08, M.zinc, 0));
    const fp = new THREE.Mesh(new THREE.CylinderGeometry(PIPE.r, PIPE.r, 1.9, 24), M.pipe); fp.position.set(PIPE.x, fPipeY + 0.05, fPipeZ); fp.castShadow = true; addArchitecturalEdges(fp, 30); f.add(fp);
    const flange = new THREE.Mesh(new THREE.CylinderGeometry(0.4, 0.4, 0.014, 28), memMat); flange.position.set(PIPE.x, fPipeY + 0.012, fPipeZ); flange.rotation.x = TAPER; f.add(flange);
    const fboot = new THREE.Mesh(new THREE.CylinderGeometry(PIPE.r + 0.015, 0.25, 0.32, 24), memMat); fboot.position.set(PIPE.x, fPipeY + 0.17, fPipeZ); fboot.castShadow = true; addArchitecturalEdges(fboot, 30); f.add(fboot);
    const fseal = new THREE.Mesh(new THREE.TorusGeometry(PIPE.r + 0.02, 0.03, 10, 28), sealMat); fseal.rotation.x = Math.PI / 2; fseal.position.set(PIPE.x, fPipeY + 0.34, fPipeZ); f.add(fseal);
  }
  stage.registerPart("flashing", flashing, { anchor: [PIPE.x, pipeY + 0.4, pipeZ + 0.12], accent: "teal" });

  /* ---------------------------------------------------------------- where the water leaves: eavestrough or scupper */
  const gutter = group("gutter");
  const DSX = 2.85;                                                   // downspout
  {
    const p = only(new THREE.Group(), PITCHED); gutter.add(p);
    p.add(block(XL, XR, -0.42, -0.12, ZE - 0.02, ZE, M.metal, 0));                         // back, against the fascia
    p.add(block(XL, XR, -0.42, -0.4, ZE, ZE + 0.32, M.metal));                             // bottom
    p.add(block(XL, XR, -0.42, -0.14, ZE + 0.3, ZE + 0.32, M.metal));                      // front
    p.add(block(XR - 0.02, XR, -0.42, -0.14, ZE, ZE + 0.32, M.metal));                     // end cap
    p.add(block(DSX - 0.12, DSX + 0.12, -0.5, -0.42, ZE + 0.05, ZE + 0.27, M.metal));      // outlet under the trough
    p.add(tube([[DSX, -0.46, ZE + 0.16], [DSX, -0.72, ZE + 0.16], [DSX, -1.15, 0.17], [DSX, -2.0, 0.17]], 0.09, M.metal, 0.14, 56));
    p.add(block(DSX - 0.13, DSX + 0.13, -1.62, -1.56, 0.05, 0.27, M.zinc, 0));             // strap to the wall

    const f = only(new THREE.Group(), ["membrane"]); gutter.add(f);
    f.add(block(SCUP.x0, SCUP.x1, SCUP.y0 + 0.02, SCUP.y0 + 0.04, ZP - 0.1, 0.16, M.metal));    // scupper liner: floor, sides, top
    f.add(block(SCUP.x0, SCUP.x0 + 0.02, SCUP.y0 + 0.02, SCUP.y1, ZP - 0.04, 0.06, M.metal, 0), block(SCUP.x1 - 0.02, SCUP.x1, SCUP.y0 + 0.02, SCUP.y1, ZP - 0.04, 0.06, M.metal, 0));
    f.add(block(SCUP.x0, SCUP.x1, SCUP.y1 - 0.02, SCUP.y1, ZP - 0.04, 0.06, M.metal, 0));
    const hx0 = SCUP.x0 - 0.1, hx1 = SCUP.x1 + 0.1, hy0 = 0.18, hy1 = 0.64, hz1 = 0.47;   // leader head: an open-topped box
    f.add(block(hx0, hx1, hy0, hy0 + 0.02, 0.05, hz1, M.metal), block(hx0, hx1, hy0, hy1, hz1 - 0.02, hz1, M.metal));
    f.add(block(hx0, hx0 + 0.02, hy0, hy1, 0.05, hz1, M.metal), block(hx1 - 0.02, hx1, hy0, hy1, 0.05, hz1, M.metal), block(hx0, hx1, hy0, hy1, 0.05, 0.07, M.metal, 0));
    f.add(tube([[1.9, hy0 + 0.01, 0.25], [1.9, YBF, 0.25]], 0.09, M.metal, 0.1, 8));
    f.add(block(1.9 - 0.13, 1.9 + 0.13, -0.6, -0.54, 0.05, 0.35, M.zinc, 0));
  }
  stage.registerPart("gutter", gutter, { anchor: [-0.5, -0.28, ZE + 0.322], accent: "cobalt" });

  /* ---------------------------------------------------------------- rain */
  const rain = group("rain");
  const R = {};
  {
    // down the slope and off the eave, in the slope frame. One line parts round the vent pipe.
    const drop = (y, z) => [y * CP + (z - ZE) * SP, -y * SP + (z - ZE) * CP];               // world (y, z) -> frame (n, z)
    const [dn1, dz1] = drop(-0.2, ZE + 0.15), [dn2, dz2] = drop(-0.39, ZE + 0.16);
    const line = (x, bend) => [[x, 0, -L + 0.05], [x, 0, -4.5], ...(bend ? [[x + 0.5, 0, -4.0], [x + 0.52, 0, -3.45], [x + 0.1, 0, -2.9]] : [[x, 0, -3.6]]), [x, 0, -2.0], [x, 0, -0.6], [x, 0, 0.1], [x, dn1, dz1], [x, dn2, dz2], [x + 0.25, dn2, dz2]];
    const xs = [-2.6, -1.6, -0.6, 1.4, 2.4];
    R.slope = flowRibbon({ curves: [...xs.map((x) => line(x, false)), line(PIPE.x, true)], radius: 0.045, color: FLOW.drain, speed: 0.55, particleCount: 54, opacity: 0.95, swirlAmp: 0.003 });
    R.slopeFrame = slopeFrame(); R.slopeFrame.add(R.slope.group); only(R.slopeFrame, PITCHED); rain.add(R.slopeFrame);
    // along the eavestrough to the downspout and down into it
    const ty = -0.36, tz = ZE + 0.16;
    R.trough = flowRibbon({ curves: [[[XL + 0.3, ty, tz], [-1.5, ty, tz], [0.5, ty, tz], [2.2, ty, tz], [DSX - 0.05, ty - 0.02, tz], [DSX, -0.6, tz], [DSX, -0.9, tz - 0.25]], [[0.2, ty, tz + 0.06], [1.6, ty, tz + 0.06], [2.5, ty, tz + 0.04], [DSX, ty - 0.05, tz], [DSX, -0.62, tz], [DSX, -0.95, tz - 0.3]]], radius: 0.05, color: FLOW.drain, speed: 0.5, particleCount: 30, opacity: 0.95, swirlAmp: 0.003 });
    only(R.trough.group, PITCHED); rain.add(R.trough.group);
    // flat roof: across the membrane to the scupper, through the parapet, into the leader head and down
    const sx = (SCUP.x0 + SCUP.x1) / 2, yS = SCUP.y0 + 0.09;
    const to = (x, u) => { const a = fl(x, TOP.membrane + 0.035, u), b = fl(x + (sx - x) * 0.5, TOP.membrane + 0.035, u * 0.42); return [a, b, [sx + (x - sx) * 0.08, yS, ZP - 0.25], [sx, yS, ZP + 0.05], [sx, yS - 0.02, 0.12], [sx, 0.45, 0.25], [sx, 0.2, 0.25], [sx, -0.25, 0.25]]; };
    R.flat = flowRibbon({ curves: [to(-2.6, 2.6), to(-1.0, 2.9), to(0.9, 2.95), to(2.9, 2.7), to(3.1, 1.2), to(-2.9, 1.0)], radius: 0.05, color: FLOW.drain, speed: 0.45, particleCount: 54, opacity: 0.95, swirlAmp: 0.003 });
    only(R.flat.group, ["membrane"]); rain.add(R.flat.group);
  }
  stage.registerPart("rain", rain, { anchor: sl(1.4, 0.12, 2.6), accent: "cobalt" });

  /* ---------------------------------------------------------------- litter and the branch that drops it */
  const litter = group("litter");
  const LT = {};
  {
    const leafGeo = new THREE.SphereGeometry(1, 8, 6);
    const tones = [0xb8792a, 0x8a9a3a, 0x9c5a2a, 0xc79a3a];
    const pile = (n, at) => {
      const m = instanced(leafGeo, M.white, n, false), r = rng(91 + n);
      for (let i = 0; i < n; i++) { const p = at(r, i); _d.position.set(p[0], p[1], p[2]); _d.rotation.set(r() * 3, r() * 3, r() * 3); _d.scale.set(0.09 + r() * 0.05, 0.022, 0.055 + r() * 0.03); _d.updateMatrix(); m.setMatrixAt(i, _d.matrix); m.setColorAt(i, _c.setHex(tones[i % 4])); }
      m.count = 0;
      return m;
    };
    LT.trough = pile(44, (r) => [XL + 0.3 + r() * (XR - XL - 0.6), -0.36 + r() * 0.16, ZE + 0.06 + r() * 0.2]); only(LT.trough, PITCHED); litter.add(LT.trough);
    LT.scupper = pile(34, (r) => { const u = 0.08 + r() * 0.75, x = 1.9 + (r() - 0.5) * (0.7 + u * 1.6); return fl(x, TOP.membrane + 0.03 + r() * 0.1 * (1 - u), u); }); only(LT.scupper, ["membrane"]); litter.add(LT.scupper);
  }
  stage.registerPart("litter", litter, { anchor: [0.8, -0.2, ZE + 0.16], accent: "gold" });

  const branch = group("branch");
  const B = {};
  {
    const stubEnd = [3.75, 3.05, -2.2];
    branch.add(tube([[8.6, 5.6, -6.2], [6.6, 4.3, -4.6], [4.75, 3.45, -3.0], [4.3, 3.2, -2.6], stubEnd], 0.11, M.bark, 0.2, 48));
    const start = new THREE.Mesh(new THREE.CircleGeometry(0.11, 16), sectionMaterial("wood")); start.position.set(8.6, 5.6, -6.2); start.lookAt(10.6, 6.9, -7.8); branch.add(start);
    B.cut = new THREE.Mesh(new THREE.CircleGeometry(0.11, 16), natural(0xf0dcae)); B.cut.position.set(...stubEnd); B.cut.lookAt(2.9, 2.8, -1.6); branch.add(B.cut);
    const kept = instanced(new THREE.IcosahedronGeometry(1, 1), natural(COLOUR.leaf, { roughness: 1 }), 5), rk = rng(9);
    [[5.0, 3.75, -3.2], [5.5, 3.95, -3.9], [4.75, 3.7, -3.6], [6.1, 4.3, -4.1], [5.6, 3.6, -3.3]].forEach((p, i) => { _d.position.set(p[0], p[1], p[2]); _d.rotation.set(rk(), rk(), rk()); const q = 0.3 + rk() * 0.12; _d.scale.set(q, q * 0.75, q); _d.updateMatrix(); kept.setMatrixAt(i, _d.matrix); });
    branch.add(kept);
    B.reach = new THREE.Group(); branch.add(B.reach);
    B.reach.add(tube([stubEnd, [3.0, 2.82, -1.65], [2.1, 2.7, -1.0], [1.5, 2.5, -0.5]], 0.085, M.bark, 0.25, 40));
    B.reach.add(tube([[3.0, 2.82, -1.65], [2.7, 2.9, -2.3], [2.2, 2.75, -2.8]], 0.05, M.bark, 0.2, 20), tube([[2.3, 2.72, -1.15], [2.6, 2.5, -0.5], [2.7, 2.3, 0.0]], 0.05, M.bark, 0.2, 20));
    const leaves = instanced(new THREE.IcosahedronGeometry(1, 1), natural(COLOUR.leaf, { roughness: 1 }), 12), r = rng(5);
    [[1.5, 2.5, -0.5], [2.1, 2.75, -1.0], [2.7, 2.3, 0.0], [2.2, 2.78, -2.8], [2.7, 2.95, -2.3], [2.6, 2.55, -0.5], [3.0, 2.95, -1.6], [1.9, 2.5, -0.2], [2.4, 2.9, -1.7], [1.2, 2.4, -0.75], [2.45, 2.45, -0.15], [1.75, 2.8, -1.4]].forEach((p, i) => { _d.position.set(p[0], p[1], p[2]); _d.rotation.set(r(), r(), r()); const s = 0.26 + r() * 0.14; _d.scale.set(s, s * 0.75, s); _d.updateMatrix(); leaves.setMatrixAt(i, _d.matrix); });
    B.reach.add(leaves);
  }
  stage.registerPart("branch", branch, { anchor: [2.1, 2.9, -1.0], accent: "gold" });

  /* ---------------------------------------------------------------- water stains, seen from the ground */
  const stain = group("stain");
  const ST = {};
  {
    const streakMat = new THREE.MeshBasicMaterial({ map: spotTexture("streak"), color: 0xffffff, transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -4, polygonOffsetUnits: -4 });
    const mk = (list) => { const m = new THREE.InstancedMesh(new THREE.PlaneGeometry(1, 1), streakMat, list.length); list.forEach(([x, yTop, z, w, h], i) => { _d.position.set(x, yTop - h / 2, z); _d.rotation.set(0, 0, 0); _d.scale.set(w, h, 1); _d.updateMatrix(); m.setMatrixAt(i, _d.matrix); }); m.renderOrder = 4; m.userData.keepDark = true; return m; };
    // overflow marks down the front of the eavestrough and on the wall below it
    ST.pitched = mk([[1.2, -0.14, ZE + 0.325, 0.2, 0.26], [1.6, -0.14, ZE + 0.325, 0.26, 0.27], [2.05, -0.14, ZE + 0.325, 0.18, 0.25], [1.3, -0.75, 0.075, 0.3, 0.9], [1.75, -0.75, 0.075, 0.4, 1.1], [2.2, -0.75, 0.075, 0.26, 0.8]]);
    only(ST.pitched, PITCHED); stain.add(ST.pitched);
    // on the flat roof: down the wall under the scupper and under a leaking cap joint
    ST.flat = mk([[1.35, 0.6, 0.06, 0.26, 1.2], [2.45, 0.6, 0.06, 0.3, 1.4], [-0.9, 1.2, 0.06, 0.3, 1.1], [-0.55, 1.2, 0.06, 0.22, 0.8]]);
    only(ST.flat, ["membrane"]); stain.add(ST.flat);
  }
  stage.registerPart("stain", stain, { anchor: [1.75, -1.2, 0.08], accent: "ember" });

  /* ---------------------------------------------------------------- upkeep tasks, numbered */
  const tasks = group("tasks");
  const TB = [1, 2, 3, 4].map((n) => { const b = badge(n); tasks.add(b); return b; });
  stage.registerPart("tasks", tasks, { anchor: [0, 0, 0], accent: "orange" });

  /* ---------------------------------------------------------------- label points and the layers switch */
  const pt = {};
  ["cover", "sheet", "under", "deck", "joint", "exit", "boot", "wear", "hail", "soft", "stain", "frame"].forEach((k) => {
    pt[k] = group("pt_" + k);
    stage.registerPart("pt_" + k, pt[k], { anchor: [0, 0, 0], accent: "orange" });
  });
  // shown only on the layers step; the scene reads how far it has faded in and floats the layers apart by that much
  const explode = group("explode");
  stage.registerPart("explode", explode, { anchor: [0, 0, 0], accent: "orange" });

  const bootP = [PIPE.x + 0.2, pipeY + 0.14, pipeZ + 0.2], bootF = [PIPE.x + 0.2, fPipeY + 0.17, fPipeZ + 0.2];
  const POINTS = {
    asphalt: {
      cover: sl(2.2, TOP.asphalt, 2.3), sheet: sl(-1.5, 0.02, 3.6), under: sl(-1.5, 0.014, 0.9), deck: sl(-2.9, 0, 2.8), joint: sl(0.85, TOP.asphalt, 2.1),
      exit: [-0.5, -0.28, ZE + 0.322], boot: bootP, wear: sl(1.3, 0.1, 1.5), hail: sl(2.4, 0.105, 3.0), soft: [1.5, -0.27, ZE + 0.325], stain: [1.75, -1.25, 0.08], frame: sl(XL, -0.22, 3.0),
    },
    metal: {
      cover: sl(2.4, TOP.metal, 2.3), sheet: sl(-1.95, 0.02, 3.2), under: sl(-1.1, 0.09, 2.1), deck: sl(-2.9, 0, 2.8), joint: sl(0.9, 0.15, 2.1),
      exit: [-0.5, -0.28, ZE + 0.322], boot: bootP, wear: sl(1.4, TOP.metal, 0.06), hail: sl(2.4, TOP.metal, 3.0), soft: [1.5, -0.27, ZE + 0.325], stain: [1.75, -1.25, 0.08], frame: sl(XL, -0.22, 3.0),
    },
    tile: {
      cover: sl(2.1, TOP.tile, 2.3), sheet: sl(-1.95, 0.02, 3.2), under: sl(-1.05, 0.12, 2.565), deck: sl(-2.9, 0, 2.8), joint: sl(0.85, 0.27, 1.64),
      exit: [-0.5, -0.28, ZE + 0.322], boot: bootP, wear: null, hail: null, soft: [1.5, -0.27, ZE + 0.325], stain: [1.75, -1.25, 0.08], frame: sl(XL, -0.3, 3.0),
    },
    membrane: {
      cover: fl(2.0, TOP.membrane, 1.6), sheet: [-1.95, YF + 0.012, -2.2], under: [-1.05, insTop(-2.2), -2.2], deck: [-2.9, YF, -2.2], joint: fl(0.9, TOP.membrane + 0.008, 0.6),
      exit: [1.9, 0.42, 0.47], boot: bootF, wear: fl(0.97, TOP.membrane + 0.03, 1.55), hail: fl(2.4, TOP.membrane, 1.2), soft: [0.0, YPAR + 0.074, -0.2], stain: [2.45, -0.2, 0.06], frame: [XL, 0.15, -2.2],
    },
  };
  // tile marks sit on tilted tiles, so their label points are worked out from the tiles themselves
  {
    const main = tiles.filter((t) => !t.a && t.sx === 1);
    const first = main.find((t) => t.j === 1 && Math.abs(t.x - 1.7) < 0.3), p = onTile(first, 0.85, 0.2);
    const zToU = (v) => sl(v[0], v[1], -v[2]);
    POINTS.tile.wear = zToU(p);
    POINTS.tile.hail = zToU(onTile(H.tilePick[0], 0.5, 0));
  }
  const POINT_LEVEL = { sheet: 1, under: 2, cover: 3, joint: 3, wear: 3, hail: 3 };
  const TASKS = {
    asphalt: [[-1.6, 0.12, ZE + 0.16], [PIPE.x, pipeY + 1.25, pipeZ], sl(2.55, 0.4, 1.9), [3.75, 3.45, -2.2]],
    metal: [[-1.6, 0.12, ZE + 0.16], [PIPE.x, pipeY + 1.25, pipeZ], sl(2.4, 0.45, 1.5), [3.75, 3.45, -2.2]],
    tile: [[-1.6, 0.12, ZE + 0.16], [PIPE.x, pipeY + 1.4, pipeZ], sl(2.125, 0.65, 2.1), [3.75, 3.45, -2.2]],
    membrane: [[1.9, 1.35, ZP - 0.45], [PIPE.x, fPipeY + 1.25, fPipeZ], fl(2.25, 0.45, 2.2), [3.75, 2.45, -2.2]],
  };

  /* ---------------------------------------------------------------- animation from the model */
  const num = (v, f) => (Number.isFinite(Number(v)) ? Number(v) : f);
  let lastKey = "", lastVariant = "", lift = 0;

  return sceneHandle(stage, (d, sim, t) => {
    const variant = VARIANT_NAMES.includes(sim.variant) ? sim.variant : "asphalt";
    const w = clamp01(num(sim.wear, 0)), storms = Math.max(0, Math.min(4, Math.round(num(sim.storms, 0)))), upkeep = num(sim.upkeep, 0) >= 0.5;
    const lit = clamp01(num(sim.litter, 0));
    const e1 = ramp(w, 0.2, 0.75), e2 = ramp(w, 0.48, 0.9), e3 = ramp(w, 0.74, 1);

    if (variant !== lastVariant) {
      lastVariant = variant;
      byVariant.forEach(([obj, names]) => { obj.visible = names.includes(variant); });
      for (const k in pt) pt[k].position.set(...POINTS[variant][k]);
      TB.forEach((b, i) => b.position.set(...TASKS[variant][i]));
      const flat = variant === "membrane";
      F.rise.position.set(0, TOP[variant] * CP, TOP[variant] * SP);
      F.plateUp.visible = variant === "metal";
      F.screws.visible = variant === "metal";
      R.slopeFrame.position.set(0, (TOP[variant] + 0.04) * CP, ZE + (TOP[variant] + 0.04) * SP);
      branch.position.y = flat ? -1.0 : 0;
      base.position.y = flat ? YBF + 2.0 : 0;
    }

    // the layers step floats each layer off the one below
    const target = t > 0.4 && explode.visible ? clamp01(num(explode.userData.revealAlpha, 0)) : 0;
    lift += (target - lift) * Math.min(1, d * 6);
    if (lift < 0.001) lift = 0;
    lifts.forEach(([obj, at, dir, level]) => { obj.position.copy(at).addScaledVector(dir, level * LIFT * lift); });
    for (const k in POINT_LEVEL) {
      const p = POINTS[variant][k], level = k === "under" && variant === "asphalt" ? 1 : POINT_LEVEL[k];
      pt[k].position.set(p[0], p[1], p[2]).addScaledVector(variant === "membrane" ? UPY : UPN, level * LIFT * lift);
    }

    const key = [variant, w, storms, upkeep, lit].join();
    if (key !== lastKey) {
      lastKey = key;
      // asphalt
      updateTabs(w, storms, upkeep);
      W.bald.count = Math.round(W.bald.instanceMatrix.count * ramp(w, 0.18, 0.95));
      W.cracks.count = Math.round(16 * e3);
      W.grit.scale.y = Math.max(0.001, 0.09 * ramp(w, 0.15, 0.9)); W.grit.position.y = -0.4 + W.grit.scale.y / 2;
      // metal: fade and chalk first, then rust
      metalMat.color.setHex(COLOUR.metalNew).lerp(_c2.setHex(COLOUR.metalOld), ramp(w, 0.1, 0.8));
      W.rust.count = Math.round(W.rust.instanceMatrix.count * e2);
      W.screwRust.count = e2 > 0.15 ? 4 : 0;
      W.streaks.count = e3 > 0.1 ? 3 : 0;
      // tile
      updateTiles(w, upkeep);
      W.moss.count = Math.round(W.moss.instanceMatrix.count * ramp(w, 0.18, 0.95));
      W.tileCracks.count = Math.round(12 * e2);
      W.tears.count = Math.round(5 * e2);
      tileUnderMat.color.setHex(COLOUR.underlay).lerp(_c2.setHex(0x6e6a60), ramp(w, 0.3, 1));
      // membrane
      memMat.color.setHex(COLOUR.memNew).lerp(_c2.setHex(COLOUR.memOld), ramp(w, 0.1, 0.9));
      W.flaps.forEach(({ hinge, gap }, i) => { const a = e1 * (i ? 0.55 : 0.8); hinge.rotation.z = a; hinge.visible = a > 0.01; gap.visible = a > 0.05; });
      W.blisterAt.forEach(([x, u, r], i) => { const s = r * e2; _d.position.set(x, TOP.membrane, -u); _d.rotation.set(0, 0, 0); _d.scale.set(Math.max(0.0001, s), Math.max(0.0001, s * 0.45), Math.max(0.0001, s)); _d.updateMatrix(); W.blisters.setMatrixAt(i, _d.matrix); });
      W.blisters.instanceMatrix.needsUpdate = true; W.blisters.visible = e2 > 0.01;
      W.pondAt.forEach(([x, u, rx, rz], i) => { _d.position.set(x, TOP.membrane + 0.003, -u); _d.rotation.set(0, 0, 0); _d.scale.set(Math.max(0.0001, rx * e3), 1, Math.max(0.0001, rz * e3)); _d.updateMatrix(); W.ponds.setMatrixAt(i, _d.matrix); _d.scale.set(Math.max(0.0001, rx * e3 + 0.05), 1, Math.max(0.0001, rz * e3 + 0.05)); _d.position.y = TOP.membrane + 0.002; _d.updateMatrix(); W.pondRim.setMatrixAt(i, _d.matrix); });
      W.ponds.instanceMatrix.needsUpdate = true; W.pondRim.instanceMatrix.needsUpdate = true; W.ponds.visible = W.pondRim.visible = e3 > 0.02;
      W.patch.visible = upkeep;
      // sealant at the boot dries out late, unless it is kept up
      sealMat.color.setHex(COLOUR.sealNew).lerp(_c2.setHex(COLOUR.sealOld), upkeep ? 0 : ramp(w, 0.45, 0.95));
      // hail
      H.bruises.count = 9 * storms; H.dents.count = 8 * storms; H.tileCracks.count = 4 * storms; H.holes.count = 3 * storms;
      H.troughDents.count = 4 * storms; H.capDents.count = 4 * storms;
      // litter, and the branch that drops it
      LT.trough.count = Math.round(44 * lit); LT.scupper.count = Math.round(34 * lit);
      B.reach.visible = !upkeep; B.cut.visible = upkeep;
    }

    const pitched = variant !== "membrane";
    if (pitched) { R.slope.update(d, { speedScale: 1, opacityScale: 1 }); R.trough.update(d, { speedScale: 1, opacityScale: 1 }); }
    else R.flat.update(d, { speedScale: 1, opacityScale: 1 });
  });
}

globalThis.STUDIO_SCENE = { mount };
