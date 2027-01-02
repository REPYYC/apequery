// "What is that?": the vents, pipes and boxes on the outside of a house, one at a time. Each stop flies to the
// part, shows what moves through it, and pairs it with a reference picture and a line on how to tell it from its
// look-alikes. The pictures are generated illustrations of typical parts, not photographs of a real house.
import { AT, YB, Y1, Y2, roofY, KIND, cabinet, tankBody } from "./common.js";
import { Y3 } from "../shell.js";

const pic = (id) => "media/spot/" + id + ".webp";
const onRoof = (x, z, up = 0) => [x, roofY(z) + up, z];

// where things sit
const STACK = [2.3, -3.3], BATH = [3.7, -2.3], ATTIC = [[-1.6, -1.0], [0.6, -1.0]], FLUE = [-2.4, -0.2];
const PVC_Z = [-1.35, -1.75], AC = [-5.95, 0.45, -2.7], GASM = AT.gasmeter, DRY = [4.4, 0.42, -4.14], HOODCAP = [3.2, Y1 + 2.35, -4.14];
const HRV_OUT = [5.14, 0.55, -1.2], HRV_IN = [5.14, 0.55, -3.1], SUMP_OUT = [5.14, 0.3, 0.6], EMETER = AT.meter;

const ROOF = {
  id: "roof", name: "On the roof", shell: 0.85, frame: 0.2,
  blurb: "Most roofs have four kinds of things poking through them, and from the ground they look alike. Each one does a different job. Step through them to see what comes out of each, with a picture of what to look for.",
  facts: [["Plumbing vent", "A plain open pipe. Only air moves in it"], ["Bathroom fan vent", "A low hood with a flap. Damp air comes out when the fan runs"], ["Attic vents", "Flat boxes near the peak. They let attic air out all the time"], ["Furnace vent", "A shiny metal pipe with a cap. Hot exhaust from a flame"]],
  steps: [
    { t: "Plumbing vent", img: pic("plumbing-vent"), alt: "A plain black plastic pipe standing up through roof shingles with a rubber collar at its base",
      d: "A plain pipe, open at the top, with a rubber collar where it meets the shingles. It joins the drain pipes inside the walls. It carries no water. It lets air in behind draining water so sinks and toilets drain smoothly, and it lets sewer gas out above the roof where it blows away.",
      tell: "No cap, no hood and no flap. If it is a bare open pipe, it is a plumbing vent. Most houses have one to three.",
      at: onRoof(STACK[0], STACK[1], 0.3), dist: 7, az: 2.75, el: 0.5 },
    { t: "Bathroom fan vent", img: pic("bath-fan-vent"), alt: "A low hooded metal vent on roof shingles with a screened opening on its lower side",
      d: "A low hood with an opening on its downhill side. The bathroom fan pushes damp air up a duct in the attic and out through here. A light flap inside drops shut when the fan stops so cold air cannot fall back down the duct.",
      tell: "It sits above a bathroom and only blows when the fan is on. In cold weather you may see a wisp of steam from it after a shower. Frost or stains around it can mean the duct in the attic has come loose.",
      at: onRoof(BATH[0], BATH[1], 0.2), dist: 6.5, az: 2.5, el: 0.55 },
    { t: "Attic vents", img: pic("attic-vent"), alt: "Two flat square box vents with louvred sides near the peak of a shingle roof",
      d: "Flat boxes near the peak, usually several in a row. Nothing is connected to them. Outdoor air comes into the attic at the eaves and leaves through these, taking heat and moisture with it. That keeps the attic cold and dry in winter and cooler in summer.",
      tell: "There are several of them, they are all the same, and they sit high on the roof. No pipe or duct leads to them. Some roofs have one long vent along the peak instead.",
      at: onRoof(-0.5, -1.0, 0.2), dist: 8, az: 2.9, el: 0.6 },
    { t: "Furnace or water heater vent", img: pic("furnace-flue"), alt: "A round shiny metal pipe with a round rain cap rising above roof shingles",
      d: "A round metal pipe with a cap on top. It carries the hot exhaust from the flame in an older furnace or a tank water heater. The exhaust rises because it is hot, with no fan to push it. The cap keeps rain out and stops wind from blowing down the pipe.",
      tell: "It is shiny metal, taller than the other vents, and has a round cap. Newer high-efficiency furnaces do not use it. They vent through plastic pipes in a side wall instead, so a house can have a metal vent that serves only the water heater.",
      at: onRoof(FLUE[0], FLUE[1], 0.6), dist: 7, az: 2.6, el: 0.45 },
    { t: "Four jobs, one roof", d: "Seen together: a bare pipe for the drains, a hooded vent for the bathroom fan, flat boxes for the attic, and a capped metal pipe for a flame. Every one of them is a hole in the roof, so each has a metal or rubber flashing around it. That flashing is where roof leaks most often start.", at: [0, Y3 + 0.6, -0.5], dist: 17, az: 2.7, el: 0.6 }
  ],
  watch: ["A cracked or split rubber collar around a plumbing vent", "Frost, staining or dripping under a bathroom fan vent", "Attic vents buried in snow for weeks", "A metal vent cap that is rusty, bent or missing", "Lifted or missing shingles around anything that pokes through the roof"],
  build(b) {
    cabinet(b, { type: "gas", st: { fire: false } }); tankBody(b);
    // plumbing vent: the stack inside the wall, up through the roof
    b.pipe("drain", [[STACK[0], YB + 0.2, -3.8], [STACK[0], Y1, -3.8]], { r: 0.055, st: 0, speed: 0.5 });
    b.pipe("vent", [[STACK[0], Y1, -3.8], [STACK[0], Y3 - 0.2, -3.8], [STACK[0], Y3 + 0.1, STACK[1]], onRoof(STACK[0], STACK[1], 0.45)], { r: 0.05, st: 0, speed: 0.5 });
    b.cyl(onRoof(STACK[0], STACK[1], 0.06), 0.11, 0.12, 0x1c2026, { r2: 0.06, seg: 14 });
    b.emit("vent", { at: onRoof(STACK[0], STACK[1], 0.5), dir: [0.3, 1, -0.2], len: 1.1, spread: 0.14, n: 10, st: 0, speed: 0.3, size: 0.9 });
    // bathroom fan: ceiling fan, duct through the attic, roof hood
    b.box([BATH[0], Y3 - 0.1, -3.0], [0.34, 0.16, 0.34], 0x4a525d); b.fan([BATH[0], Y3 - 0.2, -3.0], 0.13, "y", 14);
    b.emit("stale", { at: [BATH[0], Y2 + 1.6, -3.0], dir: [0, 1, 0], len: 1.1, spread: 0.2, n: 14, st: 1, speed: 0.4, area: [0.8, 0, 0.6] });
    b.pipe("stale", [[BATH[0], Y3 - 0.02, -3.0], [BATH[0], Y3 + 0.25, -3.0], onRoof(BATH[0], BATH[1], -0.06)], { r: 0.06, st: 1, speed: 0.9 });
    b.box(onRoof(BATH[0], BATH[1], 0.1), [0.42, 0.14, 0.46], 0x2c333b, { rot: [-0.54, 0, 0] });
    b.emit("stale", { at: onRoof(BATH[0], BATH[1] - 0.3, 0.1), dir: [0, 0.5, -1], len: 1.2, spread: 0.2, n: 14, st: 1, speed: 0.4, size: 1.1 });
    // attic vents: air in at the eaves, out near the peak
    ATTIC.forEach(([x, z]) => { b.box(onRoof(x, z, 0.1), [0.5, 0.12, 0.5], 0x2c333b, { rot: [-0.54, 0, 0] }); b.emit("attic", { at: onRoof(x, z, 0.18), dir: [0, 1, -0.2], len: 1.1, spread: 0.22, n: 12, st: 2, speed: 0.28, size: 1.1 }); });
    [-3, -1, 1, 3].forEach((x) => { b.emit("attic", { at: [x, Y3 + 0.05, -4.2], dir: [0, 0.62, 1], len: 2.6, spread: 0.1, n: 8, st: 2, speed: 0.3, size: 0.8 }); b.emit("attic", { at: [x, Y3 + 0.05, 4.2], dir: [0, 0.62, -1], len: 2.6, spread: 0.1, n: 6, st: 2, speed: 0.3, size: 0.8 }); });
    // metal vent from the water heater and furnace
    b.pipe("flue", [[-1.8, -0.5, -3.3], [-1.8, 0.1, -3.3], [FLUE[0], 0.3, FLUE[1]], onRoof(FLUE[0], FLUE[1], 0.85)], { r: 0.075, st: 3, speed: 0.6 });
    b.pipe("flue", [[-3.3, -0.2, -2.4], [-3.3, 0.2, -2.4], [FLUE[0], 0.3, FLUE[1]]], { r: 0.07, st: 3, speed: 0.6 });
    b.cyl(onRoof(FLUE[0], FLUE[1], 0.08), 0.2, 0.16, 0x8a929c, { r2: 0.1, seg: 16 }); b.cyl(onRoof(FLUE[0], FLUE[1], 0.95), 0.17, 0.05, 0xb9beba, { seg: 16 });
    b.emit("flue", { at: onRoof(FLUE[0], FLUE[1], 1.0), dir: [0.2, 1, -0.15], len: 1.6, spread: 0.2, n: 18, st: 3, speed: 0.5, size: 1.2 });

    b.label("Open pipe, no cap", onRoof(STACK[0], STACK[1], 0.5), 0); b.label("Rubber collar", onRoof(STACK[0], STACK[1], 0.05), 0); b.label("Joins the drains", [STACK[0], Y2 + 1.2, -3.8], 0);
    b.label("Hood with a flap", onRoof(BATH[0], BATH[1], 0.2), 1); b.label("Duct in the attic", [BATH[0], Y3 + 0.3, -2.9], 1); b.label("Bathroom fan", [BATH[0], Y3 - 0.2, -3.0], 1, { go: "bath-fan" });
    b.label("Air out near the peak", onRoof(ATTIC[0][0], ATTIC[0][1], 0.3), 2); b.label("Air in at the eaves", [1, Y3 + 0.1, -4.1], 2);
    b.label("Rain cap", onRoof(FLUE[0], FLUE[1], 1.0), 3); b.label("Metal flashing", onRoof(FLUE[0], FLUE[1], 0.1), 3); b.label("From the water heater", [-1.8, 0, -3.3], 3);
    b.label("Plumbing vent", onRoof(STACK[0], STACK[1], 0.5), 4); b.label("Bathroom fan vent", onRoof(BATH[0], BATH[1], 0.2), 4); b.label("Attic vents", onRoof(ATTIC[0][0], ATTIC[0][1], 0.3), 4); b.label("Furnace vent", onRoof(FLUE[0], FLUE[1], 1.0), 4);
    b.label("Plumbing vent", onRoof(STACK[0], STACK[1], 0.5), 0, { key: true }); b.label("Bathroom fan vent", onRoof(BATH[0], BATH[1], 0.2), 0, { key: true }); b.label("Attic vents", onRoof(ATTIC[0][0], ATTIC[0][1], 0.3), 0, { key: true }); b.label("Furnace vent", onRoof(FLUE[0], FLUE[1], 1.0), 0, { key: true });
  }
};

const WALLS = {
  id: "walls", name: "On the walls", shell: 0.85, frame: 0.2,
  blurb: "Walk around the outside of a house and you pass a row of hoods, pipes and boxes. Each one belongs to something indoors. Step through them to see what each is for and how to tell them apart.",
  facts: [["Two plastic pipes", "A high-efficiency furnace or water heater"], ["Hood with flaps, low down", "The clothes dryer"], ["Metal cap, high up", "The kitchen range hood"], ["Two matching hoods", "A ventilator that trades stale air for fresh"], ["Meters", "Where gas and power are measured, and where they can be shut off"]],
  steps: [
    { t: "Two plastic pipes: the furnace", img: pic("furnace-wall-vent"), alt: "Two white plastic pipes coming out through house siding above snowy ground, one giving off water vapour",
      d: "A high-efficiency furnace takes so much heat out of its exhaust that the exhaust is cool enough for plastic pipe. A fan pushes it out one pipe, and the second pipe brings in outdoor air for the flame. In cold weather the exhaust shows as a white plume, which is water vapour.",
      tell: "Two plastic pipes side by side, low on a wall, often with a plume in winter. Keep both clear of snow, ice and nests. If either one is blocked, the furnace shuts itself off.",
      at: [-5.3, 0.45, -1.55], dist: 6.5, az: -1.45, el: 0.18 },
    { t: "Hood with flaps: the dryer", img: pic("dryer-vent"), alt: "A white plastic wall hood with three louvre flaps on a stucco wall, with lint on the flaps",
      d: "The dryer sends warm, damp, linty air outside through a metal duct that ends here. The flaps open when the dryer runs and fall shut when it stops. There is no screen, because lint would clog it.",
      tell: "Low on the wall near the laundry, warm air and a laundry smell when the dryer is on, and often lint on the flaps or the ground. Clean lint off the flaps a few times a year. A flap stuck open lets in cold air and mice.",
      at: DRY, dist: 6, az: 2.95, el: 0.16 },
    { t: "Metal cap, high up: the range hood", img: pic("range-hood-cap"), alt: "A square stainless steel wall cap with a hinged flap high on a stucco wall below the eaves",
      d: "The kitchen range hood pushes steam, grease and cooking smells out through a short metal duct to this cap. A hinged flap opens while the fan runs. Because the hood is above the stove, the cap is usually high on the wall behind the kitchen.",
      tell: "Higher than the dryer hood, on the kitchen wall, with one flap instead of several. A grease stain under it is normal. If you cannot find one, the hood may only blow air back into the kitchen.",
      at: HOODCAP, dist: 6.5, az: 2.95, el: 0.2 },
    { t: "Two matching hoods: fresh air in, stale air out", img: pic("hrv-hoods"), alt: "Two matching brown hooded wall vents about two metres apart on house siding",
      d: "A newer house often has a ventilator that runs all day. It pulls stale air from the bathrooms and kitchen and sends it out one hood. It brings the same amount of outdoor air in through the other, and warms it with heat taken from the outgoing air.",
      tell: "Two hoods of the same kind, about two metres apart so the stale air is not pulled straight back in. The intake has a screen that needs cleaning. Keep snow, leaves and shrubs away from both.",
      at: [5.14, 0.55, -2.15], dist: 7, az: 1.5, el: 0.18 },
    { t: "Gas meter", img: pic("gas-meter"), alt: "A grey gas meter with a dome-shaped regulator and steel pipes on the side wall of a house",
      d: "Natural gas arrives underground and comes up at the meter. The dome beside it is a regulator, which lowers the pressure to a level the house can use. A valve on the pipe before the meter shuts off all the gas to the house.",
      tell: "Grey steel pipe, a meter with dials and a dome-shaped regulator. Keep it clear of snow and ice, and never let a shovel or a vehicle hit it. A rotten-egg smell near it means leave the area and call the gas emergency line.",
      at: GASM, dist: 6, az: -1.75, el: 0.16 },
    { t: "Electricity meter", img: pic("electric-meter"), alt: "A round glass-domed electricity meter in a grey metal box on house siding with a conduit running up the wall",
      d: "Power comes from the street, by an overhead wire to a mast on the roof or by a buried cable, and passes through the meter before it reaches the main panel indoors. The meter counts what the house uses.",
      tell: "A round glass or plastic dome in a grey box, at about chest height, with a pipe running up or down from it. Everything on the street side of the meter stays live even with the main breaker off, so only the utility works on it.",
      at: EMETER, dist: 6.5, az: 1.45, el: 0.16 },
    { t: "Air conditioner", img: pic("ac-unit"), alt: "A square grey outdoor air conditioner unit on a concrete pad beside a house, with two copper lines and a small electrical box on the wall",
      d: "The outdoor half of the air conditioner. Heat collected indoors travels out in two copper lines and a large fan blows it away. A heat pump looks the same from outside and runs in winter too, bringing heat in.",
      tell: "A metal cabinet on a pad with a fan on top or on the side, two copper lines into the wall, and a small switch box nearby. Keep half a metre clear all around it. Hose the dirt off its fins in spring with the power off.",
      at: AC, dist: 6.5, az: -1.5, el: 0.2 },
    { t: "Sump pump discharge", img: pic("sump-discharge"), alt: "A white plastic pipe coming out of a foundation wall and running along a splash extension that carries water across a lawn",
      d: "When ground water fills the pit in the basement, the sump pump sends it out through this pipe. The water needs to land a couple of metres from the house and run away from it. If it does not, it soaks back down to the foundation and gets pumped again.",
      tell: "A small plastic pipe low on the wall that only runs in wet weather or during the spring melt. It can freeze shut in winter. A pump that runs but moves no water outside is a warning sign.",
      at: [5.6, 0.3, 0.6], dist: 6.5, az: 1.35, el: 0.2 }
  ],
  watch: ["Snow, ice, leaves or shrubs covering any hood or pipe", "A flap that is stuck open, missing or frozen shut", "Lint piling up under the dryer hood", "A rotten-egg smell near the gas meter", "A sump pipe that drips at the wall or ends right at the foundation"],
  build(b) {
    cabinet(b, { type: "gas", st: { fire: false } });
    // high-efficiency furnace: exhaust out, combustion air in
    b.pipe("pvc", [[-3.4, -0.2, -2.2], [-3.4, 0.42, -2.2], [-3.4, 0.42, PVC_Z[0]], [-5.45, 0.42, PVC_Z[0]]], { r: 0.055, st: 0, speed: 0.9 });
    b.pipe("pvc", [[-5.45, 0.42, PVC_Z[1]], [-3.7, 0.42, PVC_Z[1]], [-3.7, 0.42, -2.2], [-3.7, -0.2, -2.2]], { r: 0.055, st: 0, speed: 0.7 });
    b.emit("pvc", { at: [-5.5, 0.44, PVC_Z[0]], dir: [-1, 0.45, 0], len: 1.6, spread: 0.22, n: 22, st: 0, speed: 0.5, size: 1.4 });
    b.emit("fresh", { at: [-6.6, 0.5, PVC_Z[1]], dir: [1, -0.05, 0], len: 1.1, spread: 0.12, n: 10, st: 0, speed: 0.45, size: 0.8 });
    // dryer
    b.box([4.4, YB + 0.45, -3.55], [0.68, 0.9, 0.66], 0xd9dcd6);
    b.pipe("stale", [[4.4, YB + 0.3, -3.88], [4.4, YB + 0.3, -3.94], [4.4, 0.42, -3.94], [4.4, 0.42, -4.2]], { r: 0.065, st: 1, speed: 0.9 });
    b.box(DRY, [0.3, 0.26, 0.14], 0xd9dcd6); [0.08, 0, -0.08].forEach((dy) => b.box([DRY[0], DRY[1] + dy, -4.24], [0.24, 0.06, 0.02], 0xcfd3d6, { rot: [-0.7, 0, 0] }));
    b.emit("stale", { at: [4.4, 0.38, -4.28], dir: [0, 0.15, -1], len: 1.3, spread: 0.2, n: 16, st: 1, speed: 0.45, size: 1.1 });
    b.emit("smoke", { at: [4.4, 0.25, -4.5], dir: [0, -1, -0.3], len: 0.5, spread: 0.12, n: 8, st: 1, speed: 0.25, size: 0.7, legend: false });
    // range hood
    b.box([3.2, Y1 + 0.45, -3.6], [0.76, 0.9, 0.62], 0x39424d); b.box([3.2, Y1 + 1.95, -3.6], [0.8, 0.16, 0.56], 0x4a525d); b.fan([3.2, Y1 + 1.9, -3.6], 0.15, "y", 16);
    b.emit("stale", { at: [3.2, Y1 + 0.95, -3.6], dir: [0, 1, 0], len: 0.9, spread: 0.16, n: 16, st: 2, speed: 0.45, size: 1.1, area: [0.5, 0, 0.36] });
    b.pipe("stale", [[3.2, Y1 + 2.02, -3.72], [3.2, Y1 + 2.35, -3.72], [3.2, Y1 + 2.35, -4.2]], { r: 0.08, st: 2, speed: 0.9 });
    b.box(HOODCAP, [0.34, 0.3, 0.16], 0xb9beba); b.box([3.2, Y1 + 2.33, -4.26], [0.28, 0.2, 0.02], 0xcfd3d6, { rot: [-0.7, 0, 0] });
    b.emit("stale", { at: [3.2, Y1 + 2.3, -4.3], dir: [0, -0.1, -1], len: 1.3, spread: 0.2, n: 14, st: 2, speed: 0.45, size: 1.1 });
    // ventilator hoods: stale out, fresh in, and the box they join indoors
    b.box([3.9, -0.6, -2.15], [0.7, 0.5, 0.5], 0x39424d);
    b.pipe("stale", [[3.9, -0.3, -2.0], [3.9, 0.55, -2.0], [3.9, 0.55, HRV_OUT[2]], [5.2, 0.55, HRV_OUT[2]]], { r: 0.07, st: 3, speed: 0.8 });
    b.pipe("fresh", [[5.2, 0.55, HRV_IN[2]], [3.9, 0.55, HRV_IN[2]], [3.9, 0.55, -2.3], [3.9, -0.3, -2.3]], { r: 0.07, st: 3, speed: 0.8 });
    [HRV_OUT, HRV_IN].forEach((p) => b.box(p, [0.16, 0.26, 0.3], 0x6a5a4a));
    b.emit("stale", { at: [5.25, 0.5, HRV_OUT[2]], dir: [1, -0.1, 0], len: 1.2, spread: 0.18, n: 14, st: 3, speed: 0.4 });
    b.emit("fresh", { at: [6.4, 0.6, HRV_IN[2]], dir: [-1, -0.05, 0], len: 1.1, spread: 0.16, n: 14, st: 3, speed: 0.4 });
    // gas meter and regulator
    b.pipe("gas", [[GASM[0] - 0.25, -1.2, GASM[2]], [GASM[0] - 0.25, 0.75, GASM[2]], [GASM[0] + 0.05, 0.75, GASM[2]], [GASM[0] + 0.05, 0.3, GASM[2]], [-4.6, 0.3, GASM[2]], [-4.6, 0.3, -2.6], [-3.6, 0.3, -2.6], [-3.6, -0.4, -2.6]], { r: 0.035, st: 4, speed: 0.6 });
    b.box([GASM[0] + 0.05, 0.55, GASM[2]], [0.3, 0.34, 0.22], 0x8a929c); b.cyl([GASM[0] - 0.25, 0.86, GASM[2]], 0.11, 0.07, 0x8a929c, { seg: 14 }); b.box([GASM[0] - 0.25, 0.25, GASM[2]], [0.1, 0.06, 0.16], 0xffd84d, { glow: true, edge: false });
    // electricity: overhead wire, mast, meter, panel
    b.wire("wire", [[9, 7.2, 6], [EMETER[0], 6.9, EMETER[2]], [EMETER[0], EMETER[1], EMETER[2]], [EMETER[0] - 0.2, EMETER[1], EMETER[2]], AT.panel], { st: 5, r: 0.025 });
    b.box(EMETER, [0.14, 0.42, 0.3], 0x7a828c); b.cyl([EMETER[0] + 0.1, EMETER[1] + 0.05, EMETER[2]], 0.11, 0.1, 0xcfe6ee, { axis: "x", seg: 16 });
    b.box(AT.panel, [0.12, 0.7, 0.45], 0x4a525d);
    // air conditioner: cabinet, fan, line set, disconnect
    b.box(AC, [0.8, 0.8, 0.8], 0x7a828c); b.fan([AC[0], AC[1] + 0.42, AC[2]], 0.3, "y", 10); b.box([AC[0], 0.02, AC[2]], [1.0, 0.06, 1.0], 0x9a9a94);
    b.pipe("hotgas", [[-3.4, 0.1, -2.6], [-5.0, 0.1, -2.6], [AC[0] + 0.4, 0.25, AC[2] + 0.1]], { r: 0.022, st: 6, speed: 0.8 });
    b.pipe("coldgas", [[AC[0] + 0.4, 0.33, AC[2] - 0.1], [-5.0, 0.2, -2.8], [-3.4, 0.2, -2.8]], { r: 0.03, st: 6, speed: 0.8 });
    b.box([-5.08, 0.95, -3.15], [0.1, 0.24, 0.18], 0x6a727c);
    b.emit("heat", { at: [AC[0], AC[1] + 0.5, AC[2]], dir: [0, 1, 0], len: 1.5, spread: 0.3, n: 18, st: 6, speed: 0.5, size: 1.2 });
    // sump: pit, pump, riser, discharge and splash run
    b.cyl([4.4, YB - 0.25, 0.6], 0.3, 0.6, 0x2c333b, { seg: 16 });
    b.pipe("storm", [[4.4, YB - 0.2, 0.6], [4.4, 0.3, 0.6], [5.3, 0.3, 0.6], [5.45, 0.1, 0.6], [7.4, 0.02, 0.6]], { r: 0.04, st: 7, speed: 1.0 });
    b.box([6.4, 0.03, 0.6], [1.9, 0.04, 0.3], 0x7a828c);
    b.emit("storm", { at: [7.4, 0.05, 0.6], dir: [1, -0.1, 0.15], len: 1.0, spread: 0.2, n: 14, st: 7, speed: 0.5 });

    b.label("Exhaust out", [-5.5, 0.5, PVC_Z[0]], 0); b.label("Air in for the flame", [-5.5, 0.5, PVC_Z[1]], 0); b.label("Furnace", [-3.5, -0.2, -2.3], 0);
    b.label("Flaps, no screen", [DRY[0], DRY[1] + 0.15, -4.25], 1); b.label("Dryer", [4.4, YB + 0.95, -3.55], 1); b.label("Metal duct", [4.4, -0.5, -3.94], 1);
    b.label("Cap with one flap", [HOODCAP[0], HOODCAP[1] + 0.15, -4.25], 2); b.label("Range hood", [3.2, Y1 + 1.95, -3.6], 2);
    b.label("Stale air out", HRV_OUT, 3); b.label("Fresh air in, screened", HRV_IN, 3); b.label("Ventilator", [3.9, -0.3, -2.15], 3);
    b.label("Meter", [GASM[0] + 0.05, 0.75, GASM[2]], 4); b.label("Regulator", [GASM[0] - 0.25, 0.95, GASM[2]], 4); b.label("Shut-off valve", [GASM[0] - 0.25, 0.25, GASM[2]], 4);
    b.label("Meter", EMETER, 5); b.label("Wire from the street", [EMETER[0], 6.9, EMETER[2]], 5); b.label("Main panel indoors", AT.panel, 5);
    b.label("Fan blows the heat away", [AC[0], AC[1] + 0.6, AC[2]], 6); b.label("Two copper lines", [-5.0, 0.2, -2.7], 6); b.label("Switch box", [-5.08, 1.1, -3.15], 6);
    b.label("Out through the wall", SUMP_OUT, 7); b.label("Lands away from the house", [7.2, 0.1, 0.6], 7); b.label("Sump pit", [4.4, YB + 0.1, 0.6], 7);
    b.label("Furnace pipes", [-5.5, 0.5, -1.55], 0, { key: true }); b.label("Dryer hood", DRY, 0, { key: true }); b.label("Range hood cap", HOODCAP, 0, { key: true }); b.label("Electricity meter", EMETER, 0, { key: true }); b.label("Sump discharge", SUMP_OUT, 0, { key: true }); b.label("Gas meter", GASM, 0, { key: true });
    void KIND; void Y2;
  }
};

export const SPOT = {
  id: "spot", name: "What is that?", group: "Overview", pick: "Where to look",
  icon: "M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12zM12 9a3 3 0 1 0 0 6 3 3 0 0 0 0-6z",
  summary: "The vents, pipes and boxes on the outside of a house all look alike until someone points out the differences. Each stop shows one of them on the model, what moves through it, and a picture of what to look for.",
  variants: [ROOF, WALLS]
};
