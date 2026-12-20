import * as THREE from "three";
import { addArchitecturalEdges, baseMount, createStudioStage, flowRibbon, projectObjectAnchor } from "lesson-engine";
import { FLOW, sceneHandle } from "../_shared/scene-kit.mjs";

/**
 * The eave of a house roof in winter, drawn cut open like an architect's section. The cut plane is Z 0 and faces the
 * camera: every layer the plane passes through (wall, top plate, ceiling, attic insulation, baffle, roof sheathing,
 * membrane, shingles, snow, gutter) shows as a shaded cut face there. The slice runs 1.24 m back into the house
 * (Z -1.24) and is cut again on the right at X 3.85, part way up the roof.
 *
 * VERIFIED_ARCHITECTURE (one common Canadian layout; houses differ, see the Evidence limits):
 *   - Outside wall, from outside in: siding, wall sheathing, a 2x6 stud wall with batts, drywall. It stands on the
 *     subfloor of the floor below and carries a double top plate at Y 0.
 *   - Roof trusses sit on the top plate, about 600 mm apart (Z -0.33 and Z -0.95). The cut plane passes through the
 *     space between two trusses, so no truss is cut; the nearest one is seen behind the plane. Each truss has a
 *     sloping top chord (the rafter, 5 in 12 slope), a flat bottom chord that holds the ceiling, two webs and steel
 *     truss plates. The top chord runs past the wall as the overhang and ends at the fascia board.
 *   - Ceiling: drywall under the bottom chords. Blown insulation lies on it, as deep as the RSI value asks (about
 *     40 mm for each RSI 1). Where the roof comes down at the eave there is less room, so the insulation thins out
 *     against the baffle.
 *   - Baffle: a foam trough under the roof sheathing from the wall to about 1.2 m in, which keeps a channel open
 *     for outdoor air from the soffit vent and holds the insulation back from it. Outdoor air comes in through the
 *     vent grille in the soffit, up the baffle channel, across the attic and out through a roof vent near the top.
 *   - Roof: OSB sheathing on the top chords, then an ice and water membrane along the eave (from the edge to a
 *     little past the inside face of the wall, narrower than the code now asks for, as on many older roofs) with ordinary synthetic underlay above it, then shingles. There is a
 *     joint in the sheathing at X 0.42, just above the top edge of the membrane. About 200 mm of snow lies on top.
 *     The gutter hangs on the fascia; the soffit closes the underside of the overhang.
 *   - Warm air leaks: a recessed pot light in the ceiling (drawn cut in half), with the insulation held back from it,
 *     and an attic hatch with a loose panel resting on its stops. Warm house air rises through both into the attic.
 *     The sealed version adds an airtight cover over the pot light and weatherstrip around the hatch panel.
 *   - What the model shows: where the shingles under the snow are above 0 C the snow melts from below; meltwater runs
 *     down under the snow to the cold overhang and freezes into an ice dam with icicles. Water ponds behind the dam,
 *     backs up under the shingles past the top of the membrane, drips through the sheathing joint onto the baffle and
 *     top plate, and stains the wall. Frost forms on the nail tips under the sheathing when the attic is cold enough
 *     and moist house air leaks in.
 *   - Colours: outdoor air mint (deepened in the light theme), warm house air tan, meltwater light blue, a heat map
 *     from warm orange through pale at 0 C to blue below freezing. The house is in calm natural tones; the pot light,
 *     hatch, vent, gutter, membrane and baffle carry fuller colour.
 *
 * Coordinates: 1 unit is 1 m. Y is up; the top of the wall's top plate (and the top of the ceiling drywall) is
 * Y 0. X runs from outdoors (-X) into the house (+X); the outside face of the wall framing is X 0 and the inside
 * face of the drywall X 0.156. The slope rises 5 in 12: the underside of the sheathing is at Y = 0.1854 + 5/12 X.
 * The shingles end at X -0.645, the gutter's outer lip is at X -0.78. The room below is drawn only 0.45 m tall
 * (the wall is cut short) and the roof layers a little thicker than real; the camera looks from in front of the
 * cut plane, a little from above.
 */

const S = 5 / 12;
const XR = 3.85, D = 1.24, ZB = -D;
const ySu = (x) => 0.1854 + S * x;            // underside of sheathing, top of the top chords
const yRu = (x) => 0.089 + S * x;             // underside of the top chords
const ySh = (x) => ySu(x) + 0.022;           // top of sheathing
const yUl = (x) => ySh(x) + 0.015;           // top of membrane or underlay
const yT = (x) => yUl(x) + 0.024;            // top of shingles
const ySn = (x) => yT(x) + 0.2167;           // top of 200 mm of snow (measured square to the roof)
const yB = (x) => 0.1314 + S * x;             // underside of the baffle
const BAF = { x1: 1.2, t: 0.014 };
const TRUSS_Z = [-0.33, -0.95], TT = 0.038;
const XE = -0.645, XF0 = -0.625, XF1 = -0.6;  // shingle edge, fascia outer and inner faces
const MEMB_X1 = 0.28, JOINT_X = 0.42;
const VENT = { x0: 3.22, x1: 3.48, t0: 3.24, t1: 3.46, zb: -0.13, zt: -0.11, top: 2.04 };
const POT = { x: 1.45, r: 0.085, top: 0.17, gx0: 1.3, gx1: 1.6, gz: -0.17 };
const HATCH = { x0: 2.4, x1: 2.95, zb: -0.26, bx0: 2.36, bx1: 2.99, bz: -0.3, top: 0.45 };
const FLOOR = { sub0: -0.507, sub1: -0.488, bot: -0.7 };
const WALL = { plateBot: -0.076, botPlate: -0.45 };
const POOL_Y = 0.39;
const SOFFIT_V = { x0: -0.47, x1: -0.16, n: 7 };  // the soffit vent opening the outdoor air comes in through
const ZF = 0.016;                              // flows run just in front of the cut plane

const COLOUR = {
  wood: 0xdcc296, osb: 0xd4b27e, gypsum: 0xeeece6, fill: 0xf0d79c, batt: 0xf0d595, snow: 0xf3f6f9,
  shingle: 0x76706a, underlay: 0xbcc3cb, membrane: 0x4d72a6, siding: 0xc5ccc4, alu: 0xe4e7ea, gutter: 0x8f9aa6,
  baffle: 0x5fa8e0, plate: 0xa9b0b8, ice: 0xb4dcf7, pool: 0x4aa3ff, stain: 0xb07d3c, can: 0xb9bec4, trim: 0xf6f5f1,
  hatch: 0xcfae7c, seal: 0x464b52, vent: 0x8e98a3, frost: 0xffffff, nail: 0x9aa1a8,
};
const AIR_LIGHT = 0x14a879;                    // outdoor air, deepened for the light theme
const WARM_DARK = 0xe2b386, WARM_LIGHT = 0x9a6436;     // warm house air: a brighter tan than FLOW.staleAir, so it reads on the dark ground
const MELT_DARK = FLOW.drain, MELT_LIGHT = 0x1f78d1;

// Camera presets: azimuth (degrees, positive looks from the right, the house side) and elevation.
const TARGET = [1.55, 0.03, -0.5];
function view(az, el, target = TARGET) {
  const a = (az * Math.PI) / 180, e = (el * Math.PI) / 180, R = 14;
  return { position: [target[0] + R * Math.sin(a) * Math.cos(e), target[1] + R * Math.sin(e), target[2] + R * Math.cos(a) * Math.cos(e)], target, zoom: 1.0 };
}
const CAMERA_PRESETS = {
  hero: view(16, 10),
  heat: view(7, 6),
  leaks: view(14, 9),
  layers: view(14, 16),
  dam: view(12, 9),
  backup: view(22, 8),
  problems: view(20, 8),
  tryit: view(9, 7, [1.04, 0.36, -0.5]),
};

/* ------------------------------------------------------------------ materials and section shading */

function natural(hex, o = {}) {
  const m = new THREE.MeshStandardMaterial({ color: hex, roughness: 0.9, metalness: 0, ...o });
  m.userData.lockColor = true;
  return m;
}
function equip(hex, o = {}) {
  return new THREE.MeshStandardMaterial({ color: hex, roughness: 0.6, metalness: 0.1, ...o });
}

const SECTION = {
  wood: { base: "#dcc296", ink: "#a98657", scale: 0.12 },
  osb: { base: "#d4b27e", ink: "#9c7a48", scale: 0.08 },
  gypsum: { base: "#eeece6", ink: "#b2ada3", scale: 0.08 },
  fill: { base: "#f0d79c", ink: "#c09a4a", scale: 0.16 },
  batt: { base: "#f2d89c", ink: "#c09a4a", scale: 0.14 },
  snow: { base: "#f4f7fa", ink: "#bccad6", scale: 0.2 },
  ice: { base: "#b4dcf7", ink: "#5f93c2", scale: 0.12 },
  shingle: { base: "#76706a", ink: "#4c4844", scale: 0.05 },
  underlay: { base: "#bcc3cb", ink: "#8d949c", scale: 0.05 },
  membrane: { base: "#4d72a6", ink: "#2f4f7c", scale: 0.05 },
  siding: { base: "#c9d0c8", ink: "#8d968c", scale: 0.08 },
  metal: { base: "#7d8894", ink: "#4f5964", scale: 0.05 },
  soffit: { base: "#e4e7ea", ink: "#8b939b", scale: 0.05 },
};
const hatchCache = {};
function hatchTexture(kind) {
  if (kind in hatchCache) return hatchCache[kind];
  if (typeof document === "undefined") return (hatchCache[kind] = null);
  const H = SECTION[kind], N = 128;
  const c = document.createElement("canvas"); c.width = c.height = N;
  const g = c.getContext("2d");
  let seed = 11;
  const rnd = () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; };
  g.fillStyle = H.base; g.fillRect(0, 0, N, N);
  g.strokeStyle = H.ink; g.fillStyle = H.ink; g.lineWidth = 1.6;
  if (kind === "wood") {
    g.lineWidth = 1.3;
    for (let k = 0; k < 7; k++) { g.beginPath(); g.arc(N * 0.15, N * 1.1, 22 + k * 19, 0, Math.PI * 2); g.stroke(); }
  } else if (kind === "osb") {
    for (let i = 0; i < 26; i++) { const x = rnd() * N, y = rnd() * N, a = rnd() * 3; g.beginPath(); g.moveTo(x, y); g.lineTo(x + 16 * Math.cos(a), y + 6 * Math.sin(a)); g.stroke(); }
  } else if (kind === "gypsum" || kind === "snow") {
    for (let i = 0; i < (kind === "snow" ? 34 : 60); i++) { g.beginPath(); g.arc(rnd() * N, rnd() * N, 0.9 + rnd(), 0, Math.PI * 2); g.fill(); }
  } else if (kind === "fill") {
    // loose-fill insulation: small curls
    g.lineWidth = 1.5;
    for (let i = 0; i < 30; i++) { g.beginPath(); g.arc(rnd() * N, rnd() * N, 3 + rnd() * 4, rnd() * 3, rnd() * 3 + 3.5); g.stroke(); }
  } else if (kind === "batt") {
    g.lineWidth = 2; g.beginPath();
    for (let k = 0; k <= 64; k++) { const t = k / 64, a = t * Math.PI * 8; g.lineTo(N / 2 + Math.cos(a) * N * 0.36, t * N + Math.sin(a) * 6); }
    g.stroke();
  } else if (kind === "ice") {
    g.lineWidth = 1.2;
    for (let x = -N; x < N * 2; x += 22) { g.beginPath(); g.moveTo(x, N); g.lineTo(x + N * 0.6, 0); g.stroke(); }
  } else if (kind === "shingle") {
    g.fillStyle = "#9a948d";
    for (let i = 0; i < 70; i++) { g.beginPath(); g.arc(rnd() * N, rnd() * N, 1.2, 0, Math.PI * 2); g.fill(); }
  } else if (kind === "siding" || kind === "metal" || kind === "underlay" || kind === "membrane") {
    for (let y = 0; y < N; y += 32) { g.beginPath(); g.moveTo(0, y); g.lineTo(N, y + 8); g.stroke(); }
  } else if (kind === "soffit") {
    for (let x = 6; x < N; x += 16) { g.fillRect(x, 0, 5, N); }
  }
  const t = new THREE.CanvasTexture(c);
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.colorSpace = THREE.SRGBColorSpace;
  t.repeat.set(1 / H.scale, 1 / H.scale);
  return (hatchCache[kind] = t);
}
const sectionMats = {};
function sectionMat(kind, offset = false) {
  const key = kind + (offset ? "-o" : "");
  if (sectionMats[key]) return sectionMats[key];
  const t = hatchTexture(kind);
  const m = new THREE.MeshStandardMaterial({ color: t ? 0xffffff : new THREE.Color(SECTION[kind].base).getHex(), map: t, roughness: 0.95, metalness: 0 });
  if (offset) Object.assign(m, { polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2 });
  m.userData.lockColor = true;
  return (sectionMats[key] = m);
}

// An extruded section: the polygon [x, y] runs from Z z0 to Z z1. The two ends get the cap material (the section
// shading), the long faces the side material.
function prismGeo(pts, z0, z1) {
  const g = new THREE.ExtrudeGeometry(new THREE.Shape(pts.map(([x, y]) => new THREE.Vector2(x, y))), { depth: z1 - z0, bevelEnabled: false, steps: 1, curveSegments: 4 });
  g.translate(0, 0, z0);
  return g;
}
function prism(pts, z0, z1, capMat, sideMat, edge = 30) {
  const m = new THREE.Mesh(prismGeo(pts, z0, z1), [capMat, sideMat]);
  m.castShadow = true; m.receiveShadow = true;
  if (edge) addArchitecturalEdges(m, edge);
  return m;
}
function setGeo(mesh, geo) {
  mesh.geometry.dispose();
  mesh.geometry = geo;
  for (const c of mesh.children) if (c.isLineSegments) { c.geometry.dispose(); c.geometry = new THREE.EdgesGeometry(geo, 30); }
}
const rect = (x0, x1, y0, y1) => [[x0, y0], [x1, y0], [x1, y1], [x0, y1]];
// a band between two sloping lines from x0 to x1
const band = (x0, x1, lo, hi) => [[x0, lo(x0)], [x1, lo(x1)], [x1, hi(x1)], [x0, hi(x0)]];
// a section face in the plane X = XR, facing +X (the right-hand cut), corners [z, y]
function rightFace(z0, z1, y0, y1, kind) {
  const g = new THREE.PlaneGeometry(z1 - z0, y1 - y0);
  g.rotateY(Math.PI / 2);
  // texture in world units
  const uv = g.attributes.uv;
  for (let i = 0; i < uv.count; i++) uv.setXY(i, (uv.getX(i) * (z1 - z0) + z0), uv.getY(i) * (y1 - y0) + y0);
  const m = new THREE.Mesh(g, sectionMat(kind, true));
  m.position.set(XR + 0.002, (y0 + y1) / 2, (z0 + z1) / 2);
  return m;
}
const basic = (hex, o = {}) => new THREE.MeshBasicMaterial({ color: hex, side: THREE.DoubleSide, ...o });

/* ------------------------------------------------------------------ heat-map colours */
const cA = new THREE.Color(), cB = new THREE.Color();
function tempColor(t, out) {
  // square-root scale, so temperatures near 0 C already show a clear tint; colours given in sRGB
  if (t > 0.05) {
    cA.setRGB(1.0, 0.86, 0.5, THREE.SRGBColorSpace); cB.setRGB(0.93, 0.33, 0.08, THREE.SRGBColorSpace);
    return out.copy(cA).lerp(cB, Math.sqrt(Math.min(1, t / 21)));
  }
  // below freezing: violet, so it is not mistaken for the blue meltwater
  cA.setRGB(0.88, 0.84, 1.0, THREE.SRGBColorSpace); cB.setRGB(0.42, 0.22, 0.82, THREE.SRGBColorSpace);
  return out.copy(cA).lerp(cB, Math.sqrt(Math.min(1, -t / 20)));
}
// A grid over [xs] columns between bottom(x) and top(x), in the plane Z z, with a colour per vertex.
function gridGeo(xs, bottom, top, rows, z) {
  const n = xs.length, pos = new Float32Array(n * (rows + 1) * 3), col = new Float32Array(n * (rows + 1) * 3);
  const idx = [];
  for (let i = 0; i < n; i++) for (let j = 0; j <= rows; j++) {
    const k = i * (rows + 1) + j, y0 = bottom(xs[i]), y1 = top(xs[i]);
    pos.set([xs[i], y0 + ((y1 - y0) * j) / rows, z], k * 3);
    if (i < n - 1 && j < rows) { const a = k, b = k + rows + 1; idx.push(a, b, b + 1, a, b + 1, a + 1); }
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute("position", new THREE.BufferAttribute(pos, 3));
  g.setAttribute("color", new THREE.BufferAttribute(col, 3));
  g.setIndex(idx);
  g.userData = { xs, rows };
  return g;
}
const linspace = (a, b, n) => Array.from({ length: n }, (_, i) => a + ((b - a) * i) / (n - 1));
const tmpC = new THREE.Color();
function paint(geo, tempAt) {
  const { xs, rows } = geo.userData, col = geo.attributes.color;
  for (let i = 0; i < xs.length; i++) for (let j = 0; j <= rows; j++) {
    tempColor(tempAt(xs[i], j / rows), tmpC);
    col.setXYZ(i * (rows + 1) + j, tmpC.r, tmpC.g, tmpC.b);
  }
  col.needsUpdate = true;
}

/* ------------------------------------------------------------------ the scene */
export function mount(canvas, ctx = {}) {
  const stage = createStudioStage(canvas, {
    theme: ctx.theme === "dark" ? "dark" : "light",
    frustumSize: 5.2,
    cameraPresets: CAMERA_PRESETS,
    initialCamera: "hero",
    pixelRatioCap: 2,
  });
  stage.root.add(baseMount({ y: FLOOR.bot - 0.02, radius: 3.0 }));
  let theme = ctx.theme === "dark" ? "dark" : "light";

  const M = {
    wood: natural(COLOUR.wood), osb: natural(COLOUR.osb), gypsum: natural(COLOUR.gypsum), fill: natural(COLOUR.fill),
    snow: natural(COLOUR.snow), shingle: natural(COLOUR.shingle), underlay: natural(COLOUR.underlay), siding: natural(COLOUR.siding),
    alu: natural(COLOUR.alu), batt: natural(COLOUR.batt),
  };

  /* ---------------------------------------------------------------- the wall and the floor it stands on */
  const wall = new THREE.Group(); wall.name = "part_wall";
  {
    // floor below: rim joist, joists running into the house, subfloor
    wall.add(prism(rect(0, 0.038, FLOOR.bot, FLOOR.sub0), ZB, 0, sectionMat("wood"), M.wood));
    for (const z of [-0.2, -0.6, -1.0]) wall.add(prism(rect(0.038, XR, FLOOR.bot, FLOOR.sub0), z - 0.019, z + 0.019, sectionMat("wood"), M.wood));
    wall.add(prism(rect(0, XR, FLOOR.sub0, FLOOR.sub1), ZB, 0, sectionMat("osb"), natural(0xd9bd8f)));
    // wall: bottom plate, batts between studs (the cut passes through a stud space), double top plate
    wall.add(prism(rect(0, 0.14, FLOOR.sub1, WALL.botPlate), ZB, 0, sectionMat("wood"), M.wood));
    wall.add(prism(rect(0, 0.14, WALL.botPlate, WALL.plateBot), ZB, 0, sectionMat("batt"), M.batt));
    wall.add(prism(rect(0, 0.14, WALL.plateBot, -0.038), ZB, 0, sectionMat("wood"), M.wood));
    wall.add(prism(rect(0, 0.14, -0.038, 0), ZB, 0, sectionMat("wood"), M.wood));
    // drywall inside, sheathing and siding outside
    wall.add(prism(rect(0.14, 0.156, FLOOR.sub1, -0.016), ZB, 0, sectionMat("gypsum"), M.gypsum));
    wall.add(prism(rect(-0.012, 0, FLOOR.bot, 0), ZB, 0, sectionMat("osb"), M.osb));
    wall.add(prism(rect(-0.032, -0.012, FLOOR.bot, -0.2), ZB, 0, sectionMat("siding"), M.siding));
    for (const z of [-0.2, -0.6, -1.0]) wall.add(rightFace(z - 0.019, z + 0.019, FLOOR.bot, FLOOR.sub0, "wood"));
    wall.add(rightFace(ZB, 0, FLOOR.sub0, FLOOR.sub1, "osb"));
  }
  stage.registerPart("wall", wall, { anchor: [0.07, -0.33, 0.002], accent: "gold" });

  /* ---------------------------------------------------------------- the ceiling drywall, with holes for the pot light and hatch */
  const ceiling = new THREE.Group(); ceiling.name = "part_ceiling";
  {
    const cy0 = -0.016, cy1 = 0;
    ceiling.add(prism(rect(0.14, POT.x - POT.r, cy0, cy1), ZB, 0, sectionMat("gypsum"), M.gypsum));
    ceiling.add(prism(rect(POT.x - POT.r, POT.x + POT.r, cy0, cy1), ZB, -POT.r, sectionMat("gypsum"), M.gypsum));
    ceiling.add(prism(rect(POT.x + POT.r, HATCH.x0, cy0, cy1), ZB, 0, sectionMat("gypsum"), M.gypsum));
    ceiling.add(prism(rect(HATCH.x0, HATCH.x1, cy0, cy1), ZB, HATCH.zb, sectionMat("gypsum"), M.gypsum));
    ceiling.add(prism(rect(HATCH.x1, XR, cy0, cy1), ZB, 0, sectionMat("gypsum"), M.gypsum));
    ceiling.add(rightFace(ZB, 0, cy0, cy1, "gypsum"));
  }
  stage.registerPart("ceiling", ceiling, { anchor: [2.25, -0.008, 0.002], accent: "gold" });

  /* ---------------------------------------------------------------- roof trusses */
  const trusses = new THREE.Group(); trusses.name = "part_trusses";
  {
    const plateMat = natural(COLOUR.plate, { metalness: 0.4, roughness: 0.5 });
    // a web from the bottom chord (y 0.089) at xb up to the top chord's underside at xt
    const web = (xb, xt) => {
      const p0 = new THREE.Vector2(xb, 0.089), p1 = new THREE.Vector2(xt, yRu(xt));
      const d = p1.clone().sub(p0).normalize(), n = new THREE.Vector2(-d.y, d.x).multiplyScalar(0.0445);
      const hit = (p, lineY) => {  // along d from p to the line y = lineY(x)
        let lo = -2, hi = 2;
        for (let k = 0; k < 40; k++) { const mid = (lo + hi) / 2, q = p.clone().addScaledVector(d, mid); if ((q.y - lineY(q.x)) * Math.sign(d.y) > 0) hi = mid; else lo = mid; }
        return p.clone().addScaledVector(d, (lo + hi) / 2);
      };
      const a = p0.clone().add(n), b = p0.clone().sub(n);
      const pts = [hit(a, () => 0.089), hit(b, () => 0.089), hit(b, yRu), hit(a, yRu)];
      return pts.map((v) => [v.x, v.y]);
    };
    for (const z of TRUSS_Z) {
      const z0 = z - TT / 2, z1 = z + TT / 2;
      trusses.add(prism([[XF1, yRu(XF1)], [XR, yRu(XR)], [XR, ySu(XR)], [XF1, ySu(XF1)]], z0, z1, M.wood, M.wood));
      trusses.add(prism(rect(0, XR, 0, 0.089), z0, z1, M.wood, M.wood));
      trusses.add(prism(web(2.0, 1.1), z0, z1, M.wood, M.wood));
      trusses.add(prism(web(2.0, 3.0), z0, z1, M.wood, M.wood));
      // steel truss plates on both faces at the heel and the web joints
      for (const [x, y, w, h] of [[0.08, 0.1, 0.32, 0.16], [2.0, 0.07, 0.3, 0.13], [1.1, yRu(1.1) - 0.005, 0.16, 0.12], [3.0, yRu(3.0) - 0.005, 0.16, 0.12]]) {
        for (const zz of [z1 + 0.0015, z0 - 0.0015]) {
          const p = new THREE.Mesh(new THREE.BoxGeometry(w, h, 0.002), plateMat);
          p.position.set(x, y, zz);
          trusses.add(p);
        }
      }
      trusses.add(rightFace(z0, z1, yRu(XR), ySu(XR), "wood"));
      trusses.add(rightFace(z0, z1, 0, 0.089, "wood"));
    }
  }
  stage.registerPart("trusses", trusses, { anchor: [2.5, yRu(2.75) + 0.05, TRUSS_Z[0] + TT / 2 + 0.002], accent: "gold" });

  /* ---------------------------------------------------------------- attic insulation, rebuilt when the RSI changes */
  const insulation = new THREE.Group(); insulation.name = "part_insulation";
  const insTop = (T) => (x) => Math.max(0.02, Math.min(T, yB(x) - 0.004));
  function insPieces(T) {
    const top = insTop(T);
    const eave = [];
    // profile from the baffle's lip to the pot light gap, thinning where the roof comes down
    const xs = [BAF.t + 0.002];
    const xk = (T + 0.004 - 0.1314) / S;
    if (xk > xs[0] && xk < POT.gx0) xs.push(xk);
    xs.push(POT.gx0);
    eave.push([xs[0], 0]); eave.push([POT.gx0, 0]);
    for (let i = xs.length - 1; i >= 0; i--) eave.push([xs[i], top(xs[i])]);
    return [
      [eave, ZB, 0],
      [rect(POT.gx0, POT.gx1, 0, T), ZB, POT.gz],
      [rect(POT.gx1, HATCH.bx0, 0, T), ZB, 0],
      [rect(HATCH.bx0, HATCH.bx1, 0, T), ZB, HATCH.bz],
      [rect(HATCH.bx1, XR, 0, T), ZB, 0],
    ];
  }
  const insMeshes = insPieces(0.14).map(([p, z0, z1]) => { const m = prism(p, z0, z1, sectionMat("fill"), M.fill); insulation.add(m); return m; });
  const insRight = rightFace(ZB, 0, 0, 0.14, "fill"); insulation.add(insRight);
  let insShown = 0.14;
  function setInsulation(T) {
    if (Math.abs(T - insShown) < 1e-6) return;
    insShown = T;
    insPieces(T).forEach(([p, z0, z1], i) => setGeo(insMeshes[i], prismGeo(p, z0, z1)));
    insRight.scale.y = T / 0.14; insRight.position.y = T / 2;
  }
  stage.registerPart("insulation", insulation, { anchor: [2.25, 0.07, 0.002], accent: "orange" });

  /* ---------------------------------------------------------------- baffle */
  const baffle = new THREE.Group(); baffle.name = "part_baffle";
  {
    const bm = equip(COLOUR.baffle, { roughness: 0.8, metalness: 0 });
    const prof = [[0, 0], [BAF.t, 0], [BAF.t, yB(BAF.t)], [BAF.x1, yB(BAF.x1)], [BAF.x1, yB(BAF.x1) + BAF.t], [0, yB(0) + BAF.t]];
    // one baffle in each space between trusses
    for (const [z0, z1] of [[TRUSS_Z[0] + TT / 2, 0], [TRUSS_Z[1] + TT / 2, TRUSS_Z[0] - TT / 2], [ZB, TRUSS_Z[1] - TT / 2]]) baffle.add(prism(prof, z0, z1, bm, bm));
  }
  stage.registerPart("baffle", baffle, { anchor: [0.62, yB(0.62) + BAF.t / 2, 0.002], accent: "cobalt" });

  /* ---------------------------------------------------------------- roof sheathing and underlay (with the vent hole and a joint) */
  const sheathing = new THREE.Group(); sheathing.name = "part_sheathing";
  {
    const L = (x0, x1, lo, hi, z0 = ZB, z1 = 0, cap = "osb", mat = M.osb) => sheathing.add(prism(band(x0, x1, lo, hi), z0, z1, sectionMat(cap), mat));
    L(XF0, JOINT_X - 0.003, ySu, ySh);
    L(JOINT_X + 0.003, VENT.t0, ySu, ySh);
    L(VENT.t0, VENT.t1, ySu, ySh, ZB, VENT.zt);
    L(VENT.t1, XR, ySu, ySh);
    // synthetic underlay above the membrane
    L(MEMB_X1, VENT.t0, ySh, yUl, ZB, 0, "underlay", M.underlay);
    L(VENT.t0, VENT.t1, ySh, yUl, ZB, VENT.zt, "underlay", M.underlay);
    L(VENT.t1, XR, ySh, yUl, ZB, 0, "underlay", M.underlay);
    sheathing.add(rightFace(ZB, 0, ySu(XR), ySh(XR), "osb"));
    sheathing.add(rightFace(ZB, 0, ySh(XR), yUl(XR), "underlay"));
    // fascia board on the ends of the overhang, soffit under it, and the strip that holds the soffit at the wall
    sheathing.add(prism([[XF0, -0.215], [XF1, -0.215], [XF1, ySu(XF1)], [XF0, ySu(XF0)]], ZB, 0, sectionMat("wood"), M.wood));
  }
  stage.registerPart("sheathing", sheathing, { anchor: [2.45, ySu(2.45) + 0.011, 0.002], accent: "gold" });

  /* ---------------------------------------------------------------- soffit with its vent */
  const soffit = new THREE.Group(); soffit.name = "part_soffit";
  {
    // solid soffit either side of the vent opening; the outdoor air comes in through the grille between
    soffit.add(prism(rect(XF1, SOFFIT_V.x0, -0.2, -0.188), ZB, 0, sectionMat("soffit"), M.alu, 0));
    soffit.add(prism(rect(SOFFIT_V.x1, -0.012, -0.2, -0.188), ZB, 0, sectionMat("soffit"), M.alu, 0));
    // vent grille: slats running along the eave with open slots between them, and a frame at each side
    const gm = equip(0x6f7a86, { metalness: 0.3, roughness: 0.5 });
    for (let k = 0; k < SOFFIT_V.n; k++) {
      const x = SOFFIT_V.x0 + 0.02 + (k * (SOFFIT_V.x1 - SOFFIT_V.x0 - 0.04 - 0.01)) / (SOFFIT_V.n - 1);
      soffit.add(prism(rect(x, x + 0.01, -0.203, -0.191), ZB, 0, sectionMat("metal"), gm, 0));
    }
    soffit.add(prism(rect(SOFFIT_V.x0, SOFFIT_V.x0 + 0.012, -0.206, -0.186), ZB, 0, sectionMat("metal"), gm, 0));
    soffit.add(prism(rect(SOFFIT_V.x1 - 0.012, SOFFIT_V.x1, -0.206, -0.186), ZB, 0, sectionMat("metal"), gm, 0));
    soffit.add(prism(rect(-0.032, -0.012, -0.188, -0.14), ZB, 0, sectionMat("wood"), M.wood));
  }
  stage.registerPart("soffit", soffit, { anchor: [-0.3, -0.194, 0.002], accent: "teal" });

  /* ---------------------------------------------------------------- ice and water membrane */
  const membrane = new THREE.Group(); membrane.name = "part_membrane";
  {
    const mm = equip(COLOUR.membrane, { roughness: 0.7, metalness: 0 });
    membrane.add(prism(band(XF0, MEMB_X1, ySh, yUl), ZB, 0, sectionMat("membrane"), mm));
  }
  stage.registerPart("membrane", membrane, { anchor: [0.05, ySh(0.05) + 0.0075, 0.002], accent: "cobalt" });

  /* ---------------------------------------------------------------- shingles */
  const shingles = new THREE.Group(); shingles.name = "part_shingles";
  {
    const L = (x0, x1, z0 = ZB, z1 = 0) => shingles.add(prism(band(x0, x1, yUl, yT), z0, z1, sectionMat("shingle"), M.shingle));
    L(XE, VENT.t0); L(VENT.t0, VENT.t1, ZB, VENT.zt); L(VENT.t1, XR);
    shingles.add(rightFace(ZB, 0, yUl(XR), yT(XR), "shingle"));
  }
  stage.registerPart("shingles", shingles, { anchor: [2.1, yT(2.1) - 0.007, 0.002], accent: "ember" });

  /* ---------------------------------------------------------------- snow: plain, or riding up on the ice dam */
  const snow = new THREE.Group(); snow.name = "part_snow";
  const snowPlain = prism([[XE, yT(XE)], [VENT.x0, yT(VENT.x0)], [VENT.x0, ySn(VENT.x0)], [XE, ySn(XE)]], ZB, 0, sectionMat("snow"), M.snow);
  const snowDam = prism([[-0.03, 0.42], [0.05, 0.395], [0.055, POOL_Y], [(POOL_Y - 0.2464) / S, POOL_Y], [VENT.x0, yT(VENT.x0)], [VENT.x0, ySn(VENT.x0)], [-0.03, ySn(-0.03)]], ZB, 0, sectionMat("snow"), M.snow);
  snow.add(snowPlain, snowDam);
  snow.add(prism(band(VENT.x0, VENT.x1, yT, ySn), ZB, VENT.zb, sectionMat("snow"), M.snow));
  snow.add(prism(band(VENT.x1, XR, yT, ySn), ZB, 0, sectionMat("snow"), M.snow));
  snow.add(rightFace(ZB, 0, yT(XR), ySn(XR), "snow"));
  stage.registerPart("snow", snow, { anchor: [2.1, yT(2.1) + 0.12, 0.002], accent: "cobalt" });

  /* ---------------------------------------------------------------- gutter */
  const gutter = new THREE.Group(); gutter.name = "part_gutter";
  {
    const gm = equip(COLOUR.gutter, { metalness: 0.35, roughness: 0.45 });
    const prof = [[-0.785, -0.045], [-0.773, -0.045], [-0.773, -0.19], [XF0 - 0.008, -0.19], [XF0 - 0.008, -0.06], [XF0, -0.06], [XF0, -0.202], [-0.785, -0.202]];
    gutter.add(prism(prof, ZB, 0, sectionMat("metal"), gm, 20));
    // hangers over the gutter, fixed to the fascia
    for (const z of [-0.25, -0.85]) {
      const h = new THREE.Mesh(new THREE.BoxGeometry(0.155, 0.004, 0.02), gm);
      h.position.set(-0.704, -0.052, z);
      gutter.add(h);
    }
  }
  stage.registerPart("gutter", gutter, { anchor: [-0.7, -0.196, 0.002], accent: "teal" });

  /* ---------------------------------------------------------------- roof vent near the top (cut in half by the section) */
  const roofVent = new THREE.Group(); roofVent.name = "part_roof_vent";
  {
    const vm = equip(COLOUR.vent, { metalness: 0.45, roughness: 0.45 });
    const cap = sectionMat("metal");
    const w = 0.006;
    // flange on the shingles round the hole
    roofVent.add(prism(band(VENT.x0 - 0.15, VENT.x0, yT, (x) => yT(x) + 0.004), -0.28, 0, cap, vm, 0));
    roofVent.add(prism(band(VENT.x1, VENT.x1 + 0.15, yT, (x) => yT(x) + 0.004), -0.28, 0, cap, vm, 0));
    roofVent.add(prism(band(VENT.x0, VENT.x1, yT, (x) => yT(x) + 0.004), -0.28, VENT.zb, cap, vm, 0));
    // body: downslope wall stops short of the hood, leaving the outlet; upslope and back walls carry the hood
    roofVent.add(prism([[VENT.x0, yT(VENT.x0)], [VENT.x0 + w, yT(VENT.x0 + w)], [VENT.x0 + w, VENT.top - 0.11], [VENT.x0, VENT.top - 0.11]], VENT.zb, 0, cap, vm));
    roofVent.add(prism([[VENT.x1 - w, yT(VENT.x1 - w)], [VENT.x1, yT(VENT.x1)], [VENT.x1, VENT.top], [VENT.x1 - w, VENT.top]], VENT.zb, 0, cap, vm));
    roofVent.add(prism([[VENT.x0, yT(VENT.x0)], [VENT.x1, yT(VENT.x1)], [VENT.x1, VENT.top], [VENT.x0, VENT.top]], VENT.zb, VENT.zb + w, cap, vm));
    // hood, sloping down toward the outlet
    const hx = VENT.x0 - 0.11;
    roofVent.add(prism([[hx + 0.007, VENT.top - 0.03], [VENT.x1 + 0.02, VENT.top], [VENT.x1 + 0.02, VENT.top + 0.022], [hx, VENT.top - 0.008], [hx, VENT.top - 0.06], [hx + 0.007, VENT.top - 0.06]], -0.19, 0, cap, vm));
    // a screen across the throat
    const scr = new THREE.Mesh(new THREE.BoxGeometry(VENT.t1 - VENT.t0, 0.004, -VENT.zt), equip(0x5d646c));
    scr.position.set((VENT.t0 + VENT.t1) / 2, ySu((VENT.t0 + VENT.t1) / 2) + 0.002, VENT.zt / 2); scr.rotation.z = Math.atan(S);
    roofVent.add(scr);
  }
  stage.registerPart("roof_vent", roofVent, { anchor: [VENT.x0 + 0.08, VENT.top - 0.005, 0.002], accent: "teal" });

  /* ---------------------------------------------------------------- pot light, cut in half */
  let glowMat = null;
  const potLight = new THREE.Group(); potLight.name = "part_pot_light";
  {
    const cm = equip(COLOUR.can, { metalness: 0.5, roughness: 0.4, side: THREE.DoubleSide });
    const can = new THREE.Mesh(new THREE.CylinderGeometry(POT.r, POT.r, POT.top + 0.016, 32, 1, true, Math.PI / 2, Math.PI), cm);
    can.position.set(POT.x, (POT.top - 0.016) / 2, 0);
    potLight.add(can);
    const lid = new THREE.Mesh(new THREE.CircleGeometry(POT.r, 32, Math.PI, Math.PI), cm);
    lid.rotation.x = Math.PI / 2; lid.position.set(POT.x, POT.top, 0);
    potLight.add(lid);
    // the junction box on the side of the can, with its cable running back over the ceiling to the trusses
    const jb = new THREE.Mesh(new THREE.BoxGeometry(0.07, 0.05, 0.08), equip(0x8e959c));
    jb.position.set(POT.x + POT.r + 0.035, 0.025, -0.05);
    potLight.add(jb);
    const cable = new THREE.Mesh(new THREE.CylinderGeometry(0.006, 0.006, 0.5, 8), equip(0xe9e4d8));
    cable.rotation.x = Math.PI / 2; cable.position.set(POT.x + POT.r + 0.035, 0.006, -0.09 - 0.25);
    potLight.add(cable);
    // trim ring under the ceiling and the bulb
    const trim = new THREE.Mesh(new THREE.RingGeometry(POT.r - 0.005, POT.r + 0.03, 32, 1, Math.PI, Math.PI), equip(COLOUR.trim, { side: THREE.DoubleSide }));
    trim.rotation.x = Math.PI / 2; trim.position.set(POT.x, -0.018, 0);
    potLight.add(trim);
    const bulb = new THREE.Mesh(new THREE.SphereGeometry(0.035, 16, 10, Math.PI, Math.PI), basic(0xffe6a8));
    bulb.position.set(POT.x, 0.03, 0);
    potLight.add(bulb);
    const sock = new THREE.Mesh(new THREE.CylinderGeometry(0.018, 0.018, POT.top - 0.065, 12, 1, false, Math.PI / 2, Math.PI), equip(0xd8d8d2));
    sock.position.set(POT.x, 0.065 + (POT.top - 0.065) / 2, 0);
    potLight.add(sock);
    // a soft cone of light shining down into the room
    glowMat = basic(0xffd98a, { transparent: true, opacity: 0.28, depthWrite: false });
    glowMat.userData.baseOpacity = 0.28; glowMat.userData.baseTransparent = true;
    const beam = new THREE.Mesh(new THREE.CylinderGeometry(POT.r - 0.01, 0.2, 0.3, 24, 1, true, Math.PI / 2, Math.PI), glowMat);
    beam.position.set(POT.x, -0.02 - 0.15, 0);
    potLight.add(beam);
  }
  stage.registerPart("pot_light", potLight, { anchor: [POT.x - POT.r - 0.02, -0.018, 0.0], accent: "orange" });

  /* ---------------------------------------------------------------- attic hatch */
  const hatch = new THREE.Group(); hatch.name = "part_hatch";
  {
    const hw = natural(0xd7bc8c);
    // dam boards round the opening hold the insulation back
    hatch.add(prism(rect(HATCH.bx0, HATCH.x0, -0.016, HATCH.top), HATCH.bz, 0, sectionMat("wood"), hw));
    hatch.add(prism(rect(HATCH.x1, HATCH.bx1, -0.016, HATCH.top), HATCH.bz, 0, sectionMat("wood"), hw));
    hatch.add(prism(rect(HATCH.x0, HATCH.x1, -0.016, HATCH.top), HATCH.bz, HATCH.zb, sectionMat("wood"), hw));
    // stops the panel rests on
    hatch.add(prism(rect(HATCH.x0, HATCH.x0 + 0.02, 0, 0.019), HATCH.zb, 0, sectionMat("wood"), hw));
    hatch.add(prism(rect(HATCH.x1 - 0.02, HATCH.x1, 0, 0.019), HATCH.zb, 0, sectionMat("wood"), hw));
    hatch.add(prism(rect(HATCH.x0, HATCH.x1, 0, 0.019), HATCH.zb, HATCH.zb + 0.02, sectionMat("wood"), hw));
    // the loose panel, with gaps at its edges
    const pm = equip(COLOUR.hatch, { roughness: 0.8, metalness: 0 });
    hatch.add(prism(rect(HATCH.x0 + 0.03, HATCH.x1 - 0.03, 0.019, 0.038), HATCH.zb + 0.03, 0, pm, pm));
    // casing round the opening under the ceiling
    hatch.add(prism(rect(HATCH.x0 - 0.05, HATCH.x0, -0.028, -0.016), HATCH.zb - 0.05, 0, sectionMat("wood"), hw));
    hatch.add(prism(rect(HATCH.x1, HATCH.x1 + 0.05, -0.028, -0.016), HATCH.zb - 0.05, 0, sectionMat("wood"), hw));
  }
  stage.registerPart("hatch", hatch, { anchor: [(HATCH.x0 + HATCH.x1) / 2, 0.0285, 0.002], accent: "orange" });

  /* ---------------------------------------------------------------- seals: only in the sealed version */
  const seals = new THREE.Group(); seals.name = "part_seals";
  {
    const sm = equip(COLOUR.seal, { roughness: 0.9, metalness: 0 });
    sm.userData.keepDark = true;
    // weatherstrip filling the gaps round the hatch panel
    seals.add(prism(rect(HATCH.x0 + 0.02, HATCH.x0 + 0.03, 0.019, 0.038), HATCH.zb + 0.02, 0, sm, sm, 0));
    seals.add(prism(rect(HATCH.x1 - 0.03, HATCH.x1 - 0.02, 0.019, 0.038), HATCH.zb + 0.02, 0, sm, sm, 0));
    seals.add(prism(rect(HATCH.x0 + 0.02, HATCH.x1 - 0.02, 0.019, 0.038), HATCH.zb + 0.02, HATCH.zb + 0.03, sm, sm, 0));
    // airtight cover over the pot light, sealed to the ceiling
    const cover = equip(0x8aa0b4, { roughness: 0.7, metalness: 0, transparent: true, opacity: 0.55, side: THREE.DoubleSide });
    cover.userData.baseOpacity = 0.55; cover.userData.baseTransparent = true;
    const t = 0.006, cx0 = POT.gx0 + 0.01, cx1 = POT.gx1 - 0.01, ch = 0.23;
    seals.add(prism(rect(cx0, cx0 + t, 0, ch), POT.gz + 0.01, 0, cover, cover, 0));
    seals.add(prism(rect(cx1 - t, cx1, 0, ch), POT.gz + 0.01, 0, cover, cover, 0));
    seals.add(prism(rect(cx0, cx1, ch - t, ch), POT.gz + 0.01, 0, cover, cover, 0));
    seals.add(prism(rect(cx0, cx1, 0, ch), POT.gz + 0.01, POT.gz + 0.01 + t, cover, cover, 0));
  }
  stage.registerPart("seals", seals, { anchor: [(POT.gx0 + POT.gx1) / 2, 0.227, 0.002], accent: "teal" });

  /* ---------------------------------------------------------------- ice dam, ice in the gutter and icicles */
  const iceDam = new THREE.Group(); iceDam.name = "part_ice_dam";
  const iceMat = natural(COLOUR.ice, { roughness: 0.3 });
  {
    const dam = [[0.135, yT(0.135)], [XE, yT(XE)], [XE, -0.055], [-0.773, -0.055], [-0.773, -0.045], [-0.79, -0.045], [-0.8, 0.0], [-0.795, 0.06],
      [-0.76, 0.12], [-0.69, 0.19], [-0.57, 0.265], [-0.43, 0.33], [-0.29, 0.38], [-0.15, 0.41], [-0.03, 0.42], [0.05, 0.395], [0.1, 0.345]];
    iceDam.add(prism(dam, ZB, 0, sectionMat("ice"), iceMat));
    iceDam.add(prism(rect(-0.773, XF0 - 0.008, -0.19, -0.055), ZB, 0, sectionMat("ice"), iceMat));
    const cone = new THREE.ConeGeometry(0.02, 1, 8);
    cone.rotateX(Math.PI); cone.translate(0, -0.5, 0);
    const N = 14;
    const icicles = new THREE.InstancedMesh(cone, iceMat, N);
    const mtx = new THREE.Matrix4();
    for (let i = 0; i < N; i++) {
      const z = -0.06 - (i * (D - 0.12)) / (N - 1);
      const len = 0.2 + 0.3 * Math.abs(Math.sin(i * 2.3 + 0.7));
      const r = 0.8 + 0.4 * Math.abs(Math.cos(i * 1.7));
      mtx.compose(new THREE.Vector3(-0.79, -0.05, z), new THREE.Quaternion(), new THREE.Vector3(r, len, r));
      icicles.setMatrixAt(i, mtx);
    }
    iceDam.add(icicles);
  }
  stage.registerPart("ice_dam", iceDam, { anchor: [-0.42, 0.22, 0.002], accent: "cobalt" });

  /* ---------------------------------------------------------------- water ponded behind the dam */
  const pool = new THREE.Group(); pool.name = "part_pool";
  const poolMat = equip(COLOUR.pool, { transparent: true, opacity: 0.8, roughness: 0.2, metalness: 0 });
  poolMat.userData.baseOpacity = 0.8; poolMat.userData.baseTransparent = true; poolMat.userData.isLiquid = true;
  const POOL_X1 = (POOL_Y - 0.2464) / S;
  pool.add(prism([[0.055, POOL_Y], [0.1, 0.345], [0.135, yT(0.135)], [POOL_X1, POOL_Y]], ZB, 0, poolMat, poolMat, 0));
  stage.registerPart("pool", pool, { anchor: [0.2, 0.37, 0.002], accent: "cobalt" });

  /* ---------------------------------------------------------------- the leak: water under the shingles, the drip, the stain */
  const drip = new THREE.Group(); drip.name = "part_drip";
  const dripMat = basic(COLOUR.pool, { transparent: true, opacity: 0.9, polygonOffset: true, polygonOffsetFactor: -4, polygonOffsetUnits: -4 });
  dripMat.userData.baseOpacity = 0.9; dripMat.userData.baseTransparent = true;
  {
    // a film of water in the bottom of the shingle layer, from the pool up past the membrane's top edge
    const film = new THREE.Mesh(new THREE.ShapeGeometry(new THREE.Shape(band(0.13, JOINT_X + 0.02, yUl, (x) => yUl(x) + 0.008).map(([x, y]) => new THREE.Vector2(x, y)))), dripMat);
    film.position.z = 0.003;
    drip.add(film);
    // the wet joint in the sheathing
    const jt = new THREE.Mesh(new THREE.PlaneGeometry(0.006, 0.024), dripMat);
    jt.position.set(JOINT_X, ySu(JOINT_X) + 0.011, 0.003); jt.rotation.z = 0;
    drip.add(jt);
  }
  const dripCurves = [[
    [JOINT_X + 0.02, yUl(JOINT_X + 0.02) + 0.004, ZF], [JOINT_X, ySu(JOINT_X) + 0.004, ZF], [JOINT_X - 0.005, ySu(JOINT_X) - 0.03, ZF],
    [JOINT_X - 0.01, yB(JOINT_X - 0.01) + BAF.t + 0.006, ZF], [0.22, yB(0.22) + BAF.t + 0.006, ZF], [0.03, yB(0.03) + BAF.t + 0.006, ZF],
    [0.07, 0.03, ZF], [0.11, -0.04, ZF], [0.135, -0.12, ZF], [0.15, -0.2, ZF],
  ]];
  const dripRibbon = flowRibbon({ curves: dripCurves, radius: 0.018, color: MELT_DARK, speed: 0.3, particleCount: 10, opacity: 0.9 });
  drip.add(dripRibbon.group);
  stage.registerPart("drip", drip, { anchor: [JOINT_X - 0.01, ySu(JOINT_X) - 0.03, ZF], accent: "cobalt" });

  const stain = new THREE.Group(); stain.name = "part_stain";
  {
    const sm = basic(COLOUR.stain, { transparent: true, opacity: 0.85, polygonOffset: true, polygonOffsetFactor: -4, polygonOffsetUnits: -4 });
    sm.userData.baseOpacity = 0.85;
    const rim = basic(0x6b4a22, { transparent: true, opacity: 0.85, polygonOffset: true, polygonOffsetFactor: -3, polygonOffsetUnits: -3 });
    rim.userData.baseOpacity = 0.85; sm.userData.baseTransparent = true;
    // a brown water mark on the wall's drywall, below the ceiling
    const pts = [];
    for (let i = 0; i < 24; i++) { const a = (i / 24) * Math.PI * 2; const r = 1 + 0.18 * Math.sin(a * 3 + 1) + 0.1 * Math.cos(a * 5); pts.push(new THREE.Vector2(Math.cos(a) * 0.3 * r, Math.sin(a) * 0.12 * r)); }
    const g = new THREE.ShapeGeometry(new THREE.Shape(pts));
    g.rotateY(Math.PI / 2);
    const m = new THREE.Mesh(g, sm);
    m.position.set(0.1568, -0.14, -0.42);
    stain.add(m);
    const r = new THREE.Mesh(g.clone(), rim);
    r.scale.set(1, 1.12, 1.1); r.position.set(0.1564, -0.14, -0.42);
    stain.add(r);
    // and the wet edge of the drywall where the wall meets the ceiling
    const w2 = new THREE.Mesh(new THREE.PlaneGeometry(0.016, 0.2), sm);
    w2.position.set(0.148, -0.12, 0.003);
    stain.add(w2);
  }
  stage.registerPart("stain", stain, { anchor: [0.1565, -0.14, -0.3], accent: "ember" });

  /* ---------------------------------------------------------------- nail tips under the sheathing, and frost on them */
  const frost = new THREE.Group(); frost.name = "part_frost";
  const nailPts = [];
  for (const z of [-0.12, -0.55, -0.75, -1.12]) for (let x = 1.1; x <= 3.0; x += 0.22) nailPts.push([x + (z === -0.55 ? 0.11 : 0), z]);
  {
    const ng = new THREE.CylinderGeometry(0.003, 0.003, 0.03, 6); ng.translate(0, -0.015, 0);
    const nails = new THREE.InstancedMesh(ng, equip(COLOUR.nail, { metalness: 0.6 }), nailPts.length);
    const fg = new THREE.SphereGeometry(0.016, 10, 8);
    const frosts = new THREE.InstancedMesh(fg, basic(COLOUR.frost), nailPts.length);
    const mtx = new THREE.Matrix4();
    nailPts.forEach(([x, z], i) => {
      mtx.makeTranslation(x, ySu(x), z); nails.setMatrixAt(i, mtx);
      mtx.makeTranslation(x, ySu(x) - 0.028, z); frosts.setMatrixAt(i, mtx);
    });
    frost.add(nails);
    frosts.name = "frost_blobs";
    frost.add(frosts);
    frost.userData.frostMesh = frosts;
  }
  stage.registerPart("frost", frost, { anchor: [2.2, ySu(2.2) - 0.03, -0.12], accent: "cobalt" });

  /* ---------------------------------------------------------------- heat map on the cut faces */
  const heatMap = new THREE.Group(); heatMap.name = "part_heat_map";
  const hmMat = new THREE.MeshBasicMaterial({ color: 0xffffff, vertexColors: true, transparent: true, opacity: 0.9, side: THREE.DoubleSide, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -6, polygonOffsetUnits: -6 });
  hmMat.userData.lockColor = true; hmMat.userData.baseOpacity = 0.9; hmMat.userData.baseTransparent = true;
  const HZ = 0.004;
  const insRanges = [[BAF.t + 0.002, POT.gx0], [POT.gx1, HATCH.bx0], [HATCH.bx1, XR]];
  const heatIns = insRanges.map(([a, b]) => { const m = new THREE.Mesh(gridGeo(linspace(a, b, 14), () => -0.016, insTop(0.14), 4, HZ), hmMat); heatMap.add(m); return m; });
  const deckRanges = [[XF0, VENT.t0], [VENT.t1, XR]];
  const heatDeck = deckRanges.map(([a, b]) => { const m = new THREE.Mesh(gridGeo(linspace(a, b, 40), ySu, yUl, 2, HZ), hmMat); heatMap.add(m); return m; });
  const heatSnowEave = new THREE.Mesh(gridGeo(linspace(XE, 0.4, 10), yT, ySn, 2, HZ), hmMat);
  const heatSnow = [[0.4, VENT.x0], [VENT.x1, XR]].map(([a, b]) => { const m = new THREE.Mesh(gridGeo(linspace(a, b, 30), yT, ySn, 2, HZ), hmMat); heatMap.add(m); return m; });
  heatMap.add(heatSnowEave);
  let heatInsT = 0.14;
  stage.registerPart("heat_map", heatMap, { anchor: [2.25, 0.09, HZ], accent: "ember" });

  /* ---------------------------------------------------------------- flows */
  // outdoor air: up through the soffit vent, along the baffle channel, across the attic and out of the roof vent
  const ventAir = new THREE.Group(); ventAir.name = "part_vent_air";
  const chan = (x) => (yB(x) + BAF.t + ySu(x)) / 2;
  const VX = (VENT.x0 + VENT.x1) / 2;
  const ventCurve = (dx, dz) => [
    [-0.38 + dx, -0.42, ZF + dz], [-0.37 + dx, -0.2, ZF + dz], [-0.3 + dx, -0.1, ZF + dz], [-0.12 + dx * 0.5, 0.04 + dx * 0.4, ZF + dz], [0.0 + dx * 0.5, chan(0.0 + dx * 0.5), ZF + dz],
    [0.6, chan(0.6), ZF + dz], [1.2 - dx * 0.3, chan(1.2 - dx * 0.3), ZF + dz], [1.42 + dx, chan(1.42 + dx) - 0.04, ZF + dz], [2.1 + dx, 0.98 - dx * 0.3, ZF + dz], [2.8 + dx, 1.25, ZF + dz],
    [3.18 + dx * 0.2, ySu(3.18) - 0.05, ZF + dz], [VX + dx * 0.1, ySu(VX), ZF + dz], [VX + dx * 0.1, 1.86, ZF + dz], [VX - 0.05, 1.975, ZF + dz], [VX - 0.18, 1.985 + dx * 0.1, ZF + dz],
    [VX - 0.32, 2.02 + dx * 0.2, ZF + dz], [VX - 0.46, 2.11 + dx * 0.2, ZF + dz],
  ];
  const ventCurves = [ventCurve(0, 0), ventCurve(0.13, 0.008)];
  const ventRibbon = flowRibbon({ curves: ventCurves, radius: 0.022, color: FLOW.freshAir, speed: 0.32, particleCount: 30, opacity: 0.85 });
  ventAir.add(ventRibbon.group);
  stage.registerPart("vent_air", ventAir, { anchor: [0.6, chan(0.6), ZF], accent: "teal" });

  // warm house air: up through the pot light and round the hatch panel, rising under the roof to the vent
  const leakAir = new THREE.Group(); leakAir.name = "part_leak_air";
  const leakCurves = [
    [[POT.x, -0.4, ZF], [POT.x, -0.1, ZF], [POT.x, 0.12, ZF], [POT.x + 0.01, 0.3, ZF], [POT.x + 0.08, 0.6, ZF], [POT.x + 0.2, ySu(POT.x + 0.2) - 0.06, ZF], [2.3, ySu(2.3) - 0.07, ZF], [3.0, ySu(3.0) - 0.07, ZF], [VX - 0.1, ySu(VX - 0.1) - 0.04, ZF], [VX - 0.02, ySu(VX - 0.02) + 0.03, ZF]],
    [[HATCH.x0 + 0.025, -0.4, ZF], [HATCH.x0 + 0.025, -0.05, ZF], [HATCH.x0 + 0.025, 0.06, ZF], [HATCH.x0 + 0.05, 0.4, ZF], [2.6, 0.92, ZF], [2.9, ySu(2.9) - 0.12, ZF], [3.2, ySu(3.2) - 0.07, ZF], [VX, ySu(VX) + 0.02, ZF]],
    [[HATCH.x1 - 0.025, -0.4, ZF], [HATCH.x1 - 0.025, -0.05, ZF], [HATCH.x1 - 0.025, 0.06, ZF], [HATCH.x1 - 0.01, 0.5, ZF], [3.05, 1.1, ZF], [3.25, ySu(3.25) - 0.08, ZF], [VX + 0.03, ySu(VX + 0.03) + 0.01, ZF]],
  ];
  const leakRibbon = flowRibbon({ curves: leakCurves, radius: 0.032, color: WARM_DARK, speed: 0.3, particleCount: 36, opacity: 0.95 });
  leakAir.add(leakRibbon.group);
  stage.registerPart("leak_air", leakAir, { anchor: [POT.x + 0.01, 0.42, ZF], accent: "ember" });

  // meltwater under the snow, running down the shingles to the pond behind the dam
  const meltwater = new THREE.Group(); meltwater.name = "part_meltwater";
  const mw = (x) => yT(x) + 0.012;
  const meltCurves = [
    [[2.6, mw(2.6), ZF], [2.0, mw(2.0), ZF], [1.2, mw(1.2), ZF], [0.6, mw(0.6), ZF], [0.36, mw(0.36), ZF], [0.25, POOL_Y - 0.03, ZF]],
    [[1.7, mw(1.7), ZF + 0.008], [1.0, mw(1.0), ZF + 0.008], [0.5, mw(0.5), ZF + 0.008], [0.33, POOL_Y - 0.01, ZF + 0.008], [0.2, POOL_Y - 0.045, ZF + 0.008]],
  ];
  const meltRibbon = flowRibbon({ curves: meltCurves, radius: 0.016, color: MELT_DARK, speed: 0.28, particleCount: 18, opacity: 0.95 });
  meltwater.add(meltRibbon.group);
  stage.registerPart("meltwater", meltwater, { anchor: [1.6, mw(1.6), ZF], accent: "cobalt" });

  /* ---------------------------------------------------------------- per-frame updates */
  const num = (v, f) => (Number.isFinite(Number(v)) ? Number(v) : f);
  let currentStep = null, heatKey = "";

  const handle = sceneHandle(stage, (d, sim) => {
    const tab = currentStep?.tab || "";
    const rsi = num(sim.rsi, 3.5);
    const T = Math.min(0.42, Math.max(0.04, rsi * 0.04));
    setInsulation(T);
    const dam = Boolean(sim.iceDam);
    const melting = Boolean(sim.melting);
    const sealed = sim.variant === "sealed";
    snowPlain.visible = !dam; snowDam.visible = dam;
    iceDam.userData.hiddenBySim = !dam;
    pool.userData.hiddenBySim = !dam;
    meltwater.userData.hiddenBySim = !melting;
    seals.userData.hiddenBySim = !sealed;
    const leaking = dam && (tab === "Backup" || tab === "Problems");
    drip.userData.hiddenBySim = !leaking;
    stain.userData.hiddenBySim = !leaking;
    frost.userData.frostMesh.visible = Boolean(sim.frost);

    // heat map
    const Ta = num(sim.atticC, 3), To = num(sim.outdoorC, -10), Ti = num(sim.shingleC, 0.8), Ts = num(sim.sheathingC, 2), Tin = num(sim.indoorC, 21);
    const key = [Ta, To, Ti, Ts, T, dam].join("|");
    if (key !== heatKey) {
      heatKey = key;
      if (T !== heatInsT) {
        heatInsT = T;
        heatIns.forEach((m, i) => { m.geometry.dispose(); m.geometry = gridGeo(linspace(insRanges[i][0], insRanges[i][1], 14), () => -0.016, insTop(T), 4, HZ); });
      }
      heatIns.forEach((m) => paint(m.geometry, (x, f) => Tin + (Ta - Tin) * f));
      // the overhang is at outdoor temperature; the roof over the attic follows the model; a short blend between
      const w = (x) => Math.max(0, Math.min(1, (x - 0.02) / 0.3));
      heatDeck.forEach((m) => paint(m.geometry, (x, f) => { const k = w(x); return To + k * ((Ts + (Ti - Ts) * f) - To); }));
      // snow cannot be warmer than 0 C: where the model's shingles are above 0 C the snow there is melting, at 0 C
      const snowT = (x, f) => { const k = w(x); return Math.min(0, To + k * (Ti - To) * (1 - f)); };
      heatSnow.forEach((m) => paint(m.geometry, snowT));
      paint(heatSnowEave.geometry, snowT);
      heatSnowEave.visible = !dam;
    }

    const dark = theme === "dark";
    // the light from the pot light adds to what is behind it on the dark ground, so it glows instead of greying
    const glowBlend = dark ? THREE.AdditiveBlending : THREE.NormalBlending;
    if (glowMat.blending !== glowBlend) { glowMat.blending = glowBlend; glowMat.needsUpdate = true; }
    glowMat.opacity = dark ? 0.4 : 0.28;
    const leakNorm = Math.max(0, Math.min(1, num(sim.leakNorm, 1)));
    ventRibbon.update(d, { speedScale: 1, opacityScale: 1, colorHex: dark ? FLOW.freshAir : AIR_LIGHT });
    leakRibbon.update(d, { speedScale: 0.4 + 0.8 * leakNorm, opacityScale: 0.3 + 0.7 * leakNorm, colorHex: dark ? WARM_DARK : WARM_LIGHT });
    meltRibbon.update(d, melting ? { speedScale: 0.5 + num(sim.meltNorm, 0.5), opacityScale: 1, colorHex: dark ? MELT_DARK : MELT_LIGHT } : { speedScale: 0, opacityScale: 0 });
    dripRibbon.update(d, leaking ? { speedScale: 1, opacityScale: 1, colorHex: dark ? MELT_DARK : MELT_LIGHT } : { speedScale: 0, opacityScale: 0 });
    dripMat.color.setHex(dark ? COLOUR.pool : MELT_LIGHT);
  });

  // The director passes the current step as a fourth argument.
  const baseUpdate = handle.update;
  handle.update = (dt, sim, params, step) => { currentStep = step || null; baseUpdate(dt, sim); };
  const baseTheme = handle.setTheme;
  handle.setTheme = (t) => { theme = t === "dark" ? "dark" : "light"; baseTheme(t); };
  // no labels on parts that are not drawn in this state; some labels sit on another spot of their part in some steps
  const baseCallout = handle.getCalloutPos;
  const sims = { ice_dam: iceDam, pool, meltwater, seals, drip, stain };
  const partObj = { ice_dam: iceDam, insulation, snow, membrane };
  const STEP_ANCHORS = {
    // on the icicles under the gutter
    ice_dam: { Problems: [-0.79, -0.2, -0.06] },
    // on the far edge of the membrane's top, so the label sits in open space above the roof
    // lower down the roof, so a label above it stays clear of the step bar on a phone
    snow: { Overview: [0.9, yT(0.9) + 0.11, 0.002], Heat: [0.9, yT(0.9) + 0.11, 0.002] },
    membrane: { Layers: [0.12, yUl(0.12) + 0.001, -1.1] },
  };
  const tmpV = new THREE.Vector3();
  handle.getCalloutPos = (id) => {
    const alt = STEP_ANCHORS[id]?.[currentStep?.tab || ""];
    let pos;
    if (alt) {
      const base = baseCallout(id);
      pos = projectObjectAnchor(partObj[id], tmpV.set(alt[0], alt[1], alt[2]), stage.camera, canvas.clientWidth || canvas.width || 800, canvas.clientHeight || canvas.height || 600, base ? base.visible !== false : true);
    } else pos = baseCallout(id);
    if (pos && sims[id] && sims[id].userData.hiddenBySim) return { ...pos, visible: false };
    return pos;
  };
  return handle;
}

globalThis.STUDIO_SCENE = { mount };
