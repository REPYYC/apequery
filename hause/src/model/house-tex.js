// The surfaces of the solid house. Each one is drawn in code twice, once for its colour and once for its height; the
// height becomes a normal map, so siding laps, shingle edges and mortar joints catch the light as real ones do.
// Nothing is downloaded. Sizes are in metres, so a brick is the size of a brick wherever it is used.
import * as THREE from "three";
import { explode, GAP } from "./kit.js";

const coarse = typeof matchMedia !== "undefined" && matchMedia("(pointer: coarse)").matches;
let seed = 11; export const rnd = () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; };
const canvas = (w, h = w) => { const c = document.createElement("canvas"); c.width = w; c.height = h; return c; };
function wrapTex(c, colour) { const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.anisotropy = coarse ? 4 : 12; if (colour) t.colorSpace = THREE.SRGBColorSpace; return t; }
function normals(c, k) {
  const n = c.width, src = c.getContext("2d").getImageData(0, 0, n, n).data, out = canvas(n), g = out.getContext("2d"), im = g.createImageData(n, n), d = im.data, m = n - 1;
  const H = new Float32Array(n * n), f = k / 255; for (let i = 0; i < H.length; i++) H[i] = src[i * 4] * f;
  for (let y = 0; y < n; y++) {
    const r = y * n, up = ((y - 1) & m) * n, dn = ((y + 1) & m) * n;
    for (let x = 0; x < n; x++) { const dx = H[r + ((x - 1) & m)] - H[r + ((x + 1) & m)], dy = H[dn + x] - H[up + x], l = 127.5 / Math.sqrt(dx * dx + dy * dy + 1), i = (r + x) * 4; d[i] = dx * l + 127.5; d[i + 1] = dy * l + 127.5; d[i + 2] = l + 127.5; d[i + 3] = 255; }
  }
  g.putImageData(im, 0, 0); return out;
}
// g paints the colour, h the height (white is high); both are n by n and must tile
const grey = (v, a = 1) => `rgba(${v | 0},${v | 0},${v | 0},${a})`;
const fill = (g, n, c) => { g.fillStyle = c; g.fillRect(0, 0, n, n); };
const grit = (g, n, count, a, v0, v1, s = 1.4) => { for (let i = 0; i < count; i++) { g.fillStyle = grey(v0 + rnd() * (v1 - v0), rnd() * a); g.fillRect(rnd() * n, rnd() * n, s + rnd() * s, s + rnd() * s); } };
const clouds = (g, n, count, r, col, a) => { for (let i = 0; i < count; i++) { const x = rnd() * n, y = rnd() * n, q = r * (0.5 + rnd()); for (const ox of [-n, 0, n]) for (const oy of [-n, 0, n]) { if (x + ox + q < 0 || x + ox - q > n || y + oy + q < 0 || y + oy - q > n) continue; const gr = g.createRadialGradient(x + ox, y + oy, 0, x + ox, y + oy, q); gr.addColorStop(0, `rgba(${col},${a * (0.4 + rnd() * 0.6)})`); gr.addColorStop(1, `rgba(${col},0)`); g.fillStyle = gr; g.fillRect(x + ox - q, y + oy - q, q * 2, q * 2); } } };
// long strokes that run the full width, for wood and brushed metal
const streaks = (g, n, count, v, a, wob = 3) => { for (let i = 0; i < count; i++) { g.strokeStyle = grey(v * (0.6 + rnd() * 0.4), a * rnd()); g.lineWidth = 0.5 + rnd() * 1.6; const y = rnd() * n, q = (rnd() - 0.5) * wob; g.beginPath(); g.moveTo(0, y); g.bezierCurveTo(n * 0.3, y + q, n * 0.7, y - q, n, y); g.stroke(); } };
const laps = (g, h, n, rows, base, gap = 0.06) => { const q = n / rows; for (let r = 0; r < rows; r++) { const y = r * q, a = h.createLinearGradient(0, y, 0, y + q); a.addColorStop(0, grey(40)); a.addColorStop(gap, grey(110)); a.addColorStop(0.93, grey(225)); a.addColorStop(1, grey(190)); h.fillStyle = a; h.fillRect(0, y, n, q + 1); const s = g.createLinearGradient(0, y, 0, y + q); s.addColorStop(0, "rgba(20,18,14,.62)"); s.addColorStop(gap, "rgba(20,18,14,.2)"); s.addColorStop(gap * 3.4, "rgba(0,0,0,0)"); s.addColorStop(0.95, "rgba(255,255,255,.05)"); s.addColorStop(1, "rgba(0,0,0,.14)"); g.fillStyle = base(r); g.fillRect(0, y, n, q + 1); g.fillStyle = s; g.fillRect(0, y, n, q + 1); } };

const DRAW = {
  vinyl: [(g, h, n) => { laps(g, h, n, 8, () => "#dad5c8"); streaks(h, n, 120, 120, 0.07); clouds(g, n, 14, n * 0.3, "120,105,80", 0.05); }, 3.2],
  fibre: [(g, h, n) => { laps(g, h, n, 7, () => `hsl(207,${14 + rnd() * 2}%,${34 + rnd() * 1.5}%)`); streaks(h, n, 420, 90, 0.2, 7); streaks(g, n, 260, 255, 0.05, 7); for (let r = 0; r < 7; r++) { const x = ((r * 0.618) % 1) * n, q = n / 7; g.fillStyle = "rgba(10,14,18,.5)"; g.fillRect(x, r * q, 2, q); h.fillStyle = "#333"; h.fillRect(x, r * q, 2, q); } }, 3.2],
  stucco: [(g, h, n) => { fill(g, n, "#d8cfbd"); fill(h, n, "#808080"); grit(h, n, n * 70, 0.55, 0, 255, 2); clouds(g, n, 40, n * 0.16, "110,95,70", 0.08); clouds(g, n, 30, n * 0.14, "255,250,235", 0.1); grit(g, n, n * 30, 0.1, 60, 255, 1.6); }, 2.1],
  brick: [(g, h, n) => { fill(g, n, "#b3aa9b"); fill(h, n, "#4a4a4a"); grit(g, n, n * 26, 0.25, 80, 220); const q = n / 16, w = n / 6; for (let r = 0; r < 16; r++) for (let c = 0; c < 7; c++) { const x = c * w + (r % 2 ? w / 2 : 0) - w / 2, l = 27 + rnd() * 13, k = (c === 6 ? 0 : c) * 31 + r; seed = 977 + k * 7919; const col = `hsl(${9 + rnd() * 9},${34 + rnd() * 16}%,${27 + rnd() * 12}%)`, hi = 175 + rnd() * 60; g.fillStyle = col; g.fillRect(x + 2.5, r * q + 2.5, w - 5, q - 5); h.fillStyle = grey(hi); h.fillRect(x + 3, r * q + 3, w - 6, q - 6); } grit(g, n, n * 60, 0.22, 20, 210); grit(h, n, n * 40, 0.25, 60, 255); }, 3],
  wood: [(g, h, n) => { laps(g, h, n, 8, () => `hsl(${22 + rnd() * 6},${42 + rnd() * 8}%,${31 + rnd() * 8}%)`); streaks(g, n, 620, 20, 0.28, 9); streaks(h, n, 380, 60, 0.3, 9); }, 3],
  metalside: [(g, h, n) => { fill(g, n, "#56636c"); const q = n / 8; for (let c = 0; c < 8; c++) { const a = h.createLinearGradient(c * q, 0, c * q + q, 0); [[0, 60], [0.18, 60], [0.3, 220], [0.68, 220], [0.8, 60], [1, 60]].forEach(([t, v]) => a.addColorStop(t, grey(v))); h.fillStyle = a; h.fillRect(c * q, 0, q + 1, n); g.fillStyle = "rgba(0,0,0,.22)"; g.fillRect(c * q + q * 0.78, 0, q * 0.1, n); } }, 5],
  asphalt: [(g, h, n) => { fill(g, n, "#3b3c3f"); const rows = 11, q = n / rows; for (let r = 0; r < rows; r++) { let x = -rnd() * 40; const y = r * q; g.fillStyle = "#2c2d30"; g.fillRect(0, y, n, q); h.fillStyle = grey(70); h.fillRect(0, y, n, q); while (x < n) { const w = n * (0.035 + rnd() * 0.075), hi = rnd() > 0.42, l = (hi ? 27 : 18) + rnd() * 9; for (const o of [0, n]) { g.fillStyle = `hsl(${205 + rnd() * 30},${3 + rnd() * 3}%,${l}%)`; g.fillRect(x - o, y, w, q); h.fillStyle = grey(hi ? 190 : 120); h.fillRect(x - o, y + 2, w, q - 2); } x += w; } const s = g.createLinearGradient(0, y, 0, y + q); s.addColorStop(0, "rgba(0,0,0,.72)"); s.addColorStop(0.16, "rgba(0,0,0,.2)"); s.addColorStop(0.4, "rgba(0,0,0,0)"); s.addColorStop(1, "rgba(255,255,255,.06)"); g.fillStyle = s; g.fillRect(0, y, n, q + 1); h.fillStyle = grey(0, 0.7); h.fillRect(0, y, n, 3); } grit(g, n, n * 170, 0.34, 30, 235, 0.9); grit(h, n, n * 60, 0.25, 30, 230, 1); }, 2.6],
  metal: [(g, h, n) => { fill(g, n, "#39434c"); fill(h, n, "#505050"); const q = n / 4; for (let c = 0; c < 4; c++) { h.fillStyle = "#fff"; h.fillRect(c * q, 0, n * 0.022, n); g.fillStyle = "rgba(255,255,255,.16)"; g.fillRect(c * q, 0, n * 0.012, n); g.fillStyle = "rgba(0,0,0,.35)"; g.fillRect(c * q + n * 0.022, 0, n * 0.02, n); } }, 4],
  tile: [(g, h, n) => { fill(g, n, "#5d2c1c"); const rows = 5, cols = 6, w = n / cols, q = n / rows; for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) { const x = c * w, y = r * q, a = h.createLinearGradient(x, 0, x + w, 0); [[0, 40], [0.25, 190], [0.5, 250], [0.75, 190], [1, 40]].forEach(([t, v]) => a.addColorStop(t, grey(v))); h.fillStyle = a; h.fillRect(x, y, w + 1, q); g.fillStyle = `hsl(${13 + rnd() * 9},${44 + rnd() * 12}%,${33 + rnd() * 10}%)`; g.fillRect(x + 1, y, w - 2, q); const s = g.createLinearGradient(0, y, 0, y + q); s.addColorStop(0, "rgba(0,0,0,.6)"); s.addColorStop(0.2, "rgba(0,0,0,0)"); g.fillStyle = s; g.fillRect(x, y, w, q); } grit(g, n, n * 30, 0.16, 20, 220); }, 6],
  shake: [(g, h, n) => { fill(g, n, "#2f241a"); fill(h, n, "#222"); const rows = 7, q = n / rows; for (let r = 0; r < rows; r++) { let x = 0; while (x < n - 6) { const w = Math.min(n - x, n * (0.05 + rnd() * 0.09)), y = r * q, j = rnd() * q * 0.08; g.fillStyle = `hsl(${26 + rnd() * 10},${16 + rnd() * 16}%,${29 + rnd() * 16}%)`; g.fillRect(x, y, w - 2, q - j); const a = h.createLinearGradient(0, y, 0, y + q); a.addColorStop(0, grey(60)); a.addColorStop(1, grey(190 + rnd() * 60)); h.fillStyle = a; h.fillRect(x, y, w - 2, q - j); for (let i = 0; i < 9; i++) { g.fillStyle = grey(10, 0.24 * rnd()); g.fillRect(x + rnd() * w, y, 1.4, q); } x += w; } const s = g.createLinearGradient(0, y0(r, q), 0, y0(r, q) + q); s.addColorStop(0, "rgba(0,0,0,.66)"); s.addColorStop(0.18, "rgba(0,0,0,0)"); g.fillStyle = s; g.fillRect(0, r * q, n, q); } }, 3.4],
  flat: [(g, h, n) => { fill(g, n, "#55585c"); fill(h, n, "#777"); grit(g, n, n * 120, 0.3, 40, 220, 1); grit(h, n, n * 50, 0.4, 0, 255, 1); h.fillStyle = "#aaa"; h.fillRect(0, 0, n * 0.05, n); g.fillStyle = "rgba(0,0,0,.3)"; g.fillRect(n * 0.05, 0, 3, n); }, 1.6],
  concrete: [(g, h, n) => { fill(g, n, "#c9c7c1"); fill(h, n, "#808080"); clouds(g, n, 46, n * 0.2, "90,86,78", 0.1); clouds(g, n, 30, n * 0.16, "255,255,250", 0.1); grit(g, n, n * 70, 0.16, 50, 255, 1); grit(h, n, n * 50, 0.3, 30, 230, 1.2); for (let i = 0; i < 26; i++) { const x = rnd() * n, y = rnd() * n, r = 0.6 + rnd() * 1.8; g.fillStyle = "rgba(60,56,50,.35)"; g.beginPath(); g.arc(x, y, r, 0, 7); g.fill(); h.fillStyle = "#222"; h.beginPath(); h.arc(x, y, r, 0, 7); h.fill(); } }, 1.5],
  road: [(g, h, n) => { fill(g, n, "#4c4d4e"); fill(h, n, "#777"); clouds(g, n, 30, n * 0.24, "25,25,26", 0.16); grit(g, n, n * 190, 0.5, 20, 210, 1.1); grit(h, n, n * 120, 0.5, 0, 255, 1.4); }, 2],
  plank: [(g, h, n) => { const rows = 12, q = n / rows; fill(h, n, "#999"); for (let r = 0; r < rows; r++) { const cut = rnd() * n; [[cut, n], [cut - n, n]].forEach(([x, w]) => { seed = 501 + r * 977; const col = `hsl(${31 + rnd() * 5},${34 + rnd() * 9}%,${50 + rnd() * 11}%)`; g.fillStyle = col; g.fillRect(x, r * q, w, q); }); g.fillStyle = "rgba(40,24,10,.55)"; g.fillRect(0, r * q, n, 1.6); g.fillRect(cut, r * q, 2, q); h.fillStyle = "#222"; h.fillRect(0, r * q, n, 2); h.fillRect(cut, r * q, 2, q); seed = 99 + r * 31; } streaks(g, n, 520, 40, 0.2, 6); streaks(h, n, 200, 90, 0.12, 6); }, 1.2],
  grain: [(g, h, n) => { fill(g, n, "#f4efe6"); fill(h, n, "#999"); streaks(g, n, 560, 90, 0.26, 16); clouds(g, n, 14, n * 0.2, "120,90,50", 0.12); streaks(h, n, 300, 60, 0.3, 16); for (let i = 0; i < 2; i++) { const x = (0.25 + 0.5 * i) * n, y = (0.3 + 0.37 * i) * n; for (let r = 7; r > 0; r--) { g.strokeStyle = "rgba(90,60,30,.16)"; g.beginPath(); g.ellipse(x, y, r * 5, r * 2, 0, 0, 7); g.stroke(); } } }, 0.9],
  fabric: [(g, h, n) => { fill(g, n, "#ededed"); fill(h, n, "#666"); const q = n / 64; for (let y = 0; y < 64; y++) for (let x = 0; x < 64; x++) { const o = (x + y) % 2; h.fillStyle = grey(o ? 205 : 120); h.fillRect(x * q, y * q, q - 1, q - 1); g.fillStyle = grey(205 + rnd() * 50, 0.7); g.fillRect(x * q, y * q, q, q); } }, 1.4],
  carpet: [(g, h, n) => { fill(g, n, "#e6e6e6"); fill(h, n, "#777"); grit(g, n, n * 220, 0.5, 130, 255, 1.4); grit(h, n, n * 180, 0.7, 0, 255, 1.6); clouds(g, n, 18, n * 0.22, "120,110,100", 0.1); }, 1.6],
  plaster: [(g, h, n) => { fill(g, n, "#fbfaf6"); fill(h, n, "#808080"); grit(h, n, n * 50, 0.14, 0, 255, 2.4); }, 0.7],
  tiles: [(g, h, n) => { fill(g, n, "#b6b9b6"); fill(h, n, "#333"); const q = n / 4; for (let r = 0; r < 4; r++) for (let c = 0; c < 4; c++) { g.fillStyle = `hsl(150,4%,${84 + rnd() * 7}%)`; g.fillRect(c * q + 2, r * q + 2, q - 4, q - 4); h.fillStyle = "#ccc"; h.fillRect(c * q + 3, r * q + 3, q - 6, q - 6); } clouds(g, n, 26, n * 0.15, "150,150,150", 0.12); }, 1.8],
  marble: [(g, h, n) => { fill(g, n, "#f6f4ef"); fill(h, n, "#888"); clouds(g, n, 20, n * 0.25, "190,188,184", 0.25); for (let i = 0; i < 9; i++) { let x = rnd() * n, y = rnd() * n; g.strokeStyle = `rgba(120,118,114,${0.1 + rnd() * 0.22})`; g.lineWidth = 0.6 + rnd() * 1.8; g.beginPath(); g.moveTo(x, y); for (let k = 0; k < 7; k++) { x += (rnd() - 0.3) * n * 0.16; y += (rnd() - 0.5) * n * 0.16; g.lineTo(x, y); } g.stroke(); } }, 0.1],
  brushed: [(g, h, n) => { fill(g, n, "#e9ebec"); fill(h, n, "#888"); streaks(g, n, 700, 120, 0.16, 0); streaks(h, n, 500, 40, 0.25, 0); }, 0.5],
  sheet: [(g, h, n) => { fill(g, n, "#dfe3e4"); fill(h, n, "#888"); clouds(g, n, 60, n * 0.1, "150,158,162", 0.28); clouds(g, n, 50, n * 0.08, "255,255,255", 0.35); h.fillStyle = "#eee"; h.fillRect(0, 0, n * 0.02, n); g.fillStyle = "rgba(0,0,0,.25)"; g.fillRect(n * 0.02, 0, 2, n); }, 1.6],
  osb: [(g, h, n) => { fill(g, n, "#c39a5f"); fill(h, n, "#777"); for (let i = 0; i < n * 2.2; i++) { const x = rnd() * n, y = rnd() * n, a = rnd() * 3.2, w = 14 + rnd() * 38, t = 4 + rnd() * 9, l = 46 + rnd() * 24, v = 80 + rnd() * 150; for (const [c, s] of [[g, `hsl(${32 + rnd() * 8},${40 + rnd() * 14}%,${l}%)`], [h, grey(v)]]) { c.save(); c.translate(x, y); c.rotate(a); c.fillStyle = s; c.globalAlpha = 0.72; c.fillRect(-w / 2, -t / 2, w, t); c.restore(); } } }, 1.1],
  wrap: [(g, h, n) => { fill(g, n, "#eef1f0"); fill(h, n, "#808080"); clouds(h, n, 60, n * 0.1, "255,255,255", 0.3); clouds(h, n, 60, n * 0.1, "0,0,0", 0.3); g.fillStyle = "rgba(60,110,90,.5)"; for (let r = 0; r < 3; r++) for (let c = 0; c < 2; c++) { const x = n * (0.14 + c * 0.5 + (r % 2) * 0.2), y = n * (0.17 + r * 0.33); g.beginPath(); g.moveTo(x, y + n * 0.05); g.lineTo(x + n * 0.05, y); g.lineTo(x + n * 0.1, y + n * 0.05); g.lineTo(x + n * 0.085, y + n * 0.05); g.lineTo(x + n * 0.085, y + n * 0.09); g.lineTo(x + n * 0.015, y + n * 0.09); g.lineTo(x + n * 0.015, y + n * 0.05); g.fill(); } }, 1.6],
  fluff: [(g, h, n) => { fill(g, n, "#f1eeee"); fill(h, n, "#777"); clouds(g, n, 120, n * 0.07, "150,120,120", 0.3); clouds(g, n, 120, n * 0.06, "255,255,255", 0.5); clouds(h, n, 160, n * 0.07, "0,0,0", 0.55); clouds(h, n, 160, n * 0.06, "255,255,255", 0.6); }, 5],
  grass: [(g, h, n) => { fill(g, n, "#4c6a2c"); fill(h, n, "#333"); clouds(g, n, 40, n * 0.2, "120,140,60", 0.16); clouds(g, n, 30, n * 0.16, "30,50,20", 0.2); for (let i = 0; i < n * 34; i++) { const x = rnd() * n, y = rnd() * n, l = 5 + rnd() * 9, a = rnd() * 6.3, v = 60 + rnd() * 195; g.strokeStyle = `hsla(${72 + rnd() * 30},${34 + rnd() * 20}%,${20 + rnd() * 30}%,.8)`; h.strokeStyle = grey(v, 0.8); for (const c of [g, h]) { c.lineWidth = 1 + (v % 1); c.beginPath(); c.moveTo(x, y); c.lineTo(x + Math.cos(a) * l, y + Math.sin(a) * l); c.stroke(); } } }, 2.4],
  mulch: [(g, h, n) => { fill(g, n, "#33231a"); fill(h, n, "#222"); for (let i = 0; i < n * 7; i++) { const a = rnd() * 6.3, x = rnd() * n, y = rnd() * n, w = 6 + rnd() * 20; for (const [c, s] of [[g, `hsl(${20 + rnd() * 10},${26 + rnd() * 14}%,${14 + rnd() * 20}%)`], [h, grey(60 + rnd() * 190)]]) { c.save(); c.translate(x, y); c.rotate(a); c.fillStyle = s; c.fillRect(0, 0, w, 2 + w * 0.13); c.restore(); } } }, 4],
  gravel: [(g, h, n) => { fill(g, n, "#6d6862"); fill(h, n, "#222"); for (let i = 0; i < n * 5; i++) { const x = rnd() * n, y = rnd() * n, r = 3 + rnd() * 9; for (const [c, s] of [[g, `hsl(${30 + rnd() * 20},${4 + rnd() * 8}%,${42 + rnd() * 32}%)`], [h, grey(110 + rnd() * 145)]]) { c.fillStyle = s; c.beginPath(); c.ellipse(x, y, r, r * 0.72, rnd() * 3, 0, 7); c.fill(); } } }, 4],
  soil: [(g, h, n) => { const a = g.createLinearGradient(0, 0, 0, n); [[0, "#2f2117"], [0.1, "#37281b"], [0.17, "#6f5236"], [0.5, "#7d6144"], [0.62, "#8d7455"], [1, "#9a8364"]].forEach(([t, c]) => a.addColorStop(t, c)); g.fillStyle = a; g.fillRect(0, 0, n, n); fill(h, n, "#777"); clouds(g, n, 80, n * 0.1, "40,26,14", 0.24); clouds(h, n, 120, n * 0.07, "0,0,0", 0.4); grit(g, n, n * 90, 0.3, 20, 230, 1.4); grit(h, n, n * 60, 0.5, 0, 255, 2); for (let i = 0; i < 70; i++) { const x = rnd() * n, y = n * (0.2 + rnd() * 0.8), r = 2 + rnd() * 8; g.fillStyle = `hsl(32,10%,${40 + rnd() * 26}%)`; h.fillStyle = "#eee"; for (const c of [g, h]) { c.beginPath(); c.ellipse(x, y, r, r * 0.7, rnd() * 3, 0, 7); c.fill(); } } }, 2.6],
  bark: [(g, h, n) => { fill(g, n, "#5a4a3c"); fill(h, n, "#555"); for (let i = 0; i < 240; i++) { const x = rnd() * n, w = 2 + rnd() * 8, y = rnd() * n, l = n * (0.1 + rnd() * 0.3); g.fillStyle = `hsl(28,${12 + rnd() * 10}%,${20 + rnd() * 22}%)`; g.fillRect(x, y, w, l); h.fillStyle = grey(rnd() * 255); h.fillRect(x, y, w, l); } }, 4],
  stone: [(g, h, n) => { fill(g, n, "#77726a"); fill(h, n, "#1c1c1c"); const rows = 9, q = n / rows; for (let r = 0; r < rows; r++) { let x = 0; while (x < n - 8) { const w = Math.min(n - x, n * (0.09 + rnd() * 0.2)), l = 44 + rnd() * 24; g.fillStyle = `hsl(${28 + rnd() * 24},${5 + rnd() * 9}%,${l}%)`; g.fillRect(x + 2, r * q + 2, w - 4, q - 4); h.fillStyle = grey(130 + rnd() * 125); h.fillRect(x + 2, r * q + 2, w - 4, q - 4); x += w; } } clouds(g, n, 70, n * 0.07, "50,44,38", 0.16); grit(g, n, n * 60, 0.22, 20, 240); clouds(h, n, 60, n * 0.05, "0,0,0", 0.25); }, 4.4]
};
const y0 = (r, q) => r * q;
const made = {};
// Painting them all takes over a second, so each starts as a plain colour and they are painted one at a time between
// frames. ready.fn is told after each one.
export const ready = { fn: null, left: 0 }; const queue = [];
function paintNext() {
  const t0 = performance.now(); while (queue.length && performance.now() - t0 < 45) queue.shift()(); ready.left = queue.length; if (ready.fn) ready.fn(); if (queue.length) setTimeout(paintNext, 12);
}
export function surface(name) {
  if (made[name]) return made[name]; const [draw, k, base] = DRAW[name], n = coarse ? 256 : 512, blank = (col) => { const q = canvas(4); fill(q.getContext("2d"), 4, col); return q; };
  const t = (made[name] = { map: wrapTex(blank(base || (String(draw).match(/#[0-9a-f]{6}/i) || ["#a39c90"])[0]), true), normalMap: wrapTex(blank("#8080ff")) }); t.map.userData.copies = []; t.normalMap.userData.copies = [];
  queue.push(() => {
    const c = canvas(n), h = canvas(n), keep = seed; seed = 1000 + [...name].reduce((a, q) => a * 31 + q.charCodeAt(0), 7) % 99991; draw(c.getContext("2d"), h.getContext("2d", { willReadFrequently: true }), n); seed = keep;
    for (const [x, img] of [[t.map, c], [t.normalMap, normals(h, k * (coarse ? 0.55 : 1))]]) { x.image = img; for (const q of [x, ...x.userData.copies]) { q.dispose(); q.needsUpdate = true; } }
  });
  ready.left = queue.length; if (queue.length === 1) setTimeout(paintNext, 30); return t;
}

// a cluster of leaves on a clear card
let leafT = null;
export function leaves() {
  if (leafT) return leafT; const n = 256, c = canvas(n), g = c.getContext("2d"); g.fillStyle = "rgba(74,98,42,.012)"; g.fillRect(0, 0, n, n); seed = 4242;
  for (let i = 0; i < 74; i++) { const a = rnd() * 6.3, r = Math.sqrt(rnd()) * n * 0.39, x = n / 2 + Math.cos(a) * r, y = n / 2 + Math.sin(a) * r, l = 14 + rnd() * 14, w = l * (0.42 + rnd() * 0.14); g.save(); g.translate(x, y); g.rotate(a + (rnd() - 0.5) * 2); g.fillStyle = `hsl(${78 + rnd() * 26},${30 + rnd() * 18}%,${24 + rnd() * 26}%)`; g.beginPath(); g.moveTo(-l, 0); g.quadraticCurveTo(0, -w, l, 0); g.quadraticCurveTo(0, w, -l, 0); g.fill(); g.strokeStyle = "rgba(220,235,160,.25)"; g.beginPath(); g.moveTo(-l, 0); g.lineTo(l, 0); g.stroke(); g.restore(); }
  leafT = new THREE.CanvasTexture(c); leafT.colorSpace = THREE.SRGBColorSpace; leafT.anisotropy = 4; return leafT;
}

// leaf cards carry their own colour and face outward from the middle of the crown, so a tree is round in the light
export function leafMaterial() { const m = new THREE.MeshStandardMaterial({ map: leaves(), vertexColors: true, roughness: 0.85, alphaTest: 0.42, side: THREE.DoubleSide }); return dress(m, 0.2); }
export function glassMaterial() { return dress(new THREE.MeshStandardMaterial({ color: 0x93a8b3, roughness: 0.03, metalness: 0.92, transparent: true, opacity: 0.5, envMapIntensity: 1 }), 0); }
// name: [surface, its size in metres, tint, roughness, metalness, relief, more]
export const MATS = {
  siding: ["vinyl", 1.2, 0xffffff, 0.58, 0, 1], roof: ["asphalt", 1.6, 0xffffff, 0.94, 0, 1.3], conc: ["concrete", 2.2, 0xffffff, 0.92, 0, 0.9], parge: ["concrete", 2.6, 0xb7b4ad, 0.95, 0, 1], road: ["road", 2.2, 0xd6d6d4, 0.96, 0, 1],
  plaster: ["plaster", 1.4, 0xf3efe6, 0.94, 0, 0.5], cap: [null, 1, 0x3a3d3f, 0.9], floor: ["plank", 1.9, 0xffffff, 0.42, 0, 0.6], tileF: ["tiles", 1.2, 0xffffff, 0.25, 0, 0.7], rug: ["carpet", 0.8, 0xcfc2ae, 1, 0, 1], rug2: ["carpet", 0.8, 0x94a6a4, 1, 0, 1], carpet: ["carpet", 1, 0xbdb4a6, 1, 0, 1],
  oak: ["grain", 1.1, 0xc79a61, 0.5, 0, 0.5], walnut: ["grain", 1.1, 0x754c31, 0.45, 0, 0.5], stud: ["grain", 0.9, 0xdcb983, 0.85, 0, 0.7], cedar: ["grain", 1, 0xa87850, 0.85, 0, 1.2], deck: ["grain", 1, 0x9a7455, 0.8, 0, 1], osb: ["osb", 1.2, 0xffffff, 0.9, 0, 0.7], ply: ["grain", 1.6, 0xd9b67e, 0.85, 0, 0.5], wrap: ["wrap", 1.1, 0xffffff, 0.5, 0, 0.8], felt: ["flat", 1, 0x6d6f73, 0.95, 0, 0.6], ice: ["flat", 1, 0x2f3236, 0.6, 0, 0.3], insul: ["fluff", 0.7, 0xeeb0ab, 1, 0, 1.2], blown: ["fluff", 0.5, 0xe9e4d8, 1, 0, 1.4],
  sage: ["grain", 1.4, 0x6c7f72, 0.45, 0, 0.12], stone: ["marble", 1.4, 0xffffff, 0.16, 0, 0], steel: ["brushed", 0.35, 0xd2d6d8, 0.3, 0.88, 0.12], duct: ["sheet", 0.8, 0xc7cdd0, 0.38, 0.85, 0.7], black: [null, 1, 0x17191b, 0.28], iron: [null, 1, 0x26282a, 0.55, 0.3], white: [null, 1, 0xf7f7f4, 0.16], grey: [null, 1, 0x8b9296, 0.5, 0.3],
  linen: ["fabric", 0.35, 0xe6dece, 0.95, 0, 0.9], sofa: ["fabric", 0.35, 0x7f9196, 0.95, 0, 0.9], rust: ["fabric", 0.35, 0xb56a49, 0.95, 0, 0.9], navy: ["fabric", 0.35, 0x3b5268, 0.95, 0, 0.9], curtain: ["fabric", 0.4, 0xf1ece2, 1, 0, 0.6, { side: THREE.DoubleSide }],
  pot: ["concrete", 0.6, 0xc58d6a, 0.85, 0, 0.6], trim: ["plaster", 1, 0xf4f3ee, 0.5, 0, 0.1], blackf: [null, 1, 0x1c1f21, 0.42], door: ["grain", 1, 0x24483f, 0.38, 0, 0.5], brass: [null, 1, 0xc9ad72, 0.28, 0.95], glow: [null, 1, 0xffe9c4, 0.6, 0, 0, { emissive: 0xffc677, emissiveIntensity: 1.5 }], led: [null, 1, 0xd6ff8a, 0.5, 0, 0, { emissive: 0x9be83a, emissiveIntensity: 1.2 }], flame: [null, 1, 0xffa24a, 0.6, 0, 0, { emissive: 0xff7a1e, emissiveIntensity: 1.8 }], water: [null, 1, 0x7fb4c4, 0.04],
  grass: ["grass", 2.6, 0xffffff, 1, 0, 1.1], mulch: ["mulch", 1.1, 0xffffff, 1, 0, 1.2], gravel: ["gravel", 1, 0xffffff, 1, 0, 1.2], soil: ["soil", 3.3, 0xffffff, 1, 0, 1], bark: ["bark", 0.9, 0xffffff, 1, 0, 1.2], facing: ["stone", 1.3, 0xffffff, 0.92, 0, 1.2], brickw: ["brick", 1.2, 0xffffff, 0.92, 0, 1],
  nA: ["vinyl", 1.2, 0xa9b6bb, 0.7, 0, 1], nB: ["vinyl", 1.2, 0xe6dfd0, 0.7, 0, 1], nC: ["wood", 1.2, 0xc9b6a2, 0.8, 0, 1], nroof: ["asphalt", 1.6, 0xffffff, 0.95, 0, 1],
  gdn: [null, 1, 0x3c6b41, 0.6], gmet: [null, 1, 0xaab0ae, 0.55, 0.2], ridge: ["road", 1, 0x9a9b9f, 0.95, 0, 0.9],
  paint: [null, 1, 0x5d7281, 0.22, 0.55], tire: [null, 1, 0x141516, 0.9], carglass: [null, 1, 0x0c1114, 0.04, 0.2], red: [null, 1, 0xb3261f, 0.35], green: [null, 1, 0x2c4b3a, 0.5, 0.1], solar: [null, 1, 0x0d1a33, 0.1, 0.35],
  // pipes, ducts and wires, in the colours they have in a real house
  pexc: [null, 1, 0x2f7fd0, 0.35], pexh: [null, 1, 0xd23b2e, 0.35], copper: [null, 1, 0xc77a4d, 0.3, 0.9], abs: [null, 1, 0x1f2122, 0.5], pvc: [null, 1, 0xf0f0ec, 0.4], gas: [null, 1, 0xe3b72a, 0.45, 0.1], cable: [null, 1, 0xeee6c8, 0.6], galv: ["sheet", 0.5, 0xb9bfc1, 0.45, 0.8, 0.4]
};
export const GRAIN = new Set(["oak", "walnut", "stud", "cedar", "deck", "ply", "door", "steel", "sage"]);

// one clock-free shader change for every surface: the storey lift, a slow patchiness so nothing looks stamped out, and
// the soft darkening near the ground and under the eaves that stands in until the full light has been worked out
export const shade = { ao: { value: 1 } };
export function dress(m, patch = 0.1, wall = false) {
  m.onBeforeCompile = (sh) => {
    sh.uniforms.uExplode = explode; sh.uniforms.uAo = shade.ao;
    sh.vertexShader = sh.vertexShader.replace("#include <common>", "#include <common>\nattribute float aLv; uniform float uExplode; varying vec3 vW;").replace("#include <begin_vertex>", `#include <begin_vertex>\nvW = (modelMatrix * vec4(transformed, 1.0)).xyz; transformed.y += uExplode * ${GAP.toFixed(2)} * aLv;`);
    sh.fragmentShader = sh.fragmentShader.replace("#include <common>", `#include <common>\nvarying vec3 vW; uniform float uAo;
      float h3(vec3 p){ p = fract(p * 0.3183099 + 0.1); p *= 17.0; return fract(p.x * p.y * p.z * (p.x + p.y + p.z)); }
      float n3(vec3 x){ vec3 i = floor(x), f = fract(x); f = f * f * (3.0 - 2.0 * f); return mix(mix(mix(h3(i), h3(i + vec3(1,0,0)), f.x), mix(h3(i + vec3(0,1,0)), h3(i + vec3(1,1,0)), f.x), f.y), mix(mix(h3(i + vec3(0,0,1)), h3(i + vec3(1,0,1)), f.x), mix(h3(i + vec3(0,1,1)), h3(i + vec3(1,1,1)), f.x), f.y), f.z); }`)
      .replace("#include <map_fragment>", `#include <map_fragment>
      diffuseColor.rgb *= 1.0 + ${patch.toFixed(3)} * ((n3(vW * 0.7) - 0.5) * 1.3 + (n3(vW * 2.6) - 0.5) * 0.7);
      ${wall ? "float aoK = mix(0.66, 1.0, smoothstep(-0.1, 1.1, vW.y)) * mix(0.6, 1.0, smoothstep(0.0, 0.8, 6.15 - vW.y)); diffuseColor.rgb *= mix(1.0, aoK, uAo); diffuseColor.rgb *= mix(vec3(0.84, 0.8, 0.74), vec3(1.0), smoothstep(0.1, 0.75, vW.y + 0.25 * n3(vW * 3.0)));" : ""}`);
  };
  m.customProgramCacheKey = () => "house" + patch + wall; return m;
}
const patchOf = { grass: 0.5, roof: 0.22, siding: 0.05, conc: 0.16, parge: 0.2, road: 0.22, mulch: 0.3, soil: 0.25, brickw: 0.14, facing: 0.12, floor: 0.08, cedar: 0.3, deck: 0.2, white: 0, black: 0, steel: 0.03, glow: 0, led: 0, paint: 0, stone: 0.02, plaster: 0.02, trim: 0.03, solar: 0 };
export function material(name) {
  const [s, size, color, roughness, metalness = 0, relief = 0, more = {}] = MATS[name], m = new THREE.MeshStandardMaterial({ color, roughness, metalness, ...more });
  if (s) applySurface(m, s, size, relief);
  return dress(m, patchOf[name] == null ? 0.06 : patchOf[name], name === "siding");
}
export function applySurface(m, s, size, relief) { const t = surface(s); for (const k of ["map", "normalMap"]) { const q = t[k].clone(); q.userData = {}; t[k].userData.copies.push(q); q.repeat.set(1 / size, 1 / size); q.needsUpdate = true; m[k] = q; } m.normalScale = new THREE.Vector2(relief, relief); m.needsUpdate = true; }

/* ------------------------------------------------------------------ the afternoon sky, and what windows reflect */
const SKY = `varying vec3 vD; uniform float uTrees; uniform vec3 uSun;
  float h(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
  float n(vec2 x){ vec2 i = floor(x), f = fract(x); f = f * f * (3.0 - 2.0 * f); return mix(mix(h(i), h(i + vec2(1,0)), f.x), mix(h(i + vec2(0,1)), h(i + vec2(1,1)), f.x), f.y); }
  float fb(vec2 p){ float a = 0.5, s = 0.0; for (int i = 0; i < 5; i++) { s += a * n(p); p = p * 2.03 + 7.1; a *= 0.5; } return s; }
  void main(){ vec3 d = normalize(vD); float y = max(d.y, 0.0), s = max(dot(d, normalize(uSun)), 0.0);
    vec3 c = mix(vec3(0.86, 0.82, 0.74), vec3(0.47, 0.64, 0.82), smoothstep(0.0, 0.2, y)); c = mix(c, vec3(0.17, 0.35, 0.62), smoothstep(0.12, 0.85, y));
    c += vec3(1.0, 0.72, 0.42) * (pow(s, 6.0) * 0.25 + pow(s, 60.0) * 0.6);
    vec2 q = d.xz / (d.y + 0.12); float k = smoothstep(0.5, 0.82, fb(q * 1.1 + 3.0)) * smoothstep(0.01, 0.16, d.y); c = mix(c, mix(vec3(0.8, 0.8, 0.83), vec3(1.0, 0.95, 0.88), fb(q * 2.0)), k * 0.75);
    if (uTrees > 0.5) { float t = 0.05 + 0.07 * fb(vec2(atan(d.z, d.x) * 9.0, 1.0)); c = mix(c, vec3(0.07, 0.09, 0.05) * (0.7 + fb(d.xz * 20.0)), smoothstep(t, t - 0.015, d.y)); c = mix(c, vec3(0.16, 0.19, 0.1), smoothstep(-0.03, -0.12, d.y)); }
    // indoors: pale walls, a bright window to one side and a warm floor, so metal looks like metal
    if (uTrees > 1.5) { c = mix(vec3(0.62, 0.61, 0.59), vec3(0.95, 0.95, 0.94), smoothstep(-0.1, 0.9, d.y)); c = mix(c, vec3(0.42, 0.37, 0.32), smoothstep(0.02, -0.25, d.y)); c += vec3(0.9, 0.95, 1.0) * smoothstep(0.24, 0.16, abs(d.y - 0.28)) * smoothstep(0.3, 0.7, sin(atan(d.z, d.x) * 3.0)); c *= 0.72; }
    gl_FragColor = vec4(c * (uTrees > 0.5 ? 1.5 : 1.0), 1.0);
    #include <tonemapping_fragment>
    #include <colorspace_fragment> }`;
export const SUN = [-10.5, 13, 15];
export function skyDome(trees) { const m = new THREE.Mesh(new THREE.SphereGeometry(160, 48, 24), new THREE.ShaderMaterial({ side: THREE.BackSide, depthWrite: false, uniforms: { uTrees: { value: +trees }, uSun: { value: new THREE.Vector3(...SUN) } }, vertexShader: "varying vec3 vD; void main(){ vD = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }", fragmentShader: SKY })); m.frustumCulled = false; m.renderOrder = -10; return m; }
const envs = {};
export function skyLight(renderer, indoors) { const k = indoors ? 2 : 1; if (envs[k]) return envs[k]; const g = new THREE.PMREMGenerator(renderer), s = new THREE.Scene(), d = skyDome(k); s.add(d); envs[k] = g.fromScene(s, 0.01, 0.1, 400).texture; g.dispose(); d.geometry.dispose(); d.material.dispose(); return envs[k]; }
