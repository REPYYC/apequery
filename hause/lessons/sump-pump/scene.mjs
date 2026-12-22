import * as THREE from "three";
import { addArchitecturalEdges, baseMount, buildGlassVesselGeometry, createStudioStage, flowRibbon, liquidVolume, pipe } from "lesson-engine";
import { FLOW, glow, plate, rod, sceneHandle, solid } from "../_shared/scene-kit.mjs";

/**
 * Basement sump pit and submersible sump pump, drawn as a section through the basement floor, the foundation
 * wall and the ground outside. Everything in front of the cut plane is removed, so the ground, the wall and
 * the pit liner show as cut faces and the equipment in the pit shows whole.
 *
 * VERIFIED_ARCHITECTURE (one common layout; builders and makers differ, see the Evidence limits):
 *   - Water path: rain and snowmelt soak down beside the foundation wall -> gravel -> weeping tile (a perforated
 *     drain pipe laid beside the footing) -> a solid pipe under the footing -> through the side of the pit liner
 *     -> the pit -> the pump -> up the discharge pipe -> through the check valve -> out through the rim of the
 *     house above ground level -> down an extension that ends on a splash pad, on ground that slopes away.
 *   - The pit is a round plastic liner set into the floor slab, 0.45 m across and 0.75 m deep. Its cover is left off.
 *   - The main pump stands on the pit floor. A float rides up and down a rod beside it. At the top of its travel
 *     the float closes a switch and the pump starts. At the bottom it opens the switch and the pump stops.
 *   - The check valve is a one-way flap in the discharge pipe, 0.3 m above the floor. It keeps the water that is
 *     already in the pipe from running back into the pit when the pump stops.
 *   - A smaller backup pump sits on a stand beside the main pump, with its own float set 0.1 m higher, its own
 *     check valve and a battery on the floor. Its pipe joins the main discharge pipe above both check valves.
 *   - The main pump plugs into a wall outlet. Cables go over the rim of the pit, never through the liner.
 *   - Canonical numbers used by the model: 3.0 m lift, 120 L/min from the main pump and 50 L/min from the
 *     backup at that lift, 31.8 L pumped per cycle, 2.5 L held above the check valve.
 *   - A high-water alarm is clipped to the discharge pipe inside the pit, 0.50 m above the pit floor and so above
 *     both float switches. Its cable runs up the pipe to a small sounder box strapped to the pipe. It runs on its
 *     own small battery, so it still sounds in a power outage. It warns. It does not pump.
 *   - Wear, drawn from the model's condition number (an illustrative rule): silt and gravel settle on the pit
 *     floor, debris tangles the main float so it hangs up and the water rises higher before the pump starts,
 *     rust and pale scale spread over the main pump, the check valve flap stops seating so the water held in
 *     the pipe runs back, a rust-coloured line marks the pit wall where water has stood high, and leaves and
 *     mud collect at the end of the discharge line outdoors. Yearly upkeep clears the silt, float and outlet.
 *   - Two steps add numbered badges: five upkeep jobs (with a bucket, a pail and an arrow as props) and six
 *     signs of a failing pump. The badges, the bucket and the pail are teaching props, not parts of the system.
 *   - Drawn for clarity, not as built: the water pipes are see-through so the water shows, and they are drawn
 *     a little thicker than real pipe. Groundwater and discharge water share one colour (drain water blue).
 *
 * Coordinates: 1 unit is 1 m. Y is up and Y = 0 is the top of the basement floor. The parts are built with
 * X = 0 at the inside face of the foundation wall, +X into the basement and -X outdoors. The cut plane is Z = 0
 * and the solid ground and walls run back to Z = -0.6. The finished model is then mirrored left to right (the
 * `world` group), so on screen the yard is on the right and the basement is on the left, clear of the title.
 * Camera presets are given in screen-side coordinates, after the mirror. The camera sits on the +Z side.
 */

const DEPTH = 0.6;                 // how far the section block runs back from the cut plane
const X_OUT = -1.85, X_IN = 1.35;  // outdoor and indoor ends of the block
const GROUND_BOTTOM = -0.92;
const PIT = { x: 0.5, r: 0.225, rOut: 0.237, floor: -0.75, depth: 0.75 };
const GRADE_AT_WALL = 2.15, GRADE_SLOPE = 0.0485;      // the ground drops about 5 cm per metre away from the wall
const gradeY = (x) => GRADE_AT_WALL + (x + 0.2) * GRADE_SLOPE;
const SLOPE_ANGLE = Math.atan(GRADE_SLOPE);
const RISER = { x: 0.5, z: -0.17, r: 0.03 };            // main discharge pipe
const OUT_Y = 2.5;                                      // height of the pipe where it passes through the rim
const MAIN = { x: 0.545, z: -0.05 };                    // main pump
const BACKUP = { x: 0.395, z: -0.09 };                  // backup pump
const FLOAT = { x: 0.675, z: -0.05, r: 0.036 };         // main float
const VALVE_Y = 0.3, BACKUP_VALVE_Y = 0.1;
const PIPE_END = [-1.3, 2.24, RISER.z];                 // where the discharge extension ends outdoors

const ALARM_Y = -0.25;                                   // high-water alarm sensor, 0.50 m above the pit floor
const WEAR = { silt: 0x6f5a43, rust: 0xb0562a, scale: 0xece6d2, debris: 0x7a6a3c, leaf: 0x6f8a45, alarm: 0xd9534f, box: 0xf1ede2, prop: 0xe6dcc0, arrow: 0x4f9e24, ink: 0x14181d, lime: 0xb7e23a, lead: 0xfbf8ee };
const COLOUR = { soil: 0x9a8a78, gravel: 0xb7b2a7, stone: 0x8f8b82, grass: 0x8aa570, wood: 0xd8bc90, woodDark: 0xc4a678, ice: 0xdff1ff };

const CAMERA_PRESETS = {
  hero: { position: [-1.1, 2.35, 8.9], target: [0.25, 0.7, -0.1], zoom: 0.5 },
  tile: { position: [-0.9, 1.2, 9.0], target: [0.1, -0.2, 0], zoom: 1.0 },
  float: { position: [-1.6, 1.15, 9.0], target: [-0.5, -0.33, 0], zoom: 1.25 },
  pump: { position: [-1.7, 1.18, 9.0], target: [-0.5, -0.34, 0], zoom: 1.1 },
  outlet: { position: [2.6, 3.45, 8.4], target: [0.3, 0.57, -0.1], zoom: 0.48 },
  storm: { position: [-1.1, 2.2, 8.9], target: [0.25, 0.57, -0.1], zoom: 0.48 },
  backup: { position: [-1.9, 1.6, 9.0], target: [-0.62, -0.02, 0], zoom: 0.8 },
  wear: { position: [-1.7, 1.18, 9.0], target: [-0.52, -0.3, 0], zoom: 1.05 },
  upkeep: { position: [-1.1, 2.05, 8.9], target: [0.25, 0.42, -0.1], zoom: 0.46 },
  signs: { position: [-1.7, 1.18, 9.0], target: [-0.52, -0.34, 0], zoom: 0.95 },
};

const clampN = (v, lo, hi) => Math.max(lo, Math.min(hi, v));
const num = (v, fallback) => (Number.isFinite(Number(v)) ? Number(v) : fallback);

// a box given by its bounds, in a clay tone
const box = (x0, x1, y0, y1, z0, z1, tone = "clayLight") => plate(x1 - x0, y1 - y0, z1 - z0, [(x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2], tone);
// a small block (brackets, switches): the same as plate() with a finer bevel
const block = (w, h, d, at, tone = "graphite") => plate(w, h, d, at, tone, { bevel: Math.min(0.004, Math.min(w, h, d) * 0.2) });

// a mesh in a natural colour (soil, gravel, wood) that keeps its colour when another part is in focus
function earth(geo, hex, edge = 30) {
  const mat = new THREE.MeshStandardMaterial({ color: hex, roughness: 0.92, metalness: 0, polygonOffset: true, polygonOffsetFactor: 1, polygonOffsetUnits: 1 });
  mat.userData.lockColor = true;
  const m = new THREE.Mesh(geo, mat);
  m.castShadow = true; m.receiveShadow = true;
  addArchitecturalEdges(m, edge);
  return m;
}
function earthBox(x0, x1, y0, y1, z0, z1, hex) {
  const m = earth(new THREE.BoxGeometry(x1 - x0, y1 - y0, z1 - z0), hex);
  m.position.set((x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2);
  return m;
}

// a layer of ground or floor from x0 to x1 and y0 to y1, running back from the cut plane, with a half-round
// notch where the pit liner sits
function layerGeo(x0, x1, y0, y1, notch) {
  const s = new THREE.Shape();
  s.moveTo(x0, 0);
  if (notch) { s.lineTo(PIT.x - PIT.rOut - 0.001, 0); s.absarc(PIT.x, 0, PIT.rOut + 0.001, Math.PI, 0, true); }
  s.lineTo(x1, 0); s.lineTo(x1, DEPTH); s.lineTo(x0, DEPTH); s.closePath();
  const g = new THREE.ExtrudeGeometry(s, { depth: y1 - y0, bevelEnabled: false, curveSegments: 40 });
  g.rotateX(-Math.PI / 2);   // shape (x, s) extruded by e  ->  world (x, e, -s)
  g.translate(0, y0, 0);
  return g;
}

// a board standing across the section (rim joist, siding) with a round hole for the discharge pipe
function boardGeo(x0, thick, y0, y1, holeY, holeZ, holeR) {
  const s = new THREE.Shape();
  s.moveTo(0, y0); s.lineTo(DEPTH, y0); s.lineTo(DEPTH, y1); s.lineTo(0, y1); s.closePath();
  const h = new THREE.Path(); h.absarc(-holeZ, holeY, holeR, 0, Math.PI * 2, true); s.holes.push(h);
  const g = new THREE.ExtrudeGeometry(s, { depth: thick, bevelEnabled: false, curveSegments: 24 });
  g.rotateY(Math.PI / 2);    // shape (u, v) extruded by e  ->  world (e, v, -u)
  g.translate(x0, 0, 0);
  return g;
}

// straight runs joined by rounded elbows
function elbowPath(pts, rad = 0.06) {
  const P = pts.map((p) => new THREE.Vector3(p[0], p[1], p[2]));
  const path = new THREE.CurvePath();
  let prev = P[0];
  for (let i = 1; i < P.length - 1; i++) {
    const a = P[i].clone().add(P[i - 1].clone().sub(P[i]).setLength(rad));
    const b = P[i].clone().add(P[i + 1].clone().sub(P[i]).setLength(rad));
    path.add(new THREE.LineCurve3(prev, a));
    path.add(new THREE.QuadraticBezierCurve3(a, P[i], b));
    prev = b;
  }
  path.add(new THREE.LineCurve3(prev, P[P.length - 1]));
  return path;
}
const smooth = (pts) => new THREE.CatmullRomCurve3(pts.map((p) => new THREE.Vector3(p[0], p[1], p[2])), false, "catmullrom", 0.3);
const samples = (curve, n) => curve.getSpacedPoints(n).map((v) => [v.x, v.y, v.z]);

// a see-through pipe wall, so the water inside shows
function clearTube(curve, r, segs = 96) {
  // a cool grey on the light background, near white on the dark one, so an empty pipe still reads in both themes
  const mat = new THREE.MeshStandardMaterial({ color: 0x8fa6b8, roughness: 0.2, metalness: 0.05, transparent: true, opacity: 0.5, depthWrite: false });
  mat.userData.isGlass = true; mat.userData.baseOpacity = 0.5; mat.userData.baseTransparent = true; mat.userData.darkTintHex = 0xeef3f6;
  const m = new THREE.Mesh(new THREE.TubeGeometry(curve, segs, r, 16, false), mat);
  m.renderOrder = 5; m.userData.isGlass = true;
  return m;
}
function clearCan(r, h, at) {
  const m = clearTube(new THREE.LineCurve3(new THREE.Vector3(at[0], at[1] - h / 2, at[2]), new THREE.Vector3(at[0], at[1] + h / 2, at[2])), r, 2);
  addArchitecturalEdges(m, 30, { opacity: 0.3 });
  return m;
}
// water standing or moving inside a pipe
function waterTube(curve, r, segs = 64, opacity = 0.78) {
  const mat = new THREE.MeshStandardMaterial({ color: FLOW.drain, emissive: FLOW.drain, emissiveIntensity: 0.18, roughness: 0.2, transparent: true, opacity, depthWrite: false });
  mat.userData.isLiquid = true; mat.userData.baseOpacity = opacity; mat.userData.baseTransparent = true;
  const m = new THREE.Mesh(new THREE.TubeGeometry(curve, segs, r, 12, false), mat);
  m.renderOrder = 3; m.userData.isLiquid = true;
  return m;
}
// a dark part (cord, collar) that takes a light grey in the dark theme so it still reads on the dark ground
function darkTint(obj, hex = 0xc9cdd3) {
  obj.traverse((m) => {
    if (!m.isMesh || !m.material || m.material.transparent) return;
    m.material = m.material.clone();
    m.material.userData.darkTintHex = hex;
  });
  return obj;
}
const line = (a, b) => new THREE.LineCurve3(new THREE.Vector3(a[0], a[1], a[2]), new THREE.Vector3(b[0], b[1], b[2]));

// a swing check valve: see-through body, two union rings and a flap hinged on one side
function checkValve(x, y, z, bore, tone = "graphite") {
  const g = new THREE.Group();
  const bodyR = bore * 1.85, h = bore * 5.4;
  g.add(clearCan(bodyR, h, [x, y, z]));
  g.add(darkTint(rod(bodyR + 0.006, 0.022, [x, y - h / 2, z], "y", tone)));
  g.add(darkTint(rod(bodyR + 0.006, 0.022, [x, y + h / 2, z], "y", tone)));
  const hinge = new THREE.Group();
  hinge.position.set(x - bore, y - 0.01, z);
  const flap = solid(new THREE.CylinderGeometry(bore, bore, 0.009, 24), "graphite");
  flap.position.set(bore, 0, 0);
  hinge.add(flap);
  g.add(hinge);
  return { group: g, hinge };
}

// a mesh in a fixed colour that the focus tint leaves alone (wear marks, props)
function fixed(geo, hex, o = {}) {
  const mat = new THREE.MeshStandardMaterial({ color: hex, roughness: 0.9, metalness: 0, ...o });
  mat.userData.lockColor = true; mat.userData.keepDark = true;
  const m = new THREE.Mesh(geo, mat);
  m.userData.keepDark = true;
  return m;
}
// a grey blotch map. Used as an alpha map with a moving cut-off, so rust and scale spread as the pump wears.
function blotchTexture(seed0) {
  if (typeof document === "undefined") return null;
  const W = 256, H = 128, c = document.createElement("canvas"); c.width = W; c.height = H;
  const g = c.getContext("2d");
  g.fillStyle = "#000"; g.fillRect(0, 0, W, H);
  let seed = seed0;
  const rnd = () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; };
  g.globalCompositeOperation = "lighter";
  for (let i = 0; i < 70; i++) {
    const x = rnd() * W, y = rnd() * H, r = 10 + rnd() * 26, a = 0.25 + rnd() * 0.5;
    for (const dx of [-W, 0, W]) {
      const gr = g.createRadialGradient(x + dx, y, 0, x + dx, y, r);
      gr.addColorStop(0, `rgba(255,255,255,${a})`); gr.addColorStop(1, "rgba(255,255,255,0)");
      g.fillStyle = gr; g.beginPath(); g.arc(x + dx, y, r, 0, Math.PI * 2); g.fill();
    }
  }
  const t = new THREE.CanvasTexture(c);
  t.wrapS = THREE.RepeatWrapping;
  return t;
}
// a shell just outside a round part that shows through the blotch map; setCover(0..1) spreads it
function crust(r, h, at, hex, seed) {
  const map = blotchTexture(seed);
  const m = fixed(new THREE.CylinderGeometry(r, r, h, 40, 1, true), hex, { alphaMap: map, alphaTest: 0.99, side: THREE.DoubleSide, roughness: 1 });
  m.position.set(at[0], at[1], at[2]);
  m.visible = false;
  return { mesh: m, setCover(k) { m.visible = k > 0.02 && !!map; m.material.alphaTest = clampN(0.98 - 0.9 * k, 0.06, 0.98); } };
}
// a numbered badge that always faces the camera
function badge(n, size = 0.24) {
  let tex = null;
  if (typeof document !== "undefined") {
    const N = 96, c = document.createElement("canvas"); c.width = c.height = N;
    const g = c.getContext("2d");
    g.fillStyle = "#14181d"; g.beginPath(); g.arc(N / 2, N / 2, 46, 0, Math.PI * 2); g.fill();
    g.fillStyle = "#b7e23a"; g.beginPath(); g.arc(N / 2, N / 2, 40, 0, Math.PI * 2); g.fill();
    g.fillStyle = "#14181d"; g.font = "bold 56px system-ui, sans-serif"; g.textAlign = "center"; g.textBaseline = "middle";
    g.fillText(String(n), N / 2, N / 2 + 3);
    tex = new THREE.CanvasTexture(c); tex.colorSpace = THREE.SRGBColorSpace;
  }
  const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: tex, color: tex ? 0xffffff : WEAR.lime, depthTest: false, depthWrite: false, transparent: true }));
  sp.scale.set(size, size, 1);
  sp.renderOrder = 30;
  return sp;
}
// a badge at `at` with a thin leader line to the spot it names, ending in a dot
function pointer(n, at, to, size) {
  const g = new THREE.Group();
  const a = new THREE.Vector3(...at), b = new THREE.Vector3(...to);
  const mat = new THREE.MeshBasicMaterial({ color: WEAR.lead, depthTest: false, depthWrite: false, transparent: true });
  const len = a.distanceTo(b);
  const lead = new THREE.Mesh(new THREE.CylinderGeometry(size * 0.035, size * 0.035, len, 8), mat);
  lead.position.copy(a).add(b).multiplyScalar(0.5);
  lead.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), b.clone().sub(a).normalize());
  lead.renderOrder = 28;
  // a dark casing under the pale line, so it reads on a light floor as well as on dark soil
  const casing = new THREE.Mesh(new THREE.CylinderGeometry(size * 0.065, size * 0.065, len, 8), new THREE.MeshBasicMaterial({ color: WEAR.ink, depthTest: false, depthWrite: false, transparent: true, opacity: 0.85 }));
  casing.position.copy(lead.position); casing.quaternion.copy(lead.quaternion); casing.renderOrder = 27;
  g.add(casing);
  const dot = new THREE.Mesh(new THREE.SphereGeometry(size * 0.11, 12, 8), mat);
  dot.position.copy(b); dot.renderOrder = 28;
  const sp = badge(n, size); sp.position.copy(a);
  g.add(lead, dot, sp);
  return g;
}

export function mount(canvas, ctx = {}) {
  const stage = createStudioStage(canvas, {
    theme: ctx.theme === "dark" ? "dark" : "light",
    frustumSize: 3.0,
    cameraPresets: CAMERA_PRESETS,
    initialCamera: "hero",
    pixelRatioCap: 2,
  });
  stage.root.add(baseMount({ y: GROUND_BOTTOM - 0.02, radius: 2.5 }));
  // every part goes into one mirrored group: built with the basement at +X, shown with the basement on the left
  const world = new THREE.Group(); world.name = "world"; world.scale.x = -1;
  stage.root.add(world);
  const register = (id, group, opts) => { world.add(group); stage.registerPart(id, group, opts); };

  /* ---------------------------------------------------------------- ground: soil, gravel and the sloped yard */
  const ground = new THREE.Group(); ground.name = "part_ground";
  ground.add(earthBox(X_OUT, X_IN, GROUND_BOTTOM, -0.765, -DEPTH, 0, COLOUR.soil));          // below the pit
  ground.add(earth(layerGeo(X_OUT, X_IN, -0.765, -0.3, true), COLOUR.soil));                  // around the pit, under the footing
  {
    const s = new THREE.Shape();                                                              // outdoors, beside the wall, up to the yard
    s.moveTo(X_OUT, -0.3); s.lineTo(-0.35, -0.3); s.lineTo(-0.35, -0.1); s.lineTo(-0.2, -0.1);
    s.lineTo(-0.2, gradeY(-0.2)); s.lineTo(X_OUT, gradeY(X_OUT)); s.closePath();
    const g = new THREE.ExtrudeGeometry(s, { depth: DEPTH, bevelEnabled: false });
    g.translate(0, 0, -DEPTH);
    ground.add(earth(g, COLOUR.soil));
  }
  {
    const len = (-0.2 - X_OUT) / Math.cos(SLOPE_ANGLE);                                       // grass on the sloped yard
    const turf = earth(new THREE.BoxGeometry(len, 0.03, DEPTH), COLOUR.grass);
    turf.position.set((X_OUT - 0.2) / 2, gradeY((X_OUT - 0.2) / 2) + 0.012, -DEPTH / 2);
    turf.rotation.z = SLOPE_ANGLE;
    ground.add(turf);
  }
  // drainage gravel: around the weeping tile and under the floor slab (its cut face sits 5 mm proud of the soil)
  {
    const s = new THREE.Shape();                                                              // one L-shaped bed beside the footing and wall
    s.moveTo(-0.82, -0.46); s.lineTo(-0.35, -0.46); s.lineTo(-0.35, -0.1); s.lineTo(-0.2, -0.1);
    s.lineTo(-0.2, 0.12); s.lineTo(-0.82, 0.12); s.closePath();
    const g = new THREE.ExtrudeGeometry(s, { depth: DEPTH + 0.005, bevelEnabled: false });
    g.translate(0, 0, -DEPTH);
    ground.add(earth(g, COLOUR.gravel));
  }
  ground.add(earth(layerGeo(0.15, X_IN, -0.3, -0.1, true), COLOUR.gravel));
  {
    const spots = [];
    let seed = 7;
    const rnd = () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; };
    const scatter = (x0, x1, y0, y1, n, z) => { for (let i = 0; i < n; i++) spots.push([x0 + rnd() * (x1 - x0), y0 + rnd() * (y1 - y0), z, 0.012 + rnd() * 0.012]); };
    scatter(-0.8, -0.37, -0.44, -0.12, 58, 0.006);
    scatter(-0.8, -0.22, -0.08, 0.1, 38, 0.006);
    scatter(0.17, 0.25, -0.28, -0.12, 5, 0.001);
    scatter(0.75, X_IN - 0.02, -0.28, -0.12, 34, 0.001);
    const stones = new THREE.InstancedMesh(new THREE.IcosahedronGeometry(1, 0), new THREE.MeshStandardMaterial({ color: COLOUR.stone, roughness: 0.95 }), spots.length);
    stones.material.userData.lockColor = true;
    const d = new THREE.Object3D();
    spots.forEach(([x, y, z, r], i) => {
      if ((x - (-0.5)) ** 2 + (y - (-0.25)) ** 2 < 0.075 ** 2) y += 0.14;   // keep clear of the weeping tile
      d.position.set(x, y, z); d.scale.set(r, r * 0.8, r * 0.6); d.rotation.set(i, i * 1.7, i * 0.6); d.updateMatrix(); stones.setMatrixAt(i, d.matrix);
    });
    ground.add(stones);
  }
  register("ground", ground, { anchor: [-1.25, 1.2, 0], accent: "gold" });

  /* ---------------------------------------------------------------- house: footing, foundation wall, floor slab, rim */
  const house = new THREE.Group(); house.name = "part_house";
  house.add(box(-0.35, 0.15, -0.3, -0.1, -DEPTH, 0, "clayDark"));                             // footing
  house.add(box(-0.2, 0, -0.1, 2.4, -DEPTH, 0, "clayMid"));                                   // foundation wall
  house.add(solid(layerGeo(0, X_IN, -0.1, 0, true), "clayLight"));                            // basement floor slab
  house.add(earthBox(-0.2, -0.06, 2.4, 2.44, -DEPTH, 0, COLOUR.woodDark));                    // sill plate
  house.add(earthBox(-0.162, X_IN, 2.44, 2.68, -0.45, -0.41, COLOUR.wood));                   // one floor joist
  house.add(earthBox(-0.2, X_IN, 2.68, 2.705, -DEPTH, 0, COLOUR.woodDark));                   // subfloor
  house.add(earthBox(-0.2, -0.06, 2.705, 2.745, -DEPTH, 0, COLOUR.wood));                     // bottom plate of the outside wall
  house.add(box(-0.2, -0.06, 2.745, 2.95, -DEPTH, 0, "clayLight"));                           // outside wall above
  house.add(solid(boardGeo(-0.222, 0.022, 2.36, 2.95, OUT_Y, RISER.z, RISER.r + 0.004), "clayLight")); // siding, with the pipe hole
  register("house", house, { anchor: [-0.1, 1.55, 0], accent: "gold" });

  /* ---------------------------------------------------------------- rim joist: the board on top of the wall that the pipe passes through */
  const rim = new THREE.Group(); rim.name = "part_rim";
  rim.add(earth(boardGeo(-0.2, 0.038, 2.44, 2.68, OUT_Y, RISER.z, RISER.r + 0.004), COLOUR.wood)); // rim joist, with the pipe hole
  rim.add(rod(RISER.r + 0.016, 0.012, [-0.156, OUT_Y, RISER.z], "x", "clayDark"));            // collar, inside face of the rim
  rim.add(rod(RISER.r + 0.016, 0.012, [-0.228, OUT_Y, RISER.z], "x", "clayDark"));            // collar, outside face of the siding
  register("rim", rim, { anchor: [-0.236, OUT_Y + RISER.r + 0.014, RISER.z], accent: "gold" });

  /* ---------------------------------------------------------------- weeping tile: perforated pipe beside the footing */
  const tile = new THREE.Group(); tile.name = "part_weeping_tile";
  const TILE = { x: -0.5, y: -0.25, r: 0.05, z0: -DEPTH + 0.01, z1: 0.36 };
  const tileBody = rod(TILE.r, TILE.z1 - TILE.z0, [TILE.x, TILE.y, (TILE.z0 + TILE.z1) / 2], "z", "clayLight");
  tileBody.castShadow = false;
  tile.add(tileBody);
  {
    const zs = []; for (let z = 0.025; z < TILE.z1 - 0.01; z += 0.034) zs.push(z);
    const ribs = new THREE.InstancedMesh(new THREE.TorusGeometry(TILE.r + 0.002, 0.007, 8, 32), new THREE.MeshStandardMaterial({ color: 0xd6d4cc, roughness: 0.8 }), zs.length);
    const slots = new THREE.InstancedMesh(new THREE.BoxGeometry(0.03, 0.008, 0.012), new THREE.MeshStandardMaterial({ color: 0x4b4e54, roughness: 0.7 }), zs.length * 2);
    const d = new THREE.Object3D();
    zs.forEach((z, i) => {
      d.position.set(TILE.x, TILE.y, z); d.rotation.set(0, 0, 0); d.scale.set(1, 1, 1); d.updateMatrix(); ribs.setMatrixAt(i, d.matrix);
      [0.55, 1.25].forEach((a, k) => {                                   // slots on the upper front of the pipe
        d.position.set(TILE.x + Math.cos(a) * (TILE.r + 0.001), TILE.y + Math.sin(a) * (TILE.r + 0.001), z + 0.017);
        d.rotation.set(0, 0, a + Math.PI / 2); d.updateMatrix(); slots.setMatrixAt(i * 2 + k, d.matrix);
      });
    });
    tile.add(ribs, slots);
  }
  const tileEnd = rod(TILE.r - 0.01, 0.004, [TILE.x, TILE.y, TILE.z1 + 0.001], "z", "graphite"); // open end of the pipe
  tileEnd.castShadow = false;
  tile.add(tileEnd);
  register("weeping_tile", tile, { anchor: [TILE.x + 0.01, TILE.y + TILE.r, 0.3], accent: "orange" });

  /* ---------------------------------------------------------------- inlet: solid pipe from the weeping tile, under the footing, into the pit */
  const inlet = new THREE.Group(); inlet.name = "part_inlet";
  const INLET_PTS = [[-0.47, -0.262, 0], [-0.42, -0.305, 0], [-0.36, -0.347, 0], [-0.3, -0.366, 0], [0.0, -0.379, 0], [0.2, -0.387, 0], [0.292, -0.39, 0]];
  inlet.add(clearTube(smooth(INLET_PTS), 0.045, 60));
  inlet.add(rod(0.058, 0.014, [PIT.x - PIT.rOut - 0.004, -0.39, 0], "x", "clayDark"));        // grommet where it passes through the liner
  inlet.add(rod(0.056, 0.02, [-0.445, -0.272, 0], "x", "clayDark"));                           // tee fitting on the weeping tile
  register("inlet", inlet, { anchor: [-0.08, -0.34, 0.04], accent: "cobalt" });

  /* ---------------------------------------------------------------- pit liner, cut in half */
  const pit = new THREE.Group(); pit.name = "part_pit";
  const liner = solid(buildGlassVesselGeometry({ height: 0.765, rOuter: PIT.rOut, rInner: PIT.r, y0: -0.765, baseThick: 0.015, openDeg: 180, startDeg: 90, segments: 56 }), "clayDark");
  liner.position.set(PIT.x, 0, 0);
  pit.add(liner);
  const lip = solid(new THREE.TorusGeometry(PIT.rOut + 0.004, 0.012, 10, 40, Math.PI).rotateX(-Math.PI / 2), "graphite");
  lip.position.set(PIT.x, 0.004, 0);
  pit.add(lip);
  register("pit", pit, { anchor: [PIT.x + PIT.r + 0.006, -0.16, 0], accent: "orange" });

  /* ---------------------------------------------------------------- water in the pit, and on the floor if the pit overflows */
  const water = new THREE.Group(); water.name = "part_water";
  const pool = liquidVolume({ height: 1, radius: PIT.r - 0.002, y0: 0, openDeg: 180, startDeg: 90, color: FLOW.drain, opacity: 0.56, segments: 56 });
  pool.position.set(PIT.x, PIT.floor, 0);
  water.add(pool);
  const puddleMat = new THREE.MeshStandardMaterial({ color: FLOW.drain, emissive: FLOW.drain, emissiveIntensity: 0.2, roughness: 0.15, transparent: true, opacity: 0.6, depthWrite: false });
  puddleMat.userData.isLiquid = true; puddleMat.userData.baseOpacity = 0; puddleMat.userData.baseTransparent = true;
  const puddle = new THREE.Mesh(new THREE.BoxGeometry(X_IN - 0.02, 0.016, DEPTH - 0.01), puddleMat);
  puddle.position.set(X_IN / 2, 0.009, -DEPTH / 2); puddle.renderOrder = 3; puddle.visible = false;
  water.add(puddle);
  register("water", water, { anchor: [PIT.x - 0.06, PIT.floor + 0.1, 0], accent: "cobalt" });

  /* ---------------------------------------------------------------- main pump: strainer base, pump body, motor */
  const pump = new THREE.Group(); pump.name = "part_pump";
  const F = PIT.floor;
  pump.add(rod(0.085, 0.035, [MAIN.x, F + 0.0175, MAIN.z], "y", "graphite"));                 // strainer base, where the water enters
  pump.add(rod(0.088, 0.06, [MAIN.x, F + 0.065, MAIN.z], "y", "clayMid"));                    // pump body with the spinning impeller inside
  pump.add(rod(0.068, 0.2, [MAIN.x, F + 0.195, MAIN.z], "y", "clayLight"));                   // sealed motor
  pump.add(rod(0.073, 0.03, [MAIN.x, F + 0.31, MAIN.z], "y", "clayDark"));                    // cap
  {
    const handle = solid(new THREE.TorusGeometry(0.036, 0.008, 8, 20, Math.PI), "graphite");
    handle.position.set(MAIN.x, F + 0.325, MAIN.z);
    pump.add(handle);
  }
  pump.add(pipe({ points: [[MAIN.x - 0.03, F + 0.065, MAIN.z - 0.075], [RISER.x + 0.006, F + 0.07, -0.15], [RISER.x, F + 0.11, RISER.z], [RISER.x, F + 0.17, RISER.z]], r: RISER.r, tone: "clayMid", flanges: false }));
  register("pump", pump, { anchor: [MAIN.x + 0.01, F + 0.2, MAIN.z + 0.068], accent: "orange" });

  /* ---------------------------------------------------------------- float switch of the main pump */
  const float = new THREE.Group(); float.name = "part_float";
  float.add(rod(0.005, 0.295, [FLOAT.x, F + 0.2125, FLOAT.z], "y", "graphite"));              // guide rod
  float.add(rod(0.014, 0.008, [FLOAT.x, F + 0.069, FLOAT.z], "y", "graphite"));               // bottom stop
  float.add(block(0.036, 0.036, 0.03, [FLOAT.x, F + 0.352, FLOAT.z], "clayDark"));            // switch
  float.add(block(FLOAT.x - MAIN.x - 0.06, 0.012, 0.02, [(FLOAT.x + MAIN.x + 0.07) / 2, F + 0.326, FLOAT.z], "graphite")); // bracket to the pump cap
  const floatBody = solid(new THREE.CylinderGeometry(FLOAT.r, FLOAT.r, 0.055, 24), "clayLight");
  floatBody.position.set(FLOAT.x, F + 0.2, FLOAT.z);
  float.add(floatBody);
  register("float", float, { anchor: [FLOAT.x + 0.012, F + 0.365, FLOAT.z + 0.016], accent: "orange" });

  /* ---------------------------------------------------------------- discharge pipe: up from the pump, over the wall, out through the rim */
  const discharge = new THREE.Group(); discharge.name = "part_discharge";
  const RISER_BOTTOM = F + 0.15;
  const DISCHARGE_PTS = [[RISER.x, RISER_BOTTOM, RISER.z], [RISER.x, OUT_Y, RISER.z], [-0.34, OUT_Y, RISER.z], [-0.34, 2.33, RISER.z], PIPE_END];
  const dischargePath = elbowPath(DISCHARGE_PTS, 0.06);
  discharge.add(clearTube(dischargePath, RISER.r, 220));
  // water that stays in the pipe above the check valve when the pump stops
  // (it is scaled from the valve up, so a leaking valve can be shown letting it run back down)
  const HELD_LEN = OUT_Y - 0.06 - VALVE_Y;
  const heldWater = waterTube(line([RISER.x, 0, RISER.z], [RISER.x, HELD_LEN, RISER.z]), RISER.r - 0.008, 4);
  heldWater.position.y = VALVE_Y;
  discharge.add(heldWater);
  // water that is in the rest of the pipe only while a pump runs
  const movingLow = waterTube(line([RISER.x, RISER_BOTTOM, RISER.z], [RISER.x, VALVE_Y, RISER.z]), RISER.r - 0.008, 4);
  const movingOut = waterTube(elbowPath([[RISER.x, OUT_Y - 0.06, RISER.z], [RISER.x, OUT_Y, RISER.z], [-0.34, OUT_Y, RISER.z], [-0.34, 2.33, RISER.z], PIPE_END], 0.06), RISER.r - 0.008, 120);
  discharge.add(movingLow, movingOut);
  register("discharge", discharge, { anchor: [RISER.x + 0.004, 1.35, RISER.z + RISER.r], accent: "cobalt" });

  /* ---------------------------------------------------------------- check valve on the main discharge pipe */
  const valve = checkValve(RISER.x, VALVE_Y, RISER.z, RISER.r - 0.004);
  valve.group.name = "part_check_valve";
  register("check_valve", valve.group, { anchor: [RISER.x + 0.02, VALVE_Y + 0.02, RISER.z + 0.05], accent: "orange" });

  /* ---------------------------------------------------------------- outlet: extension pipe, support, splash pad and ice */
  const outlet = new THREE.Group(); outlet.name = "part_outlet";
  {
    const padX = -1.52;
    const pad = solid(new THREE.BoxGeometry(0.5, 0.035, 0.34), "clayLight");                  // splash pad on the grass
    pad.position.set(padX, gradeY(padX) + 0.044, RISER.z - 0.02); pad.rotation.z = SLOPE_ANGLE;
    outlet.add(pad);
    const propTop = 2.33 - 0.09 * ((-1.0 + 0.34) / (-1.3 + 0.34)) - RISER.r;                  // underside of the pipe at x = -1.0
    outlet.add(box(-1.03, -0.97, gradeY(-1.0) + 0.02, propTop, RISER.z - 0.05, RISER.z + 0.05, "clayDark")); // post under the pipe
    const strap = solid(new THREE.TorusGeometry(RISER.r + 0.006, 0.007, 8, 24, Math.PI).rotateY(Math.PI / 2), "clayDark"); // strap over the pipe, fixed to the post
    strap.position.set(-1.0, propTop + RISER.r, RISER.z);
    outlet.add(strap);
    outlet.add(rod(RISER.r + 0.008, 0.03, [PIPE_END[0] + 0.015, PIPE_END[1] + 0.0014, RISER.z], "x", "clayDark")); // end collar
  }
  const iceAngle = Math.atan2(2.33 - PIPE_END[1], -0.34 - PIPE_END[0]);
  const icePlug = glow(new THREE.CylinderGeometry(RISER.r - 0.006, RISER.r - 0.006, 0.32, 16).rotateZ(Math.PI / 2), COLOUR.ice, 0.95);
  icePlug.position.set(PIPE_END[0] + 0.17 * Math.cos(iceAngle), PIPE_END[1] + 0.17 * Math.sin(iceAngle), RISER.z);
  icePlug.rotation.z = iceAngle; icePlug.renderOrder = 6;
  const iceCap = glow(new THREE.SphereGeometry(0.075, 18, 12), COLOUR.ice, 0.95);
  iceCap.position.set(PIPE_END[0] - 0.02, PIPE_END[1] - 0.02, RISER.z); iceCap.renderOrder = 6;
  icePlug.visible = false; iceCap.visible = false;
  outlet.add(icePlug, iceCap);
  register("outlet", outlet, { anchor: [PIPE_END[0] + 0.02, PIPE_END[1] + RISER.r + 0.01, RISER.z], accent: "orange" });

  /* ---------------------------------------------------------------- backup pump, its float, check valve and battery */
  const backup = new THREE.Group(); backup.name = "part_backup";
  backup.add(rod(0.04, 0.19, [BACKUP.x, F + 0.095, BACKUP.z], "y", "clayDark"));              // stand
  backup.add(rod(0.057, 0.02, [BACKUP.x, F + 0.2, BACKUP.z], "y", "graphite"));               // intake ring
  backup.add(rod(0.055, 0.11, [BACKUP.x, F + 0.265, BACKUP.z], "y", "clayMid"));              // small pump and motor
  backup.add(rod(0.045, 0.02, [BACKUP.x, F + 0.33, BACKUP.z], "y", "clayDark"));              // cap
  const BACKUP_PTS = [[BACKUP.x, F + 0.34, BACKUP.z], [BACKUP.x, -0.1, BACKUP.z], [BACKUP.x, 0.44, BACKUP.z], [0.418, 0.52, -0.105], [0.462, 0.6, -0.145], [RISER.x - 0.012, 0.655, RISER.z]];
  const backupCurve = smooth(BACKUP_PTS);
  backup.add(clearTube(backupCurve, 0.022, 90));
  backup.add(waterTube(smooth(samples(backupCurve, 120).filter((p) => p[1] >= BACKUP_VALVE_Y)), 0.015, 60));
  const backupValve = checkValve(BACKUP.x, BACKUP_VALVE_Y, BACKUP.z, 0.018);
  backup.add(backupValve.group);
  const BF = { x: BACKUP.x, z: -0.02 };
  backup.add(rod(0.004, 0.25, [BF.x, F + 0.315, BF.z], "y", "graphite"));                     // float guide rod
  backup.add(block(0.026, 0.026, 0.026, [BF.x, F + 0.45, BF.z], "clayDark"));                 // float switch
  backup.add(block(0.012, 0.012, 0.07, [BF.x, F + 0.45, (BF.z + BACKUP.z) / 2], "graphite")); // bracket to the backup pipe
  backup.add(block(0.012, 0.012, 0.03, [BF.x, F + 0.2, BF.z - 0.012], "graphite"));           // lower bracket to the pump
  const backupFloat = solid(new THREE.CylinderGeometry(0.018, 0.018, 0.035, 20), "clayLight");
  backupFloat.position.set(BF.x, F + 0.3, BF.z);
  backup.add(backupFloat);
  register("backup", backup, { anchor: [BACKUP.x - 0.02, F + 0.27, BACKUP.z + 0.05], accent: "teal" });

  const battery = new THREE.Group(); battery.name = "part_battery";
  const BAT = { x: 1.0, z: -0.34 };
  battery.add(plate(0.32, 0.2, 0.2, [BAT.x, 0.1, BAT.z], "clayDark"));                        // battery case on the floor
  battery.add(plate(0.33, 0.03, 0.21, [BAT.x, 0.212, BAT.z], "graphite"));                    // lid
  battery.add(rod(0.012, 0.02, [BAT.x - 0.1, 0.236, BAT.z], "y", "clayLight"));
  battery.add(rod(0.012, 0.02, [BAT.x + 0.1, 0.236, BAT.z], "y", "clayLight"));
  battery.add(darkTint(pipe({ points: [[BAT.x - 0.1, 0.24, BAT.z], [BAT.x - 0.17, 0.2, BAT.z + 0.02], [BAT.x - 0.2, 0.05, BAT.z + 0.03], [0.68, 0.012, -0.3], [0.52, 0.018, -0.262], [0.44, -0.08, -0.2], [0.41, -0.3, -0.13], [BACKUP.x, F + 0.34, BACKUP.z - 0.02]], r: 0.008, tone: "graphite", flanges: false, tubularSegments: 80, radialSegments: 8 })));
  const batteryLamp = glow(new THREE.SphereGeometry(0.018, 14, 10), FLOW.power);
  batteryLamp.position.set(BAT.x, 0.16, BAT.z + 0.102); batteryLamp.visible = false;
  battery.add(rod(0.022, 0.006, [BAT.x, 0.16, BAT.z + 0.1], "z", "graphite"), batteryLamp);
  register("battery", battery, { anchor: [BAT.x + 0.05, 0.2, BAT.z + 0.1], accent: "teal" });

  /* ---------------------------------------------------------------- mains power: wall outlet and the pump cord */
  const power = new THREE.Group(); power.name = "part_power";
  const OUTLET_Z = -0.44;
  power.add(block(0.016, 0.13, 0.085, [0.008, 1.2, OUTLET_Z], "clayLight"));                  // wall outlet
  power.add(darkTint(block(0.03, 0.05, 0.05, [0.03, 1.18, OUTLET_Z], "graphite")));                     // plug
  power.add(darkTint(pipe({ points: [[MAIN.x, F + 0.325, MAIN.z - 0.03], [MAIN.x + 0.01, -0.22, -0.17], [MAIN.x + 0.02, -0.03, -0.205], [MAIN.x + 0.02, 0.022, -0.255], [0.5, 0.012, -0.4], [0.16, 0.012, OUTLET_Z], [0.05, 0.05, OUTLET_Z], [0.034, 0.4, OUTLET_Z], [0.034, 1.16, OUTLET_Z]], r: 0.008, tone: "graphite", flanges: false, tubularSegments: 110, radialSegments: 8 })));
  const mainsLamp = glow(new THREE.SphereGeometry(0.014, 14, 10), 0x57e389);
  mainsLamp.position.set(0.02, 1.245, OUTLET_Z);
  power.add(mainsLamp);
  register("power", power, { anchor: [0.018, 1.25, OUTLET_Z + 0.03], accent: "gold" });

  /* ---------------------------------------------------------------- high-water alarm: sensor on the pipe in the pit, sounder box above */
  const alarm = new THREE.Group(); alarm.name = "part_alarm";
  const AL = { x: RISER.x + 0.056, z: RISER.z + 0.012, boxY: 0.82 };
  {
    const clamp = fixed(new THREE.CylinderGeometry(RISER.r + 0.01, RISER.r + 0.01, 0.03, 24), WEAR.alarm);   // clamp around the discharge pipe
    clamp.position.set(RISER.x, ALARM_Y, RISER.z);
    const probe = fixed(new THREE.BoxGeometry(0.034, 0.05, 0.034), WEAR.alarm);                               // the sensor itself
    probe.position.set(AL.x, ALARM_Y, AL.z);
    addArchitecturalEdges(probe, 30);
    alarm.add(clamp, probe);
    const cable = fixed(new THREE.TubeGeometry(smooth([[AL.x, ALARM_Y + 0.02, AL.z], [AL.x + 0.004, 0.1, AL.z], [AL.x + 0.004, 0.6, AL.z], [AL.x - 0.01, AL.boxY - 0.06, AL.z + 0.03]]), 40, 0.006, 8, false), 0x9aa3ad);
    alarm.add(cable);
    const boxMesh = fixed(new THREE.BoxGeometry(0.12, 0.16, 0.05), WEAR.box);                                 // sounder box strapped to the pipe
    boxMesh.position.set(RISER.x, AL.boxY, RISER.z + RISER.r + 0.027);
    addArchitecturalEdges(boxMesh, 30);
    alarm.add(boxMesh);
    alarm.add(rod(RISER.r + 0.008, 0.02, [RISER.x, AL.boxY + 0.05, RISER.z], "y", "clayDark"));               // straps
    alarm.add(rod(RISER.r + 0.008, 0.02, [RISER.x, AL.boxY - 0.05, RISER.z], "y", "clayDark"));
    alarm.add(rod(0.026, 0.006, [RISER.x, AL.boxY - 0.03, RISER.z + RISER.r + 0.054], "z", "clayDark"));      // sounder grille
  }
  const alarmLamp = glow(new THREE.SphereGeometry(0.02, 14, 10), 0xff3b30);
  alarmLamp.position.set(RISER.x, AL.boxY + 0.045, RISER.z + RISER.r + 0.056);
  const alarmLampOff = rod(0.02, 0.006, [RISER.x, AL.boxY + 0.045, RISER.z + RISER.r + 0.053], "z", "clayMid");
  alarm.add(alarmLampOff, alarmLamp);
  const alarmRings = [0.11, 0.16, 0.21].map((r) => {
    const ring = glow(new THREE.TorusGeometry(r, 0.007, 8, 40), 0xff3b30, 0.9);
    ring.position.set(RISER.x, AL.boxY, RISER.z + RISER.r + 0.06); ring.visible = false; ring.renderOrder = 7;
    alarm.add(ring);
    return ring;
  });
  register("alarm", alarm, { anchor: [RISER.x + 0.06, AL.boxY + 0.02, RISER.z + RISER.r + 0.05], accent: "ember" });

  /* ---------------------------------------------------------------- wear: silt and gravel on the pit floor */
  const silt = new THREE.Group(); silt.name = "part_silt";
  let siltBody, siltStones;
  {
    const sh = new THREE.Shape();
    sh.moveTo(-(PIT.r - 0.004), 0); sh.absarc(0, 0, PIT.r - 0.004, Math.PI, 0, true); sh.closePath();
    const g = new THREE.ExtrudeGeometry(sh, { depth: 1, bevelEnabled: false, curveSegments: 32 });
    g.rotateX(-Math.PI / 2);
    // drawn after the water, so the water in front of it does not wash its colour out
    siltBody = fixed(g, WEAR.silt, { polygonOffset: true, polygonOffsetFactor: -1, polygonOffsetUnits: -1, transparent: true });
    siltBody.material.userData.baseTransparent = true; siltBody.renderOrder = 4;
    siltBody.position.set(PIT.x, F + 0.001, -0.002);
    silt.add(siltBody);
    let seed = 11;
    const rnd = () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; };
    siltStones = new THREE.InstancedMesh(new THREE.IcosahedronGeometry(0.016, 0), new THREE.MeshStandardMaterial({ color: COLOUR.stone, roughness: 0.95 }), 16);
    siltStones.material.userData.lockColor = true; siltStones.material.transparent = true; siltStones.material.userData.baseTransparent = true; siltStones.renderOrder = 4;
    const d = new THREE.Object3D();
    for (let i = 0; i < 16; i++) {
      const a = Math.PI + rnd() * Math.PI, rr = (0.25 + 0.7 * rnd()) * (PIT.r - 0.03), r = 0.7 + rnd() * 0.6;
      d.position.set(Math.cos(a) * rr, 0, Math.min(-0.012, Math.sin(a) * rr * 0.6)); d.scale.set(r, r * 0.75, r); d.rotation.set(i, i * 1.3, i * 0.7); d.updateMatrix();
      siltStones.setMatrixAt(i, d.matrix);
    }
    siltStones.position.x = PIT.x;
    silt.add(siltStones);
  }
  register("silt", silt, { anchor: [PIT.x + 0.17, F + 0.03, 0], accent: "gold" });

  /* ---------------------------------------------------------------- wear: rust and scale on the main pump, and a rust line on the pit wall */
  const rust = new THREE.Group(); rust.name = "part_rust";
  const rustMotor = crust(0.0695, 0.2, [MAIN.x, F + 0.195, MAIN.z], WEAR.rust, 5);
  const rustBody = crust(0.0895, 0.06, [MAIN.x, F + 0.065, MAIN.z], WEAR.rust, 23);
  const scaleBand = crust(0.071, 0.07, [MAIN.x, F + 0.25, MAIN.z], WEAR.scale, 41);
  const rustLine = fixed(new THREE.CylinderGeometry(PIT.r - 0.003, PIT.r - 0.003, 0.03, 40, 1, true, Math.PI / 2, Math.PI), WEAR.rust, { side: THREE.DoubleSide });
  rustLine.position.set(PIT.x, F + 0.56, 0); rustLine.visible = false;
  rust.add(rustMotor.mesh, rustBody.mesh, scaleBand.mesh, rustLine);
  register("rust", rust, { anchor: [MAIN.x - 0.02, F + 0.17, MAIN.z + 0.07], accent: "ember" });

  /* ---------------------------------------------------------------- wear: debris tangled round the main float */
  const tangle = new THREE.Group(); tangle.name = "part_tangle";
  const SNAG = 0.2;                                                                           // height above the pit floor where the float hangs up
  [[0.03, 0.5, 0.3], [0.024, -0.6, 0.9], [0.034, 0.2, -0.7], [0.02, 1.1, 0.2]].forEach(([r, rx, rz], i) => {
    const loop = fixed(new THREE.TorusGeometry(r, 0.0045, 6, 20), i % 2 ? WEAR.leaf : WEAR.debris);
    loop.position.set(FLOAT.x + (i - 1.5) * 0.006, F + SNAG + 0.035 + i * 0.012, FLOAT.z);
    loop.rotation.set(Math.PI / 2 + rx, 0, rz);
    tangle.add(loop);
  });
  register("tangle", tangle, { anchor: [FLOAT.x + 0.03, F + SNAG + 0.05, FLOAT.z + 0.02], accent: "gold" });

  /* ---------------------------------------------------------------- wear: leaves and mud at the end of the discharge line */
  const clog = new THREE.Group(); clog.name = "part_clog";
  {
    const blob = new THREE.SphereGeometry(1, 10, 8);
    [[0.0, 0.0, 0.0, 0.06, WEAR.debris], [-0.07, -0.035, 0.03, 0.05, WEAR.silt], [-0.03, -0.045, -0.05, 0.045, WEAR.leaf], [0.03, -0.05, 0.05, 0.04, WEAR.leaf], [-0.12, -0.06, -0.01, 0.045, WEAR.debris], [-0.05, 0.03, 0.02, 0.035, WEAR.leaf], [-0.17, -0.07, 0.05, 0.035, WEAR.silt], [0.01, 0.035, -0.03, 0.03, WEAR.debris]].forEach(([x, y, z, r, hex], i) => {
      const m = fixed(blob, hex);
      m.position.set(x, y, z); m.scale.set(r, r * 0.62, r); m.rotation.z = i * 0.8;
      clog.add(m);
    });
  }
  clog.position.set(PIPE_END[0] - 0.02, PIPE_END[1] - 0.005, RISER.z);
  register("clog", clog, { anchor: [0, 0.045, 0.03], accent: "gold" });

  /* ---------------------------------------------------------------- upkeep step: five numbered jobs and their props */
  const bucket = new THREE.Group(); bucket.name = "part_bucket";
  {
    const B = { x: 0.95, y: 0.88, z: -0.14, tilt: 1.12 };
    const tub = new THREE.Group();
    tub.add(fixed(new THREE.CylinderGeometry(0.13, 0.1, 0.24, 28, 1, true), WEAR.prop, { side: THREE.DoubleSide }));
    const base = fixed(new THREE.CircleGeometry(0.1, 28).rotateX(Math.PI / 2), WEAR.prop, { side: THREE.DoubleSide }); base.position.y = -0.12;
    const rimRing = fixed(new THREE.TorusGeometry(0.13, 0.008, 8, 32).rotateX(Math.PI / 2), 0x9aa3ad); rimRing.position.y = 0.12;
    tub.add(base, rimRing);
    tub.children.forEach((m) => addArchitecturalEdges(m, 30));
    tub.position.set(B.x, B.y, B.z); tub.rotation.z = B.tilt;
    bucket.add(tub);
    // the water poured from its lip into the pit, behind the float
    const lip = [B.x - Math.sin(B.tilt) * 0.12 - Math.cos(B.tilt) * 0.125, B.y + Math.cos(B.tilt) * 0.12 - Math.sin(B.tilt) * 0.125, B.z];
    bucket.add(waterTube(smooth([lip, [lip[0] - 0.07, lip[1] - 0.14, B.z], [0.685, 0.12, B.z], [0.665, -0.25, B.z], [0.66, F + 0.14, B.z]]), 0.014, 40, 0.85));
  }
  register("bucket", bucket, { anchor: [1.03, 0.8, -0.02], accent: "cobalt" });

  const tasks = new THREE.Group(); tasks.name = "part_tasks";
  {
    // 2: a pail of the silt and gravel cleaned out of the pit, with the scoop
    const pail = fixed(new THREE.CylinderGeometry(0.075, 0.06, 0.13, 24), WEAR.prop);
    pail.position.set(0.13, 0.066, -0.14); addArchitecturalEdges(pail, 30);
    const heap = fixed(new THREE.SphereGeometry(0.068, 16, 8, 0, Math.PI * 2, 0, Math.PI / 2), WEAR.silt);
    heap.position.set(0.13, 0.128, -0.14); heap.scale.y = 0.5;
    const scoop = fixed(new THREE.BoxGeometry(0.014, 0.19, 0.014), 0x9aa3ad);
    scoop.position.set(0.15, 0.2, -0.14); scoop.rotation.z = -0.35;
    tasks.add(pail, heap, scoop);
    // 4: an arrow over the discharge end, pointing away from the house
    const arrow = new THREE.Group();
    const shaft = fixed(new THREE.BoxGeometry(0.46, 0.035, 0.035), WEAR.arrow);
    const head = fixed(new THREE.ConeGeometry(0.07, 0.15, 4).rotateZ(Math.PI / 2), WEAR.arrow);
    head.position.x = -0.3;
    arrow.add(shaft, head);
    arrow.position.set(-1.42, 2.62, RISER.z); arrow.rotation.z = SLOPE_ANGLE;
    tasks.add(arrow);
    tasks.add(badge(1).translateX(1.2).translateY(1.02).translateZ(-0.02));
    tasks.add(badge(2).translateX(0.13).translateY(0.42).translateZ(-0.1));
    tasks.add(pointer(3, [1.06, -0.5, 0.02], [FLOAT.x + 0.03, F + 0.3, 0.0], 0.24));
    tasks.add(badge(4).translateX(-0.98).translateY(2.66).translateZ(RISER.z));
    tasks.add(badge(5).translateX(BAT.x + 0.02).translateY(0.43).translateZ(BAT.z + 0.1));
  }
  register("tasks", tasks, { anchor: [0.13, 0.2, -0.06], accent: "gold" });

  /* ---------------------------------------------------------------- signs step: six numbered signs that a pump is failing */
  const signs = new THREE.Group(); signs.name = "part_signs";
  {
    const damp = fixed(new THREE.RingGeometry(PIT.rOut + 0.02, 0.4, 40, 1, 0, Math.PI).rotateX(-Math.PI / 2), 0x6c7f93, { transparent: true, opacity: 0.8, roughness: 0.35 });
    damp.material.userData.baseOpacity = 0.8; damp.material.userData.baseTransparent = true;
    damp.position.set(PIT.x, 0.004, 0);                                                       // damp floor round the pit
    signs.add(damp);
    const S = 0.125;
    signs.add(pointer(4, [1.0, -0.37, 0.02], [FLOAT.x + 0.02, F + 0.352, 0.0], S));           // short cycling: the float switch
    signs.add(pointer(1, [1.0, -0.52, 0.02], [MAIN.x + 0.06, F + 0.22, 0.02], S));            // runs all the time: the motor
    signs.add(pointer(3, [1.0, -0.67, 0.02], [MAIN.x + 0.085, F + 0.065, 0.02], S));          // rattle or grinding: the pump body
    signs.add(pointer(2, [0.06, -0.62, 0.02], [PIT.x - PIT.r + 0.03, F + 0.09, 0.0], S));     // runs but the water does not drop
    signs.add(pointer(5, [0.06, -0.19, 0.02], [PIT.x - PIT.r + 0.012, F + 0.56, -0.03], S));  // rust-coloured line high on the pit wall
    signs.add(pointer(6, [1.31, 0.13, 0.02], [0.86, 0.01, -0.04], S));                         // damp floor round the pit
  }
  register("signs", signs, { anchor: [0.84, 0.01, -0.04], accent: "gold" });

  /* ---------------------------------------------------------------- flows: groundwater in, discharge out (both drain-water blue) */
  const seep = flowRibbon({
    curves: [
      [[-0.78, gradeY(-0.78) - 0.02, 0.035], [-0.66, 1.45, 0.035], [-0.52, 0.7, 0.035], [-0.58, 0.1, 0.035], [-0.53, -0.2, 0.035]],
      [[-0.33, gradeY(-0.33) - 0.02, 0.035], [-0.3, 1.3, 0.035], [-0.34, 0.5, 0.035], [-0.4, 0.0, 0.035], [-0.46, -0.22, 0.035]],
      [[-1.3, gradeY(-1.3) - 0.02, 0.035], [-1.12, 1.4, 0.035], [-0.92, 0.6, 0.035], [-0.72, 0.0, 0.035], [-0.58, -0.25, 0.035]],
    ],
    radius: 0.016, color: FLOW.drain, speed: 0.22, particleCount: 24, opacity: 0.6,
  });
  const seepGroup = new THREE.Group(); seepGroup.add(seep.group);
  register("seep_flow", seepGroup, { anchor: [-0.55, 0.9, 0.04], accent: "cobalt" });

  const inflow = flowRibbon({
    curves: [[...INLET_PTS.map(([x, y]) => [x, y - 0.015, 0.012]), [0.31, -0.43, -0.012], [0.318, -0.55, -0.03], [0.32, -0.7, -0.04]]],
    radius: 0.014, color: FLOW.drain, speed: 0.4, particleCount: 14, opacity: 0.85,
  });
  const inflowGroup = new THREE.Group(); inflowGroup.add(inflow.group);
  register("inlet_flow", inflowGroup, { anchor: [0.16, -0.375, 0.045], accent: "cobalt" });

  // the two pump pipes join at JOIN_Y; above there the water takes the same path whichever pump runs
  const JOIN_Y = 0.66;
  const outflow = flowRibbon({
    curves: [[
      ...samples(elbowPath([[RISER.x, JOIN_Y, RISER.z], ...DISCHARGE_PTS.slice(1)], 0.06), 60),
      [PIPE_END[0] - 0.1, 2.21, RISER.z], [PIPE_END[0] - 0.19, 2.15, RISER.z], [-1.6, gradeY(-1.6) + 0.085, RISER.z], [-1.8, gradeY(-1.8) + 0.075, RISER.z],
    ]],
    radius: 0.011, color: FLOW.drain, speed: 0.5, particleCount: 28, opacity: 0.9,
  });
  const mainFlow = flowRibbon({ curves: [[[RISER.x, RISER_BOTTOM, RISER.z], [RISER.x, -0.2, RISER.z], [RISER.x, 0.25, RISER.z], [RISER.x, JOIN_Y, RISER.z]]], radius: 0.011, color: FLOW.drain, speed: 0.9, particleCount: 8, opacity: 0.9 });
  const backupFlow = flowRibbon({ curves: [samples(backupCurve, 24)], radius: 0.008, color: FLOW.drain, speed: 0.9, particleCount: 8, opacity: 0.9 });
  // water running back down through a check valve that no longer seats
  const leakFlow = flowRibbon({ curves: [[[RISER.x, VALVE_Y + 0.5, RISER.z], [RISER.x, VALVE_Y, RISER.z], [RISER.x, -0.2, RISER.z], [RISER.x, RISER_BOTTOM, RISER.z]]], radius: 0.011, color: FLOW.drain, speed: 0.5, particleCount: 8, opacity: 0.9 });
  const outflowGroup = new THREE.Group(); outflowGroup.add(outflow.group, mainFlow.group, backupFlow.group, leakFlow.group);
  register("discharge_flow", outflowGroup, { anchor: [-0.34, 2.42, RISER.z + RISER.r], accent: "cobalt" });

  /* ---------------------------------------------------------------- animation: the level cycles from the model's rates */
  // Scene time is squeezed: one cycle volume of water moves in 1.4 to 9 seconds, slower when the model's rate is lower.
  const state = { level: 0.24, running: false, flow: 0, mainFlap: 0, backupFlap: 0, flood: 0, held: 1, alarm: 0 };
  const FLAP_OPEN = 1.15;

  return sceneHandle(stage, (d, sim, t) => {
    const on = num(sim.onLevelM, 0.32), off = num(sim.offLevelM, 0.12);
    const inflowLpm = num(sim.inflowLpm, 20), pumpLpm = num(sim.pumpLpm, 120), cycleL = num(sim.cycleL, 31.8);
    const mainPower = sim.mainPower !== false;
    const inNorm = clampN(num(sim.inflowNorm, 0.13), 0, 1), pumpNorm = clampN(num(sim.pumpNorm, 0.6), 0, 1);
    const blocked = clampN(num(sim.blockedPct, 0), 0, 100) / 100;

    // wear, from the model's condition number
    const wear = clampN(num(sim.wearNorm, 0), 0, 1), dirt = clampN(num(sim.dirtNorm, 0), 0, 1), stage3 = clampN(Math.round(num(sim.wearStage, 0)), 0, 3);
    const stick = clampN((dirt - 0.2) / 0.8, 0, 1);       // how badly the float hangs up
    const leak = clampN((wear - 0.2) / 0.8, 0, 1);        // how badly the check valve leaks back
    const onEff = on + 0.12 * stick;                      // a float that hangs up starts the pump late, at a higher level

    // float switch with its two levels, then the water balance
    if (state.level >= onEff - 1e-4) state.running = true;
    if (state.level <= off + 1e-4) state.running = false;
    const net = inflowLpm - (state.running ? pumpLpm : 0);
    if (Math.abs(net) > 0.05) {
      const seconds = clampN((5 * cycleL) / Math.abs(net), 1.4, 9);
      state.level += Math.sign(net) * ((on - off) / seconds) * d;
    }
    state.level = clampN(state.level, 0.04, PIT.depth);
    const moving = state.running && pumpLpm > 0.05;
    const ease = Math.min(1, d * 6);
    state.flow += ((moving ? 1 : 0) - state.flow) * ease;
    state.mainFlap += ((moving && mainPower ? FLAP_OPEN : 0.32 * leak) - state.mainFlap) * ease;
    state.backupFlap += ((moving && !mainPower ? FLAP_OPEN : 0) - state.backupFlap) * ease;
    state.flood += ((state.level >= PIT.depth - 0.004 ? 1 : 0) - state.flood) * Math.min(1, d * 1.5);

    pool.scale.y = state.level;
    puddle.visible = state.flood > 0.02;
    puddle.scale.y = 0.3 + 0.7 * state.flood;
    puddleMat.userData.baseOpacity = 0.62 * state.flood;

    // each float rides on the water between its two stops. A float with debris round it hangs up part way
    // and only breaks free when the water is well above it.
    const hung = stick > 0.01 && !state.running && state.level > SNAG;
    const mainHung = hung && mainPower, backupHung = hung && !mainPower && state.level > SPEC_BACKUP.off + 0.08;
    floatBody.position.y = F + (mainHung ? SNAG : clampN(state.level, SPEC_MAIN.off, SPEC_MAIN.on)) - 0.017;
    floatBody.rotation.z = mainHung ? 0.3 * stick : 0;
    backupFloat.position.y = F + (backupHung ? SPEC_BACKUP.off + 0.08 : clampN(state.level, SPEC_BACKUP.off, SPEC_BACKUP.on)) - 0.012;

    // silt and gravel on the pit floor
    silt.userData.hiddenBySim = dirt < 0.02;
    siltBody.scale.y = Math.max(0.001, 0.11 * dirt);
    siltStones.position.y = F + 0.11 * dirt + 0.004;
    siltStones.count = [0, 5, 10, 16][dirt < 0.02 ? 0 : stage3];
    // rust and scale on the pump, and the line left where water has stood high in the pit
    rust.userData.hiddenBySim = wear < 0.02;
    rustMotor.setCover(wear); rustBody.setCover(Math.min(1, wear * 1.2)); scaleBand.setCover(clampN((wear - 0.3) / 0.7, 0, 1));
    rustLine.visible = stage3 >= 2;
    // debris round the float and at the end of the discharge line
    tangle.userData.hiddenBySim = dirt < 0.2;
    tangle.children.forEach((loop, i) => { loop.visible = i <= stage3; });
    clog.userData.hiddenBySim = dirt < 0.2;
    clog.scale.setScalar(0.55 + 0.75 * dirt);
    clog.children.forEach((m, i) => { m.visible = i < 2 + 2 * stage3; });

    // a worn check valve lets the water held in the pipe run back into the pit
    if (state.flow > 0.3) state.held = Math.min(1, state.held + d * 4);
    else state.held = Math.max(0, state.held - d * 0.3 * leak);
    heldWater.scale.y = Math.max(0.001, state.held);
    heldWater.visible = state.held > 0.01;
    const leaking = leak > 0.01 && state.flow < 0.3 && state.held > 0.02;

    // high-water alarm: sounds while the water is at or above its sensor
    state.alarm += ((state.level >= num(sim.alarmLevelM, 0.5) ? 1 : 0) - state.alarm) * Math.min(1, d * 5);
    const ringing = state.alarm > 0.5;
    alarmLamp.visible = ringing && Math.sin(t * 9) > -0.3;
    alarmRings.forEach((ring, i) => {
      const ph = (t * 1.1 + i / 3) % 1;
      ring.visible = ringing;
      ring.scale.setScalar(0.75 + 0.5 * ph);
      ring.material.opacity = 0.9 * (1 - ph);
    });
    valve.hinge.rotation.z = state.mainFlap;
    backupValve.hinge.rotation.z = state.backupFlap;

    movingLow.visible = (mainPower && state.flow > 0.3) || leaking;
    movingOut.visible = state.flow > 0.3;
    mainsLamp.visible = mainPower;
    batteryLamp.visible = !mainPower;

    // ice in the end of the pipe, larger as the line is more blocked
    icePlug.visible = blocked > 0.01; iceCap.visible = blocked > 0.01;
    const k = Math.sqrt(blocked);
    icePlug.scale.set(0.35 + 0.65 * blocked, k, k);
    iceCap.scale.setScalar(0.25 + 0.75 * k);

    const wet = inflowLpm > 0 ? 1 : 0;
    seep.update(d, { speedScale: 0.5 + 2.2 * inNorm, opacityScale: wet * (0.45 + 0.75 * inNorm) });
    inflow.update(d, { speedScale: 0.5 + 2.4 * inNorm, opacityScale: wet * (0.55 + 0.6 * inNorm) });
    outflow.update(d, { speedScale: 0.5 + 2.4 * pumpNorm, opacityScale: state.flow });
    mainFlow.update(d, { speedScale: 0.5 + 2.4 * pumpNorm, opacityScale: mainPower ? state.flow : 0 });
    backupFlow.update(d, { speedScale: 0.5 + 2.4 * pumpNorm, opacityScale: mainPower ? 0 : state.flow });
    leakFlow.update(d, { speedScale: 0.4 + 1.2 * leak, opacityScale: leaking ? 0.5 + 0.5 * leak : 0 });
  });
}

// float travel of each pump, as heights above the pit floor (the same numbers as SPEC.pumps in model.mjs)
const SPEC_MAIN = { on: 0.32, off: 0.12 };
const SPEC_BACKUP = { on: 0.42, off: 0.22 };

globalThis.STUDIO_SCENE = { mount };
