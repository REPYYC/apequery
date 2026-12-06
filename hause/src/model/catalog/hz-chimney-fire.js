// Hazard: a chimney fire in a wood-burning fireplace. A masonry chimney stands against the outside of the left wall,
// behind the living-room fireplace, with a clay flue liner inside. The story: how the fire vents, creosote lining the
// flue, the creosote catching fire, the damage it leaves out of sight, prevention, and what to do.
// The masonry and the liner are drawn as outlines with translucent faces, so the flue inside them always shows.
import { Y1, Y2, Y3, roofY, TONE, KIND } from "./common.js";

const SL = Math.atan(0.6);
const CX = -5.45, CZ = 2.1; // centre of the flue
const SX0 = -5.9, SX1 = -5.0, TOP = 9.4; // the stack: x from the outer face to the house wall, top of the masonry
const LB = 2.1, LT = 9.62, LH = 0.15, LI = 0.125; // flue liner: bottom, top, outer and inner half-size
const FB = { x0: -5.2, x1: -4.62, z0: 1.75, z1: 2.45, y0: Y1 + 0.02, y1: Y1 + 0.7 }; // firebox, opening on the room side
const BRICK = 0x6a564c, BRICK_E = 0xa8705a, CLAY = 0xc8845a, WOOD = 0x6a5232, WOOD_E = 0xb08a50, METAL = 0xb9c2cc;

// a rectangle [x0, x1, z0, z1] at height y, as four corners
const rect = (r, y) => [[r[0], y, r[2]], [r[1], y, r[2]], [r[1], y, r[3]], [r[0], y, r[3]]];
// a vertical prism between two rectangles: outline edges and translucent side faces
function prism(b, r0, y0, r1, y1, face, edge, gain) {
  const a = rect(r0, y0), c = rect(r1, y1);
  for (let i = 0; i < 4; i++) { const j = (i + 1) % 4; b.heat(a[i], a[j], c[j], c[i], 0, { color: face, gain }); b.line([a[i], c[i]], edge); }
  b.line([...a, a[0]], edge); b.line([...c, c[0]], edge);
}
// a closed loop through points (pipes and wires)
const loop = (pts) => [...pts, pts[0]];
// a stick figure standing at p, facing +z
function figure(b, kind, p, st, k = 1) {
  const o = { r: 0.03 * k, st, speed: 0.5 }, [x, y, z] = p, S = (q) => [x + (q[0] - x) * k, y + (q[1] - y) * k, z + (q[2] - z) * k];
  const pipe = (pts) => b.pipe(kind, pts.map(S), o);
  pipe([[x - 0.14, y, z], [x, y + 0.8, z], [x + 0.14, y, z]]);
  pipe([[x, y + 0.8, z], [x, y + 1.38, z]]);
  pipe([[x - 0.26, y + 0.92, z + 0.08], [x, y + 1.28, z], [x + 0.12, y + 1.3, z + 0.12], [x + 0.08, y + 1.55, z + 0.1]]);
  pipe(Array.from({ length: 11 }, (_, i) => { const a = (i / 10) * Math.PI * 2; return [x + Math.cos(a) * 0.11, y + 1.6 + Math.sin(a) * 0.11, z]; }));
}

const CHIMNEY = {
  steps: [
    { t: "How a wood fire vents", d: "A wood fire needs a way out for its smoke and hot gases. They rise from the firebox, past the damper and up a clay-lined flue inside the masonry chimney, which stands against the outside of the left wall. The rising hot gas draws fresh room air into the fire behind it.", at: [-5.2, 5.3, 2.1], dist: 14.5, az: -0.95, el: 0.18 },
    { t: "Creosote builds up inside the flue", d: "Smoke carries tar and unburned wood gases. Where it cools against the flue walls, they condense into creosote, a dark crust that can be flaky, sticky or glazed. It builds fastest where the flue is coldest, near the top of an outside chimney, and fastest of all with wet wood and slow, smouldering fires.", at: [-5.45, 6.8, 2.1], dist: 8.5, az: -1.5, el: 0.12 },
    { t: "A chimney fire", d: "Creosote burns very hot. A spark or an unusually hot fire can light the lining, and flames roar up the flue with a sound like a train or a jet. Sparks and burning flakes shoot out of the top and land on the roof.", at: [-4.9, 8.2, 2.2], dist: 11, az: -0.75, el: 0.28 },
    { t: "Hidden damage", d: "A chimney fire can reach about 1100 °C. Clay liners crack, mortar joints open, and heat passes through to the wood framing beside the chimney, which can smoulder unseen for hours. The masonry can shift and pull the roof flashing loose. Many chimney fires go unnoticed until an inspection finds this damage.", at: [-5.1, 6.3, 2.2], dist: 9.5, az: -0.95, el: 0.16 },
    { t: "Prevent it", d: "Have the chimney inspected every year and swept when creosote builds up. Burn only dry, seasoned wood, split and stacked under cover for at least six months. Small, hot fires leave less creosote than large smouldering ones. A cap with a spark screen keeps out rain and animals and stops sparks from reaching the roof.", at: [-4.9, 5.6, 2.4], dist: 15.5, az: -0.5, el: 0.16 },
    { t: "If you hear the roar", d: "A loud roar, cracking and popping, or thick smoke and sparks from the top of the chimney mean a chimney fire. Get everyone out and call 911 from outside. Do not light the fireplace again until a qualified chimney professional has inspected it, even if the fire went out on its own.", at: [-2.0, 4.9, 3.6], dist: 19, az: -0.45, el: 0.18 }
  ],
  build(b) {
    /* ---- the chimney: breast around the firebox, sloped shoulders, the stack, a concrete crown */
    const breast = [SX0, SX1, 1.4, 2.8], stack = [SX0, SX1, 1.6, 2.6];
    prism(b, breast, 0, breast, 1.85, BRICK, BRICK_E, 0.16);
    prism(b, breast, 1.85, stack, 2.45, BRICK, BRICK_E, 0.16);
    prism(b, stack, 2.45, stack, TOP, BRICK, BRICK_E, 0.16);
    prism(b, [SX0 - 0.06, SX1 + 0.06, 1.54, 2.66], TOP, [SX0 - 0.06, SX1 + 0.06, 1.54, 2.66], TOP + 0.12, 0x6b7785, 0xb9c2cc, 0.3);
    for (let y = 0.6; y < TOP - 0.2; y += 0.6) b.line(loop(rect(y < 1.85 ? breast : stack, y)), 0x4a3a34);
    /* ---- the clay flue liner: 600 mm sections from the smoke chamber to just above the crown */
    const L = [CX - LH, CX + LH, CZ - LH, CZ + LH];
    prism(b, L, LB, L, LT, CLAY, CLAY, 0.1);
    for (let y = LB + 0.6; y < LT - 0.1; y += 0.6) b.line(loop(rect(L, y)), 0xa86a46);
    /* ---- firebox, smoke chamber and hearth */
    const fo = [[FB.x1, FB.y0, FB.z0], [FB.x1, FB.y0, FB.z1], [FB.x1, FB.y1, FB.z1], [FB.x1, FB.y1, FB.z0]];
    const fk = [[FB.x0, FB.y0, 1.88], [FB.x0, FB.y0, 2.32], [FB.x0, FB.y1 - 0.15, 2.32], [FB.x0, FB.y1 - 0.15, 1.88]];
    b.line(loop(fo), 0xe0a080); b.line(loop(fk), 0xa0604a); fo.forEach((q, i) => b.line([q, fk[i]], 0xa0604a));
    b.heat(fk[0], fk[1], fk[2], fk[3], 0, { color: 0x6a2a1a, gain: 0.8 }); b.heat(fo[0], fo[1], fk[1], fk[0], 0, { color: 0x4a2a20, gain: 0.8 });
    const th = rect([-5.0, -4.72, 1.8, 2.4], FB.y1 + 0.06), fl = rect(L, LB);
    b.line(loop(th), 0xa0604a); th.forEach((q, i) => b.line([q, fl[i]], 0xa0604a));
    b.box([-4.38, Y1 + 0.02, 2.1], [0.46, 0.04, 1.2], 0x4a4f55);
    b.box([-4.86, FB.y1 + 0.08, 2.1], [0.24, 0.015, 0.56], TONE.steel, { rot: [0, 0, 1.0] });
    // the fire: logs on a grate over a bed of coals
    b.line([[-5.12, Y1 + 0.08, 1.9], [-4.7, Y1 + 0.08, 1.9]], TONE.edge); b.line([[-5.12, Y1 + 0.08, 2.3], [-4.7, Y1 + 0.08, 2.3]], TONE.edge);
    [[-4.82, 0.72], [-5.0, 0.72], [-4.91, 0.82]].forEach(([x, y]) => b.cyl([x, y, 2.1], 0.055, 0.5, 0x4a3022, { axis: "z", seg: 8, edge: 0x8a5a3a }));
    b.glow([-4.91, Y1 + 0.05, 2.1], [0.34, 0.03, 0.46], 0xff5a1a);
    /* ---- the house next to it: wall framing beside the flue, and flashing where the roof meets the chimney */
    [1.4, 1.8, 2.2, 2.6, 3.0].forEach((z) => b.box([-4.93, (Y2 + Y3) / 2, z], [0.14, Y3 - Y2 - 0.1, 0.04], WOOD, { edge: WOOD_E }));
    [Y2 + 0.04, Y3 - 0.06].forEach((y) => b.box([-4.93, y, 2.2], [0.14, 0.04, 1.84], WOOD, { edge: WOOD_E }));
    [1.8, 2.2, 2.6].forEach((z) => { const h = roofY(z) - 0.1 - Y3; b.box([-4.93, Y3 + h / 2, z], [0.14, h, 0.04], WOOD, { edge: WOOD_E }); });
    b.heat([-4.99, 4.5, 2.3], [-4.99, 4.5, 3.05], [-4.99, 6.35, 3.05], [-4.99, 6.35, 2.3], 0.88, { gain: 0.26 });
    b.box([-4.98, roofY(2.1) + 0.07, 2.1], [0.02, 0.16, 1.0 / Math.cos(SL)], METAL, { rot: [SL, 0, 0] });
    b.box([-5.175, roofY(2.6) + 0.05, 2.615], [0.36, 0.12, 0.02], METAL); b.box([-5.175, roofY(1.6) + 0.06, 1.585], [0.36, 0.14, 0.02], METAL);
    // a log holder beside the hearth
    b.box([-4.36, Y1 + 0.17, 3.2], [0.42, 0.3, 0.5], 0x2a3037, { wire: true, edge: TONE.edge });
    [[3.04, 0.66], [3.2, 0.66], [3.36, 0.66], [3.12, 0.78], [3.28, 0.78]].forEach(([z, y]) => b.cyl([-4.36, y, z], 0.06, 0.42, 0x7a5a3a, { axis: "x", seg: 8, edge: 0xb08a5a }));

    /* ---- 0: the fire, hot gas up the flue and out of the top, room air drawn in */
    b.emit("fire", { at: [-4.91, 0.8, 2.1], dir: [0, 1, 0], len: 0.42, spread: 0.07, n: 16, st: 0, speed: 0.8, size: 1.2, area: [0.18, 0, 0.36] });
    b.pipe("flue", [[-4.91, 0.88, 2.1], [-4.86, FB.y1 + 0.06, 2.1], [CX, LB, CZ], [CX, LT + 0.3, CZ]], { r: 0.022, st: 0, speed: 0.9, to: "smoke" });
    b.emit("flue", { at: [CX, LT + 0.25, CZ], dir: [0.15, 1, 0.05], len: 1.3, spread: 0.18, n: 14, st: 0, speed: 0.35, size: 1.4 });
    b.emit("ret", { at: [-4.05, 0.95, 2.1], dir: [-1, -0.1, 0], len: 0.75, spread: 0.08, n: 10, st: 0, speed: 0.4, size: 1.0, area: [0, 0.4, 0.55], legend: false });

    /* ---- 1: a smouldering fire, smoke cooling up the flue, creosote lining it, thickest near the top */
    b.emit("smoke", { at: [-4.93, 0.84, 2.1], dir: [-0.3, 1, 0], len: 0.75, spread: 0.1, n: 12, st: 1, speed: 0.22, size: 1.3 });
    b.emit("smoke", { at: [CX, 2.4, CZ], dir: [0, 1, 0], len: 6.9, spread: 0.04, n: 34, st: 1, speed: 0.08, size: 1.2, area: [0.12, 0.3, 0.12] });
    // the lining, seen in section on the front and back walls of the flue, hatched like a section drawing: static
    // lines (a deposit, not a flow) that start at the wall and lean inward, more of them higher up, so the layer
    // grows into a wedge that is thickest at the top
    [[LB + 0.1, 0.014], [3.2, 0.03], [4.6, 0.046], [6.0, 0.062], [7.2, 0.078]].forEach(([y0, k]) => [-1, 1].forEach((s) =>
      b.pipe("creosote", [[CX, y0, CZ + s * (LI - 0.012)], [CX, LT - 0.06, CZ + s * (LI - 0.012 - k)]], { r: 0.011, st: 1, speed: 0 })));
    [1, -1].forEach((s) => b.emit("creosote", { at: [CX, 7.8, CZ], dir: [0, 0, s], len: 0.07, spread: 0.015, n: 7, st: 1, speed: 0.3, size: 0.8, area: [0.1, 3.0, 0.02] }));

    /* ---- 2: the creosote ignites; flames and sparks up the flue and out onto the roof */
    b.pipe("fire", [[-4.86, FB.y1 + 0.06, 2.1], [CX, LB, CZ], [CX, LT + 0.35, CZ]], { r: 0.045, st: 2, speed: 2.4 });
    b.emit("fire", { at: [CX, 5.8, CZ], dir: [0, 1, 0], len: 3.8, spread: 0.05, n: 46, st: 2, speed: 0.8, size: 1.4, area: [0.2, 6.6, 0.2] });
    b.emit("fire", { at: [CX, LT + 0.05, CZ], dir: [0.1, 1, 0.03], len: 1.9, spread: 0.28, n: 40, st: 2, speed: 0.55, size: 2.1 });
    b.emit("ember", { at: [CX, LT + 0.1, CZ], dir: [0.6, 1, 0.12], len: 2.4, spread: 0.5, n: 34, st: 2, speed: 0.45, size: 1.2 });
    b.emit("ember", { at: [-4.1, 10.1, 2.25], dir: [0.35, -1, 0.15], len: 2.3, spread: 0.3, n: 24, st: 2, speed: 0.35, size: 1.1, area: [1.6, 0.4, 0.9] });
    [[-4.3, 1.9], [-3.6, 2.7], [-2.9, 1.7], [-3.2, 3.3]].forEach(([x, z]) => b.emit("ember", { at: [x, roofY(z) + 0.04, z], dir: [0, 1, 0], len: 0.12, spread: 0.05, n: 5, st: 2, speed: 0.5, size: 1.3 }));

    /* ---- 3: hidden damage: a cracked liner, heat into the framing, the flashing pulled loose */
    const fz = CZ + LH + 0.012, ck = { r: 0.02, st: 3, speed: 1.2 };
    b.wire("crack", [[CX + 0.06, 6.55, fz], [CX - 0.04, 6.2, fz], [CX + 0.05, 5.85, fz], [CX - 0.06, 5.5, fz], [CX + 0.04, 5.15, fz], [CX - 0.03, 4.8, fz], [CX + 0.02, 4.55, fz]], ck);
    b.emit("heat", { at: [-5.4, 5.5, CZ + LH + 0.02], dir: [0.6, 0.1, 0.5], len: 0.7, spread: 0.08, n: 24, st: 3, speed: 0.3, size: 1.1, area: [0.12, 1.6, 0], legend: false });
    b.wire("crack", [[-4.96, roofY(1.6) + 0.16, 1.6], [-4.96, roofY(1.95) + 0.2, 1.95], [-4.96, roofY(2.3) + 0.15, 2.3], [-4.96, roofY(2.6) + 0.19, 2.6]], { r: 0.016, st: 3, speed: 0.6 });

    /* ---- 4: prevention: a cap with a spark screen, a sweep, small hot fires of dry wood */
    const sq = (y, h) => loop(rect([CX - h, CX + h, CZ - h, CZ + h], y)), so = { r: 0.012, st: 4, speed: 0.3 };
    [TOP + 0.2, TOP + 0.38, TOP + 0.55].forEach((y) => b.pipe("safe", sq(y, 0.27), so));
    rect([CX - 0.27, CX + 0.27, CZ - 0.27, CZ + 0.27], 0).forEach(([x, , z]) => b.pipe("safe", [[x, TOP + 0.12, z], [x, TOP + 0.6, z]], so));
    b.duct("safe", [[CX - 0.36, TOP + 0.62, CZ], [CX + 0.36, TOP + 0.62, CZ]], { w: 0.72, h: 0.035, st: 4, speed: 0.3 });
    b.emit("ember", { at: [CX, LT + 0.04, CZ], dir: [0, 1, 0], len: 0.26, spread: 0.1, n: 10, st: 4, speed: 0.5, size: 0.9, legend: false });
    b.pipe("safe", [[-4.25, 0.82, 2.1], [-4.8, 0.95, 2.1], [-4.9, FB.y1 + 0.08, 2.1], [CX, LB + 0.05, CZ], [CX, 5.4, CZ]], { r: 0.016, st: 4, speed: 0.6 });
    b.pipe("safe", [[CX, 5.35, CZ], [CX, 5.75, CZ]], { r: 0.1, st: 4, speed: 1.2 });
    b.emit("creosote", { at: [CX, 5.3, CZ], dir: [0, -1, 0], len: 2.9, spread: 0.05, n: 14, st: 4, speed: 0.45, size: 1.0, area: [0.16, 0, 0.16], legend: false });
    b.pipe("safe", loop([[-4.58, Y1 + 0.02, 1.7], [-4.58, Y1 + 0.02, 2.5], [-4.58, FB.y1 + 0.05, 2.5], [-4.58, FB.y1 + 0.05, 1.7]]), { r: 0.014, st: 4, speed: 0 });
    b.pipe("safe", loop(rect([-4.6, -4.12, 2.92, 3.48], Y1 + 0.03)), { r: 0.014, st: 4, speed: 0 });
    b.emit("fire", { at: [-4.91, 0.82, 2.1], dir: [0, 1, 0], len: 0.55, spread: 0.06, n: 14, st: 4, speed: 1.0, size: 1.3, area: [0.16, 0, 0.32], legend: false });

    /* ---- 5: everyone out, 911 from outside, and an inspection before the next fire */
    const ex = { r: 0.045, st: 5, speed: 0.9 };
    b.pipe("exit", [[-3.4, Y1 + 0.2, 1.1], [-1.4, Y1 + 0.2, 3.7], [1.6, Y1 + 0.2, 3.7], [1.6, Y1 + 0.2, 4.4], [1.6, 0.1, 5.0], [1.6, 0.06, 6.2], [-2.6, 0.06, 6.2]], ex);
    b.pipe("exit", [[-3.0, Y2 + 0.2, 2.4], [-1.0, Y2 + 0.2, 3.7], [0, Y2 + 0.2, 3.7], [0, Y2 + 0.2, 3.4], [0, Y1 + 0.2, 0.5], [0.9, Y1 + 0.2, 0.5], [1.6, Y1 + 0.2, 3.0], [1.6, Y1 + 0.2, 3.7]], { ...ex, r: 0.03 });
    b.pipe("exit", Array.from({ length: 17 }, (_, i) => { const a = (i / 16) * Math.PI * 2; return [-3.2 + Math.cos(a) * 0.6, 0.04, 6.2 + Math.sin(a) * 0.6]; }), { r: 0.03, st: 5, speed: 0.4 });
    figure(b, "exit", [-3.2, 0.04, 6.2], 5, 1.35);
    b.wire("safe", [[CX, LT + 1.2, CZ], [CX, LT + 0.4, CZ], [CX, 6.0, CZ]], { r: 0.014, st: 5 });
    b.pipe("safe", [[CX, 6.1, CZ], [CX, 5.9, CZ]], { r: 0.05, st: 5, speed: 0.5 });
    b.emit("sun", { at: [CX, 5.88, CZ], dir: [0, -1, 0], len: 0.7, spread: 0.06, n: 10, st: 5, speed: 0.5, size: 0.9, legend: false });

    /* ---- labels */
    b.label("Fire in the firebox", [-4.7, 0.95, 2.1], 0); b.label("Hot gases rise up the flue", [CX, 4.2, CZ], 0); b.label("Clay flue liner", [CX + LH, 6.9, CZ + LH], 0); b.label("Masonry chimney", [SX0, 8.8, 2.6], 0);
    b.label("Smoke cooling as it rises", [CX, 4.2, CZ], 1); b.label("Creosote lining the flue", [CX, 6.3, CZ + LI - 0.02], 1); b.label("Thickest at the cold top", [CX, 8.7, CZ + LI - 0.04], 1);
    b.label("Creosote ignites", [CX, 5.6, CZ], 2); b.label("Flames out of the top", [CX + 0.2, LT + 1.2, CZ], 2); b.label("Sparks land on the roof", [-3.6, roofY(2.7), 2.7], 2);
    b.label("Cracked flue liner", [CX + LH, 5.6, 2.1], 3); b.label("Heat reaching the framing", [-4.93, 4.8, 2.8], 3); b.label("Flashing pulled loose", [-4.96, roofY(2.3) + 0.15, 2.3], 3);
    b.label("Cap with spark screen", [CX + 0.27, TOP + 0.5, CZ + 0.27], 4); b.label("Inspected and swept yearly", [CX, 5.6, CZ], 4); b.label("Small, hot fires", [-4.58, FB.y1, 2.5], 4); b.label("Dry, seasoned wood", [-4.36, 0.85, 3.4], 4);
    b.label("Everyone out", [0, Y2 + 0.2, 3.7], 5); b.label("Call 911 from outside", [-3.2, 2.25, 6.2], 5); b.label("Inspected before the next fire", [CX, 6.0, CZ], 5);
    b.label("Fireplace", [-4.6, 1.3, 2.1], -1, { key: true }); b.label("Clay flue liner", [CX + LH, 6.9, CZ + LH], -1, { key: true }); b.label("Masonry chimney", [SX0, 8.8, 2.6], -1, { key: true });
  }
};

export const NEW_HAZARDS = [{
  id: "chimney-fire", name: "Chimney fires", risk: "fire", when: "Wood-burning season",
  icon: "M2 17 12 9l10 8M5 14.6V21h14v-6.4M15 11.4V7h3v6.8M16.5 5.2c-1.3-.9-1.3-2.4 0-3.7 1.3 1.3 1.3 2.8 0 3.7",
  blurb: "", signs: [], prevent: [], act: [],
  view: CHIMNEY
}];
