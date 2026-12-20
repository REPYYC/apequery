import * as THREE from "three";
import { baseMount, createStudioStage, cutawayCylinder, flowRibbon, pipe } from "lesson-engine";
import { FLOW, clay, glow, plate, rod, sceneHandle, solid } from "../_shared/scene-kit.mjs";

/**
 * Gas storage (tank) water heater, about 190 L, drawn standing upright with a wedge cut out of the front.
 *
 * VERIFIED_ARCHITECTURE (a common atmospheric-vent layout; makers differ in detail, see the Evidence limits):
 *   - Layers, outside to inside: thin sheet-metal jacket, foam insulation, steel tank, water. The tank's
 *     steel wall carries on down past the tank bottom as a skirt and forms the burner chamber.
 *   - Water path: cold water arrives at the top right, and a plastic dip tube carries it down inside the tank
 *     and lets it out near the bottom. Hot water leaves through a short fitting at the top left. Water in
 *     the tank sits in layers, hottest at the top, because warm water is lighter than cold.
 *   - Heat path: the gas valve and thermostat sit low on the left side, with a probe in the water. A tube
 *     feeds the round burner under the domed tank bottom. The exhaust rises through a flue pipe in the
 *     centre of the tank, past a twisted metal baffle, into a draft hood (an open cone on short legs) and up
 *     a metal vent. Room air reaches the burner from under the heater and also enters at the draft hood.
 *   - Safety parts: the anode rod hangs from the top into the water. The temperature and pressure relief
 *     valve is on the right side near the top; its discharge pipe runs down the outside and stops, open,
 *     just above the floor. The drain valve is near the bottom on the gas control side, just in front of and
 *     below the control, as on most tanks. It sits well round the tank from the discharge pipe, so the two
 *     never line up from any camera; a valve must never be fitted in a relief discharge line.
 *   - Pipes pass through fittings: the burner and pilot tubes through a grommet in the jacket, the gas valve on a
 *     threaded fitting, the water lines through nipples in the top.
 *   - Canonical numbers used by the model: 190 L tank, 11.7 kW gas input, 76 % into the water, cold in at
 *     5 C, stored at 49 to 60 C, exhaust leaving the tank near 280 C.
 *   - Colours follow the house model: cold water blue, hot water red-orange, gas yellow. The flue gas is given
 *     its own violet here, fading to pale grey up the vent, so red-orange means hot water and nothing else.
 *     Room air drawn to the burner and into the draft hood is tan, the colour for indoor air on its way out
 *     of the house, so it cannot be mistaken for cold water. The flame itself is blue, as a gas flame is.
 *
 * Coordinates: 1 unit is about 0.43 m (the tank drawn here then holds about 190 L). Y is up, the floor is at Y -1.95. The tank's centre line is the Y axis.
 * The camera sits on the +Z side and the cut faces it. Cold comes in on the right (+X), hot leaves on the left (-X).
 * Angles around the tank are measured from +Z toward +X.
 */

const DEG = Math.PI / 180;
const FLOOR = -1.95;
const BASE = -1.83;        // underside of the heater, on short legs
const JACKET_TOP = 1.55;
const R_JACKET = 0.7;
const R_TANK = 0.585;      // steel tank, outside
const R_TANK_IN = 0.56;
const R_FLUE = 0.11;
const OPEN = 150;          // width of the wedge cut from the jacket, insulation and tank, degrees
const WATER_PHI = [100, 260]; // the water is drawn only behind the pipes, so they stay in clear view
const TWIST = 3.5;         // baffle twist, radians per unit of height
// Flue gas gets its own colour in this lesson (as in the tankless lesson), so it is never confused with hot water.
const EXHAUST_HOT = 0xa65cff, EXHAUST_COOL = FLOW.flueCool;

const CAMERA_PRESETS = {
  hero: { position: [-3.4, 2.6, 9.6], target: [-0.05, 0, 0], zoom: 1.0 },
  cold: { position: [-2.8, 1.7, 9.8], target: [0.1, 0, 0], zoom: 1.0 },
  burner: { position: [-2.6, 1.9, 9.6], target: [-0.1, 0, 0], zoom: 1.0 },
  hot: { position: [-2.2, 2.9, 9.5], target: [-0.05, -0.1, 0], zoom: 1.0 },
  safety: { position: [-1.7, 2.2, 9.8], target: [0.05, 0, 0], zoom: 1.0 },
  tryit: { position: [-3.0, 2.2, 9.7], target: [-0.05, 0, 0], zoom: 1.0 },
};

// a hollow cylinder standing on the Y axis from y0 upward, with a wedge `open` degrees wide removed toward +Z
function ring(y0, h, rO, rI, o = {}) {
  const open = o.open ?? OPEN;
  return cutawayCylinder({
    axis: "y", x0: y0, length: h, rOuter: rO, rInner: rI, rOuterEnd: o.rOuterEnd, rInnerEnd: o.rInnerEnd,
    openDeg: open, startDeg: 60 + open / 2, tone: o.tone ?? "clayLight", segments: o.segments ?? 72,
    metalness: o.metalness, roughness: o.roughness,
  });
}

// a closed outline in (radius, height) swept around the Y axis from angle phi0 to phi1, with flat end faces
function sweep(profile, phi0, phi1, mat, caps = true) {
  const g = new THREE.Group();
  const pts = profile.map(([r, y]) => new THREE.Vector2(r, y));
  pts.push(pts[0].clone());
  g.add(new THREE.Mesh(new THREE.LatheGeometry(pts, 56, phi0 * DEG, (phi1 - phi0) * DEG), mat));
  if (caps) {
    const shape = new THREE.Shape(profile.map(([r, y]) => new THREE.Vector2(r, y)));
    for (const phi of [phi0, phi1]) {
      const cap = new THREE.Mesh(new THREE.ShapeGeometry(shape), mat);
      cap.rotation.y = (phi - 90) * DEG;
      g.add(cap);
    }
  }
  return g;
}

const span = (r0, r1, n) => Array.from({ length: n + 1 }, (_, i) => r0 + ((r1 - r0) * i) / n);
const domeShape = (r) => Math.cos((Math.PI / 2) * Math.min(1, Math.max(0, (r - R_FLUE) / (R_TANK_IN - R_FLUE))));
const domeBottom = (r) => -1.2 + 0.18 * domeShape(r); // tank bottom: lowest at the wall, rising to the flue
const domeTop = (r) => 1.3 + 0.1 * domeShape(r);      // tank top

// outline of a domed steel head, `t` thick, hanging under the curve f
const headProfile = (f, t) => [...span(R_FLUE, R_TANK_IN, 14).map((r) => [r, f(r) - t]), ...span(R_TANK_IN, R_FLUE, 14).map((r) => [r, f(r)])];

// swept solids sit inside the jacket, so they take shadows but do not cast them
function shaded(group) {
  group.traverse((m) => { if (m.isMesh) m.receiveShadow = true; });
  return group;
}

const WATER_COLD = new THREE.Color(FLOW.coldWater);
const WATER_WARM = new THREE.Color(FLOW.warmWater);
const WATER_HOT = new THREE.Color(FLOW.hotWater);

export function mount(canvas, ctx = {}) {
  const stage = createStudioStage(canvas, {
    theme: ctx.theme === "dark" ? "dark" : "light",
    frustumSize: 7.7,
    cameraPresets: CAMERA_PRESETS,
    initialCamera: "hero",
    pixelRatioCap: 2,
  });
  stage.root.add(baseMount({ y: FLOOR - 0.01, radius: 2.0 })); // small enough to stay clear of the caption bar

  /* ---------------------------------------------------------------- jacket, insulation, legs */
  const jacket = new THREE.Group(); jacket.name = "part_jacket";
  jacket.add(ring(BASE, JACKET_TOP - BASE, R_JACKET, R_JACKET - 0.015, { tone: "clayLight" }));          // sheet-metal jacket
  jacket.add(ring(JACKET_TOP - 0.015, 0.018, R_JACKET, R_FLUE + 0.005, { tone: "clayLight" }));           // top cover
  jacket.add(ring(BASE, 0.03, R_JACKET, 0.17, { open: 0, tone: "clayMid" }));                             // base pan, open in the middle for air
  [60, 180, 300].forEach((a) => jacket.add(rod(0.05, BASE - FLOOR, [0.55 * Math.sin(a * DEG), (BASE + FLOOR) / 2, 0.55 * Math.cos(a * DEG)], "y", "clayDark")));
  const foam = ring(BASE + 0.03, 1.3 - (BASE + 0.03), R_JACKET - 0.015, R_TANK + 0.002, { tone: "clayLight", roughness: 0.95 });
  const foamMat = clay("clayLight", { roughness: 0.95, side: THREE.DoubleSide });
  const foamTop = shaded(sweep(
    [...span(R_FLUE + 0.005, R_TANK_IN, 12).map((r) => [r, domeTop(r) + 0.004]), [R_JACKET - 0.015, 1.3], [R_JACKET - 0.015, JACKET_TOP - 0.015], [R_FLUE + 0.005, JACKET_TOP - 0.015]],
    OPEN / 2, 360 - OPEN / 2, foamMat,
  ));
  // insulation is drawn in a pale straw tone so the three layers of the wall can be told apart
  foam.userData.shellMesh.material.color.setHex(0xe9dcb4);
  foamMat.color.setHex(0xe9dcb4);
  jacket.add(foam, foamTop);
  stage.registerPart("jacket", jacket, { anchor: [R_JACKET * Math.sin(-82 * DEG), 0.5, R_JACKET * Math.cos(-82 * DEG)], accent: "cobalt" });

  /* ---------------------------------------------------------------- steel tank: wall, skirt, domed top and bottom */
  const tank = new THREE.Group(); tank.name = "part_tank";
  tank.add(ring(BASE + 0.03, 1.3 - (BASE + 0.03), R_TANK, R_TANK_IN, { tone: "clayDark", metalness: 0.25, roughness: 0.55 }));
  const steel = clay("clayDark", { metalness: 0.25, roughness: 0.55, side: THREE.DoubleSide });
  tank.add(shaded(sweep(headProfile(domeBottom, 0.025), OPEN / 2, 360 - OPEN / 2, steel)));
  tank.add(shaded(sweep(headProfile(domeTop, 0.025), OPEN / 2, 360 - OPEN / 2, steel)));
  stage.registerPart("tank", tank, { anchor: [0.572 * Math.sin(75 * DEG), -0.2, 0.572 * Math.cos(75 * DEG)], accent: "cobalt" });

  /* ---------------------------------------------------------------- water, in layers */
  const water = new THREE.Group(); water.name = "part_water";
  const N_LAYERS = 10, WY0 = -1.2, WY1 = 1.375;
  const layers = [];
  for (let k = 0; k < N_LAYERS; k++) {
    const ya = WY0 + (k * (WY1 - WY0)) / N_LAYERS, yb = WY0 + ((k + 1) * (WY1 - WY0)) / N_LAYERS;
    const lower = span(R_FLUE + 0.008, R_TANK_IN - 0.007, 12).map((r) => [r, Math.max(ya, domeBottom(r) + 0.004)]);
    const upper = span(R_TANK_IN - 0.007, R_FLUE + 0.008, 12).map((r) => [r, Math.max(ya, Math.min(yb, domeTop(r) - 0.03))]);
    const mat = new THREE.MeshStandardMaterial({ color: FLOW.hotWater, emissive: FLOW.hotWater, emissiveIntensity: 0.2, roughness: 0.3, metalness: 0.02, transparent: true, opacity: 0.62, depthWrite: false, side: THREE.DoubleSide });
    mat.userData.isLiquid = true; mat.userData.baseOpacity = 0.62; mat.userData.baseTransparent = true;
    const slab = sweep([...lower, ...upper], WATER_PHI[0], WATER_PHI[1], mat);
    slab.traverse((m) => { if (m.isMesh) { m.renderOrder = 3; m.userData.isLiquid = true; } });
    water.add(slab);
    layers.push({ slab, mid: (k + 0.5) / N_LAYERS });
  }
  // the dot sits on the cut face of the hot layers, far enough right that its label clears the relief valve
  stage.registerPart("water", water, { anchor: [0.52 * Math.sin(100 * DEG), 0.8, 0.52 * Math.cos(100 * DEG)], accent: "ember" });

  /* ---------------------------------------------------------------- cold inlet and dip tube */
  const CX = 0.36; // cold side
  const coldInlet = new THREE.Group(); coldInlet.name = "part_cold_inlet";
  coldInlet.add(rod(0.052, 0.18, [CX, JACKET_TOP + 0.04, 0], "y", "clayDark"));                  // nipple in the top of the tank
  coldInlet.add(rod(0.04, 0.78, [CX, 2.01, 0], "y", "clayMid", { metalness: 0.3, roughness: 0.45 })); // supply pipe
  coldInlet.add(rod(0.058, 0.13, [CX, 2.02, 0], "y", "clayDark"));                               // shut-off valve body
  coldInlet.add(plate(0.2, 0.028, 0.05, [CX + 0.07, 2.02, 0.075], "clayDark"));                  // its lever handle
  const coldDown = flowRibbon({ curves: [[[CX, 2.42, 0.035], [CX, 2.2, 0.035], [CX, 1.75, 0.035], [CX, 1.55, 0.035]]], radius: 0.028, color: FLOW.coldWater, speed: 0.7, particleCount: 8, opacity: 0.85 });
  coldInlet.add(coldDown.group);
  stage.registerPart("cold_inlet", coldInlet, { anchor: [CX, 2.25, 0.04], accent: "cobalt" });

  const dipTube = new THREE.Group(); dipTube.name = "part_dip_tube";
  const tube = ring(-0.93, 1.5 + 0.93, 0.046, 0.034, { open: 150, tone: "clayLight", segments: 28 });
  tube.position.x = CX;
  dipTube.add(tube);
  const coldTube = flowRibbon({ curves: [[[CX, 1.6, 0.03], [CX, 1.0, 0.0], [CX, 0.0, 0.0], [CX, -0.8, 0.0], [CX, -0.95, 0.01]]], radius: 0.022, color: FLOW.coldWater, speed: 0.75, particleCount: 14, opacity: 0.9 });
  // out of the dip tube the cold water spreads across the bottom of the tank and stays low
  const coldSpread = flowRibbon({
    curves: [
      [[CX, -0.9, 0.01], [CX - 0.03, -1.0, 0.06], [0.2, -0.99, 0.16], [-0.05, -0.97, 0.18], [-0.3, -1.0, 0.12], [-0.47, -1.08, 0.03]],
      [[CX, -0.9, 0.01], [CX + 0.04, -1.02, 0.02], [0.46, -1.1, 0.0], [0.52, -1.14, -0.04]],
      [[CX, -0.9, 0.01], [CX - 0.04, -0.98, 0.03], [0.24, -0.93, 0.05], [0.16, -0.86, 0.06]],
    ],
    radius: 0.026, color: FLOW.coldWater, speed: 0.55, particleCount: 16, opacity: 0.85,
  });
  dipTube.add(coldTube.group, coldSpread.group);
  stage.registerPart("dip_tube", dipTube, { anchor: [CX + 0.044, -0.35, 0.005], accent: "cobalt" });

  /* ---------------------------------------------------------------- hot outlet */
  const HX = -0.4, HZ = -0.07; // hot side, set a little back so its fitting clears the cut edge of the top
  const hotOutlet = new THREE.Group(); hotOutlet.name = "part_hot_outlet";
  hotOutlet.add(rod(0.052, 0.4, [HX, 1.43, HZ], "y", "clayDark"));                                 // nipple, reaching just under the tank top
  hotOutlet.add(rod(0.04, 0.78, [HX, 2.01, HZ], "y", "clayMid", { metalness: 0.3, roughness: 0.45 }));
  // the hottest water gathers under the top of the tank and leaves through the outlet
  const hotGather = flowRibbon({
    curves: [
      [[0.22, 0.95, 0.14], [0.05, 1.08, 0.17], [-0.2, 1.15, 0.12], [HX + 0.03, 1.17, HZ + 0.05], [HX, 1.24, HZ + 0.03]],
      [[-0.52, 0.85, 0.0], [-0.5, 1.02, 0.03], [HX - 0.04, 1.14, HZ + 0.04], [HX, 1.24, HZ + 0.03]],
      [[-0.2, 0.8, 0.1], [-0.3, 0.98, 0.08], [HX + 0.02, 1.12, HZ + 0.05], [HX, 1.24, HZ + 0.03]],
    ],
    radius: 0.026, color: FLOW.hotWater, speed: 0.55, particleCount: 14, opacity: 0.9,
  });
  const hotUp = flowRibbon({ curves: [[[HX, 1.62, HZ + 0.035], [HX, 1.9, HZ + 0.035], [HX, 2.2, HZ + 0.035], [HX, 2.42, HZ + 0.035]]], radius: 0.028, color: FLOW.hotWater, speed: 0.7, particleCount: 8, opacity: 0.9 });
  hotOutlet.add(hotGather.group, hotUp.group);
  stage.registerPart("hot_outlet", hotOutlet, { anchor: [HX, 2.25, HZ + 0.04], accent: "ember" });

  /* ---------------------------------------------------------------- warmed water rising beside the flue */
  const riseGroup = new THREE.Group(); riseGroup.name = "part_convection";
  const rising = flowRibbon({
    curves: [
      [[0.2, -0.85, 0.1], [0.17, -0.3, 0.12], [0.18, 0.4, 0.12], [0.2, 0.95, 0.13]],
      [[-0.17, -0.9, 0.12], [-0.15, -0.3, 0.13], [-0.16, 0.3, 0.13], [-0.2, 0.8, 0.11]],
    ],
    radius: 0.024, color: FLOW.hotWater, colorStops: { start: FLOW.coldWater, mid: FLOW.warmWater, end: FLOW.hotWater, midAt: 0.4 }, speed: 0.35, particleCount: 12, opacity: 0.7,
  });
  riseGroup.add(rising.group);
  stage.registerPart("convection", riseGroup, { anchor: [0.18, 0.4, 0.12], accent: "ember" });

  /* ---------------------------------------------------------------- flue pipe and baffle */
  const flue = new THREE.Group(); flue.name = "part_flue";
  flue.add(ring(-1.04, 1.65 + 1.04, R_FLUE, R_FLUE - 0.015, { open: 130, tone: "clayMid", metalness: 0.3, roughness: 0.5, segments: 40 }));
  const BAFFLE_Y0 = -0.92, BAFFLE_Y1 = 1.6;
  const strip = new THREE.PlaneGeometry(0.16, BAFFLE_Y1 - BAFFLE_Y0, 2, 110);
  const pos = strip.attributes.position;
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i), y = pos.getY(i) + (BAFFLE_Y0 + BAFFLE_Y1) / 2, a = TWIST * y;
    pos.setXYZ(i, x * Math.cos(a), y, -x * Math.sin(a));
  }
  strip.computeVertexNormals();
  const baffle = new THREE.Mesh(strip, clay("graphite", { side: THREE.DoubleSide, metalness: 0.35, roughness: 0.5 }));
  baffle.castShadow = true;
  flue.add(baffle);
  // the dot sits on the left edge of the opened flue, high enough that a label to its left clears the gas pipe
  stage.registerPart("flue", flue, { anchor: [R_FLUE * Math.sin(-66 * DEG), 0.75, R_FLUE * Math.cos(-66 * DEG)], accent: "orange" });

  /* ---------------------------------------------------------------- draft hood and metal vent */
  const hood = new THREE.Group(); hood.name = "part_draft_hood";
  // legs in a mid tone, a little thicker, so they still show on the dark ground
  [110, 180, 250].forEach((a) => hood.add(rod(0.017, 0.26, [0.265 * Math.sin(a * DEG), JACKET_TOP + 0.125, 0.265 * Math.cos(a * DEG)], "y", "clayMid", { metalness: 0.3, roughness: 0.5 })));
  hood.add(ring(1.78, 0.2, 0.285, 0.27, { open: 130, rOuterEnd: 0.135, rInnerEnd: 0.12, tone: "clayMid", metalness: 0.3, roughness: 0.5, segments: 48 }));
  hood.add(ring(1.98, 0.64, 0.135, 0.12, { open: 130, tone: "clayMid", metalness: 0.3, roughness: 0.5, segments: 48 }));
  stage.registerPart("draft_hood", hood, { anchor: [0.21 * Math.sin(70 * DEG), 1.87, 0.21 * Math.cos(70 * DEG)], accent: "gold" });

  /* ---------------------------------------------------------------- burner, its gas tube and the pilot */
  const burner = new THREE.Group(); burner.name = "part_burner";
  const BURN_Y = -1.5;
  burner.add(rod(0.2, 0.05, [0, BURN_Y, 0], "y", "graphite", { metalness: 0.35 }));               // burner head
  burner.add(rod(0.035, 0.1, [0, BURN_Y - 0.07, 0], "y", "graphite"));                            // stem
  // The burner tube and the pilot tube leave the back half of the control, so the drain valve in front of the
  // control stands clear of them. Both pass the jacket through one grommet.
  const TZ = -0.1;
  const TUBE = [[-0.84, -1.05, TZ], [-0.84, -1.42, TZ], [-0.8, -1.57, TZ], [-0.68, -1.62, TZ], [-0.3, -1.62, -0.03], [-0.02, -1.62, 0]];
  burner.add(pipe({ points: TUBE, r: 0.028, tone: "clayMid", flanges: false, metalness: 0.35, roughness: 0.4 }));
  burner.add(rod(0.075, 0.05, [-Math.sqrt(R_JACKET ** 2 - TZ ** 2), -1.6, TZ], "x", "clayDark"));    // grommet where both tubes pass the jacket
  burner.add(pipe({ points: [[-0.92, -1.05, TZ - 0.02], [-0.92, -1.44, TZ - 0.02], [-0.86, -1.55, TZ - 0.02], [-0.72, -1.565, TZ - 0.02], [-0.5, -1.55, 0.0], [-0.27, -1.52, 0.06]], r: 0.011, tone: "clayDark", flanges: false })); // pilot tube
  burner.add(rod(0.02, 0.07, [-0.26, -1.5, 0.06], "y", "clayDark"));                              // pilot burner
  const flames = [];
  const flameAt = (x, z, h, i) => {
    const g = new THREE.Group();
    const outer = glow(new THREE.ConeGeometry(0.03, h, 12, 1, true), 0x2f6df0, 0.8);
    const inner = glow(new THREE.ConeGeometry(0.015, h * 0.55, 10), 0xbfe0ff, 0.95);
    outer.position.y = h / 2; inner.position.y = h * 0.28;
    g.add(outer, inner); g.position.set(x, BURN_Y + 0.025, z); g.userData.phase = i * 1.7;
    burner.add(g); flames.push(g);
  };
  for (let i = 0; i < 12; i++) flameAt(0.15 * Math.sin((i / 12) * Math.PI * 2), 0.15 * Math.cos((i / 12) * Math.PI * 2), i % 2 ? 0.2 : 0.16, i);
  for (let i = 0; i < 5; i++) flameAt(0.07 * Math.sin((i / 5) * Math.PI * 2), 0.07 * Math.cos((i / 5) * Math.PI * 2), 0.18, 12 + i);
  const pilot = new THREE.Group();
  const pilotOuter = glow(new THREE.ConeGeometry(0.016, 0.07, 10, 1, true), 0x4f86ff, 0.85);
  pilotOuter.position.y = 0.035; pilot.add(pilotOuter); pilot.position.set(-0.26, -1.465, 0.06);
  burner.add(pilot);
  const GAS_IN = [[-1.1, 0.15, -1.0], [-1.1, 0.15, -0.2], [-1.1, 0.06, -0.03], [-1.1, -0.2, 0], [-1.1, -0.92, 0]];
  const gasFlow = flowRibbon({
    // the gas line rides on the face of its pipe: on top of the run from the wall, on the front of the drop,
    // straight across the tee into the control, then out of the control's bottom along the burner tube
    curves: [[
      ...GAS_IN.map(([x, y, z]) => (z < -0.1 ? [x, y + 0.03, z] : [x, y, z + 0.03])),
      [-1.03, -0.92, 0.03], [-0.95, -0.94, 0.0], [-0.86, -1.0, TZ + 0.025],
      ...TUBE.slice(1).map(([x, y, z]) => [x, y, z + 0.025]), [0, BURN_Y - 0.04, 0.04],
    ]],
    radius: 0.014, color: FLOW.gas, speed: 0.6, particleCount: 14, opacity: 0.9,
  });
  burner.add(gasFlow.group);
  // The label's dot lands on the front left rim of the burner head. It is kept left of the centre line so the
  // label drops to the lower left, below the gas pipework and the grommet.
  stage.registerPart("burner", burner, { anchor: [-0.17, BURN_Y - 0.02, 0.1], accent: "gold" });

  /* ---------------------------------------------------------------- gas valve and thermostat, gas supply pipe */
  const gasValve = new THREE.Group(); gasValve.name = "part_gas_valve";
  gasValve.add(plate(0.2, 0.36, 0.26, [-0.85, -0.87, 0], "clayDark"));                             // control body
  gasValve.add(rod(0.05, 0.2, [-0.66, -0.8, 0], "x", "graphite"));                                // threaded fitting into the tank
  gasValve.add(rod(0.018, 0.3, [-0.41, -0.8, 0], "x", "clayLight", { metalness: 0.5, roughness: 0.35 })); // thermostat probe in the water
  const dial = new THREE.Group();
  dial.add(rod(0.075, 0.035, [0, 0, 0], "z", "clayLight"));
  dial.add(plate(0.022, 0.075, 0.012, [0, 0.03, 0.022], "graphite"));
  dial.position.set(-0.85, -0.8, 0.147);
  gasValve.add(dial);
  // The gas piping is drawn in a mid-dark tone, not black, so it still shows against the dark backdrop.
  gasValve.add(pipe({ points: GAS_IN, r: 0.035, tone: "clayDark", flanges: false }));             // gas supply, from the wall behind
  gasValve.add(rod(0.05, 0.09, [-1.1, 0.15, -0.99], "z", "clayDark"));                            // coupling where the drawing cuts the supply line off
  gasValve.add(rod(0.048, 0.11, [-1.1, -0.92, 0], "y", "clayDark"));                              // tee
  gasValve.add(rod(0.035, 0.16, [-1.03, -0.92, 0], "x", "clayDark"));                             // into the control
  gasValve.add(rod(0.035, 0.34, [-1.1, -1.14, 0], "y", "clayDark"));                              // drip leg: a capped stub that catches dirt
  gasValve.add(rod(0.047, 0.05, [-1.1, -1.32, 0], "y", "clayDark"));
  stage.registerPart("gas_valve", gasValve, { anchor: [-0.85, -0.95, 0.135], accent: "gold" });

  /* ---------------------------------------------------------------- anode rod */
  const anode = new THREE.Group(); anode.name = "part_anode";
  const AX = -0.22, AZ = 0.03;
  anode.add(solid(new THREE.CylinderGeometry(0.052, 0.052, 0.045, 6), "clayDark").translateX(AX).translateY(JACKET_TOP + 0.02).translateZ(AZ)); // hex head on top
  anode.add(rod(0.009, 2.1, [AX, 0.47, AZ], "y", "graphite", { metalness: 0.5 }));               // steel core wire
  // the soft metal around the wire, eaten away unevenly and thinnest at the bottom
  const BITE = [0.036, 0.034, 0.036, 0.031, 0.033, 0.027, 0.029, 0.022, 0.024, 0.017];
  BITE.forEach((r, i) => anode.add(rod(r, 0.178, [AX, 1.4 - 0.09 - i * 0.18, AZ], "y", "clayMid", { roughness: 0.95 })));
  stage.registerPart("anode", anode, { anchor: [AX, 0.8, AZ + 0.035], accent: "teal" }); // high enough that its label clears the gas pipe

  /* ---------------------------------------------------------------- relief valve and its discharge pipe */
  const relief = new THREE.Group(); relief.name = "part_relief_valve";
  relief.add(rod(0.06, 0.3, [0.71, 1.05, 0], "x", "clayDark", { metalness: 0.3 }));               // valve body, screwed into the tank
  relief.add(rod(0.02, 0.1, [0.51, 1.05, 0], "x", "clayLight", { metalness: 0.5 }));              // sensing probe in the hot water
  relief.add(plate(0.2, 0.022, 0.045, [0.78, 1.14, 0], "clayMid"));                               // test lever
  relief.add(rod(0.014, 0.07, [0.72, 1.11, 0], "y", "clayMid"));
  relief.add(rod(0.036, 2.8, [0.83, -0.33, 0], "y", "clayMid", { metalness: 0.3, roughness: 0.45 })); // discharge pipe: open at the bottom, just above the floor
  relief.rotation.y = 7 * DEG; // sits a little behind the right-hand edge of the cut
  stage.registerPart("relief_valve", relief, { anchor: [0.76, 1.05, 0.06], accent: "orange" });

  /* ---------------------------------------------------------------- drain valve */
  // Built along +X and turned round the tank to DRAIN_DEG: low on the gas control side, just in front of the
  // control and just above the tank bottom. A short stem runs out of the jacket to the valve body; the hose
  // thread points down and the round handle faces out.
  const DRAIN_DEG = -77, DY = -1.12;
  const drain = new THREE.Group(); drain.name = "part_drain_valve";
  drain.add(rod(0.02, 0.2, [0.66, DY, 0], "x", "clayMid", { metalness: 0.3 }));                    // stem, from inside the tank wall out through the jacket
  drain.add(rod(0.03, 0.012, [R_JACKET + 0.004, DY, 0], "x", "clayDark"));                       // collar where the stem leaves the jacket
  drain.add(rod(0.038, 0.09, [0.8, DY, 0], "x", "clayMid", { metalness: 0.3 }));                   // valve body
  drain.add(rod(0.026, 0.07, [0.8, DY - 0.06, 0], "y", "clayMid"));                              // hose thread, pointing down
  drain.add(rod(0.048, 0.02, [0.855, DY, 0], "x", "clayLight"));                                 // round handle on the end
  drain.rotation.y = (DRAIN_DEG - 90) * DEG;
  const da = DRAIN_DEG * DEG;
  stage.registerPart("drain_valve", drain, { anchor: [0.86 * Math.sin(da), DY, 0.86 * Math.cos(da) + 0.01], accent: "teal" });

  /* ---------------------------------------------------------------- exhaust: up the flue, through the draft hood, up the vent */
  const flueFlow = new THREE.Group(); flueFlow.name = "part_flue_flow";
  const helix = [];
  for (let y = -0.95; y <= 1.62; y += 0.1) { const a = TWIST * y; helix.push([0.05 * Math.sin(a), y, 0.05 * Math.cos(a)]); }
  const exhaust = flowRibbon({
    curves: [[[0.0, -1.3, 0.04], [0.02, -1.12, 0.04], ...helix, [0, 1.78, 0.04], [0, 1.98, 0.04], [0, 2.2, 0.04], [0, 2.42, 0.04], [0, 2.6, 0.04]]],
    // violet in the flue, paling toward grey up the vent once room air has joined it at the draft hood,
    // so it does not read as a second hot water pipe
    radius: 0.032, color: EXHAUST_HOT, colorStops: { start: EXHAUST_HOT, mid: EXHAUST_HOT, end: EXHAUST_COOL, midAt: 0.78 }, speed: 0.8, particleCount: 26, opacity: 0.85,
  });
  flueFlow.add(exhaust.group);
  stage.registerPart("flue_flow", flueFlow, { anchor: [0, 2.5, 0.06], accent: "gold" });

  /* ---------------------------------------------------------------- room air: to the burner from below, and in at the draft hood */
  // The air under the heater starts just inside the edge of the base, so no streak lies out on the floor.
  const roomAir = new THREE.Group(); roomAir.name = "part_room_air";
  const burnerAir = flowRibbon({
    curves: [
      [[-0.45, -1.9, 0.38], [-0.2, -1.91, 0.2], [-0.07, -1.8, 0.08], [-0.08, -1.62, 0.1]],
      [[0.45, -1.9, 0.38], [0.2, -1.91, 0.2], [0.07, -1.8, 0.08], [0.08, -1.62, 0.1]],
    ],
    radius: 0.024, color: FLOW.staleAir, speed: 0.5, particleCount: 10, opacity: 0.8,
  });
  const hoodAir = flowRibbon({
    curves: [
      [[-0.16, 1.6, 0.5], [-0.17, 1.68, 0.32], [-0.13, 1.76, 0.16], [-0.07, 1.88, 0.08], [-0.04, 2.05, 0.05]],
      [[0.16, 1.6, 0.5], [0.17, 1.68, 0.32], [0.13, 1.76, 0.16], [0.07, 1.88, 0.08], [0.04, 2.05, 0.05]],
    ],
    radius: 0.022, color: FLOW.staleAir, colorStops: { start: FLOW.staleAir, mid: FLOW.staleAir, end: EXHAUST_HOT, midAt: 0.7 }, speed: 0.5, particleCount: 10, opacity: 0.8,
  });
  roomAir.add(burnerAir.group, hoodAir.group);
  stage.registerPart("room_air", roomAir, { anchor: [-0.17, 1.68, 0.32], accent: "gold" });

  const tmp = new THREE.Color(), top = new THREE.Color();
  let boundary = null;
  return sceneHandle(stage, (d, sim, t) => {
    const flame = Number(sim.flameNorm ?? 1), draw = Number(sim.drawNorm ?? 0.3);
    const cool = Number(sim.coolLayerNorm ?? 0.25), hot = Number(sim.hotNorm ?? 1);
    const lit = flame > 0.02, flowing = draw > 0.001;

    // water layers: cold below the boundary, hot above it, with a soft band between
    boundary = boundary === null ? cool : boundary + (cool - boundary) * Math.min(1, d * 2.5);
    top.copy(WATER_WARM).lerp(WATER_HOT, 0.4 + 0.6 * hot); // a lower thermostat setting draws the hot layers less red
    layers.forEach(({ slab, mid }) => {
      const k = Math.min(1, Math.max(0, (mid - (boundary - 0.07)) / 0.2));
      const s = k * k * (3 - 2 * k);
      if (s < 0.5) tmp.copy(WATER_COLD).lerp(WATER_WARM, s * 2); else tmp.copy(WATER_WARM).lerp(top, (s - 0.5) * 2 * (0.75 + 0.25 * mid));
      slab.traverse((m) => { if (m.isMesh) { m.material.color.copy(tmp); m.material.emissive.copy(tmp); } });
    });

    flames.forEach((g) => {
      const k = flame * (0.9 + 0.12 * Math.sin(t * 12 + g.userData.phase));
      g.visible = lit;
      g.scale.set(0.8 + 0.25 * k, 0.5 + 0.6 * k, 0.8 + 0.25 * k);
    });
    pilot.scale.y = 0.9 + 0.15 * Math.sin(t * 9);
    dial.rotation.z = 0.7 - 1.4 * hot;

    const waterOpts = { speedScale: 0.35 + 2.2 * draw, opacityScale: flowing ? 0.75 + 0.5 * draw : 0.03 };
    [coldDown, coldTube, coldSpread, hotGather, hotUp].forEach((r) => r.update(d, waterOpts));
    rising.update(d, { speedScale: 0.5 + 0.8 * flame, opacityScale: lit ? 1 : 0.05 });
    exhaust.update(d, { speedScale: 0.4 + 0.9 * flame, opacityScale: lit ? 1 : 0.05 });
    [burnerAir, hoodAir].forEach((r) => r.update(d, { speedScale: 0.4 + 0.8 * flame, opacityScale: lit ? 1 : 0.08 }));
    gasFlow.update(d, { speedScale: 0.5 + 0.7 * flame, opacityScale: lit ? 1 : 0.04 });
  });
}

globalThis.STUDIO_SCENE = { mount };
