import * as THREE from "three";
import { baseMount, createStudioStage, cutawayCylinder, flowRibbon, pipe, strutBatch } from "lesson-engine";
import { FLOW, clay, glow, plate, rod, sceneHandle, solid } from "../_shared/scene-kit.mjs";

/**
 * Bypass flow-through humidifier on furnace ductwork, drawn from the front with its cover off.
 *
 * VERIFIED_ARCHITECTURE (one common layout; makers differ in detail, see the Evidence limits):
 *   - The furnace stands at the lower left, drawn short so the humidifier stays large. It is a closed cabinet
 *     with its two front doors off. The lower compartment holds the blower, a round housing with a wheel of
 *     curved blades. The upper compartment holds the heat exchanger and, in front of it, the burner box with
 *     a small window that glows while the burners fire.
 *   - The return duct (house air coming back) drops beside the furnace and joins the side of the blower
 *     compartment through a short duct near the floor. The blower pushes the air up through the heat
 *     exchanger into the supply plenum, a sheet metal box on top of the furnace. The supply trunk duct leaves
 *     the top of the plenum and carries the warm air off toward the rooms.
 *   - The humidifier is a shallow box screwed to the front face of the return duct, over a rectangular hole
 *     cut in the duct. Inside it a water panel (an evaporator pad) stands upright, parallel to the duct face.
 *     With the cover on, the space in front of the pad is closed except for a round collar on the side.
 *   - A short round bypass duct joins that collar to a collar on the side of the supply plenum. Each collar
 *     is a short round spigot through a hole in the sheet metal with a flat flange on the outside, and the
 *     duct slides over it. The blower keeps the supply plenum above room pressure and the return duct below
 *     it, so warm air takes this shortcut:
 *     plenum -> bypass duct -> space in front of the pad -> through the pad -> into the return duct.
 *     It then goes back through the furnace with the rest of the return air and out to the rooms.
 *   - A damper blade in the bypass duct is turned by a handle. It is drawn open (flat in the airstream).
 *   - Water: a small tube leaves a shut-off valve on a cold water pipe, runs along the outside of the return
 *     duct to an electric (solenoid) valve on the side of the humidifier, and a feed tube carries on over the
 *     top to a nozzle above the distribution tray. The tray spreads the water across the top of the pad and
 *     it trickles down.
 *   - What does not evaporate collects in a pan under the pad, leaves through a spout in the bottom of the
 *     box and runs down a hose to a floor drain.
 *   - The humidistat sits on the return duct above the humidifier, where it reads the air coming back from
 *     the rooms. A low-voltage cable from a terminal box on the side of the furnace reaches it, and a second
 *     cable goes on to the valve, so the valve can only open while the furnace is heating and the humidistat
 *     is calling.
 *   - A piece of basement wall with a small double-pane window stands behind, for the window check.
 *   - Cutaway: the furnace doors and the humidifier cover are off, the front of the supply plenum and of the
 *     supply trunk is removed, the front of the return duct is removed below the humidifier and at its upper
 *     right, and the bypass duct is opened along its front. The plenum side and the humidifier side are cut
 *     back in front of the two collars, so each collar shows passing through its sheet metal.
 *   - Colours: supply air orange (the house model's colour), return air violet (set here, not the house
 *     model's violet-blue, so it cannot be mistaken for water), feed water blue, drain water light blue.
 *
 * Coordinates: 1 unit is about 0.2 m. Y is up. X runs from the supply trunk (-X) to the window (+X).
 * The front faces +Z, where the camera sits. The floor is at Y -2.2 and the drawing stops at Y 2.2.
 */

const CAMERA_PRESETS = {
  hero: { position: [5.0, 3.3, 9.6], target: [0.7, -0.3, 0], zoom: 0.88 },
  dry: { position: [5.2, 3.0, 9.4], target: [1.3, -0.35, 0], zoom: 0.86 },
  water: { position: [6.6, 3.2, 8.4], target: [1.3, -0.3, 0], zoom: 1.06 },
  bypass: { position: [-2.6, 3.0, 9.8], target: [0.0, -0.4, 0], zoom: 0.96 },
  drain: { position: [4.6, 2.2, 9.8], target: [1.2, -0.65, 0], zoom: 1.02 },
  glass: { position: [4.2, 3.0, 9.2], target: [-0.05, -0.35, 0], zoom: 0.88 },
};

// Return air is drawn violet in this lesson. The house model's return colour is a violet-blue that sits too
// close to the water blues here, so a reviewer could not tell the two flows apart.
const RETURN_AIR = 0xb88ae8;

const FLOOR = -2.2, TOP = 2.2;
const F = { x0: -2.65, x1: -0.85, z0: -1.0, z1: 1.2, top: -0.1 };   // furnace cabinet
const DECK = -1.15;                                                  // shelf between blower and burner compartments
const PL = { x0: -2.6, x1: -0.9, z0: -0.95, z1: 1.15 };              // supply plenum, from the furnace top to TOP
const TR = { x0: -3.3, y0: 1.35, y1: 2.1, z0: -0.6, z1: 0.6 };       // supply trunk, leaving the plenum's left side
const RD = { x0: 0.5, x1: 2.9, z0: -1.0, z1: 0 };                    // return duct
const HB = { x0: 0.75, x1: 2.65, y0: -0.7, y1: 1.42, z1: 1.2 };      // humidifier box, on the return duct's front face
const PAD = { x0: 1.075, x1: 2.325, y0: -0.45, y1: 0.95, z0: 0.2, z1: 0.42 };
const BY = { y: 0.35, z: 0.72, r: 0.34 };                            // bypass duct axis and radius
const HOLE_R = BY.r - 0.025;                                         // round holes the bypass collars pass through
const BOOT_TOP = -1.25;                                              // top of the short return duct into the furnace
const BLOWER = { x: -1.75, y: -1.72, r: 0.38 };
const WALL_Z = -1.5;
const WIN = { x0: 3.5, x1: 4.8, y0: 0.55, y1: 1.75 };

// keep a part's own tone when its group is tinted or dimmed (used for the dark surfaces the air is drawn against)
function keepTone(obj) {
  obj.traverse((c) => { if (c.isMesh) c.userData.lockColor = true; });
  return obj;
}

const rectHole = (x0, y0, x1, y1) => { const h = new THREE.Path(); h.moveTo(x0, y0); h.lineTo(x0, y1); h.lineTo(x1, y1); h.lineTo(x1, y0); h.closePath(); return h; };
const roundHole = (x, y, r) => { const h = new THREE.Path(); h.absarc(x, y, r, 0, Math.PI * 2, true); return h; };

// a sheet standing in the XY plane, t thick, centred on z; `outline` is a list of [x, y] corners
function sheetZ(outline, z, t, holes, tone) {
  const s = new THREE.Shape();
  outline.forEach(([x, y], i) => (i ? s.lineTo(x, y) : s.moveTo(x, y)));
  s.closePath();
  holes.forEach((h) => s.holes.push(h));
  const m = solid(new THREE.ExtrudeGeometry(s, { depth: t, bevelEnabled: false, curveSegments: 36 }), tone);
  m.position.z = z - t / 2;
  return m;
}

// a sheet standing in the YZ plane, t thick, centred on x, with round holes given as [z, y, r]
// and rectangular holes given as [z0, z1, y0, y1]
function sheetX(z0, z1, y0, y1, x, t, holes, tone, rects = []) {
  const s = new THREE.Shape();
  s.moveTo(-z1, y0); s.lineTo(-z0, y0); s.lineTo(-z0, y1); s.lineTo(-z1, y1); s.closePath();
  holes.forEach(([z, y, r]) => s.holes.push(roundHole(-z, y, r)));
  rects.forEach(([za, zb, ya, yb]) => s.holes.push(rectHole(-zb, ya, -za, yb)));
  const geo = new THREE.ExtrudeGeometry(s, { depth: t, bevelEnabled: false, curveSegments: 36 });
  geo.rotateY(Math.PI / 2);
  const m = solid(geo, tone);
  m.position.x = x - t / 2;
  return m;
}

// A side wall in the YZ plane at x, from z0 (back) to z1 (front), with the round bypass hole cut back to the
// front edge: the rear piece ends at the hole's centre line with a half-round bite, and the front pieces stop
// above and below the collar. This opens a window onto the collar, so the collar is seen passing through
// the sheet metal from either side.
function collarWall(z0, z1, y0, y1, x, tone) {
  const N = BY.r + 0.08, s = new THREE.Shape();
  s.moveTo(-BY.z, y0); s.lineTo(-z0, y0); s.lineTo(-z0, y1); s.lineTo(-BY.z, y1); s.lineTo(-BY.z, BY.y + HOLE_R);
  s.absarc(-BY.z, BY.y, HOLE_R, Math.PI / 2, -Math.PI / 2, true);   // bites back into the sheet
  s.lineTo(-BY.z, y0);
  const geo = new THREE.ExtrudeGeometry(s, { depth: 0.04, bevelEnabled: false, curveSegments: 36 });
  geo.rotateY(Math.PI / 2);
  const g = new THREE.Group();
  const rear = solid(geo, tone);
  rear.position.x = x - 0.02;
  g.add(rear);
  const dz = z1 - BY.z, zc = (z1 + BY.z) / 2;
  if (BY.y - N - y0 > 0.05) g.add(plate(0.04, BY.y - N - y0, dz, [x, (y0 + BY.y - N) / 2, zc], tone));
  if (y1 - BY.y - N > 0.05) g.add(plate(0.04, y1 - BY.y - N, dz, [x, (y1 + BY.y + N) / 2, zc], tone));
  return g;
}

// the diamond mesh on the face of the water panel: two sets of diagonal wires clipped to the panel
function padMesh(x0, x1, y0, y1, z, step) {
  const segments = [];
  for (const dir of [1, -1]) {
    // lines y = dir * x + c
    const cs = dir === 1 ? [y0 - x1, y1 - x0] : [y0 + x0, y1 + x1];
    for (let c = cs[0] + step / 2; c < cs[1]; c += step) {
      const pts = [];
      const add = (x, y) => { if (x >= x0 - 1e-6 && x <= x1 + 1e-6 && y >= y0 - 1e-6 && y <= y1 + 1e-6) pts.push([x, y, z]); };
      add(x0, dir * x0 + c); add(x1, dir * x1 + c); add((y0 - c) / dir, y0); add((y1 - c) / dir, y1);
      if (pts.length >= 2) segments.push({ from: pts[0], to: pts[pts.length - 1] });
    }
  }
  return strutBatch({ segments, r: 0.011, tone: "clayLight", radialSegments: 6 });
}

// a round collar seated in a sheet metal wall at x = xw: a spigot through the hole (out = +1 or -1 is the side
// the duct is on), a flat flange on that face of the wall, and a clamp band where the duct slides over it
function collar(xw, out) {
  const g = new THREE.Group();
  const spigot = cutawayCylinder({ axis: "x", x0: Math.min(xw - out * 0.1, xw + out * 0.26), length: 0.36, rOuter: HOLE_R - 0.004, rInner: BY.r - 0.06, openDeg: 0, tone: "clayMid", segments: 64 });
  const flange = cutawayCylinder({ axis: "x", x0: out > 0 ? xw + 0.02 : xw - 0.045, length: 0.025, rOuter: BY.r + 0.05, rInner: HOLE_R - 0.004, openDeg: 0, tone: "clayMid", segments: 64 });
  const band = cutawayCylinder({ axis: "x", x0: out > 0 ? xw + 0.1 : xw - 0.16, length: 0.06, rOuter: BY.r + 0.018, rInner: BY.r - 0.004, openDeg: 0, tone: "clayDark", segments: 64 });
  [spigot, flange, band].forEach((c) => { c.position.set(0, BY.y, BY.z); g.add(c); });
  return g;
}

export function mount(canvas, ctx = {}) {
  const stage = createStudioStage(canvas, {
    theme: ctx.theme === "dark" ? "dark" : "light",
    frustumSize: 8.6,
    cameraPresets: CAMERA_PRESETS,
    initialCamera: "hero",
    pixelRatioCap: 2,
  });
  stage.root.add(baseMount({ y: FLOOR, radius: 4.8 }));

  /* ---------------------------------------------------------------- basement wall, with the window opening */
  const wall = new THREE.Group(); wall.name = "part_wall";
  wall.add(sheetZ([[2.6, FLOOR], [5.0, FLOOR], [5.0, TOP + 0.15], [2.6, TOP + 0.15]], WALL_Z, 0.1, [rectHole(WIN.x0, WIN.y0, WIN.x1, WIN.y1)], "clayMid"));
  stage.registerPart("wall", wall, { anchor: [4.6, -0.5, WALL_Z + 0.06], accent: "cobalt" });

  /* ---------------------------------------------------------------- furnace: cabinet with its doors off */
  const furnace = new THREE.Group(); furnace.name = "part_furnace";
  const fW = F.x1 - F.x0, fH = F.top - FLOOR, fX = (F.x0 + F.x1) / 2, fY = (F.top + FLOOR) / 2, fZ = (F.z0 + F.z1) / 2, fD = F.z1 - F.z0;
  furnace.add(keepTone(plate(fW, fH, 0.04, [fX, fY, F.z0], "clayDark")));                            // back
  furnace.add(plate(0.04, fH, fD, [F.x0, fY, fZ]));                                                   // left side
  furnace.add(plate(0.04, fH, F.z1 - RD.z1, [F.x1, fY, (F.z1 + RD.z1) / 2]));                         // right side, front part
  furnace.add(plate(0.04, F.top - BOOT_TOP, RD.z1 - F.z0, [F.x1, (F.top + BOOT_TOP) / 2, (F.z0 + RD.z1) / 2])); // right side, above the return opening
  // top: a rim around the foot of the plenum
  furnace.add(plate(fW, 0.04, PL.z0 - F.z0 + 0.02, [fX, F.top, (F.z0 + PL.z0) / 2]));
  furnace.add(plate(fW, 0.04, F.z1 - PL.z1 + 0.02, [fX, F.top, (F.z1 + PL.z1) / 2]));
  furnace.add(plate(PL.x0 - F.x0 + 0.02, 0.04, PL.z1 - PL.z0, [(F.x0 + PL.x0) / 2, F.top, (PL.z0 + PL.z1) / 2]));
  furnace.add(plate(F.x1 - PL.x1 + 0.02, 0.04, PL.z1 - PL.z0, [(F.x1 + PL.x1) / 2, F.top, (PL.z0 + PL.z1) / 2]));
  // front frame the two doors hang on (the doors are off)
  furnace.add(plate(0.14, fH, 0.05, [F.x0 + 0.07, fY, F.z1]), plate(0.14, fH, 0.05, [F.x1 - 0.07, fY, F.z1]));
  furnace.add(plate(fW, 0.14, 0.05, [fX, FLOOR + 0.07, F.z1]));                                     // kick plate
  furnace.add(plate(fW, 0.1, 0.05, [fX, DECK, F.z1]));                                              // rail between the doors
  furnace.add(plate(fW, 0.1, 0.05, [fX, F.top - 0.05, F.z1]));                                      // top rail
  // deck between the compartments, open over the blower outlet
  const outW = 0.5;
  furnace.add(plate(BLOWER.x - outW / 2 - F.x0, 0.04, fD, [(F.x0 + BLOWER.x - outW / 2) / 2, DECK, fZ], "clayMid"));
  furnace.add(plate(F.x1 - BLOWER.x - outW / 2, 0.04, fD, [(F.x1 + BLOWER.x + outW / 2) / 2, DECK, fZ], "clayMid"));
  stage.registerPart("furnace", furnace, { anchor: [F.x1 - 0.07, -0.55, F.z1 + 0.03], accent: "gold" });

  /* ---------------------------------------------------------------- blower: round housing, wheel and motor */
  const blower = new THREE.Group(); blower.name = "part_blower";
  const housing = cutawayCylinder({ axis: "z", x0: -0.55, length: 1.1, rOuter: BLOWER.r, rInner: BLOWER.r - 0.03, openDeg: 0, tone: "clayMid", segments: 72 });
  housing.position.set(BLOWER.x, BLOWER.y, -0.05);
  blower.add(housing);
  blower.add(plate(outW, DECK - (BLOWER.y + 0.3), 1.1, [BLOWER.x, (DECK + BLOWER.y + 0.3) / 2, -0.05], "clayMid"));   // outlet, up into the deck
  const wheel = new THREE.Group();
  const NB = 30, bladeGeo = new THREE.BoxGeometry(0.07, 0.008, 0.9);
  const blades = new THREE.InstancedMesh(bladeGeo, clay("clayLight", { roughness: 0.6, metalness: 0.2 }), NB);
  const dummy = new THREE.Object3D();
  for (let i = 0; i < NB; i++) {
    const a = (i / NB) * Math.PI * 2;
    dummy.position.set(Math.cos(a) * 0.27, Math.sin(a) * 0.27, 0);
    dummy.rotation.set(0, 0, a + 0.55);                                                           // forward-curved blades
    dummy.updateMatrix(); blades.setMatrixAt(i, dummy.matrix);
  }
  blades.castShadow = true; wheel.add(blades);
  [-0.45, 0.45].forEach((z) => { const ring = solid(new THREE.TorusGeometry(0.29, 0.018, 10, 48), "clayDark", {}, 40); ring.position.z = z; wheel.add(ring); });
  wheel.add(solid(new THREE.CylinderGeometry(0.29, 0.29, 0.02, 40).rotateX(Math.PI / 2), "clayDark"));
  wheel.position.set(BLOWER.x, BLOWER.y, -0.05);
  blower.add(wheel);
  blower.add(rod(0.12, 0.4, [BLOWER.x, BLOWER.y, 0.15], "z", "clayDark", { roughness: 0.5, metalness: 0.3 }));   // motor inside the wheel
  furnace.add(blower);

  /* ---------------------------------------------------------------- heat exchanger and burner box (upper compartment) */
  const HX_X = [-2.3, -1.95, -1.6, -1.25];
  HX_X.forEach((x) => furnace.add(plate(0.16, 0.56, 1.3, [x, -0.47, -0.2], "clayMid", { metalness: 0.35, roughness: 0.5 })));
  furnace.add(plate(1.3, 0.26, 0.4, [-1.78, DECK + 0.2, 0.83], "clayMid", { metalness: 0.2 }));     // burner box
  const sight = glow(new THREE.PlaneGeometry(0.46, 0.08), 0xff9a3c);                                 // window onto the flames
  sight.position.set(-1.78, DECK + 0.2, 1.034);
  furnace.add(sight);
  furnace.add(plate(0.56, 0.14, 0.01, [-1.78, DECK + 0.2, 1.031], "clayDark"));                    // its frame
  // low-voltage terminal box on the right side, where the humidistat cable is connected
  furnace.add(plate(0.05, 0.3, 0.36, [F.x1 + 0.045, -0.55, 0.45], "clayDark"));

  /* ---------------------------------------------------------------- supply plenum and trunk (fronts removed) */
  const supply = new THREE.Group(); supply.name = "part_supply_duct";
  const plH = TOP - F.top, plY = (TOP + F.top) / 2, plX = (PL.x0 + PL.x1) / 2, plZ = (PL.z0 + PL.z1) / 2;
  supply.add(keepTone(plate(PL.x1 - PL.x0, plH, 0.04, [plX, plY, PL.z0], "clayDark")));               // back, darker so the air shows
  supply.add(sheetX(PL.z0, PL.z1, F.top, TOP, PL.x0, 0.04, [], "clayLight", [[TR.z0, TR.z1, TR.y0, TR.y1]])); // left side, open into the trunk
  supply.add(collarWall(PL.z0, PL.z1, F.top, TOP, PL.x1, "clayLight"));                            // right side, cut back round the bypass take-off
  supply.add(plate(PL.x1 - PL.x0 + 0.04, 0.04, PL.z1 - PL.z0, [plX, TOP, plZ]));                    // top
  const trL = PL.x0 - TR.x0, trX = (PL.x0 + TR.x0) / 2, trZ = (TR.z0 + TR.z1) / 2;
  supply.add(keepTone(plate(trL, TR.y1 - TR.y0, 0.04, [trX, (TR.y0 + TR.y1) / 2, TR.z0], "clayDark")));   // trunk back
  supply.add(plate(trL, 0.04, TR.z1 - TR.z0, [trX, TR.y1, trZ]), plate(trL, 0.04, TR.z1 - TR.z0, [trX, TR.y0, trZ]));
  supply.add(plate(trL, TR.y1 - TR.y0, 0.04, [trX, (TR.y0 + TR.y1) / 2, TR.z1]));                    // trunk front: the air goes on inside it
  // the trunk is cut short: its cut end shows the sheet metal edges and the dark inside
  supply.add(keepTone(plate(0.02, TR.y1 - TR.y0 - 0.06, TR.z1 - TR.z0 - 0.06, [TR.x0 + 0.25, (TR.y0 + TR.y1) / 2, trZ], "clayDark")));
  stage.registerPart("supply_duct", supply, { anchor: [PL.x1 + 0.03, 1.55, 0.3], accent: "ember" });

  /* ---------------------------------------------------------------- return duct and the short duct into the furnace */
  const ret = new THREE.Group(); ret.name = "part_return_duct";
  const rdH = TOP - FLOOR, rdY = (TOP + FLOOR) / 2, rdZ = (RD.z0 + RD.z1) / 2, rdD = RD.z1 - RD.z0;
  ret.add(keepTone(plate(RD.x1 - RD.x0, rdH, 0.04, [(RD.x0 + RD.x1) / 2, rdY, RD.z0], "clayDark")));       // back
  ret.add(plate(0.04, rdH, rdD, [RD.x1, rdY, rdZ]));                                                       // right side
  ret.add(plate(0.04, TOP - BOOT_TOP, rdD, [RD.x0, (TOP + BOOT_TOP) / 2, rdZ]));                           // left side, above the duct into the furnace
  // front: kept behind the humidifier and the humidistat, removed below and at the upper right
  ret.add(sheetZ([[RD.x0, -0.86], [RD.x1, -0.86], [RD.x1, 1.52], [1.75, 1.52], [1.75, TOP], [RD.x0, TOP]], RD.z1, 0.04,
    [rectHole(PAD.x0 + 0.03, PAD.y0, PAD.x1 - 0.03, PAD.y1)], "clayLight"));
  const bootL = RD.x1 - F.x1;
  ret.add(plate(bootL, 0.03, rdD, [(RD.x1 + F.x1) / 2, FLOOR + 0.015, rdZ], "clayMid"));                 // floor of the duct
  ret.add(plate(RD.x0 - F.x1, 0.04, rdD, [(RD.x0 + F.x1) / 2, BOOT_TOP, rdZ]));                           // top of the short duct
  ret.add(keepTone(plate(RD.x0 - F.x1, BOOT_TOP - FLOOR, 0.04, [(RD.x0 + F.x1) / 2, (BOOT_TOP + FLOOR) / 2, RD.z0], "clayDark")));
  stage.registerPart("return_duct", ret, { anchor: [RD.x1 + 0.03, 0.95, -0.55], accent: "cobalt" });

  /* ---------------------------------------------------------------- humidifier box (cover off) */
  const body = new THREE.Group(); body.name = "part_body";
  const hbY = (HB.y0 + HB.y1) / 2, hbH = HB.y1 - HB.y0, hbX = (HB.x0 + HB.x1) / 2;
  body.add(collarWall(0.02, HB.z1, HB.y0, HB.y1, HB.x0, "clayLight"));                                // left side, cut back round the collar
  body.add(plate(0.04, hbH, HB.z1 - 0.02, [HB.x1, hbY, HB.z1 / 2 + 0.01]));                               // right side
  body.add(plate(HB.x1 - HB.x0 + 0.04, 0.04, HB.z1 - 0.02, [hbX, HB.y1, HB.z1 / 2 + 0.01]));              // top
  body.add(plate(HB.x1 - HB.x0 + 0.04, 0.04, HB.z1 - 0.02, [hbX, HB.y0, HB.z1 / 2 + 0.01]));              // bottom
  // frame that holds the water panel
  [PAD.x0 - 0.035, PAD.x1 + 0.035].forEach((x) => body.add(plate(0.07, 1.62, 0.3, [x, 0.27, 0.31], "clayDark")));
  stage.registerPart("body", body, { anchor: [HB.x1 - 0.25, HB.y1 + 0.02, HB.z1 - 0.1], accent: "orange" });

  /* ---------------------------------------------------------------- water panel (evaporator pad) */
  const pad = new THREE.Group(); pad.name = "part_pad";
  const padW = PAD.x1 - PAD.x0, padH = PAD.y1 - PAD.y0, padX = (PAD.x0 + PAD.x1) / 2, padY = (PAD.y0 + PAD.y1) / 2;
  pad.add(keepTone(plate(padW, padH, PAD.z1 - PAD.z0, [padX, padY, (PAD.z0 + PAD.z1) / 2], "clayDark", { metalness: 0.35, roughness: 0.55 })));
  pad.add(padMesh(PAD.x0 + 0.01, PAD.x1 - 0.01, PAD.y0 + 0.01, PAD.y1 - 0.01, PAD.z1 + 0.012, 0.115));
  const sheen = glow(new THREE.PlaneGeometry(padW - 0.02, padH - 0.02), FLOW.coldWater, 0.2);   // wet look, when water is running
  sheen.position.set(padX, padY, PAD.z1 + 0.004);
  pad.add(sheen);
  stage.registerPart("pad", pad, { anchor: [padX + 0.25, padY - 0.2, PAD.z1 + 0.03], accent: "orange" });

  /* ---------------------------------------------------------------- distribution tray and feed nozzle */
  const tray = new THREE.Group(); tray.name = "part_tray";
  tray.add(plate(1.39, 0.13, 0.34, [padX, 1.03, 0.31], "clayLight"));
  for (let i = 0; i < 7; i++) tray.add(rod(0.022, 0.012, [PAD.x0 + 0.13 + i * 0.165, 1.03, 0.482], "z", "graphite"));   // outlets along the front of the tray
  tray.add(rod(0.04, 0.36, [padX, 1.26, 0.31], "y", "clayDark"));                                  // nozzle, down through the top of the box
  tray.add(rod(0.075, 0.03, [padX, HB.y1 + 0.03, 0.31], "y", "clayDark"));                        // grommet in the top of the box
  stage.registerPart("tray", tray, { anchor: [PAD.x1 - 0.1, 1.04, 0.49], accent: "teal" });

  /* ---------------------------------------------------------------- solenoid valve and the feed tube over the top */
  const VX = HB.x1 + 0.15, VY = -0.3, VZ = 0.5;
  const valve = new THREE.Group(); valve.name = "part_valve";
  valve.add(plate(0.26, 0.28, 0.3, [VX, VY, VZ], "clayDark", { metalness: 0.4 }));               // valve body, screwed to the side of the box
  valve.add(rod(0.115, 0.26, [VX, VY + 0.27, VZ], "y", "graphite", { roughness: 0.5 }));         // coil
  valve.add(rod(0.045, 0.06, [VX, VY - 0.17, VZ], "y", "clayMid", { metalness: 0.5 }));          // inlet nut, underneath
  valve.add(rod(0.045, 0.06, [VX, VY, VZ + 0.18], "z", "clayMid", { metalness: 0.5 }));          // outlet nut, at the front
  const valveLamp = glow(new THREE.SphereGeometry(0.04, 14, 10), 0xb7e23a);
  valveLamp.position.set(VX + 0.06, VY + 0.42, VZ + 0.05);
  valve.add(valveLamp);
  const FEED = [[VX, VY, VZ + 0.2], [VX, VY + 0.12, VZ + 0.31], [VX, 0.6, VZ + 0.32], [VX - 0.02, 1.42, VZ + 0.28], [VX - 0.22, 1.67, 0.5], [2.1, 1.72, 0.34], [padX + 0.1, 1.69, 0.31], [padX, 1.6, 0.31], [padX, HB.y1 + 0.04, 0.31]];
  valve.add(pipe({ points: FEED, r: 0.026, tone: "clayLight", flanges: false, roughness: 0.4, tubularSegments: 80 }));
  stage.registerPart("valve", valve, { anchor: [VX + 0.13, VY + 0.05, VZ + 0.1], accent: "orange" });

  /* ---------------------------------------------------------------- cold water pipe on the wall, shut-off and supply tube */
  const water = new THREE.Group(); water.name = "part_water_line";
  const WX = 3.2, WZ = WALL_Z + 0.13;
  water.add(rod(0.07, 1.6 - FLOOR, [WX, (1.6 + FLOOR) / 2, WZ], "y", "clayDark", { metalness: 0.5, roughness: 0.4 }));   // pipe, up out of the floor
  water.add(rod(0.07, 0.14, [WX, 1.6, WZ - 0.06], "z", "clayDark", { metalness: 0.5, roughness: 0.4 }));                  // and back into the wall
  const elbow = solid(new THREE.SphereGeometry(0.075, 18, 12), "clayDark", { metalness: 0.5, roughness: 0.4 });
  elbow.position.set(WX, 1.6, WZ); water.add(elbow);
  water.add(rod(0.14, 0.03, [WX, 1.6, WALL_Z + 0.065], "z", "clayLight"));                        // plate where it enters the wall
  water.add(rod(0.14, 0.03, [WX, FLOOR + 0.015, WZ], "y", "clayLight"));                          // plate where it leaves the floor
  [-0.3, 0.9].forEach((y) => water.add(plate(0.24, 0.05, 0.1, [WX, y, WZ - 0.04], "clayLight"))); // clips
  const SV_Y = -0.95;
  water.add(plate(0.2, 0.18, 0.18, [WX, SV_Y, WZ + 0.02], "clayMid", { metalness: 0.4 }));        // shut-off valve clamped on the pipe
  water.add(rod(0.02, 0.14, [WX, SV_Y, WZ + 0.18], "z", "graphite"));
  water.add(rod(0.02, 0.2, [WX, SV_Y, WZ + 0.25], "x", "graphite"));                              // its handle
  water.add(rod(0.04, 0.06, [WX - 0.13, SV_Y, WZ + 0.02], "x", "clayMid", { metalness: 0.5 }));   // outlet nut
  // the supply tube: out of the shut-off valve, forward along the outside of the return duct, up into the valve
  const SUPPLY = [[WX - 0.15, SV_Y, WZ + 0.02], [3.04, SV_Y - 0.02, WZ + 0.1], [3.02, SV_Y - 0.04, -0.9], [3.02, SV_Y - 0.04, 0.05], [2.97, -0.88, 0.38], [VX + 0.02, -0.72, VZ], [VX, VY - 0.2, VZ]];
  water.add(pipe({ points: SUPPLY, r: 0.026, tone: "clayLight", flanges: false, roughness: 0.4, tubularSegments: 80 }));
  stage.registerPart("water_line", water, { anchor: [WX + 0.06, SV_Y + 0.06, WZ + 0.12], accent: "cobalt" });

  /* ---------------------------------------------------------------- drain: pan, spout, hose and floor drain */
  const drain = new THREE.Group(); drain.name = "part_drain";
  drain.add(plate(1.39, 0.1, 0.34, [padX, PAD.y0 - 0.06, 0.31], "clayDark"));                     // pan under the pad
  drain.add(rod(0.06, 0.26, [padX, HB.y0 - 0.07, 0.31], "y", "clayDark"));                        // spout through the bottom of the box
  const DX = padX + 0.15, DZ = 1.0;
  const HOSE = [[padX, HB.y0 - 0.16, 0.31], [padX, -1.1, 0.34], [padX + 0.05, -1.45, 0.5], [padX + 0.11, -1.8, 0.78], [DX, FLOOR + 0.12, DZ - 0.05], [DX, FLOOR + 0.03, DZ]];
  drain.add(pipe({ points: HOSE, r: 0.045, tone: "clayLight", flanges: false, roughness: 0.4, tubularSegments: 64 }));
  drain.add(rod(0.2, 0.03, [DX, FLOOR + 0.015, DZ], "y", "clayDark"));                            // floor drain
  drain.add(rod(0.13, 0.034, [DX, FLOOR + 0.017, DZ], "y", "graphite"));
  stage.registerPart("drain", drain, { anchor: [padX + 0.06, -1.5, 0.55], accent: "cobalt" });

  /* ---------------------------------------------------------------- bypass duct (opened along the front) and its collars */
  const bypass = new THREE.Group(); bypass.name = "part_bypass";
  const dA = PL.x1 + 0.06, dB = HB.x0 - 0.06;                                                    // the duct ends, over the collar spigots
  const cutDuct = (rOuter, rInner, tone) => {
    const c = cutawayCylinder({ axis: "x", x0: dA, length: dB - dA, rOuter, rInner, openDeg: 120, startDeg: 128, tone, segments: 64 });
    c.position.set(0, BY.y, BY.z);
    return c;
  };
  bypass.add(cutDuct(BY.r, BY.r - 0.022, "clayLight"));
  bypass.add(keepTone(cutDuct(BY.r - 0.021, BY.r - 0.031, "graphite")));                          // dark lining, so the air shows
  bypass.add(collar(PL.x1, 1), collar(HB.x0, -1));                                                // seated in the plenum and in the humidifier
  stage.registerPart("bypass", bypass, { anchor: [0.36, BY.y - 0.14, BY.z + BY.r - 0.02], accent: "orange" });

  /* ---------------------------------------------------------------- bypass damper: blade, shaft and handle */
  const damper = new THREE.Group(); damper.name = "part_damper";
  const DMX = -0.08;
  const blade = solid(new THREE.CylinderGeometry(BY.r - 0.05, BY.r - 0.05, 0.02, 40), "clayLight", { metalness: 0.3 });
  blade.position.set(DMX, BY.y, BY.z);                                                            // open: flat in the airstream
  damper.add(blade);
  damper.add(rod(0.02, 0.9, [DMX, BY.y, BY.z + 0.1], "z", "graphite", { metalness: 0.5 }));       // shaft, out through the front of the duct
  damper.add(plate(0.34, 0.07, 0.03, [DMX, BY.y, BY.z + 0.56], "clayDark"));                      // handle, in line with the duct when open
  damper.add(rod(0.05, 0.05, [DMX, BY.y, BY.z + 0.52], "z", "clayDark"));
  stage.registerPart("damper", damper, { anchor: [DMX - 0.1, BY.y + 0.012, BY.z - 0.05], accent: "gold" });

  /* ---------------------------------------------------------------- humidistat and its low-voltage cables */
  const stat = new THREE.Group(); stat.name = "part_humidistat";
  const HSX = 1.1, HSY = 1.83;
  stat.add(plate(0.52, 0.48, 0.12, [HSX, HSY, 0.08], "clayLight"));
  stat.add(rod(0.15, 0.05, [HSX, HSY, 0.16], "z", "clayDark"));                                   // dial
  const pointer = new THREE.Group();
  pointer.add(plate(0.03, 0.13, 0.02, [0, 0.07, 0], "clayLight"));
  pointer.position.set(HSX, HSY, 0.195);
  stat.add(pointer);
  const statLamp = glow(new THREE.SphereGeometry(0.03, 12, 8), 0xb7e23a);
  statLamp.position.set(HSX + 0.2, HSY + 0.18, 0.145);
  stat.add(statLamp);
  // to the valve: along the duct, over the corner of the box and down its side to the coil
  const CABLE_A = [[HSX + 0.26, HSY, 0.05], [1.6, HSY, 0.03], [1.7, 1.62, 0.03], [1.9, 1.5, 0.06], [2.4, 1.47, 0.1], [HB.x1 + 0.03, 1.4, 0.2], [HB.x1 + 0.05, 0.7, 0.3], [VX - 0.02, 0.25, 0.42], [VX, VY + 0.4, VZ]];
  stat.add(pipe({ points: CABLE_A, r: 0.014, tone: "graphite", flanges: false, tubularSegments: 72, radialSegments: 8 }));
  // from the furnace: down the corner of the return duct, under the bypass duct, to the terminal box on the furnace
  const TBX = F.x1 + 0.07;                                                                        // outer face of the terminal box
  const CABLE_B = [[HSX - 0.26, HSY, 0.05], [0.62, HSY - 0.03, 0.03], [0.57, 1.5, 0.03], [0.55, 0.2, 0.03], [0.55, -0.35, 0.04], [0.35, -0.55, 0.12], [-0.3, -0.56, 0.4], [TBX + 0.12, -0.55, 0.45], [TBX + 0.02, -0.55, 0.45]];
  stat.add(pipe({ points: CABLE_B, r: 0.014, tone: "graphite", flanges: false, tubularSegments: 96, radialSegments: 8 }));
  stat.add(rod(0.035, 0.035, [TBX + 0.012, -0.55, 0.45], "x", "clayMid"));                       // cable connector on the terminal box
  [-1, 1].forEach((k) => stat.add(rod(0.03, 0.05, [HSX + k * 0.275, HSY, 0.05], "x", "clayDark")));  // cable entries on the humidistat
  stat.add(plate(0.1, 0.05, 0.1, [VX, VY + 0.42, VZ], "clayDark"));                               // terminals on top of the valve coil
  stage.registerPart("humidistat", stat, { anchor: [HSX - 0.1, HSY + 0.1, 0.15], accent: "orange" });

  /* ---------------------------------------------------------------- window: frame, two panes, and the water or frost on it */
  const win = new THREE.Group(); win.name = "part_window";
  const wW = WIN.x1 - WIN.x0, wH = WIN.y1 - WIN.y0, wX = (WIN.x0 + WIN.x1) / 2, wY = (WIN.y0 + WIN.y1) / 2;
  win.add(plate(wW, 0.09, 0.22, [wX, WIN.y1 - 0.045, WALL_Z]), plate(wW, 0.09, 0.22, [wX, WIN.y0 + 0.045, WALL_Z]));
  win.add(plate(0.09, wH, 0.22, [WIN.x0 + 0.045, wY, WALL_Z]), plate(0.09, wH, 0.22, [WIN.x1 - 0.045, wY, WALL_Z]));
  win.add(plate(0.06, wH - 0.18, 0.12, [wX, wY, WALL_Z]));                                        // centre bar
  win.add(plate(wW + 0.16, 0.05, 0.3, [wX, WIN.y0 - 0.025, WALL_Z + 0.06], "clayLight"));         // sill
  // the winter evening outside, seen through the glass: a dark backing behind the opening, so water and frost
  // on the glass read in both themes
  const outside = glow(new THREE.PlaneGeometry(wW + 0.12, wH + 0.12), 0x33465c);
  outside.position.set(wX, wY, WALL_Z - 0.07);
  win.add(outside);
  [-0.04, 0.04].forEach((dz) => {                                                                 // two panes of glass
    const pane = glow(new THREE.PlaneGeometry(wW - 0.18, wH - 0.18), 0x9fc6e6, 0.2);
    pane.position.set(wX, wY, WALL_Z + dz);
    win.add(pane);
  });
  // water or frost: grows up from the bottom edge, the coldest part of the glass
  const fogGeo = new THREE.PlaneGeometry(wW - 0.18, wH - 0.18);
  fogGeo.translate(0, (wH - 0.18) / 2, 0);
  const fog = glow(fogGeo, 0xcfe4f2, 0.0);
  fog.position.set(wX, WIN.y0 + 0.09, WALL_Z + 0.05);
  fog.visible = false;
  win.add(fog);
  // drops of water (long) and frost crystals (flat): spread over the glass with a two-number low-discrepancy
  // sequence, denser near the bottom edge
  const DROPS = 46;
  const dropMat = new THREE.MeshBasicMaterial({ color: 0xe9f5ff, transparent: true, opacity: 0.9, depthWrite: false });
  const drops = new THREE.InstancedMesh(new THREE.SphereGeometry(0.022, 8, 6), dropMat, DROPS);
  const flakes = new THREE.InstancedMesh(new THREE.CircleGeometry(0.03, 6), new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.95, depthWrite: false, side: THREE.DoubleSide }), DROPS);
  for (let i = 0; i < DROPS; i++) {
    const u = (0.5 + i * 0.7548776662) % 1, v = ((0.5 + i * 0.5698402910) % 1) ** 1.8;
    const x = WIN.x0 + 0.13 + u * (wW - 0.26), y = WIN.y0 + 0.12 + v * (wH - 0.36);
    if (Math.abs(x - wX) < 0.06) continue;                                                       // not on the centre bar
    dummy.position.set(x, y, WALL_Z + 0.06); dummy.rotation.set(0, 0, 0);
    dummy.scale.set(1, 1.6 + (i % 3) * 0.5, 0.5);
    dummy.updateMatrix(); drops.setMatrixAt(i, dummy.matrix);
    dummy.rotation.z = i * 0.7; dummy.scale.set(0.7 + (i % 4) * 0.25, 0.7 + (i % 4) * 0.25, 1);
    dummy.updateMatrix(); flakes.setMatrixAt(i, dummy.matrix);
  }
  drops.visible = false; flakes.visible = false;
  win.add(drops, flakes);
  stage.registerPart("window", win, { anchor: [wX + 0.3, wY - 0.05, WALL_Z + 0.05], accent: "cobalt" });

  /* ---------------------------------------------------------------- air: warm supply, the bypass shortcut, cool return */
  const ribbon = (curves, color, n, o = {}) => flowRibbon({ curves, color, radius: 0.036, speed: 0.6, particleCount: n, opacity: 0.6, ...o });
  const bIn = [BLOWER.x + 0.06, BLOWER.y, 0.35];                                                 // where the air disappears into the blower wheel

  // house air pushed up from the blower outlet, warmed between the heat exchanger sections, up the plenum and
  // off along the trunk toward the rooms
  const SUP = [
    { x: -2.12, z: 0.25, px: -2.25, pz: 0.5, ty: 1.55, tz: 0.35 },
    { x: -1.78, z: -0.25, px: -1.9, pz: -0.3, ty: 1.85, tz: -0.3 },
    { x: -1.42, z: 0.35, px: -1.55, pz: 0.75, ty: 1.7, tz: 0.1 },
    { x: -1.08, z: -0.1, px: -1.2, pz: 0.2, ty: 1.95, tz: 0.4 },
  ];
  const supplyAir = ribbon(SUP.map((l) => [[BLOWER.x + (l.x - BLOWER.x) * 0.3, DECK - 0.1, l.z], [l.x, DECK + 0.25, l.z], [l.x, -0.45, l.z], [l.x, F.top + 0.1, l.z],
    [l.px, 0.6, l.pz], [l.px + 0.05, l.ty - 0.4, l.pz * 0.6], [PL.x0 + 0.05, l.ty, l.tz], [PL.x0 - 0.35, l.ty, l.tz * 0.8]]), FLOW.supplyAir, 26,
    { colorStops: { start: RETURN_AIR, mid: FLOW.supplyAir, end: FLOW.supplyAir, midAt: 0.28 } });
  const supplyFlow = new THREE.Group(); supplyFlow.name = "part_supply_flow";
  supplyFlow.add(supplyAir.group);
  stage.registerPart("supply_flow", supplyFlow, { anchor: [-2.25, 0.9, 0.5], accent: "ember" });

  // the shortcut: out of the plenum, along the bypass duct (above and below the damper blade), across the front of the pad
  const LANES = [
    { sx: -1.42, sz: 0.55, dy: 0.15, dz: 0.08, tx: 1.38, ty: 0.68 },
    { sx: -1.08, sz: 0.3, dy: -0.15, dz: 0.04, tx: 1.78, ty: -0.12 },
    { sx: -1.25, sz: 0.85, dy: 0.13, dz: -0.12, tx: 2.1, ty: 0.42 },
  ];
  const bypassIn = ribbon(LANES.map((l) => {
    const y = BY.y + l.dy, z = BY.z + l.dz;
    return [[l.sx, -0.4, l.sz], [l.sx, F.top + 0.05, l.sz], [-1.2, y - 0.12, z], [PL.x1, y, z], [DMX, y, z], [HB.x0, y, z],
      [l.tx - 0.42, (y + l.ty) / 2, 0.9], [l.tx - 0.08, l.ty, 0.72], [l.tx, l.ty, PAD.z1 + 0.03]];
  }), FLOW.supplyAir, 24);
  // through the pad and into the return duct: now carrying water vapour, it joins the return air into the blower
  const bypassOut = ribbon(LANES.map((l, i) => {
    const z = -0.2 - 0.13 * i;
    return [[l.tx, l.ty, PAD.z0 - 0.02], [l.tx, l.ty - 0.08, -0.2], [l.tx, l.ty - 0.5, z - 0.1], [l.tx, -0.95, z], [l.tx - 0.2, -1.5 - 0.09 * i, z],
      [0.95, -1.75 - 0.1 * i, z], [0.0, -1.78 - 0.08 * i, z], [F.x1 + 0.05, -1.75, z * 0.6], [-1.15, -1.72, 0.45], [bIn[0] + 0.25, bIn[1] + 0.05 - 0.05 * i, 0.72], bIn];
  }), RETURN_AIR, 20, { opacity: 0.75, colorStops: { start: FLOW.supplyAir, mid: RETURN_AIR, end: RETURN_AIR, midAt: 0.2 } });
  const bypassFlow = new THREE.Group(); bypassFlow.name = "part_bypass_flow";
  bypassFlow.add(bypassIn.group, bypassOut.group);
  stage.registerPart("bypass_flow", bypassFlow, { anchor: [-0.45, BY.y + 0.15, BY.z + 0.08], accent: "orange" });

  // house air coming back down the return duct, along the short duct and into the blower
  const returnAir = ribbon([[0.85, -0.8], [1.3, -0.88], [2.1, -0.88], [2.55, -0.75], [2.62, -0.35]].map(([x, z], i) =>
    [[x, TOP - 0.12, z], [x, 0.9, z], [x, -0.9, z], [x - 0.2, -1.5, z], [0.7, -1.85 - 0.03 * i, z], [-0.2, -1.85 - 0.03 * i, z],
      [F.x1 + 0.05, -1.82, z * 0.6], [-1.15, -1.75 - 0.03 * i, 0.4], [bIn[0] + 0.28, bIn[1] - 0.06 + 0.03 * i, 0.74], bIn]), RETURN_AIR, 32);
  const returnFlow = new THREE.Group(); returnFlow.name = "part_return_flow";
  returnFlow.add(returnAir.group);
  stage.registerPart("return_flow", returnFlow, { anchor: [2.62, TOP - 0.15, -0.3], accent: "cobalt" });

  /* ---------------------------------------------------------------- water: in through the valve, down the pad, out the drain */
  const off = (pts, dx, dz) => pts.map(([x, y, z]) => [x + dx, y, z + dz]);
  const feedWater = flowRibbon({ curves: [off(SUPPLY, 0.03, 0.045), off(FEED, 0.03, 0.045)], radius: 0.016, color: FLOW.coldWater, speed: 0.55, particleCount: 16, opacity: 0.9 });
  const trickle = flowRibbon({
    curves: [0.14, 0.39, 0.64, 0.89, 1.11].map((dx, i) => [[PAD.x0 + dx, 0.98, PAD.z1 + 0.05], [PAD.x0 + dx + (i % 2 ? 0.03 : -0.03), 0.3, PAD.z1 + 0.05], [PAD.x0 + dx, PAD.y0 - 0.02, PAD.z1 + 0.05]]),
    radius: 0.015, color: FLOW.coldWater, speed: 0.4, particleCount: 25, opacity: 0.9,
  });
  const waterFlow = new THREE.Group(); waterFlow.name = "part_water_flow";
  waterFlow.add(feedWater.group, trickle.group);
  stage.registerPart("water_flow", waterFlow, { anchor: [PAD.x0 + 0.39, 0.4, PAD.z1 + 0.06], accent: "cobalt" });

  const drainWater = flowRibbon({ curves: [off(HOSE, 0.0, 0.065)], radius: 0.02, color: FLOW.drain, speed: 0.5, particleCount: 9, opacity: 0.9 });
  const drainFlow = new THREE.Group(); drainFlow.name = "part_drain_flow";
  drainFlow.add(drainWater.group);
  stage.registerPart("drain_flow", drainFlow, { anchor: [padX + 0.11, -1.8, 0.85], accent: "cobalt" });

  /* ---------------------------------------------------------------- animation, driven by the model */
  let wet = 1;      // 0 valve closed, 1 valve open (eased)
  let mist = 0;     // 0 clear glass, up to 1 heavy water or frost (eased)
  const WET_HEX = new THREE.Color(0xbcd6e8), FROST_HEX = new THREE.Color(0xf4f9ff);

  return sceneHandle(stage, (d, sim, t) => {
    const open = sim.valveNorm === undefined ? 1 : Number(sim.valveNorm);
    const fogTarget = Number(sim.fogNorm ?? 0);
    const frost = Boolean(sim.windowFrost);
    wet += (open - wet) * Math.min(1, d * 3);
    mist += (fogTarget - mist) * Math.min(1, d * 2.5);

    // the furnace is heating in this drawing, so the blower turns, the burners glow and the air always moves;
    // the water only runs while the valve is open
    wheel.rotation.z -= d * 6;
    sight.material.color.setHSL(0.075, 1, 0.58 + 0.05 * Math.sin(t * 9) * Math.sin(t * 3.7));
    supplyAir.update(d, { speedScale: 1 });
    returnAir.update(d, { speedScale: 1 });
    bypassIn.update(d, { speedScale: 1 });
    bypassOut.update(d, { speedScale: 1 });
    feedWater.update(d, { speedScale: 0.3 + 0.7 * wet, opacityScale: 0.04 + 0.96 * wet });
    trickle.update(d, { speedScale: 0.3 + 0.7 * wet, opacityScale: 0.03 + 0.97 * wet });
    drainWater.update(d, { speedScale: 0.3 + 0.7 * wet, opacityScale: 0.03 + 0.97 * wet });
    sheen.material.opacity = 0.2 * wet;
    sheen.visible = wet > 0.03;
    valveLamp.visible = open > 0.5;
    statLamp.visible = open > 0.5;

    // dial: 10 % at the lower left, 50 % at the lower right
    const set = Math.max(10, Math.min(50, Number(sim.setRhPct ?? 35)));
    pointer.rotation.z = THREE.MathUtils.degToRad(135 - ((set - 10) / 40) * 270);

    // window: water or frost climbing from the bottom edge of the glass
    fog.visible = mist > 0.02;
    fog.material.opacity = 0.78 * Math.min(1, mist * 1.6);
    fog.material.color.copy(frost ? FROST_HEX : WET_HEX);
    fog.scale.y = 0.3 + 0.7 * Math.min(1, mist);
    drops.visible = mist > 0.08 && !frost;
    flakes.visible = mist > 0.08 && frost;
  });
}

globalThis.STUDIO_SCENE = { mount };
