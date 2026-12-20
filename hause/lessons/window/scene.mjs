import * as THREE from "three";
import { addArchitecturalEdges, baseMount, createStudioStage, finArray, flowRibbon, projectObjectAnchor } from "lesson-engine";
import { FLOW, glow, sceneHandle } from "../_shared/scene-kit.mjs";

/**
 * A window in an outside wall on a winter night, drawn as an architect's section. The drawing is cut straight
 * through the middle of the window (the plane Z 0), so the siding, the sheathing, the framing, the insulation,
 * the drywall, the window frame, the sash and the sealed glass unit all show as shaded cut faces. Behind the cut
 * the other half of the window runs back to its side (the jamb), and the wall runs on past it. The camera looks
 * from inside the room, so the inside face of the glass shows.
 *
 * VERIFIED_ARCHITECTURE (one common Canadian layout; builders and makers differ, see the Evidence limits):
 *   - Wall, outside to inside: lap siding, a sheathing membrane, wood sheathing, 2x6 studs with batt insulation,
 *     a polyethylene air and vapour barrier, and drywall. The wall stands on the subfloor over the floor joists
 *     and the rim joist. A header over the window and a flat rough sill under it frame the rough opening.
 *   - Rough opening: a sloped sill pan (a bevelled strip under a membrane) sits on the rough sill. Its front leg
 *     laps down over the wall membrane and its back is turned up as a back dam. The window rests on shims on the
 *     pan, so any water that gets under the frame runs out the front. Low-expansion spray foam fills the gap at
 *     the head and the sides; at the sill only the inside edge of the gap is foamed, so the pan can drain.
 *     Air-barrier tape runs from the inside face of the frame to the poly, which laps into the opening at the
 *     rough sill and under the header. The nailing flange lies over the pan's front leg; a drip cap sits over
 *     the head.
 *   - Window: a hollow vinyl frame with chambers; an opening sash with its own chambers sits in it on a
 *     weatherstrip. The sealed glass unit sits in the sash on setting blocks, held from the room side by a
 *     glazing bead (a snap-in strip). Double-pane: two panes, one gap. Triple-pane: three panes, two gaps, and a
 *     deeper sash. Argon fills the gaps; a low-e coating is on the gap side of the outer pane (surface 2), and the
 *     triple-pane unit has a second one on the gap side of the inner pane (surface 5). A warm-edge spacer with drying beads runs round the edge of each gap, sealed to the glass, and the glazing
 *     bead and sash hide it from the room.
 *   - Inside finish: drywall returns at the head and sides, a wood stool (the inside sill) on a support block,
 *     an apron under it, casing round the opening and a baseboard. A floor register under the window sits on a
 *     sheet-metal boot that comes up through the subfloor; a round duct runs from a collar on the boot, between two
 *     joists, to the room end of the drawing, where it is cut with the subfloor and the joists. The front cut plane
 *     passes through the joist bay that holds the boot, so the boot and the duct can be seen.
 *   - Flows and overlays: the inside face of the glass carries a heat map of its surface temperature, from red
 *     (20 C, near room temperature) to dark blue (0 C), the span the model produces over the slider range,
 *     coldest along the bottom edge. Cool air from the glass slides down it, over the bead and the stool and falls
 *     to the floor beside the register, in light blue (cooled house air in the house model's legend; never
 *     outdoor mint). Warm air from the register rises to the underside of the stool's nose, curls out round
 *     its front edge, then rises up the face of the glass, drawn in a warm gold that differs from the glass colours. Condensation or frost shows on the bottom of the glass only when the model
 *     says it forms; frost only in a thin strip along the bottom edge, water drops above it. Fog between the
 *     panes and mould on the stool show only on the what goes wrong step.
 *   - Canonical numbers used by the model: at -25 C outdoors the double-pane bottom edge is 4.9 C and the middle
 *     11.8 C; triple-pane 10.7 C and 16.4 C. At 40 % humidity the dew point is 6.9 C.
 *
 * Coordinates: 1 unit is about 5 cm across the wall (X) and the layers are drawn about twice as thick as real;
 * the window and the wall are drawn much shorter than real (Y) so the layers can be seen. Y is up, the subfloor's
 * top is Y 0. X runs from outdoors (-X) into the room (+X); the outer face of the siding is at X -2.16 and the
 * drywall face at X 1.5. The cut plane is Z 0; the drawing runs back to Z -7.0, the side of the rough opening is at
 * Z -5.4. The camera looks from the room side of the cut plane (+X, +Z).
 */

/* ------------------------------------------------------------------ dimensions */

const ZB = -7.0;                                       // back of the section
const RO = { y0: 2.3, y1: 8.9, z: -5.4 };              // rough opening
const X = { sid0: -2.16, sid1: -1.92, fl: -1.88, mem0: -1.84, she0: -1.8, cav0: -1.58, cav1: 1.22, poly1: 1.25, dry1: 1.5, trim1: 1.62 };
const MIR = 11.2;                                      // head details are the sill details mirrored: y -> 11.2 - y
const FR = { x0: -1.88, x1: 0.9, y0: 2.6, y1: 3.2, zJ0: -5.15, zJ1: -4.55 };   // frame
const SA = { x0: -1.5, x1: 0.35, y0: 3.2, base: 3.5, sight: 3.85, zJ0: -4.55, zEdge: -4.25, zSight: -3.85 };
const IGU = { y0: 3.55, y1: 7.65, spacer0: 3.63, spacer1: 3.83, glass0: 3.85, glass1: 7.35 };
const STOOL = { x1: 2.2, y0: 2.9, y1: 3.05 };
const FLOOR = { y0: -0.35, y1: 0, joist0: -1.2, x1: 5.2 };
const TOP = 10.05;
const REG = { x0: 2.25, x1: 3.25, z0: -1.6, z1: -0.2 };
const SP = { edge: -4.17, side: -3.95 };                // spacer: its outer face along the side, and its inner face
const JACK = -5.9, KING = -6.28;                        // the studs beside the opening
const PANE_T = 0.08;
// glass faces along X for each glazing: [x0, x1] of each pane, outdoors first
const GLASS = {
  double: { panes: [[-0.86, -0.78], [-0.42, -0.34]] },
  triple: { panes: [[-0.96, -0.88], [-0.58, -0.5], [-0.2, -0.12]] },
};
for (const g of Object.values(GLASS)) {
  g.gaps = g.panes.slice(1).map((p, i) => [g.panes[i][1], p[0]]);
  g.outer = g.panes[0][1];                   // surface 2, where the low-e coating is
  g.inner = g.panes[g.panes.length - 1][1];  // the room face of the inner pane
  g.legX = g.panes[0][0] - 0.02;             // inner face of the sash's outside leg
}
const VARIANT_NAMES = ["double", "triple"];

const COLOUR = {
  siding: 0xc6cdc4, membrane: 0x9fb4c4, sheathing: 0xd4b384, wood: 0xdcc296, woodDark: 0xcfb183, batt: 0xf0d69b,
  poly: 0x8fb8d4, gypsum: 0xeeece6, trim: 0xf6f3ec, vinyl: 0xf4f2ec, panMembrane: 0x5f86b0, foam: 0xf1c94a,
  tape: 0x3d79c9, spacer: 0x7d8794, sealant: 0x2a2b30, desiccant: 0xd9c7a1, glass: 0xcfeee9, glassEdge: 0x4fa898,
  argon: 0xb9a3ff, metal: 0xcdd1d6, dark: 0x26262b, mould: 0x3c4636, puddle: 0x7cc6ef, weather: 0x3a3d44,
};
const COOL_LIGHT = 0x1593cc;                           // the cool air, deepened for the light theme
// The warm air from the register: a warm gold, so it does not match the salmon and red of the glass heat map.
const WARM_DARK = 0xffe04a, WARM_LIGHT = 0xc28a00;

/* ------------------------------------------------------------------ camera */

// azimuth from straight at the cut plane (+Z) round toward the room (+X), and elevation, in degrees
const TARGET = [1.15, 3.2, -3.4];
function view(az, el, target = TARGET, zoom = 0.8) {
  const a = (az * Math.PI) / 180, e = (el * Math.PI) / 180, D = 30;
  return { position: [target[0] + D * Math.sin(a) * Math.cos(e), target[1] + D * Math.sin(e), target[2] + D * Math.cos(a) * Math.cos(e)], target, zoom };
}
const CAMERA_PRESETS = {
  hero: view(46, 14),
  glass: view(34, 12, [0.8, 3.3, -3.2]),
  frame: view(24, 14, [0.7, 3.3, -3.2]),
  layers: view(40, 12, [0.8, 3.3, -3.2]),
  edge: view(54, 10, [1.0, 3.3, -3.2]),
  dew: view(58, 12, [1.1, 3.3, -3.2]),
  problems: view(46, 14, [1.0, 3.3, -3.2]),
  tryit: view(50, 12, [0.9, 3.3, -3.2]),
};

/* ------------------------------------------------------------------ materials and section shading */

function natural(hex, o = {}) {
  const m = new THREE.MeshStandardMaterial({ color: hex, roughness: 0.9, metalness: 0, ...o });
  m.userData.lockColor = true;
  return m;
}
function part(hex, o = {}) {
  return new THREE.MeshStandardMaterial({ color: hex, roughness: 0.55, metalness: 0.02, ...o });
}

// Section shading for cut faces, drawn on small canvases the way an architect hatches a cut drawing.
const SECTION = {
  wood: { base: "#dcc296", ink: "#a98657", scale: 0.45 },
  sheathing: { base: "#d4b384", ink: "#9c7a48", scale: 0.3 },
  batt: { base: "#f0d69b", ink: "#c4a052", scale: 0.55 },
  gypsum: { base: "#eeece6", ink: "#b2ada3", scale: 0.22 },
  siding: { base: "#c6cdc4", ink: "#8a948a", scale: 0.25 },
  trim: { base: "#f6f3ec", ink: "#cfc6b4", scale: 0.3 },
  foam: { base: "#f1c94a", ink: "#b98f1c", scale: 0.16 },
  steel: { base: "#cdd1d6", ink: "#5a626c", scale: 0.5 },
};
const hatchCache = {};
function hatchTexture(kind) {
  if (kind in hatchCache) return hatchCache[kind];
  if (typeof document === "undefined") return (hatchCache[kind] = null);
  const S = SECTION[kind], N = 128;
  const c = document.createElement("canvas"); c.width = c.height = N;
  const g = c.getContext("2d");
  let seed = 13;
  const rnd = () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; };
  g.fillStyle = S.base; g.fillRect(0, 0, N, N);
  g.strokeStyle = S.ink; g.fillStyle = S.ink; g.lineWidth = 1.5;
  if (kind === "wood" || kind === "trim") {
    for (let k = 0; k < 7; k++) { g.beginPath(); g.arc(N * 0.2, N * 1.15, 20 + k * 19, 0, Math.PI * 2); g.stroke(); }
  } else if (kind === "sheathing") {
    // wood strands pressed into a board
    for (let i = 0; i < 46; i++) { const x = rnd() * N, y = rnd() * N, a = (rnd() - 0.5) * 0.8, l = 8 + rnd() * 14; g.beginPath(); g.moveTo(x, y); g.lineTo(x + Math.cos(a) * l, y + Math.sin(a) * l); g.stroke(); }
  } else if (kind === "batt") {
    g.lineWidth = 2;
    g.beginPath();
    for (let k = 0; k <= 64; k++) { const t = k / 64, a = t * Math.PI * 8; g.lineTo(N / 2 + Math.cos(a) * N * 0.36, t * N + Math.sin(a) * 6); }
    g.stroke();
  } else if (kind === "gypsum") {
    for (let i = 0; i < 60; i++) { g.beginPath(); g.arc(rnd() * N, rnd() * N, 0.8 + rnd() * 1.1, 0, Math.PI * 2); g.fill(); }
  } else if (kind === "siding" || kind === "steel") {
    for (let x = -N; x < N * 2; x += 22) { g.beginPath(); g.moveTo(x, N); g.lineTo(x + N, 0); g.stroke(); }
  } else if (kind === "foam") {
    for (let i = 0; i < 40; i++) { g.beginPath(); g.arc(rnd() * N, rnd() * N, 2 + rnd() * 3, 0, Math.PI * 2); g.stroke(); }
  }
  const t = new THREE.CanvasTexture(c);
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.colorSpace = THREE.SRGBColorSpace;
  t.repeat.set(1 / S.scale, 1 / S.scale);
  return (hatchCache[kind] = t);
}
const hatchMats = {};
function hatch(kind, lock = true) {
  const key = kind + (lock ? "" : "-tint");
  if (hatchMats[key]) return hatchMats[key];
  const t = hatchTexture(kind);
  const m = new THREE.MeshStandardMaterial({ color: t ? 0xffffff : new THREE.Color(SECTION[kind].base).getHex(), map: t, roughness: 0.92, metalness: 0 });
  m.userData.lockColor = lock;
  return (hatchMats[key] = m);
}

/* ------------------------------------------------------------------ geometry helpers */

const rect = (x0, x1, y0, y1) => [[x0, y0], [x1, y0], [x1, y1], [x0, y1]];
const mirrorPts = (pts) => pts.map(([x, y]) => [x, MIR - y]);
function shapeOf(pts, holes = []) {
  const s = new THREE.Shape(pts.map(([x, y]) => new THREE.Vector2(x, y)));
  for (const h of holes) s.holes.push(new THREE.Path(h.map(([x, y]) => new THREE.Vector2(x, y))));
  return s;
}
// A section polygon (in X, Y) extruded back from zFront to zBack. The front face is the cut face and takes
// capMat; the sides take sideMat.
function slab(pts, zFront, zBack, capMat, sideMat = capMat, holes = [], edge = 30) {
  const g = new THREE.ExtrudeGeometry(shapeOf(pts, holes), { depth: zFront - zBack, bevelEnabled: false, curveSegments: 8 });
  g.translate(0, 0, zBack);
  const m = new THREE.Mesh(g, [capMat, sideMat]);
  m.castShadow = true; m.receiveShadow = true;
  addArchitecturalEdges(m, edge);
  return m;
}
function box(x0, x1, y0, y1, z0, z1, mat, edge = 30) {
  const m = new THREE.Mesh(new THREE.BoxGeometry(x1 - x0, y1 - y0, z1 - z0), mat);
  m.position.set((x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2);
  m.castShadow = true; m.receiveShadow = true;
  addArchitecturalEdges(m, edge);
  return m;
}
// a thin layer (membrane, tape) following a polyline in X, Y: the outline of a band of thickness t
function band(path, t) {
  const L = [], R = [];
  for (let i = 0; i < path.length; i++) {
    const p = path[i], a = path[Math.max(0, i - 1)], b = path[Math.min(path.length - 1, i + 1)];
    let nx = 0, ny = 0;
    if (i > 0) { const dx = p[0] - a[0], dy = p[1] - a[1], l = Math.hypot(dx, dy); nx += -dy / l; ny += dx / l; }
    if (i < path.length - 1) { const dx = b[0] - p[0], dy = b[1] - p[1], l = Math.hypot(dx, dy); nx += -dy / l; ny += dx / l; }
    const l = Math.hypot(nx, ny), k = i > 0 && i < path.length - 1 ? 1 / Math.max(0.5, l / 2) : 1;
    nx = (nx / l) * k; ny = (ny / l) * k;
    L.push([p[0] + (nx * t) / 2, p[1] + (ny * t) / 2]); R.push([p[0] - (nx * t) / 2, p[1] - (ny * t) / 2]);
  }
  return [...L, ...R.reverse()];
}
// a flat face in the plane Y = y, facing up (section shading on the top of the drawing)
function topFace(x0, x1, z0, z1, y, mat) {
  const g = new THREE.PlaneGeometry(x1 - x0, z1 - z0).rotateX(-Math.PI / 2);
  const uv = g.attributes.uv;
  for (let i = 0; i < uv.count; i++) uv.setXY(i, uv.getX(i) * (x1 - x0), uv.getY(i) * (z1 - z0));
  const m = new THREE.Mesh(g, mat);
  m.position.set((x0 + x1) / 2, y + 0.003, (z0 + z1) / 2);
  return m;
}
// a flat face in the plane X = x, facing +X (section shading on the room end of the floor)
function endFace(z0, z1, y0, y1, x, mat) {
  const g = new THREE.PlaneGeometry(z1 - z0, y1 - y0).rotateY(Math.PI / 2);
  const uv = g.attributes.uv;
  for (let i = 0; i < uv.count; i++) uv.setXY(i, uv.getX(i) * (z1 - z0), uv.getY(i) * (y1 - y0));
  const m = new THREE.Mesh(g, mat);
  m.position.set(x + 0.003, (y0 + y1) / 2, (z0 + z1) / 2);
  return m;
}
const basic = (hex, o = {}) => new THREE.MeshBasicMaterial({ color: hex, side: THREE.DoubleSide, ...o });

// the top of the sill pan's bevelled strip, from 2.33 at the front to 2.40 at the back
const panTop = (x) => 2.33 + ((x + 1.84) / (0.95 + 1.84)) * 0.07;

// heat-map colours, dark blue (cold) through blue, pale blue, a pale tint near 8 C, salmon to red (warm). The scale spans what the model
// produces over the slider range: the coldest glass is the double-pane edge at -40 C, -0.3 C, and the warmest the
// triple-pane middle at 10 C, 19.9 C. So dark blue is 0 C (and the few tenths below), red is 20 C.
const HEAT = { coldC: 0, warmC: 20 };
const HEAT_STOPS = [[0, new THREE.Color(0x15308f)], [0.18, new THREE.Color(0x2a64d0)], [0.3, new THREE.Color(0x7fb0ec)], [0.4, new THREE.Color(0xeadfd8)], [0.55, new THREE.Color(0xf08a60)], [0.75, new THREE.Color(0xdf4a33)], [1, new THREE.Color(0xb81a18)]];
function heatColour(T, out) {
  const t = Math.max(0, Math.min(1, (T - HEAT.coldC) / (HEAT.warmC - HEAT.coldC)));
  for (let i = 1; i < HEAT_STOPS.length; i++) {
    const [t1, c1] = HEAT_STOPS[i], [t0, c0] = HEAT_STOPS[i - 1];
    if (t <= t1) return out.copy(c0).lerp(c1, (t - t0) / (t1 - t0));
  }
  return out.copy(HEAT_STOPS[HEAT_STOPS.length - 1][1]);
}

export function mount(canvas, ctx = {}) {
  const stage = createStudioStage(canvas, {
    theme: ctx.theme === "dark" ? "dark" : "light",
    frustumSize: 15.5,
    cameraPresets: CAMERA_PRESETS,
    initialCamera: "hero",
    pixelRatioCap: 2,
  });
  stage.root.add(baseMount({ y: FLOOR.joist0 - 0.02, radius: 7.0 }));
  let theme = ctx.theme === "dark" ? "dark" : "light";

  const M = {
    siding: natural(COLOUR.siding), membrane: natural(COLOUR.membrane), sheathing: natural(COLOUR.sheathing),
    wood: natural(COLOUR.wood), woodDark: natural(COLOUR.woodDark), batt: natural(COLOUR.batt), poly: natural(COLOUR.poly),
    gypsum: natural(COLOUR.gypsum), trim: natural(COLOUR.trim, { roughness: 0.6 }),
  };

  /* ---------------------------------------------------------------- the floor: subfloor, joists, rim joist */
  const floor = new THREE.Group(); floor.name = "part_floor";
  floor.add(slab(rect(X.cav0, FLOOR.x1, FLOOR.y0, FLOOR.y1), 0, ZB, hatch("sheathing"), M.woodDark));
  floor.add(slab(rect(X.cav0, -1.22, FLOOR.joist0, FLOOR.y0), 0, ZB, hatch("wood"), M.wood));          // rim joist
  // joists run from the rim joist into the room; the front cut passes through the bay that holds the register's boot
  [[-3.4, -3.65], [-6.75, ZB]].forEach(([z1, z0]) => floor.add(slab(rect(-1.22, FLOOR.x1, FLOOR.joist0, FLOOR.y0), z1, z0, M.wood, M.wood)));
  floor.add(endFace(ZB, 0, FLOOR.y0, FLOOR.y1, FLOOR.x1, hatch("sheathing")));
  [[-3.65, -3.4], [ZB, -6.75]].forEach(([z0, z1]) => floor.add(endFace(z0, z1, FLOOR.joist0, FLOOR.y0, FLOOR.x1, hatch("wood"))));
  stage.registerPart("floor", floor, { anchor: [4.4, FLOOR.y1, -0.6], accent: "gold" });

  /* ---------------------------------------------------------------- the wall's outer layers: siding, membrane, sheathing */
  const cladding = new THREE.Group(); cladding.name = "part_cladding";
  {
    const layers = [
      [X.sid0, X.sid1, hatch("siding"), M.siding, [[FLOOR.joist0, 2.05], [8.72, TOP]]],
      [X.mem0, X.she0, M.membrane, M.membrane, [[FLOOR.joist0, RO.y0], [RO.y1, TOP]]],
      [X.she0, X.cav0, hatch("sheathing"), M.sheathing, [[FLOOR.joist0, RO.y0], [RO.y1, TOP]]],
    ];
    for (const [x0, x1, cap, side, spans] of layers) {
      for (const [y0, y1] of spans) cladding.add(slab(rect(x0, x1, y0, y1), 0, RO.z, cap, side));
      cladding.add(slab(rect(x0, x1, FLOOR.joist0, TOP), RO.z, ZB, side, side));         // past the side of the opening
      cladding.add(topFace(x0, x1, ZB, 0, TOP, cap === side ? side : cap));
    }
  }
  stage.registerPart("cladding", cladding, { anchor: [X.she0 + 0.05, 1.0, 0.003], accent: "gold" });

  /* ---------------------------------------------------------------- framing: plates, rough sill, header, studs */
  const framing = new THREE.Group(); framing.name = "part_framing";
  {
    const W = hatch("wood");
    framing.add(slab(rect(X.cav0, X.cav1, 0, 0.25), 0, ZB, W, M.wood));                              // bottom plate
    framing.add(slab(rect(X.cav0, X.cav1, 2.0, RO.y0), 0, RO.z, W, M.wood));                         // rough sill
    framing.add(slab(rect(X.cav0, X.cav1, RO.y1, 9.75), 0, JACK, W, M.wood));                        // header, bearing on the jack stud
    framing.add(slab(rect(X.cav0, X.cav1, 9.75, TOP), 0, ZB, W, M.wood));                            // top plates
    framing.add(slab(rect(X.cav0, X.cav1, 0.25, RO.y1), RO.z, JACK, M.wood, M.wood));               // jack stud
    framing.add(slab(rect(X.cav0, X.cav1, 0.25, 9.75), JACK, KING, M.wood, M.wood));               // king stud
    framing.add(topFace(X.cav0, X.cav1, ZB, 0, TOP, W));
  }
  stage.registerPart("framing", framing, { anchor: [-0.4, 9.3, 0.003], accent: "gold" });

  const insulation = new THREE.Group(); insulation.name = "part_insulation";
  insulation.add(slab(rect(X.cav0, X.cav1, 0.25, 2.0), 0, RO.z, hatch("batt"), M.batt));
  insulation.add(slab(rect(X.cav0, X.cav1, 0.25, 9.75), KING, ZB, M.batt, M.batt));
  stage.registerPart("insulation", insulation, { anchor: [-0.6, 1.1, 0.003], accent: "gold" });

  /* ---------------------------------------------------------------- air and vapour barrier (poly) and drywall */
  const airBarrier = new THREE.Group(); airBarrier.name = "part_air_barrier";
  {
    const P = M.poly;
    airBarrier.add(slab(band([[1.235, 0.25], [1.235, 2.3125], [1.08, 2.3125]], 0.025), 0, RO.z, P, P));     // laps onto the rough sill
    airBarrier.add(slab(band([[1.235, TOP], [1.235, 8.8875], [1.08, 8.8875]], 0.025), 0, RO.z, P, P));     // laps under the header
    airBarrier.add(slab(rect(X.cav1, X.poly1, 0.25, TOP), RO.z, ZB, P, P));
    airBarrier.add(topFace(X.cav1, X.poly1, ZB, 0, TOP, P));
  }
  stage.registerPart("air_barrier", airBarrier, { anchor: [1.235, 1.3, 0.003], accent: "cobalt" });

  const drywall = new THREE.Group(); drywall.name = "part_drywall";
  {
    const G = hatch("gypsum");
    drywall.add(slab(rect(X.poly1, X.dry1, 0.05, STOOL.y0), 0, ZB, G, M.gypsum));
    drywall.add(slab([[0.9, 8.0], [X.dry1, 8.0], [X.dry1, TOP], [X.poly1, TOP], [X.poly1, 8.12], [0.9, 8.12]], 0, ZB, G, M.gypsum)); // with the return at the head
    drywall.add(slab(rect(0.9, X.dry1, STOOL.y1, 8.0), FR.zJ1, FR.zJ1 - 0.12, M.gypsum, M.gypsum));        // return at the side
    drywall.add(slab(rect(X.poly1, X.dry1, STOOL.y1, 8.12), FR.zJ1 - 0.12, ZB, M.gypsum, M.gypsum));
    drywall.add(topFace(X.poly1, X.dry1, ZB, 0, TOP, G));
  }
  stage.registerPart("drywall", drywall, { anchor: [X.dry1, 9.4, -1.0], accent: "cobalt" });

  /* ---------------------------------------------------------------- inside trim: stool, apron, casing, baseboard */
  const trim = new THREE.Group(); trim.name = "part_trim";
  {
    const T = hatch("trim");
    trim.add(slab(rect(FR.x1, STOOL.x1, STOOL.y0, STOOL.y1), 0, RO.z, T, M.trim));                 // stool, the inside sill
    trim.add(slab(rect(1.08, 1.215, 2.35, STOOL.y0), 0, RO.z, hatch("wood"), M.wood));            // block the stool rests on
    trim.add(slab(rect(X.dry1, X.trim1, 2.45, STOOL.y0), 0, RO.z + 0.15, T, M.trim));                   // apron
    trim.add(slab(rect(X.dry1, X.trim1, 8.03, 8.65), 0, RO.z + 0.15, T, M.trim));                       // head casing
    trim.add(slab(rect(X.dry1, X.trim1, STOOL.y1, 8.03), FR.zJ1 - 0.05, RO.z + 0.15, M.trim, M.trim));           // side casing
    trim.add(slab(rect(X.dry1, X.trim1, 0, 0.45), 0, ZB, T, M.trim));                             // baseboard
  }
  stage.registerPart("trim", trim, { anchor: [1.9, STOOL.y1, -0.3], accent: "teal" });

  /* ---------------------------------------------------------------- sill pan and flashing */
  const sillPan = new THREE.Group(); sillPan.name = "part_sill_pan";
  {
    const pan = part(COLOUR.panMembrane, { roughness: 0.7 });
    sillPan.add(slab([[-1.84, RO.y0], [0.95, RO.y0], [0.95, panTop(0.95)], [-1.84, panTop(-1.84)]], 0, RO.z, hatch("wood"), M.wood)); // bevelled strip
    sillPan.add(slab(rect(0.98, 1.04, RO.y0, 2.72), 0, RO.z, hatch("wood"), M.wood));             // back dam strip
    sillPan.add(slab(band([[-1.86, 2.0], [-1.86, panTop(-1.84) + 0.015], [0.965, panTop(0.95) + 0.015], [0.965, 2.72]], 0.03), 0, RO.z, pan, pan));
    // drip cap over the head: up behind the siding, over the frame's head, and down at the front
    sillPan.add(slab(band([[-1.905, 9.4], [-1.905, 8.66], [-2.32, 8.66], [-2.32, 8.55]], 0.03), 0, RO.z, pan, pan));
  }
  stage.registerPart("sill_pan", sillPan, { anchor: [-1.0, panTop(-1.0) + 0.03, 0.003], accent: "orange" });

  /* ---------------------------------------------------------------- spray foam in the gap */
  const foam = new THREE.Group(); foam.name = "part_foam";
  {
    const F = hatch("foam", false), Fs = part(COLOUR.foam, { roughness: 0.95 });
    foam.add(slab(rect(X.mem0, FR.x1, 8.6, RO.y1), 0, RO.z, F, Fs));                              // head
    foam.add(slab(rect(0.62, FR.x1, panTop(0.62) + 0.03, FR.y0), 0, RO.z, F, Fs));                // inside edge of the sill gap only
    foam.add(slab(rect(X.mem0, FR.x1, FR.y0, 8.6), FR.zJ0, RO.z, Fs, Fs));                        // side
  }
  stage.registerPart("foam", foam, { anchor: [-0.2, 8.75, 0.003], accent: "orange" });

  /* ---------------------------------------------------------------- air-barrier tape */
  const tape = new THREE.Group(); tape.name = "part_tape";
  {
    const tp = part(COLOUR.tape, { roughness: 0.6 });
    tape.add(slab(band([[0.915, 2.95], [0.915, 2.735], [1.06, 2.735], [1.06, 2.335], [1.2, 2.335]], 0.025), 0, FR.zJ0 - 0.15, tp, tp));
    tape.add(slab(band([[0.915, 8.45], [0.915, 8.8625], [1.2, 8.8625]], 0.025), 0, FR.zJ0 - 0.15, tp, tp));
  }
  stage.registerPart("tape", tape, { anchor: [1.06, 2.5, 0.003], accent: "orange" });

  /* ---------------------------------------------------------------- the window frame, with its chambers */
  const vinyl = part(COLOUR.vinyl, { roughness: 0.45 });
  const frame = new THREE.Group(); frame.name = "part_frame";
  {
    const outline = [[FR.x0, FR.y0], [FR.x1, FR.y0], [FR.x1, FR.y1], [-1.6, FR.y1], [-1.6, 3.55], [FR.x0, 3.55]];
    const sillOutline = [...outline, [FR.x0, 3.05], [-2.24, 2.82], [-2.24, 2.72], [FR.x0, 2.72]];
    const holes = [rect(-1.8, -1.15, 2.68, 3.12), rect(-1.05, -0.4, 2.68, 3.12), rect(-0.3, 0.25, 2.68, 3.12), rect(0.35, 0.82, 2.68, 3.12), rect(-1.82, -1.68, 3.26, 3.48)];
    frame.add(slab(sillOutline, 0, FR.zJ0, vinyl, vinyl, holes));
    frame.add(slab(mirrorPts(outline), 0, FR.zJ0, vinyl, vinyl, holes.map(mirrorPts)));
    frame.add(slab(rect(-2.24, FR.x0, 8.45, 8.6), 0, FR.zJ0, vinyl, vinyl));                       // head nose, under the drip cap
    frame.add(box(FR.x0, FR.x1, FR.y0, MIR - FR.y0, FR.zJ0, FR.zJ1, vinyl));                       // side of the frame
    // nailing flange: over the sill pan's front leg at the bottom, behind the drip cap at the top
    frame.add(slab(rect(-1.92, FR.x0, 2.1, 2.66), 0, RO.z - 0.3, vinyl, vinyl));
    frame.add(slab(rect(FR.x0, X.mem0, 8.5, 9.1), 0, RO.z - 0.3, vinyl, vinyl));
    // shims under the frame, on the sill pan
    const shim = natural(COLOUR.woodDark);
    [[0, -0.5], [-4.4, -4.9]].forEach(([z1, z0]) => frame.add(slab([[-0.3, panTop(-0.3) + 0.03], [0.3, panTop(0.3) + 0.03], [0.3, FR.y0], [-0.3, FR.y0]], z1, z0, z1 === 0 ? hatch("wood") : shim, shim)));
  }
  stage.registerPart("frame", frame, { anchor: [-0.72, 2.9, 0.003], accent: "orange" });

  /* ---------------------------------------------------------------- sash, glazing bead and the sealed unit, for each glazing */
  const sash = new THREE.Group(); sash.name = "part_sash";
  const bead = new THREE.Group(); bead.name = "part_bead";
  const panes = new THREE.Group(); panes.name = "part_panes";
  const innerPane = new THREE.Group(); innerPane.name = "part_inner_pane";
  const lowe = new THREE.Group(); lowe.name = "part_lowe";
  const argon = new THREE.Group(); argon.name = "part_argon";
  const spacer = new THREE.Group(); spacer.name = "part_spacer";
  const byVariant = { double: [], triple: [] };

  const glassMat = new THREE.MeshStandardMaterial({ color: COLOUR.glass, roughness: 0.08, metalness: 0.05, transparent: true, opacity: 0.24, depthWrite: false, side: THREE.DoubleSide });
  glassMat.userData.isGlass = true; glassMat.userData.baseOpacity = 0.24; glassMat.userData.baseTransparent = true;
  const glassEdge = basic(COLOUR.glassEdge);
  const argonMat = basic(COLOUR.argon, { transparent: true, opacity: 0.16, depthWrite: false });
  const loweMat = basic(0xf0d27a, { transparent: true, opacity: 0.22, depthWrite: false });
  const loweEdge = basic(0xe8c75a);
  const spacerMat = part(COLOUR.spacer, { roughness: 0.5, metalness: 0.2 });
  const sealMat = new THREE.MeshStandardMaterial({ color: COLOUR.sealant, roughness: 0.8 });
  sealMat.userData.keepDark = true; sealMat.userData.lockColor = true;
  const beads = natural(COLOUR.desiccant);
  const weather = new THREE.MeshStandardMaterial({ color: COLOUR.weather, roughness: 0.9 });
  weather.userData.keepDark = true;
  const loweShimmer = [];

  for (const name of VARIANT_NAMES) {
    const G = GLASS[name];
    const inner = G.panes[G.panes.length - 1];
    const list = byVariant[name];
    const add = (group, obj) => { group.add(obj); list.push(obj); return obj; };

    // sash rail at the bottom and the top, and its side
    const sOut = [[SA.x0, SA.y0], [SA.x1, SA.y0], [SA.x1, SA.base], [G.legX, SA.base], [G.legX, SA.sight], [SA.x0, SA.sight]];
    const sHoles = [rect(-1.42, -1.02, 3.26, 3.44), rect(-0.92, -0.46, 3.26, 3.44), rect(-0.36, 0.27, 3.26, 3.44), rect(-1.42, G.legX - 0.08, 3.56, 3.78)];
    const sg = new THREE.Group();
    sg.add(slab(sOut, 0, SA.zJ0, vinyl, vinyl, sHoles));
    sg.add(slab(mirrorPts(sOut), 0, SA.zJ0, vinyl, vinyl, sHoles.map(mirrorPts)));
    sg.add(box(SA.x0, G.legX, SA.y0, MIR - SA.y0, SA.zJ0, SA.zSight, vinyl));                       // outside leg, side
    sg.add(box(G.legX, SA.x1, SA.y0, MIR - SA.y0, SA.zJ0, SA.zEdge, vinyl));                         // side rail behind the glass edge
    sg.add(box(-1.6, SA.x0, 3.3, SA.base, 0, FR.zJ1, weather, 40));                                  // weatherstrip
    sg.add(box(-1.6, SA.x0, MIR - SA.base, MIR - 3.3, 0, FR.zJ1, weather, 40));
    // setting blocks under the glass unit
    [[0, -0.5], [-3.5, -4.0]].forEach(([z1, z0]) => sg.add(box(G.panes[0][0], inner[1], SA.base, IGU.y0, z0, z1, natural(0x4d5560))));
    add(sash, sg);

    // glazing bead, the snap-in strip that holds the glass from the room side
    const bOut = rect(inner[1] + 0.02, SA.x1, SA.base, SA.sight);
    const bHole = rect(inner[1] + 0.08, SA.x1 - 0.06, SA.base + 0.06, SA.sight - 0.07);
    const bg = new THREE.Group();
    bg.add(slab(bOut, 0, SA.zEdge, vinyl, vinyl, [bHole]));
    bg.add(slab(mirrorPts(bOut), 0, SA.zEdge, vinyl, vinyl, [mirrorPts(bHole)]));
    bg.add(box(inner[1] + 0.02, SA.x1, SA.base, MIR - SA.base, SA.zEdge, SA.zSight, vinyl));
    add(bead, bg);

    // the panes: boxes of glass, with the cut edge drawn in glass green
    const pane = ([x0, x1], group, order) => {
      const g = new THREE.Group();
      const m = new THREE.Mesh(new THREE.BoxGeometry(x1 - x0, IGU.y1 - IGU.y0, -SA.zEdge), glassMat);
      m.position.set((x0 + x1) / 2, (IGU.y0 + IGU.y1) / 2, SA.zEdge / 2);
      m.renderOrder = order;
      const edge = new THREE.Mesh(new THREE.PlaneGeometry(x1 - x0, IGU.y1 - IGU.y0), glassEdge);
      edge.position.set((x0 + x1) / 2, (IGU.y0 + IGU.y1) / 2, 0.002);
      g.add(m, edge);
      return add(group, g);
    };
    G.panes.forEach((p, i) => pane(p, i === G.panes.length - 1 ? innerPane : panes, 2 + i * 3));

    // argon in each gap, the spacer and seals round its edge
    G.gaps.forEach(([x0, x1], i) => {
      const ar = new THREE.Mesh(new THREE.BoxGeometry(x1 - x0, 7.37 - IGU.spacer1, -SP.side), argonMat);
      ar.position.set((x0 + x1) / 2, (IGU.spacer1 + 7.37) / 2, SP.side / 2);
      ar.renderOrder = 3 + i * 3;
      // the gas in the gap next to the room-side pane goes with that pane, so the layers step shows no open gap
      add(i > 0 && i === G.gaps.length - 1 ? innerPane : argon, ar);
      const sp = new THREE.Group();
      const prof = rect(x0, x1, IGU.spacer0, IGU.spacer1);
      const hole = rect(x0 + 0.03, x1 - 0.03, IGU.spacer0 + 0.03, IGU.spacer1 - 0.05);
      sp.add(slab(prof, 0, SP.edge, spacerMat, spacerMat, [hole]));
      sp.add(slab(mirrorPts(prof), 0, SP.edge, spacerMat, spacerMat, [mirrorPts(hole)]));
      sp.add(slab(hole, 0, SP.edge, beads, beads));                                                    // drying beads inside
      sp.add(slab(mirrorPts(hole), 0, SP.edge, beads, beads));
      sp.add(box(x0, x1, IGU.spacer0, MIR - IGU.spacer0, SP.edge, SP.side, spacerMat));                  // side bar
      sp.add(slab(rect(x0, x1, IGU.y0, IGU.spacer0), 0, SA.zEdge, sealMat, sealMat));                 // sealant, bottom, top, side
      sp.add(slab(rect(x0, x1, MIR - IGU.spacer0, IGU.y1), 0, SA.zEdge, sealMat, sealMat));
      sp.add(box(x0, x1, IGU.y0, IGU.y1, SA.zEdge, SP.edge, sealMat));
      add(spacer, sp);
    });

    // low-e coating on surface 2 (and, on the triple-pane unit, a second on surface 5, the gap side of the inner
    // pane): a faint sheet on the glass and a bright line at the cut. The surface-5 coating is on the room-side
    // pane, so it is grouped with that pane and lifts away with it in the layers step.
    const lg = new THREE.Group(), lg5 = new THREE.Group();
    const coats = name === "triple" ? [[G.outer, 1, lg], [inner[0], -1, lg5]] : [[G.outer, 1, lg]];
    for (const [face, dir, grp] of coats) {
      const sheet = new THREE.Mesh(new THREE.PlaneGeometry(-SP.side, 7.37 - IGU.spacer1).rotateY(Math.PI / 2), loweMat);
      sheet.position.set(face + dir * 0.004, (IGU.spacer1 + 7.37) / 2, SP.side / 2);
      sheet.renderOrder = 3;
      const line = new THREE.Mesh(new THREE.PlaneGeometry(0.034, 7.37 - IGU.spacer1), loweEdge);
      line.position.set(face + dir * 0.019, (IGU.spacer1 + 7.37) / 2, 0.004);
      grp.add(sheet, line);
      loweShimmer.push(line);
    }
    add(lowe, lg);
    if (lg5.children.length) add(innerPane, lg5);
  }
  stage.registerPart("sash", sash, { anchor: [-1.1, 3.85, -1.2], accent: "teal" });
  stage.registerPart("bead", bead, { anchor: [0.2, SA.sight, -1.2], accent: "teal" });
  stage.registerPart("panes", panes, { anchor: [-0.82, 6.5, 0.003], accent: "cobalt" });
  stage.registerPart("inner_pane", innerPane, { anchor: [-0.34, 6.6, -0.6], accent: "orange" });
  stage.registerPart("lowe", lowe, { anchor: [-0.77, 6.8, 0.004], accent: "orange" });
  stage.registerPart("argon", argon, { anchor: [-0.6, 5.6, 0.0], accent: "teal" });
  stage.registerPart("spacer", spacer, { anchor: [-0.6, 3.83, 0.003], accent: "orange" });

  /* ---------------------------------------------------------------- floor register, boot and duct */
  const register = new THREE.Group(); register.name = "part_register";
  {
    const metal = part(COLOUR.metal, { roughness: 0.4, metalness: 0.35 });
    const W = REG.x1 - REG.x0, D = REG.z1 - REG.z0, cx = (REG.x0 + REG.x1) / 2, cz = (REG.z0 + REG.z1) / 2;
    register.add(box(REG.x0, REG.x1, 0, 0.035, REG.z0, REG.z0 + 0.1, metal), box(REG.x0, REG.x1, 0, 0.035, REG.z1 - 0.1, REG.z1, metal));
    register.add(box(REG.x0, REG.x0 + 0.1, 0, 0.035, REG.z0, REG.z1, metal), box(REG.x1 - 0.1, REG.x1, 0, 0.035, REG.z0, REG.z1, metal));
    const hole = new THREE.Mesh(new THREE.PlaneGeometry(W - 0.2, D - 0.2).rotateX(-Math.PI / 2), basic(COLOUR.dark));
    hole.position.set(cx, 0.006, cz); hole.userData.keepDark = true;
    register.add(hole);
    const slats = finArray({ count: 9, spacing: 0.088, w: 0.025, h: 0.05, d: D - 0.2, axis: "x", tone: "clayLight" });
    slats.position.set(cx, 0.03, cz);
    register.add(slats);
    // sheet-metal boot: up through the subfloor to the grille, with a round collar on its room side
    const DY = -0.72, bx1 = REG.x1 - 0.05;
    register.add(box(REG.x0 + 0.05, bx1, -1.0, -0.01, REG.z0 + 0.05, REG.z1 - 0.05, metal));
    const collar = new THREE.Mesh(new THREE.CylinderGeometry(0.245, 0.245, 0.12, 32).rotateZ(Math.PI / 2), metal);
    collar.position.set(bx1 + 0.06, DY, cz);
    addArchitecturalEdges(collar, 30);
    register.add(collar);
    // the round duct from the collar to the room end of the drawing, where it is cut with the subfloor and joists
    const ductLen = FLOOR.x1 - (bx1 + 0.1);
    const duct = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.22, ductLen, 32, 1, true).rotateZ(Math.PI / 2), new THREE.MeshStandardMaterial({ color: COLOUR.metal, roughness: 0.4, metalness: 0.35, side: THREE.DoubleSide }));
    duct.position.set(bx1 + 0.1 + ductLen / 2, DY, cz);
    addArchitecturalEdges(duct, 30);
    register.add(duct);
    // the duct is cut with the floor at the room end of the drawing: its sheet metal shows as a dark ring, and the
    // cut is shaded with section hatching, like the cut ends of the subfloor and the joists beside it
    const ring = new THREE.Mesh(new THREE.RingGeometry(0.2, 0.245, 32).rotateY(Math.PI / 2), basic(0x5d636a));
    ring.position.set(FLOOR.x1 + 0.005, DY, cz);
    register.add(ring);
    const capGeo = new THREE.CircleGeometry(0.205, 32).rotateY(Math.PI / 2);
    { const uv = capGeo.attributes.uv; for (let i = 0; i < uv.count; i++) uv.setXY(i, uv.getX(i) * 0.41, uv.getY(i) * 0.41); }
    const cap = new THREE.Mesh(capGeo, hatch("steel"));
    cap.position.set(FLOOR.x1 + 0.003, DY, cz);
    register.add(cap);
  }
  stage.registerPart("register", register, { anchor: [REG.x1 - 0.1, 0.035, (REG.z0 + REG.z1) / 2], accent: "orange" });

  /* ---------------------------------------------------------------- heat map on the inside face of the glass */
  const heatMap = new THREE.Group(); heatMap.name = "part_heat_map";
  const HM = { fall: 1.0, nz: 18, ny: 30, z0: SA.zSight, z1: -0.004, y0: IGU.glass0, y1: IGU.glass1 };
  const hmGeo = new THREE.PlaneGeometry(HM.z1 - HM.z0, HM.y1 - HM.y0, HM.nz, HM.ny).rotateY(Math.PI / 2);
  hmGeo.translate(0, (HM.y0 + HM.y1) / 2, (HM.z0 + HM.z1) / 2);
  const hmCount = hmGeo.attributes.position.count;
  hmGeo.setAttribute("color", new THREE.BufferAttribute(new Float32Array(hmCount * 3), 3));
  const hmMesh = new THREE.Mesh(hmGeo, new THREE.MeshBasicMaterial({ vertexColors: true, transparent: true, opacity: 0.9, depthWrite: false, side: THREE.DoubleSide }));
  hmMesh.renderOrder = 12;
  heatMap.add(hmMesh);
  // a faint sheen over the colours, so the coloured face still reads as a pane of glass
  const sheenTex = (() => {
    if (typeof document === "undefined") return null;
    const c = document.createElement("canvas"); c.width = 128; c.height = 256;
    const g = c.getContext("2d");
    g.clearRect(0, 0, 128, 256);
    for (const [x, w, a] of [[30, 26, 0.3], [72, 9, 0.24]]) {
      const grad = g.createLinearGradient(x, 0, x + w, 0);
      grad.addColorStop(0, "rgba(255,255,255,0)"); grad.addColorStop(0.5, `rgba(255,255,255,${a})`); grad.addColorStop(1, "rgba(255,255,255,0)");
      g.save(); g.translate(0, 256); g.transform(1, 0, 0.55, 1, 0, 0); g.translate(0, -256);
      g.fillStyle = grad; g.fillRect(x - 160, 0, w, 256); g.restore();
    }
    g.strokeStyle = "rgba(255,255,255,0.55)"; g.lineWidth = 3; g.strokeRect(1.5, 1.5, 125, 253);
    const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace;
    return t;
  })();
  const sheen = new THREE.Mesh(new THREE.PlaneGeometry(HM.z1 - HM.z0, HM.y1 - HM.y0).rotateY(Math.PI / 2).translate(0.003, (HM.y0 + HM.y1) / 2, (HM.z0 + HM.z1) / 2),
    new THREE.MeshBasicMaterial({ color: 0xffffff, map: sheenTex, transparent: true, opacity: sheenTex ? 1 : 0, depthWrite: false, side: THREE.DoubleSide }));
  sheen.renderOrder = 13;
  heatMap.add(sheen);
  stage.registerPart("heat_map", heatMap, { anchor: [0, IGU.glass0 + 0.05, -0.35], accent: "orange" });
  const tmpC = new THREE.Color();
  let hmKey = "";
  function paintHeatMap(edgeC, centreC) {
    const key = edgeC + "/" + centreC;
    if (key === hmKey) return;
    hmKey = key;
    const pos = hmGeo.attributes.position, col = hmGeo.attributes.color;
    for (let i = 0; i < hmCount; i++) {
      const y = pos.getY(i), z = pos.getZ(i);
      // illustrative shape: coldest along the bottom, a little cold along the top and the side
      const k = Math.max(Math.exp(-(y - HM.y0) / HM.fall), 0.5 * Math.exp(-(HM.y1 - y) / 0.35), 0.55 * Math.exp(-(z - HM.z0) / 0.35));
      heatColour(centreC - (centreC - edgeC) * k, tmpC);
      col.setXYZ(i, tmpC.r, tmpC.g, tmpC.b);
    }
    col.needsUpdate = true;
  }

  /* ---------------------------------------------------------------- condensation and frost on the inside face */
  const condensation = new THREE.Group(); condensation.name = "part_condensation";
  const DROPS = 300;
  const dropMat = new THREE.MeshStandardMaterial({ color: 0xe6f5ff, roughness: 0.12, metalness: 0.0, transparent: true, opacity: 0.92 });
  dropMat.userData.lockColor = true; dropMat.userData.isLiquid = true; dropMat.userData.baseOpacity = 0.92;
  const drops = new THREE.InstancedMesh(new THREE.SphereGeometry(1, 10, 8), dropMat, DROPS);
  drops.renderOrder = 14;
  const dropSpots = [];
  {
    let seed = 29;
    const rnd = () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; };
    for (let i = 0; i < DROPS; i++) {
      // more of them low down, where they gather
      const y = IGU.glass0 + 0.02 + Math.pow(rnd(), 1.7) * (IGU.glass1 - IGU.glass0 - 0.06);
      dropSpots.push({ y, z: SA.zSight + 0.04 + rnd() * (-SA.zSight - 0.08), r: 0.018 + rnd() * 0.03 });
    }
  }
  condensation.add(drops);
  const frostTex = (() => {
    if (typeof document === "undefined") return null;
    const c = document.createElement("canvas"); c.width = 256; c.height = 64;
    const g = c.getContext("2d");
    let seed = 5;
    const rnd = () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; };
    g.clearRect(0, 0, 256, 64);
    g.strokeStyle = "rgba(255,255,255,0.95)"; g.lineWidth = 1.2;
    for (let i = 0; i < 90; i++) {
      let x = rnd() * 256, y = 64 - rnd() * 20, a = -Math.PI / 2 + (rnd() - 0.5) * 1.6;
      g.beginPath(); g.moveTo(x, y);
      for (let k = 0; k < 6; k++) { x += Math.cos(a) * 5; y += Math.sin(a) * 5; a += (rnd() - 0.5) * 0.9; g.lineTo(x, y); }
      g.stroke();
    }
    const grad = g.createLinearGradient(0, 64, 0, 0);
    grad.addColorStop(0, "rgba(240,248,255,0.85)"); grad.addColorStop(1, "rgba(240,248,255,0.05)");
    g.fillStyle = grad; g.fillRect(0, 0, 256, 64);
    const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace;
    return t;
  })();
  const frost = new THREE.Mesh(new THREE.PlaneGeometry(-SA.zSight - 0.01, 1).rotateY(Math.PI / 2).translate(0, 0.5, SA.zSight / 2), new THREE.MeshBasicMaterial({ color: 0xffffff, map: frostTex, transparent: true, opacity: 0.95, depthWrite: false, side: THREE.DoubleSide }));
  frost.position.y = IGU.glass0;
  frost.renderOrder = 15;
  condensation.add(frost);
  stage.registerPart("condensation", condensation, { anchor: [0, IGU.glass0 + 0.06, -1.6], accent: "cobalt" });
  const dummy = new THREE.Object3D();
  let dropKey = "";
  function placeDrops(bandTop, show, floorY = IGU.glass0) {
    const key = show ? bandTop.toFixed(3) + "/" + floorY.toFixed(3) : "none";
    if (key === dropKey) return;
    dropKey = key;
    dropSpots.forEach((s, i) => {
      const on = show && s.y < bandTop && s.y > floorY;
      const r = on ? s.r * (s.y < IGU.glass0 + 0.2 ? 1.25 : 1) : 0.0001;
      dummy.position.set(0, s.y, s.z); dummy.scale.set(r * 0.35, r, r); dummy.updateMatrix();
      drops.setMatrixAt(i, dummy.matrix);
    });
    drops.instanceMatrix.needsUpdate = true;
  }

  /* ---------------------------------------------------------------- flows: cool air down the glass, warm air up from the register */
  const coolRibbons = {}, coolGroup = new THREE.Group();
  for (const name of VARIANT_NAMES) {
    const x = GLASS[name].inner + 0.12;
    // down the glass, over the bead and the stool, off its nose and down to the floor, then a short way out across
    // the floor, drifting away from the register (which sits nearer the front, Z -1.6 to -0.2)
    const path = (z, dz) => [[x, 7.1, z], [x, 6.0, z], [x, 4.8, z], [x, 4.12, z], [x + 0.18, 3.96, z], [0.3, 3.93, z], [0.62, 3.6, z], [0.95, 3.2, z], [1.5, 3.13, z], [2.05, 3.12, z], [2.35, 2.95, z], [2.46, 2.3, z], [2.5, 1.2, z + dz * 0.2], [2.6, 0.35, z + dz * 0.5], [2.95, 0.09, z + dz * 0.8], [3.5, 0.07, z + dz]];
    const r = flowRibbon({ curves: [path(-2.15, -0.35), path(-3.45, -0.35)], radius: 0.05, color: FLOW.coolAir, speed: 0.32, particleCount: 26, opacity: 0.85, swirlAmp: 0.01 });
    coolRibbons[name] = r;
    coolGroup.add(r.group);
    byVariant[name].push(r.group);
  }
  const coolAir = new THREE.Group(); coolAir.name = "part_cold_air"; coolAir.add(coolGroup);
  // the label's dot sits on the back ribbon where it falls past the apron, clear of the warm air
  stage.registerPart("cold_air", coolAir, { anchor: [2.49, 1.55, -3.5], accent: "cobalt" });

  // up from the register to the underside of the stool's nose (the nose is at X 2.2, its underside at Y 2.9), out
  // along the underside and round the nose's front edge, back across the top of the stool close to it, then up the
  // face of the glass and out under the head
  const warmPath = (z) => [[2.62, 0.06, z], [2.56, 0.7, z], [2.42, 1.5, z], [2.26, 2.2, z], [2.12, 2.62, z], [2.2, 2.78, z], [2.45, 2.8, z], [2.68, 2.88, z], [2.73, 3.05, z], [2.6, 3.19, z], [2.3, 3.21, z], [1.8, 3.21, z], [1.3, 3.25, z], [0.85, 3.52, z], [0.6, 4.1, z], [0.48, 4.9, z], [0.44, 5.8, z], [0.47, 6.75, z], [0.62, 7.25, z], [1.1, 7.55, z], [1.9, 7.78, z], [2.7, 7.86, z]];
  const warm = flowRibbon({ curves: [warmPath(-0.55), warmPath(-1.25)], radius: 0.05, color: WARM_DARK, speed: 0.4, particleCount: 24, opacity: 0.85, swirlAmp: 0.01 });
  const warmAir = new THREE.Group(); warmAir.name = "part_warm_air"; warmAir.add(warm.group);
  stage.registerPart("warm_air", warmAir, { anchor: [2.4, 1.6, -1.25], accent: "orange" });   // on the back ribbon as it rises from the register
  // The flows are drawn after the heat map, the drops and the frost on the glass (render order 12 to 15), so where
  // they pass in front of the glass they show clearly and are not washed into its colours.
  for (const g of [warmAir, coolAir]) g.traverse((o) => { if (o.isMesh) o.renderOrder += 14; });

  /* ---------------------------------------------------------------- what goes wrong: fog between the panes, mould and water on the stool */
  const fog = new THREE.Group(); fog.name = "part_fog";
  const fogTex = (() => {
    if (typeof document === "undefined") return null;
    const c = document.createElement("canvas"); c.width = c.height = 128;
    const g = c.getContext("2d");
    let seed = 3;
    const rnd = () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; };
    for (let i = 0; i < 70; i++) {
      const x = rnd() * 128, y = rnd() * 128, r = 10 + rnd() * 26;
      const grad = g.createRadialGradient(x, y, 0, x, y, r);
      grad.addColorStop(0, "rgba(255,255,255,0.55)"); grad.addColorStop(1, "rgba(255,255,255,0)");
      g.fillStyle = grad; g.fillRect(x - r, y - r, r * 2, r * 2);
    }
    const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace;
    return t;
  })();
  const fogSheet = new THREE.Mesh(new THREE.PlaneGeometry(-SP.side - 0.05, IGU.glass1 - IGU.spacer1).rotateY(Math.PI / 2), new THREE.MeshBasicMaterial({ color: 0xf4f6f8, map: fogTex, transparent: true, opacity: 0.9, depthWrite: false, side: THREE.DoubleSide }));
  fogSheet.position.set(0, (IGU.spacer1 + IGU.glass1) / 2, SP.side / 2);
  fogSheet.renderOrder = 9;
  fog.add(fogSheet);
  stage.registerPart("fog", fog, { anchor: [0, 6.3, -1.0], accent: "orange" });

  const mould = new THREE.Group(); mould.name = "part_mould";
  {
    const puddle = new THREE.Mesh(new THREE.CircleGeometry(1, 40).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ color: COLOUR.puddle, transparent: true, opacity: 0.7, depthWrite: false }));
    puddle.scale.set(0.42, 1, 1.6); puddle.position.set(1.32, STOOL.y1 + 0.004, -2.6);
    mould.add(puddle);
    const spotMat = new THREE.MeshBasicMaterial({ color: COLOUR.mould });
    spotMat.userData.keepDark = true;
    const N = 70, spots = new THREE.InstancedMesh(new THREE.CircleGeometry(1, 10).rotateX(-Math.PI / 2), spotMat, N);
    spots.userData.keepDark = true;
    let seed = 41;
    const rnd = () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; };
    for (let i = 0; i < N; i++) {
      const z = -0.15 - Math.pow(rnd(), 0.8) * 4.2, x = FR.x1 + 0.03 + Math.pow(rnd(), 2.2) * 0.45, r = 0.012 + rnd() * 0.03;
      dummy.position.set(x, STOOL.y1 + 0.006, z); dummy.scale.set(r, 1, r); dummy.rotation.set(0, 0, 0); dummy.updateMatrix();
      spots.setMatrixAt(i, dummy.matrix);
    }
    mould.add(spots);
  }
  stage.registerPart("mould", mould, { anchor: [FR.x1 + 0.15, STOOL.y1 + 0.006, -3.6], accent: "ember" });

  /* ---------------------------------------------------------------- animation */
  const num = (v, f) => (Number.isFinite(Number(v)) ? Number(v) : f);
  let currentStep = null, variantNow = "";
  const handle = sceneHandle(stage, (d, sim, t) => {
    const name = sim.variant === "triple" ? "triple" : "double";
    if (name !== variantNow) {
      variantNow = name;
      for (const n of VARIANT_NAMES) for (const o of byVariant[n]) o.visible = n === name;
      const G = GLASS[name];
      heatMap.position.x = G.inner + 0.004;
      condensation.position.x = G.inner + 0.012;
      fog.position.x = (G.gaps[G.gaps.length - 1][0] + G.gaps[G.gaps.length - 1][1]) / 2;
    }
    const edgeC = num(sim.edgeC, 4.9), centreC = num(sim.centreC, 11.8);
    paintHeatMap(edgeC, centreC);

    // condensation: a band along the bottom that grows as the dew point climbs toward the centre temperature
    const wet = Boolean(sim.edgeWet), isFrost = Boolean(sim.frost);
    condensation.userData.hiddenBySim = !wet;
    const wetNorm = num(sim.wetNorm, 0);
    const bandTop = sim.centreWet ? IGU.glass1 : IGU.glass0 + 0.16 + 1.1 * wetNorm;
    // Frost only where the glass is below 0 C: the bottom strip, found from the same fall-off the heat map uses.
    // Above that strip the glass is above 0 C, so any condensation there is water.
    let frostTop = IGU.glass0;
    if (isFrost) {
      const ratio = centreC / Math.max(0.1, centreC - edgeC);   // T(y) = centre - (centre - edge) x exp(-d / fall)
      const d = ratio >= 1 ? HM.y1 - HM.y0 : ratio <= 0 ? 0 : -HM.fall * Math.log(ratio);
      frostTop = Math.min(bandTop, IGU.glass0 + Math.max(0.16, d));
    }
    placeDrops(bandTop, wet, frostTop);
    frost.visible = wet && isFrost;
    frost.scale.y = Math.max(0.05, frostTop - IGU.glass0 + 0.02);

    // the low-e line shimmers gently
    const h = 0.12 + 0.025 * Math.sin(t * 1.3);
    loweShimmer.forEach((m) => m.material.color.setHSL(h, 0.8, 0.56));

    const cold = num(sim.coldNorm, 0.75);
    const coolOpts = { speedScale: 0.4 + 1.2 * cold, opacityScale: 0.5 + 0.6 * cold, colorHex: theme === "dark" ? FLOW.coolAir : COOL_LIGHT };
    for (const n of VARIANT_NAMES) coolRibbons[n].update(d, coolOpts);
    warm.update(d, { speedScale: 1, opacityScale: 1, colorHex: theme === "dark" ? WARM_DARK : WARM_LIGHT });
  });

  const baseUpdate = handle.update;
  handle.update = (dt, sim, params, step) => { currentStep = step || null; baseUpdate(dt, sim); };
  const baseTheme = handle.setTheme;
  handle.setTheme = (th) => { theme = th === "dark" ? "dark" : "light"; baseTheme(th); };

  // Labels on parts whose position depends on the glazing (the panes sit at different depths in a double- and a
  // triple-pane sash), and labels that sit on another spot of their part in some steps.
  const midGap = (G) => (G.gaps[0][0] + G.gaps[0][1]) / 2;
  const VARIANT_ANCHORS = {
    inner_pane: (G) => [G.inner, 6.4, -0.7],
    panes: (G) => [G.panes[0][1], 6.6, 0.003],
    lowe: (G) => [G.outer + 0.019, 6.9, 0.004],
    argon: (G) => [midGap(G), 5.4, 0.0],
    spacer: (G) => [midGap(G), IGU.spacer1, 0.003],
    heat_map: () => [0, IGU.glass0 + 0.05, -0.35],   // near the cut, clear of the air flows in front of the glass
    condensation: () => [0, IGU.glass0 + 0.06, -1.6],
    fog: () => [0, 6.3, -1.0],
  };
  const parts = { inner_pane: innerPane, panes, lowe, argon, spacer, heat_map: heatMap, condensation, fog };
  const tmpV = new THREE.Vector3();
  const baseCallout = handle.getCalloutPos;
  handle.getCalloutPos = (id) => {
    const base = baseCallout(id);
    const fn = VARIANT_ANCHORS[id];
    if (!fn || !base) return base;
    const a = fn(GLASS[variantNow || "double"]);
    const w = canvas.clientWidth || canvas.width || 800, hgt = canvas.clientHeight || canvas.height || 600;
    const pos = projectObjectAnchor(parts[id], tmpV.set(a[0], a[1], a[2]), stage.camera, w, hgt, base.visible !== false);
    if (parts[id].userData.hiddenBySim) return { ...pos, visible: false };
    return pos;
  };
  void currentStep;
  return handle;
}

globalThis.STUDIO_SCENE = { mount };
