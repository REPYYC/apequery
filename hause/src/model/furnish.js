// What makes the solid house look lived in: inside walls cut low so you can see over them, furniture and fittings in
// the same places the x-ray draws them, and the porch, trim, trough and planting outside. Everything of one material
// is joined into one mesh, so the whole lot costs about as much to draw as a few boxes.
import * as THREE from "three";
import { RoundedBoxGeometry } from "three/addons/geometries/RoundedBoxGeometry.js";
import { mergeGeometries } from "three/addons/utils/BufferGeometryUtils.js";
import { X0, X1, Z0, Z1, YB, Y1, Y2, Y3, YR, roofY } from "./shell.js";
import { levelOf } from "./kit.js";

const M = {
  plaster: [0xf1ede4, 0.9], cap: [0xc9c2b4, 0.9], sage: [0x748478, 0.5], stone: [0xf0ede6, 0.25], steel: [0xb9bfc2, 0.3, 0.8], black: [0x16191c, 0.25], white: [0xf8f8f5, 0.18], oak: [0xb8925f, 0.55], walnut: [0x6d4b33, 0.55],
  linen: [0xe4ddd0, 0.95], sofa: [0x8a9aa0, 0.95], rust: [0xb0694a, 0.95], navy: [0x3e5468, 0.95], rug: [0xd4c6b0, 1], rug2: [0x9fb0ab, 1], leaf: [0x5f7f4c, 0.95], leaf2: [0x47663f, 0.95], bark: [0x6a5442, 1], pot: [0xc98f6b, 0.8],
  trim: [0xf4f3ee, 0.55], door: [0x2f5a50, 0.4], brass: [0xcdb37a, 0.3, 0.9], path: [0xb9b5ab, 0.95], tank: [0xdfe2e1, 0.45], grey: [0x8d969b, 0.5, 0.3], tileF: [0xdfe3e1, 0.3], insul: [0xe9b7ae, 1], glow: [0xffe3b0, 0.6], water: [0x9cc9d8, 0.1]
};

export function furnish(liftable, group) {
  const inside = {}, outside = {}, yard = {};
  const push = (where, k, g, y, z) => { if (g.index) g = g.toNonIndexed(); g.setAttribute("aLv", new THREE.BufferAttribute(new Float32Array(g.attributes.position.count).fill(levelOf(y, z)), 1)); (where[k] || (where[k] = [])).push(g); };
  let to = inside;
  // from its lowest corner to its highest; r rounds the edges
  const b = (k, x0, y0, z0, x1, y1, z1, r = 0.03, lv) => { const w = x1 - x0, h = y1 - y0, d = z1 - z0, rr = Math.min(r, Math.min(w, h, d) * 0.45); const g = rr > 0.008 ? new RoundedBoxGeometry(w, h, d, 2, rr) : new THREE.BoxGeometry(w, h, d); g.translate((x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2); push(to, k, g, lv == null ? y0 + 0.02 : lv, (z0 + z1) / 2); };
  const c = (k, x, y, z, r, h, o = {}) => { const g = new THREE.CylinderGeometry(o.top == null ? r : o.top, r, h, o.seg || 20); if (o.axis === "x") g.rotateZ(Math.PI / 2); if (o.axis === "z") g.rotateX(Math.PI / 2); g.translate(x, y + (o.axis ? 0 : h / 2), z); push(to, k, g, o.lv == null ? y + 0.02 : o.lv, z); };
  const ball = (k, x, y, z, r, sy = 1) => { const g = new THREE.IcosahedronGeometry(r, 2); g.scale(1, sy, 1); g.translate(x, y, z); push(to, k, g, y, z); };
  const plant = (x, y, z, s = 1) => { c("pot", x, y, z, 0.1 * s, 0.24 * s, { top: 0.14 * s }); ball("leaf", x, y + 0.42 * s, z, 0.2 * s, 1.2); ball("leaf2", x + 0.1 * s, y + 0.34 * s, z + 0.07 * s, 0.13 * s); };

  // inside walls, cut at waist height with a cap, the way an architect's model shows them
  const wall = (x0, z0, x1, z1, y, h = 1.05) => { const t = 0.055, ax = x0 === x1 ? t : 0, az = z0 === z1 ? t : 0; b("plaster", x0 - ax, y, z0 - az, x1 + ax, y + h, z1 + az, 0); b("cap", x0 - ax - 0.008, y + h, z0 - az - 0.008, x1 + ax + 0.008, y + h + 0.03, z1 + az + 0.008, 0, y + 0.1); };
  wall(X0 + 0.1, -0.2, -1.4, -0.2, Y1); wall(0.2, -0.2, X1 - 0.1, -0.2, Y1); wall(-0.6, 0.6, -0.6, 3.4, Y1);
  wall(X0 + 0.1, -0.2, -1.0, -0.2, Y2); wall(0.2, -0.2, X1 - 0.1, -0.2, Y2); wall(-0.6, 0.6, -0.6, Z1 - 0.1, Y2); wall(1.0, Z0 + 0.1, 1.0, -0.2, Y2);
  wall(-1.2, Z0 + 0.2, -1.2, -1.2, YB); wall(X0 + 0.2, -1.2, -1.2, -1.2, YB);
  // stairs
  const stair = (y0, y1, z0, z1) => { const n = 13; for (let i = 0; i < n; i++) { const y = y0 + (y1 - y0) * (i + 1) / n, z = z0 + (z1 - z0) * (i + 0.5) / n; b("oak", -0.5, y - 0.05, z - 0.13, 0.45, y, z + 0.13, 0.012, y0 + 0.1); b("trim", -0.48, y - (y1 - y0) / n, z + (z1 > z0 ? -0.12 : 0.1), 0.43, y - 0.05, z + (z1 > z0 ? -0.1 : 0.12), 0, y0 + 0.1); } };
  stair(Y1, Y2, 0.5, 3.4); stair(YB, Y1, 3.4, 0.5);

  // kitchen
  b("black", 0.55, Y1, -3.9, 4.1, Y1 + 0.1, -3.42, 0); b("sage", 0.5, Y1 + 0.1, -3.9, 2.82, Y1 + 0.86, -3.36, 0.015); b("sage", 3.58, Y1 + 0.1, -3.9, 4.12, Y1 + 0.86, -3.36, 0.015);
  for (const x of [1.06, 1.66, 2.24]) b("black", x, Y1 + 0.13, -3.362, x + 0.012, Y1 + 0.84, -3.354, 0);
  b("stone", 0.48, Y1 + 0.86, -3.92, 2.83, Y1 + 0.92, -3.32, 0.012); b("stone", 3.57, Y1 + 0.86, -3.92, 4.14, Y1 + 0.92, -3.32, 0.012); b("steel", 1.0, Y1 + 0.915, -3.8, 1.6, Y1 + 0.93, -3.45, 0.004); c("steel", 1.3, Y1 + 0.92, -3.82, 0.018, 0.3);
  b("steel", 2.85, Y1, -3.92, 3.55, Y1 + 0.93, -3.3, 0.02); b("black", 2.95, Y1 + 0.25, -3.3, 3.45, Y1 + 0.62, -3.29, 0); b("black", 2.88, Y1 + 0.93, -3.88, 3.52, Y1 + 0.95, -3.36, 0); b("steel", 2.8, Y1 + 1.6, -3.92, 3.6, Y1 + 1.72, -3.42, 0.02); b("steel", 3.05, Y1 + 1.72, -3.92, 3.35, Y1 + 2.5, -3.65, 0.01);
  b("sage", 0.5, Y1 + 1.5, -3.92, 0.72, Y1 + 2.3, -3.6, 0.012); b("sage", 1.9, Y1 + 1.5, -3.92, 2.75, Y1 + 2.3, -3.6, 0.012);
  b("steel", 4.2, Y1 + 0.03, -3.92, 4.88, Y1 + 1.82, -3.24, 0.03); b("black", 4.535, Y1 + 0.6, -3.242, 4.545, Y1 + 1.8, -3.232, 0);
  b("sage", 1.4, Y1, -2.25, 3.4, Y1 + 0.86, -1.55, 0.02); b("stone", 1.32, Y1 + 0.86, -2.33, 3.48, Y1 + 0.92, -1.42, 0.015); for (const x of [1.8, 2.4, 3.0]) { c("oak", x, Y1 + 0.62, -1.1, 0.17, 0.05); c("black", x, Y1, -1.1, 0.03, 0.62); c("black", x, Y1, -1.1, 0.16, 0.02); }
  plant(3.2, Y1 + 0.92, -1.9, 0.7);
  // dining
  b("rug", -4.4, Y1, -3.2, -1.7, Y1 + 0.012, -0.95, 0); b("walnut", -3.95, Y1 + 0.72, -2.6, -2.1, Y1 + 0.78, -1.55, 0.02); for (const [x, z] of [[-3.8, -2.5], [-2.25, -2.5], [-3.8, -1.65], [-2.25, -1.65]]) c("walnut", x, Y1, z, 0.035, 0.72);
  for (const [x, z, s] of [[-3.45, -2.95, -1], [-2.6, -2.95, -1], [-3.45, -1.2, 1], [-2.6, -1.2, 1]]) { b("linen", x - 0.21, Y1 + 0.42, z - 0.21, x + 0.21, Y1 + 0.48, z + 0.21, 0.025); b("linen", x - 0.21, Y1 + 0.48, z + s * 0.17 - 0.025, x + 0.21, Y1 + 0.88, z + s * 0.17 + 0.025, 0.02); for (const q of [-0.17, 0.17]) for (const w of [-0.17, 0.17]) c("walnut", x + q, Y1, z + w, 0.016, 0.42, { seg: 8 }); }
  plant(-3.0, Y1 + 0.78, -2.05, 0.6);
  // living room
  b("rug2", -4.3, Y1, 1.0, -1.1, Y1 + 0.012, 3.3, 0); b("sofa", -3.9, Y1 + 0.1, 0.5, -1.7, Y1 + 0.44, 1.35, 0.07); b("sofa", -3.9, Y1 + 0.3, 0.42, -1.7, Y1 + 0.82, 0.66, 0.08); b("sofa", -4.02, Y1 + 0.1, 0.45, -3.82, Y1 + 0.62, 1.35, 0.07); b("sofa", -1.78, Y1 + 0.1, 0.45, -1.58, Y1 + 0.62, 1.35, 0.07); b("rust", -3.75, Y1 + 0.44, 0.66, -3.35, Y1 + 0.78, 0.8, 0.06); b("linen", -2.25, Y1 + 0.44, 0.66, -1.85, Y1 + 0.78, 0.8, 0.06);
  b("oak", -3.35, Y1 + 0.32, 1.85, -2.2, Y1 + 0.38, 2.4, 0.02); for (const [x, z] of [[-3.25, 1.93], [-2.3, 1.93], [-3.25, 2.32], [-2.3, 2.32]]) c("black", x, Y1, z, 0.015, 0.32, { seg: 8 });
  b("stone", -4.9, Y1, 1.4, -4.6, Y1 + 1.25, 2.8, 0.01); b("black", -4.6, Y1 + 0.25, 1.75, -4.59, Y1 + 0.8, 2.45, 0); b("oak", -4.92, Y1 + 1.25, 1.3, -4.5, Y1 + 1.33, 2.9, 0.012); plant(-1.05, Y1, 3.4, 1.5); plant(-4.5, Y1, 3.5, 1.2);
  // front hall and den
  b("rug", 1.0, Y1, 2.5, 2.2, Y1 + 0.012, 3.7, 0); b("walnut", 2.8, Y1 + 0.7, 0.1, 4.5, Y1 + 0.76, 0.75, 0.02); for (const x of [2.86, 4.4]) b("walnut", x, Y1, 0.14, x + 0.05, Y1 + 0.7, 0.7, 0); b("black", 3.3, Y1 + 0.8, 0.22, 3.95, Y1 + 1.18, 0.25, 0.01); b("navy", 3.38, Y1 + 0.4, 1.0, 3.88, Y1 + 0.5, 1.45, 0.04); b("navy", 3.38, Y1 + 0.5, 1.4, 3.88, Y1 + 0.95, 1.48, 0.03); c("black", 3.63, Y1, 1.22, 0.03, 0.4); c("black", 3.63, Y1, 1.22, 0.2, 0.03); b("oak", 4.6, Y1, 1.7, 4.9, Y1 + 1.1, 3.3, 0.015); plant(4.7, Y1 + 1.1, 2.9, 0.7);

  // upstairs: bathroom
  b("tileF", 1.06, Y2 - 0.005, -3.9, 4.9, Y2 + 0.012, -0.26, 0); b("oak", 1.2, Y2 + 0.12, -3.92, 2.05, Y2 + 0.78, -3.45, 0.015); b("stone", 1.17, Y2 + 0.78, -3.92, 2.08, Y2 + 0.84, -3.42, 0.012); c("white", 1.62, Y2 + 0.84, -3.67, 0.15, 0.07, { top: 0.18 }); b("steel", 1.3, Y2 + 1.2, -3.92, 1.95, Y2 + 1.95, -3.9, 0);
  b("white", 2.68, Y2 + 0.4, -3.92, 3.08, Y2 + 0.8, -3.72, 0.04); c("white", 2.88, Y2 + 0.02, -3.5, 0.13, 0.36, { top: 0.19 }); c("white", 2.88, Y2 + 0.38, -3.48, 0.21, 0.05);
  b("white", 3.5, Y2 + 0.01, -3.92, 4.92, Y2 + 0.2, -3.15, 0.03); b("white", 3.5, Y2 + 0.2, -3.92, 4.92, Y2 + 0.55, -3.82, 0.03); b("white", 3.5, Y2 + 0.2, -3.25, 4.92, Y2 + 0.55, -3.15, 0.03); b("white", 3.5, Y2 + 0.2, -3.92, 3.6, Y2 + 0.55, -3.15, 0.03); b("white", 4.82, Y2 + 0.2, -3.92, 4.92, Y2 + 0.55, -3.15, 0.03); b("water", 3.6, Y2 + 0.2, -3.82, 4.82, Y2 + 0.4, -3.25, 0); b("rug", 3.7, Y2 + 0.012, -3.0, 4.6, Y2 + 0.03, -2.5, 0.008);
  // bedrooms: a bed is a base, a mattress, a cover and pillows; the head is at the left or the back
  const bed = (x0, z0, x1, z1, col, base) => { b("walnut", x0, Y2 + 0.08, z0, x1, Y2 + 0.28, z1, 0.02); b("white", x0 + 0.04, Y2 + 0.28, z0 + 0.04, x1 - 0.04, Y2 + 0.48, z1 - 0.04, 0.07); b(col, x0 + 0.62, Y2 + 0.33, z0, x1 + 0.01, Y2 + 0.53, z1, 0.06); b(base, x0 - 0.06, Y2, z0 - 0.04, x0 + 0.02, Y2 + 0.95, z1 + 0.04, 0.03); const m = (z0 + z1) / 2; b("linen", x0 + 0.1, Y2 + 0.46, z0 + 0.14, x0 + 0.5, Y2 + 0.62, m - 0.06, 0.06); b("linen", x0 + 0.1, Y2 + 0.46, m + 0.06, x0 + 0.5, Y2 + 0.62, z1 - 0.14, 0.06); };
  const night = (x, z) => { b("oak", x, Y2, z, x + 0.4, Y2 + 0.45, z + 0.38, 0.015); c("pot", x + 0.2, Y2 + 0.45, z + 0.19, 0.05, 0.16); c("glow", x + 0.2, Y2 + 0.6, z + 0.19, 0.12, 0.16, { top: 0.09 }); };
  b("rug", -4.5, Y2, 1.0, -1.9, Y2 + 0.012, 3.4, 0); bed(-4.7, 1.25, -2.65, 3.0, "navy", "oak"); night(-4.75, 0.75); night(-4.75, 3.15); b("rug2", 2.0, Y2, 1.0, 4.4, Y2 + 0.012, 3.4, 0); bed(1.75, 1.35, 3.75, 2.95, "rust", "linen"); night(1.68, 0.88); b("oak", 4.4, Y2, 0.3, 4.9, Y2 + 0.8, 1.3, 0.015); plant(4.65, Y2 + 0.8, 0.6, 0.6);
  bed(-4.7, -3.15, -2.75, -1.55, "sofa", "walnut"); night(-4.75, -3.62); b("oak", -1.7, Y2, -3.9, -0.6, Y2 + 1.0, -3.45, 0.015); b("rug", -2.6, Y2, -2.9, -1.2, Y2 + 0.012, -1.3, 0);
  // basement: laundry; the mechanical room is left clear because its machines are the working model
  for (const x of [3.2, 4.02]) { b("white", x, YB, -3.88, x + 0.76, YB + 0.94, -3.2, 0.03); c("black", x + 0.38, YB + 0.48, -3.2, 0.22, 0.03, { axis: "z" }); c("steel", x + 0.38, YB + 0.48, -3.19, 0.26, 0.02, { axis: "z" }); } b("oak", 2.0, YB, -3.88, 3.1, YB + 0.94, -3.25, 0.02);
  // attic: insulation between the ceiling joists
  b("insul", X0 + 0.1, Y3 + 0.02, Z0 + 0.1, X1 - 0.1, Y3 + 0.2, Z1 - 0.1, 0); for (let x = X0 + 0.6; x < X1; x += 0.61) b("oak", x - 0.02, Y3 + 0.02, Z0 + 0.1, x + 0.02, Y3 + 0.24, Z1 - 0.1, 0);

  // outside: the walk, the porch, the front door, trough and planting
  to = outside; b("path", 1.0, 0, Z1 + 0.2, 2.2, 0.03, 6.6, 0.01); for (let i = 0; i < 3; i++) b("path", 0.9, 0, Z1 + 0.1, 2.3, 0.2 * (3 - i) - 0.03, Z1 + 1.0 + i * 0.32, 0.02); to = yard; b("path", -11, 0, 6.6, 11, 0.03, 7.7, 0.01); to = outside;
  b("trim", 1.02, Y1, Z1 + 0.08, 1.15, Y1 + 2.22, Z1 + 0.16, 0.01); b("trim", 2.05, Y1, Z1 + 0.08, 2.18, Y1 + 2.22, Z1 + 0.16, 0.01); b("trim", 1.02, Y1 + 2.1, Z1 + 0.08, 2.18, Y1 + 2.24, Z1 + 0.17, 0.01); b("door", 1.15, Y1, Z1 + 0.08, 2.05, Y1 + 2.1, Z1 + 0.13, 0); for (const y of [0.25, 1.15]) for (const x of [1.27, 1.66]) b("sage", x, Y1 + y, Z1 + 0.13, x + 0.28, Y1 + y + 0.68, Z1 + 0.14, 0); c("brass", 1.95, Y1 + 1.0, Z1 + 0.17, 0.04, 0.05, { axis: "z" });
  b("trim", 0.7, Y1 + 2.45, Z1 + 0.08, 2.5, Y1 + 2.57, Z1 + 1.15, 0.02); b("black", 0.65, Y1 + 2.57, Z1 + 0.08, 2.55, Y1 + 2.62, Z1 + 1.2, 0.01); for (const x of [0.82, 2.38]) b("trim", x - 0.06, 0.55, Z1 + 0.92, x + 0.06, Y1 + 2.45, Z1 + 1.04, 0.01); b("glow", 0.72, Y1 + 1.7, Z1 + 0.09, 0.84, Y1 + 1.95, Z1 + 0.2, 0.02);
  for (const [x, z] of [[X0 - 0.1, Z1 + 0.09], [X1 + 0.1, Z1 + 0.09], [X0 - 0.1, Z0 - 0.09], [X1 + 0.1, Z0 - 0.09]]) b("trim", x - 0.07, Y1 - 0.3, z - 0.07, x + 0.07, Y3 - 0.05, z + 0.07, 0.01, Y1 + 1);
  { const ze = Z1 + 0.6, ye = roofY(ze); for (const s of [1, -1]) { b("trim", -5.6, ye - 0.16, s > 0 ? ze - 0.03 : -ze, 5.6, ye + 0.03, s > 0 ? ze : -ze + 0.03, 0, 7); b("trim", -5.6, ye - 0.12, s > 0 ? ze : -ze - 0.12, 5.6, ye - 0.01, s > 0 ? ze + 0.12 : -ze, 0.03, 7); } b("trim", 5.2, 0.15, Z1 + 0.1, 5.3, ye - 0.1, Z1 + 0.18, 0.02, 1); b("trim", 5.2, 0.06, Z1 + 0.1, 5.3, 0.16, Z1 + 1.1, 0.02, 0.1); b("trim", -5.3, 0.15, -Z1 - 0.18, -5.2, ye - 0.1, -Z1 - 0.1, 0.02, 1); }
  to = yard; const tree = (x, z, s) => { c("bark", x, 0, z, 0.13 * s, 1.7 * s, { top: 0.09 * s }); ball("leaf", x, 2.6 * s, z, 1.05 * s, 1.15); ball("leaf2", x + 0.55 * s, 2.2 * s, z + 0.3 * s, 0.7 * s); ball("leaf", x - 0.6 * s, 2.25 * s, z + 0.2 * s, 0.68 * s); }; tree(-7.6, 5.2, 1.15); tree(7.9, -5.6, 1.35); tree(-8.2, -6, 1.5);
  to = outside; for (const [x, r] of [[-4.4, 0.42], [-3.6, 0.34], [-2.9, 0.4], [-2.1, 0.33], [3.1, 0.36], [3.9, 0.42]]) ball(r > 0.37 ? "leaf2" : "leaf", x, r * 0.55, Z1 + 0.8, r, 0.85);

  // the car the charger is plugged into, on its drive
  to = yard; b("path", 5.7, 0, 2.4, 8.1, 0.025, 6.6, 0.01); b("sofa", 6.05, 0.27, 2.9, 7.75, 0.86, 6.9, 0.16); b("black", 6.17, 0.8, 3.7, 7.63, 1.38, 5.75, 0.2); b("sofa", 6.24, 1.33, 4.0, 7.56, 1.42, 5.45, 0.03); for (const x of [6.12, 7.68]) for (const z of [3.65, 6.1]) { c("black", x, 0.32, z, 0.32, 0.2, { axis: "x", lv: 0 }); c("steel", x + (x < 7 ? -0.1 : 0.1), 0.32, z, 0.18, 0.02, { axis: "x", lv: 0 }); } for (const x of [6.35, 7.45]) b("glow", x - 0.16, 0.6, 6.87, x + 0.16, 0.7, 6.92, 0.01);
  const make = (set, shade) => Object.entries(set).map(([k, l]) => { const [color, roughness, metalness = 0] = M[k]; const m = liftable(new THREE.MeshStandardMaterial({ color, roughness, metalness, transparent: true, ...(k === "glow" ? { emissive: 0xffc870, emissiveIntensity: 0.7 } : {}) })); const o = new THREE.Mesh(mergeGeometries(l), m); o.castShadow = shade; o.receiveShadow = true; group.add(o); return o; });
  const indoor = make(inside, true), outdoor = make(outside, true);
  return { indoor, outdoor, yard: make(yard, true) };
}
