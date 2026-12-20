import * as THREE from "three";
import {
  addArchitecturalEdges,
  baseMount,
  boxPlate,
  createClayMaterial,
  createStudioStage,
  cutawayCylinder,
  finArray,
  flowRibbon,
  pipe,
} from "../../skills/visualize/src/studio/engine-a.ts";

/**
 * Upflow condensing gas furnace, drawn as a side cutaway (the near side panel and the burner door are removed).
 *
 * VERIFIED_ARCHITECTURE (a common upflow layout; makers differ in detail, see the Evidence limits):
 *   - Air path, bottom to top: return air -> filter -> blower compartment -> secondary heat exchanger ->
 *     primary heat exchanger -> supply plenum. The house air meets the coolest exhaust first (counterflow).
 *   - Exhaust path: in-shot burners fire into the primary tubes at the top, the gas snakes down three passes,
 *     turns through a rear header into the finned secondary coil, comes forward to a collector box, and an
 *     inducer fan pushes it out through plastic pipe. Water that condenses in the secondary drains through a trap.
 *   - Combustion air arrives in its own plastic pipe from outdoors (two-pipe, sealed combustion).
 *   - The gas line enters through a side-panel knockout; the condensate tube leaves through the side, never a door.
 *   - Canonical numbers used by the model: 23.4 kW input, 96 % efficiency, about 28 C air temperature rise,
 *     exhaust in the low 40s C, about 2.6 L/h of condensate at high fire.
 *
 * Coordinates: 1 unit is about 0.4 m. Y is up. The furnace front (burner compartment) is at -X, the back at +X.
 * The cabinet runs X -1..1, Z -0.66..0.66, Y -1.5..1.3; the camera sits on the +Z side.
 */

const CAMERA_PRESETS = {
  hero: { position: [-3.6, 2.7, 9.6], target: [0.1, -0.25, 0], zoom: 1.0 },
  air: { position: [2.6, 1.6, 9.8], target: [0.25, -0.25, 0], zoom: 1.0 },
  burner: { position: [-2.4, 2.6, 8.6], target: [0.05, 0.5, 0], zoom: 1.9 },
  secondary: { position: [-1.0, 2.2, 9.2], target: [0.15, 0.12, 0], zoom: 1.9 },
  vent: { position: [-5.2, 2.2, 7.6], target: [-0.45, -0.25, 0.1], zoom: 1.0 },
  limit: { position: [-2.6, 2.2, 9.4], target: [0.1, -0.25, 0], zoom: 1.0 },
};

const clay = (tone, o) => createClayMaterial(tone, o);
function solid(geo, tone, o = {}, edge = 26) {
  const m = new THREE.Mesh(geo, clay(tone, o));
  m.castShadow = true; m.receiveShadow = true;
  addArchitecturalEdges(m, edge);
  return m;
}
function plate(w, h, d, at, tone = "clayLight", extra = {}) {
  const g = boxPlate({ w, h, d, tone, bevel: 0.008, ...extra });
  g.position.set(at[0], at[1], at[2]);
  return g;
}
// a cylinder lying along X, Y or Z
function rod(r, len, at, axis = "x", tone = "graphite", o = {}) {
  const geo = new THREE.CylinderGeometry(r, r, len, 28);
  if (axis === "x") geo.rotateZ(Math.PI / 2);
  if (axis === "z") geo.rotateX(Math.PI / 2);
  const m = solid(geo, tone, o);
  m.position.set(at[0], at[1], at[2]);
  return m;
}
// points along a half-circle U-bend in the XY plane, from (x, yTop) to (x, yBot), bulging toward dir (+1 or -1)
function uBend(x, yTop, yBot, z, dir) {
  const r = (yTop - yBot) / 2, cy = (yTop + yBot) / 2, pts = [];
  for (let i = 0; i <= 6; i++) { const a = (i / 6) * Math.PI; pts.push([x + dir * Math.sin(a) * r, cy + Math.cos(a) * r, z]); }
  return pts;
}

const TUBE_Z = [-0.38, 0, 0.38];
const PASS_Y = [1.0, 0.7, 0.4];
const TUBE_R = 0.085;
const X_IN = -0.45, X_TURN_A = 0.72, X_TURN_B = -0.2, X_OUT = 0.8;

function serpentinePoints(z) {
  return [
    [X_IN, PASS_Y[0], z], [0.2, PASS_Y[0], z], [X_TURN_A, PASS_Y[0], z],
    ...uBend(X_TURN_A, PASS_Y[0], PASS_Y[1], z, 1).slice(1),
    [0.25, PASS_Y[1], z], [X_TURN_B, PASS_Y[1], z],
    ...uBend(X_TURN_B, PASS_Y[1], PASS_Y[2], z, -1).slice(1),
    [0.3, PASS_Y[2], z], [X_OUT, PASS_Y[2], z],
  ];
}

export function mount(canvas, ctx = {}) {
  const stage = createStudioStage(canvas, {
    theme: ctx.theme === "dark" ? "dark" : "light",
    frustumSize: 6.9,
    cameraPresets: CAMERA_PRESETS,
    initialCamera: "hero",
    pixelRatioCap: 2,
  });
  stage.root.add(baseMount({ y: -1.96, radius: 3.6 }));

  /* ---------------------------------------------------------------- cabinet, plenum and return box */
  const cabinet = new THREE.Group(); cabinet.name = "part_cabinet";
  cabinet.add(plate(2.04, 2.8, 0.04, [0, -0.1, -0.66]));                    // far side panel
  cabinet.add(plate(0.04, 2.8, 1.32, [1.0, -0.1, 0]));                      // back panel
  cabinet.add(plate(0.04, 1.4, 1.32, [-1.0, -0.8, 0]));                     // blower door (the burner door is off)
  cabinet.add(plate(0.55, 0.04, 1.32, [-0.725, 1.3, 0]));                   // top, over the burner compartment
  cabinet.add(plate(0.7, 0.04, 1.32, [-0.65, -0.1, 0], "clayMid"));         // deck under the burner compartment
  cabinet.add(plate(0.15, 0.04, 1.32, [0.925, -0.1, 0], "clayMid"));        // deck, back strip (air passes between)
  cabinet.add(plate(0.04, 1.4, 1.32, [-0.45, 0.6, 0], "clayMid"));          // panel between burners and heat exchanger
  cabinet.add(plate(2.04, 0.04, 0.08, [0, -1.5, -0.62], "clayMid"));        // bottom rails around the filter opening
  cabinet.add(plate(0.08, 0.04, 1.32, [-0.96, -1.5, 0], "clayMid"));
  cabinet.add(plate(0.08, 0.04, 1.32, [0.96, -1.5, 0], "clayMid"));
  // supply plenum above the heat exchanger
  cabinet.add(plate(1.45, 0.62, 0.04, [0.275, 1.61, -0.66], "clayMid"));
  cabinet.add(plate(0.04, 0.62, 1.32, [-0.45, 1.61, 0], "clayMid"));
  cabinet.add(plate(0.04, 0.62, 1.32, [1.0, 1.61, 0], "clayMid"));
  // return air box under the furnace, with the return duct arriving from the right
  cabinet.add(plate(2.9, 0.04, 1.32, [0.45, -1.94, 0], "clayMid"));
  cabinet.add(plate(2.9, 0.4, 0.04, [0.45, -1.72, -0.66], "clayMid"));
  cabinet.add(plate(0.04, 0.4, 1.32, [-1.0, -1.72, 0], "clayMid"));
  cabinet.add(plate(0.9, 0.04, 1.32, [1.45, -1.5, 0], "clayMid"));
  cabinet.add(plate(0.04, 0.4, 0.04, [1.88, -1.72, 0.64], "clayMid"));
  cabinet.add(plate(0.04, 0.4, 0.04, [1.02, -1.72, 0.64], "clayMid"));
  stage.registerPart("cabinet", cabinet, { anchor: [0.9, 1.1, -0.6], accent: "cobalt" });

  /* ---------------------------------------------------------------- filter */
  const filter = new THREE.Group(); filter.name = "part_filter";
  const pleats = finArray({ count: 44, spacing: 0.04, w: 0.012, h: 0.09, d: 1.2, axis: "x", tone: "clayLight" });
  pleats.position.set(0, -1.555, 0);
  filter.add(pleats);
  filter.add(plate(1.84, 0.02, 1.22, [0, -1.61, 0], "clayDark"));
  stage.registerPart("filter", filter, { anchor: [0.75, -1.56, 0.6], accent: "teal" });

  /* ---------------------------------------------------------------- blower: scroll housing, wheel, motor */
  const blower = new THREE.Group(); blower.name = "part_blower";
  const BX = 0.26, BY = -0.8;
  const scroll = cutawayCylinder({ axis: "z", x0: -0.46, length: 0.92, rOuter: 0.6, rInner: 0.565, openDeg: 96, startDeg: 138, tone: "clayMid", segments: 72 });
  scroll.position.set(BX, BY, 0);
  blower.add(scroll);
  const wheel = new THREE.Group();
  const N = 46, bladeGeo = new THREE.BoxGeometry(0.085, 0.009, 0.8);
  const blades = new THREE.InstancedMesh(bladeGeo, clay("clayLight", { roughness: 0.6, metalness: 0.2 }), N);
  const dummy = new THREE.Object3D();
  for (let i = 0; i < N; i++) {
    const a = (i / N) * Math.PI * 2;
    dummy.position.set(Math.cos(a) * 0.42, Math.sin(a) * 0.42, 0);
    dummy.rotation.set(0, 0, a + 0.55); // forward-curved blades
    dummy.updateMatrix(); blades.setMatrixAt(i, dummy.matrix);
  }
  blades.castShadow = true; wheel.add(blades);
  [-0.4, 0.4].forEach((z) => { const ring = solid(new THREE.TorusGeometry(0.44, 0.022, 10, 56), "graphite", {}, 40); ring.position.z = z; wheel.add(ring); });
  const disc = solid(new THREE.CylinderGeometry(0.44, 0.44, 0.02, 48).rotateX(Math.PI / 2), "clayDark");
  wheel.add(disc);
  wheel.position.set(BX, BY, 0);
  blower.add(wheel);
  blower.add(rod(0.17, 0.5, [BX, BY, 0.02], "z", "graphite", { roughness: 0.5, metalness: 0.3 })); // motor inside the wheel
  stage.registerPart("blower", blower, { anchor: [BX + 0.4, BY + 0.2, 0.47], accent: "orange" });

  /* ---------------------------------------------------------------- gas valve, manifold and burners */
  const burners = new THREE.Group(); burners.name = "part_burners";
  burners.add(plate(0.2, 0.24, 0.22, [-0.78, 0.66, 0], "clayDark"));                     // gas valve
  burners.add(pipe({ points: [[-0.72, 0.62, -0.1], [-0.72, 0.62, -0.4], [-0.72, 0.62, -0.66]], r: 0.04, tone: "clayDark", flanges: false })); // gas line, in through the side panel
  burners.add(rod(0.075, 0.03, [-0.72, 0.62, -0.635], "z", "clayMid"));                   // grommet at the side-panel knockout
  burners.add(rod(0.035, 0.26, [-0.78, 0.9, 0], "y"));                                    // riser to the manifold
  burners.add(rod(0.04, 1.0, [-0.78, 1.0, 0], "z"));                                      // manifold
  TUBE_Z.forEach((z) => burners.add(rod(0.058, 0.2, [-0.62, PASS_Y[0], z], "x", "graphite", { metalness: 0.35 })));
  const flames = [];
  TUBE_Z.forEach((z, i) => {
    const g = new THREE.Group();
    const outer = new THREE.Mesh(new THREE.ConeGeometry(0.055, 0.5, 18, 1, true).rotateZ(-Math.PI / 2), new THREE.MeshBasicMaterial({ color: 0x2f6df0, transparent: true, opacity: 0.82, depthWrite: false, side: THREE.DoubleSide }));
    const inner = new THREE.Mesh(new THREE.ConeGeometry(0.03, 0.3, 14).rotateZ(-Math.PI / 2), new THREE.MeshBasicMaterial({ color: 0xbfe0ff, transparent: true, opacity: 0.95, depthWrite: false }));
    outer.position.x = 0.25; inner.position.x = 0.15;
    g.add(outer, inner); g.position.set(-0.52, PASS_Y[0], z); g.userData.phase = i * 1.9;
    burners.add(g); flames.push(g);
  });
  stage.registerPart("burners", burners, { anchor: [-0.62, PASS_Y[0] + 0.06, 0.4], accent: "ember" });

  /* ---------------------------------------------------------------- primary heat exchanger */
  const primary = new THREE.Group(); primary.name = "part_primary_hx";
  // two closed tubes behind, one opened up in front so the flame and the exhaust path show
  TUBE_Z.slice(0, 2).forEach((z) => primary.add(pipe({ points: serpentinePoints(z), r: TUBE_R, tone: "clayMid", flanges: false, tubularSegments: 96, radialSegments: 18, metalness: 0.3, roughness: 0.5 })));
  const zN = TUBE_Z[2];
  const open = (x0, x1, y) => { const c = cutawayCylinder({ axis: "x", x0: Math.min(x0, x1), length: Math.abs(x1 - x0), rOuter: TUBE_R, rInner: TUBE_R - 0.014, openDeg: 150, startDeg: 105, tone: "clayMid", segments: 40, metalness: 0.3, roughness: 0.5 }); c.position.set(0, y, zN); return c; };
  primary.add(open(X_IN, X_TURN_A, PASS_Y[0]), open(X_TURN_B, X_TURN_A, PASS_Y[1]), open(X_TURN_B, X_OUT, PASS_Y[2]));
  primary.add(pipe({ points: uBend(X_TURN_A, PASS_Y[0], PASS_Y[1], zN, 1), r: TUBE_R, tone: "clayMid", flanges: false, tubularSegments: 28, metalness: 0.3 }));
  primary.add(pipe({ points: uBend(X_TURN_B, PASS_Y[1], PASS_Y[2], zN, -1), r: TUBE_R, tone: "clayMid", flanges: false, tubularSegments: 28, metalness: 0.3 }));
  primary.add(plate(0.2, 0.46, 1.1, [0.88, 0.27, 0], "clayDark"));          // rear header: down to the secondary
  stage.registerPart("primary_hx", primary, { anchor: [0.3, PASS_Y[1] + 0.09, 0.42], accent: "ember" });

  /* ---------------------------------------------------------------- secondary (condensing) heat exchanger */
  const secondary = new THREE.Group(); secondary.name = "part_secondary_hx";
  const fins = finArray({ count: 40, spacing: 0.03, w: 0.008, h: 0.2, d: 1.12, axis: "x", tone: "clayDark" });
  fins.position.set(0.18, 0.1, 0);
  secondary.add(fins);
  [-0.44, -0.22, 0, 0.22, 0.44].forEach((z) => secondary.add(rod(0.034, 1.26, [0.17, 0.1, z], "x", "clayLight", { metalness: 0.45, roughness: 0.35 })));
  secondary.add(plate(0.16, 0.3, 1.1, [-0.56, 0.1, 0], "clayLight"));        // collector box at the front
  stage.registerPart("secondary_hx", secondary, { anchor: [0.2, 0.2, 0.58], accent: "teal" });

  /* ---------------------------------------------------------------- inducer fan and plastic vent */
  const inducer = new THREE.Group(); inducer.name = "part_inducer";
  inducer.add(rod(0.2, 0.12, [-0.72, 0.12, -0.2], "x", "clayDark"));
  inducer.add(rod(0.1, 0.18, [-0.87, 0.12, -0.2], "x", "clayMid"));
  stage.registerPart("inducer", inducer, { anchor: [-0.8, 0.2, 0.0], accent: "orange" });

  const exhaust = new THREE.Group(); exhaust.name = "part_exhaust_vent";
  exhaust.add(pipe({ points: [[-0.74, 0.3, -0.32], [-0.86, 0.42, -0.46], [-0.9, 0.7, -0.5], [-0.9, 1.4, -0.5], [-0.9, 2.15, -0.5]], r: 0.085, tone: "clayLight", flanges: false, roughness: 0.4, metalness: 0.02 }));
  stage.registerPart("exhaust_vent", exhaust, { anchor: [-0.9, 1.9, -0.41], accent: "gold" });

  const intake = new THREE.Group(); intake.name = "part_air_intake";
  intake.add(pipe({ points: [[-0.62, 2.15, -0.5], [-0.62, 1.7, -0.5], [-0.62, 1.33, -0.5]], r: 0.085, tone: "clayLight", flanges: false, roughness: 0.4, metalness: 0.02 }));
  const intakeAir = flowRibbon({ curves: [[[-0.62, 2.55, -0.5], [-0.62, 1.7, -0.5], [-0.62, 1.3, -0.5], [-0.64, 1.12, -0.44], [-0.6, 1.02, -0.38]]], radius: 0.03, color: "cobalt", speed: 0.6, particleCount: 10, opacity: 0.6 });
  intake.add(intakeAir.group);
  stage.registerPart("air_intake", intake, { anchor: [-0.62, 1.9, -0.41], accent: "cobalt" });

  /* ---------------------------------------------------------------- condensate trap and drain */
  const condensate = new THREE.Group(); condensate.name = "part_condensate";
  const DRAIN = [[-0.58, -0.04, 0.5], [-0.6, -0.3, 0.55], [-0.68, -0.5, 0.56], [-0.72, -0.78, 0.62], [-0.74, -1.15, 0.82], [-0.76, -1.6, 0.96], [-0.78, -1.9, 1.0]];
  condensate.add(pipe({ points: DRAIN, r: 0.03, tone: "clayLight", flanges: false, roughness: 0.4 }));
  condensate.add(plate(0.16, 0.2, 0.1, [-0.69, -0.52, 0.57], "clayMid"));    // trap
  condensate.add(rod(0.13, 0.03, [-0.78, -1.93, 1.02], "y", "clayMid"));    // floor drain
  const drip = flowRibbon({ curves: [DRAIN.map(([x, y, z]) => [x, y, z + 0.05])], radius: 0.018, color: "teal", speed: 0.5, particleCount: 12, opacity: 0.85 });
  condensate.add(drip.group);
  stage.registerPart("condensate", condensate, { anchor: [-0.69, -0.52, 0.64], accent: "teal" });

  /* ---------------------------------------------------------------- limit switch */
  const limit = new THREE.Group(); limit.name = "part_limit";
  limit.add(rod(0.115, 0.07, [-0.505, 1.15, 0.3], "x", "clayLight", { metalness: 0.3, roughness: 0.45 })); // body
  limit.add(rod(0.05, 0.05, [-0.56, 1.15, 0.3], "x", "clayDark"));                                         // reset cap
  limit.add(rod(0.022, 0.46, [-0.22, 1.15, 0.3], "x", "graphite", { metalness: 0.5 }));                    // probe in the airstream
  const lamp = new THREE.Mesh(new THREE.SphereGeometry(0.05, 16, 12), new THREE.MeshBasicMaterial({ color: 0xef4444 }));
  lamp.position.set(-0.6, 1.15, 0.3); lamp.visible = false; limit.add(lamp);
  stage.registerPart("limit", limit, { anchor: [-0.52, 1.265, 0.3], accent: "ember" });

  /* ---------------------------------------------------------------- house air: cool in at the bottom, warm out the top */
  const AIR_Z = [-0.56, -0.19, 0.19, 0.56];
  const airCold = flowRibbon({
    curves: AIR_Z.map((z, i) => [[1.85, -1.74, z], [0.9, -1.74, z], [0.35 - i * 0.12, -1.62, z], [0.3 - i * 0.1, -1.3, z], [0.26, -0.8, z], [0.3, -0.25, z], [0.3, -0.02, z]]),
    radius: 0.036, color: "cobalt", speed: 0.7, particleCount: 22, opacity: 0.5,
  });
  const airWarm = flowRibbon({
    curves: AIR_Z.map((z, i) => [[0.3, -0.06, z], [0.28 + i * 0.06, 0.25, z], [0.25 + i * 0.05, 0.85, z], [0.28, 1.35, z], [0.3, 1.8, z], [0.32, 2.35, z]]),
    radius: 0.036, color: "ember", colorStops: { start: "cobalt", mid: "gold", end: "ember", midAt: 0.3 }, speed: 0.7, particleCount: 20, opacity: 0.5,
  });
  const airFlowGroup = new THREE.Group(); airFlowGroup.add(airCold.group, airWarm.group);
  stage.registerPart("air_flow", airFlowGroup, { anchor: [0.3, 1.95, 0.56], accent: "orange" });

  /* ---------------------------------------------------------------- exhaust: hot through the primary, cooled only in the secondary */
  const z1 = zN + 0.01;
  const flueHot = flowRibbon({
    curves: [[
      [-0.3, PASS_Y[0], z1], [0.3, PASS_Y[0], z1], ...uBend(X_TURN_A, PASS_Y[0], PASS_Y[1], z1, 1),
      [0.25, PASS_Y[1], z1], ...uBend(X_TURN_B, PASS_Y[1], PASS_Y[2], z1, -1), [0.3, PASS_Y[2], z1],
      [0.82, PASS_Y[2], z1], [0.9, 0.24, 0.46],
    ]],
    radius: 0.03, color: "ember", colorStops: { start: "ember", mid: "ember", end: "orange", midAt: 0.7 }, speed: 0.9, particleCount: 18, opacity: 0.75,
  });
  const flueCool = flowRibbon({
    curves: [[
      [0.88, 0.2, 0.46], [0.7, 0.1, 0.5], [0.0, 0.1, 0.58], [-0.42, 0.1, 0.56],
      [-0.58, 0.12, 0.2], [-0.66, 0.14, -0.15], [-0.76, 0.26, -0.32], [-0.88, 0.5, -0.5], [-0.9, 1.3, -0.5], [-0.9, 2.15, -0.5], [-0.86, 2.6, -0.5],
    ]],
    radius: 0.03, color: "gold", colorStops: { start: "orange", mid: "gold", end: "gold", midAt: 0.3 }, speed: 0.8, particleCount: 18, opacity: 0.7,
  });
  const flueGroup = new THREE.Group(); flueGroup.add(flueHot.group, flueCool.group);
  stage.registerPart("flue_flow", flueGroup, { anchor: [-0.86, 2.5, -0.5], accent: "ember" });

  let t = 0;
  return {
    engineKind: "A",
    getRegisteredIds() { return stage.getRegisteredIds(); },
    getCameraPresets() { return stage.getCameraPresets(); },
    setFocus(ids, accents) { stage.setFocus(ids ?? null, accents || undefined); },
    setReveal(ids) { stage.setReveal(ids ?? null); },
    setCamera(preset, zoom) { stage.goToCamera(preset || "hero", zoom); },
    resetCamera() { stage.resetCamera(); },
    setTheme(theme) { stage.setTheme(theme === "dark" ? "dark" : "light"); },
    resize() { stage.resize(); },
    getCalloutPos(id) { return stage.projectAnchor(id); },
    update(dt, sim = {}) {
      const d = Number.isFinite(dt) ? Math.max(0, Math.min(dt, 0.1)) : 0.016;
      t += d;
      const flame = Number(sim.flameNorm ?? 1), blow = Number(sim.blowerNorm ?? 1), wet = Number(sim.condensateLph ?? 2.6) > 0;
      wheel.rotation.z -= d * (2.2 + 7.5 * blow);
      flames.forEach((g) => {
        const k = flame * (0.92 + 0.1 * Math.sin(t * 13 + g.userData.phase));
        g.visible = flame > 0.02;
        g.scale.set(0.45 + 0.75 * k, 0.8 + 0.25 * k, 0.8 + 0.25 * k);
      });
      lamp.visible = Boolean(sim.limitOpen);
      [airCold, airWarm].forEach((r) => r.update(d, { speedScale: 0.35 + 1.0 * blow, opacityScale: 0.65 + 0.45 * blow }));
      [flueHot, flueCool].forEach((r) => r.update(d, { speedScale: 0.4 + 0.9 * flame, opacityScale: flame > 0.02 ? 0.55 + 0.6 * flame : 0.04 }));
      intakeAir.update(d, { speedScale: 0.4 + 0.8 * flame, opacityScale: flame > 0.02 ? 1 : 0.1 });
      drip.update(d, { speedScale: 0.8, opacityScale: wet ? 1 : 0.04 });
      stage.render(d);
    },
  };
}

globalThis.STUDIO_SCENE = { mount };
