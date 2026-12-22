import * as THREE from "three";
import { addArchitecturalEdges, baseMount, createStudioStage, flowRibbon } from "lesson-engine";
import { FLOW, sceneHandle } from "../_shared/scene-kit.mjs";

/**
 * The lower part of one slope of an asphalt shingle roof, from the eavestrough up about two metres, with a short
 * piece of the outside wall below it, seen from outdoors and a little from above. The left end of the drawing is cut
 * straight through the roof and the wall (the plane X 0), so the layers show there as shaded cut faces. Along the
 * roof the layers are peeled back in a stair-step, so each one shows from above.
 *
 * VERIFIED_ARCHITECTURE (one common Canadian layout; roofs differ, see the Evidence limits):
 *   - Structure: roof trusses 600 mm apart. Each has a sloping top chord under the roof and a level bottom chord
 *     that sits on the wall's double top plate and carries the ceiling drywall. The top chords run out past the wall
 *     as the overhang and end at the fascia board. A level soffit closes the underside of the overhang.
 *   - Wood roof deck (sheets of oriented strand board) nailed over the top chords.
 *   - A metal drip edge along the eave: a flange on the deck and a face that drops in front of the fascia and into
 *     the eavestrough, so water leaves the roof clear of the wood.
 *   - A self-sticking ice and water membrane on the deck along the eave, lapped over the drip edge flange. One roll
 *     is 0.91 m wide; a second row laps 0.09 m over the first. The model decides whether one row or two is drawn.
 *   - Underlayment (a light synthetic sheet) over the rest of the deck, lapped over the top of the membrane.
 *   - A starter strip of shingle along the eave, then rows of shingles. Each shingle is 336 mm tall and leaves
 *     143 mm showing, so every point has at least two layers. The top row in the drawing is left uncovered, so its
 *     sealant strip (a dashed line of tar) and its nails, just above, can be seen. On the roof the next row covers both.
 *   - Under the deck at the eave: a foam vent baffle in each truss space keeps an air channel open above the
 *     attic insulation, which lies on the ceiling and thins out over the wall where the roof comes down.
 *   - The eavestrough hangs on the fascia. Rain runs down the shingles, off the edge and into it, then along it.
 *   - A plumbing vent pipe comes up from the house through the ceiling, the insulation and a hole in the deck. A
 *     boot flashing seals it: a metal plate with a rubber collar that grips the pipe. The top half of the plate is
 *     under the shingles above it and the bottom half lies over the shingles below. The pipe is open at the top
 *     (it lets air into the drains) and is drawn ending at the cut underside of the ceiling.
 *   - At the right end the roof meets a taller wall. Step flashing, one bent metal piece for each row of shingles,
 *     turns up the wall behind the siding, which stops short of the shingles.
 *   - Water, in three pictures: rain running down the shingles into the eavestrough; wind-driven rain pushed up
 *     under a shingle edge, landing on the underlayment and running down it to the edge; and meltwater held back
 *     by a ridge of ice at the eave, ponding level behind it and backing up under the shingles onto the membrane.
 *   - What the controls change: the slope (4 in 12 or 8 in 12) tilts the roof about its edge. The overhang slider
 *     moves the wall in or out under the roof. A plumb line 300 mm inside the wall's warm face shows how far up the
 *     roof the membrane must reach.
 *
 * Coordinates: 1 unit is 1 m. X runs along the eave from the cut plane (X 0) to X 3.4. Y is up. Z points
 * outdoors. The roof edge (the top of the deck at the eave) is the line Y 0, Z 0, and stays put. Roof parts are
 * built in a roof frame and tilted about that line: u is the distance up the slope and n the height square to the
 * deck (n 0 is the top of the deck). The wall and ceiling are built in a wall frame whose origin (the top outside
 * corner of the wall) moves with the overhang and the slope. Thin layers are drawn thicker than real: the deck
 * 30 mm, the membrane and underlayment 12 to 20 mm, each shingle 12 mm.
 */

const XL = 0, XR = 3.4, U1 = 2.2;
const DECK = 0.03, CHORD = 0.14, HEEL = DECK + CHORD;        // deck and top chord depth, square to the roof
const N0 = 0.02;                                             // underside of the shingles
const ST = 0.012, EXPO = 0.143, SH_H = 0.336, COURSES = 14, U_START = -0.015;
const courseU = (i) => U_START + i * EXPO;
const shTop = (a) => N0 + 3 * ST - (2 * ST * a) / SH_H;      // top face of a shingle, a up from its bottom edge
const PEEL = { deck: 0.95, under: 1.4, starter: 1.68, shingles: 1.95 };   // where each layer's main piece starts
const TRUSS_X = [0.3, 0.9, 1.5, 2.1, 2.7, 3.3], TW = 0.019;
const ROLL = 0.91, ROW2 = { u0: 0.82, u1: 1.73 };
const WALL = { t: 0.15, h: 0.75, siding: 0.02, sheath: 0.032, stud: 0.134 };
const PLATE = 0.09;                                          // depth of the truss bottom chord
const INS = 0.4;                                             // depth of the attic insulation
const BAFFLE = { n0: -0.097, n1: -0.085, len: 1.18 };
const PIPE = { x: 2.4, u: 1.5, r: 0.04, up: 0.42 };
const SIDE = { x0: 3.4, x1: 3.5, n1: 0.62, clad: 0.27 };
const TROUGH = { back: -0.035, front: 0.1, top: -0.05, bot: -0.17, water: -0.115 };
const ICE = { toe: 0.52, crest: [0.38, 0.29], depth: 0.1 };

const COLOUR = {
  wood: 0xdcc296, woodDark: 0xcdb083, osb: 0xd4b27e, gypsum: 0xeeece6, fill: 0xf0d79c, batt: 0xf0d595,
  shingle: 0x8d8780, starter: 0xa59f97, underlay: 0xc3cad2, membrane: 0x5b82b8, membrane2: 0x6d93c6, metal: 0xdfe3e7,
  siding: 0xb9c7b0, wrap: 0xe6edf3, fascia: 0xf1efe9, trough: 0x9aa6b2, baffle: 0x6fb2e6, pipe: 0xe4e1d8,
  rubber: 0x4a4f57, flange: 0xc3c9cf, ice: 0xb9defa, pond: 0x4aa3ff, seal: 0x2c2a2a, nail: 0xe9edf1, guide: 0xff8a1f,
  joint: 0x5f5a55, bruise: 0x3b3835, bald: 0x57514c,
};

/* ------------------------------------------------------------------ frames */
const rot = (th) => { const s = Math.sin(th), c = Math.cos(th); return { s, c, t: s / c }; };
// a point of the roof frame (x, u, n) in world coordinates, for a slope angle th
const toWorld = (th) => { const { s, c } = rot(th); return (x, u, n = 0) => [x, u * s + n * c, -u * c + n * s]; };
// the wall frame's origin: the top outside corner of the wall. The top chord's underside passes over it.
const wallTop = (th, o) => { const { c, t } = rot(th); return o * t - HEEL / c - PLATE; };

// The camera is orthographic, so presets only re-aim. az turns the view from straight at the eave round toward
// the cut end (-X); el lifts it.
// The aim point is dropped a little on the screen, so the subject sits above the caption bar.
const FRUSTUM = 2.4;
function view(az, el, at, zoom = 1, drop = 0.07) {
  const a = (az * Math.PI) / 180, e = (el * Math.PI) / 180, R = 14, k = (drop * FRUSTUM) / zoom;
  const target = [at[0] - k * Math.sin(a) * Math.sin(e), at[1] - k * Math.cos(e), at[2] + k * Math.cos(a) * Math.sin(e)];
  return { position: [target[0] - R * Math.sin(a) * Math.cos(e), target[1] + R * Math.sin(e), target[2] + R * Math.cos(a) * Math.cos(e)], target, zoom };
}
// Targets are given on the roof, so each slope gets its own aim.
function presetsFor(th) {
  const W = toWorld(th);
  return {
    hero: view(36, 30, W(1.7, 0.85, -0.2), 0.44),
    shingles: view(26, 36, W(1.75, 0.95, -0.15), 0.46),
    under: view(34, 33, W(1.7, 0.85, -0.2), 0.45),
    layers: view(42, 34, W(1.7, 0.85, -0.2), 0.44),
    eave: view(40, 25, W(1.7, 0.8, -0.2), 0.45, 0.1),
    holes: view(30, 30, W(1.75, 0.9, -0.15), 0.46),
    wrong: view(28, 36, W(1.75, 0.95, -0.15), 0.4, 0.15),
    tryit: view(56, 21, W(1.6, 0.85, -0.25), 0.46),
  };
}
const TH_LOW = Math.atan(4 / 12), TH_STEEP = Math.atan(8 / 12);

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
const basic = (hex, o = {}) => new THREE.MeshBasicMaterial({ color: hex, side: THREE.DoubleSide, ...o });

const SECTION = {
  wood: { base: "#dcc296", ink: "#a98657", scale: 0.12 },
  osb: { base: "#d4b27e", ink: "#9c7a48", scale: 0.06 },
  gypsum: { base: "#eeece6", ink: "#b2ada3", scale: 0.08 },
  fill: { base: "#f0d79c", ink: "#c09a4a", scale: 0.16 },
  batt: { base: "#f2d89c", ink: "#c09a4a", scale: 0.14 },
  siding: { base: "#c0cdb8", ink: "#84947b", scale: 0.06 },
  ice: { base: "#b9defa", ink: "#6a9cc9", scale: 0.12 },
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
    g.lineWidth = 1.5;
    for (let i = 0; i < 30; i++) { g.beginPath(); g.arc(rnd() * N, rnd() * N, 3 + rnd() * 4, rnd() * 3, rnd() * 3 + 3.5); g.stroke(); }
  } else if (kind === "batt") {
    g.lineWidth = 2; g.beginPath();
    for (let k = 0; k <= 64; k++) { const t = k / 64, a = t * Math.PI * 8; g.lineTo(N / 2 + Math.cos(a) * N * 0.36, t * N + Math.sin(a) * 6); }
    g.stroke();
  } else if (kind === "siding") {
    for (let y = 0; y < N; y += 32) { g.beginPath(); g.moveTo(0, y); g.lineTo(N, y + 8); g.stroke(); }
  } else if (kind === "ice") {
    g.lineWidth = 1.2;
    for (let x = -N; x < N * 2; x += 22) { g.beginPath(); g.moveTo(x, N); g.lineTo(x + N * 0.6, 0); g.stroke(); }
  }
  const t = new THREE.CanvasTexture(c);
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.colorSpace = THREE.SRGBColorSpace;
  t.repeat.set(1 / H.scale, 1 / H.scale);
  return (hatchCache[kind] = t);
}
const sectionMats = {};
function sectionMat(kind) {
  if (sectionMats[kind]) return sectionMats[kind];
  const t = hatchTexture(kind);
  const m = new THREE.MeshStandardMaterial({ color: t ? 0xffffff : new THREE.Color(SECTION[kind].base).getHex(), map: t, roughness: 0.95, metalness: 0 });
  m.userData.lockColor = true;
  return (sectionMats[kind] = m);
}

/* ------------------------------------------------------------------ geometry helpers */
const boxGeoCache = {};
function block(x0, x1, y0, y1, z0, z1, mat, edge = 30) {
  const k = [x1 - x0, y1 - y0, z1 - z0].map((v) => v.toFixed(4)).join();
  const geo = boxGeoCache[k] || (boxGeoCache[k] = new THREE.BoxGeometry(x1 - x0, y1 - y0, z1 - z0));
  const m = new THREE.Mesh(geo, mat);
  m.position.set((x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2);
  m.castShadow = true; m.receiveShadow = true;
  if (edge) addArchitecturalEdges(m, edge);
  return m;
}
// a box in the roof frame: X, distance up the slope, height square to the deck
const rblock = (x0, x1, u0, u1, n0, n1, mat, edge = 30) => block(x0, x1, n0, n1, -u1, -u0, mat, edge);
// a box whose size is set later (the wall moves and the roof tilts)
const UNIT = new THREE.BoxGeometry(1, 1, 1);
function dbox(mat, edge = 30) {
  const m = new THREE.Mesh(UNIT, mat);
  m.castShadow = true; m.receiveShadow = true;
  if (edge) addArchitecturalEdges(m, edge);
  return m;
}
function put(m, x0, x1, y0, y1, z0, z1) {
  m.scale.set(Math.max(1e-4, x1 - x0), Math.max(1e-4, y1 - y0), Math.max(1e-4, z1 - z0));
  m.position.set((x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2);
}
const rput = (m, x0, x1, u0, u1, n0, n1) => put(m, x0, x1, n0, n1, -u1, -u0);
// A section pushed along X from x0 to x1. The points are [p, q]: q is up (or square to the roof) and p is the
// distance back from the frame's Z 0 (up the slope in the roof frame, into the house in the wall frame).
// The two ends get the cap material (section shading), the long faces the side material.
function prismGeo(pts, x0, x1) {
  const g = new THREE.ExtrudeGeometry(new THREE.Shape(pts.map(([p, q]) => new THREE.Vector2(p, q))), { depth: x1 - x0, bevelEnabled: false, steps: 1, curveSegments: 4 });
  g.rotateY(Math.PI / 2);          // (x, y, z) -> (z, y, -x)
  g.translate(x0, 0, 0);
  return g;
}
function prism(pts, x0, x1, capMat, sideMat, edge = 30) {
  const m = new THREE.Mesh(prismGeo(pts, x0, x1), [capMat, sideMat]);
  m.castShadow = true; m.receiveShadow = true;
  if (edge) addArchitecturalEdges(m, edge);
  return m;
}
function setGeo(mesh, geo) {
  mesh.geometry.dispose();
  mesh.geometry = geo;
  for (const c of mesh.children) if (c.isLineSegments) { c.geometry.dispose(); c.geometry = new THREE.EdgesGeometry(geo, 30); }
}
const rect = (p0, p1, q0, q1) => [[p0, q0], [p1, q0], [p1, q1], [p0, q1]];
const group = (name) => { const g = new THREE.Group(); g.name = "part_" + name; return g; };

/* ------------------------------------------------------------------ the scene */
export function mount(canvas, ctx = {}) {
  const stage = createStudioStage(canvas, {
    theme: ctx.theme === "dark" ? "dark" : "light",
    frustumSize: FRUSTUM,
    cameraPresets: presetsFor(TH_LOW),
    initialCamera: "hero",
    pixelRatioCap: 2,
  });
  const base = baseMount({ y: 0, radius: 2.3 });
  base.position.set(1.7, -1, -0.9);
  stage.root.add(base);

  const M = {
    wood: natural(COLOUR.wood), woodDark: natural(COLOUR.woodDark), osb: natural(COLOUR.osb), gypsum: natural(COLOUR.gypsum),
    fill: natural(COLOUR.fill, { roughness: 0.98 }), shingle: natural(COLOUR.shingle, { roughness: 0.97 }),
    starter: natural(COLOUR.starter, { roughness: 0.97 }), underlay: natural(COLOUR.underlay, { roughness: 0.7 }),
    membrane: natural(COLOUR.membrane, { roughness: 0.75 }), membrane2: natural(COLOUR.membrane2, { roughness: 0.75 }),
    metal: natural(COLOUR.metal, { roughness: 0.35, metalness: 0.35 }), siding: natural(COLOUR.siding, { roughness: 0.7 }),
    wrap: natural(COLOUR.wrap, { roughness: 0.6 }), fascia: natural(COLOUR.fascia), trough: natural(COLOUR.trough, { roughness: 0.4, metalness: 0.3 }),
    baffle: natural(COLOUR.baffle, { roughness: 0.8 }), pipe: natural(COLOUR.pipe, { roughness: 0.5 }),
    flange: natural(COLOUR.flange, { roughness: 0.35, metalness: 0.4 }), ice: natural(COLOUR.ice, { roughness: 0.3 }),
  };
  // flashing metal: not colour-locked, so the step that explains it can tint it
  M.tin = new THREE.MeshStandardMaterial({ color: COLOUR.flange, roughness: 0.4, metalness: 0.35 });
  M.rubber = new THREE.MeshStandardMaterial({ color: COLOUR.rubber, roughness: 0.9, metalness: 0 });
  M.rubber.userData.lockColor = true; M.rubber.userData.keepDark = true;
  const water = (op) => {
    const m = new THREE.MeshStandardMaterial({ color: COLOUR.pond, transparent: true, opacity: op, roughness: 0.2, metalness: 0, depthWrite: false });
    m.userData.baseOpacity = op; m.userData.baseTransparent = true; m.userData.isLiquid = true; m.userData.lockColor = true;
    return m;
  };

  const roofParts = [], houseParts = [], worldKids = [], relayouts = [];
  const roofPart = (name) => { const g = group(name); roofParts.push(g); return g; };
  const housePart = (name) => { const g = group(name); houseParts.push(g); return g; };
  // a child of a roof part that stays upright: it is turned back each time the roof tilts, and set at pos(th, o)
  const upright = (parent, pos) => { const g = new THREE.Group(); parent.add(g); worldKids.push({ g, pos }); return g; };

  /* ---------------------------------------------------------------- the outside wall */
  // wall frame: Y 0 is the top of the top plate, Z 0 the outside face; the room is at -Z
  const wall = housePart("wall");
  {
    const W = (z0, z1, y0, y1, cap, side) => wall.add(prism(rect(-z1, -z0, y0, y1), XL, XR, sectionMat(cap), side));
    W(-WALL.siding, 0, -WALL.h, 0, "siding", M.siding);
    W(-WALL.sheath, -WALL.siding, -WALL.h, 0, "osb", M.osb);
    W(-WALL.stud, -WALL.sheath, -WALL.h, -0.076, "batt", M.wood);
    W(-WALL.stud, -WALL.sheath, -0.076, -0.038, "wood", M.wood);
    W(-WALL.stud, -WALL.sheath, -0.038, 0, "wood", M.wood);
    W(-WALL.t, -WALL.stud, -WALL.h, -0.016, "gypsum", M.gypsum);
  }
  stage.registerPart("wall", wall, { anchor: [XL - 0.002, -0.45, -0.08], accent: "gold" });

  /* ---------------------------------------------------------------- ceiling, and the trusses' bottom chords */
  const ceiling = housePart("ceiling");
  const ceilBox = dbox(M.gypsum); ceiling.add(ceilBox);
  stage.registerPart("ceiling", ceiling, { anchor: [XL - 0.002, -0.008, -0.6], accent: "gold" });
  relayouts.push(({ Lb }) => put(ceilBox, XL, XR, -0.016, 0, -Lb, -WALL.stud));

  /* ---------------------------------------------------------------- attic insulation */
  const insulation = housePart("insulation");
  // top of the insulation: level at INS, lower where the baffle comes down over the wall
  const insPts = ({ c, t, Lb }) => {
    const k0 = PLATE + (HEEL + BAFFLE.n0) / c - 0.004;            // under the baffle, over the outside face of the wall
    const pk = Math.min(Lb, Math.max(0.02, (INS - k0) / t));      // where the level top meets the baffle
    return [[0, 0], [Lb, 0], [Lb, INS], [pk, INS], [0, k0]];
  };
  const insMesh = prism(insPts({ ...rot(TH_LOW), Lb: 1.4 }), XL, XR, sectionMat("fill"), M.fill);
  insulation.add(insMesh);
  stage.registerPart("insulation", insulation, { anchor: [XL - 0.002, 0.22, -0.95], accent: "orange" });
  relayouts.push((L) => setGeo(insMesh, prismGeo(insPts(L), XL, XR)));

  /* ---------------------------------------------------------------- trusses */
  const trusses = roofPart("trusses");
  TRUSS_X.forEach((x) => trusses.add(rblock(x - TW, x + TW, 0.07, U1, -HEEL, -DECK, M.wood)));
  const chordKid = upright(trusses, (th, o) => [0, wallTop(th, o), -o]);
  const chords = TRUSS_X.map((x) => { const m = dbox(M.woodDark); chordKid.add(m); return m; });
  stage.registerPart("trusses", trusses, { anchor: [TRUSS_X[1], -DECK + 0.002, -1.25], accent: "orange" });
  relayouts.push(({ Lb }) => chords.forEach((m, i) => put(m, TRUSS_X[i] - TW, TRUSS_X[i] + TW, 0, PLATE, -Lb, 0)));

  /* ---------------------------------------------------------------- vent baffles, one in each truss space */
  const baffle = roofPart("baffle");
  const bays = [[XL, TRUSS_X[0] - TW], ...TRUSS_X.slice(0, -1).map((x, i) => [x + TW, TRUSS_X[i + 1] - TW])];
  const baffles = bays.map(() => { const m = dbox(M.baffle); baffle.add(m); return m; });
  stage.registerPart("baffle", baffle, { anchor: [0.6, BAFFLE.n1 + 0.002, -1.0], accent: "cobalt" });
  relayouts.push(({ o, c }) => baffles.forEach((m, i) => rput(m, bays[i][0], bays[i][1], o / c - 0.1, o / c - 0.1 + BAFFLE.len, BAFFLE.n0, BAFFLE.n1)));

  /* ---------------------------------------------------------------- roof deck */
  const deck = roofPart("deck"), peelDeck = roofPart("peel_deck");
  deck.add(prism(rect(0, U1, -DECK, 0), PEEL.deck, XR, sectionMat("osb"), M.osb));
  peelDeck.add(prism(rect(0, U1, -DECK, 0), XL, PEEL.deck, sectionMat("osb"), M.osb));
  stage.registerPart("deck", deck, { anchor: [(PEEL.deck + PEEL.under) / 2, 0.002, -1.5], accent: "orange" });
  stage.registerPart("peel_deck", peelDeck, { anchor: [0.45, 0.002, -1.5], accent: "orange" });

  /* ---------------------------------------------------------------- fascia and soffit (upright, fixed at the roof edge) */
  const fascia = group("fascia");
  fascia.add(block(XL, XR, -0.24, -0.022, -0.06, -0.035, M.fascia));
  const soffit = dbox(M.fascia); fascia.add(soffit);
  stage.registerPart("fascia", fascia, { anchor: [XL - 0.002, -0.15, -0.047], accent: "gold" });
  relayouts.push(({ o }) => put(soffit, XL, XR, -0.24, -0.228, -o, -0.06));

  /* ---------------------------------------------------------------- drip edge */
  const dripEdge = roofPart("drip_edge");
  dripEdge.add(rblock(XL, XR, 0, 0.075, 0, 0.005, M.metal));
  const dripFace = upright(dripEdge, () => [0, 0, 0]);
  dripFace.add(block(XL, XR, -0.07, 0.005, 0, 0.006, M.metal));
  dripFace.add(block(XL, XR, -0.078, -0.07, 0, 0.022, M.metal, 0));
  stage.registerPart("drip_edge", dripEdge, { anchor: [(PEEL.deck + PEEL.under) / 2, 0.006, -0.04], accent: "teal" });

  /* ---------------------------------------------------------------- eavestrough */
  const eavestrough = group("eavestrough");
  {
    const T = TROUGH;
    // profile, [distance back from Z 0, Y]: back wall, floor, a front wall that leans out, and a rolled lip
    const prof = [[-T.back, T.top], [-T.back - 0.005, T.top], [-T.back - 0.005, T.bot + 0.005], [-0.07, T.bot + 0.005], [-T.front + 0.006, T.top - 0.01],
      [-T.front, T.top - 0.01], [-0.076, T.bot], [-T.back, T.bot]];
    eavestrough.add(prism(prof, XL, XR, M.trough, M.trough, 20));
    for (const x of [0.45, 1.6, 2.75]) eavestrough.add(block(x - 0.012, x + 0.012, T.top - 0.012, T.top - 0.006, T.back, T.front - 0.003, M.trough, 0));   // hangers
    eavestrough.add(block(XR - 0.006, XR, T.bot, T.top - 0.01, T.back, 0.074, M.trough, 0));                                                              // end cap at the wall
  }
  stage.registerPart("eavestrough", eavestrough, { anchor: [1.15, TROUGH.top - 0.03, TROUGH.front], accent: "teal" });

  /* ---------------------------------------------------------------- ice and water membrane, one row or two */
  const membrane = roofPart("membrane"), peelMembrane = roofPart("peel_membrane");
  membrane.add(rblock(PEEL.under, XR, 0, ROLL, 0, 0.012, M.membrane));
  peelMembrane.add(rblock(XL, PEEL.under, 0, ROLL, 0, 0.012, M.membrane));
  const row2 = [rblock(PEEL.under, XR, ROW2.u0, ROW2.u1, 0, 0.016, M.membrane2), rblock(XL, PEEL.under, ROW2.u0, ROW2.u1, 0, 0.016, M.membrane2)];
  membrane.add(row2[0]); peelMembrane.add(row2[1]);
  stage.registerPart("membrane", membrane, { anchor: [PEEL.under + 0.14, 0.014, -0.45], accent: "cobalt" });
  stage.registerPart("peel_membrane", peelMembrane, { anchor: [0.5, 0.014, -0.45], accent: "cobalt" });
  // where a second row would lie, for a label
  stage.registerPart("row2_label", roofPart("row2_label"), { anchor: [1.0, 0.018, -1.3], accent: "cobalt" });

  /* ---------------------------------------------------------------- underlayment above the membrane */
  const underlay = roofPart("underlayment"), peelUnderlay = roofPart("peel_underlay");
  const under = [dbox(M.underlay), dbox(M.underlay)];
  underlay.add(under[0]); peelUnderlay.add(under[1]);
  stage.registerPart("underlayment", underlay, { anchor: [(PEEL.under + PEEL.shingles) / 2, 0.022, -1.95], accent: "teal" });
  stage.registerPart("peel_underlay", peelUnderlay, { anchor: [0.5, 0.022, -1.95], accent: "teal" });
  relayouts.push(({ rows }) => {
    const u0 = (rows > 1 ? ROW2.u1 : ROLL) - 0.1;
    rput(under[0], PEEL.under, XR, u0, U1, 0, N0); rput(under[1], XL, PEEL.under, u0, U1, 0, N0);
    row2.forEach((m) => { m.visible = rows > 1; });
  });

  /* ---------------------------------------------------------------- starter strip and shingles */
  const starter = roofPart("starter"), peelStarter = roofPart("peel_starter");
  const starterPts = [[U_START, N0], [0.19, N0], [0.19, N0 + 0.87 * ST], [U_START, N0 + 2 * ST]];
  starter.add(prism(starterPts, PEEL.starter, XR, M.starter, M.starter, 30));
  peelStarter.add(prism(starterPts, XL, PEEL.starter, M.starter, M.starter, 30));
  stage.registerPart("starter", starter, { anchor: [(PEEL.starter + PEEL.shingles) / 2, N0 + 1.5 * ST, -0.08], accent: "gold" });
  stage.registerPart("peel_starter", peelStarter, { anchor: [0.6, N0 + 1.5 * ST, -0.08], accent: "gold" });

  // one row (course) of shingles: thick end down, lying on the row below
  const coursePts = [[0, 2 * ST], [SH_H, 0], [SH_H, ST], [0, 3 * ST]];
  const tintC = new THREE.Color(), d = new THREE.Object3D();
  function courseRun(x0, x1) {
    const inst = new THREE.InstancedMesh(prismGeo(coursePts, 0, x1 - x0), M.shingle, COURSES);
    for (let i = 0; i < COURSES; i++) {
      d.position.set(x0, N0, -courseU(i)); d.rotation.set(0, 0, 0); d.scale.set(1, 1, 1); d.updateMatrix();
      inst.setMatrixAt(i, d.matrix);
      const v = 0.9 + 0.1 * Math.abs(Math.sin(i * 2.4 + 0.5));
      inst.setColorAt(i, tintC.setRGB(v, v, v));
    }
    inst.castShadow = true; inst.receiveShadow = true;
    return inst;
  }
  // the ends of the shingles in each row, staggered from row to row
  const jointMat = natural(COLOUR.joint);
  jointMat.userData.keepDark = true;
  function joints(x0, x1) {
    const at = [];
    for (let i = 0; i < COURSES; i++) for (let x = ((i * 0.37) % 1) - 1; x < x1; x += 1) if (x > x0 + 0.06 && x < x1 - 0.06) at.push([x, i]);
    const inst = new THREE.InstancedMesh(new THREE.BoxGeometry(0.008, 0.003, EXPO - 0.012), jointMat, at.length);
    at.forEach(([x, i], k) => {
      d.position.set(x, shTop(EXPO / 2) + 0.001, -(courseU(i) + EXPO / 2)); d.rotation.set(-Math.atan((2 * ST) / SH_H), 0, 0); d.scale.set(1, 1, 1); d.updateMatrix();
      inst.setMatrixAt(k, d.matrix);
    });
    return inst;
  }
  const shingles = roofPart("shingles"), peelShingles = roofPart("peel_shingles");
  shingles.add(courseRun(PEEL.shingles, XR), joints(PEEL.shingles, XR));
  peelShingles.add(courseRun(XL, PEEL.shingles), joints(XL, PEEL.shingles));
  stage.registerPart("shingles", shingles, { anchor: [2.95, shTop(0.07), -(courseU(4) + 0.07)], accent: "orange" });
  stage.registerPart("peel_shingles", peelShingles, { anchor: [0.9, shTop(0.07), -(courseU(4) + 0.07)], accent: "orange" });
  // the cut edge of the shingle rows, where the overlap shows
  stage.registerPart("overlap_label", roofPart("overlap_label"), { anchor: [PEEL.shingles - 0.002, N0 + 2.4 * ST, -(courseU(6) + 0.02)], accent: "orange" });

  // on the top row, left uncovered: the sealant strip and the nails
  const TOP = COURSES - 1;
  const sealant = roofPart("sealant"), nails = roofPart("nails");
  {
    const dashes = [], heads = [];
    for (let x = PEEL.shingles + 0.05; x < XR - 0.12; x += 0.115) dashes.push(x);
    for (let x = PEEL.shingles + 0.12; x < XR - 0.05; x += 0.25) heads.push(x);
    const sealMat = new THREE.MeshStandardMaterial({ color: COLOUR.seal, roughness: 0.3, metalness: 0.1 });
    sealMat.userData.keepDark = true; sealMat.userData.lockColor = true;
    const si = new THREE.InstancedMesh(new THREE.BoxGeometry(0.085, 0.004, 0.03), sealMat, dashes.length);
    dashes.forEach((x, k) => { d.position.set(x + 0.0425, shTop(0.158) + 0.0015, -(courseU(TOP) + 0.158)); d.rotation.set(-Math.atan((2 * ST) / SH_H), 0, 0); d.updateMatrix(); si.setMatrixAt(k, d.matrix); });
    si.userData.keepDark = true;
    sealant.add(si);
    const ni = new THREE.InstancedMesh(new THREE.CylinderGeometry(0.017, 0.017, 0.005, 14), natural(COLOUR.nail, { roughness: 0.3, metalness: 0.5 }), heads.length);
    heads.forEach((x, k) => { d.position.set(x, shTop(0.2) + 0.002, -(courseU(TOP) + 0.2)); d.rotation.set(-Math.atan((2 * ST) / SH_H), 0, 0); d.updateMatrix(); ni.setMatrixAt(k, d.matrix); });
    nails.add(ni);
  }
  stage.registerPart("sealant", sealant, { anchor: [2.2, shTop(0.158) + 0.004, -(courseU(TOP) + 0.158)], accent: "ember" });
  stage.registerPart("nails", nails, { anchor: [2.87, shTop(0.2) + 0.005, -(courseU(TOP) + 0.2)], accent: "gold" });

  /* ---------------------------------------------------------------- the plumbing vent pipe and its boot flashing */
  const ventPipe = group("vent_pipe");
  const pipeMesh = new THREE.Mesh(new THREE.CylinderGeometry(PIPE.r, PIPE.r, 1, 28), M.pipe);
  pipeMesh.castShadow = true; addArchitecturalEdges(pipeMesh, 40);
  const pipeMouth = new THREE.Mesh(new THREE.CircleGeometry(PIPE.r - 0.007, 24), basic(0x24232a));
  pipeMouth.rotation.x = -Math.PI / 2; pipeMouth.userData.keepDark = true;
  // a coupling where the pipe is cut off at the underside of the ceiling
  const pipeFoot = new THREE.Mesh(new THREE.CylinderGeometry(PIPE.r + 0.008, PIPE.r + 0.008, 0.05, 28), M.pipe);
  ventPipe.add(pipeMesh, pipeMouth, pipeFoot);
  stage.registerPart("vent_pipe", ventPipe, { anchor: [-PIPE.r * 0.7, 0.3, PIPE.r * 0.7], accent: "teal" });
  relayouts.push(({ th, o }) => {
    const [x, y, z] = toWorld(th)(PIPE.x, PIPE.u, 0);
    const y0 = wallTop(th, o) - 0.016, y1 = y + PIPE.up;
    ventPipe.position.set(x, y, z);
    pipeMesh.scale.y = y1 - y0; pipeMesh.position.y = (y0 + y1) / 2 - y;
    pipeMouth.position.y = PIPE.up + 0.001;
    pipeFoot.position.y = y0 - y + 0.025;
  });

  const boot = roofPart("boot");
  // the plate: its lower half lies over the shingles; its upper half is hidden under the rows above
  boot.add(rblock(PIPE.x - 0.2, PIPE.x + 0.2, PIPE.u - 0.23, courseU(11) - 0.002, N0 + 2 * ST, N0 + 3 * ST + 0.004, M.tin));
  const collar = upright(boot, (th) => toWorld(th)(PIPE.x, PIPE.u, 0));
  {
    const cone = new THREE.Mesh(new THREE.CylinderGeometry(PIPE.r + 0.006, 0.105, 0.2, 32), M.rubber);
    cone.position.y = 0.06; cone.castShadow = true; cone.userData.keepDark = true;
    const ring = new THREE.Mesh(new THREE.TorusGeometry(PIPE.r + 0.007, 0.008, 10, 32), M.rubber);
    ring.rotation.x = Math.PI / 2; ring.position.y = 0.16; ring.userData.keepDark = true;
    collar.add(cone, ring);
  }
  stage.registerPart("boot", boot, { anchor: [PIPE.x - 0.15, N0 + 3 * ST + 0.006, -(PIPE.u - 0.18)], accent: "orange" });

  /* ---------------------------------------------------------------- the taller wall at the right end, with step flashing */
  const sideWall = roofPart("side_wall");
  sideWall.add(rblock(SIDE.x0, SIDE.x1, -0.3, U1, -0.3, SIDE.n1, M.wrap));
  sideWall.add(rblock(SIDE.x0 - 0.03, SIDE.x0, -0.3, U1, SIDE.clad, SIDE.n1, M.siding));
  stage.registerPart("side_wall", sideWall, { anchor: [SIDE.x0 - 0.031, 0.42, -1.2], accent: "gold" });
  const stepFlashing = roofPart("step_flashing");
  {
    const inst = new THREE.InstancedMesh(new THREE.BoxGeometry(0.008, 0.2, 0.24), M.tin, COURSES);
    for (let i = 0; i < COURSES; i++) {
      d.position.set(SIDE.x0 - 0.004 - (i % 2) * 0.005, N0 + ST + 0.1 + 0.02, -(courseU(i) + 0.1)); d.rotation.set(-0.16, 0, 0); d.scale.set(1, 1, 1); d.updateMatrix();
      inst.setMatrixAt(i, d.matrix);
    }
    stepFlashing.add(inst);
    // the leg of the lowest piece that lies on the roof, under the first row
    stepFlashing.add(rblock(SIDE.x0 - 0.13, SIDE.x0, U_START - 0.004, 0.2, N0 + 3 * ST, N0 + 3 * ST + 0.004, M.tin, 0));
  }
  stage.registerPart("step_flashing", stepFlashing, { anchor: [SIDE.x0 - 0.015, N0 + ST + 0.15, -(courseU(6) + 0.1)], accent: "teal" });

  /* ---------------------------------------------------------------- water: one set of ribbons for each slope */
  const perSlope = (make) => {
    const sets = [TH_LOW, TH_STEEP].map((th) => make(toWorld(th), th));
    sets.forEach((s) => s.group.traverse((o) => { o.frustumCulled = false; }));
    return sets;
  };
  const SURF = N0 + 3 * ST + 0.012;                                 // just above the shingles
  const fall = (x, z0 = 0.03) => [[x, -0.03, z0], [x, -0.075, z0 + 0.012], [x, TROUGH.water + 0.01, z0 + 0.015]];

  // rain: down the shingles, off the edge, into the eavestrough and along it
  const RAIN_X = [2.12, 2.82, 3.16];
  const rainSets = perSlope((W) => {
    const g = new THREE.Group();
    const face = flowRibbon({ curves: RAIN_X.map((x) => [W(x, 2.12, SURF), W(x, 1.4, SURF), W(x, 0.7, SURF), W(x, 0.15, SURF), W(x, -0.01, SURF)]), radius: 0.03, color: FLOW.drain, speed: 0.75, particleCount: 36, opacity: 0.92, swirlAmp: 0.002 });
    // the ribbons fade toward their ends, so the drop into the eavestrough is its own short ribbon
    const drip = flowRibbon({ curves: RAIN_X.map((x) => [W(x, 0.5, SURF), W(x, 0.2, SURF), W(x, 0.0, SURF), W(x, -0.02, SURF - 0.01), ...fall(x)]), radius: 0.03, color: FLOW.drain, speed: 0.6, particleCount: 24, opacity: 0.95, swirlAmp: 0.002 });
    g.add(face.group, drip.group);
    return { group: g, ribbons: [face, drip] };
  });
  const rain = group("rain");
  rainSets.forEach((s) => rain.add(s.group));
  // water standing in the eavestrough, and a stream along it to the cut end
  rain.add(block(XL + 0.002, XR - 0.008, TROUGH.bot + 0.006, TROUGH.water, TROUGH.back + 0.006, 0.076, water(0.75), 0));
  const troughFlow = flowRibbon({ curves: [[[3.25, TROUGH.water + 0.006, 0.03], [2.2, TROUGH.water + 0.006, 0.03], [1.1, TROUGH.water + 0.006, 0.03], [XL + 0.02, TROUGH.water + 0.006, 0.03]]], radius: 0.028, color: FLOW.drain, speed: 0.5, particleCount: 26, opacity: 0.9, swirlAmp: 0.002 });
  rain.add(troughFlow.group);
  stage.registerPart("rain", rain, { anchor: [2.08, 0, 0], accent: "cobalt" });
  const rainLabel = roofPart("rain_label");
  stage.registerPart("rain_label", rainLabel, { anchor: [RAIN_X[2], SURF, -0.55], accent: "cobalt" });

  // wind-driven rain: blown up the roof, in under the cut edge of a shingle row, onto the underlayment and back down it
  const S = PEEL.shingles, WX = (PEEL.under + PEEL.starter) / 2;
  const windSets = perSlope((W) => {
    const g = new THREE.Group();
    const gust = flowRibbon({
      curves: [[[S + 0.7, 0.32, 0.75], W(S + 0.37, 0.1, 0.16), W(S + 0.2, 0.42, 0.075), W(S + 0.08, 0.62, 0.06), W(S - 0.005, 0.7, 0.034), W(S - 0.06, 0.78, 0.03), W(S - 0.12, 0.86, 0.03)]],
      radius: 0.032, color: FLOW.coldWater, speed: 0.6, particleCount: 20, opacity: 0.95, swirlAmp: 0.004,
    });
    const run = flowRibbon({
      curves: [[W(S - 0.08, 0.8, 0.03), W(S - 0.14, 0.88, 0.03), W(S - 0.21, 0.84, 0.03), W(S - 0.22, 0.5, 0.03), W(WX, 0.24, 0.03), W(WX, 0.02, 0.03), W(WX, -0.012, 0.02), ...fall(WX, 0.012)]],
      radius: 0.03, color: FLOW.coldWater, speed: 0.5, particleCount: 18, opacity: 0.95, swirlAmp: 0.002,
    });
    g.add(gust.group, run.group);
    return { group: g, ribbons: [gust, run] };
  });
  const windRain = group("wind_rain");
  windSets.forEach((s) => windRain.add(s.group));
  stage.registerPart("wind_rain", windRain, { anchor: [WX, 0, 0], accent: "cobalt" });
  stage.registerPart("wind_label", roofPart("wind_label"), { anchor: [S - 0.22, 0.032, -0.6], accent: "cobalt" });

  /* ---------------------------------------------------------------- ice at the eave, the pond behind it, and the backed-up water */
  const ice = roofPart("ice");
  {
    const top = N0 + 3 * ST - 0.006;
    ice.add(prism([[-0.03, top], [ICE.toe, top], [ICE.crest[0] + 0.05, ICE.crest[1] - 0.02], ICE.crest, [0.2, 0.27], [0.05, 0.2], [-0.03, 0.13]], PEEL.shingles, XR, sectionMat("ice"), M.ice));
    const up = upright(ice, () => [0, 0, 0]);
    up.add(block(PEEL.shingles, XR - 0.008, TROUGH.bot + 0.006, TROUGH.top + 0.05, TROUGH.back + 0.006, TROUGH.front - 0.004, M.ice, 0));
    const cone = new THREE.ConeGeometry(0.022, 1, 8);
    cone.rotateX(Math.PI); cone.translate(0, -0.5, 0);
    const N = 13, icicles = new THREE.InstancedMesh(cone, M.ice, N);
    for (let i = 0; i < N; i++) {
      const len = 0.18 + 0.3 * Math.abs(Math.sin(i * 2.3 + 0.7)), r = 0.8 + 0.4 * Math.abs(Math.cos(i * 1.7));
      d.position.set(PEEL.shingles + 0.07 + (i * (XR - PEEL.shingles - 0.14)) / (N - 1), TROUGH.top, TROUGH.front - 0.01); d.rotation.set(0, 0, 0); d.scale.set(r, len, r); d.updateMatrix();
      icicles.setMatrixAt(i, d.matrix);
    }
    up.add(icicles);
  }
  stage.registerPart("ice", ice, { anchor: [2.6, 0.275, -0.25], accent: "cobalt" });

  // level water behind the ice, 100 mm deep at the foot of the ice; it reaches 0.1 / sin(slope) up the roof
  const pondTop = N0 + 3 * ST - 0.006;
  const pondEnd = (s) => ICE.toe + ICE.depth / s;
  const pondPts = ({ s, c }) => {
    // where the water line meets the back of the ice: the point on the line from the toe to the crest that is 100 mm higher than the toe
    const du = ICE.crest[0] - ICE.toe, dn = ICE.crest[1] - pondTop;
    const k = ICE.depth / (du * s + dn * c);
    return [[ICE.toe, pondTop], [pondEnd(s), pondTop], [ICE.toe + du * k, pondTop + dn * k]];
  };
  const pond = roofPart("pond");
  const pondMat = water(0.82);
  const pondMesh = prism(pondPts(rot(TH_LOW)), PEEL.shingles, XR - 0.03, pondMat, pondMat, 0);
  // water that has backed up under the shingles, seen where the shingles are cut away: it lies on the membrane
  const film = dbox(water(0.85), 0);
  pond.add(pondMesh, film);
  stage.registerPart("pond", pond, { anchor: [2.6, pondTop + 0.03, -(ICE.toe + 0.1)], accent: "cobalt" });
  stage.registerPart("backup_label", roofPart("backup_label"), { anchor: [PEEL.shingles - 0.1, 0.02, -0.5], accent: "cobalt" });
  relayouts.push((L) => {
    setGeo(pondMesh, prismGeo(pondPts(L), PEEL.shingles, XR - 0.03));
    rput(film, PEEL.shingles - 0.2, PEEL.shingles, 0.2, pondEnd(L.s) - 0.01, 0.012, 0.019);
  });

  const meltSets = perSlope((W, th) => {
    const g = new THREE.Group(), end = pondEnd(Math.sin(th));
    const down = flowRibbon({ curves: [2.2, 2.95].map((x) => [W(x, 2.1, SURF), W(x, 1.5, SURF), W(x, end + 0.25, SURF), W(x, end - 0.02, SURF + 0.02), W(x, end - 0.12, SURF + 0.03)]), radius: 0.03, color: FLOW.drain, speed: 0.45, particleCount: 22, opacity: 0.92, swirlAmp: 0.002 });
    // out of the pond, in under the cut edge of the shingles and up the membrane as far as the pond is high
    const back = flowRibbon({ curves: [[W(S + 0.17, ICE.toe + 0.1, SURF + 0.03), W(S + 0.05, ICE.toe + 0.08, SURF + 0.01), W(S - 0.02, ICE.toe + 0.07, 0.04), W(S - 0.08, ICE.toe + 0.12, 0.03), W(S - 0.1, end - 0.12, 0.03), W(S - 0.1, end - 0.03, 0.03)]], radius: 0.03, color: FLOW.drain, speed: 0.3, particleCount: 12, opacity: 0.95, swirlAmp: 0.002 });
    g.add(down.group, back.group);
    return { group: g, ribbons: [down, back] };
  });
  const melt = group("melt");
  meltSets.forEach((s) => melt.add(s.group));
  stage.registerPart("melt", melt, { anchor: [2.15, 0, 0], accent: "cobalt" });

  /* ---------------------------------------------------------------- the guide: how far the membrane must reach */
  const guideMat = basic(COLOUR.guide);
  const guide = group("guide");
  const plumb = dbox(guideMat, 0), level = dbox(guideMat, 0), tick1 = dbox(guideMat, 0), tick2 = dbox(guideMat, 0);
  guide.add(plumb, level, tick1, tick2);
  const reachKid = new THREE.Group(); guide.add(reachKid);
  const reach = dbox(guideMat, 0); reachKid.add(reach);
  stage.registerPart("guide", guide, { anchor: [0, 0, 0], accent: "orange" });
  const reachLabel = roofPart("reach_label");
  stage.registerPart("reach_label", reachLabel, { anchor: [1.45, 0.03, 0], accent: "orange" });
  const insideLabel = housePart("inside_label");
  stage.registerPart("inside_label", insideLabel, { anchor: [XL - 0.03, 0.03, -WALL.t - 0.15], accent: "orange" });
  relayouts.push(({ th, o, s, c, width }) => {
    const yw = wallTop(th, o), zIn = -(o + WALL.t), zReach = zIn - 0.3, X = XL - 0.03, r = 0.008;
    put(plumb, X - r, X + r, yw, width * s, zReach - r, zReach + r);                 // plumb line, 300 mm inside the warm face
    put(level, X - r, X + r, yw + 0.02 - r, yw + 0.02 + r, zReach, zIn);             // the 300 mm, measured level
    put(tick1, X - r, X + r, yw - 0.03, yw + 0.07, zIn - r, zIn + r);
    put(tick2, X - r, X + r, yw - 0.03, yw + 0.07, zReach - r, zReach + r);
    reachKid.rotation.x = th;                                                         // a line across the roof where the plumb line meets it
    rput(reach, XL - 0.03, PEEL.shingles, width - 0.009, width + 0.009, 0.02, 0.026);
    reachLabel.position.set(0, width * s, -width * c);                                // its label rides on the line
  });

  /* ---------------------------------------------------------------- what goes wrong */
  const damage = roofPart("damage");
  {
    const flat = (geo) => { geo.rotateX(-Math.PI / 2); return geo; };
    // hail bruises: dark dents where the granules were knocked off
    let seed = 7; const rnd = () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; };
    const N = 26, spots = new THREE.InstancedMesh(flat(new THREE.CircleGeometry(1, 14)), basic(COLOUR.bruise), N);
    for (let i = 0; i < N; i++) {
      const r = 0.012 + rnd() * 0.012;
      d.position.set(2.05 + rnd() * 0.7, SURF - 0.004, -(0.25 + rnd() * 0.75)); d.rotation.set(0, 0, 0); d.scale.set(r, 1, r * 1.2); d.updateMatrix();
      spots.setMatrixAt(i, d.matrix);
    }
    spots.userData.keepDark = true;
    damage.add(spots);
    // a bald patch: the granules have worn away and the dark asphalt shows
    const bald = new THREE.Mesh(flat(new THREE.CircleGeometry(1, 28)), basic(COLOUR.bald, { transparent: true, opacity: 0.9, depthWrite: false }));
    bald.position.set(3.0, SURF - 0.004, -1.72); bald.scale.set(0.2, 1, 0.13); bald.userData.keepDark = true;
    damage.add(bald);
    // a tab lifted by wind: its sealant strip let go, so it is creased back along its top edge
    const flap = (x0, x1, i, lift, twist = 0) => {
      const pivot = new THREE.Group();
      pivot.position.set((x0 + x1) / 2, shTop(EXPO) + 0.002, -(courseU(i) + EXPO));
      pivot.rotation.set(-lift, 0, twist);
      const m = block(x0 - (x0 + x1) / 2, x1 - (x0 + x1) / 2, 0, ST, 0, EXPO, M.shingle);
      pivot.add(m);
      damage.add(pivot);
      return pivot;
    };
    flap(2.82, 3.3, 8, 0.5);
    // curled shingles: corners lifting as the shingles age and dry out
    flap(2.9, 3.08, 3, 0.2, 0.22);
    flap(3.1, 3.28, 3, 0.2, -0.22);
    flap(2.86, 3.04, 5, 0.18, 0.2);
    // a crack in the rubber collar of the vent boot
    const crackKid = upright(damage, (th) => toWorld(th)(PIPE.x, PIPE.u, 0));
    const crackMat = basic(0x0e0d10);
    for (const [a, y, h] of [[-0.9, 0.1, 0.085], [-0.55, 0.115, 0.05], [-1.25, 0.12, 0.045]]) {
      const cr = new THREE.Mesh(new THREE.BoxGeometry(0.007, h, 0.004), crackMat);
      const rr = PIPE.r + 0.006 + ((0.105 - PIPE.r - 0.006) * (0.16 - y)) / 0.2 + 0.002;
      cr.position.set(Math.sin(a) * rr, y, Math.cos(a) * rr); cr.rotation.set(0.3 * Math.cos(a), a, 0.2); cr.userData.keepDark = true;
      crackKid.add(cr);
    }
  }
  stage.registerPart("damage", damage, { anchor: [3.06, shTop(EXPO) + 0.06, -(courseU(8) + 0.05)], accent: "ember" });
  stage.registerPart("hail_label", roofPart("hail_label"), { anchor: [2.3, SURF, -0.5], accent: "ember" });
  stage.registerPart("curl_label", roofPart("curl_label"), { anchor: [3.0, SURF + 0.02, -(courseU(3) + 0.03)], accent: "ember" });

  /* ---------------------------------------------------------------- layout from the model */
  const handle = sceneHandle(stage, tick);
  let lastCam = ["hero", undefined], lastKey = "", lastTh = TH_LOW;
  const setCamera = handle.setCamera;
  handle.setCamera = (preset, zoom) => { lastCam = [preset || "hero", zoom]; setCamera(preset, zoom); };
  const num = (v, f) => (Number.isFinite(Number(v)) ? Number(v) : f);

  function layout(th, o, rows, width) {
    const { s, c, t } = rot(th);
    const L = { th, o, rows, width, s, c, t, Lb: U1 * c - o };
    const yw = wallTop(th, o);
    roofParts.forEach((g) => { g.rotation.x = th; });
    houseParts.forEach((g) => g.position.set(0, yw, -o));
    // an upright child sits inside a tilted part: turn it back, and put its origin at the world point asked for
    worldKids.forEach(({ g, pos }) => { const [x, y, z] = pos(th, o); g.rotation.x = -th; g.position.set(x, y * c + z * s, -y * s + z * c); });
    relayouts.forEach((f) => f(L));
    base.position.y = yw - WALL.h - 0.03;
    const steep = Math.abs(th - TH_STEEP) < Math.abs(th - TH_LOW);
    [rainSets, windSets, meltSets].forEach((sets) => { sets[0].group.visible = !steep; sets[1].group.visible = steep; });
    if (Math.abs(th - lastTh) > 1e-6) {
      lastTh = th;
      const P = presetsFor(th);
      for (const k of Object.keys(P)) stage.setCameraPreset(k, P[k]);
      stage.goToCamera(lastCam[0], lastCam[1]);
    }
  }
  layout(TH_LOW, 0.6, 2, 1.107);

  function tick(dt, sim) {
    const th = num(sim.slopeRad, TH_LOW), o = num(sim.overhangM, 0.6), rows = num(sim.rows, 2), width = num(sim.widthM, 1.107);
    const key = [th, o, rows, width].join();
    if (key !== lastKey) { lastKey = key; layout(th, o, rows, width); }
    const fast = 0.6 + 0.6 * num(sim.flowNorm, 0.75);
    const steep = Math.abs(th - TH_STEEP) < Math.abs(th - TH_LOW) ? 1 : 0;
    rainSets[steep].ribbons.forEach((r) => r.update(dt, { speedScale: fast, opacityScale: 1 }));
    windSets[steep].ribbons.forEach((r) => r.update(dt, { speedScale: 1, opacityScale: 1 }));
    meltSets[steep].ribbons.forEach((r) => r.update(dt, { speedScale: fast, opacityScale: 1 }));
    troughFlow.update(dt, { speedScale: 1, opacityScale: 1 });
  }
  return handle;
}

globalThis.STUDIO_SCENE = { mount };
