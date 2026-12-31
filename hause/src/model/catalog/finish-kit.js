// Finished kitchen and bathroom pieces, shared by every view that can be closed up. Layers: 1 doors and fronts,
// 2 cabinets, counters and fixtures, 3 walls and floor. s is the size of 20 cm in the units of the view.
export const KITCHEN_STOPS = ["Finished", "Fronts off", "Cabinets off", "See inside"];

// a door or drawer front with a raised frame and a handle; pull: "v" upright bar, "h" level bar
export function front(f, x, y, z, w, h, { s = 1, pull = "h", side = 1, mat = "door", name = "Cabinet door", layer = 1, ...o } = {}) {
  const g = 0.05 * s, t = 0.09 * s, r = Math.min(0.32 * s, h * 0.24, w * 0.26), W = w - g, H = h - g, q = { slide: [0, 0, 1.8 * s], name, ...o };
  f.box(layer, [x, y, z + t / 2], [W, H, t], mat, q);
  if (h > 0.9 * s) { const zz = z + t + 0.025 * s, d = 0.05 * s; f.box(layer, [x - W / 2 + r / 2, y, zz], [r, H, d], mat, q); f.box(layer, [x + W / 2 - r / 2, y, zz], [r, H, d], mat, q); f.box(layer, [x, y + H / 2 - r / 2, zz], [W - 2 * r, r, d], mat, q); f.box(layer, [x, y - H / 2 + r / 2, zz], [W - 2 * r, r, d], mat, q); }
  const hz = z + t + 0.2 * s;
  if (pull === "h") f.cyl(layer, [x, y + (h > 0.9 * s ? H / 2 - r / 2 : 0), hz], 0.035 * s, Math.min(W * 0.5, 0.9 * s), "brass", { ...q, axis: "x", seg: 10 });
  if (pull === "v") f.cyl(layer, [x + side * (W / 2 - r / 2), y + (o.low ? -1 : 1) * H * 0.22, hz], 0.035 * s, Math.min(H * 0.3, 0.9 * s), "brass", { ...q, seg: 10 });
}
// a cabinet: thin sides you can look into once its doors are off. n doors, with a drawer above them if asked
export function cabinet(f, { x, w, y0, y1, z0, z1, n = 2, drawer = false, kick = true, s = 1, name = "Cabinet", upper = false, back = true }) {
  const t = 0.09 * s, k = kick ? 0.5 * s : 0, h = y1 - y0 - k, m = y0 + k + h / 2, d = z1 - z0, zm = (z0 + z1) / 2, o = { name };
  for (const e of [-1, 1]) { f.box(2, [x + e * (w / 2 - t / 2), m, zm], [t, h, d], "door", o); f.box(2, [x + e * (w / 2 - t * 1.05), m, zm], [0.02 * s, h - 2 * t, d - 0.1 * s], "inside", o); }
  f.box(2, [x, y0 + k + t / 2, zm], [w - 2 * t, t, d], "oak", o); if (upper) { f.box(2, [x, y1 - t / 2, zm], [w - 2 * t, t, d], "oak", o); f.box(2, [x, m, zm - 0.05 * s], [w - 2 * t, t, d * 0.85], "oak", o); } if (back && upper) f.box(2, [x, m, z0 + t / 2], [w - 2 * t, h, t], "inside", o);
  if (kick) f.box(2, [x, y0 + k / 2, z1 - 0.45 * s], [w, k, 0.08 * s], "dark", { name: "Toe kick" });
  const dh = drawer ? Math.min(0.95 * s, h * 0.26) : 0, wd = w / n;
  if (drawer) for (let i = 0; i < n; i++) front(f, x - w / 2 + wd * (i + 0.5), y1 - dh / 2, z1, wd, dh, { s, name: "Drawer" });
  for (let i = 0; i < n; i++) front(f, x - w / 2 + wd * (i + 0.5), y0 + k + (h - dh) / 2, z1, wd, h - dh, { s, pull: "v", side: n === 1 ? 1 : i % 2 ? -1 : 1, low: upper });
}
export function counter(f, x0, x1, y, z0, z1, { s = 1, hole = null } = {}) {
  const t = 0.2 * s, o = { name: "Countertop" }, b = (a, c, d, e) => c > a && e > d && f.box(2, [(a + c) / 2, y, (d + e) / 2], [c - a, t, e - d], "quartz", o);
  if (!hole) return b(x0, x1, z0, z1); const [a, c, d, e] = hole; b(x0, a, z0, z1); b(c, x1, z0, z1); b(a, c, z0, d); b(a, c, e, z1);
}
// a counter hole's sink, with its tap
export function sink(f, x, y, z, w, d, { s = 1, name = "Sink", part, go, mat = "steel" } = {}) {
  const h = 0.95 * s, t = 0.05 * s, o = { name, part, go }; f.box(2, [x, y - h, z], [w, t, d], mat, o);
  for (const e of [-1, 1]) { f.box(2, [x + e * w / 2, y - h / 2, z], [t, h, d], mat, o); f.box(2, [x, y - h / 2, z + e * d / 2], [w, h, t], mat, o); } f.cyl(2, [x, y - h + 0.04 * s, z], 0.17 * s, 0.03 * s, "chrome", o);
}
export function tap(f, x, y, z, { s = 1, h = 1.5, reach = 0.95 } = {}) {
  const o = { name: "Tap" }; f.cyl(2, [x, y + 0.06 * s, z], 0.17 * s, 0.12 * s, "chrome", o); f.cyl(2, [x, y + h * s / 2, z], 0.07 * s, h * s, "chrome", o); f.cyl(2, [x, y + h * s, z + reach * s / 2], 0.065 * s, reach * s, "chrome", { ...o, axis: "z" }); f.cyl(2, [x, y + (h - 0.14) * s, z + reach * s], 0.065 * s, 0.3 * s, "chrome", o); f.box(2, [x + 0.2 * s, y + 0.4 * s, z], [0.3 * s, 0.06 * s, 0.06 * s], "chrome", o);
}
export function outlet(f, x, y, z, s = 1, name = "Counter outlet") { f.box(3, [x, y, z], [0.36 * s, 0.58 * s, 0.05 * s], "white", { name }); for (const e of [-1, 1]) f.box(3, [x, y + e * 0.13 * s, z + 0.03 * s], [0.16 * s, 0.12 * s, 0.02 * s], "gap", { name }); }
export function windowOn(f, x, y, z, w, h, s = 1) {
  const o = { name: "Window" }, t = 0.18 * s; f.box(3, [x, y, z + 0.02 * s], [w, h, 0.04 * s], "sky", o);
  for (const e of [-1, 1]) { f.box(3, [x + e * w / 2, y, z + 0.07 * s], [t, h + t, 0.14 * s], "white", o); f.box(3, [x, y + e * h / 2, z + 0.07 * s], [w + t, t, 0.14 * s], "white", o); } f.box(3, [x, y, z + 0.06 * s], [0.09 * s, h, 0.08 * s], "white", o); f.box(3, [x, y - h / 2 - 0.1 * s, z + 0.16 * s], [w + 0.5 * s, 0.09 * s, 0.34 * s], "white", { name: "Window sill" });
}
export function pot(f, x, y, z, s = 1, r = 0.58) { const o = { name: "Pot", slide: [0, 0, 0] }; f.cyl(1, [x, y + 0.36 * s, z], r * s, 0.7 * s, "chrome", o); f.cyl(1, [x, y + 0.7 * s, z], (r - 0.05) * s, 0.04 * s, "water", o); f.box(1, [x - (r + 0.45) * s, y + 0.55 * s, z], [0.9 * s, 0.1 * s, 0.14 * s], "dark", o); }

// the outside of a range, closed. x is its middle, zb and zf its back and front, y its floor
export function range(f, { x = 0, y = 0, zb = -1.7, zf = 1.55, s = 1, fuel = "gas", coils = false, go = null, on = 0, steam = false, potAt = null, parts = true, doorOpen = false }) {
  const id = (p) => (parts ? { part: p } : {}), G = go ? { go, name: "Range" } : {}, sl = { slide: [0, 0, 1.8 * s] }, w = 3.86 * s, zm = (zb + zf) / 2, d = zf - zb, Y = (v) => y + v * s, X = (v) => x + v * s;
  for (const e of [-1, 1]) f.box(1, [X(e * 1.9), Y(2.3), zm], [0.06 * s, 4.1 * s, d], "steel", { ...id("cavity"), name: "Side panel", ...G });
  f.box(1, [x, Y(0.16), zf - 0.4 * s], [w, 0.3 * s, 0.1 * s], "dark", { name: "Toe kick", ...sl, ...G });
  f.box(1, [x, Y(0.68), zf + 0.08 * s], [w, 0.72 * s, 0.16 * s], "steel", { ...id("drawer"), name: "Bottom drawer", ...sl, ...G });
  if (doorOpen) { // the door lies flat, hinged at its bottom edge, and the oven behind it is a dark box
    f.box(1, [x, Y(2.45), zf - 0.02 * s], [w, 2.68 * s, 0.05 * s], "steel", { name: "Oven", ...G }); f.box(1, [x, Y(2.45), zf + 0.02 * s], [3.1 * s, 2.2 * s, 0.05 * s], "gap", { name: "Inside the oven", ...G }); f.box(1, [x, Y(1.2), zf + 1.4 * s], [w, 0.2 * s, 2.7 * s], "steel", { name: "Oven door, open", ...G }); f.cyl(1, [x, Y(1.0), zf + 2.45 * s], 0.08 * s, 3.2 * s, "chrome", { name: "Oven door handle", ...G, axis: "x" });
  } else {
  f.box(1, [x, Y(2.45), zf + 0.1 * s], [w, 2.68 * s, 0.2 * s], "steel", { ...id("door"), name: "Oven door", ...sl, ...G }); f.box(1, [x, Y(2.3), zf + 0.21 * s], [2.7 * s, 1.5 * s, 0.03 * s], "black", { ...id("door"), name: "Oven window", ...sl, ...G });
  f.cyl(1, [x, Y(3.5), zf + 0.46 * s], 0.08 * s, 3.2 * s, "chrome", { ...id("door"), name: "Oven door handle", ...sl, ...G, axis: "x" }); for (const e of [-1, 1]) f.box(1, [X(e * 1.45), Y(3.5), zf + 0.32 * s], [0.1 * s, 0.1 * s, 0.26 * s], "chrome", { ...sl, name: "Oven door handle", ...G }); }
  f.box(1, [x, Y(4.1), zf + 0.12 * s], [w, 0.56 * s, 0.24 * s], "steel", { ...id("board"), name: "Control panel", ...sl, ...G }); f.box(1, [x, Y(4.12), zf + 0.25 * s], [1.2 * s, 0.32 * s, 0.03 * s], "black", { ...id("board"), name: "Control panel", ...sl, ...G }); f.box(1, [x, Y(4.13), zf + 0.27 * s], [0.44 * s, 0.13 * s, 0.02 * s], "led", { ...id("board"), name: "Clock", ...sl, ...G });
  if (fuel !== "induction") [-1.6, -1.0, 1.0, 1.6].forEach((k, i) => { f.cyl(1, [X(k), Y(4.1), zf + 0.36 * s], 0.19 * s, 0.24 * s, "dark", { ...id("knobs"), name: "Knob", ...sl, ...G, axis: "z" }); f.box(1, [X(k), Y(4.1 + (i || !on ? 0.1 : 0)), zf + 0.49 * s], [0.04 * s, 0.16 * s, 0.02 * s], "white", { ...sl, ...id("knobs"), ...G }); });
  const T = 4.46, up = { slide: [0, 0.9 * s, 0] }, spots = [[-0.95, 0.75, 0.62], [0.95, 0.75, 0.5], [-0.95, -0.75, 0.45], [0.95, -0.75, 0.62]], zc = zm + 0.05 * s, flat = fuel !== "gas" && !coils;
  f.box(1, [x, Y(T), zm + 0.06 * s], [w, 0.12 * s, d + 0.12 * s], flat ? "black" : "steel", { ...id(flat ? "glass" : fuel === "gas" ? "burner" : "coils"), name: "Cooktop", ...up, ...G });
  spots.forEach(([a, c, r], k) => {
    const at = [X(a), 0, zc + c * s], lit = on && k === 0;
    if (flat) { const m = lit && fuel === "electric" ? "hot" : "dark"; f.ring(1, [at[0], Y(T + 0.062), at[2]], r * s, (lit ? 0.03 : 0.012) * s, m, { ...up, ...G, name: "Cooking zone" }); if (lit && fuel === "electric") for (const q of [0.35, 0.6, 0.82]) f.ring(1, [at[0], Y(T + 0.062), at[2]], r * q * s, 0.028 * s, m, { ...up, ...G }); }
    else if (coils) [0.3, 0.55, 0.78, 1].forEach((q) => f.ring(1, [at[0], Y(T + 0.12), at[2]], r * q * s, 0.045 * s, lit ? "hot" : "iron", { ...up, ...G, ...id("coils"), name: "Open coil" }));
    else { f.cyl(1, [at[0], Y(T + 0.12), at[2]], r * 0.6 * s, 0.14 * s, "iron", { ...up, ...G, ...id("burner"), name: "Burner" }); if (lit) for (let i = 0; i < 20; i++) { const g = i / 20 * Math.PI * 2; f.cyl(1, [at[0] + Math.cos(g) * r * 0.7 * s, Y(T + 0.2), at[2] + Math.sin(g) * r * 0.7 * s], 0.045 * s, (on === 2 ? 0.26 : 0.12) * s, "flame", { r2: 0.005 * s, seg: 6, ...up }); } }
  });
  if (fuel === "gas") for (const e of [-0.95, 0.95]) { const o = { ...up, ...G, ...id("grate"), name: "Grate" }; for (const c of [-1.45, -0.75, 0, 0.75, 1.45]) f.box(1, [X(e), Y(T + 0.32), zc + c * s], [1.78 * s, 0.09 * s, 0.09 * s], "iron", o); for (const c of [-0.86, 0, 0.86]) f.box(1, [X(e + c), Y(T + 0.32), zc], [0.09 * s, 0.09 * s, 2.98 * s], "iron", o); for (const c of [-1.42, 1.42]) for (const q of [-0.84, 0.84]) f.box(1, [X(e + q), Y(T + 0.18), zc + c * s], [0.09 * s, 0.22 * s, 0.09 * s], "iron", o); }
  if (potAt === false) return;
  const p = potAt || [X(-0.95), zc + 0.75 * s], py = Y(T + (fuel === "gas" ? 0.38 : coils ? 0.17 : 0.07)); pot(f, p[0], py, p[1], s);
  if (steam) f.emit("steam", { at: [p[0], py + 0.8 * s, p[1]], dir: [0.05, 1, -0.1], len: 2.3 * s, spread: 0.3 * s, n: 70, speed: 0.4, size: 1.5 * Math.sqrt(s) });
}
// an under-cabinet hood and the cabinet that hides its duct
export function hood(f, { x = 0, y, zb, zf, s = 1, top, go = null, parts = true, cab = 1.8, w = 3.86 }) {
  const o = (p, name) => ({ ...(parts ? { part: p } : {}), name, ...(go ? { go, name: "Range hood" } : {}) }), zm = (zb + zf) / 2, d = zf - zb;
  f.box(1, [x, y + 0.5 * s, zm], [w * s, 0.92 * s, d], "steel", o("canopy", "Hood body")); f.box(1, [x, y + 0.02 * s, zm + 0.05 * s], [3.4 * s, 0.05 * s, d * 0.72], "dark", o("mesh", "Grease filter"));
  for (const e of [-1.4, 1.4]) f.cyl(1, [x + e * s, y, zf - 0.35 * s], 0.17 * s, 0.06 * s, "light", o("lights", "Hood light")); for (let k = 0; k < 4; k++) f.cyl(1, [x + (1.0 + k * 0.2) * s, y + 0.42 * s, zf + 0.03 * s], 0.06 * s, 0.06 * s, k === 1 ? "led" : "dark", { ...o("buttons", "Speed buttons"), axis: "z" });
  if (top) cabinet(f, { x, w: w * s, y0: y + 0.98 * s, y1: top, z0: zb, z1: zb + cab * s, s, kick: false, upper: true, name: "Cabinet that hides the duct" });
}
export function panelDoor(f, x, y, z, s = 1, part = "breaker") { const o = { part, name: "Electrical panel", slide: [0, 0, 1 * s] }; f.box(1, [x, y, z], [1.3 * s, 2.15 * s, 0.1 * s], "white", o); f.box(1, [x, y, z + 0.07 * s], [1.0 * s, 1.8 * s, 0.05 * s], "cloth", o); f.box(1, [x + 0.4 * s, y, z + 0.11 * s], [0.08 * s, 0.24 * s, 0.05 * s], "dark", o); }
// wall, tile above the counter, and floor
export function shell(f, { x0, x1, y0 = 0, y1, z, zf, tile, s = 1, floor = "floor", splash = "tile", base = true, left = false }) {
  const xm = (x0 + x1) / 2, w = x1 - x0, t = 0.08 * s;
  f.box(3, [xm, (y0 + y1) / 2, z], [w, y1 - y0, t], "wall", { name: "Painted drywall" }); f.box(3, [xm, y0 - 0.03 * s, (z + zf) / 2], [w, 0.06 * s, zf - z], floor, { name: "Finished floor" });
  if (tile) f.box(3, [(tile[0] + tile[1]) / 2, (tile[2] + tile[3]) / 2, z + 0.05 * s], [tile[1] - tile[0], tile[3] - tile[2], t], splash, { name: "Tile backsplash" });
  if (base) f.box(3, [xm, y0 + 0.28 * s, z + 0.07 * s], [w, 0.56 * s, 0.12 * s], "white", { name: "Baseboard" });
  if (left) { f.box(3, [x0 - t / 2, (y0 + y1) / 2, (z + zf) / 2], [t, y1 - y0, zf - z], "wall", { name: "Painted drywall" }); f.box(3, [x0 + 0.05 * s, y0 + 0.28 * s, (z + zf) / 2], [0.1 * s, 0.56 * s, zf - z], "white", { name: "Baseboard" }); }
}
