import * as THREE from "three";
import { addArchitecturalEdges, baseMount, boxPlate, createStudioStage, flowRibbon, gear } from "lesson-engine";
import { FLOW, glow, sceneHandle } from "../_shared/scene-kit.mjs";

/**
 * A leak sensor system with an automatic shutoff valve, in the basement of a detached house. Drawn as a cutaway
 * like an architect's section: the left end of the drawing is cut straight through the foundation wall, the floor
 * slab and the soil (the plane X 0), and so are the front edge of the floor (Z 1.3), the top of the wall (Y 2.4)
 * and the right end (X 6.4). Cut faces carry section shading.
 *
 * VERIFIED_ARCHITECTURE (one common layout; makers and houses differ, see the Evidence limits):
 *   - Setting: the concrete foundation wall stands on its footing; the concrete floor slab sits on the soil and
 *     butts against the wall. Outside, the soil comes up to grade, below the top of the wall.
 *   - The water service. The main comes in from the street through the foundation wall, in a sleeve, near the left.
 *     It turns up, through the main shutoff valve (a ball valve closed by hand with its lever) and then the water
 *     meter, which belongs to the water utility. Above the meter it turns along the wall, through the motorised
 *     ball valve (an actuator box clamped on top turns the valve's stem) and an inline flow sensor, then up to the
 *     cold water main, which runs along the wall under the top of the drawing to the laundry.
 *   - The hub hangs on the wall above the valve, with a status light. A cable runs from it to the actuator and one
 *     to the flow sensor; a short cord plugs it into an outlet. The leak sensors talk to it by radio.
 *   - Branches off the cold main: the water heater's cold inlet, the bar sink and the laundry box. Hot water leaves
 *     the top of the water heater and runs in front of the cold main to the bar sink and the laundry box.
 *   - The sump pit has a lid; its pump's discharge pipe rises and leaves through the wall in a sleeve. Its cord
 *     plugs into an outlet. The bar sink cabinet has its doors off so the stop valves, the trap and the sensor
 *     inside show; the drain drops through the floor. The washer's hoses hang from the laundry box down behind it to inlets low on its back panel.
 *   - Leak sensors (small pucks): beside the water heater, beside the sump, inside the sink cabinet and on the
 *     floor near the washer. The washer's sensor moves with the Sensor distance control.
 *   - The leak: the cold hose has split behind the washer, below the laundry box. Water sprays out over the washer
 *     onto the floor and spreads as a circle whose radius comes from the model. When it reaches the sensor, the
 *     sensor signals the hub (gold dots through the air), the hub signals the valve (gold dots along the cable)
 *     and the ball turns across the pipe. With sensors only there is no valve and the water keeps running.
 *   - Layers: the actuator's cover comes off to show the motor, the gears and the stem down to the ball. The
 *     valve body is always drawn cut open, so the ball and its bore show.
 *   - Colours: water in the pipes cold-water blue (it moves only while water is leaking out); water that has
 *     escaped (spray and the spreading circle) a separate cyan; the signal gold. The house is calm clay and
 *     natural tones; the plumbing and the devices carry fuller colour.
 *   - Canonical numbers used by the model: 20 L/min leak, sensor 1 m away, water 3 mm deep, wet after 28 s,
 *     12.8 L out with the valve, 2409 L without it.
 *
 * Coordinates: 1 unit is 1 m for heights and for the size of the appliances, but the floor is squeezed: distances
 * across it are drawn at about half size (FLOOR_SCALE), and the water circle and the moving sensor use the same
 * half scale. Pipes are drawn about three to four times their real size; the meter, the valves, the hub and the sensors
 * about two to four times.
 * Y is up and the top of the floor slab is at Y 0. X runs along the back wall from the section at X 0 to X 6.4.
 * Z runs from outdoors (-Z) into the basement (+Z); the inside face of the back wall is at Z -1.5. The camera looks
 * from the front left.
 */

/* ------------------------------------------------------------------ layout */
const XR = 6.4, XS = 1.55;                         // right end; the seam between the two room pieces
const ZB = -1.5, ZWO = -1.7, ZF = 1.3;             // wall inside face, wall outside face, front edge of the floor
const TOP = 2.4, SLAB_BOT = -0.1, SOIL_BOT = -0.45, GRADE = 1.85, SOIL_Z0 = -2.3;
const FOOT = { z0: -1.85, z1: -1.35, y0: -0.4 };
const ZW = -1.38, ZH = -1.28, RP = 0.04;           // cold pipes, hot pipes, pipe radius
const RX = 0.45, ENTRY_Y = 0.12, RUN_Y = 1.2, VX = 0.82, FX = 1.15, UX = 1.4, MY = 2.05, HY = 2.2;
const METER_Y = 0.7, HV_Y = 0.34;
const HTR = { x: 1.85, z: -1.2, r: 0.25, top: 1.5 };
const SUMP = { x: 2.4, z: -1.08, r: 0.2 };
const SINK = { x0: 2.68, x1: 3.32, z0: -1.2, z1: -0.7, top: 0.88 };
const WASH = { x0: 5.5, x1: 6.15, z0: -1.25, z1: -0.6, h: 0.88 };
const LBOX = { x: 5.82, y: 1.62, z0: -1.5, z1: -1.32, w: 0.34, h: 0.26 };
const HUB = { x: 1.0, y: 1.94, z: -1.475 };
const ACT = { y0: 1.33, y1: 1.68, z0: -1.485, z1: -1.13, x0: 0.6, x1: 1.04 };
const LEAK = { x: 5.3, z: -1.0 };                  // where the spray lands: the centre of the spreading water
const BURST = [5.74, 1.2, -1.37];                  // where the cold hose splits, in the gap behind the washer
const FLOOR_SCALE = 0.5;                           // drawn units per real metre across the floor
const SENSOR_DIR = new THREE.Vector2(-0.6, 0.8);   // the washer's sensor moves out this way as the distance grows
const SPOTS = { heater: [HTR.x, -0.78], sump: [SUMP.x, -0.7], sink: [2.82, -0.9] };

const COLOUR = {
  concrete: 0xd8d5cd, soil: 0xa08e79, grass: 0x8aa570, copper: 0xc5793f, brass: 0xc9a043, red: 0xcf4a35,
  blue: 0x3d7fd6, white: 0xf3f2ee, actuator: 0x5d7fa3, steel: 0xc4c8cd, wood: 0xd8bc90, counter: 0xb9b4aa,
  rubber: 0x3b3f46, cable: 0x4a4f58, pvc: 0xf0efe9, sensor: 0xf4f4f0, gear: 0xb8a37a, motor: 0x8a93a0,
  floorWater: 0x4fd8e8, floorEdge: 0x1597b5, signal: 0xf2b632, bore: 0x2a2730,
};

// Camera presets: azimuth from straight at the back wall round toward the section side (-X), and elevation,
// in degrees. The camera is orthographic, so presets only re-aim and zoom.
function view(az, el, target, zoom) {
  const a = (az * Math.PI) / 180, e = (el * Math.PI) / 180, D = 18;
  return { position: [target[0] - D * Math.sin(a) * Math.cos(e), target[1] + D * Math.sin(e), target[2] + D * Math.cos(a) * Math.cos(e)], target, zoom };
}
const CAMERA_PRESETS = {
  hero: view(28, 20, [3.05, 0.62, -0.2], 0.5),
  service: view(30, 14, [0.72, 0.86, -1.0], 0.98),
  actuator: view(10, 28, [0.85, 0.87, -1.3], 1.065),
  sensors: view(24, 26, [3.2, 0.55, -0.25], 0.5),
  burst: view(22, 22, [3.7, 0.55, -0.3], 0.56),
  close: view(26, 22, [3.2, 0.6, -0.25], 0.5),
  problems: view(30, 22, [3.05, 0.6, -0.2], 0.5),
  tryit: view(26, 22, [2.45, 0.6, -0.25], 0.5),
};

/* ------------------------------------------------------------------ materials */
const matCache = new Map();
function mat(hex, o = {}) {
  const key = hex + JSON.stringify(o);
  if (!matCache.has(key)) {
    const m = new THREE.MeshStandardMaterial({ color: hex, roughness: o.roughness ?? 0.55, metalness: o.metalness ?? 0.1, side: o.side ?? THREE.FrontSide });
    if (o.lock !== false) m.userData.lockColor = true;   // real colours stay put; focus dims the rest
    if (o.keepDark) m.userData.keepDark = true;
    matCache.set(key, m);
  }
  return matCache.get(key);
}
const COPPER = () => mat(COLOUR.copper, { roughness: 0.4, metalness: 0.35 });
const BRASS = () => mat(COLOUR.brass, { roughness: 0.38, metalness: 0.45 });

function mesh(geo, material, edge = 0) {
  const m = new THREE.Mesh(geo, material);
  m.castShadow = true; m.receiveShadow = true;
  if (edge) addArchitecturalEdges(m, edge);
  return m;
}
// a box from corner to corner
function box(x0, x1, y0, y1, z0, z1, material, edge = 30) {
  const m = mesh(new THREE.BoxGeometry(x1 - x0, y1 - y0, z1 - z0), material, edge);
  m.position.set((x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2);
  return m;
}
// a cylinder along X, Y or Z, centred at `at`
function cyl(r, len, at, axis, material, edge = 0, seg = 28) {
  const g = new THREE.CylinderGeometry(r, r, len, seg);
  if (axis === "x") g.rotateZ(Math.PI / 2);
  if (axis === "z") g.rotateX(Math.PI / 2);
  const m = mesh(g, material, edge);
  m.position.set(at[0], at[1], at[2]);
  return m;
}
// a hex nut or collar, axis X, Y or Z
const hex = (r, len, at, axis, material) => { const m = cyl(r, len, at, axis, material, 30, 6); return m; };

/* ------------------------------------------------------------------ section shading */
const SECTION = {
  concrete: { base: "#dcd8d0", ink: "#9c978d", scale: 0.45 },
  soil: { base: "#a8957f", ink: "#73614d", scale: 0.4 },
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
  if (kind === "concrete") {
    for (let i = 0; i < 70; i++) { g.beginPath(); g.arc(rnd() * N, rnd() * N, 0.8 + rnd() * 1.1, 0, Math.PI * 2); g.fill(); }
    for (let i = 0; i < 9; i++) {
      const x = rnd() * N, y = rnd() * N, r = 3 + rnd() * 3, a = rnd() * 6;
      g.beginPath(); for (let k = 0; k < 3; k++) g.lineTo(x + r * Math.cos(a + k * 2.1), y + r * Math.sin(a + k * 2.1)); g.closePath(); g.stroke();
    }
  } else {
    for (let x = -N; x < N * 2; x += 18) { g.beginPath(); g.moveTo(x, N); g.lineTo(x + N, 0); g.stroke(); }
    for (let i = 0; i < 40; i++) { g.beginPath(); g.arc(rnd() * N, rnd() * N, 1.1, 0, Math.PI * 2); g.fill(); }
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
// A cut face: a rectangle in the plane axis = at, facing `sign` along that axis. (a0, a1, b0, b1) are the other
// two coordinates in the order (z, y) for X, (x, y) for Z and (x, z) for Y. Texture coordinates are world units.
function cutFace(axis, at, sign, a0, a1, b0, b1, kind) {
  const P = (a, b) => (axis === "x" ? [at + sign * 0.003, b, a] : axis === "z" ? [a, b, at + sign * 0.003] : [a, at + sign * 0.003, b]);
  const pts = [P(a0, b0), P(a1, b0), P(a1, b1), P(a0, b1)];
  const g = new THREE.BufferGeometry();
  g.setAttribute("position", new THREE.Float32BufferAttribute(pts.flat(), 3));
  g.setAttribute("uv", new THREE.Float32BufferAttribute([a0, b0, a1, b0, a1, b1, a0, b1], 2));
  // winding so the face points along +sign of its axis
  const n = new THREE.Vector3().subVectors(new THREE.Vector3(...pts[1]), new THREE.Vector3(...pts[0]))
    .cross(new THREE.Vector3().subVectors(new THREE.Vector3(...pts[2]), new THREE.Vector3(...pts[0])));
  const want = axis === "x" ? n.x : axis === "y" ? n.y : n.z;
  g.setIndex(want * sign > 0 ? [0, 1, 2, 0, 2, 3] : [0, 2, 1, 0, 3, 2]);
  g.computeVertexNormals();
  const m = new THREE.Mesh(g, sectionMaterial(kind));
  m.receiveShadow = true;
  return m;
}

/* ------------------------------------------------------------------ pipes */
// straight runs joined by rounded corners
function elbowPath(pts, rad = 0.1) {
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
const tube = (pts, r, material, rad = 0.1, n = 0) => mesh(new THREE.TubeGeometry(elbowPath(pts, rad), n || Math.max(24, pts.length * 24), r, 16, false), material);
// points along a path, shifted toward the camera (+Z) so a flow drawn beside a pipe shows in front of it
const beside = (pts, rad, dz, n = 40) => elbowPath(pts, rad).getSpacedPoints(n).map((v) => [v.x, v.y, v.z + dz]);
const waterRibbon = (curves, particleCount = 10) =>
  flowRibbon({ curves, radius: 0.03, color: FLOW.coldWater, speed: 0.55, particleCount, opacity: 0.95, swirlAmp: 0.002 });

/* ------------------------------------------------------------------ the valve body, drawn cut open */
// The back half of a short tube along X (centre at the origin): outer and inner walls, both ends and the two
// cut faces, so it reads as a solid casting sliced down the middle.
function halfShellX(rO, rI, len) {
  const prof = [new THREE.Vector2(rI, -len / 2), new THREE.Vector2(rO, -len / 2), new THREE.Vector2(rO, len / 2), new THREE.Vector2(rI, len / 2), new THREE.Vector2(rI, -len / 2)];
  const g = new THREE.LatheGeometry(prof, 32, Math.PI / 2, Math.PI);  // phi from 90 to 270 degrees: the half at z < 0
  const faces = [];
  [1, -1].forEach((s) => {
    const f = new THREE.PlaneGeometry(rO - rI, len);
    f.translate(s * (rO + rI) / 2, 0, 0);
    faces.push(f);
  });
  const geos = [g, ...faces].map((x) => x.toNonIndexed());
  const merged = new THREE.BufferGeometry();
  const pos = [], nrm = [];
  geos.forEach((x) => { x.computeVertexNormals(); pos.push(...x.attributes.position.array); nrm.push(...x.attributes.normal.array); });
  merged.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3));
  merged.setAttribute("normal", new THREE.Float32BufferAttribute(nrm, 3));
  merged.rotateZ(-Math.PI / 2);   // lathe axis Y -> X
  return merged;
}

/* ------------------------------------------------------------------ the spreading water */
// A circle of radius r around the leak, cut off where it meets the walls and the edges of the drawn floor.
const FAN_N = 120;
function makeWaterDisc() {
  const pos = new Float32Array((FAN_N + 2) * 3);
  const g = new THREE.BufferGeometry();
  g.setAttribute("position", new THREE.BufferAttribute(pos, 3));
  const idx = [];
  for (let i = 1; i <= FAN_N; i++) idx.push(0, i + 1, i);
  g.setIndex(idx);
  const edgePos = new Float32Array(FAN_N * 3);
  const eg = new THREE.BufferGeometry();
  eg.setAttribute("position", new THREE.BufferAttribute(edgePos, 3));
  return { g, eg, pos, edgePos };
}
// distance from the leak to the edge of the floor rectangle along direction (dx, dz)
function toFloorEdge(dx, dz) {
  let t = Infinity;
  if (dx > 1e-6) t = Math.min(t, (XR - LEAK.x) / dx);
  if (dx < -1e-6) t = Math.min(t, (0 - LEAK.x) / dx);
  if (dz > 1e-6) t = Math.min(t, (ZF - LEAK.z) / dz);
  if (dz < -1e-6) t = Math.min(t, (ZB - LEAK.z) / dz);
  return t;
}
function setDisc(d, r) {
  const y = 0.006;
  d.pos[0] = LEAK.x; d.pos[1] = y; d.pos[2] = LEAK.z;
  for (let i = 0; i <= FAN_N; i++) {
    const a = (i / FAN_N) * Math.PI * 2, dx = Math.cos(a), dz = Math.sin(a);
    const rr = Math.max(0.0001, Math.min(r, toFloorEdge(dx, dz) - 0.004));
    const k = (i + 1) * 3;
    d.pos[k] = LEAK.x + dx * rr; d.pos[k + 1] = y; d.pos[k + 2] = LEAK.z + dz * rr;
    if (i < FAN_N) { d.edgePos[i * 3] = d.pos[k]; d.edgePos[i * 3 + 1] = y + 0.002; d.edgePos[i * 3 + 2] = d.pos[k + 2]; }
  }
  d.g.attributes.position.needsUpdate = true;
  d.eg.attributes.position.needsUpdate = true;
}

export function mount(canvas, ctx = {}) {
  const stage = createStudioStage(canvas, {
    theme: ctx.theme === "dark" ? "dark" : "light",
    frustumSize: 4.2,
    cameraPresets: CAMERA_PRESETS,
    initialCamera: "hero",
    pixelRatioCap: 2,
  });
  stage.root.add(baseMount({ y: SOIL_BOT - 0.02, radius: 5.0 }));
  const parts = {};
  const reg = (id, group, anchor, accent) => { group.name = "part_" + id; parts[id] = group; stage.registerPart(id, group, { anchor, accent }); return group; };

  /* ---------------------------------------------------------------- the basement, in two pieces */
  const concrete = mat(COLOUR.concrete, { roughness: 0.9, metalness: 0, lock: true });
  const soilMat = mat(COLOUR.soil, { roughness: 0.95, metalness: 0, lock: true });
  const grassMat = mat(COLOUR.grass, { roughness: 0.95, metalness: 0, lock: true });
  // The wall piece: the foundation wall on its footing, with the soil outside it and under the footing.
  function wallPiece(x0, x1, ends) {
    const g = new THREE.Group();
    g.add(box(x0, x1, SLAB_BOT, TOP, ZWO, ZB, concrete, 0));                 // foundation wall
    g.add(box(x0, x1, FOOT.y0, SLAB_BOT, FOOT.z0, FOOT.z1, concrete, 0));     // footing
    g.add(box(x0, x1, SOIL_BOT, FOOT.y0, FOOT.z0, FOOT.z1, soilMat, 0));      // soil under the footing
    g.add(box(x0, x1, SOIL_BOT, SLAB_BOT, SOIL_Z0, FOOT.z0, soilMat, 0));     // soil outside, beside the footing
    g.add(box(x0, x1, SLAB_BOT, GRADE, SOIL_Z0, ZWO, soilMat, 0));           // soil outside the wall, up to grade
    g.add(box(x0, x1, GRADE, GRADE + 0.03, SOIL_Z0, ZWO, grassMat, 0));      // grass at grade
    ends.forEach(([x, s]) => {
      g.add(cutFace("x", x, s, ZWO, ZB, SLAB_BOT, TOP, "concrete"));
      g.add(cutFace("x", x, s, FOOT.z0, FOOT.z1, FOOT.y0, SLAB_BOT, "concrete"));
      g.add(cutFace("x", x, s, FOOT.z0, FOOT.z1, SOIL_BOT, FOOT.y0, "soil"));
      g.add(cutFace("x", x, s, SOIL_Z0, FOOT.z0, SOIL_BOT, SLAB_BOT, "soil"));
      g.add(cutFace("x", x, s, SOIL_Z0, ZWO, SLAB_BOT, GRADE, "soil"));
    });
    g.add(cutFace("y", TOP, 1, x0, x1, ZWO, ZB, "concrete"));
    return g;
  }
  // The floor piece: the slab and the soil under it, out to the front section.
  function floorPiece(x0, x1, ends) {
    const g = new THREE.Group();
    g.add(box(x0, x1, SLAB_BOT, 0, ZB, ZF, concrete, 0));                     // floor slab
    g.add(box(x0, x1, SOIL_BOT, SLAB_BOT, FOOT.z1, ZF, soilMat, 0));         // soil under the slab
    ends.forEach(([x, s]) => {
      g.add(cutFace("x", x, s, ZB, ZF, SLAB_BOT, 0, "concrete"));
      g.add(cutFace("x", x, s, FOOT.z1, ZF, SOIL_BOT, SLAB_BOT, "soil"));
    });
    g.add(cutFace("z", ZF, 1, x0, x1, SLAB_BOT, 0, "concrete"));
    g.add(cutFace("z", ZF, 1, x0, x1, SOIL_BOT, SLAB_BOT, "soil"));
    return g;
  }
  // Left of the seam the wall and the floor are separate parts, so the close-ups can show the wall on its own.
  reg("wall_a", wallPiece(0, XS, [[0, -1]]), [0.0, 1.2, -1.6], "cobalt");
  reg("floor_a", floorPiece(0, XS, [[0, -1]]), [0.6, 0.0, 0.9], "cobalt");
  const roomB = new THREE.Group();
  roomB.add(wallPiece(XS, XR, [[XR, 1]]), floorPiece(XS, XR, [[XR, 1]]));
  reg("room_b", roomB, [4.4, 0.0, 0.9], "cobalt");

  /* ---------------------------------------------------------------- the water service: wall to the cold main */
  const copper = COPPER(), brass = BRASS();
  const service = new THREE.Group();
  service.add(tube([[RX, ENTRY_Y, ZB - 0.05], [RX, ENTRY_Y, ZW], [RX, HV_Y - 0.06, ZW]], RP, copper, 0.08));   // in through the wall and up
  service.add(cyl(0.075, 0.03, [RX, ENTRY_Y, ZB + 0.012], "z", mat(COLOUR.steel, { metalness: 0.4 }), 30));        // sleeve plate on the wall
  service.add(tube([[RX, HV_Y + 0.08, ZW], [RX, METER_Y - 0.15, ZW]], RP, copper));                             // main shutoff to meter
  service.add(tube([[RX, METER_Y + 0.15, ZW], [RX, RUN_Y, ZW], [VX - 0.12, RUN_Y, ZW]], RP, copper, 0.12));       // meter, up and along to the valve
  service.add(tube([[FX + 0.07, RUN_Y, ZW], [UX, RUN_Y, ZW], [UX, MY, ZW], [XS - 0.02, MY, ZW]], RP, copper, 0.12)); // flow sensor, up to the cold main
  service.add(hex(RP + 0.014, 0.05, [XS, MY, ZW], "x", brass));                                                  // coupling at the seam
  const spool = tube([[VX - 0.12, RUN_Y, ZW], [FX + 0.07, RUN_Y, ZW]], RP, copper);                              // plain pipe where no valve is fitted
  service.add(spool);
  // pipe straps to the wall
  [[RX, 0.98], [UX, 1.7]].forEach(([x, y]) => service.add(box(x - 0.015, x + 0.015, y - 0.04, y + 0.04, ZB, ZW - RP + 0.005, mat(COLOUR.steel, { metalness: 0.4 }), 30)));
  reg("service_pipe", service, [UX + RP, 1.62, ZW + 0.02], "cobalt");

  // main shutoff: a ball valve closed by hand; the lever lies along the pipe when open
  const shutoff = new THREE.Group();
  shutoff.add(cyl(0.058, 0.1, [RX, HV_Y, ZW], "y", brass, 30));
  shutoff.add(hex(RP + 0.018, 0.035, [RX, HV_Y - 0.065, ZW], "y", brass));
  shutoff.add(hex(RP + 0.018, 0.035, [RX, HV_Y + 0.065, ZW], "y", brass));
  shutoff.add(cyl(0.016, 0.05, [RX, HV_Y, ZW + 0.075], "z", brass));                                          // stem
  shutoff.add(box(RX - 0.018, RX + 0.018, HV_Y - 0.03, HV_Y + 0.2, ZW + 0.095, ZW + 0.115, mat(COLOUR.red, { roughness: 0.5 })));  // lever
  reg("main_shutoff", shutoff, [RX + 0.06, HV_Y, ZW + 0.06], "orange");

  // water meter: bronze body, register on the front, couplings above and below
  const meter = new THREE.Group();
  meter.add(cyl(0.12, 0.14, [RX, METER_Y, ZW], "z", mat(0xa8773f, { roughness: 0.45, metalness: 0.4 }), 30, 36));
  meter.add(cyl(0.095, 0.035, [RX, METER_Y, ZW + 0.087], "z", mat(0x6b88a6, { roughness: 0.5 }), 30, 36));
  meter.add(cyl(0.075, 0.008, [RX, METER_Y, ZW + 0.108], "z", mat(COLOUR.white, { roughness: 0.3 }), 0, 36));
  const pointer = box(-0.004, 0.004, 0, 0.06, -0.003, 0.003, mat(COLOUR.red), 0);
  pointer.position.set(RX, METER_Y, ZW + 0.115);
  meter.add(pointer);
  [-1, 1].forEach((s) => {
    meter.add(cyl(0.05, 0.05, [RX, METER_Y + s * 0.135, ZW], "y", mat(0xa8773f, { roughness: 0.45, metalness: 0.4 })));
    meter.add(hex(RP + 0.02, 0.04, [RX, METER_Y + s * 0.165, ZW], "y", brass));
  });
  reg("meter", meter, [RX + 0.1, METER_Y + 0.05, ZW + 0.09], "orange");

  // motorised ball valve: brass body cut open, ball with its bore, stem up to the actuator
  const valve = new THREE.Group();
  valve.add(mesh(halfShellX(0.1, 0.08, 0.16), mat(COLOUR.brass, { roughness: 0.38, metalness: 0.45, side: THREE.DoubleSide }), 0).translateX(VX).translateY(RUN_Y).translateZ(ZW));
  [-1, 1].forEach((s) => valve.add(hex(0.088, 0.05, [VX + s * 0.105, RUN_Y, ZW], "x", brass)));
  const ball = new THREE.Group();
  ball.add(mesh(new THREE.SphereGeometry(0.07, 32, 20), mat(COLOUR.steel, { roughness: 0.25, metalness: 0.6 })));
  const boreMat = new THREE.MeshBasicMaterial({ color: COLOUR.bore });
  boreMat.userData.keepDark = true;
  const bore = new THREE.Mesh(new THREE.CylinderGeometry(0.038, 0.038, 0.124, 20).rotateZ(Math.PI / 2), boreMat);
  bore.userData.keepDark = true;
  ball.add(bore);
  ball.position.set(VX, RUN_Y, ZW);
  valve.add(ball);
  valve.add(cyl(0.012, ACT.y0 - RUN_Y, [VX, (RUN_Y + ACT.y0) / 2, ZW], "y", mat(COLOUR.steel, { metalness: 0.5 })));  // stem
  reg("auto_valve", valve, [VX, RUN_Y - 0.03, ZW + 0.075], "orange");

  // actuator: base and bracket on the valve, a motor, two gears, and a position pointer on top
  const actuator = new THREE.Group();
  actuator.add(box(ACT.x0, ACT.x1, ACT.y0, ACT.y0 + 0.02, ACT.z0, ACT.z1, mat(COLOUR.actuator, { roughness: 0.5 })));      // base plate
  actuator.add(box(VX - 0.05, VX + 0.05, RUN_Y + 0.1, ACT.y0, ZW - 0.035, ZW - 0.015, mat(COLOUR.steel, { metalness: 0.5 })));  // bracket behind the stem
  // the pinion's pitch circle touches the wheel's: centre distance (10 + 24) x 0.008 / 2 = 0.136
  const gearY = ACT.y0 + 0.05;
  const motorX = VX - 0.136 * Math.cos(0.35), motorZ = ZW - 0.136 * Math.sin(0.35);   // behind and left of the wheel, so the wheel shows
  actuator.add(cyl(0.05, 0.16, [motorX, gearY + 0.12, motorZ], "y", mat(COLOUR.motor, { roughness: 0.4, metalness: 0.4 }), 30));   // motor
  actuator.add(cyl(0.007, 0.06, [motorX, gearY + 0.025, motorZ], "y", mat(COLOUR.steel, { metalness: 0.5 })));                    // motor shaft
  const pinion = gear({ teeth: 10, module: 0.008, thickness: 0.024, boreR: 0.005, axis: "y", tone: "clayDark" });
  pinion.position.set(motorX, gearY, motorZ);
  const wheel = gear({ teeth: 24, module: 0.008, thickness: 0.024, boreR: 0.012, axis: "y", tone: "clayMid" });
  wheel.position.set(VX, gearY, ZW);
  [pinion, wheel].forEach((g) => g.traverse((o) => { if (o.isMesh && o.material) { o.material = mat(COLOUR.gear, { roughness: 0.4, metalness: 0.5 }); } }));
  actuator.add(pinion, wheel);
  actuator.add(box(ACT.x1 - 0.09, ACT.x1 - 0.01, ACT.y0 + 0.02, ACT.y0 + 0.05, ZB + 0.03, ZB + 0.09, mat(0x3b4048, { roughness: 0.5, keepDark: true }), 30));   // terminal block for the hub's cable
  actuator.add(cyl(0.012, ACT.y1 - gearY + 0.02, [VX, (gearY + ACT.y1 + 0.02) / 2, ZW], "y", mat(COLOUR.steel, { metalness: 0.5 })));  // stem up to the top
  const indicator = new THREE.Group();
  indicator.add(box(-0.09, 0.09, 0, 0.016, -0.014, 0.014, mat(COLOUR.white, { roughness: 0.4 }), 0));
  indicator.add(box(0.04, 0.09, 0.016, 0.024, -0.007, 0.007, mat(COLOUR.blue), 0));
  indicator.position.set(VX, ACT.y1, ZW);
  actuator.add(indicator);
  reg("actuator", actuator, [motorX - 0.02, gearY + 0.15, motorZ + 0.05], "orange");

  const cover = new THREE.Group();
  const coverBox = boxPlate({ w: ACT.x1 - ACT.x0, h: ACT.y1 - ACT.y0 - 0.02, d: ACT.z1 - ACT.z0, tone: "clayMid", bevel: 0.02 });
  coverBox.position.set((ACT.x0 + ACT.x1) / 2, (ACT.y0 + 0.02 + ACT.y1) / 2, (ACT.z0 + ACT.z1) / 2);
  coverBox.traverse((o) => { if (o.isMesh) o.material = mat(COLOUR.actuator, { roughness: 0.5 }); });
  cover.add(coverBox);
  reg("actuator_cover", cover, [ACT.x0 + 0.02, (ACT.y0 + ACT.y1) / 2, ACT.z1], "orange");

  // inline flow sensor: a short brass body with an electronics head on top
  const flowSensor = new THREE.Group();
  flowSensor.add(cyl(0.056, 0.1, [FX, RUN_Y, ZW], "x", brass, 30));
  [-1, 1].forEach((s) => flowSensor.add(hex(RP + 0.016, 0.035, [FX + s * 0.068, RUN_Y, ZW], "x", brass)));
  flowSensor.add(box(FX - 0.04, FX + 0.04, RUN_Y + 0.05, RUN_Y + 0.12, ZW - 0.04, ZW + 0.04, mat(COLOUR.motor, { roughness: 0.5 })));
  flowSensor.add(tube([[VX + 0.125, RUN_Y, ZW], [FX - 0.08, RUN_Y, ZW]], RP, copper));                     // short pipe from the valve
  reg("flow_sensor", flowSensor, [FX + 0.04, RUN_Y + 0.09, ZW + 0.04], "teal");

  // the hub, its outlet and cord, and its cables to the actuator and the flow sensor
  const hub = new THREE.Group();
  hub.add(box(HUB.x - 0.13, HUB.x + 0.13, HUB.y - 0.1, HUB.y + 0.1, ZB + 0.0, ZB + 0.05, mat(COLOUR.white, { roughness: 0.4 })));
  const ledMat = new THREE.MeshBasicMaterial({ color: 0x3ad16b, transparent: true, opacity: 1 });
  ledMat.userData.isLiquid = true; ledMat.userData.baseOpacity = 1;
  const led = new THREE.Mesh(new THREE.TorusGeometry(0.035, 0.009, 10, 32), ledMat);
  led.position.set(HUB.x, HUB.y + 0.02, ZB + 0.053);
  hub.add(led);
  const cableMat = mat(COLOUR.cable, { roughness: 0.6, keepDark: true });
  hub.add(box(1.22, 1.3, HUB.y - 0.06, HUB.y + 0.06, ZB, ZB + 0.025, mat(COLOUR.white, { roughness: 0.5 })));   // outlet
  hub.add(tube([[HUB.x + 0.13, HUB.y - 0.03, ZB + 0.03], [1.19, HUB.y - 0.03, ZB + 0.03], [1.22, HUB.y - 0.03, ZB + 0.03]], 0.008, cableMat, 0.02));
  const hubCables = new THREE.Group();
  hubCables.add(tube([[HUB.x - 0.06, HUB.y - 0.1, ZB + 0.03], [HUB.x - 0.06, ACT.y1 + 0.06, ZB + 0.03], [ACT.x1 - 0.05, ACT.y1 + 0.04, ZB + 0.06], [ACT.x1 - 0.05, ACT.y0 + 0.045, ZB + 0.06]], 0.008, cableMat, 0.04));   // through the cover to the terminal block
  hubCables.add(tube([[HUB.x + 0.06, HUB.y - 0.1, ZB + 0.03], [HUB.x + 0.06, 1.45, ZB + 0.03], [FX, 1.38, ZW - 0.02], [FX, RUN_Y + 0.12, ZW - 0.02]], 0.008, cableMat, 0.05));
  hub.add(hubCables);
  reg("hub", hub, [HUB.x + 0.13, HUB.y + 0.06, ZB + 0.05], "gold");

  /* ---------------------------------------------------------------- the house's pipes past the seam */
  const house = new THREE.Group();
  const LX_C = 5.74, LX_H = 5.9;                  // laundry box inlets
  house.add(tube([[XS + 0.02, MY, ZW], [LX_C, MY, ZW], [LX_C, LBOX.y + LBOX.h / 2, ZW]], RP, copper, 0.1, 200));   // cold main to the laundry
  house.add(tube([[1.78, MY, ZW], [1.78, HTR.top + 0.06, ZW]], RP, copper));                                     // to the water heater
  house.add(tube([[1.92, HTR.top + 0.06, ZH], [1.92, HY, ZH], [LX_H, HY, ZH], [LX_H, 1.86, ZH], [LX_H, 1.86, ZW], [LX_H, LBOX.y + LBOX.h / 2, ZW]], RP, copper, 0.06, 220)); // hot, heater to laundry
  // bar sink: cold and hot drop behind the cabinet and come in through its back
  house.add(tube([[2.9, MY, ZW], [2.9, 0.45, ZW], [2.9, 0.45, -1.1]], RP * 0.8, copper, 0.08));
  house.add(tube([[3.1, HY, ZH], [3.1, 0.52, ZH], [3.1, 0.52, -1.1]], RP * 0.8, copper, 0.08));
  // tees where the branches leave the mains
  [[1.78, MY, ZW], [2.9, MY, ZW]].forEach((p) => house.add(cyl(RP + 0.012, 0.11, p, "x", copper)));
  [[1.92, HY, ZH], [3.1, HY, ZH]].forEach((p) => house.add(cyl(RP + 0.012, 0.11, p, "x", copper)));
  // straps
  const strapMat = mat(COLOUR.steel, { metalness: 0.4 });
  [2.3, 3.7, 4.6, 5.4].forEach((x) => {
    house.add(box(x - 0.015, x + 0.015, MY - 0.04, MY + 0.04, ZB, ZW - RP + 0.005, strapMat, 0));
    house.add(box(x + 0.15, x + 0.18, HY - 0.04, HY + 0.04, ZB, ZH - RP + 0.005, strapMat, 0));
  });
  reg("house_pipes", house, [4.2, MY - 0.04, ZW + RP], "cobalt");

  /* ---------------------------------------------------------------- water heater */
  const heater = new THREE.Group();
  heater.add(cyl(HTR.r, HTR.top - 0.05, [HTR.x, (HTR.top - 0.05) / 2 + 0.02, HTR.z], "y", mat(COLOUR.white, { roughness: 0.45 }), 30, 40));
  heater.add(cyl(HTR.r - 0.01, 0.05, [HTR.x, HTR.top - 0.025, HTR.z], "y", mat(0xe2e1dc, { roughness: 0.45 }), 30, 40));
  heater.add(cyl(HTR.r + 0.005, 0.03, [HTR.x, 0.015, HTR.z], "y", mat(0xb9b6ae), 30, 40));
  heater.add(box(HTR.x - 0.09, HTR.x + 0.09, 0.3, 0.5, HTR.z + HTR.r - 0.04, HTR.z + HTR.r + 0.005, mat(0xb9b6ae), 30));   // access panel
  [[1.78, ZW], [1.92, ZH]].forEach(([x, z]) => heater.add(hex(RP + 0.015, 0.05, [x, HTR.top + 0.035, z], "y", brass)));
  heater.add(box(1.97, 2.05, HTR.top, HTR.top + 0.06, -1.1, -1.02, mat(0xb9b6ae), 30));                           // junction box
  heater.add(tube([[2.01, HTR.top + 0.06, -1.06], [2.01, 1.66, -1.06], [2.2, 1.68, -1.42], [2.2, 1.68, -1.48]], 0.009, cableMat, 0.06));
  heater.add(box(2.15, 2.25, 1.62, 1.74, ZB, ZB + 0.03, mat(0xb9b6ae), 30));                                       // wall box
  reg("water_heater", heater, [HTR.x - 0.14, 1.0, HTR.z + HTR.r - 0.02], "ember");

  /* ---------------------------------------------------------------- sump: lid, discharge pipe, cord */
  const sump = new THREE.Group();
  sump.add(cyl(SUMP.r, 0.02, [SUMP.x, -0.007, SUMP.z], "y", mat(0x8f9aa6, { roughness: 0.5 }), 30, 40));      // lid, flush with the slab
  sump.add(mesh(new THREE.TorusGeometry(SUMP.r + 0.008, 0.008, 8, 40).rotateX(Math.PI / 2), mat(0x6f7a86)).translateX(SUMP.x).translateY(-0.002).translateZ(SUMP.z));
  const pvc = mat(COLOUR.pvc, { roughness: 0.4 });
  // the discharge rises through the lid, turns at the top and leaves through the wall above grade
  const DIS_Y = 1.95;
  sump.add(tube([[SUMP.x, -0.01, -1.2], [SUMP.x, DIS_Y, -1.2], [SUMP.x, DIS_Y, ZWO - 0.07]], 0.03, pvc, 0.1));
  sump.add(cyl(0.036, 0.03, [SUMP.x, DIS_Y, ZWO - 0.085], "z", pvc, 30));                                         // outlet fitting outside
  sump.add(cyl(0.045, 0.12, [SUMP.x, 0.6, -1.2], "y", mat(0xdedbd2, { roughness: 0.4 }), 30));                     // check valve
  sump.add(cyl(0.05, 0.03, [SUMP.x, DIS_Y, ZB + 0.012], "z", mat(COLOUR.steel, { metalness: 0.4 }), 30));          // sleeve collar where it leaves
  sump.add(tube([[SUMP.x + 0.1, 0.025, -1.14], [2.62, 0.03, -1.3], [2.62, 0.4, -1.47], [2.62, 0.42, ZB + 0.02]], 0.008, cableMat, 0.08));
  sump.add(box(2.57, 2.67, 0.38, 0.5, ZB, ZB + 0.025, mat(COLOUR.white, { roughness: 0.5 })));
  reg("sump", sump, [SUMP.x - 0.12, 0.03, SUMP.z + 0.12], "teal");

  /* ---------------------------------------------------------------- bar sink, doors off */
  const sink = new THREE.Group();
  const wood = mat(COLOUR.wood, { roughness: 0.8, metalness: 0 });
  sink.add(box(SINK.x0, SINK.x0 + 0.02, 0, SINK.top, SINK.z0, SINK.z1, wood));                // sides
  sink.add(box(SINK.x1 - 0.02, SINK.x1, 0, SINK.top, SINK.z0, SINK.z1, wood));
  sink.add(box(SINK.x0, SINK.x1, 0.08, 0.1, SINK.z0, SINK.z1 - 0.05, wood));                   // bottom, on a toe kick
  sink.add(box(SINK.x0 + 0.02, SINK.x1 - 0.02, 0, 0.08, SINK.z1 - 0.07, SINK.z1 - 0.05, wood));
  // back panel with holes for the supply pipes: drawn as strips around them
  sink.add(box(SINK.x0 + 0.02, SINK.x1 - 0.02, 0.1, 0.4, SINK.z0, SINK.z0 + 0.015, wood));
  sink.add(box(SINK.x0 + 0.02, SINK.x1 - 0.02, 0.57, SINK.top, SINK.z0, SINK.z0 + 0.015, wood));
  sink.add(box(SINK.x0 + 0.02, 2.87, 0.4, 0.57, SINK.z0, SINK.z0 + 0.015, wood));
  sink.add(box(2.93, 3.07, 0.4, 0.57, SINK.z0, SINK.z0 + 0.015, wood));
  sink.add(box(3.13, SINK.x1 - 0.02, 0.4, 0.57, SINK.z0, SINK.z0 + 0.015, wood));
  // counter around the basin
  const stone = mat(COLOUR.counter, { roughness: 0.6 });
  const BZ0 = -1.06, BZ1 = -0.84, BX0 = 2.84, BX1 = 3.16;
  sink.add(box(SINK.x0 - 0.02, SINK.x1 + 0.02, SINK.top, SINK.top + 0.04, SINK.z0 - 0.02, BZ0, stone));
  sink.add(box(SINK.x0 - 0.02, SINK.x1 + 0.02, SINK.top, SINK.top + 0.04, BZ1, SINK.z1 + 0.02, stone));
  sink.add(box(SINK.x0 - 0.02, BX0, SINK.top, SINK.top + 0.04, BZ0, BZ1, stone));
  sink.add(box(BX1, SINK.x1 + 0.02, SINK.top, SINK.top + 0.04, BZ0, BZ1, stone));
  const steel = mat(COLOUR.steel, { roughness: 0.3, metalness: 0.6 });
  sink.add(box(BX0, BX1, 0.72, 0.74, BZ0, BZ1, steel, 0));                                     // basin
  sink.add(box(BX0, BX0 + 0.01, 0.72, SINK.top + 0.04, BZ0, BZ1, steel, 0));
  sink.add(box(BX1 - 0.01, BX1, 0.72, SINK.top + 0.04, BZ0, BZ1, steel, 0));
  sink.add(box(BX0, BX1, 0.72, SINK.top + 0.04, BZ0, BZ0 + 0.01, steel, 0));
  sink.add(box(BX0, BX1, 0.72, SINK.top + 0.04, BZ1 - 0.01, BZ1, steel, 0));
  // faucet
  sink.add(cyl(0.022, 0.2, [3.0, SINK.top + 0.14, -1.13], "y", steel));
  sink.add(tube([[3.0, SINK.top + 0.22, -1.13], [3.0, SINK.top + 0.26, -1.13], [3.0, SINK.top + 0.24, -0.98], [3.0, SINK.top + 0.17, -0.98]], 0.014, steel, 0.05));
  sink.add(box(2.98, 3.02, SINK.top + 0.22, SINK.top + 0.25, -1.13, -1.06, steel, 0));
  // under the sink: stop valves, lines up to the faucet, the trap and the drain down through the floor
  [[2.9, 0.45, 0x3d7fd6], [3.1, 0.52, COLOUR.red]].forEach(([x, y, c]) => {
    sink.add(hex(0.036, 0.06, [x, y, -1.08], "z", mat(COLOUR.steel, { metalness: 0.5 })));
    sink.add(box(x - 0.01, x + 0.01, y + 0.03, y + 0.07, -1.09, -1.07, mat(c)));
    sink.add(tube([[x, y, -1.05], [x, y + 0.08, -1.05], [x + (3.0 - x) * 0.7, SINK.top - 0.02, -1.12]], 0.009, steel, 0.05));
  });
  const trapMat = mat(0xe7e4dc, { roughness: 0.45 });
  sink.add(tube([[3.0, 0.72, -0.95], [3.0, 0.34, -0.95], [3.0, 0.3, -1.02], [3.0, 0.34, -1.09], [3.0, 0.44, -1.09], [3.0, 0.44, -1.16], [3.0, 0.1, -1.16], [3.0, -0.02, -1.16]], 0.024, trapMat, 0.05));
  sink.add(cyl(0.045, 0.012, [3.0, 0.106, -1.16], "y", trapMat));                         // escutcheon on the cabinet floor
  reg("bar_sink", sink, [SINK.x1 + 0.02, SINK.top + 0.02, SINK.z1 + 0.02], "teal");

  /* ---------------------------------------------------------------- washer and laundry box */
  const washer = new THREE.Group();
  const washWhite = mat(COLOUR.white, { roughness: 0.4 });
  washer.add(box(WASH.x0, WASH.x1, 0.02, WASH.h, WASH.z0, WASH.z1, washWhite));
  washer.add(box(WASH.x0, WASH.x1, WASH.h, WASH.h + 0.1, WASH.z0, WASH.z0 + 0.14, washWhite));       // console at the back
  washer.add(mesh(new THREE.TorusGeometry(0.2, 0.03, 12, 40), mat(0x9aa3ad, { roughness: 0.4, metalness: 0.3 })).translateX((WASH.x0 + WASH.x1) / 2).translateY(0.42).translateZ(WASH.z1 + 0.01));
  washer.add(mesh(new THREE.CircleGeometry(0.18, 36), mat(0x6c8aa4, { roughness: 0.15, metalness: 0.2 })).translateX((WASH.x0 + WASH.x1) / 2).translateY(0.42).translateZ(WASH.z1 + 0.004));
  washer.add(box(WASH.x0 + 0.04, WASH.x0 + 0.26, WASH.h - 0.1, WASH.h - 0.03, WASH.z1, WASH.z1 + 0.01, mat(0xd9d7d0), 0));
  // laundry box on the wall with its two valves
  washer.add(box(LBOX.x - LBOX.w / 2, LBOX.x + LBOX.w / 2, LBOX.y - LBOX.h / 2, LBOX.y + LBOX.h / 2, LBOX.z0, LBOX.z1, mat(0xe9e6df, { roughness: 0.5 })));
  [[LX_C, COLOUR.blue], [LX_H, COLOUR.red]].forEach(([x, c]) => {
    washer.add(cyl(0.02, 0.04, [x, LBOX.y + 0.03, LBOX.z1 + 0.02], "z", brass));
    washer.add(box(x - 0.012, x + 0.012, LBOX.y + 0.03, LBOX.y + 0.1, LBOX.z1 + 0.035, LBOX.z1 + 0.05, mat(c), 0));
    washer.add(hex(0.026, 0.04, [x, LBOX.y - LBOX.h / 2 - 0.02, ZW], "y", brass));            // hose outlet
  });
  reg("washer", washer, [WASH.x1 - 0.05, 0.6, WASH.z1 + 0.01], "cobalt");

  // the hoses drop from the laundry box behind the washer to inlets low on its back panel; the cold one has split
  const hose = new THREE.Group();
  const rubber = mat(COLOUR.rubber, { roughness: 0.7, keepDark: true });
  const OUT_Y = LBOX.y - LBOX.h / 2 - 0.04, IN_Y = 0.6, IN_Z = WASH.z0 - 0.045;
  const COLD_TOP = [[LX_C, OUT_Y, ZW], [LX_C, 1.34, -1.376], [BURST[0], BURST[1] + 0.03, BURST[2]]];
  const COLD_LOW = [[BURST[0] + 0.02, BURST[1] - 0.035, BURST[2] + 0.008], [LX_C + 0.01, 1.0, -1.36], [LX_C, 0.68, -1.33], [LX_C, IN_Y, IN_Z]];
  const HOT_HOSE = [[LX_H, OUT_Y, ZW], [LX_H, 1.1, -1.37], [LX_H, 0.8, -1.35], [LX_H, IN_Y, IN_Z]];
  const hoseCurve = (pts) => new THREE.CatmullRomCurve3(pts.map((p) => new THREE.Vector3(...p)));
  hose.add(mesh(new THREE.TubeGeometry(hoseCurve(COLD_TOP), 16, 0.018, 10, false), rubber));
  hose.add(mesh(new THREE.TubeGeometry(hoseCurve(COLD_LOW), 30, 0.018, 10, false), rubber));
  hose.add(mesh(new THREE.TubeGeometry(hoseCurve(HOT_HOSE), 40, 0.018, 10, false), rubber));
  // the torn ends of the split: dark ragged rings with the hose's inner lining showing
  const tornMat = mat(0x14161a, { roughness: 0.9, keepDark: true });
  [[BURST[0], BURST[1] + 0.03, BURST[2]], [BURST[0] + 0.02, BURST[1] - 0.035, BURST[2] + 0.008]].forEach((c, i) => {
    const ring = mesh(new THREE.TorusGeometry(0.018, 0.006, 6, 9), tornMat);
    ring.rotation.x = Math.PI / 2; ring.rotation.z = i * 0.4;
    ring.position.set(...c);
    hose.add(ring);
  });
  [LX_C, LX_H].forEach((x) => hose.add(hex(0.026, 0.045, [x, IN_Y, WASH.z0 - 0.022], "z", brass)));   // inlets on the back panel
  reg("hose", hose, [LX_C + 0.02, 1.36, -1.36], "ember");

  /* ---------------------------------------------------------------- leak sensors */
  // each puck: a dark rubber foot, a white body and a status light (green while dry, red when wet)
  const footGeo = new THREE.CylinderGeometry(0.125, 0.13, 0.022, 32);
  const puckGeo = new THREE.CylinderGeometry(0.088, 0.095, 0.05, 32);
  const lampGeo = new THREE.SphereGeometry(0.03, 14, 10);
  const footMat = mat(0x262a31, { roughness: 0.8, keepDark: true });
  const puckMat = mat(COLOUR.sensor, { roughness: 0.35 });
  const lampMats = [];
  function puck(x, y, z, s = 1) {
    const g = new THREE.Group();
    g.add(mesh(footGeo, footMat, 30).translateY(0.011));
    g.add(mesh(puckGeo, puckMat, 30).translateY(0.047));
    const lm = new THREE.MeshBasicMaterial({ color: 0x2fbf5b, transparent: true, opacity: 1 });
    lm.userData.isLiquid = true; lm.userData.baseOpacity = 1;
    lampMats.push(lm);
    g.add(new THREE.Mesh(lampGeo, lm).translateY(0.074));
    g.scale.setScalar(s);
    g.position.set(x, y, z);
    return g;
  }
  const leakSensor = new THREE.Group();
  const movingPuck = puck(0, 0, 0);
  leakSensor.add(movingPuck);
  const movingLamp = lampMats[0];
  reg("leak_sensor", leakSensor, [0.0, 0.02, 0.16], "orange");
  movingPuck.userData.anchorObj = leakSensor;

  const others = new THREE.Group();
  others.add(puck(SPOTS.heater[0], 0, SPOTS.heater[1]));
  others.add(puck(SPOTS.sump[0], 0, SPOTS.sump[1]));
  others.add(puck(SPOTS.sink[0], 0.1, SPOTS.sink[1], 0.8));
  reg("other_sensors", others, [SPOTS.heater[0], 0.02, SPOTS.heater[1] + 0.16], "orange");

  /* ---------------------------------------------------------------- water on the floor, and the spray */
  const water = new THREE.Group();
  const disc = makeWaterDisc();
  const discMat = new THREE.MeshStandardMaterial({ color: COLOUR.floorWater, roughness: 0.15, metalness: 0, transparent: true, opacity: 0.6, depthWrite: false, side: THREE.DoubleSide });
  discMat.userData.isLiquid = true; discMat.userData.baseOpacity = 0.6;
  const discMesh = new THREE.Mesh(disc.g, discMat);
  discMesh.renderOrder = 3;
  const edgeMat = new THREE.LineBasicMaterial({ color: COLOUR.floorEdge, transparent: true, opacity: 0.9 });
  const discEdge = new THREE.LineLoop(disc.eg, edgeMat);
  discEdge.renderOrder = 4;
  water.add(discMesh, discEdge);
  // set the full floor once, so the shape's bounds cover every size it can take
  setDisc(disc, 50); disc.g.computeBoundingBox(); disc.g.computeBoundingSphere();
  setDisc(disc, 0.0001);
  // spray: out of the split, up over the washer's console and down its left side to the floor
  const sprayCurves = [
    [BURST, [5.67, 1.24, -1.3], [5.56, 1.18, -1.18], [5.45, 0.92, -1.08], [5.36, 0.45, -1.02], [LEAK.x, 0.01, LEAK.z]],
    [BURST, [5.66, 1.2, -1.32], [5.55, 1.12, -1.24], [5.45, 0.84, -1.18], [5.39, 0.4, -1.12], [5.36, 0.01, -1.1]],
    [BURST, [5.69, 1.28, -1.28], [5.58, 1.25, -1.12], [5.46, 1.02, -0.98], [5.37, 0.5, -0.92], [5.33, 0.01, -0.9]],
  ];
  const spray = flowRibbon({ curves: sprayCurves, radius: 0.02, color: COLOUR.floorWater, speed: 0.9, particleCount: 18, opacity: 0.95, swirlAmp: 0.006 });
  water.add(spray.group);
  reg("floor_water", water, [LEAK.x - 0.1, 0.01, LEAK.z + 0.25], "cobalt");

  /* ---------------------------------------------------------------- cold water moving in the pipes */
  const flows = new THREE.Group();
  const dz = RP + 0.034;
  const pipeFlow = waterRibbon([
    beside([[RX, ENTRY_Y + 0.08, ZW], [RX, HV_Y - 0.09, ZW]], 0.05, dz, 6),
    beside([[RX, HV_Y + 0.09, ZW], [RX, METER_Y - 0.19, ZW]], 0.05, dz, 6),
    beside([[RX, METER_Y + 0.19, ZW], [RX, RUN_Y, ZW], [VX - 0.15, RUN_Y, ZW]], 0.12, dz, 14),
    beside([[VX + 0.15, RUN_Y, ZW], [FX - 0.09, RUN_Y, ZW]], 0.05, dz, 6),
    beside([[FX + 0.09, RUN_Y, ZW], [UX, RUN_Y, ZW], [UX, MY, ZW], [LX_C, MY, ZW], [LX_C, LBOX.y + LBOX.h / 2 + 0.02, ZW]], 0.12, dz, 120),
  ], 40);
  const hoseFlow = waterRibbon([hoseCurve(COLD_TOP).getSpacedPoints(12).map((v) => [v.x, v.y, v.z + 0.05]).slice(0, 11)], 4);
  // the plain spool carries the flow when no valve is fitted
  const spoolFlow = waterRibbon([beside([[VX - 0.13, RUN_Y, ZW], [FX + 0.08, RUN_Y, ZW]], 0.05, dz, 8)], 4);
  flows.add(pipeFlow.group, hoseFlow.group, spoolFlow.group);
  reg("water_flow", flows, [3.4, MY + 0.06, ZW + dz], "cobalt");

  /* ---------------------------------------------------------------- the signal: sensor to hub, hub to valve */
  const signal = new THREE.Group();
  const sigMat = new THREE.MeshBasicMaterial({ color: COLOUR.signal, transparent: true, opacity: 1, depthWrite: false });
  sigMat.userData.isLiquid = true; sigMat.userData.baseOpacity = 1;
  const sigLineMat = new THREE.MeshBasicMaterial({ color: COLOUR.signal, transparent: true, opacity: 0.4, depthWrite: false });
  sigLineMat.userData.isLiquid = true; sigLineMat.userData.baseOpacity = 0.4;
  const DOTS = 6;
  const dots = new THREE.InstancedMesh(new THREE.SphereGeometry(0.03, 12, 8), sigMat, DOTS);
  dots.renderOrder = 6;
  const cableDots = new THREE.InstancedMesh(new THREE.SphereGeometry(0.022, 10, 6), sigMat, 3);
  cableDots.renderOrder = 7;
  let arcLine = new THREE.Mesh(new THREE.BufferGeometry(), sigLineMat);
  arcLine.renderOrder = 5;
  const sigInner = new THREE.Group();
  sigInner.add(dots, cableDots, arcLine);
  signal.add(sigInner);
  const HUB_IN = new THREE.Vector3(HUB.x - 0.13, HUB.y + 0.02, ZB + 0.04);
  let arc = null, arcKey = "";
  const cablePath = elbowPath([[HUB.x - 0.06, HUB.y - 0.1, ZB + 0.06], [HUB.x - 0.06, ACT.y1 + 0.06, ZB + 0.06], [ACT.x1 - 0.05, ACT.y1 + 0.04, ZB + 0.09], [ACT.x1 - 0.05, ACT.y1 + 0.005, ZB + 0.09]], 0.04);
  reg("signal", signal, [2.2, 2.62, -0.6], "gold");

  /* ---------------------------------------------------------------- per frame */
  const num = (v, f) => (Number.isFinite(Number(v)) ? Number(v) : f);
  const dummy = new THREE.Object3D();
  let stepIdx = 0, stepT = 0, lastStep = -1, blink = 0, ballAngle = 0, lastDist = -1;
  const ACTUATOR_PARTS = ["auto_valve", "actuator", "actuator_cover", "flow_sensor"];

  const handle = sceneHandle(stage, (d, sim, t) => {
    if (stepIdx !== lastStep) { lastStep = stepIdx; stepT = 0; }
    stepT += d;
    const valveFitted = sim.valveFitted !== false;
    const D = Math.max(0.3, Math.min(4, num(sim.distanceM, 1)));
    const R = num(sim.wetRadiusM, 1.163);
    const flowNorm = Math.max(0.05, Math.min(1, num(sim.flowNorm, 0.44)));
    const floorFull = Boolean(sim.floorFull);

    ACTUATOR_PARTS.forEach((id) => { parts[id].userData.hiddenBySim = !valveFitted; });
    spool.visible = !valveFitted;
    hubCables.visible = valveFitted;

    // where the washer's sensor sits: D metres out from the leak, drawn at the floor's half scale
    const sx = LEAK.x + SENSOR_DIR.x * D * FLOOR_SCALE, sz = LEAK.z + SENSOR_DIR.y * D * FLOOR_SCALE;
    movingPuck.position.set(0, 0, 0);
    leakSensor.position.set(sx, 0, sz);

    // phases by step: 0-3 and 6 normal, 4 the hose bursts and water spreads, 5 and 7 after the alarm
    // in the last step the whole story replays on a loop: spread for 5 s, then the alarm and the shut-off
    const REPLAY = 10;
    let phase = stepIdx === 4 ? "spread" : stepIdx === 5 ? "after" : "normal";
    let pt = stepT;
    if (stepIdx === 7) { pt = stepT % REPLAY; phase = pt < 5 ? "spread" : "after"; if (phase === "after") pt -= 5; }
    let r = 0, spraying = false, flowing = false, wet = false, closeT = 0;
    if (phase === "spread" && stepIdx === 7) {
      const u = pt / 5;
      r = D * FLOOR_SCALE * Math.sqrt(Math.min(1, u));
      spraying = true; flowing = true;
    } else if (phase === "spread") {
      // the circle grows as the square root of time, r = D x sqrt(t / t wet), reaching the sensor after 5 s
      const u = (stepT % 6.5) / 5;
      r = D * FLOOR_SCALE * Math.sqrt(Math.min(1, u));
      spraying = true; flowing = true; wet = u >= 1;
    } else if (phase === "after") {
      const rEnd = floorFull ? 50 : R * FLOOR_SCALE;
      if (stepIdx === 7) {
        // grow from where the water reached the sensor to the final wet area over the shut-off (or 4 s without a valve)
        const g = Math.min(1, pt / (valveFitted ? 1.2 : 4));
        r = D * FLOOR_SCALE + (Math.min(rEnd, 8) - D * FLOOR_SCALE) * g;
        if (g >= 1) r = rEnd;
      } else r = rEnd;
      wet = true;
      // the signal reaches the hub after about 1 s, the valve turns over the next second
      closeT = valveFitted ? Math.max(0, Math.min(1, pt - 1.2)) : 0;
      spraying = !valveFitted || closeT < 1;
      flowing = spraying;
    }
    setDisc(disc, Math.max(0.0001, r));
    discMesh.visible = discEdge.visible = r > 0.001;
    const ud = water.userData;
    edgeMat.opacity = 0.9 * num(ud.revealAlpha, 1) * num(ud.focusOpacityScale, 1);

    // ball: open (bore along the pipe) or closed (bore across it). In the layers step it turns shut and open again.
    let target = 0;
    if (phase === "after" && valveFitted) target = (Math.PI / 2) * closeT;
    if (stepIdx === 2) { const c = (stepT % 6) / 6; target = (Math.PI / 2) * Math.max(0, Math.min(1, c < 0.5 ? (c - 0.1) * 3.3 : (0.9 - c) * 3.3)); }
    const turned = target - ballAngle;
    ballAngle = target;
    ball.rotation.y = ballAngle;
    wheel.rotation.y = ballAngle;
    pinion.rotation.y -= turned * (24 / 10);
    indicator.rotation.y = ballAngle;

    spray.update(d, { speedScale: 0.6 + 0.8 * flowNorm, opacityScale: spraying ? 1 : 0 });
    pipeFlow.update(d, { speedScale: 0.5 + 1.0 * flowNorm, opacityScale: flowing ? 1 : 0 });
    hoseFlow.update(d, { speedScale: 0.5 + 1.0 * flowNorm, opacityScale: flowing ? 1 : 0 });
    spoolFlow.update(d, { speedScale: 0.5 + 1.0 * flowNorm, opacityScale: flowing && !valveFitted ? 1 : 0 });

    // lamps: the wet sensor blinks red, the hub turns red once it has the signal
    blink += d;
    const on = Math.sin(blink * 7) > -0.2;
    movingLamp.color.setHex(wet ? (on ? 0xff3b30 : 0x7a1f1a) : 0x2fbf5b);
    ledMat.color.setHex(phase === "after" && pt > 1.0 ? 0xff3b30 : 0x3ad16b);

    // signal dots from the sensor to the hub, then along the cable to the actuator
    const showSignal = phase === "after" && stepIdx === 5;   // the signal travels once, in the shut-off step
    sigInner.visible = showSignal;
    if (showSignal) {
      const key = sx.toFixed(3) + "," + sz.toFixed(3);
      if (key !== arcKey) {
        arcKey = key;
        const a = new THREE.Vector3(sx, 0.07, sz);
        arc = new THREE.QuadraticBezierCurve3(a, new THREE.Vector3((sx + HUB_IN.x) / 2, 3.0, (sz + HUB_IN.z) / 2 + 0.3), HUB_IN);
        arcLine.geometry.dispose();
        arcLine.geometry = new THREE.TubeGeometry(arc, 60, 0.006, 6, false);
      }
      for (let i = 0; i < DOTS; i++) {
        const u = ((t * 0.45 + i / DOTS) % 1);
        dummy.position.copy(arc.getPoint(u)); dummy.scale.setScalar(1); dummy.updateMatrix();
        dots.setMatrixAt(i, dummy.matrix);
      }
      dots.instanceMatrix.needsUpdate = true;
      cableDots.visible = valveFitted;
      for (let i = 0; i < 3; i++) {
        const u = ((t * 0.6 + i / 3) % 1);
        dummy.position.copy(cablePath.getPointAt(u)); dummy.updateMatrix();
        cableDots.setMatrixAt(i, dummy.matrix);
      }
      cableDots.instanceMatrix.needsUpdate = true;
      const su = signal.userData;
      sigMat.opacity = num(su.revealAlpha, 1) * num(su.focusOpacityScale, 1);
      sigLineMat.opacity = 0.4 * sigMat.opacity;
    }
    if (D !== lastDist) lastDist = D;
  });

  // the step arrives as the 4th argument of update; callouts on parts this variant does not have are hidden
  const update = handle.update;
  handle.update = (dt, sim, params, step) => {
    if (step && Number.isFinite(Number(step.step))) stepIdx = Number(step.step);
    update(dt, sim);
  };
  const getPos = handle.getCalloutPos;
  handle.getCalloutPos = (id) => {
    const p = getPos(id);
    if (p && parts[id] && parts[id].userData.hiddenBySim) return { ...p, visible: false };
    return p;
  };
  return handle;
}

globalThis.STUDIO_SCENE = { mount };
