// The outside of the solid house: the lot, the street, the neighbours, the trees, and every pipe, meter, vent and box
// that a real house carries on its walls and its roof, each in the place where the x-ray draws the line behind it.
import * as THREE from "three";
import { Y1, Y2, Y3, YR, roofY } from "./shell.js";
import { rnd } from "./house-tex.js";

const coarse = typeof matchMedia !== "undefined" && matchMedia("(pointer: coarse)").matches;
const GR = { L: [-11, -5.1, -9.5, 11.5], R: [5.1, 11, -9.5, 11.5], F: [-5.1, 5.1, 4.1, 11.5], B: [-5.1, 5.1, -9.5, -4.1] };

// a crown of leaves: cards scattered through an ellipsoid, darker toward the middle and the underside
export function crown(B, x, y, z, r, count, size, o = {}) {
  const P = [], N = [], U = [], C = [], [rx, ry, rz] = r, a = new THREE.Vector3(), b = new THREE.Vector3(), d = new THREE.Vector3(), up = new THREE.Vector3(0, 1, 0), tint = o.tint || [1, 1, 1];
  for (let i = 0; i < count; i++) {
    const t = rnd() * 6.283, v = rnd() * 2 - 1, q = Math.sqrt(1 - v * v), k = Math.pow(rnd(), 0.42); d.set(q * Math.cos(t), v, q * Math.sin(t)); let px = x + d.x * rx * k, py = y + d.y * ry * k, pz = z + d.z * rz * k;
    if (o.cone) { const h = Math.pow(rnd(), 0.75), w = (1 - h) * (0.72 + 0.28 * Math.cos(h * 46)); const kk = 0.55 + 0.45 * rnd(); d.set(Math.cos(t), 0.35, Math.sin(t)).normalize(); px = x + Math.cos(t) * rx * w * kk; pz = z + Math.sin(t) * rz * w * kk; py = y - ry + h * ry * 2; }
    const s = size * (0.7 + rnd() * 0.6) * (o.cone ? 0.7 + 0.5 * (1 - (py - y + ry) / (2 * ry)) : 1); a.set(rnd() - 0.5, rnd() - 0.5, rnd() - 0.5).addScaledVector(d, 0.5).normalize(); b.crossVectors(a, up).normalize(); const c2 = new THREE.Vector3().crossVectors(b, a).normalize();
    const shade = (0.42 + 0.58 * k) * (0.72 + 0.28 * Math.max(-1, Math.min(1, (py - y) / ry))) * (0.84 + rnd() * 0.32), hue = rnd() * 0.16;
    const co = [[-1, -1], [1, -1], [1, 1], [-1, -1], [1, 1], [-1, 1]]; for (const [m, n] of co) { P.push(px + (b.x * m + c2.x * n) * s, py + (b.y * m + c2.y * n) * s, pz + (b.z * m + c2.z * n) * s); N.push(d.x, d.y * 0.8 + 0.35, d.z); U.push((m + 1) / 2, (n + 1) / 2); C.push(shade * (tint[0] + hue), shade * tint[1], shade * tint[2]); }
  }
  const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(P, 3)); g.setAttribute("normal", new THREE.Float32BufferAttribute(N, 3)); g.setAttribute("uv", new THREE.Float32BufferAttribute(U, 2)); g.setAttribute("color", new THREE.Float32BufferAttribute(C, 3)); B.push("leaf", g, { keep: true });
}
const few = (n) => Math.round(n * (coarse ? 0.45 : 1));
function maple(B, x, z, s, n = 900) {
  B.c("bark", x, -0.1, z, 0.17 * s, 2.2 * s, { top: 0.11 * s, seg: 12 }); for (let i = 0; i < 6; i++) { const a = i * 1.05 + x, y = (1.5 + i * 0.16) * s; B.tube("bark", [[x, y, z], [x + Math.cos(a) * 0.5 * s, y + 0.7 * s, z + Math.sin(a) * 0.5 * s], [x + Math.cos(a) * 1.0 * s, y + 1.4 * s, z + Math.sin(a) * 1.0 * s]], 0.045 * s, { seg: 6, bend: 0.3 }); }
  const k = few(n); crown(B, x, 3.3 * s, z, [1.35 * s, 1.25 * s, 1.35 * s], k * 0.5, 0.27 * s); for (const [a, h, r] of [[0.4, 2.75, 0.85], [2.3, 2.9, 0.9], [4.2, 2.7, 0.85], [5.4, 3.7, 0.7]]) crown(B, x + Math.cos(a) * 0.95 * s, h * s, z + Math.sin(a) * 0.95 * s, [r * s, r * 0.85 * s, r * s], k * 0.13, 0.24 * s);
}
const spruce = (B, x, z, s, n = 700) => { B.c("bark", x, -0.1, z, 0.13 * s, 1.2 * s, { seg: 10 }); crown(B, x, 2.9 * s, z, [1.35 * s, 2.5 * s, 1.35 * s], few(n), 0.23 * s, { cone: true, tint: [0.5, 0.72, 0.72] }); };
const shrub = (B, x, z, r, tint) => crown(B, x, r * 0.62, z, [r, r * 0.72, r], few(150), 0.085 + r * 0.06, { tint });

const tilt = (B, k, w, t, l, rx, rz, x, y, z) => { const g = new THREE.BoxGeometry(w, t, l); const uv = g; uv.rotateX(rx); uv.rotateZ(rz); uv.translate(x, y, z); B.push(k, uv, { dims: [w, t, l] }); };

/* ------------------------------------------------------------------ the lot */
export function lot(B) {
  // a strip across the whole street, cut where the lot can be lifted away
  const strip = (k, z0, z1, y0, y1) => { if (z0 >= 11.5) { B.on("far", null, () => B.b(k, -95, y0, z0, 95, y1, z1)); return; } B.on("far", null, () => { B.b(k, -95, y0, z0, -11, y1, z1); B.b(k, 11, y0, z0, 95, y1, z1); }); for (const s of ["L", "F", "R"]) B.on("g" + s, null, () => B.b(k, GR[s][0], y0, z0, GR[s][1], y1, z1)); };
  for (const s of Object.keys(GR)) { const [x0, x1, z0, z1] = GR[s]; B.on("g" + s, null, () => { const zc = Math.min(z1, 9.64); B.b("soil", x0, -3.3, z0, x1, -0.035, zc); if (z1 > zc) B.b("soil", x0, -3.3, zc, x1, -0.2, z1); B.b("grass", x0, -0.035, z0, x1, 0, s === "B" ? z1 : 9.7); }); }
  B.on("base", null, () => { B.b("gravel", -5.1, -2.62, -4.1, 5.1, -2.42, 4.1); B.b("soil", -5.1, -3.3, -4.1, 5.1, -2.62, 4.1); });
  strip("conc", 8.2, 9.5, -0.03, 0.03); strip("conc", 9.62, 9.86, -0.2, 0.05); strip("grass", 9.5, 9.62, -0.05, 0.01); strip("road", 9.86, 11.5, -0.2, -0.07); strip("road", 11.5, 17.2, -0.2, -0.07); strip("conc", 17.2, 17.44, -0.2, 0.05); strip("conc", 18.0, 19.4, -0.03, 0.03);
  for (let x = -10.5; x < 11; x += 1.5) B.on(x < -5.1 ? "gL" : x > 5.1 ? "gR" : "gF", null, () => B.b("blackf", x, 0.028, 8.2, x + 0.014, 0.0315, 9.5));
  B.on("far", null, () => {
    B.b("grass", -95, -0.06, -95, 95, -0.02, -19.5); B.b("gravel", -95, -0.06, -19.5, 95, 0, -16.2); B.b("grass", -95, -0.06, -16.2, 95, -0.02, -9.5); B.b("grass", -95, -0.06, -9.5, -11, -0.001, 8.2); B.b("grass", 11, -0.06, -9.5, 95, -0.001, 8.2); B.b("grass", -95, -0.06, 17.4, 95, -0.01, 95);
    for (let x = -30; x < 32; x += 5) B.b("white", x, -0.069, 13.4, x + 2.4, -0.066, 13.5);
    // the neighbours, far enough away that the camera can walk all the way around this house
    const home = (x, z, turn, k, w = 10, d = 8, h = 5.6) => {
      const g = B, c = Math.cos(turn), s = Math.sin(turn), at = (px, pz) => [x + px * c + pz * s, z - px * s + pz * c], bx = (kk, x0, y0, z0, x1, y1, z1, rx = 0) => { const q = new THREE.BoxGeometry(x1 - x0, y1 - y0, z1 - z0); if (rx) q.rotateX(rx); q.translate((x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2); g.push(kk, (q.rotateY(turn), q.translate(x, 0, z), q)); };
      bx(k, -w / 2, 0, -d / 2, w / 2, h, d / 2); const l = d / 2 / Math.cos(0.5) + 0.5; for (const q of [1, -1]) bx("nroof", -w / 2 - 0.4, h + d / 8 * 1.1 - 0.06, q * d / 4 - l / 2 + q * 0.18, w / 2 + 0.4, h + d / 8 * 1.1 + 0.06, q * d / 4 + l / 2 + q * 0.18, q * 0.5);
      const tri = new THREE.Shape([[-d / 2, 0], [d / 2, 0], [0, d / 2 * 0.546]].map(([a, b]) => new THREE.Vector2(a, b))), e = new THREE.ExtrudeGeometry(tri, { depth: w - 0.1, bevelEnabled: false }); e.rotateY(Math.PI / 2); e.translate(-w / 2 + 0.05, h, 0); e.rotateY(turn); e.translate(x, 0, z); g.push(k, e);
      for (const q of [1, -1]) for (const [u, y, ww] of [[-w * 0.28, 1, 1.8], [w * 0.26, 1, 1.5], [-w * 0.28, h - 2, 1.5], [w * 0.26, h - 2, 1.5]]) { bx("trim", u - ww / 2 - 0.1, y - 0.1, q * d / 2 - 0.05, u + ww / 2 + 0.1, y + 1.4, q * d / 2 + 0.05); bx("carglass", u - ww / 2, y, q * d / 2 - 0.07, u + ww / 2, y + 1.3, q * d / 2 + 0.07); }
      bx("door", -0.5, 0.2, d / 2 - 0.06, 0.5, 2.3, d / 2 + 0.06); at(0, 0);
    };
    const ks = ["nA", "nB", "nC", "nB", "nA", "nC", "nB"]; [-58, -41, -24, -7, 10, 27, 44].forEach((x, i) => { home(x, -33 - (i % 3) * 1.4, i % 2 ? 0 : Math.PI, ks[i], 10 + (i % 3), 8, i % 3 === 1 ? 3 : 5.6); home(x + 5, 30 + (i % 2), Math.PI, ks[(i + 2) % 7], 11 - (i % 3), 8, i % 3 === 2 ? 3 : 5.6); });
    home(-41, -6, 0, "nC"); home(42, -6, 0, "nA"); home(-58, -4, 0, "nB", 10, 8, 3); home(59, -5, 0, "nB");
    const n = coarse ? 26 : 46; for (let i = 0; i < n; i++) { const a = i * 2.39996, r = 40 + ((i * 0.618) % 1) * 30, x = Math.cos(a) * r * 1.15, z = Math.sin(a) * r; if (Math.abs(z - 13) < 8 || Math.abs(z + 18) < 3) continue; const s = 1.5 + ((i * 0.7549) % 1) * 1.3; if (i % 3 === 0) spruce(B, x, z, s, 130); else maple(B, x, z, s, 150); }
    // a hedge and a few garden trees at the edge of the lots
    for (let i = 0; i < 9; i++) crown(B, -13.4, 0.55, -8 + i * 1.5, [0.8, 0.75, 0.95], few(90), 0.2, { tint: [0.8, 0.9, 0.8] });
    spruce(B, -17, -12, 1.7, 420); maple(B, 15.5, -8, 1.5, 420); maple(B, -14.5, 5.6, 1.15, 420); spruce(B, 16.5, 3.5, 1.05, 380);
  });
  B.on("gar", null, () => garage(B));
  // front garden
  B.on("gF", null, () => {
    B.b("mulch", -4.95, -0.02, 4.1, 0.15, 0.035, 5.45, 0.02); B.b("mulch", 3.05, -0.02, 4.1, 5.0, 0.035, 5.45, 0.02); B.b("conc", -4.95, -0.02, 5.45, 0.15, 0.07, 5.55, 0.01); B.b("conc", 3.05, -0.02, 5.45, 5.05, 0.07, 5.55, 0.01);
    for (const [x, r, t] of [[-4.45, 0.46, [0.75, 0.9, 0.85]], [-3.55, 0.38, [1.05, 1.02, 0.7]], [-2.7, 0.44, [0.8, 0.95, 0.85]], [-1.85, 0.36, [1.05, 1, 0.7]], [-1.0, 0.42, [0.78, 0.92, 0.85]], [-0.3, 0.3, [1.1, 1.05, 0.7]], [4.75, 0.34, [0.8, 0.95, 0.85]]]) shrub(B, x, 4.72, r, t);
    for (let i = 0; i < 26; i++) { const x = -4.8 + i * 0.19; B.ball(i % 3 ? "white" : "rust", x, 0.16 + 0.05 * ((i * 0.618) % 1), 5.22 + 0.16 * ((i * 0.7549) % 1), 0.035); } for (let i = 0; i < 9; i++) crown(B, -4.6 + i * 0.55, 0.1, 5.25, [0.2, 0.1, 0.13], few(16), 0.07, { tint: [1, 1.1, 0.8] });
    B.part("walk", () => { for (let i = 0; i < 2; i++) B.b("conc", 1.0, -0.05, 6.35 + i * 0.93, 2.2, 0.035, 7.27 + i * 0.93, 0.01); });
    B.part("curbstop", () => { B.c("iron", -0.8, 0, 7.6, 0.09, 0.02); B.c("blackf", -0.8, 0.018, 7.6, 0.035, 0.006); }, { pad: 0.16 });
    B.part("cleanout", () => { B.c("pvc", 2.75, 0, 6.7, 0.07, 0.09); B.c("pvc", 2.75, 0.09, 6.7, 0.085, 0.03); B.b("grey", 2.72, 0.12, 6.67, 2.78, 0.145, 6.73); }, { pad: 0.14 });
  });
  B.on("gR", null, () => {
    B.part("drive", () => { for (let i = 0; i < 7; i++) B.b("conc", 5.75, -0.05, -9.5 + i * 2.53, 8.05, 0.03, -9.5 + i * 2.53 + 2.515, 0.008); });
    B.part("transformer", () => { B.b("conc", 8.2, -0.05, 6.75, 9.3, 0.07, 7.75, 0.01); B.b("green", 8.28, 0.07, 6.85, 9.2, 0.74, 7.62, 0.03); B.b("green", 8.26, 0.72, 6.83, 9.22, 0.79, 7.64, 0.02); B.b("brass", 8.62, 0.32, 7.62, 8.86, 0.5, 7.626); B.b("grey", 8.74, 0.18, 7.62, 8.77, 0.62, 7.625); });
    car(B, 6.9, 4.7); B.part("tree", () => maple(B, 10, -3.2, 1.1, 800));
    B.b("gravel", 5.1, -0.02, -4.2, 5.75, 0.02, 4.4);
  });
  B.on("gL", null, () => {
    B.part("tree", () => maple(B, -8.6, 4.4, 1.3, 1300)); spruce(B, -9.4, -6.9, 1.15, 1000); B.b("mulch", -9.3, -0.02, 3.7, -7.9, 0.03, 5.1, 0.02);
    B.b("gravel", -5.75, -0.02, -4.2, -5.1, 0.02, 4.4);
    B.part("hydrant", () => { B.c("red", -9.7, 0, 7.75, 0.13, 0.06); B.c("red", -9.7, 0.06, 7.75, 0.09, 0.5); B.ball("red", -9.7, 0.56, 7.75, 0.11); B.c("red", -9.7, 0.38, 7.75, 0.055, 0.34, { axis: "x" }); B.c("red", -9.7, 0.36, 7.85, 0.07, 0.12, { axis: "z" }); B.c("iron", -9.7, 0.65, 7.75, 0.025, 0.05); });
    B.part("acunit", () => { B.b("conc", -6.5, -0.05, -3.1, -5.6, 0.07, -2.1, 0.01); const x = -6.03, z = -2.6; B.b("grey", x - 0.38, 0.09, z - 0.38, x + 0.38, 0.14, z + 0.38, 0.02); B.b("blackf", x - 0.34, 0.14, z - 0.34, x + 0.34, 0.86, z + 0.34, 0.03); for (let i = 0; i < 20; i++) { const t = -0.35 + i * 0.0368; for (const s of [-0.37, 0.37]) { B.b("grey", x + t - 0.006, 0.14, z + s - 0.01, x + t + 0.006, 0.86, z + s + 0.01); B.b("grey", x + s - 0.01, 0.14, z + t - 0.006, x + s + 0.01, 0.86, z + t + 0.006); } } B.b("grey", x - 0.39, 0.84, z - 0.39, x + 0.39, 0.9, z + 0.39, 0.03); B.c("blackf", x, 0.9, z, 0.31, 0.008); for (const r of [0.1, 0.17, 0.24, 0.31]) B.ring("grey", x, 0.915, z, r, 0.007, "y"); for (let i = 0; i < 4; i++) { const g = new THREE.BoxGeometry(0.62, 0.008, 0.01); g.rotateY(i * Math.PI / 4); g.translate(x, 0.915, z); B.push("grey", g); } B.tube("copper", [[x + 0.3, 0.3, z + 0.2], [-5.5, 0.3, z + 0.2], [-5.5, 0.44, z + 0.2], [-5.05, 0.44, z + 0.2]], 0.014); B.tube("blackf", [[x + 0.3, 0.24, z + 0.26], [-5.44, 0.24, z + 0.26], [-5.44, 0.42, z + 0.26], [-5.05, 0.42, z + 0.26]], 0.032); });
    fence(B, [[-11, -9.5], [-11, -2.9]]); fence(B, [[-11, -2.9], [-7.1, -2.9]]); fence(B, [[-11, -9.45], [-5.1, -9.45]]);
  });
  B.on("gB", null, () => { fence(B, [[-5.1, -9.45], [5.1, -9.45]]); deck(B); for (const [x, r] of [[1.9, 0.4], [2.8, 0.36], [3.7, 0.42]]) shrub(B, x, -4.9, r, [0.85, 0.95, 0.8]); });
}

function fence(B, [[x0, z0], [x1, z1]]) {
  B.part("fence", () => { const l = Math.hypot(x1 - x0, z1 - z0), n = Math.round(l / 0.15), ux = (x1 - x0) / l, uz = (z1 - z0) / l, along = Math.abs(ux) > 0.5; for (let i = 0; i < n; i++) { const t = (i + 0.5) * l / n, x = x0 + ux * t, z = z0 + uz * t, h = 1.72 + 0.012 * ((i * 0.618) % 1); if (along) B.b("cedar", x - 0.069, 0.04, z - 0.01, x + 0.069, h, z + 0.01); else B.b("cedar", x - 0.01, 0.04, z - 0.069, x + 0.01, h, z + 0.069); } for (let t = 0; t <= l + 0.1; t += l / Math.max(1, Math.round(l / 2.3))) { const x = x0 + ux * t, z = z0 + uz * t; B.b("cedar", x - 0.05, 0, z - 0.05, x + 0.05, 1.82, z + 0.05); } for (const y of [0.3, 1.5]) B.b("cedar", Math.min(x0, x1) - (along ? 0 : -0.01), y, Math.min(z0, z1) - (along ? -0.01 : 0), Math.max(x0, x1) + (along ? 0 : 0.05), y + 0.09, Math.max(z0, z1) + (along ? 0.05 : 0)); });
}
function deck(B) {
  const x0 = -4.7, x1 = -0.1, z0 = -7.6, z1 = -4.12, y = 0.52;
  B.part("deck", () => {
    for (let z = z1 - 0.07; z > z0; z -= 0.145) B.b("deck", x0, y - 0.03, z - 0.068, x1, y, z + 0.068, 0.006); for (const z of [z0, z1 - 0.05]) B.b("deck", x0, y - 0.22, z, x1, y - 0.03, z + 0.045); for (let x = x0; x < x1; x += 0.45) B.b("stud", x, y - 0.2, z0, x + 0.04, y - 0.03, z1); for (const x of [x0 + 0.1, -2.4, x1 - 0.2]) { B.b("deck", x, 0, z0 + 0.2, x + 0.1, y - 0.2, z0 + 0.3); }
    const rail = (ax, az, bx, bz) => { const l = Math.hypot(bx - ax, bz - az), n = Math.round(l / 0.12), ux = (bx - ax) / l, uz = (bz - az) / l; for (let i = 0; i <= n; i++) B.c("blackf", ax + ux * l * i / n, y + 0.08, az + uz * l * i / n, 0.009, 0.82, { seg: 6 }); for (const h of [0.08, 0.9]) B.b("blackf", Math.min(ax, bx) - 0.02, y + h, Math.min(az, bz) - 0.02, Math.max(ax, bx) + 0.02, y + h + 0.035, Math.max(az, bz) + 0.02, 0.008); for (const [px, pz] of [[ax, az], [bx, bz]]) B.b("blackf", px - 0.035, y, pz - 0.035, px + 0.035, y + 0.98, pz + 0.035, 0.006); };
    rail(x0 + 0.04, z0 + 0.04, x1 - 0.04, z0 + 0.04); rail(x0 + 0.04, z0 + 0.04, x0 + 0.04, z1 - 0.06); rail(x1 - 0.04, z0 + 0.04, x1 - 0.04, -6.2);
    for (let i = 0; i < 2; i++) B.b("deck", x1 + i * 0.28, y - 0.2 - i * 0.17, -6.1, x1 + 0.3 + i * 0.28, y - 0.16 - i * 0.17, -4.7, 0.006);
  });
  B.part("hottub", () => { B.b("walnut", -4.45, y, -7.4, -2.55, y + 0.82, -5.5, 0.1); B.b("white", -4.48, y + 0.8, -7.43, -2.52, y + 0.9, -5.47, 0.045); B.b("water", -4.25, y + 0.86, -7.2, -2.75, y + 0.905, -5.7, 0.02); B.b("blackf", -3.7, y + 0.9, -5.66, -3.3, y + 0.925, -5.54, 0.01); for (let i = 0; i < 9; i++) B.b("blackf", -4.46, y + 0.06, -7.3 + i * 0.2, -4.44, y + 0.76, -7.288 + i * 0.2); });
  B.part("barbecue", () => { const x = -0.75, z = -7.1; B.b("blackf", x - 0.36, y + 0.1, z - 0.24, x + 0.36, y + 0.72, z + 0.24, 0.03); B.b("steel", x - 0.4, y + 0.72, z - 0.28, x + 0.4, y + 0.84, z + 0.28, 0.02); B.b("iron", x - 0.38, y + 0.84, z - 0.26, x + 0.38, y + 1.1, z + 0.26, 0.11); B.c("steel", x, y + 0.98, z + 0.3, 0.014, 0.5, { axis: "x" }); for (const q of [-0.22, 0, 0.22]) B.c("steel", x + q, y + 0.78, z + 0.29, 0.024, 0.03, { axis: "z" }); });
}
function garage(B) {
  const x0 = 5.3, x1 = 9.4, z0 = -16, z1 = -10.1, h = 2.75, r = 4.1;
  B.b("siding", x0, 0.05, z0, x1, h, z1); B.b("parge", x0 - 0.02, -0.05, z0 - 0.02, x1 + 0.02, 0.12, z1 + 0.02); const m = (x0 + x1) / 2, a = Math.atan((r - h) / (m - x0)), l = (m - x0) / Math.cos(a) + 0.35;
  for (const s of [-1, 1]) tilt(B, "nroof", l, 0.07, z1 - z0 + 0.7, 0, -s * a, m + s * (m - x0 + 0.3) / 2, (h + r) / 2 - 0.02, (z0 + z1) / 2);
  const g = new THREE.ExtrudeGeometry(new THREE.Shape([new THREE.Vector2(x0, h), new THREE.Vector2(x1, h), new THREE.Vector2(m, r - 0.05)]), { depth: z1 - z0, bevelEnabled: false }); g.translate(0, 0, z0); B.push("siding", g);
  B.part("garage", () => { B.b("trim", 5.55, 0.02, z1, 8.15, 2.42, z1 + 0.05); for (let i = 0; i < 4; i++) { B.b("blackf", 5.68, 0.05 + i * 0.565, z1 + 0.03, 8.02, 0.605 + i * 0.565, z1 + 0.07, 0.01); if (i === 3) for (let k = 0; k < 4; k++) B.b("carglass", 5.78 + k * 0.57, 1.85, z1 + 0.06, 6.24 + k * 0.57, 2.16, z1 + 0.078); } });
  B.b("iron", 8.5, 1.7, z1, 8.62, 1.95, z1 + 0.1, 0.01); B.b("glow", 8.51, 1.66, z1 + 0.02, 8.61, 1.7, z1 + 0.09);
}

/* ------------------------------------------------------------------ the car on the charger */
// one skin, lofted from cross-sections along its length: [z, half width, sill, shoulder, height of the centre line]
function car(B, cx, cz) {
  B.part("car", () => {
    const wf = 1.36, wr = -1.34, R = 0.345, W = 0.92, arch = (z) => { for (const w of [wf, wr]) { const d = Math.abs(z - w); if (d < R + 0.05) return 0.33 + Math.sqrt((R + 0.05) ** 2 - d * d); } return 0.2; };
    const at = (t, l) => { for (let i = 1; i < l.length; i++) if (t <= l[i][0]) { const q = (t - l[i - 1][0]) / (l[i][0] - l[i - 1][0]), e = q * q * (3 - 2 * q); return l[i - 1][1] + (l[i][1] - l[i - 1][1]) * e; } return l[l.length - 1][1]; };
    const wide = (z) => at(z, [[-2.16, 0.62], [-2.05, 0.8], [-1.5, 0.91], [0, W], [1.5, 0.91], [2.0, 0.8], [2.18, 0.6]]), belt = (z) => at(z, [[-2.16, 0.82], [-1.9, 0.98], [-0.5, 0.95], [0.9, 0.9], [1.7, 0.78], [2.18, 0.56]]), deckY = (z) => at(z, [[-2.16, 0.86], [-1.95, 1.05], [-0.5, 1.02], [0.95, 1.0], [1.6, 0.89], [2.0, 0.74], [2.18, 0.58]]);
    const roofY2 = (z) => at(z, [[-1.95, 1.03], [-1.2, 1.38], [-0.35, 1.47], [0.2, 1.43], [1.12, 0.98]]), loft = (k, zs, ring, caps) => { const P = [], I = [], m = ring(zs[0]).length; zs.forEach((z) => ring(z).forEach(([x, y]) => P.push(cx + x, y, cz + z))); for (let i = 0; i < zs.length - 1; i++) for (let j = 0; j < m - 1; j++) { const a = i * m + j; I.push(a, a + m, a + 1, a + 1, a + m, a + m + 1); } if (caps) for (const [i, f] of [[0, 1], [zs.length - 1, 0]]) { const c = P.length / 3, r = ring(zs[i]), my = r[0][1]; P.push(cx, my, cz + zs[i]); for (let j = 0; j < m - 1; j++) I.push(c, i * m + (f ? j : j + 1), i * m + (f ? j + 1 : j)); } const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(P, 3)); g.setAttribute("uv", new THREE.Float32BufferAttribute(new Float32Array(P.length / 3 * 2), 2)); g.setIndex(I); g.computeVertexNormals(); B.push(k, g, { lv: 0 }); };
    const steps = (a, b, n) => Array.from({ length: n + 1 }, (_, i) => a + (b - a) * i / n), N = coarse ? 60 : 110;
    loft("paint", steps(-2.16, 2.18, N), (z) => { const w = wide(z), s = Math.min(arch(z), belt(z) - 0.06), b = belt(z), d = deckY(z), l = []; l.push([-w * 0.97, s], [-w * 1.005, s + (b - s) * 0.4], [-w * 1.01, s + (b - s) * 0.72], [-w * 0.985, b - 0.012], [-w * 0.95, b + 0.012], [-w * 0.8, b + (d - b) * 0.7], [-w * 0.4, d], [0, d + 0.012]); return l.concat(l.slice(0, -1).reverse().map(([x, y]) => [-x, y])); }, true);
    const cab = (z, o) => { const h = roofY2(z), b = Math.min(h, belt(z) + 0.01), w = wide(z) - 0.1, tw = w - 0.2 * Math.min(1, (h - b) / 0.45), l = [[-w - o, b], [-(w + tw) / 2 - 0.02 - o, b + (h - b) * 0.55], [-tw - o, b + (h - b) * 0.88], [-tw + 0.12, h - 0.01 + o], [-tw * 0.45, h + 0.022 + o], [0, h + 0.03 + o]]; return l.concat(l.slice(0, -1).reverse().map(([x, y]) => [-x, y])); };
    loft("carglass", steps(-1.95, 1.12, 40), (z) => cab(z, 0), false); loft("paint", steps(-1.24, 0.24, 16), (z) => cab(z, 0.012).slice(2, 9), false); // the roof skin
    for (const z of [-0.5, 0.28, -1.28]) loft("paint", [z, z + 0.07], (q) => cab(q + (q > z ? 0 : 0), 0.011), false); // pillars
    B.b("blackf", cx - 0.64, 0.2, cz - 2.02, cx + 0.64, 0.72, cz + 1.98);
    for (const s of [-1, 1]) {
      for (const z of [wf, wr]) { const x = cx + s * 0.8; B.c("tire", x, 0.33, cz + z, 0.33, 0.22, { axis: "x", lv: 0, seg: 36 }); B.c("blackf", x + s * 0.02, 0.33, cz + z, 0.235, 0.2, { axis: "x", lv: 0, seg: 30 }); for (let i = 0; i < 5; i++) { const g = new THREE.BoxGeometry(0.02, 0.05, 0.215); g.translate(0, 0, 0.11); g.rotateX(i * Math.PI * 0.4); g.translate(x + s * 0.121, 0.33, cz + z); B.push("steel", g, { lv: 0 }); } B.ring("steel", x + s * 0.112, 0.33, cz + z, 0.222, 0.014, "x"); B.c("steel", x + s * 0.03, 0.33, cz + z, 0.045, 0.2, { axis: "x", lv: 0 }); }
      B.b("blackf", cx + s * 0.88 - 0.03, 0.18, cz - 0.95, cx + s * 0.88 + 0.03, 0.235, cz + 0.97, 0.01); B.b("paint", cx + s * 1.0 - 0.08, 0.98, cz + 0.6, cx + s * 1.0 + 0.08, 1.1, cz + 0.72, 0.04);
      for (const z of [-0.45, 0.33]) B.b("blackf", cx + s * (wide(z) * 1.006) - 0.003, 0.32, cz + z, cx + s * (wide(z) * 1.006) + 0.003, 0.93, cz + z + 0.008); for (const z of [-0.95, -0.15]) B.b("steel", cx + s * 0.925 - 0.006, 0.8, cz + z, cx + s * 0.925 + 0.006, 0.822, cz + z + 0.17, 0.004);
      B.b("white", cx + s * 0.52 - 0.17, 0.585, cz + 2.06, cx + s * 0.52 + 0.17, 0.635, cz + 2.155, 0.02); B.b("led", cx + s * 0.52 - 0.15, 0.6, cz + 2.15, cx + s * 0.52 + 0.15, 0.612, cz + 2.16, 0.002); B.b("red", cx + s * 0.5 - 0.2, 0.84, cz - 2.14, cx + s * 0.5 + 0.2, 0.885, cz - 2.0, 0.015);
    }
    B.b("blackf", cx - 0.5, 0.26, cz + 2.08, cx + 0.5, 0.38, cz + 2.175, 0.03); B.b("blackf", cx - 0.7, 0.24, cz - 2.13, cx + 0.7, 0.38, cz - 2.0, 0.03); B.b("white", cx - 0.25, 0.58, cz - 2.18, cx + 0.25, 0.7, cz - 2.15, 0.004);
  });
}

/* ------------------------------------------------------------------ what hangs on the walls. u, v and d are on the face */
export const DOORS = { F: [1.15, 2.05, Y1, Y1 + 2.1], B: [0.55, 1.45, Y1, Y1 + 2.05] };
export function windowUnit(B, u, y, hw, hh, low) {
  B.part("window", () => {
    const t = 0.075, c = low ? 0.04 : 0.1; // casing, frame, sash, glass, sill
    if (!low) { B.b("trim", u - hw - c, y - hh - 0.02, 0.07, u - hw, y + hh + c, 0.112, 0.006); B.b("trim", u + hw, y - hh - 0.02, 0.07, u + hw + c, y + hh + c, 0.112, 0.006); B.b("trim", u - hw - c - 0.03, y + hh, 0.07, u + hw + c + 0.03, y + hh + c + 0.03, 0.122, 0.006); B.b("trim", u - hw - c - 0.03, y - hh - 0.07, 0.07, u + hw + c + 0.03, y - hh, 0.15, 0.008); }
    const fr = (x0, y0, x1, y1, w, d0, d1, k) => { B.b(k, x0, y0, d0, x0 + w, y1, d1); B.b(k, x1 - w, y0, d0, x1, y1, d1); B.b(k, x0 + w, y0, d0, x1 - w, y0 + w, d1); B.b(k, x0 + w, y1 - w, d0, x1 - w, y1, d1); };
    fr(u - hw, y - hh, u + hw, y + hh, 0.05, -0.03, 0.075, "blackf"); if (hw > 0.45) B.b("blackf", u - 0.026, y - hh, -0.02, u + 0.026, y + hh, 0.062); if (!low && hh > 0.5) for (const s of [-1, 1]) B.b("blackf", u + s * hw / 2 - hw / 2 + 0.03, y + hh * 0.42, 0.012, u + s * hw / 2 + hw / 2 - 0.03, y + hh * 0.42 + 0.022, 0.04);
    B.sheet("glass", [[u - hw + 0.04, y - hh + 0.04], [u + hw - 0.04, y - hh + 0.04], [u + hw - 0.04, y + hh - 0.04], [u - hw + 0.04, y + hh - 0.04]], 0.022);
    fr(u - hw - 0.01, y - hh - 0.01, u + hw + 0.01, y + hh + 0.01, 0.02, -0.1, -0.03, "trim"); if (!low) { fr(u - hw - t, y - hh - t, u + hw + t, y + hh + t, t, -0.105, -0.08, "trim"); }
    // curtains that hang in folds
    if (!low && hw > 0.5) for (const s of [-1, 1]) { const w = hw * 0.42, g = new THREE.PlaneGeometry(w, hh * 2 + 0.34, 22, 1), p = g.attributes.position; for (let i = 0; i < p.count; i++) p.setZ(i, Math.sin(p.getX(i) / w * 31) * 0.022); g.computeVertexNormals(); g.translate(u + s * (hw - w / 2 + 0.1), y - 0.04, -0.17); B.push("curtain", g); } if (!low && hw > 0.5) B.c("iron", u, y + hh + 0.15, -0.17, 0.012, hw * 2 + 0.5, { axis: "x" });
  });
}
const hood = (B, k, u, y, s = 0.11) => { B.b(k, u - s, y - s, 0.08, u + s, y + s, 0.1, 0.006); for (let i = 0; i < 3; i++) { const g = new THREE.BoxGeometry(s * 1.7, 0.008, 0.06); g.rotateX(0.7); g.translate(u, y + s * 0.55 - i * s * 0.55, 0.12); B.push(k, g); } B.b("blackf", u - s * 0.8, y - s * 0.8, 0.095, u + s * 0.8, y + s * 0.8, 0.102); };
export function wallThings(B) {
  B.on("wF", "F", () => {
    const [a, b, y0, y1] = DOORS.F;
    B.part("frontdoor", () => { B.b("trim", a - 0.13, y0, 0.07, a, y1 + 0.13, 0.13, 0.008); B.b("trim", b, y0, 0.07, b + 0.13, y1 + 0.13, 0.13, 0.008); B.b("trim", a - 0.17, y1, 0.07, b + 0.17, y1 + 0.17, 0.145, 0.008); B.b("door", a, y0, 0, b, y1, 0.05); for (const [v, h] of [[0.18, 0.66], [1.0, 0.5]]) for (const x of [0.11, 0.49]) { B.b("door", a + x, y0 + v, 0.045, a + x + 0.3, y0 + v + h, 0.066, 0.012); } for (let i = 0; i < 3; i++) B.b("carglass", a + 0.11 + i * 0.235, y0 + 1.62, 0.045, a + 0.32 + i * 0.235, y0 + 1.96, 0.058, 0.004); B.c("brass", b - 0.09, y0 + 0.98, 0.07, 0.03, 0.04, { axis: "z" }); B.b("brass", b - 0.2, y0 + 0.97, 0.085, b - 0.08, y0 + 0.99, 0.1, 0.006); B.c("brass", b - 0.09, y0 + 1.12, 0.06, 0.03, 0.03, { axis: "z" }); B.b("steel", a, y0 - 0.03, 0, b, y0, 0.16, 0.004); });
    B.part("doorbell", () => { B.b("blackf", b + 0.2, y0 + 1.05, 0.08, b + 0.25, y0 + 1.2, 0.105, 0.01); B.c("led", b + 0.225, y0 + 1.085, 0.106, 0.009, 0.004, { axis: "z" }); }, { pad: 0.09 });
    B.part("porchlight", () => { for (const u of [a - 0.32, b + 0.42]) { B.b("iron", u - 0.05, y0 + 1.62, 0.08, u + 0.05, y0 + 1.95, 0.1, 0.005); B.b("glow", u - 0.045, y0 + 1.66, 0.11, u + 0.045, y0 + 1.86, 0.19, 0.008); B.b("iron", u - 0.06, y0 + 1.86, 0.1, u + 0.06, y0 + 1.9, 0.2, 0.004); B.b("iron", u - 0.055, y0 + 1.64, 0.1, u + 0.055, y0 + 1.66, 0.2, 0.004); } });
    // the porch: a slab on a footing, two posts on stone piers and its own small roof
    B.b("conc", 0.3, -0.1, 0.1, 2.9, 0.5, 1.75, 0.02); B.b("facing", 0.33, 0, 1.72, 2.87, 0.44, 1.77); B.b("conc", 0.85, -0.05, 1.72, 2.35, 0.34, 2.06, 0.015); B.b("conc", 0.85, -0.05, 2.04, 2.35, 0.18, 2.38, 0.015); B.b("rug", 1.2, 0.5, 0.25, 2.0, 0.515, 0.75, 0.005);
    B.lift(1, () => {
    for (const u of [0.48, 2.72]) { B.b("facing", u - 0.17, 0.5, 1.38, u + 0.17, 1.3, 1.72, 0.01); B.b("conc", u - 0.2, 1.3, 1.35, u + 0.2, 1.36, 1.75, 0.01); B.b("trim", u - 0.1, 1.36, 1.45, u + 0.1, 3.0, 1.65, 0.008); B.b("trim", u - 0.13, 2.9, 1.42, u + 0.13, 3.0, 1.68, 0.008); }
    for (const s of [-1, 1]) for (let i = 0; i < 7; i++) if (s < 0 || i < 7) B.c("blackf", 1.6 + s * 1.12, 0.5, 0.2 + i * 0.17, 0.009, 0.86, { seg: 6 }); for (const s of [-1, 1]) B.b("blackf", 1.6 + s * 1.12 - 0.02, 1.36, 0.1, 1.6 + s * 1.12 + 0.02, 1.4, 1.4, 0.006);
    B.b("trim", 0.25, 3.0, 0.08, 2.95, 3.2, 1.74, 0.01); const sl = Math.atan(0.62), l = 1.62 / Math.cos(sl); for (const s of [-1, 1]) { tilt(B, "ply", l, 0.03, 1.8, 0, -s * sl, 1.6 + s * 0.79, 3.67, 0.94); tilt(B, "roof", l + 0.04, 0.03, 1.86, 0, -s * sl, 1.6 + s * 0.8, 3.7, 0.95); tilt(B, "trim", l, 0.14, 0.03, 0, -s * sl, 1.6 + s * 0.79, 3.62, 1.84); }
    B.slab("siding", [[0.3, 3.2], [2.9, 3.2], [1.6, 4.0]], 1.66, 1.72); B.b("iron", 1.28, 3.3, 1.72, 1.92, 3.46, 1.735, 0.004); for (const [i, n] of ["2", "4", "7"].entries()) digit(B, n, 1.42 + i * 0.14, 3.33, 1.737); });
    B.part("outlet", () => { B.b("grey", 2.32, 0.78, 0.08, 2.42, 0.94, 0.13, 0.012); }, { pad: 0.07 });
    B.part("well", () => { well(B, 3.4, 0.62); });
  });
  B.on("wR", "R", () => {
    // on this wall u is minus z
    B.part("meter", () => { const u = -2.5; B.b("grey", u - 0.15, 1.18, 0.08, u + 0.15, 1.72, 0.2, 0.015); B.c("steel", u, 1.5, 0.21, 0.115, 0.04, { axis: "z" }); B.c("glass", u, 1.5, 0.26, 0.1, 0.1, { axis: "z" }); B.b("white", u - 0.06, 1.46, 0.23, u + 0.06, 1.54, 0.25); B.b("blackf", u - 0.05, 1.49, 0.25, u + 0.05, 1.525, 0.253); B.c("grey", u, 0, 0.14, 0.035, 1.2); B.b("grey", u - 0.1, 0.34, 0.08, u + 0.1, 0.5, 0.18, 0.01); });
    B.part("evcharger", () => { const u = -3.5; B.b("white", u - 0.1, 1.2, 0.08, u + 0.1, 1.56, 0.18, 0.035); B.b("blackf", u - 0.065, 1.3, 0.178, u + 0.065, 1.5, 0.186, 0.01); B.c("led", u, 1.42, 0.188, 0.028, 0.004, { axis: "z" }); B.ring("tire", u, 1.06, 0.2, 0.19, 0.016); B.ring("tire", u, 1.04, 0.225, 0.17, 0.016); B.tube("tire", [[u + 0.05, 1.22, 0.16], [u - 0.02, 0.7, 0.35], [u - 0.02, 0.18, 0.62], [u + 0.1, 0.12, 0.85], [u + 0.28, 0.74, 1.02]], 0.014, { bend: 0.25 }); B.b("blackf", u + 0.22, 0.69, 0.94, u + 0.34, 0.8, 1.08, 0.02); });
    B.part("dryervent", () => hood(B, "white", 2.6, 0.42), { pad: 0.05 });
    B.part("hosebib", () => { const u = 0.7, y = 0.5; B.c("brass", u, y, 0.13, 0.018, 0.12, { axis: "z" }); B.c("brass", u, y - 0.07, 0.19, 0.016, 0.07); B.ring("red", u, y + 0.03, 0.21, 0.035, 0.008); B.c("steel", u + 0.45, 0.62, 0.12, 0.13, 0.1, { axis: "z" }); for (let i = 0; i < 4; i++) B.ring("gdn", u + 0.45, 0.62, 0.1 + i * 0.026, 0.17 + (i % 2) * 0.02, 0.014); }, { pad: 0.04 });
    B.part("sumpout", () => { const u = -0.6; B.tube("pvc", [[u, 0.36, 0], [u, 0.36, 0.18], [u, 0.06, 0.22], [u, 0.05, 0.66]], 0.028); B.c("conc", u, 0.02, 0.6, 0.12, 0.02); }, { pad: 0.05 });
    B.part("outlet", () => B.b("grey", 1.35, 0.84, 0.08, 1.45, 1.0, 0.13, 0.012), { pad: 0.07 });
    B.part("well", () => well(B, 2.2, 0.62));
  });
  B.on("wL", "L", () => {
    B.part("gasmeter", () => { const u = -3.7; B.b("gmet", u - 0.15, 0.42, 0.2, u + 0.15, 0.8, 0.42, 0.05); B.b("white", u - 0.08, 0.62, 0.42, u + 0.08, 0.72, 0.43); for (const s of [-0.1, 0.1]) { B.c("gas", u + s, 0.78, 0.31, 0.02, 0.16); B.c("iron", u + s, 0.8, 0.31, 0.032, 0.03); } B.tube("gas", [[u - 0.1, 0.94, 0.31], [u - 0.34, 0.94, 0.31], [u - 0.34, -0.1, 0.31]], 0.02); B.c("gmet", u - 0.34, 0.66, 0.31, 0.09, 0.05); B.c("gmet", u - 0.34, 0.7, 0.31, 0.03, 0.08); B.b("red", u - 0.37, 0.3, 0.33, u - 0.31, 0.33, 0.37); B.tube("gas", [[u + 0.1, 0.94, 0.31], [u + 0.3, 0.94, 0.31], [u + 0.3, 0.45, 0.31], [u + 0.3, 0.45, 0]], 0.02); });
    B.part("disconnect", () => { const u = -2.05; B.b("grey", u - 0.08, 1.0, 0.08, u + 0.08, 1.24, 0.16, 0.01); B.b("red", u + 0.03, 1.1, 0.16, u + 0.06, 1.18, 0.18); B.tube("grey", [[u, 1.0, 0.12], [u, 0.5, 0.14], [u - 0.3, 0.34, 0.6], [u - 0.3, 0.3, 0.8]], 0.016, { bend: 0.15 }); }, { pad: 0.05 });
    B.part("furnacevent", () => { const u = -1.5; B.tube("pvc", [[u - 0.1, 0.42, 0], [u - 0.1, 0.42, 0.34]], 0.032); B.tube("pvc", [[u + 0.12, 0.42, 0], [u + 0.12, 0.42, 0.2], [u + 0.12, 0.3, 0.2]], 0.032); for (const s of [-0.1, 0.12]) B.c("pvc", u + s, 0.42, 0.09, 0.055, 0.02, { axis: "z" }); }, { pad: 0.05 });
    B.part("firevent", () => { const u = 2.1, y = 1.35; B.b("iron", u - 0.17, y - 0.17, 0.08, u + 0.17, y + 0.17, 0.1, 0.008); B.b("iron", u - 0.13, y - 0.13, 0.1, u + 0.13, y + 0.13, 0.26, 0.03); for (let i = 0; i < 4; i++) B.b("blackf", u - 0.135, y - 0.09 + i * 0.05, 0.13, u + 0.135, y - 0.075 + i * 0.05, 0.264); });
  });
  B.on("wB", "B", () => {
    const [a, b, y0, y1] = DOORS.B; // u is minus x
    B.part("backdoor", () => { B.b("trim", a - 0.1, y0, 0.07, a, y1 + 0.1, 0.12, 0.006); B.b("trim", b, y0, 0.07, b + 0.1, y1 + 0.1, 0.12, 0.006); B.b("trim", a - 0.1, y1, 0.07, b + 0.1, y1 + 0.1, 0.12, 0.006); B.b("trim", a, y0, 0, b, y1, 0.05); B.b("carglass", a + 0.14, y0 + 0.28, 0.045, b - 0.14, y1 - 0.16, 0.056, 0.006); B.b("steel", a + 0.05, y0 + 0.97, 0.09, a + 0.16, y0 + 0.99, 0.11, 0.006); });
    B.part("freshhood", () => { hood(B, "white", -0.05, 0.42); hood(B, "white", -2.9, 0.42); }, { pad: 0.03 });
    B.part("radonpipe", () => { B.tube("pvc", [[-1.85, 0.42, 0], [-1.85, 0.42, 0.3]], 0.055); B.c("pvc", -1.85, 0.42, 0.09, 0.08, 0.02, { axis: "z" }); }, { pad: 0.05 });
    B.part("outlet", () => B.b("grey", 0.2, 1.0, 0.08, 0.3, 1.16, 0.13, 0.012), { pad: 0.07 });
    B.part("porchlight", () => { B.b("iron", 1.72, 2.1, 0.08, 1.84, 2.4, 0.2, 0.01); B.b("glow", 1.74, 2.06, 0.1, 1.82, 2.12, 0.19); });
  });
}
const well = (B, u, r) => { const g = new THREE.CylinderGeometry(r, r, 0.5, 26, 1, true, -Math.PI / 2, Math.PI); g.translate(u, -0.16, 0.11); B.push("galv", g); const i = new THREE.CylinderGeometry(r - 0.012, r - 0.012, 0.5, 26, 1, true, -Math.PI / 2, Math.PI); i.scale(-1, 1, 1); i.translate(u, -0.16, 0.11); B.push("galv", i); const e = new THREE.TorusGeometry(r, 0.014, 6, 26, Math.PI); e.rotateX(Math.PI / 2); e.translate(u, 0.09, 0.11); B.push("galv", e); const f = new THREE.CircleGeometry(r - 0.02, 26, 0, Math.PI); f.rotateX(-Math.PI / 2); f.scale(1, 1, -1); const q = f.index ? f.toNonIndexed() : f; for (let n = 0; n < q.attributes.normal.count; n++) q.attributes.normal.setXYZ(n, 0, 1, 0); const a = q.attributes.position.array; for (let n = 0; n < a.length; n += 9) for (let j = 0; j < 3; j++) { const t = a[n + 3 + j]; a[n + 3 + j] = a[n + 6 + j]; a[n + 6 + j] = t; } q.translate(u, 0.042, 0.11); B.push("gravel", q); };
const SEG = { 2: "abged", 4: "fgbc", 7: "abc" }, AT7 = { a: [0, 0.1, 1], b: [0.05, 0.075, 0], c: [0.05, 0.025, 0], d: [0, 0, 1], e: [-0.05, 0.025, 0], f: [-0.05, 0.075, 0], g: [0, 0.05, 1] };
const digit = (B, n, u, y, d) => { for (const s of SEG[n]) { const [x, v, flat] = AT7[s]; B.b("brass", u + x * 0.7 - (flat ? 0.04 : 0.008), y + v - (flat ? 0.008 : 0.028), d, u + x * 0.7 + (flat ? 0.04 : 0.008), y + v + (flat ? 0.008 : 0.028), d + 0.006); } };

/* ------------------------------------------------------------------ the roof and what comes through it */
export const SLOPE = 4.62 / Math.cos(Math.atan(0.6));
export function roofThings(B) {
  B.lift(3, () => {
    for (const [f, set] of [["RF", "rF"], ["RB", "rB"]]) B.on(set, f, () => {
      B.b("ply", -5.55, -SLOPE + 0.02, 0, 5.55, 0, 0.022); B.b("roof", -5.6, -SLOPE, 0.022, 5.6, 0, 0.05); B.b("blackf", -5.61, -SLOPE - 0.012, 0.0, 5.61, -SLOPE + 0.02, 0.045);
      for (const s of [-1, 1]) { B.b("trim", s * 5.57 - 0.02, -SLOPE, -0.19, s * 5.57 + 0.02, 0.02, 0.018); B.b("blackf", s * 5.6 - 0.02, -SLOPE, 0.01, s * 5.6 + 0.012, 0.02, 0.055); }
    });
    for (const s of [1, -1]) B.on(s > 0 ? "rF" : "rB", null, () => { for (let x = -5.6; x < 5.55; x += 0.155) tilt(B, "ridge", 0.17, 0.012, 0.17, s * Math.atan(0.6), 0, x + 0.085, YR - 0.002 + 0.001 * ((x * 6) % 1), s * 0.082); });
    B.on("rF", null, () => B.mark("ridgevent", -5.5, YR - 0.03, -0.2, 5.5, YR + 0.14, 0.2));
    // eaves: soffit with vent strips, fascia, trough
    for (const s of [1, -1]) B.on(s > 0 ? "rF" : "rB", null, () => {
      const y = roofY(4.6) - 0.1, z = (a) => s * a, bx = (k, x0, y0, a, x1, y1, b, r) => B.b(k, x0, y0, Math.min(z(a), z(b)), x1, y1, Math.max(z(a), z(b)), r);
      B.part("soffit", () => { bx("trim", -5.55, y - 0.02, 4.06, 5.55, y, 4.6); for (let x = -5.3; x < 5.3; x += 0.9) for (let i = 0; i < 4; i++) bx("blackf", x, y - 0.024, 4.2 + i * 0.07, x + 0.6, y - 0.018, 4.225 + i * 0.07); }); bx("trim", -5.58, y - 0.04, 4.585, 5.58, y + 0.13, 4.61);
      B.part("gutter", () => { bx("trim", -5.6, y - 0.01, 4.61, 5.6, y + 0.005, 4.72); bx("trim", -5.6, y - 0.01, 4.715, 5.6, y + 0.115, 4.735, 0.008); bx("blackf", -5.58, y + 0.006, 4.612, 5.58, y + 0.012, 4.714); for (const x of [-5.6, 5.585]) bx("trim", x, y - 0.01, 4.61, x + 0.015, y + 0.11, 4.73); });
    });
    const boot = (x, z, r, set) => B.on(set, null, () => B.part("flashing", () => { const y = roofY(z); tilt(B, "galv", r * 5, 0.008, r * 6, Math.sign(z) * Math.atan(0.6), 0, x, y + 0.06, z); B.c("tire", x, y - 0.02, z, r * 1.9, 0.14, { top: r * 1.15 }); }));
    const sz = -3.8; boot(2.3, sz, 0.06, "rB"); B.on("rB", null, () => B.part("stack", () => { B.c("abs", 2.3, roofY(sz) - 0.1, sz, 0.055, 0.6); B.c("blackf", 2.3, roofY(sz) + 0.5, sz, 0.045, 0.003); }, { pad: 0.07 }));
    const cap = (id, x, z, w) => B.on(z > 0 ? "rF" : "rB", null, () => B.part(id, () => { const y = roofY(z); tilt(B, "blackf", w * 1.5, 0.01, w * 1.7, Math.sign(z) * Math.atan(0.6), 0, x, y + 0.062, z); tilt(B, "blackf", w, 0.13, w * 1.05, Math.sign(z) * Math.atan(0.6) * 0.5, 0, x, y + 0.13, z); tilt(B, "grey", w * 0.8, 0.07, 0.01, 0, 0, x, y + 0.1, z + Math.sign(z) * w * 0.5); }, { pad: 0.04 }));
    cap("fancap", 3.0, -2.4, 0.26); cap("hoodcap", 3.4, -3.2, 0.32);
    // the chimney, beside the ridge on the back slope, with its metal apron
    B.on("chim", null, () => { B.part("chimney", () => { const x = -2.4, z = -0.35, w = 0.34; B.b("brickw", x - w, 8.2, z - w, x + w, 9.75, z + w); B.b("conc", x - w - 0.06, 9.75, z - w - 0.06, x + w + 0.06, 9.85, z + w + 0.06, 0.015); B.c("pot", x, 9.85, z, 0.13, 0.16); B.c("galv", x, 10.0, z, 0.1, 0.14); B.c("galv", x, 10.16, z, 0.19, 0.07, { top: 0.03 }); }); B.part("flashing", () => { B.b("galv", -2.4 - 0.37, 8.55, -0.35 - 0.37, -2.4 + 0.37, 8.72, -0.35 + 0.37); }); });
    // solar panels on the sunny slope
    B.on("rF", "RF", () => B.part("solar", () => { for (let r = 0; r < 2; r++) for (let c = 0; c < 4; c++) { const u = 0.55 + c * 1.06, v = -1.9 - r * 1.52; B.b("solar", u, v, 0.13, u + 1.04, v + 1.48, 0.16, 0.006); B.b("blackf", u - 0.006, v - 0.006, 0.11, u + 1.046, v + 1.486, 0.155, 0.006); for (let i = 1; i < 6; i++) B.b("grey", u + i * 1.04 / 6 - 0.0025, v + 0.02, 0.1595, u + i * 1.04 / 6 + 0.0025, v + 1.46, 0.1612); for (let i = 1; i < 10; i++) B.b("grey", u + 0.02, v + i * 0.148 - 0.0015, 0.1595, u + 1.02, v + i * 0.148 + 0.0015, 0.1612); } for (const v of [-1.1, -2.8]) B.b("steel", 0.5, v, 0.06, 4.85, v + 0.04, 0.11); }));
  });
  for (const [x, s, set] of [[4.86, 1, "wF"], [-4.86, 1, "wF"], [4.86, -1, "wB"], [-4.86, -1, "wB"]]) B.on(set, null, () => B.part("downspout", () => { const y = roofY(4.6) - 0.1, z = (a) => s * a; B.tube("trim", [[x, y, z(4.66)], [x, y - 0.14, z(4.64)], [x, y - 0.5, z(4.14)], [x, 0.16, z(4.14)], [x, 0.07, z(4.4)], [x, 0.05, z(5.9)]], 0.042, { seg: 10, bend: 0.1, lv: 1 }); for (const q of [1.2, 3.2, 5.0]) B.b("trim", x - 0.06, q, Math.min(z(4.07), z(4.19)), x + 0.06, q + 0.03, Math.max(z(4.07), z(4.19)), 0, 1); }));
}
