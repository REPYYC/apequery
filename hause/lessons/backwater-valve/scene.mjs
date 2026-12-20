import * as THREE from "three";
import { baseMount, createStudioStage, cutawayCylinder, flowRibbon } from "lesson-engine";
import { FLOW, plate, rod, sceneHandle, solid } from "../_shared/scene-kit.mjs";

/**
 * Mainline backwater valve in the building drain under a basement floor, drawn as a cutaway through the slab.
 *
 * VERIFIED_ARCHITECTURE (one common normally open layout; makers differ in detail, see the Evidence limits):
 *   - One pipe, the building drain, runs under the basement floor from the house (left) toward the city sewer
 *     (right). It is 100 mm across and its bottom is 0.50 m below the floor at the valve.
 *   - The backwater valve is a plastic body set in that pipe, downstream of every drain in the house. The pipe
 *     ends are glued into a hub (socket) at each end of the body.
 *   - Inside the body a flap (gate) is hinged at the bottom of the inlet, the house end. On a normal day it lies
 *     flat in a shallow recess in the bottom of the body and waste flows over it.
 *   - Floats on both sides of the flap rise with sewer water coming back from the outlet end. They hang under the
 *     flap while it lies flat, so once it swings up they sit on its sewer side, in the sewer water. They swing the
 *     flap up against a rubber seal around the inlet, the seat. Sewer pressure then holds it shut.
 *   - A clear cover closes the top of the body. An access box rises from the body to a lid set flush in the floor,
 *     so the valve can be looked at and cleaned from above.
 *   - The floor drain is the lowest opening in the house. Its trap holds a little water to block sewer gas. Its
 *     branch pipe joins the building drain through a wye fitting upstream of the valve, so the valve protects it.
 *   - Both pipe ends are cut off flush with the cut faces of the ground block. The sewer level shows as the water
 *     standing in the cut-open pipe and valve body, and as the Sewer level readout.
 *   - Not drawn: the 2 % slope of the pipe, the rest of the 12 m of pipe behind the valve, the pipe on to the
 *     street, and the soil in front of and around the parts (it is left out so the parts show).
 *   - Canonical numbers used by the model: pipe bottom at -0.50 m, flap shut at -0.45 m, floor drain rim at 0 m,
 *     94.2 L of pipe behind the valve.
 *   - Colours: the house's own used water tan, sewer water coming back a deeper blue-grey, clean water in the
 *     floor drain trap light blue. Water is never tinted with the focus accent. The tan and blue-grey are set
 *     here, not taken from FLOW, so the two waters cannot be confused with each other or with the lime accent.
 *
 * Coordinates: 1 unit is 0.2 m. Y is up and the top of the floor is at Y 0.6. X runs from the house (-X) to the
 * city sewer (+X). Everything is cut along the plane Z 0 and the half behind it (-Z) is kept, except the flap
 * and the seat ring, which are left whole. The near float is cut away with the front half; the far float is drawn. The camera sits
 * on the +Z side.
 */

const DEG = Math.PI / 180;
const U = 5;                    // units per metre
const FLOOR = 0.6;              // top of the concrete floor
const yOf = (m) => FLOOR + m * U; // metres from the floor -> Y
const SLAB_BOT = FLOOR - 0.5;   // floor is 0.1 m thick
const PIPE_Y = yOf(-0.45);      // centre line of the building drain
const R_IN = 0.25, R_OUT = 0.29;
const INVERT = PIPE_Y - R_IN;   // bottom of the inside of the pipe
const BED_TOP = PIPE_Y - R_OUT, BED_BOT = -2.3;
const XL = -4.9, XR = 3.6;      // ends of the ground block; both pipe ends are cut off flush with them
const ZB = -1.3, ZW = -0.62;    // back of the block, and the face of the soil behind the parts
const VB0 = -0.4, VB1 = 2.0;    // valve body, end to end
const BODY_BOT = -2.1, BODY_TOP = -0.92;
const BX0 = -0.2, BX1 = 1.8;    // access box, outside
const FD_X = -3.7;              // floor drain centre
const BR_IN = 0.17, BR_OUT = 0.2; // floor drain branch pipe
const HX = -0.2, HY = -1.93;    // flap hinge
const DISC_R = 0.29, DISC_C = 0.28; // flap radius, and its centre's distance from the hinge (shut, it centres on the pipe)
const SEAT_X = VB0 + 0.145, SEAT_R = 0.32, SEAT_T = 0.04; // rubber seat ring: centre, ring radius, tube radius
const SEC_PER_MIN = 0.5;        // the backing-up animation plays one minute of the model in half a second

// Local water colours (see the header): never the accent, and clearly apart from each other.
const SEWER_WATER = 0x4f74a6;   // sewer water coming back: a deeper blue-grey
const WASTE = 0xb08a55;         // the house's own used water: tan

const CAMERA_PRESETS = {
  hero: { position: [-2.6, 3.0, 10], target: [-0.15, -0.45, 0], zoom: 0.75 },
  normal: { position: [-1.0, 3.4, 10], target: [0.6, -0.73, 0], zoom: 1.1 },
  storm: { position: [3.2, 2.6, 10], target: [0.4, -0.3, 0], zoom: 0.8 },
  closes: { position: [4.6, 1.5, 9], target: [-0.75, -0.95, 0], zoom: 0.95 },
  house: { position: [-3.4, 2.8, 10], target: [-0.6, -0.4, 0], zoom: 0.79 },
  tryit: { position: [3.4, 3.0, 10], target: [-1.2, -0.45, 0], zoom: 0.75 },
  // the No valve view of the Flap shuts step: there is no flap, so it pulls back to show the flooded floor
  closes_none: { position: [-2.6, 3.0, 10], target: [-0.15, -0.3, 0], zoom: 0.75 },
};

/* ---------------------------------------------------------------- small geometry helpers */

// collects grids of points into one mesh geometry
function gridBuilder() {
  const pos = [], idx = [];
  return {
    grid(rows, cols, fn) {
      const base = pos.length / 3;
      for (let i = 0; i < rows; i++) for (let j = 0; j < cols; j++) pos.push(...fn(i, j));
      for (let i = 0; i < rows - 1; i++) for (let j = 0; j < cols - 1; j++) {
        const a = base + i * cols + j, b = a + 1, c = a + cols, d = c + 1;
        idx.push(a, c, b, b, c, d);
      }
    },
    build() {
      const g = new THREE.BufferGeometry();
      g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3));
      g.setIndex(idx);
      g.computeVertexNormals();
      return g;
    },
  };
}

const line = (a, b, n = 2) => Array.from({ length: n }, (_, i) => [a[0] + ((b[0] - a[0]) * i) / (n - 1), a[1] + ((b[1] - a[1]) * i) / (n - 1)]);
const arc = (c, r, a0, a1, n = 10) => Array.from({ length: n }, (_, i) => { const a = (a0 + ((a1 - a0) * i) / (n - 1)) * DEG; return [c[0] + r * Math.cos(a), c[1] + r * Math.sin(a)]; });
const join = (...parts) => parts.flat().filter((p, i, all) => i === 0 || Math.hypot(p[0] - all[i - 1][0], p[1] - all[i - 1][1]) > 1e-6);

// direction and in-plane normal at each point of a path drawn in the cut plane
function frames(path) {
  return path.map((p, i) => {
    const a = path[Math.max(0, i - 1)], b = path[Math.min(path.length - 1, i + 1)];
    const len = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1;
    const t = [(b[0] - a[0]) / len, (b[1] - a[1]) / len];
    return { p, t, n: [-t[1], t[0]] };
  });
}

// a point on the back half of a tube of radius r around a path frame; cutY trims the tube end flat at that height
function tubePoint(f, r, j, m, cutY) {
  const th = Math.PI + (j / m) * Math.PI;
  let x = f.p[0] + r * Math.cos(th) * f.n[0], y = f.p[1] + r * Math.cos(th) * f.n[1];
  if (cutY !== undefined) { x += ((cutY - y) / f.t[1]) * f.t[0]; y = cutY; }
  return [x, y, r * Math.sin(th)];
}

// the back half of a pipe that follows a path in the cut plane: outside, inside, the two cut rims and the ends
function halfTube(path, rO, rI, cutY) {
  const F = frames(path), n = F.length, M = 14, b = gridBuilder();
  const at = (r) => (i, j) => tubePoint(F[i], r, j, M, i === n - 1 ? cutY : undefined);
  b.grid(n, M + 1, at(rO));
  b.grid(n, M + 1, at(rI));
  for (const j of [0, M]) b.grid(n, 2, (i, k) => at(k ? rO : rI)(i, j));
  for (const i of [0, n - 1]) b.grid(2, M + 1, (k, j) => at(k ? rO : rI)(i, j));
  return b.build();
}

// the back half of a solid rod along a path: used for the water inside a half pipe
function halfRod(path, r, cutY) {
  const F = frames(path), n = F.length, M = 14, b = gridBuilder();
  const at = (rr) => (i, j) => tubePoint(F[i], rr, j, M, i === n - 1 ? cutY : undefined);
  b.grid(n, M + 1, at(r));
  b.grid(n, 2, (i, k) => at(r)(i, k ? M : 0));
  for (const i of [0, n - 1]) b.grid(2, M + 1, (k, j) => at(k ? r : 0)(i, j));
  return b.build();
}

// a flat outline pushed back into a solid `depth` thick
function extrude(points, depth) {
  const shape = new THREE.Shape(points.map(([a, b]) => new THREE.Vector2(a, b)));
  return new THREE.ExtrudeGeometry(shape, { depth, bevelEnabled: false, curveSegments: 18 });
}

// half of a straight pipe along X (the half behind the cut plane), from x0 to x1
function halfPipe(x0, x1, rO, rI, tone = "clayLight", startDeg = 90) {
  const g = cutawayCylinder({ axis: "x", x0, length: x1 - x0, rOuter: rO, rInner: rI, openDeg: 360 - (270 - startDeg), startDeg, tone, segments: 40, roughness: 0.5 });
  g.position.y = PIPE_Y;
  return g;
}

function tinted(mesh, hex) { mesh.material.color.setHex(hex); return mesh; }

function liquid(geo, color, plane, opacity = 0.62) {
  const mat = new THREE.MeshStandardMaterial({ color, emissive: color, emissiveIntensity: 0.22, roughness: 0.25, metalness: 0.02, transparent: true, opacity, depthWrite: false, side: THREE.DoubleSide });
  mat.userData.isLiquid = true; mat.userData.baseOpacity = opacity; mat.userData.baseTransparent = true;
  mat.userData.keepDark = true; // water keeps its own colour in both themes
  if (plane) mat.clippingPlanes = [plane];
  const mesh = new THREE.Mesh(geo, mat);
  mesh.renderOrder = 3; mesh.userData.isLiquid = true;
  return mesh;
}

function glass(geo, opacity = 0.3, color = 0xcfe6f2) {
  const mat = new THREE.MeshStandardMaterial({ color, roughness: 0.12, metalness: 0.05, transparent: true, opacity, depthWrite: false, side: THREE.DoubleSide });
  mat.userData.isGlass = true; mat.userData.baseOpacity = opacity; mat.userData.baseTransparent = true;
  const mesh = new THREE.Mesh(geo, mat);
  mesh.renderOrder = 2; mesh.userData.isGlass = true;
  return mesh;
}

// a plane that hides everything above the height it is set to
const levelPlane = () => new THREE.Plane(new THREE.Vector3(0, -1, 0), -99);

/* ---------------------------------------------------------------- the floor drain branch, as a path in the cut plane */
const BRANCH_END_Y = PIPE_Y + R_IN - 0.04; // trimmed flat just inside the top of the building drain
const BRANCH = join(
  line([FD_X, SLAB_BOT + 0.04], [FD_X, -0.55], 5),                    // riser under the drain body
  arc([FD_X + 0.26, -0.55], 0.26, 180, 360, 14),                      // the U of the trap
  line([FD_X + 0.52, -0.55], [FD_X + 0.52, -0.47]),
  arc([FD_X + 0.74, -0.47], 0.22, 180, 90, 8),                        // over the weir
  line([FD_X + 0.74, -0.25], [FD_X + 1.0, -0.25]),                    // trap arm
  arc([FD_X + 1.0, -0.55], 0.3, 90, 45, 6),
  line([FD_X + 1.212, -0.338], [FD_X + 2.294, -1.42], 8),             // 45 degrees down to the wye
);
const WEIR_Y = -0.25 - BR_IN;                                          // trap water stands this high
const WYE_X = FD_X + 2.294 - (PIPE_Y + R_IN - -1.42);                  // where the branch centre line meets the top of the main pipe
const MOUTH0 = WYE_X - 0.28, MOUTH1 = WYE_X + 0.28;

export function mount(canvas, ctx = {}) {
  const stage = createStudioStage(canvas, {
    theme: ctx.theme === "dark" ? "dark" : "light",
    frustumSize: 6.8,
    cameraPresets: CAMERA_PRESETS,
    initialCamera: "hero",
    pixelRatioCap: 2,
  });
  stage.renderer.localClippingEnabled = true; // water is drawn full and trimmed at its level
  stage.root.add(baseMount({ y: BED_BOT - 0.01, radius: 5.4 }));

  const sewerPlane = levelPlane(), housePlane = levelPlane(), trapPlane = levelPlane();
  trapPlane.constant = WEIR_Y;

  /* ---------------------------------------------------------------- ground: gravel bed, soil behind, concrete floor */
  const ground = new THREE.Group(); ground.name = "part_ground";
  const bed = solid(extrude([
    [XL, BED_BOT], [XR, BED_BOT], [XR, BED_TOP], [VB1 + 0.02, BED_TOP], [VB1 + 0.02, BODY_BOT - 0.02],
    [VB0 - 0.02, BODY_BOT - 0.02], [VB0 - 0.02, BED_TOP], [XL, BED_TOP],
  ], -ZB).translate(0, 0, ZB), "clayMid", { roughness: 0.95 });
  ground.add(tinted(bed, 0xb5ab98));                                         // gravel the pipe is bedded on
  const soil = solid(new THREE.BoxGeometry(XR - XL, SLAB_BOT - BED_TOP, ZW - ZB).translate((XL + XR) / 2, (SLAB_BOT + BED_TOP) / 2, (ZW + ZB) / 2), "clayDark", { roughness: 0.95 });
  ground.add(tinted(soil, 0x8f7d66));                                        // soil, left in place behind the parts
  const slabOutline = [
    [XL, 0], ...arc([FD_X, 0], 0.31, 180, 0, 16),
    [BX0 - 0.02, 0], [BX0 - 0.02, 0.6], [BX1 + 0.02, 0.6], [BX1 + 0.02, 0],
    [XR, 0], [XR, -ZB], [XL, -ZB],
  ];
  ground.add(solid(extrude(slabOutline, FLOOR - SLAB_BOT).rotateX(-Math.PI / 2).translate(0, SLAB_BOT, 0), "clayLight", { roughness: 0.85 }));
  stage.registerPart("ground", ground, { anchor: [-2.2, FLOOR, -1.2], accent: "cobalt" });

  /* ---------------------------------------------------------------- pipe from the house, with the wye for the floor drain */
  const housePipe = new THREE.Group(); housePipe.name = "part_house_pipe";
  housePipe.add(halfPipe(XL, MOUTH0, R_OUT, R_IN));
  housePipe.add(halfPipe(MOUTH0, MOUTH1, R_OUT, R_IN, "clayLight", 138));     // top left open here: the branch comes in
  housePipe.add(halfPipe(MOUTH1, VB0 - 0.02, R_OUT, R_IN));
  housePipe.add(halfPipe(MOUTH0 - 0.32, MOUTH0, 0.34, R_OUT, "clayMid"));     // wye fitting around the joint
  housePipe.add(halfPipe(MOUTH0, MOUTH1, 0.34, R_OUT, "clayMid", 138));
  housePipe.add(halfPipe(MOUTH1, MOUTH1 + 0.32, 0.34, R_OUT, "clayMid"));
  stage.registerPart("house_pipe", housePipe, { anchor: [-2.6, PIPE_Y - 0.12, -0.22], accent: "cobalt" });

  /* ---------------------------------------------------------------- floor drain, its trap and its branch pipe */
  const floorDrain = new THREE.Group(); floorDrain.name = "part_floor_drain";
  const bowl = cutawayCylinder({ axis: "y", x0: SLAB_BOT, length: 0.46, rOuter: BR_OUT, rInner: BR_IN, rOuterEnd: 0.3, rInnerEnd: 0.27, openDeg: 180, startDeg: 150, tone: "clayMid", segments: 40 });
  bowl.position.x = FD_X;
  floorDrain.add(bowl);                                                       // drain body, cast into the floor
  const grate = solid(new THREE.CylinderGeometry(0.3, 0.3, 0.04, 28, 1, false, Math.PI / 2, Math.PI), "clayDark", { metalness: 0.35, roughness: 0.5 });
  grate.position.set(FD_X, FLOOR - 0.02, 0);
  floorDrain.add(grate);
  [-0.07, -0.14, -0.21].forEach((z) => floorDrain.add(plate(2 * Math.sqrt(0.27 * 0.27 - z * z), 0.012, 0.03, [FD_X, FLOOR + 0.004, z], "graphite", { bevel: 0 }))); // slots
  floorDrain.add(solid(halfTube(BRANCH, BR_OUT, BR_IN, BRANCH_END_Y), "clayLight", { side: THREE.DoubleSide, roughness: 0.5 }, 30));
  const trapPath = BRANCH.filter(([x, y]) => x < FD_X + 0.75 && y < WEIR_Y + 0.12);
  const trapWater = liquid(halfRod(trapPath, BR_IN - 0.006), FLOW.drain, trapPlane, 0.7);               // the water seal in the trap
  floorDrain.add(trapWater);
  stage.registerPart("floor_drain", floorDrain, { anchor: [FD_X, FLOOR + 0.01, -0.12], accent: "cobalt" });

  /* ---------------------------------------------------------------- valve body: cut open, with a hub at each end */
  const body = new THREE.Group(); body.name = "part_valve_body";
  const VBM = (VB0 + VB1) / 2, VBL = VB1 - VB0;
  body.add(plate(VBL, 0.06, 0.58, [VBM, BODY_BOT + 0.03, -0.29], "clayMid"));                       // bottom
  body.add(plate(VBL, BODY_TOP - BODY_BOT, 0.06, [VBM, (BODY_TOP + BODY_BOT) / 2, -0.55], "clayMid")); // back wall
  const endWall = [
    [0, BODY_BOT], [0.58, BODY_BOT], [0.58, BODY_TOP], [0, BODY_TOP],
    ...arc([0, PIPE_Y], R_IN, 90, -90, 16),
  ];
  [VB0, VB1 - 0.06].forEach((x) => body.add(solid(extrude(endWall, 0.06).rotateY(Math.PI / 2).translate(x, 0, 0), "clayMid")));
  const OP0 = 0.0, OP1 = 1.6; // opening in the top, under the clear cover
  body.add(solid(extrude([[VB0, 0], [OP0, 0], [OP0, 0.42], [OP1, 0.42], [OP1, 0], [VB1, 0], [VB1, 0.58], [VB0, 0.58]], 0.06).rotateX(-Math.PI / 2).translate(0, BODY_TOP - 0.06, 0), "clayMid"));
  body.add(halfPipe(VB0 - 0.35, VB0, 0.36, R_OUT, "clayMid"));                                       // inlet hub: the house pipe is glued in here
  body.add(halfPipe(VB1, VB1 + 0.35, 0.36, R_OUT, "clayMid"));                                       // outlet hub
  stage.registerPart("valve_body", body, { anchor: [VB1 - 0.03, BODY_TOP - 0.12, 0], accent: "cobalt" }); // top of the outlet end

  /* ---------------------------------------------------------------- seat: the rubber ring the flap shuts against */
  const seat = new THREE.Group(); seat.name = "part_seat";
  seat.add(halfPipe(VB0 + 0.06, SEAT_X - SEAT_T, 0.31, R_IN, "clayMid"));                          // collar the ring sits in
  // The rubber ring itself stays black in both themes, so it reads against the pale body and the pale flap.
  // Like the flap it is drawn whole, so its near half shows in front of the sewer water and around the flap's rim.
  const gasket = solid(new THREE.TorusGeometry(SEAT_R, SEAT_T, 12, 56).rotateY(Math.PI / 2), "graphite", { roughness: 0.8 });
  gasket.position.set(SEAT_X, PIPE_Y, 0);
  gasket.userData.keepDark = true; gasket.material.userData.keepDark = true;
  seat.add(gasket);
  // the dot lands on the near upper part of the ring, outside the rim of the shut flap
  stage.registerPart("seat", seat, { anchor: [SEAT_X - 0.02, PIPE_Y + (SEAT_R + SEAT_T) * 0.82, (SEAT_R + SEAT_T) * 0.57], accent: "teal" });

  /* ---------------------------------------------------------------- flap (gate), hinged at the bottom of the inlet */
  // Lying flat, the flap's top faces the house water. Swung up 90 degrees it stands across the inlet, its top
  // facing the house and its underside facing the sewer. The floats hang from the underside, so when the flap
  // is shut they sit on the sewer side, in the sewer water.
  const gate = new THREE.Group(); gate.name = "part_gate";
  gate.position.set(HX, HY, 0);
  const disc = solid(new THREE.CylinderGeometry(DISC_R, DISC_R, 0.04, 40), "clayDark", { roughness: 0.45 });
  disc.position.set(DISC_C, 0, 0);
  gate.add(disc);
  gate.add(rod(0.035, 0.5, [0, 0, 0], "z", "graphite", { metalness: 0.4 }));                         // hinge pin
  gate.add(plate(0.12, 0.03, 0.3, [0.04, 0, 0], "clayDark"));                                        // hinge arm
  gate.add(plate(0.44, 0.03, 0.05, [DISC_C, 0.032, 0], "clayLight"));                                // stiffening rib, house side
  // the dot lands on the rim at the far end of the flap: its top edge once shut
  stage.registerPart("gate", gate, { anchor: [DISC_C + DISC_R * 0.94, 0, DISC_R * 0.34], accent: "orange" });

  const floats = new THREE.Group(); floats.name = "part_floats";
  floats.position.set(HX, HY, 0);
  floats.add(plate(0.07, 0.03, 0.74, [0.3, -0.035, -0.1], "clayDark"));                              // arm under the flap that carries the floats
  floats.add(plate(0.24, 0.08, 0.12, [0.3, -0.06, -0.41], "clayLight"));                             // the far float (the near one is cut away)
  stage.registerPart("floats", floats, { anchor: [0.3, -0.1, -0.35], accent: "orange" });

  /* ---------------------------------------------------------------- clear cover on top of the body */
  const cover = new THREE.Group(); cover.name = "part_cover";
  const pane = glass(new THREE.BoxGeometry(OP1 - OP0 + 0.2, 0.05, 0.5), 0.34);
  pane.position.set((OP0 + OP1) / 2, BODY_TOP + 0.025, -0.25);
  cover.add(pane);
  [OP0 - 0.04, (OP0 + OP1) / 2, OP1 + 0.04].forEach((x) => cover.add(rod(0.035, 0.03, [x, BODY_TOP + 0.06, -0.45], "y", "graphite")));
  stage.registerPart("cover", cover, { anchor: [1.1, BODY_TOP + 0.05, -0.2], accent: "teal" });

  /* ---------------------------------------------------------------- access box up to a lid in the floor */
  const box = new THREE.Group(); box.name = "part_access_box";
  const BXM = (BX0 + BX1) / 2, BOX_H = FLOOR - 0.06 - BODY_TOP;
  box.add(plate(BX1 - BX0, BOX_H, 0.06, [BXM, BODY_TOP + BOX_H / 2, -0.55], "clayDark"));
  [BX0 + 0.03, BX1 - 0.03].forEach((x) => box.add(plate(0.06, BOX_H, 0.52, [x, BODY_TOP + BOX_H / 2, -0.26], "clayDark")));
  box.add(plate(BX1 - BX0, 0.06, 0.58, [BXM, FLOOR - 0.03, -0.29], "clayMid", { metalness: 0.3 })); // lid, flush with the floor
  [BX0 + 0.16, BX1 - 0.16].forEach((x) => box.add(rod(0.04, 0.02, [x, FLOOR + 0.004, -0.42], "y", "graphite")));
  [-0.5, 0, 0.5].forEach((dx) => box.add(plate(0.3, 0.012, 0.035, [BXM + dx, FLOOR + 0.004, -0.2], "graphite", { bevel: 0 }))); // grip bars
  stage.registerPart("access_box", box, { anchor: [BXM + 0.45, FLOOR + 0.01, -0.3], accent: "cobalt" });

  /* ---------------------------------------------------------------- the same spot with no valve: plain pipe, whole floor */
  const plain = new THREE.Group(); plain.name = "part_plain_pipe";
  plain.add(halfPipe(VB0 - 0.02, VB1 + 0.02, R_OUT, R_IN));
  [VB0 - 0.35, VB1].forEach((x) => plain.add(halfPipe(x, x + 0.35, 0.34, R_OUT, "clayMid")));     // couplings
  const bedPatch = solid(new THREE.BoxGeometry(VBL + 0.04, BED_TOP - BODY_BOT + 0.02, -ZB).translate(VBM, (BED_TOP + BODY_BOT - 0.02) / 2, ZB / 2), "clayMid", { roughness: 0.95 });
  plain.add(tinted(bedPatch, 0xb5ab98));
  plain.add(plate(BX1 - BX0 + 0.04, FLOOR - SLAB_BOT, 0.6, [BXM, (FLOOR + SLAB_BOT) / 2, -0.3], "clayLight", { bevel: 0, roughness: 0.85 }));
  stage.registerPart("plain_pipe", plain, { anchor: [VBM, PIPE_Y - 0.1, -0.22], accent: "cobalt" });

  /* ---------------------------------------------------------------- pipe on to the city sewer */
  const cityPipe = new THREE.Group(); cityPipe.name = "part_city_pipe";
  cityPipe.add(halfPipe(VB1 + 0.02, XR, R_OUT, R_IN));                          // cut off flush with the block
  stage.registerPart("city_pipe", cityPipe, { anchor: [3.0, PIPE_Y - 0.12, -0.22], accent: "cobalt" });

  /* ---------------------------------------------------------------- sewer water: in the pipe, the valve body, and with no valve the basement */
  const sewerWater = new THREE.Group(); sewerWater.name = "part_sewer_water";
  sewerWater.add(liquid(halfRod(line([VB1 - 0.06, PIPE_Y], [XR - 0.005, PIPE_Y]), R_IN - 0.006), SEWER_WATER, sewerPlane));
  const bodyWater = liquid(new THREE.BoxGeometry(VBL - 0.13, BODY_TOP - BODY_BOT - 0.13, 0.515).translate(VBM, (BODY_TOP + BODY_BOT) / 2, -0.26), SEWER_WATER, sewerPlane);
  sewerWater.add(bodyWater);
  const flood = new THREE.Group();
  const floodBody = liquid(new THREE.BoxGeometry(XR - XL, 1, -ZB).translate((XL + XR) / 2, 0.5, ZB / 2), SEWER_WATER, null, 0.4);
  floodBody.position.y = FLOOR;                                               // stretched to the sewer level each frame
  flood.add(floodBody);
  const floodTop = liquid(new THREE.PlaneGeometry(XR - XL, -ZB).rotateX(-Math.PI / 2).translate((XL + XR) / 2, 0, ZB / 2), SEWER_WATER, null, 0.45);
  flood.add(floodTop);
  sewerWater.add(flood);
  stage.registerPart("sewer_water", sewerWater, { anchor: [3.0, PIPE_Y + 0.05, -0.05], accent: "cobalt" });

  /* ---------------------------------------------------------------- water on the house side of the valve */
  const houseWater = new THREE.Group(); houseWater.name = "part_house_water";
  const hw = [];
  const addHouse = (mesh) => { houseWater.add(mesh); hw.push(mesh); return mesh; };
  addHouse(liquid(halfRod(line([XL + 0.01, PIPE_Y], [HX - 0.03, PIPE_Y]), R_IN - 0.006), WASTE, housePlane));
  const midWater = addHouse(liquid(halfRod(line([HX - 0.03, PIPE_Y], [VB1 - 0.06, PIPE_Y]), R_IN - 0.006), WASTE, housePlane)); // only with no valve
  addHouse(liquid(halfRod(BRANCH, BR_IN - 0.006, BRANCH_END_Y), WASTE, housePlane));
  addHouse(liquid(new THREE.CylinderGeometry(0.25, 0.16, 0.4, 24, 1, false, Math.PI / 2, Math.PI).translate(FD_X, SLAB_BOT + 0.24, 0), WASTE, housePlane)); // in the drain body
  const puddle = liquid(new THREE.CylinderGeometry(1, 1, 0.03, 44, 1, false, Math.PI / 2, Math.PI), WASTE, null, 0.7);
  puddle.position.set(FD_X, FLOOR + 0.017, 0);
  houseWater.add(puddle);
  stage.registerPart("house_water", houseWater, { anchor: [-2.9, PIPE_Y, -0.03], accent: "gold" });

  /* ---------------------------------------------------------------- flows */
  const Y_WASTE = INVERT + 0.09, Z_WASTE = -0.07, Y_BACK = PIPE_Y + 0.06, Z_BACK = -0.15;
  const wasteFlow = new THREE.Group(); wasteFlow.name = "part_waste_flow";
  const wasteIn = flowRibbon({ curves: [[[XL + 0.06, Y_WASTE, Z_WASTE], [-3.4, Y_WASTE, Z_WASTE], [-1.8, Y_WASTE, Z_WASTE], [HX - 0.05, Y_WASTE, Z_WASTE]]], radius: 0.05, color: WASTE, speed: 0.5, particleCount: 16, opacity: 0.9 });
  const wasteOut = flowRibbon({ curves: [[[HX - 0.05, Y_WASTE, Z_WASTE], [0.3, Y_WASTE + 0.03, Z_WASTE], [1.2, Y_WASTE, Z_WASTE], [VB1, Y_WASTE, Z_WASTE], [3.2, Y_WASTE, Z_WASTE], [XR - 0.06, Y_WASTE, Z_WASTE]]], radius: 0.05, color: WASTE, speed: 0.5, particleCount: 16, opacity: 0.9 });
  wasteFlow.add(wasteIn.group, wasteOut.group);
  stage.registerPart("waste_flow", wasteFlow, { anchor: [-1.0, Y_WASTE, Z_WASTE + 0.02], accent: "gold" });

  const backflow = new THREE.Group(); backflow.name = "part_backflow";
  const backCity = flowRibbon({ curves: [[[XR - 0.06, Y_BACK, Z_BACK], [3.4, Y_BACK, Z_BACK], [VB1, Y_BACK, Z_BACK], [1.2, Y_BACK, Z_BACK], [0.55, Y_BACK - 0.04, Z_BACK]]], radius: 0.04, color: SEWER_WATER, speed: 0.4, particleCount: 12, opacity: 0.85 });
  const backHouse = flowRibbon({ curves: [[[0.55, Y_BACK - 0.04, Z_BACK], [VB0, Y_BACK, Z_BACK], [-1.6, Y_BACK, Z_BACK], [-3.4, Y_BACK, Z_BACK], [XL + 0.06, Y_BACK, Z_BACK]]], radius: 0.04, color: SEWER_WATER, speed: 0.4, particleCount: 12, opacity: 0.85 });
  // up the branch and out of the floor drain: sewer water with no valve, the house's own water with one
  const upPath = [...BRANCH].reverse().filter((_, i) => i % 2 === 0).map(([x, y]) => [x, y, -0.07]);
  const branchUp = flowRibbon({ curves: [[[WYE_X + 0.2, PIPE_Y, -0.07], ...upPath, [FD_X, FLOOR + 0.12, -0.07], [FD_X - 0.12, FLOOR + 0.3, -0.07]]], radius: 0.035, color: SEWER_WATER, speed: 0.4, particleCount: 12, opacity: 0.85 });
  backflow.add(backCity.group, backHouse.group, branchUp.group);
  stage.registerPart("backflow", backflow, { anchor: [3.1, Y_BACK, Z_BACK + 0.03], accent: "cobalt" });

  /* ---------------------------------------------------------------- animation, driven by the model */
  const valveParts = [body, seat, gate, floats, cover, box];
  const partById = { valve_body: body, seat, gate, floats, cover, access_box: box, plain_pipe: plain };
  const cSewer = new THREE.Color(SEWER_WATER), cWaste = new THREE.Color(WASTE), cHouse = new THREE.Color(WASTE);
  let sDraw = null, hDraw = -0.5, gateDeg = 0, pool = 0, runKey = "", stepKey = -1;

  const handle = sceneHandle(stage, (d, sim) => {
    const hasValve = sim.variant !== "none";
    valveParts.forEach((p) => { p.userData.hiddenBySim = !hasValve; });
    plain.userData.hiddenBySim = hasValve;

    const inv = Number(sim.valveInvertM ?? -0.5), shut = Number(sim.closeLevelM ?? -0.45);
    const s = Number(sim.sewerLevelM ?? -1.5), q = Number(sim.houseFlowLpm ?? 0), flow = Number(sim.flowNorm ?? 0);
    const snap = sDraw === null;

    // the drawn sewer level follows the slider
    sDraw = snap ? s : sDraw + (s - sDraw) * Math.min(1, d * 4);
    const closed = hasValve && Boolean(sim.valveClosed) && sDraw >= shut - 0.004;
    const liftDraw = hasValve ? Math.max(0, Math.min(1, (sDraw - inv) / (shut - inv))) : 0;

    // the backing-up animation starts again whenever the situation changes
    const key = [sim.variant, stepKey, closed, q, Boolean(sim.overflow)].join("|");
    if (key !== runKey) { runKey = key; if (closed) { hDraw = shut; pool = 0; } }

    let ajar = false;
    if (!closed) {
      // open flap or no valve: both sides share the sewer level
      const target = Math.max(inv, sDraw);
      hDraw = snap ? target : hDraw + (target - hDraw) * Math.min(1, d * 5);
      pool = Math.max(0, pool - d * 2);
      cHouse.copy(cSewer);
    } else {
      // shut flap: house water rises behind it at the model's rate, to the sewer level or the floor drain
      const cap = sim.overflow ? 0.02 : Math.max(shut, Math.min(s, 0));
      const perSecond = (0 - shut) * Number(sim.fillPerMinute ?? 0) / SEC_PER_MIN;
      hDraw = Math.min(cap, hDraw + d * perSecond);
      const full = q > 0 && hDraw >= cap - 0.003;
      if (sim.overflow && full) pool = Math.min(1, pool + d / 2.5); else if (!sim.overflow) pool = Math.max(0, pool - d * 2);
      ajar = full && !sim.overflow; // level with the sewer: the house water pushes past the flap
      cHouse.copy(cWaste);
    }

    // flap and floats
    const gateTarget = closed ? (ajar ? 74 : 90) : liftDraw * 90;
    gateDeg = snap ? gateTarget : gateDeg + (gateTarget - gateDeg) * Math.min(1, d * 6);
    gate.rotation.z = floats.rotation.z = gateDeg * DEG;

    // water levels
    sewerPlane.constant = yOf(sDraw);
    housePlane.constant = yOf(hDraw);
    bodyWater.visible = hasValve;
    midWater.visible = !hasValve;
    flood.visible = !hasValve && sDraw > 0.004;
    floodTop.position.y = yOf(sDraw) - 0.004;
    floodBody.scale.y = Math.max(0.01, yOf(sDraw) - FLOOR);
    hw.forEach((m) => { m.material.color.copy(cHouse); m.material.emissive.copy(cHouse); });
    puddle.visible = pool > 0.01;
    // once house water fills the trap, the trap holds house water, so the clean seal water is not drawn over it
    trapWater.visible = yOf(hDraw) < WEIR_Y - 0.02;
    const pr = 0.3 + 0.85 * pool;
    puddle.scale.set(pr, 1, pr);

    // flows
    const moving = q > 0, pace = 0.5 + 1.6 * flow;
    const sewerIn = sDraw > inv + 0.004;
    const drowned = hDraw > shut + 0.03;
    wasteIn.update(d, { speedScale: pace, opacityScale: moving ? (drowned ? 0.45 : 1) : 0.02 });
    const passes = moving && (hasValve ? !closed || ajar : !sim.sewageIn);
    wasteOut.update(d, { speedScale: ajar ? 0.5 * pace : pace, opacityScale: passes ? (ajar || sewerIn ? 0.55 : 1) : 0.02 });
    backCity.update(d, { speedScale: 1, opacityScale: sewerIn ? 1 : 0.02 });
    backHouse.update(d, { speedScale: 1, opacityScale: sewerIn && !closed ? (hasValve ? 0.6 : 1) : 0.02 });
    const sewerUp = !hasValve && sDraw > 0.004, ownUp = closed && Boolean(sim.overflow) && pool > 0.01;
    branchUp.update(d, { speedScale: 1, opacityScale: sewerUp || ownUp ? 1 : 0.02, colorHex: ownUp ? WASTE : SEWER_WATER });
  });

  // The page also passes the current step, which restarts the backing-up animation on a new step.
  // A label never points at a part that the chosen variant does not have.
  // A step can name a camera that has a No valve version (`<name>_none`); it is used while that view is chosen.
  const baseUpdate = handle.update, basePos = handle.getCalloutPos, baseCamera = handle.setCamera;
  let camAsked = { preset: "hero", zoom: 1 }, camVariant = "";
  const applyCamera = (variant) => {
    camVariant = variant;
    const alt = variant === "none" ? `${camAsked.preset}_none` : "";
    if (alt && CAMERA_PRESETS[alt]) baseCamera(alt, CAMERA_PRESETS[alt].zoom);
    else baseCamera(camAsked.preset, camAsked.zoom);
  };
  handle.setCamera = (preset, zoom) => { camAsked = { preset: preset || "hero", zoom }; applyCamera(camVariant); };
  handle.update = (dt, sim, params, step) => {
    if (step && typeof step.step === "number") stepKey = step.step;
    const variant = sim?.variant === "none" ? "none" : "valve";
    if (variant !== camVariant) applyCamera(variant);
    baseUpdate(dt, sim);
  };
  // With no valve the water in the house pipes is sewage, so the house water label is not shown there either.
  const hiddenLabel = (id) => partById[id]?.userData.hiddenBySim || (id === "house_water" && camVariant === "none");
  handle.getCalloutPos = (id) => (hiddenLabel(id) ? { x: 0, y: 0, visible: false } : basePos(id));
  return handle;
}

globalThis.STUDIO_SCENE = { mount };
