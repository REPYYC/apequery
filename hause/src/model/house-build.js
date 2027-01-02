// The workbench the solid house is made on. Shapes are added to a named set (the front wall, the yard on the left, the
// furniture and so on), everything of one material in a set is joined into one mesh, and each thing worth knowing about
// keeps its own box so it can be pointed at.
import * as THREE from "three";
import { RoundedBoxGeometry } from "three/addons/geometries/RoundedBoxGeometry.js";
import { mergeGeometries } from "three/addons/utils/BufferGeometryUtils.js";
import { YR } from "./shell.js";
import { levelOf } from "./kit.js";
import { material, GRAIN } from "./house-tex.js";

const V = (x, y, z) => new THREE.Vector3(x, y, z), frame = (u, v, n, o) => new THREE.Matrix4().makeBasis(u, v, n).setPosition(o);
const SL = Math.atan(0.6), cs = Math.cos(SL), sn = Math.sin(SL);
// each face of the house has its own paper to draw on: u runs to the right as you stand outside looking at it, v up, and
// d out towards you. On a roof slope v is 0 at the ridge and goes down to the eaves.
export const FACES = {
  F: { m: frame(V(1, 0, 0), V(0, 1, 0), V(0, 0, 1), V(0, 0, 4)), n: V(0, 0, 1) }, B: { m: frame(V(-1, 0, 0), V(0, 1, 0), V(0, 0, -1), V(0, 0, -4)), n: V(0, 0, -1) },
  R: { m: frame(V(0, 0, -1), V(0, 1, 0), V(1, 0, 0), V(5, 0, 0)), n: V(1, 0, 0) }, L: { m: frame(V(0, 0, 1), V(0, 1, 0), V(-1, 0, 0), V(-5, 0, 0)), n: V(-1, 0, 0) },
  RF: { m: frame(V(1, 0, 0), V(0, sn, -cs), V(0, cs, sn), V(0, YR, 0)), n: V(0, cs, sn), roof: true }, RB: { m: frame(V(-1, 0, 0), V(0, sn, cs), V(0, cs, -sn), V(0, YR, 0)), n: V(0, cs, -sn), roof: true }
};

export function createBuilder(group) {
  const sets = {}, parts = [], mats = {}; let set = "in", face = null, part = null, level = null;
  const p3 = new THREE.Vector3();
  // texture coordinates in metres, from whichever way each face points; wood grain runs along the longest side
  function metres(g, name, dims) {
    const P = g.attributes.position, N = g.attributes.normal, uv = new Float32Array(P.count * 2), turn = GRAIN.has(name);
    for (let i = 0; i < P.count; i++) {
      const ax = Math.abs(N.getX(i)), ay = Math.abs(N.getY(i)), az = Math.abs(N.getZ(i)); let a, b;
      if (ay >= ax && ay >= az) { a = 0; b = 2; } else if (ax >= az) { a = 2; b = 1; } else { a = 0; b = 1; }
      if (turn && dims && dims[b] > dims[a]) { const t = a; a = b; b = t; }
      const q = P.array; uv[i * 2] = q[i * 3 + a]; uv[i * 2 + 1] = b === 2 ? -q[i * 3 + 2] : q[i * 3 + b];
    }
    g.setAttribute("uv", new THREE.BufferAttribute(uv, 2));
  }
  function push(k, g, o = {}) {
    if (g.index) g = g.toNonIndexed(); if (!g.attributes.normal) g.computeVertexNormals();
    if (!o.keep) metres(g, k, o.dims);
    if (face) g.applyMatrix4(FACES[face].m);
    for (const a of Object.keys(g.attributes)) if (!["position", "normal", "uv", "color"].includes(a)) g.deleteAttribute(a);
    g.computeBoundingBox(); const bb = g.boundingBox, lv = level != null ? level : o.lv != null ? levelOf(o.lv, 0) : levelOf(bb.min.y + 0.02, (bb.min.z + bb.max.z) / 2);
    g.setAttribute("aLv", new THREE.BufferAttribute(new Float32Array(g.attributes.position.count).fill(lv), 1));
    const s = sets[set] || (sets[set] = {}); (s[k] || (s[k] = [])).push(g);
    if (part) { part.box.union(bb); part.lv = lv; } return g;
  }
  const B = {
    sets, parts, push,
    // everything drawn inside fn goes to this set, on this face of the house
    on(name, f, fn) { const a = set, c = face; set = name; face = f; fn(); set = a; face = c; },
    lift(n, fn) { const a = level; level = n; fn(); level = a; },
    // everything drawn inside fn is one named thing. side: the wall or slope it belongs to; pad widens its box for fingers
    part(id, fn, o = {}) { const was = part; part = { id, box: new THREE.Box3(), set, side: o.side || face, lv: 0, o }; fn(); if (!part.box.isEmpty()) { if (o.pad) part.box.expandByScalar(o.pad); parts.push(part); } part = was; },
    // a box for something already drawn, or for an opening
    mark(id, x0, y0, z0, x1, y1, z1, o = {}) { const b = new THREE.Box3(V(x0, y0, z0), V(x1, y1, z1)); if (face) b.applyMatrix4(FACES[face].m); parts.push({ id, box: b, set, side: o.side || face, lv: level != null ? level : levelOf(b.min.y + 0.03, (b.min.z + b.max.z) / 2), o }); },
    // from its lowest corner to its highest; r rounds the edges
    b(k, x0, y0, z0, x1, y1, z1, r = 0, lv) { const w = x1 - x0, h = y1 - y0, d = z1 - z0, q = Math.min(r, Math.min(w, h, d) * 0.45), g = q > 0.006 ? new RoundedBoxGeometry(w, h, d, q > 0.04 ? 3 : 2, q) : new THREE.BoxGeometry(w, h, d); g.translate((x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2); push(k, g, { lv, dims: [w, h, d] }); },
    // a cylinder standing on its base, or lying along x or z from its centre
    c(k, x, y, z, r, h, o = {}) { const g = new THREE.CylinderGeometry(o.top == null ? r : o.top, r, h, o.seg || 22, 1, !!o.open); if (o.axis === "x") g.rotateZ(Math.PI / 2); if (o.axis === "z") g.rotateX(Math.PI / 2); g.translate(x, y + (o.axis ? 0 : h / 2), z); push(k, g, { lv: o.lv }); },
    ball(k, x, y, z, r, sy = 1, sx = 1) { const g = new THREE.SphereGeometry(r, 18, 12); g.scale(sx, sy, 1); g.translate(x, y, z); push(k, g); },
    ring(k, x, y, z, r, t, axis = "z") { const g = new THREE.TorusGeometry(r, t, 8, 26); if (axis === "x") g.rotateY(Math.PI / 2); if (axis === "y") g.rotateX(Math.PI / 2); g.translate(x, y, z); push(k, g); },
    // a pipe, cable or hose through a list of points, with rounded bends
    tube(k, pts, r, o = {}) {
      const path = new THREE.CurvePath(), q = pts.map((a) => V(...a)), bend = o.bend == null ? Math.max(r * 2.2, 0.05) : o.bend; let from = q[0];
      for (let i = 1; i < q.length; i++) { const a = q[i - 1], c = q[i], n = q[i + 1]; if (!n) { path.add(new THREE.LineCurve3(from, c)); break; } const k2 = Math.min(bend, a.distanceTo(c) * 0.45, c.distanceTo(n) * 0.45), s = c.clone().add(p3.subVectors(a, c).setLength(k2)), e = c.clone().add(p3.subVectors(n, c).setLength(k2)); if (s.distanceTo(from) > 1e-4) path.add(new THREE.LineCurve3(from, s)); path.add(new THREE.QuadraticBezierCurve3(s, c, e)); from = e; }
      let n = Math.max(8, Math.min(220, pts.length * 8 + Math.round(path.getLength() / 0.35))); push(k, new THREE.TubeGeometry(path, n, r, o.seg || 8, false), { lv: o.lv });
    },
    // an outline in u and v pushed out along d
    slab(k, pts, d0, d1, o = {}) { const s = new THREE.Shape(pts.map(([x, y]) => new THREE.Vector2(x, y))); (o.holes || []).forEach((h) => s.holes.push(new THREE.Path(h.map(([x, y]) => new THREE.Vector2(x, y))))); const g = new THREE.ExtrudeGeometry(s, { depth: d1 - d0, bevelEnabled: !!o.bevel, bevelSize: o.bevel || 0, bevelThickness: o.bevel || 0, bevelSegments: 3, curveSegments: o.curve || 12 }); g.translate(0, 0, d0); if (o.to) o.to(g); push(k, g, { lv: o.lv }); },
    sheet(k, pts, d, o = {}) { const s = new THREE.Shape(pts.map(([x, y]) => new THREE.Vector2(x, y))); (o.holes || []).forEach((h) => s.holes.push(new THREE.Path(h.map(([x, y]) => new THREE.Vector2(x, y))))); let g = new THREE.ShapeGeometry(s); if (o.back) { g = g.toNonIndexed(); const a = g.attributes.position.array, n = g.attributes.normal.array; for (let i = 0; i < a.length; i += 9) for (let j = 0; j < 3; j++) { const t = a[i + 3 + j]; a[i + 3 + j] = a[i + 6 + j]; a[i + 6 + j] = t; } for (let i = 2; i < n.length; i += 3) n[i] = -1; } g.translate(0, 0, d); if (o.to) o.to(g); push(k, g, { lv: o.lv }); },
    mat(k) { return mats[k] || (mats[k] = material(k)); }, mats,
    // join what has been drawn so far; each set becomes a group of a few meshes
    finish(shadow = () => true) {
      const out = {};
      for (const [name, list] of Object.entries(sets)) { const g = new THREE.Group(); for (const [k, l] of Object.entries(list)) { const m = new THREE.Mesh(mergeGeometries(l), B.mat(k)); m.castShadow = shadow(name, k); m.receiveShadow = true; m.userData.k = k; g.add(m); l.forEach((x) => x.dispose()); } group.add(g); out[name] = g; delete sets[name]; }
      return out;
    }
  };
  return B;
}
