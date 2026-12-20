import * as THREE from "three";
import { addArchitecturalEdges, baseMount, createStudioStage, cutawayCylinder, finArray, flowRibbon } from "lesson-engine";
import { FLOW, glow, plate, rod, sceneHandle, solid } from "../_shared/scene-kit.mjs";

/**
 * A septic system, drawn as one long section like an architect's cut drawing: the basement of the house on the
 * left, the yard in the middle and the drain field on the right. Everything in front of the cut plane is removed,
 * so the soil, the foundation, the floor slab, the tank, the pump chamber and the field trenches all show as cut
 * faces. Pipes that lie in the cut plane are cut down the middle, so the water inside them shows.
 *
 * VERIFIED_ARCHITECTURE (one common layout for a house with a basement on clay soil; installers differ, see the
 * Evidence limits):
 *   - House: a one-storey house over a basement, with a pitched roof. The stack runs up through the roof as a vent
 *     and brings waste down from the main floor. It turns into the building drain under the basement floor. The basement floor drain (grate, body and trap) and
 *     a cleanout (a capped riser up to the floor) join it just inside. The drain leaves through the foundation
 *     wall in a sealed sleeve. The sleeve sits in the wall well above the footing, so the wall stands on its footing
 *     and the pipe passes through the wall, not under it. The drain slopes gently down across the yard to the tank.
 *   - Septic tank: a buried concrete tank with two compartments, about 4500 L of liquid. The drain enters through
 *     an inlet tee (baffle) that turns the water down below the scum. A partition wall has an opening at mid depth.
 *     The outlet tee in the second compartment draws from mid depth and holds an effluent filter, whose handle
 *     reaches up into the riser. Two risers bring green lids up to the lawn. Inside: floating scum on top, clear
 *     liquid in the middle, sludge on the bottom, thicker in the first compartment.
 *   - The soil over the tank and its top (lid slab, risers and riser lids) are separate parts, so the layers step
 *     can lift them away.
 *   - Pump chamber (pressure-dosed field, common on clay): the tank outlet pipe enters near the top and turns down.
 *     A small pump stands on a block. A float tree holds the pump float (on and off) and a higher alarm float.
 *     Their cords and the pump cable run up to a splice box in the riser; a conduit runs from it under the lawn to
 *     a control panel with an alarm light on a short post. The pump's discharge rises in the riser, leaves through the
 *     riser wall and runs up to a header just under the topsoil. There is no check valve on the discharge (only a
 *     union, so the pump can be lifted out): after each dose the water in the pressure pipe drains back through the
 *     pump into the chamber, so the pipe is empty between doses and cannot freeze in winter. The pump-off level
 *     keeps the pump under water.
 *   - Field: four trenches of gravel, cut across. The header crosses over them; at each trench a short drop pipe
 *     goes down into a perforated lateral pipe that runs away from the viewer along the trench (shown as a cut
 *     ring). A thin fabric lies on the gravel, soil covers it. A dark biomat lines the bottom and lower sides of each
 *     trench. Below lies unsaturated soil, then the water table, well below the trenches and the tank.
 *   - Flows: house waste water in the house model's drain and waste colour (FLOW.waste). Effluent, the liquid
 *     leaving the tank, in a murkier olive khaki so it is not taken for clean water. In the soil it turns to the light
 *     blue used for ground water (FLOW.drain) as it is cleaned. The pump runs in doses, sped up in the drawing.
 *   - The "what goes wrong" step adds a drawn failing field (ponded trenches, a thick biomat, soggy ground and bright
 *     green stripes) and a backup at the basement floor drain. It does not follow the model.
 *   - Parts are split so close views can leave out what stands above the lawn far from the subject: the main floor
 *     framing (main_floor), the storey and roof above it with the vent (house_top, shown in the overview only), the
 *     stack above the lawn (stack) and the control panel. The ground round the tank, from
 *     X -4.3 to X -0.25, is its own part (soil_tank) with the sewer pipe, the inflow ribbon and the tank, so the last
 *     step can show that block of ground alone. Pipes are joined by couplings at the block's edges; the couplings
 *     belong to the pipes outside the block, so in the last step the pipes inside it end flush with its cut faces.
 *   - Canonical numbers used by the model: 4500 L tank, 70 L of sludge and scum per person a year, 250 or 150 L of
 *     water per person a day.
 *
 * Coordinates: 1 unit is about 1 m, but distances across the yard and depths are squeezed to fit. Y is up, the
 * lawn (grade) is at Y 0, the basement floor at Y -1.6, the tank floor at Y -3.38, the water table at Y -3.6 and the
 * bottom of the section at Y -3.9. X runs from the basement (-X) to the far end of the
 * field (+X). The cut plane is Z 0, the section runs back to Z -1.6 (the tank and pump chamber are 1.6 wide, so
 * their back half shows), and the camera looks from +Z.
 */

const DEPTH = 1.6;
const X_L = -7.6, X_R = 6.0;
const GRADE = 0, TOPSOIL = -0.3, WT = -3.6, BOT = -3.9;
const CB0 = -4.3, CB1 = -0.25;                                  // the block of ground round the tank runs from CB0 to CB1
const FLOOR = -1.6, SLAB_BOT = -1.72, GRAVEL_BOT = -1.85;
const WALL = { x0: -5.3, x1: -5.0, y0: -2.45, top: 0.35 };
const FOOT = { x0: -5.5, x1: -4.8, y0: -2.75, y1: -2.45 };         // the footing, well below the drain's sleeve
const FRAME = { sill: 0.4, joist: 0.62, sub: 0.66 };
const ROOF = { eave: 1.36, ridge: 1.78, xr: -4.78, t: 0.08, z: -1.0 };   // the storey is squeezed and drawn shallow; the ridge runs back from the cut
ROOF.ridgeX = (X_L + ROOF.xr) / 2;
const roofY = (x) => ROOF.eave + (ROOF.ridge - ROOF.eave) * (1 - Math.abs(x - ROOF.ridgeX) / (ROOF.xr - ROOF.ridgeX));
const STACK_X = -7.15;
const DRAIN_R = 0.055;
const drainY = (x) => -2.0 - 0.04 * (x - STACK_X);              // centre line of the sloping building drain
const FD = { x: -6.45, r: 0.085 };                               // floor drain
const CO_X = -5.62;                                              // cleanout
const TANK = { x0: -3.6, x1: -0.5, xi0: -3.5, xi1: -0.6, y0: -3.48, floor: -3.38, ceil: -1.98, top: -1.88, zb: -0.8, zi: -0.7 };
const LIQ = -2.28;                                               // liquid level, the bottom of the outlet pipe
const PART = { x0: -1.63, x1: -1.55, open0: LIQ - 0.72, open1: LIQ - 0.47, openZ: -0.4 };
const IN_TEE = { x: -3.3, r: 0.06, top: -2.03, bot: LIQ - 0.38 };
const OUT_TEE = { x: -0.8, r: 0.1, top: -2.03, bot: LIQ - 0.45 };
const OUT_Y = LIQ + DRAIN_R;                                     // centre of the tank outlet pipe
const RISERS = [-3.08, -0.8];
const RISER_R = 0.3;
const CH = { x0: 0.0, x1: 1.3, xi0: 0.1, xi1: 1.2, riser: 0.65 };
const CH_LOW = -2.9, CH_HIGH = -2.68, CH_ALARM = -2.52;           // pump off (above the pump, so it stays under water), pump on, alarm
const PUMP = { x: 0.42, y0: -3.26, y1: -2.98, r: 0.1 };
const P_R = 0.04;                                               // pressure pipe radius
const P_UP_X = 1.15, P_EXIT_Y = -1.45, HEADER_Y = -0.32;
const TRENCH_X = [2.3, 3.3, 4.3, 5.3];
const TR = { w: 0.3, top: -0.42, bot: -0.95, lat: -0.6, latR: 0.045 };
const POST_X = 1.62, COND_Y = -0.14, COND_R = 0.022;
const FLOAT_TREE = { x: 0.95, z: -0.42 };

const WASTE = FLOW.waste;          // house waste water, as in the house model's legend
const EFFLUENT = 0x9c8b3e;         // liquid leaving the tank: a murky khaki, never mistaken for clean water
const CLEANED = FLOW.drain;        // water that has passed through the soil, joining the ground water
const TANK_WASTE = 0x6f9a4e;       // the same waste green, deeper, so it reads over the pale liquid in the tank
const COLOUR = {
  grass: 0x8fb06e, wood: 0xd8bc90, woodDark: 0xc4a678, tank: 0xd3d8dc, tankCut: 0xbfc6cb, riser: 0x8d958e, lid: 0x4f9460,
  pipe: 0xeeeae0, scum: 0xd8c27e, sludge: 0x6e5236, clear: 0xc9c08a, gravel: 0xbdb7aa, biomat: 0x4a3a2a,
  fabric: 0xe9e4d6, pump: 0x5f7f9a, float: 0xf0a040, alarmFloat: 0xe05a4a, panel: 0xe2e4e6, cable: 0x4b4f56,
};

const CAMERA_PRESETS = {
  hero: { position: [0.4, 2.22, 12], target: [-0.8, -1.0, -0.7], zoom: 0.53 },
  house: { position: [-2.9, -0.1, 12], target: [-4.4, -2.36, -0.7], zoom: 0.9 },
  tank: { position: [-0.8, 0.0, 12], target: [-2.0, -2.0, -0.6], zoom: 0.79 },
  layers: { position: [-1.0, 2.1, 11], target: [-2.0, -2.07, -0.6], zoom: 0.71 },
  pump: { position: [2.0, 0.2, 12], target: [0.8, -1.88, -0.6], zoom: 0.7 },
  field: { position: [4.4, 0.05, 12], target: [3.2, -1.93, -0.7], zoom: 0.78 },
  problems: { position: [0.4, 0.0, 12], target: [-0.8, -1.95, -0.7], zoom: 0.66 },
  tryit: { position: [-1.2, 0.1, 12], target: [-2.25, -2.3, -0.6], zoom: 0.95 },
};

/* ------------------------------------------------------------------ geometry helpers */

const box = (x0, x1, y0, y1, z0, z1, tone = "clayLight") => plate(x1 - x0, y1 - y0, z1 - z0, [(x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2], tone);
const rect = (x0, x1, y0, y1) => [[x0, y0], [x1, y0], [x1, y1], [x0, y1]];

// a material in a fixed natural colour that keeps that colour when another part is in focus
function natural(hex, o = {}) {
  const m = new THREE.MeshStandardMaterial({ color: hex, roughness: 0.9, metalness: 0, ...o });
  m.userData.lockColor = true;
  return m;
}
// a solid box in a natural colour
function natBox(x0, x1, y0, y1, z0, z1, hex, edge = true) {
  const m = new THREE.Mesh(new THREE.BoxGeometry(x1 - x0, y1 - y0, z1 - z0), natural(hex));
  m.position.set((x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2);
  m.castShadow = true; m.receiveShadow = true;
  if (edge) addArchitecturalEdges(m, 30);
  return m;
}
// a box in an equipment colour that takes the focus accent
function kitBox(x0, x1, y0, y1, z0, z1, hex) {
  const m = new THREE.Mesh(new THREE.BoxGeometry(x1 - x0, y1 - y0, z1 - z0), new THREE.MeshStandardMaterial({ color: hex, roughness: 0.75, metalness: 0.02 }));
  m.position.set((x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2);
  m.castShadow = true; m.receiveShadow = true;
  addArchitecturalEdges(m, 30);
  return m;
}
const keepDark = (obj) => { obj.traverse((o) => { if (o.isMesh) { o.userData.keepDark = true; (Array.isArray(o.material) ? o.material : [o.material]).forEach((m) => { m.userData.keepDark = true; }); } }); return obj; };
const recolour = (group, hex) => { group.traverse((o) => { if (o.isMesh && o.material && o.material.color) o.material.color.setHex(hex); }); return group; };

// A solid running back from z0 to z1 whose front face is the polygon `pts` ([x, y] corners). The front and back
// faces use capMat (texture coordinates are world X and Y, so neighbouring faces line up); the sides use sideMat.
function prism(pts, z0, z1, capMat, sideMat) {
  const g = new THREE.ExtrudeGeometry(new THREE.Shape(pts.map(([x, y]) => new THREE.Vector2(x, y))), { depth: z1 - z0, bevelEnabled: false });
  g.translate(0, 0, z0);
  const m = new THREE.Mesh(g, [capMat, sideMat]);
  m.castShadow = true; m.receiveShadow = true;
  return m;
}
// A flat layer from y0 to y1, running back from the cut plane to zBack, with half-round notches at the cut plane
// where something passes up through it (pipes through the floor, risers through a tank top).
function slabGeo(x0, x1, y0, y1, zBack, notches = []) {
  const s = new THREE.Shape();
  s.moveTo(x0, 0);
  [...notches].sort((a, b) => a.x - b.x).forEach(({ x, r }) => { s.lineTo(x - r, 0); s.absarc(x, 0, r, Math.PI, 0, true); });
  s.lineTo(x1, 0); s.lineTo(x1, zBack); s.lineTo(x0, zBack); s.closePath();
  const g = new THREE.ExtrudeGeometry(s, { depth: y1 - y0, bevelEnabled: false, curveSegments: 32 });
  g.rotateX(-Math.PI / 2);   // shape (x, s) extruded by e  ->  world (x, e, -s), so s 0..zBack runs back from the cut
  g.translate(0, y0, 0);
  return g;
}

// straight runs joined by rounded elbows
function elbowPath(pts, rad = 0.12) {
  const P = pts.map((p) => new THREE.Vector3(p[0], p[1], p[2] ?? 0));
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
const samples = (pts, rad, n, dz = 0) => elbowPath(pts, rad).getSpacedPoints(n).map((v) => [v.x, v.y, v.z + dz]);

// The back half of a pipe whose centre line runs in the cut plane (Z 0), with its cut faces, inner wall and ends.
function halfPipeGeo(curve, rO, rI, n = 48, m = 14) {
  const pos = [], idx = [];
  const ring = (c, t, r, j) => {
    const nrm = new THREE.Vector3(-t.y, t.x, 0).normalize();
    const phi = Math.PI + (j / m) * Math.PI;                 // sin(phi) <= 0, so the ring stays at Z <= 0
    return c.clone().addScaledVector(nrm, r * Math.cos(phi)).add(new THREE.Vector3(0, 0, r * Math.sin(phi)));
  };
  const C = [], T = [];
  for (let i = 0; i <= n; i++) { C.push(curve.getPointAt(i / n)); T.push(curve.getTangentAt(i / n)); }
  const grid = (fn, rows, cols) => {
    const start = pos.length / 3;
    for (let i = 0; i <= rows; i++) for (let j = 0; j <= cols; j++) { const p = fn(i, j); pos.push(p.x, p.y, p.z); }
    for (let i = 0; i < rows; i++) for (let j = 0; j < cols; j++) {
      const a = start + i * (cols + 1) + j, b = a + cols + 1;
      idx.push(a, b, a + 1, a + 1, b, b + 1);
    }
  };
  grid((i, j) => ring(C[i], T[i], rO, j), n, m);                                   // outer wall
  grid((i, j) => ring(C[i], T[i], rI, j), n, m);                                   // inner wall
  [0, m].forEach((j) => grid((i, k) => ring(C[i], T[i], k ? rO : rI, j), n, 1));    // the two cut faces
  [0, n].forEach((i) => grid((k, j) => ring(C[i], T[i], k ? rO : rI, j), 1, m));    // the two ends
  const g = new THREE.BufferGeometry();
  g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3));
  g.setIndex(idx);
  g.computeVertexNormals();
  return g;
}
const PIPE_MAT = () => natural(COLOUR.pipe, { roughness: 0.45, side: THREE.DoubleSide });
function halfPipe(pts, rO, rI, rad = 0.12, n = 0, mat = null) {
  const curve = elbowPath(pts, rad);
  const m = new THREE.Mesh(halfPipeGeo(curve, rO, rI, n || Math.max(12, Math.round(curve.getLength() * 30))), mat || PIPE_MAT());
  m.castShadow = true; m.receiveShadow = true;
  addArchitecturalEdges(m, 40);
  return m;
}
// a short ring cut in half at the plane, standing on the Y axis (risers, collars, the pump housing)
function halfRingY(x, y0, y1, rO, rI, hex, z = 0) {
  const c = cutawayCylinder({ axis: "y", x0: y0, length: y1 - y0, rOuter: rO, rInner: rI, openDeg: 180, startDeg: 150, tone: "clayLight", segments: 40 });
  c.position.set(x, 0, z);
  if (hex !== undefined) recolour(c, hex);
  return c;
}
// a collar or seal ring around a pipe that runs along X in the plane: a short half ring
const collarX = (x, y, r, len = 0.05, hex = 0x9b9991) => {
  const c = cutawayCylinder({ axis: "x", x0: x - len / 2, length: len, rOuter: r, rInner: r - 0.012, openDeg: 180, startDeg: 60, tone: "clayDark", segments: 32 });
  c.position.set(0, y, 0);
  return recolour(c, hex);
};

/* ------------------------------------------------------------------ section shading */

// The cut faces of the soil and the concrete are drawn on canvases in world coordinates, hatched the way an
// architect shades a cut drawing. The soil canvas also has holes cut where pipes, tanks and trenches pass, so they
// show through the cut face.
const EC = { x0: X_L, x1: X_R, y0: BOT, y1: 0.8, ppu: 140 };
const HATCH = {
  topsoil: { base: "#8e7a63", ink: "#65533f" },
  soil: { base: "#b49f84", ink: "#857057" },
  wet: { base: "#9aa6ab", ink: "#64767e" },
  gravel: { base: "#cdc8bc", ink: "#8b867b" },
  concrete: { base: "#e2ded5", ink: "#a29d92" },
};
function paintPattern(g, kind, W, H, seed0 = 7) {
  const S = HATCH[kind];
  let seed = seed0;
  const rnd = () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; };
  g.fillStyle = S.base; g.fillRect(0, 0, W, H);
  g.strokeStyle = S.ink; g.fillStyle = S.ink; g.lineWidth = 1.5;
  const step = EC.ppu * 0.13;
  if (kind === "soil" || kind === "wet") {
    g.beginPath();
    for (let x = -H; x < W; x += step) { g.moveTo(x, H); g.lineTo(x + H, 0); }
    g.stroke();
    if (kind === "wet") {
      g.lineWidth = 2;
      for (let i = 0; i < (W * H) / 2600; i++) { const x = rnd() * W, y = rnd() * H; g.beginPath(); g.moveTo(x, y); g.lineTo(x + 12, y); g.stroke(); }
    } else for (let i = 0; i < (W * H) / 1400; i++) { g.beginPath(); g.arc(rnd() * W, rnd() * H, 1.2, 0, Math.PI * 2); g.fill(); }
  } else if (kind === "topsoil") {
    for (let i = 0; i < (W * H) / 260; i++) { g.beginPath(); g.arc(rnd() * W, rnd() * H, 0.9 + rnd() * 1.4, 0, Math.PI * 2); g.fill(); }
    g.lineWidth = 1.2;
    for (let i = 0; i < (W * H) / 1500; i++) { const x = rnd() * W, y = rnd() * H; g.beginPath(); g.moveTo(x, y); g.lineTo(x + 4 - rnd() * 8, y + 7); g.stroke(); }
  } else if (kind === "gravel") {
    for (let i = 0; i < (W * H) / 500; i++) { g.beginPath(); g.ellipse(rnd() * W, rnd() * H, 3 + rnd() * 4, 2.4 + rnd() * 3, rnd() * 3, 0, Math.PI * 2); g.stroke(); }
  } else if (kind === "concrete") {
    for (let i = 0; i < (W * H) / 900; i++) { g.beginPath(); g.arc(rnd() * W, rnd() * H, 0.8 + rnd() * 1.1, 0, Math.PI * 2); g.fill(); }
    for (let i = 0; i < (W * H) / 7000; i++) {
      const x = rnd() * W, y = rnd() * H, r = 3 + rnd() * 3, a = rnd() * 6;
      g.beginPath(); for (let k = 0; k < 3; k++) g.lineTo(x + r * Math.cos(a + k * 2.1), y + r * Math.sin(a + k * 2.1)); g.closePath(); g.stroke();
    }
  }
}
const patternCache = {};
function patternCanvas(kind) {
  if (patternCache[kind]) return patternCache[kind];
  const c = document.createElement("canvas"); c.width = c.height = 256;
  paintPattern(c.getContext("2d"), kind, 256, 256, kind.length * 13 + 5);
  return (patternCache[kind] = c);
}
const PX = (x) => (x - EC.x0) * EC.ppu, PY = (y) => (EC.y1 - y) * EC.ppu;
function fillRegion(g, kind, pts) {
  g.save();
  g.beginPath(); pts.forEach(([x, y], i) => (i ? g.lineTo(PX(x), PY(y)) : g.moveTo(PX(x), PY(y)))); g.closePath();
  g.clip();
  g.fillStyle = g.createPattern(patternCanvas(kind), "repeat");
  g.fillRect(0, 0, g.canvas.width, g.canvas.height);
  g.restore();
}
// the soil section: topsoil, clay subsoil and the wet soil below the water table; gravel under the floor slab
function paintEarth(g) {
  fillRegion(g, "gravel", rect(X_L, WALL.x1, GRAVEL_BOT, SLAB_BOT));
  fillRegion(g, "soil", rect(X_L, WALL.x1, WT, GRAVEL_BOT));
  fillRegion(g, "topsoil", rect(WALL.x1, X_R, TOPSOIL, GRADE));
  fillRegion(g, "soil", rect(WALL.x1, X_R, WT, TOPSOIL));
  fillRegion(g, "wet", rect(X_L, X_R, BOT, WT));
}
// holes in the soil face, so what lies in the cut plane shows: [kind, ...] with kind "rect" or "path"
function carveEarth(g, holes) {
  g.save();
  g.globalCompositeOperation = "destination-out";
  g.fillStyle = "#000"; g.strokeStyle = "#000"; g.lineJoin = "round"; g.lineCap = "butt";
  for (const h of holes) {
    if (h.rect) { const [x0, x1, y0, y1] = h.rect; g.fillRect(PX(x0), PY(y1), (x1 - x0) * EC.ppu, (y1 - y0) * EC.ppu); }
    if (h.path) {
      g.lineWidth = 2 * h.r * EC.ppu;
      g.beginPath(); h.path.forEach(([x, y], i) => (i ? g.lineTo(PX(x), PY(y)) : g.moveTo(PX(x), PY(y)))); g.stroke();
    }
  }
  g.restore();
}
function canvasTexture(c) {
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 4;
  return t;
}
// a texture that maps world X and Y onto the canvas
function worldTexture(c) {
  const t = canvasTexture(c);
  const W = EC.x1 - EC.x0, H = EC.y1 - EC.y0;
  t.repeat.set(1 / W, 1 / H);
  t.offset.set(-EC.x0 / W, -EC.y0 / H);
  return t;
}
function sectionMat(tex, alpha) {
  const m = new THREE.MeshStandardMaterial({ color: 0xffffff, map: tex, roughness: 0.95, metalness: 0, side: THREE.DoubleSide, alphaTest: alpha ? 0.5 : 0 });
  m.userData.lockColor = true;
  return m;
}
// a repeating hatch for a small cut face (concrete, gravel), in world units
function tiledMat(kind, size = 1.8) {
  const t = canvasTexture(patternCanvas(kind));
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.repeat.set(1 / size, 1 / size);
  return sectionMat(t, false);
}

/* ------------------------------------------------------------------ the scene */

export function mount(canvas, ctx = {}) {
  const stage = createStudioStage(canvas, {
    theme: ctx.theme === "dark" ? "dark" : "light",
    frustumSize: 5.7,
    cameraPresets: CAMERA_PRESETS,
    initialCamera: "hero",
    pixelRatioCap: 2,
  });
  const ground0 = baseMount({ y: BOT - 0.02, radius: 8.6 });
  ground0.position.x = -0.4;
  ground0.scale.z = 0.45;
  stage.root.add(ground0);
  const hasDoc = typeof document !== "undefined";

  const ZF = -0.012;   // flows run inside the half pipes, just behind the cut
  const onTopFlow = (f) => { f.group.traverse((o) => { if (!o.isMesh) return; o.renderOrder = 12; for (const m of Array.isArray(o.material) ? o.material : [o.material]) m.depthTest = false; }); return f; };

  /* ---------------------------------------------------------------- routes of everything that lies in the cut plane */
  const DRAIN_PTS = [[STACK_X, FRAME.sub], [STACK_X, drainY(STACK_X)], [TANK.xi0, drainY(TANK.xi0)]];   // the whole run, for the soil holes
  const TRAP_PTS = [[FD.x, FLOOR - 0.06], [FD.x, -1.88], [FD.x + 0.14, -1.88], [FD.x + 0.14, -1.8], [FD.x + 0.27, -1.8], [FD.x + 0.36, drainY(FD.x + 0.36) + DRAIN_R - 0.005]];
  const CO_PTS = [[CO_X, drainY(CO_X)], [CO_X, FLOOR + 0.02]];
  const OUT_PTS = [[OUT_TEE.x + OUT_TEE.r, OUT_Y], [0.22, OUT_Y - 0.035], [0.22, -2.45]];
  const PRESS_PTS = [[PUMP.x, PUMP.y1], [PUMP.x, P_EXIT_Y], [P_UP_X, P_EXIT_Y], [P_UP_X, HEADER_Y], [TRENCH_X[3], HEADER_Y], [TRENCH_X[3], TR.lat + TR.latR]];
  const DROPS = TRENCH_X.slice(0, 3).map((x) => [[x, HEADER_Y], [x, TR.lat + TR.latR]]);
  const COND_PTS = [[0.88, COND_Y], [POST_X, COND_Y], [POST_X, 0.3]];

  /* ---------------------------------------------------------------- soil, cut */
  const soil = new THREE.Group(); soil.name = "part_soil";
  const soilTank = new THREE.Group(); soilTank.name = "part_soil_tank";   // the block of ground round the tank, shown alone in the last step
  const coverSoil = new THREE.Group(); coverSoil.name = "part_cover_soil";
  {
    const holes = [
      { rect: [WALL.x0, WALL.x1, FOOT.y1, GRADE + 0.1] }, { rect: [FOOT.x0, FOOT.x1, FOOT.y0, FOOT.y1] },
      { rect: [TANK.x0, TANK.x1, TANK.y0, TANK.top] }, { rect: [CH.x0, CH.x1, TANK.y0, TANK.top] },
      ...RISERS.map((x) => ({ rect: [x - RISER_R - 0.006, x + RISER_R + 0.006, TANK.top - 0.01, GRADE + 0.1] })),
      { rect: [CH.riser - RISER_R - 0.006, CH.riser + RISER_R + 0.006, TANK.top - 0.01, GRADE + 0.1] },
      { path: DRAIN_PTS.slice(1), r: DRAIN_R + 0.006 }, { path: DRAIN_PTS.slice(0, 2), r: DRAIN_R + 0.006 },
      { path: [[STACK_X, -1.5], [STACK_X, drainY(STACK_X) - 0.02], [STACK_X + 0.25, drainY(STACK_X + 0.25)]], r: DRAIN_R + 0.006 },
      { path: TRAP_PTS, r: 0.046 }, { rect: [FD.x - FD.r - 0.01, FD.x + FD.r + 0.01, -1.8, SLAB_BOT + 0.01] },
      { path: CO_PTS, r: 0.06 },
      { path: OUT_PTS.slice(0, 2), r: DRAIN_R + 0.006 },
      { path: PRESS_PTS.slice(2), r: P_R + 0.006 }, { path: [[CH.riser + 0.2, P_EXIT_Y], [P_UP_X + 0.05, P_EXIT_Y]], r: P_R + 0.006 },
      ...DROPS.map((d) => ({ path: d, r: P_R + 0.006 })),
      ...TRENCH_X.map((x) => ({ rect: [x - TR.w - 0.025, x + TR.w + 0.025, TR.bot - 0.055, TR.top] })),
      { path: COND_PTS, r: COND_R + 0.006 },
    ];
    let capCut = new THREE.MeshStandardMaterial({ color: 0xb49f84 }), capSolid = capCut, sideTex = null;
    if (hasDoc) {
      const c = document.createElement("canvas");
      c.width = Math.round((EC.x1 - EC.x0) * EC.ppu); c.height = Math.round((EC.y1 - EC.y0) * EC.ppu);
      paintEarth(c.getContext("2d"));
      const solidC = document.createElement("canvas"); solidC.width = c.width; solidC.height = c.height;
      solidC.getContext("2d").drawImage(c, 0, 0);
      carveEarth(c.getContext("2d"), holes);
      capCut = sectionMat(worldTexture(c), true);
      capSolid = sectionMat(worldTexture(solidC), false);
      sideTex = canvasTexture(solidC);
    }
    capCut.userData.lockColor = true; capSolid.userData.lockColor = true;
    const side = natural(0xa8937a, { side: THREE.DoubleSide });
    const add = (grp, pts, z0, z1, cap) => grp.add(prism(pts, z0, z1, cap, side));
    const blockSide = natural(0x9e8a72, { side: THREE.DoubleSide });
    const addB = (pts, z0, z1, cap) => soilTank.add(prism(pts, z0, z1, cap, blockSide));
    add(soil, rect(X_L, WALL.x1, BOT, SLAB_BOT), -DEPTH - 0.15, 0, capCut);            // under the basement
    add(soil, rect(WALL.x1, CB0, BOT, GRADE), -DEPTH, 0, capCut);                      // beside the house
    addB(rect(CB0, TANK.x0, BOT, GRADE), -DEPTH, 0, capCut);                           // the block round the tank
    addB(rect(TANK.x0, TANK.x1, BOT, TANK.y0), -DEPTH, 0, capCut);                     // under the tank
    addB(rect(TANK.x0, TANK.x1, TANK.y0, GRADE), -DEPTH, TANK.zb, capSolid);           // behind the tank
    add(coverSoil, rect(TANK.x0, TANK.x1, TANK.top, GRADE), TANK.zb, 0, capCut);       // over the tank (the layers step lifts it)
    addB(rect(TANK.x1, CB1, BOT, GRADE), -DEPTH, 0, capCut);
    add(soil, rect(CB1, CH.x0, BOT, GRADE), -DEPTH, 0, capCut);                        // between the tank and the chamber
    add(soil, rect(CH.x0, CH.x1, BOT, TANK.y0), -DEPTH, 0, capCut);                    // under the chamber
    add(soil, rect(CH.x0, CH.x1, TANK.y0, GRADE), -DEPTH, TANK.zb, capSolid);
    add(soil, rect(CH.x0, CH.x1, TANK.top, GRADE), TANK.zb, 0, capCut);                // over the chamber
    add(soil, rect(CH.x1, X_R, BOT, GRADE), -DEPTH, 0, capCut);                        // the field
    // lawn
    const grassMat = natural(COLOUR.grass, { roughness: 0.95 });
    const lawn = (x0, x1, z0, z1, grp) => { const m = new THREE.Mesh(new THREE.BoxGeometry(x1 - x0, 0.04, z1 - z0), grassMat); m.position.set((x0 + x1) / 2, 0.02, (z0 + z1) / 2); m.receiveShadow = true; grp.add(m); };
    lawn(WALL.x1, CB0, -DEPTH, 0, soil);
    lawn(CB0, TANK.x0, -DEPTH, 0, soilTank);
    lawn(TANK.x0, TANK.x1, -DEPTH, TANK.zb, soilTank);
    lawn(TANK.x0, TANK.x1, TANK.zb, 0, coverSoil);
    lawn(TANK.x1, CB1, -DEPTH, 0, soilTank);
    lawn(CB1, X_R, -DEPTH, 0, soil);
    // the far end of the section is cut too
    if (sideTex) {
      const W = EC.x1 - EC.x0, H = EC.y1 - EC.y0;
      sideTex.repeat.set(DEPTH / W, (GRADE - BOT) / H);
      sideTex.offset.set((X_R - 0.2 - DEPTH - EC.x0) / W, (BOT - EC.y0) / H);
      const end = new THREE.Mesh(new THREE.PlaneGeometry(DEPTH, GRADE - BOT), sectionMat(sideTex, false));
      end.rotation.y = Math.PI / 2;
      end.position.set(X_R + 0.003, (GRADE + BOT) / 2, -DEPTH / 2);
      soil.add(end);
    }
  }
  stage.registerPart("soil", soil, { anchor: [5.4, -1.9, 0.01], accent: "gold" });
  stage.registerPart("soil_tank", soilTank, { anchor: [-3.95, -1.0, 0.01], accent: "gold" });
  stage.registerPart("cover_soil", coverSoil, { anchor: [-2.0, -0.9, 0.01], accent: "gold" });

  /* ---------------------------------------------------------------- the house: footing, wall, floor slab, floor above */
  const house = new THREE.Group(); house.name = "part_house";
  const mainFloor = new THREE.Group(); mainFloor.name = "part_main_floor";   // the part of the house above the lawn
  {
    const conc = tiledMat("concrete", 1.6);
    const concSide = natural(0xd9d5cc);
    // the foundation wall, in two pieces above and below the drain's sleeve
    const sl = 0.085, yIn = drainY(WALL.x0), yOut = drainY(WALL.x1);
    house.add(prism([[WALL.x0, yIn + sl], [WALL.x1, yOut + sl], [WALL.x1, GRADE], [WALL.x0, GRADE]], -DEPTH - 0.15, 0, conc, concSide));
    mainFloor.add(prism(rect(WALL.x0, WALL.x1, GRADE, WALL.top), -DEPTH - 0.15, 0, conc, concSide));
    house.add(prism([[WALL.x0, FOOT.y1], [WALL.x1, FOOT.y1], [WALL.x1, yOut - sl], [WALL.x0, yIn - sl]], -DEPTH - 0.15, 0, conc, concSide));
    house.add(prism(rect(FOOT.x0, FOOT.x1, FOOT.y0, FOOT.y1), -DEPTH - 0.15, 0, conc, concSide));
    // floor slab, with notches where the stack, the floor drain and the cleanout pass through
    const notches = [{ x: STACK_X, r: DRAIN_R + 0.006 }, { x: FD.x, r: FD.r + 0.006 }, { x: CO_X, r: 0.056 }];
    const slab = new THREE.Mesh(slabGeo(X_L, WALL.x0, SLAB_BOT, FLOOR, DEPTH, notches), concSide);
    slab.receiveShadow = true; slab.castShadow = true;
    addArchitecturalEdges(slab, 30);
    house.add(slab);
    // its cut face, hatched, in pieces between the notches
    const xs = [X_L, ...notches.flatMap((n) => [n.x - n.r, n.x + n.r]), WALL.x0];
    for (let i = 0; i < xs.length; i += 2) {
      const f = new THREE.Mesh(new THREE.ShapeGeometry(new THREE.Shape(rect(xs[i], xs[i + 1], SLAB_BOT, FLOOR).map(([x, y]) => new THREE.Vector2(x, y)))), conc);
      f.position.z = 0.002;
      house.add(f);
    }
    // the basement's back wall
    house.add(box(X_L, WALL.x0, FLOOR, GRADE, -DEPTH - 0.15, -DEPTH, "clayMid"));
    mainFloor.add(box(X_L, WALL.x0, GRADE, FRAME.joist, -DEPTH - 0.15, -DEPTH, "clayMid"));
    // floor framing above: sill plate, rim joist, joists running along X behind the cut, subfloor (cut)
    mainFloor.add(natBox(WALL.x0 + 0.02, WALL.x1, WALL.top, FRAME.sill, -DEPTH - 0.15, 0, COLOUR.woodDark));
    mainFloor.add(natBox(WALL.x1 - 0.06, WALL.x1, FRAME.sill, FRAME.joist, -DEPTH - 0.15, 0, COLOUR.wood));
    [-0.4, -0.8, -1.2, -1.6].forEach((z) => mainFloor.add(natBox(X_L, WALL.x1 - 0.06, FRAME.sill, FRAME.joist, z - 0.025, z + 0.025, COLOUR.wood)));
    const sub = new THREE.Mesh(slabGeo(X_L, WALL.x1, FRAME.joist, FRAME.sub, DEPTH + 0.15, [{ x: STACK_X, r: DRAIN_R + 0.006 }]), natural(COLOUR.woodDark));
    sub.castShadow = true; addArchitecturalEdges(sub, 30);
    mainFloor.add(sub);
  }
  stage.registerPart("house", house, { anchor: [-6.0, -0.4, -1.5], accent: "cobalt" });
  stage.registerPart("main_floor", mainFloor, { anchor: [-6.0, 0.64, -0.3], accent: "cobalt" });

  // the storey above, cut like the rest: its outside wall, the back wall with a window, the ceiling and a pitched
  // roof whose ridge runs back from the cut. The stack carries on up through the roof as the plumbing vent.
  const houseTop = new THREE.Group(); houseTop.name = "part_house_top";
  {
    const Z0 = ROOF.z;
    const wallSide = natural(0xe4ddd0);
    houseTop.add(prism(rect(WALL.x0 + 0.06, WALL.x1, FRAME.sub, ROOF.eave), Z0, 0, natural(0xcfc4b0), wallSide));   // outside wall, cut
    houseTop.add(box(X_L, WALL.x0 + 0.06, FRAME.sub, ROOF.eave, Z0, Z0 + 0.12, "clayMid"));                    // back wall
    const wx0 = -6.8, wx1 = -5.9, wy0 = 0.86, wy1 = 1.2, wz = Z0 + 0.12;
    houseTop.add(natBox(wx0 - 0.03, wx1 + 0.03, wy0 - 0.03, wy1 + 0.03, wz, wz + 0.02, 0xf2f0ea, false));        // window frame
    houseTop.add(natBox(wx0, wx1, wy0, wy1, wz + 0.02, wz + 0.024, 0x9fc4dc, false));                          // glass
    houseTop.add(natBox((wx0 + wx1) / 2 - 0.012, (wx0 + wx1) / 2 + 0.012, wy0, wy1, wz + 0.02, wz + 0.03, 0xf2f0ea, false));
    houseTop.add(natBox(X_L, WALL.x1, ROOF.eave - 0.05, ROOF.eave, Z0, 0, 0xd8d0c0));                          // ceiling, cut
    // roof boards and shingles: a chevron, cut at the plane and at the left edge of the drawing
    const T = ROOF.t, k = T / Math.cos(Math.atan((ROOF.ridge - ROOF.eave) / (ROOF.xr - ROOF.ridgeX)));
    const roofPts = [[X_L, roofY(X_L)], [ROOF.ridgeX, ROOF.ridge], [ROOF.xr, roofY(ROOF.xr)], [ROOF.xr, roofY(ROOF.xr) + k], [ROOF.ridgeX, ROOF.ridge + k], [X_L, roofY(X_L) + k]];
    const roof = prism(roofPts, Z0 - 0.1, 0.0, natural(0x8b8478), natural(0x9a938a, { side: THREE.DoubleSide }));
    addArchitecturalEdges(roof, 30);
    houseTop.add(roof);
    // the vent: the stack carries on up from the main floor and out through the roof, with a flashing collar
    const ventTop = roofY(STACK_X) + k + 0.2;
    houseTop.add(halfPipe([[STACK_X, FRAME.sub], [STACK_X, ventTop]], DRAIN_R, DRAIN_R - 0.008, 0.01, 40));
    houseTop.add(halfRingY(STACK_X, roofY(STACK_X) + k - 0.01, roofY(STACK_X) + k + 0.03, DRAIN_R + 0.04, DRAIN_R + 0.001, 0x9b9991));
  }
  stage.registerPart("house_top", houseTop, { anchor: [ROOF.ridgeX, ROOF.ridge + 0.1, 0.0], accent: "cobalt" });

  /* ---------------------------------------------------------------- building drain, cleanout, floor drain */
  const drain = new THREE.Group(); drain.name = "part_building_drain";
  drain.add(halfPipe([[STACK_X, GRADE], [STACK_X, drainY(STACK_X)], [CB0, drainY(CB0)]], DRAIN_R, DRAIN_R - 0.008, 0.22, 110));
  drain.add(collarX(CB0, drainY(CB0), DRAIN_R + 0.012, 0.09, 0xd9d4c8));                           // coupling to the sewer pipe
  drain.add(halfRingY(STACK_X, GRADE - 0.04, GRADE + 0.04, DRAIN_R + 0.012, DRAIN_R - 0.004, 0xd9d4c8));   // coupling on the stack
  drain.add(collarX(WALL.x0 + 0.15, drainY(WALL.x0 + 0.15), DRAIN_R + 0.03, 0.3, 0x8f8a80));       // sleeve through the wall
  [WALL.x0 - 0.01, WALL.x1 + 0.01].forEach((x) => drain.add(collarX(x, drainY(x), DRAIN_R + 0.034, 0.025, 0x6f6a62))); // seals at each face
  stage.registerPart("building_drain", drain, { anchor: [-6.0, drainY(-6.0) - DRAIN_R, 0.01], accent: "orange" });

  // the stack, from the floors above down to the lawn's level, cut where the drawing ends at the main floor
  const stack = new THREE.Group(); stack.name = "part_stack";
  stack.add(halfPipe([[STACK_X, FRAME.sub], [STACK_X, GRADE]], DRAIN_R, DRAIN_R - 0.008, 0.01, 30));
  const wasteStack = onTopFlow(flowRibbon({
    curves: [samples([[STACK_X, FRAME.sub + 0.05], [STACK_X, GRADE - 0.12]], 0.01, 16, ZF)],
    radius: 0.024, color: WASTE, speed: 0.32, particleCount: 6, opacity: 0.95,
  }));
  stack.add(wasteStack.group);
  stage.registerPart("stack", stack, { anchor: [STACK_X + DRAIN_R, 0.3, 0.01], accent: "orange" });

  // the sewer pipe across the yard to the tank
  const sewer = new THREE.Group(); sewer.name = "part_sewer";
  sewer.add(halfPipe([[CB0 + 0.004, drainY(CB0 + 0.004)], [TANK.xi0, drainY(TANK.xi0)]], DRAIN_R, DRAIN_R - 0.008, 0.01, 40));   // cut flush with the block
  sewer.add(collarX(TANK.x0 - 0.02, drainY(TANK.x0 - 0.02), DRAIN_R + 0.025, 0.04, 0x6f6a62));      // seal at the tank wall
  stage.registerPart("sewer", sewer, { anchor: [-3.95, drainY(-3.95) + DRAIN_R, 0.01], accent: "orange" });

  const cleanout = new THREE.Group(); cleanout.name = "part_cleanout";
  cleanout.add(halfPipe(CO_PTS, 0.05, 0.042, 0.05, 20));
  cleanout.add(halfRingY(CO_X, FLOOR - 0.005, FLOOR + 0.05, 0.065, 0.001, 0xb59a52));                // threaded cap
  cleanout.add(halfRingY(CO_X, FLOOR + 0.05, FLOOR + 0.075, 0.022, 0.001, 0xb59a52));               // its square nut
  stage.registerPart("cleanout", cleanout, { anchor: [CO_X + 0.04, FLOOR + 0.07, 0.01], accent: "orange" });

  const floorDrain = new THREE.Group(); floorDrain.name = "part_floor_drain";
  floorDrain.add(halfRingY(FD.x, -1.8, FLOOR, FD.r, FD.r - 0.012, 0x9b9991));                       // body through the slab
  floorDrain.add(halfRingY(FD.x, FLOOR - 0.01, FLOOR + 0.008, FD.r + 0.03, 0.001, 0x8a8f96));         // grate
  floorDrain.add(halfPipe([[FD.x, -1.8], ...TRAP_PTS.slice(1)], 0.04, 0.032, 0.05, 50));             // trap, and its arm into the drain
  floorDrain.add(collarX(TRAP_PTS[5][0], drainY(TRAP_PTS[5][0]), DRAIN_R + 0.012, 0.14, 0xd9d4c8));  // the wye on the drain
  stage.registerPart("floor_drain", floorDrain, { anchor: [FD.x - 0.06, FLOOR + 0.01, 0.01], accent: "orange" });

  /* ---------------------------------------------------------------- the septic tank */
  const tank = new THREE.Group(); tank.name = "part_tank";
  const tankTop = new THREE.Group(); tankTop.name = "part_tank_top";
  {
    tank.add(kitBox(TANK.x0, TANK.x1, TANK.y0, TANK.floor, TANK.zb, 0, COLOUR.tank));                 // bottom
    tank.add(kitBox(TANK.x0, TANK.xi0, TANK.floor, TANK.ceil, TANK.zb, 0, COLOUR.tank));              // inlet end
    tank.add(kitBox(TANK.xi1, TANK.x1, TANK.floor, TANK.ceil, TANK.zb, 0, COLOUR.tank));              // outlet end
    tank.add(kitBox(TANK.xi0, TANK.xi1, TANK.floor, TANK.ceil, TANK.zb, TANK.zi, COLOUR.tank));       // back wall
    // the top, with openings under the two risers; risers and green lids up at the lawn
    const top = new THREE.Mesh(slabGeo(TANK.x0, TANK.x1, TANK.ceil, TANK.top, -TANK.zb, RISERS.map((x) => ({ x, r: RISER_R - 0.02 }))), new THREE.MeshStandardMaterial({ color: COLOUR.tank, roughness: 0.75 }));
    top.castShadow = true; top.receiveShadow = true; addArchitecturalEdges(top, 30);
    tankTop.add(top);
    RISERS.forEach((x) => {
      tankTop.add(halfRingY(x, TANK.top, GRADE + 0.03, RISER_R, RISER_R - 0.025, COLOUR.riser));
      tankTop.add(keepDark(halfRingY(x, GRADE + 0.03, GRADE + 0.08, RISER_R + 0.03, 0.001, COLOUR.lid)));   // lid, screwed down (stays green in the dark theme)
      [-0.2, 0.2].forEach((dx) => tankTop.add(rod(0.016, 0.02, [x + dx, GRADE + 0.09, -0.08], "y", "clayDark")));
    });
  }
  // the outlet pipe, in two pieces joined by a coupling where the block of ground round the tank ends
  const outY = (x) => OUT_Y - 0.035 * (x - OUT_PTS[0][0]) / (0.22 - OUT_PTS[0][0]);
  tank.add(halfPipe([OUT_PTS[0], [CB1 - 0.004, outY(CB1 - 0.004)]], DRAIN_R, DRAIN_R - 0.008, 0.01, 16));   // cut flush with the block
  tank.add(collarX(TANK.x1 + 0.02, outY(TANK.x1 + 0.02), DRAIN_R + 0.025, 0.04, 0x6f6a62));
  stage.registerPart("tank", tank, { anchor: [TANK.x0, -3.05, 0.01], accent: "orange" });
  stage.registerPart("tank_top", tankTop, { anchor: [RISERS[1] + 0.3, GRADE + 0.06, -0.05], accent: "orange" });

  // partition wall with an opening at mid depth, at the cut
  const partition = new THREE.Group(); partition.name = "part_partition";
  partition.add(kitBox(PART.x0, PART.x1, TANK.floor, PART.open0, TANK.zi, 0, COLOUR.tankCut));
  partition.add(kitBox(PART.x0, PART.x1, PART.open1, TANK.ceil, TANK.zi, 0, COLOUR.tankCut));
  partition.add(kitBox(PART.x0, PART.x1, PART.open0, PART.open1, TANK.zi, PART.openZ, COLOUR.tankCut));
  stage.registerPart("partition", partition, { anchor: [PART.x1, PART.open1 + 0.25, 0.01], accent: "teal" });

  // inlet tee (baffle)
  const inletTee = new THREE.Group(); inletTee.name = "part_inlet_tee";
  inletTee.add(halfPipe([[IN_TEE.x, IN_TEE.top], [IN_TEE.x, IN_TEE.bot]], IN_TEE.r, IN_TEE.r - 0.01, 0.01, 30));
  inletTee.add(halfPipe([[TANK.xi0, drainY(TANK.xi0)], [IN_TEE.x - IN_TEE.r + 0.004, drainY(TANK.xi0)]], DRAIN_R, DRAIN_R - 0.008, 0.01, 6));
  stage.registerPart("inlet_tee", inletTee, { anchor: [IN_TEE.x + IN_TEE.r, IN_TEE.bot + 0.12, 0.01], accent: "orange" });

  // outlet tee with the effluent filter, and the pipe on to the pump chamber
  const filter = new THREE.Group(); filter.name = "part_filter";
  filter.add(halfPipe([[OUT_TEE.x, OUT_TEE.top], [OUT_TEE.x, OUT_TEE.bot]], OUT_TEE.r, OUT_TEE.r - 0.01, 0.01, 30));
  {
    const cart = new THREE.Group();
    cart.add(rod(0.03, OUT_TEE.top - OUT_TEE.bot - 0.06, [0, 0, 0], "y", "clayMid"));
    const ribs = finArray({ count: 12, spacing: 0.045, w: 0.13, h: 0.012, d: 0.13, axis: "y", tone: "clayLight" });
    cart.add(ribs);
    cart.position.set(OUT_TEE.x, (OUT_TEE.top + OUT_TEE.bot) / 2 - 0.02, -0.06);
    recolour(cart, 0xf2a35a);
    filter.add(cart);
    filter.add(rod(0.012, 0.44, [OUT_TEE.x, OUT_TEE.top + 0.18, -0.06], "y", "clayDark"));          // handle, up into the riser
    filter.add(rod(0.012, 0.16, [OUT_TEE.x, OUT_TEE.top + 0.4, -0.06], "x", "clayDark"));
  }
  stage.registerPart("filter", filter, { anchor: [OUT_TEE.x - OUT_TEE.r, OUT_TEE.bot + 0.2, 0.01], accent: "orange" });

  const outPipe = new THREE.Group(); outPipe.name = "outlet_pipe";
  outPipe.add(halfPipe([[CB1, outY(CB1)], ...OUT_PTS.slice(1)], DRAIN_R, DRAIN_R - 0.008, 0.1, 40));
  outPipe.add(collarX(CH.x0 - 0.02, outY(CH.x0 - 0.02), DRAIN_R + 0.025, 0.04, 0x6f6a62));
  outPipe.add(collarX(CB1, outY(CB1), DRAIN_R + 0.012, 0.09, 0xd9d4c8));                           // coupling at the block's edge

  // the layers inside the tank: one box each, scaled every frame from the model
  const unitBox = new THREE.BoxGeometry(1, 1, 1).translate(0.5, 0.5, 0.5);
  const layerMesh = (mat, x0, x1, z0, z1) => { const m = new THREE.Mesh(unitBox, mat); m.position.set(x0, 0, z0); m.scale.set(x1 - x0, 0.01, z1 - z0); m.receiveShadow = true; return m; };
  const sludgeMat = natural(COLOUR.sludge, { roughness: 0.95 });
  const scumMat = natural(COLOUR.scum, { roughness: 0.85 });
  const clearMat = new THREE.MeshStandardMaterial({ color: COLOUR.clear, roughness: 0.25, transparent: true, opacity: 0.42, depthWrite: false, side: THREE.DoubleSide });
  clearMat.userData.isLiquid = true; clearMat.userData.baseOpacity = 0.42; clearMat.userData.baseTransparent = true;
  const COMPS = [{ x0: TANK.xi0, x1: PART.x0, tee: IN_TEE }, { x0: PART.x1, x1: TANK.xi1, tee: OUT_TEE }];
  const sludge = new THREE.Group(); sludge.name = "part_sludge";
  const scum = new THREE.Group(); scum.name = "part_scum";
  const clear = new THREE.Group(); clear.name = "part_clear_zone";
  const layerSets = COMPS.map((c) => {
    const sl = layerMesh(sludgeMat, c.x0, c.x1, TANK.zi, 0);
    const cl = layerMesh(clearMat, c.x0, c.x1, TANK.zi, 0);
    // scum stays out of the tee, so it is drawn in three pieces around it
    const g0 = c.tee.x - c.tee.r - 0.004, g1 = c.tee.x + c.tee.r + 0.004;
    const sc = [layerMesh(scumMat, c.x0, g0, TANK.zi, 0), layerMesh(scumMat, g1, c.x1, TANK.zi, 0), layerMesh(scumMat, g0, g1, TANK.zi, -c.tee.r - 0.02)];
    sludge.add(sl); clear.add(cl); sc.forEach((m) => scum.add(m));
    return { sl, cl, sc };
  });
  keepDark(sludge);
  stage.registerPart("sludge", sludge, { anchor: [-2.75, TANK.floor + 0.08, 0.01], accent: "gold" });
  stage.registerPart("scum", scum, { anchor: [-2.75, LIQ, 0.01], accent: "gold" });   // the band always spans LIQ (top at LIQ + 0.02, at least 0.025 thick)
  stage.registerPart("clear_zone", clear, { anchor: [-2.2, LIQ - 0.45, 0.01], accent: "teal" });

  /* ---------------------------------------------------------------- the pump chamber */
  const chamber = new THREE.Group(); chamber.name = "part_pump_chamber";
  {
    chamber.add(kitBox(CH.x0, CH.x1, TANK.y0, TANK.floor, TANK.zb, 0, COLOUR.tank));
    chamber.add(kitBox(CH.x0, CH.xi0, TANK.floor, TANK.ceil, TANK.zb, 0, COLOUR.tank));
    chamber.add(kitBox(CH.xi1, CH.x1, TANK.floor, TANK.ceil, TANK.zb, 0, COLOUR.tank));
    chamber.add(kitBox(CH.xi0, CH.xi1, TANK.floor, TANK.ceil, TANK.zb, TANK.zi, COLOUR.tank));
    const top = new THREE.Mesh(slabGeo(CH.x0, CH.x1, TANK.ceil, TANK.top, -TANK.zb, [{ x: CH.riser, r: RISER_R - 0.02 }]), new THREE.MeshStandardMaterial({ color: COLOUR.tank, roughness: 0.75 }));
    top.castShadow = true; addArchitecturalEdges(top, 30);
    chamber.add(top);
    chamber.add(halfRingY(CH.riser, TANK.top, GRADE + 0.03, RISER_R, RISER_R - 0.025, COLOUR.riser));
    chamber.add(keepDark(halfRingY(CH.riser, GRADE + 0.03, GRADE + 0.08, RISER_R + 0.03, 0.001, COLOUR.lid)));
    [-0.2, 0.2].forEach((dx) => chamber.add(rod(0.016, 0.02, [CH.riser + dx, GRADE + 0.09, -0.08], "y", "clayDark")));
    chamber.add(outPipe);
    chamber.add(halfPipe([...COND_PTS.slice(0, 2), [POST_X, GRADE + 0.01]], COND_R, COND_R - 0.006, 0.06, 40, natural(0x7c8088, { side: THREE.DoubleSide })));   // buried conduit
  }
  const chWaterMat = clearMat.clone(); chWaterMat.userData = { ...clearMat.userData, baseOpacity: 0.55 };
  chWaterMat.color.setHex(0xb9ab62); chWaterMat.opacity = 0.55;
  const chWater = layerMesh(chWaterMat, CH.xi0, CH.xi1, TANK.zi, 0);
  chamber.add(chWater);
  stage.registerPart("pump_chamber", chamber, { anchor: [CH.x1, -2.2, 0.01], accent: "teal" });

  const pump = new THREE.Group(); pump.name = "part_pump";
  pump.add(plate(0.34, 0.12, 0.5, [PUMP.x, TANK.floor + 0.06, -0.28], "clayMid"));                    // block it stands on
  pump.add(halfRingY(PUMP.x, PUMP.y0, PUMP.y1, PUMP.r, PUMP.r - 0.014, COLOUR.pump));                 // housing, cut
  pump.add(halfRingY(PUMP.x, PUMP.y1 - 0.01, PUMP.y1 + 0.03, PUMP.r - 0.03, 0.001, COLOUR.pump));
  pump.add(rod(0.055, 0.18, [PUMP.x, PUMP.y1 - 0.11, -0.01], "y", "clayMid"));                       // motor inside
  pump.add(halfRingY(PUMP.x, PUMP.y0 - 0.0, PUMP.y0 + 0.05, PUMP.r + 0.01, PUMP.r - 0.01, 0x8a96a2));   // intake screen
  stage.registerPart("pump", pump, { anchor: [PUMP.x - PUMP.r, PUMP.y0 + 0.16, 0.01], accent: "orange" });

  // float tree with the pump float and the alarm float; cords and cable up to the splice box
  const floats = new THREE.Group(); floats.name = "part_floats";
  floats.add(rod(0.012, 1.55, [FLOAT_TREE.x, -2.6, FLOAT_TREE.z], "y", "clayDark"));
  const floatBody = (hex) => { const m = new THREE.Mesh(new THREE.CapsuleGeometry(0.045, 0.1, 6, 14), new THREE.MeshStandardMaterial({ color: hex, roughness: 0.5 })); m.castShadow = true; return m; };
  const pumpFloat = new THREE.Group(); pumpFloat.add(floatBody(COLOUR.float));
  const alarmFloat = new THREE.Group(); alarmFloat.add(floatBody(COLOUR.alarmFloat));
  floats.add(pumpFloat, alarmFloat);
  const cordMat = new THREE.MeshStandardMaterial({ color: COLOUR.cable, roughness: 0.6 });
  const cord = (pts) => { const m = new THREE.Mesh(new THREE.TubeGeometry(elbowPath(pts, 0.04), 24, 0.008, 6, false), cordMat); return m; };
  const pumpCord = new THREE.Mesh(new THREE.BufferGeometry(), cordMat), alarmCord = new THREE.Mesh(new THREE.BufferGeometry(), cordMat);
  floats.add(pumpCord, alarmCord);
  keepDark(floats);
  stage.registerPart("floats", floats, { anchor: [FLOAT_TREE.x + 0.06, CH_HIGH, FLOAT_TREE.z], accent: "orange" });
  // tie point of each float on the tree, and the float's position for a given water level
  const ALARM_TIE = -2.38, PUMP_TIE = -2.86;
  const placeFloat = (f, c, tieY, level, cordLen) => {
    // the float rides the surface when the water is above the tie point, and hangs down when below
    const lift = Math.max(-cordLen, Math.min(cordLen, level - tieY));
    const ang = Math.asin(lift / cordLen);
    const fx = FLOAT_TREE.x - Math.cos(ang) * cordLen, fy = tieY + Math.sin(ang) * cordLen;
    f.position.set(fx, fy, FLOAT_TREE.z);
    f.rotation.z = Math.PI / 2 + ang;
    c.geometry.dispose();
    c.geometry = new THREE.TubeGeometry(new THREE.LineCurve3(new THREE.Vector3(FLOAT_TREE.x, tieY, FLOAT_TREE.z), new THREE.Vector3(fx + Math.cos(ang) * 0.06, fy - Math.sin(ang) * 0.06, FLOAT_TREE.z)), 4, 0.008, 6, false);
  };

  // control panel with an alarm light on a post, and the conduit to the splice box in the riser
  const control = new THREE.Group(); control.name = "part_control";
  {
    control.add(natBox(POST_X - 0.04, POST_X + 0.04, GRADE, 0.58, -0.2, -0.12, COLOUR.wood));
    control.add(kitBox(POST_X - 0.15, POST_X + 0.15, 0.3, 0.55, -0.12, 0.0, COLOUR.panel));
    control.add(glow(new THREE.SphereGeometry(0.04, 16, 10), 0xe5484d).translateX(POST_X).translateY(0.6).translateZ(-0.06));
    // the conduit above the lawn, up the post to the panel (the buried part, cut in half, belongs to the chamber)
    const cond = new THREE.Mesh(new THREE.CylinderGeometry(COND_R, COND_R, 0.3, 12), new THREE.MeshStandardMaterial({ color: 0x7c8088, roughness: 0.6 }));
    cond.position.set(POST_X, GRADE + 0.15, -COND_R);
    control.add(cond);
    control.add(kitBox(0.78, 0.9, COND_Y - 0.08, COND_Y + 0.08, -0.16, -0.02, 0xc9ccd0));             // splice box inside the riser
    // the pump cable and float cords from the splice box down the riser
    control.add(cord([[0.8, COND_Y - 0.08, -0.1], [0.8, -1.7, -0.1], [PUMP.x + 0.08, -1.7, -0.12], [PUMP.x + 0.08, PUMP.y1 + 0.02, -0.08]]));
    control.add(cord([[0.86, COND_Y - 0.08, -0.14], [0.86, -1.6, -0.2], [FLOAT_TREE.x, -1.75, FLOAT_TREE.z], [FLOAT_TREE.x, -1.85, FLOAT_TREE.z]]));
  }
  keepDark(control);
  stage.registerPart("control", control, { anchor: [POST_X + 0.15, 0.43, -0.02], accent: "gold" });

  /* ---------------------------------------------------------------- pressure line, header and the field */
  const press = new THREE.Group(); press.name = "part_pressure_line";
  press.add(halfPipe(PRESS_PTS, P_R, P_R - 0.007, 0.1, 260));
  DROPS.forEach((d) => {
    press.add(halfPipe(d, P_R, P_R - 0.007, 0.01, 10));
    press.add(collarX(d[0][0], HEADER_Y, P_R + 0.012, 0.1, 0xd6d1c4));                               // tee on the header
  });
  // no check valve: the pipe drains back to the chamber after each dose, so it cannot freeze
  press.add(halfRingY(PUMP.x, -2.0, -1.94, P_R + 0.016, P_R - 0.007, 0x8a96a2));                     // union
  press.add(collarX(CH.riser + RISER_R + 0.01, P_EXIT_Y, P_R + 0.02, 0.04, 0x3c4a40));               // grommet in the riser wall
  stage.registerPart("pressure_line", press, { anchor: [P_UP_X + 0.7, HEADER_Y + P_R, 0.01], accent: "orange" });

  const trenches = new THREE.Group(); trenches.name = "part_trenches";
  const biomat = new THREE.Group(); biomat.name = "part_biomat";
  {
    const gravelCut = hasDoc ? tiledMat("gravel", 0.9) : natural(COLOUR.gravel);
    const gravelSide = natural(COLOUR.gravel);
    const ends = [];
    TRENCH_X.forEach((x) => {
      const r = P_R + 0.006;
      trenches.add(prism([[x - TR.w, TR.bot], [x + TR.w, TR.bot], [x + TR.w, TR.top], [x + r, TR.top], [x + r, TR.lat], [x - r, TR.lat], [x - r, TR.top], [x - TR.w, TR.top]], -DEPTH, 0, gravelCut, gravelSide));
      trenches.add(natBox(x - TR.w - 0.02, x + TR.w + 0.02, TR.top, TR.top + 0.016, -DEPTH, 0, COLOUR.fabric, false));   // fabric over the gravel
      // the lateral, running back along the trench
      const lat = new THREE.Mesh(new THREE.CylinderGeometry(TR.latR, TR.latR, DEPTH, 20).rotateX(Math.PI / 2), natural(COLOUR.pipe));
      lat.position.set(x, TR.lat, -DEPTH / 2);
      trenches.add(lat);
      ends.push([x, TR.lat]);
      // biomat along the bottom and lower sides
      biomat.add(natBox(x - TR.w - 0.025, x + TR.w + 0.025, TR.bot - 0.05, TR.bot, -DEPTH, 0.001, COLOUR.biomat, false));
      biomat.add(natBox(x - TR.w - 0.025, x - TR.w, TR.bot, TR.bot + 0.2, -DEPTH, 0.001, COLOUR.biomat, false));
      biomat.add(natBox(x + TR.w, x + TR.w + 0.025, TR.bot, TR.bot + 0.2, -DEPTH, 0.001, COLOUR.biomat, false));
    });
    // cut ends of the laterals: a ring for the pipe wall, the effluent inside, and a hole in the bottom
    const onTop = (color) => new THREE.MeshBasicMaterial({ color, polygonOffset: true, polygonOffsetFactor: -6, polygonOffsetUnits: -6 });
    const ring = new THREE.InstancedMesh(new THREE.RingGeometry(TR.latR - 0.008, TR.latR, 28), onTop(0xf4f2ec), ends.length);
    const disc = new THREE.InstancedMesh(new THREE.CircleGeometry(TR.latR - 0.008, 28), onTop(EFFLUENT), ends.length);
    const d = new THREE.Object3D();
    ends.forEach(([x, y], i) => { d.position.set(x, y, 0.006); d.updateMatrix(); ring.setMatrixAt(i, d.matrix); disc.setMatrixAt(i, d.matrix); });
    trenches.add(ring, disc);
  }
  keepDark(biomat);
  stage.registerPart("trenches", trenches, { anchor: [TRENCH_X[1] + 0.2, TR.bot + 0.11, 0.01], accent: "orange" });   // in the gravel, clear of the pipe
  stage.registerPart("biomat", biomat, { anchor: [TRENCH_X[2] + 0.1, TR.bot - 0.05, 0.01], accent: "ember" });

  // the water table: a thin bright line at the top of the wet soil, along the cut and the far end
  const waterTable = new THREE.Group(); waterTable.name = "part_water_table";
  {
    const wtMat = new THREE.MeshStandardMaterial({ color: CLEANED, roughness: 0.4, emissive: CLEANED, emissiveIntensity: 0.25 });
    wtMat.userData.lockColor = true;
    const line = new THREE.Mesh(new THREE.BoxGeometry(X_R - X_L, 0.025, 0.004), wtMat);
    line.position.set((X_L + X_R) / 2, WT, 0.004);
    const sideLine = new THREE.Mesh(new THREE.BoxGeometry(0.004, 0.025, DEPTH), wtMat);
    sideLine.position.set(X_R + 0.005, WT, -DEPTH / 2);
    waterTable.add(line, sideLine);
  }
  stage.registerPart("water_table", waterTable, { anchor: [4.2, WT + 0.012, 0.01], accent: "cobalt" });

  /* ---------------------------------------------------------------- flows */

  // waste water from the floors above, down the stack, along the drain, into the inlet tee
  // (three ribbons that overlap a little, so each piece can be shown with its own stretch of pipe)
  const houseFlow = new THREE.Group(); houseFlow.name = "part_house_flow";
  const wasteMain = onTopFlow(flowRibbon({
    curves: [samples([[STACK_X, GRADE + 0.12], [STACK_X, drainY(STACK_X)], [CB0 + 0.12, drainY(CB0 + 0.12)]], 0.18, 70, ZF)],
    radius: 0.024, color: WASTE, speed: 0.32, particleCount: 18, opacity: 0.95,
  }));
  houseFlow.add(wasteMain.group);
  stage.registerPart("house_flow", houseFlow, { anchor: [-6.0, drainY(-6.0) + 0.06, 0.01], accent: "orange" });
  const inflow = new THREE.Group(); inflow.name = "part_inflow";
  const wasteIn = onTopFlow(flowRibbon({
    curves: [samples([[CB0 + 0.03, drainY(CB0 + 0.03)], [TANK.xi0, drainY(TANK.xi0)], [IN_TEE.x, drainY(TANK.xi0)], [IN_TEE.x, IN_TEE.bot - 0.05]], 0.12, 40, ZF)],
    radius: 0.024, color: WASTE, speed: 0.32, particleCount: 10, opacity: 0.95,
  }));
  inflow.add(wasteIn.group);
  stage.registerPart("inflow", inflow, { anchor: [-3.95, drainY(-3.95) + 0.06, 0.01], accent: "orange" });

  // through the tank: out of the inlet tee, through the clear zone and the partition opening, into the outlet tee,
  // through the filter and on to the pump chamber
  const effFlow = new THREE.Group(); effFlow.name = "part_effluent_flow";
  const midOpen = (PART.open0 + PART.open1) / 2;
  const tankFlow = onTopFlow(flowRibbon({
    curves: [
      [[IN_TEE.x, IN_TEE.bot - 0.02, ZF], [IN_TEE.x + 0.15, IN_TEE.bot - 0.15, ZF], [-2.7, midOpen + 0.02, ZF], [-2.0, midOpen, ZF], [PART.x0 - 0.05, midOpen, ZF], [PART.x1 + 0.06, midOpen, ZF], [-1.2, midOpen + 0.03, ZF], [OUT_TEE.x - 0.12, OUT_TEE.bot - 0.1, ZF], [OUT_TEE.x, OUT_TEE.bot + 0.02, ZF]],
    ],
    radius: 0.034, color: EFFLUENT, colorStops: { start: TANK_WASTE, mid: TANK_WASTE, end: EFFLUENT, midAt: 0.45 }, speed: 0.18, particleCount: 16, opacity: 1,
  }));
  const outFlow = onTopFlow(flowRibbon({
    curves: [samples([[OUT_TEE.x, OUT_TEE.bot], [OUT_TEE.x, OUT_Y], [CB1 - 0.03, OUT_Y - 0.02]], 0.1, 30, ZF)],
    radius: 0.022, color: EFFLUENT, speed: 0.3, particleCount: 8, opacity: 0.95,
  }));
  const outFlow2 = onTopFlow(flowRibbon({
    curves: [[...samples([[CB1 - 0.02, OUT_Y - 0.015], [0.22, OUT_Y - 0.035], [0.22, -2.45]], 0.1, 30, ZF), [0.22, -2.62, ZF]]],
    radius: 0.022, color: EFFLUENT, speed: 0.3, particleCount: 8, opacity: 0.95,
  }));
  // solids washing out of a full tank (only when the model says the tank is full)
  const carry = onTopFlow(flowRibbon({
    curves: [[[-2.3, midOpen - 0.05, ZF], [PART.x0 - 0.05, midOpen - 0.03, ZF], [PART.x1 + 0.05, midOpen - 0.03, ZF], [-1.1, midOpen, ZF], [OUT_TEE.x, OUT_TEE.bot + 0.02, ZF], [OUT_TEE.x, OUT_Y, ZF], [CB1 - 0.03, OUT_Y - 0.02, ZF]]],
    radius: 0.02, color: 0x5a4028, speed: 0.25, particleCount: 18, opacity: 1,
  }));
  effFlow.add(tankFlow.group, outFlow.group, carry.group);
  stage.registerPart("effluent_flow", effFlow, { anchor: [-0.25, OUT_Y + 0.05, 0.01], accent: "orange" });

  // doses from the pump to the header and down into each lateral
  const doseFlow = new THREE.Group(); doseFlow.name = "part_dose_flow";
  const dose = onTopFlow(flowRibbon({
    curves: [
      samples(PRESS_PTS, 0.1, 140, ZF),
      ...TRENCH_X.slice(0, 3).map((x) => samples([[x - 0.4, HEADER_Y], [x, HEADER_Y], [x, TR.lat + 0.01]], 0.06, 20, ZF)),
    ],
    radius: 0.024, color: EFFLUENT, speed: 0.55, particleCount: 40, opacity: 1,
  }));
  doseFlow.add(dose.group, outFlow2.group);
  stage.registerPart("dose_flow", doseFlow, { anchor: [P_UP_X, -0.9, 0.01], accent: "orange" });

  // out of the holes, down through the gravel and the biomat, and down through the soil, turning clean
  const soakFlow = new THREE.Group(); soakFlow.name = "part_soak_flow";
  const soakCurves = [];
  TRENCH_X.forEach((x, i) => {
    const deep = i % 2 === 0 ? -2.6 : -2.1;
    soakCurves.push([[x, TR.lat - 0.05, 0.02], [x - 0.12, -0.8, 0.02], [x - 0.2, TR.bot - 0.1, 0.02], [x - 0.3, -1.45, 0.02], [x - 0.34, deep, 0.02]]);
    soakCurves.push([[x, TR.lat - 0.05, 0.02], [x + 0.12, -0.8, 0.02], [x + 0.18, TR.bot - 0.1, 0.02], [x + 0.26, -1.55, 0.02], [x + 0.3, deep - 0.5, 0.02], [x + 0.32, WT + 0.08, 0.02]]);
  });
  const soak = flowRibbon({ curves: soakCurves, radius: 0.022, color: CLEANED, colorStops: { start: EFFLUENT, mid: EFFLUENT, end: CLEANED, midAt: 0.32 }, speed: 0.16, particleCount: 40, opacity: 0.95 });
  soakFlow.add(soak.group);
  stage.registerPart("soak_flow", soakFlow, { anchor: [TRENCH_X[0] + 0.3, -1.9, 0.02], accent: "cobalt" });

  /* ---------------------------------------------------------------- the failing field, drawn for the "what goes wrong" step */
  const fault = new THREE.Group(); fault.name = "part_fault";
  {
    const stripeMat = natural(0x6fd14a, { roughness: 0.8, emissive: 0x2a5a10, emissiveIntensity: 0.25 });
    TRENCH_X.forEach((x) => { const m = new THREE.Mesh(new THREE.BoxGeometry(2 * TR.w - 0.06, 0.012, DEPTH - 0.04), stripeMat); m.position.set(x, 0.046, -DEPTH / 2); fault.add(m); });
    // soggy ground, effluent seeping up over the first trenches
    const wetMat = new THREE.MeshStandardMaterial({ color: 0x7a7448, roughness: 0.3, transparent: true, opacity: 0.8 });
    wetMat.userData.lockColor = true; wetMat.userData.keepDark = true; wetMat.userData.baseOpacity = 0.8; wetMat.userData.baseTransparent = true;
    [[TRENCH_X[0], -0.55, 0.62], [TRENCH_X[1] - 0.1, -0.9, 0.48]].forEach(([x, z, r]) => { const m = new THREE.Mesh(new THREE.CircleGeometry(r, 32).rotateX(-Math.PI / 2), wetMat); m.scale.set(1.25, 1, 0.75); m.position.set(x, 0.055, z); fault.add(m); });
    // effluent ponded in the trenches, over a thick biomat
    const pondMat = new THREE.MeshBasicMaterial({ color: EFFLUENT, transparent: true, opacity: 0.6, polygonOffset: true, polygonOffsetFactor: -4, polygonOffsetUnits: -4 });
    TRENCH_X.forEach((x) => {
      const m = new THREE.Mesh(new THREE.PlaneGeometry(2 * TR.w, TR.top - TR.bot - 0.03), pondMat);
      m.position.set(x, (TR.top - 0.03 + TR.bot) / 2, 0.004);
      fault.add(m);
      fault.add(keepDark(natBox(x - TR.w, x + TR.w, TR.bot, TR.bot + 0.07, -DEPTH, 0.006, COLOUR.biomat, false)));
    });
    // a backup at the basement floor drain
    const pud = new THREE.Mesh(new THREE.CircleGeometry(0.42, 36).rotateX(-Math.PI / 2), new THREE.MeshStandardMaterial({ color: WASTE, roughness: 0.15, transparent: true, opacity: 0.75 }));
    pud.material.userData.lockColor = true; pud.material.userData.baseOpacity = 0.75; pud.material.userData.baseTransparent = true;
    pud.scale.set(1, 1, 0.7);
    pud.position.set(FD.x, FLOOR + 0.012, -0.3);
    fault.add(pud);
  }
  stage.registerPart("fault", fault, { anchor: [TRENCH_X[1], 0.06, -0.2], accent: "ember" });

  /* ---------------------------------------------------------------- animation from the model */
  const num = (v, f) => (Number.isFinite(Number(v)) ? Number(v) : f);
  const H = LIQ - TANK.floor;
  let shownFill = [0.14, 0.093];
  let chLevel = CH_HIGH, dosing = true;
  const setLayers = (k, fill, scumShare) => {
    const s = layerSets[k];
    const solid = Math.max(0.004, Math.min(0.97, fill)) * H;
    const scumH = Math.max(0.025, solid * scumShare), sludgeH = Math.max(0.02, solid - scumH);
    s.sl.position.y = TANK.floor; s.sl.scale.y = sludgeH;
    s.sc.forEach((m) => { m.position.y = LIQ - scumH + 0.02; m.scale.y = scumH; });
    s.cl.position.y = TANK.floor + sludgeH; s.cl.scale.y = Math.max(0.01, H - sludgeH - scumH + 0.02);
  };

  return sceneHandle(stage, (d, sim) => {
    const flow = Math.max(0.05, Math.min(1, num(sim.flowNorm, 0.5)));
    const scumShare = num(sim.scumShare, 1 / 3);
    const washout = Boolean(sim.washout);
    shownFill = shownFill.map((f, k) => f + (num(k ? sim.fillSecond : sim.fillFirst, f) - f) * Math.min(1, d * 4));
    setLayers(0, shownFill[0], scumShare);
    setLayers(1, shownFill[1], scumShare);

    // The pump chamber fills from the tank, the pump float lifts, the pump empties it to the low float. Sped up:
    // a fill takes about 4 s at the largest flow on the sliders and longer with less water.
    const fillRate = 0.08 * flow, pumpRate = 0.07;
    if (dosing) { chLevel -= pumpRate * d; if (chLevel <= CH_LOW) { chLevel = CH_LOW; dosing = false; } }
    else { chLevel += fillRate * d; if (chLevel >= CH_HIGH) { chLevel = CH_HIGH; dosing = true; } }
    chWater.position.y = TANK.floor; chWater.scale.y = chLevel - TANK.floor;
    placeFloat(pumpFloat, pumpCord, PUMP_TIE, chLevel, 0.17);
    placeFloat(alarmFloat, alarmCord, ALARM_TIE, chLevel, 0.15);

    const water = { speedScale: 0.5 + 1.2 * flow, opacityScale: 0.55 + 0.6 * flow };
    wasteStack.update(d, water);
    wasteMain.update(d, water);
    wasteIn.update(d, water);
    tankFlow.update(d, { speedScale: 0.4 + 0.9 * flow, opacityScale: 0.95 + 0.3 * flow });
    outFlow.update(d, water);
    outFlow2.update(d, water);
    carry.update(d, washout ? { speedScale: 1, opacityScale: 1.2 } : { speedScale: 0.2, opacityScale: 0 });
    dose.update(d, dosing ? { speedScale: 1.6, opacityScale: 1.1 } : { speedScale: 0.2, opacityScale: 0.06 });
    soak.update(d, { speedScale: 0.4 + 0.8 * flow, opacityScale: 0.55 + 0.6 * flow });
  });
}

globalThis.STUDIO_SCENE = { mount };
