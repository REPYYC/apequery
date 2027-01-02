// The finished room: real-looking surfaces drawn over the x-ray of a view, in three layers that come off one at a time
// (doors and fronts, then cabinets and counters, then walls and floor). A view asks for it with
// `finish: { stops, cam, unit, build(f) }`. Textures are drawn in code, so nothing is downloaded.
import * as THREE from "three";
import { RoundedBoxGeometry } from "three/addons/geometries/RoundedBoxGeometry.js";
import { RoomEnvironment } from "three/addons/environments/RoomEnvironment.js";
import { Emit, KIND } from "./kit.js";

let seed = 11; const rnd = () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; };
function tex(draw, w = 512, h = 512) {
  const c = document.createElement("canvas"); c.width = w; c.height = h; draw(c.getContext("2d"), w, h);
  const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t;
}
const speck = (g, w, h, n, cols, s = 2) => { for (let i = 0; i < n; i++) { g.fillStyle = cols[Math.floor(rnd() * cols.length)]; g.fillRect(rnd() * w, rnd() * h, s * rnd() + 0.6, s * rnd() + 0.6); } };
const grain = (g, x, y, w, h, base, n) => { g.fillStyle = base; g.fillRect(x, y, w, h); for (let i = 0; i < n; i++) { g.strokeStyle = `rgba(60,34,14,${0.05 + rnd() * 0.13})`; g.lineWidth = 0.6 + rnd() * 1.6; const yy = y + rnd() * h; g.beginPath(); g.moveTo(x, yy); g.bezierCurveTo(x + w * 0.3, yy + rnd() * 6 - 3, x + w * 0.6, yy + rnd() * 6 - 3, x + w, yy); g.stroke(); } };
const DRAW = {
  floor: (g, w, h) => { const n = 6, bh = h / n; for (let r = 0; r < n; r++) { const cut = ((r * 0.37) % 1) * w; for (const [x, bw] of [[cut - w, w], [cut, w]]) { g.save(); g.beginPath(); g.rect(x, r * bh, bw, bh); g.clip(); grain(g, x, r * bh, bw, bh, `hsl(${31 + rnd() * 4},${27 + rnd() * 7}%,${55 + rnd() * 9}%)`, 26); g.restore(); g.fillStyle = "rgba(40,22,8,.55)"; g.fillRect(x, r * bh, 1.6, bh); } g.fillStyle = "rgba(40,22,8,.5)"; g.fillRect(0, r * bh, w, 1.6); } },
  oak: (g, w, h) => grain(g, 0, 0, w, h, "#c39f76", 120),
  tile: (g, w, h) => { g.fillStyle = "#b9bab5"; g.fillRect(0, 0, w, h); const c = 4, r = 8, tw = w / c, th = h / r; for (let y = 0; y < r; y++) for (let x = -1; x < c; x++) { const l = 90 + rnd() * 5, x0 = x * tw + (y % 2 ? tw / 2 : 0); const gr = g.createLinearGradient(0, y * th, 0, y * th + th); gr.addColorStop(0, `hsl(80,8%,${l}%)`); gr.addColorStop(1, `hsl(80,7%,${l - 7}%)`); g.fillStyle = gr; g.fillRect(x0 + 2, y * th + 2, tw - 4, th - 4); } },
  brick: (g, w, h) => { g.fillStyle = "#b3a596"; g.fillRect(0, 0, w, h); const c = 4, r = 12, tw = w / c, th = h / r; for (let y = 0; y < r; y++) for (let x = -1; x < c; x++) { const x0 = x * tw + (y % 2 ? tw / 2 : 0); g.fillStyle = `hsl(${12 + rnd() * 8},${34 + rnd() * 10}%,${38 + rnd() * 11}%)`; g.fillRect(x0 + 2, y * th + 2, tw - 4, th - 4); } speck(g, w, h, 1800, ["rgba(40,20,10,.14)", "rgba(255,230,210,.08)"], 3); },
  marble: (g, w, h) => { g.fillStyle = "#e4e4e0"; g.fillRect(0, 0, w, h); for (let i = 0; i < 26; i++) { g.strokeStyle = `rgba(110,116,122,${0.06 + rnd() * 0.16})`; g.lineWidth = 0.6 + rnd() * 3; let x = rnd() * w, y = rnd() * h; g.beginPath(); g.moveTo(x, y); for (let k = 0; k < 6; k++) { x += rnd() * 90 - 20; y += rnd() * 80 - 30; g.lineTo(x, y); } g.stroke(); } g.strokeStyle = "#b4b4ae"; g.lineWidth = 3; g.strokeRect(0, 0, w, h / 2); g.strokeRect(0, h / 2, w, h / 2); },
  hex: (g, w, h) => { g.fillStyle = "#8f9494"; g.fillRect(0, 0, w, h); const n = 8, s = w / n; for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) { g.fillStyle = `hsl(200,6%,${74 + rnd() * 8}%)`; g.fillRect(x * s + 1.5, y * s + 1.5, s - 3, s - 3); } },
  quartz: (g, w, h) => { g.fillStyle = "#e9e7e1"; g.fillRect(0, 0, w, h); speck(g, w, h, 5000, ["rgba(120,116,108,.35)", "rgba(255,255,255,.8)", "rgba(70,66,60,.3)"], 2.6); },
  steel: (g, w, h) => { g.fillStyle = "#b4babd"; g.fillRect(0, 0, w, h); for (let i = 0; i < 900; i++) { g.fillStyle = `rgba(${rnd() > 0.5 ? "255,255,255" : "40,48,54"},${rnd() * 0.07})`; g.fillRect(0, rnd() * h, w, 1); } },
  wall: (g, w, h) => { g.fillStyle = "#e6e2d8"; g.fillRect(0, 0, w, h); speck(g, w, h, 2600, ["rgba(255,255,255,.12)", "rgba(60,70,60,.05)"], 3); }
};
// name: [texture or colour, size of one repeat in metres, roughness, metalness, extra]
const MATS = {
  floor: ["floor", 1.5, 0.42, 0], oak: ["oak", 0.9, 0.5, 0], tile: ["tile", 0.6, 0.16, 0], marble: ["marble", 0.9, 0.18, 0], hex: ["hex", 0.6, 0.5, 0], quartz: ["quartz", 0.7, 0.16, 0], steel: ["steel", 0.8, 0.3, 0.88], wall: ["wall", 1.2, 0.95, 0],
  door: [0x7d8a7e, 0, 0.42, 0], inside: [0xb89a72, 0, 0.8, 0], white: [0xeff0ec, 0, 0.42, 0], ceramic: [0xf8f8f5, 0, 0.08, 0], dark: [0x20262b, 0, 0.5, 0.1], iron: [0x14171a, 0, 0.75, 0.2], black: [0x0b0e11, 0, 0.08, 0.2], chrome: [0xe8ecee, 0, 0.1, 1], brass: [0xcdbb8e, 0, 0.3, 0.9],
  gap: [0x15191b, 0, 0.9, 0], red: [0xb8352a, 0, 0.45, 0], mirror: [0xdfe9ec, 0, 0.03, 1], sky: [0xbfe0f2, 0, 0.5, 0, { emissive: 0x6f9db8 }], glass: [0xcfe8f2, 0, 0.05, 0.1, { opacity: 0.22 }], water: [0x5fa9d6, 0, 0.08, 0.1], clay: [0xc98a62, 0, 0.9, 0], brick: ["brick", 0.9, 0.95, 0], blaze: [0xff8c1a, 0, 0.6, 0, { emissive: 0xff6a00 }], hot: [0xff5a2a, 0, 0.6, 0, { emissive: 0xff4a18 }], flame: [0x4aa8ff, 0, 0.6, 0, { emissive: 0x2f8cff }], light: [0xfff2d6, 0, 0.6, 0, { emissive: 0xffe2a8 }], led: [0x8ff0a3, 0, 0.6, 0, { emissive: 0x4fd86a }], plant: [0x5c8a4a, 0, 0.8, 0], cloth: [0xd9dcd6, 0, 0.95, 0], soil: [0x5b4634, 0, 1, 0], skin: [0x2f9c93, 0, 0.7, 0], char: [0x17130f, 0, 1, 0], soot: [0x120f0d, 0, 1, 0, { opacity: 0.62 }], oil: [0xc9902a, 0, 0.06, 0.1], board: [0x9da3a4, 0, 0.95, 0]
};
export const MATERIALS = Object.keys(MATS);
const textures = {}, texOf = (k) => textures[k] || (textures[k] = tex(DRAW[k]));

// a soft room for shiny things to reflect, made once per renderer
let envOf = null;
export function roomLight(renderer) { if (envOf && envOf.r === renderer) return envOf.t; const g = new THREE.PMREMGenerator(renderer), s = new RoomEnvironment(), t = g.fromScene(s, 0.04).texture; g.dispose(); envOf = { r: renderer, t }; return t; }
// the backdrop behind a finished room: a soft pool of light, so it does not hang in the dark
let drop = null;
export function backdrop() { return drop || (drop = tex((g, w, h) => { g.fillStyle = "#101315"; g.fillRect(0, 0, w, h); const r = g.createRadialGradient(w / 2, h * 0.52, 10, w / 2, h * 0.52, w * 0.62); r.addColorStop(0, "#59605f"); r.addColorStop(0.55, "#2a3031"); r.addColorStop(1, "#111416"); g.fillStyle = r; g.fillRect(0, 0, w, h); }, 256, 256)); }
let soft = null, side = null;
const softTex = () => soft || (soft = tex((g, w, h) => { g.clearRect(0, 0, w, h); g.shadowColor = "#000"; g.shadowBlur = w * 0.13; g.shadowOffsetX = w * 2; g.fillStyle = "#000"; g.fillRect(w * 0.2 - w * 2, h * 0.2, w * 0.6, h * 0.6); g.fillRect(w * 0.2 - w * 2, h * 0.2, w * 0.6, h * 0.6); }, 128, 128));
const sideTex = () => side || (side = tex((g, w, h) => { const l = g.createLinearGradient(0, h, 0, 0); l.addColorStop(0, "rgba(0,0,0,.62)"); l.addColorStop(0.35, "rgba(0,0,0,.22)"); l.addColorStop(1, "rgba(0,0,0,0)"); g.fillStyle = l; g.fillRect(0, 0, w, h); }, 8, 128));
const SQUARE = new Set(["wall", "floor", "tile", "marble", "hex", "skin", "board", "gap", "sky", "led", "glass", "mirror"]);

export function createSkin(variant, uniforms, env) {
  const spec = variant.finish, unit = spec.unit || 5, group = new THREE.Group(), items = [], mats = {}, live = new Emit();
  const matOf = (name, layer) => {
    const key = name + layer; if (mats[key]) return mats[key];
    const [c, size, roughness, metalness, x = {}] = MATS[name];
    const m = new THREE.MeshStandardMaterial({ roughness, metalness, transparent: true, opacity: 1, ...(typeof c === "string" ? { map: texOf(c) } : { color: c }), ...(x.emissive ? { emissive: x.emissive, emissiveIntensity: 0.75 } : {}) });
    if (env) { m.envMap = env; m.envMapIntensity = metalness > 0.5 ? 1.1 : 0.5; }
    m.userData = { layer, size: size * unit, top: x.opacity || 1 }; return (mats[key] = m);
  };
  // the pattern keeps its real size whatever the size of the box
  const lay = (geo, s, m) => {
    if (!m.map) return; const uv = geo.attributes.uv, k = m.userData.size, dims = [[s[2], s[1]], [s[2], s[1]], [s[0], s[2]], [s[0], s[2]], [s[0], s[1]], [s[0], s[1]]];
    for (let i = 0; i < uv.count; i++) { const d = dims[Math.floor(i / (uv.count / 6))] || [s[0], s[1]]; uv.setXY(i, uv.getX(i) * d[0] / k, uv.getY(i) * d[1] / k); }
  };
  const put = (layer, geo, at, m, o) => {
    const e = new THREE.Mesh(geo, m); e.position.set(at[0], at[1], at[2]); if (o.rot) e.rotation.set(o.rot[0], o.rot[1], o.rot[2]);
    const see = m.userData.top < 1 || m.emissive.getHex() > 0; e.castShadow = !see && !o.lit; e.receiveShadow = !see; if (m.userData.top < 1) e.renderOrder = 3; group.add(e);
    items.push({ e, layer, at, slide: o.slide || null, id: o.part || null, name: o.name || null, go: o.go || null, casts: e.castShadow });
  };
  const f = {
    box(layer, at, s, mat, o = {}) { const m = matOf(mat, layer), thin = Math.min(s[0], s[1], s[2]), r = Math.min(0.007 * unit, thin * 0.32), g = SQUARE.has(mat) || thin < 0.012 * unit ? new THREE.BoxGeometry(s[0], s[1], s[2]) : new RoundedBoxGeometry(s[0], s[1], s[2], 2, r); lay(g, s, m); put(layer, g, at, m, o); },
    cyl(layer, at, r, h, mat, o = {}) { const g = new THREE.CylinderGeometry(o.r2 == null ? r : o.r2, r, h, o.seg || 28); if (o.axis === "x") g.rotateZ(Math.PI / 2); if (o.axis === "z") g.rotateX(Math.PI / 2); put(layer, g, at, matOf(mat, layer), o); },
    ring(layer, at, r, tube, mat, o = {}) { const g = new THREE.TorusGeometry(r, tube, 8, 40); g.rotateX(Math.PI / 2); put(layer, g, at, matOf(mat, layer), o); },
    // steam and the like, only while everything is closed (after that the x-ray draws its own)
    emit(kind, o) { live.add({ ...o, color: KIND[kind].c }); }
  };
  spec.build(f);
  // where things meet the floor and the walls it is darker: soft shadows laid on those surfaces, gone with their owner
  const pad = (layer, w, h, at, rot, map, k) => { const m = new THREE.MeshBasicMaterial({ map, transparent: true, depthWrite: false, opacity: k, toneMapped: false, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2 }); m.userData = { layer, top: k, pad: true }; const e = new THREE.Mesh(new THREE.PlaneGeometry(w, h), m); e.position.set(...at); e.rotation.set(...rot); e.renderOrder = 1; group.add(e); items.push({ e, layer, at, slide: null, casts: false, pad: true }); mats["pad" + items.length] = m; };
  {
    const size = (i) => i.e.geometry.parameters, flat = items.filter((i) => size(i).depth && !i.e.rotation.x && !i.e.rotation.y), big = (ax, ay, thinAxis) => flat.filter((i) => size(i)[thinAxis] < 0.02 * unit * 4).sort((a, b) => size(b)[ax] * size(b)[ay] - size(a)[ax] * size(a)[ay])[0];
    const fl = big("width", "depth", "height"), bw = big("width", "height", "depth"), u = unit;
    if (fl && bw) {
      const F = size(fl), B = size(bw), tops = flat.filter((i) => size(i).height < 0.03 * u && size(i).width > F.width * 0.7 && size(i).depth > F.depth * 0.7), fy = Math.max(...(tops.length ? tops : [fl]).map((i) => i.at[1] + size(i).height / 2)) + 0.002 * u, fz0 = bw.at[2] + B.depth / 2, x0 = fl.at[0] - F.width / 2, zf = fl.at[2] + F.depth / 2, up = [-Math.PI / 2, 0, 0], lf = flat.find((i) => size(i).width < 0.08 * u && size(i).depth > F.depth * 0.6 && size(i).height > B.height * 0.7);
      // the corners of the room
      pad(2, F.width, 0.7 * u, [fl.at[0], fy, fz0 + 0.35 * u], up, sideTex(), 0.55); pad(3, B.width, 0.6 * u, [bw.at[0], fy + 0.3 * u, fz0 + 0.028 * u], [0, 0, 0], sideTex(), 0.32); pad(3, B.width, 0.5 * u, [bw.at[0], bw.at[1] + B.height / 2 - 0.25 * u, fz0 + 0.004 * u], [0, 0, Math.PI], sideTex(), 0.24);
      if (lf) { pad(2, F.depth, 0.6 * u, [x0 + 0.3 * u, fy, fl.at[2]], [-Math.PI / 2, 0, -Math.PI / 2], sideTex(), 0.5); pad(3, B.height, 0.5 * u, [bw.at[0] - B.width / 2 + 0.25 * u, bw.at[1], fz0 + 0.005 * u], [0, 0, -Math.PI / 2], sideTex(), 0.34); }
      const seen = new Set();
      flat.concat(items.filter((i) => size(i).radiusBottom)).forEach((i) => {
        const p = size(i), w = p.width || p.radiusBottom * 2, h = p.height, d = p.depth || w; if (i === fl || i === bw || i === lf || i.pad || h < 0.05 * u || !i.casts) return;
        const key = [Math.round(i.at[0] / u * 8), Math.round(i.at[2] / u * 8), Math.round(w / u * 6)].join();
        // standing on the floor (not a wall or soil that goes down past it)
        if (i.at[1] - h / 2 < fy + 0.13 * u && i.at[1] - h / 2 > fy - 0.15 * u && w * d > 0.02 * u * u && w > 0.1 * u && d > 0.1 * u && i.at[2] + d / 2 < zf + 0.1 * u && !seen.has("f" + key)) { seen.add("f" + key); pad(i.layer, w * 1.45 + 0.14 * u, d * 1.45 + 0.14 * u, [i.at[0], fy + 0.001 * u, i.at[2]], up, softTex(), 0.6); }
        // hung on the wall
        if (i.at[1] - h / 2 > fy + 0.5 * u && i.at[2] - d / 2 < fz0 + 0.09 * u && w > 0.15 * u && h > 0.12 * u && d > 0.03 * u && w < B.width * 0.7 && !seen.has("w" + key + Math.round(i.at[1] / u * 6))) { seen.add("w" + key + Math.round(i.at[1] / u * 6)); pad(i.layer, w * 1.4 + 0.1 * u, h * 1.4 + 0.1 * u, [i.at[0], i.at[1] - 0.05 * u, fz0 + 0.024 * u], [0, 0, 0], softTex(), 0.42); }
      });
    }
  }
  const puff = live.build(uniforms); if (puff) group.add(puff);
  const list = Object.values(mats), ray = new THREE.Raycaster();
  let t = 0, ghost = false;
  const gone = (layer) => Math.max(0, Math.min(1, t * 3 - (layer - 1)));
  // once the fittings are off, the wall and floor dim, so the coloured pipes in front of them can be read
  const dim = () => 1 - 0.8 * Math.max(0, Math.min(1, (t - 0.36) / 0.28));
  function paint() {
    list.forEach((m) => { if (m.userData.layer !== 3 || m.userData.pad || !m.color) return; if (!m.userData.tint) m.userData.tint = m.color.clone(); m.color.copy(m.userData.tint).multiplyScalar(dim()); });
    list.forEach((m) => { const k = (1 - gone(m.userData.layer)) * m.userData.top; m.opacity = ghost ? k * 0.1 : k; m.depthWrite = !ghost && k > 0.5 && !m.userData.pad; m.visible = m.opacity > 0.01; });
    items.forEach((i) => { const g = gone(i.layer), s = i.slide || [0, 0, 0]; i.e.position.set(i.at[0] + s[0] * g, i.at[1] + s[1] * g, i.at[2] + s[2] * g); i.e.visible = i.e.material.visible; i.e.castShadow = i.casts && !ghost && g < 0.5; });
    if (puff) puff.visible = t < 0.02 && !ghost;
  }
  paint();
  return {
    group,
    // the size of what is drawn, for framing it, and the front of something in it, for pointing at it
    box: new THREE.Box3().setFromObject(group),
    find(n) { const l = items.filter((i) => !i.pad && (i.id === n || i.name === n)); if (!l.length) return null; const b = new THREE.Box3(), first = new THREE.Box3().setFromObject(l[0].e); b.copy(first); l.forEach((i) => { const x = new THREE.Box3().setFromObject(i.e); if (x.distanceToPoint(first.getCenter(new THREE.Vector3())) < 0.35 * unit) b.union(x); }); const c = b.getCenter(new THREE.Vector3()); return [c.x, c.y, b.max.z]; },
    set(v, g) { t = v; ghost = !!g; paint(); },
    get closed() { return t < 0.02 && !ghost; },
    hit(from) {
      if (ghost || t > 0.98) return null; ray.ray.copy(from);
      const h = ray.intersectObjects(items.filter((i) => !i.pad && i.e.visible && gone(i.layer) < 0.5).map((i) => i.e), false)[0]; if (!h) return null;
      const i = items.find((x) => x.e === h.object); return { d: h.distance, id: i.id, name: i.name, go: i.go, box: new THREE.Box3().setFromObject(i.e) };
    }
  };
}
