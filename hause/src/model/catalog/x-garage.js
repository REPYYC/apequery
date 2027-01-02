// Fire and CO safety view: an attached garage on the left side of the house, and what keeps a fire or car exhaust
// in the garage out of the rooms beside and above it. The model has no garage, so this view draws one: a single
// storey against the left wall, forward of the outdoor unit and below the upper-floor window on that wall.
import { X0, Z1, Y1, Y2, Y3, KIND, cabinet } from "./common.js";
import { SAFETY } from "./structure.js";

const GX0 = -11, GX1 = X0, GZ0 = -0.9, GZ1 = Z1, GY0 = 0.1, GY1 = 2.95, MX = (GX0 + GX1) / 2, MZ = (GZ0 + GZ1) / 2;
const DOOR = [X0 - 0.03, Y1 + 1.0, 1.0], LV = { lv: 0 };

SAFETY.variants.push({
  id: "garage", name: "The attached garage",
  blurb: "An attached garage holds a car, fuel and often a workshop, right beside the rooms people sleep in. The wall, the ceiling and the one door between the garage and the house are built to slow a fire and to keep car exhaust out.",
  facts: [["The shared wall", "Drywall on the garage side with every joint taped, and no holes"], ["The door", "Solid, weatherstripped, and it closes and latches by itself"], ["Ducts", "No furnace supply or return opens into the garage"], ["Carbon monoxide alarm", "Inside the house near the garage door, and near the bedrooms"], ["Opener", "Reverses when the beam near the floor is broken; test it every month"]],
  steps: [
    { t: "The wall between garage and house", d: "The wall and the ceiling on the garage side are covered in drywall with every joint taped and filled. It is a fire separation, built to hold a fire in the garage for long enough that people can get out of the house. A room over a garage needs thicker, fire-rated drywall on the ceiling below it.", at: [-7.2, 1.5, 1.6], dist: 15, az: -0.5, el: 0.32 },
    { t: "The door into the house", d: "This door is part of the separation. It is solid, it has weatherstripping all the way round, and it should swing shut and latch without help. There is a step up into the house. Gasoline fumes are heavier than air and collect near the floor, and the step helps keep them out.", at: [-5.6, 1.5, 1.0], dist: 7, az: -0.9, el: 0.25 },
    { t: "Car exhaust and carbon monoxide", d: "A running engine makes carbon monoxide, which has no smell and no colour. With the big door shut, a garage fills in minutes, and even with it open the gas can drift toward the house. Never warm up a car inside the garage. Back it out first.", at: [-8, 1.3, 1.6], dist: 12, az: -0.3, el: 0.3 },
    { t: "No shared air", d: "Furnace ducts must not open into the garage, and the furnace must not draw its air from there. Any gap in the shared wall is a path for exhaust: a hole cut for a cable, a missing piece of drywall, or a door that does not seal. Carbon monoxide alarms inside the house, near this door and near the bedrooms, are the last line of defence.", at: [-4.6, 1.8, 2.0], dist: 11, az: 0.1, el: 0.32 },
    { t: "The opener's safety eyes", d: "Two small sensors near the floor send a beam across the doorway. If anything breaks the beam while the door is closing, the door reverses. It should also reverse when it touches something. Test both every month. Break the beam with a cardboard box, then close the door on a board about 4 cm thick, laid flat on the floor.", at: [-8, 0.9, 3.6], dist: 9, az: 0.25, el: 0.22 },
    { t: "What to keep out of the garage", d: "Store gasoline only in a small approved can, away from anything with a flame or a spark. Propane cylinders stay outdoors, upright. Keep oily rags in a closed metal can. A charger for an electric car needs its own circuit, and a dryer or any other appliance must never vent into the garage.", at: [-8.5, 1.2, 0.8], dist: 13, az: -0.7, el: 0.35 }
  ],
  watch: ["Holes cut in the garage drywall, or an attic hatch left open", "A door to the house that does not close and latch by itself", "A furnace duct, or a furnace air intake, in the garage", "A dryer or anything else venting into the garage", "A carbon monoxide alarm that is missing or past the date printed on it", "An overhead door that does not reverse on the paper-towel test"],
  build(b) {
    cabinet(b, { type: "gas", st: { fire: false } });
    // slab, sloped to the overhead door, and the walls as an open frame so the inside reads
    b.box([MX, GY0 - 0.06, MZ], [GX1 - GX0, 0.12, GZ1 - GZ0], 0x3f454c, { ...LV, rot: [0.012, 0, 0] });
    b.box([MX, (GY0 + GY1) / 2, MZ], [GX1 - GX0, GY1 - GY0, GZ1 - GZ0], 0x59636e, { ...LV, wire: true, edge: 0x7a8490 });
    b.line([[GX0, GY1, GZ1], [MX, GY1 + 1.1, GZ1], [GX1, GY1, GZ1]], 0x7a8490); b.line([[GX0, GY1, GZ0], [MX, GY1 + 1.1, GZ0], [GX1, GY1, GZ0]], 0x7a8490); b.line([[MX, GY1 + 1.1, GZ0], [MX, GY1 + 1.1, GZ1]], 0x7a8490);
    b.line([[MX, GY0 + 0.02, GZ0 + 0.6], [MX, GY0 + 0.02, GZ1 - 0.5], [MX - 0.2, GY0 + 0.02, GZ1 - 0.9], [MX, GY0 + 0.02, GZ1 - 0.5], [MX + 0.2, GY0 + 0.02, GZ1 - 0.9]], 0x9fd8ff);
    // the fire separation: the shared wall and the garage ceiling, with their taped joints
    b.heat([GX1 - 0.04, GY0, GZ0], [GX1 - 0.04, GY0, GZ1], [GX1 - 0.04, GY1, GZ1], [GX1 - 0.04, GY1, GZ0], 0, { color: 0xffb347, gain: 0.55 });
    b.heat([GX0, GY1, GZ0], [GX1, GY1, GZ0], [GX1, GY1, GZ1], [GX0, GY1, GZ1], 0, { color: 0xffb347, gain: 0.14 });
    for (let z = GZ0 + 1.2; z < GZ1; z += 1.2) b.line([[GX1 - 0.05, GY0, z], [GX1 - 0.05, GY1, z]], 0xffd9a0);
    for (let x = GX0 + 1.2; x < GX1; x += 1.2) b.line([[x, GY1 - 0.01, GZ0], [x, GY1 - 0.01, GZ1]], 0xb88a4a);
    // the door into the house: slab, closer, weatherstrip outline and the step up
    b.box(DOOR, [0.07, 2.0, 0.9], 0x6b4a2a, { edge: 0xd9b46a }); b.box([X0 - 0.12, Y1 + 1.92, 0.8], [0.1, 0.08, 0.5], 0x8f9aa6); b.cyl([X0 - 0.1, Y1 + 1.0, 1.36], 0.04, 0.06, 0xd9dcd6, { axis: "x", seg: 10 });
    b.line([[X0 - 0.08, Y1, 0.53], [X0 - 0.08, Y1 + 2.02, 0.53], [X0 - 0.08, Y1 + 2.02, 1.47], [X0 - 0.08, Y1, 1.47], [X0 - 0.08, Y1, 0.53]], 0x7df9c0);
    b.box([X0 - 0.32, 0.47, 1.0], [0.56, 0.26, 1.1], 0x59636e, LV); b.box([X0 - 0.75, 0.25, 1.0], [0.3, 0.26, 1.1], 0x59636e, LV);
    b.wire("exit", [[X0 - 0.2, Y1 + 1.0, 1.4], [X0 - 0.5, Y1 + 1.0, 1.25], [X0 - 0.2, Y1 + 1.0, 0.7]], { st: 1, r: 0.012, speed: 1.2 });
    // the car, nose to the back wall, with its tailpipe at the overhead door
    b.box([-8.3, 0.72, 1.5], [1.8, 0.62, 4.1], 0x2f4a5e, LV); b.box([-8.3, 1.3, 1.3], [1.6, 0.55, 2.1], 0x3d6078, { ...LV, edge: 0x9fd8ff });
    [[-9.2, 0.0], [-7.4, 0.0], [-9.2, 2.9], [-7.4, 2.9]].forEach(([x, z]) => b.cyl([x, 0.44, z], 0.33, 0.22, 0x15191e, { ...LV, axis: "x", seg: 14 }));
    b.cyl([-7.75, 0.4, 3.56], 0.04, 0.2, 0x8f9aa6, { ...LV, axis: "z", seg: 8 });
    b.emit("co", { at: [-7.75, 0.4, 3.7], dir: [0.1, 0.35, -1], len: 2.2, spread: 0.3, n: 26, st: 2, speed: 0.3, size: 1.4 });
    b.emit("co", { at: [MX, 1.5, MZ], dir: [0.2, 0.3, 0.1], len: 0.6, spread: 0.5, n: 90, st: 2, speed: 0.12, size: 1.6, area: [5.4, 2.4, 4.4] });
    // overhead door, shut, drawn as panel lines; the opener, its rail and the two safety eyes
    for (let i = 0; i <= 4; i++) b.line([[-10.5, GY0 + i * 0.58, GZ1], [-5.5, GY0 + i * 0.58, GZ1]], 0xcfd3d6);
    b.line([[-10.5, GY0, GZ1], [-10.5, GY0 + 2.32, GZ1]], 0xcfd3d6); b.line([[-5.5, GY0, GZ1], [-5.5, GY0 + 2.32, GZ1]], 0xcfd3d6);
    b.box([-8, GY1 - 0.2, 1.0], [0.34, 0.22, 0.5], 0x2c333b); b.line([[-8, GY1 - 0.14, 1.25], [-8, GY1 - 0.14, GZ1 - 0.05]], 0x8f9aa6); b.glow([-8, GY1 - 0.33, 1.0], [0.12, 0.03, 0.12], 0xffe08a);
    [-10.45, -5.55].forEach((x) => b.box([x, GY0 + 0.15, GZ1 - 0.12], [0.08, 0.1, 0.08], 0x1f2933, LV)); b.glow([-5.6, GY0 + 0.15, GZ1 - 0.12], [0.02, 0.04, 0.04], 0x5fe07a);
    b.wire("ctrl", [[-10.4, GY0 + 0.15, GZ1 - 0.12], [-5.6, GY0 + 0.15, GZ1 - 0.12]], { st: 4, r: 0.012, speed: 2.4 });
    b.wire("ctrl", [[-5.55, GY0 + 0.2, GZ1 - 0.12], [-5.55, GY1 - 0.1, GZ1 - 0.12], [-7.84, GY1 - 0.1, 1.0]], { st: 4, r: 0.01 });
    // a gap in the shared wall lets exhaust through; alarms inside the house near the door and near the bedrooms
    b.glow([GX1 - 0.03, 2.3, 2.7], [0.02, 0.16, 0.16], 0x15191e);
    b.pipe("co", [[-5.5, 2.2, 2.7], [-4.9, 2.3, 2.7], [-4.3, 2.45, 2.6]], { r: 0.03, st: 3, speed: 0.5 });
    b.emit("co", { at: [-4.3, 2.45, 2.6], dir: [1, 0.25, -0.1], len: 1.6, spread: 0.3, n: 16, st: 3, speed: 0.25, size: 1.3 });
    [[-4.4, Y2 - 0.08, 1.0], [-0.62, Y3 - 0.08, 0.9]].forEach((p) => b.box(p, [0.22, 0.05, 0.16], 0x7df9c0, { glow: true, edge: false }));
    b.glow([-3.5, 0.36, -2.4], [0.5, 0.02, 0.6], KIND.supply.c);
    // storage: a small fuel can on a shelf away from the door, propane outdoors, and a car charger on the back wall
    b.box([-10.6, 1.2, -0.5], [0.6, 0.05, 0.6], 0x7a828c); b.box([-10.6, 1.4, -0.5], [0.22, 0.3, 0.3], 0xc93a2a);
    b.cyl([-11.6, 0.35, 0.4], 0.16, 0.5, 0xd9dcd6, { ...LV, seg: 14 }); b.cyl([-11.6, 0.66, 0.4], 0.07, 0.1, 0x8f9aa6, { ...LV, seg: 10 });
    b.box([-6.4, 1.4, GZ0 + 0.08], [0.3, 0.44, 0.12], 0x1f2933); b.glow([-6.4, 1.5, GZ0 + 0.15], [0.14, 0.06, 0.012], 0x5fe07a);
    b.wire("wire", [[-6.4, 1.2, GZ0 + 0.12], [-6.9, 0.9, GZ0 + 0.4], [-7.6, 0.95, GZ0 + 0.55]], { st: 5, r: 0.014, speed: 1.2 });

    b.label("Fire separation: taped drywall", [GX1 - 0.04, 2.0, 3.2], 0); b.label("Garage ceiling, drywalled", [MX, GY1, MZ], 0); b.label("Slab slopes to the door", [MX, GY0, 2.6], 0);
    b.label("Self-closing door", DOOR, 1); b.label("Closer", [X0 - 0.12, Y1 + 1.95, 0.8], 1); b.label("Weatherstrip all round", [X0 - 0.08, Y1 + 0.4, 1.47], 1); b.label("Step up into the house", [X0 - 0.5, 0.5, 1.0], 1);
    b.label("Tailpipe", [-7.75, 0.4, 3.6], 2); b.label("Carbon monoxide fills the garage", [-9.5, 2.2, 1.5], 2); b.label("Overhead door, shut", [-8, 1.6, GZ1], 2);
    b.label("A gap in the wall", [GX1 - 0.03, 2.3, 2.7], 3); b.label("Alarm near the garage door", [-4.4, Y2 - 0.08, 1.0], 3); b.label("Alarm near the bedrooms", [-0.62, Y3 - 0.08, 0.9], 3); b.label("Furnace air stays in the house", [-3.5, 0.36, -2.4], 3);
    b.label("Safety eye", [-10.45, GY0 + 0.3, GZ1 - 0.12], 4); b.label("Safety eye", [-5.55, GY0 + 0.3, GZ1 - 0.12], 4); b.label("Opener", [-8, GY1 - 0.2, 1.0], 4, { go: "garage-door" }); b.label("Beam across the doorway", [-8, GY0 + 0.15, GZ1 - 0.12], 4);
    b.label("Small approved fuel can", [-10.6, 1.55, -0.5], 5); b.label("Propane stays outdoors", [-11.6, 0.8, 0.4], 5); b.label("Car charger on its own circuit", [-6.4, 1.7, GZ0 + 0.1], 5);
    b.label("Attached garage", [MX, GY1 + 1.1, MZ], 0, { key: true }); b.label("Door to the house", DOOR, 0, { key: true }); b.label("Carbon monoxide alarm", [-4.4, Y2 - 0.08, 1.0], 0, { key: true });
  }
});
