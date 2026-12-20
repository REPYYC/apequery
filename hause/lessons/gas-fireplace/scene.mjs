import * as THREE from "three";
import { baseMount, createStudioStage, cutawayCylinder, flowRibbon } from "lesson-engine";
import { FLOW, glow, plate, rod, sceneHandle, solid } from "../_shared/scene-kit.mjs";

/**
 * Direct-vent gas fireplace set against an outside wall, drawn as a cutaway: the right side of the cabinet and of
 * the firebox is removed, the vent pipes are cut open, and a corner of the wall is cut away around the vent.
 *
 * VERIFIED_ARCHITECTURE (one common layout; makers differ in detail, see the Evidence limits):
 *   - The firebox is a sealed steel box. Its front is a fixed glass panel held in a gasket. Inside: a burner tube
 *     on the floor, ceramic logs over it, and at the left front end of the burner a pilot assembly with a small
 *     pilot flame, a spark igniter and a flame sensor sitting in the pilot flame.
 *   - Combustion air and exhaust share one co-axial vent (a pipe inside a pipe). It leaves the top of the
 *     fireplace, turns through an elbow and runs straight out through the wall to a cap on the outside.
 *     Exhaust rises from the flames to a collar in the firebox top and leaves through the INNER pipe. Outdoor
 *     air comes in through the space between the inner and OUTER pipe, into a sealed air box over and behind
 *     the firebox, down the back, and into the firebox through slots low in the back wall, under the logs.
 *     Room air never enters the firebox, and the exhaust never enters the room.
 *   - Around the sealed box is a second, open channel for room air: in at the bottom front, through a small fan
 *     under the firebox, up the back of the cabinet, over the top and out through the louvre above the glass.
 *   - Under the firebox, behind the open lower grille: the gas valve on the left and the fan on the right.
 *     The gas line comes out of the wall in a collar and passes through the cabinet back in a grommet. The fan's
 *     power lead plugs into a receptacle on a junction box on the cabinet floor; the house wiring reaches that box
 *     from the wall through another grommet in the cabinet back.
 *     A burner tube, a pilot tube and the flame sensor lead go up through fittings in the firebox floor.
 *   - A safety screen (a fine mesh barrier) hangs in front of the glass.
 *   - Colours follow the house model: room air violet-blue warming to orange, outdoor air mint, exhaust red
 *     (kept red all the way out of the cap, so it cannot be mistaken for the pipe metal or for room air), gas yellow. Heat given off by the glass is drawn as pale warm streaks,
 *     in a colour no flow uses.
 *
 * Coordinates: 1 unit is about 0.3 m. Y is up, the floor is at Y -1.7. The wall is at the back (-Z), its room
 * face at Z -1.05 and its outside face at Z -1.62; the camera looks from the room (+Z), from the right.
 * The cabinet runs X -1.8..1.8, Y -1.7..1.45, Z -1.0..0.45. The firebox runs X -1.55..1.55, Y -0.95..0.95,
 * Z -0.55..0.4. The vent rises at X 0, Z -0.35, turns at Y 2.0 and runs out through the wall at Y 2.5.
 */

const CAMERA_PRESETS = {
  hero: { position: [6.0, 3.4, 10], target: [0.3, 0.45, -0.4], zoom: 0.7 },
  air: { position: [7.5, 3.6, 8], target: [0.2, 0.15, -0.6], zoom: 0.7 },
  ignite: { position: [3.2, 2.2, 10], target: [-0.55, -0.5, 0.0], zoom: 1.05 },
  heat: { position: [7.0, 2.8, 9], target: [0.35, 0.2, -0.3], zoom: 0.67 },
  glass: { position: [4.4, 1.9, 10], target: [0.1, -0.15, 0.2], zoom: 0.95 },
  tryit: { position: [6.0, 3.4, 10], target: [0.3, 0.2, -0.4], zoom: 0.66 },
};

/* ------------------------------------------------------------------ fixed positions */

const FLOOR_Y = -1.7;
const CAB = { x0: -1.8, x1: 1.8, y0: FLOOR_Y, y1: 1.45, z0: -1.0, z1: 0.45 };
const FB = { x0: -1.55, x1: 1.55, y0: -0.95, y1: 0.95, z0: -0.55, z1: 0.4 };
const PLENUM_TOP = 1.2, PLENUM_BACK = -0.8;                     // the sealed outdoor-air box over and behind the firebox
const GLASS = { x0: -1.5, x1: 1.5, y0: -0.8, y1: 0.95, z: 0.42 };
const WALL = { zIn: -1.05, zOut: -1.62, x0: -2.7, x1: 2.6, top: 3.25, notchY: 1.85, notchX: 1.45 };
const V = { x: 0, z: -0.35, elbowY: 2.0, R: 0.5, rIn: 0.17, rOut: 0.29 };
const VENT_Y = V.elbowY + V.R;                                  // height of the run through the wall
const CAP = { z0: WALL.zOut, z1: -1.98, half: 0.42 };
const OPEN = new THREE.Vector3(1, 0.3, 0.85).normalize();        // the cut in every vent pipe faces this way
const BURNER = { y: -0.85, z: -0.1, x0: -1.15, x1: 1.15 };
const PILOT = [-1.3, -0.8, 0.27];
const VALVE = [-0.85, -1.42, -0.05];
const FAN = { x: 0.85, y: -1.36, z: -0.32, r: 0.26, len: 0.5 };
const CH_Z = (CAB.z0 + 0.02 + PLENUM_BACK) / 2;                 // middle of the room-air channel at the back

/* ------------------------------------------------------------------ geometry helpers */

const v3 = (a) => new THREE.Vector3(a[0], a[1], a[2]);

// A rod between two points.
function beam(from, to, r, tone = "clayDark", o = {}) {
  const a = v3(from), b = v3(to), len = a.distanceTo(b);
  const m = solid(new THREE.CylinderGeometry(r, r, len, 24), tone, o);
  m.position.copy(a).add(b).multiplyScalar(0.5);
  m.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), b.clone().sub(a).normalize());
  return m;
}

// Cross-section frame along a polyline: for each point, the tangent and two side vectors. `a` points to the
// middle of the cut opening (OPEN, squared up to the pipe), `b` is at right angles to both.
function frames(pts) {
  return pts.map((p, i) => {
    const t = pts[Math.min(i + 1, pts.length - 1)].clone().sub(pts[Math.max(i - 1, 0)]).normalize();
    const a = OPEN.clone().addScaledVector(t, -OPEN.dot(t)).normalize();
    return { p, t, a, b: new THREE.Vector3().crossVectors(t, a) };
  });
}

// A soft flame shape: round at the bottom and drawn out to a point at the top, widest at r, h tall.
function flameGeo(r, h) {
  const pts = [];
  for (let i = 0; i <= 16; i++) {
    const u = i / 16;
    pts.push(new THREE.Vector2(r * Math.sin(Math.PI * Math.pow(u, 0.6)) * (1 - 0.25 * u), u * h));
  }
  return new THREE.LatheGeometry(pts, 20);
}

// A pipe wall of radius r and thickness th that follows a polyline, cut open along its length on the OPEN
// side. Straight runs and the elbow are both made this way, so the cut lines up all along the vent.
function cutPipe(pts, r, th, openDeg = 140, tone = "clayLight", o = {}) {
  const F = frames(pts), M = 36, h = THREE.MathUtils.degToRad(openDeg / 2);
  const ang = (j) => h + (j / M) * (Math.PI * 2 - 2 * h);
  const pos = [], idx = [];
  const at = (f, rr, th0) => f.p.clone().addScaledVector(f.a, rr * Math.cos(th0)).addScaledVector(f.b, rr * Math.sin(th0));
  const push = (v) => { pos.push(v.x, v.y, v.z); return pos.length / 3 - 1; };
  const quad = (a, b, c, d) => idx.push(a, b, c, a, c, d);
  // outer and inner faces, smooth
  [r, r - th].forEach((rr) => {
    const base = pos.length / 3;
    F.forEach((f) => { for (let j = 0; j <= M; j++) push(at(f, rr, ang(j))); });
    for (let i = 0; i < F.length - 1; i++) for (let j = 0; j < M; j++) {
      const k = base + i * (M + 1) + j;
      quad(k, k + M + 1, k + M + 2, k + 1);
    }
  });
  // the two cut faces along the length, and the rings at each end
  [0, M].forEach((j) => {
    for (let i = 0; i < F.length - 1; i++) {
      quad(push(at(F[i], r, ang(j))), push(at(F[i + 1], r, ang(j))), push(at(F[i + 1], r - th, ang(j))), push(at(F[i], r - th, ang(j))));
    }
  });
  [0, F.length - 1].forEach((i) => {
    for (let j = 0; j < M; j++) quad(push(at(F[i], r, ang(j))), push(at(F[i], r, ang(j + 1))), push(at(F[i], r - th, ang(j + 1))), push(at(F[i], r - th, ang(j))));
  });
  const geo = new THREE.BufferGeometry();
  geo.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3));
  geo.setIndex(idx);
  geo.computeVertexNormals();
  return solid(geo, tone, { side: THREE.DoubleSide, roughness: 0.45, ...o }, 30);
}

// Centre line of the vent: up from y0, round the elbow, and out through the wall to z1.
function ventLine(y0, z1) {
  const pts = [];
  for (let y = y0; y < V.elbowY - 1e-6; y += 0.05) pts.push(new THREE.Vector3(V.x, y, V.z));
  for (let i = 0; i <= 20; i++) {
    const s = (i / 20) * (Math.PI / 2);
    pts.push(new THREE.Vector3(V.x, V.elbowY + V.R * Math.sin(s), V.z - V.R + V.R * Math.cos(s)));
  }
  for (let z = V.z - V.R - 0.05; z > z1 + 1e-6; z -= 0.05) pts.push(new THREE.Vector3(V.x, VENT_Y, z));
  pts.push(new THREE.Vector3(V.x, VENT_Y, z1));
  return pts;
}

// A path that runs inside the vent at radius rr, turned `deg` degrees away from the middle of the cut.
function insideVent(pts, rr, deg) {
  const c = Math.cos(THREE.MathUtils.degToRad(deg)), s = Math.sin(THREE.MathUtils.degToRad(deg));
  return frames(pts).map((f) => f.p.clone().addScaledVector(f.a, rr * c).addScaledVector(f.b, rr * s).toArray());
}

// A wall layer (X by Y outline, extruded along Z) with a slot cut down from the top just right of the vent, and a
// half-round notch where the vent passes through the cut face.
function wallLayer(z0, z1, tone) {
  const sh = new THREE.Shape(), rh = V.rOut + 0.05;
  sh.moveTo(WALL.x0, FLOOR_Y);
  sh.lineTo(WALL.x1, FLOOR_Y);
  sh.lineTo(WALL.x1, WALL.top);
  sh.lineTo(WALL.notchX, WALL.top);
  sh.lineTo(WALL.notchX, WALL.notchY);
  sh.lineTo(V.x, WALL.notchY);
  sh.lineTo(V.x, VENT_Y - rh);
  for (let i = 1; i < 24; i++) { const f = (i / 24) * Math.PI; sh.lineTo(V.x - rh * Math.sin(f), VENT_Y - rh * Math.cos(f)); }
  sh.lineTo(V.x, VENT_Y + rh);
  sh.lineTo(V.x, WALL.top);
  sh.lineTo(WALL.x0, WALL.top);
  sh.closePath();
  const geo = new THREE.ExtrudeGeometry(sh, { depth: z0 - z1, bevelEnabled: false });
  const m = solid(geo, tone, { roughness: 0.8 }, 30);
  m.position.z = z1;
  return m;
}

// Section fill for the faces where the wall is cut: bands across the wall thickness for the drywall, the
// insulated stud space (hatched), the sheathing and the siding, so the cut reads as a cut through a real wall.
let sectionTex = null;
function sectionMaterial() {
  if (!sectionTex && typeof document !== "undefined") {
    const c = document.createElement("canvas"); c.width = 228; c.height = 64;
    const g = c.getContext("2d");
    const t = WALL.zIn - WALL.zOut, px = (dz) => Math.round((dz / t) * c.width);
    const a = px(0.04), b = px(WALL.zIn - 0.04 + 1.47 + 0.04), d = px(WALL.zIn + 1.51);
    g.fillStyle = "#ece9e1"; g.fillRect(0, 0, c.width, c.height);              // drywall and siding
    g.fillStyle = "#e3d3ad"; g.fillRect(a, 0, b - a, c.height);                // insulation in the stud space
    g.save(); g.beginPath(); g.rect(a, 0, b - a, c.height); g.clip();
    g.strokeStyle = "#a8916a"; g.lineWidth = 2;
    for (let x = a - 64; x < b; x += 16) { g.beginPath(); g.moveTo(x, c.height); g.lineTo(x + 64, 0); g.stroke(); }
    g.restore();
    g.fillStyle = "#9c968a"; g.fillRect(b, 0, d - b, c.height);                // sheathing
    g.fillStyle = "#ece9e1"; g.fillRect(d, 0, c.width - d, c.height);          // siding
    g.fillStyle = "#7d786d"; [a, b, d].forEach((x) => g.fillRect(x - 1, 0, 2, c.height));
    sectionTex = new THREE.CanvasTexture(c);
    sectionTex.wrapS = THREE.ClampToEdgeWrapping; sectionTex.wrapT = THREE.RepeatWrapping;
    sectionTex.colorSpace = THREE.SRGBColorSpace;
  }
  return new THREE.MeshStandardMaterial({ map: sectionTex, color: 0xffffff, roughness: 0.9, side: THREE.DoubleSide });
}

// A flat cut face: a quad from `a` to `b` along the wall (the length), spanning the wall thickness in Z.
// `lift` nudges it off the wall surface along `n` so it does not flicker.
function sectionFace(a, b, n) {
  const p = [], len = new THREE.Vector3(...a).distanceTo(new THREE.Vector3(...b));
  const corner = (q, z) => [q[0] + n[0] * 0.004, q[1] + n[1] * 0.004, z];
  [corner(a, WALL.zIn), corner(a, WALL.zOut), corner(b, WALL.zOut), corner(b, WALL.zIn)].forEach((q) => p.push(...q));
  const geo = new THREE.BufferGeometry();
  geo.setAttribute("position", new THREE.Float32BufferAttribute(p, 3));
  geo.setAttribute("uv", new THREE.Float32BufferAttribute([0, 0, 1, 0, 1, len / 0.35, 0, len / 0.35], 2));
  geo.setIndex([0, 1, 2, 0, 2, 3]);
  geo.computeVertexNormals();
  const m = new THREE.Mesh(geo, sectionMaterial());
  m.receiveShadow = true;
  return m;
}

/* ------------------------------------------------------------------ scene */

export function mount(canvas, ctx = {}) {
  const stage = createStudioStage(canvas, {
    theme: ctx.theme === "dark" ? "dark" : "light",
    frustumSize: 6.0,
    cameraPresets: CAMERA_PRESETS,
    initialCamera: "hero",
    pixelRatioCap: 2,
  });
  const ground = baseMount({ y: FLOOR_Y, radius: 4.2 });
  stage.root.add(ground);

  /* ---------------------------------------------------------------- the outside wall, cut away around the vent */
  const wall = new THREE.Group(); wall.name = "part_wall";
  wall.add(wallLayer(WALL.zIn, WALL.zIn - 0.04, "clayLight"));                 // drywall
  wall.add(wallLayer(WALL.zIn - 0.04, -1.47, "clayMid"));                      // stud space with insulation
  wall.add(wallLayer(-1.47, -1.51, "clayDark"));                               // sheathing
  wall.add(wallLayer(-1.51, WALL.zOut, "clayLight"));                          // siding
  // fire-stop sleeve where the vent passes through the wall, and its trim plate on the room side
  const sleevePts = [new THREE.Vector3(V.x, VENT_Y, WALL.zIn + 0.02), new THREE.Vector3(V.x, VENT_Y, WALL.zOut - 0.01)];
  wall.add(cutPipe(sleevePts, V.rOut + 0.05, 0.025, 180, "clayDark"));
  wall.add(plate(0.42, 0.84, 0.02, [V.x - 0.21, VENT_Y, WALL.zIn + 0.01], "clayDark"));
  // section fill on the cut faces: the face beside the vent (above and below the hole), the ledge under the
  // cut-away corner, and the tops of the wall slice
  const rh = V.rOut + 0.05;
  wall.add(sectionFace([V.x, WALL.notchY, 0], [V.x, VENT_Y - rh, 0], [1, 0, 0]));
  wall.add(sectionFace([V.x, VENT_Y + rh, 0], [V.x, WALL.top, 0], [1, 0, 0]));
  wall.add(sectionFace([V.x, WALL.notchY, 0], [WALL.notchX, WALL.notchY, 0], [0, 1, 0]));
  wall.add(sectionFace([WALL.x0, WALL.top, 0], [V.x, WALL.top, 0], [0, 1, 0]));
  wall.add(sectionFace([WALL.notchX, WALL.top, 0], [WALL.x1, WALL.top, 0], [0, 1, 0]));
  stage.registerPart("wall", wall, { anchor: [-1.9, 2.9, WALL.zIn + 0.01], accent: "cobalt" });

  /* ---------------------------------------------------------------- cabinet (right side panel removed) */
  const cabinet = new THREE.Group(); cabinet.name = "part_cabinet";
  const cw = CAB.x1 - CAB.x0, ch = CAB.y1 - CAB.y0, cd = CAB.z1 - CAB.z0, cy = (CAB.y0 + CAB.y1) / 2, cz = (CAB.z0 + CAB.z1) / 2;
  cabinet.add(plate(cw, ch, 0.04, [0, cy, CAB.z0 + 0.02], "clayMid"));                     // back
  cabinet.add(plate(0.04, ch, cd, [CAB.x0 + 0.02, cy, cz], "clayLight"));                  // left side
  cabinet.add(plate(cw, 0.04, cd, [0, CAB.y0 + 0.02, cz], "clayMid"));                     // base
  // top, around the opening for the vent
  const hole = V.rOut + 0.03;
  cabinet.add(plate(cw, 0.04, CAB.z1 - (V.z + hole), [0, CAB.y1, (CAB.z1 + V.z + hole) / 2]));
  cabinet.add(plate(cw, 0.04, V.z - hole - CAB.z0, [0, CAB.y1, (V.z - hole + CAB.z0) / 2]));
  cabinet.add(plate(V.x - hole - CAB.x0, 0.04, 2 * hole, [(V.x - hole + CAB.x0) / 2, CAB.y1, V.z]));
  cabinet.add(plate(CAB.x1 - V.x - hole, 0.04, 2 * hole, [(V.x + hole + CAB.x1) / 2, CAB.y1, V.z]));
  // front: the band around the glass and the louvre above it. The lower grille is off.
  cabinet.add(plate(0.3, FB.y1 - FB.y0 + 0.25, 0.05, [CAB.x0 + 0.15, (FB.y0 + PLENUM_TOP) / 2, CAB.z1 - 0.02]));
  cabinet.add(plate(0.3, FB.y1 - FB.y0 + 0.25, 0.05, [CAB.x1 - 0.15, (FB.y0 + PLENUM_TOP) / 2, CAB.z1 - 0.02]));
  cabinet.add(plate(cw - 0.6, PLENUM_TOP - GLASS.y1, 0.05, [0, (PLENUM_TOP + GLASS.y1) / 2, CAB.z1 - 0.02]));
  cabinet.add(plate(cw - 0.6, GLASS.y0 - FB.y0, 0.05, [0, (GLASS.y0 + FB.y0) / 2, CAB.z1 - 0.02]));
  [1.27, 1.38].forEach((y) => cabinet.add(plate(cw - 0.08, 0.035, 0.12, [0, y, CAB.z1 - 0.04], "clayDark"))); // louvre slats
  cabinet.add(plate(cw, 0.08, 0.05, [0, CAB.y0 + 0.06, CAB.z1 - 0.02]));                   // lip at the bottom of the grille opening
  stage.registerPart("cabinet", cabinet, { anchor: [CAB.x0 + 0.02, 0.2, 0.1], accent: "cobalt" });

  /* ---------------------------------------------------------------- sealed firebox and the outdoor-air box */
  const firebox = new THREE.Group(); firebox.name = "part_firebox";
  const fw = FB.x1 - FB.x0, fh = FB.y1 - FB.y0, fd = FB.z1 - FB.z0;
  firebox.add(plate(fw, fh, 0.04, [0, 0, FB.z0], "clayLight"));                            // back wall, lined with refractory panels
  firebox.add(plate(0.04, fh + 0.25, FB.z1 - PLENUM_BACK, [FB.x0, (FB.y0 + PLENUM_TOP) / 2, (FB.z1 + PLENUM_BACK) / 2], "clayMid")); // left wall (also closes the air box)
  firebox.add(plate(fw, 0.04, fd, [0, FB.y0, (FB.z0 + FB.z1) / 2], "clayMid"));            // floor
  // panel joints on the back wall
  [-0.52, 0.52].forEach((x) => firebox.add(plate(0.015, fh - 0.06, 0.012, [x, 0, FB.z0 + 0.026], "clayDark")));
  firebox.add(plate(fw - 0.06, 0.015, 0.012, [0, 0.15, FB.z0 + 0.026], "clayDark"));
  // air slots low in the back wall, where outdoor air comes in under the logs
  for (let i = 0; i < 9; i++) firebox.add(plate(0.16, 0.05, 0.012, [-1.2 + i * 0.3, -0.84, FB.z0 + 0.026], "clayDark"));
  // top, with the exhaust collar
  const fhole = V.rIn + 0.01;
  firebox.add(plate(fw, 0.04, FB.z1 - (V.z + fhole), [0, FB.y1, (FB.z1 + V.z + fhole) / 2], "clayMid"));
  firebox.add(plate(V.x - fhole - FB.x0, 0.04, V.z - fhole - FB.z0 + 0.02, [(V.x - fhole + FB.x0) / 2, FB.y1, (V.z - fhole + FB.z0) / 2], "clayMid"));
  firebox.add(plate(FB.x1 - V.x - fhole, 0.04, V.z - fhole - FB.z0 + 0.02, [(V.x + fhole + FB.x1) / 2, FB.y1, (V.z - fhole + FB.z0) / 2], "clayMid"));
  firebox.add(plate(2 * fhole, 0.04, V.z - fhole - FB.z0, [V.x, FB.y1, (V.z - fhole + FB.z0) / 2], "clayMid"));
  // the sealed air box: its back plate, its bottom and its lid (with a collar for the outer vent pipe)
  firebox.add(plate(fw, PLENUM_TOP - FB.y0, 0.03, [0, (PLENUM_TOP + FB.y0) / 2, PLENUM_BACK], "clayMid"));
  firebox.add(plate(fw, 0.03, FB.z0 - PLENUM_BACK, [0, FB.y0, (FB.z0 + PLENUM_BACK) / 2], "clayMid"));
  const ph = V.rOut + 0.01;
  firebox.add(plate(fw, 0.03, FB.z1 - (V.z + ph), [0, PLENUM_TOP, (FB.z1 + V.z + ph) / 2], "clayMid"));
  firebox.add(plate(fw, 0.03, V.z - ph - PLENUM_BACK, [0, PLENUM_TOP, (V.z - ph + PLENUM_BACK) / 2], "clayMid"));
  firebox.add(plate(V.x - ph - FB.x0, 0.03, 2 * ph, [(V.x - ph + FB.x0) / 2, PLENUM_TOP, V.z], "clayMid"));
  firebox.add(plate(FB.x1 - V.x - ph, 0.03, 2 * ph, [(V.x + ph + FB.x1) / 2, PLENUM_TOP, V.z], "clayMid"));
  // a strip along the cut edges, so the cut through the right side reads as a cut
  firebox.add(plate(0.03, fh + 0.25, 0.03, [FB.x1, (FB.y0 + PLENUM_TOP) / 2, FB.z1], "clayDark"));
  firebox.add(plate(0.03, 0.03, FB.z1 - PLENUM_BACK, [FB.x1, PLENUM_TOP, (FB.z1 + PLENUM_BACK) / 2], "clayDark"));
  firebox.add(plate(0.03, 0.03, FB.z1 - PLENUM_BACK, [FB.x1, FB.y0, (FB.z1 + PLENUM_BACK) / 2], "clayDark"));
  stage.registerPart("firebox", firebox, { anchor: [-0.95, 0.55, FB.z0 + 0.03], accent: "orange" });

  /* ---------------------------------------------------------------- glass front in its gasket */
  const glassPart = new THREE.Group(); glassPart.name = "part_glass";
  const gw = GLASS.x1 - GLASS.x0, gh = GLASS.y1 - GLASS.y0, gy = (GLASS.y0 + GLASS.y1) / 2;
  const pane = new THREE.Mesh(
    new THREE.BoxGeometry(gw, gh, 0.02),
    new THREE.MeshStandardMaterial({ color: 0xd6e8f0, roughness: 0.08, metalness: 0.1, transparent: true, opacity: 0.16, depthWrite: false }),
  );
  pane.position.set(0, gy, GLASS.z);
  glassPart.add(pane);
  // the glass warms toward a dull orange as it heats
  const warmth = glow(new THREE.PlaneGeometry(gw, gh), 0xff8a3c, 0.0);
  warmth.material.depthWrite = false;
  warmth.position.set(0, gy, GLASS.z + 0.012);
  glassPart.add(warmth);
  [[gw + 0.08, 0.05, [0, GLASS.y1 + 0.02]], [gw + 0.08, 0.05, [0, GLASS.y0 - 0.02]], [0.05, gh, [GLASS.x0 - 0.02, gy]], [0.05, gh, [GLASS.x1 + 0.02, gy]]]
    .forEach(([w, h2, [x, y]]) => glassPart.add(plate(w, h2, 0.05, [x, y, GLASS.z], "clayDark")));
  stage.registerPart("glass", glassPart, { anchor: [-0.75, 0.62, GLASS.z + 0.02], accent: "orange" });

  /* ---------------------------------------------------------------- safety screen: a fine mesh in a thin frame */
  const screen = new THREE.Group(); screen.name = "part_screen";
  const SZ = GLASS.z + 0.1;
  [[gw + 0.1, 0.03, [0, GLASS.y1 + 0.04]], [gw + 0.1, 0.03, [0, GLASS.y0 - 0.04]], [0.03, gh + 0.1, [GLASS.x0 - 0.04, gy]], [0.03, gh + 0.1, [GLASS.x1 + 0.04, gy]]]
    .forEach(([w, h2, [x, y]]) => screen.add(plate(w, h2, 0.03, [x, y, SZ], "clayMid")));
  [GLASS.x0 - 0.04, GLASS.x1 + 0.04].forEach((x) => screen.add(plate(0.03, 0.03, SZ - CAB.z1 + 0.04, [x, GLASS.y1 + 0.04, (SZ + CAB.z1) / 2 - 0.02], "clayMid"))); // clips to the front
  const mesh = [];
  for (let x = GLASS.x0; x <= GLASS.x1 + 1e-6; x += 0.075) mesh.push(x, GLASS.y0 - 0.03, SZ, x, GLASS.y1 + 0.03, SZ);
  for (let y = GLASS.y0; y <= GLASS.y1 + 1e-6; y += 0.075) mesh.push(GLASS.x0 - 0.03, y, SZ, GLASS.x1 + 0.03, y, SZ);
  const meshGeo = new THREE.BufferGeometry(); meshGeo.setAttribute("position", new THREE.Float32BufferAttribute(mesh, 3));
  const meshLines = new THREE.LineSegments(meshGeo, new THREE.LineBasicMaterial({ color: 0x8d9096, transparent: true, opacity: 0.32 }));
  screen.add(meshLines);
  stage.registerPart("screen", screen, { anchor: [GLASS.x1 + 0.04, -0.3, SZ + 0.02], accent: "teal" });

  /* ---------------------------------------------------------------- burner, ceramic logs and flames */
  const burner = new THREE.Group(); burner.name = "part_burner";
  burner.add(rod(0.07, BURNER.x1 - BURNER.x0, [0, BURNER.y, BURNER.z], "x", "clayDark", { metalness: 0.4 }));
  [-0.9, 0.9].forEach((x) => burner.add(plate(0.06, 0.06, 0.12, [x, FB.y0 + 0.04, BURNER.z], "clayDark")));       // feet
  burner.add(rod(0.06, 0.06, [0, FB.y0 + 0.02, BURNER.z], "y", "clayDark"));                                       // fitting where the gas comes up through the floor
  // logs
  burner.add(rod(0.13, 2.5, [0.0, -0.62, -0.36], "x", "clayDark", { roughness: 0.95 }));
  burner.add(rod(0.11, 2.1, [0.1, -0.74, 0.14], "x", "clayDark", { roughness: 0.95 }));
  burner.add(beam([-0.75, -0.55, 0.22], [-0.45, -0.4, -0.4], 0.09, "clayDark", { roughness: 0.95 }));
  burner.add(beam([0.55, -0.55, 0.22], [0.9, -0.38, -0.4], 0.09, "clayDark", { roughness: 0.95 }));
  // glowing embers on the burner
  for (let i = 0; i < 12; i++) {
    const e = glow(new THREE.SphereGeometry(0.03, 8, 6), 0xff6a2a, 0.9);
    e.position.set(-1.0 + i * 0.18, BURNER.y + 0.07, BURNER.z + ((i % 3) - 1) * 0.04);
    burner.add(e);
  }
  const flames = [];
  [-0.95, -0.62, -0.3, 0.02, 0.34, 0.66, 0.98].forEach((x, i) => {
    const g = new THREE.Group();
    // soft, see-through flame shapes that lick up between and in front of the logs
    const outer = glow(flameGeo(0.14, 1), 0xff8a3c, 0.5);
    const inner = glow(flameGeo(0.075, 0.6), 0xffd36a, 0.7);
    const base = glow(new THREE.SphereGeometry(0.06, 12, 8), 0x4f86ff, 0.5);
    g.add(outer, inner, base);
    g.position.set(x, BURNER.y + 0.05, BURNER.z + (i % 2 ? 0.06 : -0.04));
    g.userData.phase = i * 1.7;
    burner.add(g);
    flames.push(g);
  });
  stage.registerPart("burner", burner, { anchor: [0.55, -0.72, 0.26], accent: "ember" });

  /* ---------------------------------------------------------------- pilot, igniter and flame sensor */
  // Drawn about one and a half times real size so it can be seen; the parts are placed around the pilot body.
  const pilot = new THREE.Group(); pilot.name = "part_pilot";
  const PS = 1.6, pk = new THREE.Group();
  pk.position.set(PILOT[0], PILOT[1], PILOT[2]); pk.scale.setScalar(PS);
  pilot.add(pk);
  const fl = (FB.y0 + 0.02 - PILOT[1]) / PS;                                                        // the firebox floor, in the pilot's own scale
  pk.add(plate(0.1, 0.12, 0.1, [0, 0, 0], "clayDark"));                                             // pilot burner body
  pk.add(plate(0.14, 0.03, 0.12, [0.03, 0.075, 0], "clayDark"));                                    // its hood
  // The pilot flame is drawn in warm amber with a pale core, a colour no air flow in this scene uses, so it
  // cannot be mistaken for the violet-blue room air that passes under the firebox.
  const pilotFlame = new THREE.Group();
  pilotFlame.add(glow(flameGeo(0.05, 0.24), 0xffa53a, 0.85));
  pilotFlame.add(glow(flameGeo(0.025, 0.14), 0xffe6a0, 0.95));
  pilotFlame.rotation.z = -1.25;                                                                    // points along the burner
  pilotFlame.position.set(0.06, 0.02, 0);
  pk.add(pilotFlame);
  // spark igniter: a ceramic sleeve and a wire tip beside the pilot
  pk.add(beam([-0.02, fl, 0.1], [0.02, 0.02, 0.08], 0.03, "clayLight"));
  pk.add(beam([0.02, 0.02, 0.08], [0.1, 0.06, 0.04], 0.012, "clayDark"));
  // flame sensor: a probe whose tip sits in the pilot flame
  pk.add(beam([0.1, fl, -0.08], [0.16, 0.06, -0.02], 0.025, "clayDark", { metalness: 0.4 }));
  pk.add(rod(0.04, 0.04, [0, fl, 0], "y", "clayDark"));                                             // grommet in the floor for the tube and leads
  stage.registerPart("pilot", pilot, { anchor: [PILOT[0] - 0.03, PILOT[1] + 0.16, PILOT[2] + 0.1], accent: "ember" });

  /* ---------------------------------------------------------------- gas valve and gas lines */
  const gas = new THREE.Group(); gas.name = "part_gas_valve";
  gas.add(plate(0.42, 0.26, 0.3, VALVE, "clayMid"));                                                  // valve body
  // controls at the front of the valve top, gas outlets at the back
  gas.add(rod(0.06, 0.06, [VALVE[0] - 0.02, VALVE[1] + 0.16, VALVE[2] + 0.07], "y", "clayLight"));     // control knob
  gas.add(rod(0.03, 0.05, [VALVE[0] + 0.15, VALVE[1] + 0.155, VALVE[2] + 0.09], "y", "clayDark"));     // igniter button
  // the supply runs forward along the left of the cabinet floor, clear of the valve, then turns into its side
  const GX = -1.55;
  const GAS_IN = [[GX, -1.47, WALL.zIn], [GX, -1.47, -0.4], [GX, -1.47, VALVE[2]], [VALVE[0] - 0.21, -1.47, VALVE[2]]];
  gas.add(beam(GAS_IN[0], GAS_IN[1], 0.035, "clayDark"), beam(GAS_IN[1], GAS_IN[2], 0.035, "clayDark"), beam(GAS_IN[2], GAS_IN[3], 0.035, "clayDark"));
  const inBend = solid(new THREE.SphereGeometry(0.045, 16, 12), "clayDark");                         // the bend in the supply line
  inBend.position.set(GAS_IN[2][0], GAS_IN[2][1], GAS_IN[2][2]);
  gas.add(inBend);
  gas.add(rod(0.06, 0.06, [VALVE[0] - 0.235, -1.47, VALVE[2]], "x", "clayLight"));                     // nut where the supply enters the valve
  gas.add(rod(0.07, 0.04, [GX, -1.47, WALL.zIn + 0.02], "z", "clayDark"));                           // collar where it leaves the wall
  gas.add(rod(0.065, 0.04, [GX, -1.47, CAB.z0 + 0.02], "z", "clayDark"));                            // grommet in the cabinet back
  gas.add(rod(0.055, 0.12, [GX, -1.47, -0.45], "z", "clayDark"));                                    // shut-off valve
  gas.add(plate(0.05, 0.02, 0.02, [GX + 0.065, -1.47, -0.45], "clayDark"));                         // its stem
  gas.add(plate(0.03, 0.03, 0.18, [GX + 0.1, -1.47, -0.45], "clayLight"));                            // its handle, in line with the pipe (open)
  // burner tube from the valve to the floor fitting under the burner, and the pilot tube
  const BTUBE = [[VALVE[0] + 0.12, VALVE[1] + 0.13, VALVE[2] - 0.06], [VALVE[0] + 0.12, -1.12, VALVE[2] - 0.06], [0, -1.12, BURNER.z], [0, FB.y0 - 0.02, BURNER.z]];
  for (let i = 0; i < 3; i++) gas.add(beam(BTUBE[i], BTUBE[i + 1], 0.03, "clayDark"));
  // the pilot tube runs in square bends: up from the valve, forward, across to the pilot, and up through the floor
  const PTUBE = [[VALVE[0] - 0.14, VALVE[1] + 0.13, VALVE[2] - 0.06], [VALVE[0] - 0.14, -1.06, VALVE[2] - 0.06], [VALVE[0] - 0.14, -1.06, PILOT[2]], [PILOT[0], -1.06, PILOT[2]], [PILOT[0], FB.y0 - 0.02, PILOT[2]]];
  for (let i = 0; i < 4; i++) gas.add(beam(PTUBE[i], PTUBE[i + 1], 0.016, "clayDark"));
  // round bends where each tube turns, and a nut where each tube meets the valve top and the firebox floor
  [...BTUBE.slice(1, 3), ...PTUBE.slice(1, 4)].forEach((p, i) => {
    const b = solid(new THREE.SphereGeometry(i < 2 ? 0.03 : 0.016, 14, 10), "clayDark");
    b.position.set(p[0], p[1], p[2]);
    gas.add(b);
  });
  gas.add(rod(0.05, 0.05, [BTUBE[0][0], VALVE[1] + 0.155, BTUBE[0][2]], "y", "clayLight"));
  gas.add(rod(0.032, 0.05, [PTUBE[0][0], VALVE[1] + 0.155, PTUBE[0][2]], "y", "clayLight"));
  gas.add(rod(0.05, 0.05, [BTUBE[3][0], FB.y0 - 0.045, BTUBE[3][2]], "y", "clayLight"));
  gas.add(rod(0.032, 0.05, [PTUBE[4][0], FB.y0 - 0.045, PTUBE[4][2]], "y", "clayLight"));
  const gasFlow = flowRibbon({
    curves: [
      [[GX, -1.4, WALL.zIn + 0.02], [GX, -1.4, -0.4], [GX + 0.02, -1.4, -0.12], [GX + 0.12, -1.4, -0.02], [VALVE[0] - 0.27, -1.4, -0.02]],
      BTUBE.map((p, i) => [p[0] + (i < 2 ? 0.05 : 0.0), p[1] + (i === 3 ? -0.04 : 0.04), p[2] + 0.04]),
    ],
    radius: 0.018, color: FLOW.gas, speed: 0.6, particleCount: 12, opacity: 0.9,
  });
  gas.add(gasFlow.group);
  stage.registerPart("gas_valve", gas, { anchor: [VALVE[0] - 0.12, VALVE[1] + 0.05, VALVE[2] + 0.16], accent: "gold" });

  /* ---------------------------------------------------------------- room-air fan under the firebox */
  const fan = new THREE.Group(); fan.name = "part_fan";
  const housing = cutawayCylinder({ axis: "x", x0: FAN.x - FAN.len / 2, length: FAN.len, rOuter: FAN.r, rInner: FAN.r - 0.025, openDeg: 120, tone: "clayLight" });
  housing.position.set(0, FAN.y, FAN.z);
  fan.add(housing);
  fan.add(rod(FAN.r, 0.02, [FAN.x + FAN.len / 2, FAN.y, FAN.z], "x", "clayMid"));                    // end plate on the motor side
  fan.add(rod(0.12, 0.2, [FAN.x + FAN.len / 2 + 0.1, FAN.y, FAN.z], "x", "clayDark", { metalness: 0.3 })); // motor
  // outlet duct from the top of the housing back into the channel behind the air box
  fan.add(plate(0.42, 0.04, 0.5, [FAN.x, -0.97, -0.68], "clayMid"));
  fan.add(plate(0.42, 0.3, 0.03, [FAN.x, -1.1, -0.45], "clayMid"));
  const wheel = new THREE.Group();
  for (let i = 0; i < 16; i++) {
    const a = (i / 16) * Math.PI * 2;
    const blade = plate(FAN.len - 0.08, 0.06, 0.012, [0, Math.cos(a) * 0.17, Math.sin(a) * 0.17], "clayDark", { bevel: 0.003 });
    blade.rotation.x = -a + 0.5;
    wheel.add(blade);
  }
  wheel.add(rod(0.03, FAN.len, [0, 0, 0], "x", "clayDark"));
  wheel.position.set(FAN.x, FAN.y, FAN.z);
  fan.add(wheel);
  stage.registerPart("fan", fan, { anchor: [FAN.x + 0.05, FAN.y + 0.14, FAN.z + 0.2], accent: "orange" });

  /* ---------------------------------------------------------------- the fan's power supply */
  const power = new THREE.Group(); power.name = "part_power";
  // power: the motor's lead plugs into a receptacle on a junction box at the back right of the cabinet floor.
  // The house wiring reaches the box from the wall through a grommet in the cabinet back.
  const JB = { x: 1.42, y: CAB.y0 + 0.04 + 0.12, z: -0.8 };                                          // box 0.24 wide, tall and deep
  power.add(plate(0.24, 0.24, 0.24, [JB.x, JB.y, JB.z], "clayLight"));                                 // junction box
  power.add(plate(0.14, 0.16, 0.015, [JB.x, JB.y + 0.01, JB.z + 0.125], "clayMid"));                   // receptacle face
  power.add(plate(0.07, 0.08, 0.06, [JB.x, JB.y + 0.02, JB.z + 0.16], "clayDark"));                    // plug in the receptacle
  const LEAD = [[FAN.x + FAN.len / 2 + 0.2, FAN.y, FAN.z], [JB.x, FAN.y, FAN.z], [JB.x, JB.y + 0.02, FAN.z], [JB.x, JB.y + 0.02, JB.z + 0.19]];
  for (let i = 0; i < 3; i++) power.add(beam(LEAD[i], LEAD[i + 1], 0.015, "clayDark"));
  [LEAD[1], LEAD[2]].forEach((p) => { const b = solid(new THREE.SphereGeometry(0.015, 10, 8), "clayDark"); b.position.set(p[0], p[1], p[2]); power.add(b); });
  power.add(beam([JB.x, JB.y, JB.z - 0.12], [JB.x, JB.y, WALL.zIn + 0.02], 0.025, "clayDark"));         // house wiring in a sleeve
  power.add(rod(0.045, 0.04, [JB.x, JB.y, CAB.z0 + 0.02], "z", "clayDark"));                           // grommet in the cabinet back
  power.add(rod(0.05, 0.03, [JB.x, JB.y, WALL.zIn + 0.015], "z", "clayDark"));                         // where the wiring leaves the wall
  stage.registerPart("power", power, { anchor: [JB.x, JB.y + 0.12, JB.z + 0.12], accent: "gold" });

  /* ---------------------------------------------------------------- co-axial vent and the cap outside */
  const vent = new THREE.Group(); vent.name = "part_vent";
  vent.add(cutPipe(ventLine(PLENUM_TOP, CAP.z0 - 0.02), V.rOut, 0.025, 140, "clayLight"));
  vent.add(cutPipe(ventLine(FB.y1, CAP.z1 + 0.02), V.rIn, 0.02, 140, "clayMid"));
  // spacers that hold the inner pipe in the middle of the outer one
  const gap = V.rOut - V.rIn - 0.03, mid = (V.rIn + V.rOut) / 2;
  [-1, 1].forEach((s) => {
    vent.add(plate(0.02, 0.03, gap, [V.x, 1.7, V.z + s * mid], "clayDark"));          // in the upright run
    vent.add(plate(0.02, gap, 0.03, [V.x, VENT_Y + s * mid, -1.25], "clayDark"));      // in the run through the wall
  });
  // collars: outer pipe at the cabinet top and the air-box lid, inner pipe at the firebox top
  const collar = (y, r) => { const m = solid(new THREE.TorusGeometry(r, 0.025, 10, 40).rotateX(Math.PI / 2), "clayDark"); m.position.set(V.x, y, V.z); return m; };
  vent.add(collar(CAB.y1 + 0.03, V.rOut + 0.02), collar(PLENUM_TOP + 0.02, V.rOut + 0.01), collar(FB.y1 + 0.03, V.rIn + 0.01));
  // the cap on the outside wall: louvred top, bottom and left; the right side is cut away
  const cz2 = (CAP.z0 + CAP.z1) / 2, cl = CAP.z0 - CAP.z1, H = CAP.half;
  vent.add(plate(2 * H, 0.03, cl, [V.x, VENT_Y + H, cz2], "clayMid"));
  vent.add(plate(2 * H, 0.03, cl, [V.x, VENT_Y - H, cz2], "clayMid"));
  vent.add(plate(0.03, 2 * H, cl, [V.x - H, VENT_Y, cz2], "clayMid"));
  vent.add(plate(2 * H + 0.1, 2 * H + 0.1, 0.02, [V.x - 0.0, VENT_Y, CAP.z0 - 0.01], "clayDark"));     // mounting plate on the siding
  // front face, around the exhaust outlet
  const o = V.rIn + 0.02;
  vent.add(plate(2 * H, H - o, 0.03, [V.x, VENT_Y + (H + o) / 2, CAP.z1], "clayMid"));
  vent.add(plate(2 * H, H - o, 0.03, [V.x, VENT_Y - (H + o) / 2, CAP.z1], "clayMid"));
  vent.add(plate(H - o, 2 * o, 0.03, [V.x - (H + o) / 2, VENT_Y, CAP.z1], "clayMid"));
  vent.add(plate(H - o, 2 * o, 0.03, [V.x + (H + o) / 2, VENT_Y, CAP.z1], "clayMid"));
  for (let i = 0; i < 4; i++) {
    const z = CAP.z0 - 0.07 - i * 0.075;
    vent.add(plate(2 * H - 0.12, 0.012, 0.03, [V.x, VENT_Y + H + 0.016, z], "clayDark"));
    vent.add(plate(2 * H - 0.12, 0.012, 0.03, [V.x, VENT_Y - H - 0.016, z], "clayDark"));
    vent.add(plate(0.012, 2 * H - 0.12, 0.03, [V.x - H - 0.016, VENT_Y, z], "clayDark"));
  }
  stage.registerPart("vent", vent, { anchor: [V.x + 0.25, 1.62, V.z + 0.14], accent: "orange" });

  // A short stub of the vent above the cabinet, fading out upward. Only the close-up steps show it, in place of
  // the whole vent, so the pipe does not stop dead at the cabinet top and nothing runs up under the step tabs.
  const ventStub = new THREE.Group(); ventStub.name = "part_vent_stub";
  const STUB = [CAB.y1 + 0.03, 1.6, 1.72, 1.84], STUB_OP = [0.65, 0.38, 0.15];
  STUB_OP.forEach((op, i) => {
    const run = (y0, y1) => [new THREE.Vector3(V.x, y0, V.z), new THREE.Vector3(V.x, (y0 + y1) / 2, V.z), new THREE.Vector3(V.x, y1, V.z)];
    [cutPipe(run(STUB[i], STUB[i + 1]), V.rOut, 0.025, 140, "clayLight"), cutPipe(run(STUB[i], STUB[i + 1]), V.rIn, 0.02, 140, "clayMid")].forEach((m) => {
      m.traverse((o) => {
        if (o.isLineSegments || o.isLine) o.visible = false;
        if (o.isMesh && o.material) { o.material = o.material.clone(); o.material.transparent = true; o.material.opacity = op; o.material.depthWrite = false; o.castShadow = false; }
      });
      ventStub.add(m);
    });
  });
  ventStub.add(collar(CAB.y1 + 0.03, V.rOut + 0.02));
  stage.registerPart("vent_stub", ventStub, { anchor: [V.x + 0.25, 1.55, V.z + 0.14], accent: "orange" });

  /* ---------------------------------------------------------------- flows */
  // exhaust: from the flames up to the collar, up the inner pipe and out of the cap
  const exhaustInside = [-0.9, -0.3, 0.3, 0.9].map((x) => [
    [x, -0.45, BURNER.z], [x * 0.85, 0.0, -0.15], [x * 0.5, 0.55, -0.28], [x * 0.15, 0.85, V.z], [V.x, FB.y1 - 0.02, V.z],
  ]);
  const exhaustUp = insideVent(ventLine(FB.y1 + 0.02, CAP.z1 + 0.02), 0, 0);
  const exhaust = flowRibbon({
    curves: [
      ...exhaustInside.map((c) => [...c, ...exhaustUp, [V.x, VENT_Y + 0.05, CAP.z1 - 0.25], [V.x, VENT_Y + 0.2, CAP.z1 - 0.5]]),
    ],
    // The exhaust keeps its red all the way out of the cap, so it can be followed through the elbow and the wall.
    radius: 0.028, color: FLOW.flueHot,
    speed: 0.7, particleCount: 34, opacity: 0.9,
  });
  const exhaustPart = new THREE.Group(); exhaustPart.add(exhaust.group);
  stage.registerPart("exhaust", exhaustPart, { anchor: [-0.25, 0.55, -0.27], accent: "ember" });

  // outdoor air: in at the cap louvres, along the space between the pipes, into the air box, down the back
  // and in through the slots under the logs
  const annulus = (deg) => insideVent(ventLine(PLENUM_TOP + 0.05, CAP.z0 - 0.04), (V.rIn + V.rOut) / 2, deg).reverse();
  const airTails = [
    [[0.35, 1.1, -0.45], [1.38, 1.08, -0.6], [1.48, 0.6, -0.675], [1.48, -0.4, -0.675], [1.46, -0.78, -0.62], [1.3, -0.84, -0.48], [0.95, -0.8, -0.3], [0.7, -0.78, -0.2]],
    [[-0.35, 1.1, -0.45], [-1.2, 1.08, -0.6], [-1.3, 0.6, -0.675], [-1.3, -0.4, -0.675], [-1.28, -0.78, -0.62], [-1.12, -0.84, -0.48], [-0.85, -0.8, -0.3], [-0.6, -0.78, -0.2]],
  ];
  const outdoorAir = flowRibbon({
    curves: [
      [[V.x + 0.55, VENT_Y - 0.25, CAP.z1 + 0.02], [V.x + 0.3, VENT_Y - 0.2, CAP.z0 - 0.12], ...annulus(55), [V.x + 0.12, PLENUM_TOP - 0.04, V.z + 0.05], ...airTails[0]],
      [[V.x - 0.2, VENT_Y + 0.6, CAP.z0 - 0.2], [V.x - 0.1, VENT_Y + 0.3, CAP.z0 - 0.15], ...annulus(-55), [V.x - 0.12, PLENUM_TOP - 0.04, V.z + 0.05], ...airTails[1]],
    ],
    radius: 0.03, color: FLOW.freshAir, speed: 0.6, particleCount: 30, opacity: 0.92,
  });
  const outdoorPart = new THREE.Group(); outdoorPart.add(outdoorAir.group);
  stage.registerPart("outdoor_air", outdoorPart, { anchor: [1.48, 0.2, -0.675], accent: "teal" });

  // room air: in at the bottom front, through the fan, up the back channel, over the top and out the louvre
  const roomCurve = (xIn, xUp) => [
    [xIn, -1.3, 1.25], [xIn, -1.32, 0.45], [FAN.x - 0.3, FAN.y, FAN.z + 0.12], [FAN.x - 0.05, FAN.y + 0.05, FAN.z], [FAN.x, -1.12, -0.6],
    [xUp, -0.98, CH_Z], [xUp, -0.4, CH_Z], [xUp, 0.6, CH_Z], [xUp, 1.2, CH_Z], [xUp, 1.33, -0.62], [xUp, 1.33, 0.1], [xUp, 1.34, 0.5], [xUp, 1.55, 1.05], [xUp, 1.8, 1.4],
  ];
  const roomAir = flowRibbon({
    curves: [roomCurve(0.4, 1.66), roomCurve(0.75, 0.75), roomCurve(0.2, -0.9)],
    radius: 0.03, color: FLOW.supplyAir, colorStops: { start: FLOW.returnAir, mid: FLOW.returnAir, end: FLOW.supplyAir, midAt: 0.42 },
    speed: 0.7, particleCount: 36, opacity: 0.88,
  });
  const roomPart = new THREE.Group(); roomPart.add(roomAir.group);
  stage.registerPart("room_air", roomPart, { anchor: [0.75, 1.45, 0.75], accent: "orange" });

  // heat given off by the glass: pale warm streaks that leave the glass straight out into the room. They are a
  // symbol for radiant heat, which cannot be seen, so they are drawn in a colour no air or gas flow uses.
  const radiant = new THREE.Group(); radiant.name = "part_radiant";
  const RAYS = [];
  [-1.05, -0.35, 0.35, 1.05].forEach((x) => [-0.35, 0.45].forEach((y) => {
    RAYS.push([[x, y, GLASS.z + 0.13], [x * 1.04, y + 0.02, GLASS.z + 0.5], [x * 1.08, y + 0.04, GLASS.z + 0.9]]);
  }));
  const rays = flowRibbon({ curves: RAYS, radius: 0.02, color: 0xffe2b8, speed: 0.5, particleCount: 10, opacity: 0.7, swirlAmp: 0.025, swirlFreq: 4 });
  radiant.add(rays.group);
  stage.registerPart("radiant", radiant, { anchor: [1.13, 0.49, GLASS.z + 0.9], accent: "ember" });

  const handle = sceneHandle(stage, (d, sim, t) => {
    const flame = Math.max(0, Math.min(1, Number(sim.flameNorm ?? 0.7)));
    const fanN = Math.max(0, Math.min(1, Number(sim.fanNorm ?? 1)));
    const air = Math.max(0, Math.min(1, Number(sim.airNorm ?? 1)));
    const glassC = Number(sim.glassC ?? 181);
    ground.visible = Number(wall.userData.revealAlpha ?? 1) > 0.5;

    // flames: taller and brighter at a higher flame setting, with a little flicker
    flames.forEach((g) => {
      const f = 0.9 + 0.1 * Math.sin(t * 9 + g.userData.phase) + 0.05 * Math.sin(t * 23 + g.userData.phase * 2);
      const hgt = (0.25 + 0.6 * flame) * f;
      g.scale.set(0.8 + 0.4 * flame, hgt, 0.8 + 0.4 * flame);
    });
    pilotFlame.scale.set(1, 0.92 + 0.08 * Math.sin(t * 13), 1);

    const fire = { speedScale: 0.4 + 1.0 * flame, opacityScale: 0.6 + 0.5 * flame };
    exhaust.update(d, fire); outdoorAir.update(d, fire); gasFlow.update(d, fire);

    // the fan wheel spins with the fan speed; with the fan stopped, only a slow drift of room air remains
    wheel.rotation.x -= d * 14 * fanN;
    roomAir.update(d, { speedScale: 0.25 + 1.0 * air, opacityScale: 0.45 + 0.6 * air });

    // the glass glows and gives off its heat in step with its temperature
    const hot = Math.max(0, Math.min(1, (glassC - 120) / 120));
    warmth.material.opacity = 0.02 + 0.07 * hot;
    rays.update(d, { speedScale: 0.6 + 0.6 * hot, opacityScale: 0.35 + 0.75 * hot });
  });
  return handle;
}

globalThis.STUDIO_SCENE = { mount };
