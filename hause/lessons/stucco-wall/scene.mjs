import * as THREE from "three";
import { addArchitecturalEdges, baseMount, createStudioStage, flowRibbon } from "lesson-engine";
import { FLOW, sceneHandle } from "../_shared/scene-kit.mjs";

/**
 * A slice of a stucco outside wall of a wood-frame house, from the top of the concrete foundation up past a
 * window, seen from outdoors in a three-quarter view and drawn as a cutaway like an architect's section. The left
 * end is cut straight through the wall (the plane X -0.9) and the top is cut level (Y 5.6), so the soil, the
 * foundation, the floor and every layer of the wall show there as cut faces.
 *
 * VERIFIED_ARCHITECTURE (one common Canadian three-coat stucco wall; walls differ, see the Evidence limits):
 *   - Setting, bottom to top: soil outside, the concrete foundation wall, the wooden sill plate on top of it, the
 *     rim joist, floor joists and subfloor of the main floor, then the wall: bottom plate, studs 400 mm apart with
 *     batts of insulation in the bays. The room is on the inside (-Z).
 *   - Wall layers, outside to inside: finish coat (colour and texture), brown coat, scratch coat (scored with
 *     horizontal grooves), metal lath (a diamond mesh the wet stucco is pushed into), two layers of building paper,
 *     wood sheathing, studs with batts, the polyethylene sheet (the poly), drywall. Every layer starts a little
 *     farther right than the one behind it, so they form a stair-step and all show at once. On the layers step the
 *     left end of the sheathing and of the batts and a strip of the poly come away too, so the frame, the poly and
 *     the drywall show from outdoors.
 *   - The drainage gap wall is the same, except that vertical wood strapping, one strip over each stud, holds a
 *     10 mm gap open between the papers and the stucco. The lath then has its own paper backing, which keeps the
 *     wet stucco out of the gap. The gap is open at the bottom, at the weep screed, and at the top of the drawn slice.
 *   - Weep screed: a metal strip under the bottom edge of the stucco, with weep holes. It sits above the top of the
 *     foundation's bare face, 200 mm or more above the soil. Water that gets behind the stucco runs down the paper
 *     (or down the gap), onto the screed and out, and drips onto the soil. The drawing shows the holes as slots on
 *     the screed's front edge and on its top; real screeds have them in the sloped underside of the nose.
 *   - Window: a frame set in the wall, with a metal head flashing over its top that sticks out past the stucco and
 *     has a drip edge, and a sloped sill under it that sticks out too. A hairline crack runs down and away from the
 *     lower corner of the window opening, where stucco cracks most often.
 *   - Control joint: a metal strip set in a narrow break in the stucco, from top to bottom, beside the window.
 *   - Below the crack a rectangle of stucco and lath is cut away on some steps to show what is behind it. There,
 *     rain that enters at the crack runs down the paper to the weep screed, over it and off its edge. A damp patch
 *     on the paper shows when the model says the sheathing stays wet. On the what goes wrong step the papers are
 *     cut away there too, and the sheathing behind shows rot.
 *   - What goes wrong adds: a patio slab poured against the wall that buries the weep screed, a bead of caulk over
 *     the weep holes, and stains under the corners of the window sill.
 *   - Flows: rain on the stucco face, the water that gets in at the crack and the water draining out are all in the
 *     drain colour (light blue). Drying air moving up the gap is in the outdoor-air mint, on the gap wall only.
 *   - Canonical numbers used by the model: a 0.3 mm crack and 10 rainy days send 3.00 L to the sheathing on the
 *     paper wall and 0.45 L on the gap wall; they can dry 1.00 L and 5.00 L.
 *
 * Coordinates are squeezed so the layers show: along the wall (X) 1 unit is about 0.25 m, up the wall (Y) about
 * 0.5 m, and through the wall (Z) 0.1 m for the frame. The stucco coats, the lath, the papers and the gap are drawn
 * much thicker than real. Y is up; the top of the foundation is at Y 0. X runs along the wall from the section
 * plane (X -0.9) to X 9.0; studs stand every 1.6 from X 0 to X 8.0. Z runs from the room (-Z) to outdoors (+Z);
 * the outside face of the studs is Z 0. Everything outside the papers is drawn in place for the paper wall and
 * moves out by the gap on the gap wall.
 */

const XL = -0.9, XR = 9.0;
const STUDS = [0, 1.6, 3.2, 4.8, 6.4, 8.0], SW = 0.08, D = 0.89;
const Y = { foundBot: -1.05, grade: -0.65, sill: 0.08, rim1: 0.58, sub1: 0.64, bplate: 0.72, top: 5.6, clad: -0.1 };
const Z = { S1: 0.14, P1: 0.175, P2: 0.21, room: -2.4, rim: -0.38, sillIn: -1.4, found: -1.95, soil: 2.0, poly: -D - 0.02, dry: -D - 0.15 };
const GAP = 0.16, BACK = 0.02;                                    // the drainage gap, and the lath's paper backing in it
const C = { lath: 0.03, scratch: 0.17, brown: 0.31, face: 0.37 }; // outer faces of the cladding layers, from the papers
const NOSE = 0.04;                                                // how far the weep screed sticks out past the stucco
// where each layer starts, left to right
const START = { poly: -0.5, batt: 0.4, sheathing: 0.8, paper1: 1.05, paper2: 1.3, lath: 1.95, scratch: 2.75, brown: 3.5, finish: 4.25 };
const CUT = { x0: 5.0, x1: 5.9, y1: 2.0 };                        // the rectangle of stucco cut away below the crack
const WIN = { x0: 6.6, x1: 8.1, y0: 2.6, y1: 4.4, sill: 0.16, head: 0.05 };
const JOINT = { x0: 8.5, x1: 8.56 };
const CRACK = [[6.6, 2.44], [6.43, 2.37], [6.33, 2.25], [6.13, 2.17], [6.04, 2.06], [5.9, 2.0]];

const COLOUR = {
  soil: 0xa08e79, concrete: 0xd9d6ce, wood: 0xdcc296, woodDark: 0xcdb083, plate: 0xd5b985, osb: 0xc9a467,
  batt: 0xf0d27a, poly: 0xb8d4ea, drywall: 0xefece5, paper1: 0x8f7354, paper2: 0x6f675f, backing: 0xa58f6c,
  scratch: 0xa7a49e, brown: 0xc2b6a2, finish: 0xece3d0, metal: 0xbcc4cc, frame: 0xf4f2ec, glass: 0x9cc4dc,
  dark: 0x26232b, caulk: 0xf7f5ee, slab: 0xcfccc4, mark: 0xe8eef4,
};

// The camera is orthographic, so presets only re-aim. az turns the view from straight at the wall round toward the
// section end (-X); the camera is always outdoors.
function view(az, el, target) {
  const a = (az * Math.PI) / 180, e = (el * Math.PI) / 180, R = 22;
  return { position: [target[0] - R * Math.sin(a) * Math.cos(e), target[1] + R * Math.sin(e), target[2] + R * Math.cos(a) * Math.cos(e)], target, zoom: 1.0 };
}
const CAMERA_PRESETS = {
  hero: view(36, 11, [3.9, 1.7, -0.2]),
  coats: view(28, 9, [3.9, 1.7, -0.2]),
  paper: view(27, 10, [3.9, 1.3, -0.2]),
  layers: view(44, 11, [3.6, 1.35, -0.3]),
  screed: view(26, 7, [4.0, 1.5, 0]),
  window: view(24, 9, [4.1, 1.4, -0.2]),
  wrong: view(27, 10, [4.1, 1.3, 0]),
  tryit: view(27, 9, [2.9, 1.45, 0]),
};

/* ------------------------------------------------------------------ materials and section shading */

const matCache = {};
// natural colours (soil, wood, stucco, papers) that keep their hue when another part is in focus
function natural(hex, o = {}) {
  const key = hex + JSON.stringify(o);
  if (matCache[key]) return matCache[key];
  const m = new THREE.MeshStandardMaterial({ color: hex, roughness: 0.88, metalness: 0, polygonOffset: true, polygonOffsetFactor: 1, polygonOffsetUnits: 1, ...o });
  m.userData.lockColor = true;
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
// a box whose texture is laid on flat from the front in world units, so neighbouring pieces line up
function texBlock(x0, x1, y0, y1, z0, z1, mat, edge = 30) {
  const geo = new THREE.BoxGeometry(x1 - x0, y1 - y0, z1 - z0);
  const p = geo.attributes.position, uv = geo.attributes.uv, cx = (x0 + x1) / 2, cy = (y0 + y1) / 2;
  for (let i = 0; i < p.count; i++) uv.setXY(i, p.getX(i) + cx + p.getZ(i) * 0.6, p.getY(i) + cy + p.getZ(i) * 0.3);
  const m = new THREE.Mesh(geo, mat);
  m.position.set(cx, cy, (z0 + z1) / 2);
  m.castShadow = true; m.receiveShadow = true;
  if (edge) addArchitecturalEdges(m, edge);
  return m;
}

const SECTION = {
  concrete: { base: "#dedad2", ink: "#9c978d", scale: 0.6 },
  soil: { base: "#a8957f", ink: "#73614d", scale: 0.5 },
  wood: { base: "#dcc296", ink: "#a98657", scale: 0.3 },
  osb: { base: "#cfab6e", ink: "#9a7640", scale: 0.12 },
  batt: { base: "#f2d68a", ink: "#b8923a", scale: 0.5 },
  gypsum: { base: "#efece5", ink: "#b2ada3", scale: 0.22 },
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
    for (let x = -N; x < N * 2; x += 18) { g.beginPath(); g.moveTo(x, N); g.lineTo(x + N, 0); g.stroke(); }
    for (let i = 0; i < 40; i++) { g.beginPath(); g.arc(rnd() * N, rnd() * N, 1.1, 0, Math.PI * 2); g.fill(); }
  } else if (kind === "wood") {
    g.lineWidth = 1.2;
    for (let k = 0; k < 7; k++) { g.beginPath(); g.arc(N * 0.15, N * 1.1, 22 + k * 19, 0, Math.PI * 2); g.stroke(); }
  } else if (kind === "osb") {
    g.lineWidth = 1.4;
    for (let x = -N; x < N * 2; x += 14) { g.beginPath(); g.moveTo(x, N); g.lineTo(x + N, 0); g.stroke(); }
  } else if (kind === "batt") {
    g.lineWidth = 2;
    g.beginPath();
    for (let k = 0; k <= 64; k++) {
      const t = k / 64, a = t * Math.PI * 8;
      g.lineTo(N / 2 + Math.cos(a) * N * 0.38, t * N + Math.sin(a) * 6);
    }
    g.stroke();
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
function cutFace(kind, axis, at, a0, a1, b0, b1, sign = -1) {
  const g = new THREE.PlaneGeometry(a1 - a0, b1 - b0);
  const uv = g.attributes.uv;
  for (let i = 0; i < uv.count; i++) uv.setXY(i, a0 + uv.getX(i) * (a1 - a0), b0 + uv.getY(i) * (b1 - b0));
  const ac = (a0 + a1) / 2, bc = (b0 + b1) / 2, e = 0.004;
  if (axis === "x") { g.rotateY(-Math.PI / 2); g.translate(at - e, bc, ac); }
  else if (axis === "z") { if (sign < 0) g.rotateY(Math.PI); g.translate(ac, bc, at + sign * e); }
  else { g.rotateX(-Math.PI / 2); g.translate(ac, at + e, bc); }
  const m = new THREE.Mesh(g, sectionMaterial(kind));
  m.receiveShadow = true;
  return m;
}

// small canvas textures for the faces of the layers
function canvasTexture(N, paint, repeat) {
  if (typeof document === "undefined") return null;
  const c = document.createElement("canvas"); c.width = c.height = N;
  const g = c.getContext("2d");
  let seed = 7;
  const rnd = () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; };
  paint(g, N, rnd);
  const t = new THREE.CanvasTexture(c);
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.colorSpace = THREE.SRGBColorSpace;
  if (repeat) t.repeat.set(repeat, repeat);
  return t;
}
const TEX = {
  osb: () => canvasTexture(256, (g, N, rnd) => {
    g.fillStyle = "#cfab6e"; g.fillRect(0, 0, N, N);
    for (let i = 0; i < 260; i++) {
      const x = rnd() * N, y = rnd() * N, w = 10 + rnd() * 22, h = 3 + rnd() * 5, a = (rnd() - 0.5) * 1.2;
      g.fillStyle = `hsl(36, 48%, ${58 + rnd() * 18}%)`;
      g.save(); g.translate(x, y); g.rotate(a); g.fillRect(-w / 2, -h / 2, w, h); g.restore();
    }
  }, 1.2),
  // finish coat: a light sand texture
  finish: () => canvasTexture(128, (g, N, rnd) => {
    g.fillStyle = "#ece3d0"; g.fillRect(0, 0, N, N);
    for (let i = 0; i < 520; i++) {
      g.fillStyle = rnd() < 0.5 ? "rgba(150,135,105,0.45)" : "rgba(255,255,255,0.7)";
      g.beginPath(); g.arc(rnd() * N, rnd() * N, 0.6 + rnd() * 1.2, 0, Math.PI * 2); g.fill();
    }
  }, 1.6),
  // scratch coat: scored with horizontal grooves while wet
  scratch: () => canvasTexture(128, (g, N, rnd) => {
    g.fillStyle = "#a7a49e"; g.fillRect(0, 0, N, N);
    for (let y = 8; y < N; y += 16) {
      g.strokeStyle = "#77746f"; g.lineWidth = 3;
      g.beginPath(); g.moveTo(0, y); for (let x = 0; x <= N; x += 16) g.lineTo(x, y + (rnd() - 0.5) * 2); g.stroke();
      g.strokeStyle = "#c2bfb8"; g.lineWidth = 1.2;
      g.beginPath(); g.moveTo(0, y + 3); g.lineTo(N, y + 3); g.stroke();
    }
  }, 2.2),
  // brown coat: a plain, floated sand and cement surface
  brown: () => canvasTexture(128, (g, N, rnd) => {
    g.fillStyle = "#c2b6a2"; g.fillRect(0, 0, N, N);
    for (let i = 0; i < 300; i++) {
      g.fillStyle = rnd() < 0.5 ? "rgba(120,105,85,0.35)" : "rgba(235,228,214,0.5)";
      g.fillRect(rnd() * N, rnd() * N, 1.5, 1.5);
    }
  }, 1.6),
  // metal lath: a diamond mesh, see-through between the strands
  lath: () => canvasTexture(128, (g, N) => {
    g.clearRect(0, 0, N, N);
    g.strokeStyle = "#dfe4e8"; g.lineWidth = 5; g.lineCap = "square";
    for (let k = -2; k <= 6; k++) {
      g.beginPath(); g.moveTo(k * 32, 0); g.lineTo(k * 32 + 64, N); g.stroke();
      g.beginPath(); g.moveTo(k * 32, 0); g.lineTo(k * 32 - 64, N); g.stroke();
    }
  }, 2.6),
  // building paper: horizontal laps and a faint grain
  paper: (base, ink) => canvasTexture(128, (g, N, rnd) => {
    g.fillStyle = base; g.fillRect(0, 0, N, N);
    g.fillStyle = ink;
    for (let i = 0; i < 160; i++) g.fillRect(rnd() * N, rnd() * N, 6 + rnd() * 10, 1);
    g.fillRect(0, N - 5, N, 3);
  }, 0.9),
  // an irregular blotch, see-through round the edge
  blotch: () => canvasTexture(128, (g, N, rnd) => {
    g.clearRect(0, 0, N, N);
    g.fillStyle = "rgba(255,255,255,0.95)";
    for (let i = 0; i < 420; i++) {
      const a = rnd() * Math.PI * 2, r = Math.sqrt(rnd()) * (0.33 + 0.12 * Math.sin(a * 3 + 1) + 0.05 * Math.sin(a * 7));
      g.beginPath(); g.arc(N / 2 + Math.cos(a) * r * N, N / 2 + Math.sin(a) * r * N, 2 + rnd() * 4.5, 0, Math.PI * 2); g.fill();
    }
  }),
  // a stain that runs down from a point and fades
  streak: () => canvasTexture(128, (g, N, rnd) => {
    g.clearRect(0, 0, N, N);
    for (let i = 0; i < 26; i++) {
      const x = N * (0.2 + 0.6 * rnd()), len = N * (0.45 + 0.5 * rnd()), w = 3 + rnd() * 9;
      const grad = g.createLinearGradient(0, 0, 0, len);
      grad.addColorStop(0, "rgba(255,255,255,0.85)"); grad.addColorStop(1, "rgba(255,255,255,0)");
      g.fillStyle = grad; g.fillRect(x - w / 2, 0, w, len);
    }
  }),
};

const group = (name) => { const g = new THREE.Group(); g.name = "part_" + name; return g; };

// the pieces of one layer, as [x0, x1, y0, y1], left to right round the window opening
function pieces(xs, { cladding = false, hole = false } = {}) {
  const yb = Y.clad, yt = Y.top;
  const oy0 = cladding ? WIN.y0 - WIN.sill : WIN.y0, oy1 = cladding ? WIN.y1 + WIN.head : WIN.y1;
  const out = [];
  if (hole) out.push([xs, CUT.x0, yb, yt], [CUT.x0, CUT.x1, CUT.y1, yt], [CUT.x1, WIN.x0, yb, yt]);
  else out.push([xs, WIN.x0, yb, yt]);
  out.push([WIN.x0, WIN.x1, yb, oy0], [WIN.x0, WIN.x1, oy1, yt]);
  if (cladding) out.push([WIN.x1, JOINT.x0, yb, yt], [JOINT.x1, XR, yb, yt]);
  else out.push([WIN.x1, XR, yb, yt]);
  return out;
}
const HOLE = [CUT.x0, CUT.x1, Y.clad, CUT.y1];

/* ------------------------------------------------------------------ the scene */

export function mount(canvas, ctx = {}) {
  const stage = createStudioStage(canvas, {
    theme: ctx.theme === "dark" ? "dark" : "light",
    frustumSize: 12.8,
    cameraPresets: CAMERA_PRESETS,
    initialCamera: "hero",
    pixelRatioCap: 2,
  });
  stage.root.add(baseMount({ y: Y.foundBot - 0.02, radius: 7.2 }));

  const textured = (hex, map, o = {}) => {
    const m = new THREE.MeshStandardMaterial({ color: map ? 0xffffff : hex, map, roughness: 0.9, metalness: 0, polygonOffset: true, polygonOffsetFactor: 1, polygonOffsetUnits: 1, ...o });
    m.userData.lockColor = true;
    return m;
  };
  const M = {
    soil: natural(COLOUR.soil), concrete: natural(COLOUR.concrete), wood: natural(COLOUR.wood), woodDark: natural(COLOUR.woodDark),
    plate: natural(COLOUR.plate), batt: natural(COLOUR.batt, { roughness: 0.98 }),
    poly: natural(COLOUR.poly, { roughness: 0.25, transparent: true, opacity: 0.62, depthWrite: false, side: THREE.DoubleSide }),
    drywall: natural(COLOUR.drywall, { roughness: 0.9 }), backing: natural(COLOUR.backing),
    metal: natural(COLOUR.metal, { roughness: 0.35, metalness: 0.4 }), frame: natural(COLOUR.frame, { roughness: 0.5 }),
    glass: natural(COLOUR.glass, { roughness: 0.12, metalness: 0.1 }), caulk: natural(COLOUR.caulk, { roughness: 0.6 }),
    slab: natural(COLOUR.slab), mark: natural(COLOUR.mark, { roughness: 0.5 }),
    osb: textured(COLOUR.osb, TEX.osb()),
    finish: textured(COLOUR.finish, TEX.finish()),
    scratch: textured(COLOUR.scratch, TEX.scratch()),
    brown: textured(COLOUR.brown, TEX.brown()),
    paper1: textured(COLOUR.paper1, TEX.paper("#8f7354", "#6d573d")),
    paper2: textured(COLOUR.paper2, TEX.paper("#6f675f", "#4f4943")),
    lath: textured(0xdfe4e8, TEX.lath(), { alphaTest: 0.5, metalness: 0.3, roughness: 0.5, side: THREE.DoubleSide }),
  };
  // building paper is dark by nature; keep it dark on the dark ground too (it always sits against lighter layers)
  M.paper1.userData.keepDark = true; M.paper2.userData.keepDark = true;
  const dark = new THREE.MeshBasicMaterial({ color: COLOUR.dark });

  /* ---------------------------------------------------------------- soil and foundation */
  const ground = group("ground");
  ground.add(block(XL, XR, Y.foundBot, Y.grade, 0, Z.soil, M.soil));
  ground.add(cutFace("soil", "x", XL, 0, Z.soil, Y.foundBot, Y.grade));
  ground.add(cutFace("soil", "z", Z.soil, XL, XR, Y.foundBot, Y.grade, 1));
  stage.registerPart("ground", ground, { anchor: [3.0, Y.grade + 0.004, 1.3], accent: "gold" });

  const foundation = group("foundation");
  foundation.add(block(XL, XR, Y.foundBot, 0, Z.found, 0, M.concrete));
  foundation.add(cutFace("concrete", "x", XL, Z.found, 0, Y.foundBot, 0));
  foundation.add(block(XL, XR, 0, Y.sill, Z.sillIn, 0, M.plate));                      // sill plate
  foundation.add(cutFace("wood", "x", XL, Z.sillIn, 0, 0, Y.sill));
  stage.registerPart("foundation", foundation, { anchor: [1.2, -0.33, 0.002], accent: "gold" });

  /* ---------------------------------------------------------------- the main floor: rim joist, joists, subfloor */
  const floors = group("floors");
  const JOISTS = [0.8, 2.4, 4.0, 5.6, 7.2, 8.8], JW = 0.075;
  floors.add(block(XL, XR, Y.sill, Y.rim1, Z.rim, 0, M.wood));
  floors.add(cutFace("wood", "x", XL, Z.rim, 0, Y.sill, Y.rim1));
  JOISTS.forEach((x) => {
    floors.add(block(x - JW, x + JW, Y.sill, Y.rim1, Z.room, Z.rim, M.woodDark));
    floors.add(cutFace("wood", "z", Z.room, x - JW, x + JW, Y.sill, Y.rim1, -1));
  });
  floors.add(block(XL, XR, Y.rim1, Y.sub1, Z.room, 0, M.woodDark));
  floors.add(cutFace("wood", "x", XL, Z.room, 0, Y.rim1, Y.sub1));
  stage.registerPart("floors", floors, { anchor: [XL, 0.33, -0.19], accent: "gold" });

  /* ---------------------------------------------------------------- framing: bottom plate and studs, cut off level at the top */
  const studs = group("studs");
  STUDS.forEach((x) => {
    studs.add(block(x - SW, x + SW, Y.bplate, Y.top, -D, 0, M.wood));
    studs.add(cutFace("wood", "y", Y.top, x - SW, x + SW, -D, 0));
  });
  studs.add(block(XL, XR, Y.sub1, Y.bplate, -D, 0, M.plate));
  studs.add(cutFace("wood", "x", XL, -D, 0, Y.sub1, Y.bplate));
  stage.registerPart("studs", studs, { anchor: [0, 3.3, 0.002], accent: "orange" });

  /* ---------------------------------------------------------------- batts in the bays */
  const batts = group("batts"), peelBatt = group("peel_batt");
  const bayEdges = [XL, ...STUDS.flatMap((x) => [x - SW, x + SW]), XR];
  const battBox = (x0, x1, into) => {
    into.add(block(x0, x1, Y.bplate, Y.top, -D, 0, M.batt, 0));
    into.add(cutFace("batt", "y", Y.top, x0, x1, -D, 0));
  };
  battBox(XL, STUDS[0] - SW, peelBatt);
  peelBatt.add(cutFace("batt", "x", XL, -D, 0, Y.bplate, Y.top));
  battBox(STUDS[0] + SW, START.batt, peelBatt);
  battBox(START.batt, STUDS[1] - SW, batts);
  batts.add(cutFace("batt", "x", START.batt, -D, 0, Y.bplate, Y.top));
  for (let i = 3; i < bayEdges.length - 1; i += 2) battBox(bayEdges[i], bayEdges[i + 1], batts);
  stage.registerPart("batts", batts, { anchor: [0.6, 2.6, 0.002], accent: "orange" });
  stage.registerPart("peel_batt", peelBatt, { anchor: [-0.5, 2.6, 0.002], accent: "orange" });

  /* ---------------------------------------------------------------- poly and drywall on the room side */
  const poly = group("poly"), peelPoly = group("peel_poly");
  poly.add(block(START.poly, XR, Y.sub1, Y.top, Z.poly, -D, M.poly, 0));
  peelPoly.add(block(XL, START.poly, Y.sub1, Y.top, Z.poly, -D, M.poly, 0));
  stage.registerPart("poly", poly, { anchor: [0.24, 1.9, -D + 0.002], accent: "teal" });
  stage.registerPart("peel_poly", peelPoly, { anchor: [-0.7, 1.9, -D + 0.002], accent: "teal" });

  const drywall = group("drywall");
  drywall.add(block(XL, XR, Y.sub1, Y.top, Z.dry, Z.poly, M.drywall));
  drywall.add(cutFace("gypsum", "x", XL, Z.dry, Z.poly, Y.sub1, Y.top));
  drywall.add(cutFace("gypsum", "y", Y.top, XL, XR, Z.dry, Z.poly));
  stage.registerPart("drywall", drywall, { anchor: [-0.7, 3.4, Z.poly + 0.002], accent: "cobalt" });

  /* ---------------------------------------------------------------- sheathing */
  const sheathing = group("sheathing"), peelSheath = group("peel_sheathing");
  pieces(START.sheathing).forEach(([x0, x1, y0, y1]) => {
    sheathing.add(texBlock(x0, x1, y0, y1, 0, Z.S1, M.osb, 0));
    if (y1 === Y.top) sheathing.add(cutFace("osb", "y", Y.top, x0, x1, 0, Z.S1));
  });
  sheathing.add(cutFace("osb", "x", START.sheathing, 0, Z.S1, Y.clad, Y.top));
  peelSheath.add(texBlock(XL, START.sheathing, Y.clad, Y.top, 0, Z.S1, M.osb));
  peelSheath.add(cutFace("osb", "x", XL, 0, Z.S1, Y.clad, Y.top));
  peelSheath.add(cutFace("osb", "y", Y.top, XL, START.sheathing, 0, Z.S1));
  stage.registerPart("sheathing", sheathing, { anchor: [0.93, 3.0, Z.S1 + 0.002], accent: "orange" });
  stage.registerPart("peel_sheathing", peelSheath, { anchor: [-0.1, 3.0, Z.S1 + 0.002], accent: "orange" });

  // rot on the sheathing behind the cut-away rectangle (what goes wrong)
  const rot = group("rot");
  const blotch = TEX.blotch();
  {
    const geo = new THREE.PlaneGeometry(CUT.x1 - CUT.x0 + 0.1, 1.8);
    const stain = new THREE.Mesh(geo, new THREE.MeshBasicMaterial({ color: 0x4a3524, map: blotch, transparent: true, opacity: 0.95, alphaTest: 0.2, depthWrite: false }));
    stain.position.set((CUT.x0 + CUT.x1) / 2, 0.95, Z.S1 + 0.006); stain.renderOrder = 3; stain.userData.keepDark = true;
    rot.add(stain);
    let seed = 9; const rnd = () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; };
    const N = 70, spots = new THREE.InstancedMesh(new THREE.CircleGeometry(1, 12), new THREE.MeshBasicMaterial({ color: 0x1f1a16 }), N);
    const d = new THREE.Object3D();
    for (let i = 0; i < N; i++) {
      const r = 0.012 + rnd() * 0.03, a = rnd() * Math.PI * 2, q = Math.sqrt(rnd());
      d.position.set((CUT.x0 + CUT.x1) / 2 + Math.cos(a) * q * 0.24, 0.9 + Math.sin(a) * q * 0.6, Z.S1 + 0.009);
      d.scale.set(r, r * 1.5, 1); d.updateMatrix(); spots.setMatrixAt(i, d.matrix);
    }
    spots.userData.keepDark = true; spots.renderOrder = 4;
    rot.add(spots);
  }
  stage.registerPart("rot", rot, { anchor: [5.4, 1.2, Z.S1 + 0.01], accent: "ember" });

  /* ---------------------------------------------------------------- two layers of building paper */
  const paper1 = group("paper1"), paper2 = group("paper2"), patchPaper = group("patch_paper");
  pieces(START.paper1, { hole: true }).forEach(([x0, x1, y0, y1]) => paper1.add(texBlock(x0, x1, y0, y1, Z.S1, Z.P1, M.paper1, 0)));
  pieces(START.paper2, { hole: true }).forEach(([x0, x1, y0, y1]) => paper2.add(texBlock(x0, x1, y0, y1, Z.P1, Z.P2, M.paper2, 0)));
  patchPaper.add(texBlock(...HOLE, Z.S1, Z.P1, M.paper1, 0), texBlock(...HOLE, Z.P1, Z.P2, M.paper2, 0));
  stage.registerPart("paper1", paper1, { anchor: [1.17, 3.6, Z.P1 + 0.002], accent: "teal" });
  stage.registerPart("paper2", paper2, { anchor: [1.4, 2.9, Z.P2 + 0.002], accent: "teal" });
  stage.registerPart("patch_paper", patchPaper, { anchor: [5.45, 1.5, Z.P2 + 0.002], accent: "teal" });

  // a damp patch on the paper below the crack: shown when the model says the sheathing stays wet
  const damp = group("damp");
  const dampMat = new THREE.MeshBasicMaterial({ color: 0x3f86c4, map: blotch, transparent: true, opacity: 0.6, alphaTest: 0.05, depthWrite: false });
  const dampMesh = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), dampMat);
  dampMesh.renderOrder = 3; dampMesh.userData.keepDark = true;
  damp.add(dampMesh);
  stage.registerPart("damp", damp, { anchor: [5.3, 1.1, Z.P2 + 0.01], accent: "cobalt" });

  /* ---------------------------------------------------------------- strapping that holds the drainage gap open (gap wall only) */
  const strapping = group("strapping");
  const strapBody = new THREE.Group(); strapping.add(strapBody);
  const ST = 0.13, SZ = GAP - BACK;
  const strap = (x, y0, y1) => {
    strapBody.add(block(x - ST, x + ST, y0, y1, Z.P2, Z.P2 + SZ, M.wood));
    if (y1 === Y.top) strapBody.add(cutFace("wood", "y", Y.top, x - ST, x + ST, Z.P2, Z.P2 + SZ));
  };
  [1, 2, 3, 4].forEach((i) => strap(STUDS[i], Y.clad, Y.top));
  strap(STUDS[5], Y.clad, WIN.y0); strap(STUDS[5], WIN.y1, Y.top);
  stage.registerPart("strapping", strapping, { anchor: [STUDS[1], 2.2, Z.P2 + SZ + 0.002], accent: "orange" });

  /* ---------------------------------------------------------------- lath and the three coats. In these parts Z 0 is the outside face of the papers (or of the gap). */
  const lath = group("lath"), scratch = group("scratch"), brown = group("brown"), finish = group("finish"), patch = group("patch");
  const backings = [];
  const lathPiece = (r, into) => {
    const b = block(r[0], r[1], r[2], r[3], -BACK, 0, M.backing, 0);
    backings.push(b); into.add(b);
    into.add(texBlock(r[0], r[1], r[2], r[3], 0.012, C.lath, M.lath, 0));
  };
  pieces(START.lath, { cladding: true, hole: true }).forEach((r) => lathPiece(r, lath));
  pieces(START.scratch, { cladding: true, hole: true }).forEach((r) => scratch.add(texBlock(r[0], r[1], r[2], r[3], C.lath, C.scratch, M.scratch, 0)));
  pieces(START.brown, { cladding: true, hole: true }).forEach((r) => brown.add(texBlock(r[0], r[1], r[2], r[3], C.scratch, C.brown, M.brown, 0)));
  pieces(START.finish, { cladding: true, hole: true }).forEach((r) => finish.add(texBlock(r[0], r[1], r[2], r[3], C.brown, C.face, M.finish, 0)));
  lathPiece(HOLE, patch);
  patch.add(texBlock(...HOLE, C.lath, C.scratch, M.scratch, 0), texBlock(...HOLE, C.scratch, C.brown, M.brown, 0), texBlock(...HOLE, C.brown, C.face, M.finish, 0));
  stage.registerPart("lath", lath, { anchor: [2.35, 3.2, C.lath + 0.002], accent: "teal" });
  stage.registerPart("scratch", scratch, { anchor: [3.12, 3.9, C.scratch + 0.002], accent: "orange" });
  stage.registerPart("brown", brown, { anchor: [3.87, 2.6, C.brown + 0.002], accent: "orange" });
  stage.registerPart("finish", finish, { anchor: [5.4, 4.3, C.face + 0.002], accent: "orange" });
  // a label point low on the finish coat, at the right end of the wall
  const stuccoLabel = group("stucco_label");
  stage.registerPart("stucco_label", stuccoLabel, { anchor: [8.55, 1.3, C.face + 0.002], accent: "orange" });
  stage.registerPart("patch", patch, { anchor: [5.45, 1.0, C.face + 0.002], accent: "orange" });

  // control joint: a metal strip in a narrow break in the stucco
  const joint = group("joint");
  joint.add(block(JOINT.x0, JOINT.x1, Y.clad, Y.top, 0, C.face - 0.035, M.metal, 30));
  stage.registerPart("joint", joint, { anchor: [(JOINT.x0 + JOINT.x1) / 2, 4.9, C.face - 0.03], accent: "orange" });

  // the hairline crack from the lower corner of the window opening: a thin dark strip whose width follows the model
  const crack = group("crack");
  const crackGeo = new THREE.BufferGeometry();
  const crackPos = new Float32Array(CRACK.length * 2 * 3), crackIdx = [];
  for (let i = 0; i < CRACK.length - 1; i++) crackIdx.push(2 * i, 2 * i + 1, 2 * i + 2, 2 * i + 1, 2 * i + 3, 2 * i + 2);
  crackGeo.setAttribute("position", new THREE.BufferAttribute(crackPos, 3));
  crackGeo.setIndex(crackIdx);
  const crackMesh = new THREE.Mesh(crackGeo, new THREE.MeshBasicMaterial({ color: 0x3a2f2a, side: THREE.DoubleSide }));
  crackMesh.userData.keepDark = true; crackMesh.frustumCulled = false;
  crack.add(crackMesh);
  let crackShown = -1;
  const setCrack = (half) => {
    if (half === crackShown) return;
    crackShown = half;
    CRACK.forEach(([x, y], i) => {
      const a = CRACK[Math.max(0, i - 1)], b = CRACK[Math.min(CRACK.length - 1, i + 1)];
      const dx = b[0] - a[0], dy = b[1] - a[1], len = Math.hypot(dx, dy) || 1;
      const w = half * (i === CRACK.length - 1 ? 0.5 : 1);
      crackPos.set([x - (dy / len) * w, y + (dx / len) * w, C.face + 0.006, x + (dy / len) * w, y - (dx / len) * w, C.face + 0.006], i * 6);
    });
    crackGeo.attributes.position.needsUpdate = true;
  };
  setCrack(0.02);
  stage.registerPart("crack", crack, { anchor: [6.33, 2.25, C.face + 0.008], accent: "ember" });

  /* ---------------------------------------------------------------- the window, its head flashing and its sill */
  const windowPart = group("window");
  const FT = 0.13, WZ0 = -0.55, WZ1 = C.face + 0.06;
  windowPart.add(block(WIN.x0, WIN.x1, WIN.y1 - FT, WIN.y1, WZ0, WZ1, M.frame));
  windowPart.add(block(WIN.x0, WIN.x1, WIN.y0, WIN.y0 + FT, WZ0, WZ1, M.frame));
  windowPart.add(block(WIN.x0, WIN.x0 + FT, WIN.y0 + FT, WIN.y1 - FT, WZ0, WZ1, M.frame));
  windowPart.add(block(WIN.x1 - FT, WIN.x1, WIN.y0 + FT, WIN.y1 - FT, WZ0, WZ1, M.frame));
  windowPart.add(block((WIN.x0 + WIN.x1) / 2 - 0.04, (WIN.x0 + WIN.x1) / 2 + 0.04, WIN.y0 + FT, WIN.y1 - FT, 0.1, 0.22, M.frame));
  windowPart.add(block(WIN.x0 + FT, WIN.x1 - FT, WIN.y0 + FT, WIN.y1 - FT, 0.13, 0.17, M.glass, 0));
  stage.registerPart("window", windowPart, { anchor: [7.0, 3.5, 0.172], accent: "cobalt" });

  const headFlashing = group("head_flashing");
  const HZ = C.face + 0.15;
  headFlashing.add(block(WIN.x0 - 0.04, WIN.x1 + 0.04, WIN.y1 + 0.005, WIN.y1 + 0.03, -0.01, HZ, M.metal, 30));
  headFlashing.add(block(WIN.x0 - 0.04, WIN.x1 + 0.04, WIN.y1 - 0.07, WIN.y1 + 0.03, HZ - 0.014, HZ, M.metal, 30));
  stage.registerPart("head_flashing", headFlashing, { anchor: [7.2, WIN.y1 - 0.02, HZ + 0.002], accent: "teal" });

  const sill = group("sill");
  {
    const SZ1 = C.face + 0.24, SH = WIN.sill - 0.01;
    const s = new THREE.Shape();                      // side view: a is out from the wall, b is up
    s.moveTo(WZ0, WIN.y0); s.lineTo(SZ1, WIN.y0 - 0.1); s.lineTo(SZ1, WIN.y0 - SH); s.lineTo(WZ0, WIN.y0 - SH); s.closePath();
    const g = new THREE.ExtrudeGeometry(s, { depth: WIN.x1 - WIN.x0, bevelEnabled: false });
    g.rotateY(-Math.PI / 2); g.translate(WIN.x1, 0, 0);
    const m = new THREE.Mesh(g, M.frame); m.castShadow = true; m.receiveShadow = true; addArchitecturalEdges(m, 30);
    sill.add(m);
  }
  stage.registerPart("sill", sill, { anchor: [7.7, WIN.y0 - 0.08, C.face + 0.2], accent: "teal" });

  // stains under the corners of the sill (what goes wrong)
  const stain = group("stain");
  {
    const mat = new THREE.MeshBasicMaterial({ color: 0x8a6a45, map: TEX.streak(), transparent: true, opacity: 0.8, depthWrite: false });
    [[6.6, 6.94], [7.8, 8.1]].forEach(([x0, x1]) => {
      const m = new THREE.Mesh(new THREE.PlaneGeometry(x1 - x0, 1.15), mat);
      m.position.set((x0 + x1) / 2, WIN.y0 - WIN.sill - 0.575, C.face + 0.004); m.renderOrder = 3; m.userData.keepDark = true;
      stain.add(m);
    });
  }
  stage.registerPart("stain", stain, { anchor: [7.95, 2.1, C.face + 0.006], accent: "ember" });

  /* ---------------------------------------------------------------- the weep screed under the stucco */
  // The screed's back edge stays on the papers; its nose reaches past the stucco, so it is stretched on the gap wall.
  const screed = group("screed");
  const nose = new THREE.Group(); screed.add(nose);
  {
    const s = new THREE.Shape();                      // side view, 1 unit deep: a is out from the wall, b is up
    s.moveTo(0, Y.clad); s.lineTo(1, Y.clad); s.lineTo(1, Y.clad - 0.13); s.lineTo(0.9, Y.clad - 0.13); s.lineTo(0, Y.clad - 0.04); s.closePath();
    const len = XR - START.lath;
    const g = new THREE.ExtrudeGeometry(s, { depth: len, bevelEnabled: false });
    g.rotateY(-Math.PI / 2); g.translate(XR, 0, 0);
    const m = new THREE.Mesh(g, M.metal); m.castShadow = true; m.receiveShadow = true; addArchitecturalEdges(m, 30);
    nose.add(m);
  }
  nose.position.z = Z.P2;
  const screedFront = new THREE.Group(); screed.add(screedFront);       // sits on the front edge of the nose
  {
    const xs = []; for (let x = START.lath + 0.16; x < XR - 0.05; x += 0.3) xs.push(x);
    const slots = new THREE.InstancedMesh(new THREE.BoxGeometry(0.11, 0.04, 0.004), dark, xs.length);
    const d = new THREE.Object3D();
    xs.forEach((x, i) => { d.position.set(x, Y.clad - 0.065, 0.003); d.updateMatrix(); slots.setMatrixAt(i, d.matrix); });
    slots.userData.keepDark = true;
    screedFront.add(slots);
    const top = new THREE.InstancedMesh(new THREE.BoxGeometry(0.11, 0.004, 0.05), dark, 3);
    [5.15, 5.45, 5.75].forEach((x, i) => { d.position.set(x, Y.clad + 0.003, Z.P2 + 0.07); d.updateMatrix(); top.setMatrixAt(i, d.matrix); });
    top.userData.keepDark = true;
    screed.add(top);
  }
  const screedAnchor = new THREE.Vector3(4.5, Y.clad - 0.02, Z.P2 + C.face + NOSE + 0.004);
  stage.registerPart("screed", screed, { anchor: screedAnchor, accent: "teal" });

  // a bead of caulk over the weep holes (what goes wrong)
  const caulk = group("caulk");
  caulk.add(block(START.lath, 4.9, Y.clad - 0.13, Y.clad + 0.03, 0, 0.04, M.caulk, 30));
  stage.registerPart("caulk", caulk, { anchor: [3.2, Y.clad - 0.05, 0.042], accent: "ember" });

  // the clearance between the soil and the bottom of the stucco, drawn as a dimension mark
  const clearance = group("clearance");
  {
    const z = C.face + 0.5, x = 2.5;
    clearance.add(block(x - 0.025, x + 0.025, Y.grade, Y.clad - 0.13, z - 0.02, z + 0.02, M.mark, 0));
    clearance.add(block(x - 0.2, x + 0.2, Y.clad - 0.15, Y.clad - 0.11, z - 0.02, z + 0.02, M.mark, 0));
    clearance.add(block(x - 0.2, x + 0.2, Y.grade, Y.grade + 0.04, z - 0.02, z + 0.02, M.mark, 0));
  }
  stage.registerPart("clearance", clearance, { anchor: [2.5, (Y.grade + Y.clad - 0.13) / 2, C.face + 0.522], accent: "orange" });

  // a patio slab poured against the wall, burying the weep screed (what goes wrong)
  const buried = group("buried");
  buried.add(block(6.9, XR, Y.grade, 0.16, C.face, 1.75, M.slab));
  stage.registerPart("buried", buried, { anchor: [8.0, 0.164, 0.9], accent: "ember" });

  /* ---------------------------------------------------------------- rain on the stucco face */
  const ZF = C.face + 0.024, LIP = C.face + NOSE + 0.02;
  const dripTail = (x) => [[x, Y.clad + 0.02, ZF], [x, Y.clad - 0.03, LIP], [x, Y.clad - 0.13, LIP + 0.004], [x, Y.grade + 0.12, LIP + 0.02], [x, Y.grade - 0.02, LIP + 0.03]];
  const RAIN_X = [8.3, 8.8];
  const rainFace = flowRibbon({
    curves: RAIN_X.map((x) => [[x, Y.top + 0.05, ZF], [x, 4.0, ZF], [x, 2.0, ZF], [x, 0.4, ZF], ...dripTail(x)]),
    radius: 0.028, color: FLOW.drain, speed: 0.7, particleCount: 30, opacity: 0.95, swirlAmp: 0.002,
  });
  const rainDrip = flowRibbon({
    curves: RAIN_X.map((x) => [[x, 0.9, ZF], [x, 0.4, ZF], ...dripTail(x)]),
    radius: 0.028, color: FLOW.drain, speed: 0.7, particleCount: 14, opacity: 0.95, swirlAmp: 0.002,
  });
  const rain = group("rain"); rain.add(rainFace.group, rainDrip.group);
  const wetMat = natural(0x7890a4, { transparent: true, opacity: 0.7, depthWrite: false });
  rain.add(block(START.lath, XR, Y.grade, Y.grade + 0.006, LIP - 0.06, LIP + 0.16, wetMat, 0));
  stage.registerPart("rain", rain, { anchor: [RAIN_X[1], 4.2, ZF + 0.02], accent: "cobalt" });

  /* ---------------------------------------------------------------- water that gets in at the crack, runs down behind the stucco and out at the weep screed */
  // Built once for each wall, in fixed coordinates, because the stucco sits farther out on the gap wall.
  const SX = 5.62;                                     // where the water runs down inside the cut-away rectangle
  const seepFor = (gapU) => {
    const off = Z.P2 + gapU, zf = off + ZF, zi = gapU > 0 ? Z.P2 + 0.08 : Z.P2 + 0.03, lip = off + LIP;
    const out = [[SX, Y.clad + 0.035, zi + 0.02], [SX, Y.clad + 0.03, lip - 0.08], [SX, Y.clad + 0.005, lip], [SX, Y.clad - 0.13, lip + 0.004], [SX, Y.grade + 0.12, lip + 0.02], [SX, Y.grade - 0.02, lip + 0.03]];
    const enter = flowRibbon({
      curves: [[[6.3, Y.top + 0.05, zf], [6.3, 4.0, zf], [6.3, 2.36, zf], [6.27, 2.24, zf], [6.1, 2.13, zf - 0.08], [5.92, 2.0, zi + 0.12], [5.76, 1.86, zi], [SX, 1.6, zi], [SX, 0.6, zi], [SX, 0.05, zi], ...out]],
      radius: 0.03, color: FLOW.drain, speed: 0.6, particleCount: 26, opacity: 0.98, swirlAmp: 0.002,
    });
    const drain = flowRibbon({
      curves: [[[SX, 1.0, zi], [SX, 0.5, zi], [SX, 0.05, zi], ...out]],
      radius: 0.03, color: FLOW.drain, speed: 0.6, particleCount: 12, opacity: 0.98, swirlAmp: 0.002,
    });
    const g = new THREE.Group(); g.add(enter.group, drain.group);
    return { g, enter, drain };
  };
  const seepPaper = seepFor(0), seepGap = seepFor(GAP);
  const seep = group("seep"); seep.add(seepPaper.g, seepGap.g);
  stage.registerPart("seep", seep, { anchor: [SX, 1.25, Z.P2 + 0.06], accent: "cobalt" });
  // label points on the flows
  const seepOut = group("seep_out");
  stage.registerPart("seep_out", seepOut, { anchor: [SX, Y.clad - 0.1, LIP + 0.01], accent: "cobalt" });
  const crackIn = group("crack_in");
  stage.registerPart("crack_in", crackIn, { anchor: [6.3, 3.3, ZF + 0.02], accent: "cobalt" });

  /* ---------------------------------------------------------------- drying air moving up the gap (gap wall only) */
  const AZ = Z.P2 + 0.08;
  const dryAirFlow = flowRibbon({
    curves: [
      [[1.86, Y.clad - 0.32, AZ + 0.1], [1.86, Y.clad, AZ], [1.86, 1.5, AZ], [1.86, 3.5, AZ], [1.86, Y.top, AZ], [1.86, Y.top + 0.55, AZ]],
      [[5.25, Y.clad + 0.06, AZ + 0.45], [5.25, Y.clad + 0.08, AZ + 0.12], [5.25, 0.3, AZ], [5.25, 1.2, AZ], [5.25, 1.95, AZ], [5.25, 2.7, AZ]],
    ],
    radius: 0.05, color: FLOW.freshAir, speed: 0.5, particleCount: 26, opacity: 0.95, swirlAmp: 0.004,
  });
  const dryAir = group("dry_air"); dryAir.add(dryAirFlow.group);
  stage.registerPart("dry_air", dryAir, { anchor: [1.86, 4.2, AZ + 0.05], accent: "teal" });

  /* ---------------------------------------------------------------- animation from the model */
  const num = (v, f) => (Number.isFinite(Number(v)) ? Number(v) : f);
  const cladParts = [lath, scratch, brown, finish, patch, stuccoLabel, joint, crack, windowPart, headFlashing, sill, stain, clearance, buried, rain, crackIn, seepOut];
  return sceneHandle(stage, (d, sim) => {
    const gapOn = num(sim.gapMm, 0) > 0;
    const gapU = gapOn ? GAP : 0;
    const off = Z.P2 + gapU;
    cladParts.forEach((g) => { g.position.z = off; });
    const noseLen = gapU + C.face + NOSE;
    nose.scale.z = noseLen;
    screedFront.position.z = Z.P2 + noseLen;
    caulk.position.z = Z.P2 + noseLen;
    screedAnchor.z = Z.P2 + noseLen + 0.004;
    strapBody.visible = gapOn;
    backings.forEach((b) => { b.visible = gapOn; });

    const rainN = Math.max(0, Math.min(1, num(sim.rainNorm, 0.5)));
    const seepN = Math.max(0, Math.min(1, num(sim.seepNorm, 0.5)));
    const crackN = Math.max(0, Math.min(1, num(sim.crackNorm, 0.3)));
    setCrack(crackN > 0 ? 0.008 + 0.03 * crackN : 0);
    crackMesh.visible = crackN > 0;

    const rainOn = { speedScale: 0.5 + 0.9 * rainN, opacityScale: rainN > 0 ? 1 : 0 };
    rainFace.update(d, rainOn); rainDrip.update(d, rainOn);

    // on the paper wall the water creeps down between the papers; in the gap it runs freely
    seepPaper.g.visible = !gapOn; seepGap.g.visible = gapOn;
    const s = gapOn ? seepGap : seepPaper;
    const seepOn = { speedScale: (gapOn ? 1.1 : 0.45) * (0.5 + seepN), opacityScale: seepN > 0 ? 1 : 0 };
    s.enter.update(d, seepOn); s.drain.update(d, seepOn);

    dryAirFlow.group.visible = gapOn;
    if (gapOn) dryAirFlow.update(d, { speedScale: 1, opacityScale: 1 });

    const wet = sim.staysWet === undefined ? true : Boolean(sim.staysWet);
    const wetN = Math.max(0, Math.min(1, num(sim.wetNorm, 0.5)));
    dampMesh.visible = wet;
    const w = 0.6 + 0.3 * wetN, h = 1.0 + 0.95 * wetN;
    dampMesh.scale.set(w, h, 1);
    dampMesh.position.set((CUT.x0 + CUT.x1) / 2, Y.clad + 0.05 + h / 2, Z.P2 + 0.006);
    dampMat.opacity = 0.45 + 0.3 * wetN;
  });
}

globalThis.STUDIO_SCENE = { mount };
