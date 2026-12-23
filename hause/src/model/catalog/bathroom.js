// The bathroom: the room with the most plumbing, power and moisture in the smallest space. These views draw their own
// room, larger than life, with nothing of the house around it. One metre is about 1.6 units; the floor is at F.
import { YB, KIND, TONE } from "./common.js";

const F = 1, C = 5.3, WHITE = 0xe4e7e6, GLASS = 0x9fd8ff, TILE = 0x4a5a66, WOOD = 0x8a6a48;
const own = (dist = 17, az = 0.55, el = 0.42, target = [0, 2.6, 0]) => ({ home: { target, az, el, dist } });

// floor, joists, back wall and left wall; the other two sides are left open so you can see in
function room(b, x0, x1, z0, z1, { joists = true } = {}) {
  // the floor is glass, so the traps and drains under it can be seen
  b.box([(x0 + x1) / 2, F - 0.05, (z0 + z1) / 2], [x1 - x0, 0.1, z1 - z0], 0x2c343c, { wire: true, edge: 0x8a9aa8 }); b.slab("floor", [(x0 + x1) / 2, F - 0.1, (z0 + z1) / 2], [x1 - x0, 0.1, z1 - z0], 0x5c7488, { opacity: 0.3 });
  if (joists) for (let x = x0 + 0.3; x < x1; x += 0.65) b.box([x, F - 0.36, (z0 + z1) / 2], [0.08, 0.5, z1 - z0], WOOD, { wire: true, edge: 0x6a563c });
  for (let x = x0; x <= x1 + 0.01; x += 0.65) b.line([[x, F, z0], [x, C, z0]], 0x46525e);
  for (let z = z0; z <= z1 + 0.01; z += 0.65) b.line([[x0, F, z], [x0, C, z]], 0x46525e);
  b.line([[x0, C, z1], [x0, C, z0], [x1, C, z0], [x1, C, z1], [x0, C, z1]], 0x6b7b8a); b.line([[x1, F, z0], [x1, C, z0]], 0x6b7b8a); b.line([[x1, F, z1], [x1, C, z1]], 0x38424c); b.line([[x0, F, z1], [x0, C, z1]], 0x6b7b8a);
}
function toilet(b, x, z, { hung = false } = {}) {
  b.cyl([x, F + (hung ? 0.52 : 0.36), z + 0.62], 0.31, hung ? 0.34 : 0.62, WHITE, { seg: 20 }); b.cyl([x, F + 0.72, z + 0.62], 0.34, 0.06, 0xf4f6f5, { seg: 20 });
  if (hung) { b.box([x, F + 1.1, z + 0.02], [0.9, 2.0, 0.24], 0x6b7b8a, { wire: true, edge: 0x9fb0c2 }); b.box([x, F + 1.35, z + 0.0], [0.7, 0.7, 0.16], 0x39424d); b.box([x, F + 1.95, z + 0.2], [0.36, 0.22, 0.03], WHITE); }
  else b.box([x, F + 0.98, z + 0.16], [0.68, 0.66, 0.28], WHITE);
}
function vanity(b, x, z, w, sinks) {
  b.box([x, F + 0.62, z + 0.42], [w, 1.24, 0.84], 0x5a4a3a, { wire: true, edge: 0xa88a62 }); b.slab("cab" + x, [x, F, z + 0.42], [w, 1.24, 0.84], 0x8a6a48, { opacity: 0.16 }); b.box([x, F + 1.28, z + 0.42], [w + 0.08, 0.08, 0.9], WHITE);
  sinks.forEach((sx) => { b.cyl([sx, F + 1.33, z + 0.48], 0.32, 0.04, 0xb9c4cc, { seg: 18 }); b.cyl([sx, F + 1.52, z + 0.14], 0.035, 0.42, 0xb9beba); b.box([sx, F + 1.72, z + 0.26], [0.05, 0.05, 0.26], 0xb9beba); b.box([sx, F + 2.75, z + 0.03], [0.9, 1.5, 0.03], 0x5c7a86, { edge: GLASS }); });
}
// a P-trap under a fixture and its run to the stack
const trap = (b, x, y, z, st, r = 0.05) => b.pipe("drain", [[x, y, z], [x, y - 0.3, z], [x + 0.07, y - 0.42, z], [x + 0.17, y - 0.42, z], [x + 0.24, y - 0.3, z], [x + 0.24, y - 0.3, z - 0.3]], { r, st, speed: 0.5 });

/* ------------------------------------------------------------------ a family bathroom, everything in it */
const WHOLE = {
  id: "whole", name: "Everything in one room", own: own(),
  blurb: "A family bathroom with the tub, the toilet, a double sink and a fan, all drawn at once. It looks like a simple room. Behind the tile it holds more pipes, wires and moisture than any other room in the house.",
  facts: [["Fixtures", "Tub and shower, toilet, two sinks"], ["Water lines", "Hot and cold to each, cold only to the toilet"], ["Drains", "One trap and one vent for every fixture"], ["Power", "Protected outlets, lights and a fan"], ["Biggest risk", "Moisture that stays"]],
  steps: [
    { t: "Hot and cold arrive in the wet wall", d: "Builders line the fixtures up along one wall so the pipes stay short. A cold line and a hot line run through the studs, with a branch to each fixture. The toilet only needs cold.", at: [0, F + 1.4, -2.8], dist: 13, az: 0.35, el: 0.3 },
    { t: "Every fixture has a trap", d: "Look under any sink and you will see a bend in the drain. It always holds a little water, and that water blocks sewer gas. The tub has one under the floor. The toilet has one built into the bowl. A sink nobody uses can dry out and start to smell.", at: [2.2, F + 0.7, -2.4], dist: 7, az: 0.6, el: 0.2 },
    { t: "Vents let the drains breathe", d: "Pipes full of air rise from each drain and join before going out through the roof. Without them, a flushing toilet would suck the water out of the sink trap. A gurgling drain is often a vent problem.", at: [0, F + 3.2, -2.9], dist: 13, az: 0.3, el: 0.25 },
    { t: "The shower valve keeps you from being scalded", d: "Someone flushes, and the cold pressure drops. A modern shower valve senses it and trims the hot side in under a second. Older valves with two separate handles do not. The valve also has a limit stop that sets how hot it can go.", at: [-1.55, F + 2.0, -2.8], dist: 7, az: 0.5, el: 0.2 },
    { t: "The fan has to win against the shower", d: "A ten-minute shower puts a surprising amount of water into the air. The fan should pull that air through a smooth duct, wrapped in insulation, all the way outside. Leave it on for 20 minutes after you finish. Hold a square of toilet paper to the grille: it should stick.", at: [0.4, C - 0.2, -0.8], dist: 10, az: 0.7, el: 0.1 },
    { t: "Power and water, kept apart", d: "The outlets by the sink have a test button. If electricity starts to leak through water or a person, they switch off in a fraction of a second. Press the button once a month. Lights over a tub or shower must be made for wet places.", at: [3.6, F + 1.9, -2.8], dist: 7, az: 0.5, el: 0.2 },
    { t: "Know the small valves", d: "Each sink and the toilet has its own small shut-off on the wall below it. Turn each one a little twice a year so it does not seize. The tub and shower often have none, so use the main valve for those.", at: [1.0, F + 0.6, -2.7], dist: 6.5, az: -0.75, el: 0.15 }
  ],
  watch: ["Soft or spongy floor beside the tub or toilet", "Grout or caulking that is cracked, missing or black", "A toilet that rocks, or water at its base", "A mirror still foggy 20 minutes after a shower", "A stain on the ceiling of the room below"],
  build(b) {
    const zb = -3; room(b, -4.2, 4.2, zb, 3);
    // tub and shower
    b.box([-2.75, F + 0.42, -2.2], [2.7, 0.84, 1.5], WHITE); b.box([-2.75, F + 0.82, -2.2], [2.4, 0.06, 1.2], 0x8fb8d0);
    b.box([-1.55, F + 2.0, zb + 0.06], [0.3, 0.3, 0.06], 0xb9beba); b.pipe("hot", [[-1.55, F + 2.0, zb + 0.02], [-1.55, F + 3.6, zb + 0.02], [-1.65, F + 3.6, zb + 0.4]], { r: 0.03, st: 3, speed: 0.7, legend: false });
    b.cyl([-1.68, F + 3.5, zb + 0.46], 0.14, 0.06, 0xb9beba); b.emit("hot", { at: [-1.75, F + 3.42, zb + 0.5], dir: [-0.25, -1, 0.15], len: 2.4, spread: 0.2, n: 40, st: 3, speed: 0.9, size: 0.7, legend: false });
    b.line([[-4.1, F + 4.0, -1.42], [-1.4, F + 4.0, -1.42]], 0xb9beba);
    toilet(b, 0.4, zb); vanity(b, 2.6, zb, 2.7, [1.95, 3.25]);
    // supplies
    const y1 = F + 1.55, y2 = F + 1.75, zc = zb - 0.08;
    b.pipe("cold", [[4.4, -0.2, zc], [4.05, -0.2, zc], [4.05, y1, zc], [-1.72, y1, zc], [-1.72, F + 2.0, zc]], { r: 0.035, st: 0, speed: 0.6 });
    b.pipe("hot", [[4.4, -0.45, zc], [4.2, -0.45, zc], [4.2, y2, zc], [-1.4, y2, zc], [-1.4, F + 2.0, zc]], { r: 0.035, st: 0, speed: 0.6 });
    [1.85, 3.15].forEach((x) => { b.pipe("cold", [[x, y1, zc], [x, F + 0.75, zc], [x, F + 0.75, zb + 0.25], [x, F + 1.2, zb + 0.2]], { r: 0.02, st: 0, speed: 0.6 }); b.pipe("hot", [[x + 0.2, y2, zc], [x + 0.2, F + 0.75, zc], [x + 0.2, F + 0.75, zb + 0.25], [x + 0.2, F + 1.2, zb + 0.2]], { r: 0.02, st: 0, speed: 0.6 }); });
    b.pipe("cold", [[0.1, y1, zc], [0.1, F + 0.35, zc], [0.1, F + 0.35, zb + 0.15], [0.15, F + 0.66, zb + 0.15]], { r: 0.02, st: 0, speed: 0.6 });
    [[0.1, F + 0.35, zb + 0.16], [1.85, F + 0.75, zb + 0.22], [2.05, F + 0.75, zb + 0.22], [3.15, F + 0.75, zb + 0.22], [3.35, F + 0.75, zb + 0.22]].forEach((p) => b.cyl(p, 0.06, 0.1, 0xc93a2a, { axis: "z" }));
    // drains and stack
    const S = [1.05, zb - 0.1];
    [1.95, 3.25].forEach((x) => { trap(b, x, F + 1.2, zb + 0.45, 1); b.pipe("drain", [[x + 0.24, F + 0.9, zb + 0.15], [x + 0.24, F + 0.9, S[1]], [S[0], F + 0.55 + (x - 1) * 0.08, S[1]]], { r: 0.05, st: 1, speed: 0.5 }); });
    b.pipe("drain", [[0.4, F + 0.1, zb + 0.6], [0.4, F - 0.35, zb + 0.5], [S[0], F - 0.55, S[1]]], { r: 0.1, st: 1, speed: 0.5 });
    b.pipe("drain", [[-1.7, F + 0.1, -2.2], [-1.7, F - 0.2, -2.2], [-1.6, F - 0.32, -2.2], [-1.45, F - 0.32, -2.2], [-1.35, F - 0.22, -2.2], [-0.4, F - 0.35, -2.6], [S[0], F - 0.6, S[1]]], { r: 0.06, st: 1, speed: 0.5 });
    b.pipe("drain", [[S[0], F + 0.6, S[1]], [S[0], -1.6, S[1]]], { r: 0.11, st: 1, speed: 0.5 });
    b.pipe("vent", [[S[0], F + 0.6, S[1]], [S[0], C + 1.4, S[1]]], { r: 0.08, st: 2, speed: 0.35 });
    b.pipe("vent", [[3.5, F + 0.9, S[1]], [3.5, F + 3.3, S[1]], [S[0], F + 3.45, S[1]]], { r: 0.05, st: 2, speed: 0.35 }); b.pipe("vent", [[-1.35, F - 0.2, -2.4], [-0.9, F - 0.1, S[1]], [-0.9, F + 3.3, S[1]], [S[0], F + 3.45, S[1]]], { r: 0.05, st: 2, speed: 0.35 });
    // fan and duct
    b.box([0.4, C - 0.06, -0.8], [0.6, 0.14, 0.6], WHITE); b.duct("stale", [[0.4, C + 0.05, -0.8], [0.4, C + 0.75, -0.8], [-4.6, C + 0.9, -0.8]], { w: 0.28, h: 0.28, st: 4, speed: 0.6 });
    b.emit("stale", { at: [-1.8, F + 2.6, -1.4], dir: [0.8, 0.8, 0.25], len: 3, spread: 0.3, n: 46, st: 4, speed: 0.35, size: 1.3, area: [1.6, 0.6, 0.8] });
    // power
    b.wire("wire", [[4.3, C + 0.2, zc], [3.85, C + 0.2, zc], [3.85, F + 1.9, zc]], { st: 5 }); b.wire("wire", [[3.85, C + 0.2, zc], [0.4, C + 0.2, zc], [0.4, C + 0.1, -0.8]], { st: 5 });
    b.box([3.85, F + 1.9, zb + 0.04], [0.2, 0.32, 0.04], WHITE); b.glow([3.85, F + 1.9, zb + 0.07], [0.06, 0.06, 0.02], 0x5fe07a); b.box([2.6, F + 3.75, zb + 0.1], [1.8, 0.14, 0.14], 0xffe6b0, { glow: true });

    b.label("Cold branch", [-0.4, y1, zc], 0); b.label("Hot branch", [-0.4, y2 + 0.15, zc], 0); b.label("Sink trap", [2.1, F + 0.78, zb + 0.45], 1); b.label("Tub trap", [-1.5, F - 0.32, -2.2], 1); b.label("Vent to the roof", [S[0], C + 0.9, S[1]], 2); b.label("Drain stack", [S[0], F - 1.2, S[1]], 1);
    b.label("Shower valve", [-1.55, F + 2.0, zb + 0.1], 3); b.label("Fan", [0.4, C - 0.1, -0.8], 4); b.label("Duct to the outside", [-3, C + 0.85, -0.8], 4); b.label("Protected outlet", [3.85, F + 2.05, zb + 0.06], 5); b.label("Toilet shut-off", [0.1, F + 0.35, zb + 0.2], 6); b.label("Sink shut-offs", [1.95, F + 0.7, zb + 0.24], 6);
    b.label("Tub and shower", [-2.75, F + 0.9, -1.8], 0, { key: "only" }); b.label("Toilet", [0.4, F + 1.3, zb + 0.3], 0, { key: "only" }); b.label("Double sink", [2.6, F + 1.4, zb + 0.8], 0, { key: "only" }); b.label("Fan", [0.4, C - 0.1, -0.8], 0, { key: "only" });
  }
};

/* ------------------------------------------------------------------ steam shower */
const STEAM = {
  id: "steam-shower", name: "Steam shower", own: own(16, 0.5, 0.34, [0.3, 2.9, -1]),
  blurb: "A shower built like a sealed box. A small boiler in a nearby cabinet fills it with steam at about 45 degrees. Because the steam pushes into every gap, the walls, ceiling and door all have to be built differently from an ordinary shower.",
  facts: [["Steam from", "An electric generator, about the size of a carry-on bag"], ["Temperature", "Around 43 to 48 °C, with the air fully damp"], ["Water used", "A few litres in a session, less than a shower"], ["Power", "Its own 240 volt circuit"], ["Walls", "Sealed on every side, ceiling included"]],
  steps: [
    { t: "The generator boils a little water", d: "Cold water enters a small steel tank with a heating element, like a kettle. It sits in a closet, a vanity or the basement, usually within about 15 metres. It needs a cold water line, a drain, its own circuit and enough room to be serviced.", at: [3.4, F + 0.9, -2.3], dist: 7, az: 0.6, el: 0.3 },
    { t: "Steam comes in low", d: "A single pipe, insulated and sloped so water cannot sit in it, carries steam to a head near the floor. Hot steam rises, so it fills the room from the top down. The head gets hot enough to burn, so it goes away from the bench and out of reach of legs.", at: [1.5, F + 0.6, -2.0], dist: 7, az: 0.4, el: 0.25 },
    { t: "The box has to be sealed", d: "The door runs to the ceiling with seals on every edge. A shower that is open at the top will never fill. Every gap matters, because steam finds the ones water would miss.", at: [0, F + 2.2, -0.6], dist: 11, az: 0.4, el: 0.2 },
    { t: "The ceiling slopes", d: "Steam turns back to water on the ceiling. On a flat ceiling it would fall as cold drips. A slope of a few centimetres sends it down the wall instead. Most are kept to about 2.4 metres high, since heat above your head is wasted.", at: [0, C - 0.4, -1.8], dist: 9, az: 0.4, el: -0.05 },
    { t: "What is behind the tile", d: "From the inside out: tile, mortar, a membrane that stops vapour as well as water, cement board, then insulated studs. An ordinary shower membrane may stop water and still let vapour through. The one here must be rated for steam.", at: [-3.1, F + 2.2, -1.8], dist: 8, az: 0.9, el: 0.2 },
    { t: "Controls, and a way to stop", d: "A control inside sets the time and temperature and shuts the steam off by itself, usually within 30 minutes. A sensor on the wall watches the heat. Pregnant people, young children and anyone with heart trouble should ask a doctor first.", at: [1.7, F + 2.4, -1.3], dist: 6, az: 0.3, el: 0.2 },
    { t: "Dry it out and flush it", d: "Open the door and run the bathroom fan for at least half an hour. The generator empties itself after each use if it has an automatic drain. Hard water leaves scale inside, so it needs a cleaning kit once or twice a year, or a softener.", at: [2.4, F + 2.8, 0.2], dist: 13, az: 0.7, el: 0.3 }
  ],
  watch: ["Peeling paint or a musty smell on the other side of the shower wall", "Cold drips from a flat ceiling", "A door seal that has gone stiff or fallen off", "Steam that is weak or slow to start, a sign of scale", "Natural stone that darkens and stays dark"],
  build(b) {
    room(b, -4.2, 4.2, -3, 3);
    const x0 = -1.8, x1 = 1.8, z0 = -3, z1 = -0.6, hi = C - 0.05, lo = C - 0.5;
    // sealed enclosure: sloped ceiling, glass front and side
    b.heat([x0, lo, z0], [x1, lo, z0], [x1, hi, z1], [x0, hi, z1], 0, { color: TILE, gain: 0.9 });
    b.heat([x0, F, z0 + 0.02], [x1, F, z0 + 0.02], [x1, lo, z0 + 0.02], [x0, lo, z0 + 0.02], 0, { color: TILE, gain: 0.55 });
    b.heat([x0, F, z1], [x1, F, z1], [x1, hi, z1], [x0, hi, z1], 0, { color: GLASS, gain: 0.22 }); b.heat([x1, F, z0], [x1, F, z1], [x1, hi, z1], [x1, lo, z0], 0, { color: GLASS, gain: 0.16 });
    b.line([[x0, F, z1], [x1, F, z1], [x1, hi, z1], [x0, hi, z1], [x0, F, z1]], GLASS); b.line([[x1, F, z0], [x1, lo, z0], [x1, hi, z1]], GLASS); b.line([[-0.6, F, z1], [-0.6, hi, z1]], GLASS); b.line([[0.7, F, z1], [0.7, hi, z1]], GLASS); b.box([0.5, F + 1.7, z1 + 0.06], [0.05, 0.6, 0.05], 0xb9beba);
    b.box([-1.35, F + 0.4, -1.8], [0.8, 0.8, 2.3], TILE); b.box([0.2, F + 0.02, -1.5], [0.24, 0.04, 0.24], 0xb9beba);
    // generator cabinet
    b.box([3.4, F + 0.95, -2.45], [1.4, 1.9, 1.0], 0x5a4a3a, { wire: true, edge: 0xa88a62 }); b.box([3.4, F + 0.8, -2.5], [0.95, 0.75, 0.55], 0xc3c9cc); b.glow([3.15, F + 0.95, -2.2], [0.1, 0.1, 0.03], 0x5fe07a);
    b.pipe("cold", [[4.6, F + 0.25, -2.7], [4.1, F + 0.25, -2.7], [4.1, F + 0.7, -2.7], [3.88, F + 0.7, -2.6]], { r: 0.03, st: 0, speed: 0.6 }); b.pipe("drain", [[3.4, F + 0.42, -2.5], [3.4, F - 0.4, -2.5], [4.6, F - 0.55, -2.5]], { r: 0.035, st: 0, speed: 0.4 });
    b.wire("wire", [[4.6, C - 0.4, -2.9], [3.6, C - 0.4, -2.9], [3.6, F + 1.18, -2.6]], { st: 0, r: 0.025 });
    b.pipe("steam", [[2.92, F + 0.95, -2.5], [2.3, F + 0.9, -2.5], [1.9, F + 0.6, -2.3], [1.76, F + 0.55, -2.0]], { r: 0.045, st: 1, speed: 0.9 }); b.cyl([1.74, F + 0.55, -2.0], 0.09, 0.1, 0xb9beba, { axis: "x" });
    b.emit("steam", { at: [1.6, F + 0.6, -1.9], dir: [-1, 0.8, 0.05], len: 2.4, spread: 0.3, n: 60, st: 1, speed: 0.4, size: 1.8 }); b.emit("steam", { at: [0, F + 3.0, -1.8], dir: [-0.3, 0.02, 0.05], len: 0.7, spread: 0.25, n: 90, st: 2, speed: 0.1, size: 2.0, area: [2.6, 1.3, 1.4] });
    // water running down the sloped ceiling and wall
    b.emit("cold", { at: [0, hi - 0.12, z1 - 0.2], dir: [0, -0.19, -1], len: 2.1, spread: 0.02, n: 34, st: 3, speed: 0.3, size: 0.7, area: [3.2, 0, 0.1], legend: false }); b.emit("cold", { at: [0, lo - 0.05, z0 + 0.1], dir: [0, -1, 0], len: 3.4, spread: 0.02, n: 40, st: 3, speed: 0.4, size: 0.7, area: [3.2, 0, 0.02], legend: false });
    // wall layers, pulled apart to the left
    [[-2.05, TILE, 1.9], [-2.4, 0xb9b2a4, 2.3], [-2.75, 0x3fa9a0, 2.8], [-3.1, 0x8a929c, 3.3]].forEach(([x, col, h]) => b.box([x, F + h / 2, -1.8], [0.08, h, 2.1], col));
    for (let k = 0; k < 4; k++) b.box([-3.6, F + 1.95, -2.75 + k * 0.65], [0.55, 3.9, 0.09], WOOD); [0, 1, 2].forEach((k) => b.box([-3.6, F + 1.9, -2.42 + k * 0.65], [0.42, 3.6, 0.5], 0xd9b6c4));
    // control, sensor, shower
    b.box([1.0, F + 2.4, z0 + 0.06], [0.24, 0.36, 0.05], 0x1c2228); b.glow([1.0, F + 2.45, z0 + 0.1], [0.14, 0.1, 0.02], 0xc6f24e); b.cyl([0.2, F + 3.7, z0 + 0.4], 0.2, 0.05, 0xb9beba); b.wire("ctrl", [[1.0, F + 2.3, z0 - 0.05], [2.4, F + 2.3, z0 - 0.05], [3.1, F + 1.2, -2.6]], { st: 5 });
    // drying out
    b.box([2.4, C - 0.06, 0.4], [0.6, 0.14, 0.6], WHITE); b.duct("stale", [[2.4, C + 0.05, 0.4], [2.4, C + 0.7, 0.4], [4.8, C + 0.8, 0.4]], { w: 0.28, h: 0.28, st: 6, speed: 0.6 }); b.emit("stale", { at: [0.4, F + 3.2, -0.3], dir: [1, 0.55, 0.3], len: 2.4, spread: 0.3, n: 34, st: 6, speed: 0.4, size: 1.3 });

    b.label("Generator", [3.4, F + 1.25, -2.3], 0); b.label("Cold in", [4.3, F + 0.25, -2.7], 0); b.label("Own circuit", [3.6, F + 2.8, -2.9], 0); b.label("Insulated steam pipe", [2.4, F + 0.9, -2.5], 1); b.label("Steam head", [1.7, F + 0.55, -2.0], 1); b.label("Door sealed to the ceiling", [0, hi - 0.3, z1], 2);
    b.label("Drips run to the wall", [0.6, C - 0.3, -1.8], 3); b.label("Tile", [-2.05, F + 1.95, -1.4], 4); b.label("Mortar", [-2.4, F + 2.35, -1.4], 4); b.label("Vapour membrane", [-2.75, F + 2.85, -1.4], 4); b.label("Cement board", [-3.1, F + 3.35, -1.4], 4); b.label("Insulated studs", [-3.6, F + 3.95, -1.4], 4);
    b.label("Control and timer", [1.0, F + 2.65, z0 + 0.1], 5); b.label("Fan", [2.4, C - 0.1, 0.4], 6);
    b.label("Steam generator", [3.4, F + 1.25, -2.3], 0, { key: "only" }); b.label("Sloped ceiling", [0.6, C - 0.2, -1.6], 0, { key: "only" }); b.label("Bench", [-1.3, F + 0.85, -1.2], 0, { key: "only" }); b.label("Wall layers", [-3.1, F + 3.3, -1.0], 0, { key: "only" });
  }
};

/* ------------------------------------------------------------------ a large ensuite with everything */
const ENSUITE = {
  id: "ensuite", name: "Large ensuite", own: own(19, 0.6, 0.48, [0, 2.4, 0]),
  blurb: "Seven fixtures in one room: a walk-in shower with three outlets, a freestanding tub, two sinks, a wall-hung toilet, a bidet and a heated towel rail, on a warm floor. The hard part is not choosing them. It is feeding, draining and holding them all up.",
  facts: [["Hot water at once", "Shower and tub together can outrun an ordinary water heater"], ["Pipe size", "Often a larger supply line than the rest of the house"], ["Tub, full", "About 400 to 600 kg with a person in it"], ["Drains", "Each fixture has its own trap; the shower may need a larger pipe"], ["Circuits", "Floor, towel rail and outlets, all protected"]],
  steps: [
    { t: "Three outlets, one shower", d: "A rain head, a hand shower and body jets can together use two to three times the water of a normal shower. Each outlet has its own control. The pipe that feeds them, and the water heater behind it, have to be sized for all of them running together.", at: [-3.4, F + 2.4, -2.0], dist: 9, az: 0.6, el: 0.25 },
    { t: "No curb, so the floor must slope", d: "A walk-in shower has no lip to hold water back. The floor under the tile is lowered and sloped to a long drain by the wall. Waterproofing carries on well past the glass, because water will too.", at: [-3.2, F + 0.1, -1.7], dist: 8, az: 0.8, el: 0.5 },
    { t: "A freestanding tub is heavy", d: "The tub, 250 litres of water and a person can weigh as much as a small piano, on four small feet. The joists below are often doubled. Its tap stands on the floor, so the pipes must be placed exactly before the floor is finished.", at: [0.6, F + 0.3, 1.4], dist: 9, az: 0.6, el: 0.15 },
    { t: "The toilet hangs on a hidden frame", d: "A steel frame in the wall holds the bowl, and the tank is hidden behind the tile. The floor is easy to clean. The flush plate lifts off so you can reach the valve inside. The frame has to be fixed to solid framing.", at: [2.0, F + 1.2, -2.7], dist: 7, az: 0.5, el: 0.25 },
    { t: "A bidet needs warm water and a safe connection", d: "A separate bidet has hot, cold and a drain, like a low sink. A bidet seat fits an ordinary toilet and needs a protected outlet close by. Both need a device that stops used water from ever being drawn back into the clean lines.", at: [3.4, F + 0.7, -2.4], dist: 7, az: 0.5, el: 0.3 },
    { t: "Hot water without the wait", d: "A large ensuite is often far from the water heater. A small pump keeps hot water moving in a loop, so the tap runs hot in seconds. Put it on a timer or a button, or it wastes heat all day.", at: [1.4, F + 1.4, -2.9], dist: 13, az: 0.3, el: 0.3 },
    { t: "Warm floor, warm towels", d: "Heating cable runs under the open floor only, never under the tub or cabinets. The towel rail is a small heater of its own. Each is on a protected circuit, and the floor has a sensor so it cannot overheat.", at: [0.8, F, 0.2], dist: 11, az: 0.6, el: 0.75 }
  ],
  watch: ["Water that runs lukewarm when two things are on", "Water creeping out past the glass of a curbless shower", "A crack in the tile around the feet of a heavy tub", "A slow line drain, usually hair under the cover", "A towel rail or floor with no protected circuit"],
  build(b) {
    const zb = -3.2; room(b, -4.8, 4.8, zb, 3.2);
    // walk-in shower
    b.box([-3.4, F + 0.01, -2.0], [2.7, 0.03, 2.3], TILE); b.box([-3.4, F + 0.03, zb + 0.2], [2.4, 0.03, 0.12], 0xb9beba); b.heat([-2.0, F, zb], [-2.0, F, -0.8], [-2.0, C - 0.5, -0.8], [-2.0, C - 0.5, zb], 0, { color: GLASS, gain: 0.22 }); b.line([[-2.0, F, zb], [-2.0, F, -0.8], [-2.0, C - 0.5, -0.8], [-2.0, C - 0.5, zb]], GLASS);
    b.cyl([-3.4, C - 0.45, -2.0], 0.38, 0.05, 0xb9beba); b.pipe("hot", [[-3.4, F + 2.0, zb - 0.06], [-3.4, C + 0.1, zb - 0.06], [-3.4, C + 0.1, -2.0], [-3.4, C - 0.42, -2.0]], { r: 0.03, st: 0, speed: 0.7, legend: false });
    b.emit("hot", { at: [-3.4, C - 0.5, -2.0], dir: [0, -1, 0], len: 3.6, spread: 0.02, n: 70, st: 0, speed: 0.9, size: 0.7, area: [0.7, 0, 0.7], legend: false });
    [1.5, 2.1, 2.7].forEach((h) => { b.cyl([-4.74, F + h, -2.0], 0.08, 0.05, 0xb9beba, { axis: "x" }); b.emit("hot", { at: [-4.68, F + h, -2.0], dir: [1, -0.12, 0], len: 0.9, spread: 0.12, n: 12, st: 0, speed: 0.8, size: 0.6, legend: false }); });
    [-3.8, -3.4, -3.0].forEach((x) => b.cyl([x, F + 2.0, zb + 0.05], 0.09, 0.08, 0xb9beba, { axis: "z" }));
    b.pipe("drain", [[-3.4, F - 0.05, zb + 0.2], [-3.4, F - 0.4, zb + 0.2], [-3.2, F - 0.5, zb + 0.2], [-2.9, F - 0.35, zb + 0.2], [1.0, F - 0.7, zb - 0.1]], { r: 0.075, st: 1, speed: 0.5 });
    b.emit("cold", { at: [-3.4, F + 0.06, -1.2], dir: [0, 0, -1], len: 1.7, spread: 0.05, n: 34, st: 1, speed: 0.35, size: 0.6, area: [2.2, 0, 0.1], legend: false });
    // freestanding tub
    b.cyl([0.0, F + 0.48, 1.4], 0.62, 0.9, WHITE, { seg: 24 }); b.cyl([1.3, F + 0.48, 1.4], 0.62, 0.9, WHITE, { seg: 24 }); b.box([0.65, F + 0.48, 1.4], [1.3, 0.9, 1.24], WHITE, { edge: false }); b.box([0.65, F + 0.94, 1.4], [1.5, 0.02, 0.9], 0x8fb8d0);
    b.cyl([2.3, F + 0.75, 1.4], 0.045, 1.5, 0xb9beba); b.box([2.0, F + 1.5, 1.4], [0.62, 0.06, 0.06], 0xb9beba); [0.0, 0.65, 1.3].forEach((x) => b.box([x, F - 0.36, 1.4], [0.18, 0.5, 3.4], 0xffb347, { edge: 0xffd08a }));
    b.pipe("hot", [[2.25, F - 0.15, zb - 0.06], [2.25, F - 0.15, 1.4], [2.25, F + 1.4, 1.4]], { r: 0.028, st: 2, speed: 0.6 }); b.pipe("cold", [[2.4, F - 0.15, zb - 0.06], [2.4, F - 0.15, 1.4], [2.35, F + 1.4, 1.4]], { r: 0.028, st: 2, speed: 0.6 }); b.emit("load", { at: [0.65, F - 0.1, 1.4], dir: [0, -1, 0], len: 1.4, spread: 0.05, n: 24, st: 2, speed: 0.35, size: 1.1, area: [1.6, 0, 0.8] });
    vanity(b, -0.4, zb, 2.6, [-1.05, 0.25]); toilet(b, 2.0, zb, { hung: true });
    b.pipe("drain", [[2.0, F + 0.5, zb + 0.2], [2.0, F + 0.5, zb - 0.1], [2.0, F - 0.5, zb - 0.1], [1.0, F - 0.7, zb - 0.1], [1.0, -1.6, zb - 0.1]], { r: 0.1, st: 3, speed: 0.5 });
    // sink traps and supplies
    [-1.05, 0.25].forEach((x) => { trap(b, x, F + 1.2, zb + 0.45, 3); b.pipe("drain", [[x + 0.24, F + 0.9, zb + 0.15], [x + 0.24, F + 0.8, zb - 0.1], [x + 0.24, F - 0.55, zb - 0.1]], { r: 0.05, st: 3, speed: 0.5 }); b.pipe("cold", [[x - 0.1, F + 1.45, zb - 0.06], [x - 0.1, F + 1.25, zb + 0.2]], { r: 0.02, st: 0, speed: 0.6 }); b.pipe("hot", [[x + 0.1, F + 1.65, zb - 0.06], [x + 0.1, F + 1.25, zb + 0.2]], { r: 0.02, st: 0, speed: 0.6 }); });
    // bidet
    b.cyl([3.4, F + 0.34, zb + 0.6], 0.3, 0.6, WHITE, { seg: 20 }); b.cyl([3.4, F + 0.65, zb + 0.6], 0.2, 0.03, 0x8fb8d0, { seg: 18 }); b.cyl([3.4, F + 0.8, zb + 0.3], 0.03, 0.24, 0xb9beba); b.pipe("cold", [[3.3, F + 1.45, zb - 0.06], [3.3, F + 0.3, zb - 0.06], [3.3, F + 0.3, zb + 0.3]], { r: 0.02, st: 4, speed: 0.6 }); b.pipe("hot", [[3.5, F + 1.65, zb - 0.06], [3.5, F + 0.3, zb - 0.06], [3.5, F + 0.3, zb + 0.3]], { r: 0.02, st: 4, speed: 0.6 });
    // supply mains and the hot loop
    b.pipe("cold", [[5.2, F + 1.45, zb - 0.06], [-3.8, F + 1.45, zb - 0.06], [-3.8, F + 2.0, zb - 0.06]], { r: 0.045, st: 0, speed: 0.6 }); b.pipe("hot", [[5.2, F + 1.65, zb - 0.06], [-3.4, F + 1.65, zb - 0.06], [-3.4, F + 2.0, zb - 0.06]], { r: 0.045, st: 0, speed: 0.6 });
    b.pipe("warm", [[-3.0, F + 1.65, zb - 0.06], [-3.0, F + 1.1, zb - 0.06], [5.2, F + 1.1, zb - 0.06]], { r: 0.03, st: 5, speed: 0.5 }); b.cyl([4.4, F + 1.1, zb - 0.06], 0.13, 0.3, 0xc93a2a, { axis: "x" });
    // floor heat and towel rail
    const lane = []; for (let k = 0; k < 7; k++) { const z = -1.2 + k * 0.28; lane.push(k % 2 ? [4.4, F + 0.02, z] : [-1.6, F + 0.02, z], k % 2 ? [-1.6, F + 0.02, z] : [4.4, F + 0.02, z]); } b.wire("wire", lane, { st: 6, r: 0.018 });
    [0, 1, 2, 3, 4, 5].forEach((k) => b.box([-4.68, F + 1.3 + k * 0.3, 1.2], [0.05, 0.05, 1.0], 0xffa860, { glow: k % 2 === 0 })); b.line([[-4.68, F + 1.2, 0.7], [-4.68, F + 2.9, 0.7]], 0xb9beba); b.line([[-4.68, F + 1.2, 1.7], [-4.68, F + 2.9, 1.7]], 0xb9beba);

    b.label("Rain head", [-3.4, C - 0.4, -2.0], 0); b.label("Body jets", [-4.7, F + 2.7, -2.0], 0); b.label("Separate controls", [-3.4, F + 2.1, zb + 0.1], 0); b.label("Line drain", [-3.4, F + 0.05, zb + 0.25], 1); b.label("Floor slopes this way", [-3.4, F + 0.05, -1.3], 1);
    b.label("Doubled joists", [0.65, F - 0.5, 2.9], 2); b.label("Floor-mounted tap", [2.3, F + 1.5, 1.4], 2); b.label("Hidden steel frame", [1.6, F + 0.9, zb + 0.1], 3); b.label("Flush plate, also the access", [2.0, F + 1.95, zb + 0.24], 3); b.label("Bidet", [3.4, F + 0.7, zb + 0.7], 4); b.label("Return loop", [1.4, F + 1.1, zb - 0.06], 5); b.label("Small pump", [4.3, F + 1.25, zb - 0.06], 5); b.label("Heating cable", [2.8, F + 0.05, 0.2], 6); b.label("Towel rail", [-4.68, F + 2.9, 1.2], 6);
    b.label("Walk-in shower", [-3.4, F + 2.2, -1.2], 0, { key: "only" }); b.label("Freestanding tub", [0.65, F + 1.0, 1.8], 0, { key: "only" }); b.label("Double sink", [-0.4, F + 1.4, zb + 0.8], 0, { key: "only" }); b.label("Wall-hung toilet", [2.0, F + 0.8, zb + 0.8], 0, { key: "only" }); b.label("Bidet", [3.4, F + 0.7, zb + 0.7], 0, { key: "only" }); b.label("Towel rail", [-4.68, F + 2.9, 1.2], 0, { key: "only" });
  }
};

/* ------------------------------------------------------------------ the layers of a tiled shower */
const LAYERS = {
  id: "shower-layers", name: "Behind the shower tile", own: own(13, 0.65, 0.38, [0, 2.4, -0.4]),
  blurb: "Tile and grout are not waterproof. They are the raincoat you can see. The layer that keeps your house dry is behind them, and you only get one chance to put it in properly.",
  facts: [["Keeps water out", "The membrane, not the tile"], ["Slope", "About 2 cm for every metre, toward the drain"], ["Test", "Plug the drain and fill the base for 24 hours, before any tile"], ["Usual failure", "Corners, niches and the drain edge"]],
  steps: [
    { t: "Water gets through grout", d: "Grout is full of tiny holes, and it cracks as the house moves. Some water passes through on every shower. That is normal, as long as something behind it is ready.", at: [-0.6, F + 2.0, -2.0], dist: 7, az: 0.55, el: 0.2 },
    { t: "The membrane stops it", d: "A sheet or a painted-on coating covers the walls and the base as one skin. Water reaches it, runs down and goes to the drain. Corners and screw heads are covered with extra strips.", at: [-0.2, F + 2.4, -2.4], dist: 7, az: 0.5, el: 0.2 },
    { t: "Board, not drywall", d: "Behind the membrane is cement board or foam board, which does not fall apart when damp. Ordinary drywall turns to mush. Many older showers have it, and that is why they fail.", at: [0.6, F + 2.8, -2.7], dist: 7, az: 0.45, el: 0.2 },
    { t: "The base slopes twice", d: "The tile slopes to the drain, and so does the membrane below it. If only the top slopes, water sits underneath and starts to smell. The drain has two sets of openings: one for the surface, one for the hidden layer.", at: [0.4, F + 0.2, -0.6], dist: 7, az: 0.6, el: 0.3 },
    { t: "Fill it and wait", d: "Before the tile goes on, the drain is plugged and the base is filled with a few centimetres of water. A mark on the wall shows the level. If it has dropped a day later, there is a leak, and it is still cheap to fix. Ask to see this test.", at: [0.4, F + 0.5, -0.8], dist: 9, az: 0.7, el: 0.45 }
  ],
  watch: ["Tiles that sound hollow or move when pressed", "Grout that keeps cracking in the same corner", "A shelf or niche with a flat bottom, where water sits", "Musty smell that comes back after cleaning", "Swollen baseboard outside the shower"],
  build(b) {
    const z = -3; room(b, -3.4, 3.4, z, 1.6);
    for (let k = 0; k < 8; k++) b.box([-3.0 + k * 0.86, F + 2.1, z - 0.12], [0.1, 4.2, 0.24], WOOD);
    // each layer is cut back a little further than the last, so all of them can be seen
    const layer = (x0, x1, dz, col, o) => b.box([(x0 + x1) / 2, F + 2.0, z + dz], [x1 - x0, 4.0, 0.06], col, o);
    layer(-3.2, 2.2, 0.08, 0x8a929c); layer(-3.2, 1.2, 0.2, 0x3fa9a0); layer(-3.2, 0.2, 0.32, 0xb9b2a4);
    for (let r = 0; r < 6; r++) for (let c = 0; c < 4; c++) b.box([-2.86 + c * 0.7, F + 0.34 + r * 0.66, z + 0.44], [0.66, 0.62, 0.08], TILE, { edge: 0x9fb0bc });
    // base: subfloor, sloped bed, membrane, second bed, tile
    b.box([0, F + 0.06, -1.2], [6.2, 0.06, 3.0], 0x8a929c); b.box([0.3, F + 0.16, -1.0], [5.0, 0.03, 2.4], 0x3fa9a0, { rot: [0.03, 0, 0] }); for (let r = 0; r < 3; r++) for (let c = 0; c < 4; c++) b.box([-2.0 + c * 0.7, F + 0.3 + r * 0.02, -1.9 + r * 0.7], [0.66, 0.06, 0.66], TILE, { edge: 0x9fb0bc });
    b.cyl([1.3, F + 0.2, -1.2], 0.24, 0.12, 0xb9beba, { seg: 20 }); b.pipe("drain", [[1.3, F + 0.15, -1.2], [1.3, F - 0.4, -1.2], [1.45, F - 0.55, -1.2], [1.65, F - 0.55, -1.2], [1.8, F - 0.4, -1.2], [3.6, F - 0.6, -1.2]], { r: 0.07, st: 3, speed: 0.5 });
    b.cyl([-1.5, F + 3.75, z + 0.9], 0.2, 0.05, 0xb9beba); b.emit("cold", { at: [-1.5, F + 3.68, z + 0.9], dir: [0, -1, -0.15], len: 2.8, spread: 0.16, n: 50, st: 0, speed: 0.9, size: 0.7 });
    b.emit("cold", { at: [-1.6, F + 2.4, z + 0.5], dir: [0, -0.2, -1], len: 0.22, spread: 0.05, n: 24, st: 0, speed: 0.2, size: 0.7, area: [2.4, 2.6, 0], legend: false });
    b.emit("cold", { at: [0.7, F + 3.6, z + 0.26], dir: [0, -1, 0], len: 3.4, spread: 0.02, n: 46, st: 1, speed: 0.35, size: 0.7, area: [0.9, 0, 0], legend: false }); b.emit("cold", { at: [0.3, F + 0.24, -2.2], dir: [0.35, -0.03, 1], len: 1.2, spread: 0.25, n: 26, st: 3, speed: 0.25, size: 0.7, area: [2.4, 0, 0.1], legend: false });
    b.slab("fill", [0.3, F + 0.2, -1.0], [5.0, 0.2, 2.4], KIND.cold.c, { opacity: 0.2 });

    b.label("Tile and grout", [-1.8, F + 3.9, z + 0.5], 0); b.label("Membrane", [0.75, F + 3.6, z + 0.26], 1); b.label("Cement board", [1.7, F + 3.2, z + 0.14], 2); b.label("Studs", [2.6, F + 2.8, z - 0.05], 2); b.label("Two-level drain", [1.3, F + 0.3, -1.2], 3); b.label("Sloped membrane", [2.2, F + 0.2, -0.6], 3); b.label("Test water level", [2.4, F + 0.42, 0.0], 4);
    b.label("Tile", [-1.8, F + 3.0, z + 0.5], 0, { key: "only" }); b.label("Mortar", [-0.2, F + 3.0, z + 0.36], 0, { key: "only" }); b.label("Membrane", [0.75, F + 3.3, z + 0.26], 0, { key: "only" }); b.label("Cement board", [1.7, F + 3.0, z + 0.14], 0, { key: "only" }); b.label("Drain", [1.3, F + 0.3, -1.2], 0, { key: "only" });
  }
};

export const BATHROOM = {
  id: "bathroom", name: "The bathroom", group: "Rooms", pick: "Bathroom",
  icon: "M4 12h16v3a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5zM6 12V6a2.5 2.5 0 0 1 5 0M9 6h4M7 20l-1 2M17 20l1 2",
  summary: "Water, power, heat and damp air all meet in the smallest room of the house. Look at one room with every fixture in place, a steam shower, a large ensuite, and the layers behind the tile.",
  care: ["Run the fan during every shower and for 20 minutes after", "Press the test button on each protected outlet once a month", "Turn the small shut-off valves twice a year so they do not seize", "Replace cracked caulking where the tub meets the wall", "Pour a litre of water down any drain that is rarely used"],
  ask: ["What will you use to waterproof, and will you do a 24-hour flood test before tiling?", "Can my water heater keep up with everything running together?", "Does the floor need to be stronger for this tub?", "Where does the fan duct leave the house?", "Which parts need a permit or an inspection?"],
  variants: [WHOLE, STEAM, ENSUITE, LAYERS]
};
