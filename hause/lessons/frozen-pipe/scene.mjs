import * as THREE from "three";
import { addArchitecturalEdges, baseMount, createStudioStage, flowRibbon, projectObjectAnchor } from "lesson-engine";
import { FLOW, glow, sceneHandle, solid } from "../_shared/scene-kit.mjs";

/**
 * A cold-water pipe in the coldest corner of a basement: the rim joist bay where the floor framing sits on the
 * foundation wall. Drawn as a cutaway like an architect's section. The left end of the drawing is cut straight
 * through the wall (the plane X 0), so the soil, the foundation, the sill, the rim joist, the floor and the wall
 * above all show as shaded cut faces. To the right the wall runs on, seen from inside the basement, with the floor
 * joists cut short so the bays between them can be seen.
 *
 * VERIFIED_ARCHITECTURE (one common Canadian layout; houses differ, see the Evidence limits):
 *   - Setting, outside to inside: snow on the ground, the concrete foundation wall on its footing, then, on top of
 *     the wall, a foam sill gasket and the wooden sill plate. The rim joist stands on the outer edge of the sill;
 *     the floor joists sit on the sill and butt into it. The subfloor lies on the joists, and the outside wall of
 *     the room above (bottom plate, insulated stud wall, drywall) stands on the subfloor. Outside, sheathing and
 *     siding cover the rim and the wall. The basement floor is a concrete slab. The basement ceiling is open.
 *   - In one bay (the middle one) the gasket is missing and the concrete is uneven, so there is a gap under the
 *     sill. Outdoor air comes up the outside of the foundation, through that gap, up into the pocket between the
 *     rim joist and the batt, across the pipe and out into the basement.
 *   - Batts of insulation sit in each bay, in front of the pipe, so the pipe is on the cold side of them. The
 *     batt in the middle bay does not fill the bay: it stops short of the sill and leaves the pipe in the draft.
 *     The batts are drawn see-through, so the whole run of pipe can be followed from the meter to the hose bib
 *     before the layers step takes them away.
 *   - The pipe. Water comes from the street up through the basement floor at the right, through the main shutoff
 *     valve and the water meter, up the wall into the last bay and along the rim through holes in the joists. It
 *     passes an inside shutoff valve, the middle bay, and a tee whose branch drops down the wall to a laundry tap,
 *     and ends at a frost-free hose bib. The bib's long body passes out through the rim, sheathing and siding; its
 *     valve seat is at the inner end, so the body outside the seat is empty when the bib is shut.
 *   - Below the batts' lower edge the joists are cut back to just in front of the pipe, so the run can be followed
 *     through the joist holes. The pipe along the rim is drawn cut open on the room side, so the water inside shows. The bib is cut in half
 *     by the section plane. The tee branch, the tap and the riser from the main are drawn whole.
 *   - Freezing: an ice plug forms in the middle bay, the coldest spot. Water between the plug and the closed taps
 *     (the bib's seat and the laundry tap) is trapped. On the pressure step, in copper, a split opens in the back
 *     wall of the pipe in the next bay, away from the ice; PEX swells instead. On the thaw step the plug melts and
 *     water from the main pours out of the split, runs down the foundation wall and spreads over the floor.
 *   - On the what goes wrong step a garden hose is left on the bib, so the bib body holds water, and it freezes.
 *   - Colours: outdoor air mint (deepened in the light theme so it reads on the pale wood), still water and the
 *     water moving in the pipe blue, water escaping light blue, ice frosted white, trapped water under pressure
 *     gold. The house is in calm clay and natural tones; the pipe, valves, meter and tap carry fuller colour.
 *   - Canonical numbers used by the model: air at the pipe -8.5 C at -30 C outdoors and a 40 % draft; an ice plug
 *     in 2.6 h (copper) or 2.0 h (PEX).
 *
 * Coordinates: 1 unit is about 0.2 m. The pipe, valves, tap and bib are drawn about three times their real size (the
 * pipe is 0.24 units, 48 mm, across for a 15.9 mm pipe), the gap under the sill is drawn wider than real, the joists
 * are drawn about 320 mm apart, and the basement is squeezed in height. Y is up; the top of the
 * foundation wall is at Y 0. X runs along the wall, from the section plane (X 0) to the right end (X 7.2). Z runs
 * from outdoors (-Z) into the basement (+Z); the inside face of the foundation wall is at Z 0. The camera looks
 * from the basement side, from the front left.
 */

const XR = 7.2;
const GAP = 0.07;                                         // sill gasket, or the gap where it is missing
const FWALL = { z0: -1.0, z1: 0 };                       // foundation wall
const FLOOR_Y = -2.4, SLAB_BOT = -2.64, SOIL_BOT = -2.95;
const FOOT = { z0: -1.4, z1: 0.4 };
const GRADE = -0.75, SNOW = 0.12, SOIL_Z0 = -2.1, SLAB_Z1 = 1.9;
const SILL = { z0: -1.0, z1: -0.3, y0: GAP, y1: GAP + 0.19 };
const RIM = { z0: -1.0, z1: -0.81, y0: SILL.y1, y1: 1.44 };
const JOISTS = [0.9, 2.5, 4.1, 5.7], JT = 0.19, JOIST_Z1 = 0.25;   // joists cut short, just past the batts
const JOIST_NOTCH = { y: 1.0, z: -0.17 };                 // below Y 1.0 the joists are cut back to Z -0.17, just in front of the pipe
const SUB = { y0: 1.44, y1: 1.54 };
const PLATE_Y1 = 1.73, TOP = 1.86;
const STUD = { z0: -1.0, z1: -0.3 };
const DRY = { z0: -0.3, z1: -0.24 };
const SHEATH = { z0: -1.055, z1: -1.0, y0: GAP };
const SIDING = { z0: -1.16, z1: -1.07, y0: 0.12 };
const BATT = { z0: -0.21, z1: 0.22, y0: 0.3, y1: 1.44, shortY0: 1.0 };
const COLD = { x0: 2.68, x1: 3.92 };                       // the middle bay's stretch with no gasket
// the pipe
const YP = 0.66, ZP = -0.36, RO = 0.12, BEND = 0.16;
const RI = { copper: 0.1087, pex: 0.0928 };                 // inside / outside as for 15.9 mm pipe: 14.4 mm copper, 12.3 mm PEX
const BIB = { z0: -0.52, seat: -0.56, z1: -1.16, rO: 0.14, rI: 0.122, head: -1.48 };
const OPEN_X1 = 6.25;                                     // the pipe is drawn cut open from the bib to here
const ICE = { x0: 2.82, x1: 3.78 };
const SWELL = { x0: 1.42, x1: 1.98 };                      // where the pipe splits (copper) or swells (PEX)
const TEE_X = 0.5, VALVE_X = 4.9, MAIN_X = 6.6, DROP_Z = 0.3;
const TAP_Y = -1.0, TUB = { x0: 0.06, x1: 1.0, z0: 0.18, z1: 1.02, top: -1.38, bot: -1.82 };
const METER = { y0: -1.32, y1: -0.9 }, MAINV = { y0: -1.98, y1: -1.72 };

const COLOUR = {
  soil: 0xa08e79, snow: 0xf3f6f9, concrete: 0xd9d6ce, wood: 0xdcc296, woodDark: 0xcdb083, gasket: 0x8fb0c4,
  batt: 0xf0d595, drywall: 0xeeece6, siding: 0xc5ccc4, copper: 0xc5793f, pex: 0xf2f0e9, brass: 0xc9a043,
  handle: 0xcf4a35, chrome: 0xc4c8cd, tub: 0xc9d1d8, hose: 0x4f9a4c, ice: 0xeaf6ff, trapped: 0xf2b632,
  gapDark: 0x2a2730, splitDark: 0x221e1c,
};
const AIR_LIGHT = 0x14a879;                              // outdoor air, deepened for the light theme
const LEAK = FLOW.drain;

// Camera presets: azimuth from straight into the wall (+Z) round toward the section side (-X), and elevation, both
// in degrees. The camera is orthographic, so presets only re-aim; the target sits a little below the middle of the
// drawing, which keeps it clear of the narration panel.
const TARGET = [3.4, -1.45, -0.3];
function view(az, el, target = TARGET) {
  const a = (az * Math.PI) / 180, e = (el * Math.PI) / 180, D = 16;
  return { position: [target[0] - D * Math.sin(a) * Math.cos(e), target[1] + D * Math.sin(e), target[2] + D * Math.cos(a) * Math.cos(e)], target, zoom: 1.0 };
}
const CAMERA_PRESETS = {
  hero: view(48, 12),
  draft: view(40, 9),
  layers: view(45, 12),
  freeze: view(38, 9),
  pressure: view(36, 11),
  thaw: view(44, 14),
  problems: view(60, 10),
  tryit: view(44, 11, [2.9, -1.45, -0.3]),   // shifted so the challenge card has room on the left
};

/* ------------------------------------------------------------------ materials and section shading */

// natural colours (soil, concrete, wood, insulation) that keep their hue when another part is in focus
function natural(hex, o = {}) {
  const m = new THREE.MeshStandardMaterial({ color: hex, roughness: 0.9, metalness: 0, polygonOffset: true, polygonOffsetFactor: 1, polygonOffsetUnits: 1, ...o });
  m.userData.lockColor = true;
  return m;
}
function block(x0, x1, y0, y1, z0, z1, mat, edge = 30) {
  const m = new THREE.Mesh(new THREE.BoxGeometry(x1 - x0, y1 - y0, z1 - z0), mat);
  m.position.set((x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2);
  m.castShadow = true; m.receiveShadow = true;
  addArchitecturalEdges(m, edge);
  return m;
}

// Section shading for the cut faces, drawn on small canvases the way an architect hatches a cut drawing.
const SECTION = {
  concrete: { base: "#dedad2", ink: "#9c978d", scale: 0.6 },
  soil: { base: "#a8957f", ink: "#73614d", scale: 0.5 },
  wood: { base: "#dcc296", ink: "#a98657", scale: 0.35 },
  batt: { base: "#f2d89c", ink: "#c09a4a", scale: 0.4 },
  gypsum: { base: "#eeece6", ink: "#b2ada3", scale: 0.25 },
  gasket: { base: "#93b3c6", ink: "#5f8296", scale: 0.12 },
  snow: { base: "#f4f7fa", ink: "#c3ced8", scale: 0.5 },
  siding: { base: "#c9d0c8", ink: "#8d968c", scale: 0.2 },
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
  if (kind === "concrete" || kind === "gypsum") {
    for (let i = 0; i < (kind === "concrete" ? 70 : 60); i++) { g.beginPath(); g.arc(rnd() * N, rnd() * N, 0.8 + rnd() * 1.1, 0, Math.PI * 2); g.fill(); }
    if (kind === "concrete") for (let i = 0; i < 9; i++) {
      const x = rnd() * N, y = rnd() * N, r = 3 + rnd() * 3, a = rnd() * 6;
      g.beginPath(); for (let k = 0; k < 3; k++) g.lineTo(x + r * Math.cos(a + k * 2.1), y + r * Math.sin(a + k * 2.1)); g.closePath(); g.stroke();
    }
  } else if (kind === "soil") {
    for (let x = -N; x < N * 2; x += 18) { g.beginPath(); g.moveTo(x, N); g.lineTo(x + N, 0); g.stroke(); }
    for (let i = 0; i < 40; i++) { g.beginPath(); g.arc(rnd() * N, rnd() * N, 1.1, 0, Math.PI * 2); g.fill(); }
  } else if (kind === "wood") {
    // sawn lumber in section: fine growth rings
    g.lineWidth = 1.2;
    for (let k = 0; k < 7; k++) { g.beginPath(); g.arc(N * 0.15, N * 1.1, 22 + k * 19, 0, Math.PI * 2); g.stroke(); }
  } else if (kind === "batt") {
    // batt insulation: the loose loops architects use for it
    g.lineWidth = 2;
    g.beginPath();
    for (let k = 0; k <= 64; k++) {
      const t = k / 64, a = t * Math.PI * 8;
      g.lineTo(t * N + Math.sin(a) * 6, N / 2 + Math.cos(a) * N * 0.36);
    }
    g.stroke();
  } else if (kind === "gasket") {
    for (let i = 0; i < 50; i++) { g.beginPath(); g.arc(rnd() * N, rnd() * N, 2 + rnd() * 2, 0, Math.PI * 2); g.stroke(); }
  } else if (kind === "snow") {
    for (let i = 0; i < 30; i++) { g.beginPath(); g.arc(rnd() * N, rnd() * N, 1.3, 0, Math.PI * 2); g.fill(); }
  } else if (kind === "siding") {
    for (let y = 0; y < N; y += 32) { g.beginPath(); g.moveTo(0, y); g.lineTo(N, y + 10); g.stroke(); }
  }
  const t = new THREE.CanvasTexture(c);
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.colorSpace = THREE.SRGBColorSpace;
  t.repeat.set(1 / S.scale, 1 / S.scale);
  return (hatchCache[kind] = t);
}
const sectionMats = {};
function sectionMaterial(kind, lock = true) {
  const key = kind + (lock ? "" : "-tint");
  if (sectionMats[key]) return sectionMats[key];
  const t = hatchTexture(kind);
  const m = new THREE.MeshStandardMaterial({ color: t ? 0xffffff : new THREE.Color(SECTION[kind].base).getHex(), map: t, roughness: 0.95, metalness: 0, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2 });
  m.userData.lockColor = lock;
  return (sectionMats[key] = m);
}
// A section face. side "x": in the plane X 0, facing -X, corners [z, y]. side "z": in the plane Z = at, facing
// +Z, corners [x, y]. side "y": in the plane Y = at, facing +Y, corners [x, z]. Texture coordinates are in world
// units, so neighbouring faces line up.
function cutFace(pts, kind, side = "x", at = 0, lock = true) {
  const flip = side === "y";
  const g = new THREE.ShapeGeometry(new THREE.Shape(pts.map(([a, b]) => new THREE.Vector2(a, flip ? -b : b))));
  if (side === "x") { g.rotateY(-Math.PI / 2); g.translate(-0.003, 0, 0); }
  else if (side === "z") g.translate(0, 0, at + 0.003);
  else { g.rotateX(-Math.PI / 2); g.translate(0, at + 0.003, 0); }
  const m = new THREE.Mesh(g, sectionMaterial(kind, lock));
  m.receiveShadow = true;
  return m;
}
const rect = (a0, a1, b0, b1) => [[a0, b0], [a1, b0], [a1, b1], [a0, b1]];
// a rectangle on the X 0 face with the bib's hole taken out of it: two rectangles
const aroundBib = (z0, z1, y0, y1) => [rect(z0, z1, y0, YP - BIB.rO), rect(z0, z1, YP + BIB.rO, y1)];

// A board running along the wall (rim joist, sheathing, siding), thickness along Z, with a half-round notch at
// X 0 where the hose bib passes through it.
function boardWithNotch(y0, y1, z0, thick, mat) {
  const s = new THREE.Shape();
  s.moveTo(0, y0); s.lineTo(XR, y0); s.lineTo(XR, y1); s.lineTo(0, y1);
  s.lineTo(0, YP + BIB.rO + 0.004); s.absarc(0, YP, BIB.rO + 0.004, Math.PI / 2, -Math.PI / 2, true); s.closePath();
  const g = new THREE.ExtrudeGeometry(s, { depth: thick, bevelEnabled: false, curveSegments: 20 });
  g.translate(0, 0, z0);
  const m = new THREE.Mesh(g, mat);
  m.castShadow = true; m.receiveShadow = true;
  addArchitecturalEdges(m, 30);
  return m;
}

/* ------------------------------------------------------------------ pipes */

// straight runs joined by rounded corners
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
const samples = (pts, rad, n, d = [0, 0, 0]) => elbowPath(pts, rad).getSpacedPoints(n).map((v) => [v.x + d[0], v.y + d[1], v.z + d[2]]);

// Which side of a pipe is cut away: the room side (+Z) for a pipe along the wall, the section side (-X) for a
// pipe running out through the wall, and in between round a bend.
const cutSide = (t) => new THREE.Vector3(-Math.abs(t.z), 0, Math.abs(t.x)).normalize();

// The back half of a pipe, cut along its length: outer and inner walls, the two cut faces and both ends.
function halfTubeGeo(curve, rO, rI, n = 64, m = 14, radiusAt = () => 1) {
  const pos = [], idx = [];
  const C = [], A = [], B = [], K = [];
  for (let i = 0; i <= n; i++) {
    const u = i / n, c = curve.getPointAt(u), t = curve.getTangentAt(u);
    const cut = cutSide(t);
    const b = cut.clone().addScaledVector(t, -cut.dot(t)).normalize();   // toward the removed side
    const a = new THREE.Vector3().crossVectors(t, b).normalize();       // across the cut
    C.push(c); A.push(a); B.push(b); K.push(radiusAt(u));
  }
  const ring = (i, r, j) => {
    const phi = (j / m) * Math.PI;
    return C[i].clone().addScaledVector(A[i], r * K[i] * Math.cos(phi)).addScaledVector(B[i], -r * K[i] * Math.sin(phi));
  };
  const grid = (fn, rows, cols) => {
    const start = pos.length / 3;
    for (let i = 0; i <= rows; i++) for (let j = 0; j <= cols; j++) { const p = fn(i, j); pos.push(p.x, p.y, p.z); }
    for (let i = 0; i < rows; i++) for (let j = 0; j < cols; j++) {
      const p = start + i * (cols + 1) + j, q = p + cols + 1;
      idx.push(p, q, p + 1, p + 1, q, q + 1);
    }
  };
  grid((i, j) => ring(i, rO, j), n, m);
  grid((i, j) => ring(i, rI, j), n, m);
  [0, m].forEach((j) => grid((i, k) => ring(i, k ? rO : rI, j), n, 1));
  [0, n].forEach((i) => grid((k, j) => ring(i, k ? rO : rI, j), 1, m));
  const g = new THREE.BufferGeometry();
  g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3));
  g.setIndex(idx);
  g.computeVertexNormals();
  return g;
}
// the water seen at the cut: a flat strip across the inside of the pipe, just on the open side of the middle
function waterStripGeo(curve, halfW, n = 48) {
  const pos = [], idx = [];
  for (let i = 0; i <= n; i++) {
    const u = i / n, c = curve.getPointAt(u), t = curve.getTangentAt(u);
    const cut = cutSide(t);
    const b = cut.clone().addScaledVector(t, -cut.dot(t)).normalize();
    const a = new THREE.Vector3().crossVectors(t, b).normalize();
    const p0 = c.clone().addScaledVector(a, -halfW).addScaledVector(b, 0.004);
    const p1 = c.clone().addScaledVector(a, halfW).addScaledVector(b, 0.004);
    pos.push(p0.x, p0.y, p0.z, p1.x, p1.y, p1.z);
    if (i < n) { const k = i * 2; idx.push(k, k + 2, k + 1, k + 1, k + 2, k + 3); }
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3));
  g.setIndex(idx);
  return g;
}
const tubeGeo = (pts, r, rad = 0.12, radial = 16) => {
  const path = elbowPath(pts, rad);
  return new THREE.TubeGeometry(path, Math.max(12, Math.round(path.getLength() * 24)), r, radial, false);
};
const basic = (hex, o = {}) => new THREE.MeshBasicMaterial({ color: hex, side: THREE.DoubleSide, ...o });

export function mount(canvas, ctx = {}) {
  const stage = createStudioStage(canvas, {
    theme: ctx.theme === "dark" ? "dark" : "light",
    frustumSize: 9.1,
    cameraPresets: CAMERA_PRESETS,
    initialCamera: "hero",
    pixelRatioCap: 2,
  });
  stage.root.add(baseMount({ y: SOIL_BOT - 0.02, radius: 6.5 }));
  let theme = ctx.theme === "dark" ? "dark" : "light";

  /* ---------------------------------------------------------------- the ground: soil and snow outside, soil under the floor */
  const ground = new THREE.Group(); ground.name = "part_ground";
  {
    const soilMat = natural(COLOUR.soil);
    ground.add(block(0, XR, SOIL_BOT, GRADE, SOIL_Z0, FWALL.z0, soilMat));
    ground.add(block(0, XR, SOIL_BOT, SLAB_BOT, FOOT.z1, SLAB_Z1, soilMat));
    ground.add(block(0, XR, GRADE, GRADE + SNOW, SOIL_Z0, FWALL.z0, natural(COLOUR.snow)));
    ground.add(cutFace([[SOIL_Z0, SOIL_BOT], [FOOT.z0, SOIL_BOT], [FOOT.z0, SLAB_BOT], [FWALL.z0, SLAB_BOT], [FWALL.z0, GRADE], [SOIL_Z0, GRADE]], "soil"));
    ground.add(cutFace(rect(FOOT.z1, SLAB_Z1, SOIL_BOT, SLAB_BOT), "soil"));
    ground.add(cutFace(rect(SOIL_Z0, FWALL.z0, GRADE, GRADE + SNOW), "snow"));
    ground.add(cutFace(rect(0, XR, SOIL_BOT, SLAB_BOT), "soil", "z", SLAB_Z1));
  }
  stage.registerPart("ground", ground, { anchor: [0, -1.7, -1.6], accent: "gold" });

  /* ---------------------------------------------------------------- foundation wall, footing and basement floor */
  const foundation = new THREE.Group(); foundation.name = "part_foundation";
  {
    const conc = natural(COLOUR.concrete);
    foundation.add(block(0, XR, SLAB_BOT, 0, FWALL.z0, FWALL.z1, conc));
    foundation.add(block(0, XR, SOIL_BOT, SLAB_BOT, FOOT.z0, FOOT.z1, conc));
    foundation.add(block(0, XR, SLAB_BOT, FLOOR_Y, FWALL.z1, SLAB_Z1, conc));
    foundation.add(cutFace(rect(FWALL.z0, FWALL.z1, SLAB_BOT, 0), "concrete"));
    foundation.add(cutFace(rect(FOOT.z0, FOOT.z1, SOIL_BOT, SLAB_BOT), "concrete"));
    foundation.add(cutFace(rect(FWALL.z1, SLAB_Z1, SLAB_BOT, FLOOR_Y), "concrete"));
    foundation.add(cutFace(rect(0, XR, SLAB_BOT, FLOOR_Y), "concrete", "z", SLAB_Z1));
  }
  stage.registerPart("foundation", foundation, { anchor: [4.8, -1.0, 0.002], accent: "cobalt" });

  /* ---------------------------------------------------------------- sill plate, sill gasket, and the gap in the middle bay */
  const sill = new THREE.Group(); sill.name = "part_sill";
  {
    const wood = natural(COLOUR.woodDark);
    sill.add(block(0, XR, SILL.y0, SILL.y1, SILL.z0, SILL.z1, wood));
    const gasket = natural(COLOUR.gasket);
    sill.add(block(0, COLD.x0, 0, GAP, SILL.z0 + 0.02, SILL.z1 - 0.02, gasket));
    sill.add(block(COLD.x1, XR, 0, GAP, SILL.z0 + 0.02, SILL.z1 - 0.02, gasket));
    // the gap: dark, so it reads as an opening in both themes
    const gap = new THREE.Mesh(new THREE.BoxGeometry(COLD.x1 - COLD.x0, GAP * 0.8, SILL.z1 - SILL.z0 - 0.02), basic(COLOUR.gapDark));
    gap.position.set((COLD.x0 + COLD.x1) / 2, GAP / 2, (SILL.z0 + SILL.z1) / 2);
    gap.userData.keepDark = true;
    sill.add(gap);
    sill.add(cutFace(rect(SILL.z0, SILL.z1, SILL.y0, SILL.y1), "wood"));
    sill.add(cutFace(rect(SILL.z0 + 0.02, SILL.z1 - 0.02, 0, GAP), "gasket"));
  }
  stage.registerPart("sill", sill, { anchor: [3.3, GAP / 2, SILL.z1 - 0.008], accent: "orange" });

  /* ---------------------------------------------------------------- rim joist */
  const rim = new THREE.Group(); rim.name = "part_rim";
  {
    const wood = natural(COLOUR.wood);
    rim.add(boardWithNotch(RIM.y0, RIM.y1, RIM.z0, RIM.z1 - RIM.z0, wood));
    aroundBib(RIM.z0, RIM.z1, RIM.y0, RIM.y1).forEach((r) => rim.add(cutFace(r, "wood")));
  }
  stage.registerPart("rim", rim, { anchor: [0, 1.15, -0.9], accent: "orange" });

  /* ---------------------------------------------------------------- floor joists, subfloor and the wall above */
  const framing = new THREE.Group(); framing.name = "part_framing";
  {
    const wood = natural(COLOUR.wood);
    // Each joist is cut back below the batts' bottom edge to just in front of the pipe (a broken-out section),
    // so the pipe can be followed through the joist holes from bay to bay. The cut faces are shaded.
    const geos = [];
    for (const x of JOISTS) {
      geos.push(new THREE.BoxGeometry(JT, RIM.y1 - JOIST_NOTCH.y, JOIST_Z1 - RIM.z1).translate(x, (JOIST_NOTCH.y + RIM.y1) / 2, (RIM.z1 + JOIST_Z1) / 2));
      geos.push(new THREE.BoxGeometry(JT, JOIST_NOTCH.y - RIM.y0, JOIST_NOTCH.z - RIM.z1).translate(x, (RIM.y0 + JOIST_NOTCH.y) / 2, (RIM.z1 + JOIST_NOTCH.z) / 2));
    }
    const joists = new THREE.Mesh(mergeGeometries(geos), wood);
    joists.castShadow = true; joists.receiveShadow = true;
    addArchitecturalEdges(joists, 30);
    framing.add(joists);
    JOISTS.forEach((x) => {
      framing.add(cutFace(rect(x - JT / 2, x + JT / 2, JOIST_NOTCH.y, RIM.y1), "wood", "z", JOIST_Z1));
      framing.add(cutFace(rect(x - JT / 2, x + JT / 2, RIM.y0, JOIST_NOTCH.y), "wood", "z", JOIST_NOTCH.z));
    });
    framing.add(block(0, XR, SUB.y0, SUB.y1, FWALL.z0, JOIST_Z1, natural(COLOUR.woodDark)));
    framing.add(cutFace(rect(FWALL.z0, JOIST_Z1, SUB.y0, SUB.y1), "wood"));
    framing.add(cutFace(rect(0, XR, SUB.y0, SUB.y1), "wood", "z", JOIST_Z1));
  }
  stage.registerPart("framing", framing, { anchor: [JOISTS[2], 1.2, JOIST_Z1 + 0.003], accent: "gold" });

  const wall = new THREE.Group(); wall.name = "part_wall";
  {
    wall.add(block(0, XR, SUB.y1, PLATE_Y1, STUD.z0, STUD.z1, natural(COLOUR.woodDark)));
    wall.add(block(0, XR, PLATE_Y1, TOP, STUD.z0, STUD.z1, natural(COLOUR.batt)));
    wall.add(block(0, XR, SUB.y1, TOP, DRY.z0, DRY.z1, natural(COLOUR.drywall)));
    wall.add(boardWithNotch(SHEATH.y0, TOP, SHEATH.z0, SHEATH.z1 - SHEATH.z0, natural(COLOUR.woodDark)));
    wall.add(boardWithNotch(SIDING.y0, TOP, SIDING.z0, SIDING.z1 - SIDING.z0, natural(COLOUR.siding)));
    wall.add(cutFace(rect(STUD.z0, STUD.z1, SUB.y1, PLATE_Y1), "wood"));
    wall.add(cutFace(rect(STUD.z0, STUD.z1, PLATE_Y1, TOP), "batt"));
    wall.add(cutFace(rect(DRY.z0, DRY.z1, SUB.y1, TOP), "gypsum"));
    aroundBib(SHEATH.z0, SHEATH.z1, SHEATH.y0, TOP).forEach((r) => wall.add(cutFace(r, "wood")));
    aroundBib(SIDING.z0, SIDING.z1, SIDING.y0, TOP).forEach((r) => wall.add(cutFace(r, "siding")));
    // the top of the drawing is cut too
    wall.add(cutFace(rect(0, XR, STUD.z0, STUD.z1), "batt", "y", TOP));
    wall.add(cutFace(rect(0, XR, DRY.z0, DRY.z1), "gypsum", "y", TOP));
    wall.add(cutFace(rect(0, XR, SHEATH.z0, SHEATH.z1), "wood", "y", TOP));
    wall.add(cutFace(rect(0, XR, SIDING.z0, SIDING.z1), "siding", "y", TOP));
  }
  stage.registerPart("wall", wall, { anchor: [5.2, 1.75, DRY.z1 + 0.002], accent: "gold" });

  /* ---------------------------------------------------------------- batts of insulation in the bays, in front of the pipe */
  const batts = new THREE.Group(); batts.name = "part_batts";
  {
    // see-through, so the pipe behind them can be followed; the cut face at the section stays solid
    const mat = natural(COLOUR.batt, { roughness: 1, transparent: true, opacity: 0.34, depthWrite: false });
    const bays = [[0, JOISTS[0] - JT / 2], [JOISTS[0] + JT / 2, JOISTS[1] - JT / 2], [JOISTS[1] + JT / 2, JOISTS[2] - JT / 2], [JOISTS[2] + JT / 2, JOISTS[3] - JT / 2], [JOISTS[3] + JT / 2, XR]];
    bays.forEach(([x0, x1], i) => {
      // the middle bay's batt is too short: it hangs from the subfloor and leaves the pipe in the draft
      const y0 = i === 2 ? BATT.shortY0 : BATT.y0;
      batts.add(block(x0 + 0.01, x1 - 0.01, y0, BATT.y1 - 0.005, BATT.z0, BATT.z1, mat, 40));
    });
    batts.add(cutFace(rect(BATT.z0, BATT.z1, BATT.y0, BATT.y1 - 0.005), "batt"));
  }
  stage.registerPart("batts", batts, { anchor: [1.7, 0.95, BATT.z1 + 0.002], accent: "orange" });

  /* ---------------------------------------------------------------- the pipe */
  // Built for both variants; the scene shows the copper or the PEX set.
  const pipe = new THREE.Group(); pipe.name = "part_pipe";
  const waterMat = basic(FLOW.coldWater);
  const trappedMat = basic(FLOW.coldWater);             // water between the ice and the closed taps; gold when shown under pressure
  const pipeSets = {};
  const swells = {};
  const splitPieces = [];
  for (const kind of ["copper", "pex"]) {
    const set = new THREE.Group();
    const mat = new THREE.MeshStandardMaterial({ color: kind === "copper" ? COLOUR.copper : COLOUR.pex, roughness: kind === "copper" ? 0.4 : 0.55, metalness: kind === "copper" ? 0.35 : 0.02, side: THREE.DoubleSide });
    mat.userData.lockColor = true;                     // keeps its copper or white colour, so the two pipes stay distinct in focus
    const rI = RI[kind];
    const half = (curve, n = 64, radiusAt) => { const m = new THREE.Mesh(halfTubeGeo(curve, RO, rI, n, 14, radiusAt), mat); m.castShadow = true; m.receiveShadow = true; return m; };
    // cut open: from the bib's inlet round the bend and along the rim to the swell, the swell itself, then on
    const left = elbowPath([[0, YP, BIB.z0 + 0.02], [0, YP, ZP], [SWELL.x0, YP, ZP]], BEND);
    set.add(half(left, 60));
    const swellCurve = new THREE.LineCurve3(new THREE.Vector3(-(SWELL.x1 - SWELL.x0) / 2, 0, 0), new THREE.Vector3((SWELL.x1 - SWELL.x0) / 2, 0, 0));
    const swell = new THREE.Group();
    // a short piece drawn whole, not cut open, so the split in its front can be seen
    const whole = new THREE.Mesh(new THREE.CylinderGeometry(RO, RO, SWELL.x1 - SWELL.x0, 32, 1, true).rotateZ(Math.PI / 2), mat);
    whole.castShadow = true;
    swell.add(whole);
    swell.position.set((SWELL.x0 + SWELL.x1) / 2, YP, ZP);
    set.add(swell);
    swells[kind] = swell;
    set.add(half(new THREE.LineCurve3(new THREE.Vector3(SWELL.x1, YP, ZP), new THREE.Vector3(OPEN_X1, YP, ZP)), 40));
    // whole pipe from the coupling at the end of the cut-open part to the main, and the branch to the laundry tap
    const wholeMat = mat;
    const right = new THREE.Mesh(tubeGeo([[OPEN_X1, YP, ZP], [MAIN_X, YP, ZP], [MAIN_X, YP, DROP_Z], [MAIN_X, FLOOR_Y - 0.05, DROP_Z]], RO, 0.16), wholeMat);
    const branch = new THREE.Mesh(tubeGeo([[TEE_X, YP, ZP + RO * 0.5], [TEE_X, YP, DROP_Z], [TEE_X, TAP_Y, DROP_Z]], RO, 0.16), wholeMat);
    [right, branch].forEach((m) => { m.castShadow = true; set.add(m); });
    // water inside, seen at the cut
    set.add(new THREE.Mesh(waterStripGeo(elbowPath([[0, YP, BIB.seat], [0, YP, ZP], [SWELL.x0, YP, ZP]], BEND), rI - 0.004, 60), trappedMat));
    set.add(new THREE.Mesh(waterStripGeo(new THREE.LineCurve3(new THREE.Vector3(SWELL.x1, YP, ZP), new THREE.Vector3(ICE.x0, YP, ZP)), rI - 0.004, 4), trappedMat));
    set.add(new THREE.Mesh(waterStripGeo(new THREE.LineCurve3(new THREE.Vector3(ICE.x0, YP, ZP), new THREE.Vector3(OPEN_X1, YP, ZP)), rI - 0.004, 4), waterMat));
    // fittings: copper has soldered couplings; PEX has brass crimp fittings
    const fitMat = kind === "copper" ? mat : new THREE.MeshStandardMaterial({ color: COLOUR.brass, roughness: 0.35, metalness: 0.5 });
    fitMat.userData.lockColor = true;
    const ringAt = (x, y, z, axis, r = RO + 0.022, len = 0.12) => {
      const g = new THREE.CylinderGeometry(r, r, len, 24);
      if (axis === "x") g.rotateZ(Math.PI / 2);
      if (axis === "z") g.rotateX(Math.PI / 2);
      const m = new THREE.Mesh(g, fitMat); m.position.set(x, y, z); m.castShadow = true; set.add(m);
    };
    ringAt(OPEN_X1, YP, ZP, "x");                                   // coupling where the cut-open part ends
    ringAt(TEE_X, YP, ZP, "x", RO + 0.026, 0.24);                   // the tee
    ringAt(TEE_X, YP, ZP + 0.16, "z", RO + 0.022, 0.1);             // its branch
    ringAt(MAIN_X, FLOOR_Y + 0.02, DROP_Z, "y", RO + 0.05, 0.04);   // collar where the service pipe comes up through the floor
    pipe.add(set);
    pipeSets[kind] = set;
    splitPieces.push(set);
  }
  // pipe straps holding the drops to the foundation wall
  {
    const strapMat = new THREE.MeshStandardMaterial({ color: 0x8d8f93, roughness: 0.5, metalness: 0.4 });
    strapMat.userData.lockColor = true;
    for (const [x, y] of [[TEE_X, -0.45], [MAIN_X, -0.45], [MAIN_X, -2.2]]) {
      const s = new THREE.Mesh(new THREE.TorusGeometry(RO + 0.012, 0.012, 8, 24, Math.PI).rotateX(Math.PI / 2).rotateY(Math.PI), strapMat);
      s.position.set(x, y, DROP_Z);
      pipe.add(s);
      const leg = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.03, DROP_Z), strapMat);
      leg.position.set(x, y, DROP_Z / 2 - 0.02);
      pipe.add(leg);
    }
  }
  stage.registerPart("pipe", pipe, { anchor: [3.9, YP - RO + 0.004, ZP], accent: "orange" });

  /* ---------------------------------------------------------------- inside shutoff valve */
  const shutoff = new THREE.Group(); shutoff.name = "part_shutoff";
  {
    const brass = new THREE.MeshStandardMaterial({ color: COLOUR.brass, roughness: 0.35, metalness: 0.5 });
    brass.userData.lockColor = true;
    const body = new THREE.Mesh(new THREE.CylinderGeometry(0.13, 0.13, 0.34, 24).rotateZ(Math.PI / 2), brass);
    body.position.set(VALVE_X, YP, ZP);
    const ball = new THREE.Mesh(new THREE.SphereGeometry(0.16, 24, 16), brass);
    ball.position.set(VALVE_X, YP, ZP);
    const stem = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.03, 0.16, 12), brass);
    stem.position.set(VALVE_X, YP + 0.22, ZP);
    const lever = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.05, 0.08), new THREE.MeshStandardMaterial({ color: COLOUR.handle, roughness: 0.5 }));
    lever.position.set(VALVE_X + 0.13, YP + 0.31, ZP);   // lever along the pipe: open
    [body, ball, stem, lever].forEach((m) => { m.castShadow = true; shutoff.add(m); });
  }
  stage.registerPart("shutoff", shutoff, { anchor: [VALVE_X, YP + 0.06, ZP + 0.15], accent: "orange" });

  /* ---------------------------------------------------------------- frost-free hose bib, cut in half by the section */
  const bib = new THREE.Group(); bib.name = "part_bib";
  {
    const brass = new THREE.MeshStandardMaterial({ color: COLOUR.brass, roughness: 0.35, metalness: 0.5, side: THREE.DoubleSide });
    brass.userData.lockColor = true;                      // stays brass in every step, in focus or not
    const barrel = new THREE.Mesh(halfTubeGeo(new THREE.LineCurve3(new THREE.Vector3(0, YP, BIB.z0), new THREE.Vector3(0, YP, BIB.z1)), BIB.rO, BIB.rI, 24), brass);
    bib.add(barrel);
    // the inlet where the supply pipe is soldered or crimped on, with the valve seat just inside it
    bib.add(new THREE.Mesh(halfTubeGeo(new THREE.LineCurve3(new THREE.Vector3(0, YP, BIB.z0 + 0.05), new THREE.Vector3(0, YP, BIB.z0 - 0.03)), BIB.rO + 0.02, RO - 0.004, 8), brass));
    const washer = new THREE.Mesh(new THREE.CylinderGeometry(BIB.rI, BIB.rI, 0.03, 24, 1, false, 0, Math.PI).rotateX(Math.PI / 2), basic(0x3a3633));
    washer.position.set(0, YP, BIB.seat - 0.015);
    washer.userData.keepDark = true;
    bib.add(washer);
    // the long stem from the handle outside to the seat inside
    const stem = new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.022, BIB.seat - 0.03 - BIB.head, 10).rotateX(Math.PI / 2), new THREE.MeshStandardMaterial({ color: 0x9b9991, roughness: 0.4, metalness: 0.5 }));
    stem.position.set(0.012, YP, (BIB.seat - 0.03 + BIB.head) / 2);
    bib.add(stem);
    // outside: flange on the siding, the head, the spout pointing down and the handle
    const flange = new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.2, 0.03, 32, 1, false, 0, Math.PI).rotateX(Math.PI / 2), brass);
    flange.position.set(0, YP, BIB.z1 - 0.015);
    const head = new THREE.Mesh(new THREE.CylinderGeometry(0.13, 0.13, 0.26, 28, 1, false, 0, Math.PI).rotateX(Math.PI / 2), brass);
    head.position.set(0, YP, BIB.z1 - 0.16);
    const spout = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.07, 0.24, 20, 1, false, Math.PI / 2, Math.PI), brass);
    spout.position.set(0, YP - 0.2, BIB.z1 - 0.2);
    const handle = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.16, 0.04, 28, 1, false, 0, Math.PI).rotateX(Math.PI / 2), new THREE.MeshStandardMaterial({ color: COLOUR.handle, roughness: 0.5, side: THREE.DoubleSide }));
    handle.position.set(0, YP, BIB.head);
    [flange, head, spout, handle].forEach((m) => { m.castShadow = true; bib.add(m); });
  }
  stage.registerPart("bib", bib, { anchor: [0, YP + 0.14, BIB.z1 - 0.18], accent: "orange" });

  /* ---------------------------------------------------------------- laundry tap and tub */
  const tap = new THREE.Group(); tap.name = "part_tap";
  {
    const chrome = new THREE.MeshStandardMaterial({ color: COLOUR.chrome, roughness: 0.25, metalness: 0.7 });
    const body = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.1, 0.3, 20).rotateX(Math.PI / 2), chrome);
    body.position.set(TEE_X, TAP_Y, DROP_Z + 0.1);
    const spout = new THREE.Mesh(tubeGeo([[TEE_X, TAP_Y, DROP_Z + 0.2], [TEE_X, TAP_Y, DROP_Z + 0.42], [TEE_X, TAP_Y - 0.22, DROP_Z + 0.42]], 0.045, 0.1, 12), chrome);
    const handle = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.18, 0.06), new THREE.MeshStandardMaterial({ color: COLOUR.handle, roughness: 0.5 }));
    handle.position.set(TEE_X, TAP_Y + 0.17, DROP_Z + 0.1);
    [body, spout, handle].forEach((m) => { m.castShadow = true; tap.add(m); });
    // the tub: a basin on four legs
    const tubMat = natural(COLOUR.tub, { roughness: 0.6 });
    const T = TUB, w = 0.05;
    tap.add(block(T.x0, T.x1, T.bot, T.bot + w, T.z0, T.z1, tubMat));
    tap.add(block(T.x0, T.x1, T.bot, T.top, T.z0, T.z0 + w, tubMat));
    tap.add(block(T.x0, T.x1, T.bot, T.top, T.z1 - w, T.z1, tubMat));
    tap.add(block(T.x0, T.x0 + w, T.bot, T.top, T.z0, T.z1, tubMat));
    tap.add(block(T.x1 - w, T.x1, T.bot, T.top, T.z0, T.z1, tubMat));
    const legGeo = new THREE.CylinderGeometry(0.03, 0.03, T.bot - FLOOR_Y, 10);
    for (const [x, z] of [[T.x0 + 0.08, T.z0 + 0.08], [T.x1 - 0.08, T.z0 + 0.08], [T.x0 + 0.08, T.z1 - 0.08], [T.x1 - 0.08, T.z1 - 0.08]]) {
      const leg = new THREE.Mesh(legGeo, tubMat); leg.position.set(x, (T.bot + FLOOR_Y) / 2, z); tap.add(leg);
    }
  }
  stage.registerPart("tap", tap, { anchor: [TEE_X + 0.1, TAP_Y + 0.02, DROP_Z + 0.2], accent: "orange" });

  /* ---------------------------------------------------------------- main shutoff valve and water meter */
  const main = new THREE.Group(); main.name = "part_main";
  {
    const brass = new THREE.MeshStandardMaterial({ color: COLOUR.brass, roughness: 0.35, metalness: 0.5 });
    brass.userData.lockColor = true;
    const valve = new THREE.Mesh(new THREE.CylinderGeometry(0.13, 0.13, MAINV.y1 - MAINV.y0, 24), brass);
    valve.position.set(MAIN_X, (MAINV.y0 + MAINV.y1) / 2, DROP_Z);
    const lever = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.4, 0.07), new THREE.MeshStandardMaterial({ color: COLOUR.handle, roughness: 0.5 }));
    lever.position.set(MAIN_X, (MAINV.y0 + MAINV.y1) / 2 + 0.12, DROP_Z + 0.2);
    // the water meter: a cast body in the riser with a coupling nut at each end, and a round register on the
    // room side with a dial face behind a rim, so it reads as a meter and not a clamp
    const MY = (METER.y0 + METER.y1) / 2;
    const bronze = new THREE.MeshStandardMaterial({ color: 0xa9865a, roughness: 0.45, metalness: 0.45 });
    bronze.userData.lockColor = true;
    const meter = new THREE.Mesh(new THREE.CylinderGeometry(0.17, 0.17, METER.y1 - METER.y0 - 0.1, 28), bronze);
    meter.position.set(MAIN_X, MY, DROP_Z);
    const nutGeo = new THREE.CylinderGeometry(0.16, 0.16, 0.07, 6);
    const nuts = [METER.y0 + 0.02, METER.y1 - 0.02].map((y) => { const n = new THREE.Mesh(nutGeo, brass); n.position.set(MAIN_X, y, DROP_Z); return n; });
    const lid = new THREE.MeshStandardMaterial({ color: 0x4d6f8f, roughness: 0.5, metalness: 0.1 });
    lid.userData.lockColor = true;
    const register = new THREE.Mesh(new THREE.CylinderGeometry(0.19, 0.19, 0.14, 32).rotateX(Math.PI / 2), lid);
    register.position.set(MAIN_X, MY, DROP_Z + 0.2);
    const bezel = new THREE.Mesh(new THREE.TorusGeometry(0.15, 0.02, 10, 32), lid);
    bezel.position.set(MAIN_X, MY, DROP_Z + 0.272);
    const dial = new THREE.Mesh(new THREE.CircleGeometry(0.15, 32), new THREE.MeshStandardMaterial({ color: 0xf4f2ea, roughness: 0.4 }));
    dial.position.set(MAIN_X, MY, DROP_Z + 0.272);
    const needle = new THREE.Mesh(new THREE.BoxGeometry(0.02, 0.11, 0.01), basic(0x2a2730));
    needle.position.set(MAIN_X + 0.02, MY + 0.03, DROP_Z + 0.28);
    needle.rotation.z = -0.6;
    needle.userData.keepDark = true;
    // small digit window under the needle
    const digits = new THREE.Mesh(new THREE.PlaneGeometry(0.14, 0.04), basic(0x2a2730));
    digits.position.set(MAIN_X, MY - 0.07, DROP_Z + 0.276);
    digits.userData.keepDark = true;
    [valve, lever, meter, ...nuts, register, bezel, dial, needle, digits].forEach((m) => { m.castShadow = true; main.add(m); });
  }
  stage.registerPart("main", main, { anchor: [MAIN_X, (MAINV.y0 + MAINV.y1) / 2, DROP_Z + 0.131], accent: "orange" });

  /* ---------------------------------------------------------------- outdoor air through the gap */
  const draft = new THREE.Group(); draft.name = "part_draft";
  const DRAFT_X = [2.95, 3.3, 3.65];
  const draftCurves = DRAFT_X.map((x, i) => [
    [x, GRADE + SNOW + 0.25, -1.75], [x, -0.25, -1.12], [x, 0.0, -1.02], [x, GAP / 2, -0.85], [x, GAP / 2, -0.5],
    [x, GAP / 2 + 0.02, -0.26], [x, 0.3, -0.17], [x, 0.42, -0.5], [x, 0.62, -0.64 + i * 0.02], [x, 0.88, -0.56],
    [x, 0.95, -0.2], [x, 0.86, 0.3], [x, 0.66, 0.8],
  ]);
  const airRibbon = flowRibbon({ curves: draftCurves, radius: 0.032, color: FLOW.freshAir, speed: 0.45, particleCount: 30, opacity: 0.85 });
  draft.add(airRibbon.group);
  stage.registerPart("draft", draft, { anchor: [DRAFT_X[2], 0.92, -0.25], accent: "teal" });

  /* ---------------------------------------------------------------- the ice plug */
  const ice = new THREE.Group(); ice.name = "part_ice";
  const iceMat = basic(COLOUR.ice);
  const iceEdgeMat = new THREE.LineBasicMaterial({ color: 0x6f9bbd });
  let iceMesh = null, iceEdges = null, iceShown = -1, iceRadius = -1;
  function buildIce(norm, rI) {
    if (iceMesh) { ice.remove(iceMesh); iceMesh.geometry.dispose(); ice.remove(iceEdges); iceEdges.geometry.dispose(); }
    // ice grows in from the pipe wall, thickest in the middle of the cold stretch
    const L = ICE.x1 - ICE.x0, n = 40, top = [], bot = [];
    for (let i = 0; i <= n; i++) {
      const u = i / n, b = 0.6 + 0.8 * (1 - (2 * u - 1) ** 2);
      const th = Math.min(1, norm * b) * rI;
      top.push([ICE.x0 + u * L, rI - th]);
      bot.push([ICE.x0 + u * L, -rI + th]);
    }
    const shapeOf = (edge, outer) => new THREE.Shape([...edge.map(([x, y]) => new THREE.Vector2(x, y)), ...[...edge].reverse().map(([x]) => new THREE.Vector2(x, outer))]);
    const geo = mergeGeometries([new THREE.ShapeGeometry(shapeOf(top, rI)), new THREE.ShapeGeometry(shapeOf(bot, -rI))]);
    geo.translate(0, YP, ZP + 0.008);
    iceMesh = new THREE.Mesh(geo, iceMat);
    const line = new THREE.BufferGeometry().setFromPoints([...top, ...bot.reverse()].map(([x, y]) => new THREE.Vector3(x, y + YP, ZP + 0.01)));
    iceEdges = new THREE.Line(line, iceEdgeMat);
    ice.add(iceMesh, iceEdges);
  }
  buildIce(1, RI.copper);
  stage.registerPart("ice", ice, { anchor: [(ICE.x0 + ICE.x1) / 2, YP + 0.03, ZP + 0.012], accent: "cobalt" });

  /* ---------------------------------------------------------------- trapped water under pressure: a glow along the trapped stretch */
  const trapped = new THREE.Group(); trapped.name = "part_trapped";
  {
    const glowMat = basic(COLOUR.trapped, { transparent: true, opacity: 0.32, depthWrite: false });
    const along = [
      tubeGeo([[0, YP, BIB.seat], [0, YP, ZP], [ICE.x0, YP, ZP]], RO + 0.035, BEND, 16),
      tubeGeo([[TEE_X, YP, ZP + RO], [TEE_X, YP, DROP_Z], [TEE_X, TAP_Y, DROP_Z]], RO + 0.035, 0.16, 16),
    ];
    along.forEach((g) => { const m = new THREE.Mesh(g, glowMat); m.renderOrder = 6; trapped.add(m); });
  }
  stage.registerPart("trapped", trapped, { anchor: [TEE_X, -0.3, DROP_Z + RO + 0.04], accent: "gold" });

  /* ---------------------------------------------------------------- the split (copper) and the leak when it thaws */
  const split = new THREE.Group(); split.name = "part_split";
  const SPLIT_X = (SWELL.x0 + SWELL.x1) / 2;
  const tearMeshes = [];                                // copper splits; PEX only swells, so the tear is drawn only for copper
  {
    // a long tear in the back wall of the pipe, with its edges pushed outward
    const lens = new THREE.Shape();
    const len = 0.44, w = 0.05;
    lens.moveTo(-len / 2, 0);
    lens.quadraticCurveTo(0, w, len / 2, 0);
    lens.quadraticCurveTo(0, -w, -len / 2, 0);
    const tear = new THREE.Mesh(new THREE.ShapeGeometry(lens, 16), basic(COLOUR.splitDark));
    tear.position.set(SPLIT_X, YP + 0.01, ZP + RO + 0.004);
    tear.userData.keepDark = true;
    split.add(tear);
    const rimGlow = new THREE.Mesh(new THREE.ShapeGeometry(lens, 16), basic(0xe5484d, { transparent: true, opacity: 0.85 }));
    rimGlow.scale.set(1.12, 1.9, 1);
    rimGlow.position.set(SPLIT_X, YP + 0.01, ZP + RO + 0.002);
    split.add(rimGlow);
    tearMeshes.push(tear, rimGlow);
  }
  stage.registerPart("split", split, { anchor: [SPLIT_X + 0.1, YP + 0.035, ZP + RO + 0.008], accent: "ember" });

  const leak = new THREE.Group(); leak.name = "part_leak";
  // water from the main runs back through the melted plug and pours out of the split, onto the top of the
  // foundation wall, over its edge and down its face to the floor
  const FRONT = ZP + RO;
  const leakCurves = [
    [[OPEN_X1 - 0.1, YP, ZP + 0.02], [4.6, YP, ZP + 0.02], [ICE.x1, YP, ZP + 0.02], [2.4, YP, ZP + 0.02], [SWELL.x1 + 0.02, YP, ZP + 0.02], [SPLIT_X + 0.06, YP + 0.01, FRONT + 0.01],
      [SPLIT_X + 0.02, YP - 0.04, FRONT + 0.1], [SPLIT_X - 0.02, 0.3, FRONT + 0.14], [SPLIT_X - 0.04, 0.03, -0.06], [SPLIT_X - 0.05, 0.02, 0.03], [SPLIT_X - 0.05, -0.3, 0.045],
      [SPLIT_X - 0.05, -1.6, 0.045], [SPLIT_X - 0.05, FLOOR_Y + 0.05, 0.05], [SPLIT_X + 0.1, FLOOR_Y + 0.03, 0.45]],
    [[SPLIT_X - 0.1, YP + 0.01, FRONT + 0.01], [SPLIT_X - 0.14, YP - 0.06, FRONT + 0.12], [SPLIT_X - 0.16, 0.28, FRONT + 0.16], [SPLIT_X - 0.17, 0.03, -0.04], [SPLIT_X - 0.17, 0.02, 0.03],
      [SPLIT_X - 0.17, -0.5, 0.045], [SPLIT_X - 0.17, -1.9, 0.045], [SPLIT_X - 0.17, FLOOR_Y + 0.05, 0.05], [SPLIT_X - 0.3, FLOOR_Y + 0.03, 0.55]],
  ];

  const leakRibbon = flowRibbon({ curves: leakCurves, radius: 0.03, color: LEAK, colorStops: { start: FLOW.coldWater, mid: LEAK, end: LEAK, midAt: 0.35 }, speed: 0.5, particleCount: 34, opacity: 0.95 });
  leak.add(leakRibbon.group);
  const puddle = new THREE.Mesh(new THREE.CircleGeometry(1, 48).rotateX(-Math.PI / 2), basic(LEAK, { transparent: true, opacity: 0.6, depthWrite: false }));
  puddle.scale.set(1.25, 1, 0.7);
  puddle.position.set(SPLIT_X + 0.2, FLOOR_Y + 0.006, 0.75);
  leak.add(puddle);
  stage.registerPart("leak", leak, { anchor: [SPLIT_X + 0.2, FLOOR_Y + 0.01, 1.1], accent: "cobalt" });

  /* ---------------------------------------------------------------- a garden hose left on the bib, and the ice it traps in the bib body */
  const hose = new THREE.Group(); hose.name = "part_hose";
  {
    const hoseMat = new THREE.MeshStandardMaterial({ color: COLOUR.hose, roughness: 0.6, side: THREE.DoubleSide });
    hoseMat.userData.lockColor = true;
    const hosePts = [[0, YP - 0.3, BIB.z1 - 0.2], [0, YP - 0.5, BIB.z1 - 0.2], [0, GRADE + SNOW + 0.08, BIB.z1 - 0.35], [0, GRADE + SNOW + 0.06, SOIL_Z0 + 0.25]];
    const curve = elbowPath(hosePts, 0.25);
    hose.add(new THREE.Mesh(halfTubeGeo(curve, 0.06, 0.045, 40), hoseMat));
    const coupling = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.08, 0.1, 20, 1, false, Math.PI / 2, Math.PI), new THREE.MeshStandardMaterial({ color: COLOUR.brass, roughness: 0.35, metalness: 0.5, side: THREE.DoubleSide }));
    coupling.position.set(0, YP - 0.33, BIB.z1 - 0.2);
    hose.add(coupling);
    // the water the hose held in the bib body, frozen
    const bodyIce = new THREE.Mesh(new THREE.PlaneGeometry(BIB.seat - BIB.z1 - 0.02, 2 * BIB.rI - 0.01).rotateY(-Math.PI / 2), basic(COLOUR.ice));
    bodyIce.position.set(-0.004, YP, (BIB.seat + BIB.z1) / 2 - 0.01);
    hose.add(bodyIce);
  }
  hose.userData.hiddenBySim = true;
  stage.registerPart("hose", hose, { anchor: [0, GRADE + SNOW + 0.14, BIB.z1 - 0.75], accent: "orange" });

  /* ---------------------------------------------------------------- per-frame updates */
  const num = (v, f) => (Number.isFinite(Number(v)) ? Number(v) : f);
  let currentStep = null, shownKind = null;

  const handle = sceneHandle(stage, (d, sim) => {
    const kind = sim.pipe === "pex" ? "pex" : "copper";
    if (kind !== shownKind) {
      shownKind = kind;
      pipeSets.copper.visible = kind === "copper";
      pipeSets.pex.visible = kind === "pex";
    }
    const tab = currentStep?.tab || "";
    const iceNorm = Math.max(0, Math.min(1, num(sim.iceNorm, 1)));
    const plug = Boolean(sim.plugByMorning ?? true);
    const draftNorm = Math.max(0, Math.min(1, num(sim.draftNorm, 0.4)));
    const frozenSteps = ["Freezing", "Pressure", "Thaw", "Problems", "Try it"];
    // the ice shows from the freezing step on; on the thaw step it is melting
    let iceTarget = frozenSteps.includes(tab) ? iceNorm : 0;
    if (tab === "Thaw" && iceTarget > 0) iceTarget = Math.min(iceTarget, 0.32);
    const q = Math.round(iceTarget * 50) / 50;
    if (q !== iceShown || RI[kind] !== iceRadius) { iceShown = q; iceRadius = RI[kind]; buildIce(q, RI[kind]); }
    ice.userData.hiddenBySim = q <= 0;

    // the trapped water turns gold on the pressure step, when a plug has formed
    const pressure = tab === "Pressure" && plug;
    trappedMat.color.setHex(pressure ? COLOUR.trapped : FLOW.coldWater);
    trapped.userData.hiddenBySim = !pressure;
    // copper splits, PEX swells
    const burst = (tab === "Pressure" || tab === "Thaw") && plug;
    split.userData.hiddenBySim = !burst;
    tearMeshes.forEach((m) => { m.visible = kind === "copper"; });
    swells.pex.scale.set(1, burst ? 1.22 : 1, burst ? 1.22 : 1);
    swells.copper.scale.set(1, burst ? 1.07 : 1, burst ? 1.07 : 1);   // copper bulges a little, then splits
    // the flood comes on the thaw step, from the split copper pipe
    const flooding = tab === "Thaw" && plug && kind === "copper";
    leak.userData.hiddenBySim = !flooding;
    leakRibbon.update(d, flooding ? { speedScale: 1, opacityScale: 1 } : { speedScale: 0, opacityScale: 0 });
    puddle.material.opacity = flooding ? 0.6 * num(leak.userData.revealAlpha, 1) : 0;

    hose.userData.hiddenBySim = tab !== "Problems";
    draft.userData.hiddenBySim = draftNorm <= 0;          // no draft: no outdoor air to show
    // outdoor air: faster and stronger with more draft; none at all with no draft
    airRibbon.update(d, { speedScale: 0.4 + 1.4 * draftNorm, opacityScale: draftNorm > 0 ? 0.55 + 0.6 * draftNorm : 0, colorHex: theme === "dark" ? FLOW.freshAir : AIR_LIGHT });
  });

  // The director passes the current step as a fourth argument.
  const baseUpdate = handle.update;
  handle.update = (dt, sim, params, step) => { currentStep = step || null; baseUpdate(dt, sim); };
  const baseTheme = handle.setTheme;
  handle.setTheme = (t) => { theme = t === "dark" ? "dark" : "light"; baseTheme(t); };
  // no labels on parts that are not drawn in this state
  const baseCallout = handle.getCalloutPos;
  const sims = { ice, trapped, split, leak, hose, draft };
  // Some labels sit on a different spot of their part in some steps, so the pill lands on open ground and two
  // leaders never share a column. Each point is on a visible surface of the part on the camera side.
  const STEP_ANCHORS = {
    pipe: { Overview: [5.35, YP - RO + 0.004, ZP], Layers: [2.3, YP - RO + 0.004, ZP], "Try it": [2.25, YP + RO * 0.6, ZP + 0.02] },
    // on the first ribbon where it rises from the gap, in front of and below the pipe
    draft: { Freezing: [DRAFT_X[0], 0.3, -0.17], "Try it": [DRAFT_X[0], 0.3, -0.17] },
  };
  const partObj = { pipe, draft };
  const tmpV = new THREE.Vector3();
  handle.getCalloutPos = (id) => {
    const alt = STEP_ANCHORS[id]?.[currentStep?.tab || ""];
    let pos;
    if (alt) {
      const base = baseCallout(id);
      pos = projectObjectAnchor(partObj[id], tmpV.set(alt[0], alt[1], alt[2]), stage.camera, canvas.clientWidth || canvas.width || 800, canvas.clientHeight || canvas.height || 600, base ? base.visible !== false : true);
    } else pos = baseCallout(id);
    if (pos && sims[id] && sims[id].userData.hiddenBySim) return { ...pos, visible: false };
    return pos;
  };
  return handle;
}

// several geometries in one, so repeated parts are a single mesh
function mergeGeometries(geos) {
  const list = geos.map((g) => (g.index ? g.toNonIndexed() : g));
  let n = 0;
  for (const g of list) n += g.attributes.position.count;
  const pos = new Float32Array(n * 3), nor = new Float32Array(n * 3);
  let o = 0;
  for (const g of list) {
    if (!g.attributes.normal) g.computeVertexNormals();
    pos.set(g.attributes.position.array, o * 3);
    nor.set(g.attributes.normal.array, o * 3);
    o += g.attributes.position.count;
  }
  const out = new THREE.BufferGeometry();
  out.setAttribute("position", new THREE.BufferAttribute(pos, 3));
  out.setAttribute("normal", new THREE.BufferAttribute(nor, 3));
  return out;
}

globalThis.STUDIO_SCENE = { mount };
