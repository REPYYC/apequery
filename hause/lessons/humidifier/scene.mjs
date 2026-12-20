import * as THREE from "three";
import { baseMount, createStudioStage, cutawayCylinder, flowRibbon, pipe, strutBatch } from "lesson-engine";
import { FLOW, glow, plate, rod, sceneHandle, solid } from "../_shared/scene-kit.mjs";

/**
 * Bypass flow-through humidifier on furnace ductwork, drawn from the front with its cover off.
 *
 * VERIFIED_ARCHITECTURE (one common layout; makers differ in detail, see the Evidence limits):
 *   - The furnace is only a plain box at the lower left, drawn cut short so the humidifier stays large.
 *     The supply plenum (warm air leaving the furnace) rises from its top. The return duct (house air coming
 *     back) drops beside it and joins the furnace near the floor.
 *   - The humidifier is a shallow box screwed to the front face of the return duct, over a rectangular hole
 *     cut in the duct. Inside it a water panel (an evaporator pad) stands upright, parallel to the duct face.
 *     With the cover on, the space in front of the pad is closed except for a round collar on the side.
 *   - A short round bypass duct joins that collar to the side of the supply plenum. The blower keeps the
 *     supply plenum above room pressure and the return duct below it, so warm air takes this shortcut:
 *     plenum -> bypass duct -> space in front of the pad -> through the pad -> into the return duct.
 *     It then goes back through the furnace with the rest of the return air and out to the rooms.
 *   - A damper blade in the bypass duct is turned by a handle. It is drawn open (flat in the airstream).
 *   - Water: a small tube leaves a shut-off valve on a cold water pipe, runs to an electric (solenoid) valve
 *     on the side of the humidifier, and a feed tube carries on over the top to a nozzle above the
 *     distribution tray. The tray spreads the water across the top of the pad and it trickles down.
 *   - What does not evaporate collects in a pan under the pad, leaves through a spout in the bottom of the
 *     box and runs down a hose to a floor drain.
 *   - The humidistat sits on the return duct above the humidifier, where it reads the air coming back from
 *     the rooms. A low-voltage cable from the furnace reaches it, and a second cable goes on to the valve,
 *     so the valve can only open while the furnace is heating and the humidistat is calling.
 *   - A piece of basement wall with a small double-pane window stands behind, for the window check.
 *   - Cutaway: the cover of the humidifier is off, the front of the supply plenum is removed, the front of the
 *     return duct is removed below the humidifier and at its upper right, and the bypass duct is opened along
 *     its front.
 *   - Colours follow the house model: supply air orange, return air violet-blue, water feed blue,
 *     drain water light blue.
 *
 * Coordinates: 1 unit is about 0.2 m. Y is up. X runs from the supply plenum (-X) to the window (+X).
 * The front faces +Z, where the camera sits. The floor is at Y -1.9 and the drawing stops at Y 2.2.
 */

const CAMERA_PRESETS = {
  hero: { position: [5.0, 3.3, 9.6], target: [1.0, -0.3, 0], zoom: 1.0 },
  dry: { position: [5.2, 3.0, 9.4], target: [1.3, -0.25, 0], zoom: 1.0 },
  water: { position: [6.6, 3.2, 8.4], target: [1.3, -0.3, 0], zoom: 1.06 },
  bypass: { position: [-2.6, 3.0, 9.8], target: [0.4, -0.3, 0], zoom: 1.0 },
  drain: { position: [4.6, 2.2, 9.8], target: [1.2, -0.45, 0], zoom: 1.06 },
  glass: { position: [4.2, 3.0, 9.2], target: [-0.15, -0.3, 0], zoom: 0.94 },
};

const FLOOR = -1.9, TOP = 2.2;
const PL = { x0: -2.7, x1: -0.8, z0: -1.0, z1: 1.3 };            // supply plenum
const RD = { x0: 0.5, x1: 2.9, z0: -1.2, z1: 0 };                // return duct
const HB = { x0: 0.75, x1: 2.65, y0: -0.7, y1: 1.42, z1: 1.2 };   // humidifier box, on the return duct's front face
const PAD = { x0: 1.075, x1: 2.325, y0: -0.45, y1: 0.95, z0: 0.2, z1: 0.42 };
const BY = { y: 0.35, z: 0.79, r: 0.34 };                        // bypass duct axis and radius
const BOOT_TOP = -1.3;                                           // top of the furnace box and of the duct joining it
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
function sheetX(z0, z1, y0, y1, x, t, holes, tone) {
  const s = new THREE.Shape();
  s.moveTo(-z1, y0); s.lineTo(-z0, y0); s.lineTo(-z0, y1); s.lineTo(-z1, y1); s.closePath();
  holes.forEach(([z, y, r]) => s.holes.push(roundHole(-z, y, r)));
  const geo = new THREE.ExtrudeGeometry(s, { depth: t, bevelEnabled: false, curveSegments: 36 });
  geo.rotateY(Math.PI / 2);
  const m = solid(geo, tone);
  m.position.x = x - t / 2;
  return m;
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

export function mount(canvas, ctx = {}) {
  const stage = createStudioStage(canvas, {
    theme: ctx.theme === "dark" ? "dark" : "light",
    frustumSize: 8.6,
    cameraPresets: CAMERA_PRESETS,
    initialCamera: "hero",
    pixelRatioCap: 2,
  });
  stage.root.add(baseMount({ y: FLOOR, radius: 4.6 }));

  /* ---------------------------------------------------------------- basement wall, with the window opening */
  const wall = new THREE.Group(); wall.name = "part_wall";
  wall.add(sheetZ([[2.6, FLOOR], [5.0, FLOOR], [5.0, TOP + 0.15], [2.6, TOP + 0.15]], WALL_Z, 0.1, [rectHole(WIN.x0, WIN.y0, WIN.x1, WIN.y1)], "clayMid"));
  stage.registerPart("wall", wall, { anchor: [4.6, -0.5, WALL_Z + 0.06], accent: "cobalt" });

  /* ---------------------------------------------------------------- furnace: a plain box, cut short */
  const furnace = new THREE.Group(); furnace.name = "part_furnace";
  furnace.add(plate(2.2, 0.6, 2.6, [-1.75, -1.6, 0.15], "clayMid"));
  furnace.add(keepTone(plate(1.8, 0.02, 2.2, [-1.75, BOOT_TOP + 0.005, 0.15], "graphite")));   // opening under the plenum
  furnace.add(keepTone(plate(0.02, 0.5, 1.1, [-0.645, -1.6, -0.6], "graphite")));             // opening where the return duct joins
  stage.registerPart("furnace", furnace, { anchor: [-1.2, -1.45, 1.46], accent: "gold" });

  /* ---------------------------------------------------------------- supply plenum (front removed) */
  const supply = new THREE.Group(); supply.name = "part_supply_duct";
  const plH = TOP - BOOT_TOP, plY = (TOP + BOOT_TOP) / 2;
  supply.add(keepTone(plate(PL.x1 - PL.x0, plH, 0.04, [(PL.x0 + PL.x1) / 2, plY, PL.z0], "clayDark")));   // back, darker so the air shows
  supply.add(plate(0.04, plH, PL.z1 - PL.z0, [PL.x0, plY, (PL.z0 + PL.z1) / 2]));                          // left side
  supply.add(sheetX(PL.z0, PL.z1, BOOT_TOP, TOP, PL.x1, 0.04, [[BY.z, BY.y, BY.r - 0.025]], "clayLight")); // right side, with the bypass take-off
  stage.registerPart("supply_duct", supply, { anchor: [PL.x1 + 0.03, 1.55, 0.3], accent: "ember" });

  /* ---------------------------------------------------------------- return duct and the short duct into the furnace */
  const ret = new THREE.Group(); ret.name = "part_return_duct";
  const rdH = TOP - FLOOR, rdY = (TOP + FLOOR) / 2, rdZ = (RD.z0 + RD.z1) / 2;
  ret.add(keepTone(plate(RD.x1 - RD.x0, rdH, 0.04, [(RD.x0 + RD.x1) / 2, rdY, RD.z0], "clayDark")));       // back
  ret.add(plate(0.04, rdH, RD.z1 - RD.z0, [RD.x1, rdY, rdZ]));                                             // right side
  ret.add(plate(0.04, TOP - BOOT_TOP, RD.z1 - RD.z0, [RD.x0, plY, rdZ]));                                  // left side, above the opening to the furnace
  // front: kept behind the humidifier and the humidistat, removed below and at the upper right
  ret.add(sheetZ([[RD.x0, -0.86], [RD.x1, -0.86], [RD.x1, 1.52], [1.75, 1.52], [1.75, TOP], [RD.x0, TOP]], RD.z1, 0.04,
    [rectHole(PAD.x0 + 0.03, PAD.y0, PAD.x1 - 0.03, PAD.y1)], "clayLight"));
  ret.add(plate(RD.x1 - (-0.65), 0.03, RD.z1 - RD.z0, [(RD.x1 - 0.65) / 2, FLOOR + 0.015, rdZ], "clayMid")); // floor of the duct
  ret.add(plate(RD.x0 + 0.65, 0.04, RD.z1 - RD.z0, [(RD.x0 - 0.65) / 2, BOOT_TOP, rdZ]));                  // top of the short duct into the furnace
  ret.add(keepTone(plate(RD.x0 + 0.65, BOOT_TOP - FLOOR, 0.04, [(RD.x0 - 0.65) / 2, (BOOT_TOP + FLOOR) / 2, RD.z0], "clayDark")));
  stage.registerPart("return_duct", ret, { anchor: [RD.x1 + 0.03, 0.95, -0.55], accent: "cobalt" });

  /* ---------------------------------------------------------------- humidifier box (cover off) */
  const body = new THREE.Group(); body.name = "part_body";
  const hbY = (HB.y0 + HB.y1) / 2, hbH = HB.y1 - HB.y0, hbX = (HB.x0 + HB.x1) / 2;
  body.add(sheetX(0.02, HB.z1, HB.y0, HB.y1, HB.x0, 0.04, [[BY.z, BY.y, BY.r - 0.025]], "clayLight"));     // left side, with the collar hole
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
  const SUPPLY = [[WX - 0.15, SV_Y, WZ + 0.02], [WX - 0.32, SV_Y - 0.03, WZ + 0.12], [WX - 0.36, SV_Y - 0.12, -0.6], [WX - 0.34, SV_Y - 0.08, 0.05], [VX + 0.03, -0.85, 0.4], [VX, -0.62, VZ], [VX, VY - 0.2, VZ]];
  water.add(pipe({ points: SUPPLY, r: 0.026, tone: "clayLight", flanges: false, roughness: 0.4, tubularSegments: 80 }));
  stage.registerPart("water_line", water, { anchor: [WX + 0.06, SV_Y + 0.06, WZ + 0.12], accent: "cobalt" });

  /* ---------------------------------------------------------------- drain: pan, spout, hose and floor drain */
  const drain = new THREE.Group(); drain.name = "part_drain";
  drain.add(plate(1.39, 0.1, 0.34, [padX, PAD.y0 - 0.06, 0.31], "clayDark"));                     // pan under the pad
  drain.add(rod(0.06, 0.26, [padX, HB.y0 - 0.07, 0.31], "y", "clayDark"));                        // spout through the bottom of the box
  const DX = padX + 0.15, DZ = 1.0;
  const HOSE = [[padX, HB.y0 - 0.16, 0.31], [padX, -1.1, 0.34], [padX + 0.05, -1.4, 0.5], [padX + 0.11, -1.66, 0.78], [DX, FLOOR + 0.1, DZ - 0.05], [DX, FLOOR + 0.03, DZ]];
  drain.add(pipe({ points: HOSE, r: 0.045, tone: "clayLight", flanges: false, roughness: 0.4, tubularSegments: 64 }));
  drain.add(rod(0.2, 0.03, [DX, FLOOR + 0.015, DZ], "y", "clayDark"));                            // floor drain
  drain.add(rod(0.13, 0.034, [DX, FLOOR + 0.017, DZ], "y", "graphite"));
  stage.registerPart("drain", drain, { anchor: [padX + 0.05, -1.4, 0.55], accent: "cobalt" });

  /* ---------------------------------------------------------------- bypass duct (opened along the front) and its collars */
  const bypass = new THREE.Group(); bypass.name = "part_bypass";
  const cutDuct = (rOuter, rInner, tone) => {
    const c = cutawayCylinder({ axis: "x", x0: PL.x1, length: HB.x0 - PL.x1, rOuter, rInner, openDeg: 120, startDeg: 128, tone, segments: 64 });
    c.position.set(0, BY.y, BY.z);
    return c;
  };
  bypass.add(cutDuct(BY.r, BY.r - 0.022, "clayLight"));
  bypass.add(keepTone(cutDuct(BY.r - 0.021, BY.r - 0.031, "graphite")));                          // dark lining, so the air shows
  [[PL.x1 + 0.02, 0.2], [HB.x0 - 0.22, 0.2]].forEach(([x0, length]) => {
    const collar = cutawayCylinder({ axis: "x", x0, length, rOuter: BY.r + 0.05, rInner: BY.r - 0.022, openDeg: 0, tone: "clayDark", segments: 64 });
    collar.position.set(0, BY.y, BY.z);
    bypass.add(collar);
  });
  stage.registerPart("bypass", bypass, { anchor: [0.36, BY.y - 0.14, BY.z + BY.r - 0.02], accent: "orange" });

  /* ---------------------------------------------------------------- bypass damper: blade, shaft and handle */
  const damper = new THREE.Group(); damper.name = "part_damper";
  const DMX = -0.05;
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
  // from the furnace: down the corner of the return duct and along the short duct to a grommet in the furnace
  const CABLE_B = [[HSX - 0.26, HSY, 0.05], [0.62, HSY - 0.03, 0.03], [0.57, 1.5, 0.03], [0.55, -0.7, 0.03], [0.52, -0.9, 0.03], [0.5, -1.22, 0.03], [0.4, BOOT_TOP + 0.035, 0.02], [-0.45, BOOT_TOP + 0.035, 0.02], [-0.6, -1.36, 0.12], [-0.64, -1.45, 0.3]];
  stat.add(pipe({ points: CABLE_B, r: 0.014, tone: "graphite", flanges: false, tubularSegments: 96, radialSegments: 8 }));
  stat.add(rod(0.045, 0.03, [-0.635, -1.45, 0.3], "x", "clayDark"));                              // grommet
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
  const DROPS = 46, dummy = new THREE.Object3D();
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
  stage.registerPart("window", win, { anchor: [wX + 0.3, wY + 0.1, WALL_Z + 0.05], accent: "cobalt" });

  /* ---------------------------------------------------------------- air: warm supply, the bypass shortcut, cool return */
  const ribbon = (curves, color, n, o = {}) => flowRibbon({ curves, color, radius: 0.036, speed: 0.6, particleCount: n, opacity: 0.6, ...o });

  // warm air rising in the supply plenum, on its way to the rooms
  const supplyAir = ribbon([[-2.35, 1.0], [-2.25, -0.45], [-1.5, -0.6], [-1.9, 0.2]].map(([x, z], i) =>
    [[x, BOOT_TOP + 0.05, z], [x + 0.04 * (i % 2 ? 1 : -1), 0.3, z], [x, 1.4, z], [x, TOP + 0.3, z]]), FLOW.supplyAir, 22);
  const supplyFlow = new THREE.Group(); supplyFlow.name = "part_supply_flow";
  supplyFlow.add(supplyAir.group);
  stage.registerPart("supply_flow", supplyFlow, { anchor: [-2.35, TOP + 0.25, 1.0], accent: "ember" });

  // the shortcut: out of the plenum, along the bypass duct (above and below the damper blade), across the front of the pad
  const LANES = [
    { sx: -1.45, sz: 0.95, dy: 0.17, dz: 0.08, tx: 1.38, ty: 0.68 },
    { sx: -1.15, sz: 0.6, dy: -0.17, dz: 0.04, tx: 1.78, ty: -0.12 },
    { sx: -1.3, sz: 1.2, dy: 0.15, dz: -0.14, tx: 2.1, ty: 0.42 },
  ];
  const bypassIn = ribbon(LANES.map((l) => {
    const y = BY.y + l.dy, z = BY.z + l.dz;
    return [[l.sx, BOOT_TOP + 0.05, l.sz], [l.sx, -0.5, l.sz], [-1.15, y - 0.18, z], [PL.x1, y, z], [DMX, y, z], [HB.x0, y, z],
      [l.tx - 0.42, (y + l.ty) / 2, 0.9], [l.tx - 0.08, l.ty, 0.72], [l.tx, l.ty, PAD.z1 + 0.03]];
  }), FLOW.supplyAir, 24);
  // through the pad and into the return duct: now carrying water vapour, it joins the return air
  const bypassOut = ribbon(LANES.map((l, i) => {
    const z = -0.22 - 0.13 * i;
    return [[l.tx, l.ty, PAD.z0 - 0.02], [l.tx, l.ty - 0.08, -0.2], [l.tx, l.ty - 0.5, z - 0.12], [l.tx, -0.95, z], [l.tx - 0.2, -1.3 - 0.09 * i, z],
      [0.95, -1.5 - 0.1 * i, z], [0.0, -1.5 - 0.1 * i, z], [-0.6, -1.52 - 0.08 * i, z]];
  }), FLOW.returnAir, 18, { opacity: 0.75, colorStops: { start: FLOW.supplyAir, mid: FLOW.supplyAir, end: FLOW.returnAir, midAt: 0.5 } });
  const bypassFlow = new THREE.Group(); bypassFlow.name = "part_bypass_flow";
  bypassFlow.add(bypassIn.group, bypassOut.group);
  stage.registerPart("bypass_flow", bypassFlow, { anchor: [-0.45, BY.y + 0.17, BY.z + 0.08], accent: "orange" });

  // house air coming back down the return duct and into the furnace
  const returnAir = ribbon([[0.85, -0.9], [1.3, -1.02], [2.1, -1.02], [2.55, -0.85], [2.62, -0.35]].map(([x, z], i) =>
    [[x, TOP + 0.3, z], [x, 0.9, z], [x, -0.9, z], [x - 0.2, -1.4, z], [0.7, -1.62 - 0.03 * i, z], [-0.2, -1.62 - 0.03 * i, z], [-0.6, -1.62, z]]), FLOW.returnAir, 30);
  const returnFlow = new THREE.Group(); returnFlow.name = "part_return_flow";
  returnFlow.add(returnAir.group);
  stage.registerPart("return_flow", returnFlow, { anchor: [2.62, TOP + 0.25, -0.3], accent: "cobalt" });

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
  stage.registerPart("drain_flow", drainFlow, { anchor: [padX + 0.11, -1.66, 0.85], accent: "cobalt" });

  /* ---------------------------------------------------------------- animation, driven by the model */
  let wet = 1;      // 0 valve closed, 1 valve open (eased)
  let mist = 0;     // 0 clear glass, up to 1 heavy water or frost (eased)
  const WET_HEX = new THREE.Color(0xbcd6e8), FROST_HEX = new THREE.Color(0xf4f9ff);

  return sceneHandle(stage, (d, sim) => {
    const open = sim.valveNorm === undefined ? 1 : Number(sim.valveNorm);
    const fogTarget = Number(sim.fogNorm ?? 0);
    const frost = Boolean(sim.windowFrost);
    wet += (open - wet) * Math.min(1, d * 3);
    mist += (fogTarget - mist) * Math.min(1, d * 2.5);

    // the furnace is heating in this drawing, so the air always moves; the water only runs while the valve is open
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
