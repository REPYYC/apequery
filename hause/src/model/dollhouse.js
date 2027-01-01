// The dollhouse: the same house drawn solid, with real-looking surfaces, beside or instead of the x-ray. Walls and
// roof slopes that face the camera cut away so the rooms stay in view (like a dollhouse with its front off). The roof
// and the siding can be swapped between common materials, and hail or rain can fall on them. Every texture is drawn
// in code on a small canvas, so nothing is downloaded.
import * as THREE from "three";
import { X0, X1, Z0, Z1, YB, Y1, Y2, Y3, YR, WINDOWS } from "./shell.js";
import { levelOf } from "./kit.js";
import { furnish } from "./furnish.js";

export const ROOFS = [
  { id: "asphalt", name: "Asphalt shingles", what: "The most common roof in Canada: a fibreglass mat coated in asphalt and mineral granules, nailed in overlapping courses over an underlayment.", hail: "Hail bruises the mat and knocks granules off, and the damage shows up as leaks later. Impact-rated (Class 4) shingles resist it better.", watch: "Curling or cupped shingles, bald spots, granules collecting in the eavestroughs, tabs lifted by wind." },
  { id: "metal", name: "Standing-seam metal", what: "Long steel panels joined by raised, locked seams, with the fasteners hidden. It sheds snow and rain quickly.", hail: "Large hail can dent it, usually without causing a leak. Some panels carry an impact rating; ask for it.", watch: "Sealant at chimneys, vents and other penetrations; loose screws on panels with exposed fasteners." },
  { id: "tile", name: "Concrete or clay tile", what: "Heavy interlocking tiles hung on battens. The roof framing has to be designed for the weight.", hail: "The tiles are tough, but large hail and foot traffic can crack single tiles, which then let water reach the underlayment.", watch: "Cracked or slipped tiles, and the flashings at walls and valleys." },
  { id: "shake", name: "Cedar shakes", what: "Split cedar laid in overlapping courses. It needs air moving under and around it to dry out between storms.", hail: "Hail can split shakes, especially as they age and dry out.", watch: "Splits, cupping, moss, and rot along the eaves. Untreated wood burns, which matters where wildfire is a risk." },
  { id: "flat", name: "Low-slope membrane", what: "Garages, additions and many infill houses have nearly flat roofs covered with one continuous membrane: torch-on modified bitumen, EPDM rubber or TPO.", hail: "Hail can puncture or bruise a membrane, especially where it is old or poorly supported.", watch: "Water ponding for days after rain, blisters, open seams, and blocked drains or scuppers." }
];
export const SIDINGS = [
  { id: "vinyl", name: "Vinyl", what: "Interlocking plastic panels hung loosely so they can move as the temperature changes. The house wrap behind them does the real waterproofing.", hail: "Hail cracks and punches holes in vinyl, most easily in deep cold when it is brittle.", watch: "Cracks, holes, loose or buckled panels, and gaps at corners and around windows." },
  { id: "fibre", name: "Fibre cement", what: "Boards made of cement, sand and wood fibre, painted. They resist fire, rot and insects.", hail: "Holds up well to hail; large stones can chip edges and paint.", watch: "Paint, and the caulking at butt joints and around windows." },
  { id: "stucco", name: "Stucco", what: "Cement plaster over wire lath and a water-resistive barrier, often over foam on newer houses.", hail: "Hail can chip or crack it, and cracks let water in behind.", watch: "Cracks, stains below windows, and missing flashing or sealant. Water trapped behind stucco can rot the sheathing out of sight." },
  { id: "brick", name: "Brick veneer", what: "One layer of brick standing in front of the wall, with an air gap behind it. Water soaks through brick, runs down the gap and drains out of small weep holes at the bottom.", hail: "Very hail resistant.", watch: "Weep holes kept open, mortar joints, and soil or mulch kept below them." },
  { id: "wood", name: "Wood", what: "Cedar or engineered wood boards, as lap siding or board and batten. Warm-looking and easy to repair one board at a time.", hail: "Hail dents soft wood and chips paint.", watch: "Paint or stain, and a gap between the siding and the soil so it can dry." },
  { id: "metal", name: "Metal", what: "Steel or aluminum panels. They do not burn and last a long time.", hail: "Large hail dents metal siding; the dents are cosmetic unless the coating cracks.", watch: "Dents, scratched coating and fasteners." }
];

/* ------------------------------------------------------------------ textures drawn on a canvas */
const rnd = (() => { let s = 7; return () => { s = (s * 16807) % 2147483647; return s / 2147483647; }; })();
function tex(draw, w = 256, h = 256) {
  const c = document.createElement("canvas"); c.width = w; c.height = h; const g = c.getContext("2d"); draw(g, w, h);
  const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; return t;
}
const noise = (g, w, h, a, col) => { for (let i = 0; i < w * h * 0.06; i++) { g.fillStyle = `rgba(${col},${rnd() * a})`; g.fillRect(rnd() * w, rnd() * h, 2, 2); } };
const T = {
  asphalt: () => tex((g, w, h) => { g.fillStyle = "#3d4046"; g.fillRect(0, 0, w, h); for (let r = 0; r < 8; r++) for (let c = 0; c < 5; c++) { const o = r % 2 ? 26 : 0; g.fillStyle = `hsl(220,5%,${20 + rnd() * 9}%)`; g.fillRect(c * 52 + o - 52, r * 32, 50, 30); } noise(g, w, h, 0.25, "200,200,200"); g.fillStyle = "rgba(0,0,0,.5)"; for (let r = 0; r < 8; r++) g.fillRect(0, r * 32 + 29, w, 3); }),
  metal: () => tex((g, w, h) => { g.fillStyle = "#3a4651"; g.fillRect(0, 0, w, h); for (let x = 0; x < w; x += 64) { g.fillStyle = "#6f8090"; g.fillRect(x, 0, 4, h); g.fillStyle = "rgba(0,0,0,.35)"; g.fillRect(x + 4, 0, 5, h); } }),
  tile: () => tex((g, w, h) => { g.fillStyle = "#7a3b25"; g.fillRect(0, 0, w, h); for (let r = 0; r < 6; r++) for (let c = 0; c < 6; c++) { const x = c * 43 + (r % 2 ? 21 : 0), y = r * 43; const gr = g.createLinearGradient(x, 0, x + 43, 0); gr.addColorStop(0, "#9c4f31"); gr.addColorStop(0.5, "#c06a43"); gr.addColorStop(1, "#7d3a22"); g.fillStyle = gr; g.beginPath(); g.ellipse(x + 21, y + 20, 20, 22, 0, 0, Math.PI * 2); g.fill(); } }),
  shake: () => tex((g, w, h) => { g.fillStyle = "#6b4a2f"; g.fillRect(0, 0, w, h); for (let r = 0; r < 6; r++) { let x = (r % 2) * 10; while (x < w) { const bw = 14 + rnd() * 22; g.fillStyle = `hsl(28,${30 + rnd() * 15}%,${28 + rnd() * 14}%)`; g.fillRect(x, r * 43, bw - 2, 41); x += bw; } } noise(g, w, h, 0.2, "0,0,0"); }),
  flat: () => tex((g, w, h) => { g.fillStyle = "#4b4f55"; g.fillRect(0, 0, w, h); noise(g, w, h, 0.18, "255,255,255"); g.strokeStyle = "rgba(0,0,0,.35)"; g.lineWidth = 3; for (let x = 0; x < w; x += 85) { g.beginPath(); g.moveTo(x, 0); g.lineTo(x, h); g.stroke(); } }),
  vinyl: () => tex((g, w, h) => { g.fillStyle = "#d9d4c7"; g.fillRect(0, 0, w, h); for (let y = 0; y < h; y += 21) { const gr = g.createLinearGradient(0, y, 0, y + 21); gr.addColorStop(0, "#b8b2a3"); gr.addColorStop(0.2, "#e2ddd1"); gr.addColorStop(1, "#cfc9bb"); g.fillStyle = gr; g.fillRect(0, y, w, 21); } }),
  fibre: () => tex((g, w, h) => { g.fillStyle = "#56677a"; g.fillRect(0, 0, w, h); for (let y = 0; y < h; y += 26) { g.fillStyle = "rgba(0,0,0,.35)"; g.fillRect(0, y + 23, w, 3); g.fillStyle = "rgba(255,255,255,.06)"; g.fillRect(0, y, w, 4); } for (let i = 0; i < 40; i++) { g.strokeStyle = "rgba(255,255,255,.05)"; g.beginPath(); const y = rnd() * h; g.moveTo(0, y); g.lineTo(w, y + rnd() * 4); g.stroke(); } }),
  stucco: () => tex((g, w, h) => { g.fillStyle = "#cfc6b4"; g.fillRect(0, 0, w, h); noise(g, w, h, 0.3, "90,80,60"); noise(g, w, h, 0.25, "255,255,255"); }),
  brick: () => tex((g, w, h) => { g.fillStyle = "#b9b2a4"; g.fillRect(0, 0, w, h); for (let r = 0; r < 12; r++) for (let c = -1; c < 5; c++) { const x = c * 64 + (r % 2 ? 32 : 0); g.fillStyle = `hsl(${10 + rnd() * 10},${40 + rnd() * 15}%,${30 + rnd() * 10}%)`; g.fillRect(x + 2, r * 21 + 2, 60, 18); } noise(g, w, h, 0.15, "0,0,0"); }),
  wood: () => tex((g, w, h) => { g.fillStyle = "#8a5a35"; g.fillRect(0, 0, w, h); for (let x = 0; x < w; x += 32) { g.fillStyle = `hsl(26,${40 + rnd() * 10}%,${30 + rnd() * 8}%)`; g.fillRect(x, 0, 30, h); g.fillStyle = "rgba(0,0,0,.4)"; g.fillRect(x + 28, 0, 6, h); } for (let i = 0; i < 70; i++) { g.strokeStyle = "rgba(0,0,0,.12)"; g.beginPath(); const x = rnd() * w; g.moveTo(x, 0); g.bezierCurveTo(x + 4, h / 3, x - 4, h / 2, x + 2, h); g.stroke(); } }),
  metalside: () => tex((g, w, h) => { g.fillStyle = "#5e6a72"; g.fillRect(0, 0, w, h); for (let x = 0; x < w; x += 16) { const gr = g.createLinearGradient(x, 0, x + 16, 0); gr.addColorStop(0, "#4b555c"); gr.addColorStop(0.5, "#8a98a2"); gr.addColorStop(1, "#4b555c"); g.fillStyle = gr; g.fillRect(x, 0, 16, h); } }),
  concrete: () => tex((g, w, h) => { g.fillStyle = "#a5a49e"; g.fillRect(0, 0, w, h); noise(g, w, h, 0.25, "40,40,40"); noise(g, w, h, 0.2, "220,220,220"); }),
  floor: () => tex((g, w, h) => { g.fillStyle = "#b08c62"; g.fillRect(0, 0, w, h); for (let y = 0; y < h; y += 21) { let x = rnd() * -80; while (x < w) { const bw = 60 + rnd() * 70; g.fillStyle = `hsl(32,${28 + rnd() * 7}%,${54 + rnd() * 9}%)`; g.fillRect(x, y, bw - 2, 19); x += bw; } } }),
  grass: () => tex((g, w, h) => { g.fillStyle = "#6f8553"; g.fillRect(0, 0, w, h); noise(g, w, h, 0.35, "150,170,100"); noise(g, w, h, 0.3, "50,70,35"); }),
  drywall: () => tex((g, w, h) => { g.fillStyle = "#efebe2"; g.fillRect(0, 0, w, h); noise(g, w, h, 0.05, "0,0,0"); })
};
const SIDE_TEX = { vinyl: "vinyl", fibre: "fibre", stucco: "stucco", brick: "brick", wood: "wood", metal: "metalside" };

export function createDollhouse(liftable) {
  const group = new THREE.Group(); group.visible = false;
  const cache = {}, get = (k) => cache[k] || (cache[k] = T[k]());
  const mat = (k, rep, o = {}) => { const t = get(k).clone(); t.needsUpdate = true; t.repeat.set(rep[0], rep[1]); return liftable(new THREE.MeshStandardMaterial({ map: t, roughness: o.rough == null ? 0.85 : o.rough, metalness: o.metal || 0, transparent: true, opacity: 1, side: o.side || THREE.FrontSide })); };
  const lv = (geo, y, z = 0) => { const n = geo.attributes.position.count, a = new Float32Array(n).fill(levelOf(y, z)); geo.setAttribute("aLv", new THREE.BufferAttribute(a, 1)); return geo; };
  const mesh = (geo, m, pos, y) => { const o = new THREE.Mesh(lv(geo, y == null ? pos[1] : y, pos[2]), m); o.position.set(pos[0], pos[1], pos[2]); group.add(o); return o; };
  const cut = []; // parts that fade when they face the camera: { mesh, n: outward normal, c: centre }

  // ground around the footprint, leaving the basement open
  const ground = [];
  const gm = mat("grass", [3, 3]);
  [[-8, 0, 1, 6, 21], [8, 0, 1, 6, 21], [0, 0, -6.75, 10, 5.5], [0, 0, 7.75, 10, 7.5]].forEach(([x, y, z, w, d]) => { const m = mesh(new THREE.PlaneGeometry(w, d), gm, [x, -0.01, z]); m.rotation.x = -Math.PI / 2; ground.push(m); });
  // foundation, floors, the attic floor
  const fm = mat("concrete", [3, 1]);
  [[0, Z1 + 0.1, 10.2, 0.2, [0, 0, 1]], [0, Z0 - 0.1, 10.2, 0.2, [0, 0, -1]]].forEach(([x, z, w, d, n]) => cut.push({ mesh: mesh(new THREE.BoxGeometry(w, Y1 - YB + 0.3, d), fm.clone(), [x, (YB + Y1) / 2 - 0.3, z], YB), n: new THREE.Vector3(...n), c: new THREE.Vector3(x, 0, z) }));
  [[X1 + 0.1, [1, 0, 0]], [X0 - 0.1, [-1, 0, 0]]].forEach(([x, n]) => cut.push({ mesh: mesh(new THREE.BoxGeometry(0.2, Y1 - YB + 0.3, 8), fm.clone(), [x, (YB + Y1) / 2 - 0.3, 0], YB), n: new THREE.Vector3(...n), c: new THREE.Vector3(x, 0, 0) }));
  mesh(new THREE.BoxGeometry(10, 0.1, 8), mat("concrete", [4, 3]), [0, YB - 0.05, 0]);
  [Y1, Y2].forEach((y) => mesh(new THREE.BoxGeometry(10, 0.12, 8), mat("floor", [4, 3]), [0, y - 0.07, 0]));
  mesh(new THREE.BoxGeometry(10, 0.06, 8), liftable(new THREE.MeshStandardMaterial({ color: 0xd9c38a, roughness: 1 })), [0, Y3 - 0.03, 0]);

  // walls: siding outside, drywall inside (box faces: +x, -x, +y, -y, +z, -z)
  const dw = mat("drywall", [1, 1]), walls = [];
  const wallSpec = [[0, Z1, 10.2, 0.16, [0, 0, 1], 4], [0, Z0, 10.2, 0.16, [0, 0, -1], 5], [X1, 0, 0.16, 8, [1, 0, 0], 0], [X0, 0, 0.16, 8, [-1, 0, 0], 1]];
  const sideMats = [];
  wallSpec.forEach(([x, z, w, d, n, face]) => {
    const h = Y3 - Y1 + 0.3, sm = mat("vinyl", [Math.max(w, d) / 2.2, h / 2.2]); sideMats.push(sm);
    const ms = [dw, dw, dw, dw, dw, dw]; ms[face] = sm;
    const m = new THREE.Mesh(lv(new THREE.BoxGeometry(w, h, d), Y1 + 1), ms); m.position.set(x, Y1 - 0.3 + h / 2, z); group.add(m);
    walls.push(m); cut.push({ mesh: m, n: new THREE.Vector3(...n), c: new THREE.Vector3(x, Y2, z) });
  });
  // gables (the ridge runs along x, so the gable ends are the side walls)
  [[X1 + 0.08, 1], [X0 - 0.08, -1]].forEach(([x, s]) => {
    const g = new THREE.BufferGeometry(), p = [x, Y3, Z0, x, Y3, Z1, x, YR, 0], uv = [0, 0, 8 / 2.2, 0, 4 / 2.2, (YR - Y3) / 2.2];
    g.setAttribute("position", new THREE.Float32BufferAttribute(s > 0 ? p : [p[3], p[4], p[5], p[0], p[1], p[2], p[6], p[7], p[8]], 3)); g.setAttribute("uv", new THREE.Float32BufferAttribute(s > 0 ? uv : [uv[2], uv[3], uv[0], uv[1], uv[4], uv[5]], 2)); g.computeVertexNormals();
    const sm = mat("vinyl", [1, 1], { side: THREE.DoubleSide }); sm.map.repeat.set(1, 1); sideMats.push(sm);
    const m = new THREE.Mesh(lv(g, 7, 0), sm); group.add(m); cut.push({ mesh: m, n: new THREE.Vector3(s, 0, 0), c: new THREE.Vector3(x, 7.4, 0) });
  });
  // windows: glass and a frame, just proud of the siding
  const glass = liftable(new THREE.MeshStandardMaterial({ color: 0x9dbccb, roughness: 0.05, metalness: 0.75, emissive: 0x0d1a22, transparent: true, opacity: 0.92 }));
  const frame = liftable(new THREE.MeshStandardMaterial({ color: 0xeeeeea, roughness: 0.6, transparent: true }));
  WINDOWS.forEach(([plane, at, u, y, hw, hh]) => {
    const out = Math.sign(at) * 0.1, pos = plane === "z" ? [u, y, at + out] : [at + out, y, u], rot = plane === "z" ? 0 : Math.PI / 2;
    const f = mesh(new THREE.PlaneGeometry(hw * 2 + 0.16, hh * 2 + 0.16), frame, pos); f.rotation.y = rot + (at < 0 ? Math.PI : 0);
    const g2 = mesh(new THREE.PlaneGeometry(hw * 2, hh * 2), glass, [pos[0] + (plane === "x" ? Math.sign(at) * 0.01 : 0), y, pos[2] + (plane === "z" ? Math.sign(at) * 0.01 : 0)]); g2.rotation.y = f.rotation.y;
    const wall = cut.find((c) => (plane === "z" ? Math.sign(c.n.z) === Math.sign(at) : Math.sign(c.n.x) === Math.sign(at)) && Math.abs(plane === "z" ? c.n.z : c.n.x) > 0.5 && c.mesh.geometry.type === "BoxGeometry" && c.c.y > 0);
    if (wall) (wall.extra || (wall.extra = [])).push(f, g2);
  });
  // roof: two slopes with an overhang
  const roofs = [], OV = 0.6, SL = Math.atan(0.6), run = Math.abs(Z1) + OV, len = run / Math.cos(SL);
  [1, -1].forEach((s) => {
    const rm = mat("asphalt", [11 / 2, len / 2], { side: THREE.DoubleSide });
    const m = new THREE.Mesh(lv(new THREE.BoxGeometry(11.2, 0.08, len), 8, 0), rm);
    m.position.set(0, YR - 0.6 * run / 2 + 0.06, s * run / 2); m.rotation.x = s * SL; group.add(m);
    roofs.push(m); cut.push({ mesh: m, n: new THREE.Vector3(0, Math.cos(SL), s * Math.sin(SL)), c: new THREE.Vector3(0, 8, s * 2), roof: true });
  });

  const stuff = furnish(liftable, group);
  const site = [...ground, ...stuff.yard];
  group.traverse((o) => { if (o.isMesh) o.receiveShadow = true; });
  cut.forEach((c) => { c.mesh.castShadow = true; });

  /* ---------------- weather on the house */
  const N = 420, wpos = new Float32Array(N * 3), wvel = new Float32Array(N);
  const wgeo = new THREE.BufferGeometry(); wgeo.setAttribute("position", new THREE.BufferAttribute(wpos, 3));
  const wmat = new THREE.PointsMaterial({ color: 0xeaf2fa, size: 0.16, sizeAttenuation: true, transparent: true, opacity: 0.95, depthWrite: false });
  const weather = new THREE.Points(wgeo, wmat); weather.visible = false; weather.frustumCulled = false; group.add(weather);
  let wkind = null;
  const roofAt = (x, z) => (Math.abs(x) <= 5.6 && Math.abs(z) <= 4.6 ? YR - 0.6 * Math.abs(z) + 0.12 : 0);
  const spawn = (i, top) => { wpos[i * 3] = (rnd() - 0.5) * 16; wpos[i * 3 + 1] = top ? 10 + rnd() * 8 : rnd() * 18; wpos[i * 3 + 2] = (rnd() - 0.5) * 14; wvel[i] = 0; };
  for (let i = 0; i < N; i++) spawn(i, false);

  let on = false, cutaway = true, solid = 1;
  // "Both": the walls, floors and ceiling turn to glass so the pipes and wires show through them
  const fixed = new Set(); group.traverse((o) => { if (o.isMesh && o.material !== gm && !cut.some((c) => c.mesh === o)) fixed.add(o.material); });
  function setGlass(v) { solid = v ? 0.34 : 1; fixed.forEach((m) => { if (m.userData.full == null) m.userData.full = m.opacity; m.transparent = true; m.opacity = m.userData.full * solid; m.depthWrite = !v; }); }
  const tmp = new THREE.Vector3(); let dirty = true;
  function update(camera, target, dt, overview) {
    if (!on) return;
    // walls and slopes facing the camera fade out, the rest fade back in
    tmp.subVectors(camera.position, target).normalize();
    cut.forEach((c) => {
      const facing = cutaway && tmp.dot(c.n) > (c.roof ? 0.55 : 0.28);
      const ms = Array.isArray(c.mesh.material) ? c.mesh.material : [c.mesh.material];
      ms.forEach((m) => { const goal = facing ? 0.06 : solid; m.opacity += (goal - m.opacity) * Math.min(1, dt * 7); m.depthWrite = m.opacity > 0.6; });
      if (facing !== !!c.away) { c.away = facing; c.mesh.castShadow = !facing; dirty = true; }
      if (c.extra) c.extra.forEach((e) => { e.visible = !facing; });
    });
    // the furniture is only drawn when there is a way to see it, and the porch goes with the front wall
    const open = cut.some((c) => c.away) || solid < 1; stuff.indoor.forEach((m) => { m.visible = open; }); const front = cut.find((c) => c.n.z === 1 && c.c.y > 0); stuff.outdoor.forEach((m) => { m.visible = !(front && front.away); });
    // Open the site along with the walls so the basement and its equipment are visible.
    const showSite = !(overview && open);
    site.forEach(m => { m.visible = showSite; });
    if (!showSite) stuff.outdoor.forEach(m => { m.visible = false; });
    if (wkind) {
      const hail = wkind === "hail", fall = hail ? 11 : 22;
      for (let i = 0; i < N; i++) {
        const k = i * 3; wvel[i] += dt * (hail ? 6 : 12);
        wpos[k + 1] -= (fall + wvel[i]) * dt; if (!hail) wpos[k] += dt * 1.2;
        const floor = roofAt(wpos[k], wpos[k + 2]);
        if (wpos[k + 1] <= floor) { if (hail && floor > 0 && wvel[i] > 0) { wvel[i] = -9; wpos[k + 1] = floor + 0.05; } else spawn(i, true); }
      }
      wgeo.attributes.position.needsUpdate = true;
    }
  }
  function setRoof(id) { const k = id === "asphalt" || T[id] ? id : "asphalt"; roofs.forEach((m) => { const t = get(k).clone(); t.needsUpdate = true; t.repeat.copy(m.material.map.repeat); m.material.map.dispose(); m.material.map = t; m.material.metalness = k === "metal" ? 0.55 : 0; m.material.roughness = k === "metal" ? 0.4 : 0.85; m.material.needsUpdate = true; }); }
  function setSiding(id) { const k = SIDE_TEX[id] || "vinyl"; sideMats.forEach((m) => { const t = get(k).clone(); t.needsUpdate = true; t.repeat.copy(m.map.repeat); m.map.dispose(); m.map = t; m.metalness = k === "metalside" ? 0.45 : 0; m.roughness = k === "metalside" ? 0.45 : k === "brick" || k === "stucco" ? 0.95 : 0.8; m.needsUpdate = true; }); }
  function setWeather(kind) { wkind = kind || null; weather.visible = !!wkind; wmat.size = kind === "rain" ? 0.06 : 0.16; wmat.color.set(kind === "rain" ? 0x9fd0ff : 0xeaf2fa); }
  return {
    group, update, setGlass, setRoof, setSiding, setWeather,
    setOn(v) { on = !!v; group.visible = on; },
    setCutaway(v) { cutaway = !!v; },
    get on() { return on; }, get dirty() { const d = dirty; dirty = false; return d; },
    light(env) { group.traverse((o) => { if (o.isMesh) (Array.isArray(o.material) ? o.material : [o.material]).forEach((m) => { m.envMap = env; m.envMapIntensity = m.metalness > 0.5 ? 1 : 0.5; m.needsUpdate = true; }); }); }
  };
}
