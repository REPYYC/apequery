// The house itself, drawn as an x-ray: faint glass planes and outline edges, so every system inside stays visible.
// Two storeys on a full basement, gable roof with the ridge running left to right. Axes: y up, +z the street side.
import * as THREE from "three";

// footprint, floor heights (top of slab / floor), ridge height
export const X0 = -5, X1 = 5, Z0 = -4, Z1 = 4;
export const YB = -2.3, Y1 = 0.6, Y2 = 3.5, Y3 = 6.4, YR = 8.8;
export const roofY = (z) => YR - 0.6 * Math.abs(z);
// height of services hung under the main floor and under the upper floor
export const YT = 0.22, YU = Y2 - 0.36;

// windows: [wall plane, plane position, centre along the wall, centre height, half width, half height]
export const WINDOWS = [
  ["z", Z1, -3, Y1 + 1.55, 0.85, 0.7], ["z", Z1, 3.6, Y1 + 1.55, 0.75, 0.7], ["z", Z1, -3, Y2 + 1.5, 0.8, 0.65], ["z", Z1, 3, Y2 + 1.5, 0.8, 0.65],
  ["z", Z0, -3, Y1 + 1.55, 0.85, 0.7], ["z", Z0, 1.3, Y1 + 1.8, 0.55, 0.45], ["z", Z0, -3, Y2 + 1.5, 0.8, 0.65], ["z", Z0, 3.4, Y2 + 1.75, 0.4, 0.35],
  ["x", X0, 0.6, Y2 + 1.5, 0.7, 0.65], ["x", X1, -1.6, Y1 + 1.55, 0.7, 0.7], ["x", X1, 1.6, Y2 + 1.5, 0.7, 0.65],
  ["z", Z1, 3.4, -0.15, 0.5, 0.28], ["x", X1, -2.2, -0.15, 0.5, 0.28]
];
// the four corners of a window
export const winQuad = ([plane, at, u, y, hw, hh], out = 0) => { const P = (a, b) => (plane === "z" ? [a, b, at + Math.sign(at) * out] : [at + Math.sign(at) * out, b, a]); return [P(u - hw, y - hh), P(u + hw, y - hh), P(u + hw, y + hh), P(u - hw, y + hh)]; };

// liftable: wraps a material so its vertices rise by storey when the floors are pulled apart (see kit.js)
export function createShell(liftable = (m) => m) {
  const L = [], LC = [], LL = [], F = [], FC = [], FL = [];
  // every piece belongs to a storey (0 basement and ground, 1 main, 2 upper, 3 attic and roof): by default the storey
  // its lowest point is on; `forced` overrides that for the roof, whose eaves hang below the attic floor
  const storey = (y) => (y >= Y3 ? 3 : y >= Y2 ? 2 : y >= Y1 ? 1 : 0);
  let forced = null;
  const line = (a, b, k = 1, la, lb) => {
    const d = forced == null ? storey(Math.min(a[1], b[1]) + 1e-4) : forced;
    L.push(a[0], a[1], a[2], b[0], b[1], b[2]); LC.push(k, k, k, k, k, k); LL.push(la == null ? d : la, lb == null ? d : lb);
  };
  const poly = (pts, k = 1, close = true) => { for (let i = 1; i < pts.length; i++) line(pts[i - 1], pts[i], k); if (close) line(pts[pts.length - 1], pts[0], k); };
  const face = (a, b, c, d, k = 1) => { const lv = forced == null ? storey(Math.min(a[1], b[1], c[1], d[1]) + 1e-4) : forced; for (const q of [a, b, c, a, c, d]) { F.push(q[0], q[1], q[2]); FC.push(k, k, k); FL.push(lv); } };
  // outline of a box from its min and max corners
  const box = (x0, y0, z0, x1, y1, z1, k = 0.5) => {
    poly([[x0, y0, z0], [x1, y0, z0], [x1, y0, z1], [x0, y0, z1]], k); poly([[x0, y1, z0], [x1, y1, z0], [x1, y1, z1], [x0, y1, z1]], k);
    [[x0, z0], [x1, z0], [x1, z1], [x0, z1]].forEach(([x, z]) => line([x, y0, z], [x, y1, z], k));
  };
  // window on a wall: plane "z" (front/back, at z) or "x" (sides, at x), centred at (u, y) with half-size (hw, hh)
  const win = (plane, at, u, y, hw, hh) => {
    const P = (a, b) => (plane === "z" ? [a, b, at] : [at, b, a]);
    poly([P(u - hw, y - hh), P(u + hw, y - hh), P(u + hw, y + hh), P(u - hw, y + hh)], 1.0);
    line(P(u, y - hh), P(u, y + hh), 0.55); face(P(u - hw, y - hh), P(u + hw, y - hh), P(u + hw, y + hh), P(u - hw, y + hh), 2.2);
  };

  // ---- structure
  const E = 4.55, YE = roofY(E), OX = 5.35;
  [YB, Y1, Y2, Y3].forEach((y, i) => { poly([[X0, y, Z0], [X1, y, Z0], [X1, y, Z1], [X0, y, Z1]], i === 0 ? 0.7 : 1); face([X0, y, Z0], [X1, y, Z0], [X1, y, Z1], [X0, y, Z1], i === 0 ? 1.6 : 1.1); });
  // corners and wall glass, storey by storey, each stopping just short of the floor above
  const STOREYS = [[YB, Y1 - 0.12], [Y1, Y2 - 0.12], [Y2, Y3 - 0.12]];
  STOREYS.forEach(([y0, y1]) => {
    [[X0, Z0], [X1, Z0], [X1, Z1], [X0, Z1]].forEach(([x, z]) => line([x, y0, z], [x, y1, z], 1));
    poly([[X0, y1, Z0], [X1, y1, Z0], [X1, y1, Z1], [X0, y1, Z1]], 0.35);
    face([X0, y0, Z1], [X1, y0, Z1], [X1, y1, Z1], [X0, y1, Z1], 0.6); face([X0, y0, Z0], [X1, y0, Z0], [X1, y1, Z0], [X0, y1, Z0], 0.6);
    face([X0, y0, Z0], [X0, y0, Z1], [X0, y1, Z1], [X0, y1, Z0], 0.6); face([X1, y0, Z0], [X1, y0, Z1], [X1, y1, Z1], [X1, y1, Z0], 0.6);
  });
  // footing
  poly([[X0 - 0.2, YB - 0.25, Z0 - 0.2], [X1 + 0.2, YB - 0.25, Z0 - 0.2], [X1 + 0.2, YB - 0.25, Z1 + 0.2], [X0 - 0.2, YB - 0.25, Z1 + 0.2]], 0.4);
  // gable roof
  forced = 3;
  line([-OX, YR, 0], [OX, YR, 0], 1.2);
  [E, -E].forEach((z) => { line([-OX, YE, z], [OX, YE, z], 1.2); [-OX, OX].forEach((x) => line([x, YE, z], [x, YR, 0], 1.2)); face([-OX, YE, z], [OX, YE, z], [OX, YR, 0], [-OX, YR, 0], 0.9); });
  [X0, X1].forEach((x) => { line([x, Y3, Z0], [x, YR, 0], 0.6); line([x, Y3, Z1], [x, YR, 0], 0.6); });
  forced = null;

  // ---- site: grade, lot, sidewalk and street
  const GX = 11, GZ0 = -9.5, GZ1 = 11.5;
  poly([[-GX, 0, GZ0], [GX, 0, GZ0], [GX, 0, GZ1], [-GX, 0, GZ1]], 0.5);
  for (let x = -GX + 2; x < GX; x += 2) line([x, 0, GZ0], [x, 0, GZ1], 0.09);
  for (let z = GZ0 + 1.5; z < GZ1; z += 2) line([-GX, 0, z], [GX, 0, z], 0.09);
  poly([[X0, 0, Z0], [X1, 0, Z0], [X1, 0, Z1], [X0, 0, Z1]], 0.9);
  [6.6, 7.7, 8.4].forEach((z) => line([-GX, 0, z], [GX, 0, z], 0.35));
  face([-GX, 0, 8.4], [GX, 0, 8.4], [GX, 0, GZ1], [-GX, 0, GZ1], 0.9);
  // front walk and step
  poly([[1.15, 0, Z1], [2.05, 0, Z1], [2.05, 0, 6.6], [1.15, 0, 6.6]], 0.3, false); box(1.0, 0, Z1, 2.2, Y1, Z1 + 0.7, 0.4);

  // ---- openings
  WINDOWS.forEach((w) => win(...w));
  // front door
  poly([[1.15, Y1, Z1], [2.05, Y1, Z1], [2.05, Y1 + 2.1, Z1], [1.15, Y1 + 2.1, Z1]], 1); face([1.15, Y1, Z1], [2.05, Y1, Z1], [2.05, Y1 + 2.1, Z1], [1.15, Y1 + 2.1, Z1], 1.4);

  // ---- partitions (plan lines carried up as faint wall outlines)
  const wall = (a, b, y0, y1) => { poly([[a[0], y0, a[1]], [b[0], y0, b[1]], [b[0], y1, b[1]], [a[0], y1, a[1]]], 0.3); face([a[0], y0, a[1]], [b[0], y0, b[1]], [b[0], y1, b[1]], [a[0], y1, a[1]], 0.35); };
  const C1 = Y2 - 0.3, C2 = Y3 - 0.3, C0 = Y1 - 0.3; // ceiling heights
  wall([X0, -0.2], [-1.4, -0.2], Y1, C1); wall([0.2, -0.2], [X1, -0.2], Y1, C1); wall([-0.6, 0.6], [-0.6, 3.4], Y1, C1);
  wall([X0, -0.2], [-1.0, -0.2], Y2, C2); wall([0.2, -0.2], [X1, -0.2], Y2, C2); wall([-0.6, 0.6], [-0.6, Z1], Y2, C2); wall([1.0, Z0], [1.0, -0.2], Y2, C2);
  wall([-1.2, -1.2], [-1.2, Z0], YB, C0); wall([-1.2, -1.2], [X0, -1.2], YB, C0);

  // ---- stairs: basement to main, main to upper
  // a stair runs between two storeys, so its ends are on different ones and it stretches when the floors part
  const stair = (y0, y1, z0, z1, l0, l1) => {
    const n = 12; line([-0.5, y0, z0], [-0.5, y1, z1], 0.4, l0, l1); line([0.45, y0, z0], [0.45, y1, z1], 0.4, l0, l1);
    for (let i = 0; i <= n; i++) { const t = i / n, l = l0 + (l1 - l0) * t; line([-0.5, y0 + (y1 - y0) * t, z0 + (z1 - z0) * t], [0.45, y0 + (y1 - y0) * t, z0 + (z1 - z0) * t], 0.22, l, l); }
  };
  stair(Y1, Y2, 0.5, 3.4, 1, 2); stair(YB, Y1, 3.4, 0.5, 0, 1);

  // ---- fixtures and furniture, outline only
  // kitchen: counter run, range, fridge, sink bowl, island
  box(0.5, Y1, -3.95, 4.1, Y1 + 0.9, -3.35, 0.5); box(2.85, Y1, -3.95, 3.55, Y1 + 0.95, -3.3, 0.8); box(4.2, Y1, -3.95, 4.9, Y1 + 1.8, -3.25, 0.5); box(1.0, Y1 + 0.78, -3.85, 1.6, Y1 + 0.92, -3.45, 0.9); box(1.4, Y1, -2.3, 3.4, Y1 + 0.9, -1.5, 0.4);
  // living: sofa, fireplace on the left wall; dining table
  box(-3.9, Y1, 0.5, -1.7, Y1 + 0.75, 1.3, 0.3); box(-4.95, Y1, 1.5, -4.6, Y1 + 1.2, 2.7, 0.6); box(-3.9, Y1 + 0.7, -2.6, -2.1, Y1 + 0.78, -1.5, 0.3);
  // upper: bath (vanity, toilet, tub) and three beds
  box(1.2, Y2, -3.95, 2.0, Y2 + 0.85, -3.45, 0.7); box(2.65, Y2, -3.95, 3.1, Y2 + 0.42, -3.3, 0.7); box(2.65, Y2 + 0.42, -3.95, 3.1, Y2 + 0.85, -3.75, 0.7); box(3.5, Y2, -3.95, 4.95, Y2 + 0.55, -3.15, 0.7);
  box(-4.6, Y2, 1.2, -2.6, Y2 + 0.5, 3.0, 0.28); box(1.8, Y2, 1.3, 3.8, Y2 + 0.5, 3.1, 0.28); box(-4.6, Y2, -3.2, -2.8, Y2 + 0.5, -1.4, 0.28);
  // basement: washer and dryer
  box(3.2, YB, -3.9, 3.95, YB + 0.95, -3.2, 0.6); box(4.05, YB, -3.9, 4.8, YB + 0.95, -3.2, 0.6);

  const group = new THREE.Group();
  const lg = new THREE.BufferGeometry(); lg.setAttribute("position", new THREE.Float32BufferAttribute(L, 3)); lg.setAttribute("color", new THREE.Float32BufferAttribute(LC, 3)); lg.setAttribute("aLv", new THREE.Float32BufferAttribute(LL, 1));
  const lines = new THREE.LineSegments(lg, liftable(new THREE.LineBasicMaterial({ vertexColors: true, color: 0x9fb0c2, transparent: true, opacity: 0.42, depthWrite: false, toneMapped: false })));
  const fg = new THREE.BufferGeometry(); fg.setAttribute("position", new THREE.Float32BufferAttribute(F, 3)); fg.setAttribute("color", new THREE.Float32BufferAttribute(FC, 3)); fg.setAttribute("aLv", new THREE.Float32BufferAttribute(FL, 1));
  const faces = new THREE.Mesh(fg, liftable(new THREE.MeshBasicMaterial({ vertexColors: true, color: 0x8aa2bd, transparent: true, opacity: 0.028, depthWrite: false, side: THREE.DoubleSide, toneMapped: false })));
  faces.renderOrder = 1; lines.renderOrder = 1;
  group.add(faces, lines);
  return { group, lines, faces, setStrength(k) { lines.material.opacity = 0.42 * k; faces.material.opacity = 0.028 * k; } };
}
