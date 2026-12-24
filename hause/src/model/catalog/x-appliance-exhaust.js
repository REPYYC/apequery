// Ventilation view: the two big exhaust appliances, the range hood and the dryer, and the air that has to replace
// what they push out.
import { AT, YB, Y1, Y2, YT, roofY, KIND, cabinet, ductwork } from "./common.js";
import { VENTILATION } from "./air.js";

const HOOD = [3.2, Y1 + 1.95, -3.6], CAP = [3.2, Y1 + 2.35, -4.14], DRYER = [4.4, YB + 0.45, -3.55], DCAP = [4.4, 0.42, -4.14], DAMP = [-4.2, 0.42, -0.8];

VENTILATION.variants.push({
  id: "kitchen-laundry", name: "Range hood, dryer and make-up air",
  blurb: "The range hood and the clothes dryer are the two strongest fans in most houses. Each one throws indoor air outside, along with moisture, grease or lint. That air has to be replaced, and where the replacement comes from matters.",
  facts: [["Range hood", "Ducted outside. Run it while you cook and for ten minutes after"], ["Hood duct", "Smooth metal, short and straight, with a damper at the wall cap"], ["Dryer duct", "Rigid metal, as short as possible, with no screen on the outside hood"], ["Make-up air", "Needed with a large hood. The installer sizes it to the fan"], ["Clean", "Hood filters every month, the lint trap every load, the dryer duct every year"]],
  steps: [
    { t: "Cooking fills the air", d: "A pot of boiling water puts a lot of moisture into the room. Frying adds grease and very fine particles, and a gas burner adds its own exhaust. A hood only helps if it is ducted outside and switched on. A hood that blows the air back into the kitchen catches some grease and nothing else.", at: [3.0, Y1 + 1.3, -3.2], dist: 6.5, az: 2.5, el: 0.25 },
    { t: "The duct and the damper", d: "The duct should be smooth metal, as short and straight as the house allows, because every bend costs airflow. At the outside wall a cap with a light flap, called a backdraft damper, opens when the fan runs and drops shut when it stops, so cold air does not blow back in.", at: [3.2, Y1 + 2.2, -4.0], dist: 6, az: 2.9, el: 0.2 },
    { t: "The dryer moves water and lint", d: "A load of laundry holds two or three litres of water, and the dryer sends all of it outside as warm, damp air. Lint rides along. The trap catches most of it, and the rest settles in the duct. Lint burns easily, so the duct is rigid metal and the outside hood has a flap but no screen for lint to clog.", at: [4.3, -0.9, -3.6], dist: 6.5, az: 2.6, el: 0.2 },
    { t: "Every litre pushed out comes back in", d: "A house is not a sealed box, but it is close. When a fan pushes air out, the same amount is pulled in somewhere else. With no planned opening, it comes through gaps around windows, the sill and the attic hatch. It arrives cold, unfiltered and wherever the leaks happen to be.", at: [0, 2.4, 1.5], dist: 23, az: 0.4, el: 0.32 },
    { t: "Make-up air gives it a path", d: "A large range hood can move more air than the leaks can supply. A make-up air duct brings outdoor air in on purpose. A motor opens its damper when the hood runs, and the air joins the furnace return, where it is filtered and warmed before it reaches the rooms.", at: [-3.4, 0.2, -1.2], dist: 9, az: -0.5, el: 0.3 },
    { t: "What happens without it", d: "If big fans run with no make-up air, the house is pulled into a slight suction. An older water heater or furnace that vents up a chimney relies on warm exhaust rising by itself. The suction can reverse that flow and spill the exhaust, and carbon monoxide with it, into the basement. Working carbon monoxide alarms are the backstop.", at: [-2.0, -0.4, -2.4], dist: 8.5, az: 0.5, el: 0.25 }
  ],
  watch: ["A hood that blows back into the kitchen or into a cabinet instead of outdoors", "Lint on the ground under the dryer hood, or a dryer that takes two cycles to dry", "A plastic or foil dryer duct", "A dryer hood flap stuck open or frozen shut", "Soot or melted plastic at the top of a water heater"],
  build(b) {
    cabinet(b, { type: "gas", st: { fire: false } });
    // range and hood
    b.box([3.2, Y1 + 0.45, -3.6], [0.76, 0.9, 0.62], 0x39424d); [[-0.18, -0.14], [0.18, -0.14], [-0.18, 0.14], [0.18, 0.14]].forEach(([dx, dz]) => b.cyl([3.2 + dx, Y1 + 0.91, -3.6 + dz], 0.09, 0.012, 0xff8a2a, { glow: true, edge: false, seg: 12 }));
    b.box(HOOD, [0.8, 0.16, 0.56], 0x4a525d); b.box([3.2, Y1 + 2.22, -3.72], [0.3, 0.4, 0.26], 0x4a525d); b.fan([3.2, Y1 + 1.9, -3.6], 0.15, "y", 16);
    b.glow([3.2, Y1 + 1.86, -3.6], [0.7, 0.012, 0.44], 0x8f9aa6);
    b.emit("stale", { at: [3.2, Y1 + 0.95, -3.6], dir: [0, 1, 0], len: 0.9, spread: 0.16, n: 22, st: 0, speed: 0.45, size: 1.1, area: [0.5, 0, 0.36] });
    b.pipe("stale", [[3.2, Y1 + 2.02, -3.72], [3.2, Y1 + 2.35, -3.72], [3.2, Y1 + 2.35, -4.2]], { r: 0.08, st: 1, speed: 0.9 });
    b.box(CAP, [0.34, 0.3, 0.16], 0x59636e); b.box([3.2, Y1 + 2.33, -4.26], [0.28, 0.2, 0.02], 0xcfd3d6, { rot: [-0.7, 0, 0] });
    b.emit("stale", { at: [3.2, Y1 + 2.3, -4.3], dir: [0, -0.2, -1], len: 1.3, spread: 0.2, n: 12, st: 1, speed: 0.45, size: 1.1 });
    // dryer, lint trap, rigid duct and wall hood
    b.box(DRYER, [0.68, 0.9, 0.66], 0xd9dcd6); b.cyl([4.4, YB + 0.5, -3.21], 0.2, 0.02, 0x39424d, { axis: "z", seg: 16 });
    b.glow([4.4, YB + 0.92, -3.3], [0.4, 0.012, 0.08], 0xc9a27a);
    b.pipe("stale", [[4.4, YB + 0.3, -3.88], [4.4, YB + 0.3, -3.94], [4.4, 0.42, -3.94], [4.4, 0.42, -4.2]], { r: 0.065, st: 2, speed: 0.9 });
    b.box(DCAP, [0.3, 0.26, 0.14], 0x59636e); b.box([4.4, 0.4, -4.24], [0.24, 0.18, 0.02], 0xcfd3d6, { rot: [-0.7, 0, 0] });
    b.emit("stale", { at: [4.4, 0.38, -4.28], dir: [0, 0.1, -1], len: 1.2, spread: 0.2, n: 12, st: 2, speed: 0.45, size: 1.1 });
    b.emit("smoke", { at: [4.4, 0.25, -4.5], dir: [0, -1, -0.3], len: 0.5, spread: 0.12, n: 8, st: 2, speed: 0.25, size: 0.7, legend: false });
    // replacement air leaking in around windows and the sill
    [[-3, Y1 + 1.5, 4.7, 0, 0, -1], [3.6, Y1 + 1.5, 4.7, 0, 0, -1], [-3, Y2 + 1.5, 4.7, 0, 0, -1], [5.7, Y1 + 1.5, -1.6, -1, 0, 0], [-5.7, Y2 + 1.5, 0.6, 1, 0, 0], [0, Y1 - 0.15, 4.7, 0, 0, -1], [-5.7, Y1 - 0.15, 1, 1, 0, 0]].forEach(([x, y, z, dx, dy, dz]) => b.emit("fresh", { at: [x, y, z], dir: [dx, dy, dz], len: 1.5, spread: 0.12, n: 8, st: 3, speed: 0.3, size: 0.9, area: [dx ? 0 : 1.4, 0.2, dz ? 0 : 1.4] }));
    // make-up air: wall hood, motorised damper, duct to the furnace return, and the wire from the range hood
    b.box([-5.12, 0.42, -0.8], [0.14, 0.28, 0.32], 0x59636e);
    b.emit("fresh", { at: [-6.3, 0.6, -0.8], dir: [1, -0.15, 0], len: 1.1, spread: 0.2, n: 12, st: 4, speed: 0.4 });
    b.pipe("fresh", [[-5.2, 0.42, -0.8], [-2.6, 0.42, -0.8], [-2.6, 0.42, -1.3], [-2.6, YT + 0.1, -1.3]], { r: 0.075, st: 4, speed: 0.7 });
    b.box(DAMP, [0.16, 0.24, 0.24], 0x2f3a44); b.box([-4.2, 0.6, -0.8], [0.12, 0.12, 0.14], 0x1f2933); b.glow([-4.2, 0.6, -0.72], [0.06, 0.06, 0.012], KIND.ctrl.c);
    b.wire("ctrl", [[3.2, Y1 + 2.0, -3.4], [3.2, 0.5, -3.4], [3.2, 0.5, -0.6], [-4.2, 0.5, -0.6], [-4.2, 0.62, -0.74]], { st: 4 });
    ductwork(b, { kind: "fresh", sup: 4, ret: 4, puffs: false });
    // an older water heater on a chimney: where the suction shows up
    b.cyl([-1.8, -1.45, -3.3], 0.3, 1.5, 0xb9beba, { seg: 20 }); b.cyl([-1.8, -0.62, -3.3], 0.16, 0.1, 0x7a828c, { r2: 0.08, seg: 12 });
    b.pipe("flue", [[-2.4, roofY(0.2) + 0.9, -0.2], [-2.4, -0.1, -0.2], [-1.8, -0.1, -3.3], [-1.8, -0.56, -3.3]], { r: 0.07, st: 5, speed: 0.5, to: "co" });
    b.emit("co", { at: [-1.8, -0.62, -3.3], dir: [0.5, -0.15, 1], len: 1.3, spread: 0.3, n: 18, st: 5, speed: 0.28, size: 1.3 });
    b.box([-0.62, Y1 - 0.42, 0.9], [0.22, 0.05, 0.16], 0x7df9c0, { glow: true, edge: false });

    b.label("Steam, grease and fine particles", [3.2, Y1 + 1.3, -3.6], 0); b.label("Range hood", HOOD, 0); b.label("Grease filter", [3.2, Y1 + 1.86, -3.4], 0);
    b.label("Smooth metal duct", [3.2, Y1 + 2.35, -3.9], 1); b.label("Wall cap with a damper flap", [3.2, Y1 + 2.5, -4.26], 1);
    b.label("Lint trap", [4.4, YB + 0.92, -3.3], 2); b.label("Rigid metal duct", [4.4, -0.6, -3.94], 2); b.label("Hood with a flap, no screen", [4.4, 0.55, -4.24], 2);
    b.label("Leaks around windows", [-3, Y1 + 1.5, 4.0], 3); b.label("Leaks at the sill", [0, Y1 - 0.15, 4.0], 3);
    b.label("Make-up air hood", [-5.12, 0.6, -0.8], 4); b.label("Motorised damper", [-4.2, 0.7, -0.8], 4); b.label("Into the furnace return", [-2.6, YT, -1.3], 4); b.label("Wire from the range hood", [0.5, 0.5, -0.6], 4);
    b.label("Exhaust pulled back down", [-2.4, 2.4, -0.2], 5); b.label("Spilling at the draft hood", [-1.8, -0.6, -3.3], 5); b.label("Carbon monoxide alarm", [-0.62, Y1 - 0.42, 0.9], 5);
    b.label("Range hood", HOOD, 0, { key: true }); b.label("Dryer", [4.4, YB + 1.0, -3.55], 0, { key: true, go: "dryer" }); b.label("Make-up air", [-5.12, 0.6, -0.8], 0, { key: true }); b.label("Laundry", AT.laundry, 0, { key: true, go: "washer" });
  }
});
