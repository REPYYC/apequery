// The finished room: real-looking surfaces drawn over the x-ray of a view, in three layers that come off one at a time
// (doors and fronts, then cabinets and counters, then walls and floor). A view asks for it with
// `finish: { stops, cam, unit, build(f) }`. Textures are drawn in code, so nothing is downloaded.
import * as THREE from "three";
import { Emit, KIND } from "./kit.js";

let seed = 11; const rnd = () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; };
function tex(draw, w = 512, h = 512) {
  const c = document.createElement("canvas"); c.width = w; c.height = h; draw(c.getContext("2d"), w, h);
  const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t;
}
const speck = (g, w, h, n, cols, s = 2) => { for (let i = 0; i < n; i++) { g.fillStyle = cols[Math.floor(rnd() * cols.length)]; g.fillRect(rnd() * w, rnd() * h, s * rnd() + 0.6, s * rnd() + 0.6); } };
const grain = (g, x, y, w, h, base, n) => { g.fillStyle = base; g.fillRect(x, y, w, h); for (let i = 0; i < n; i++) { g.strokeStyle = `rgba(60,34,14,${0.05 + rnd() * 0.13})`; g.lineWidth = 0.6 + rnd() * 1.6; const yy = y + rnd() * h; g.beginPath(); g.moveTo(x, yy); g.bezierCurveTo(x + w * 0.3, yy + rnd() * 6 - 3, x + w * 0.6, yy + rnd() * 6 - 3, x + w, yy); g.stroke(); } };
const DRAW = {
  floor: (g, w, h) => { const n = 6, bh = h / n; for (let r = 0; r < n; r++) { const cut = ((r * 0.37) % 1) * w; for (const [x, bw] of [[cut - w, w], [cut, w]]) { g.save(); g.beginPath(); g.rect(x, r * bh, bw, bh); g.clip(); grain(g, x, r * bh, bw, bh, `hsl(${29 + rnd() * 5},${34 + rnd() * 8}%,${43 + rnd() * 9}%)`, 26); g.restore(); g.fillStyle = "rgba(40,22,8,.55)"; g.fillRect(x, r * bh, 1.6, bh); } g.fillStyle = "rgba(40,22,8,.5)"; g.fillRect(0, r * bh, w, 1.6); } },
  oak: (g, w, h) => grain(g, 0, 0, w, h, "#b98a59", 120),
  tile: (g, w, h) => { g.fillStyle = "#b9bab5"; g.fillRect(0, 0, w, h); const c = 4, r = 8, tw = w / c, th = h / r; for (let y = 0; y < r; y++) for (let x = -1; x < c; x++) { const l = 90 + rnd() * 5, x0 = x * tw + (y % 2 ? tw / 2 : 0); const gr = g.createLinearGradient(0, y * th, 0, y * th + th); gr.addColorStop(0, `hsl(80,8%,${l}%)`); gr.addColorStop(1, `hsl(80,7%,${l - 7}%)`); g.fillStyle = gr; g.fillRect(x0 + 2, y * th + 2, tw - 4, th - 4); } },
  marble: (g, w, h) => { g.fillStyle = "#e4e4e0"; g.fillRect(0, 0, w, h); for (let i = 0; i < 26; i++) { g.strokeStyle = `rgba(110,116,122,${0.06 + rnd() * 0.16})`; g.lineWidth = 0.6 + rnd() * 3; let x = rnd() * w, y = rnd() * h; g.beginPath(); g.moveTo(x, y); for (let k = 0; k < 6; k++) { x += rnd() * 90 - 20; y += rnd() * 80 - 30; g.lineTo(x, y); } g.stroke(); } g.strokeStyle = "#b4b4ae"; g.lineWidth = 3; g.strokeRect(0, 0, w, h / 2); g.strokeRect(0, h / 2, w, h / 2); },
  hex: (g, w, h) => { g.fillStyle = "#8f9494"; g.fillRect(0, 0, w, h); const n = 8, s = w / n; for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) { g.fillStyle = `hsl(200,6%,${74 + rnd() * 8}%)`; g.fillRect(x * s + 1.5, y * s + 1.5, s - 3, s - 3); } },
  quartz: (g, w, h) => { g.fillStyle = "#e9e7e1"; g.fillRect(0, 0, w, h); speck(g, w, h, 5000, ["rgba(120,116,108,.35)", "rgba(255,255,255,.8)", "rgba(70,66,60,.3)"], 2.6); },
  steel: (g, w, h) => { g.fillStyle = "#b4babd"; g.fillRect(0, 0, w, h); for (let i = 0; i < 900; i++) { g.fillStyle = `rgba(${rnd() > 0.5 ? "255,255,255" : "40,48,54"},${rnd() * 0.07})`; g.fillRect(0, rnd() * h, w, 1); } },
  wall: (g, w, h) => { g.fillStyle = "#cfd3cd"; g.fillRect(0, 0, w, h); speck(g, w, h, 2600, ["rgba(255,255,255,.12)", "rgba(60,70,60,.05)"], 3); }
};
// name: [texture or colour, size of one repeat in metres, roughness, metalness, extra]
const MATS = {
  floor: ["floor", 1.5, 0.62, 0], oak: ["oak", 0.9, 0.6, 0], tile: ["tile", 0.6, 0.28, 0.02], marble: ["marble", 0.9, 0.25, 0.02], hex: ["hex", 0.6, 0.5, 0], quartz: ["quartz", 0.7, 0.3, 0.02], steel: ["steel", 0.8, 0.36, 0.42], wall: ["wall", 1.2, 0.95, 0],
  door: [0x4f6a5c, 0, 0.55, 0], inside: [0xb89a72, 0, 0.8, 0], white: [0xeff0ec, 0, 0.42, 0], ceramic: [0xf6f7f5, 0, 0.14, 0.02], dark: [0x20262b, 0, 0.5, 0.1], iron: [0x14171a, 0, 0.75, 0.2], black: [0x0b0e11, 0, 0.12, 0.35], chrome: [0xdfe4e6, 0, 0.16, 0.75], brass: [0xc6a15a, 0, 0.35, 0.65],
  gap: [0x15191b, 0, 0.9, 0], red: [0xb8352a, 0, 0.45, 0], mirror: [0xa9bfc8, 0, 0.06, 0.5], sky: [0xbfe0f2, 0, 0.5, 0, { emissive: 0x6f9db8 }], glass: [0xcfe8f2, 0, 0.05, 0.1, { opacity: 0.22 }], water: [0x5fa9d6, 0, 0.08, 0.1], hot: [0xff5a2a, 0, 0.6, 0, { emissive: 0xff4a18 }], flame: [0x4aa8ff, 0, 0.6, 0, { emissive: 0x2f8cff }], light: [0xfff2d6, 0, 0.6, 0, { emissive: 0xffe2a8 }], led: [0x8ff0a3, 0, 0.6, 0, { emissive: 0x4fd86a }], plant: [0x5c8a4a, 0, 0.8, 0], cloth: [0xd9dcd6, 0, 0.95, 0], skin: [0x2f9c93, 0, 0.7, 0], board: [0x9da3a4, 0, 0.95, 0]
};
export const MATERIALS = Object.keys(MATS);
const textures = {}, texOf = (k) => textures[k] || (textures[k] = tex(DRAW[k]));

export function createSkin(variant, uniforms) {
  const spec = variant.finish, unit = spec.unit || 5, group = new THREE.Group(), items = [], mats = {}, live = new Emit();
  const matOf = (name, layer) => {
    const key = name + layer; if (mats[key]) return mats[key];
    const [c, size, roughness, metalness, x = {}] = MATS[name];
    const m = new THREE.MeshStandardMaterial({ roughness, metalness, transparent: true, opacity: 1, ...(typeof c === "string" ? { map: texOf(c) } : { color: c }), ...(x.emissive ? { emissive: x.emissive, emissiveIntensity: 0.75 } : {}) });
    m.userData = { layer, size: size * unit, top: x.opacity || 1 }; return (mats[key] = m);
  };
  // the pattern keeps its real size whatever the size of the box
  const lay = (geo, s, m) => {
    if (!m.map) return; const uv = geo.attributes.uv, k = m.userData.size, dims = [[s[2], s[1]], [s[2], s[1]], [s[0], s[2]], [s[0], s[2]], [s[0], s[1]], [s[0], s[1]]];
    for (let i = 0; i < uv.count; i++) { const d = dims[Math.floor(i / 4)] || [s[0], s[1]]; uv.setXY(i, uv.getX(i) * d[0] / k, uv.getY(i) * d[1] / k); }
  };
  const put = (layer, geo, at, m, o) => {
    const e = new THREE.Mesh(geo, m); e.position.set(at[0], at[1], at[2]); if (o.rot) e.rotation.set(o.rot[0], o.rot[1], o.rot[2]);
    const see = m.userData.top < 1 || m.emissive.getHex() > 0; e.castShadow = !see && !o.lit; e.receiveShadow = !see; if (m.userData.top < 1) e.renderOrder = 3; group.add(e);
    items.push({ e, layer, at, slide: o.slide || null, id: o.part || null, name: o.name || null, go: o.go || null, casts: e.castShadow });
  };
  const f = {
    box(layer, at, s, mat, o = {}) { const m = matOf(mat, layer), g = new THREE.BoxGeometry(s[0], s[1], s[2]); lay(g, s, m); put(layer, g, at, m, o); },
    cyl(layer, at, r, h, mat, o = {}) { const g = new THREE.CylinderGeometry(o.r2 == null ? r : o.r2, r, h, o.seg || 28); if (o.axis === "x") g.rotateZ(Math.PI / 2); if (o.axis === "z") g.rotateX(Math.PI / 2); put(layer, g, at, matOf(mat, layer), o); },
    ring(layer, at, r, tube, mat, o = {}) { const g = new THREE.TorusGeometry(r, tube, 8, 40); g.rotateX(Math.PI / 2); put(layer, g, at, matOf(mat, layer), o); },
    // steam and the like, only while everything is closed (after that the x-ray draws its own)
    emit(kind, o) { live.add({ ...o, color: KIND[kind].c }); }
  };
  spec.build(f);
  const puff = live.build(uniforms); if (puff) group.add(puff);
  const list = Object.values(mats), ray = new THREE.Raycaster();
  let t = 0, ghost = false;
  const gone = (layer) => Math.max(0, Math.min(1, t * 3 - (layer - 1)));
  function paint() {
    list.forEach((m) => { const k = (1 - gone(m.userData.layer)) * m.userData.top; m.opacity = ghost ? k * 0.1 : k; m.depthWrite = !ghost && k > 0.5; m.visible = m.opacity > 0.01; });
    items.forEach((i) => { const g = gone(i.layer), s = i.slide || [0, 0, 0]; i.e.position.set(i.at[0] + s[0] * g, i.at[1] + s[1] * g, i.at[2] + s[2] * g); i.e.visible = i.e.material.visible; i.e.castShadow = i.casts && !ghost && g < 0.5; });
    if (puff) puff.visible = t < 0.02 && !ghost;
  }
  paint();
  return {
    group,
    set(v, g) { t = v; ghost = !!g; paint(); },
    get closed() { return t < 0.02 && !ghost; },
    hit(from) {
      if (ghost || t > 0.98) return null; ray.ray.copy(from);
      const h = ray.intersectObjects(items.filter((i) => i.e.visible && gone(i.layer) < 0.5).map((i) => i.e), false)[0]; if (!h) return null;
      const i = items.find((x) => x.e === h.object); return { d: h.distance, id: i.id, name: i.name, go: i.go, box: new THREE.Box3().setFromObject(i.e) };
    }
  };
}
