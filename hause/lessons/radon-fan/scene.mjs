import * as THREE from "three";
import { addArchitecturalEdges, baseMount, createStudioStage, cutawayCylinder, flowRibbon } from "lesson-engine";
import { FLOW, glow, plate, rod, sceneHandle, solid } from "../_shared/scene-kit.mjs";

/**
 * Sub-slab depressurization radon system, drawn as a section through the ground, the gravel under the basement
 * floor, the floor slab, the foundation wall and the rim of the house. Everything in front of the cut plane is
 * removed, so the ground, the floor, the wall and the pipe all show as cut faces. The pipe and the fan housing
 * are cut down the middle, so the soil gas inside them shows.
 *
 * VERIFIED_ARCHITECTURE (one common Canadian layout; installers differ, see the Evidence limits):
 *   - Under the floor: soil, then a layer of gravel, then the concrete floor slab. The foundation wall stands on a
 *     footing; the slab meets the wall at the floor-wall joint.
 *   - Suction point: a hole cored through the slab, with a small pit dug out of the gravel below it. A sealed
 *     plastic pipe stands in the hole; the gap around it is sealed at the floor.
 *   - The pipe rises beside the wall, held by straps, to an inline fan joined to it by two rubber couplings. The
 *     fan runs all the time. Above the fan the pipe turns and leaves through the rim joist (the board on top of
 *     the foundation wall) and the siding, and ends outdoors above the ground (side-wall discharge).
 *   - A U-tube gauge (manometer) on a small board beside the pipe: one leg is joined to a port in the pipe below
 *     the fan, the other is open to the basement. The liquid stands higher on the pipe side when the fan pulls.
 *   - A floor crack is sealed, and the sump pit has a sealed lid. The floor-wall joint and a fine crack stay open.
 *   - Soil gas path with the fan winning: up out of the soil, sideways through the gravel to the pit, up the pipe,
 *     through the fan and out to the open air. A little basement air is drawn down through the open gaps.
 *     With the house winning (fan off, or too little suction on a cold day): soil gas comes up through the
 *     floor-wall joint and the fine crack into the basement.
 *   - Warm house air rises from the basement floor and up through the stair opening in the floor above (the stack
 *     effect), which is what pulls on the basement floor.
 *   - Colours: soil gas in the house model's radon lilac, fading to pale grey once it mixes with outdoor air.
 *     House air (rising to the floors above, or drawn down through the gaps) is drawn as wide, soft, pale cream
 *     streaks, a local colour chosen so it cannot be mistaken for a crack or for the soil gas.
 *   - The sump pit has a little water in the bottom, so it reads as a sump and not as a second suction point.
 *   - Canonical numbers used by the model: 10 Pa of suction at the far edge of the slab, 200 Pa (about 20 mm of
 *     water) at the gauge, a stack pull of 6.6 Pa at -15 C.
 *
 * Coordinates: 1 unit is about 0.5 m, but layer thicknesses are drawn thicker than real for clarity. Y is up and
 * the top of the basement floor is at Y -1.2. X runs from outdoors (-X) into the basement (+X); the inside face
 * of the foundation wall is at X -2.6. The cut plane is Z 0, the section runs back to Z -1.4, and the camera
 * looks from +Z. The pipe's centre line lies in the cut plane at X -1.9.
 */

const DEPTH = 1.4;
const X_OUT = -3.9, X_IN = 3.4;
const FLOOR_Y = -1.2, SLAB_BOT = -1.42, GRAVEL_BOT = -1.8, SOIL_BOT = -2.3, GRADE_Y = 0.8;
const WALL = { x0: -3.0, x1: -2.6, top: 2.0 };
const FOOT = { x0: -3.3, x1: -2.3, y0: -2.2 };
const JOINT = 0.025;                       // the floor-wall joint: the gap between the slab edge and the wall
const PX = -1.9, PR = 0.1, PRI = 0.085;    // pipe centre line and radii
const PIT = { r: 0.34, bot: -1.8 };         // suction pit dug out of the gravel under the hole, down to the soil
const DY = 2.26;                           // height of the pipe where it passes through the rim
const PIPE_END = -3.42;                    // where the pipe ends outdoors
const FAN = { y0: 0.84, y1: 1.44, r: 0.27 };
const SUMP = { x: 2.55, r: 0.3, bot: -2.06 };
const CX1 = 0.35, CX2 = 1.35;              // sealed crack, and an open fine crack
const RIM = { x0: -3.0, x1: -2.95, y0: 2.06, y1: 2.46 };
const GAUGE = { xL: -1.62, xR: -1.44, z: -0.04, base: -0.26, mid: 0.0, top: 0.3 };
const SOIL_GAS = 0xd98cff;                 // radon in soil gas, as in the house model legend
const HOUSE_AIR = 0xfff6ec;                // house air: a pale cream, local to this lesson (see the note above)
const OPEN = { x0: 1.6, x1: 2.75, z0: -1.25, z1: -0.45 };   // stair opening in the floor above the basement

const COLOUR = { soil: 0x9a8a78, gravel: 0xb7b2a7, stone: 0x8f8b82, grass: 0x8aa570, wood: 0xd8bc90, woodDark: 0xc4a678, liquid: 0xff5a3c };

const CAMERA_PRESETS = {
  hero: { position: [2.6, 3.0, 10], target: [-0.25, -0.25, -0.5], zoom: 1.0 },
  stack: { position: [3.6, 2.6, 10], target: [-0.1, -0.3, -0.5], zoom: 1.0 },
  suction: { position: [1.6, 2.4, 10], target: [-0.4, -0.3, -0.5], zoom: 1.0 },
  fan: { position: [0.6, 2.6, 10], target: [-0.55, -0.2, -0.5], zoom: 1.0 },
  gauge: { position: [2.2, 2.2, 10], target: [-0.35, -0.25, -0.5], zoom: 1.0 },
  tryit: { position: [2.6, 3.0, 10], target: [-0.6, -0.25, -0.5], zoom: 1.0 },
};

/* ------------------------------------------------------------------ geometry helpers */

// a mesh in a natural colour (soil, gravel, wood) that keeps its colour when another part is in focus
function earth(geo, hex, edge = 30) {
  const mat = new THREE.MeshStandardMaterial({ color: hex, roughness: 0.92, metalness: 0, polygonOffset: true, polygonOffsetFactor: 1, polygonOffsetUnits: 1 });
  mat.userData.lockColor = true;
  const m = new THREE.Mesh(geo, mat);
  m.castShadow = true; m.receiveShadow = true;
  addArchitecturalEdges(m, edge);
  return m;
}
const box = (x0, x1, y0, y1, z0, z1, tone = "clayLight") => plate(x1 - x0, y1 - y0, z1 - z0, [(x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2], tone);
const earthBox = (x0, x1, y0, y1, z0, z1, hex) => {
  const m = earth(new THREE.BoxGeometry(x1 - x0, y1 - y0, z1 - z0), hex);
  m.position.set((x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2);
  return m;
};

// A layer from x0 to x1 and y0 to y1, running back from the cut plane, with half-round notches at the cut plane
// (the hole for the pipe, the suction pit, the sump pit).
function layerGeo(x0, x1, y0, y1, notches = []) {
  const s = new THREE.Shape();
  s.moveTo(x0, 0);
  [...notches].sort((a, b) => a.x - b.x).forEach(({ x, r }) => { s.lineTo(x - r, 0); s.absarc(x, 0, r, Math.PI, 0, true); });
  s.lineTo(x1, 0); s.lineTo(x1, DEPTH); s.lineTo(x0, DEPTH); s.closePath();
  const g = new THREE.ExtrudeGeometry(s, { depth: y1 - y0, bevelEnabled: false, curveSegments: 40 });
  g.rotateX(-Math.PI / 2);   // shape (x, s) extruded by e  ->  world (x, e, -s)
  g.translate(0, y0, 0);
  return g;
}

// A board standing across the section (rim joist, siding), thickness along X, with a half-round notch at the cut
// plane where the pipe passes through it.
function boardGeo(x0, thick, y0, y1, holeY, holeR) {
  const s = new THREE.Shape();
  s.moveTo(0, y0); s.lineTo(DEPTH, y0); s.lineTo(DEPTH, y1); s.lineTo(0, y1);
  s.lineTo(0, holeY + holeR); s.absarc(0, holeY, holeR, Math.PI / 2, -Math.PI / 2, true); s.closePath();
  const g = new THREE.ExtrudeGeometry(s, { depth: thick, bevelEnabled: false, curveSegments: 24 });
  g.rotateY(Math.PI / 2);    // shape (u, v) extruded by e  ->  world (e, v, -u)
  g.translate(x0, 0, 0);
  return g;
}

// straight runs joined by rounded elbows
function elbowPath(pts, rad = 0.2) {
  const P = pts.map((p) => new THREE.Vector3(p[0], p[1], p[2] ?? 0));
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
const samples = (curve, n, dz = 0) => curve.getSpacedPoints(n).map((v) => [v.x, v.y, v.z + dz]);

// The back half of a pipe whose centre line runs in the cut plane (Z 0): the half behind the plane, with its
// cut faces, its inner wall and both ends shown.
function halfPipeGeo(curve, rO, rI, n = 48, m = 16) {
  const pos = [], idx = [];
  const ring = (c, t, r, j) => {
    const nrm = new THREE.Vector3(-t.y, t.x, 0).normalize();
    const phi = Math.PI + (j / m) * Math.PI;                 // sin(phi) <= 0, so the ring stays at Z <= 0
    return c.clone().addScaledVector(nrm, r * Math.cos(phi)).add(new THREE.Vector3(0, 0, r * Math.sin(phi)));
  };
  const C = [], T = [];
  for (let i = 0; i <= n; i++) { C.push(curve.getPointAt(i / n)); T.push(curve.getTangentAt(i / n)); }
  const grid = (fn, rows, cols) => {                         // a quad grid of vertices fn(i, j), its own vertices
    const start = pos.length / 3;
    for (let i = 0; i <= rows; i++) for (let j = 0; j <= cols; j++) { const p = fn(i, j); pos.push(p.x, p.y, p.z); }
    for (let i = 0; i < rows; i++) for (let j = 0; j < cols; j++) {
      const a = start + i * (cols + 1) + j, b = a + cols + 1;
      idx.push(a, b, a + 1, a + 1, b, b + 1);
    }
  };
  grid((i, j) => ring(C[i], T[i], rO, j), n, m);                                   // outer wall
  grid((i, j) => ring(C[i], T[i], rI, j), n, m);                                   // inner wall
  [0, m].forEach((j) => grid((i, k) => ring(C[i], T[i], k ? rO : rI, j), n, 1));    // the two cut faces
  [0, n].forEach((i) => grid((k, j) => ring(C[i], T[i], k ? rO : rI, j), 1, m));    // the two ends
  const g = new THREE.BufferGeometry();
  g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3));
  g.setIndex(idx);
  g.computeVertexNormals();
  return g;
}
const halfPipe = (pts, rO, rI, tone = "clayLight", rad = 0.2, n = 48) =>
  solid(halfPipeGeo(elbowPath(pts, rad), rO, rI, n), tone, { roughness: 0.45, side: THREE.DoubleSide }, 30);

// a short ring cut in half at the plane, standing on the Y axis (couplings, collars, the pit wall)
const halfRingY = (x, y0, y1, rO, rI, tone = "clayDark") => {
  const c = cutawayCylinder({ axis: "y", x0: y0, length: y1 - y0, rOuter: rO, rInner: rI, openDeg: 180, startDeg: 150, tone, segments: 48 });
  c.position.set(x, 0, 0);
  return c;
};
// a half torus lying flat behind the plane (sealant beads, gaskets, pipe straps)
const halfTorus = (x, y, r, tube, tone = "clayDark") => {
  const m = solid(new THREE.TorusGeometry(r, tube, 10, 40, Math.PI).rotateX(-Math.PI / 2), tone);
  m.position.set(x, y, 0);
  return m;
};
// a crack or gap in the concrete: a dark sliver that must stay dark in both themes
const darkSliver = (x, w, y0, y1) => {
  const m = new THREE.Mesh(new THREE.BoxGeometry(w, y1 - y0, DEPTH - 0.02), new THREE.MeshBasicMaterial({ color: 0x2a2730 }));
  m.position.set(x, (y0 + y1) / 2, -DEPTH / 2);
  m.userData.keepDark = true;
  return m;
};

export function mount(canvas, ctx = {}) {
  const stage = createStudioStage(canvas, {
    theme: ctx.theme === "dark" ? "dark" : "light",
    frustumSize: 9.4,
    cameraPresets: CAMERA_PRESETS,
    initialCamera: "hero",
    pixelRatioCap: 2,
  });
  const ground0 = baseMount({ y: SOIL_BOT - 0.02, radius: 5.2 });
  stage.root.add(ground0);

  /* ---------------------------------------------------------------- soil and gravel, cut at the plane */
  const soil = new THREE.Group(); soil.name = "part_soil";
  {
    // soil under the house and outdoors beside the wall, as one block whose front face is the cut
    const s = new THREE.Shape();
    s.moveTo(X_OUT, SOIL_BOT); s.lineTo(X_IN, SOIL_BOT); s.lineTo(X_IN, GRAVEL_BOT);
    s.lineTo(SUMP.x + 0.35, GRAVEL_BOT); s.lineTo(SUMP.x + 0.35, SUMP.bot); s.lineTo(SUMP.x - 0.35, SUMP.bot); s.lineTo(SUMP.x - 0.35, GRAVEL_BOT);
    s.lineTo(FOOT.x1, GRAVEL_BOT); s.lineTo(FOOT.x1, FOOT.y0); s.lineTo(FOOT.x0, FOOT.y0); s.lineTo(FOOT.x0, GRAVEL_BOT);
    s.lineTo(WALL.x0, GRAVEL_BOT); s.lineTo(WALL.x0, GRADE_Y); s.lineTo(X_OUT, GRADE_Y); s.closePath();
    const g = new THREE.ExtrudeGeometry(s, { depth: DEPTH, bevelEnabled: false });
    g.translate(0, 0, -DEPTH);
    soil.add(earth(g, COLOUR.soil));
    soil.add(earth(layerGeo(SUMP.x - 0.35, SUMP.x + 0.35, SUMP.bot, GRAVEL_BOT, [{ x: SUMP.x, r: SUMP.r + 0.004 }]), COLOUR.soil)); // soil round the sump liner
    soil.add(earthBox(X_OUT, WALL.x0, GRADE_Y, GRADE_Y + 0.04, -DEPTH, 0, COLOUR.grass));                // grass at the ground surface
  }
  // gravel under the slab, with the suction pit and the sump liner cut out of it
  soil.add(earth(layerGeo(WALL.x1, X_IN, GRAVEL_BOT, SLAB_BOT, [{ x: PX, r: PIT.r }, { x: SUMP.x, r: SUMP.r + 0.004 }]), COLOUR.gravel));
  {
    const spots = [];
    let seed = 11;
    const rnd = () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; };
    for (let i = 0; i < 150; i++) {
      const x = WALL.x1 + 0.04 + rnd() * (X_IN - WALL.x1 - 0.08), y = GRAVEL_BOT + 0.03 + rnd() * (SLAB_BOT - GRAVEL_BOT - 0.06);
      if (Math.abs(x - SUMP.x) < SUMP.r + 0.05) continue;
      if (Math.abs(x - PX) < PIT.r + 0.04 && y > PIT.bot - 0.03) continue;
      spots.push([x, y, 0.004, 0.012 + rnd() * 0.014]);
    }
    const stones = new THREE.InstancedMesh(new THREE.IcosahedronGeometry(1, 0), new THREE.MeshStandardMaterial({ color: COLOUR.stone, roughness: 0.95 }), spots.length);
    stones.material.userData.lockColor = true;
    const d = new THREE.Object3D();
    spots.forEach(([x, y, z, r], i) => { d.position.set(x, y, z); d.scale.set(r, r * 0.8, r * 0.6); d.rotation.set(i, i * 1.7, i * 0.6); d.updateMatrix(); stones.setMatrixAt(i, d.matrix); });
    soil.add(stones);
  }
  stage.registerPart("soil", soil, { anchor: [-3.55, -0.6, 0], accent: "gold" });

  /* ---------------------------------------------------------------- the house: footing, foundation wall, back wall, rim */
  const wall = new THREE.Group(); wall.name = "part_wall";
  wall.add(box(FOOT.x0, FOOT.x1, FOOT.y0, GRAVEL_BOT, -DEPTH, 0, "clayDark"));          // footing
  wall.add(box(WALL.x0, WALL.x1, GRAVEL_BOT, WALL.top, -DEPTH, 0, "clayMid"));           // foundation wall, cut
  wall.add(box(WALL.x1, X_IN, FLOOR_Y, WALL.top, -DEPTH - 0.14, -DEPTH, "clayMid"));     // the basement's back wall
  stage.registerPart("wall", wall, { anchor: [-2.8, 0.4, 0], accent: "cobalt" });

  const rim = new THREE.Group(); rim.name = "part_rim";
  rim.add(earthBox(WALL.x0, WALL.x0 + 0.3, WALL.top, RIM.y0, -DEPTH, 0, COLOUR.woodDark));                // sill plate
  rim.add(earth(boardGeo(RIM.x0, RIM.x1 - RIM.x0, RIM.y0, RIM.y1, DY, PR + 0.006), COLOUR.wood));        // rim joist, with the pipe hole
  // one floor joist, cut short at the stair opening, and the two headers that frame the opening
  rim.add(earthBox(RIM.x1, OPEN.x0 - 0.06, RIM.y0, RIM.y1, -1.0, -0.94, COLOUR.wood));
  rim.add(earthBox(OPEN.x1 + 0.06, X_IN, RIM.y0, RIM.y1, -1.0, -0.94, COLOUR.wood));
  rim.add(earthBox(OPEN.x0 - 0.06, OPEN.x0, RIM.y0, RIM.y1, OPEN.z0, OPEN.z1, COLOUR.wood));
  rim.add(earthBox(OPEN.x1, OPEN.x1 + 0.06, RIM.y0, RIM.y1, OPEN.z0, OPEN.z1, COLOUR.wood));
  // subfloor, with the stair opening that leads to the floors above
  rim.add(earthBox(WALL.x0, OPEN.x0, RIM.y1, RIM.y1 + 0.04, -DEPTH, 0, COLOUR.woodDark));
  rim.add(earthBox(OPEN.x1, X_IN, RIM.y1, RIM.y1 + 0.04, -DEPTH, 0, COLOUR.woodDark));
  rim.add(earthBox(OPEN.x0, OPEN.x1, RIM.y1, RIM.y1 + 0.04, -DEPTH, OPEN.z0, COLOUR.woodDark));
  rim.add(earthBox(OPEN.x0, OPEN.x1, RIM.y1, RIM.y1 + 0.04, OPEN.z1, 0, COLOUR.woodDark));
  rim.add(solid(boardGeo(WALL.x0 - 0.04, 0.04, 1.9, RIM.y1 + 0.04, DY, PR + 0.006), "clayLight"));       // siding over the rim, with the pipe hole
  stage.registerPart("rim", rim, { anchor: [-3.02, 2.62, 0], accent: "gold" });

  /* ---------------------------------------------------------------- floor slab, with the cracks and the joint */
  const slab = new THREE.Group(); slab.name = "part_slab";
  slab.add(solid(layerGeo(WALL.x1 + JOINT, CX1 - 0.012, SLAB_BOT, FLOOR_Y, [{ x: PX, r: PR + 0.008 }]), "clayLight"));
  slab.add(solid(layerGeo(CX1 + 0.012, CX2 - 0.008, SLAB_BOT, FLOOR_Y), "clayLight"));
  slab.add(solid(layerGeo(CX2 + 0.008, X_IN, SLAB_BOT, FLOOR_Y, [{ x: SUMP.x, r: SUMP.r + 0.004 }]), "clayLight"));
  stage.registerPart("slab", slab, { anchor: [2.0, -1.3, 0], accent: "cobalt" });

  // the gaps soil gas can use: the floor-wall joint and a fine crack, both left open
  const gaps = new THREE.Group(); gaps.name = "part_gaps";
  gaps.add(darkSliver(WALL.x1 + JOINT / 2, JOINT * 0.7, SLAB_BOT + 0.03, FLOOR_Y - 0.012));
  gaps.add(darkSliver(CX2, 0.011, SLAB_BOT + 0.03, FLOOR_Y - 0.008));
  stage.registerPart("gaps", gaps, { anchor: [CX2, FLOOR_Y - 0.02, 0], accent: "ember" });

  /* ---------------------------------------------------------------- sealing: a sealed crack, and the sump pit with a sealed lid */
  const crackSeal = new THREE.Group(); crackSeal.name = "part_crack_seal";
  crackSeal.add(box(CX1 - 0.012, CX1 + 0.012, FLOOR_Y - 0.09, FLOOR_Y, -DEPTH + 0.01, 0, "clayDark"));      // sealant pressed into the crack
  crackSeal.add(box(CX1 - 0.04, CX1 + 0.04, FLOOR_Y, FLOOR_Y + 0.015, -DEPTH + 0.01, 0, "clayDark"));       // and smoothed over it
  stage.registerPart("crack_seal", crackSeal, { anchor: [CX1, FLOOR_Y + 0.015, 0], accent: "teal" });

  const sump = new THREE.Group(); sump.name = "part_sump";
  sump.add(halfRingY(SUMP.x, SUMP.bot, FLOOR_Y, SUMP.r, SUMP.r - 0.02, "clayDark"));                  // plastic liner, cut in half
  sump.add(halfRingY(SUMP.x, SUMP.bot, SUMP.bot + 0.03, SUMP.r, 0.001, "clayDark"));                  // its bottom
  sump.add(halfRingY(SUMP.x, FLOOR_Y, FLOOR_Y + 0.045, SUMP.r + 0.07, 0.001, "clayMid"));             // lid, cut in half
  sump.add(halfTorus(SUMP.x, FLOOR_Y + 0.008, SUMP.r + 0.035, 0.014, "clayDark"));                   // gasket under the lid
  [-0.22, 0.22].forEach((dx) => sump.add(rod(0.016, 0.02, [SUMP.x + dx, FLOOR_Y + 0.055, -0.05], "y", "clayDark"))); // lid bolts
  {
    // a little groundwater standing in the bottom of the sump, cut in half like the liner
    const wr = SUMP.r - 0.022, wy0 = SUMP.bot + 0.03, wh = 0.16;
    const waterMat = new THREE.MeshStandardMaterial({ color: FLOW.drain, roughness: 0.25, metalness: 0, transparent: true, opacity: 0.85, side: THREE.DoubleSide });
    waterMat.userData.lockColor = true; waterMat.userData.baseOpacity = 0.85; waterMat.userData.baseTransparent = true;
    const water = new THREE.Mesh(new THREE.CylinderGeometry(wr, wr, wh, 40, 1, false, Math.PI / 2, Math.PI), waterMat);
    water.position.set(SUMP.x, wy0 + wh / 2, 0);
    const waterCut = new THREE.Mesh(new THREE.PlaneGeometry(wr * 2, wh), waterMat);
    waterCut.position.set(SUMP.x, wy0 + wh / 2, 0.001);
    sump.add(water, waterCut);
  }
  stage.registerPart("sump", sump, { anchor: [SUMP.x + 0.2, FLOOR_Y + 0.045, -0.02], accent: "teal" });

  /* ---------------------------------------------------------------- suction pit and the pipe through the slab */
  const pit = new THREE.Group(); pit.name = "part_pit";
  pit.add(halfRingY(PX, PIT.bot, SLAB_BOT, PIT.r + 0.006, PIT.r, "clayDark"));                       // the wall of the hollow in the gravel
  pit.add(halfRingY(PX, PIT.bot, PIT.bot + 0.006, PIT.r + 0.006, 0.001, "clayDark"));                // its floor
  pit.add(halfTorus(PX, FLOOR_Y + 0.006, PR + 0.018, 0.018, "clayDark"));                           // sealant round the pipe at the floor
  stage.registerPart("pit", pit, { anchor: [PX - 0.2, PIT.bot + 0.06, 0], accent: "orange" });

  /* ---------------------------------------------------------------- the pipe: up from the pit to the fan, and on out through the rim */
  const pipeG = new THREE.Group(); pipeG.name = "part_pipe";
  const LOW_PTS = [[PX, SLAB_BOT - 0.08, 0], [PX, FAN.y0 - 0.1, 0]];
  const HIGH_PTS = [[PX, FAN.y1 + 0.1, 0], [PX, DY, 0], [PIPE_END, DY, 0]];
  pipeG.add(halfPipe(LOW_PTS, PR, PRI));
  pipeG.add(halfPipe(HIGH_PTS, PR, PRI, "clayLight", 0.24, 64));
  // straps that hold the pipe to the foundation wall
  [-0.55, 1.9].forEach((y) => {
    pipeG.add(halfTorus(PX, y, PR + 0.012, 0.012, "clayDark"));
    pipeG.add(rod(0.018, PX - PR - 0.01 - WALL.x1, [(WALL.x1 + PX - PR - 0.01) / 2, y, -0.03], "x", "clayDark"));
    pipeG.add(plate(0.02, 0.1, 0.08, [WALL.x1 + 0.01, y, -0.04], "clayDark"));
  });
  stage.registerPart("pipe", pipeG, { anchor: [PX + PR, -0.5, 0], accent: "orange" });

  const outlet = new THREE.Group(); outlet.name = "part_outlet";
  outlet.add(halfPipe([[RIM.x1 + 0.01, DY, 0], [RIM.x1 + 0.05, DY, 0]], PR + 0.025, PR + 0.002, "clayDark"));          // collar, inside face of the rim
  outlet.add(halfPipe([[WALL.x0 - 0.08, DY, 0], [WALL.x0 - 0.04, DY, 0]], PR + 0.025, PR + 0.002, "clayDark"));        // collar, outside face of the siding
  outlet.add(halfPipe([[PIPE_END - 0.04, DY, 0], [PIPE_END + 0.06, DY, 0]], PR + 0.022, PR + 0.002, "clayDark"));      // end fitting
  stage.registerPart("outlet", outlet, { anchor: [PIPE_END, DY + PR + 0.03, 0], accent: "orange" });

  /* ---------------------------------------------------------------- the fan: housing cut in half, impeller and motor whole */
  const fan = new THREE.Group(); fan.name = "part_fan";
  fan.add(halfRingY(PX, FAN.y0 - 0.14, FAN.y0 + 0.02, PR + 0.035, PR + 0.002, "graphite"));          // rubber coupling below
  fan.add(halfRingY(PX, FAN.y1 - 0.02, FAN.y1 + 0.14, PR + 0.035, PR + 0.002, "graphite"));          // rubber coupling above
  [FAN.y0 - 0.1, FAN.y1 + 0.1].forEach((y) => fan.add(halfRingY(PX, y - 0.015, y + 0.015, PR + 0.045, PR + 0.035, "clayDark"))); // hose clamps
  fan.add(halfRingY(PX, FAN.y0 + 0.02, FAN.y0 + 0.06, FAN.r, PR + 0.03, "clayLight"));               // housing bottom
  fan.add(halfRingY(PX, FAN.y1 - 0.06, FAN.y1 - 0.02, FAN.r, PR + 0.03, "clayLight"));               // housing top
  fan.add(halfRingY(PX, FAN.y0 + 0.06, FAN.y1 - 0.06, FAN.r, FAN.r - 0.02, "clayLight"));             // housing wall
  const impeller = new THREE.Group();
  impeller.add(rod(FAN.r - 0.05, 0.02, [0, -0.08, 0], "y", "clayMid"));                              // back plate
  impeller.add(rod(0.05, 0.1, [0, -0.03, 0], "y", "clayDark"));                                      // hub
  for (let i = 0; i < 9; i++) {
    const a = (i / 9) * Math.PI * 2;
    const vane = plate(0.15, 0.11, 0.018, [Math.cos(a) * 0.14, -0.02, Math.sin(a) * 0.14], "clayMid");
    vane.rotation.y = -a + 0.5;
    impeller.add(vane);
  }
  impeller.position.set(PX, FAN.y0 + 0.22, 0);
  fan.add(impeller);
  fan.add(rod(0.085, 0.2, [PX, FAN.y0 + 0.36, 0], "y", "clayMid"));                                  // motor in the middle
  // power: a box on the housing and a cord to an outlet on the wall
  fan.add(plate(0.1, 0.12, 0.08, [PX - FAN.r - 0.04, 1.14, -0.12], "clayDark"));
  fan.add(rod(0.012, PX - FAN.r - 0.09 - WALL.x1, [(PX - FAN.r - 0.09 + WALL.x1) / 2, 1.14, -0.12], "x", "graphite"));
  fan.add(plate(0.03, 0.16, 0.1, [WALL.x1 + 0.015, 1.14, -0.12], "clayLight"));
  stage.registerPart("fan", fan, { anchor: [PX + FAN.r - 0.01, FAN.y1 - 0.12, 0.02], accent: "orange" });

  /* ---------------------------------------------------------------- U-tube gauge on its board beside the pipe */
  const gauge = new THREE.Group(); gauge.name = "part_gauge";
  gauge.add(box(GAUGE.xL - 0.08, GAUGE.xR + 0.08, -0.5, GAUGE.top + 0.06, -0.1, -0.075, "clayLight"));   // board
  gauge.add(rod(0.014, (GAUGE.xL - 0.08) - (PX + PR) + 0.01, [((GAUGE.xL - 0.08) + (PX + PR)) / 2, -0.2, -0.085], "x", "clayDark")); // bracket to the pipe
  // tick marks, every 10 mm of difference, either side of zero
  for (let k = -3; k <= 3; k++) gauge.add(box(-1.565, -1.515 + (k === 0 ? 0.02 : 0), GAUGE.mid + k * 0.05 - 0.004, GAUGE.mid + k * 0.05 + 0.004, -0.075, -0.07, k === 0 ? "graphite" : "clayDark"));
  const clearMat = new THREE.MeshStandardMaterial({ color: 0x8fa6b8, roughness: 0.2, metalness: 0.05, transparent: true, opacity: 0.45, depthWrite: false });
  clearMat.userData.isGlass = true; clearMat.userData.baseOpacity = 0.45; clearMat.userData.baseTransparent = true; clearMat.userData.darkTintHex = 0xeef3f6;
  const uPath = elbowPath([[GAUGE.xL, GAUGE.top, GAUGE.z], [GAUGE.xL, -0.42, GAUGE.z], [GAUGE.xR, -0.42, GAUGE.z], [GAUGE.xR, GAUGE.top, GAUGE.z]], 0.06);
  const uTube = new THREE.Mesh(new THREE.TubeGeometry(uPath, 80, 0.024, 12, false), clearMat);
  uTube.renderOrder = 5;
  gauge.add(uTube);
  // the leg on the pipe side is joined to a port in the pipe; the other leg is open to the room
  const portPath = elbowPath([[PX + PR - 0.01, 0.48, GAUGE.z], [GAUGE.xL, 0.48, GAUGE.z], [GAUGE.xL, GAUGE.top, GAUGE.z]], 0.06);
  gauge.add(solid(new THREE.TubeGeometry(portPath, 30, 0.012, 8, false), "clayDark"));
  gauge.add(rod(0.024, 0.06, [PX + PR + 0.02, 0.48, GAUGE.z], "x", "clayDark"));                    // port fitting on the pipe
  gauge.add(rod(0.03, 0.03, [GAUGE.xL, GAUGE.top, GAUGE.z], "y", "clayDark"));                     // joint at the top of the pipe-side leg
  gauge.add(rod(0.03, 0.03, [GAUGE.xR, GAUGE.top, GAUGE.z], "y", "clayDark"));                     // open top of the other leg
  // the liquid: a fixed bend at the bottom and two columns whose tops follow the model
  const liquidBend = glow(new THREE.TubeGeometry(elbowPath([[GAUGE.xL, GAUGE.base, GAUGE.z], [GAUGE.xL, -0.42, GAUGE.z], [GAUGE.xR, -0.42, GAUGE.z], [GAUGE.xR, GAUGE.base, GAUGE.z]], 0.06), 40, 0.016, 8, false), COLOUR.liquid);
  gauge.add(liquidBend);
  const column = (x) => {
    const m = glow(new THREE.CylinderGeometry(0.016, 0.016, 1, 10).translate(0, 0.5, 0), COLOUR.liquid);
    m.position.set(x, GAUGE.base, GAUGE.z);
    gauge.add(m);
    return m;
  };
  const colL = column(GAUGE.xL), colR = column(GAUGE.xR);
  // The gauge is drawn 1.5 times life size so its two levels read at this distance. It is scaled about the
  // port on the pipe wall (and the back of the board), so the port tube and bracket still meet the pipe.
  const G_SCALE = 1.5, G_PIVOT = new THREE.Vector3(PX + PR, 0.48, -0.1);
  gauge.scale.setScalar(G_SCALE);
  gauge.position.copy(G_PIVOT).multiplyScalar(1 - G_SCALE);
  // The anchor is in the gauge group's own coordinates (the stage applies the group's scale), so it sits on the
  // right edge of the board.
  stage.registerPart("gauge", gauge, { anchor: [GAUGE.xR + 0.07, 0.2, -0.075], accent: "orange" });

  /* ---------------------------------------------------------------- flows */
  const ZF = 0.03;   // just in front of the cut faces
  // soil gas drawn through the gravel to the pit (only while the fan runs)
  const toPit = flowRibbon({
    curves: [
      [[2.05, -1.52, ZF], [1.3, -1.53, ZF], [0.3, -1.55, ZF], [-0.7, -1.54, ZF], [-1.35, -1.52, ZF], [-1.62, -1.5, ZF]],
      [[1.9, -2.22, ZF], [1.6, -1.95, ZF], [1.0, -1.7, ZF], [0.0, -1.68, ZF], [-1.0, -1.67, ZF], [-1.5, -1.62, ZF], [-1.66, -1.56, ZF]],
      [[-1.0, -2.24, ZF], [-1.3, -2.05, ZF], [-1.62, -1.9, ZF], [-1.8, -1.72, ZF]],
      [[-2.55, -1.74, ZF], [-2.42, -1.64, ZF], [-2.24, -1.56, ZF]],
    ],
    radius: 0.022, color: SOIL_GAS, speed: 0.35, particleCount: 30, opacity: 0.85,
  });
  // up the pipe, through the fan, out through the rim and into the open air, where it thins out
  const up = samples(elbowPath([[PX, PIT.bot + 0.06, -0.04], [PX, DY, -0.04], [PIPE_END + 0.1, DY, -0.04]], 0.24), 70);
  const pipeGas = flowRibbon({ curves: [up], radius: 0.034, color: SOIL_GAS, speed: 0.6, particleCount: 24, opacity: 1.0 });
  // out of the end of the pipe into the open air, where it mixes in and thins out
  const exhaust = flowRibbon({
    curves: [
      [[PIPE_END + 0.04, DY, -0.02], [PIPE_END - 0.25, DY + 0.03, -0.02], [PIPE_END - 0.48, DY + 0.25, -0.05], [PIPE_END - 0.6, DY + 0.55, -0.1], [PIPE_END - 0.56, DY + 0.85, -0.15]],
      [[PIPE_END + 0.04, DY - 0.03, -0.04], [PIPE_END - 0.3, DY - 0.02, -0.06], [PIPE_END - 0.62, DY + 0.15, -0.12], [PIPE_END - 0.78, DY + 0.42, -0.2], [PIPE_END - 0.82, DY + 0.72, -0.28]],
    ],
    radius: 0.03, color: FLOW.flueCool, colorStops: { start: SOIL_GAS, mid: SOIL_GAS, end: FLOW.flueCool, midAt: 0.3 }, speed: 0.5, particleCount: 18, opacity: 0.9,
  });
  const gasFlow = new THREE.Group(); gasFlow.add(toPit.group);
  stage.registerPart("gas_flow", gasFlow, { anchor: [-0.6, -1.54, ZF], accent: "orange" });
  // The soil gas in the pipe is drawn over everything near it (the cut pipe wall, the fan's motor and impeller),
  // so it stays visible while the pipe and the fan are tinted for focus.
  pipeGas.group.traverse((o) => {
    if (!o.isMesh) return;
    o.renderOrder = 12;
    for (const m of Array.isArray(o.material) ? o.material : [o.material]) m.depthTest = false;
  });
  const pipeFlow = new THREE.Group(); pipeFlow.add(pipeGas.group, exhaust.group);
  stage.registerPart("pipe_gas", pipeFlow, { anchor: [PX, 0.2, -0.04], accent: "orange" });

  // Soil gas coming into the basement through the floor-wall joint and the fine crack (only while the house pulls
  // harder). Each ribbon runs straight up the drawn gap (several points on the gap's centre line keep the curve
  // inside it), then turns into the room and mixes into the house air.
  const JX = WALL.x1 + JOINT / 2;
  const throughGap = (x) => [[x, -1.47, ZF], [x, -1.4, ZF], [x, -1.33, ZF], [x, -1.26, ZF], [x, -1.19, ZF], [x, -1.12, ZF]];
  const entry = flowRibbon({
    curves: [
      [[-2.5, -1.76, ZF], [-2.56, -1.6, ZF], ...throughGap(JX), [JX + 0.02, -1.0, -0.05], [-2.42, -0.84, -0.3], [-2.25, -0.72, -0.6]],
      [[1.05, -2.2, ZF], [1.2, -1.88, ZF], [1.32, -1.6, ZF], ...throughGap(CX2), [CX2 + 0.04, -1.0, -0.05], [1.5, -0.84, -0.3], [1.68, -0.72, -0.6]],
      [[1.75, -1.74, ZF], [1.45, -1.62, ZF], ...throughGap(CX2), [CX2 - 0.04, -1.0, -0.05], [1.2, -0.86, -0.3], [1.04, -0.75, -0.6]],
    ],
    radius: 0.024, color: SOIL_GAS, colorStops: { start: SOIL_GAS, mid: SOIL_GAS, end: HOUSE_AIR, midAt: 0.72 }, speed: 0.4, particleCount: 24, opacity: 0.9,
  });
  const entryFlow = new THREE.Group(); entryFlow.add(entry.group);
  stage.registerPart("entry_flow", entryFlow, { anchor: [CX2 + 0.15, -0.95, -0.25], accent: "ember" });

  // House air. Warm air rises from the basement floor and leaves through the stair opening to the floors above
  // (the stack effect that pulls on the basement floor). Wide, soft, pale streaks with an arrowhead where they
  // leave, so they read as moving air and not as cracks.
  const OX = (OPEN.x0 + OPEN.x1) / 2, OZ = (OPEN.z0 + OPEN.z1) / 2, TOP = RIM.y1 + 0.5;
  const riseCurves = [
    [[-0.3, FLOOR_Y + 0.03, -0.45], [0.2, -0.4, -0.55], [1.2, 0.7, -0.7], [1.85, 1.7, -0.8], [OX - 0.28, RIM.y1 + 0.02, OZ], [OX - 0.3, TOP, OZ]],
    [[1.0, FLOOR_Y + 0.03, -1.05], [1.4, -0.2, -1.0], [1.85, 0.9, -0.95], [2.1, 1.8, -0.9], [OX, RIM.y1 + 0.02, OZ - 0.1], [OX, TOP, OZ - 0.1]],
    [[3.15, FLOOR_Y + 0.03, -0.55], [3.0, -0.2, -0.6], [2.75, 0.9, -0.7], [2.55, 1.8, -0.78], [OX + 0.28, RIM.y1 + 0.02, OZ], [OX + 0.3, TOP, OZ]],
  ];
  const rise = flowRibbon({ curves: riseCurves, radius: 0.05, color: HOUSE_AIR, speed: 0.35, particleCount: 24, opacity: 0.55, swirlAmp: 0.01 });
  const arrowMat = new THREE.MeshBasicMaterial({ color: HOUSE_AIR, transparent: true, opacity: 0.8, depthWrite: false });
  const arrows = riseCurves.map((pts) => {
    const [a, b] = [pts[pts.length - 2], pts[pts.length - 1]];
    const m = new THREE.Mesh(new THREE.ConeGeometry(0.09, 0.2, 16), arrowMat);
    m.position.set(b[0], b[1] - 0.12, b[2]);
    m.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), new THREE.Vector3(b[0] - a[0], b[1] - a[1], b[2] - a[2]).normalize());
    m.renderOrder = 4;
    return m;
  });
  // Basement air drawn down through the same gaps and on to the pit (only while the fan wins). It starts in the
  // room just above each gap, runs straight down the gap and ends at the pit.
  const PIT_L = PX - PIT.r + 0.02, PIT_R = PX + PIT.r - 0.02;
  const downGap = (x) => [[x, FLOOR_Y + 0.32, ZF], [x, FLOOR_Y + 0.16, ZF], [x, -1.26, ZF], [x, -1.33, ZF], [x, -1.4, ZF]];
  const down = flowRibbon({
    curves: [
      [...downGap(JX), [JX + 0.04, -1.47, ZF], [-2.45, -1.5, ZF], [PIT_L, -1.5, ZF]],
      [...downGap(CX2), [CX2 - 0.04, -1.46, ZF], [1.1, -1.47, ZF], [0.2, -1.47, ZF], [-0.7, -1.47, ZF], [PIT_R, -1.47, ZF]],
    ],
    radius: 0.03, color: HOUSE_AIR, colorStops: { start: HOUSE_AIR, mid: HOUSE_AIR, end: SOIL_GAS, midAt: 0.6 }, speed: 0.3, particleCount: 14, opacity: 0.7, swirlAmp: 0.004,
  });
  const houseAir = new THREE.Group(); houseAir.add(rise.group, down.group, ...arrows);
  stage.registerPart("house_air", houseAir, { anchor: [2.55, 1.8, -0.78], accent: "gold" });

  const num = (v, f) => (Number.isFinite(Number(v)) ? Number(v) : f);
  const MM_TO_UNITS = 0.01;    // drawn scale of the gauge: 10 mm of difference is one tick, 0.1 units
  let shownMm = 20;

  // The arrowheads sit above the floor, against the page itself. In the light theme a pale cream would vanish
  // there, so they take a warm grey instead.
  const ARROW_HEX = { dark: HOUSE_AIR, light: 0xb9a68e };
  const setArrowTheme = (t) => arrowMat.color.setHex(ARROW_HEX[t === "dark" ? "dark" : "light"]);
  setArrowTheme(ctx.theme);

  const handle = sceneHandle(stage, (d, sim) => {
    const fanNorm = Math.max(0, Math.min(1, num(sim.fanNorm, 0.667)));
    const fanOn = sim.fanOn !== undefined ? Boolean(sim.fanOn) : true;
    const entering = Boolean(sim.entering);
    const entryNorm = Math.max(0, Math.min(1, num(sim.entryNorm, 0)));
    const stackNorm = Math.max(0, Math.min(1, num(sim.stackNorm, 0.54)));

    impeller.rotation.y -= d * (fanOn ? 4 + 16 * fanNorm : 0);

    // gauge: the liquid rises on the pipe side by half the difference and falls on the open side by the other half
    shownMm += (num(sim.gaugeMm, 20) - shownMm) * Math.min(1, d * 4);
    const half = (shownMm * MM_TO_UNITS) / 2;
    colL.scale.y = Math.max(0.001, GAUGE.mid + half - GAUGE.base);
    colR.scale.y = Math.max(0.001, GAUGE.mid - half - GAUGE.base);

    const off = { speedScale: 0.2, opacityScale: 0.02 };
    const pull = fanOn ? { speedScale: 0.5 + 1.4 * fanNorm, opacityScale: 0.55 + 0.6 * fanNorm } : off;
    toPit.update(d, pull);
    pipeGas.update(d, pull);
    exhaust.update(d, pull);
    entry.update(d, entering ? { speedScale: 0.5 + 1.6 * entryNorm, opacityScale: 0.55 + 0.6 * Math.min(1, entryNorm * 3) } : off);
    down.update(d, fanOn && !entering ? { speedScale: 0.6, opacityScale: 0.9 } : off);
    const riseOpacity = 0.25 + 0.85 * stackNorm;
    rise.update(d, { speedScale: 0.3 + 1.1 * stackNorm, opacityScale: riseOpacity });
    const ud = houseAir.userData;
    arrowMat.opacity = Math.min(0.85, 0.8 * riseOpacity) * num(ud.focusOpacityScale, 1) * num(ud.revealAlpha, 1);
  });
  const setTheme = handle.setTheme;
  handle.setTheme = (t) => { setTheme(t); setArrowTheme(t); };
  return handle;
}

globalThis.STUDIO_SCENE = { mount };
