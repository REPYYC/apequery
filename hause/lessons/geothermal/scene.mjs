import * as THREE from "three";
import { addArchitecturalEdges, createStudioStage, cutawayCylinder, flowRibbon } from "lesson-engine";
import { FLOW, sceneHandle } from "../_shared/scene-kit.mjs";

/**
 * Ground-source (geothermal) heat pump heating a house, drawn as a section through the back yard, the
 * foundation wall and the basement mechanical room. Everything in front of the cut plane is removed. Soil,
 * grout, the foundation wall, the footing, the floor slab and the floor framing show as cut faces, shaded the
 * way an architect shades a section: soil with diagonal hatching, rock with short strokes, concrete and grout
 * with stipple, gravel with small stones, framing lumber with a cross, wall insulation with loops.
 *
 * VERIFIED_ARCHITECTURE (one common layout; makers, drillers and installers differ, see the Evidence limits):
 *   - Ground loop, two drawn versions (the variant picks one):
 *       vertical: three boreholes, each holding one pipe going down and one coming back, joined at the bottom
 *       by a U-bend, the bore filled with grout (a cement or clay mix that seals it). A header trench well below
 *       the frost line joins the bores in parallel: the supply header (water going out) tees into the down leg
 *       of each bore and the return header collects the up legs. Each up leg steps sideways in the trench
 *       before it passes behind the supply header, so the crossing is clear of the tees.
 *       horizontal: long trenches about 2 m deep, below the frost; the drawing shows one of them, with the pipe
 *       running out along the bottom and back a little higher, joined by a U-turn at the far end. The Loop
 *       length control is the total length of all the trenches.
 *     To fit the drawing, the soil in front of the pipes is cut back (a groove), so the pipes show; depths and
 *     distances in the yard are squeezed, marked with a zigzag break band in the soil tagged as such. The frost
 *     line is drawn at about 1.4 m, roughly the frost depth under a lawn in a cold Calgary winter.
 *   - Two headers pass through the foundation wall in sleeves sealed at both faces; in the near yard they drop
 *     to the depth of their trench.
 *   - Flow centre on the inside face of the wall: a box with two circulator pumps. Both loop lines pass through
 *     it: from the ground into its bottom and out of its top to the heat pump; back from the heat pump into its
 *     side and out of its bottom to the ground. A dial thermometer on the line from its top to the heat pump
 *     shows the loop water coming back from the ground (EWT).
 *   - Water-to-air heat pump cabinet on a pad. Lower section: coaxial heat exchanger (a pipe inside a pipe, loop
 *     water in the inner copper pipe, refrigerant in the space between it and the outer steel pipe; the water
 *     ports join the copper pipe where it comes out through glands in the steel pipe, the refrigerant fittings
 *     join the steel pipe), compressor, reversing valve above the compressor (sets heating or cooling), and a
 *     thermostatic expansion valve on the liquid line: a brass body with a round power head on top, and a thin
 *     capillary tube to a sensing bulb strapped to the cold gas line leaving the coaxial exchanger. Upper section: return air in
 *     through a filter on the right side, through the air coil, into the blower, up into the supply plenum.
 *     The front panel is its own part; the layers step removes it.
 *   - Electric backup heat elements in the plenum, glowing when the model says the heat pump has stopped.
 *   - Supply plenum and trunk under the joists, a boot up between two joists to a floor register; a floor
 *     grille and a return drop down to the filter.
 *   - Flows: loop water out to the ground cobalt blue, back from the ground mint (house model legend);
 *     refrigerant in the shared FLOW colours (hot gas pink, liquid violet, cool gas light blue) in heating mode:
 *     compressor, reversing valve, air coil (gives heat to the air, turns liquid), expansion valve, coaxial
 *     exchanger (takes heat from the loop water, boils), reversing valve, compressor. House air: return
 *     neutral grey (drawn here in place of the shared violet blue, so the three cold flows do not look alike),
 *     supply orange after the air coil.
 *
 * Coordinates: 1 unit is about 1 m in the house; the yard is squeezed. Y is up, grade is Y 0, the basement
 * floor is Y -2.0. X runs from the far yard (-X) through the foundation wall (X -3.25..-3.0) into the
 * basement (+X). The cut plane is Z 0; the section runs back to Z -2.4. Every part sits at Z 0 or behind it.
 * The camera looks from +Z, a little from the right and above.
 */

/* ------------------------------------------------------------------ layout */
const D = 2.4;                                   // section depth behind the cut plane
const G = 0.55;                                  // depth of the front soil layer that is cut back around the pipes
const X_L = -10.2, X_R = 1.6, X_NEAR = -4.6;     // left and right edges; the near yard slice is X_NEAR..wall
const WALL = { x0: -3.25, x1: -3.0, y0: -2.3, top: 0.25 };
const FOOT = { x0: -3.5, x1: -2.75, y0: -2.6, y1: -2.3 };
const FLOOR = -2.0, SLAB_BOT = -2.12, GRAVEL_BOT = -2.3, BASE_BOT = -2.6, SOIL_BOT = -5.3;
const SILL_TOP = 0.31, JOIST_TOP = 0.55, SUB_TOP = 0.59, UP_TOP = 1.1;
const FROST_Y = -1.4;

// loop pipes: blue (to the ground) in front, green (from the ground) behind it. BLUE_Y and GREEN_Y are the
// heights where they pass through the wall; in the near yard both drop to the depth of their trench.
const BZ = -0.16, GZ = -0.34, PIPE_R = 0.035;
const BLUE_Y = -1.8, GREEN_Y = -1.62;
const V_BLUE_Y = -2.0, V_GREEN_Y = -1.78;                                 // vertical variant: headers in the trench
const TRENCH = { y0: -2.25, y1: -1.62, xEnd: -9.85 };                 // vertical variant: header trench
const WALL_TR = { y1: -1.5, xRiser: -4.3 };                            // the trench is shallower by the wall, where the pipes rise
const DROP_BLUE_X = -3.9, DROP_GREEN_X = -4.1;                          // where the pipes drop from the wall height to the trench
// In the header trench each pipe coming back up steps sideways (DOG_X), clear of the tee where the next bore's
// down leg joins the supply header, and forward (to FZ), so it crosses in front of the supply header and then
// turns back into the return header. Its streak is drawn over the supply header's, so the crossing never reads
// as a tee.
const DOG_X = 0.1, DOG_Y0 = -2.24, DOG_Y1 = -2.11;
const FZ = BZ + 2 * PIPE_R + 0.012;
// pipe ends at a left cut edge of the soil: the camera looks from the right, so a pipe further back must run a
// little further left to end on the edge of the cut face as seen
const cutEndX = (x, z) => x + 0.19 * z;
// In each bore the leg going down sits left of centre and the leg coming back a little right of it, so that,
// seen from the camera on the right, both legs show inside the bore and neither lies on its wall.
const BORES = [-9.5, -7.8, -6.1], BORE_HW = 0.17, BORE_BOT = -5.05, LEG_O = 0.09, LEG_B = -0.01, UB_Y = -4.88;
const HTR = { x0: -9.8, y0: -2.25, y1: -1.75, xRiser: WALL_TR.xRiser }; // horizontal variant: trench
const H_BLUE_Y = -2.1, H_GREEN_Y = -1.92, H_TURN_X = -9.6;

// basement equipment
const FC = { x0: -2.97, x1: -2.52, y0: -1.3, y1: -0.75, z0: -0.55, z1: -0.08 };    // flow centre (both loop lines pass through it)
const RUN_Y = -0.6;                                                               // line from the flow centre top to the heat pump
const CAB = { x0: -1.35, x1: -0.35, y0: -1.96, y1: -0.35, z0: -1.35, z1: -0.4 };  // heat pump cabinet
const DIV_Y = -1.27;                                                              // divider plate
const PORT_Z = -0.85;                                                             // water ports in the left side
const COAX = { x: -1.07, z: -0.85, R: 0.17, r: 0.042, ys: [-1.8, -1.7, -1.6] };
const COMP = { x: -0.67, z: -0.78, r: 0.12, y0: -1.86, y1: -1.58 };
const RV = { x0: -0.76, x1: -0.52, y: -1.4, z: -0.78, r: 0.033 };                // reversing valve
// expansion valve body (drawn large), forward in the gap between the compressor and the front corner post, so
// both the compressor and the whole valve stay in view
const EXV = { x: -0.45, y: -1.56, z: -0.5, hx: 0.04, hy: 0.07, hz: 0.045 };
const COIL = { x0: -0.68, x1: -0.52, y0: -1.22, y1: -0.72, z0: -1.3, z1: -0.45 }; // air coil
const RET_OPEN = { y0: -1.2, y1: -0.75, z0: -1.25, z1: -0.5 };                   // return opening, right side
const BLOW = { x: -1.0, y: -0.66, z: -0.9, r: 0.21 };
const PLEN = { x0: -1.33, x1: -0.37, y0: -0.35, y1: 0.28, z0: -1.33, z1: -0.42 };
const TRUNK = { x0: -2.75, y0: -0.12, y1: 0.28, z0: -1.2, z1: -0.6 };
const BOOT = { x0: -2.6, x1: -2.3, z0: -1.05, z1: -0.75 };
const RDROP = { x0: 0.05, x1: 0.55, y0: -1.25, z0: -1.25, z1: -0.5 };
const JOISTS = [-2.75, -2.05, -1.65, -1.25, -0.85, -0.45, -0.05, 0.65, 1.05, 1.45];
const JW = 0.05;

const COLOUR = {
  topsoil: "#86705a", till: "#b09a7c", rock: "#a3a29a", hatch: "#7f6f5e", rockHatch: "#77766e",
  soilSide: 0xa8916f, grass: 0x8aa570, gravel: 0xbab4a7, concrete: 0xd5d2c9, grout: 0xc4c6c2,
  wood: 0xdcc296, woodCut: 0xcdb084, insul: 0xeedfb4, siding: 0xe9e6dc, wallFace: 0xeceae3,
  pipe: 0x3b3f45, sleeve: 0x8e959c, seal: 0x5d6b78, cabinet: 0x9cb4c8, panel: 0xa9bfd2,
  fc: 0x8fa99b, pump: 0x5a86a8, motor: 0x7c8a96, copper: 0xc8794a, brass: 0xc9a54a, steel: 0x9aa3ab,
  comp: 0x6f8273, coax: 0x8f989f, fin: 0xd5dadf, duct: 0xc9d0d6, filter: 0xf3efe2, frame: 0xc9b48e,
  dial: 0xf6f5f0, needle: 0x2a2f36, limit: 0xd8443c, element: 0x8b8f94, glowOn: 0xff7a2e, ceramic: 0xeae4d6,
  frost: 0x2363b0, cold: 0x4aa0ff,
};
// Loop water, house model legend: out to the ground blue, back from the ground mint. On the light ground the
// pale tones wash out, so each takes a deeper shade there. The water going out is a deep cobalt blue, so it
// is not taken for the cold refrigerant (the shared light sky blue) where the two meet at the coaxial exchanger.
// In the dark theme it is a deeper royal blue, well apart from the sky blue cold refrigerant in the coil next to it.
const LOOP_OUT = { dark: 0x4466ff, light: 0x1f55d0 };
const LOOP_BACK = { dark: 0x5fe0a0, light: 0x1fc07a };
// House air coming back to the heat pump, drawn here in a neutral grey (pale on the dark ground, mid grey on
// the light one) in place of the shared violet blue, so it is not taken for the cold refrigerant or the loop
// water, which are both blue.
const RETURN_AIR = { dark: 0xd3d6de, light: 0x7a8291 };

const CAMERA_PRESETS = {
  hero: { position: [-1.6, 0.9, 12], target: [-4.3, -2.65, -1.2], zoom: 0.5 },
  ground: { position: [-1.6, 0.9, 12], target: [-4.3, -2.65, -1.2], zoom: 0.5 },
  loop: { position: [0.2, 0.75, 12], target: [-2.2, -1.2, -0.9], zoom: 1.0 },
  inside: { position: [1.0, 0.4, 12], target: [-0.9, -1.28, -0.9], zoom: 1.1 },
  ducts: { position: [1.7, 1.15, 12], target: [-1.0, -1.15, -0.9], zoom: 0.86 },
  length: { position: [-1.6, 0.9, 12], target: [-4.3, -2.65, -1.2], zoom: 0.5 },
  problems: { position: [1.2, 1.14, 12], target: [-1.3, -1.06, -0.9], zoom: 0.92 },
  tryit: { position: [-3.1, 1.0, 12], target: [-5.7, -2.55, -1.2], zoom: 0.47 },
};

/* ------------------------------------------------------------------ materials */
function mat(hex, { rough = 0.7, metal = 0.05, lock = false, side, map } = {}) {
  const m = new THREE.MeshStandardMaterial({ color: hex, roughness: rough, metalness: metal, polygonOffset: true, polygonOffsetFactor: 1, polygonOffsetUnits: 1 });
  if (side) m.side = side;
  if (map) m.map = map;
  if (lock) m.userData.lockColor = true;
  return m;
}
function mesh(geo, material, edge = 30) {
  const m = new THREE.Mesh(geo, material);
  m.castShadow = true; m.receiveShadow = true;
  if (edge) addArchitecturalEdges(m, edge);
  return m;
}
const boxMesh = (x0, x1, y0, y1, z0, z1, material, edge = 30) => {
  const m = mesh(new THREE.BoxGeometry(x1 - x0, y1 - y0, z1 - z0), material, edge);
  m.position.set((x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2);
  return m;
};

function canvasTex(w, h, draw) {
  const c = document.createElement("canvas");
  c.width = w; c.height = h;
  const g = c.getContext("2d");
  g.fillStyle = "#ffffff"; g.fillRect(0, 0, w, h);
  draw(g, w, h);
  const t = new THREE.CanvasTexture(c);
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 4;
  return t;
}
function hatch(size, draw, tile) {
  const t = canvasTex(size, size, (g) => draw(g, size));
  if (tile) t.repeat.set(1 / tile, 1 / tile);
  return t;
}
const rng = (seed) => () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; };

// The soil cut face: one texture laid over every soil cap in world units. Bands: topsoil to 0.3 m, clay till to
// 3.0 m, rock below, a zigzag break band where the drawing skips depth. `cut` adds the section hatching; the
// plain version is for soil faces seen inside the grooves.
const PX = 128, Y_TOP = 0.1, Y_SPAN = 5.5;
function soilTexture(cut) {
  const W = 2 * PX, H = Y_SPAN * PX;
  const row = (y) => (Y_TOP - y) * PX;
  const t = canvasTex(W, H, (g) => {
    const shade = (hex) => (cut ? hex : darken(hex, 0.86));
    g.fillStyle = shade(COLOUR.topsoil); g.fillRect(0, 0, W, row(-0.3));
    g.fillStyle = shade(COLOUR.till); g.fillRect(0, row(-0.3), W, row(-3.0) - row(-0.3));
    g.fillStyle = shade(COLOUR.rock); g.fillRect(0, row(-3.0), W, H - row(-3.0));
    if (cut) {
      g.save(); g.beginPath(); g.rect(0, 0, W, row(-3.0)); g.clip();
      g.strokeStyle = COLOUR.hatch; g.lineWidth = 2.6;
      for (let k = -H; k <= W + H; k += PX / 4) { g.beginPath(); g.moveTo(k, H); g.lineTo(k + H, 0); g.stroke(); }
      g.restore();
      const r = rng(11);
      g.strokeStyle = COLOUR.rockHatch; g.lineWidth = 2.4;
      for (let i = 0; i < 140; i++) {
        const x = r() * W, y = row(-3.0) + 6 + r() * (H - row(-3.0) - 6), a = r() * Math.PI, l = 7 + r() * 6;
        g.beginPath(); g.moveTo(x - Math.cos(a) * l, y - Math.sin(a) * l); g.lineTo(x + Math.cos(a) * l, y + Math.sin(a) * l); g.stroke();
      }
    }
    // break band: depth skipped here
    const y0 = row(-3.5), y1 = row(-3.78);
    g.fillStyle = cut ? "#efe9dc" : "#d9d2c3"; g.fillRect(0, y0, W, y1 - y0);
    g.strokeStyle = "#6f6558"; g.lineWidth = 3;
    [y0 + 6, y1 - 6].forEach((y) => {
      g.beginPath();
      for (let x = 0; x <= W; x += 16) g.lineTo(x, y + ((x / 16) % 2 ? -7 : 7));
      g.stroke();
    });
  });
  t.wrapT = THREE.ClampToEdgeWrapping;
  t.repeat.set(1 / 2, 1 / Y_SPAN);
  t.offset.set(0, (Y_SPAN - Y_TOP) / Y_SPAN);
  return t;
}
function darken(hex, f) {
  const n = parseInt(hex.slice(1), 16);
  const c = [(n >> 16) & 255, (n >> 8) & 255, n & 255].map((v) => Math.round(v * f));
  return `#${c.map((v) => v.toString(16).padStart(2, "0")).join("")}`;
}
function makeHatches() {
  const concrete = hatch(128, (g) => {
    const r = rng(7);
    g.fillStyle = "#9c9890";
    for (let i = 0; i < 70; i++) { g.beginPath(); g.arc(r() * 128, r() * 128, 1.1 + r() * 1.3, 0, Math.PI * 2); g.fill(); }
    g.strokeStyle = "#a39f97"; g.lineWidth = 1.6;
    for (let i = 0; i < 9; i++) {
      const x = r() * 118 + 5, y = r() * 118 + 5, s = 4 + r() * 3;
      g.beginPath(); g.moveTo(x, y - s); g.lineTo(x + s, y + s * 0.7); g.lineTo(x - s, y + s * 0.7); g.closePath(); g.stroke();
    }
  }, 0.55);
  const grout = hatch(64, (g) => {
    const r = rng(5);
    g.fillStyle = "#8f9290";
    for (let i = 0; i < 40; i++) { g.beginPath(); g.arc(r() * 64, r() * 64, 0.8 + r() * 0.9, 0, Math.PI * 2); g.fill(); }
  }, 0.25);
  const gravel = hatch(128, (g) => {
    const r = rng(3);
    g.strokeStyle = "#8d877b"; g.lineWidth = 2;
    for (let i = 0; i < 26; i++) { g.beginPath(); g.ellipse(r() * 128, r() * 128, 5 + r() * 5, 4 + r() * 3, r() * 3, 0, Math.PI * 2); g.stroke(); }
  }, 0.3);
  const woodX = hatch(64, (g, s) => {
    g.strokeStyle = "#9b7f55"; g.lineWidth = 3;
    g.beginPath(); g.moveTo(3, 3); g.lineTo(s - 3, s - 3); g.moveTo(s - 3, 3); g.lineTo(3, s - 3); g.stroke();
    g.strokeRect(1.5, 1.5, s - 3, s - 3);
  });
  const insul = hatch(128, (g, s) => {
    g.strokeStyle = "#b9a66f"; g.lineWidth = 3;
    for (let k = 0; k < 4; k++) {
      const y = k * 32 + 16;
      g.beginPath();
      for (let x = 0; x <= s; x += 2) g.lineTo(x, y + Math.sin((x / s) * Math.PI * 4) * 11);
      g.stroke();
    }
  }, 0.3);
  // a soft fade, for the cooled ground beside the loop: full at u = 0, gone at u = 1
  const halo = canvasTex(128, 8, (g) => {
    g.clearRect(0, 0, 128, 8);
    const grd = g.createLinearGradient(0, 0, 128, 0);
    grd.addColorStop(0, "rgba(255,255,255,1)"); grd.addColorStop(0.4, "rgba(255,255,255,0.55)"); grd.addColorStop(1, "rgba(255,255,255,0)");
    g.fillStyle = grd; g.fillRect(0, 0, 128, 8);
  });
  halo.wrapS = halo.wrapT = THREE.ClampToEdgeWrapping;
  return { concrete, grout, gravel, woodX, insul, halo };
}

/* ------------------------------------------------------------------ geometry helpers */
function shapeOf(pts) { return new THREE.Shape(pts.map(([x, y]) => new THREE.Vector2(x, y))); }
// polygons in the XY plane extruded from z0 to z1; the end caps take capMat (the cut face)
function prism(polys, z0, z1, capMat, sideMat, edge = 30) {
  const shapes = (Array.isArray(polys[0][0]) ? polys : [polys]).map(shapeOf);
  const g = new THREE.ExtrudeGeometry(shapes, { depth: z1 - z0, bevelEnabled: false });
  g.translate(0, 0, z0);
  return mesh(g, [capMat, sideMat], edge);
}
const rect = (x0, x1, y0, y1) => [[x0, y0], [x1, y0], [x1, y1], [x0, y1]];
function cutBox(x0, x1, y0, y1, z0, z1, sideMat, cutMat, edge = 30) {
  const m = mesh(new THREE.BoxGeometry(x1 - x0, y1 - y0, z1 - z0), [sideMat, sideMat, sideMat, sideMat, cutMat, sideMat], edge);
  m.position.set((x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2);
  return m;
}
function elbowPath(pts, rad = 0.1) {
  const P = pts.map((p) => new THREE.Vector3(p[0], p[1], p[2]));
  const path = new THREE.CurvePath();
  let prev = P[0];
  for (let i = 1; i < P.length - 1; i++) {
    const r = Math.min(rad, P[i].distanceTo(P[i - 1]) / 2, P[i].distanceTo(P[i + 1]) / 2);
    const a = P[i].clone().add(P[i - 1].clone().sub(P[i]).setLength(r));
    const b = P[i].clone().add(P[i + 1].clone().sub(P[i]).setLength(r));
    path.add(new THREE.LineCurve3(prev, a));
    path.add(new THREE.QuadraticBezierCurve3(a, P[i], b));
    prev = b;
  }
  path.add(new THREE.LineCurve3(prev, P[P.length - 1]));
  return path;
}
const samples = (pts, rad, n) => elbowPath(pts, rad).getSpacedPoints(n).map((v) => [v.x, v.y, v.z]);
const tube = (pts, r, material, rad = 0.1, seg = 64) => mesh(new THREE.TubeGeometry(elbowPath(pts, rad), seg, r, 12, false), material, 0);
function collar(at, axis, rOut, len, material, edge = 40) {
  const g = new THREE.CylinderGeometry(rOut, rOut, len, 24);
  if (axis === "x") g.rotateZ(Math.PI / 2);
  if (axis === "z") g.rotateX(Math.PI / 2);
  const m = mesh(g, material, edge);
  m.position.set(at[0], at[1], at[2]);
  return m;
}
// instanced copies of one geometry, from a list of [position, rotation, scale]; the mesh sits at their middle
function instances(geo, material, list) {
  const im = new THREE.InstancedMesh(geo, material, list.length);
  const c = [0, 1, 2].map((k) => list.reduce((a, [p]) => a + p[k], 0) / list.length);
  im.position.set(c[0], c[1], c[2]);
  const d = new THREE.Object3D();
  list.forEach(([p, r = [0, 0, 0], s = [1, 1, 1]], i) => {
    d.position.set(p[0] - c[0], p[1] - c[1], p[2] - c[2]); d.rotation.set(r[0], r[1], r[2]); d.scale.set(s[0], s[1], s[2]);
    d.updateMatrix(); im.setMatrixAt(i, d.matrix);
  });
  im.castShadow = true; im.receiveShadow = true;
  return im;
}
const cyl = (r, len, axis, seg = 24) => {
  const g = new THREE.CylinderGeometry(r, r, len, seg);
  if (axis === "x") g.rotateZ(Math.PI / 2);
  if (axis === "z") g.rotateX(Math.PI / 2);
  return g;
};
// a flow streak drawn over the pipe it runs in, so it shows through the pipe wall
function onTop(ribbon, order = 12) {
  ribbon.group.traverse((o) => {
    if (!o.isMesh) return;
    o.renderOrder = order;
    for (const m of Array.isArray(o.material) ? o.material : [o.material]) m.depthTest = false;
  });
  return ribbon;
}
// a loop-water streak on the front of a pipe
const front = (pts) => pts.map(([x, y, z]) => [x, y, z + PIPE_R + 0.006]);
const group = (name) => { const g = new THREE.Group(); g.name = `part_${name}`; return g; };
// the pipe coming back up a bore: from the U-bend, up, a step sideways in the trench, up to the return header
const upLeg = (c) => [[c + LEG_B, UB_Y - 0.001, GZ], [c + LEG_B, DOG_Y0, GZ], [c + DOG_X, DOG_Y1, FZ], [c + DOG_X, V_GREEN_Y, FZ], [c + DOG_X, V_GREEN_Y, GZ]];

export function mount(canvas, ctx = {}) {
  const stage = createStudioStage(canvas, {
    theme: ctx.theme === "dark" ? "dark" : "light",
    frustumSize: 6.0,
    cameraPresets: CAMERA_PRESETS,
    initialCamera: "hero",
    pixelRatioCap: 2,
  });
  const H = makeHatches();
  const soilCutTex = soilTexture(true), soilPlainTex = soilTexture(false);
  const M = {
    soilCut: mat(0xffffff, { rough: 0.95, lock: true, map: soilCutTex }),
    soilBack: mat(0xffffff, { rough: 0.95, lock: true, map: soilPlainTex }),
    soil: mat(COLOUR.soilSide, { rough: 0.95, lock: true }),
    grass: mat(COLOUR.grass, { rough: 0.95, lock: true }),
    groutCut: mat(COLOUR.grout, { rough: 0.9, lock: true, map: H.grout }),
    grout: mat(COLOUR.grout, { rough: 0.9, lock: true }),
    gravelCut: mat(COLOUR.gravel, { rough: 0.95, lock: true, map: H.gravel }),
    gravel: mat(COLOUR.gravel, { rough: 0.95, lock: true }),
    concreteCut: mat(COLOUR.concrete, { rough: 0.9, lock: true, map: H.concrete }),
    concrete: mat(COLOUR.concrete, { rough: 0.9, lock: true }),
    woodCut: mat(COLOUR.woodCut, { rough: 0.85, lock: true, map: H.woodX }),
    wood: mat(COLOUR.wood, { rough: 0.85, lock: true }),
    subCut: mat(COLOUR.woodCut, { rough: 0.85, lock: true }),
    insulCut: mat(COLOUR.insul, { rough: 0.95, lock: true, map: H.insul }),
    wallFace: mat(COLOUR.wallFace, { rough: 0.9, lock: true }),
    siding: mat(COLOUR.siding, { rough: 0.8, lock: true }),
    sleeve: mat(COLOUR.sleeve, { rough: 0.6 }),
    cabinet: mat(COLOUR.cabinet, { rough: 0.55, metal: 0.15 }),
    panel: mat(COLOUR.panel, { rough: 0.55, metal: 0.15 }),
    fc: mat(COLOUR.fc, { rough: 0.6 }),
    pump: mat(COLOUR.pump, { rough: 0.45, metal: 0.25 }),
    motor: mat(COLOUR.motor, { rough: 0.5, metal: 0.3 }),
    copper: mat(COLOUR.copper, { rough: 0.35, metal: 0.55, lock: true }),
    brass: mat(COLOUR.brass, { rough: 0.35, metal: 0.55, lock: true }),
    steel: mat(COLOUR.steel, { rough: 0.5, metal: 0.35 }),
    comp: mat(COLOUR.comp, { rough: 0.5, metal: 0.2 }),
    coax: mat(COLOUR.coax, { rough: 0.5, metal: 0.25, side: THREE.DoubleSide }),
    fin: mat(COLOUR.fin, { rough: 0.45, metal: 0.35, lock: true }),
    duct: mat(COLOUR.duct, { rough: 0.5, metal: 0.3, side: THREE.DoubleSide }),
    frame: mat(COLOUR.frame, { rough: 0.85 }),
    media: mat(COLOUR.filter, { rough: 0.9 }),
    dial: mat(COLOUR.dial, { rough: 0.4, lock: true }),
    ceramic: mat(COLOUR.ceramic, { rough: 0.7 }),
    element: mat(COLOUR.element, { rough: 0.5, metal: 0.4 }),
    grille: mat(0xe4e2da, { rough: 0.6 }),
    // the thermometer's case: matte, so the step's highlight colour shows clearly on it
    bezel: mat(0xb9c0c6, { rough: 0.55, metal: 0.05 }),
  };
  // Black plastic loop pipe stays black in the light theme. In the dark theme it takes a mid grey (the
  // stage's darkTintHex), so it still stands out from the dark ground and the soil.
  M.pipe = mat(COLOUR.pipe, { rough: 0.6, lock: true });
  M.pipe.userData.darkTintHex = 0x8d939b;
  // sealant at the sleeves: a dark grey bead in both themes
  M.seal = mat(COLOUR.seal, { rough: 0.8, lock: true });
  M.seal.userData.keepDark = true;
  M.needle = mat(COLOUR.needle, { rough: 0.5, lock: true });
  M.needle.userData.keepDark = true;
  M.slat = mat(0x6b6f75, { rough: 0.6, lock: true });
  M.slat.userData.keepDark = true;
  M.limit = mat(COLOUR.limit, { rough: 0.5, lock: true });
  // grout fill behind the bore pipes: in the dark theme it takes a darker grey, so the pipes and the loop
  // water streaks on them stand out from it
  M.boreFill = mat(COLOUR.grout, { rough: 0.9, lock: true });
  M.boreFill.userData.darkTintHex = 0x4c504e;

  /* ---------------------------------------------------------------- yard soil, cut back around the pipes */
  // vertical bores: the header trench with three bores dropping from it, open at the near-slice edge
  const farV = [[X_L, SOIL_BOT], [X_NEAR, SOIL_BOT], [X_NEAR, TRENCH.y0]];
  [...BORES].reverse().forEach((c) => farV.push([c + BORE_HW, TRENCH.y0], [c + BORE_HW, BORE_BOT], [c - BORE_HW, BORE_BOT], [c - BORE_HW, TRENCH.y0]));
  farV.push([TRENCH.xEnd, TRENCH.y0], [TRENCH.xEnd, TRENCH.y1], [X_NEAR, TRENCH.y1], [X_NEAR, 0], [X_L, 0]);
  const farH = [[X_L, SOIL_BOT], [X_NEAR, SOIL_BOT], [X_NEAR, HTR.y0], [HTR.x0, HTR.y0], [HTR.x0, HTR.y1], [X_NEAR, HTR.y1], [X_NEAR, 0], [X_L, 0]];

  const yard = group("yard");
  const yardV = prism(farV, -G, 0, M.soilCut, M.soil);
  const yardH = prism(farH, -G, 0, M.soilCut, M.soil);
  yard.add(yardV, yardH);
  yard.add(prism(rect(X_L, X_NEAR, SOIL_BOT, 0), -D, -G, M.soilBack, M.soil));
  yard.add(boxMesh(X_L, X_NEAR, 0, 0.03, -D, 0, M.grass));
  stage.registerPart("yard", yard, { anchor: [-9.6, -0.5, 0], accent: "gold" });

  // the near yard beside the wall, drawn with the close-ups of the wall
  const nearLow = (yTop) => [[X_NEAR, BASE_BOT], [FOOT.x0, BASE_BOT], [FOOT.x0, FOOT.y1], [WALL.x0, FOOT.y1], [WALL.x0, yTop], [X_NEAR, yTop]];
  const yardNear = group("yard_near");
  // the groove steps up by the wall, where the pipes rise to their sleeves
  const nearTop = (yFar) => [[X_NEAR, yFar], [WALL_TR.xRiser, yFar], [WALL_TR.xRiser, WALL_TR.y1], [WALL.x0, WALL_TR.y1], [WALL.x0, 0], [X_NEAR, 0]];
  const nearV = prism([nearTop(TRENCH.y1), nearLow(TRENCH.y0)], -G, 0, M.soilCut, M.soil);
  const nearH = prism([nearTop(HTR.y1), nearLow(HTR.y0)], -G, 0, M.soilCut, M.soil);
  yardNear.add(nearV, nearH);
  yardNear.add(prism([[X_NEAR, BASE_BOT], [FOOT.x0, BASE_BOT], [FOOT.x0, FOOT.y1], [WALL.x0, FOOT.y1], [WALL.x0, 0], [X_NEAR, 0]], -D, -G, M.soilBack, M.soil));
  yardNear.add(boxMesh(X_NEAR, WALL.x0, 0, 0.03, -D, 0, M.grass));
  stage.registerPart("yard_near", yardNear, { anchor: [-4.0, -0.6, 0], accent: "gold" });

  // a narrow slice of backfill against the wall, drawn on the basement close-ups instead of the near yard,
  // so the headers visibly run on out of the wall into the ground
  const BF_X = -3.75;
  const backLow = (yTop) => [[BF_X, BASE_BOT], [FOOT.x0, BASE_BOT], [FOOT.x0, FOOT.y1], [WALL.x0, FOOT.y1], [WALL.x0, yTop], [BF_X, yTop]];
  const backfill = group("backfill");
  const bfV = prism([rect(BF_X, WALL.x0, WALL_TR.y1, 0), backLow(TRENCH.y0)], -G, 0, M.soilCut, M.soil);
  const bfH = prism([rect(BF_X, WALL.x0, WALL_TR.y1, 0), backLow(HTR.y0)], -G, 0, M.soilCut, M.soil);
  backfill.add(bfV, bfH);
  backfill.add(prism(backLow(0), -D, -G, M.soilBack, M.soil));
  backfill.add(boxMesh(BF_X, WALL.x0, 0, 0.03, -D, 0, M.grass));
  // the pipes run on out to the edge of this slice, where they are cut with it
  backfill.add(tube([[WALL.x0, BLUE_Y, BZ], [cutEndX(BF_X, BZ), BLUE_Y, BZ]], PIPE_R, M.pipe, 0.1, 4));
  backfill.add(tube([[cutEndX(BF_X, GZ), GREEN_Y, GZ], [WALL.x0, GREEN_Y, GZ]], PIPE_R, M.pipe, 0.1, 4));
  stage.registerPart("backfill", backfill, { anchor: [BF_X + 0.2, -0.6, 0], accent: "gold" });

  // deep ground under the near yard and the basement
  const ground = group("ground");
  ground.add(prism(rect(X_NEAR, X_R, SOIL_BOT, BASE_BOT), -D, 0, M.soilCut, M.soil));
  {
    // a small tag on the zigzag break band, so the band reads as depth left out of the drawing
    const TAG = { x: -1.2, y: -3.64, w: 2.5, h: 0.25 };
    const tex = canvasTex(800, 80, (g, w, h) => {
      g.fillStyle = "#efe9dc"; g.fillRect(0, 0, w, h);
      g.fillStyle = "#17130f"; g.font = "700 58px sans-serif"; g.textAlign = "center"; g.textBaseline = "middle";
      g.fillText("depth squeezed to fit", w / 2, h / 2 + 2);
    });
    tex.wrapS = tex.wrapT = THREE.ClampToEdgeWrapping;
    const tagMat = new THREE.MeshBasicMaterial({ map: tex, toneMapped: false, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2 });
    tagMat.userData.lockColor = true;
    const tag = new THREE.Mesh(new THREE.PlaneGeometry(TAG.w, TAG.h), tagMat);
    tag.position.set(TAG.x, TAG.y, 0.002);
    ground.add(tag);
  }
  stage.registerPart("ground", ground, { anchor: [-1.0, -3.2, 0], accent: "gold" });

  // frost line: a dashed line drawn on the soil cut face
  const frost = group("frost");
  {
    const dashMat = new THREE.MeshBasicMaterial({ color: COLOUR.frost, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2 });
    dashMat.userData.lockColor = true;
    const list = [];
    for (let x = X_L + 0.15; x < WALL.x0 - 0.12; x += 0.3) list.push([[x + 0.09, FROST_Y, 0]]);
    const dashes = instances(new THREE.PlaneGeometry(0.18, 0.03), dashMat, list);
    dashes.castShadow = false;
    frost.add(dashes);
  }
  stage.registerPart("frost", frost, { anchor: [-6.39, FROST_Y, 0], accent: "cobalt" });

  /* ---------------------------------------------------------------- foundation, slab and the soil under it */
  const foundation = group("foundation");
  // the wall's front layer is cut back where the headers pass through it, so the sleeves show
  foundation.add(prism([rect(WALL.x0, WALL.x1, WALL.y0, -1.95), rect(WALL.x0, WALL.x1, WALL_TR.y1, WALL.top)], -G, 0, M.concreteCut, M.concrete));
  foundation.add(prism(rect(WALL.x0, WALL.x1, WALL.y0, WALL.top), -D - 0.15, -G, M.concrete, M.concrete));
  foundation.add(prism(rect(FOOT.x0, FOOT.x1, FOOT.y0, FOOT.y1), -D - 0.15, 0, M.concreteCut, M.concrete));
  foundation.add(prism(rect(WALL.x1, X_R, SLAB_BOT, FLOOR), -D, 0, M.concreteCut, M.concrete));
  foundation.add(prism(rect(WALL.x1, X_R, GRAVEL_BOT, SLAB_BOT), -D, 0, M.gravelCut, M.gravel));
  foundation.add(prism(rect(FOOT.x1, X_R, BASE_BOT, GRAVEL_BOT), -D, 0, M.soilCut, M.soil));
  foundation.add(boxMesh(WALL.x1, X_R, FLOOR, WALL.top, -D - 0.15, -D, M.wallFace));                 // basement back wall
  stage.registerPart("foundation", foundation, { anchor: [WALL.x1, 0.0, -0.05], accent: "gold" });

  /* ---------------------------------------------------------------- floor framing and the wall above */
  const framing = group("framing");
  framing.add(cutBox(WALL.x0, WALL.x0 + 0.2, WALL.top, SILL_TOP, -D - 0.15, 0, M.wood, M.woodCut));          // sill on the side wall
  framing.add(boxMesh(WALL.x1, X_R, WALL.top, SILL_TOP, -D - 0.15, -D, M.wood));                             // sill on the back wall
  framing.add(cutBox(WALL.x0, WALL.x0 + 0.05, SILL_TOP, JOIST_TOP, -D - 0.15, 0, M.wood, M.woodCut));        // rim joist
  framing.add(instances(new THREE.BoxGeometry(JW, JOIST_TOP - SILL_TOP, D + 0.15), [M.wood, M.wood, M.wood, M.wood, M.woodCut, M.wood],
    JOISTS.map((x) => [[x, (SILL_TOP + JOIST_TOP) / 2, -(D + 0.15) / 2]])));
  // subfloor, with openings for the supply register and the return grille
  const subX = [[WALL.x0, BOOT.x0], [BOOT.x1, RDROP.x0], [RDROP.x1, X_R]];
  subX.forEach(([a, b]) => framing.add(cutBox(a, b, JOIST_TOP, SUB_TOP, -D - 0.15, 0, M.wood, M.subCut)));
  framing.add(cutBox(BOOT.x0, BOOT.x1, JOIST_TOP, SUB_TOP, -D - 0.15, BOOT.z0, M.wood, M.subCut, 0));
  framing.add(cutBox(BOOT.x0, BOOT.x1, JOIST_TOP, SUB_TOP, BOOT.z1, 0, M.wood, M.subCut, 0));
  framing.add(cutBox(RDROP.x0, RDROP.x1, JOIST_TOP, SUB_TOP, -D - 0.15, RDROP.z0, M.wood, M.subCut, 0));
  framing.add(cutBox(RDROP.x0, RDROP.x1, JOIST_TOP, SUB_TOP, RDROP.z1, 0, M.wood, M.subCut, 0));
  // main-floor outside wall on the subfloor, siding outside it down over the rim
  framing.add(prism(rect(WALL.x0, WALL.x0 + 0.2, SUB_TOP, UP_TOP), -D - 0.15, 0, M.insulCut, M.wallFace));
  framing.add(cutBox(WALL.x0 - 0.04, WALL.x0, 0.12, UP_TOP, -D - 0.15, 0, M.siding, M.subCut));
  stage.registerPart("framing", framing, { anchor: [JOISTS[5], JOIST_TOP - 0.08, 0], accent: "gold" });

  /* ---------------------------------------------------------------- ground loop (far yard), both versions */
  const loopG = group("ground_loop");
  const loopInner = new THREE.Group();
  loopG.add(loopInner);
  const loopV = new THREE.Group(), loopH = new THREE.Group();
  loopInner.add(loopV, loopH);
  {
    // grout: a lining at the bore walls (cut face) and the fill behind the pipes
    const lining = BORES.map((c) => [[c - BORE_HW, TRENCH.y0], [c - BORE_HW, BORE_BOT], [c + BORE_HW, BORE_BOT], [c + BORE_HW, TRENCH.y0], [c + BORE_HW - 0.03, TRENCH.y0], [c + BORE_HW - 0.03, BORE_BOT + 0.03], [c - BORE_HW + 0.03, BORE_BOT + 0.03], [c - BORE_HW + 0.03, TRENCH.y0]]);
    loopV.add(prism(lining, -G, 0, M.groutCut, M.grout));
    loopV.add(prism(BORES.map((c) => rect(c - BORE_HW + 0.03, c + BORE_HW - 0.03, BORE_BOT + 0.03, TRENCH.y0)), -G, -0.42, M.boreFill, M.boreFill));
    // the far bore is one run: header out, down, U-bend, up, header back; the other two tee off the headers
    const c1 = BORES[0];
    loopV.add(tube([[X_NEAR, V_BLUE_Y, BZ], [c1 - LEG_O, V_BLUE_Y, BZ], [c1 - LEG_O, UB_Y, BZ], ...upLeg(c1), [X_NEAR, V_GREEN_Y, GZ]], PIPE_R, M.pipe, 0.07, 240));
    const tees = [];
    BORES.slice(1).forEach((c) => {
      loopV.add(tube([[c - LEG_O, V_BLUE_Y, BZ], [c - LEG_O, UB_Y, BZ], ...upLeg(c)], PIPE_R, M.pipe, 0.07, 160));
      tees.push([[c - LEG_O, V_BLUE_Y, BZ]], [[c + DOG_X, V_GREEN_Y, GZ]]);
    });
    loopV.add(instances(cyl(PIPE_R + 0.016, 0.07, "x"), M.pipe, tees));
    // horizontal: out along the trench bottom, U-turn at the far end, back a little higher
    loopH.add(tube([[X_NEAR, H_BLUE_Y, BZ], [H_TURN_X, H_BLUE_Y, BZ], [H_TURN_X - 0.06, (H_BLUE_Y + H_GREEN_Y) / 2, (BZ + GZ) / 2], [H_TURN_X, H_GREEN_Y, GZ], [X_NEAR, H_GREEN_Y, GZ]], PIPE_R, M.pipe, 0.08, 200));
  }
  // the ground cooled around the loop: a soft blue patch on the cut face, larger when the loop runs colder
  const coldMat = new THREE.MeshBasicMaterial({ color: COLOUR.cold, map: H.halo, transparent: true, side: THREE.DoubleSide, opacity: 0.3, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -1, polygonOffsetUnits: -1 });
  coldMat.userData.lockColor = true;
  // one patch on each side of every bore, and above and below the trench, fading away from the pipes
  const fadeGeo = new THREE.PlaneGeometry(1, 1).translate(0.5, 0, 0);
  const cold = [];
  BORES.forEach((c) => [1, -1].forEach((side) => {
    const m = new THREE.Mesh(fadeGeo, coldMat);
    m.position.set(c + side * BORE_HW, (TRENCH.y0 + BORE_BOT) / 2, 0);
    m.rotation.y = side < 0 ? Math.PI : 0;     // turned round, it fades to the left (seen from its back)
    const room = side < 0 ? c - BORE_HW - X_L - 0.02 : Infinity;
    m.userData.fit = (w) => m.scale.set(Math.min(w, room), TRENCH.y0 - BORE_BOT, 1);
    loopV.add(m); cold.push(m);
  }));
  [[HTR.y1, Math.PI / 2], [HTR.y0, -Math.PI / 2]].forEach(([y, rot]) => {
    const m = new THREE.Mesh(fadeGeo, coldMat);
    m.position.set((HTR.x0 + X_NEAR) / 2, y, 0);
    m.rotation.z = rot;
    m.userData.fit = (w) => m.scale.set(w, X_NEAR - HTR.x0, 1);
    loopH.add(m); cold.push(m);
  });
  stage.registerPart("ground_loop", loopG, { anchor: [BORES[0] - LEG_O, -3.6, BZ + PIPE_R], accent: "cobalt" });
  // label anchors for each version: the anchor is fixed in the part, so the part moves and its contents move back
  const LOOP_ANCHOR_SHIFT = { vertical: [0, 0], horizontal: [H_TURN_X + 0.1 - (BORES[0] - LEG_O), H_BLUE_Y + 3.6] };

  /* ---------------------------------------------------------------- headers in the near yard, wall sleeves */
  const headers = group("headers");
  const headV = new THREE.Group(), headH = new THREE.Group();
  headers.add(headV, headH);
  // from the sleeves each pipe drops to the depth of its trench; at the left edge of the near slice the pipes end
  // on the cut edge (seen from the camera side), where the far yard picks them up
  const nearBlue = (yT) => [[WALL.x0, BLUE_Y, BZ], [DROP_BLUE_X, BLUE_Y, BZ], [DROP_BLUE_X, yT, BZ], [X_NEAR, yT, BZ]];
  const nearGreen = (yT) => [[X_NEAR, yT, GZ], [DROP_GREEN_X, yT, GZ], [DROP_GREEN_X, GREEN_Y, GZ], [WALL.x0, GREEN_Y, GZ]];
  const toCut = (pts) => pts.map(([x, y, z]) => [x === X_NEAR ? cutEndX(X_NEAR, z) : x, y, z]);
  headV.add(tube(toCut(nearBlue(V_BLUE_Y)), PIPE_R, M.pipe, 0.1, 40));
  headV.add(tube(toCut(nearGreen(V_GREEN_Y)), PIPE_R, M.pipe, 0.1, 40));
  headH.add(tube(toCut(nearBlue(H_BLUE_Y)), PIPE_R, M.pipe, 0.1, 40));
  headH.add(tube(toCut(nearGreen(H_GREEN_Y)), PIPE_R, M.pipe, 0.1, 40));
  stage.registerPart("headers", headers, { anchor: [-3.75, BLUE_Y, BZ + PIPE_R], accent: "cobalt" });

  const sleeves = group("sleeves");
  // the pipes run on through the wall inside a sleeve, sealed at both faces
  sleeves.add(tube([[WALL.x0, BLUE_Y, BZ], [WALL.x1, BLUE_Y, BZ]], PIPE_R, M.pipe, 0.1, 4));
  sleeves.add(tube([[WALL.x0, GREEN_Y, GZ], [WALL.x1, GREEN_Y, GZ]], PIPE_R, M.pipe, 0.1, 4));
  const wallMid = (WALL.x0 + WALL.x1) / 2, wallT = WALL.x1 - WALL.x0;
  sleeves.add(instances(cyl(0.06, wallT - 0.02, "x"), M.sleeve, [[[wallMid, BLUE_Y, BZ]], [[wallMid, GREEN_Y, GZ]]]));
  sleeves.add(instances(cyl(0.072, 0.025, "x"), M.seal, [WALL.x0 - 0.005, WALL.x1 + 0.005].flatMap((x) => [[[x, BLUE_Y, BZ]], [[x, GREEN_Y, GZ]]])));
  stage.registerPart("sleeves", sleeves, { anchor: [WALL.x1 + 0.02, BLUE_Y + 0.07, BZ], accent: "teal" });

  /* ---------------------------------------------------------------- basement loop piping, flow centre, thermometer */
  // Both loop lines pass through the flow centre. From the ground: the green line rises into its bottom, the
  // pumps push the water out of its top and along under the floor to the top water port of the heat pump. To the
  // ground: the blue line leaves the bottom water port, runs into the right side of the flow centre and leaves
  // its bottom for the wall. No two lines cross.
  const GREEN_A = [[WALL.x1, GREEN_Y, GZ], [-2.88, GREEN_Y, GZ], [-2.88, FC.y0, GZ]];
  const GREEN_B = [[-2.62, FC.y1, GZ], [-2.62, RUN_Y, GZ], [-1.5, RUN_Y, GZ], [-1.5, COAX.ys[2], GZ], [-1.5, COAX.ys[2], PORT_Z], [CAB.x0, COAX.ys[2], PORT_Z]];
  const BLUE_B = [[CAB.x0, BLUE_Y, PORT_Z], [-1.62, BLUE_Y, PORT_Z], [-1.62, BLUE_Y, BZ], [-1.62, -1.12, BZ], [FC.x1, -1.12, BZ]];
  const BLUE_A = [[-2.7, FC.y0, BZ], [-2.7, BLUE_Y, BZ], [WALL.x1, BLUE_Y, BZ]];
  const piping = group("loop_piping");
  piping.add(tube(GREEN_A, PIPE_R, M.pipe, 0.08, 40));
  piping.add(tube(GREEN_B, PIPE_R, M.pipe, 0.07, 110));
  piping.add(tube(BLUE_B, PIPE_R, M.pipe, 0.08, 90));
  piping.add(tube(BLUE_A, PIPE_R, M.pipe, 0.08, 40));
  // fittings where the pipes meet the flow centre and the cabinet
  piping.add(instances(cyl(PIPE_R + 0.016, 0.06, "x"), M.brass, [[[CAB.x0 - 0.03, BLUE_Y, PORT_Z]], [[CAB.x0 - 0.03, COAX.ys[2], PORT_Z]], [[FC.x1 + 0.03, -1.12, BZ]]]));
  piping.add(instances(cyl(PIPE_R + 0.016, 0.06, "y"), M.brass, [[[-2.88, FC.y0 - 0.03, GZ]], [[-2.7, FC.y0 - 0.03, BZ]], [[-2.62, FC.y1 + 0.03, GZ]]]));
  stage.registerPart("loop_piping", piping, { anchor: [-2.0, -1.12, BZ + PIPE_R], accent: "cobalt" });

  const fc = group("flow_centre");
  fc.add(boxMesh(WALL.x1, WALL.x1 + 0.03, FC.y0 - 0.12, FC.y1 + 0.1, FC.z0 - 0.08, FC.z1 + 0.04, M.wood));     // mounting board
  fc.add(boxMesh(FC.x0, FC.x1, FC.y0, FC.y1, FC.z0, FC.z1, M.fc));
  const PUMPS = [-0.9, -1.16];
  fc.add(instances(cyl(0.075, 0.06, "z"), M.pump, PUMPS.map((y) => [[(FC.x0 + FC.x1) / 2, y, FC.z1 + 0.03]])));
  fc.add(instances(cyl(0.058, 0.1, "z"), M.motor, PUMPS.map((y) => [[(FC.x0 + FC.x1) / 2, y, FC.z1 + 0.11]])));
  fc.add(instances(new THREE.BoxGeometry(0.06, 0.05, 0.05), M.motor, PUMPS.map((y) => [[(FC.x0 + FC.x1) / 2 + 0.08, y + 0.02, FC.z1 + 0.1]])));
  // two flush ports with caps on top, at the front of the wall end, clear of the line leaving the top
  fc.add(instances(cyl(0.026, 0.08, "y"), M.brass, [[[FC.x0 + 0.05, FC.y1 + 0.04, -0.15]], [[FC.x0 + 0.12, FC.y1 + 0.04, -0.15]]]));
  stage.registerPart("flow_centre", fc, { anchor: [(FC.x0 + FC.x1) / 2, PUMPS[0] + 0.07, FC.z1 + 0.06], accent: "orange" });

  // dial thermometer on the line from the flow centre to the heat pump: a tee on the pipe, a short stem up and a
  // round dial facing the camera, drawn large so it reads at the overview zoom
  const thermo = group("thermometer");
  const TH = { x: -2.2, r: 0.14, rim: 0.038 };
  TH.y = RUN_Y + PIPE_R + 0.045 + TH.r;
  TH.z = GZ + 0.03;                                                         // dial face
  thermo.add(collar([TH.x, RUN_Y, GZ], "x", PIPE_R + 0.014, 0.09, M.brass));
  thermo.add(collar([TH.x, RUN_Y + PIPE_R + 0.03, GZ], "y", 0.016, 0.07, M.brass));
  thermo.add(collar([TH.x, TH.y, GZ], "z", TH.r, 0.06, M.bezel));
  thermo.add(collar([TH.x, TH.y, TH.z + 0.001], "z", TH.r - TH.rim, 0.004, M.dial, 0));
  {
    // limit mark at -1 C on the dial
    const tick = mesh(new THREE.BoxGeometry(0.014, 0.034, 0.004), M.limit, 0);
    const a = (1 / 10) * (3 * Math.PI / 4);
    tick.position.set(TH.x - Math.sin(a) * (TH.r - TH.rim - 0.024), TH.y + Math.cos(a) * (TH.r - TH.rim - 0.024), TH.z + 0.005);
    tick.rotation.z = a;
    thermo.add(tick);
  }
  const needle = new THREE.Group();
  needle.position.set(TH.x, TH.y, TH.z + 0.007);
  { const n = mesh(new THREE.BoxGeometry(0.014, 0.1, 0.004), M.needle, 0); n.position.y = 0.038; needle.add(n); }
  thermo.add(needle);
  // the label's dot sits just left of the dial, beside its rim, so the dial face stays in view
  stage.registerPart("thermometer", thermo, { anchor: [TH.x - TH.r - 0.045, TH.y, TH.z], accent: "teal" });

  /* ---------------------------------------------------------------- the heat pump cabinet */
  const cab = group("cabinet");
  const T = 0.02;
  cab.add(boxMesh(CAB.x0 - 0.05, CAB.x1 + 0.05, FLOOR, CAB.y0, CAB.z0 - 0.05, CAB.z1 + 0.04, M.concrete));                 // pad
  cab.add(boxMesh(CAB.x0, CAB.x1, CAB.y0, CAB.y1, CAB.z0, CAB.z0 + T, M.cabinet));                                         // back
  cab.add(boxMesh(CAB.x0, CAB.x0 + T, CAB.y0, CAB.y1, CAB.z0, CAB.z1 - T, M.cabinet));                                     // left side
  cab.add(boxMesh(CAB.x1 - T, CAB.x1, CAB.y0, RET_OPEN.y0, CAB.z0, CAB.z1 - T, M.cabinet));                                // right side, with the return opening
  cab.add(boxMesh(CAB.x1 - T, CAB.x1, RET_OPEN.y1, CAB.y1, CAB.z0, CAB.z1 - T, M.cabinet));
  cab.add(boxMesh(CAB.x1 - T, CAB.x1, RET_OPEN.y0, RET_OPEN.y1, CAB.z0, RET_OPEN.z0, M.cabinet));
  cab.add(boxMesh(CAB.x1 - T, CAB.x1, RET_OPEN.y0, RET_OPEN.y1, RET_OPEN.z1, CAB.z1 - T, M.cabinet));
  cab.add(boxMesh(CAB.x0, CAB.x1, CAB.y0, CAB.y0 + T, CAB.z0, CAB.z1 - T, M.cabinet));                                     // base
  // top, with the blower outlet
  cab.add(boxMesh(CAB.x0, -1.2, CAB.y1 - T, CAB.y1, CAB.z0, CAB.z1 - T, M.cabinet));
  cab.add(boxMesh(-0.8, CAB.x1, CAB.y1 - T, CAB.y1, CAB.z0, CAB.z1 - T, M.cabinet));
  cab.add(boxMesh(-1.2, -0.8, CAB.y1 - T, CAB.y1, CAB.z0, -1.25, M.cabinet));
  cab.add(boxMesh(-1.2, -0.8, CAB.y1 - T, CAB.y1, -0.55, CAB.z1 - T, M.cabinet));
  // front frame posts the panel closes on, and the divider between the sections
  cab.add(boxMesh(CAB.x0, CAB.x0 + 0.035, CAB.y0, CAB.y1, CAB.z1 - 0.04, CAB.z1 - T, M.cabinet));
  cab.add(boxMesh(CAB.x1 - 0.035, CAB.x1, CAB.y0, CAB.y1, CAB.z1 - 0.04, CAB.z1 - T, M.cabinet));
  cab.add(boxMesh(CAB.x0 + T, CAB.x1 - T, DIV_Y - 0.01, DIV_Y + 0.01, CAB.z0 + T, CAB.z1 - 0.04, M.cabinet));
  stage.registerPart("cabinet", cab, { anchor: [CAB.x0 + 0.03, -0.55, CAB.z1 - T], accent: "orange" });

  const frontPanel = group("front_panel");
  frontPanel.add(boxMesh(CAB.x0, CAB.x1, CAB.y0 + 0.02, CAB.y1, CAB.z1 - T, CAB.z1, M.panel));
  frontPanel.add(boxMesh(-0.95, -0.75, -1.12, -1.09, CAB.z1, CAB.z1 + 0.015, M.steel, 0));                                 // handle
  frontPanel.add(instances(new THREE.BoxGeometry(0.5, 0.012, 0.006), M.slat, [0, 1, 2, 3, 4].map((k) => [[-0.85, -0.55 - k * 0.05, CAB.z1 + 0.003]])));  // louvres
  stage.registerPart("front_panel", frontPanel, { anchor: [-0.6, -1.5, CAB.z1], accent: "orange" });

  /* ---------------------------------------------------------------- inside, lower section */
  // coaxial heat exchanger: three turns of a pipe inside a pipe, the outer steel pipe cut open at the front.
  // Loop water runs in the inner copper pipe; refrigerant runs the other way in the space around it.
  const coax = group("coax");
  {
    const outer = new THREE.TorusGeometry(COAX.R, COAX.r, 14, 48, 1.5 * Math.PI);
    outer.rotateX(-Math.PI / 2); outer.rotateY(-Math.PI / 4);
    coax.add(instances(outer, M.coax, COAX.ys.map((y) => [[COAX.x, y, COAX.z]])));
    const inner = new THREE.TorusGeometry(COAX.R, 0.019, 10, 48);
    inner.rotateX(-Math.PI / 2);
    coax.add(instances(inner, M.copper, COAX.ys.map((y) => [[COAX.x, y, COAX.z]])));
    // rings closing the cut ends of the outer pipe
    const ring = new THREE.RingGeometry(0.021, COAX.r, 20);
    const caps = [];
    COAX.ys.forEach((y) => [-Math.PI / 4, Math.PI / 4].forEach((phi) => caps.push([[COAX.x + COAX.R * Math.sin(phi), y, COAX.z + COAX.R * Math.cos(phi)], [0, phi + Math.PI / 2, 0]])));
    const capMesh = instances(ring, M.coax, caps);
    coax.add(capMesh);
    // water ports on the left: the inner copper pipe comes out through a gland in the steel pipe and on through
    // the side panel. Water in at the top turn, out at the bottom turn.
    const tx = COAX.x - COAX.R;
    coax.add(tube([[CAB.x0, BLUE_Y, PORT_Z], [tx, BLUE_Y, COAX.z]], 0.02, M.copper, 0.03, 8));
    coax.add(tube([[CAB.x0, COAX.ys[2], PORT_Z], [tx, COAX.ys[2], COAX.z]], 0.02, M.copper, 0.03, 8));
    coax.add(instances(cyl(0.03, 0.035, "x"), M.brass, [[[tx - COAX.r, BLUE_Y, COAX.z]], [[tx - COAX.r, COAX.ys[2], COAX.z]]]));
  }
  stage.registerPart("coax", coax, { anchor: [COAX.x - 0.1, COAX.ys[1] + COAX.r, COAX.z + COAX.R - 0.03], accent: "cobalt" });

  const compressor = group("compressor");
  compressor.add(boxMesh(COMP.x - 0.15, COMP.x + 0.15, CAB.y0 + T, CAB.y0 + T + 0.03, COMP.z - 0.14, COMP.z + 0.14, M.steel));   // mounting plate
  compressor.add(instances(cyl(0.025, 0.05, "y"), M.slat, [[-0.1, -0.1], [0.1, -0.1], [-0.1, 0.1], [0.1, 0.1]].map(([dx, dz]) => [[COMP.x + dx, COMP.y0 - 0.025, COMP.z + dz]])));  // rubber feet
  {
    const body = mesh(new THREE.CylinderGeometry(COMP.r, COMP.r, COMP.y1 - COMP.y0, 32), M.comp, 30);
    body.position.set(COMP.x, (COMP.y0 + COMP.y1) / 2, COMP.z);
    compressor.add(body);
    const dome = mesh(new THREE.SphereGeometry(COMP.r, 32, 12, 0, Math.PI * 2, 0, Math.PI / 2), M.comp, 0);
    dome.scale.y = 0.5;
    dome.position.set(COMP.x, COMP.y1, COMP.z);
    compressor.add(dome);
    compressor.add(boxMesh(COMP.x + 0.02, COMP.x + 0.1, -1.76, -1.66, COMP.z + 0.1, COMP.z + 0.13, M.steel, 0));            // terminal cover
  }
  stage.registerPart("compressor", compressor, { anchor: [COMP.x - 0.06, -1.7, COMP.z + COMP.r], accent: "ember" });

  const rv = group("reversing_valve");
  rv.add(collar([(RV.x0 + RV.x1) / 2, RV.y, RV.z], "x", RV.r, RV.x1 - RV.x0, M.brass));
  rv.add(instances(cyl(RV.r + 0.006, 0.02, "x"), M.brass, [[[RV.x0, RV.y, RV.z]], [[RV.x1, RV.y, RV.z]]]));
  rv.add(boxMesh(-0.7, -0.6, RV.y - 0.02, RV.y + 0.03, RV.z + RV.r, RV.z + RV.r + 0.05, M.slat, 0));                       // solenoid coil
  stage.registerPart("reversing_valve", rv, { anchor: [-0.65, RV.y + 0.03, RV.z + RV.r + 0.05], accent: "orange" });

  // thermostatic expansion valve: brass body, liquid in at the left side, out at the bottom; a round power head on
  // top, and a capillary tube to the sensing bulb strapped to the cold gas line leaving the coaxial exchanger
  const exv = group("expansion_valve");
  const BULB = { x: -0.84, y: -1.5, z: RV.z + 0.016 + 0.015 };
  exv.add(boxMesh(EXV.x - EXV.hx, EXV.x + EXV.hx, EXV.y - EXV.hy, EXV.y + EXV.hy, EXV.z - EXV.hz, EXV.z + EXV.hz, M.brass));
  exv.add(collar([EXV.x - EXV.hx - 0.012, EXV.y, EXV.z], "x", 0.03, 0.024, M.brass));                    // inlet nut
  exv.add(collar([EXV.x, EXV.y - EXV.hy - 0.012, EXV.z], "y", 0.03, 0.024, M.brass));                    // outlet nut
  exv.add(collar([EXV.x, EXV.y + EXV.hy + 0.01, EXV.z], "y", 0.026, 0.02, M.brass));                     // neck
  exv.add(collar([EXV.x, EXV.y + EXV.hy + 0.036, EXV.z], "y", EXV.hx, 0.032, M.steel));                    // power head
  exv.add(tube([[EXV.x, EXV.y + EXV.hy + 0.05, EXV.z], [EXV.x, -1.31, EXV.z + 0.03], [BULB.x, -1.31, -0.47], [BULB.x, -1.4, -0.6], [BULB.x, BULB.y + 0.045, BULB.z]], 0.005, M.copper, 0.04, 60));
  exv.add(collar([BULB.x, BULB.y, BULB.z], "y", 0.015, 0.09, M.copper));                                 // sensing bulb
  exv.add(instances(new THREE.BoxGeometry(0.05, 0.012, 0.05), M.steel, [[[BULB.x, BULB.y - 0.025, (BULB.z + RV.z) / 2]], [[BULB.x, BULB.y + 0.025, (BULB.z + RV.z) / 2]]]));  // straps
  // the label's dot sits on the outlet pipe just below the valve, so the body and power head stay in view
  stage.registerPart("expansion_valve", exv, { anchor: [EXV.x, EXV.y - EXV.hy - 0.08, EXV.z + 0.02], accent: "orange" });

  // copper refrigerant lines (heating mode). The hot gas rises on the left (x -0.65) and the liquid comes down on
  // the right (LIQ_X), so the two never lie on top of each other as seen.
  const LIQ_X = -0.535;
  const L = {
    discharge: [[-0.65, COMP.y1 + 0.05, COMP.z], [-0.65, RV.y - RV.r, RV.z]],
    suction: [[-0.74, RV.y - RV.r, RV.z], [-0.74, COMP.y1 + 0.035, COMP.z]],
    hotGas: [[-0.65, RV.y + RV.r, RV.z], [-0.65, COIL.y0, RV.z]],
    liquidIn: [[LIQ_X, COIL.y0, EXV.z], [LIQ_X, EXV.y, EXV.z], [EXV.x - EXV.hx, EXV.y, EXV.z]],
    liquidOut: [[EXV.x, EXV.y - EXV.hy, EXV.z], [EXV.x, -1.9, EXV.z], [-0.86, -1.9, EXV.z], [-0.86, COAX.ys[0], COAX.z]],
    coaxOut: [[-0.86, COAX.ys[2], COAX.z], [-0.84, COAX.ys[2], RV.z], [-0.84, RV.y, RV.z], [RV.x0, RV.y, RV.z]],
  };
  const refLines = group("ref_lines");
  const RR = 0.016;
  Object.values(L).forEach((pts) => refLines.add(tube(pts, RR, M.copper, 0.05, 40)));
  // grommets where the lines pass the divider, and brass tees into the coaxial exchanger
  refLines.add(instances(cyl(0.03, 0.03, "y"), M.slat, [[[-0.65, DIV_Y, RV.z]], [[LIQ_X, DIV_Y, EXV.z]]]));
  refLines.add(instances(cyl(0.026, 0.05, "x"), M.brass, [[[-0.87, COAX.ys[0], COAX.z]], [[-0.87, COAX.ys[2], COAX.z]]]));
  stage.registerPart("ref_lines", refLines, { anchor: [-0.66, -1.9, EXV.z + RR], accent: "orange" });

  /* ---------------------------------------------------------------- inside, upper section: coil, blower, filter */
  const coil = group("air_coil");
  coil.add(boxMesh(COIL.x0, COIL.x1, COIL.y0, COIL.y1, COIL.z0, COIL.z1, M.fin));
  {
    const fins = [];
    for (let k = 0; k < 14; k++) fins.push([[(COIL.x0 + COIL.x1) / 2, COIL.y0 + 0.03 + k * 0.034, COIL.z1 + 0.002]]);
    coil.add(instances(new THREE.BoxGeometry(COIL.x1 - COIL.x0 - 0.01, 0.006, 0.004), M.steel, fins));
    // copper return bends at the front edge
    const bend = new THREE.TorusGeometry(0.03, 0.008, 6, 12, Math.PI);
    bend.rotateY(Math.PI / 2);
    const bends = [];
    for (let k = 0; k < 7; k++) bends.push([[COIL.x0 + 0.08, COIL.y0 + 0.06 + k * 0.065, COIL.z1 + 0.004], [0, 0, 0], [1, 1, 1]]);
    coil.add(instances(new THREE.BoxGeometry(0.11, 0.016, 0.016), M.copper, bends));
  }
  stage.registerPart("air_coil", coil, { anchor: [(COIL.x0 + COIL.x1) / 2, COIL.y0 + 0.1, COIL.z1 + 0.005], accent: "ember" });

  const blower = group("blower");
  const scroll = cutawayCylinder({ axis: "z", x0: -0.35, length: 0.7, rOuter: BLOW.r, rInner: BLOW.r - 0.015, openDeg: 70, startDeg: 55, tone: "clayMid", segments: 56 });
  scroll.position.set(BLOW.x, BLOW.y, BLOW.z);
  blower.add(scroll);
  // outlet throat up to the opening in the cabinet top
  blower.add(boxMesh(-1.2, -1.18, BLOW.y + 0.1, CAB.y1 - T, -1.25, -0.55, M.steel));
  blower.add(boxMesh(-0.82, -0.8, BLOW.y + 0.12, CAB.y1 - T, -1.25, -0.55, M.steel));
  const wheel = new THREE.Group();
  {
    const n = 28, list = [];
    for (let i = 0; i < n; i++) { const a = (i / n) * Math.PI * 2; list.push([[Math.cos(a) * 0.15, Math.sin(a) * 0.15, 0], [0, 0, a + 0.55]]); }
    wheel.add(instances(new THREE.BoxGeometry(0.045, 0.007, 0.6), M.steel, list));
  }
  wheel.position.set(BLOW.x, BLOW.y, BLOW.z);
  blower.add(wheel);
  blower.add(collar([BLOW.x, BLOW.y, BLOW.z + 0.05], "z", 0.085, 0.3, M.motor));
  stage.registerPart("blower", blower, { anchor: [BLOW.x - 0.12, BLOW.y - 0.1, -0.55], accent: "orange" });

  const filter = group("filter");
  {
    const FX0 = CAB.x1, FX1 = CAB.x1 + 0.06;
    filter.add(boxMesh(FX0, FX1, RET_OPEN.y0 - 0.03, RET_OPEN.y0, RET_OPEN.z0 - 0.03, RET_OPEN.z1 + 0.03, M.frame));
    filter.add(boxMesh(FX0, FX1, RET_OPEN.y1, RET_OPEN.y1 + 0.03, RET_OPEN.z0 - 0.03, RET_OPEN.z1 + 0.03, M.frame));
    filter.add(boxMesh(FX0, FX1, RET_OPEN.y0, RET_OPEN.y1, RET_OPEN.z1, RET_OPEN.z1 + 0.03, M.frame));
    filter.add(boxMesh(FX0, FX1, RET_OPEN.y0, RET_OPEN.y1, RET_OPEN.z0 - 0.03, RET_OPEN.z0, M.frame));
    const P = 0.025, pleats = [];
    for (let y = RET_OPEN.y0, k = 0; y + P <= RET_OPEN.y1 + 1e-6; y += P, k++) pleats.push([[(FX0 + FX1) / 2, y + P / 2, (RET_OPEN.z0 + RET_OPEN.z1) / 2], [0, 0, k % 2 ? 0.5 : -0.5]]);
    filter.add(instances(new THREE.BoxGeometry(0.055, 0.005, RET_OPEN.z1 - RET_OPEN.z0), M.media, pleats));
  }
  stage.registerPart("filter", filter, { anchor: [CAB.x1 + 0.06, -0.97, RET_OPEN.z1 + 0.03], accent: "teal" });

  /* ---------------------------------------------------------------- ducts and backup heat */
  const plenum = group("plenum");
  const supply = group("supply_duct");
  plenum.add(boxMesh(PLEN.x0, PLEN.x1, PLEN.y0, PLEN.y1, PLEN.z0, PLEN.z0 + 0.02, M.duct));                         // plenum back
  plenum.add(boxMesh(PLEN.x0, PLEN.x1, PLEN.y1 - 0.02, PLEN.y1, PLEN.z0, PLEN.z1, M.duct, 0));                       // top
  plenum.add(boxMesh(PLEN.x1 - 0.02, PLEN.x1, PLEN.y0, PLEN.y1, PLEN.z0, PLEN.z1, M.duct));                          // right
  plenum.add(boxMesh(PLEN.x0, PLEN.x0 + 0.02, PLEN.y0, TRUNK.y0, PLEN.z0, PLEN.z1, M.duct));                         // left, below the trunk
  plenum.add(boxMesh(PLEN.x0, PLEN.x0 + 0.02, TRUNK.y0, PLEN.y1, PLEN.z0, TRUNK.z0, M.duct, 0));
  plenum.add(boxMesh(PLEN.x0, PLEN.x0 + 0.02, TRUNK.y0, PLEN.y1, TRUNK.z1, PLEN.z1, M.duct, 0));
  plenum.add(boxMesh(PLEN.x0, PLEN.x1, PLEN.y0, PLEN.y0 + 0.05, PLEN.z1 - 0.02, PLEN.z1, M.duct, 0));               // front lip
  supply.add(boxMesh(TRUNK.x0, PLEN.x0, TRUNK.y0, TRUNK.y1, TRUNK.z0, TRUNK.z0 + 0.02, M.duct));                     // trunk back
  supply.add(boxMesh(TRUNK.x0, PLEN.x0, TRUNK.y0, TRUNK.y0 + 0.02, TRUNK.z0, TRUNK.z1, M.duct));                     // bottom
  supply.add(boxMesh(TRUNK.x0, BOOT.x0, TRUNK.y1 - 0.02, TRUNK.y1, TRUNK.z0, TRUNK.z1, M.duct, 0));                  // top, with the boot opening
  supply.add(boxMesh(BOOT.x1, PLEN.x0, TRUNK.y1 - 0.02, TRUNK.y1, TRUNK.z0, TRUNK.z1, M.duct, 0));
  supply.add(boxMesh(TRUNK.x0, PLEN.x0, TRUNK.y0, TRUNK.y0 + 0.06, TRUNK.z1 - 0.02, TRUNK.z1, M.duct, 0));           // front lip
  supply.add(boxMesh(TRUNK.x0, TRUNK.x0 + 0.02, TRUNK.y0, TRUNK.y1, TRUNK.z0, TRUNK.z1, M.duct));                    // end cap
  supply.add(boxMesh(BOOT.x0, BOOT.x1, TRUNK.y1, SUB_TOP, BOOT.z0, BOOT.z0 + 0.02, M.duct));                         // boot
  supply.add(boxMesh(BOOT.x0, BOOT.x0 + 0.02, TRUNK.y1, SUB_TOP, BOOT.z0, BOOT.z1, M.duct));
  supply.add(boxMesh(BOOT.x1 - 0.02, BOOT.x1, TRUNK.y1, SUB_TOP, BOOT.z0, BOOT.z1, M.duct));
  supply.add(boxMesh(BOOT.x0 - 0.04, BOOT.x1 + 0.04, SUB_TOP, SUB_TOP + 0.015, BOOT.z0 - 0.04, BOOT.z1 + 0.04, M.grille));
  supply.add(instances(new THREE.BoxGeometry(BOOT.x1 - BOOT.x0 - 0.02, 0.012, 0.018), M.slat, [0, 1, 2, 3, 4, 5].map((k) => [[(BOOT.x0 + BOOT.x1) / 2, SUB_TOP + 0.02, BOOT.z0 + 0.03 + k * 0.048]])));
  stage.registerPart("plenum", plenum, { anchor: [PLEN.x1 - 0.02, 0.15, PLEN.z1 - 0.1], accent: "ember" });
  stage.registerPart("supply_duct", supply, { anchor: [-2.0, TRUNK.y0 + 0.05, TRUNK.z1], accent: "ember" });

  const ret = group("return_duct");
  ret.add(boxMesh(RDROP.x0, RDROP.x1, RDROP.y0, SUB_TOP, RDROP.z0, RDROP.z0 + 0.02, M.duct));                        // drop: back
  ret.add(boxMesh(RDROP.x0, RDROP.x0 + 0.02, RET_OPEN.y1 + 0.03, SUB_TOP, RDROP.z0, RDROP.z1, M.duct));              // left, above the run
  ret.add(boxMesh(RDROP.x1 - 0.02, RDROP.x1, RDROP.y0, SUB_TOP, RDROP.z0, RDROP.z1, M.duct));                        // right
  ret.add(boxMesh(RDROP.x0, RDROP.x1, RDROP.y0, RDROP.y0 + 0.02, RDROP.z0, RDROP.z1, M.duct));                       // bottom
  ret.add(boxMesh(RDROP.x0, RDROP.x1, RDROP.y0, RDROP.y0 + 0.06, RDROP.z1 - 0.02, RDROP.z1, M.duct, 0));            // front lip
  ret.add(boxMesh(CAB.x1 + 0.06, RDROP.x0, RET_OPEN.y0 - 0.03, RET_OPEN.y0 - 0.01, RET_OPEN.z0 - 0.03, RET_OPEN.z1 + 0.03, M.duct));   // run: bottom
  ret.add(boxMesh(CAB.x1 + 0.06, RDROP.x0 + 0.02, RET_OPEN.y1 + 0.01, RET_OPEN.y1 + 0.03, RET_OPEN.z0 - 0.03, RET_OPEN.z1 + 0.03, M.duct));   // top
  ret.add(boxMesh(CAB.x1 + 0.06, RDROP.x0, RET_OPEN.y0 - 0.03, RET_OPEN.y1 + 0.03, RET_OPEN.z0 - 0.03, RET_OPEN.z0 - 0.01, M.duct));  // back
  ret.add(boxMesh(RDROP.x0 - 0.04, RDROP.x1 + 0.04, SUB_TOP, SUB_TOP + 0.015, RDROP.z0 - 0.04, RDROP.z1 + 0.04, M.grille));
  ret.add(instances(new THREE.BoxGeometry(RDROP.x1 - RDROP.x0 - 0.02, 0.012, 0.022), M.slat, [0, 1, 2, 3, 4, 5, 6, 7, 8].map((k) => [[(RDROP.x0 + RDROP.x1) / 2, SUB_TOP + 0.02, RDROP.z0 + 0.04 + k * 0.084]])));
  stage.registerPart("return_duct", ret, { anchor: [RDROP.x1 - 0.02, -0.2, RDROP.z1 - 0.05], accent: "cobalt" });

  const backup = group("backup_heat");
  const helix = (() => {
    const pts = [];
    const z0 = -1.2, z1 = -0.6, turns = 14;
    for (let i = 0; i <= 280; i++) { const u = i / 280, a = u * turns * Math.PI * 2; pts.push(new THREE.Vector3(Math.cos(a) * 0.028, Math.sin(a) * 0.028, z0 + u * (z1 - z0))); }
    return new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 400, 0.006, 6, false);
  })();
  const EL = [-1.1, -0.85, -0.6].map((x) => [[x, -0.2, 0]]);
  const elOff = instances(helix, M.element, EL);
  const glowMat = new THREE.MeshBasicMaterial({ color: COLOUR.glowOn });
  glowMat.userData.lockColor = true;
  const elOn = instances(helix, glowMat, EL);
  elOn.position.z = elOff.position.z;
  backup.add(elOff, elOn);
  // ceramic supports at both ends, on a rod across the plenum
  backup.add(instances(new THREE.BoxGeometry(0.08, 0.08, 0.03), M.ceramic, [-1.1, -0.85, -0.6].flatMap((x) => [[[x, -0.2, -1.22]], [[x, -0.2, -0.58]]])));
  backup.add(instances(cyl(0.008, PLEN.x1 - PLEN.x0 - 0.04, "x"), M.steel, [[[(PLEN.x0 + PLEN.x1) / 2, -0.2, -1.22]], [[(PLEN.x0 + PLEN.x1) / 2, -0.2, -0.58]]]));
  stage.registerPart("backup_heat", backup, { anchor: [-0.6, -0.17, -0.6], accent: "ember" });

  /* ---------------------------------------------------------------- flows */
  // loop water in the far yard
  const loopFlow = group("loop_flow");
  const lfV = new THREE.Group(), lfH = new THREE.Group();
  loopFlow.add(lfV, lfH);
  const c1 = BORES[0];
  const outV = onTop(flowRibbon({
    curves: [
      samples(front([[X_NEAR, V_BLUE_Y, BZ], [c1 - LEG_O, V_BLUE_Y, BZ], [c1 - LEG_O, UB_Y, BZ], [c1 + LEG_B, UB_Y, GZ]]), 0.07, 160),
      ...BORES.slice(1).map((c) => samples(front([[c - LEG_O, V_BLUE_Y, BZ], [c - LEG_O, UB_Y, BZ], [c + LEG_B, UB_Y, GZ]]), 0.07, 90)),
    ], radius: 0.026, color: LOOP_OUT.dark, speed: 0.12, particleCount: 26, opacity: 0.95,
  }));
  const backV = onTop(flowRibbon({
    curves: [
      samples(front([...upLeg(c1), [X_NEAR, V_GREEN_Y, GZ]]), 0.07, 170),
      ...BORES.slice(1).map((c) => samples(front(upLeg(c)), 0.07, 70)),
    ], radius: 0.026, color: LOOP_BACK.dark, speed: 0.12, particleCount: 26, opacity: 0.95,
  }), 13);
  lfV.add(outV.group, backV.group);
  const outH = onTop(flowRibbon({ curves: [samples(front([[X_NEAR, H_BLUE_Y, BZ], [H_TURN_X, H_BLUE_Y, BZ], [H_TURN_X - 0.06, (H_BLUE_Y + H_GREEN_Y) / 2, (BZ + GZ) / 2]]), 0.08, 160)], radius: 0.026, color: LOOP_OUT.dark, speed: 0.1, particleCount: 24, opacity: 0.95 }));
  const backH = onTop(flowRibbon({ curves: [samples(front([[H_TURN_X - 0.06, (H_BLUE_Y + H_GREEN_Y) / 2, (BZ + GZ) / 2], [H_TURN_X, H_GREEN_Y, GZ], [X_NEAR, H_GREEN_Y, GZ]]), 0.08, 160)], radius: 0.026, color: LOOP_BACK.dark, speed: 0.1, particleCount: 24, opacity: 0.95 }));
  lfH.add(outH.group, backH.group);
  stage.registerPart("loop_flow", loopFlow, { anchor: [-6.0, V_GREEN_Y, GZ + PIPE_R], accent: "cobalt" });

  // in the coaxial exchanger the refrigerant climbs in the space around the copper pipe (drawn just outside the
  // copper), while the loop water runs down inside the copper pipe (drawn on its centre line)
  const coaxHelix = [], coaxWater = [];
  const RA = COAX.R + 0.031;
  for (let i = 0; i <= 60; i++) {
    const u = i / 60, a = u * Math.PI * 4;      // two turns from the bottom turn to the top turn
    coaxHelix.push([COAX.x + RA * Math.cos(a), COAX.ys[0] + u * (COAX.ys[2] - COAX.ys[0]), COAX.z + RA * Math.sin(a)]);
    const b = Math.PI - u * Math.PI * 4;        // two turns from the top turn down to the bottom turn, from the left port
    coaxWater.push([COAX.x + COAX.R * Math.cos(b), COAX.ys[2] + u * (COAX.ys[0] - COAX.ys[2]), COAX.z + COAX.R * Math.sin(b)]);
  }
  // loop water in the near yard, through the wall and in the basement
  const houseFlow = group("loop_flow_house");
  const hfV = new THREE.Group(), hfH = new THREE.Group();
  // each streak stops at the fittings of the flow centre box and starts again where the water leaves it
  // each streak stops at the fittings of the flow centre box and starts again where the water leaves it; the
  // streaks stop at the cabinet's side panel too, and the part inside the cabinet is its own part (coax_flow),
  // shown only once the front panel is off
  const outHouse = onTop(flowRibbon({ curves: [samples(front(BLUE_B), 0.08, 110), samples(front(BLUE_A), 0.08, 40)], radius: 0.026, color: LOOP_OUT.dark, speed: 0.12, particleCount: 16, opacity: 0.95 }));
  const backHouse = onTop(flowRibbon({ curves: [samples(front(GREEN_A), 0.08, 40), samples(front(GREEN_B), 0.07, 130)], radius: 0.026, color: LOOP_BACK.dark, speed: 0.12, particleCount: 18, opacity: 0.95 }));
  const nearOut = (yT) => onTop(flowRibbon({ curves: [samples(front([[WALL.x1, BLUE_Y, BZ], ...nearBlue(yT)]), 0.1, 40)], radius: 0.026, color: LOOP_OUT.dark, speed: 0.12, particleCount: 6, opacity: 0.95 }));
  const nearBack = (yT) => onTop(flowRibbon({ curves: [samples(front([...nearGreen(yT), [WALL.x1, GREEN_Y, GZ]]), 0.1, 40)], radius: 0.026, color: LOOP_BACK.dark, speed: 0.12, particleCount: 6, opacity: 0.95 }));
  const outNearV = nearOut(V_BLUE_Y), backNearV = nearBack(V_GREEN_Y);
  const outNearH = nearOut(H_BLUE_Y), backNearH = nearBack(H_GREEN_Y);
  hfV.add(outNearV.group, backNearV.group);
  hfH.add(outNearH.group, backNearH.group);
  // the loop water inside the copper pipe of the coaxial exchanger: in at the top, cooled on its way down, out
  const coaxFlow = onTop(flowRibbon({ curves: [[[CAB.x0, COAX.ys[2], PORT_Z], ...coaxWater, [CAB.x0, BLUE_Y, PORT_Z]]], radius: 0.012, color: LOOP_OUT.dark, colorStops: { start: LOOP_BACK.dark, mid: LOOP_BACK.dark, end: LOOP_OUT.dark, midAt: 0.3 }, speed: 0.12, particleCount: 8, opacity: 0.95 }));
  houseFlow.add(outHouse.group, backHouse.group);
  const coaxFlowPart = group("coax_flow");
  coaxFlowPart.add(coaxFlow.group);
  stage.registerPart("coax_flow", coaxFlowPart, { anchor: [COAX.x - COAX.R, COAX.ys[1], COAX.z], accent: "cobalt" });
  stage.registerPart("loop_flow_house", houseFlow, { anchor: [-1.9, RUN_Y, GZ + PIPE_R], accent: "cobalt" });
  // the same water in the near yard and through the wall, drawn with the near yard
  const nearFlow = group("loop_flow_near");
  nearFlow.add(hfV, hfH);
  stage.registerPart("loop_flow_near", nearFlow, { anchor: [-3.8, GREEN_Y, GZ + PIPE_R], accent: "cobalt" });

  // refrigerant, heating mode
  const refFlow = group("refrigerant");
  const RF = { radius: 0.014, speed: 0.3, opacity: 0.95 };
  const coilPath = [[-0.65, COIL.y0 - 0.02, RV.z], [-0.665, COIL.y1 - 0.08, -0.6], [-0.63, COIL.y1 - 0.03, COIL.z1 + 0.01], [-0.56, COIL.y1 - 0.05, COIL.z1 + 0.01], [-0.545, -0.95, COIL.z1 + 0.01], [LIQ_X, COIL.y0 + 0.02, COIL.z1 - 0.02], [LIQ_X, COIL.y0, EXV.z]];
  const refHot = onTop(flowRibbon({ curves: [[...samples(L.discharge, 0.03, 6), [-0.65, RV.y, RV.z], ...samples(L.hotGas, 0.03, 10)]], color: FLOW.refHotGas, particleCount: 6, ...RF }));
  const refCoil = onTop(flowRibbon({ curves: [coilPath], color: FLOW.refLiquid, colorStops: { start: FLOW.refHotGas, mid: FLOW.refHotGas, end: FLOW.refLiquid, midAt: 0.35 }, particleCount: 10, ...RF, speed: 0.2 }));
  // the liquid runs to the valve's inlet and leaves its outlet cold; the streak is not drawn across the valve body,
  // so the valve stays in view
  const refLiquid = onTop(flowRibbon({ curves: [samples(L.liquidIn, 0.05, 40)], color: FLOW.refLiquid, particleCount: 6, ...RF, speed: 0.2 }));
  const refAfterValve = onTop(flowRibbon({ curves: [samples(L.liquidOut, 0.05, 50)], color: FLOW.refCoolGas, particleCount: 8, ...RF, speed: 0.2 }));
  const refCold = onTop(flowRibbon({ curves: [coaxHelix, [...samples(L.coaxOut, 0.05, 30), [-0.74, RV.y, RV.z], ...samples(L.suction, 0.03, 6)]], color: FLOW.refCoolGas, particleCount: 14, ...RF, speed: 0.2 }));
  refFlow.add(refHot.group, refCoil.group, refLiquid.group, refAfterValve.group, refCold.group);
  stage.registerPart("refrigerant", refFlow, { anchor: [-0.86, -1.5, RV.z + 0.02], accent: "ember" });

  // house air: down the return, through the filter and the coil, into the blower, up and out to the register
  const airFlow = group("air_flow");
  const retCurves = [-1.0, -0.75].map((z) => [[0.25, 0.95, z], [0.28, 0.6, z], [0.3, 0.0, z], [0.3, -0.7, z], [0.2, -0.95, z], [-0.1, -0.98, z], [-0.35, -0.98, z], [-0.5, -0.98, z]]);
  const supCurves = [-1.0, -0.75].map((z, i) => [[-0.5, -0.98, z], [-0.75, -0.95 + i * 0.05, z], [-0.92, -0.86, z], [-1.06, -0.72, z], [-1.0, -0.45, z], [-1.0, -0.1, z], [-1.2, 0.08, z], [-1.8, 0.1, z],
    [-2.3, 0.1, z], [-2.45, 0.3, -0.9], [-2.45, 0.6, -0.9], [-2.4, 0.85, -0.9], [-2.3, 1.05, -0.9]]);
  const returnAir = flowRibbon({ curves: retCurves, radius: 0.045, color: RETURN_AIR.dark, speed: 0.12, particleCount: 18, opacity: 0.62 });
  const supplyAir = flowRibbon({ curves: supCurves, radius: 0.045, color: FLOW.supplyAir, colorStops: { start: 0xaab0bc, mid: FLOW.supplyAir, end: FLOW.supplyAir, midAt: 0.08 }, speed: 0.1, particleCount: 26, opacity: 0.62 });
  airFlow.add(returnAir.group, supplyAir.group);
  stage.registerPart("air_flow", airFlow, { anchor: [-1.8, 0.1, -0.75], accent: "ember" });

  /* ---------------------------------------------------------------- animation from the model */
  const num = (v, f) => (Number.isFinite(Number(v)) ? Number(v) : f);
  let theme = ctx.theme === "dark" ? "dark" : "light";
  let shownVariant = null;
  const handle = sceneHandle(stage, (d, sim) => {
    const variant = sim.variant === "horizontal" ? "horizontal" : "vertical";
    if (variant !== shownVariant) {
      shownVariant = variant;
      const v = variant === "vertical";
      [yardV, nearV, bfV, loopV, headV, lfV, hfV].forEach((o) => { o.visible = v; });
      [yardH, nearH, bfH, loopH, headH, lfH, hfH].forEach((o) => { o.visible = !v; });
      const [dx, dy] = LOOP_ANCHOR_SHIFT[variant];
      loopG.position.set(dx, dy, 0);
      loopInner.position.set(-dx, -dy, 0);
    }
    const run = Math.max(0, Math.min(1, num(sim.runNorm, 1)));
    const load = Math.max(0, Math.min(1, num(sim.loadNorm, 0.7)));
    const ewt = num(sim.ewtC, -2.3);
    const ground = num(sim.groundC, 7);
    const backupOn = Boolean(sim.backupOn);

    // loop water and refrigerant move only while the heat pump runs; faster with more load
    const loopOpts = { speedScale: run * (0.5 + 0.8 * load), opacityScale: run };
    const outHex = LOOP_OUT[theme], backHex = LOOP_BACK[theme];
    [outV, outH, outHouse, outNearV, outNearH, coaxFlow].forEach((r) => r.update(d, { ...loopOpts, colorHex: outHex }));
    [backV, backH, backHouse, backNearV, backNearH].forEach((r) => r.update(d, { ...loopOpts, colorHex: backHex }));
    [refHot, refCold, refAfterValve].forEach((r) => r.update(d, { speedScale: run * (0.5 + 0.8 * load), opacityScale: run }));
    refCoil.update(d, { speedScale: run * (0.5 + 0.8 * load), opacityScale: run });
    refLiquid.update(d, { speedScale: run * (0.5 + 0.8 * load), opacityScale: run });
    // the blower runs either way; the air leaves warm from the coil or from the backup heat
    returnAir.update(d, { speedScale: 1, opacityScale: theme === "dark" ? 1 : 1.2, colorHex: RETURN_AIR[theme] });
    supplyAir.update(d, { speedScale: 1, opacityScale: theme === "dark" ? 1 : 1.2 });
    wheel.rotation.z -= d * 9;

    // the dial needle: -10 to +10 C over three quarters of a turn
    const tClamp = Math.max(-10, Math.min(10, ewt));
    needle.rotation.z = -(tClamp / 10) * (3 * Math.PI / 4);

    // cooled ground around the loop: wider and stronger the colder the loop water runs below the ground
    const f = run ? Math.max(0, Math.min(1, (ground - ewt) / 14)) : 0.15;
    coldMat.opacity = 0.12 + 0.4 * f;
    cold.forEach((m) => m.userData.fit(0.25 + 0.75 * f));

    elOn.visible = backupOn;
    elOff.visible = !backupOn;
  });
  const setTheme = handle.setTheme;
  handle.setTheme = (t) => { theme = t === "dark" ? "dark" : "light"; setTheme(t); };
  return handle;
}

globalThis.STUDIO_SCENE = { mount };
