// Third pass: eight more views. Three are layer-by-layer cutaways (a window, a roof, hail on that roof), the rest
// are the things that go wrong or get added: a wet basement, a frozen pipe, older wiring, EV charging, and the
// filter and humidifier on the furnace.
import { AT, X0, X1, Z0, Z1, YB, Y1, Y2, Y3, YT, roofY, TONE, KIND, cabinet, ductwork, panel, PANEL_TOP, waterLines, tankBody } from "./common.js";
import { YR } from "../shell.js";
import { STRUCTURE } from "./structure.js";
import { ROOF } from "./envelope.js";
import { SUPPLY, DRAINAGE } from "./water.js";
import { ELECTRICAL, service } from "./power.js";
import { VENTILATION } from "./air.js";

const SL = Math.atan(0.6);

/* ------------------------------------------------------------------ inside a window */
STRUCTURE.variants.push({
  id: "window", name: "Inside a window", shell: 0.5,
  blurb: "A modern window is a sealed sandwich: two or three panes of glass, an invisible metal coating, and a gas heavier than air trapped between them. Here the living-room window is pulled apart, outside pane first.",
  facts: [["Double-pane, coated", "About R-3"], ["Triple-pane, coated", "About R-5 to R-8"], ["The wall around it", "About R-20, so glass is always the weak spot"], ["Sealed unit life", "20 to 25 years"], ["Fog between the panes", "The seal has failed; the unit is replaced, not cleaned"]],
  steps: [
    { t: "Glass alone barely insulates", d: "A single sheet of glass stops wind and rain but lets heat pass almost freely. Sunlight comes in through it as light, and the room's warmth goes back out through it as heat.", at: [-3, Y1 + 1.55, 5.3], dist: 8, az: 1.0, el: 0.2 },
    { t: "Trapped gas is the insulation", d: "The space between the panes is filled with argon, which conducts heat less well than air, and is too narrow for the gas to circulate. Each extra pane adds another still layer, which is why a triple-pane window insulates roughly twice as well as a double.", at: [-3, Y1 + 1.55, 4.6], dist: 8, az: 1.0, el: 0.2 },
    { t: "The coating you cannot see", d: "A layer of metal a few atoms thick is bonded to one face of the glass inside the sealed space. It lets visible light through but reflects heat. In winter the room's heat is bounced back in; in summer the sun's heat is partly kept out.", at: [-3, Y1 + 1.55, 4.9], dist: 7.5, az: 1.0, el: 0.2 },
    { t: "The spacer and the seal", d: "A spacer bar around the edge holds the panes apart, and a sealant keeps the gas in and moisture out. The edge is the coldest part of any window, so a plastic or foam spacer beats an aluminum one. When the seal finally fails, damp air gets in and the glass fogs from inside.", at: [-3, Y1 + 0.95, 4.3], dist: 7, az: 1.0, el: 0.15 },
    { t: "The frame, and the gap around it", d: "Vinyl, fibreglass and wood frames insulate far better than aluminum. Just as important is the gap between the frame and the wall's rough opening: it has to be filled with foam, sealed to the wall's air barrier, and flashed so water runs out, not in. Most drafty, leaky windows are installation problems.", at: [-3, Y1 + 1.55, 4.0], dist: 8.5, az: 0.5, el: 0.2 },
    { t: "Reading the label", d: "U-factor is how fast heat passes through the whole window: lower is better. Solar heat gain says how much of the sun's heat gets in, which you may want on a south wall and not on a west one. In Canada the Energy Rating combines them into one number: higher is better.", at: [-3, Y1 + 1.55, 4.4], dist: 10, az: 0.8, el: 0.25, st: 4 }
  ],
  watch: ["Fog, streaks or a milky film between the panes", "Condensation or ice on the room side of the glass in cold weather (high indoor humidity, or a poor window)", "Stains on the drywall under a window sill (water getting past the flashing)", "A draft you can feel around the trim on a windy day"],
  build(b) {
    const x = -3, y = Y1 + 1.55, w = 1.7, h = 1.4, pane = (z, c, e) => b.box([x, y, z], [w, h, 0.03], c, { edge: e });
    // outside in: outer pane, coating, spacer and gas, middle pane, spacer and gas, inner pane
    pane(5.3, 0x3d6f8f, 0x9fd8ff);
    b.box([x, y, 5.02], [w, h, 0.008], 0xb08a3a, { edge: 0xffd98a });
    const spacer = (z, c) => { [[0, h / 2 - 0.03, w, 0.06], [0, -h / 2 + 0.03, w, 0.06], [w / 2 - 0.03, 0, 0.06, h], [-w / 2 + 0.03, 0, 0.06, h]].forEach(([dx, dy, sx, sy]) => b.box([x + dx, y + dy, z], [sx, sy, 0.16], c, { edge: 0xc9d0d6 })); };
    spacer(4.72, 0x59636e); pane(4.42, 0x3d6f8f, 0x9fd8ff); spacer(4.12, 0x59636e); pane(3.82, 0x3d6f8f, 0x9fd8ff);
    // the frame, left in the wall
    [[0, h / 2 + 0.07, w + 0.28, 0.14], [0, -h / 2 - 0.07, w + 0.28, 0.14], [w / 2 + 0.07, 0, 0.14, h], [-w / 2 - 0.07, 0, 0.14, h]].forEach(([dx, dy, sx, sy]) => b.box([x + dx, y + dy, Z1], [sx, sy, 0.22], 0xd9dcd6, { edge: 0xffffff }));
    b.box([x, y - h / 2 - 0.2, Z1 + 0.14], [w + 0.4, 0.03, 0.2], 0x8a94a0, { rot: [0.25, 0, 0], edge: 0xc9d0d6 });
    b.emit("sun", { at: [x + 0.5, y + 1.6, 7.6], dir: [-0.2, -0.45, -1], len: 4.6, spread: 0.03, n: 40, st: 0, speed: 0.5, size: 0.9, area: [w * 0.8, h * 0.5, 0] });
    b.emit("heat", { at: [x, y, 2.6], dir: [0, 0, 1], len: 4.2, spread: 0.04, n: 26, st: 0, speed: 0.3, area: [w * 0.8, h * 0.8, 0] });
    b.emit("cold", { at: [x, y, 4.72], dir: [0, 1, 0], len: 0.1, spread: 0.25, n: 26, st: 1, speed: 0.12, size: 0.9, area: [w * 0.8, h * 0.8, 0.1], legend: false });
    b.emit("cold", { at: [x, y, 4.12], dir: [0, 1, 0], len: 0.1, spread: 0.25, n: 26, st: 1, speed: 0.12, size: 0.9, area: [w * 0.8, h * 0.8, 0.1], legend: false });
    b.emit("heat", { at: [x, y, 3.2], dir: [0, 0, 1], len: 1.75, spread: 0.04, n: 22, st: 2, speed: 0.4, area: [w * 0.8, h * 0.8, 0] });
    b.emit("heat", { at: [x, y + 0.1, 4.98], dir: [0, 0.25, -1], len: 1.8, spread: 0.06, n: 22, st: 2, speed: 0.4, area: [w * 0.8, h * 0.8, 0] });
    b.emit("melt", { at: [x, y - h / 2 + 0.2, 4.72], dir: [0, 1, 0], len: 0.5, spread: 0.1, n: 18, st: 3, speed: 0.12, size: 1.2, area: [w * 0.8, 0.2, 0.08], legend: false });
    b.emit("fresh", { at: [x - w / 2 - 0.5, y, 4.9], dir: [0.5, 0, -1], len: 1.2, spread: 0.05, n: 10, st: 4, speed: 0.4, area: [0, h, 0] });
    b.label("Outer pane", [x + w / 2, y + 0.4, 5.3], 0); b.label("Sunlight in", [x + 0.3, y + 1.0, 6.4], 0); b.label("Room heat out", [x, y, 3.2], 0); b.label("Argon gas", [x, y + 0.2, 4.72], 1); b.label("Middle pane", [x + w / 2, y + 0.4, 4.42], 1);
    b.label("Heat-reflecting coating", [x + w / 2, y + 0.4, 5.02], 2); b.label("Room heat bounced back in", [x, y - 0.3, 3.5], 2); b.label("Spacer bar", [x + w / 2 - 0.03, y - 0.4, 4.72], 3); b.label("Where fog starts", [x, y - h / 2 + 0.2, 4.72], 3);
    b.label("Frame", [x + w / 2 + 0.07, y, Z1], 4); b.label("Sill flashing", [x, y - h / 2 - 0.2, Z1 + 0.14], 4); b.label("Draft through an unsealed gap", [x - w / 2 - 0.3, y, 4.6], 4);
    b.label("Outside", [x, y + h / 2 + 0.5, 5.5], 0, { key: true }); b.label("Inside", [x, y + h / 2 + 0.5, 3.6], 0, { key: true }); b.label("Three panes, two gas spaces", [x + w / 2, y, 4.5], 0, { key: true });
  }
});

/* ------------------------------------------------------------------ roof, layer by layer */
// a patch of the street-side slope, each layer lifted off along the slope's normal
const NRM = [0, Math.cos(SL), Math.sin(SL)], onRoof = (x, z, d) => [x, roofY(z) + NRM[1] * d, z + NRM[2] * d];
ROOF.variants.push({
  id: "roof-layers", name: "Roof, layer by layer", shell: 0.6,
  blurb: "Shingles are the part you see, but they are the top of four layers, and they only shed water: they are not sealed. What keeps a roof dry is the order the layers overlap in, and the metal at every edge and joint.",
  facts: [["Order, bottom up", "Deck, eave membrane, underlayment, shingles"], ["Asphalt shingles", "15 to 25 years; less after hail"], ["Where roofs leak", "At flashing, vents, valleys and eaves far more than in open shingles"], ["Impact rating", "Class 4 is the highest"]],
  steps: [
    { t: "The deck", d: "Sheets of plywood or strand board are nailed across the trusses. This is the surface everything else is fastened to. If it has been wet for years it goes soft, and new shingles will not hold their nails.", at: onRoof(2.5, 2.6, 0), dist: 9, az: 0.9, el: 0.45 },
    { t: "A waterproof membrane where ice forms", d: "Along the eaves, in valleys and around anything that pokes through the roof, a rubbery self-adhesive sheet goes down first. It seals itself around every nail driven through it, so water that backs up behind an ice dam still cannot reach the wood.", at: onRoof(2.5, 3.9, 0.5), dist: 8, az: 0.9, el: 0.4 },
    { t: "Underlayment over the rest", d: "The rest of the deck is covered in a synthetic sheet or roofing felt, each row lapped over the one below. It is the second line of defence for wind-driven rain that gets under the shingles, and it keeps the deck dry before the shingles go on.", at: onRoof(2.5, 2.4, 1.0), dist: 9, az: 0.9, el: 0.45 },
    { t: "Shingles overlap like scales", d: "Each row covers the nails and the joints of the row below, so water always lands on a shingle and never on a seam. A strip of adhesive on each shingle softens in the sun and bonds it to the one beneath, which is what holds a roof down in wind.", at: onRoof(2.5, 2.4, 1.5), dist: 9, az: 0.9, el: 0.45 },
    { t: "Metal at every edge and joint", d: "Flashing is the folded metal where the roof meets a wall, a chimney, a vent pipe or a valley, and the drip edge along the eaves. These joints, not the open field of shingles, are where nearly all leaks begin. A rubber boot around a vent pipe often cracks years before the shingles wear out.", at: onRoof(2.2, 1.6, 1.6), dist: 7.5, az: 0.9, el: 0.45 },
    { t: "Reading the age of a roof", d: "Granules protect the asphalt from sunlight. As they wash off into the eavestroughs the shingles dry out, curl at the corners and crack. Bald patches, curling and loose tabs mean the roof is in its last years, whatever its age on paper.", at: onRoof(2.5, 2.4, 1.5), dist: 12, az: 0.6, el: 0.5, st: 3 }
  ],
  watch: ["Shingles curling, cracking or missing, or dark bald patches", "Granules collecting in the eavestroughs", "Cracked rubber boots around vent pipes", "Rust or gaps in the flashing at walls and chimneys", "A new roof laid over an old one: the deck was never inspected"],
  build(b) {
    const xm = 2.5, w = 3.0, slab = (z0, z1, d, t, c, e) => { const zm = (z0 + z1) / 2, len = (z1 - z0) / Math.cos(SL); b.box(onRoof(xm, zm, d), [w, t, len], c, { rot: [SL, 0, 0], edge: e, lv: 3 }); };
    slab(0.8, 4.5, 0.02, 0.05, 0x8a6a3a, 0xd9b46a);
    slab(3.3, 4.5, 0.5, 0.02, 0x2f3a44, 0x9aa5b1);
    slab(0.8, 4.5, 1.0, 0.015, 0x6b7785, 0xc9d0d6);
    for (let i = 0; i < 9; i++) { const z0 = 0.8 + i * 0.41; b.box(onRoof(xm, z0 + 0.22, 1.5 + (i % 2) * 0.012), [w, 0.03, 0.52], i % 2 ? 0x4a525d : 0x3f4650, { rot: [SL, 0, 0], edge: 0x8f9aa6, lv: 3 }); }
    // drip edge at the eave, a vent pipe with its boot and flashing, the ridge cap
    b.box(onRoof(xm, 4.56, 0.06), [w, 0.02, 0.22], 0xc9d0d6, { rot: [SL, 0, 0], glow: true, edge: false, lv: 3 });
    b.cyl(onRoof(2.2, 1.6, 1.0), 0.07, 2.2, 0xc8ccd2, { seg: 10, lv: 3 }); b.box(onRoof(2.2, 1.6, 1.56), [0.6, 0.02, 0.6], 0xb9c2cc, { rot: [SL, 0, 0], glow: true, edge: false, lv: 3 }); b.cyl(onRoof(2.2, 1.6, 1.66), 0.13, 0.16, 0x2a3037, { seg: 10, lv: 3 });
    b.box([xm, YR + 0.06, 0], [w, 0.06, 0.4], 0x39424d, { lv: 3 });
    b.emit("storm", { at: [xm, roofY(2.4) + 4.4, 3.0], dir: [0, -1, -0.1], len: 2.9, spread: 0.04, n: 60, st: 3, speed: 0.7, size: 0.8, area: [w, 0, 3.2] });
    for (let x = 1.3; x <= 3.8; x += 0.5) b.pipe("storm", [onRoof(x, 1.0, 1.56), onRoof(x, 4.6, 1.56)], { r: 0.012, st: 3, speed: 0.9 });
    b.emit("storm", { at: onRoof(xm, 4.7, 0.0), dir: [0, -1, 0.15], len: 1.2, spread: 0.04, n: 16, st: 4, speed: 0.5, area: [w, 0, 0] });
    b.label("Roof deck", onRoof(4.0, 2.2, 0.02), 0); b.label("Trusses below", [xm, Y3 + 0.6, 1.5], 0); b.label("Ice and water membrane", onRoof(4.0, 3.9, 0.5), 1); b.label("Underlayment", onRoof(4.0, 1.8, 1.0), 2);
    b.label("Shingle courses", onRoof(4.0, 2.6, 1.5), 3); b.label("Water runs over, never under", onRoof(1.3, 3.2, 1.56), 3); b.label("Vent pipe boot and flashing", onRoof(2.2, 1.6, 1.7), 4); b.label("Drip edge", onRoof(xm, 4.56, 0.06), 4); b.label("Ridge cap", [xm, YR + 0.1, 0], 4);
    b.label("Shingles", onRoof(4.0, 2.6, 1.5), 0, { key: true }); b.label("Underlayment", onRoof(4.0, 1.8, 1.0), 0, { key: true }); b.label("Deck", onRoof(4.0, 2.2, 0.02), 0, { key: true }); b.label("Eave membrane", onRoof(4.0, 3.9, 0.5), 0, { key: true });
  }
});

/* ------------------------------------------------------------------ hail */
ROOF.variants.push({
  id: "hail", name: "After a hailstorm",
  blurb: "Hail rarely punches a hole in a roof. It bruises the shingles, and a bruised roof can look fine from the street for years while it ages at twice the speed. The quickest way to judge a storm is to look at the soft metal first.",
  facts: [["Damage", "Bruises that knock off granules and crack the mat beneath"], ["First place to look", "Vents, flashing, eavestroughs and downspouts"], ["Do", "Photograph everything from the ground, with the date"], ["Do not", "Climb onto a wet or damaged roof"], ["Next roof", "Class 4 impact-rated shingles"]],
  steps: [
    { t: "The storm", d: "Hail falls at a slant with the wind, so one side of the house usually takes most of it. Stones the size of a loonie or larger are generally what it takes to damage a sound asphalt roof; older, brittle shingles are hurt by less.", at: [0, Y3 + 1.2, 1], dist: 22, az: 0.5, el: 0.4 },
    { t: "What a bruise is", d: "Each strike knocks the protective granules off a patch and can crack the fibreglass mat underneath. The spot feels soft, like a bruise on an apple. Bare asphalt then weathers in the sun, and the crack becomes a leak a few winters later.", at: [0.5, roofY(2.2), 2.2], dist: 9, az: 0.5, el: 0.55 },
    { t: "Check the metal first", d: "Thin metal keeps a record. Dents in roof vents, flashing, eavestroughs, downspouts and the fins of the air conditioner tell you the size and direction of the hail. If the metal is dented, the shingles took the same hits whether or not you can see them.", at: [2.5, Y3 + 0.2, 3.6], dist: 9, az: 0.9, el: 0.3 },
    { t: "Granules in the eavestroughs", d: "After the storm, look where the downspouts empty. A sudden drift of coarse, sand-like granules means the shingles lost a layer of their protection in one afternoon.", at: [5.3, 0.6, 5.6], dist: 8, az: 1.0, el: 0.25 },
    { t: "Document it, then call", d: "From the ground, photograph the roof, the dented metal, the granules, damaged siding and window screens, and something that shows the size of the stones. Note the date. Then call your insurer before signing anything with a contractor who knocks on the door. Policies set a time limit for making a claim.", at: [0, 2.6, 2], dist: 24, az: 0.62, el: 0.34, st: 3 },
    { t: "Choose the next roof for hail", d: "Impact-rated shingles are tested by dropping steel balls on them; Class 4 is the highest rating. They cost more and are not hail-proof, but they come through storms that would write off a standard roof. Ask your insurer whether they reduce your premium.", at: [0, roofY(2), 2], dist: 16, az: 0.5, el: 0.5, st: 3 }
  ],
  watch: ["Dents in vents, flashing or eavestroughs after a storm", "Dark, round, soft spots on the shingles", "A sudden load of granules at the downspouts", "Torn window screens and chipped siding or paint on one side of the house", "Contractors going door to door the day after a storm, asking you to sign"],
  build(b) {
    b.emit("hail", { at: [1.5, 13.5, 2.5], dir: [-0.28, -1, -0.2], len: 7.6, spread: 0.05, n: 170, st: 0, speed: 1.1, size: 1.5, area: [15, 0, 11] });
    // bruises on the windward slope, a few on the lee slope
    let seed = 11; const rnd = () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; };
    for (let i = 0; i < 46; i++) { const front = i < 36, x = -4.8 + rnd() * 9.6, z = (0.4 + rnd() * 3.9) * (front ? 1 : -1); b.cyl([x, roofY(z) + 0.03, z], 0.09 + rnd() * 0.05, 0.012, 0xffb347, { rot: [front ? SL : -SL, 0, 0], glow: true, edge: false, seg: 8, lv: 3 }); }
    // soft metal: two roof vents, the plumbing vent, eavestroughs and a downspout, all dented
    [[-2.6, 1.2], [2.5, 1.0]].forEach(([x, z]) => { b.box([x, roofY(z) + 0.12, z], [0.5, 0.18, 0.5], 0x8a94a0, { rot: [SL, 0, 0], edge: 0xffe08a, lv: 3 }); [[0.1, 0.1], [-0.12, -0.05], [0.02, -0.15]].forEach(([dx, dz]) => b.cyl([x + dx, roofY(z + dz) + 0.225, z + dz], 0.04, 0.01, 0xff5a3c, { rot: [SL, 0, 0], glow: true, edge: false, seg: 6, lv: 3 })); });
    const ey = roofY(4.55) - 0.05;
    [1, -1].forEach((s) => b.box([0, ey, 4.62 * s], [10.7, 0.12, 0.14], 0x8a94a0, { edge: 0xffe08a, lv: 3 }));
    for (let x = -4.6; x <= 4.7; x += 0.62) b.cyl([x, ey + 0.065, 4.62], 0.035, 0.01, 0xff5a3c, { glow: true, edge: false, seg: 6, lv: 3 });
    b.box([5.3, (ey + 0.25) / 2, 4.62], [0.1, ey - 0.25, 0.1], 0x8a94a0, { edge: 0xffe08a });
    b.emit("load", { at: [5.3, 0.06, 6.2], dir: [0, 0, 1], len: 0.01, spread: 0.3, n: 60, st: 3, speed: 0.05, size: 1.0, area: [0.7, 0, 0.9], legend: false });
    b.pipe("load", [[-5.3, ey, 4.62], [5.3, ey, 4.62], [5.3, 0.3, 4.62], [5.3, 0.1, 6.0]], { r: 0.02, st: 3, speed: 0.5, legend: false });
    // siding and a window screen on the windward wall
    for (let i = 0; i < 14; i++) b.glow([-4.6 + rnd() * 9.2, Y1 + 0.3 + rnd() * 5.2, Z1 + 0.02], [0.07, 0.07, 0.01], 0xffb347);
    b.label("Hail, driven by the wind", [1, 10.5, 2.5], 0); b.label("Windward slope takes most of it", [0.5, roofY(2.2), 2.2], 0); b.label("Bruise: granules gone, mat cracked", [-1.2, roofY(2.8), 2.8], 1);
    b.label("Dented roof vent", [2.5, roofY(1.0) + 0.25, 1.0], 2); b.label("Dented eavestrough", [1, ey, 4.62], 2); b.label("Downspout", [5.3, 3, 4.62], 2); b.label("Granules washed out here", [5.3, 0.06, 6.2], 3); b.label("Chipped siding", [3.2, Y2 + 0.6, Z1], 3);
    b.label("Bruised shingles", [-1.2, roofY(2.8), 2.8], 0, { key: true }); b.label("Dented metal", [2.5, roofY(1.0) + 0.25, 1.0], 0, { key: true }); b.label("Granules at the downspout", [5.3, 0.06, 6.2], 0, { key: true });
  }
});

/* ------------------------------------------------------------------ wet basement */
DRAINAGE.variants.push({
  id: "wet-basement", name: "A wet basement: six ways in",
  blurb: "Water on a basement floor has only a few possible sources, and each leaves a different clue. Working out which one you have comes before any repair, because the fixes have almost nothing in common.",
  facts: [["Start with", "Where it is wet, and when: during rain, during a thaw, or any time"], ["Most common", "Roof water landing beside the foundation"], ["Cheapest fixes", "Downspout extensions and regrading"], ["A white powder on the wall", "Mineral salts left by water passing through concrete"]],
  steps: [
    { t: "Surface water, over the top", d: "Rain or meltwater that ponds against the house runs down the outside of the wall and in at the top, through a window well or over the sill. Clue: a stain that starts high on the wall, below a window or a low spot in the yard, soon after rain.", at: [3.4, -0.2, 4.2], dist: 8, az: 0.5, el: 0.25 },
    { t: "Through a crack in the wall", d: "Concrete shrinks as it cures, so most foundation walls have hairline vertical cracks. Wet soil outside pushes water through them. Clue: a damp line or a trickle from one crack, with a white crust along it. These can usually be sealed from inside by injection.", at: [-2, -1, 4.0], dist: 7.5, az: 0.4, el: 0.2 },
    { t: "Up at the floor-wall joint", d: "The floor slab is poured after the walls, so a seam runs right around the room. When groundwater rises higher than the weeping tile can carry away, it is pushed up through that seam. Clue: a wet line all along the base of the wall, hours or days after heavy rain or a fast thaw.", at: [0, YB, 3.6], dist: 10, az: 0.3, el: 0.35 },
    { t: "Back up the floor drain", d: "If the water comes from the floor drain, and especially if it is dirty or smells, the sewer is backing up. That is a drain problem, not a foundation one. Clue: it happens in big storms, or whenever a lot of water is used upstairs.", at: [-2.9, YB, -1.8], dist: 7, az: 0.5, el: 0.4 },
    { t: "From the plumbing above", d: "A water heater, a washing machine hose, a slow drip from a bathroom two floors up: much basement water is not from outside at all. Clue: it appears in dry weather, near equipment or under a bathroom, and the main water meter creeps when everything is turned off.", at: [-1, -0.8, -2.8], dist: 9, az: 0.4, el: 0.3 },
    { t: "Out of the air", d: "In humid summer weather, warm air meets cool basement walls, floors and cold-water pipes, and its moisture condenses. It looks like a leak. Clue: it is worst in muggy weather, the wall is evenly damp rather than streaked, and pipes drip along their whole length. A dehumidifier fixes it; waterproofing would not.", at: [2, -1.2, 0], dist: 12, az: 0.9, el: 0.3 }
  ],
  watch: ["A musty smell, even with no visible water", "Peeling paint, rusty nail heads or a white crust low on the walls", "Stored cardboard that is soft at the bottom", "Carpet or baseboards that are stained along one wall", "A crack that is wider at the top than the bottom, or a wall that bows: that is structural, not just a leak"],
  build(b) {
    const seep = (at, dir, n = 12, st = 0, area) => b.emit("storm", { at, dir, len: 1.0, spread: 0.06, n, st, speed: 0.3, size: 1.0, area });
    // 1 over the top: ponding at a window well
    b.heat([2.6, 0.03, 4.05], [4.2, 0.03, 4.05], [4.2, 0.03, 5.3], [2.6, 0.03, 5.3], 0, { color: 0x58b7ff, gain: 1.1 });
    b.box([3.4, -0.25, 4.3], [1.2, 0.6, 0.5], 0x3a424c, { wire: true, edge: 0x8f9aa6 });
    b.pipe("storm", [[3.4, 0.03, 4.6], [3.4, -0.3, 4.2], [3.4, -0.45, 3.98], [3.4, -2.25, 3.96]], { r: 0.025, st: 0, speed: 0.5 });
    // 2 a wall crack
    b.line([[-2, 0.1, 4.0], [-2.08, -0.6, 4.0], [-1.96, -1.3, 4.0], [-2.05, -2.25, 4.0]], 0x58b7ff);
    seep([-2, -1.2, 4.7], [0, 0, -1], 14, 1, [0.3, 2.0, 0]); b.pipe("storm", [[-2.0, -1.3, 3.97], [-2.02, -2.25, 3.95], [-2.2, -2.28, 3.3]], { r: 0.018, st: 1, speed: 0.3 });
    // 3 the joint, with groundwater rising under the slab
    b.heat([X0 - 0.6, -2.62, Z0 - 0.6], [X1 + 0.6, -2.62, Z0 - 0.6], [X1 + 0.6, -2.62, Z1 + 0.6], [X0 - 0.6, -2.62, Z1 + 0.6], 0, { color: 0x2b6f9f, gain: 0.8 });
    b.emit("storm", { at: [0, -3.4, 0], dir: [0, 1, 0], len: 0.9, spread: 0.05, n: 60, st: 2, speed: 0.2, size: 0.9, area: [10.6, 0, 8.6] });
    [[0, YB + 0.01, 3.95, 9.8, 0.1], [0, YB + 0.01, -3.95, 9.8, 0.1], [4.95, YB + 0.01, 0, 0.1, 7.8], [-4.95, YB + 0.01, 0, 0.1, 7.8]].forEach(([x, y, z, sx, sz]) => b.glow([x, y, z], [sx, 0.015, sz], 0x58b7ff));
    // 4 the floor drain
    b.cyl([-2.9, YB + 0.01, -1.8], 0.1, 0.02, 0x59636e); b.pipe("drain", [[1.9, -2.72, 1.2], [-2.9, -2.6, -1.8], [-2.9, YB + 0.05, -1.8]], { r: 0.035, st: 3, speed: 0.5 });
    b.heat([-3.6, YB + 0.02, -2.4], [-2.2, YB + 0.02, -2.4], [-2.2, YB + 0.02, -1.2], [-3.6, YB + 0.02, -1.2], 0, { color: 0x9fb48a, gain: 1.2 });
    // 5 plumbing: the water heater and the washer hoses
    tankBody(b); b.heat([-2.5, YB + 0.02, -3.9], [-1.1, YB + 0.02, -3.9], [-1.1, YB + 0.02, -2.7], [-2.5, YB + 0.02, -2.7], 0, { color: 0x3fa9ff, gain: 1.2 });
    b.emit("cold", { at: [-1.8, -2.1, -3.0], dir: [0, -1, 0.4], len: 0.3, spread: 0.2, n: 10, st: 4, speed: 0.4, size: 0.9 });
    b.pipe("cold", [[3.5, 0.32, -3.85], [3.5, YB + 1.15, -3.85]], { r: 0.022, st: 4, speed: 0.5 }); b.emit("cold", { at: [3.5, YB + 1.1, -3.8], dir: [0, -1, 0.3], len: 1.0, spread: 0.1, n: 10, st: 4, speed: 0.5, size: 0.9 });
    // 6 condensation: on the walls and along the cold pipe
    b.pipe("cold", [[-0.8, 0.32, 3.6], [-0.8, 0.32, -3.0], [2.05, 0.32, -3.0]], { r: 0.03, st: 5, speed: 0.4 });
    b.emit("melt", { at: [-0.8, 0.28, 0.3], dir: [0, -1, 0], len: 0.8, spread: 0.02, n: 22, st: 5, speed: 0.3, size: 0.8, area: [0.05, 0, 6.4] });
    b.emit("leak", { at: [1, -1.0, 0], dir: [1, 0, 0.3], len: 1.4, spread: 0.6, n: 40, st: 5, speed: 0.1, size: 1.2, area: [7, 1.6, 6] });
    [[X1 - 0.03, 0], [X0 + 0.03, 0]].forEach(([x]) => b.heat([x, -2.2, -3.6], [x, -2.2, 3.6], [x, -0.4, 3.6], [x, -0.4, -3.6], 0, { color: 0x9fd8ff, gain: 0.45 }));
    b.label("Water ponding at a window well", [3.4, 0.05, 4.8], 0); b.label("Stain starts high", [3.4, -0.6, 3.96], 0); b.label("Vertical shrinkage crack", [-2, -0.6, 4.0], 1); b.label("Wet soil pushing in", [-2, -1.2, 4.6], 1);
    b.label("Floor-wall joint", [2, YB, 3.95], 2); b.label("Groundwater under the slab", [3, -2.9, 1], 2); b.label("Floor drain backing up", [-2.9, YB, -1.8], 3); b.label("Leaking water heater", [-1.8, -1.9, -3.0], 4); b.label("Washer hose", [3.5, -0.6, -3.85], 4);
    b.label("Sweating cold pipe", [-0.8, 0.32, 1], 5); b.label("Humid summer air", [2, -1.0, 1], 5); b.label("Evenly damp wall", [X1, -1.3, 1], 5);
    b.label("Window well", [3.4, 0.05, 4.6], 0, { key: true }); b.label("Wall crack", [-2, -0.6, 4.0], 0, { key: true }); b.label("Floor-wall joint", [2, YB, 3.95], 0, { key: true }); b.label("Floor drain", [-2.9, YB, -1.8], 0, { key: true });
  }
});

/* ------------------------------------------------------------------ a frozen pipe */
SUPPLY.variants.push({
  id: "frozen", name: "A frozen pipe",
  blurb: "Water expands when it freezes. A pipe does not split where the ice is: the ice forms a plug, the water trapped between the plug and the closed tap has nowhere to go, and the pipe gives way at its weakest point. The flood comes later, when it thaws.",
  facts: [["Where", "Outside walls, hose bibs, unheated spaces, near drafts at the sill"], ["When", "Usually below about −7 °C for several hours, sooner with wind"], ["First move", "Shut off the main, then open the taps"], ["Never", "Thaw a pipe with a flame"], ["Away in winter", "Keep the heat on, at 15 °C or more"]],
  steps: [
    { t: "Where pipes freeze", d: "Pipes in the heated middle of the house are never at risk. The ones that freeze run inside outside walls, pass close to a drafty sill, or feed an outdoor tap. A kitchen sink on an outside wall, with the cabinet doors shut, is the classic case.", at: [1.6, 0.6, -3.6], dist: 9, az: 2.7, el: 0.25 },
    { t: "An ice plug forms", d: "Cold air leaking in at the sill chills one short stretch of pipe. Ice grows inward from the pipe wall until it closes the bore. Flow stops, and the first sign is a tap that gives a trickle or nothing.", at: [1.38, Y1 + 0.5, -3.75], dist: 6, az: 2.8, el: 0.2 },
    { t: "Pressure builds beyond the plug", d: "As more water freezes, the plug lengthens and squeezes the water trapped between it and the closed tap. Pressure there can climb far past anything the pipe was built for, and it splits, often at a fitting some distance from the ice.", at: [1.3, Y1 + 0.8, -3.7], dist: 5.5, az: 2.8, el: 0.2 },
    { t: "The thaw is when it floods", d: "While the plug holds, nothing leaks. When the weather turns or the heat comes back, the plug melts and full street pressure pours out of the split. This is why people come home from a winter holiday to a ruined ceiling.", at: [1.2, 0.4, -3.2], dist: 9, az: 2.5, el: 0.25 },
    { t: "If a pipe is frozen now", d: "Shut off the main water valve first, so a split cannot flood. Open the affected tap. Warm the pipe gently with a hair dryer, a heating pad or warm towels, working from the tap back toward the frozen part. Never use a torch or any open flame: house fires start that way.", at: AT.watermain, dist: 8, az: 0.3 },
    { t: "Keeping it from happening", d: "Disconnect garden hoses before the first frost. Seal the drafts at the sill and where pipes pass through walls. In a deep cold snap, open cabinet doors under sinks on outside walls and let the tap run at a slow drip. If you go away, leave the heat on and have someone check the house.", at: [-0.2, 0.3, -4.0], dist: 8, az: 2.8, st: 4 }
  ],
  watch: ["A tap that slows to a trickle in a cold snap", "Frost on a pipe, or a bulge in it", "A hose still connected to an outdoor tap in winter", "A cold draft from under the kitchen sink", "A water meter that keeps turning with every tap closed"],
  build(b) {
    tankBody(b);
    waterLines(b, { cold: 0, hot: 0, street: true, hose: true });
    // cold air coming in at the sill behind the kitchen and at the hose bib
    [[1.4, Y1 - 0.15, -5.3], [-0.2, Y1 - 0.15, -5.3]].forEach((p) => b.emit("cool", { at: p, dir: [0, 0.15, 1], len: 1.6, spread: 0.08, n: 14, st: 0, speed: 0.4, area: [0.9, 0.2, 0] }));
    // ice plugs: in the kitchen riser at the outside wall, and in the hose bib
    b.box([1.38, Y1 + 0.52, -3.76], [0.11, 0.42, 0.11], 0xdfe9f2, { glow: true, edge: false }); b.box([-0.2, 0.32, -3.9], [0.1, 0.1, 0.4], 0xdfe9f2, { glow: true, edge: false });
    b.glow([1.38, Y1 + 0.84, -3.74], [0.14, 0.14, 0.14], 0xff5a3c);
    b.emit("cold", { at: [1.38, Y1 + 0.84, -3.72], dir: [0.3, -0.5, 1], len: 1.3, spread: 0.4, n: 30, st: 3, speed: 0.6, size: 1.2 });
    b.heat([0.4, Y1 + 0.02, -3.9], [2.6, Y1 + 0.02, -3.9], [2.6, Y1 + 0.02, -2.6], [0.4, Y1 + 0.02, -2.6], 0, { color: 0x3fa9ff, gain: 1.2 });
    b.emit("cold", { at: [1.5, Y1 - 0.05, -3.2], dir: [0, -1, 0], len: 2.6, spread: 0.1, n: 24, st: 3, speed: 0.4, size: 0.9, area: [1.8, 0, 1.0] });
    b.glow([-0.8, -1.9, 3.6], [0.2, 0.2, 0.2], 0xc6f24e);
    b.emit("supply", { at: [0.6, Y1 + 0.5, -2.6], dir: [0.7, 0, -1], len: 1.2, spread: 0.15, n: 12, st: 4, speed: 0.4 });
    b.label("Kitchen sink on an outside wall", [1.3, Y1 + 1.0, -3.6], 0); b.label("Cold air at the sill", [1.4, Y1 - 0.15, -4.6], 0); b.label("Outdoor tap", [-0.2, 0.32, -4.16], 0); b.label("Ice plug", [1.38, Y1 + 0.52, -3.76], 1);
    b.label("Trapped water, rising pressure", [1.38, Y1 + 0.75, -3.74], 2); b.label("Split at the fitting", [1.38, Y1 + 0.84, -3.74], 2); b.label("Water through the floor below", [1.5, -0.6, -3.2], 3);
    b.label("Main shut-off: close this first", [-0.8, -1.9, 3.6], 4); b.label("Gentle heat, tap open", [0.9, Y1 + 0.5, -3.0], 4);
    b.label("Ice plug", [1.38, Y1 + 0.52, -3.76], 0, { key: true }); b.label("Hose bib", [-0.2, 0.32, -4.16], 0, { key: true }); b.label("Main shut-off", [-0.8, -1.9, 3.6], 0, { key: true });
  }
});

/* ------------------------------------------------------------------ older wiring */
ELECTRICAL.variants.push({
  id: "old-wiring", name: "Older wiring",
  blurb: "Wiring from before about 1980 was installed properly for its day. The trouble is age, and a house that now asks far more of it. Four things come up again and again in inspections and in insurance applications.",
  facts: [["Before about 1950", "Knob-and-tube: separate wires, no ground"], ["About 1965 to 1978", "Aluminum branch wiring in many homes"], ["Before the 1960s", "Two-prong outlets, fuse boxes, 60 amp services"], ["Insurers", "Often ask for an electrician's inspection letter"], ["Usual outcome", "Targeted repairs; a full rewire is the exception"]],
  steps: [
    { t: "A small service and a fuse box", d: "Many older houses were built with a 60 amp service, enough for lights, a radio and a fridge. Fuses do the same job as breakers, but they invite a dangerous shortcut: fitting a larger fuse so it stops blowing, which lets the wire overheat instead.", at: AT.panel, dist: 6, az: 1.0 },
    { t: "Knob-and-tube", d: "The earliest wiring runs as two separate wires held on porcelain knobs and passed through porcelain tubes. It has no ground wire, its rubber and cloth insulation turns brittle, and it was designed to shed heat into open air, so it must not be buried in attic insulation.", at: [-1.5, Y3 + 0.3, 1.2], dist: 10, az: 0.5, el: 0.4 },
    { t: "Aluminum wiring", d: "For about a decade, aluminum was used instead of copper for ordinary circuits. The wire itself is sound. The problem is at the connections: aluminum expands and creeps more than copper, works loose under the screws, and its surface oxide resists current. Loose, resistive connections get hot.", at: [-2.4, Y1 + 0.6, 3.6], dist: 7, az: 0.3, el: 0.25 },
    { t: "The usual fix for aluminum", d: "Aluminum wiring rarely has to be torn out. An electrician remakes every connection, either with devices rated for aluminum or by joining a short copper lead to each wire with an approved connector. Once that is done and documented, insurers generally accept it.", at: [-1.4, Y1 + 0.5, 3.7], dist: 5.5, az: 0.3, el: 0.2, st: 2 },
    { t: "Outlets with no ground", d: "A two-prong outlet has no third wire to carry a fault safely away. Fitting a three-prong outlet without adding a ground hides the problem. The accepted remedies are a new grounded cable, or a ground-fault (GFCI) outlet, which protects people even without a ground.", at: [2.6, Y1 + 0.5, 3.6], dist: 6, az: 0.5, el: 0.2 },
    { t: "Too few circuits for a modern house", d: "A kitchen that once had one outlet now has a dozen appliances. The symptoms are fuses or breakers that trip, lights that dim, extension cords everywhere and warm cover plates. More circuits, and often a larger service, is the real fix.", at: [2.5, Y1 + 1.2, -2.6], dist: 11, az: 0.9, el: 0.3 }
  ],
  watch: ["Warm, discoloured or crackling outlets and switches", "Lights that flicker or dim when something starts", "Fuses larger than 15 amps on ordinary lighting circuits", "Cloth-covered wires, or single wires on white porcelain knobs, in the attic or basement", "Wire marked AL or ALUMINUM where it enters the panel", "Three-prong outlets in a house that still has two-wire cable"],
  build(b) {
    service(b, { st: 0, meter: 0 });
    // a fuse box in place of the breaker panel
    b.box([4.9, -0.9, 2.5], [0.14, 0.7, 0.44], 0x3a3f45); [0, 1, 2].forEach((i) => [2.38, 2.62].forEach((z) => b.cyl([4.82, -0.7 - i * 0.18, z], 0.06, 0.03, 0xffc94a, { axis: "x", glow: true, edge: false, seg: 10 })));
    // knob-and-tube: two separate conductors across the attic floor and down a wall
    const kt = (dz, c) => { b.wire("wire", [PANEL_TOP, [4.93, 0.42, 2.3 + dz], [4.93, Y3 + 0.12, 2.3 + dz], [-3.6, Y3 + 0.12, 1.2 + dz], [-3.6, Y3 + 0.12, -2.4 + dz]], { st: 1, r: 0.014 }); for (let x = -3.4; x <= 4.6; x += 0.8) b.cyl([x, Y3 + 0.06, 1.2 + dz + (x + 3.6) * (1.1 / 8.53)], 0.035, 0.1, 0xf2f4f0, { glow: true, edge: false, seg: 8 }); };
    kt(0, 1); kt(0.3, 1);
    b.cyl([-3.6, Y3 - 0.08, -2.3], 0.14, 0.03, 0xfff0c4, { glow: true, edge: false, seg: 12 });
    b.box([0.5, Y3 + 0.2, 1.4], [3.2, 0.3, 1.6], 0x6a5a2c, { wire: true, edge: 0xd9b46a });
    // aluminum branch circuit along the front wall, with one overheating connection
    b.pipe("load", [PANEL_TOP, [4.75, 0.4, 2.5], [4.75, 0.4, 3.9], [-4.8, 0.4, 3.9]], { r: 0.02, st: 2, speed: 1.6, legend: false });
    [-4.8, -2.4, -1.4, 2.6, 4.4].forEach((x, i) => { b.pipe("load", [[x, 0.4, 3.9], [x, Y1 + 0.35, 3.9]], { r: 0.018, st: 2, speed: 1.6, legend: false }); b.glow([x, Y1 + 0.35, 3.93], [0.09, 0.13, 0.03], i === 1 ? 0xff5a3c : 0xc9d0d6); });
    b.emit("heat", { at: [-2.4, Y1 + 0.4, 3.85], dir: [0, 1, -0.2], len: 0.8, spread: 0.1, n: 12, st: 2, speed: 0.4, size: 1.1 });
    b.box([-1.4, Y1 + 0.55, 3.88], [0.14, 0.08, 0.06], 0xb87333, { glow: true, edge: false }); b.glow([-1.4, Y1 + 0.47, 3.9], [0.06, 0.06, 0.06], 0x7a5a8f);
    // two-prong outlets, and one made safe with a GFCI
    [[3.4, 0], [4.4, 1]].forEach(([x, good]) => b.glow([x, Y1 + 0.35, 3.94], [0.06, 0.13, 0.02], good ? KIND.ground.c : 0x8a94a0));
    // an overloaded kitchen circuit
    b.wire("wire", [PANEL_TOP, [4.6, 0.42, 2.5], [4.6, 0.42, -3.92], [4.6, Y1 + 1.1, -3.92], [0.8, Y1 + 1.1, -3.92]], { st: 5, r: 0.028, speed: 2.6 });
    [3.9, 3.3, 2.7, 2.1, 1.5, 0.9].forEach((x) => b.glow([x, Y1 + 1.1, -3.94], [0.09, 0.13, 0.03], 0xff8a2a));
    b.label("60 amp service", AT.meter, 0); b.label("Fuse box", [4.82, -0.6, 2.5], 0); b.label("Two separate wires", [1, Y3 + 0.12, 1.5], 1); b.label("Porcelain knob", [-1.0, Y3 + 0.06, 1.5], 1); b.label("Must not be buried in insulation", [0.5, Y3 + 0.35, 1.4], 1);
    b.label("Aluminum circuit", [1, 0.4, 3.9], 2); b.label("Loose connection, running hot", [-2.4, Y1 + 0.35, 3.93], 2); b.label("Copper lead joined with an approved connector", [-1.4, Y1 + 0.55, 3.88], 2);
    b.label("Two-prong, no ground", [3.4, Y1 + 0.35, 3.94], 4); b.label("GFCI outlet", [4.4, Y1 + 0.35, 3.94], 4); b.label("One circuit, six appliances", [2.4, Y1 + 1.1, -3.94], 5);
    b.label("Fuse box", [4.82, -0.6, 2.5], 0, { key: true }); b.label("Knob-and-tube in the attic", [1, Y3 + 0.12, 1.5], 0, { key: true }); b.label("Aluminum circuit", [1, 0.4, 3.9], 0, { key: true });
  }
});

/* ------------------------------------------------------------------ EV charging */
ELECTRICAL.variants.push({
  id: "ev", name: "EV charging",
  blurb: "An electric car charges from the house like any other appliance, only a very large one that runs for hours. Whether it needs a new circuit, a device that manages the load, or a bigger service depends on what the panel is already carrying.",
  facts: [["Level 1", "An ordinary 120 V outlet: roughly 6 to 8 km of range per hour"], ["Level 2", "A 240 V circuit: roughly 30 to 50 km of range per hour"], ["Typical circuit", "40 to 60 amps, on its own breaker"], ["If the panel is full", "A load management device, before a service upgrade"], ["Needs", "An electrical permit"]],
  steps: [
    { t: "Level 1: an ordinary outlet", d: "Every electric car can charge from a standard outlet with the cord that comes with it. It is slow, adding a few kilometres of range each hour, but overnight that covers a short daily commute. The outlet should be on a circuit with nothing else heavy on it.", at: [5.6, 0.8, 4.4], dist: 8, az: 1.3, el: 0.25 },
    { t: "Level 2: a 240 volt circuit", d: "A wall charger on a dedicated 240 volt circuit, the same kind a range or dryer uses, charges five to seven times faster and refills most cars overnight. The cable from the panel has to be sized for the charger's full current running continuously for hours.", at: [5.0, 0.5, 3.2], dist: 7, az: 1.3, el: 0.25 },
    { t: "Is there room on the panel?", d: "An electrician adds up everything the house can draw: heating, range, dryer, hot water, air conditioning. A 200 amp service usually has room for a charger. A 100 amp service often does not, at least not at full charging speed.", at: AT.panel, dist: 6, az: 1.0 },
    { t: "Load management, before a new service", d: "A small device clamps onto the main cables and watches the whole house's draw. When the range and dryer are both on, it pauses or slows the charger, and lets it resume when there is room. It costs far less than upgrading the service from the street.", at: [5.0, 0.4, 2.7], dist: 5.5, az: 1.2, el: 0.2 },
    { t: "The car does the converting", d: "The wall unit is really a smart switch and a safety device. The charger that turns the house's alternating current into direct current for the battery is inside the car. Charging late at night spreads the load, and on some rate plans costs less.", at: [6.9, 0.9, 4.8], dist: 8, az: 1.4, el: 0.3 }
  ],
  watch: ["Charging every night from an old outlet through an extension cord", "A charger added to a 100 amp panel with no load calculation", "A breaker or outlet that is warm after hours of charging", "No permit or inspection for a new 240 V circuit", "A charger mounted where the cable has to cross a walkway"],
  build(b) {
    service(b, { st: 2, meter: 2 }); panel(b);
    b.box([6.9, 0.62, 4.9], [1.7, 0.7, 4.0], 0x1b2026, { edge: 0x9aa5b1, wire: true }); b.box([6.9, 1.2, 4.7], [1.5, 0.5, 2.0], 0x1b2026, { edge: 0x9aa5b1, wire: true });
    b.box([6.9, 0.38, 4.9], [1.3, 0.14, 2.6], 0x1f5f52, { edge: 0x5fe0a0 });
    // level 1: an outdoor outlet and the portable cord
    b.glow([5.06, 0.9, 4.2], [0.03, 0.14, 0.1], KIND.wire.c);
    b.wire("wire", [PANEL_TOP, [4.93, 0.36, 2.9], [4.93, 0.36, 4.2], [4.98, 0.9, 4.2]], { st: 0 });
    b.pipe("wire", [[5.08, 0.9, 4.2], [5.5, 0.3, 4.4], [6.05, 0.7, 4.6]], { r: 0.014, st: 0, speed: 0.8 });
    // level 2: wall unit on its own circuit
    b.box([5.14, 1.35, 3.5], [0.12, 0.44, 0.3], 0x2f3a44); b.glow([5.21, 1.42, 3.5], [0.012, 0.08, 0.14], 0x7df9c0);
    b.wire("wire", [PANEL_TOP, [4.93, 0.3, 2.7], [4.93, 0.3, 3.5], [5.14, 0.3, 3.5], [5.14, 1.15, 3.5]], { st: 1, r: 0.032, speed: 2.4 });
    b.pipe("wire", [[5.2, 1.2, 3.5], [5.5, 0.45, 3.9], [6.05, 0.75, 4.4]], { r: 0.026, st: 1, speed: 2.4 });
    // other big loads on the same panel
    b.wire("wire", [PANEL_TOP, [4.45, 0.36, 2.5], [4.45, 0.36, -3.5], [3.2, 0.36, -3.5], [3.2, Y1 + 0.4, -3.5]], { st: 2, r: 0.026 }); b.wire("wire", [[4.45, 0.36, -3.5], [4.45, 0.36, -3.92], [4.45, YB + 0.7, -3.92]], { st: 2, r: 0.026 });
    // load management: a sensor on the main cables, a control line to the charger
    b.box([4.9, -0.1, 2.9], [0.14, 0.26, 0.24], 0x39424d); b.glow([4.82, -0.1, 2.9], [0.012, 0.08, 0.08], 0xc6f24e); b.cyl([4.9, 0.3, 2.5], 0.07, 0.05, 0xc6f24e, { glow: true, edge: false, seg: 10 });
    b.wire("ctrl", [[4.9, 0.3, 2.5], [4.9, 0.05, 2.9]], { st: 3 }); b.wire("ctrl", [[4.9, 0.04, 2.9], [5.0, 0.5, 3.2], [5.14, 1.12, 3.5]], { st: 3 });
    // inside the car: the onboard charger and the battery
    b.box([6.4, 0.75, 4.2], [0.4, 0.2, 0.4], 0x7a5a8f, { glow: true, edge: false }); b.wire("dc", [[6.4, 0.65, 4.3], [6.7, 0.42, 4.6], [6.9, 0.42, 4.9]], { st: 4, r: 0.024 });
    b.label("Outdoor outlet", [5.06, 0.9, 4.2], 0); b.label("Portable cord", [5.5, 0.3, 4.4], 0); b.label("Wall charger", [5.14, 1.57, 3.5], 1); b.label("Dedicated 240 V circuit", [4.93, 0.3, 3.1], 1);
    b.label("Main panel", AT.panel, 2); b.label("Range", [3.2, Y1 + 0.4, -3.5], 2); b.label("Dryer", [4.45, YB + 0.7, -3.92], 2); b.label("Sensor on the main cables", [4.9, 0.3, 2.5], 3); b.label("Load manager", [4.9, 0.03, 2.9], 3);
    b.label("Onboard charger: AC in, DC out", [6.4, 0.85, 4.2], 4); b.label("Battery", [6.9, 0.42, 5.2], 4);
    b.label("Wall charger", [5.14, 1.57, 3.5], 0, { key: true }); b.label("Main panel", AT.panel, 0, { key: true }); b.label("Battery", [6.9, 0.42, 5.2], 0, { key: true });
  }
});

/* ------------------------------------------------------------------ filters and humidity */
VENTILATION.variants.push({
  id: "air-quality", name: "Filters and humidity",
  blurb: "Two small parts on the furnace decide much of how the air in the house feels: the filter, which every bit of air passes through many times a day, and the humidifier, which puts back the moisture that winter takes out.",
  facts: [["Filter rating", "MERV 8 to 11 suits most furnaces; 13 catches smoke but needs a system built for it"], ["Change", "Thin filters every 1 to 3 months; thick media filters every 6 to 12"], ["Winter humidity", "About 30 to 40%, lower in deep cold"], ["Humidifier pad", "Replace every year"], ["In summer", "Turn the humidifier off and close its damper"]],
  steps: [
    { t: "All the air in the house passes one filter", d: "The furnace fan draws air from every room through the return ducts, and all of it goes through the filter before it reaches the fan. In a day the whole volume of the house passes through it many times over.", at: [-2.6, -1.2, -1.8], dist: 7.5, az: 0.3, el: 0.25 },
    { t: "What a filter is for", d: "Its first job is to keep dust off the furnace's fan and coil. Cleaning the air you breathe is the second. A higher MERV number catches finer particles: 8 handles dust and pollen, 11 adds pet dander, 13 catches much of wildfire smoke. No ordinary filter removes gases or odours.", at: AT.filter, dist: 5, az: 0.3, el: 0.2 },
    { t: "Finer is not always better", d: "A finer filter is harder to pull air through. In a system not designed for it, a dense one-inch filter starves the furnace of air, which overheats it and wears out the fan. The way to get fine filtration is a thick media filter, four or five inches deep, with far more surface.", at: [-3.0, -1.6, -2.2], dist: 5.5, az: 0.5, el: 0.2, st: 1 },
    { t: "Why winter air is so dry", d: "Cold air cannot hold much water. Outdoor air at −20 °C that leaks in and is heated to room temperature ends up with a relative humidity of a few percent. That is the dry throat, the static shocks and the gaps in the hardwood.", at: [0, 2.6, 2], dist: 22, az: 0.4, el: 0.3 },
    { t: "The humidifier adds water at the furnace", d: "A small unit on the ductwork trickles water over a pad. Some of the warm supply air is routed through the pad, picks up moisture and returns to the airstream. A humidistat turns the water on when the house is drier than the setting.", at: [-3.9, 0.0, -2.2], dist: 5.5, az: -0.3, el: 0.25 },
    { t: "Too much is worse than too little", d: "Moist air condenses on the coldest surfaces first, which are the windows, then inside the walls and attic where you cannot see it. Water or ice on the glass means the setting is too high. The colder it is outside, the lower the setting has to go.", at: [-3, Y1 + 1.5, 3.8], dist: 8, az: 0.3, el: 0.2 }
  ],
  watch: ["A filter that is grey and furry, or bowed inward by the suction", "Whistling at the return grille (the filter is too restrictive or clogged)", "Water or ice on the inside of windows in winter", "A crusted, scaly humidifier pad, or water under the furnace", "A humidifier left running into spring"],
  build(b) {
    cabinet(b, { type: "gas", st: { fire: false, air: 0 } });
    ductwork(b, { kind: "supply", sup: 0, ret: 0, puffs: false });
    // the filter, shown thick, with dust arriving on the return side
    b.box([-3.0, -1.95, -2.4], [0.2, 0.52, 0.64], 0xcfd6c0, { edge: 0xe9f2d0 });
    for (let i = 0; i < 7; i++) b.line([[-3.1, -2.2, -2.68 + i * 0.09], [-2.9, -2.2, -2.64 + i * 0.09], [-2.9, -1.7, -2.64 + i * 0.09]], 0x8a9a6a);
    b.emit("smoke", { at: [-2.55, -1.95, -1.9], dir: [-0.6, 0, -0.9], len: 0.75, spread: 0.12, n: 26, st: 1, speed: 0.4, size: 0.9 });
    // dry outdoor air leaking in
    [[-3, Y1 + 1.5, 4.7, 0, 0, -1], [3.6, Y1 + 1.5, 4.7, 0, 0, -1], [5.7, Y1 + 1.5, -1.6, -1, 0, 0]].forEach(([x, y, z, dx, dy, dz]) => b.emit("cool", { at: [x, y, z], dir: [dx, dy, dz], len: 1.6, spread: 0.1, n: 10, st: 3, speed: 0.3, area: [dx ? 0 : 1.4, 0.3, dz ? 0 : 1.4] }));
    // bypass humidifier on the return drop, fed from the supply plenum, with its water line and drain
    b.box([-4.05, 0.0, -2.4], [0.3, 0.42, 0.4], 0xd9dcd6); b.box([-4.05, 0.0, -2.19], [0.22, 0.34, 0.02], 0x4f9fd0, { glow: true, edge: false });
    b.pipe("supply", [[-3.78, 0.1, -2.4], [-3.9, 0.1, -2.4]], { r: 0.07, st: 4, speed: 0.6, to: "melt" });
    b.pipe("cold", [[-0.8, 0.32, -3.0], [-0.8, 0.5, -3.0], [-4.05, 0.5, -3.0], [-4.05, 0.22, -2.5]], { r: 0.012, st: 4, speed: 0.5 });
    b.pipe("melt", [[-4.05, -0.2, -2.4], [-4.05, -2.24, -2.3], [-2.9, -2.24, -1.8]], { r: 0.012, st: 4, speed: 0.3 }); b.cyl([-2.9, YB + 0.01, -1.8], 0.1, 0.02, 0x59636e);
    b.emit("melt", { at: [-3.5, 0.2, -2.4], dir: [1, 0, 0], len: 2.4, spread: 0.1, n: 20, st: 4, speed: 0.4, size: 0.9 });
    b.glow([-0.62, Y1 + 1.2, 1.6], [0.03, 0.16, 0.2], 0x4f9fd0); b.wire("ctrl", [[-0.62, Y1 + 1.2, 1.6], [-0.62, 0.5, 1.6], [-4.05, 0.5, -1.6], [-4.05, 0.2, -2.2]], { st: 4 });
    // condensation on a cold window
    b.heat([-3.85, Y1 + 0.85, 3.96], [-2.15, Y1 + 0.85, 3.96], [-2.15, Y1 + 1.4, 3.96], [-3.85, Y1 + 1.4, 3.96], 0, { color: 0x9fd8ff, gain: 1.4 });
    b.emit("melt", { at: [-3, Y1 + 1.2, 3.94], dir: [0, -1, 0], len: 0.5, spread: 0.02, n: 16, st: 5, speed: 0.3, size: 0.8, area: [1.5, 0.3, 0] });
    b.label("Return duct", [-2.6, -0.8, -1.3], 0); b.label("Filter", [-3.0, -1.65, -2.4], 0); b.label("Dust caught on the pleats", [-2.7, -1.95, -2.1], 1); b.label("Dry outdoor air leaking in", [-3, Y1 + 1.5, 4.0], 3);
    b.label("Humidifier", [-4.05, 0.22, -2.4], 4); b.label("Water line", [-2.5, 0.5, -3.0], 4); b.label("Drain", [-4.05, -1.4, -2.35], 4); b.label("Humidistat", [-0.62, Y1 + 1.3, 1.6], 4); b.label("Condensation on the glass", [-3, Y1 + 1.1, 3.96], 5);
    b.label("Filter", [-3.0, -1.65, -2.4], 0, { key: true }); b.label("Humidifier", [-4.05, 0.22, -2.4], 0, { key: true });
  }
});
