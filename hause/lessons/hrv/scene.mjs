import * as THREE from "three";
import { baseMount, createStudioStage, cutawayCylinder, finArray, flowRibbon, pipe } from "lesson-engine";
import { FLOW, clay, glow, plate, rod, sceneHandle, solid } from "../_shared/scene-kit.mjs";

/**
 * Heat recovery ventilator (HRV), wall mounted, drawn from the front with the front cover removed.
 *
 * VERIFIED_ARCHITECTURE (one common layout with four collars on top; makers differ in detail, see the Evidence limits):
 *   - The core is a square stack of thin plates standing on one corner, so it looks like a diamond from the front.
 *     The plates are stacked front to back. The gaps between them alternate: in one gap the air runs from the
 *     upper-left face to the lower-right face, in the next gap it runs from the upper-right face to the lower-left face.
 *     The two streams cross at right angles, each in its own gaps. Heat passes through the plates.
 *   - The diamond divides the cabinet into four chambers. The left side is the cold side (both ducts to outdoors),
 *     the right side is the warm side (both ducts to the house).
 *       upper left : outdoor air arrives (collar 2), passes the fresh air filter, enters the core
 *       lower right: the same air leaves the core warmed, the supply fan pushes it up the right riser (collar 4)
 *       upper right: stale house air arrives (collar 3), passes the stale air filter, enters the core
 *       lower left : the same air leaves the core cooled, the exhaust fan pushes it up the left riser (collar 1)
 *   - Collars, left to right: 1 stale air to outdoors, 2 fresh air from outdoors, 3 stale air from the house,
 *     4 fresh air to the house. The two outdoor ducts are insulated.
 *   - Each fan sits after the core on its own stream and pulls air through it. Outside defrost both fans move the same flow.
 *     A fan is a blower wheel in a scroll housing. Air enters the wheel at the front and leaves through an outlet
 *     throat on the outer side, which carries it up through the floor of the riser to the collar above.
 *   - Each filter sits ahead of the core on its own stream, so the fresh air filter is on the outdoor side.
 *   - Water that condenses out of the stale air runs off the lower-left face into a pan, then through a spout
 *     in the cabinet floor and a tube with a trap loop to a floor drain.
 *   - The defrost damper sits inside the cabinet at the outdoor air port: a short round sleeve hangs from the top
 *     panel under collar 2, above the fresh air filter, and a round blade turns inside it. Its shaft runs back
 *     through the side of the sleeve to a small motor fixed to the back panel. Open, the blade stands on edge to
 *     the air, with its flat face toward the viewer at an angle, and the air passes on both sides of it.
 *     It closes part of the time in deep cold.
 *   - The front layer of the core is drawn opened, and cut back over the lower-left half, so the next layer shows.
 *   - Colours: each stream keeps one colour family so it can be followed through the core. The fresh air is mint
 *     where it comes in from outdoors and turns yellow-green as the core warms it (it stays mint on a hot day,
 *     when the core cools it). The stale air is tan where it comes from the house and fades to violet-grey as the
 *     core cools it on its way outdoors (it stays tan on a hot day, when the core warms it). Drain water is blue.
 *
 * Coordinates: 1 unit is about 0.22 m. Y is up. X runs from the cold side (-X) to the warm side (+X).
 * The open front faces +Z, where the camera sits. The cabinet runs X -1.8..1.8, Y -0.95..0.95, Z -0.6..0.6.
 * The floor is at Y -1.6. Core-local axes are turned 45 degrees: local +x points down and to the right
 * (the way the fresh air crosses), local -y points down and to the left (the way the stale air crosses).
 */

const CAMERA_PRESETS = {
  hero: { position: [1.9, 2.3, 9.6], target: [0, 0.0, 0], zoom: 1.0 },
  stale: { position: [2.6, 2.0, 9.4], target: [0, 0.05, 0], zoom: 1.0 },
  fresh: { position: [-2.4, 2.0, 9.4], target: [0, 0.05, 0], zoom: 1.0 },
  core: { position: [0.8, 1.5, 9.8], target: [0, -0.05, 0.2], zoom: 1.1 },
  drain: { position: [-2.4, 0.9, 9.5], target: [-0.3, -0.2, 0], zoom: 1.1 },
  defrost: { position: [-1.2, 1.9, 9.6], target: [0, 0.05, 0], zoom: 1.0 },
};

const D = 0.9;               // half diagonal of the core
const H = D / Math.SQRT2;    // half side of the core
const ZA = 0.45, ZB = 0.35;  // mid depth of the front layer (fresh air) and the layer behind it (stale air)
const COLLAR_X = { exhaust: -1.52, outdoor: -0.7, stale: 0.7, supply: 1.52 };
const TOP = 0.95, FLOOR = -1.6;
const FAN_X = 1.36, FAN_Y = -0.5, FAN_R = 0.29;  // fan centres (mirrored left and right) and scroll radius

// core-local (lx, ly) to world (x, y)
const c2w = (lx, ly, z) => [(lx + ly) / Math.SQRT2, (-lx + ly) / Math.SQRT2, z];

// keep a part's own tone when its group is tinted or dimmed (used for the dark surfaces the air is drawn against)
function keepTone(obj) {
  obj.traverse((c) => { if (c.isMesh) c.userData.lockColor = true; });
  return obj;
}

// a flat panel in the XZ plane with round holes, w (X) by d (Z), t thick, its underside at y
function holedPanel(w, d, t, y, holes, tone) {
  const s = new THREE.Shape();
  s.moveTo(-w / 2, -d / 2); s.lineTo(w / 2, -d / 2); s.lineTo(w / 2, d / 2); s.lineTo(-w / 2, d / 2); s.closePath();
  holes.forEach(([hx, hz, r]) => { const h = new THREE.Path(); h.absarc(hx, -hz, r, 0, Math.PI * 2, true); s.holes.push(h); });
  const geo = new THREE.ExtrudeGeometry(s, { depth: t, bevelEnabled: false, curveSegments: 28 });
  geo.rotateX(-Math.PI / 2);
  const m = solid(geo, tone);
  m.position.y = y;
  return m;
}

// a centrifugal fan: scroll housing, wheel, motor, a foot down to the cabinet floor, and an outlet throat that
// leaves the scroll on the outer side and rises to the riser floor at y = 0. k is +1 for the fan on the warm
// side and -1 for its mirror image on the cold side. The front of the housing and of the throat is cut away.
function makeFan(k) {
  const g = new THREE.Group();
  const cx = k * FAN_X, cy = FAN_Y, Z0 = -0.3, DEPTH = 0.5, WALL = 0.022;
  // scroll wall: a band round the wheel, left open over the quarter where the throat leaves it
  const a0 = k > 0 ? Math.PI * 0.47 : Math.PI, a1 = k > 0 ? Math.PI * 2 : Math.PI * 2.53;
  const band = new THREE.Shape();
  band.absarc(0, 0, FAN_R, a0, a1, false);
  band.absarc(0, 0, FAN_R - WALL, a1, a0, true);
  band.closePath();
  const scroll = solid(new THREE.ExtrudeGeometry(band, { depth: DEPTH, bevelEnabled: false, curveSegments: 48 }), "clayMid");
  scroll.position.set(cx, cy, Z0);
  g.add(scroll);
  g.add(rod(FAN_R, 0.02, [cx, cy, Z0], "z", "clayMid"));                                  // back plate of the housing
  const xo = cx + k * (FAN_R - WALL / 2), xi = cx + k * 0.027;                            // outer and inner walls of the throat
  g.add(plate(WALL, 0.02 - cy, DEPTH, [xo, (cy + 0.02) / 2, Z0 + DEPTH / 2], "clayMid"));
  g.add(plate(WALL, 0.03 - cy - FAN_R, DEPTH, [xi, (cy + FAN_R - 0.01 + 0.02) / 2, Z0 + DEPTH / 2], "clayMid"));
  g.add(plate(Math.abs(xo - xi), 0.02 - cy, 0.02, [(xo + xi) / 2, (cy + 0.02) / 2, Z0 - 0.012], "clayMid")); // back of the throat
  g.add(plate(0.34, 0.15, 0.4, [cx, cy - FAN_R - 0.075, -0.05], "clayDark"));             // foot
  const wheel = new THREE.Group();
  const N = 30, blades = new THREE.InstancedMesh(new THREE.BoxGeometry(0.07, 0.008, 0.4), clay("clayLight", { roughness: 0.6, metalness: 0.2 }), N);
  const dummy = new THREE.Object3D();
  for (let i = 0; i < N; i++) {
    const a = (i / N) * Math.PI * 2;
    dummy.position.set(Math.cos(a) * 0.2, Math.sin(a) * 0.2, 0);
    dummy.rotation.set(0, 0, a - k * 0.55);
    dummy.updateMatrix(); blades.setMatrixAt(i, dummy.matrix);
  }
  blades.castShadow = true; wheel.add(blades);
  [-0.2, 0.2].forEach((z) => { const ring = solid(new THREE.TorusGeometry(0.215, 0.016, 8, 48), "graphite", {}, 40); ring.position.z = z; wheel.add(ring); });
  wheel.add(solid(new THREE.CylinderGeometry(0.21, 0.21, 0.015, 40).rotateX(Math.PI / 2), "clayDark"));
  wheel.position.set(cx, cy, -0.05);
  g.add(wheel);
  g.add(rod(0.085, 0.3, [cx, cy, -0.05], "z", "graphite", { roughness: 0.5, metalness: 0.3 })); // motor in the hub
  return { group: g, wheel, throatX: (xo + xi) / 2 };
}

// a pleated panel filter lying flat against one upper face of the core and covering it; built in core-local axes
function makeFilter(along, centre, length) {
  const g = new THREE.Group();
  const isY = along === "y";
  const pleats = finArray({ count: Math.round(length / 0.05), spacing: 0.05, w: isY ? 0.06 : 0.014, h: isY ? 0.014 : 0.06, d: 0.96, axis: along, tone: "clayLight" });
  pleats.position.set(centre[0], centre[1], -0.01);
  g.add(pleats);
  // the sheet of filter material the pleats are folded from, so nothing behind the pad shows between them
  g.add(plate(isY ? 0.03 : length, isY ? length : 0.03, 0.96, [centre[0], centre[1], -0.01], "clayLight"));
  const end = (k) => plate(isY ? 0.08 : 0.03, isY ? 0.03 : 0.08, 1.0, [centre[0] + (isY ? 0 : k * length / 2), centre[1] + (isY ? k * length / 2 : 0), -0.01], "clayDark");
  g.add(end(-1), end(1));
  // frame rail at the back; the front rail is left off so the pleats show
  g.add(plate(isY ? 0.08 : length, isY ? length : 0.08, 0.03, [centre[0], centre[1], -0.5], "clayDark"));
  g.rotation.z = -Math.PI / 4;
  return g;
}

// a short length of round duct with the front cut away, plus the collar it clamps to
function makeDuct(x, insulated) {
  const g = new THREE.Group();
  const open = 124, start = 60 + open / 2 - 8; // opening centred a little to the right of straight ahead
  const duct = cutawayCylinder({ axis: "y", x0: TOP + 0.02, length: 1.0, rOuter: 0.25, rInner: 0.228, openDeg: open, startDeg: start, tone: "clayLight", segments: 56 });
  duct.position.set(x, 0, 0);
  g.add(duct);
  // dark liner, so the air shows against the inside of the duct
  const liner = cutawayCylinder({ axis: "y", x0: TOP + 0.02, length: 0.995, rOuter: 0.229, rInner: 0.219, openDeg: open, startDeg: start, tone: "graphite", segments: 56 });
  liner.position.set(x, 0, 0);
  g.add(keepTone(liner));
  const collar = cutawayCylinder({ axis: "y", x0: TOP + 0.02, length: 0.12, rOuter: 0.275, rInner: 0.228, openDeg: 0, tone: "clayDark", segments: 56 });
  collar.position.set(x, 0, 0);
  g.add(collar);
  if (insulated) {
    const wrap = cutawayCylinder({ axis: "y", x0: TOP + 0.2, length: 0.76, rOuter: 0.33, rInner: 0.252, openDeg: open, startDeg: start, tone: "clayMid", segments: 56 });
    wrap.position.set(x, 0, 0);
    g.add(wrap);
  }
  return g;
}

export function mount(canvas, ctx = {}) {
  const stage = createStudioStage(canvas, {
    theme: ctx.theme === "dark" ? "dark" : "light",
    frustumSize: 6.6,
    cameraPresets: CAMERA_PRESETS,
    initialCamera: "hero",
    pixelRatioCap: 2,
  });
  stage.root.add(baseMount({ y: FLOOR, radius: 3.4 }));

  /* ---------------------------------------------------------------- cabinet, inner walls and the wall it hangs on */
  const cabinet = new THREE.Group(); cabinet.name = "part_cabinet";
  cabinet.add(keepTone(plate(3.64, 1.94, 0.04, [0, 0, -0.62], "clayDark")));             // back panel, drawn darker so the air shows against it
  cabinet.add(plate(0.04, 1.94, 1.24, [-1.8, 0, 0]));                          // cold-side wall
  cabinet.add(plate(0.04, 1.94, 1.24, [1.8, 0, 0]));                           // warm-side wall
  cabinet.add(holedPanel(3.64, 1.24, 0.04, 0.93, Object.values(COLLAR_X).map((x) => [x, 0, 0.228]), "clayLight"));  // top, one hole per collar
  cabinet.add(holedPanel(3.64, 1.24, 0.04, -0.97, [[-0.5, 0.3, 0.04]], "clayLight"));                                // floor, with the drain hole
  [-1, 1].forEach((k) => {
    cabinet.add(plate(0.03, 0.94, 1.2, [k * 1.25, 0.47, 0], "clayMid"));       // riser wall: keeps the fan outlet apart from the upper chamber
    // shelf from the core's side corner to the cabinet wall. It is the floor of the upper chamber and of the
    // riser, with a rectangular hole where the fan's outlet throat comes up through it.
    const xi = FAN_X + 0.016, xo = FAN_X + FAN_R;
    cabinet.add(plate(xi - 0.9, 0.03, 1.2, [k * (0.9 + xi) / 2, 0, 0], "clayMid"));
    cabinet.add(plate(1.78 - xi, 0.03, 0.4, [k * (xi + 1.78) / 2, 0, 0.4], "clayMid"));
    cabinet.add(plate(1.78 - xi, 0.03, 0.29, [k * (xi + 1.78) / 2, 0, -0.455], "clayMid"));
    cabinet.add(plate(1.78 - xo, 0.03, 0.51, [k * (xo + 1.78) / 2, 0, -0.055], "clayMid"));
    cabinet.add(plate(0.08, 0.06, 1.0, [0, k * 0.915, -0.05], "clayDark"));    // seals at the core's top and bottom corners
    // a wall bracket under each end of the cabinet: an arm under the floor, an upright fixed to the wall with two
    // bolts, and a diagonal brace between them, so the cabinet's weight goes into the wall
    cabinet.add(plate(0.07, 0.07, 1.16, [k * 1.3, -1.005, -0.1], "clayDark"));
    cabinet.add(plate(0.09, 0.5, 0.05, [k * 1.3, -1.25, -0.655], "clayDark"));
    const brace = plate(0.06, 0.06, 0.84, [k * 1.3, -1.245, -0.265], "clayDark"); // from the foot of the upright up to the arm
    brace.rotation.x = -Math.atan2(0.41, 0.73);
    cabinet.add(brace);
    [-1.12, -1.42].forEach((by) => cabinet.add(rod(0.022, 0.03, [k * 1.3, by, -0.62], "z", "clayMid")));
  });
  cabinet.add(plate(3.3, 0.14, 0.04, [0, 0.6, -0.66], "clayDark"));            // hanging rail
  cabinet.add(plate(4.4, 3.0, 0.08, [0, FLOOR + 1.5, -0.72], "clayMid"));      // a piece of the mechanical room wall
  stage.registerPart("cabinet", cabinet, { anchor: [1.8, -0.75, 0.6], accent: "cobalt" });

  /* ---------------------------------------------------------------- heat exchange core */
  const core = new THREE.Group(); core.name = "part_core";
  const stack = new THREE.Group(); stack.rotation.z = -Math.PI / 4; core.add(stack);
  // the stack behind the two opened layers: plates with gaps that are open on alternating pairs of faces
  for (let k = 0; k < 8; k++) {
    const z0 = -0.5 + k * 0.1, freshLayer = k % 2 === 1; // the layer just behind the opened pair carries fresh air
    stack.add(plate(2 * H, 2 * H, 0.014, [0, 0, z0], "clayLight"));
    const gap = plate(freshLayer ? 2 * H - 0.07 : 2 * H - 0.03, freshLayer ? 2 * H - 0.03 : 2 * H - 0.07, 0.086, [0, 0, z0 + 0.05], "graphite");
    stack.add(gap);
    [-1, 1].forEach((s) => stack.add(freshLayer
      ? plate(2 * H, 0.02, 0.086, [0, s * (H - 0.01), z0 + 0.05], "clayLight")    // closed edges of a fresh air gap
      : plate(0.02, 2 * H, 0.086, [s * (H - 0.01), 0, z0 + 0.05], "clayLight"))); // closed edges of a stale air gap
  }
  const front = new THREE.Group(); // the two opened layers keep their own tones so the air shows against them
  // second layer from the front (stale air): floor plate, ribs running along local y, closed on the two side edges
  front.add(plate(2 * H, 2 * H, 0.014, [0, 0, 0.3], "graphite"));
  const ribsB = finArray({ count: 15, spacing: (2 * H - 0.06) / 14, w: 0.012, h: 2 * H, d: 0.086, axis: "x", tone: "clayLight" });
  ribsB.position.set(0, 0, ZB);
  front.add(ribsB);
  [-1, 1].forEach((s) => front.add(plate(0.02, 2 * H, 0.086, [s * (H - 0.01), 0, ZB], "clayLight")));
  // front layer (fresh air), kept over the upper-right half only: floor plate, ribs running along local x
  front.add(plate(2 * H, H, 0.014, [0, H / 2, 0.4], "graphite"));
  const ribsA = finArray({ count: 8, spacing: (H - 0.04) / 7, w: 2 * H, h: 0.012, d: 0.086, axis: "y", tone: "clayLight" });
  ribsA.position.set(0, H / 2, ZA);
  front.add(ribsA);
  front.add(plate(2 * H, 0.02, 0.086, [0, H - 0.01, ZA], "clayLight"));
  stack.add(keepTone(front));
  // frost: grows on the coldest corner, where the stale air leaves next to where the outdoor air comes in
  const frost = glow(new THREE.CircleGeometry(0.42, 28, 0, Math.PI / 2), 0xe8f6ff, 0.9);
  frost.position.set(-H + 0.01, -H + 0.01, 0.4);
  frost.visible = false;
  stack.add(frost);
  stage.registerPart("core", core, { anchor: [...c2w(-0.42, 0.52, 0.5)], accent: "orange" });

  /* ---------------------------------------------------------------- filters, one ahead of the core on each stream */
  const freshFilter = new THREE.Group(); freshFilter.name = "part_fresh_filter";
  freshFilter.add(makeFilter("y", [-H - 0.05, -0.03], 1.12));
  stage.registerPart("fresh_filter", freshFilter, { anchor: [...c2w(-H - 0.08, -0.3, 0.46)], accent: "orange" });
  const staleFilter = new THREE.Group(); staleFilter.name = "part_stale_filter";
  staleFilter.add(makeFilter("x", [0.03, H + 0.05], 1.12));
  stage.registerPart("stale_filter", staleFilter, { anchor: [...c2w(0.3, H + 0.08, 0.46)], accent: "orange" });

  /* ---------------------------------------------------------------- fans, one after the core on each stream */
  const supplyFan = makeFan(1);
  supplyFan.group.name = "part_supply_fan";
  stage.registerPart("supply_fan", supplyFan.group, { anchor: [FAN_X + 0.15, FAN_Y - 0.16, 0.16], accent: "orange" });
  const exhaustFan = makeFan(-1);
  exhaustFan.group.name = "part_exhaust_fan";
  stage.registerPart("exhaust_fan", exhaustFan.group, { anchor: [-FAN_X - 0.15, FAN_Y - 0.16, 0.16], accent: "orange" });

  /* ---------------------------------------------------------------- four collars and a short length of each duct */
  const ductAnchor = (x) => [x + 0.2, 1.78, 0.13];
  const ducts = {};
  [["duct_exhaust", COLLAR_X.exhaust, true, "gold"], ["duct_outdoor", COLLAR_X.outdoor, true, "teal"], ["duct_stale", COLLAR_X.stale, false, "gold"], ["duct_supply", COLLAR_X.supply, false, "orange"]].forEach(([id, x, insulated, accent]) => {
    const g = makeDuct(x, insulated); g.name = "part_" + id;
    ducts[id] = g;
    stage.registerPart(id, g, { anchor: ductAnchor(x), accent });
  });

  /* ---------------------------------------------------------------- defrost damper inside the cabinet, at the outdoor air port */
  const damper = new THREE.Group(); damper.name = "part_damper";
  const DAMPER_Y = 0.6;  // low enough in the sleeve to be seen under the front edge of the top panel
  // a short round sleeve hangs from the underside of the top panel, under collar 2, with its front cut away
  const sleeve = cutawayCylinder({ axis: "y", x0: 0.37, length: 0.56, rOuter: 0.25, rInner: 0.228, openDeg: 124, startDeg: 60 + 124 / 2 - 8, tone: "clayMid", segments: 56 });
  sleeve.position.set(COLLAR_X.outdoor, 0, 0);
  damper.add(sleeve);
  // The shaft runs from the middle of the sleeve out through its back-left side to a motor fixed to the back
  // panel, so the open blade is seen at an angle from the front: clearly a disc, and clearly on edge to the air.
  const pivot = new THREE.Group();
  pivot.position.set(COLLAR_X.outdoor, DAMPER_Y, 0);
  pivot.rotation.y = -(55 * Math.PI) / 180; // pivot-local -x points to the back left
  const blade = solid(new THREE.CylinderGeometry(0.205, 0.205, 0.02, 40), "clayLight", { metalness: 0.3 });
  blade.rotation.x = Math.PI / 2; // open: on edge to the air
  pivot.add(blade);
  pivot.add(rod(0.016, 0.66, [-0.13, 0, 0], "x", "graphite", { metalness: 0.5 })); // pivot shaft, out through the side of the sleeve
  pivot.add(rod(0.03, 0.03, [-0.245, 0, 0], "x", "clayDark"));                    // bushing where the shaft leaves the sleeve
  pivot.add(plate(0.16, 0.24, 0.2, [-0.52, 0, 0], "clayDark"));                   // damper motor
  damper.add(pivot);
  // the motor's mounting plate, fixed to the back panel inside the cabinet
  const mx = COLLAR_X.outdoor - 0.52 * Math.cos((55 * Math.PI) / 180);
  damper.add(plate(0.24, 0.3, 0.05, [mx, DAMPER_Y, -0.575], "clayDark"));
  stage.registerPart("damper", damper, { anchor: [COLLAR_X.outdoor + 0.07, DAMPER_Y - 0.06, 0.1], accent: "cobalt" });

  /* ---------------------------------------------------------------- drain pan, spout, trap loop and floor drain */
  const drain = new THREE.Group(); drain.name = "part_drain";
  drain.add(plate(0.9, 0.02, 1.0, [-0.5, -0.915, -0.02], "clayMid"));            // pan under the lower-left face
  drain.add(plate(0.9, 0.06, 0.02, [-0.5, -0.895, 0.48], "clayMid"));
  drain.add(plate(0.9, 0.06, 0.02, [-0.5, -0.895, -0.52], "clayMid"));
  drain.add(plate(0.02, 0.06, 1.0, [-0.95, -0.895, -0.02], "clayMid"));
  drain.add(rod(0.045, 0.14, [-0.5, -1.0, 0.3], "y", "clayDark"));              // spout through the cabinet floor
  const TUBE = [[-0.5, -1.05, 0.3], [-0.5, -1.22, 0.3], [-0.44, -1.32, 0.3], [-0.36, -1.26, 0.3], [-0.31, -1.17, 0.3], [-0.24, -1.13, 0.3], [-0.19, -1.2, 0.3], [-0.18, -1.4, 0.3], [-0.18, FLOOR + 0.02, 0.3]];
  drain.add(pipe({ points: TUBE, r: 0.028, tone: "clayLight", flanges: false, roughness: 0.4, tubularSegments: 72 }));
  drain.add(rod(0.13, 0.03, [-0.18, FLOOR + 0.015, 0.3], "y", "clayDark"));     // floor drain
  const drip = flowRibbon({
    curves: [[[-0.5, -0.52, 0.34], [-0.5, -0.74, 0.32], [-0.5, -0.9, 0.3], ...TUBE.map(([x, y, z]) => [x, y, z + 0.045])]],
    radius: 0.022, color: FLOW.drain, speed: 0.45, particleCount: 12, opacity: 0.9,
  });
  drain.add(drip.group);
  stage.registerPart("drain", drain, { anchor: [-0.44, -1.32, 0.34], accent: "cobalt" });

  /* ---------------------------------------------------------------- colours of the two streams */
  // Each stream keeps one colour family so a homeowner can follow it through the core. These are set here in
  // the lesson, not in the shared FLOW table: the house model's supply orange sat too close to the stale tan.
  const FRESH_WARMED = 0xb9ec4f;  // fresh air once the core has warmed it: mint shifted to a warm yellow-green
  const STALE = 0xcfa676;         // stale air from the house: the house model's tan, a little stronger so it reads on grey
  const STALE_COOLED = 0xa29ad0;  // stale air once the core has cooled it: tan faded to a cool violet-grey

  /* ---------------------------------------------------------------- fresh air: mint in, yellow-green out */
  const YA = [0.148, 0.404];   // core-local y of the two fresh air ribbons (inside the kept half of the front layer)
  const XB = [-0.303, 0.217];  // core-local x of the two stale air ribbons
  const DX = [-0.08, 0.08];
  const DUCT_END = 1.9; // ribbons stop just inside the cut ends of the ducts (duct tops at y 1.97)
  const up = (x, j) => [[x + DX[j], 0.65, 0.02], [x + DX[j], 1.3, 0.02], [x + DX[j], DUCT_END, 0.02]];
  // down a duct, through the collar and the hole in the top panel, then clear of the panel before turning.
  // zs gives each ribbon's depth in the duct.
  const down = (x, j, zs = [0.02, 0.02]) => [[x + DX[j], DUCT_END, zs[j]], [x + DX[j], 1.6, zs[j]], [x + DX[j], 1.25, zs[j] * 0.6 + 0.02], [x + DX[j], 1.08, 0.04], [x + DX[j] * 0.8, 0.9, 0.08]];
  // from the core's outlet face into the front of the fan wheel, round inside it, then up the throat into the riser
  const throughFan = (k, j, fan) => [
    [k * 1.0, -0.45 + j * 0.1, 0.4], [k * (FAN_X - 0.14), FAN_Y, 0.36], [k * FAN_X, FAN_Y, 0.13],
    [k * (FAN_X + 0.11), FAN_Y - 0.1, 0], [k * (FAN_X + 0.2), FAN_Y + 0.05, -0.02],
    [fan.throatX + DX[j] * 0.5, -0.14, -0.02], [fan.throatX + DX[j] * 0.7, 0.2, 0],
  ];
  const ribbon = (curves, color, colorStops, n, radius = 0.034, opacity = 0.6) => flowRibbon({ curves, radius, color, colorStops, speed: 0.6, particleCount: n, opacity });

  // down the outdoor air duct and through the sleeve, one ribbon on each side of the open damper blade,
  // then out of the open front of the sleeve to the fresh air filter
  const FZ = [-0.02, 0.0];
  const freshIn = ribbon(YA.map((y, j) => {
    const x = COLLAR_X.outdoor + DX[j];
    return [[x, DUCT_END, FZ[j]], [x, 1.5, FZ[j]], [x, 1.1, FZ[j]], [x, 0.6, FZ[j]], [x + 0.12, 0.46, 0.2], c2w(-H + 0.12, y, ZA)];
  }), FLOW.freshAir, undefined, 12, 0.036, 0.75);
  const freshCore = ribbon(YA.map((y) => [c2w(-H - 0.14, y, ZA), c2w(-0.3, y, ZA), c2w(0.3, y, ZA), c2w(H + 0.14, y, ZA)]), FLOW.freshAir, { start: FLOW.freshAir, mid: FLOW.freshAir, end: FRESH_WARMED, midAt: 0.34 }, 10, 0.028, 0.75);
  const freshOut = ribbon(YA.map((y, j) => [c2w(H - 0.1, y, ZA), c2w(H + 0.2, y, 0.44), ...throughFan(1, j, supplyFan), ...up(COLLAR_X.supply, j)]), FRESH_WARMED, undefined, 16, 0.04, 0.8);
  const freshFlow = new THREE.Group(); freshFlow.name = "part_fresh_flow";
  freshFlow.add(freshIn.group, freshCore.group, freshOut.group);
  stage.registerPart("fresh_flow", freshFlow, { anchor: [COLLAR_X.supply, 1.7, 0.02], accent: "orange" });

  /* ---------------------------------------------------------------- stale air: tan in, violet-grey out */
  const staleIn = ribbon(XB.map((x, j) => [...down(COLLAR_X.stale, j), c2w(x + 0.08 * (1 - j), H + 0.2, 0.3), c2w(x, H - 0.12, ZB)]), STALE, undefined, 16, 0.05, 0.85);
  const staleCore = ribbon(XB.map((x) => [c2w(x, H + 0.14, ZB), c2w(x, 0.3, ZB), c2w(x, -0.3, ZB), c2w(x, -H - 0.14, ZB)]), STALE, { start: STALE, mid: STALE, end: STALE_COOLED, midAt: 0.4 }, 12, 0.03, 0.85);
  const staleOut = ribbon(XB.map((x, j) => [c2w(x, -H + 0.1, ZB), c2w(x, -H - 0.2, 0.37), ...throughFan(-1, j, exhaustFan), ...up(COLLAR_X.exhaust, j)]), STALE_COOLED, undefined, 20, 0.05, 0.85);
  const staleFlow = new THREE.Group(); staleFlow.name = "part_stale_flow";
  staleFlow.add(staleIn.group, staleCore.group, staleOut.group);
  stage.registerPart("stale_flow", staleFlow, { anchor: [COLLAR_X.exhaust, 1.7, 0.02], accent: "gold" });

  /* ---------------------------------------------------------------- animation, driven by the model */
  let shut = 0;        // 0 damper open, 1 damper closed
  let cycle = 0;       // seconds into the current defrost cycle
  let wasDefrost = false;
  let ice = 0;         // 0..1 frost on the cold corner
  const CYCLE_S = 20;  // one defrost cycle as drawn, sped up

  return sceneHandle(stage, (d, sim) => {
    const fan = Number(sim.fanNorm ?? 0.6);
    const defrostOn = Boolean(sim.defrostOn);
    const cooling = Boolean(sim.cooling);
    const wet = sim.condensing === undefined ? true : Boolean(sim.condensing);

    // Defrost cycle (shown sped up): frost builds on the cold corner, the damper closes and the frost melts,
    // then the damper opens again. The damper stays shut for the model's own share of each cycle:
    // 10 % at -10 C is 2 s in 20 s, 25 % at -35 C is 5 s in 20 s.
    if (defrostOn && !wasDefrost) { cycle = 0; ice = 0.85; }
    wasDefrost = defrostOn;
    let wantShut = 0;
    if (defrostOn) {
      cycle = (cycle + d) % CYCLE_S;
      const shutFor = (Math.max(0, Math.min(100, Number(sim.defrostPct ?? 10))) / 100) * CYCLE_S;
      wantShut = cycle > 1.2 && cycle < 1.2 + shutFor ? 1 : 0;
      ice = wantShut ? Math.max(0, ice - d / Math.max(0.5, shutFor)) : Math.min(1, ice + d / 6);
    } else {
      ice = Math.max(0, ice - d / 1.2);
    }
    shut += (wantShut - shut) * Math.min(1, d * 4);
    blade.rotation.x = (Math.PI / 2) * (1 - shut);
    frost.visible = ice > 0.02;
    frost.material.opacity = 0.9 * ice;
    frost.scale.setScalar(0.55 + 0.45 * ice);

    const flow = 0.4 + 0.9 * fan;
    supplyFan.wheel.rotation.z += d * (2 + 9 * fan) * (1 - 0.9 * shut); // each wheel turns toward its outlet throat
    exhaustFan.wheel.rotation.z -= d * (2 + 9 * fan);

    const freshLook = { speedScale: flow * (1 - 0.85 * shut), opacityScale: (0.7 + 0.4 * fan) * (1 - 0.94 * shut) };
    const supplyHex = cooling ? FLOW.freshAir : FRESH_WARMED; // on a hot day the core cools the fresh air, so it stays mint
    freshIn.update(d, freshLook);
    freshCore.update(d, { ...freshLook, colorHex: supplyHex });
    freshOut.update(d, { ...freshLook, colorHex: supplyHex });
    const staleLook = { speedScale: flow, opacityScale: 0.7 + 0.4 * fan };
    const staleOutHex = cooling ? STALE : STALE_COOLED; // on a hot day the core warms the stale air, so it stays tan
    staleIn.update(d, staleLook);
    staleCore.update(d, { ...staleLook, colorHex: staleOutHex });
    staleOut.update(d, { ...staleLook, colorHex: staleOutHex });
    drip.update(d, { speedScale: 0.8, opacityScale: wet ? 1 : 0.03 });
  });
}

globalThis.STUDIO_SCENE = { mount };
