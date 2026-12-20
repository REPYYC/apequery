import * as THREE from "three";
import { baseMount, bladeRing, createStudioStage, cutawayCylinder, finArray, flowRibbon, pipe } from "lesson-engine";
import { FLOW, clay, glow, plate, rod, sceneHandle, solid } from "../_shared/scene-kit.mjs";

/**
 * Heat pump water heater: an insulated storage tank with a small heat pump on top. The tank is drawn with its
 * front cut open and the top unit with its cover off.
 *
 * VERIFIED_ARCHITECTURE (one common integrated layout; makers differ in detail, see the Evidence limits):
 *   - Layers of the tank, outside to inside: thin sheet-metal jacket, foam insulation, the condenser coil,
 *     the steel tank, water. The jacket and foam are cut back further than the steel, so a band of bare tank
 *     shows on each side with the coil wrapped around it.
 *   - Refrigerant loop, in the order the refrigerant travels:
 *       compressor (top unit, at the back) -> hot gas line down the left side of the tank, which bends into the
 *       top turn of the condenser coil on the bare band of tank at the left ->
 *       condenser coil, wrapped around the lower part of the tank from top to bottom, winding from the left band
 *       toward the front, round the right side and the back, eleven and a bit turns ->
 *       liquid line up the right side of the tank -> expansion valve (top unit, front right) ->
 *       evaporator, a finned coil standing on the right of the top unit -> suction line -> compressor.
 *   - Air path through the top unit: room air enters through the louvres on the right, crosses the evaporator,
 *     and the fan on the left blows it back into the room, cooler and drier. The fan sits after the coil and
 *     pulls air through it.
 *   - Water that condenses on the evaporator drips into a pan under it, leaves through a spout in the housing
 *     wall, and runs down a tube on the outside of the jacket to a floor drain.
 *   - Water path: cold water arrives at the top right and a dip tube carries it down inside the tank to near
 *     the bottom. Hot water leaves through a short fitting at the top left. Both pipes pass up through the top unit
 *     and are drawn cut off a little above it; the cut face shows the water inside. The house plumbing they join
 *     is not drawn.
 *   - The backup electric element enters through a flange low on the right side of the tank, below the coil.
 *   - Not drawn: the relief valve, the drain valve, the anode rod, the controls and the wiring.
 *   - Canonical numbers used by the model: heat pump 0.5 kW of electricity, COP 3.0 in a 20 C room, tank set to
 *     55 C, backup element 4.5 kW, heat pump stops below a 7 C room, cold water in at 5 C. The element and the heat
 *     pump take turns; they never run together.
 *   - Colours: each flow keeps one colour family everywhere. Room air in is pale grey-blue and the cooled air out
 *     a deeper cool blue. The refrigerant never shares a hue with the air: hot gas red-pink, liquid amber, cold
 *     refrigerant in the evaporator and the suction line teal. These refrigerant and air colours are set in this
 *     file, not taken from the shared legend, so the two flows cannot be confused here. Tank water shades from
 *     blue (cold) at the bottom to red-orange (hot) at the top, inside the tank only; condensate is light blue.
 *
 * Coordinates: 1 unit is about 0.37 m. Y is up, the floor is at Y -1.75. The tank's centre line is the Y axis.
 * The camera sits on the +Z side and the cut faces it. Angles around the tank ("az") are measured from +Z toward +X,
 * so az 90 is the right side and az -90 the left. The top unit is drawn a little taller than scale so its parts show.
 */

const DEG = Math.PI / 180;
const FLOOR = -1.75;
const DECK = 0.85;          // top of the tank jacket, the floor of the heat pump unit
const UNIT_TOP = 2.3;
const PIPE_TOP = 2.36;        // the water pipes are drawn cut off here, a little above the top unit
const R_JACKET = 0.85;
const R_TANK = 0.72;        // steel tank, outside
const R_TANK_IN = 0.695;
const R_COIL = 0.745;       // centre line of the condenser tube
const R_LINE = 0.785;       // refrigerant lines running up and down beside the tank
const TANK_TOP = 0.7;       // top of the tank's straight wall
const TANK_BOT = -1.47;
const CUT_TANK = 50;        // half-width of the wedge cut from the steel tank, degrees
const CUT_JACKET = 105;     // half-width of the wedge cut from the jacket and insulation
const WATER_PHI = [100, 260]; // the water is drawn only behind the pipes, so they stay in clear view
const STRAW = 0xe9dcb4;     // insulation, so the layers of the wall can be told apart

const CX = 0.34, HX = -0.34, PZ = 0.02;   // cold and hot water connections
const EV = { x: 0.54, z: -0.08, turn: 10 }; // evaporator: centre and the angle it is turned through
const EV_ROWS = [1.13, 1.35, 1.57, 1.79, 2.01];
const FAN_AZ = -68, FAN_Y = 1.6;
const CMP = { x: 0.06, z: -0.48 };          // compressor
const VALVE_AZ = 57;                        // expansion valve and the liquid line below it
const HOT_AZ = -100;                        // hot gas line, down through the top unit and the deck
const COIL_AZ0 = -88;                       // where the hot gas line joins the top of the condenser coil
const DRAIN_AZ = 120;
const LOUVRE_AZ = 86;                       // the louvre panel left in place runs from here round to the back wall
const EL_AZ = 70, EL_Y = -1.3;              // backup element

const COIL_TOP = 0.15, COIL_BOT = -1.1;
const COIL_TURNS = 11 + (((VALVE_AZ - COIL_AZ0) % 360) + 360) % 360 / 360; // ends below the liquid line
const COIL_PITCH = (COIL_TOP - COIL_BOT) / COIL_TURNS;

// camera positions: looking from azimuth `az` and elevation `el` toward `target`
const view = (az, el, target, zoom = 1) => ({
  position: [target[0] + 10 * Math.sin(az * DEG) * Math.cos(el * DEG), target[1] + 10 * Math.sin(el * DEG), target[2] + 10 * Math.cos(az * DEG) * Math.cos(el * DEG)],
  target, zoom,
});
const CAMERA_PRESETS = {
  hero: view(-16, 15, [0, 0.12, 0]),
  air: view(-8, 20, [0, 0.12, 0]),
  compressor: view(2, 31, [0, 0.12, 0]),
  condenser: view(-36, 12, [-0.05, 0.12, 0]),
  drain: view(16, 15, [0.08, 0.12, 0]),
  tryit: view(14, 14, [0.05, 0.12, 0]),
};

// a point at angle az around the tank, r from its centre line, at height y
const pol = (az, r, y) => [r * Math.sin(az * DEG), y, r * Math.cos(az * DEG)];

// part of a hollow cylinder standing on the Y axis from y0 upward, solid from angle az0 round to az1
function arc(y0, h, rO, rI, az0, az1, o = {}) {
  const full = az1 - az0 >= 359.9;
  return cutawayCylinder({
    axis: "y", x0: y0, length: h, rOuter: rO, rInner: rI, rOuterEnd: o.rOuterEnd, rInnerEnd: o.rInnerEnd,
    openDeg: full ? 0 : 360 - (az1 - az0), startDeg: full ? 0 : 60 - az1,
    tone: o.tone ?? "clayLight", segments: o.segments ?? 72, metalness: o.metalness, roughness: o.roughness,
  });
}

// wraps parts built along the X axis so that +X points outward at angle az
function radial(az, ...parts) {
  const g = new THREE.Group();
  g.add(...parts);
  g.rotation.y = (az - 90) * DEG;
  return g;
}

// a closed outline in (radius, height) swept around the Y axis from angle phi0 to phi1, with flat end faces
function sweep(profile, phi0, phi1, mat) {
  const g = new THREE.Group();
  const pts = profile.map(([r, y]) => new THREE.Vector2(r, y));
  pts.push(pts[0].clone());
  g.add(new THREE.Mesh(new THREE.LatheGeometry(pts, 56, phi0 * DEG, (phi1 - phi0) * DEG), mat));
  const shape = new THREE.Shape(profile.map(([r, y]) => new THREE.Vector2(r, y)));
  for (const phi of [phi0, phi1]) {
    const cap = new THREE.Mesh(new THREE.ShapeGeometry(shape), mat);
    cap.rotation.y = (phi - 90) * DEG;
    g.add(cap);
  }
  g.traverse((m) => { if (m.isMesh) m.receiveShadow = true; });
  return g;
}

const span = (r0, r1, n) => Array.from({ length: n + 1 }, (_, i) => r0 + ((r1 - r0) * i) / n);
const dome = (r) => Math.cos((Math.PI / 2) * Math.min(1, Math.max(0, r / R_TANK_IN)));
const domeBottom = (r) => TANK_BOT + 0.08 * dome(r); // tank bottom: lowest at the wall, dished up in the middle
const domeTop = (r) => TANK_TOP + 0.1 * dome(r);     // tank top
const headProfile = (f, t) => [...span(0.001, R_TANK_IN, 14).map((r) => [r, f(r) - t]), ...span(R_TANK_IN, 0.001, 14).map((r) => [r, f(r)])];

// the condenser coil is one long helix: s counts turns from the top, where the hot gas enters
const coilAt = (s, r = R_COIL) => pol(COIL_AZ0 + 360 * s, r, COIL_TOP - COIL_PITCH * s);
// angle of the coil at s, 0..360
const coilAz = (s) => (((COIL_AZ0 + 360 * s) % 360) + 360) % 360;
// the stretches of coil from s0 to s1 whose angle lies inside one of the ranges [a0, a1] (degrees, 0..360)
function coilSpans(s0, s1, ranges) {
  const out = [];
  const inside = (s) => ranges.some(([a0, a1]) => { const a = coilAz(s); return a >= a0 - 1e-6 && a <= a1 + 1e-6; });
  const step = 1 / 720;
  let start = null;
  for (let s = s0; s <= s1 + 1e-9; s += step) {
    const sc = Math.min(s, s1);
    if (inside(sc)) { if (start === null) start = sc; }
    else if (start !== null) { if (sc - step - start > 1e-4) out.push([start, sc - step]); start = null; }
  }
  if (start !== null && s1 - start > 1e-4) out.push([start, s1]);
  return out;
}
const coilRun = (s0, s1, r = R_COIL) => {
  const n = Math.max(2, Math.ceil((s1 - s0) * 28));
  return Array.from({ length: n + 1 }, (_, i) => coilAt(s0 + ((s1 - s0) * i) / n, r));
};

// evaporator-local (x across the coil, y up, z along it) to world
const evW = (lx, y, lz) => {
  const c = Math.cos(EV.turn * DEG), s = Math.sin(EV.turn * DEG);
  return [EV.x + lx * c + lz * s, y, EV.z - lx * s + lz * c];
};

const copper = { metalness: 0.45, roughness: 0.4 };
const tube = (points, r = 0.024, tone = "clayMid", mat = copper) => pipe({ points, r, tone, flanges: false, tubularSegments: Math.max(24, points.length * 8), radialSegments: 16, ...mat }); // 16 sides: no edge line along every facet

// Local flow colours, so that air and refrigerant never share a hue (see the comment at the top).
const COL = {
  airIn: 0x9fb2c9,     // room air coming in: pale grey-blue
  airOut: 0x3d63e8,    // cooled air leaving: a deeper cool blue
  refHot: 0xff3d8b,    // refrigerant, hot gas: red-pink
  refLiquid: 0xffb21f, // refrigerant, warm liquid: amber
  refCold: 0x1fc9a6,   // refrigerant, cold and boiling, then cool gas back to the compressor: teal
};
const WATER_COLD = new THREE.Color(FLOW.coldWater);
const WATER_WARM = new THREE.Color(FLOW.warmWater);
const WATER_HOT = new THREE.Color(FLOW.hotWater);

// the cut-off top of a water pipe: the cut face, with the pipe wall as a darker ring and the water inside it
// shown in its flow colour
function cutEnd(x, hex) {
  const wall = rod(0.043, 0.008, [x, PIPE_TOP + 0.004, PZ], "y", "clayDark", { metalness: 0.3, roughness: 0.45 });
  const bore = glow(new THREE.CylinderGeometry(0.03, 0.03, 0.01, 20), hex);
  bore.position.set(x, PIPE_TOP + 0.006, PZ);
  return [wall, bore];
}

export function mount(canvas, ctx = {}) {
  const stage = createStudioStage(canvas, {
    theme: ctx.theme === "dark" ? "dark" : "light",
    frustumSize: 6.5,
    cameraPresets: CAMERA_PRESETS,
    initialCamera: "hero",
    pixelRatioCap: 2,
  });
  stage.root.add(baseMount({ y: FLOOR - 0.01, radius: 3.2 }));

  /* ---------------------------------------------------------------- jacket, insulation, base and deck */
  const jacket = new THREE.Group(); jacket.name = "part_jacket";
  jacket.add(arc(FLOOR, DECK - FLOOR, R_JACKET, R_JACKET - 0.015, CUT_JACKET, 360 - CUT_JACKET));               // sheet-metal jacket
  jacket.add(arc(FLOOR, 0.03, R_JACKET, 0, 0, 360, { tone: "clayMid" }));                                       // base pan
  jacket.add(arc(DECK - 0.02, 0.02, R_JACKET, 0, 0, 360, { tone: "clayMid" }));                                 // deck: the top of the tank, floor of the heat pump unit
  const foamSide = arc(FLOOR + 0.03, TANK_TOP - (FLOOR + 0.03), R_JACKET - 0.015, R_TANK + 0.002, CUT_JACKET, 360 - CUT_JACKET, { roughness: 0.95 });
  foamSide.userData.shellMesh.material.color.setHex(STRAW);
  const foamMat = clay("clayLight", { roughness: 0.95, side: THREE.DoubleSide });
  foamMat.color.setHex(STRAW);
  const foamTop = sweep(
    [...span(0.001, R_TANK_IN, 12).map((r) => [r, domeTop(r) + 0.004]), [R_JACKET - 0.015, TANK_TOP], [R_JACKET - 0.015, DECK - 0.02], [0.001, DECK - 0.02]],
    CUT_JACKET, 360 - CUT_JACKET, foamMat,
  );
  const foamBase = sweep(
    [[0.001, FLOOR + 0.03], [R_TANK_IN - 0.002, FLOOR + 0.03], ...span(R_TANK_IN - 0.002, 0.001, 12).map((r) => [r, domeBottom(r) - 0.03])],
    CUT_TANK, 360 - CUT_TANK, foamMat,
  );
  jacket.add(foamSide, foamTop, foamBase);
  // anchored on the right-hand cut edge of the jacket, so the Storage tank label sits clear of the tank to its right
  stage.registerPart("jacket", jacket, { anchor: pol(CUT_JACKET, R_JACKET - 0.007, -0.55), accent: "cobalt" });

  /* ---------------------------------------------------------------- steel tank */
  const tank = new THREE.Group(); tank.name = "part_tank";
  tank.add(arc(FLOOR + 0.03, TANK_TOP - (FLOOR + 0.03), R_TANK, R_TANK_IN, CUT_TANK, 360 - CUT_TANK, { tone: "clayDark", metalness: 0.25, roughness: 0.55 }));
  const steel = clay("clayDark", { metalness: 0.25, roughness: 0.55, side: THREE.DoubleSide });
  tank.add(sweep(headProfile(domeBottom, 0.025), CUT_TANK, 360 - CUT_TANK, steel));
  tank.add(sweep(headProfile(domeTop, 0.025), CUT_TANK, 360 - CUT_TANK, steel));
  // The inside of the tank takes no cast shadows: seen through the water when it is faded on other steps, the hard
  // shadow edge of the cut jacket read as a stepped notch in the water.
  tank.traverse((m) => { if (m.isMesh) m.receiveShadow = false; });
  stage.registerPart("tank", tank, { anchor: pol(-72, R_TANK + 0.004, 0.42), accent: "cobalt" });

  /* ---------------------------------------------------------------- water, one body with a smooth colour gradient */
  // The water is one set of surfaces (back wall, floor, top and the two cut faces) sharing one material. Its colour
  // is worked out per pixel from the height, so the change from cold to hot is a smooth band with no steps.
  const water = new THREE.Group(); water.name = "part_water";
  const WY0 = TANK_BOT, WY1 = TANK_TOP + 0.1;
  const RW = R_TANK_IN - 0.007, wSpan = (WATER_PHI[1] - WATER_PHI[0]) * DEG;
  const waterU = {
    uBand: { value: 0.12 }, uY0: { value: WY0 }, uY1: { value: WY1 },
    uCold: { value: WATER_COLD.clone() }, uWarm: { value: WATER_WARM.clone() }, uHot: { value: WATER_HOT.clone() },
  };
  // each surface gets its own material (the stage copies a material that several meshes share, and a copy loses
  // the shader change), but they all read the same uniforms
  const waterMat = () => {
    const m = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.3, metalness: 0.02, transparent: true, opacity: 0.66, depthWrite: true, side: THREE.DoubleSide });
    m.userData.isLiquid = true; m.userData.baseOpacity = 0.66; m.userData.baseTransparent = true;
    m.onBeforeCompile = (sh) => {
      Object.assign(sh.uniforms, waterU);
      sh.vertexShader = sh.vertexShader
        .replace("#include <common>", "#include <common>\nvarying float vWaterY;")
        .replace("#include <project_vertex>", "#include <project_vertex>\nvWaterY = (modelMatrix * vec4(transformed, 1.0)).y;");
      sh.fragmentShader = sh.fragmentShader
        .replace("#include <common>", `#include <common>
  varying float vWaterY;
  uniform float uBand, uY0, uY1;
  uniform vec3 uCold, uWarm, uHot;
  vec3 waterRamp(float y) {
    float h = clamp((y - uY0) / (uY1 - uY0), 0.0, 1.0);
    float s = smoothstep(0.0, 1.0, clamp((h - uBand) / 0.22, 0.0, 1.0));
    vec3 top = mix(uWarm, uHot, 0.75);
    return s < 0.5 ? mix(uCold, uWarm, s * 2.0) : mix(uWarm, top, (s - 0.5) * 2.0 * (0.75 + 0.25 * h));
  }`)
        .replace("#include <color_fragment>", "#include <color_fragment>\ndiffuseColor.rgb = waterRamp(vWaterY);")
        .replace("#include <emissivemap_fragment>", "#include <emissivemap_fragment>\ntotalEmissiveRadiance = diffuseColor.rgb * 0.2;");
    };
    m.customProgramCacheKey = () => "hpwh-water";
    return m;
  };
  const yLo = (r) => domeBottom(r) + 0.004, yHi = (r) => domeTop(r) - 0.03;
  const lathe = (pts) => new THREE.Mesh(new THREE.LatheGeometry(pts.map(([r, y]) => new THREE.Vector2(r, y)), 56, WATER_PHI[0] * DEG, wSpan), waterMat());
  const waterParts = [
    lathe([[RW, yLo(RW)], [RW, yHi(RW)]]),                       // against the back of the tank wall
    lathe(span(0.001, RW, 12).map((r) => [r, yLo(r)])),         // on the tank bottom
    lathe(span(RW, 0.001, 12).map((r) => [r, yHi(r)])),         // under the tank top
  ];
  const face = new THREE.Shape([...span(0.001, RW, 12).map((r) => new THREE.Vector2(r, yLo(r))), ...span(RW, 0.001, 12).map((r) => new THREE.Vector2(r, yHi(r)))]);
  for (const phi of WATER_PHI) { const c = new THREE.Mesh(new THREE.ShapeGeometry(face, 24), waterMat()); c.rotation.y = (phi - 90) * DEG; waterParts.push(c); }
  // the back surfaces first, then the cut faces over them, the same way every frame
  waterParts.forEach((m, i) => { m.renderOrder = i < 3 ? 2 : 3; m.userData.isLiquid = true; water.add(m); });
  stage.registerPart("water", water, { anchor: [-0.04, 0.3, 0.01], accent: "ember" });

  /* ---------------------------------------------------------------- cold inlet and dip tube */
  const coldInlet = new THREE.Group(); coldInlet.name = "part_cold_inlet";
  coldInlet.add(rod(0.06, 0.1, [CX, DECK + 0.05, PZ], "y", "clayDark"));                                         // fitting in the deck
  coldInlet.add(rod(0.042, PIPE_TOP - DECK, [CX, (PIPE_TOP + DECK) / 2, PZ], "y", "clayMid", { metalness: 0.3, roughness: 0.45 })); // supply pipe, up through the top unit
  coldInlet.add(...cutEnd(CX, FLOW.coldWater));
  // the cold water runs down beside the pipe from the cut face to the deck, and never past the cut face
  const coldDown = flowRibbon({ curves: [[[CX, PIPE_TOP - 0.03, PZ + 0.065], [CX, 2.2, PZ + 0.068], [CX, 2.0, PZ + 0.066], [CX, 1.8, PZ + 0.06]]], radius: 0.026, color: FLOW.coldWater, speed: 0.6, particleCount: 6, opacity: 0.85 });
  coldInlet.add(coldDown.group);
  stage.registerPart("cold_inlet", coldInlet, { anchor: [CX, 2.3, PZ + 0.045], accent: "cobalt" });

  const dipTube = new THREE.Group(); dipTube.name = "part_dip_tube";
  const DIP_BOT = -1.12;
  const dip = arc(DIP_BOT, DECK - DIP_BOT, 0.05, 0.036, 75, 285, { segments: 28 });
  dip.position.set(CX, 0, PZ);
  dipTube.add(dip);
  const coldTube = flowRibbon({ curves: [[[CX, 0.78, PZ + 0.02], [CX, 0.2, PZ], [CX, -0.5, PZ], [CX, -1.0, PZ], [CX, DIP_BOT - 0.02, PZ + 0.01]]], radius: 0.024, color: FLOW.coldWater, speed: 0.75, particleCount: 12, opacity: 0.9 });
  // out of the dip tube the cold water spreads across the bottom of the tank and stays low
  const coldSpread = flowRibbon({
    curves: [
      [[CX, DIP_BOT, PZ], [CX - 0.04, DIP_BOT - 0.1, 0.08], [0.15, DIP_BOT - 0.1, 0.2], [-0.12, DIP_BOT - 0.08, 0.22], [-0.38, DIP_BOT - 0.12, 0.14], [-0.55, DIP_BOT - 0.2, 0.04]],
      [[CX, DIP_BOT, PZ], [CX + 0.05, DIP_BOT - 0.1, 0.04], [0.52, DIP_BOT - 0.13, 0.05], [0.62, DIP_BOT - 0.1, 0.0]],
      [[CX, DIP_BOT, PZ], [CX - 0.05, DIP_BOT - 0.07, 0.05], [0.2, DIP_BOT + 0.0, 0.08], [0.1, DIP_BOT + 0.1, 0.08]],
    ],
    radius: 0.028, color: FLOW.coldWater, speed: 0.55, particleCount: 16, opacity: 0.85,
  });
  dipTube.add(coldTube.group, coldSpread.group);
  stage.registerPart("dip_tube", dipTube, { anchor: [CX + 0.03, -0.35, PZ + 0.035], accent: "cobalt" });

  /* ---------------------------------------------------------------- hot outlet */
  const hotOutlet = new THREE.Group(); hotOutlet.name = "part_hot_outlet";
  hotOutlet.add(rod(0.055, DECK + 0.1 - 0.66, [HX, (DECK + 0.1 + 0.66) / 2, PZ], "y", "clayDark"));             // fitting, reaching just under the tank top
  hotOutlet.add(rod(0.042, PIPE_TOP - DECK, [HX, (PIPE_TOP + DECK) / 2, PZ], "y", "clayMid", { metalness: 0.3, roughness: 0.45 }));
  // the hottest water gathers under the top of the tank and leaves through the outlet
  const hotGather = flowRibbon({
    curves: [
      [[0.2, 0.3, 0.16], [0.05, 0.46, 0.2], [-0.18, 0.56, 0.14], [HX + 0.04, 0.58, 0.07], [HX, 0.66, 0.04]],
      [[-0.58, 0.22, 0.03], [-0.56, 0.42, 0.04], [HX - 0.06, 0.55, 0.05], [HX, 0.66, 0.04]],
      [[-0.16, 0.14, 0.14], [-0.26, 0.36, 0.1], [HX + 0.02, 0.52, 0.06], [HX, 0.66, 0.04]],
    ],
    radius: 0.028, color: FLOW.hotWater, speed: 0.55, particleCount: 14, opacity: 0.9,
  });
  hotOutlet.add(...cutEnd(HX, FLOW.hotWater));
  const hotUp = flowRibbon({ curves: [[[HX, 1.8, PZ + 0.06], [HX, 2.0, PZ + 0.066], [HX, 2.2, PZ + 0.068], [HX, PIPE_TOP - 0.03, PZ + 0.065]]], radius: 0.026, color: FLOW.hotWater, speed: 0.6, particleCount: 6, opacity: 0.9 });
  hotOutlet.add(hotGather.group, hotUp.group);
  stage.registerPart("hot_outlet", hotOutlet, { anchor: [HX, 2.3, PZ + 0.045], accent: "ember" });

  /* ---------------------------------------------------------------- water warmed by the tank wall, rising */
  const riseGroup = new THREE.Group(); riseGroup.name = "part_convection";
  const rising = flowRibbon({
    curves: [
      [[0.55, -0.95, 0.2], [0.54, -0.5, 0.22], [0.5, 0.0, 0.22], [0.42, 0.34, 0.2]],
      [[0.08, -1.0, 0.1], [0.06, -0.5, 0.12], [0.04, 0.0, 0.12], [0.02, 0.3, 0.12]],
    ],
    radius: 0.026, color: FLOW.hotWater, colorStops: { start: FLOW.coldWater, mid: FLOW.warmWater, end: FLOW.hotWater, midAt: 0.45 }, speed: 0.3, particleCount: 14, opacity: 0.7,
  });
  riseGroup.add(rising.group);
  stage.registerPart("convection", riseGroup, { anchor: [0.54, -0.4, 0.22], accent: "ember" });

  /* ---------------------------------------------------------------- top unit housing: back wall and inlet louvres (the cover is off) */
  const housing = new THREE.Group(); housing.name = "part_housing";
  const UH = UNIT_TOP - DECK;
  housing.add(arc(DECK, UH, R_JACKET, R_JACKET - 0.02, 128, 360 - CUT_JACKET));                                  // back wall
  housing.add(arc(DECK, 0.2, R_JACKET, R_JACKET - 0.02, LOUVRE_AZ, 128));                                       // solid strip under the louvres
  housing.add(arc(UNIT_TOP - 0.12, 0.12, R_JACKET, R_JACKET - 0.02, LOUVRE_AZ, 128));                                  // strip above them
  for (let y = DECK + 0.25; y < UNIT_TOP - 0.2; y += 0.105) {
    housing.add(arc(y, 0.05, R_JACKET + 0.015, R_JACKET - 0.012, LOUVRE_AZ, 128, { rOuterEnd: R_JACKET - 0.012, rInnerEnd: R_JACKET - 0.04, tone: "clayMid", segments: 24 })); // louvre slat
  }
  housing.add(rod(0.016, UH, pol(LOUVRE_AZ, R_JACKET - 0.01, DECK + UH / 2), "y", "clayDark"));                         // front post of the louvre panel
  stage.registerPart("housing", housing, { anchor: pol(180, R_JACKET - 0.02, 2.05), accent: "cobalt" });

  /* ---------------------------------------------------------------- evaporator: finned coil, with a drain pan under it */
  const evaporator = new THREE.Group(); evaporator.name = "part_evaporator";
  const evap = new THREE.Group();
  const fins = finArray({ count: 41, spacing: 0.02, w: 0.12, h: 1.1, d: 0.011, axis: "z", tone: "clayLight" });
  fins.position.set(0, 1.57, 0);
  evap.add(fins);
  EV_ROWS.forEach((y) => evap.add(rod(0.022, 0.86, [0, y, 0], "z", "clayMid", copper)));
  const bend = (y, side) => {
    const m = solid(new THREE.TorusGeometry(0.11, 0.022, 10, 18, Math.PI).rotateZ(Math.PI / 2).rotateY(side * Math.PI / 2), "clayMid", copper);
    m.position.set(0, y, side * 0.43);
    return m;
  };
  evap.add(bend(1.24, -1), bend(1.68, -1), bend(1.46, 1), bend(1.9, 1));                                        // return bends: back, back, front, front
  [-0.42, 0.42].forEach((z) => evap.add(plate(0.14, 1.1, 0.014, [0, 1.57, z], "clayDark")));                    // end plates
  evap.add(plate(0.26, 0.02, 0.9, [0, 0.96, 0], "clayMid"));                                                    // drain pan
  [-0.12, 0.12].forEach((x) => evap.add(plate(0.02, 0.08, 0.9, [x, 0.99, 0], "clayMid")));
  [-0.44, 0.44].forEach((z) => evap.add(plate(0.26, 0.08, 0.02, [0, 0.99, z], "clayMid")));
  [-0.3, 0.3].forEach((z) => evap.add(plate(0.2, 0.1, 0.05, [0, 0.9, z], "clayDark")));                         // pan feet
  evap.rotation.y = EV.turn * DEG;
  evap.position.set(EV.x, 0, EV.z);
  evaporator.add(evap);
  stage.registerPart("evaporator", evaporator, { anchor: evW(-0.066, 1.08, 0.24), accent: "cobalt" });

  /* ---------------------------------------------------------------- fan: pulls room air through the evaporator and blows it out */
  const fan = new THREE.Group(); fan.name = "part_fan";
  const fanRing = cutawayCylinder({ axis: "x", x0: 0.48, length: 0.16, rOuter: 0.3, rInner: 0.278, openDeg: 0, tone: "clayMid", segments: 56 });
  const fanWheel = bladeRing({ rHub: 0.075, rTip: 0.265, blades: 5, chord: 0.17, pitchDeg: 32, twistDeg: 18, hubLength: 0.1, x: 0.57, tone: "clayLight", hubTone: "graphite" });
  const fanBody = radial(FAN_AZ,
    fanRing, fanWheel,
    rod(0.07, 0.14, [0.47, 0, 0], "x", "graphite", { metalness: 0.3, roughness: 0.5 }),                         // motor
    plate(0.02, 0.57, 0.03, [0.49, 0, 0], "clayDark"), plate(0.02, 0.03, 0.57, [0.49, 0, 0], "clayDark"),       // motor bracket
    plate(0.16, FAN_Y - 0.29 - DECK, 0.22, [0.56, -(0.29 + (FAN_Y - 0.29 - DECK) / 2), 0], "clayDark"),         // stand
  );
  fanBody.position.y = FAN_Y;
  fan.add(fanBody);
  stage.registerPart("fan", fan, { anchor: pol(FAN_AZ, 0.64, FAN_Y + 0.3), accent: "orange" });

  /* ---------------------------------------------------------------- compressor */
  const compressor = new THREE.Group(); compressor.name = "part_compressor";
  compressor.add(rod(0.21, 0.04, [CMP.x, DECK + 0.02, CMP.z], "y", "clayDark"));                                 // base plate
  compressor.add(rod(0.18, 0.72, [CMP.x, DECK + 0.4, CMP.z], "y", "graphite", { metalness: 0.3, roughness: 0.5 })); // shell
  const cap = solid(new THREE.SphereGeometry(0.18, 28, 14, 0, Math.PI * 2, 0, Math.PI / 2).scale(1, 0.5, 1), "graphite", { metalness: 0.3, roughness: 0.5 });
  cap.position.set(CMP.x, DECK + 0.76, CMP.z);
  compressor.add(cap);
  compressor.add(rod(0.186, 0.03, [CMP.x, DECK + 0.5, CMP.z], "y", "clayDark"));                                 // weld seam
  compressor.add(plate(0.13, 0.15, 0.05, [CMP.x - 0.03, DECK + 0.3, CMP.z + 0.185], "clayMid"));                 // terminal cover
  compressor.add(rod(0.034, 0.05, [CMP.x + 0.08, DECK + 0.85, CMP.z - 0.02], "y", "clayDark"));                 // discharge fitting, on top
  const suctionPort = radial(102, rod(0.034, 0.05, [0.19, 0, 0], "x", "clayDark"));                              // suction fitting, on the side
  suctionPort.position.set(CMP.x, 1.45, CMP.z);
  compressor.add(suctionPort);
  stage.registerPart("compressor", compressor, { anchor: [CMP.x, DECK + 0.8, CMP.z + 0.06], accent: "orange" });

  /* ---------------------------------------------------------------- refrigerant: hot gas line, compressor to condenser */
  const HOT_LINE = [
    [CMP.x + 0.08, DECK + 0.87, CMP.z - 0.02], [CMP.x + 0.08, 1.78, CMP.z - 0.02], [CMP.x + 0.05, 1.82, CMP.z - 0.14], [-0.12, 1.84, -0.68], [-0.42, 1.84, -0.66],
    [-0.66, 1.84, -0.42], [-0.76, 1.83, -0.2], pol(HOT_AZ, R_LINE, 1.7), pol(HOT_AZ, R_LINE, 1.3), pol(HOT_AZ, R_LINE, DECK), pol(HOT_AZ, R_LINE, 0.55),
    pol(HOT_AZ, R_LINE - 0.01, 0.36), pol(HOT_AZ + 2, R_COIL + 0.015, 0.24), pol(HOT_AZ + 6, R_COIL, 0.175), coilAt(0), coilAt(0.02),
  ];
  const refHot = new THREE.Group(); refHot.name = "part_ref_hot";
  refHot.add(tube(HOT_LINE));
  refHot.add(rod(0.05, 0.04, pol(HOT_AZ, R_LINE, DECK + 0.005), "y", "clayDark"));                               // grommet in the deck
  const out = (p, k) => { const r = Math.hypot(p[0], p[2]) || 1; return [p[0] * (1 + k / r), p[1], p[2] * (1 + k / r)]; };
  const hotGas = flowRibbon({ curves: [[...HOT_LINE.slice(0, 7).map(([x, y, z]) => [x, y + 0.045, z + 0.03]), ...HOT_LINE.slice(7).map((p) => out(p, 0.045))]], radius: 0.03, color: COL.refHot, speed: 0.8, particleCount: 20, opacity: 0.9 });
  refHot.add(hotGas.group);
  stage.registerPart("ref_hot", refHot, { anchor: pol(HOT_AZ + 6, R_LINE + 0.02, 0.55), accent: "ember" });

  /* ---------------------------------------------------------------- condenser coil, wrapped around the tank */
  const condenser = new THREE.Group(); condenser.name = "part_condenser";
  // the tube is drawn everywhere except across the front, where the tank is cut away
  coilSpans(0, COIL_TURNS, [[CUT_TANK, 360 - CUT_TANK]]).forEach(([s0, s1]) => condenser.add(tube(coilRun(s0, s1), 0.026, "clayLight", { metalness: 0.15, roughness: 0.5 })));
  // the refrigerant gives up its heat on the way round: hot gas in the upper turns, liquid in the lower turns.
  // The ribbons run just outside the tube on the two bare bands of tank, where the camera sees them.
  const R_RIB = R_COIL + 0.036;
  const BANDS = [[CUT_TANK, CUT_JACKET], [360 - CUT_JACKET, 360 - CUT_TANK]];
  const SPLIT = 6;
  const bandCurves = (s0, s1) => coilSpans(s0, s1, BANDS).map(([a, b]) => coilRun(a, b, R_RIB));
  const coilFlows = [
    flowRibbon({ curves: bandCurves(0, SPLIT), radius: 0.018, color: COL.refHot, speed: 0.9, particleCount: 22, opacity: 0.85 }),
    flowRibbon({ curves: bandCurves(SPLIT, COIL_TURNS), radius: 0.018, color: COL.refLiquid, speed: 0.9, particleCount: 22, opacity: 0.85 }),
  ];
  coilFlows.forEach((f) => condenser.add(f.group));
  stage.registerPart("condenser", condenser, { anchor: coilAt(5 + 36 / 360, R_COIL + 0.026), accent: "ember" });

  /* ---------------------------------------------------------------- refrigerant: liquid line, condenser to expansion valve */
  const VALVE = pol(VALVE_AZ, R_LINE, 1.13);
  const LIQUID_LINE = [coilAt(COIL_TURNS), pol(VALVE_AZ, R_LINE - 0.015, COIL_BOT + 0.05), pol(VALVE_AZ, R_LINE, COIL_BOT + 0.16), pol(VALVE_AZ, R_LINE, -0.5), pol(VALVE_AZ, R_LINE, 0.2), pol(VALVE_AZ, R_LINE, DECK), pol(VALVE_AZ, R_LINE, 1.08)];
  const refLiquid = new THREE.Group(); refLiquid.name = "part_ref_liquid";
  refLiquid.add(tube(LIQUID_LINE));
  refLiquid.add(rod(0.05, 0.04, pol(VALVE_AZ, R_LINE, DECK + 0.005), "y", "clayDark"));                          // grommet in the deck
  const liquid = flowRibbon({ curves: [LIQUID_LINE.map((p) => out(p, 0.045))], radius: 0.03, color: COL.refLiquid, speed: 0.6, particleCount: 14, opacity: 0.9 });
  refLiquid.add(liquid.group);
  stage.registerPart("ref_liquid", refLiquid, { anchor: pol(VALVE_AZ, R_LINE + 0.024, 0.45), accent: "teal" });

  /* ---------------------------------------------------------------- expansion valve */
  const expansion = new THREE.Group(); expansion.name = "part_expansion";
  expansion.add(rod(0.055, 0.15, [VALVE[0], 1.14, VALVE[2]], "y", "clayDark", { metalness: 0.4, roughness: 0.4 })); // valve body
  expansion.add(rod(0.075, 0.035, [VALVE[0], 1.235, VALVE[2]], "y", "clayLight", { metalness: 0.4, roughness: 0.4 })); // round head
  expansion.add(tube([[VALVE[0], EV_ROWS[0], VALVE[2]], evW(0.01, EV_ROWS[0], 0.47), evW(0, EV_ROWS[0], 0.4)], 0.022));        // into the bottom row of the evaporator
  stage.registerPart("expansion", expansion, { anchor: [VALVE[0] - 0.02, 1.255, VALVE[2] + 0.03], accent: "gold" });

  /* ---------------------------------------------------------------- refrigerant: through the evaporator and back to the compressor */
  const refCool = new THREE.Group(); refCool.name = "part_ref_cool";
  const SUCTION = [evW(0, EV_ROWS[4], -0.42), evW(0, EV_ROWS[4] + 0.03, -0.5), [0.42, 2.02, -0.62], [0.33, 1.86, -0.6], [0.27, 1.6, -0.54], [CMP.x + 0.21, 1.45, CMP.z - 0.045]];
  refCool.add(tube(SUCTION));
  // inside the evaporator the cold refrigerant boils, row by row; drawn on the face of the coil that the camera sees
  const FX = -0.085;
  const boil = flowRibbon({
    curves: [[
      [VALVE[0] - 0.03, EV_ROWS[0], VALVE[2] + 0.02], evW(FX, EV_ROWS[0], 0.4), evW(FX, EV_ROWS[0], -0.4), evW(FX, 1.24, -0.46), evW(FX, EV_ROWS[1], -0.4),
      evW(FX, EV_ROWS[1], 0.4), evW(FX, 1.46, 0.46), evW(FX, EV_ROWS[2], 0.4), evW(FX, EV_ROWS[2], -0.4), evW(FX, 1.68, -0.46), evW(FX, EV_ROWS[3], -0.4),
      evW(FX, EV_ROWS[3], 0.4), evW(FX, 1.9, 0.46), evW(FX, EV_ROWS[4], 0.4), evW(FX, EV_ROWS[4], -0.4),
    ]],
    radius: 0.022, color: COL.refCold, speed: 0.5, particleCount: 26, opacity: 0.85,
  });
  const coolGas = flowRibbon({ curves: [SUCTION.map(([x, y, z]) => [x - 0.02, y + 0.02, z + 0.045])], radius: 0.03, color: COL.refCold, speed: 0.8, particleCount: 8, opacity: 0.9 });
  refCool.add(boil.group, coolGas.group);
  stage.registerPart("ref_cool", refCool, { anchor: [0.3, 1.74, -0.53], accent: "cobalt" });

  /* ---------------------------------------------------------------- condensate: pan spout, tube down the outside, floor drain */
  const condensate = new THREE.Group(); condensate.name = "part_condensate";
  const SPOUT = evW(0.13, 0.975, -0.28);
  const SPOUT_AZ = Math.atan2(SPOUT[0], SPOUT[2]) / DEG;
  const DRAIN = [
    SPOUT, pol(SPOUT_AZ, R_JACKET - 0.03, 0.972), pol(SPOUT_AZ, R_JACKET + 0.03, 0.965), pol(SPOUT_AZ - 0.5, R_JACKET + 0.06, 0.9), pol(DRAIN_AZ, R_JACKET + 0.045, 0.7),
    pol(DRAIN_AZ, R_JACKET + 0.04, 0.2), pol(DRAIN_AZ, R_JACKET + 0.04, -0.6), pol(DRAIN_AZ, R_JACKET + 0.04, -1.4), pol(DRAIN_AZ, R_JACKET + 0.07, -1.6), pol(DRAIN_AZ, R_JACKET + 0.17, FLOOR + 0.04),
  ];
  condensate.add(pipe({ points: DRAIN, r: 0.03, tone: "clayLight", flanges: false, tubularSegments: 90, roughness: 0.4 }));
  condensate.add(radial(SPOUT_AZ, rod(0.052, 0.06, [R_JACKET - 0.01, 0.968, 0], "x", "clayDark")));              // grommet where the tube leaves the housing
  [0.1, -1.0].forEach((y) => condensate.add(radial(DRAIN_AZ, plate(0.07, 0.035, 0.1, [R_JACKET + 0.03, y, 0], "clayDark")))); // clips on the jacket
  condensate.add(rod(0.15, 0.03, pol(DRAIN_AZ, R_JACKET + 0.19, FLOOR + 0.006), "y", "clayMid"));                // floor drain
  condensate.add(rod(0.1, 0.034, pol(DRAIN_AZ, R_JACKET + 0.19, FLOOR + 0.006), "y", "graphite"));
  const drip = flowRibbon({
    curves: [[evW(0, 0.985, 0.36), evW(0.02, 0.985, 0.0), evW(0.08, 0.98, -0.24), ...DRAIN.slice(1).map((p) => out(p, 0.04))]],
    radius: 0.02, color: FLOW.drain, speed: 0.45, particleCount: 18, opacity: 0.9,
  });
  condensate.add(drip.group);
  stage.registerPart("condensate", condensate, { anchor: pol(DRAIN_AZ - 2, R_JACKET + 0.07, -0.2), accent: "teal" });

  /* ---------------------------------------------------------------- backup electric element */
  const element = new THREE.Group(); element.name = "part_element";
  const loopGeo = () => new THREE.TorusGeometry(0.045, 0.024, 8, 14, Math.PI).rotateZ(Math.PI / 2);
  const elBend = solid(loopGeo(), "clayDark", { metalness: 0.4 });
  elBend.position.set(0.1, 0, 0);
  const hot = [];
  const hotRod = (y) => { const m = glow(new THREE.CylinderGeometry(0.029, 0.029, 0.58, 14).rotateZ(Math.PI / 2), 0xff5a2a, 0.95); m.position.set(0.39, y, 0); hot.push(m); return m; };
  const hotBend = glow(new THREE.TorusGeometry(0.045, 0.029, 8, 14, Math.PI).rotateZ(Math.PI / 2), 0xff5a2a, 0.95);
  hotBend.position.set(0.1, 0, 0); hot.push(hotBend);
  const elBody = radial(EL_AZ,
    rod(0.024, 0.6, [0.4, 0.045, 0], "x", "clayDark", { metalness: 0.4 }), rod(0.024, 0.6, [0.4, -0.045, 0], "x", "clayDark", { metalness: 0.4 }), elBend,
    hotRod(0.045), hotRod(-0.045), hotBend,
    rod(0.085, 0.05, [R_TANK + 0.02, 0, 0], "x", "clayDark", { metalness: 0.3 }),                                // flange bolted to the tank
    plate(0.05, 0.2, 0.17, [R_TANK + 0.065, 0, 0], "clayMid"),                                                   // terminal cover
  );
  elBody.position.y = EL_Y;
  element.add(elBody);
  stage.registerPart("element", element, { anchor: pol(EL_AZ - 4, R_TANK + 0.07, EL_Y), accent: "ember" });

  /* ---------------------------------------------------------------- room air: in through the louvres, across the evaporator, out past the fan */
  const airFlow = new THREE.Group(); airFlow.name = "part_air_flow";
  const AIR = [[1.3, -0.2], [1.3, 0.22], [1.9, -0.2], [1.9, 0.22], [1.6, 0.0]];
  const airIn = flowRibbon({
    curves: AIR.map(([y, lz]) => [evW(1.15, y + 0.05 * (y - 1.6), lz * 1.6 - 0.1), evW(0.75, y + 0.03 * (y - 1.6), lz * 1.3 - 0.06), evW(0.4, y, lz), evW(0.12, y, lz), evW(0, y, lz)]),
    radius: 0.04, color: COL.airIn, speed: 0.7, particleCount: 20, opacity: 0.7,
  });
  const fanIn = pol(FAN_AZ, 0.4, FAN_Y), fanOut = pol(FAN_AZ, 0.7, FAN_Y);
  const airOut = flowRibbon({
    curves: AIR.map(([y, lz], i) => {
      const dy = (y - FAN_Y) * 0.4, side = lz * 0.5;
      const sideways = (p, k) => [p[0] + k * Math.cos(FAN_AZ * DEG), p[1], p[2] - k * Math.sin(FAN_AZ * DEG)];
      return [evW(0, y, lz), evW(-0.2, y, lz), [0.02 + lz * 0.2, FAN_Y + dy * 1.6, 0.12 + lz * 0.5], sideways([fanIn[0], FAN_Y + dy, fanIn[2]], side), sideways([fanOut[0], FAN_Y + dy, fanOut[2]], side),
        sideways(pol(FAN_AZ, 1.15, FAN_Y + dy * 1.15 - 0.02), side * 1.6), sideways(pol(FAN_AZ + (i % 2 ? 3 : -3), 1.65, FAN_Y + dy * 1.3 - 0.08), side * 2.2)];
    }),
    radius: 0.04, color: COL.airOut, colorStops: { start: COL.airIn, mid: COL.airOut, end: COL.airOut, midAt: 0.18 }, speed: 0.7, particleCount: 26, opacity: 0.7,
  });
  airFlow.add(airIn.group, airOut.group);
  stage.registerPart("air_flow", airFlow, { anchor: pol(FAN_AZ, 1.2, FAN_Y - 0.02), accent: "cobalt" });

  let spin = 1, heat = 0, band = 0.12;
  return sceneHandle(stage, (d, sim, t) => {
    const running = Number(sim.fanNorm ?? 1) > 0.5;          // the heat pump: compressor and fan
    const elementLevel = Number(sim.elementNorm ?? 0);        // 0 off, 0.4..1 for the share of the hour it runs
    const flow = Number(sim.flowNorm ?? 0.19), behind = Number(sim.behindNorm ?? 0);
    const wet = Number(sim.waterLph ?? 0.21) > 0;

    // the fan runs down and stops when the heat pump stops
    spin += ((running ? 1 : 0) - spin) * Math.min(1, d * 2.2);
    fanWheel.rotation.x += d * 16 * spin;

    // the element glows when it is on, brighter the more of the hour it runs
    heat += (elementLevel - heat) * Math.min(1, d * 3);
    hot.forEach((m) => { m.visible = heat > 0.03; m.material.opacity = Math.min(0.95, heat * (0.85 + 0.1 * Math.sin(t * 5))); });

    // the water: cool at the bottom, hot above, with a soft band between.
    // When the heaters fall behind, the cold water climbs up the tank.
    band += (0.12 + 0.6 * behind - band) * Math.min(1, d * 1.5);
    waterU.uBand.value = band;

    const air = { speedScale: 0.25 + 0.95 * spin, opacityScale: 0.04 + 0.96 * spin };
    airIn.update(d, air); airOut.update(d, air);
    const ref = { speedScale: running ? 1 : 0.2, opacityScale: running ? 1 : 0.04 };
    [hotGas, liquid, boil, coolGas, ...coilFlows].forEach((r) => r.update(d, ref));
    drip.update(d, { speedScale: 0.8, opacityScale: running && wet ? 1 : 0.04 });
    const waterOpts = { speedScale: 0.5 + 1.6 * flow, opacityScale: 0.8 + 0.3 * flow };
    [coldDown, coldTube, coldSpread, hotGather, hotUp].forEach((r) => r.update(d, waterOpts));
    rising.update(d, { speedScale: 0.6 + 1.2 * flow, opacityScale: running || elementLevel > 0 ? 1 : 0.05 });
  });
}

globalThis.STUDIO_SCENE = { mount };
