import * as THREE from "three";
import { baseMount, bladeRing, createStudioStage, cutawayCylinder, finArray, flowRibbon, strutBatch } from "lesson-engine";
import { FLOW, clay, plate, rod, sceneHandle, solid } from "../_shared/scene-kit.mjs";

/**
 * Ducted, split air-source heat pump: the outdoor unit and the indoor section side by side, with a piece of
 * house wall between them. Both cabinets are cut open on the near side.
 *
 * VERIFIED_ARCHITECTURE (one common layout; makers differ in detail, see the Evidence limits):
 *   - Outdoor unit (left): a square cabinet on a pad and short legs. The outdoor coil wraps the back and the
 *     left side. A fan in the top pulls outdoor air in through the coil and blows it straight up.
 *     Inside sit the compressor, the reversing valve above it, and the outdoor expansion device low at the front.
 *     The near side and the right side are removed. The right side keeps a low panel with two service valves.
 *   - Indoor section (right): an air handler with a blower at the bottom, a cased A-shaped coil above it, and a
 *     short supply plenum on top holding an electric backup heater. Return air enters through a filter on the
 *     right, the blower pushes it up through the inside of the A, out through both slabs, and up to the ducts.
 *     The A-coil is seen from its side, so the near slab faces the camera and the header end faces the wall.
 *   - Refrigerant loop. The compressor always takes cool gas in at its side and sends hot gas out of its top
 *     to the single port of the reversing valve. The valve has three ports underneath: the middle one always
 *     returns to the compressor, the left one goes to the outdoor coil, the right one to the indoor coil.
 *       Heating: compressor -> valve -> FAT gas line -> indoor coil (gas turns to liquid) -> THIN liquid line
 *                -> outdoor expansion device -> outdoor coil (liquid boils to gas) -> valve -> compressor.
 *       Cooling: compressor -> valve -> outdoor coil (gas turns to liquid) -> THIN liquid line
 *                -> indoor expansion device -> indoor coil (liquid boils to gas) -> FAT gas line -> valve -> compressor.
 *     So the thin line always carries liquid and the fat insulated line always carries gas. Only the direction
 *     changes, and whether the gas in the fat line is hot (heating) or cool (cooling).
 *     Each coil has its own expansion device. Only the one feeding the cold coil is working. Liquid leaving
 *     the hot coil bypasses the other one through a check valve, which is not drawn.
 *   - The two lines leave the outdoor unit at the service valves, pass through the wall in sleeves, rise, and
 *     enter the coil case through grommets in its left panel. The outdoor unit and the indoor section are
 *     drawn on one level and much closer together than in a real house.
 *   - Refrigerant pipes are drawn see-through so the flow inside shows. The black sleeve on the fat line is its
 *     insulation, opened toward the camera.
 *   - Refrigerant colours follow the house model: hot gas pink, liquid violet, cold low-pressure refrigerant
 *     light blue. Air is recoloured in this lesson so it can never be mistaken for refrigerant: all air going in
 *     (house air and outdoor air) is mint green, air leaving warmed is orange, air leaving cooled is teal. The
 *     house model's return-air violet-blue and cooled-air light blue sit too close to the refrigerant colours.
 *
 * Coordinates: 1 unit is about 0.45 m. Y is up, the floor is at y = -1.6. Outdoors is at -X, indoors at +X.
 * Outdoor unit X -3.0..-1.3, wall X -0.55..-0.25, indoor cabinet X 0.7..2.0. The camera sits on the +Z side.
 */

const CAMERA_PRESETS = {
  hero: { position: [1.9, 2.55, 9.6], target: [-0.3, -0.12, 0], zoom: 1.0 },
  outdoor: { position: [0.65, 2.1, 9.2], target: [-1.55, -0.22, 0.1], zoom: 1.1 },
  indoor: { position: [2.75, 2.2, 9.4], target: [0.15, 0.0, 0], zoom: 1.1 },
  exp_out: { position: [0.2, 2.3, 9.4], target: [-0.8, -0.2, 0.1], zoom: 1.1 },
  exp_in: { position: [2.3, 1.95, 9.4], target: [0.7, -0.1, 0], zoom: 1.08 },
  backup: { position: [0.4, 2.6, 9.6], target: [-1.5, 0.05, 0], zoom: 1.0 },
};
// Steps that follow the refrigerant ask for one of these presets. Which unit they show depends on the mode.
const CAMERA_BY_MODE = {
  compressor: { heat: "outdoor", cool: "outdoor" },
  hot: { heat: "indoor", cool: "outdoor" },
  expansion: { heat: "exp_out", cool: "exp_in" },
  cold: { heat: "outdoor", cool: "indoor" },
};
for (const [name, by] of Object.entries(CAMERA_BY_MODE)) CAMERA_PRESETS[name] = CAMERA_PRESETS[by.heat];

// Part names that mean a different real part in each mode.
const ALIAS = {
  hot_coil: { heat: "indoor_coil", cool: "outdoor_coil" },
  cold_coil: { heat: "outdoor_coil", cool: "indoor_coil" },
  expansion: { heat: "exp_outdoor", cool: "exp_indoor" },
  hot_air: { heat: "house_air", cool: "outdoor_air" },
  cold_air: { heat: "outdoor_air", cool: "house_air" },
};

// Air colours for this lesson only (see the note above). Mint and orange are the shared ones; teal is local.
const AIR = { in: FLOW.freshAir, warm: FLOW.supplyAir, cool: 0x14b496 };

const V = (p) => new THREE.Vector3(p[0], p[1], p[2]);
const rev = (pts) => pts.slice().reverse();
// Large flat panels near the lines and the coil take soft, smeared shadows that read as dirt. They are left unshadowed.
const noShadow = (obj) => { obj.traverse((m) => { if (m.isMesh) m.receiveShadow = false; }); return obj; };
const pathLength = (pts) => pts.reduce((s, p, i) => (i ? s + V(p).distanceTo(V(pts[i - 1])) : 0), 0);

// A path through corner points with each corner rounded off. Tubes and flow ribbons are both built from the
// same routed points, so the flow always sits in the middle of its pipe.
function route(corners, r = 0.07) {
  const P = corners.map(V), out = [corners[0]];
  for (let i = 1; i < P.length - 1; i++) {
    const a = P[i - 1], p = P[i], b = P[i + 1];
    const da = p.distanceTo(a), db = p.distanceTo(b);
    const ra = Math.min(r, da * 0.24), rb = Math.min(r, db * 0.24);
    for (const k of [2, 1]) out.push(p.clone().lerp(a, (k * ra) / da).toArray());
    for (const k of [1, 2]) out.push(p.clone().lerp(b, (k * rb) / db).toArray());
  }
  out.push(corners[corners.length - 1]);
  return out;
}

// points on a half-circle from a to b, bulging toward the unit direction `out`
function uTurn(a, b, out, n = 6) {
  const A = V(a), B = V(b), mid = A.clone().add(B).multiplyScalar(0.5), half = A.clone().sub(mid), O = V(out).multiplyScalar(half.length());
  const pts = [];
  for (let i = 0; i <= n; i++) {
    const t = (i / n) * Math.PI;
    pts.push(mid.clone().addScaledVector(half, Math.cos(t)).addScaledVector(O, Math.sin(t)).toArray());
  }
  return pts;
}

// a see-through refrigerant pipe along the same spline a flowRibbon uses
function tube(points, r) {
  const curve = new THREE.CatmullRomCurve3(points.map(V), false, "catmullrom", 0.4);
  const mat = new THREE.MeshStandardMaterial({ color: 0xe9ecee, roughness: 0.3, metalness: 0.1, transparent: true, opacity: 0.34, depthWrite: false });
  mat.userData.baseOpacity = 0.34; mat.userData.baseTransparent = true;
  const mesh = new THREE.Mesh(new THREE.TubeGeometry(curve, Math.max(24, Math.round(pathLength(points) * 40)), r, 14, false), mat);
  mesh.renderOrder = 1;
  return mesh;
}

/* ------------------------------------------------------------------ outdoor unit dimensions */
const OX = -2.15;                         // centre of the outdoor unit
const CX = -1.9, CZ = 0.25;               // compressor axis
const VX = -2.35, VY = 0.0, VZ = 0.4;     // reversing valve centre
const PORT_TOP = [VX, VY + 0.095, VZ], PORT_OUT = [VX - 0.22, VY - 0.095, VZ], PORT_MID = [VX, VY - 0.095, VZ], PORT_IN = [VX + 0.22, VY - 0.095, VZ];
const OC_Y = [0.4, 0.1, -0.2, -0.5, -0.8, -1.1];   // outdoor coil tube rows, gas end at the top
const OC_X = -2.86, OC_Z = -0.76, OC_XR = -1.5, OC_ZF = 0.6;
const SV_GAS = [-1.24, -0.75, 0.35], SV_LIQ = [-1.24, -1.02, 0.35];  // service valves
const EXP_OUT_X = -2.2;
const EXP_OUT_ANCHOR = [EXP_OUT_X + 0.04, -1.13, 0.88];      // lower front of the outdoor expansion device

// outdoor coil row k, from the gas end toward the liquid end, with the U-bend that leads to the next row
function outdoorRow(k) {
  const y = OC_Y[k], front = [OC_X, y, k === 0 ? 0.45 : OC_ZF], corner = [OC_X, y, OC_Z], right = [OC_XR, y, OC_Z];
  if (k % 2 === 0) {
    const pts = route([front, corner, right], 0.12);
    return k < 5 ? pts.concat(uTurn(right, [OC_XR, OC_Y[k + 1], OC_Z], [1, 0, 0]).slice(1)) : pts;
  }
  const pts = route([right, corner, front], 0.12);
  return k < 5 ? pts.concat(uTurn(front, [OC_X, OC_Y[k + 1], OC_ZF], [0, 0, 1]).slice(1)) : pts;
}

/* ------------------------------------------------------------------ indoor section dimensions */
const IX = 1.35;                          // centre of the indoor cabinet
const BX = 1.3, BY = -0.85;               // blower axis
const A_SIN = 0.474, A_COS = 0.8805;      // each coil slab leans 28.3 degrees from upright
const SLAB_LEN = 0.96, SLAB_X = 1.42;
const SLAB_S = [0.86, 0.72, 0.58, 0.44, 0.3, 0.16]; // tube rows along the slope, gas end at the top
const IC_XL = 0.97, IC_XR = 1.9, HEADER_X = 0.8;
const GROMMET_GAS = [0.7, 0.931, 0.35], GROMMET_LIQ = [0.7, 0.56, 0.35];
const EXP_IN = [HEADER_X, 0.56, 0.35];
const EXP_IN_ANCHOR = [EXP_IN[0], EXP_IN[1] - 0.05, EXP_IN[2] + 0.06]; // lower front of the indoor expansion device

// a point on a coil slab: x along the ridge, s up the slope from the bottom edge, o out from the slab's middle
const slabPt = (side, x, s, o = 0) => [x, 0.15 + s * A_COS + o * A_SIN, side * (0.5 - s * A_SIN + o * A_COS)];

// indoor coil row k on one slab, from the gas end toward the liquid end, with the U-bend to the next row
function indoorRow(side, k) {
  const s = SLAB_S[k], o = 0.05, ltr = k % 2 === 0;
  const x0 = ltr ? (k === 0 ? HEADER_X : IC_XL) : IC_XR, x1 = ltr ? IC_XR : (k === 5 ? HEADER_X : IC_XL), dir = Math.sign(x1 - x0);
  const pts = [x0, x0 + 0.1 * dir, (x0 + x1) / 2, x1 - 0.1 * dir, x1].map((x) => slabPt(side, x, s, o));
  if (k === 5) return pts;
  const mid = (s + SLAB_S[k + 1]) / 2, r = (s - SLAB_S[k + 1]) / 2;
  for (let i = 1; i <= 6; i++) {
    const t = (i / 6) * Math.PI;
    pts.push(slabPt(side, x1 + dir * Math.sin(t) * r, mid + Math.cos(t) * r, o));
  }
  return pts;
}

export function mount(canvas, ctx = {}) {
  const stage = createStudioStage(canvas, {
    theme: ctx.theme === "dark" ? "dark" : "light",
    frustumSize: 6.9,
    cameraPresets: CAMERA_PRESETS,
    initialCamera: "hero",
    pixelRatioCap: 2,
  });
  stage.root.add(baseMount({ y: -1.62, radius: 4.4 }));

  // Refrigerant flows. Each stretch of pipe gets one ribbon for heating and one for cooling; only the set for
  // the current mode is shown. The two that never change (in and out of the compressor) are in `both`.
  const flows = { heat: [], cool: [], both: [] };
  function refFlow(part, mode, curves, color, o = {}) {
    const len = curves.reduce((s, c) => s + pathLength(c), 0) / curves.length;
    const r = flowRibbon({
      curves, color, colorStops: o.colorStops, radius: o.radius ?? 0.014, opacity: 0.85,
      speed: 0.55 / Math.max(0.3, len), particleCount: Math.max(curves.length * 2, Math.round((len * curves.length) / 0.28)),
    });
    part.add(r.group); flows[mode].push(r);
    return r;
  }
  // a stretch whose colour is the same along its length: `curves` run in the heating direction
  function refPair(part, curves, heatColor, coolColor, o) {
    refFlow(part, "heat", curves, heatColor, o);
    refFlow(part, "cool", curves.map(rev), coolColor, o);
  }
  // a coil: `rows` run from the gas end to the liquid end. In `hotMode` gas arrives hot and leaves as liquid;
  // in the other mode cold refrigerant arrives at the liquid end and leaves as cool gas.
  function coilFlows(part, rows, hotMode) {
    const pick = (ks) => rows.filter((_, i) => ks.includes(i % 6));
    refFlow(part, hotMode, pick([0, 1, 2]), FLOW.refHotGas);
    refFlow(part, hotMode, pick([3]), FLOW.refLiquid, { colorStops: { start: FLOW.refHotGas, end: FLOW.refLiquid, midAt: 0.3 } });
    refFlow(part, hotMode, pick([4, 5]), FLOW.refLiquid);
    refFlow(part, hotMode === "heat" ? "cool" : "heat", rows.map(rev), FLOW.refCoolGas);
  }

  /* ================================================================ OUTDOOR UNIT */

  /* ---------------------------------------------------------------- cabinet, pad and legs */
  const cabinet = new THREE.Group(); cabinet.name = "part_outdoor_cabinet";
  cabinet.add(plate(2.0, 0.1, 2.0, [OX, -1.56, 0], "clayDark"));                          // pad
  [[-0.72, -0.72], [0.72, -0.72], [-0.72, 0.72], [0.72, 0.72]].forEach(([x, z]) => cabinet.add(plate(0.14, 0.2, 0.14, [OX + x, -1.42, z], "clayMid"))); // short legs; a real unit in a snowy place stands higher, above the snow
  cabinet.add(plate(1.74, 0.05, 1.74, [OX, -1.3, 0], "clayMid"));                         // base pan
  [[-0.84, -0.84], [0.84, -0.84], [-0.84, 0.84], [0.84, 0.84]].forEach(([x, z]) => cabinet.add(plate(0.06, 1.9, 0.06, [OX + x, -0.325, z], "clayLight"))); // corner posts
  const topShape = new THREE.Shape();
  topShape.moveTo(-0.87, -0.87); topShape.lineTo(0.87, -0.87); topShape.lineTo(0.87, 0.87); topShape.lineTo(-0.87, 0.87); topShape.closePath();
  const hole = new THREE.Path(); hole.absarc(0, 0, 0.66, 0, Math.PI * 2, true); topShape.holes.push(hole);
  const top = solid(new THREE.ExtrudeGeometry(topShape, { depth: 0.04, bevelEnabled: false, curveSegments: 40 }).rotateX(-Math.PI / 2), "clayLight");
  top.position.set(OX, 0.6, 0); cabinet.add(top);
  const orifice = cutawayCylinder({ axis: "y", x0: 0.38, length: 0.24, rOuter: 0.66, rInner: 0.635, openDeg: 0, tone: "clayMid", segments: 64 }); // ring the fan turns in
  orifice.position.set(OX, 0, 0); cabinet.add(orifice);
  cabinet.add(plate(0.04, 0.78, 0.72, [-1.3, -0.9, 0.37], "clayLight"));                  // low panel that carries the service valves
  stage.registerPart("outdoor_cabinet", cabinet, { anchor: [-1.3, -0.56, 0.6], accent: "cobalt" });

  /* ---------------------------------------------------------------- outdoor fan: guard, motor, blades */
  const fan = new THREE.Group(); fan.name = "part_outdoor_fan";
  [0.22, 0.42, 0.6].forEach((r) => { const ring = solid(new THREE.TorusGeometry(r, 0.012, 8, 56).rotateX(Math.PI / 2), "graphite", {}, 40); ring.position.set(OX, 0.8, 0); fan.add(ring); });
  const spokes = [];
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2 + 0.2, c = Math.cos(a), s = Math.sin(a);
    spokes.push({ from: [OX + c * 0.12, 0.8, s * 0.12], to: [OX + c * 0.6, 0.8, s * 0.6] }, { from: [OX + c * 0.6, 0.8, s * 0.6], to: [OX + c * 0.7, 0.64, s * 0.7] });
  }
  fan.add(strutBatch({ segments: spokes, r: 0.012, tone: "graphite" }));
  fan.add(rod(0.13, 0.26, [OX, 0.66, 0], "y", "graphite", { roughness: 0.5, metalness: 0.3 }));   // motor, hung from the guard
  fan.add(rod(0.025, 0.12, [OX, 0.49, 0], "y", "clayDark"));                                      // shaft
  const blades = bladeRing({ rHub: 0.1, rTip: 0.59, blades: 3, chord: 0.4, thick: 0.03, twistDeg: 14, pitchDeg: 24, hubLength: 0.08, tone: "clayLight", hubTone: "clayDark" });
  const bladeHolder = new THREE.Group(); bladeHolder.rotation.z = Math.PI / 2; bladeHolder.position.set(OX, 0.46, 0); bladeHolder.add(blades);
  fan.add(bladeHolder);
  stage.registerPart("outdoor_fan", fan, { anchor: [OX + 0.3, 0.8, 0.5], accent: "orange" });

  /* ---------------------------------------------------------------- outdoor coil: fins on the back and left, one tube circuit */
  const outdoorCoil = new THREE.Group(); outdoorCoil.name = "part_outdoor_coil";
  const backFins = finArray({ count: 46, spacing: 0.036, w: 0.008, h: 1.72, d: 0.12, axis: "x", tone: "clayDark" });
  backFins.position.set(OX, -0.36, -0.84); outdoorCoil.add(backFins);
  const leftFins = finArray({ count: 46, spacing: 0.036, w: 0.12, h: 1.72, d: 0.008, axis: "z", tone: "clayDark" });
  leftFins.position.set(-2.94, -0.36, 0); outdoorCoil.add(leftFins);
  const outRows = [0, 1, 2, 3, 4, 5].map(outdoorRow);
  outRows.forEach((pts) => outdoorCoil.add(tube(pts, 0.034)));
  // gas pipe between the reversing valve and the top row of the coil
  const coilGas = route([[OC_X, 0.4, 0.45], [-2.72, 0.4, 0.7], [-2.72, -0.28, 0.7], [PORT_OUT[0], -0.28, VZ], PORT_OUT], 0.07);
  outdoorCoil.add(tube(coilGas, 0.045));
  coilFlows(outdoorCoil, outRows, "cool");
  refPair(outdoorCoil, [coilGas], FLOW.refCoolGas, FLOW.refHotGas, { radius: 0.018 });
  stage.registerPart("outdoor_coil", outdoorCoil, { anchor: [-2.6, -0.95, -0.72], accent: "cobalt" });

  /* ---------------------------------------------------------------- compressor (shell cut open) */
  const compressor = new THREE.Group(); compressor.name = "part_compressor";
  const shell = cutawayCylinder({ axis: "y", x0: -1.25, length: 0.9, rOuter: 0.3, rInner: 0.27, openDeg: 104, startDeg: 100, tone: "graphite", segments: 64 });
  shell.position.set(CX, 0, CZ); compressor.add(shell);
  const dome = solid(new THREE.SphereGeometry(0.3, 40, 12, 0, Math.PI * 2, 0, Math.PI / 2).scale(1, 0.4, 1), "graphite");
  dome.position.set(CX, -0.35, CZ); compressor.add(dome);
  compressor.add(rod(0.3, 0.04, [CX, -1.26, CZ], "y", "graphite"));                               // bottom
  compressor.add(rod(0.2, 0.44, [CX, -0.98, CZ], "y", "clayDark", { metalness: 0.3 }));            // electric motor
  compressor.add(rod(0.035, 0.14, [CX, -0.7, CZ], "y", "clayLight"));                              // shaft
  compressor.add(rod(0.24, 0.1, [CX, -0.6, CZ], "y", "clayLight"));                                // the pump: two scrolls, one turning in the other
  compressor.add(rod(0.24, 0.1, [CX, -0.48, CZ], "y", "clayMid"));
  compressor.add(rod(0.07, 0.04, [CX, -0.225, CZ], "y", "clayDark"));                              // discharge fitting on top
  const suctionAt = [CX - 0.29, -0.6, CZ + 0.1];
  const sFit = solid(new THREE.SphereGeometry(0.07, 18, 12), "clayDark"); sFit.position.set(...suctionAt); compressor.add(sFit); // suction fitting on the side
  const discharge = route([[CX, -0.23, CZ], [CX, 0.22, CZ], [VX, 0.22, VZ], PORT_TOP], 0.06);
  const suction = route([PORT_MID, [VX, -0.6, VZ], suctionAt], 0.07);
  compressor.add(tube(discharge, 0.045), tube(suction, 0.045));
  refFlow(compressor, "both", [discharge], FLOW.refHotGas, { radius: 0.018 });
  refFlow(compressor, "both", [suction], FLOW.refCoolGas, { radius: 0.018 });
  stage.registerPart("compressor", compressor, { anchor: [CX + 0.26, -0.95, CZ + 0.16], accent: "orange" });

  /* ---------------------------------------------------------------- reversing valve (body cut open, slide inside) */
  const valve = new THREE.Group(); valve.name = "part_reversing_valve";
  const body = cutawayCylinder({ axis: "x", x0: VX - 0.35, length: 0.7, rOuter: 0.095, rInner: 0.075, openDeg: 130, startDeg: 83, tone: "clayMid", segments: 40 });
  body.position.set(0, VY, VZ); valve.add(body);
  [-0.36, 0.36].forEach((dx) => valve.add(rod(0.095, 0.02, [VX + dx, VY, VZ], "x", "clayDark")));  // end caps
  [PORT_TOP, PORT_OUT, PORT_MID, PORT_IN].forEach((p) => valve.add(rod(0.06, 0.035, [p[0], p[1] + Math.sign(p[1] - VY) * 0.01, p[2]], "y", "clayDark"))); // port fittings
  valve.add(plate(0.14, 0.1, 0.12, [VX - 0.2, VY + 0.15, VZ - 0.06], "clayDark"));                 // pilot solenoid that shifts the slide
  const slide = plate(0.3, 0.075, 0.11, [0, VY - 0.03, VZ], "graphite");                           // slide: joins the middle port to one outer port
  valve.add(slide);
  stage.registerPart("reversing_valve", valve, { anchor: [VX + 0.1, VY + 0.07, VZ + 0.07], accent: "gold" });

  /* ---------------------------------------------------------------- outdoor expansion device and the liquid pipe inside the unit */
  const expOut = new THREE.Group(); expOut.name = "part_exp_outdoor";
  const expOutAt = [EXP_OUT_X, -1.1, 0.82];
  const liqToDevice = route([SV_LIQ, [-1.48, -1.02, 0.35], [-1.48, -1.1, 0.82], expOutAt], 0.07);     // heating direction
  const deviceToCoil = route([expOutAt, [OC_X, -1.1, 0.82], [OC_X, -1.1, OC_ZF]], 0.07);
  expOut.add(tube(liqToDevice, 0.034), tube(deviceToCoil, 0.034));
  expOut.add(rod(0.06, 0.2, expOutAt, "x", "clayLight", { metalness: 0.35, roughness: 0.4 }));        // valve body
  expOut.add(rod(0.05, 0.14, [EXP_OUT_X, -1.0, 0.82], "y", "clayDark"));                              // its motor head
  refFlow(expOut, "heat", [liqToDevice], FLOW.refLiquid);
  refFlow(expOut, "heat", [deviceToCoil], FLOW.refCoolGas);
  refFlow(expOut, "cool", [rev(deviceToCoil), rev(liqToDevice)], FLOW.refLiquid);
  stage.registerPart("exp_outdoor", expOut, { anchor: EXP_OUT_ANCHOR, accent: "orange" });

  /* ================================================================ HOUSE WALL */
  const wall = new THREE.Group(); wall.name = "part_house_wall";
  wall.add(noShadow(plate(0.06, 2.75, 1.8, [-0.52, -0.225, 0], "clayMid")));  // cladding, outdoor face
  wall.add(noShadow(plate(0.2, 2.75, 1.8, [-0.4, -0.225, 0], "clayLight")));  // framing and insulation
  wall.add(noShadow(plate(0.04, 2.75, 1.8, [-0.27, -0.225, 0], "clayMid")));  // interior board
  const siding = finArray({ count: 12, spacing: 0.225, w: 0.02, h: 0.012, d: 1.8, axis: "y", tone: "clayDark" });
  siding.position.set(-0.558, -0.3, 0); wall.add(siding);
  [[SV_GAS[1], 0.15], [SV_LIQ[1], 0.085]].forEach(([y, r]) => [-0.565, -0.235].forEach((x) => wall.add(rod(r, 0.04, [x, y, 0.35], "x", "clayDark")))); // sleeves where the lines pass through
  stage.registerPart("house_wall", wall, { anchor: [-0.25, 0.7, 0.5], accent: "cobalt" });

  /* ================================================================ THE TWO REFRIGERANT LINES */

  /* ---------------------------------------------------------------- fat, insulated gas line */
  const lineGas = new THREE.Group(); lineGas.name = "part_line_gas";
  const gasInside = route([PORT_IN, [PORT_IN[0], -0.2, VZ], [PORT_IN[0], -0.2, 0.68], [PORT_IN[0], -0.75, 0.68], [-1.48, -0.75, 0.68], [-1.48, -0.75, 0.35], SV_GAS], 0.06); // valve to service valve
  const gasToWall = [SV_GAS, [-1.0, -0.75, 0.35], [-0.7, -0.75, 0.35], [-0.4, -0.75, 0.35]];
  const gasRise = route([[-0.4, -0.75, 0.35], [0.2, -0.75, 0.35], [0.2, GROMMET_GAS[1], 0.35], GROMMET_GAS], 0.08);
  const gasHeader = route([GROMMET_GAS, [HEADER_X, GROMMET_GAS[1], 0.35], [HEADER_X, GROMMET_GAS[1], -0.136]], 0.05);
  lineGas.add(tube(gasInside, 0.045), tube(gasToWall, 0.055), tube(gasRise, 0.055), tube(gasHeader, 0.045));
  lineGas.add(rod(0.08, 0.13, SV_GAS, "x", "clayDark"), rod(0.045, 0.1, [SV_GAS[0], SV_GAS[1], 0.45], "z", "clayMid")); // service valve and its cap
  const sleeve = (axis, x0, length, at, startDeg) => { const c = cutawayCylinder({ axis, x0, length, rOuter: 0.115, rInner: 0.075, openDeg: 130, startDeg, tone: "graphite", segments: 40, roughness: 0.9 }); c.position.set(...at); return c; };
  lineGas.add(sleeve("x", -1.14, 0.54, [0, -0.75, 0.35], 83));                  // insulation, outdoors
  lineGas.add(sleeve("x", -0.2, 0.515, [0, -0.75, 0.35], 83));                  // indoors, through the lower bend
  lineGas.add(sleeve("y", -0.75, 1.681, [0.2, 0, 0.35], 113));                  // riser, bend to bend
  lineGas.add(sleeve("x", 0.085, 0.575, [0, GROMMET_GAS[1], 0.35], 83));        // through the upper bend to the coil case
  refPair(lineGas, [gasInside], FLOW.refHotGas, FLOW.refCoolGas, { radius: 0.018 });
  refPair(lineGas, [gasToWall, gasRise], FLOW.refHotGas, FLOW.refCoolGas, { radius: 0.024 });
  refPair(lineGas, [gasHeader], FLOW.refHotGas, FLOW.refCoolGas, { radius: 0.018 });
  stage.registerPart("line_gas", lineGas, { anchor: [-0.9, -0.66, 0.44], accent: "ember" });

  /* ---------------------------------------------------------------- thin liquid line */
  const lineLiq = new THREE.Group(); lineLiq.name = "part_line_liquid";
  const liqToWall = [[-0.4, -1.02, 0.35], [-0.7, -1.02, 0.35], [-1.0, -1.02, 0.35], SV_LIQ];     // heating direction: indoors to outdoors
  const liqRise = route([EXP_IN, GROMMET_LIQ, [0.42, GROMMET_LIQ[1], 0.35], [0.42, -1.02, 0.35], [-0.4, -1.02, 0.35]], 0.08);
  lineLiq.add(tube(liqToWall, 0.034), tube(liqRise, 0.034));
  lineLiq.add(rod(0.06, 0.13, SV_LIQ, "x", "clayDark"), rod(0.035, 0.1, [SV_LIQ[0], SV_LIQ[1], 0.44], "z", "clayMid"));
  refPair(lineLiq, [liqRise, liqToWall], FLOW.refLiquid, FLOW.refLiquid);
  stage.registerPart("line_liquid", lineLiq, { anchor: [-0.9, -1.0, 0.39], accent: "teal" });

  /* ================================================================ INDOOR SECTION */

  /* ---------------------------------------------------------------- cabinet: air handler, coil case, supply plenum, return stub */
  const handler = new THREE.Group(); handler.name = "part_air_handler";
  const box = (y0, y1, tone) => {                                              // back, left and right panels of one section
    const h = y1 - y0, yc = (y0 + y1) / 2;
    handler.add(plate(1.34, h, 0.04, [IX, yc, -0.6], tone), noShadow(plate(0.04, h, 1.2, [0.7, yc, 0], tone)));
    return (yr0) => handler.add(plate(0.04, y1 - yr0, 1.2, [2.0, (yr0 + y1) / 2, 0], tone));
  };
  box(-1.6, -0.02, "clayLight")(-0.3);                                        // air handler: right panel only above the return opening
  box(0.02, 1.23, "clayMid")(0.02);                                           // coil case
  box(1.27, 1.75, "clayLight")(1.27);                                         // supply plenum, open at the top to the ducts
  handler.add(plate(1.34, 0.04, 1.2, [IX, -1.6, 0], "clayMid"));               // floor of the cabinet
  // supply duct stub on top of the plenum: a flange, then back and side walls (the near wall is cut away)
  handler.add(plate(1.34, 0.04, 0.12, [IX, 1.77, -0.54], "clayMid"), plate(0.13, 0.04, 1.2, [0.765, 1.77, 0], "clayMid"), plate(0.13, 0.04, 1.2, [1.935, 1.77, 0], "clayMid"));
  handler.add(plate(1.1, 0.32, 0.04, [IX, 1.95, -0.5], "clayLight"), plate(0.04, 0.32, 1.0, [0.82, 1.95, 0], "clayLight"), plate(0.04, 0.32, 1.0, [1.88, 1.95, 0], "clayLight"));
  handler.add(plate(0.04, 0.14, 1.2, [2.0, -1.53, 0], "clayLight"));           // sill under the return opening
  handler.add(plate(0.25, 0.04, 1.2, [0.815, 0, 0], "clayMid"), plate(0.35, 0.04, 1.2, [1.825, 0, 0], "clayMid")); // deck, open over the blower outlet
  handler.add(plate(0.5, 0.04, 1.2, [2.25, -0.3, 0], "clayMid"), plate(0.5, 0.04, 1.2, [2.25, -1.46, 0], "clayMid"), plate(0.5, 1.2, 0.04, [2.25, -0.88, -0.6], "clayMid")); // return duct stub
  const pleats = finArray({ count: 28, spacing: 0.04, w: 0.07, h: 1.08, d: 0.012, axis: "z", tone: "clayLight" });
  pleats.position.set(2.06, -0.88, 0); handler.add(pleats);                    // filter in the return opening
  [[GROMMET_GAS, 0.085], [GROMMET_LIQ, 0.06]].forEach(([p, r]) => handler.add(rod(r, 0.07, p, "x", "clayDark"))); // grommets where the lines enter
  stage.registerPart("air_handler", handler, { anchor: [2.0, 0.6, 0.3], accent: "cobalt" });

  /* ---------------------------------------------------------------- blower: scroll housing, wheel, motor */
  const blower = new THREE.Group(); blower.name = "part_blower";
  const scroll = cutawayCylinder({ axis: "z", x0: -0.4, length: 0.8, rOuter: 0.5, rInner: 0.47, openDeg: 96, startDeg: 48, tone: "clayMid", segments: 72 });
  scroll.position.set(BX, BY, 0); blower.add(scroll);
  [-0.37, 0.37].forEach((dx) => blower.add(plate(0.03, 0.5, 0.8, [BX + dx, -0.27, 0], "clayMid")));  // outlet walls up to the deck
  const wheel = new THREE.Group();
  const N = 40, wheelBlades = new THREE.InstancedMesh(new THREE.BoxGeometry(0.075, 0.009, 0.7), clay("clayLight", { roughness: 0.6, metalness: 0.2 }), N);
  const dummy = new THREE.Object3D();
  for (let i = 0; i < N; i++) {
    const a = (i / N) * Math.PI * 2;
    dummy.position.set(Math.cos(a) * 0.35, Math.sin(a) * 0.35, 0);
    dummy.rotation.set(0, 0, a + 0.55); // forward-curved blades
    dummy.updateMatrix(); wheelBlades.setMatrixAt(i, dummy.matrix);
  }
  wheelBlades.castShadow = true; wheel.add(wheelBlades);
  [-0.35, 0.35].forEach((z) => { const ring = solid(new THREE.TorusGeometry(0.37, 0.02, 10, 56), "graphite", {}, 40); ring.position.z = z; wheel.add(ring); });
  wheel.add(solid(new THREE.CylinderGeometry(0.37, 0.37, 0.02, 48).rotateX(Math.PI / 2), "clayDark"));
  wheel.position.set(BX, BY, 0); blower.add(wheel);
  blower.add(rod(0.15, 0.44, [BX, BY, 0.02], "z", "graphite", { roughness: 0.5, metalness: 0.3 })); // motor inside the wheel
  [-0.3, 0.3].forEach((dx) => blower.add(plate(0.06, 0.34, 0.8, [BX + dx, -1.42, 0], "clayDark")));  // rails the housing stands on
  stage.registerPart("blower", blower, { anchor: [BX + 0.33, BY + 0.2, 0.41], accent: "orange" });

  /* ---------------------------------------------------------------- indoor coil: two finned slabs leaning together */
  const indoorCoil = new THREE.Group(); indoorCoil.name = "part_indoor_coil";
  const inRows = [];
  [1, -1].forEach((side) => {
    const fins = finArray({ count: 27, spacing: 0.035, w: 0.008, h: SLAB_LEN, d: 0.1, axis: "x", tone: "clayDark" });
    fins.rotation.x = -side * Math.asin(A_SIN);
    fins.position.set(...slabPt(side, SLAB_X, SLAB_LEN / 2));
    indoorCoil.add(fins);
    indoorCoil.add(plate(1.3, 0.04, 0.2, [IX, 0.1, side * 0.5], "clayDark"));                        // drain pan under each slab, panel to panel
    for (let k = 0; k < 6; k++) { const pts = indoorRow(side, k); inRows.push(pts); indoorCoil.add(tube(pts, 0.032)); }
  });
  const tri = new THREE.Shape(); tri.moveTo(-0.56, 0.12); tri.lineTo(0.56, 0.12); tri.lineTo(0, 1.06); tri.closePath();
  [0.95, 1.89].forEach((x) => { const end = solid(new THREE.ExtrudeGeometry(tri, { depth: 0.02, bevelEnabled: false }).rotateY(Math.PI / 2), "clayMid"); end.position.set(x - 0.01, 0, 0); indoorCoil.add(end); }); // end plates close the A so air must go through the fins
  coilFlows(indoorCoil, inRows, "heat");
  stage.registerPart("indoor_coil", indoorCoil, { anchor: slabPt(1, 1.5, 0.5, 0.07), accent: "ember" });

  /* ---------------------------------------------------------------- indoor expansion device and its two feeder tubes */
  const expIn = new THREE.Group(); expIn.name = "part_exp_indoor";
  const nearEnd = slabPt(1, HEADER_X, SLAB_S[5], 0.05), farEnd = slabPt(-1, HEADER_X, SLAB_S[5], 0.05), expInOut = [EXP_IN[0], EXP_IN[1] - 0.08, EXP_IN[2]];
  const feedNear = [nearEnd, [HEADER_X, 0.37, 0.44], [HEADER_X, 0.44, 0.38], expInOut];             // heating direction: coil to device
  const feedFar = [farEnd, [HEADER_X, 0.27, -0.3], [HEADER_X, 0.3, 0.12], [HEADER_X, 0.4, 0.3], expInOut];
  expIn.add(tube(feedNear, 0.026), tube(feedFar, 0.026));
  expIn.add(rod(0.055, 0.15, EXP_IN, "y", "clayLight", { metalness: 0.35, roughness: 0.4 }));        // valve body
  expIn.add(rod(0.075, 0.03, [EXP_IN[0], EXP_IN[1] + 0.09, EXP_IN[2]], "y", "clayDark"));            // its sensing head
  refPair(expIn, [feedNear, feedFar], FLOW.refLiquid, FLOW.refCoolGas, { radius: 0.012 });
  stage.registerPart("exp_indoor", expIn, { anchor: EXP_IN_ANCHOR, accent: "orange" });

  /* ---------------------------------------------------------------- electric backup heater in the supply plenum */
  const backup = new THREE.Group(); backup.name = "part_backup_heat";
  const coilPath = (z) => { const pts = []; for (let i = 0; i <= 120; i++) { const a = (i / 120) * Math.PI * 2 * 12; pts.push(new THREE.Vector3(0.8 + (i / 120) * 1.1, 1.5 + Math.cos(a) * 0.05, z + Math.sin(a) * 0.05)); } return new THREE.CatmullRomCurve3(pts); };
  const glowMat = new THREE.MeshBasicMaterial({ color: 0xff5a2a, transparent: true, opacity: 0.9, depthWrite: false });
  const glowGroup = new THREE.Group();
  [-0.32, 0, 0.32].forEach((z) => {
    const path = coilPath(z);
    const wire = new THREE.Mesh(new THREE.TubeGeometry(path, 240, 0.011, 6, false), clay("graphite", { metalness: 0.4 })); // element wire
    wire.castShadow = true; backup.add(wire);
    glowGroup.add(new THREE.Mesh(new THREE.TubeGeometry(path, 240, 0.016, 6, false), glowMat));
    backup.add(rod(0.03, 1.26, [IX, 1.5, z], "x", "clayLight"));                                     // ceramic support rod, panel to panel
  });
  backup.add(plate(0.05, 0.2, 0.9, [0.745, 1.5, 0], "clayDark"), plate(0.05, 0.2, 0.9, [1.955, 1.5, 0], "clayDark")); // end brackets on the panels
  glowGroup.visible = false; backup.add(glowGroup);
  stage.registerPart("backup_heat", backup, { anchor: [1.7, 1.56, 0.37], accent: "ember" });

  /* ================================================================ AIR */

  /* ---------------------------------------------------------------- house air: in through the filter, up through the coil, out the top */
  const SIDE_Z = [0.5, -0.5];
  const airIn = flowRibbon({
    curves: SIDE_Z.map((z) => [[2.85, -0.9, z * 0.8], [2.2, -0.9, z * 0.8], [1.85, -0.88, z * 1.02], [1.55, -0.86, z], [BX, BY, z * 0.5], [BX, -0.45, z * 0.4], [BX, -0.04, z * 0.36]]),
    radius: 0.036, color: AIR.in, speed: 0.6, particleCount: 14, opacity: 0.55,
  });
  const airOut = flowRibbon({
    curves: [1.1, 1.62].flatMap((x) => SIDE_Z.map((z) => { const s = Math.sign(z); return [[x, -0.02, s * 0.16], [x, 0.36, s * 0.12], [x, 0.62, s * 0.3], [x, 0.98, s * 0.5], [x, 1.36, s * 0.42], [x, 1.78, s * 0.38], [x, 2.25, s * 0.36]]; })),
    radius: 0.036, color: AIR.warm, colorStops: { start: AIR.in, end: AIR.warm, midAt: 0.26 }, speed: 0.6, particleCount: 24, opacity: 0.55,
  });
  const houseAir = new THREE.Group(); houseAir.add(airIn.group, airOut.group);
  stage.registerPart("house_air", houseAir, { anchor: [1.62, 1.95, 0.38], accent: "orange" });

  /* ---------------------------------------------------------------- outdoor air: in through the coil on two sides, out the top */
  const outAir = flowRibbon({
    curves: [
      ...[-2.6, -1.75].map((x) => [[x, -0.4, -1.5], [x, -0.4, -1.0], [x, -0.3, -0.6], [OX + (x - OX) * 0.75, 0.1, -0.38], [OX + (x - OX) * 0.6, 0.6, -0.3], [OX + (x - OX) * 0.6, 1.5, -0.3]]),
      ...[-0.25, 0.45].map((z) => [[-3.5, -0.4, z], [-3.1, -0.4, z], [-2.7, -0.3, z], [-2.52, 0.1, z * 0.75], [-2.45, 0.6, z * 0.6], [-2.45, 1.5, z * 0.6]]),
    ],
    radius: 0.036, color: AIR.in, colorStops: { start: AIR.in, end: AIR.cool, midAt: 0.4 }, speed: 0.6, particleCount: 24, opacity: 0.5,
  });
  const outdoorAir = new THREE.Group(); outdoorAir.add(outAir.group);
  stage.registerPart("outdoor_air", outdoorAir, { anchor: [-2.45, 1.3, 0.27], accent: "teal" });

  /* ---------------------------------------------------------------- names that follow the mode (hot coil, cold coil, working expansion device) */
  const ANCHOR = {
    indoor_coil: slabPt(1, 1.5, 0.5, 0.07), outdoor_coil: [-1.72, 0.06, -0.74],
    exp_outdoor: EXP_OUT_ANCHOR, exp_indoor: EXP_IN_ANCHOR,
    house_air: [1.62, 1.95, 0.38], outdoor_air: [-2.45, 1.3, 0.27],
  };
  const markers = {};
  for (const name of Object.keys(ALIAS)) {
    markers[name] = new THREE.Group(); markers[name].name = "part_" + name;
    stage.registerPart(name, markers[name], { anchor: [0, 0, 0] });
  }

  let mode = "heat", focus = null, cam = null, fanSpeed = 0, blowerSpeed = 0;
  const real = (id) => ALIAS[id]?.[mode] ?? id;
  const placeMarkers = () => { for (const name of Object.keys(ALIAS)) markers[name].position.set(...ANCHOR[real(name)]); };
  const applyFocus = () => {
    if (!focus || !focus.ids || !focus.ids.length) return stage.setFocus(null);
    const accents = {};
    for (const [id, a] of Object.entries(focus.accents || {})) accents[real(id)] = a;
    stage.setFocus([...new Set(focus.ids.map(real))], accents);
  };
  const applyCamera = () => { if (cam) stage.goToCamera(CAMERA_BY_MODE[cam.preset]?.[mode] ?? cam.preset, cam.zoom); };
  placeMarkers();
  slide.position.x = VX - 0.11;

  const handle = sceneHandle(stage, (d, sim, t) => {
    const next = sim.heating === false ? "cool" : "heat";
    if (next !== mode) { mode = next; placeMarkers(); applyFocus(); if (cam && CAMERA_BY_MODE[cam.preset]) applyCamera(); }
    const heat = mode === "heat", on = sim.running !== false;
    const load = Number(sim.compressorNorm ?? 0.5), fanN = Number(sim.outdoorFanNorm ?? 0.7), blowN = Number(sim.blowerNorm ?? 0.75);
    const ease = 1 - Math.exp(-d * 3);

    // fans coast up and down rather than snapping
    fanSpeed += ((on ? 4 + 14 * fanN : 0) - fanSpeed) * ease;
    blowerSpeed += ((on ? 2.2 + 7.5 * blowN : 0) - blowerSpeed) * ease;
    blades.rotation.x += d * fanSpeed;
    wheel.rotation.z -= d * blowerSpeed;

    // reversing valve slide: over the outdoor-coil port in heating, over the indoor-coil port in cooling
    slide.position.x += (VX + (heat ? -0.11 : 0.11) - slide.position.x) * (1 - Math.exp(-d * 6));

    // refrigerant: only the current mode's set is drawn; it slows with the load and stops when the unit is off
    const ref = { speedScale: on ? 0.35 + 0.9 * load : 0, opacityScale: on ? 0.8 + 0.3 * load : 0.03 };
    flows.heat.forEach((r) => { r.group.visible = heat; if (heat) r.update(d, ref); });
    flows.cool.forEach((r) => { r.group.visible = !heat; if (!heat) r.update(d, ref); });
    flows.both.forEach((r) => r.update(d, ref));

    // house air leaves warm in heating and cool in cooling; outdoor air leaves cooled in heating and warmed in cooling
    const house = { speedScale: on ? 0.35 + blowN : 0, opacityScale: on ? 0.65 + 0.45 * blowN : 0.04 };
    airIn.update(d, house);
    airOut.update(d, { ...house, colorHex: heat ? AIR.warm : AIR.cool });
    outAir.update(d, { speedScale: on ? 0.35 + fanN : 0, opacityScale: on ? 0.6 + 0.5 * fanN : 0.04, colorHex: heat ? AIR.cool : AIR.warm });

    // backup heater glows only when the model says it is helping
    const b = Number(sim.backupNorm ?? 0);
    glowGroup.visible = Boolean(sim.backupOn);
    glowMat.opacity = Math.min(1, 0.45 + 0.55 * b) * (0.94 + 0.06 * Math.sin(t * 9));
  });

  // The page asks for focus and camera by step. Translate the mode-following names before passing them on.
  handle.setFocus = (ids, accents) => { focus = { ids, accents }; applyFocus(); };
  handle.setCamera = (preset, zoom) => { cam = { preset: preset || "hero", zoom }; applyCamera(); };
  return handle;
}

globalThis.STUDIO_SCENE = { mount };
