// Hazard: foundation cracks and movement. The poured basement walls on their footings, in a band of clay backfill,
// and the ways they move: shrinkage cracks as the concrete cures, clay that swells when wet and shrinks when dry, a
// corner that settles, a wall pushed in by soil and frost, slabs that crack and heave, and how to watch a crack.
// Adds one colour kind, fdnmove, for outlines that show a part in its moved position (drawn exaggerated).
// Key labels use step -1 so they show in the overview only, not on the first step.
import { YB, Y1, KIND } from "./common.js";

Object.assign(KIND, { fdnmove: { c: 0xc890ff, n: "Movement, exaggerated" } });

const WT = 0.3, WB = -2.55, FB = -2.85; // top of the foundation walls, top of the footings, bottom of the footings
const WX = 5, WZ = 4, HT = 0.1; // centre planes of the side and front/back walls, and half the wall thickness
const BX = 6.0, BZ = 5.0; // outer edge of the band of clay backfill around the walls
const CONC = 0x8b949d, CLAY = 0x8a6a4a;
const YC = -0.95, BOW = 0.32; // height of the horizontal crack in the left wall, and how far that wall bows in
const SY = YB + 0.012; // just above the basement slab
const DR = [-2.9, -1.8], HR = 1.1, HH = 0.14; // floor drain (x, z), and the radius and height of the heave around it
const MC = -0.8, MB = -1.9; // the front wall's mid-wall crack: where it runs, and where it stops

const add = (p, q, k = 1) => [p[0] + q[0] * k, p[1] + q[1] * k, p[2] + q[2] * k];
const unit = (v) => { const l = Math.hypot(v[0], v[1], v[2]) || 1; return [v[0] / l, v[1] / l, v[2] / l]; };
// points round a circle centred on c, in the plane of the unit vectors u and v
const ring = (c, r, u, v, n = 16) => Array.from({ length: n + 1 }, (_, i) => { const a = (i / n) * Math.PI * 2; return [0, 1, 2].map((k) => c[k] + (u[k] * Math.cos(a) + v[k] * Math.sin(a)) * r); });
const crack = (b, pts, st, r = 0.018) => b.pipe("crack", pts, { r, st, speed: 0.25 });
const moved = (b, pts, st, r = 0.02) => b.pipe("fdnmove", pts, { r, st, speed: 0.2 });
const safe = (b, pts, r = 0.022) => b.pipe("safe", pts, { r, st: 5, speed: 0.5 });
// an arrow from a to c: a shaft and a chevron head whose barbs spread along w
const arrow = (b, kind, a, c, st, w = [0, 1, 0], k = 1) => {
  const d = unit([c[0] - a[0], c[1] - a[1], c[2] - a[2]]), L = 0.2 * k, o = { r: 0.028 * k, st, speed: 0.45 };
  b.pipe(kind, [a, c], o);
  b.pipe(kind, [add(add(c, d, -L), w, L * 0.8), c, add(add(c, d, -L), w, -L * 0.8)], o);
};
// the left wall, bowed in: hinged at the crack, held at the footing and at the floor above, stiff at the corners
const fy = (y) => Math.sin((Math.PI / 2) * (y <= YC ? (y - WB) / (YC - WB) : (WT - y) / (WT - YC)));
const gz = (z) => Math.sin((Math.PI * (z + WZ)) / (2 * WZ));
const bowX = (y, z) => -WX + BOW * fy(y) * gz(z);
// the heave under the slab around the floor drain
const dome = (x, z) => { const r = Math.hypot(x - DR[0], z - DR[1]); return SY + (r < HR ? HH * (1 - (r / HR) ** 2) : 0); };

const FOUNDATION = {
  steps: [
    { t: "Concrete cracks as it cures", d: "Concrete shrinks as it dries and cures, while the footing holds the bottom of the wall in place. Almost every poured basement wall cracks in its first year or two. These cracks are thin and close to vertical, and they start at weak spots: the corners of windows and the middle of long walls. They are not structural, though they can let water in.", at: [5.0, -1.1, -0.6], dist: 10, az: 0.95, el: 0.28 },
    { t: "Soil that swells and shrinks", d: "Much of the prairies sits on clay. Wet clay swells and pushes on the walls; in a dry summer it shrinks and pulls away, leaving a gap that fills with water at the next rain. A downspout that empties beside the wall soaks one corner, so the push and the movement are uneven.", at: [5.2, -0.9, 0.5], dist: 11.5, az: 1.0, el: 0.3 },
    { t: "Settlement", d: "When the soil under one part of a footing is soft, washed out or dried and shrunk, that corner sinks a little. The wall above cracks on a diagonal, usually from the corners of a window, and the crack is wider at the top. The frame above it racks too, so a door that used to close easily starts to stick at the top.", at: [3.0, -0.4, 3.9], dist: 10.5, az: 0.55, el: 0.15 },
    { t: "Pressure from outside", d: "Soil pushes sideways on a basement wall, and wet soil and frost push harder. An overloaded wall cracks horizontally, part way up, and starts to bow inward at the crack. Water usually seeps in along it. A horizontal crack is the kind that always needs a structural engineer to look at it.", at: [-4.9, -1.0, 0.5], dist: 9.5, az: -0.72, el: 0.26 },
    { t: "Floors and slabs", d: "The basement floor is a separate slab poured after the walls, and it cracks as it shrinks too. Where water reaches clay under it, often around a floor drain, the clay can swell and lift the slab. Outside, frost under a walkway or garage slab lifts it each winter, and it can tip water back toward the house.", at: [-0.4, -1.3, 1.2], dist: 12.5, az: 0.45, el: 0.62 },
    { t: "Watch, measure, and when to call an engineer", d: "Mark the ends of a crack with a pencil and the date, or fix a crack gauge across it, and check it every few months. Most cracks never change. Call a structural engineer if a crack is horizontal, wider than a few millimetres or growing, if a wall bows, or if doors and windows suddenly start to bind.", at: [-1.2, -0.4, 2.6], dist: 13, az: -0.45, el: 0.25 }
  ],
  build(b) {
    /* ---- the foundation, drawn at every step: four poured walls on strip footings, in a band of clay backfill */
    const quad = (a, c, d, e, color, gain) => b.heat(a, c, d, e, 0, { color, gain });
    [WZ, -WZ].forEach((z) => quad([-WX, WB, z], [WX, WB, z], [WX, WT, z], [-WX, WT, z], CONC, 0.16));
    [WX, -WX].forEach((x) => quad([x, WB, -WZ], [x, WB, WZ], [x, WT, WZ], [x, WT, -WZ], CONC, 0.16));
    [[WX - HT, WZ - HT], [WX + HT, WZ + HT]].forEach(([x, z]) => b.line([[-x, WT, -z], [x, WT, -z], [x, WT, z], [-x, WT, z], [-x, WT, -z]], 0x9aa5b1));
    const ft = { wire: true, edge: 0x7f8891 }, fm = (WB + FB) / 2, fh = WB - FB;
    [WZ, -WZ].forEach((z) => b.box([0, fm, z], [2 * WX + 0.4, fh, 0.4], 0x4a4f55, ft));
    [WX, -WX].forEach((x) => b.box([x, fm, 0], [0.4, fh, 2 * WZ - 0.4], 0x4a4f55, ft));
    // the clay: its outer faces, the ground over it, and its outer edge
    [BZ, -BZ].forEach((z) => quad([-BX, 0, z], [BX, 0, z], [BX, FB, z], [-BX, FB, z], CLAY, 0.05));
    [BX, -BX].forEach((x) => quad([x, 0, -BZ], [x, 0, BZ], [x, FB, BZ], [x, FB, -BZ], CLAY, 0.05));
    [1, -1].forEach((s) => { quad([-BX, 0.01, (WZ + HT) * s], [BX, 0.01, (WZ + HT) * s], [BX, 0.01, BZ * s], [-BX, 0.01, BZ * s], CLAY, 0.2); quad([(WX + HT) * s, 0.01, -WZ - HT], [BX * s, 0.01, -WZ - HT], [BX * s, 0.01, WZ + HT], [(WX + HT) * s, 0.01, WZ + HT], CLAY, 0.2); });
    [0.01, FB].forEach((y) => b.line([[-BX, y, -BZ], [BX, y, -BZ], [BX, y, BZ], [-BX, y, BZ], [-BX, y, -BZ]], 0x7a6248));
    [[BX, BZ], [BX, -BZ], [-BX, BZ], [-BX, -BZ]].forEach(([x, z]) => b.line([[x, 0.01, z], [x, FB, z]], 0x5e4c39));
    // the two basement windows, the floor drain, and the walkway's control joints
    b.line([[2.9, -0.43, WZ + 0.02], [3.9, -0.43, WZ + 0.02], [3.9, 0.13, WZ + 0.02], [2.9, 0.13, WZ + 0.02], [2.9, -0.43, WZ + 0.02]], 0xb9c8d6);
    b.line([[WX + 0.02, -0.43, -2.7], [WX + 0.02, -0.43, -1.7], [WX + 0.02, 0.13, -1.7], [WX + 0.02, 0.13, -2.7], [WX + 0.02, -0.43, -2.7]], 0xb9c8d6);
    b.cyl([DR[0], YB + 0.01, DR[1]], 0.1, 0.02, 0x59636e, { seg: 12 });
    [5.35, 5.95].forEach((z) => b.line([[1.15, 0.01, z], [2.05, 0.01, z]], 0x8f9aa6));

    /* ---- 0: shrinkage cracks, at the window corners and in the middle of long walls */
    crack(b, [[WX, -0.43, -1.7], [WX, -0.85, -1.64], [WX, -1.3, -1.69], [WX, -1.75, -1.62], [WX, -2.2, -1.67], [WX, WB, -1.63]], 0);
    crack(b, [[WX, 0.13, -2.7], [WX, 0.22, -2.74], [WX, WT, -2.72]], 0);
    crack(b, [[WX, -0.43, -2.7], [WX, -0.9, -2.76], [WX, -1.4, -2.71], [WX, -1.6, -2.74]], 0);
    crack(b, [[WX, WT, 0.9], [WX, -0.3, 0.96], [WX, -0.9, 0.88], [WX, -1.5, 0.94], [WX, -2.0, 0.9]], 0);
    crack(b, [[MC, WT, WZ], [MC - 0.06, -0.35, WZ], [MC + 0.02, -0.95, WZ], [MC - 0.05, -1.45, WZ], [MC, MB, WZ]], 0);

    /* ---- 1: clay that swells when wet and shrinks when dry; a downspout soaking one corner */
    b.pipe("storm", [[5.3, 6.02, 4.6], [5.3, 0.25, 4.6], [5.3, 0.1, 4.85]], { r: 0.05, st: 1, speed: 0.9 });
    b.emit("storm", { at: [5.3, 0.1, 4.9], dir: [0, -0.4, 1], len: 0.4, spread: 0.12, n: 12, st: 1, speed: 0.6 });
    b.emit("storm", { at: [5.6, -0.1, 4.55], dir: [0, -1, 0], len: 2.4, spread: 0.08, n: 36, st: 1, speed: 0.3, size: 0.9, area: [0.8, 0, 0.8] });
    b.emit("storm", { at: [5.55, -1.3, 2.4], dir: [-1, -0.3, 0], len: 0.35, spread: 0.08, n: 34, st: 1, speed: 0.15, size: 0.9, area: [0.7, 2.4, 3.2] });
    [[3.0, -0.7], [3.0, -1.8], [1.4, -0.7], [1.4, -1.8]].forEach(([z, y]) => arrow(b, "load", [5.95, y, z], [WX + HT + 0.03, y, z], 1));
    // the dry end: the clay has shrunk away from the wall, leaving a wedge-shaped gap down beside it
    const GX = WX + HT, GW = 0.3, GD = -1.1;
    [-0.6, -3.5].forEach((z) => moved(b, [[GX, 0.01, z], [GX, GD, z], [GX + GW, 0.01, z], [GX, 0.01, z]], 1));
    moved(b, [[GX + GW, 0.01, -3.7], [GX + GW, 0.01, -0.4]], 1);
    [-1.3, -2.8].forEach((z) => arrow(b, "fdnmove", [GX + 0.42, 0.04, z], [GX + 0.82, 0.04, z], 1, [0, 0, 1], 0.7));

    /* ---- 2: settlement at the front corner, diagonal cracks from the window, a door that sticks */
    arrow(b, "load", [5.38, -1.8, 4.38], [5.38, -3.45, 4.38], 2, [1, 0, 0], 1.4);
    moved(b, [[1.2, FB, WZ + 0.2], [WX + 0.2, FB - 0.16, WZ + 0.2], [WX + 0.2, FB, 0.8]], 2);
    moved(b, [[1.2, WT, WZ + HT], [WX + HT, WT - 0.16, WZ + HT], [WX + HT, WT, 0.8]], 2);
    moved(b, [[WX + HT, WT - 0.16, WZ + HT], [WX + HT, WB - 0.16, WZ + HT]], 2);
    crack(b, [[2.9, -0.43, WZ], [2.62, -0.75, WZ], [2.45, -1.02, WZ]], 2, 0.03);
    crack(b, [[2.45, -1.02, WZ], [2.12, -1.33, WZ], [1.9, -1.62, WZ]], 2, 0.022);
    crack(b, [[1.9, -1.62, WZ], [1.5, -1.95, WZ]], 2, 0.015);
    crack(b, [[3.9, 0.13, WZ], [4.0, 0.21, WZ], [4.08, WT, WZ]], 2, 0.03);
    crack(b, [[WX, -2.3, 1.7], [WX, -1.6, 2.3], [WX, -1.3, 2.45]], 2, 0.018);
    crack(b, [[WX, -1.3, 2.45], [WX, -0.7, 2.95], [WX, -0.2, 3.3], [WX, WT, 3.55]], 2, 0.026);
    // the front door's frame racked as the corner drops, binding at the top on the latch side; a crack above it
    moved(b, [[1.15, Y1, WZ + 0.03], [1.15, Y1 + 2.1, WZ + 0.03], [2.05, Y1 + 2.02, WZ + 0.03], [2.05, Y1 - 0.08, WZ + 0.03], [1.15, Y1, WZ + 0.03]], 2, 0.022);
    b.emit("crack", { at: [1.98, Y1 + 2.0, WZ + 0.06], dir: [0, 1, 0], len: 0.12, spread: 0.1, n: 12, st: 2, speed: 0.8, size: 1.3 });
    crack(b, [[2.05, Y1 + 2.1, WZ - 0.03], [2.22, Y1 + 2.32, WZ - 0.03], [2.32, Y1 + 2.42, WZ - 0.03], [2.45, Y1 + 2.6, WZ - 0.03]], 2, 0.016);

    /* ---- 3: soil and frost pushing on the left wall: a horizontal crack, the wall bowed in, water seeping through */
    const zs = []; for (let z = -WZ; z <= WZ + 0.01; z += 0.5) zs.push(z);
    const ys = [WB, -2.25, -1.95, -1.65, -1.35, -1.12, YC, -0.75, -0.5, -0.25, 0.0, WT];
    moved(b, ys.map((y) => [bowX(y, 0), y, 0]), 3, 0.03);
    [-2.4, 2.4].forEach((z) => moved(b, ys.map((y) => [bowX(y, z), y, z]), 3, 0.016));
    crack(b, zs.filter((z) => Math.abs(z) < 3.4).map((z, i) => [bowX(YC, z) - 0.01, YC + (i % 2 ? 0.03 : -0.02), z]), 3, 0.028);
    [[-0.45, -1.1], [-0.45, 1.1], [-1.6, -1.1], [-1.6, 1.1]].forEach(([y, z]) => arrow(b, "load", [-5.95, y, z], [-WX - HT - 0.03, y, z], 3));
    b.emit("snow", { at: [-5.55, -0.4, 0], dir: [0, 0.2, 0], len: 0.1, spread: 0.05, n: 34, st: 3, speed: 0.1, size: 0.8, area: [0.7, 0.75, 7.4] });
    b.emit("storm", { at: [-5.55, -1.3, 0], dir: [1, -0.3, 0], len: 0.4, spread: 0.06, n: 24, st: 3, speed: 0.15, size: 0.9, area: [0.7, 1.2, 6.4] });
    b.emit("storm", { at: [bowX(YC, 0) + 0.04, YC - 0.04, 0], dir: [1, -1.2, 0], len: 0.5, spread: 0.05, n: 24, st: 3, speed: 0.35, size: 0.9, area: [0, 0.04, 5.6] });
    b.emit("storm", { at: [-4.78, -1.65, 0], dir: [0, -1, 0], len: 0.6, spread: 0.03, n: 18, st: 3, speed: 0.4, size: 0.9, area: [0, 0, 4.8] });

    /* ---- 4: cracks in the basement slab, the slab heaved around the floor drain, frost lifting the walkway */
    crack(b, [[4.4, SY, 3.3], [3.7, SY, 2.75], [3.0, SY, 2.6], [2.3, SY, 1.95], [1.5, SY, 1.8], [0.9, SY, 1.15], [0.2, SY, 0.9]], 4, 0.028);
    crack(b, [[2.3, SY, 1.95], [2.15, SY, 1.2], [2.4, SY, 0.4], [2.2, SY, -0.4]], 4, 0.022);
    [0.35, 2.2, 4.1].forEach((a) => { const p = []; for (let r = 0.15; r <= 1.35; r += 0.2) { const x = DR[0] + Math.cos(a + r * 0.25) * r, z = DR[1] + Math.sin(a + r * 0.25) * r; p.push([x, dome(x, z), z]); } crack(b, p, 4, 0.018); });
    moved(b, ring([DR[0], dome(DR[0] + 0.85, DR[1]), DR[1]], 0.85, [1, 0, 0], [0, 0, 1], 20), 4, 0.016);
    [[1, 0], [0, 1]].forEach(([ux, uz]) => { const p = []; for (let t = -HR; t <= HR + 0.01; t += HR / 5) { const x = DR[0] + ux * t, z = DR[1] + uz * t; p.push([x, dome(x, z) + 0.005, z]); } moved(b, p, 4, 0.016); });
    b.pipe("drain", [[DR[0], YB + HH, DR[1]], [DR[0], -2.66, DR[1]], [-1.3, -2.74, -0.8]], { r: 0.04, st: 4, speed: 0.4 });
    b.emit("storm", { at: [-2.3, -2.72, -1.42], dir: [0, 1, 0], len: 0.25, spread: 0.12, n: 22, st: 4, speed: 0.15, size: 0.9, area: [1.2, 0.05, 1.2] });
    [[-3.45, -2.25], [-2.35, -1.3]].forEach(([x, z]) => arrow(b, "load", [x, -3.2, z], [x, YB - 0.06, z], 4, [1, 0, 0]));
    moved(b, [[1.15, 0.0, 5.35], [1.15, 0.14, 5.35], [2.05, 0.14, 5.35], [2.05, 0.0, 5.35]], 4);
    moved(b, [[2.05, 0.14, 5.35], [2.05, 0.06, 5.95], [1.15, 0.06, 5.95], [1.15, 0.14, 5.35]], 4);
    [[-0.22, 1.25, 1.95, 5.62], [-0.36, 1.05, 2.15, 5.58], [-0.5, 1.3, 1.9, 5.7]].forEach(([y, x0, x1, z]) => b.pipe("snow", [[x0, y, z], [x1, y, z]], { r: 0.028, st: 4, speed: 0.15 }));
    [1.35, 1.85].forEach((x) => arrow(b, "load", [x, -0.7, 5.65], [x, -0.03, 5.65], 4, [1, 0, 0], 0.7));

    /* ---- 5: watch it, measure it, and the signs that need an engineer */
    const gc = [MC - 0.02, -0.95, WZ + 0.04], gw = 0.22, gh = 0.08;
    safe(b, [add(gc, [gw, gh, 0]), add(gc, [-gw, gh, 0]), add(gc, [-gw, -gh, 0]), add(gc, [gw, -gh, 0]), add(gc, [gw, gh, 0])]);
    safe(b, [add(gc, [0, gh, 0]), add(gc, [0, -gh, 0])], 0.012);
    const tip = [MC, MB, WZ + 0.04];
    safe(b, [add(tip, [-0.14, 0, 0]), add(tip, [0.14, 0, 0])], 0.016);
    safe(b, [[MC + 0.2, MB - 0.04, WZ + 0.04], [MC + 0.25, MB + 0.03, WZ + 0.04], [MC + 0.3, MB - 0.04, WZ + 0.04], [MC + 0.35, MB + 0.03, WZ + 0.04], [MC + 0.4, MB - 0.04, WZ + 0.04], [MC + 0.45, MB + 0.03, WZ + 0.04]], 0.012);
    const hl = (dy) => zs.filter((z) => Math.abs(z) < 3.6).map((z) => [bowX(YC, z) + 0.03, YC + dy, z]);
    const top = hl(0.24), low = hl(-0.24).reverse();
    safe(b, [...top, ...low, top[0]]);
    safe(b, [[1.03, Y1 - 0.06, WZ + 0.07], [2.17, Y1 - 0.06, WZ + 0.07], [2.17, Y1 + 2.22, WZ + 0.07], [1.03, Y1 + 2.22, WZ + 0.07], [1.03, Y1 - 0.06, WZ + 0.07]]);
    safe(b, [[-3.95, Y1 + 0.75, WZ + 0.07], [-2.05, Y1 + 0.75, WZ + 0.07], [-2.05, Y1 + 2.35, WZ + 0.07], [-3.95, Y1 + 2.35, WZ + 0.07], [-3.95, Y1 + 0.75, WZ + 0.07]]);

    /* ---- labels */
    b.label("Shrinkage cracks at the window", [WX, -1.3, -1.67], 0); b.label("Hairline crack mid-wall", [WX, -1.5, 0.94], 0); b.label("Poured concrete wall", [WX + HT, WT, 2.4], 0); b.label("Footing", [WX + 0.2, FB, 2.0], 0);
    b.label("Clay soil", [5.7, 0.01, 1.0], 1); b.label("Downspout dumping at the wall", [5.3, 0.9, 4.6], 1); b.label("Wet: swells and pushes", [5.95, -1.8, 1.4], 1); b.label("Dry: shrinks, leaves a gap", [GX + GW, 0.01, -0.9], 1);
    b.label("Corner sinking", [5.38, -3.3, 4.38], 2); b.label("Diagonal crack, wider at the top", [1.9, -1.62, WZ], 2); b.label("Door sticks at the top", [2.05, Y1 + 1.4, WZ + 0.03], 2); b.label("Side wall cracks too", [WX, -0.45, 3.15], 2);
    b.label("Horizontal crack", [bowX(YC, 2.6), YC, 2.6], 3); b.label("Wall bowing inward", [bowX(-2.0, 0), -2.0, 0], 3); b.label("Soil and frost pushing", [-5.95, -0.45, -1.1], 3); b.label("Water seeping in", [-4.8, -2.3, 2.2], 3);
    b.label("Cracks in the slab", [2.15, SY, 1.2], 4); b.label("Slab heaved at the drain", [DR[0], YB + HH, DR[1]], 4); b.label("Wet clay swelling below", [-4.3, -3.0, -1.2], 4); b.label("Walkway lifted by frost", [2.05, 0.06, 5.95], 4);
    b.label("Crack gauge: is it growing?", add(gc, [gw, 0, 0]), 5); b.label("Pencil mark and date", tip, 5); b.label("Horizontal crack or bowing", [bowX(YC, 1.6), YC + 0.24, 1.6], 5); b.label("Doors and windows binding", [-2.05, Y1 + 1.6, WZ + 0.07], 5);
    b.label("Clay soil", [5.7, 0.01, 1.0], -1, { key: true }); b.label("Corner sinking", [5.38, -2.9, 4.38], -1, { key: true }); b.label("Horizontal crack", [bowX(YC, -1.5), YC, -1.5], -1, { key: true }); b.label("Cracks in the slab", [1.5, SY, 1.8], -1, { key: true });
  }
};

export const NEW_HAZARDS = [{
  id: "foundation", name: "Foundation cracks and movement", risk: "structure", when: "Over years, worst after wet springs and dry summers",
  icon: "M4 12V8l8-5 8 5v4M3 12h18v9H3zM13 12l-2 3.5 2.5 2-2 3.5",
  blurb: "", signs: [], prevent: [], act: [],
  view: FOUNDATION
}];
