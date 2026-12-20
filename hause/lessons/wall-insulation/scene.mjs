import * as THREE from "three";
import { addArchitecturalEdges, baseMount, createStudioStage, flowRibbon } from "lesson-engine";
import { FLOW, sceneHandle } from "../_shared/scene-kit.mjs";

/**
 * A slice of an outside wall of a wood-frame house, from the top of the concrete foundation up to the floor of the
 * second storey, drawn as a cutaway like an architect's section. The left end of the drawing is cut straight through
 * the wall (the plane X -0.5), so every layer, the floors and the ground show there as shaded cut faces.
 *
 * VERIFIED_ARCHITECTURE (one common Canadian platform-frame layout; houses differ, see the Evidence limits):
 *   - Setting, bottom to top: soil and gravel outside, the concrete foundation wall, the wooden sill plate on top
 *     of it, the rim joist and floor joists of the main floor, the subfloor, then the wall of the main storey
 *     (bottom plate, studs, double top plate), then the rim joist, joists and subfloor of the second floor and the
 *     bottom plate of the wall above. The room is on the inside (-Z), with a ceiling under the second floor.
 *   - Wall layers, outside to inside: lap siding; a rainscreen gap held open by vertical wood strapping over each
 *     stud; (exterior rigid foam, when the control adds it); the sheathing membrane (house wrap); wood sheathing;
 *     studs 400 mm apart with batts of insulation filling the bays; the polyethylene air and vapour barrier (the
 *     poly); drywall. The sheathing, membrane and siding run down past the rim joist and lap over the top of the
 *     foundation. The gap is open at the bottom over a metal flashing, so water in it drains out and drips off.
 *   - Rain runs down the face of the siding, off its bottom edge onto the flashing and off the flashing's drip edge
 *     onto the gravel. Some gets behind the siding; it runs down the membrane inside the rainscreen gap, out through
 *     the opening at the bottom, over the flashing and off the same drip edge. A strip of wet gravel shows where it lands.
 *   - In the second bay, a wall outlet (a plastic electrical box nailed to the stud, with a receptacle and a cable
 *     that runs up the bay into a hole drilled in the top plates; the drawing ends the cable inside the plates). The poly was cut loosely around the
 *     box, leaving a gap. On the leak steps the drywall in that bay is cut away, and above the box the poly and the
 *     batt are cut away too, so the back of the sheathing shows. Warm, moist house air flows through the gap, up
 *     through the batt to the cold back of the sheathing, where it leaves frost (or water, on a milder day).
 *   - The layers step peels the layers back in a stair-step at the left end. Seen from outside, from left to right:
 *     drywall, poly, the frame, batts, sheathing, membrane, (foam), strapping, siding.
 *   - The thermal-camera view is a picture painted on the inside face from the model's surface temperatures:
 *     insulated bays, studs and plates (cooler stripes), and, on the what goes wrong step, a cold patch at the top of
 *     the fourth bay where the batt has slumped. The scale runs from purple at 10 C to yellow at 21 C; at -30 C the
 *     2x4 wall's bays come out orange and its studs pink-red, the 2x6 wall's bays yellow-orange and studs red-orange.
 *     The picture sits just in front of the drywall, so it covers the outlet's cover plate.
 *   - Colours: rain and drained water in the drain colour (light blue); warm moist house air leaking out in the
 *     stale-air tan of the house model (indoor air on its way out); heat as the thermal picture's colours only.
 *     The house around the wall is in calm clay and natural tones; the wall's layers carry fuller colour.
 *   - Canonical numbers used by the model: RSI 2.02 (2x4) and 2.98 (2x6); 25.2 and 17.1 W/m2 at -30 C; sheathing
 *     -25.2 C and -26.9 C at -30 C; 25 mm of foam brings the 2x4 wall to RSI 2.98.
 *
 * Coordinates are squeezed so the layers show: along the wall (X) 1 unit is 0.25 m, through the wall (Z) 1 unit
 * is 0.1 m (to scale for the layers, which are therefore drawn two and a half times thicker than the width), and
 * up the wall (Y) 1 unit is about 0.5 m, so the storey is drawn shorter than real. The very thin films (house wrap,
 * poly) are drawn thicker than real. Y is up; the top of the foundation is at Y 0. X runs along the wall from the
 * section plane (X -0.5) to X 6.9; studs stand at X 0, 1.6, 3.2, 4.8 and 6.4. Z runs from the room (-Z) to
 * outdoors (+Z); the outside face of the studs is Z 0, their inside face is Z -D (0.89 for 2x4, 1.40 for 2x6).
 * Everything outside the studs is drawn in place for the outside of the foam, which moves out as foam is added.
 */

const XL = -0.5, XR = 6.9;
const STUDS = [0, 1.6, 3.2, 4.8, 6.4], SW = 0.08;                 // stud centre lines and half width
const Y = {
  foundBot: -0.9, grade: -0.6, sill: 0.08, rim1: 0.58, sub1: 0.64, bplate: 0.72, studTop: 5.32, tplate: 5.48,
  ceil: 5.45, rim2: 5.98, sub2: 6.04, top: 6.12, extBot: -0.12, sidingBot: -0.05, flash: -0.14,
};
const Z = { sheath: 0.11, membrane: 0.135, gap: 0.19, room1: -2.6, room2: -2.0, soil: 1.9, rim: -0.38, sill: -1.4, found: -1.95 };
// where each layer's main piece starts once the stair-step peel takes away the strip to its left
const PEEL = { drywall: 0.9, poly: -0.1, batt: 0.5, sheathing: 1.1, membrane: 1.9, foam: 2.5, strap: 2.9, siding: 3.6 };
// the cutaway window in the second bay (drywall), the outlet box, and the region above it with no poly or batt
const WIN = { x0: STUDS[1] + SW, x1: STUDS[2] - SW, y0: 0.95, y1: 3.65, open: 2.45 };
const BOX = { x0: 1.7, x1: 2.06, y0: 1.12, y1: 1.52, back: 0.45 };
const HOLE = { x0: WIN.x0, x1: 2.12, y0: 1.06, y1: 1.58 };          // the loose cut in the poly around the box
const FROST = { x0: 1.95, x1: 3.02, y0: 2.55, y1: 3.55 };
const SLUMP = { x0: STUDS[3] + SW, x1: STUDS[4] - SW, y0: 4.15, y1: Y.studTop };   // bay with a slumped batt
const D0 = 0.89;

const COLOUR = {
  soil: 0xa08e79, gravel: 0xb7b0a2, concrete: 0xd9d6ce, wood: 0xdcc296, woodDark: 0xcdb083, plate: 0xd5b985,
  osb: 0xc9a467, membrane: 0xe6edf3, foam: 0xb3ddd4, batt: 0xf0d27a, poly: 0xb8d4ea, drywall: 0xefece5,
  siding: 0xa9bb9c, flashing: 0xb9c0c7, box: 0x4d78c4, receptacle: 0xf2eee2, cable: 0xf4f4ef, frost: 0xf4fbff,
  damp: 0x7f97a8, mould: 0x3b4436, gapDark: 0x26232b,
};

// The camera is orthographic, so presets only re-aim. az turns the view from straight at the wall round toward the
// section end (-X); side +1 looks from outdoors, -1 from the room.
function view(az, el, side, target) {
  const a = (az * Math.PI) / 180, e = (el * Math.PI) / 180, R = 22;
  return { position: [target[0] - R * Math.sin(a) * Math.cos(e), target[1] + R * Math.sin(e), target[2] + side * R * Math.cos(a) * Math.cos(e)], target, zoom: 1.0 };
}
const CAMERA_PRESETS = {
  hero: view(40, 11, 1, [3.0, 2.05, -0.3]),
  water: view(34, 9, 1, [3.0, 2.05, -0.3]),
  frame: view(42, 10, 1, [3.0, 2.05, -0.3]),
  layers: view(34, 10, -1, [2.9, 2.05, -0.6]),
  thermal: view(28, 9, -1, [3.1, 2.05, -0.6]),
  leak: view(16, 8, -1, [2.6, 2.25, -0.7]),
  wrong: view(26, 10, -1, [3.1, 2.05, -0.6]),
  tryit: view(40, 10, 1, [2.9, 2.05, -0.3]),
};

/* ------------------------------------------------------------------ materials and section shading */

const matCache = {};
// natural colours (soil, wood, insulation, films) that keep their hue when another part is in focus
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

const SECTION = {
  concrete: { base: "#dedad2", ink: "#9c978d", scale: 0.6 },
  soil: { base: "#a8957f", ink: "#73614d", scale: 0.5 },
  wood: { base: "#dcc296", ink: "#a98657", scale: 0.3 },
  osb: { base: "#cfab6e", ink: "#9a7640", scale: 0.12 },
  batt: { base: "#f2d68a", ink: "#b8923a", scale: 0.5 },
  gypsum: { base: "#efece5", ink: "#b2ada3", scale: 0.22 },
  foam: { base: "#b8e0d7", ink: "#6fa89b", scale: 0.25 },
  siding: { base: "#b2c3a6", ink: "#73866a", scale: 0.15 },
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
  } else if (kind === "foam") {
    for (let i = 0; i < 90; i++) { g.beginPath(); g.arc(rnd() * N, rnd() * N, 1.6 + rnd() * 1.6, 0, Math.PI * 2); g.stroke(); }
  } else if (kind === "siding") {
    for (let x = 0; x < N; x += 22) { g.beginPath(); g.moveTo(x, 0); g.lineTo(x + 6, N); g.stroke(); }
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

// a canvas texture of wood flakes for the face of the sheathing (oriented strand board)
function osbTexture() {
  if (typeof document === "undefined") return null;
  const N = 256, c = document.createElement("canvas"); c.width = c.height = N;
  const g = c.getContext("2d");
  g.fillStyle = "#cfab6e"; g.fillRect(0, 0, N, N);
  let seed = 5;
  const rnd = () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; };
  for (let i = 0; i < 260; i++) {
    const x = rnd() * N, y = rnd() * N, w = 10 + rnd() * 22, h = 3 + rnd() * 5, a = (rnd() - 0.5) * 1.2;
    const l = 58 + rnd() * 18;
    g.fillStyle = `hsl(36, 48%, ${l}%)`;
    g.save(); g.translate(x, y); g.rotate(a); g.fillRect(-w / 2, -h / 2, w, h); g.restore();
  }
  const t = new THREE.CanvasTexture(c);
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.colorSpace = THREE.SRGBColorSpace;
  t.repeat.set(1.2, 1.2);
  return t;
}

/* ------------------------------------------------------------------ the thermal picture */

// purple (10 C) through magenta, red and orange to yellow (21 C)
const PALETTE = [[0, 0x2e1065], [0.25, 0x6d28d9], [0.5, 0xc0266d], [0.75, 0xf07a1a], [1, 0xffe45c]];
const palCol = new THREE.Color(), palA = new THREE.Color(), palB = new THREE.Color();
function thermalColour(t) {
  const v = Math.max(0, Math.min(1, t));
  for (let i = 1; i < PALETTE.length; i++) {
    if (v <= PALETTE[i][0]) {
      const [t0, c0] = PALETTE[i - 1], [t1, c1] = PALETTE[i];
      palA.setHex(c0); palB.setHex(c1);
      return palCol.copy(palA).lerp(palB, (v - t0) / (t1 - t0)).getStyle();
    }
  }
  return palCol.setHex(PALETTE[PALETTE.length - 1][1]).getStyle();
}
const TH = { x0: XL, x1: XR, y0: Y.sub1, y1: Y.ceil, W: 740, H: 480 };
const TH_Z = -0.2;    // in front of the outlet's cover plate (Z -0.17), so the picture is not notched by it
function paintThermal(ctx2d, { bay, stud, empty }, fault) {
  const { W, H } = TH;
  const px = (x) => ((x - TH.x0) / (TH.x1 - TH.x0)) * W;
  const py = (y) => H - ((y - TH.y0) / (TH.y1 - TH.y0)) * H;
  ctx2d.clearRect(0, 0, W, H);
  // the insulated bays
  ctx2d.fillStyle = thermalColour(bay);
  ctx2d.fillRect(0, 0, W, H);
  // studs and plates: wood, so cooler. Heat spreads a little, so each stripe has soft edges.
  const studCol = thermalColour(stud), mixCol = thermalColour((stud + bay) / 2);
  const band = (x0, y0, x1, y1, soft) => {
    ctx2d.fillStyle = mixCol; ctx2d.fillRect(px(x0) - soft, py(y1) - soft, px(x1) - px(x0) + 2 * soft, py(y0) - py(y1) + 2 * soft);
    ctx2d.fillStyle = studCol; ctx2d.fillRect(px(x0), py(y1), px(x1) - px(x0), py(y0) - py(y1));
  };
  STUDS.forEach((x) => band(x - SW, TH.y0, x + SW, TH.y1, 5));
  band(TH.x0, TH.y0, TH.x1, Y.bplate, 4);
  band(TH.x0, Y.studTop, TH.x1, TH.y1, 4);
  if (fault) {
    // a bay where the batt has slumped, leaving the top of the bay with no insulation
    const g = ctx2d.createLinearGradient(0, py(SLUMP.y0 - 0.35), 0, py(SLUMP.y0 + 0.2));
    g.addColorStop(0, thermalColour(bay)); g.addColorStop(1, thermalColour(empty));
    ctx2d.fillStyle = g;
    ctx2d.fillRect(px(SLUMP.x0), py(SLUMP.y1), px(SLUMP.x1) - px(SLUMP.x0), py(SLUMP.y0 - 0.35) - py(SLUMP.y1));
    ctx2d.fillStyle = thermalColour(empty);
    ctx2d.fillRect(px(SLUMP.x0) + 6, py(SLUMP.y1), px(SLUMP.x1) - px(SLUMP.x0) - 12, py(SLUMP.y0 + 0.2) - py(SLUMP.y1));
    // the cutaway window shows the wall itself, not the picture
    ctx2d.clearRect(px(WIN.x0), py(WIN.y1), px(WIN.x1) - px(WIN.x0), py(WIN.y0) - py(WIN.y1));
  }
}
function thermalPanel(fault) {
  let canvas = null, ctx2d = null, tex = null;
  if (typeof document !== "undefined") {
    canvas = document.createElement("canvas"); canvas.width = TH.W; canvas.height = TH.H;
    ctx2d = canvas.getContext("2d");
    tex = new THREE.CanvasTexture(canvas);
    tex.colorSpace = THREE.SRGBColorSpace;
  }
  const geo = new THREE.PlaneGeometry(TH.x1 - TH.x0, TH.y1 - TH.y0);
  geo.rotateY(Math.PI);                                       // face the room (-Z)
  const uv = geo.attributes.uv;
  for (let i = 0; i < uv.count; i++) uv.setX(i, 1 - uv.getX(i));
  geo.translate((TH.x0 + TH.x1) / 2, (TH.y0 + TH.y1) / 2, TH_Z);
  const mat = new THREE.MeshBasicMaterial({ color: 0xffffff, map: tex, transparent: fault, alphaTest: fault ? 0.5 : 0, side: THREE.FrontSide });
  const mesh = new THREE.Mesh(geo, mat);
  mesh.userData.keepDark = true;
  let last = "";
  return {
    mesh,
    update(heat) {
      if (!ctx2d) return;
      const key = [heat.bay, heat.stud, heat.empty].join();
      if (key === last) return;
      last = key;
      paintThermal(ctx2d, heat, fault);
      tex.needsUpdate = true;
    },
  };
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
  const m = new THREE.Mesh(new THREE.TubeGeometry(elbowPath(pts, rad), n, r, 10, false), mat);
  m.castShadow = true;
  return m;
}
const group = (name) => { const g = new THREE.Group(); g.name = "part_" + name; return g; };

/* ------------------------------------------------------------------ the scene */

export function mount(canvas, ctx = {}) {
  const stage = createStudioStage(canvas, {
    theme: ctx.theme === "dark" ? "dark" : "light",
    frustumSize: 13.2,
    cameraPresets: CAMERA_PRESETS,
    initialCamera: "hero",
    pixelRatioCap: 2,
  });
  stage.root.add(baseMount({ y: Y.foundBot - 0.02, radius: 6.2 }));

  const M = {
    soil: natural(COLOUR.soil), gravel: natural(COLOUR.gravel), concrete: natural(COLOUR.concrete), wood: natural(COLOUR.wood),
    woodDark: natural(COLOUR.woodDark), plate: natural(COLOUR.plate), membrane: natural(COLOUR.membrane, { roughness: 0.6 }),
    foam: natural(COLOUR.foam, { roughness: 0.7 }), batt: natural(COLOUR.batt, { roughness: 0.98 }),
    poly: natural(COLOUR.poly, { roughness: 0.25, transparent: true, opacity: 0.62, depthWrite: false, side: THREE.DoubleSide }),
    drywall: natural(COLOUR.drywall, { roughness: 0.9 }), siding: natural(COLOUR.siding, { roughness: 0.7 }),
    flashing: natural(COLOUR.flashing, { roughness: 0.35, metalness: 0.4 }), box: natural(COLOUR.box, { roughness: 0.5 }),
    receptacle: natural(COLOUR.receptacle, { roughness: 0.5 }), cable: natural(COLOUR.cable, { roughness: 0.6 }),
  };
  const osbMap = osbTexture();
  M.osb = new THREE.MeshStandardMaterial({ color: osbMap ? 0xffffff : COLOUR.osb, map: osbMap, roughness: 0.9, metalness: 0, polygonOffset: true, polygonOffsetFactor: 1, polygonOffsetUnits: 1 });
  M.osb.userData.lockColor = true;
  const dark = new THREE.MeshBasicMaterial({ color: COLOUR.gapDark });

  /* ---------------------------------------------------------------- ground and foundation */
  const ground = group("ground");
  ground.add(block(XL, XR, Y.foundBot, Y.grade - 0.025, 0, Z.soil, M.soil));
  ground.add(block(XL, XR, Y.grade - 0.025, Y.grade, 0, Z.soil, M.gravel, 0));
  ground.add(cutFace("soil", "x", XL, 0, Z.soil, Y.foundBot, Y.grade - 0.025));
  ground.add(cutFace("soil", "z", Z.soil, XL, XR, Y.foundBot, Y.grade - 0.025, 1));
  stage.registerPart("ground", ground, { anchor: [XL, -0.78, 1.2], accent: "gold" });

  const foundation = group("foundation");
  foundation.add(block(XL, XR, Y.foundBot, 0, Z.found, 0, M.concrete));
  foundation.add(cutFace("concrete", "x", XL, Z.found, 0, Y.foundBot, 0));
  foundation.add(block(XL, XR, 0, Y.sill, Z.sill, 0, M.plate));                     // sill plate
  foundation.add(cutFace("wood", "x", XL, Z.sill, 0, 0, Y.sill));
  stage.registerPart("foundation", foundation, { anchor: [XL, -0.35, -1.0], accent: "gold" });

  /* ---------------------------------------------------------------- the floors: rim joists, joists, subfloors, ceiling */
  const floors = group("floors");
  const JOISTS = [0.8, 2.4, 4.0, 5.6], JW = 0.075;
  floors.add(block(XL, XR, Y.sill, Y.rim1, Z.rim, 0, M.wood));                           // main floor rim joist
  floors.add(cutFace("wood", "x", XL, Z.rim, 0, Y.sill, Y.rim1));
  JOISTS.forEach((x) => {
    floors.add(block(x - JW, x + JW, Y.sill, Y.rim1, Z.room1, Z.rim, M.woodDark));
    floors.add(cutFace("wood", "z", Z.room1, x - JW, x + JW, Y.sill, Y.rim1, -1));
  });
  floors.add(block(XL, XR, Y.rim1, Y.sub1, Z.room1, 0, M.woodDark));                     // main subfloor
  floors.add(cutFace("wood", "x", XL, Z.room1, 0, Y.rim1, Y.sub1));
  floors.add(cutFace("wood", "z", Z.room1, XL, XR, Y.rim1, Y.sub1, -1));
  floors.add(block(XL, XR, Y.tplate, Y.rim2, Z.rim, 0, M.wood));                         // second floor rim joist
  floors.add(cutFace("wood", "x", XL, Z.rim, 0, Y.tplate, Y.rim2));
  JOISTS.forEach((x) => {
    floors.add(block(x - JW, x + JW, Y.tplate, Y.rim2, Z.room2, Z.rim, M.woodDark));
    floors.add(cutFace("wood", "z", Z.room2, x - JW, x + JW, Y.tplate, Y.rim2, -1));
  });
  floors.add(block(XL, XR, Y.rim2, Y.sub2, Z.room2, 0, M.woodDark));                     // second subfloor
  floors.add(cutFace("wood", "x", XL, Z.room2, 0, Y.rim2, Y.sub2));
  floors.add(cutFace("wood", "z", Z.room2, XL, XR, Y.rim2, Y.sub2, -1));
  // ceiling drywall, from the cut face of the room out to the wall's drywall (drawn 1 deep, scaled to fit)
  const ceiling = new THREE.Group(); floors.add(ceiling);
  ceiling.add(block(XL, XR, Y.ceil, Y.tplate, 0, 1, M.drywall));
  ceiling.add(cutFace("gypsum", "x", XL, 0, 1, Y.ceil, Y.tplate));
  ceiling.position.z = Z.room2;
  floors.add(cutFace("gypsum", "z", Z.room2, XL, XR, Y.ceil, Y.tplate, -1));
  stage.registerPart("floors", floors, { anchor: [XL, 0.33, -0.19], accent: "gold" });

  /* ---------------------------------------------------------------- framing: studs and plates (drawn 1 deep, scaled to the stud depth) */
  const studs = group("studs");
  const frame = new THREE.Group(); studs.add(frame);
  STUDS.forEach((x) => frame.add(block(x - SW, x + SW, Y.bplate, Y.studTop, -1, 0, M.wood)));
  frame.add(block(XL, XR, Y.sub1, Y.bplate, -1, 0, M.plate));                            // bottom plate
  frame.add(block(XL, XR, Y.studTop, (Y.studTop + Y.tplate) / 2, -1, 0, M.plate));      // double top plate
  frame.add(block(XL, XR, (Y.studTop + Y.tplate) / 2, Y.tplate, -1, 0, M.plate));
  frame.add(block(XL, XR, Y.sub2, Y.top, -1, 0, M.plate));                               // bottom plate of the wall above
  [[Y.sub1, Y.bplate], [Y.studTop, Y.tplate], [Y.sub2, Y.top]].forEach(([a, b]) => frame.add(cutFace("wood", "x", XL, -1, 0, a, b)));
  frame.add(cutFace("wood", "y", Y.top, XL, XR, -1, 0));
  stage.registerPart("studs", studs, { anchor: [-SW - 0.002, 3.0, -0.3], accent: "orange" });

  /* ---------------------------------------------------------------- batts, in the bays */
  const batts = group("batts"), peelBatt = group("peel_batt");
  const battFrame = new THREE.Group(), peelBattFrame = new THREE.Group();
  batts.add(battFrame); peelBatt.add(peelBattFrame);
  const bayEdges = [XL, ...STUDS.flatMap((x) => [x - SW, x + SW]), XR];
  const bay = (x0, x1, y0, y1, into = battFrame) => into.add(block(x0, x1, y0, y1, -1, 0, M.batt, 0));
  peelBattFrame.add(block(XL, STUDS[0] - SW, Y.bplate, Y.studTop, -1, 0, M.batt, 0));
  peelBattFrame.add(block(STUDS[0] + SW, PEEL.batt, Y.bplate, Y.studTop, -1, 0, M.batt, 0));
  peelBattFrame.add(cutFace("batt", "x", XL, -1, 0, Y.bplate, Y.studTop));
  bay(PEEL.batt, STUDS[1] - SW, Y.bplate, Y.studTop);
  battFrame.add(cutFace("batt", "x", PEEL.batt, -1, 0, Y.bplate, Y.studTop));
  // second bay: around the outlet box, and cut away above it to show the back of the sheathing
  bay(WIN.x0, WIN.x1, Y.bplate, BOX.y0 - 0.02);
  bay(BOX.x1 + 0.02, WIN.x1, BOX.y0 - 0.02, BOX.y1 + 0.02);
  bay(WIN.x0, WIN.x1, BOX.y1 + 0.02, WIN.open);
  bay(WIN.x0, WIN.x1, WIN.y1, Y.studTop);
  battFrame.add(cutFace("batt", "y", WIN.open, WIN.x0, WIN.x1, -1, 0));
  for (let i = 5; i < bayEdges.length - 1; i += 2) bay(bayEdges[i], bayEdges[i + 1], Y.bplate, Y.studTop);
  stage.registerPart("batts", batts, { anchor: [0.8, 3.05, 0.002], accent: "orange" });
  stage.registerPart("peel_batt", peelBatt, { anchor: [-0.3, 3.0, 0.002], accent: "orange" });
  // the cut end of the batts at the section plane, seen from the room side
  stage.registerPart("batt_end", group("batt_end"), { anchor: [XL - 0.006, 2.2, -0.45], accent: "orange" });

  /* ---------------------------------------------------------------- the room side: poly and drywall (placed at Z -D) */
  const poly = group("poly"), peelPoly = group("peel_poly");
  const P0 = -0.02;   // the poly is drawn 2 mm thick
  const pl = (x0, x1, y0, y1, into = poly) => into.add(block(x0, x1, y0, y1, P0, 0, M.poly, 0));
  pl(PEEL.poly, WIN.x0, Y.sub1, Y.ceil);
  pl(WIN.x1, XR, Y.sub1, Y.ceil);
  pl(WIN.x0, WIN.x1, Y.sub1, HOLE.y0);
  pl(HOLE.x1, WIN.x1, HOLE.y0, HOLE.y1);
  pl(WIN.x0, WIN.x1, HOLE.y1, WIN.open);
  pl(WIN.x0, WIN.x1, WIN.y1, Y.ceil);
  pl(XL, PEEL.poly, Y.sub1, Y.ceil, peelPoly);
  // the dark gap around the box, where the poly was cut too loosely
  const gapBack = new THREE.Mesh(new THREE.PlaneGeometry(HOLE.x1 - HOLE.x0, HOLE.y1 - HOLE.y0), dark);
  gapBack.position.set((HOLE.x0 + HOLE.x1) / 2, (HOLE.y0 + HOLE.y1) / 2, 0.04);
  gapBack.rotation.y = Math.PI; gapBack.userData.keepDark = true;
  poly.add(gapBack);
  stage.registerPart("poly", poly, { anchor: [0.2, 3.05, 0.002], accent: "orange" });
  stage.registerPart("peel_poly", peelPoly, { anchor: [XL + 0.05, 4.0, P0 - 0.002], accent: "orange" });

  const drywall = group("drywall");
  const DW0 = -0.15, DW1 = P0;
  const dw = (x0, x1, y0, y1, into = drywall) => into.add(block(x0, x1, y0, y1, DW0, DW1, M.drywall, 30));
  const peelDrywall = group("peel_drywall");
  dw(PEEL.drywall, WIN.x0, Y.sub1, Y.ceil);
  dw(WIN.x1, XR, Y.sub1, Y.ceil);
  dw(WIN.x0, WIN.x1, Y.sub1, WIN.y0);
  dw(WIN.x0, WIN.x1, WIN.y1, Y.ceil);
  dw(XL, PEEL.drywall, Y.sub1, Y.ceil, peelDrywall);
  peelDrywall.add(cutFace("gypsum", "x", XL, DW0, DW1, Y.sub1, Y.ceil));
  stage.registerPart("drywall", drywall, { anchor: [1.2, 3.05, DW0], accent: "cobalt" });
  stage.registerPart("peel_drywall", peelDrywall, { anchor: [0.4, 3.05, DW0], accent: "cobalt" });

  // the drywall that fills the cutaway window, with the outlet's cover plate
  const patch = group("patch");
  dw(WIN.x0, WIN.x1, WIN.y0, BOX.y0 - 0.01, patch);
  dw(WIN.x0, WIN.x1, BOX.y1 + 0.01, WIN.y1, patch);
  dw(WIN.x0, BOX.x0 - 0.01, BOX.y0 - 0.01, BOX.y1 + 0.01, patch);
  dw(BOX.x1 + 0.01, WIN.x1, BOX.y0 - 0.01, BOX.y1 + 0.01, patch);
  patch.add(block(BOX.x0 - 0.06, BOX.x1 + 0.06, BOX.y0 - 0.07, BOX.y1 + 0.07, DW0 - 0.02, DW0, M.receptacle, 30));
  stage.registerPart("patch", patch, { anchor: [2.4, 2.4, DW0], accent: "cobalt" });

  /* ---------------------------------------------------------------- the outlet: box, receptacle and cable */
  const outlet = group("outlet");
  const bx = (x0, x1, y0, y1, z0, z1, mat = M.box) => outlet.add(block(x0, x1, y0, y1, z0, z1, mat, 30));
  const BT = 0.012;
  bx(BOX.x0, BOX.x1, BOX.y0, BOX.y1, BOX.back - 0.03, BOX.back);                    // back
  bx(BOX.x0, BOX.x0 + BT, BOX.y0, BOX.y1, DW0, BOX.back);                           // sides
  bx(BOX.x1 - BT, BOX.x1, BOX.y0, BOX.y1, DW0, BOX.back);
  bx(BOX.x0, BOX.x1, BOX.y0, BOX.y0 + BT, DW0, BOX.back);
  bx(BOX.x0, BOX.x1, BOX.y1 - BT, BOX.y1, DW0, BOX.back);
  bx(BOX.x0 + 0.05, BOX.x1 - 0.05, BOX.y0 + 0.03, BOX.y1 - 0.03, DW0 - 0.012, DW0 + 0.1, M.receptacle);  // receptacle
  const slotGeo = new THREE.BoxGeometry(0.018, 0.05, 0.004);
  [[-0.04, 0.09], [0.04, 0.09], [-0.04, -0.07], [0.04, -0.07]].forEach(([dx, dy]) => {
    const s = new THREE.Mesh(slotGeo, dark);
    s.position.set((BOX.x0 + BOX.x1) / 2 + dx, (BOX.y0 + BOX.y1) / 2 + dy, DW0 - 0.014);
    s.userData.keepDark = true;
    outlet.add(s);
  });
  // the cable: out of the top of the box, up the bay beside the stud and into a hole drilled in the top plates.
  // It is drawn ending inside the plates, so no loose end shows in the floor above.
  const CX = BOX.x0 + 0.08, CZ = 0.22;
  outlet.add(tube([[CX, BOX.y1 - 0.02, CZ], [CX, BOX.y1 + 0.2, CZ], [WIN.x0 + 0.045, BOX.y1 + 0.5, CZ], [WIN.x0 + 0.045, Y.studTop + 0.07, CZ]], 0.028, M.cable, 0.14, 64));
  [2.7, 3.4].forEach((y) => outlet.add(block(WIN.x0, WIN.x0 + 0.03, y - 0.03, y + 0.03, CZ - 0.05, CZ + 0.05, M.flashing, 0)));   // staples
  stage.registerPart("outlet", outlet, { anchor: [HOLE.x1 - 0.02, HOLE.y1 - 0.01, P0 - 0.004], accent: "orange" });

  /* ---------------------------------------------------------------- thermal pictures */
  const thermal = group("thermal"), thermalFault = group("thermal_fault"), thermalBay = group("thermal_bay");
  const thermA = thermalPanel(false), thermB = thermalPanel(true);
  thermal.add(thermA.mesh); thermalFault.add(thermB.mesh);
  stage.registerPart("thermal", thermal, { anchor: [STUDS[4], 4.0, TH_Z - 0.002], accent: "orange" });
  stage.registerPart("thermal_fault", thermalFault, { anchor: [6.05, 4.75, TH_Z - 0.002], accent: "orange" });
  stage.registerPart("thermal_bay", thermalBay, { anchor: [(STUDS[0] + STUDS[1]) / 2, 2.3, TH_Z - 0.002], accent: "orange" });

  /* ---------------------------------------------------------------- sheathing and membrane (fixed on the studs) */
  const sheathing = group("sheathing"), peelSheath = group("peel_sheathing");
  sheathing.add(block(PEEL.sheathing, XR, Y.extBot, Y.top, 0, Z.sheath, M.osb));
  sheathing.add(cutFace("osb", "x", PEEL.sheathing, 0, Z.sheath, Y.extBot, Y.top));
  sheathing.add(cutFace("osb", "y", Y.top, PEEL.sheathing, XR, 0, Z.sheath));
  peelSheath.add(block(XL, PEEL.sheathing, Y.extBot, Y.top, 0, Z.sheath, M.osb));
  peelSheath.add(cutFace("osb", "x", XL, 0, Z.sheath, Y.extBot, Y.top));
  peelSheath.add(cutFace("osb", "y", Y.top, XL, PEEL.sheathing, 0, Z.sheath));
  stage.registerPart("sheathing", sheathing, { anchor: [1.4, Y.top + 0.004, Z.sheath / 2], accent: "orange" });
  stage.registerPart("peel_sheathing", peelSheath, { anchor: [0.5, 3.05, Z.sheath], accent: "orange" });

  // frost (or water) on the back of the sheathing, and mould where it has stayed wet
  const frost = group("frost");
  const frostTex = (() => {
    if (typeof document === "undefined") return null;
    const N = 128, c = document.createElement("canvas"); c.width = c.height = N;
    const g = c.getContext("2d");
    let seed = 3; const rnd = () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; };
    // an irregular patch: many small overlapping blobs, thicker toward the middle
    g.fillStyle = "rgba(255,255,255,0.92)";
    for (let i = 0; i < 420; i++) {
      const a = rnd() * Math.PI * 2, r = Math.sqrt(rnd()) * (0.3 + 0.16 * Math.sin(a * 3 + 1) + 0.06 * Math.sin(a * 7));
      const x = N / 2 + Math.cos(a) * r * N, y = N / 2 + Math.sin(a) * r * N * 0.92;
      g.beginPath(); g.arc(x, y, 2 + rnd() * 4.5, 0, Math.PI * 2); g.fill();
    }
    // six-armed crystals
    g.strokeStyle = "rgba(120,165,205,0.95)"; g.lineWidth = 1.3;
    for (let i = 0; i < 46; i++) {
      const a0 = rnd() * Math.PI * 2, rr = Math.sqrt(rnd()) * 0.3 * N;
      const x = N / 2 + Math.cos(a0) * rr, y = N / 2 + Math.sin(a0) * rr, r = 2.5 + rnd() * 3.5;
      for (let k = 0; k < 3; k++) { const a = (k * Math.PI) / 3; g.beginPath(); g.moveTo(x - r * Math.cos(a), y - r * Math.sin(a)); g.lineTo(x + r * Math.cos(a), y + r * Math.sin(a)); g.stroke(); }
    }
    const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
  })();
  const frostGeo = new THREE.PlaneGeometry(FROST.x1 - FROST.x0, FROST.y1 - FROST.y0);
  frostGeo.rotateY(Math.PI);
  const frostMat = new THREE.MeshBasicMaterial({ color: COLOUR.frost, map: frostTex, transparent: true, alphaTest: 0.2, depthWrite: false });
  const dampMat = new THREE.MeshBasicMaterial({ color: COLOUR.damp, map: frostTex, transparent: true, alphaTest: 0.2, depthWrite: false });
  const frostMesh = new THREE.Mesh(frostGeo, frostMat), dampMesh = new THREE.Mesh(frostGeo, dampMat);
  [frostMesh, dampMesh].forEach((m) => { m.position.set((FROST.x0 + FROST.x1) / 2, (FROST.y0 + FROST.y1) / 2, -0.006); m.renderOrder = 3; frost.add(m); });
  stage.registerPart("frost", frost, { anchor: [2.75, 3.25, -0.006], accent: "cobalt" });

  const mould = group("mould");
  {
    // a water stain where frost has melted, with spots of mould growing on it
    const stain = new THREE.Mesh(frostGeo, new THREE.MeshBasicMaterial({ color: 0x7d6a48, map: frostTex, transparent: true, opacity: 0.85, alphaTest: 0.2, depthWrite: false }));
    stain.position.set((FROST.x0 + FROST.x1) / 2 + 0.1, (FROST.y0 + FROST.y1) / 2 - 0.15, -0.006);
    stain.renderOrder = 3; stain.userData.keepDark = true;
    mould.add(stain);
    let seed = 9; const rnd = () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; };
    const spotGeo = new THREE.CircleGeometry(1, 14); spotGeo.rotateY(Math.PI);
    const N = 80, spots = new THREE.InstancedMesh(spotGeo, new THREE.MeshBasicMaterial({ color: COLOUR.mould }), N);
    const d = new THREE.Object3D();
    for (let i = 0; i < N; i++) {
      const r = 0.018 + rnd() * 0.045, a = rnd() * Math.PI * 2, q = Math.sqrt(rnd());
      d.position.set(2.68 + Math.cos(a) * q * 0.34, 2.82 + Math.sin(a) * q * 0.42, -0.009);
      d.scale.set(r, r * 1.6, 1); d.updateMatrix(); spots.setMatrixAt(i, d.matrix);
    }
    spots.userData.keepDark = true; spots.renderOrder = 4;
    mould.add(spots);
  }
  stage.registerPart("mould", mould, { anchor: [2.68, 2.82, -0.009], accent: "ember" });

  const membrane = group("membrane"), peelMembrane = group("peel_membrane");
  membrane.add(block(PEEL.membrane, XR, Y.extBot, Y.top, Z.sheath, Z.membrane, M.membrane, 0));
  peelMembrane.add(block(XL, PEEL.membrane, Y.extBot, Y.top, Z.sheath, Z.membrane, M.membrane, 0));
  stage.registerPart("membrane", membrane, { anchor: [2.7, Y.top + 0.004, (Z.sheath + Z.membrane) / 2], accent: "orange" });

  /* ---------------------------------------------------------------- exterior foam: its outside face is at the part's Z 0 */
  const foam = group("foam");
  const foamBody = new THREE.Group(); foam.add(foamBody);
  foamBody.add(block(PEEL.foam, XR, Y.extBot, Y.top, -1, 0, M.foam, 0));
  foamBody.add(cutFace("foam", "x", PEEL.foam, -1, 0, Y.extBot, Y.top));
  const peelFoamBody = new THREE.Group(); peelMembrane.add(peelFoamBody);
  peelFoamBody.add(block(XL, PEEL.foam, Y.extBot, Y.top, -1, 0, M.foam, 0));
  peelFoamBody.add(cutFace("foam", "x", XL, -1, 0, Y.extBot, Y.top));
  stage.registerPart("foam", foam, { anchor: [3.0, 3.05, 0.002], accent: "teal" });
  stage.registerPart("peel_membrane", peelMembrane, { anchor: [-0.25, 4.2, Z.membrane], accent: "orange" });

  /* ---------------------------------------------------------------- strapping, siding, flashing: placed outside the foam */
  // In these parts Z 0 is the outside face of the foam (or of the membrane, with no foam).
  const strapping = group("strapping"), peelStrap = group("peel_strap");
  const ST = 0.128;   // 64 mm wide strips
  STUDS.forEach((x) => (x < PEEL.strap ? peelStrap : strapping).add(block(x - ST, x + ST, Y.extBot, Y.top, 0, Z.gap, M.woodDark)));
  STUDS.forEach((x) => (x < PEEL.strap ? peelStrap : strapping).add(cutFace("wood", "y", Y.top, x - ST, x + ST, 0, Z.gap)));
  stage.registerPart("strapping", strapping, { anchor: [STUDS[2], Y.top + 0.004, Z.gap / 2], accent: "orange" });
  stage.registerPart("peel_strap", peelStrap, { anchor: [STUDS[1], 3.6, Z.gap], accent: "orange" });

  // lap siding: each board is a wedge, thick at the bottom edge, set over the board below
  const EXPO = 0.34, BOARD_H = 0.4, BUTT = 0.13, TIP = 0.045;
  const sidingShape = new THREE.Shape();
  sidingShape.moveTo(0, 0); sidingShape.lineTo(BUTT, 0); sidingShape.lineTo(TIP, BOARD_H); sidingShape.lineTo(0, BOARD_H); sidingShape.closePath();
  const sidingGeo = (len) => {
    const g = new THREE.ExtrudeGeometry(sidingShape, { depth: len, bevelEnabled: false });
    g.rotateY(-Math.PI / 2);                   // (a, b, e) -> (-e, b, a): the thick edge faces +Z
    g.translate(len, 0, 0);                    // run from X 0 to len
    return g;
  };
  const courses = [];
  for (let y = Y.sidingBot; y < Y.top - 0.05; y += EXPO) courses.push(y);
  const sidingRun = (x0, x1) => {
    const inst = new THREE.InstancedMesh(sidingGeo(x1 - x0), M.siding, courses.length);
    const d = new THREE.Object3D();
    courses.forEach((y, i) => {
      d.position.set(x0, y, Z.gap);
      d.scale.set(1, Math.min(1, (Y.top - y) / BOARD_H), 1);
      d.updateMatrix(); inst.setMatrixAt(i, d.matrix);
    });
    inst.castShadow = true; inst.receiveShadow = true;
    return inst;
  };
  const siding = group("siding"), peelSiding = group("peel_siding");
  siding.add(sidingRun(PEEL.siding, XR));
  peelSiding.add(sidingRun(XL, PEEL.siding));
  stage.registerPart("siding", siding, { anchor: [6.7, 3.25, Z.gap + 0.1], accent: "orange" });
  stage.registerPart("peel_siding", peelSiding, { anchor: [2.0, 3.25, Z.gap + 0.1], accent: "orange" });

  // the flashing under the gap: back over the foam to the membrane, out past the siding, with a drip edge
  const flashing = group("flashing");
  const flashBack = new THREE.Group(); flashing.add(flashBack);
  flashBack.add(block(XL, XR, Y.flash - 0.012, Y.flash, -1, 0, M.flashing, 0));
  flashing.add(block(XL, XR, Y.flash - 0.012, Y.flash, 0, Z.gap + BUTT + 0.08, M.flashing, 30));
  flashing.add(block(XL, XR, Y.flash - 0.09, Y.flash, Z.gap + BUTT + 0.068, Z.gap + BUTT + 0.08, M.flashing, 30));
  stage.registerPart("flashing", flashing, { anchor: [5.4, Y.flash, Z.gap + BUTT + 0.08], accent: "teal" });

  /* ---------------------------------------------------------------- rain: down the siding, and down the gap and out at the bottom */
  // The ribbons fade out over the last part of each curve, so the drip off the flashing is its own short ribbon:
  // it starts on the lowest siding courses (or low in the gap), crosses the flashing, runs down the drip edge and
  // falls clear of the wall onto the gravel, where a strip of wet gravel shows where it lands.
  const LIP = Z.gap + BUTT + 0.08;                 // outside face of the flashing's drip edge
  const dripTail = (x, zIn) => [
    [x, Y.flash + 0.03, zIn], [x, Y.flash + 0.025, LIP - 0.03], [x, Y.flash + 0.012, LIP + 0.012],
    [x, Y.flash - 0.09, LIP + 0.016], [x, Y.flash - 0.2, LIP + 0.03], [x, Y.grade + 0.15, LIP + 0.045], [x, Y.grade - 0.02, LIP + 0.05],
  ];
  const faceCurves = [], dripCurves = [];
  for (const x of [4.3, 5.5, 6.25]) {
    const pts = [[x, Y.top + 0.02, Z.gap + TIP + 0.02]];
    for (let i = courses.length - 1; i >= 0; i--) {
      const y = courses[i], top = Math.min(y + BOARD_H, Y.top);
      const tAt = (yy) => Z.gap + BUTT - ((BUTT - TIP) * (yy - y)) / BOARD_H + 0.022;
      const hi = Math.min(top, i < courses.length - 1 ? courses[i + 1] : top);
      pts.push([x, hi, tAt(hi)]);
      pts.push([x, y + 0.02, tAt(y + 0.02)]);
    }
    faceCurves.push([...pts, [x, Y.sidingBot - 0.02, Z.gap + BUTT + 0.03]]);
    // the drip: down the two lowest courses, off the bottom edge onto the flashing and off its edge
    dripCurves.push([...pts.slice(-4), [x, Y.sidingBot - 0.02, Z.gap + BUTT + 0.03], ...dripTail(x, Z.gap + BUTT + 0.035)]);
  }
  const rainFace = flowRibbon({ curves: faceCurves, radius: 0.026, color: FLOW.drain, speed: 0.7, particleCount: 36, opacity: 0.9, swirlAmp: 0.002 });
  const gapCurves = [2.65, 2.95].map((x) => [
    [x, Y.top - 0.02, 0.045], [x, 4.0, 0.04], [x, 2.0, 0.04], [x, 0.3, 0.04], [x, Y.extBot + 0.02, 0.05], [x, Y.flash + 0.03, 0.09],
  ]);
  const rainGap = flowRibbon({ curves: gapCurves, radius: 0.026, color: FLOW.drain, speed: 0.6, particleCount: 22, opacity: 0.95, swirlAmp: 0.002 });
  for (const x of [2.65, 2.95]) dripCurves.push([[x, 0.7, 0.04], [x, 0.3, 0.04], [x, Y.extBot + 0.02, 0.05], [x, Y.flash + 0.03, 0.09], ...dripTail(x, 0.2)]);
  const rainDrip = flowRibbon({ curves: dripCurves, radius: 0.026, color: FLOW.drain, speed: 0.6, particleCount: 24, opacity: 0.95, swirlAmp: 0.002 });
  const rain = group("rain"); rain.add(rainFace.group, rainGap.group, rainDrip.group);
  // wet gravel along the drip line
  const wetMat = natural(0x7890a4, { transparent: true, opacity: 0.7, depthWrite: false });
  rain.add(block(XL, XR, Y.grade, Y.grade + 0.006, LIP - 0.04, LIP + 0.16, wetMat, 0));
  stage.registerPart("rain", rain, { anchor: [2.7, 1.4, 0.04], accent: "cobalt" });
  // a label point on a rain ribbon running down the face of the siding (moves out with the siding)
  const rainLabel = group("rain_label");
  stage.registerPart("rain_label", rainLabel, { anchor: [5.5, courses[6] + 0.17, Z.gap + BUTT - ((BUTT - TIP) * 0.17) / BOARD_H + 0.03], accent: "cobalt" });

  /* ---------------------------------------------------------------- warm moist house air leaking in at the outlet */
  // drawn for the 2x4 wall and stretched through the wall's depth for the 2x6 (the group's Z scale)
  const leakFrame = new THREE.Group();
  const pz = -D0;   // coordinates for the 2x4 wall: the room face of the studs is at Z -0.89
  const leak = flowRibbon({
    curves: [
      [[2.9, 1.95, pz - 0.95], [2.45, 1.75, pz - 0.55], [2.05, 1.62, pz - 0.25], [1.93, HOLE.y1 - 0.02, pz + 0.01], [1.9, 1.62, pz + 0.18], [1.95, 2.1, -0.6], [2.25, 2.6, -0.35], [2.5, 2.95, -0.14], [2.6, 3.1, -0.03]],
      [[3.2, 1.45, pz - 0.95], [2.7, 1.38, pz - 0.55], [2.25, 1.33, pz - 0.25], [HOLE.x1 - 0.02, 1.32, pz + 0.01], [2.12, 1.4, pz + 0.2], [2.35, 2.0, -0.55], [2.55, 2.55, -0.3], [2.7, 2.85, -0.12], [2.8, 2.95, -0.03]],
    ],
    radius: 0.075, color: FLOW.staleAir, speed: 0.45, particleCount: 30, opacity: 1, swirlAmp: 0.004,
  });
  leak.group.traverse((o) => {
    if (!o.isMesh) return;
    o.renderOrder = 12;
    for (const m of Array.isArray(o.material) ? o.material : [o.material]) m.depthTest = false;
  });
  leakFrame.add(leak.group);
  const leakPart = group("leak"); leakPart.add(leakFrame);
  stage.registerPart("leak", leakPart, { anchor: [2.6, 1.82, pz - 0.85], accent: "ember" });

  /* ---------------------------------------------------------------- animation from the model */
  const num = (v, f) => (Number.isFinite(Number(v)) ? Number(v) : f);
  const roomParts = [poly, peelPoly, drywall, peelDrywall, patch, outlet, thermal, thermalFault, thermalBay];
  return sceneHandle(stage, (d, sim) => {
    const depth = num(sim.studDepthMm, 89) / 100;                  // 0.89 or 1.40 units
    const foamU = Math.max(0, Math.min(1, num(sim.foamMm, 0) / 100));
    const out = Z.membrane + foamU;

    frame.scale.z = depth; battFrame.scale.z = depth; peelBattFrame.scale.z = depth;
    ceiling.scale.z = -depth - 0.15 - Z.room2;
    roomParts.forEach((g) => { g.position.z = -depth; });
    leakFrame.scale.z = depth / D0;

    foam.position.z = out; peelFoamBody.position.z = out;
    foamBody.scale.z = Math.max(0.001, foamU); peelFoamBody.scale.z = Math.max(0.001, foamU);
    foamBody.visible = foamU > 0.001; peelFoamBody.visible = foamU > 0.001;
    [strapping, peelStrap, siding, peelSiding, flashing, rain, rainLabel].forEach((g) => { g.position.z = out; });
    flashBack.scale.z = out;

    thermA.update({ bay: num(sim.bayHeat, 0.78), stud: num(sim.studHeat, 0.54), empty: num(sim.emptyHeat, 0.09) });
    thermB.update({ bay: num(sim.bayHeat, 0.78), stud: num(sim.studHeat, 0.54), empty: num(sim.emptyHeat, 0.09) });

    const state = sim.sheathingState || "frost";
    frostMesh.visible = state === "frost";
    dampMesh.visible = state === "damp";

    rainFace.update(d, { speedScale: 1, opacityScale: 1 });
    rainGap.update(d, { speedScale: 1, opacityScale: 1 });
    rainDrip.update(d, { speedScale: 1, opacityScale: 1 });
    const flow = num(sim.flowNorm, 0.6);
    leak.update(d, { speedScale: 0.5 + 0.8 * flow, opacityScale: 1 });
  });
}

globalThis.STUDIO_SCENE = { mount };
