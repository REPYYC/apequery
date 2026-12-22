import * as THREE from "three";
import { addArchitecturalEdges, baseMount, createStudioStage, flowRibbon } from "lesson-engine";
import { FLOW, sceneHandle } from "../_shared/scene-kit.mjs";

/**
 * A cut through one basement wall of a house and the soil beside it, from below the footing up to the framing
 * of the main floor, drawn like an architect's section. The left end of the drawing is cut straight through
 * everything (the plane X 0), so the footing, wall, slab, floor framing and the finished wall inside show there
 * as shaded cut faces. Outside, the soil and the layers on the wall are cut back in steps along the wall.
 *
 * VERIFIED_ARCHITECTURE (one common Canadian poured-concrete basement; builders differ, see the Evidence limits):
 *   - Structure, bottom to top: undisturbed soil; a concrete footing, wider than the wall; the concrete wall
 *     standing on the footing; a foam sill gasket and a wooden sill plate on top of the wall; the rim joist and
 *     floor joists of the main floor, the subfloor, and the start of the wood-frame wall above with its siding
 *     lapping down over the top of the concrete.
 *   - Inside the basement: gravel, a polyethylene sheet and the concrete floor slab, which sits on the inside
 *     edge of the footing and against the wall; a finished wall of wood studs with batts of insulation between
 *     them, a polyethylene sheet and drywall, standing on the slab against the concrete.
 *   - Outside the wall, from the concrete outward: a dark dampproofing coating sprayed on the concrete from the
 *     footing up to ground level; a dimpled plastic drainage sheet over it; then soil put back after the wall
 *     was built (backfill), with undisturbed soil beyond. The ground at the wall is 0.2 m below the top of the
 *     concrete. The top of the soil follows the Ground slope control, turning about the line where it meets the wall.
 *   - Beside the footing: the weeping tile, a perforated drain pipe on a bed of clean gravel, covered with more
 *     gravel and wrapped over the top and outer side with a filter cloth that keeps soil out of the stone.
 *   - Water path: rain soaks down through the backfill and runs down the dimpled sheet into the gravel, into
 *     the weeping tile, along it to a fitting at the section plane, down and under the footing in a solid pipe
 *     and through the side of the sump pit liner. A pump in the pit lifts it up a discharge pipe into the joist
 *     space, where the pipe turns and is cut off at the section plane (it carries on to the outdoors).
 *   - A downspout comes down the house wall (cut off at the top of the drawing), turns at the ground and runs
 *     out along the grass in an extension that ends over a splash block. Surface water is drawn running away
 *     from the wall when the ground slopes away, and back to the wall when it slopes toward the wall.
 *   - Weeping tile clogged: silt fills the pipe, nothing flows to the pit and the pump is idle. Water stands in
 *     the soil to the height the model gives (a blue tint on the cut faces of the soil), presses on the wall (the
 *     pressure triangle and arrows at the section plane, on the Try it step) and seeps in at the joint between
 *     the wall and the footing, coming up at the edge of the slab.
 *   - What goes wrong (seen from inside, with the finished wall cut back): white powder on the concrete, a damp
 *     band along the base, a thin vertical crack and a horizontal crack.
 *   - Drawn for clarity, not as built: the water pipes are see-through so the water shows; the thin layers
 *     (coating, drainage sheet, filter cloth, polyethylene, gasket) are drawn thicker than real; the pipe under
 *     the footing and the pit are sliced in half by the section plane; a window well is not drawn.
 *   - Colours: all water in the drain colour (light blue). The house is in calm concrete, soil and wood tones;
 *     the drainage parts carry fuller colour.
 *
 * Coordinates: 1 unit is 1 m. Y is up and Y 0 is the top of the footing. X runs along the wall from the section
 * plane (X 0) to X 3.8. Z runs through the wall: the outside face of the concrete is Z 0, outdoors is +Z and the
 * basement is -Z. Water height in the model is measured up from Y 0; the ground at the wall is Y 2.2.
 */

const XL = 0, XR = 3.8;
const Y = { soilBot: -0.7, bed: -0.25, bedTop: -0.16, footBot: -0.2, foot: 0, poly: 0.012, slab: 0.1, gravTop: 0.2, cloth: 0.215, sheetTop: 2.14, grade: 2.2, wallTop: 2.4, gasket: 2.42, sill: 2.46, joistTop: 2.7, sub: 2.72, plate: 2.76, top: 3.0 };
const Z = { room: -1.8, floorIn: -1.25, footIn: -0.35, in: -0.2, damp: 0.02, sheet: 0.06, footOut: 0.15, gravOut: 0.65, clothOut: 0.665, fill: 1.0, soil: 1.7 };
// where each outside layer starts along the wall: close together (C) when the peel strips are shown, spread out (W) when they are hidden
const C = { damp: 0.2, sheet: 0.5, gravel: 0.8, cloth: 1.0, soil: 1.2 };
const W = { damp: 0.8, sheet: 1.4, gravel: 1.9, cloth: 2.15, soil: 2.5 };
const FIN = { peel: 2.4, studIn: -0.29, poly: -0.3, dry: -0.315, top: 2.44 };   // the finished wall inside
const PIPE = { y: -0.11, z: 0.3, r: 0.05, underY: -0.32 };                        // the weeping tile and the pipe to the pit
const PIT = { z: -1.1, r: 0.23, floor: -0.62 };
const RISER = { x: 0.25, z: -1.1, y: 2.58, r: 0.028 };
const SPOUT = { x: 3.15 };
const GRASS_T = 0.035;

const COLOUR = {
  soil: 0x9a866f, fill: 0xb39c80, grass: 0x86a86a, gravel: 0xbdb7aa, concrete: 0xd9d6ce, slab: 0xd0cdc5, wood: 0xdcc296, woodDark: 0xcdb083,
  damp: 0x4a4744, sheet: 0x5b7896, cloth: 0xeee7d2, gasket: 0x35b8a6, batt: 0xf0d27a, poly: 0xb8d4ea, drywall: 0xefece5, siding: 0xa9bb9c,
  liner: 0x5d6b78, pump: 0x3d7fd6, spout: 0xe9e9e3, silt: 0x8a6a45, crack: 0x2b2a2e, efflo: 0xfbfbf6, dampBand: 0x5f6d7a, arrow: 0x2f7fe0,
};

// The camera is orthographic, so presets only re-aim. az turns the view from straight at the wall round toward
// the section end (-X); side +1 looks from outdoors, -1 from the basement.
function view(az, el, side, target, zoom) {
  const a = (az * Math.PI) / 180, e = (el * Math.PI) / 180, R = 16;
  return { position: [target[0] - R * Math.sin(a) * Math.cos(e), target[1] + R * Math.sin(e), target[2] + side * R * Math.cos(a) * Math.cos(e)], target, zoom };
}
const CAMERA_PRESETS = {
  hero: view(40, 14, 1, [1.95, 0.34, -0.1], 0.55),
  footing: view(55, 9, 1, [1.75, 0.34, -0.1], 0.55),
  coating: view(34, 11, 1, [1.95, 0.34, -0.1], 0.55),
  layers: view(31, 13, 1, [1.95, 0.34, -0.1], 0.55),
  tile: view(47, 17, 1, [1.95, 0.32, -0.1], 0.53),
  yard: view(36, 22, 1, [1.95, 0.27, -0.1], 0.52),
  wrong: view(24, 12, -1, [1.75, 0.27, -0.6], 0.68),
  tryit: view(44, 12, 1, [1.75, 0.34, -0.29], 0.55),
};

/* ------------------------------------------------------------------ materials and section shading */

const matCache = {};
// natural colours (soil, concrete, wood, films) that keep their hue when another part is in focus
function natural(hex, o = {}, darkTint) {
  const key = hex + JSON.stringify(o);
  if (matCache[key]) return matCache[key];
  const m = new THREE.MeshStandardMaterial({ color: hex, roughness: 0.88, metalness: 0, polygonOffset: true, polygonOffsetFactor: 1, polygonOffsetUnits: 1, ...o });
  m.userData.lockColor = true;
  if (typeof darkTint === "number") m.userData.darkTintHex = darkTint;
  if (o.transparent) { m.userData.baseOpacity = o.opacity; m.userData.baseTransparent = true; }
  return (matCache[key] = m);
}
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

const SECTION = {
  concrete: { base: "#dedad2", ink: "#9c978d", scale: 0.5 },
  soil: { base: "#a08c75", ink: "#6d5b47", scale: 0.45 },
  fill: { base: "#b9a286", ink: "#86704f", scale: 0.45 },
  gravel: { base: "#a9a294", ink: "#6f695d", scale: 0.3 },
  wood: { base: "#dcc296", ink: "#a98657", scale: 0.2 },
  batt: { base: "#f2d68a", ink: "#b8923a", scale: 0.18 },
  gypsum: { base: "#efece5", ink: "#b2ada3", scale: 0.12 },
  grass: { base: "#8fb072", ink: "#5f8247", scale: 0.2 },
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
    for (let i = 0; i < (kind === "concrete" ? 70 : 50); i++) { g.beginPath(); g.arc(rnd() * N, rnd() * N, 0.8 + rnd() * 1.1, 0, Math.PI * 2); g.fill(); }
    if (kind === "concrete") for (let i = 0; i < 9; i++) {
      const x = rnd() * N, y = rnd() * N, r = 3 + rnd() * 3, a = rnd() * 6;
      g.beginPath(); for (let k = 0; k < 3; k++) g.lineTo(x + r * Math.cos(a + k * 2.1), y + r * Math.sin(a + k * 2.1)); g.closePath(); g.stroke();
    }
  } else if (kind === "soil") {
    // undisturbed soil: diagonal lines
    for (let x = -N; x < N * 2; x += 18) { g.beginPath(); g.moveTo(x, N); g.lineTo(x + N, 0); g.stroke(); }
    for (let i = 0; i < 40; i++) { g.beginPath(); g.arc(rnd() * N, rnd() * N, 1.1, 0, Math.PI * 2); g.fill(); }
  } else if (kind === "fill") {
    // backfill: loose dots and short dashes
    for (let i = 0; i < 70; i++) { g.beginPath(); g.arc(rnd() * N, rnd() * N, 1 + rnd() * 1.2, 0, Math.PI * 2); g.fill(); }
    g.lineWidth = 1.3;
    for (let i = 0; i < 22; i++) { const x = rnd() * N, y = rnd() * N, a = rnd() * 3; g.beginPath(); g.moveTo(x, y); g.lineTo(x + 7 * Math.cos(a), y + 7 * Math.sin(a)); g.stroke(); }
  } else if (kind === "gravel") {
    g.lineWidth = 1.5;
    for (let i = 0; i < 70; i++) {
      const x = rnd() * N, y = rnd() * N, r = 5 + rnd() * 6;
      g.fillStyle = `hsl(${30 + rnd() * 20}, ${6 + rnd() * 10}%, ${62 + rnd() * 26}%)`;
      g.beginPath(); g.ellipse(x, y, r, r * (0.6 + rnd() * 0.3), rnd() * 3, 0, Math.PI * 2); g.fill(); g.stroke();
    }
  } else if (kind === "wood") {
    g.lineWidth = 1.2;
    for (let k = 0; k < 7; k++) { g.beginPath(); g.arc(N * 0.15, N * 1.1, 22 + k * 19, 0, Math.PI * 2); g.stroke(); }
  } else if (kind === "batt") {
    g.lineWidth = 2;
    g.beginPath();
    for (let k = 0; k <= 64; k++) { const t = k / 64, a = t * Math.PI * 8; g.lineTo(N / 2 + Math.cos(a) * N * 0.38, t * N + Math.sin(a) * 6); }
    g.stroke();
  } else if (kind === "grass") {
    g.lineWidth = 1.4;
    for (let i = 0; i < 60; i++) { const x = rnd() * N, y = rnd() * N; g.beginPath(); g.moveTo(x, y); g.lineTo(x + 2, y - 7); g.stroke(); }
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
  const m = new THREE.MeshStandardMaterial({ color: t ? 0xffffff : new THREE.Color(SECTION[kind].base).getHex(), map: t, roughness: 0.95, metalness: 0, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2 });
  m.userData.lockColor = true;
  return (sectionMats[kind] = m);
}
// A rectangular section face. axis "x": in the plane X = at, facing -X, corners [z, y]. axis "z": in the plane
// Z = at, facing sign x Z, corners [x, y]. axis "y": in the plane Y = at, facing +Y, corners [x, z].
// Texture coordinates follow world units, so neighbouring faces line up.
function cutFace(kind, axis, at, a0, a1, b0, b1, sign = -1) {
  const g = new THREE.PlaneGeometry(a1 - a0, b1 - b0);
  const uv = g.attributes.uv;
  for (let i = 0; i < uv.count; i++) uv.setXY(i, a0 + uv.getX(i) * (a1 - a0), b0 + uv.getY(i) * (b1 - b0));
  const ac = (a0 + a1) / 2, bc = (b0 + b1) / 2, e = 0.004;
  if (axis === "x") { g.rotateY(-Math.PI / 2); g.translate(at - e, bc, ac); }          // faces -X
  else if (axis === "z") { if (sign < 0) g.rotateY(Math.PI); g.translate(ac, bc, at + sign * e); }
  else { g.rotateX(-Math.PI / 2); g.translate(ac, at + e, bc); }                       // faces +Y
  const m = new THREE.Mesh(g, sectionMaterial(kind));
  m.receiveShadow = true;
  return m;
}

/* ------------------------------------------------------------------ helpers */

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
const samples = (pts, n, rad) => elbowPath(pts, rad).getSpacedPoints(n).map((v) => [v.x, v.y, v.z]);
// a see-through pipe wall, so the water inside shows: cool grey on the light ground, near white on the dark one
function clearTube(pts, r, rad = 0.06, segs = 80) {
  const mat = new THREE.MeshStandardMaterial({ color: 0x8fa6b8, roughness: 0.2, metalness: 0.05, transparent: true, opacity: 0.5, depthWrite: false });
  mat.userData.isGlass = true; mat.userData.baseOpacity = 0.5; mat.userData.baseTransparent = true; mat.userData.darkTintHex = 0xeef3f6;
  const m = new THREE.Mesh(new THREE.TubeGeometry(elbowPath(pts, rad), segs, r, 16, false), mat);
  m.renderOrder = 5; m.userData.isGlass = true;
  return m;
}
function solidTube(pts, r, mat, rad = 0.05, segs = 48) {
  const m = new THREE.Mesh(new THREE.TubeGeometry(elbowPath(pts, rad), segs, r, 12, false), mat);
  m.castShadow = true;
  return m;
}
// a ring fitting (collar or socket) round a pipe, lying along the X, Y or Z axis
function collar(at, r, len, axis, mat) {
  const geo = new THREE.CylinderGeometry(r, r, len, 24);
  if (axis === "x") geo.rotateZ(Math.PI / 2);
  if (axis === "z") geo.rotateX(Math.PI / 2);
  const m = new THREE.Mesh(geo, mat);
  m.position.set(at[0], at[1], at[2]);
  addArchitecturalEdges(m, 30);
  return m;
}
const group = (name) => { const g = new THREE.Group(); g.name = "part_" + name; return g; };
// flow ribbons drawn over whatever is in front of them (water inside a pipe, water on a cut face)
function onTop(ribbon, order = 12) {
  ribbon.group.traverse((o) => {
    if (!o.isMesh && !o.isPoints) return;
    o.renderOrder = order;
    for (const m of Array.isArray(o.material) ? o.material : [o.material]) m.depthTest = false;
  });
  return ribbon;
}
// a soft blotch texture (white powder, damp patches, puddles)
function blotchTexture(seed0, stretch = 1, soft = 0.5) {
  if (typeof document === "undefined") return null;
  const N = 128, c = document.createElement("canvas"); c.width = c.height = N;
  const g = c.getContext("2d");
  let seed = seed0; const rnd = () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; };
  for (let i = 0; i < 520; i++) {
    const a = rnd() * Math.PI * 2, r = Math.sqrt(rnd()) * (0.3 + 0.12 * Math.sin(a * 3 + 1) + 0.05 * Math.sin(a * 7));
    const x = N / 2 + Math.cos(a) * r * N * stretch, y = N / 2 + Math.sin(a) * r * N * 0.92, q = 3 + rnd() * 6;
    const gr = g.createRadialGradient(x, y, 0, x, y, q);
    gr.addColorStop(0, `rgba(255,255,255,${soft})`); gr.addColorStop(1, "rgba(255,255,255,0)");
    g.fillStyle = gr; g.beginPath(); g.arc(x, y, q, 0, Math.PI * 2); g.fill();
  }
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
}

/* ------------------------------------------------------------------ the scene */

export function mount(canvas, ctx = {}) {
  const stage = createStudioStage(canvas, {
    theme: ctx.theme === "dark" ? "dark" : "light",
    frustumSize: 4.0,
    cameraPresets: CAMERA_PRESETS,
    initialCamera: "hero",
    pixelRatioCap: 2,
  });
  stage.root.add(baseMount({ y: Y.soilBot - 0.02, radius: 4.4 }));

  const M = {
    soil: natural(COLOUR.soil), fill: natural(COLOUR.fill), grass: natural(COLOUR.grass), gravel: natural(COLOUR.gravel),
    concrete: natural(COLOUR.concrete), slab: natural(COLOUR.slab), wood: natural(COLOUR.wood), woodDark: natural(COLOUR.woodDark),
    damp: natural(COLOUR.damp, { roughness: 0.55 }, 0x6a6661), sheet: natural(COLOUR.sheet, { roughness: 0.5 }, 0x7391b0),
    cloth: natural(COLOUR.cloth, { roughness: 0.98 }), gasket: natural(COLOUR.gasket, { roughness: 0.6 }),
    batt: natural(COLOUR.batt, { roughness: 0.98 }), drywall: natural(COLOUR.drywall, { roughness: 0.9 }),
    poly: natural(COLOUR.poly, { roughness: 0.3 }), siding: natural(COLOUR.siding, { roughness: 0.7 }),
    liner: natural(COLOUR.liner, { roughness: 0.6, side: THREE.DoubleSide }, 0x93a2b1), pump: natural(COLOUR.pump, { roughness: 0.45 }),
    spout: natural(COLOUR.spout, { roughness: 0.5 }), fitting: natural(0xf1efe8, { roughness: 0.5 }), silt: natural(COLOUR.silt, { roughness: 1 }, 0x9c7b55),
  };
  const dark = new THREE.MeshBasicMaterial({ color: COLOUR.crack });
  const waterMat = (opacity) => {
    const m = new THREE.MeshBasicMaterial({ color: FLOW.drain, transparent: true, opacity, depthWrite: false, side: THREE.DoubleSide, polygonOffset: true, polygonOffsetFactor: -6, polygonOffsetUnits: -6 });
    m.userData.baseOpacity = opacity; m.userData.baseTransparent = true; m.userData.lockColor = true;
    return m;
  };

  /* ---------------------------------------------------------------- ground under everything, with the pit cut out */
  // a slab of ground from x0 to x1 and z0 to z1 with a half-round notch at the section plane for the sump pit
  const notched = (y0, y1, z0, z1, mat) => {
    const s = new THREE.Shape();                       // shape (x, s) with s = -z
    s.moveTo(XL, -z1);
    s.lineTo(XL, -PIT.z - PIT.r - 0.012);
    s.absarc(XL, -PIT.z, PIT.r + 0.012, -Math.PI / 2, Math.PI / 2, false);
    s.lineTo(XL, -z0); s.lineTo(XR, -z0); s.lineTo(XR, -z1); s.closePath();
    const g = new THREE.ExtrudeGeometry(s, { depth: y1 - y0, bevelEnabled: false, curveSegments: 32 });
    g.rotateX(-Math.PI / 2);                           // (x, s, e) -> (x, e, -s)
    g.translate(0, y0, 0);
    const m = new THREE.Mesh(g, mat);
    m.castShadow = true; m.receiveShadow = true;
    return m;
  };
  const sideFaces = (kind, y0, y1, z0, z1) => [
    cutFace(kind, "x", XL, z0, PIT.z - PIT.r - 0.012, y0, y1), cutFace(kind, "x", XL, PIT.z + PIT.r + 0.012, z1, y0, y1),
  ];

  const ground = group("ground");
  ground.add(block(XL, XR, Y.soilBot, PIT.floor - 0.02, Z.room, Z.soil, M.soil));                    // below the pit
  ground.add(notched(PIT.floor - 0.02, -0.12, Z.room, Z.footIn, M.soil));                              // under the slab gravel
  ground.add(block(XL, XR, PIT.floor - 0.02, Y.footBot, Z.footIn, Z.footOut, M.soil));                 // under the footing
  ground.add(block(XL, XR, PIT.floor - 0.02, Y.bed, Z.footOut, Z.soil, M.soil));                       // outside, below the gravel bed
  ground.add(block(XL, XR, Y.bed, Y.bedTop, Z.footOut, Z.gravOut, M.gravel, 0));                       // the gravel bed under the pipe
  ground.add(cutFace("soil", "x", XL, Z.room, Z.soil, Y.soilBot, PIT.floor - 0.02));
  sideFaces("soil", PIT.floor - 0.02, -0.12, Z.room, Z.footIn).forEach((f) => ground.add(f));
  ground.add(cutFace("soil", "x", XL, Z.footIn, Z.footOut, PIT.floor - 0.02, Y.footBot));
  ground.add(cutFace("soil", "x", XL, Z.footOut, Z.soil, PIT.floor - 0.02, Y.bed));
  ground.add(cutFace("gravel", "x", XL, Z.footOut, Z.gravOut, Y.bed, Y.bedTop));
  ground.add(cutFace("gravel", "y", Y.bedTop, XL, XR, Z.footOut, Z.gravOut));
  ground.add(cutFace("soil", "z", Z.soil, XL, XR, Y.soilBot, Y.bed, 1));
  ground.add(cutFace("soil", "z", Z.room, XL, XR, Y.soilBot, -0.12, -1));
  stage.registerPart("ground", ground, { anchor: [XL, -0.5, 1.1], accent: "gold" });

  /* ---------------------------------------------------------------- footing and wall */
  const footing = group("footing");
  footing.add(block(XL, XR, Y.footBot, Y.foot, Z.footIn, Z.footOut, M.concrete));
  footing.add(cutFace("concrete", "x", XL, Z.footIn, Z.footOut, Y.footBot, Y.foot));
  stage.registerPart("footing", footing, { anchor: [XL - 0.004, -0.1, -0.02], accent: "orange" });

  const wall = group("wall");
  wall.add(block(XL, XR, Y.foot, Y.wallTop, Z.in, 0, M.concrete));
  wall.add(cutFace("concrete", "x", XL, Z.in, 0, Y.foot, Y.wallTop));
  stage.registerPart("wall", wall, { anchor: [0.1, 1.55, 0.002], accent: "orange" });
  // the wall seen from the basement, and its bottom edge at the footing (label points)
  stage.registerPart("joint", group("joint"), { anchor: [0.12, 0.004, 0.002], accent: "orange" });

  /* ---------------------------------------------------------------- basement floor: gravel, polyethylene, slab */
  const slab = group("slab");
  slab.add(notched(-0.12, 0, Z.room, Z.footIn, M.gravel));
  slab.add(notched(0, Y.poly, Z.room, Z.in, M.poly));
  slab.add(notched(Y.poly, Y.slab, Z.room, Z.in, M.slab));
  sideFaces("gravel", -0.12, 0, Z.room, Z.footIn).forEach((f) => slab.add(f));
  sideFaces("concrete", Y.poly, Y.slab, Z.room, Z.in).forEach((f) => slab.add(f));
  slab.add(cutFace("gravel", "z", Z.room, XL, XR, -0.12, 0, -1));
  slab.add(cutFace("concrete", "z", Z.room, XL, XR, Y.poly, Y.slab, -1));
  stage.registerPart("slab", slab, { anchor: [XL - 0.004, 0.06, -0.62], accent: "orange" });
  stage.registerPart("subslab", group("subslab"), { anchor: [XL - 0.004, -0.06, -0.62], accent: "orange" });

  /* ---------------------------------------------------------------- sill gasket, sill plate, floor framing, wall above */
  const sill = group("sill");
  sill.add(block(XL, XR, Y.wallTop, Y.gasket, -0.14, 0, M.gasket, 0));
  sill.add(block(XL, XR, Y.gasket, Y.sill, -0.14, 0, M.wood));
  sill.add(cutFace("wood", "x", XL, -0.14, 0, Y.gasket, Y.sill));
  stage.registerPart("sill", sill, { anchor: [XL - 0.004, Y.wallTop + 0.01, -0.07], accent: "teal" });

  const floor = group("floor");
  floor.add(block(XL, XR, Y.sill, Y.joistTop, -0.04, 0, M.wood));                                       // rim joist
  floor.add(cutFace("wood", "x", XL, -0.04, 0, Y.sill, Y.joistTop));
  {
    const JX = []; for (let x = 0.5; x < XR; x += 0.4) JX.push(x);
    const geo = new THREE.BoxGeometry(0.04, Y.joistTop - Y.sill, -0.04 - Z.floorIn);
    const inst = new THREE.InstancedMesh(geo, M.woodDark, JX.length);
    const d = new THREE.Object3D();
    JX.forEach((x, i) => { d.position.set(x, (Y.sill + Y.joistTop) / 2, (Z.floorIn - 0.04) / 2); d.updateMatrix(); inst.setMatrixAt(i, d.matrix); });
    inst.castShadow = true; inst.receiveShadow = true;
    floor.add(inst);
  }
  floor.add(block(XL, XR, Y.joistTop, Y.sub, Z.floorIn, 0, M.woodDark));                                // subfloor
  floor.add(cutFace("wood", "x", XL, Z.floorIn, 0, Y.joistTop, Y.sub));
  floor.add(block(XL, XR, Y.sub, Y.plate, -0.09, 0, M.wood));                                           // bottom plate of the wall above
  floor.add(cutFace("wood", "x", XL, -0.09, 0, Y.sub, Y.plate));
  floor.add(block(XL, XR, Y.plate, Y.top, -0.09, 0, M.batt, 0));                                        // the wall above: insulation, drywall, sheathing, siding
  floor.add(cutFace("batt", "x", XL, -0.09, 0, Y.plate, Y.top));
  floor.add(cutFace("batt", "y", Y.top, XL, XR, -0.09, 0));
  floor.add(block(XL, XR, Y.sub, Y.top, -0.105, -0.09, M.drywall));
  floor.add(block(XL, XR, Y.wallTop - 0.04, Y.top, 0, 0.014, M.woodDark));
  floor.add(block(XL, XR, Y.wallTop - 0.05, Y.top, 0.014, 0.04, M.siding));
  stage.registerPart("floor", floor, { anchor: [XL - 0.004, 2.585, -0.7], accent: "gold" });

  /* ---------------------------------------------------------------- the finished wall inside the basement */
  const finishRun = (g, x0, x1) => {
    g.add(block(x0, x1, Y.slab, Y.slab + 0.04, FIN.studIn, Z.in, M.wood));                               // bottom plate
    g.add(block(x0, x1, FIN.top - 0.04, FIN.top, FIN.studIn, Z.in, M.wood));                             // top plate
    g.add(block(x0, x1, Y.slab + 0.04, FIN.top - 0.04, FIN.studIn + 0.004, Z.in, M.batt, 0));            // batts
    const xs = []; for (let x = 0.2; x < XR; x += 0.4) if (x > x0 + 0.03 && x < x1 - 0.03) xs.push(x);
    const inst = new THREE.InstancedMesh(new THREE.BoxGeometry(0.04, FIN.top - Y.slab - 0.08, Z.in - FIN.studIn), M.wood, xs.length);
    const d = new THREE.Object3D();
    xs.forEach((x, i) => { d.position.set(x, (Y.slab + FIN.top) / 2, (FIN.studIn + Z.in) / 2); d.updateMatrix(); inst.setMatrixAt(i, d.matrix); });
    g.add(inst);
    g.add(block(x0, x1, Y.slab, FIN.top, FIN.poly, FIN.studIn, M.poly, 0));
    g.add(block(x0, x1, Y.slab, FIN.top, FIN.dry, FIN.poly, M.drywall));
    g.add(cutFace("wood", "x", x0, FIN.studIn, Z.in, Y.slab, Y.slab + 0.04));
    g.add(cutFace("wood", "x", x0, FIN.studIn, Z.in, FIN.top - 0.04, FIN.top));
    g.add(cutFace("batt", "x", x0, FIN.studIn, Z.in, Y.slab + 0.04, FIN.top - 0.04));
    g.add(cutFace("gypsum", "x", x0, FIN.dry, FIN.poly, Y.slab, FIN.top));
  };
  const finish = group("finish"), peelFinish = group("peel_finish");
  finishRun(finish, FIN.peel, XR);
  finishRun(peelFinish, XL, FIN.peel);
  stage.registerPart("finish", finish, { anchor: [3.1, 1.3, FIN.dry - 0.002], accent: "cobalt" });
  stage.registerPart("peel_finish", peelFinish, { anchor: [XL - 0.004, 1.75, -0.245], accent: "cobalt" });
  stage.registerPart("finish_end", group("finish_end"), { anchor: [FIN.peel - 0.004, 1.7, -0.245], accent: "cobalt" });

  /* ---------------------------------------------------------------- dampproofing and the dimpled drainage sheet */
  const damp = group("damp"), peelDamp = group("peel_damp");
  damp.add(block(W.damp, XR, Y.foot, Y.grade, 0, Z.damp, M.damp, 0));
  damp.add(block(W.damp, XR, Y.foot, Y.foot + 0.012, Z.damp, Z.footOut, M.damp, 0));                    // lapped onto the top of the footing
  peelDamp.add(block(C.damp, W.damp, Y.foot, Y.grade, 0, Z.damp, M.damp, 0));
  peelDamp.add(block(C.damp, W.damp, Y.foot, Y.foot + 0.012, Z.damp, Z.footOut, M.damp, 0));
  stage.registerPart("damp", damp, { anchor: [1.1, 1.5, Z.damp + 0.002], accent: "orange" });
  stage.registerPart("peel_damp", peelDamp, { anchor: [0.35, 1.2, Z.damp + 0.002], accent: "orange" });

  const dimpleGeo = new THREE.CylinderGeometry(0.02, 0.028, Z.sheet - Z.damp - 0.012, 8); dimpleGeo.rotateX(Math.PI / 2);
  const sheetRun = (g, x0, x1, xDimples) => {
    g.add(block(x0, x1, Y.foot + 0.012, Y.sheetTop, Z.damp, Z.damp + 0.012, M.sheet, 0));
    g.add(block(x0, x1, Y.sheetTop - 0.05, Y.sheetTop, Z.damp + 0.012, Z.damp + 0.024, M.fitting, 0));  // the strip that holds the top edge
    const pts = [];
    for (let x = x0 + 0.05; x < Math.min(x1, xDimples) - 0.02; x += 0.1) for (let y = 0.07; y < Y.sheetTop - 0.08; y += 0.1) pts.push([x, y]);
    const inst = new THREE.InstancedMesh(dimpleGeo, M.sheet, pts.length);
    const d = new THREE.Object3D();
    pts.forEach(([x, y], i) => { d.position.set(x, y, (Z.damp + 0.012 + Z.sheet) / 2); d.updateMatrix(); inst.setMatrixAt(i, d.matrix); });
    g.add(inst);
  };
  const sheet = group("sheet"), peelSheet = group("peel_sheet");
  sheetRun(sheet, W.sheet, XR, W.soil + 0.05);
  sheetRun(peelSheet, C.sheet, W.sheet, W.sheet);
  stage.registerPart("sheet", sheet, { anchor: [1.65, 1.2, Z.sheet + 0.002], accent: "orange" });
  stage.registerPart("peel_sheet", peelSheet, { anchor: [0.65, 1.6, Z.sheet + 0.002], accent: "orange" });

  /* ---------------------------------------------------------------- clean gravel round the pipe, and the filter cloth over it */
  const gravelRun = (g, x0, x1) => {
    g.add(block(x0, x1, Y.bedTop, Y.foot, Z.footOut, Z.gravOut, M.gravel, 0));
    g.add(block(x0, x1, Y.foot, Y.gravTop, Z.sheet, Z.gravOut, M.gravel, 0));
    g.add(cutFace("gravel", "x", x0, Z.footOut, Z.gravOut, Y.bedTop, Y.foot));
    g.add(cutFace("gravel", "x", x0, Z.sheet, Z.gravOut, Y.foot, Y.gravTop));
    g.add(cutFace("gravel", "y", Y.gravTop, x0, x1, Z.sheet, Z.gravOut));
    g.add(cutFace("gravel", "z", Z.gravOut, x0, x1, Y.bedTop, Y.gravTop, 1));
  };
  const clothRun = (g, x0, x1) => {
    g.add(block(x0, x1, Y.gravTop, Y.cloth, Z.sheet, Z.clothOut, M.cloth, 30));
    g.add(block(x0, x1, Y.bed, Y.gravTop, Z.gravOut, Z.clothOut, M.cloth, 30));
  };
  const gravel = group("gravel"), cloth = group("cloth"), peelGravel = group("peel_gravel");
  gravelRun(gravel, W.gravel, XR); clothRun(cloth, W.cloth, XR);
  gravelRun(peelGravel, C.gravel, W.gravel); clothRun(peelGravel, C.cloth, W.cloth);
  stage.registerPart("gravel", gravel, { anchor: [W.gravel + 0.15, Y.gravTop + 0.004, 0.4], accent: "orange" });
  stage.registerPart("cloth", cloth, { anchor: [W.cloth + 0.2, Y.cloth + 0.002, 0.42], accent: "teal" });
  stage.registerPart("peel_gravel", peelGravel, { anchor: [C.gravel + 0.1, Y.gravTop + 0.004, 0.4], accent: "orange" });

  /* ---------------------------------------------------------------- the weeping tile, the pipe under the footing, the sump pit */
  const tile = group("tile");
  tile.add(clearTube([[XR, PIPE.y, PIPE.z], [0.1, PIPE.y, PIPE.z]], PIPE.r, 0.02, 8));
  tile.add(collar([0.1, PIPE.y, PIPE.z], PIPE.r + 0.012, 0.09, "x", M.fitting));
  // the solid pipe: an elbow at the section plane, down and under the footing to the pit
  tile.add(clearTube([[0.1, PIPE.y, PIPE.z], [XL, PIPE.y, PIPE.z], [XL, PIPE.underY, PIPE.z], [XL, PIPE.underY, PIT.z + PIT.r - 0.01]], PIPE.r, 0.08, 96));
  tile.add(collar([XL, PIPE.underY, PIT.z + PIT.r + 0.02], PIPE.r + 0.014, 0.06, "z", M.fitting));
  {
    // drain holes along the perforated pipe
    const xs = []; for (let x = 0.24; x < W.gravel + 0.05; x += 0.09) xs.push(x);
    const inst = new THREE.InstancedMesh(new THREE.SphereGeometry(0.009, 8, 6), dark, xs.length * 2);
    const d = new THREE.Object3D();
    xs.forEach((x, i) => [25, 70].forEach((deg, k) => {
      const a = (deg * Math.PI) / 180;
      d.position.set(x + k * 0.045, PIPE.y + Math.cos(a) * PIPE.r, PIPE.z + Math.sin(a) * PIPE.r); d.updateMatrix(); inst.setMatrixAt(i * 2 + k, d.matrix);
    }));
    inst.userData.keepDark = true;
    tile.add(inst);
  }
  // silt that fills a clogged pipe
  const silt = new THREE.Group();
  silt.add(solidTube([[XR, PIPE.y, PIPE.z], [0.1, PIPE.y, PIPE.z]], PIPE.r - 0.008, M.silt, 0.02, 8));
  silt.add(solidTube([[0.1, PIPE.y, PIPE.z], [XL, PIPE.y, PIPE.z], [XL, PIPE.underY, PIPE.z], [XL, PIPE.underY, PIPE.z - 0.25]], PIPE.r - 0.008, M.silt, 0.08, 48));
  tile.add(silt);
  stage.registerPart("tile", tile, { anchor: [0.55, PIPE.y + PIPE.r, PIPE.z + 0.01], accent: "orange" });
  stage.registerPart("underpipe", group("underpipe"), { anchor: [XL - PIPE.r, PIPE.underY, -0.3], accent: "orange" });

  const sump = group("sump");
  {
    const h = Y.slab + 0.02 - PIT.floor;
    const liner = new THREE.Mesh(new THREE.CylinderGeometry(PIT.r, PIT.r, h, 40, 1, true, 0, Math.PI), M.liner);
    liner.position.set(XL, PIT.floor + h / 2, PIT.z);
    sump.add(liner);
    const baseGeo = new THREE.CircleGeometry(PIT.r, 40, 0, Math.PI);
    baseGeo.rotateX(-Math.PI / 2); baseGeo.rotateY(-Math.PI / 2);                // the half disc on the +X side of the section plane
    const base = new THREE.Mesh(baseGeo, M.liner);
    base.position.set(XL, PIT.floor + 0.004, PIT.z);
    sump.add(base);
    const pump = new THREE.Mesh(new THREE.CylinderGeometry(0.075, 0.085, 0.24, 28), M.pump);
    pump.position.set(0.1, PIT.floor + 0.13, PIT.z); addArchitecturalEdges(pump, 30); pump.castShadow = true;
    sump.add(pump);
    sump.add(collar([RISER.x - 0.07, PIT.floor + 0.2, RISER.z], 0.04, 0.1, "x", M.pump));
    // discharge: out of the pump, up through the joist space, then across to the section plane, where it is cut off
    sump.add(clearTube([[0.14, PIT.floor + 0.2, RISER.z], [RISER.x, PIT.floor + 0.2, RISER.z], [RISER.x, RISER.y, RISER.z], [XL, RISER.y, RISER.z]], RISER.r, 0.07, 120));
    sump.add(collar([XL + 0.012, RISER.y, RISER.z], RISER.r + 0.01, 0.024, "x", M.fitting));
  }
  const pitWater = new THREE.Mesh(new THREE.CylinderGeometry(PIT.r - 0.006, PIT.r - 0.006, 1, 40, 1, false, 0, Math.PI), waterMat(0.5));
  pitWater.userData.isLiquid = true; pitWater.renderOrder = 4;
  sump.add(pitWater);
  stage.registerPart("sump", sump, { anchor: [XL, Y.slab + 0.02, PIT.z - PIT.r], accent: "orange" });
  stage.registerPart("discharge", group("discharge"), { anchor: [RISER.x - RISER.r, 1.3, RISER.z], accent: "cobalt" });

  /* ---------------------------------------------------------------- backfill, undisturbed soil and grass, with a top that follows the slope */
  const sloped = [];                                   // geometries whose top vertices follow the ground slope
  const follow = (geo) => {
    const p = geo.attributes.position, idx = [];
    for (let i = 0; i < p.count; i++) if (p.getY(i) > Y.grade - 0.3) idx.push([i, p.getY(i) - Y.grade, p.getZ(i)]);
    sloped.push({ geo, idx });
    return geo;
  };
  const worldBox = (x0, x1, y0, y1, z0, z1, mat) => {
    const geo = new THREE.BoxGeometry(x1 - x0, y1 - y0, z1 - z0);
    geo.translate((x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2);
    const m = new THREE.Mesh(follow(geo), mat);
    m.castShadow = true; m.receiveShadow = true;
    return m;
  };
  const followFace = (m) => { follow(m.geometry); return m; };
  const waterPanels = [];
  const TOP = Y.grade - GRASS_T;
  const soilRun = (g, x0, x1) => {
    g.add(block(x0, x1, Y.bed, Y.cloth, Z.clothOut, Z.fill, M.fill, 0));
    g.add(worldBox(x0, x1, Y.cloth, TOP, Z.sheet, Z.fill, M.fill));
    g.add(worldBox(x0, x1, Y.bed, TOP, Z.fill, Z.soil, M.soil));
    g.add(worldBox(x0, x1, TOP, Y.grade, Z.sheet, Z.soil, M.grass));
    g.add(cutFace("fill", "x", x0, Z.clothOut, Z.fill, Y.bed, Y.cloth));
    g.add(followFace(cutFace("fill", "x", x0, Z.sheet, Z.fill, Y.cloth, TOP)));
    g.add(followFace(cutFace("soil", "x", x0, Z.fill, Z.soil, Y.bed, TOP)));
    g.add(followFace(cutFace("soil", "z", Z.soil, x0, x1, Y.bed, TOP, 1)));
    g.add(followFace(cutFace("grass", "x", x0, Z.sheet, Z.soil, TOP, Y.grade)));
    g.add(followFace(cutFace("grass", "z", Z.soil, x0, x1, TOP, Y.grade, 1)));
    // water standing in the soil: a tint on the two cut faces, from the bottom of the gravel bed up to the water height
    const a = new THREE.PlaneGeometry(Z.soil - Z.sheet, 1); a.rotateY(-Math.PI / 2); a.translate(x0 - 0.01, 0.5, (Z.sheet + Z.soil) / 2);
    const b = new THREE.PlaneGeometry(x1 - x0, 1); b.translate((x0 + x1) / 2, 0.5, Z.soil + 0.01);
    [a, b].forEach((geo) => {
      const m = new THREE.Mesh(geo, waterMat(0.46));
      m.position.y = Y.bed; m.renderOrder = 6; m.userData.isLiquid = true;
      waterPanels.push(m); g.add(m);
    });
  };
  const soil = group("soil"), peelSoil = group("peel_soil");
  soilRun(soil, W.soil, XR); soilRun(peelSoil, C.soil, W.soil);
  stage.registerPart("soil", soil, { anchor: [W.soil - 0.004, 1.5, 0.55], accent: "gold" });
  stage.registerPart("peel_soil", peelSoil, { anchor: [C.soil - 0.004, 1.5, 0.55], accent: "gold" });
  stage.registerPart("native", group("native"), { anchor: [3.3, 1.2, Z.soil + 0.004], accent: "gold" });
  const waterLabelC = group("water_c");
  stage.registerPart("water_c", waterLabelC, { anchor: [C.soil - 0.012, 0.5, 1.2], accent: "cobalt" });

  /* ---------------------------------------------------------------- the yard: downspout, extension, splash block, surface water */
  const downspout = group("downspout");
  downspout.add(block(SPOUT.x - 0.045, SPOUT.x + 0.045, Y.grade + 0.2, Y.top, 0.045, 0.11, M.spout));
  downspout.add(block(SPOUT.x - 0.047, SPOUT.x + 0.047, Y.top - 0.006, Y.top + 0.002, 0.043, 0.112, natural(0x9aa0a6), 0));   // cut end at the top of the drawing
  downspout.add(block(SPOUT.x - 0.05, SPOUT.x + 0.05, Y.grade + 0.05, Y.grade + 0.22, 0.04, 0.17, M.spout));               // elbow at the ground
  // everything lying on the ground turns with the slope, about the line where the ground meets the wall
  const yard = new THREE.Group(); yard.position.set(0, Y.grade, 0);
  yard.add(block(SPOUT.x - 0.045, SPOUT.x + 0.045, 0.045, 0.115, 0.1, 1.3, M.spout));                                       // extension
  yard.add(block(SPOUT.x - 0.17, SPOUT.x + 0.17, 0.0, 0.035, 1.2, 1.62, M.concrete));                                       // splash block
  downspout.add(yard);
  stage.registerPart("downspout", downspout, { anchor: [SPOUT.x, Y.grade + 0.6, 0.112], accent: "orange" });
  const gradeLabel = group("grade");
  stage.registerPart("grade", gradeLabel, { anchor: [1.75, Y.grade + 0.004, 1.0], accent: "gold" });

  const surface = group("surface");
  const yardFlow = new THREE.Group(); yardFlow.position.copy(yard.position); surface.add(yardFlow);
  const SY = 0.03;
  // out of the extension, over the splash block and away over the grass, off the edge of the drawing
  const spoutFlow = flowRibbon({ curves: [[[SPOUT.x, 0.08, 0.3], [SPOUT.x, 0.08, 1.0], [SPOUT.x, 0.075, 1.3], [SPOUT.x, 0.06, 1.42], [SPOUT.x, 0.05, 1.6]]], radius: 0.03, color: FLOW.drain, speed: 0.8, particleCount: 12, opacity: 0.95, swirlAmp: 0.003 });
  const away = flowRibbon({
    curves: [
      [[SPOUT.x - 0.05, 0.05, 1.5], [SPOUT.x - 0.12, SY, 1.66], [SPOUT.x - 0.2, SY, 1.72]],
      [[SPOUT.x + 0.05, 0.05, 1.5], [SPOUT.x + 0.14, SY, 1.66], [SPOUT.x + 0.22, SY, 1.72]],
      [[2.7, SY, 0.2], [2.67, SY, 0.9], [2.73, SY, 1.72]], [[3.62, SY, 0.2], [3.66, SY, 0.9], [3.6, SY, 1.72]],
    ],
    radius: 0.022, color: FLOW.drain, speed: 0.5, particleCount: 22, opacity: 0.95, swirlAmp: 0.003,
  });
  // on ground that falls toward the wall, the same water runs back and soaks in beside the foundation
  const toward = flowRibbon({
    curves: [
      [[SPOUT.x - 0.05, 0.05, 1.56], [SPOUT.x - 0.3, SY, 1.5], [SPOUT.x - 0.36, SY, 0.9], [SPOUT.x - 0.3, SY, 0.12]],
      [[SPOUT.x + 0.05, 0.05, 1.56], [SPOUT.x + 0.3, SY, 1.5], [SPOUT.x + 0.36, SY, 0.9], [SPOUT.x + 0.3, SY, 0.12]],
      [[2.66, SY, 1.68], [2.69, SY, 0.9], [2.64, SY, 0.12]], [[3.66, SY, 1.68], [3.62, SY, 0.9], [3.66, SY, 0.12]],
    ],
    radius: 0.024, color: FLOW.drain, speed: 0.5, particleCount: 26, opacity: 0.95, swirlAmp: 0.003,
  });
  yardFlow.add(spoutFlow.group, away.group, toward.group);
  stage.registerPart("surface", surface, { anchor: [SPOUT.x, Y.grade + 0.05, 1.45], accent: "cobalt" });

  /* ---------------------------------------------------------------- rain soaking down, and running down the drainage sheet */
  // one set for each way the layers are cut back: on the cut face of the soil, and on the bare strip of the sheet
  const rainSet = (S) => {
    const xf = S.soil - 0.035, zs = Z.sheet + 0.025;
    const soak = flowRibbon({
      curves: [
        [[xf, Y.grade - 0.05, 0.45], [xf, 1.7, 0.4], [xf, 1.1, 0.48], [xf, 0.6, 0.38], [xf, 0.26, 0.4]],
        [[xf, Y.grade - 0.05, 0.85], [xf, 1.6, 0.9], [xf, 1.0, 0.8], [xf, 0.5, 0.82], [xf, 0.12, 0.7]],
        [[xf, Y.grade - 0.05, 0.14], [xf, 1.6, zs + 0.03], [xf, 0.9, zs + 0.03], [xf, 0.26, zs + 0.04]],
      ],
      radius: 0.02, color: FLOW.drain, speed: 0.32, particleCount: 30, opacity: 0.95, swirlAmp: 0.012,
    });
    const xs = [S.gravel + 0.12, S.soil - 0.14];
    const down = flowRibbon({
      curves: xs.map((x) => [[x, Y.sheetTop - 0.08, zs], [x, 1.4, zs], [x, 0.7, zs], [x, Y.gravTop + 0.03, zs + 0.01]]),
      radius: 0.02, color: FLOW.drain, speed: 0.6, particleCount: 20, opacity: 0.95, swirlAmp: 0.003,
    });
    const g = new THREE.Group(); g.add(soak.group, down.group);
    return { g, soak, down };
  };
  const rainC = rainSet(C), rainW = rainSet(W);
  const rainCPart = group("rain_c"), rainWPart = group("rain_w");
  rainCPart.add(rainC.g); rainWPart.add(rainW.g);
  stage.registerPart("rain_c", rainCPart, { anchor: [C.soil - 0.03, 1.35, 0.45], accent: "cobalt" });
  stage.registerPart("rain_w", rainWPart, { anchor: [W.gravel + 0.12, 1.3, Z.sheet + 0.03], accent: "cobalt" });

  /* ---------------------------------------------------------------- water in the pipe, to the pit and up the discharge */
  const tileFlow = onTop(flowRibbon({
    curves: [samples([[W.soil - 0.1, PIPE.y, PIPE.z], [XL, PIPE.y, PIPE.z], [XL, PIPE.underY, PIPE.z], [XL, PIPE.underY, PIT.z + PIT.r - 0.03], [XL + 0.01, PIT.floor + 0.22, PIT.z + PIT.r - 0.07]], 60, 0.08)],
    radius: 0.024, color: FLOW.drain, speed: 0.55, particleCount: 26, opacity: 0.95, swirlAmp: 0.004,
  }), 11);
  const pumpFlow = onTop(flowRibbon({
    curves: [samples([[0.14, PIT.floor + 0.2, RISER.z], [RISER.x, PIT.floor + 0.2, RISER.z], [RISER.x, RISER.y, RISER.z], [XL + 0.03, RISER.y, RISER.z]], 60, 0.07)],
    radius: 0.015, color: FLOW.drain, speed: 0.9, particleCount: 18, opacity: 0.95, swirlAmp: 0.002,
  }), 11);
  const tileFlowPart = group("tileflow"); tileFlowPart.add(tileFlow.group, pumpFlow.group);
  stage.registerPart("tileflow", tileFlowPart, { anchor: [XL - 0.01, PIPE.underY, 0.0], accent: "cobalt" });

  /* ---------------------------------------------------------------- clogged: water seeping in at the base of the wall */
  const seep = group("seep");
  const seepBody = new THREE.Group(); seep.add(seepBody);
  const puddleTex = blotchTexture(7, 1, 0.8);
  {
    const geo = new THREE.PlaneGeometry(2.3, 0.75); geo.rotateX(-Math.PI / 2);
    const mat = new THREE.MeshBasicMaterial({ color: FLOW.drain, map: puddleTex, transparent: true, opacity: 0.75, alphaTest: 0.05, depthWrite: false });
    mat.userData.baseOpacity = 0.75; mat.userData.baseTransparent = true; mat.userData.lockColor = true;
    const puddle = new THREE.Mesh(geo, mat);
    puddle.position.set(1.1, Y.slab + 0.006, -0.62); puddle.renderOrder = 6;
    seepBody.add(puddle);
  }
  const seepFlow = onTop(flowRibbon({
    curves: [
      // at the section plane: through the joint under the wall, up at the edge of the slab and out over the floor
      [[XL - 0.012, 0.03, 0.1], [XL - 0.012, 0.006, -0.02], [XL - 0.012, 0.006, -0.19], [XL - 0.012, 0.06, -0.212], [XL - 0.012, Y.slab + 0.012, -0.26], [XL - 0.012, Y.slab + 0.012, -0.75]],
      ...[0.5, 1.15, 1.8].map((x) => [[x, Y.slab + 0.02, -0.21], [x + 0.02, Y.slab + 0.012, -0.45], [x - 0.03, Y.slab + 0.012, -0.8]]),
    ],
    radius: 0.016, color: FLOW.drain, speed: 0.3, particleCount: 20, opacity: 0.95, swirlAmp: 0.002,
  }), 12);
  seepBody.add(seepFlow.group);
  stage.registerPart("seep", seep, { anchor: [XL - 0.012, Y.slab + 0.012, -0.5], accent: "cobalt" });
  stage.registerPart("seep_in", group("seep_in"), { anchor: [1.15, Y.slab + 0.012, -0.5], accent: "cobalt" });

  /* ---------------------------------------------------------------- the water pressure on the wall, drawn at the section plane */
  const pressure = group("pressure");
  const pressBody = new THREE.Group(); pressure.add(pressBody);
  const PX = XL - 0.03, PMAX = 1.45;                  // the longest arrow, at 2.2 m of water
  const triGeo = new THREE.BufferGeometry();
  triGeo.setAttribute("position", new THREE.Float32BufferAttribute([0, 0, 0, 0, 0, 1, 0, 1, 0], 3));   // (z 0, y 0) (z 1, y 0) (z 0, y 1)
  const triMat = new THREE.MeshBasicMaterial({ color: COLOUR.arrow, transparent: true, opacity: 0.3, depthWrite: false, side: THREE.DoubleSide });
  triMat.userData.baseOpacity = 0.3; triMat.userData.baseTransparent = true; triMat.userData.lockColor = true;
  const tri = new THREE.Mesh(triGeo, triMat); tri.position.set(PX, 0, 0.012); tri.renderOrder = 7;
  pressBody.add(tri);
  const arrowMat = new THREE.MeshBasicMaterial({ color: COLOUR.arrow }); arrowMat.userData.lockColor = true;
  const shaftGeo = new THREE.BoxGeometry(0.03, 0.03, 1); shaftGeo.translate(0, 0, 0.5);
  const headGeo = new THREE.ConeGeometry(0.05, 0.11, 14); headGeo.rotateX(-Math.PI / 2); headGeo.translate(0, 0, 0.055);
  const arrows = [0.1, 0.3, 0.5, 0.7, 0.9].map((f) => {
    const g = new THREE.Group(), shaft = new THREE.Mesh(shaftGeo, arrowMat), head = new THREE.Mesh(headGeo, arrowMat);
    g.add(shaft, head); g.position.set(PX, 0, 0.012); pressBody.add(g);
    return { g, shaft, f };
  });
  stage.registerPart("pressure", pressure, { anchor: [PX, 0.02, 0.42], accent: "cobalt" });

  /* ---------------------------------------------------------------- what goes wrong: marks on the inside face of the concrete */
  const ZI = Z.in - 0.004;
  const facePlane = (x0, x1, y0, y1, mat, dz = 0) => {
    const geo = new THREE.PlaneGeometry(x1 - x0, y1 - y0); geo.rotateY(Math.PI);
    const m = new THREE.Mesh(geo, mat);
    m.position.set((x0 + x1) / 2, (y0 + y1) / 2, ZI - dz); m.renderOrder = 3;
    return m;
  };
  const efflo = group("efflo");
  efflo.add(facePlane(0.45, 1.45, 0.3, 1.1, new THREE.MeshBasicMaterial({ color: COLOUR.efflo, map: blotchTexture(3, 1, 0.3), transparent: true, opacity: 0.9, alphaTest: 0.03, depthWrite: false }), 0.002));
  stage.registerPart("efflo", efflo, { anchor: [0.95, 0.7, ZI - 0.004], accent: "orange" });

  const dampBand = group("dampband");
  {
    let tex = null;
    if (typeof document !== "undefined") {
      const c = document.createElement("canvas"); c.width = 256; c.height = 64;
      const g = c.getContext("2d");
      let seed = 5; const rnd = () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; };
      g.fillStyle = "#fff";
      g.beginPath(); g.moveTo(0, 64);
      for (let x = 0; x <= 256; x += 8) g.lineTo(x, 22 + rnd() * 16);
      g.lineTo(256, 64); g.closePath(); g.fill();
      tex = new THREE.CanvasTexture(c); tex.colorSpace = THREE.SRGBColorSpace;
    }
    const mat = new THREE.MeshBasicMaterial({ color: COLOUR.dampBand, map: tex, transparent: true, opacity: 0.8, alphaTest: 0.2, depthWrite: false });
    mat.userData.keepDark = true;
    dampBand.add(facePlane(XL, FIN.peel, Y.slab, Y.slab + 0.3, mat));
  }
  stage.registerPart("dampband", dampBand, { anchor: [2.0, Y.slab + 0.1, ZI - 0.002], accent: "cobalt" });

  const crack = group("crack");
  {
    const jag = (pts, r) => { const m = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts.map((p) => new THREE.Vector3(p[0], p[1], ZI)), false, "catmullrom", 0.1), 60, r, 6, false), dark); m.userData.keepDark = true; return m; };
    // a horizontal crack, wider at one end
    crack.add(jag([[0.02, 1.47], [0.25, 1.5], [0.5, 1.46], [0.8, 1.5], [1.1, 1.47], [1.4, 1.51], [1.7, 1.48], [2.0, 1.5], [2.28, 1.49]], 0.009));
    crack.add(jag([[0.02, 1.47], [0.25, 1.5], [0.5, 1.46], [0.8, 1.5]], 0.017));
  }
  stage.registerPart("crack", crack, { anchor: [1.4, 1.51, ZI - 0.012], accent: "ember" });
  const hairline = group("hairline");
  {
    const m = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3([[1.85, 1.36], [1.87, 1.1], [1.84, 0.85], [1.86, 0.6], [1.85, 0.42]].map((p) => new THREE.Vector3(p[0], p[1], ZI)), false, "catmullrom", 0.1), 40, 0.0032, 6, false), dark);
    m.userData.keepDark = true; hairline.add(m);
  }
  stage.registerPart("hairline", hairline, { anchor: [1.86, 0.75, ZI - 0.006], accent: "gold" });

  /* ---------------------------------------------------------------- animation from the model */
  const num = (v, f) => (Number.isFinite(Number(v)) ? Number(v) : f);
  let lastSlope = null, pitLevel = 0.2;
  const setSlope = (pct) => {
    const s = pct / 100;
    for (const { geo, idx } of sloped) {
      const p = geo.attributes.position;
      for (const [i, dy, z] of idx) p.setY(i, Y.grade + dy - s * z);
      p.needsUpdate = true; geo.computeVertexNormals(); geo.computeBoundingSphere();
    }
    yard.rotation.x = Math.atan(s); yardFlow.rotation.x = Math.atan(s);
  };
  return sceneHandle(stage, (d, sim, t) => {
    const slope = num(sim.slopePct, 5);
    if (slope !== lastSlope) { lastSlope = slope; setSlope(slope); }
    const h = Math.max(0, num(sim.waterHeightM, 0));
    const drains = sim.drains !== false;
    const level = num(sim.surfaceLevel, 0);
    const flow = num(sim.tileFlowNorm, 0.55);

    // water standing in the soil, never above the ground it stands in
    waterPanels.forEach((m) => { m.visible = h > 0.001; m.scale.y = Math.max(0.001, h - Y.bed); });

    // the pressure triangle: zero at the top of the water, largest at the footing
    pressBody.visible = h > 0.001;
    const L = PMAX * (h / 2.2);
    tri.scale.set(1, Math.max(0.001, h), Math.max(0.001, L + 0.012));
    arrows.forEach(({ g, shaft, f }) => {
      const len = L * (1 - f);
      g.position.y = h * f;
      g.visible = len > 0.13;
      shaft.scale.z = Math.max(0.001, len - 0.1); shaft.position.z = 0.1;
    });

    // surface water: away over the grass, or back to the wall
    spoutFlow.update(d, { speedScale: 1, opacityScale: 1 });
    away.group.visible = level === 0;
    toward.group.visible = level > 0;
    away.update(d, { speedScale: 1, opacityScale: 1 });
    toward.update(d, { speedScale: level === 1 ? 0.35 : 1, opacityScale: level === 1 ? 0.6 : 1 });

    // rain soaking down: more of it when the ground sends water to the wall
    const soakSpeed = [0.7, 1, 1.5][level] || 1;
    for (const r of [rainC, rainW]) {
      r.soak.update(d, { speedScale: soakSpeed, opacityScale: 1 });
      r.down.update(d, { speedScale: soakSpeed, opacityScale: 1 });
    }

    // the pipe, the pit and the pump
    silt.visible = !drains;
    tileFlow.group.visible = drains; pumpFlow.group.visible = drains && sim.pumpRuns !== false;
    tileFlow.update(d, { speedScale: 0.6 + flow, opacityScale: 1 });
    pumpFlow.update(d, { speedScale: 0.8 + 0.5 * flow, opacityScale: 1 });
    const want = drains ? 0.2 + 0.05 * Math.sin(t * 0.9) : 0.03;
    pitLevel += (want - pitLevel) * Math.min(1, d * 2);
    pitWater.scale.y = Math.max(0.005, pitLevel);
    pitWater.position.set(XL, PIT.floor + 0.006 + pitLevel / 2, PIT.z);

    // seepage at the base of the wall
    seepBody.visible = sim.seeping === true;
    seepFlow.update(d, { speedScale: 0.6 + h / 2.2, opacityScale: 1 });
  });
}

globalThis.STUDIO_SCENE = { mount };
