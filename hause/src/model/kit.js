// Geometry kit for the teaching model. Everything in a system view is drawn with four accumulators, so a whole
// system costs a handful of draw calls:
//   Solid  — lit equipment bodies with outline edges, plus unlit glowing parts (flames, elements, lamps)
//   Flows  — pipes, ducts and wires whose colour bands move in the direction of flow and "draw on" by stage
//   Emit   — particle streams (air from a register, exhaust, soil gas, rain)
//   Panels — flat translucent colour patches (the heat map)
import * as THREE from "three";
import { Y1, Y2, Y3 } from "./shell.js";

// ---- pulling the floors apart
// Every vertex carries the storey it belongs to (0 basement and ground, 1 main, 2 upper, 3 attic and roof). One shared
// uniform lifts each storey by its number times GAP, so the house opens like a stack of trays. A part moves rigidly
// with its own storey; anything that runs between storeys (a riser, a stack, a stair) has ends on two storeys and
// stretches. The space under a floor counts as the ceiling of the room below.
export const GAP = 2.4;
export const explode = { value: 0 };
export const levelOf = (y, z = 0) => ((y > 5.9 && Math.abs(z) > 3.6) || y >= Y3 - 0.02 ? 3 : y >= Y2 - 0.02 ? 2 : y >= Y1 - 0.02 ? 1 : 0);
export const lift = (y, z = 0) => y + explode.value * GAP * levelOf(y, z);
const LIFT_PARS = `attribute float aLv; uniform float uExplode;`, LIFT = `uExplode * ${GAP.toFixed(2)} * aLv`;
// make a built-in three.js material lift its vertices by storey
export function liftable(mat) {
  mat.onBeforeCompile = (sh) => {
    sh.uniforms.uExplode = explode;
    sh.vertexShader = sh.vertexShader.replace("#include <common>", "#include <common>\n" + LIFT_PARS).replace("#include <begin_vertex>", "#include <begin_vertex>\ntransformed.y += " + LIFT + ";");
  };
  mat.customProgramCacheKey = () => "hause-lift";
  return mat;
}
const lvAttr = (geo, arr) => geo.setAttribute("aLv", new THREE.Float32BufferAttribute(arr, 1));

// What each kind of line carries: colour, the legend name and, for the common ones, a plain sentence about it (d). `to` is the colour the flow fades to along its run.
export const KIND = {
  supply: { c: 0xff9a4d, n: "Warm supply air", d: "Air the furnace has heated, on its way to the floor registers in every room." },
  cool: { c: 0x6fd6ff, n: "Cooled supply air", d: "Air the cooling coil has chilled, on its way to every room." },
  ret: { c: 0x8c9cff, n: "Return air", d: "Room air on its way back to the furnace to be filtered and heated or cooled again." },
  fresh: { c: 0x7df9c0, n: "Fresh outdoor air", d: "Outdoor air brought in on purpose, so the house is not breathing through its cracks." },
  stale: { c: 0xc9a27a, n: "Stale indoor air", d: "Used indoor air, with its moisture and smells, on its way outside." },
  gas: { c: 0xffd84d, n: "Natural gas", d: "Fuel from the street, in its own pipe from the meter to each gas appliance." },
  flue: { c: 0xe0705a, n: "Hot exhaust", d: "Burnt gases from a flame, leaving the house through a metal vent or chimney." },
  pvc: { c: 0xc8ccd2, n: "Cool exhaust / intake air", d: "The plastic pipes of a high-efficiency appliance: one brings air in, one carries cooled exhaust out." },
  hot: { c: 0xff5a3c, n: "Hot water", d: "Water that has been through the water heater, on its way to hot taps and appliances." },
  cold: { c: 0x3fa9ff, n: "Cold water", d: "Water under pressure from the street, on its way to every tap, toilet and the water heater." },
  hard: { c: 0x9fb8a8, n: "Hard water, untreated", d: "Water as it arrives, before a softener or filter has treated it." },
  brine: { c: 0xf2ead0, n: "Salt brine", d: "Salt water the softener uses to clean itself, then sends to the drain." },
  warm: { c: 0xffa040, n: "Warm return water", d: "Heating water coming back to the boiler after giving up its heat." },
  mix: { c: 0xffb8a0, n: "Warm water, mixed", d: "Hot and cold water after they have met inside the tap." },
  seep: { c: 0xd8964a, n: "Water behind the wall", d: "Water that got past the joint or the tile and is soaking the wood." },
  warmw: { c: 0xffc0a0, n: "Warm wash water", d: "Clean water that the seat has warmed with electricity." },
  dye: { c: 0x3f6fff, n: "Colour from the tank", d: "Food colouring that shows where the water sneaks out." },
  bubbles: { c: 0xf2fbff, n: "Air in the water", d: "Small bubbles of ordinary air. At the tip of a tap they are wanted. In a drain they mean that the pipe cannot breathe." },
  sewer: { c: 0xc9c24a, n: "Sewer gas", d: "Smelly gas from the drains. It can make you ill, and it can burn. Water in the trap keeps it out." },
  drain: { c: 0x9fb48a, n: "Drain / waste", d: "Used water leaving by gravity through sloped pipes to the sewer. Nothing pumps it." },
  vent: { c: 0xb9bccd, n: "Plumbing vent (air)", d: "Pipes that carry only air. They let air in behind draining water and send sewer gas out above the roof." },
  storm: { c: 0x58b7ff, n: "Rain and groundwater", d: "Rain, snowmelt and water in the soil, which the house must steer away from the basement." },
  wire: { c: 0xffc94a, n: "Electricity (AC)", d: "Power from the street, through the meter and the panel, out to every light, outlet and appliance." },
  wireb: { c: 0xff8a5c, n: "Electricity, second side", d: "The other live wire from the street. Between the two live wires there are 240 volts." },
  neutral: { c: 0xe8eef2, n: "Return path (white wire)", d: "The way back to the panel. Electricity only flows if it can come back." },
  backfeed: { c: 0xff5a4d, n: "Power running backward", d: "Power pushed from the house out into the street. It can kill the people who repair the lines." },
  wireheat: { c: 0xff6a3d, n: "Heat in the wire", d: "Too much current, or a loose joint, makes the wire hot. This is how electrical fires start." },
  leakamp: { c: 0xff4f6d, n: "Leaking current", d: "Electricity taking a wrong way, for example through a person into the floor." },
  arc: { c: 0xfff2a0, n: "Sparks", d: "Electricity jumping across a gap. It is hot enough to light wood." },
  dc: { c: 0x7df9c0, n: "Solar power (DC)", d: "Power straight from the solar panels, before an inverter turns it into house power." },
  ctrl: { c: 0xc6f24e, n: "Control signal", d: "A low-voltage signal, such as the thermostat telling the furnace to start." },
  hotgas: { c: 0xff7ad1, n: "Refrigerant: hot gas", d: "Refrigerant after the compressor has squeezed it. It is hot and ready to give up heat." },
  liquid: { c: 0xa98cff, n: "Refrigerant: liquid", d: "Refrigerant that has given up its heat and turned to liquid." },
  coldgas: { c: 0x74c7ff, n: "Refrigerant: cool gas", d: "Refrigerant that has soaked up heat and is going back to the compressor." },
  loopout: { c: 0x45b8d8, n: "Ground loop: out to the ground", d: "Fluid heading out to the buried loop to trade heat with the ground." },
  loopin: { c: 0x5fe0a0, n: "Ground loop: back, warmer", d: "Fluid coming back from the ground loop, carrying the heat it picked up." },
  radon: { c: 0xd98cff, n: "Radon in soil gas", d: "A gas from the soil with no smell or colour. It is harmful to breathe over many years." },
  heat: { c: 0xff6a3d, n: "Heat leaving the house", d: "Heat escaping through the roof, walls, windows and gaps." },
  melt: { c: 0x9fd8ff, n: "Meltwater", d: "Snow on the roof that has melted and is running toward the eaves." },
  sun: { c: 0xffe08a, n: "Sunlight", d: "Sunlight landing on the roof or the solar panels." },
  ground: { c: 0x5fe07a, n: "Grounding and bonding", d: "A safety path that carries stray electricity into the earth." },
  snow: { c: 0xdfe9f2, n: "Snow and ice", d: "Snow and ice sitting on the house." },
  attic: { c: 0xe8c48a, n: "Attic air", d: "Outdoor air that came in at the eaves, leaving near the peak and taking heat and moisture with it." },
  leak: { c: 0xffb38a, n: "Warm, moist house air", d: "Warm, damp indoor air slipping into a cold space, where its moisture can freeze or condense." },
  outair: { c: 0xa8e6c0, n: "Outdoor air", d: "Ordinary air from the yard, pulled past the hot fins to carry the heat away." },
  hotair: { c: 0xff8f6a, n: "Heat from the house", d: "Hot air blown out of the top of the outdoor unit. The heat in it came from your rooms." },
  roomair: { c: 0x8fe0d0, n: "Room air", d: "Ordinary air from inside the house." },
  burnair: { c: 0x7fd8ff, n: "Air for the flame", d: "Outdoor air on its way in to feed the fire. It never mixes with the air in the room." },
  hearth: { c: 0xffa45c, n: "Warmth for the room", d: "Heat from the fireplace that stays in the room and keeps you warm." },
  coldair: { c: 0x86b8ff, n: "Cold, heavy air", d: "Cold air sinks. With no fire, it falls down the chimney and pushes against the smoke." },
  dryair: { c: 0xff8a5a, n: "Hot dryer air", d: "Room air the dryer has heated, on its way through the wet clothes." },
  lint: { c: 0xd8c6e6, n: "Lint", d: "Tiny fibres that rub off clothes. Lint is light, sticks to everything and burns easily." },
  load: { c: 0xffb347, n: "Weight on the structure", d: "The weight of the house and everything on it, on its way down to the ground." },
  lift: { c: 0xff7ab8, n: "Pull of the spring", d: "Steel cables pulled tight by the spring. They carry the weight of the door. Never touch them." },
  sprinkler: { c: 0xff5f7a, n: "Sprinkler water", d: "Water kept waiting under pressure. A sprinkler head opens only when the heat of a fire reaches it." },
  magnet: { c: 0x9d8cff, n: "Magnetic field", d: "An invisible field that makes the pan itself get hot. The glass is only warmed by the pan." },
  steam: { c: 0xe6eef5, n: "Steam", d: "Water boiled into a hot vapour. It rises, fills the room and finds every gap." },
  smoke: { c: 0xa8b0ba, n: "Smoke", d: "Smoke, which rises and spreads along ceilings first." },
  exit: { c: 0x5fe07a, n: "Way out", d: "The way out of the house in an emergency." },
  hail: { c: 0xeaf2fa, n: "Hail" },
  co: { c: 0xff6fae, n: "Carbon monoxide", d: "A gas from burning fuel that you cannot see or smell. It is dangerous to breathe." },
  mould: { c: 0x7fbf4f, n: "Mould spores" },
  asb: { c: 0xffb347, n: "Possible asbestos" },
  lead: { c: 0x9aa5ff, n: "Possible lead" },
  fire: { c: 0xff7a2a, n: "Flame", d: "Open flame." },
  ember: { c: 0xffa040, n: "Embers" },
  wind: { c: 0xbfe3ff, n: "Wind", d: "Wind pushing on the house." },
  uplift: { c: 0xff5a8a, n: "Wind uplift" },
  surge: { c: 0xfff27a, n: "Power surge" },
  crack: { c: 0xff8a5a, n: "Crack" },
  root: { c: 0xa07a4a, n: "Roots and branches" },
  creosote: { c: 0x7a4a2a, n: "Creosote" },
  pest: { c: 0xc8a888, n: "Mice and pests" },
  risk: { c: 0xffb347, n: "Fall risk" },
  safe: { c: 0x5fe07a, n: "Safer setup" },
  polyb: { c: 0xa8adb3, n: "Polybutylene (grey)" },
  kitec: { c: 0xff8a3d, n: "Kitec, hot side (orange)" },
  kitecb: { c: 0x3a7bd5, n: "Kitec, cold side (blue)" },
  galv: { c: 0x9a948a, n: "Galvanized steel" },
  rust: { c: 0xa0522d, n: "Rust" },
  castiron: { c: 0x7a6a62, n: "Cast iron drain" },
  copperh: { c: 0xd9824a, n: "Copper, hot side" }, copperc: { c: 0xa86a40, n: "Copper, cold side" },
  chill: { c: 0x6fd6ff, n: "Cold air", d: "Freezer air, moved around the food by a small fan." },
  roomheat: { c: 0xff8a4a, n: "Heat going into the room", d: "Heat taken out of the food, let go into the kitchen. You can feel it near the floor." },
  frost: { c: 0x9fd8ff, n: "Melted frost", d: "Frost that was melted off the cold coil, running down to the pan underneath." }
};

// equipment tones
export const TONE = { body: 0x20252c, dark: 0x15191e, steel: 0x4a525d, white: 0xb9beba, copper: 0xb87333, pvc: 0xcfd3d6, soil: 0x3a332b, edge: 0x8f9aa6 };

const _c = new THREE.Color(), _v = new THREE.Vector3(), _m = new THREE.Matrix4(), _q = new THREE.Quaternion(), _e = new THREE.Euler();
const rgb = (hex) => { _c.setHex(hex); return [_c.r, _c.g, _c.b]; };
const UNIT = new THREE.Vector3(1, 1, 1);
const matrix = (at, rot) => { _e.set(rot ? rot[0] : 0, rot ? rot[1] : 0, rot ? rot[2] : 0); _q.setFromEuler(_e); return new THREE.Matrix4().compose(new THREE.Vector3(at[0], at[1], at[2]), _q, UNIT); };

/* ------------------------------------------------------------------ Solid */
const BOX_FACES = [
  [[1, 0, 0], [[1, -1, 1], [1, -1, -1], [1, 1, -1], [1, 1, 1]]],
  [[-1, 0, 0], [[-1, -1, -1], [-1, -1, 1], [-1, 1, 1], [-1, 1, -1]]],
  [[0, 1, 0], [[-1, 1, 1], [1, 1, 1], [1, 1, -1], [-1, 1, -1]]],
  [[0, -1, 0], [[-1, -1, -1], [1, -1, -1], [1, -1, 1], [-1, -1, 1]]],
  [[0, 0, 1], [[-1, -1, 1], [1, -1, 1], [1, 1, 1], [-1, 1, 1]]],
  [[0, 0, -1], [[1, -1, -1], [-1, -1, -1], [-1, 1, -1], [1, 1, -1]]]
];
const BOX_EDGES = [[0, 1], [1, 3], [3, 2], [2, 0], [4, 5], [5, 7], [7, 6], [6, 4], [0, 4], [1, 5], [2, 6], [3, 7]];

export class Solid {
  // lv: the storey of the part being added (null: decide vertex by vertex, for free lines)
  constructor() { this.p = []; this.n = []; this.c = []; this.pl = []; this.gp = []; this.gc = []; this.gl = []; this.e = []; this.ec = []; this.el = []; this.lv = null; }
  _tri(M, N, pts, col, glow) {
    const P = glow ? this.gp : this.p, Cc = glow ? this.gc : this.c, L = glow ? this.gl : this.pl;
    for (const pt of pts) { _v.set(pt[0], pt[1], pt[2]).applyMatrix4(M); P.push(_v.x, _v.y, _v.z); Cc.push(col[0], col[1], col[2]); L.push(this.lv == null ? levelOf(_v.y, _v.z) : this.lv); if (!glow) this.n.push(N.x, N.y, N.z); }
  }
  _edge(M, a, b, col) {
    for (const q of [a, b]) { _v.set(q[0], q[1], q[2]).applyMatrix4(M); this.e.push(_v.x, _v.y, _v.z); this.ec.push(col[0], col[1], col[2]); this.el.push(this.lv == null ? levelOf(_v.y, _v.z) : this.lv); }
  }
  // box centred at `at` with size s; o: { rot:[x,y,z], glow:true (unlit), edge: colour | false, wire:true (outline only) }
  box(at, s, color = TONE.body, o = {}) {
    const M = matrix(at, o.rot), col = rgb(color), hx = s[0] / 2, hy = s[1] / 2, hz = s[2] / 2, N = new THREE.Vector3();
    const nm = new THREE.Matrix3().setFromMatrix4(M);
    this.lv = o.lv == null ? levelOf(at[1], at[2]) : o.lv;
    for (const [n, q] of BOX_FACES) {
      N.set(n[0], n[1], n[2]).applyMatrix3(nm);
      const v = q.map((k) => [k[0] * hx, k[1] * hy, k[2] * hz]);
      if (!o.wire) this._tri(M, N, [v[0], v[1], v[2], v[0], v[2], v[3]], col, o.glow);
    }
    if (o.edge !== false) {
      const ec = rgb(o.edge || (o.glow ? color : TONE.edge));
      const cs = []; for (let i = 0; i < 8; i++) cs.push([(i & 1 ? 1 : -1) * hx, (i & 2 ? 1 : -1) * hy, (i & 4 ? 1 : -1) * hz]);
      for (const [a, b] of BOX_EDGES) this._edge(M, cs[a], cs[b], ec);
    }
    this.lv = null;
    return this;
  }
  // cylinder centred at `at`, radius r, length h along `axis` ("x" | "y" | "z"); o: { seg, glow, edge, r2 (far-end radius) }
  cyl(at, r, h, color = TONE.body, o = {}) {
    const axis = o.axis || "y", rot = axis === "x" ? [0, 0, -Math.PI / 2] : axis === "z" ? [Math.PI / 2, 0, 0] : o.rot;
    const M = matrix(at, rot), nm = new THREE.Matrix3().setFromMatrix4(M), col = rgb(color), seg = o.seg || 16, r2 = o.r2 == null ? r : o.r2, N = new THREE.Vector3();
    const ring = (i, y, rr) => { const a = (i / seg) * Math.PI * 2; return [Math.cos(a) * rr, y, Math.sin(a) * rr]; };
    this.lv = o.lv == null ? levelOf(at[1], at[2]) : o.lv;
    for (let i = 0; i < seg; i++) {
      const a0 = ring(i, -h / 2, r), a1 = ring(i + 1, -h / 2, r), b0 = ring(i, h / 2, r2), b1 = ring(i + 1, h / 2, r2), am = ((i + 0.5) / seg) * Math.PI * 2;
      N.set(Math.cos(am), 0, Math.sin(am)).applyMatrix3(nm);
      this._tri(M, N, [a0, b0, b1, a0, b1, a1], col, o.glow);
      N.set(0, 1, 0).applyMatrix3(nm); this._tri(M, N, [[0, h / 2, 0], b1, b0], col, o.glow);
      N.set(0, -1, 0).applyMatrix3(nm); this._tri(M, N, [[0, -h / 2, 0], a0, a1], col, o.glow);
      if (o.edge !== false) { const ec = rgb(o.edge || (o.glow ? color : TONE.edge)); this._edge(M, a0, a1, ec); this._edge(M, b0, b1, ec); if (i % (seg / 4) === 0) this._edge(M, a0, b0, ec); }
    }
    this.lv = null;
    return this;
  }
  // a free line (thermostat wire, outline of something flat)
  line(pts, color = TONE.edge) { const col = rgb(color), M = new THREE.Matrix4(); for (let i = 1; i < pts.length; i++) this._edge(M, pts[i - 1], pts[i], col); return this; }
  build() {
    const g = new THREE.Group();
    if (this.p.length) {
      const geo = new THREE.BufferGeometry();
      geo.setAttribute("position", new THREE.Float32BufferAttribute(this.p, 3)); geo.setAttribute("normal", new THREE.Float32BufferAttribute(this.n, 3)); geo.setAttribute("color", new THREE.Float32BufferAttribute(this.c, 3));
      lvAttr(geo, this.pl);
      const body = new THREE.Mesh(geo, liftable(new THREE.MeshLambertMaterial({ vertexColors: true })));
      g.add(body); g.userData.body = body;
    }
    if (this.gp.length) {
      const geo = new THREE.BufferGeometry();
      geo.setAttribute("position", new THREE.Float32BufferAttribute(this.gp, 3)); geo.setAttribute("color", new THREE.Float32BufferAttribute(this.gc, 3));
      lvAttr(geo, this.gl);
      g.add(new THREE.Mesh(geo, liftable(new THREE.MeshBasicMaterial({ vertexColors: true, toneMapped: false }))));
    }
    if (this.e.length) {
      const geo = new THREE.BufferGeometry();
      geo.setAttribute("position", new THREE.Float32BufferAttribute(this.e, 3)); geo.setAttribute("color", new THREE.Float32BufferAttribute(this.ec, 3));
      lvAttr(geo, this.el);
      g.add(new THREE.LineSegments(geo, liftable(new THREE.LineBasicMaterial({ vertexColors: true, transparent: true, opacity: 0.85, toneMapped: false }))));
    }
    return g;
  }
}

/* ------------------------------------------------------------------ Flows */
const FLOW_VERT = `
attribute vec3 aCol; attribute float aU; attribute float aS; attribute float aSpd; attribute vec2 aK; ${LIFT_PARS}
varying vec3 vCol; varying float vU; varying float vS; varying float vSpd; varying vec3 vN; varying vec2 vK;
#include <clipping_planes_pars_vertex>
void main() { vCol = aCol; vK = aK; vU = aU; vS = aS; vSpd = aSpd; vN = normalize(normalMatrix * normal); vec3 p = position; p.y += ${LIFT}; vec4 mvPosition = modelViewMatrix * vec4(p, 1.0); gl_Position = projectionMatrix * mvPosition;
#include <clipping_planes_vertex>
}`;
const PRECISION = `
#ifdef GL_FRAGMENT_PRECISION_HIGH
precision highp float;
#else
precision mediump float;
#endif`;
const FLOW_FRAG = PRECISION + `
uniform float uTime; uniform float uReveal; uniform float uFocus; uniform float uDim; uniform float uGain; uniform float uPick; uniform float uAlso;
varying vec3 vCol; varying float vU; varying float vS; varying float vSpd; varying vec3 vN; varying vec2 vK;
#include <clipping_planes_pars_fragment>
void main() {
#include <clipping_planes_fragment>
  if (vS > uReveal) discard;
  float d = fract(vU * 1.7 - uTime * vSpd);
  float pulse = smoothstep(0.0, 0.14, d) * (1.0 - smoothstep(0.42, 0.72, d));
  if (vSpd == 0.0) pulse = 0.35;
  float rim = pow(1.0 - abs(vN.z), 1.6);
  float head = smoothstep(uReveal - 0.22, uReveal, vS) * step(uReveal, 98.0);
  float st = floor(vS);
  float lit = uFocus < 0.0 ? 1.0 : (abs(st - uFocus) < 0.5 ? 1.25 : uDim);
  vec3 col = vCol * (0.26 + 1.05 * pulse + 0.4 * rim) * lit + vCol * head * 1.6;
  float pk = uPick < 0.0 ? 1.0 : (((vK.x > uPick - 0.5 && vK.x < max(uPick, uAlso) + 0.5) || (vK.y > uPick - 0.5 && vK.y < max(uPick, uAlso) + 0.5)) ? 1.3 : 0.045);
  gl_FragColor = vec4(col * uGain * pk, 1.0);
}`;

export class Flows {
  // kid, kid2: what the next run carries (its place in KIND), so one kind can be picked out and the rest dimmed
  constructor() { this.p = []; this.n = []; this.c = []; this.u = []; this.s = []; this.v = []; this.l = []; this.k = []; this.kid = -2; this.kid2 = -2; }
  _run(pts, st, speed, colA, colB, section) {
    const P = pts.map((q) => new THREE.Vector3(q[0], q[1], q[2])); let total = 0; const lens = [];
    for (let i = 1; i < P.length; i++) { const l = P[i].distanceTo(P[i - 1]); lens.push(l); total += l; }
    if (total < 1e-5) return;
    const g = section.gain || 1, f = section.freq || 1, a = rgb(colA).map((x) => x * g), b = rgb(colB == null ? colA : colB).map((x) => x * g); let run = 0;
    const dir = new THREE.Vector3(), side = new THREE.Vector3(), up = new THREE.Vector3(), A = new THREE.Vector3(), B = new THREE.Vector3();
    for (let i = 1; i < P.length; i++) {
      const len = lens[i - 1]; if (len < 1e-5) continue;
      dir.subVectors(P[i], P[i - 1]).normalize();
      if (Math.abs(dir.y) > 0.95) side.set(1, 0, 0); else side.set(0, 1, 0).cross(dir).normalize();
      up.crossVectors(dir, side).normalize();
      const ext = section.ext, first = i === 1, last = i === P.length - 1;
      A.copy(P[i - 1]).addScaledVector(dir, first ? 0 : -ext); B.copy(P[i]).addScaledVector(dir, last ? 0 : ext);
      const t0 = run / total, t1 = (run + len) / total, ring = section.ring(side, up), k = ring.length, lA = levelOf(P[i - 1].y, P[i - 1].z), lB = levelOf(P[i].y, P[i].z);
      for (let j = 0; j < k; j++) {
        const r0 = ring[j], r1 = ring[(j + 1) % k];
        const quad = [[A, r0, t0, run], [B, r0, t1, run + len], [B, r1, t1, run + len], [A, r0, t0, run], [B, r1, t1, run + len], [A, r1, t0, run]];
        for (const [base, r, t, u] of quad) {
          this.p.push(base.x + r.o.x, base.y + r.o.y, base.z + r.o.z); this.n.push(r.n.x, r.n.y, r.n.z);
          this.c.push(a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t);
          this.u.push(u * f); this.s.push(st + t * 0.98); this.v.push(speed * f); this.l.push(base === A ? lA : lB); this.k.push(this.kid, this.kid2);
        }
      }
      run += len;
    }
  }
  // round pipe / wire
  pipe(pts, r, st, speed, colA, colB) {
    const seg = r < 0.03 ? 5 : 8;
    this._run(pts, st, speed, colA, colB, { ext: r * 0.6, gain: r >= 0.07 ? 0.7 : 1, freq: r >= 0.07 ? 0.6 : 1, ring: (side, up) => { const out = []; for (let j = 0; j < seg; j++) { const a = (j / seg) * Math.PI * 2, n = new THREE.Vector3().addScaledVector(side, Math.cos(a)).addScaledVector(up, Math.sin(a)); out.push({ n, o: n.clone().multiplyScalar(r) }); } return out; } });
  }
  // rectangular duct, w across and h tall
  duct(pts, w, h, st, speed, colA, colB) {
    this._run(pts, st, speed, colA, colB, { ext: Math.min(w, h) / 2, gain: 0.5, freq: 0.45, ring: (side, up) => {
      const out = [], vertical = Math.abs(up.y) < 0.5, hw = (vertical ? h : w) / 2, hh = (vertical ? w : h) / 2;
      [[1, 1], [-1, 1], [-1, -1], [1, -1]].forEach(([sx, sy]) => { out.push({ n: new THREE.Vector3().addScaledVector(side, sx).addScaledVector(up, sy).normalize(), o: new THREE.Vector3().addScaledVector(side, sx * hw).addScaledVector(up, sy * hh) }); });
      return out; } });
  }
  build(uniforms) {
    if (!this.p.length) return null;
    const geo = new THREE.BufferGeometry();
    geo.setAttribute("position", new THREE.Float32BufferAttribute(this.p, 3)); geo.setAttribute("normal", new THREE.Float32BufferAttribute(this.n, 3));
    geo.setAttribute("aCol", new THREE.Float32BufferAttribute(this.c, 3)); geo.setAttribute("aU", new THREE.Float32BufferAttribute(this.u, 1));
    geo.setAttribute("aS", new THREE.Float32BufferAttribute(this.s, 1)); geo.setAttribute("aSpd", new THREE.Float32BufferAttribute(this.v, 1)); geo.setAttribute("aK", new THREE.Float32BufferAttribute(this.k, 2)); lvAttr(geo, this.l);
    const mat = new THREE.ShaderMaterial({ uniforms, vertexShader: FLOW_VERT, fragmentShader: FLOW_FRAG, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide, clipping: true });
    const mesh = new THREE.Mesh(geo, mat); mesh.renderOrder = 3; return mesh;
  }
}

/* ------------------------------------------------------------------- Emit */
const EMIT_VERT = `
attribute vec3 aDir; attribute vec3 aOff; attribute vec4 aSeed; attribute vec3 aCol; attribute float aS; attribute float aK; ${LIFT_PARS}
uniform float uTime; uniform float uReveal; uniform float uScale; uniform float uFocus; uniform float uDim; uniform float uGain; uniform float uPick; uniform float uAlso;
varying vec3 vCol; varying float vA;
#include <clipping_planes_pars_vertex>
void main() {
  float t = fract(aSeed.x + uTime * aSeed.y);
  vec3 p = position + aDir * t + aOff * (0.25 + t); p.y += ${LIFT};
  vec4 mv = modelViewMatrix * vec4(p, 1.0); vec4 mvPosition = mv;
#include <clipping_planes_vertex>
  float on = step(aS, uReveal);
  float lit = uFocus < 0.0 ? 1.0 : (abs(floor(aS) - uFocus) < 0.5 ? 1.2 : uDim);
  float pk = uPick < 0.0 ? 1.0 : ((aK > uPick - 0.5 && aK < max(uPick, uAlso) + 0.5) ? 1.2 : 0.04);
  vA = sin(3.14159 * t) * on * lit * uGain * pk; vCol = aCol;
  gl_PointSize = aSeed.z * uScale * on / max(0.1, -mv.z);
  gl_Position = projectionMatrix * mv;
}`;
const EMIT_FRAG = PRECISION + `
varying vec3 vCol; varying float vA;
#include <clipping_planes_pars_fragment>
void main() {
#include <clipping_planes_fragment>
  vec2 q = gl_PointCoord - 0.5; float d = dot(q, q) * 4.0; if (d > 1.0) discard; float a = (1.0 - d); gl_FragColor = vec4(vCol * a * (0.45 + a) * vA, 1.0); }`;

export class Emit {
  constructor() { this.p = []; this.d = []; this.o = []; this.s = []; this.c = []; this.st = []; this.l = []; this.k = []; this.seed = 7; }
  _r() { this.seed = (this.seed * 16807) % 2147483647; return this.seed / 2147483647; }
  // n particles leaving `at` (or anywhere in the box `area` [w,h,d] around it) along dir*len, spreading by `spread`
  add({ at, dir, len = 1, spread = 0.15, n = 14, color, st = 0, speed = 0.4, size = 1, area, kid = -2 }) {
    const col = rgb(color), L = Math.hypot(dir[0], dir[1], dir[2]) || 1, lv = levelOf(at[1] + 0.03, at[2]);
    for (let i = 0; i < n; i++) {
      const ax = area ? (this._r() - 0.5) * area[0] : 0, ay = area ? (this._r() - 0.5) * area[1] : 0, az = area ? (this._r() - 0.5) * area[2] : 0;
      this.p.push(at[0] + ax, at[1] + ay, at[2] + az); this.d.push((dir[0] / L) * len, (dir[1] / L) * len, (dir[2] / L) * len);
      this.o.push((this._r() - 0.5) * 2 * spread, (this._r() - 0.5) * 2 * spread, (this._r() - 0.5) * 2 * spread);
      this.s.push(this._r(), speed * (0.75 + this._r() * 0.5), size * (0.7 + this._r() * 0.6), 0); this.c.push(col[0], col[1], col[2]); this.st.push(st + 0.5); this.l.push(lv); this.k.push(kid);
    }
  }
  build(uniforms) {
    if (!this.p.length) return null;
    const geo = new THREE.BufferGeometry();
    geo.setAttribute("position", new THREE.Float32BufferAttribute(this.p, 3)); geo.setAttribute("aDir", new THREE.Float32BufferAttribute(this.d, 3));
    geo.setAttribute("aOff", new THREE.Float32BufferAttribute(this.o, 3)); geo.setAttribute("aSeed", new THREE.Float32BufferAttribute(this.s, 4));
    geo.setAttribute("aCol", new THREE.Float32BufferAttribute(this.c, 3)); geo.setAttribute("aS", new THREE.Float32BufferAttribute(this.st, 1)); geo.setAttribute("aK", new THREE.Float32BufferAttribute(this.k, 1)); lvAttr(geo, this.l);
    const mat = new THREE.ShaderMaterial({ uniforms, vertexShader: EMIT_VERT, fragmentShader: EMIT_FRAG, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, depthTest: true, clipping: true });
    const pts = new THREE.Points(geo, mat); pts.frustumCulled = false; pts.renderOrder = 4; return pts;
  }
}

/* ----------------------------------------------------------------- Panels */
// heat-map colour for v in 0..1: deep blue, teal, yellow, orange, red
export function heatColor(v) {
  const stops = [[0, [0.05, 0.1, 0.45]], [0.25, [0.0, 0.5, 0.7]], [0.5, [0.2, 0.75, 0.3]], [0.72, [1.0, 0.8, 0.1]], [0.88, [1.0, 0.42, 0.08]], [1, [1.0, 0.12, 0.1]]];
  v = Math.min(1, Math.max(0, v));
  for (let i = 1; i < stops.length; i++) if (v <= stops[i][0]) { const [a, ca] = stops[i - 1], [b, cb] = stops[i], t = (v - a) / (b - a); return [ca[0] + (cb[0] - ca[0]) * t, ca[1] + (cb[1] - ca[1]) * t, ca[2] + (cb[2] - ca[2]) * t]; }
  return stops[stops.length - 1][1];
}
export class Panels {
  constructor() { this.p = []; this.c = []; this.l = []; }
  // quad through four corners (in order), coloured by heat value v (or a hex colour when o.color is set)
  quad(a, b, c, d, v, o = {}) {
    const col = o.color != null ? rgb(o.color) : heatColor(v), k = o.gain == null ? 1 : o.gain, lv = levelOf((a[1] + b[1] + c[1] + d[1]) / 4 + 0.01, (a[2] + b[2] + c[2] + d[2]) / 4);
    for (const q of [a, b, c, a, c, d]) { this.p.push(q[0], q[1], q[2]); this.c.push(col[0] * k, col[1] * k, col[2] * k); this.l.push(lv); }
  }
  build() {
    if (!this.p.length) return null;
    const geo = new THREE.BufferGeometry();
    geo.setAttribute("position", new THREE.Float32BufferAttribute(this.p, 3)); geo.setAttribute("color", new THREE.Float32BufferAttribute(this.c, 3)); lvAttr(geo, this.l);
    const mesh = new THREE.Mesh(geo, liftable(new THREE.MeshBasicMaterial({ vertexColors: true, transparent: true, opacity: 0.5, depthWrite: false, side: THREE.DoubleSide, toneMapped: false })));
    mesh.renderOrder = 2; return mesh;
  }
}

/* ----------------------------------------------------------------- Flames */
// Moving fire and drifting smoke, each on an upright card that turns to face you. at is the middle of its base.
const CARD_VERT = `uniform vec3 uAt; uniform vec2 uSize; varying vec2 vUv;
void main() { vUv = uv; vec3 r = normalize(vec3(viewMatrix[0][0], 0.0, viewMatrix[2][0]) + vec3(1e-5, 0.0, 0.0)); vec3 p = uAt + r * position.x * uSize.x + vec3(0.0, uv.y * uSize.y, 0.0); gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.0); }`;
const CARD_FRAG = `uniform float uTime, uSeed, uSmoke; varying vec2 vUv;
float h21(vec2 p) { p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
float ns(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f); return mix(mix(h21(i), h21(i + vec2(1.0, 0.0)), f.x), mix(h21(i + vec2(0.0, 1.0)), h21(i + vec2(1.0, 1.0)), f.x), f.y); }
float fb(vec2 p) { return ns(p) * 0.53 + ns(p * 2.1 + 7.0) * 0.29 + ns(p * 4.3 + 3.0) * 0.18; }
void main() {
  float x = vUv.x * 2.0 - 1.0, y = vUv.y, t = uTime;
  if (uSmoke > 0.5) {
    float n = fb(vec2(x * 1.6 + uSeed, y * 2.6 - t * 0.5)), sway = (fb(vec2(uSeed + 9.0, y * 1.8 - t * 0.35)) - 0.5) * y * 0.9;
    float d = abs(x + sway) / (0.24 + y * 0.6), a = smoothstep(1.0, 0.25, d) * smoothstep(0.28, 0.72, n) * smoothstep(0.0, 0.12, y) * smoothstep(1.0, 0.55, y) * 0.62;
    if (a < 0.01) discard; gl_FragColor = vec4(mix(vec3(0.24, 0.25, 0.26), vec3(0.62, 0.64, 0.66), n), a); return;
  }
  float n = fb(vec2(x * 1.9 + uSeed * 3.1, y * 2.3 - t * 1.7)), m = fb(vec2(x * 4.2 - uSeed, y * 4.0 - t * 2.9));
  float wob = (n - 0.5) * (0.25 + y * 1.1), wide = mix(0.62, 0.05, pow(y, 0.75)) * (0.8 + 0.5 * n);
  float core = 1.0 - abs(x + wob) / max(0.02, wide), heat = core * (1.15 - y * 0.75) + (m - 0.5) * 0.75 * (0.35 + y);
  heat *= smoothstep(0.0, 0.05, y); float a = smoothstep(0.04, 0.34, heat) * smoothstep(1.0, 0.8, y);
  if (a < 0.01) discard;
  vec3 c = mix(vec3(0.78, 0.13, 0.02), vec3(1.0, 0.42, 0.05), smoothstep(0.08, 0.4, heat)); c = mix(c, vec3(1.0, 0.76, 0.2), smoothstep(0.36, 0.68, heat)); c = mix(c, vec3(1.0, 0.96, 0.74), smoothstep(0.66, 1.0, heat));
  gl_FragColor = vec4(c, a * 0.96);
}`;
export function flame(uniforms, at, h, w, { smoke = false, seed = 1 } = {}) {
  const mat = new THREE.ShaderMaterial({ uniforms: { uTime: uniforms.uTime, uAt: { value: new THREE.Vector3(...at) }, uSize: { value: new THREE.Vector2(w, h) }, uSeed: { value: seed * 1.37 }, uSmoke: { value: smoke ? 1 : 0 } }, vertexShader: CARD_VERT, fragmentShader: CARD_FRAG, transparent: true, depthWrite: false, side: THREE.DoubleSide });
  const m = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), mat); m.position.set(at[0], at[1] + h / 2, at[2]); m.frustumCulled = false; m.renderOrder = smoke ? 5 : 6; return m;
}
