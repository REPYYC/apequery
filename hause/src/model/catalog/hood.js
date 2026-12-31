// The range hood, taken apart. One unit is about 20 cm. The cooktop below is only outlined; the hood, its duct and the
// place where the air leaves are drawn in full. What is drawn follows M.state.
import { WHITE, WOOD } from "./room-kit.js";
import { KITCHEN_STOPS, cabinet, counter, hood as closedHood, outlet as plate, panelDoor, range as closedRange, shell } from "./finish-kit.js";

const STEEL = 0xb9c0c4, DARK = 0x39424d, GREY = 0x6b7684, LIME = 0xc6f24e, RED = 0xc93a2a, WIRE = 0xffc94a;
const W = -2.1, H = 7.6, FX = 0, FZ = -0.8; // the wall, the bottom of the hood, and the middle of the fan
const YOU = "you", PRO = "pro";
const parts = {
  canopy: { g: "hood", name: "Hood body", what: "The steel box that gathers the rising air.", how: "Steam and smoke spread out as they rise. The hood has to be wide and deep enough to catch them. The best ones reach out over all the burners.", fails: "A shallow hood misses the front burners. Too high, and the plume drifts away before it gets there.", check: "Boil water and watch the steam. If it curls out past the front edge, use a back burner.", who: YOU, view: { dist: 11 } },
  mesh: { g: "hood", name: "Grease filter", what: "Layers of metal mesh, or steel baffles, that catch grease.", how: "The air has to twist and turn to get through. Grease is heavier, so it hits the metal and sticks. The air goes on without it.", fails: "When it is clogged, the hood roars but moves little air. The grease in it can also catch fire.", check: "Slide the catch and pull it out. Wash it about once a month in hot, soapy water. This is the best thing you can do for a hood.", who: YOU },
  fan: { g: "hood", name: "Fan and motor", what: "A spinning wheel that pulls the air through the filter and pushes it into the duct.", how: "Air goes in at the middle of the wheel and is thrown out at the edge. A bigger fan on low is quieter than a small one on high.", fails: "Grease on the blades throws it off balance, so it rattles. A hum with no spin means the motor is stuck.", check: "With the breaker off and the filter out, look for grease. Wipe what you can reach. A noisy or dead motor can often be changed without a new hood.", who: PRO },
  lights: { g: "hood", name: "Lights", what: "Light the cooktop so that you can see what you are doing.", how: "They sit behind small covers that keep out the grease.", fails: "Bulbs that burn out often may be too strong for the hood.", check: "Turn it off and let it cool. Match the size and wattage written beside the socket.", who: YOU },
  buttons: { g: "hood", name: "Speed buttons", what: "Low, medium and high.", how: "Low is enough for simmering. Use high for frying, searing and anything that smokes. Turn it on before you start, so the air is already moving.", fails: "One speed that does not work usually means a worn switch.", check: "Wipe off the grease. If only one speed is dead, use the others until it is fixed.", who: PRO },
  jbox: { g: "hood", name: "Wiring box", what: "Where the house wires join the hood.", how: "Black, white and ground meet under a small cover inside the hood. Some hoods have a plug instead, in the cabinet above.", fails: "A loose wire makes it flicker or go dead.", check: "Nothing here for you to open.", who: PRO },
  charcoal: { g: "hood", name: "Charcoal filter", what: "A black pad that takes out some smells. Only for hoods that do not vent outside.", how: "Smells stick to the huge surface inside the charcoal. When it is full, it stops working. It does nothing for steam, heat or the gases from a flame.", fails: "It looks the same when it is used up. If smells linger, it is finished.", check: "Buy a new one two to four times a year. It cannot be washed, unless the pack says so.", who: YOU },
  damper: { g: "duct", name: "Damper flap", what: "A light flap that lets air out but not back in.", how: "The fan blows it open. When the fan stops, it falls shut. It keeps cold air from sliding down the duct in winter.", fails: "Stuck shut with grease, the hood does almost nothing. Stuck open, you feel a cold draft.", check: "Listen for a soft clack when the fan starts and stops. A flap that was left taped shut by the installer is a well-known surprise.", who: YOU },
  duct: { g: "duct", name: "Duct", what: "The metal pipe that carries the air out of the house.", how: "Smooth and short is best. A round 15 cm pipe suits most hoods. Every bend slows the air, as if the pipe were a metre or more longer.", fails: "If it is too small or too long, the hood is loud and weak.", check: "Look in the cabinet above the hood. It should be smooth metal, with no kinks, and never plastic.", who: PRO },
  joints: { g: "duct", name: "Sealed joints", what: "Where two pieces of duct meet.", how: "They are closed with metal foil tape or a sealing paste. Screws that stick into the pipe catch grease, so few or none are used.", fails: "A leak drips grease or lets damp air into the cabinet or the attic.", check: "Look for brown drips or loose grey cloth tape. Cloth tape dries out and lets go. Foil tape is the right kind.", who: YOU },
  cap: { g: "duct", name: "Outside cap", what: "Covers the end of the duct. It keeps out rain, snow and birds.", how: "It has its own flap. It must not have a fine screen, because grease and lint would block it.", fails: "Painted shut, frozen, full of grease or home to a nest.", check: "Turn the fan on high, go outside and look. The flap should lift, and you should feel strong air.", who: YOU },
  breaker: { g: "behind", name: "Breaker", what: "Protects the circuit that feeds the hood.", how: "A hood does not use much power. Sometimes it shares a circuit with the kitchen lights. A microwave hood needs a circuit of its own.", fails: "If it trips again after one reset, leave it off.", check: "Turn this off before you take out the filter to clean the fan.", who: YOU, view: { az: 0.35, el: 0.12, dist: 7 } },
  cable: { g: "behind", name: "Cable in the wall", what: "Brings 120 volts to the hood.", how: "It comes out of the wall just above the hood, or ends at an outlet in the cabinet above.", fails: "It can be hit by a screw when cabinets are hung.", check: "Before you drill near the hood, remember that it runs straight up from here.", who: PRO, view: { az: 0.5, el: 0.15, dist: 11 } },
  screws: { g: "behind", name: "Mounting screws", what: "Hold the hood to the cabinet above or to the wall.", how: "They must bite into solid wood. A hood on the wall hangs from the studs or from a board between them.", fails: "Shaking and rattling. In time the hood sags on one side.", check: "Push up gently on each front corner. It should not move.", who: YOU },
  inlet: { g: "behind", name: "Fresh-air inlet", what: "Lets new air in when a strong hood pushes a lot out.", how: "Its flap opens when the hood starts. In our winters, the air should be warmed on its way in, or it comes in freezing.", fails: "If it does not open, the house pulls air down the chimney of a gas water heater instead. That can bring exhaust inside.", check: "Ask for this whenever you buy a powerful hood. The limit depends on local rules and on how tight the house is.", who: PRO, view: { az: 0.2, el: 0.2, dist: 10 } }
};
const phases = [
  { id: "start", t: "Turn it on first", min: [0, 2], air: 50, got: 0, W: 60, on: ["buttons", "fan", "damper"], d: "Start the hood on low a minute or two before you cook. The flap swings open and the air begins to move up. Once the smoke has already spread, a hood has a hard time getting it back." },
  { id: "rise", t: "Steam and smoke rise", min: [2, 10], air: 50, got: 60, W: 60, plume: 1, on: ["canopy", "mesh"], d: "Hot air rises from the pan and carries steam, grease and smoke with it. It widens on the way. The hood is a wide mouth that waits above, and that is why its size matters as much as its power." },
  { id: "high", t: "High speed for frying", min: [10, 16], air: 140, got: 80, W: 180, plume: 2, on: ["buttons", "fan", "canopy"], d: "Searing and frying make far more fine smoke. Now it needs high speed. On a back burner, a good hood can catch around eight parts in ten. On a front burner it may be closer to half." },
  { id: "grease", t: "Grease stops here", min: [16, 20], air: 140, got: 80, W: 180, plume: 2, cam: "hood", on: ["mesh", "fan"], d: "The air turns sharply inside the filter. The grease cannot turn as fast, so it hits the metal and stays. If it did not, it would coat the fan and the duct, where it could burn." },
  { id: "out", t: "Up and out", min: [20, 25], air: 140, got: 80, W: 180, plume: 2, cam: "duct", on: ["duct", "damper", "joints", "cap"], d: "The fan pushes the air up the duct and out through the cap. Not into the attic, and not into the wall. The steam in it would freeze up there, and the grease would feed a fire." },
  { id: "in", t: "New air comes in", min: [25, 30], air: 140, got: 80, W: 180, plume: 1, fresh: 1, cam: "duct", on: ["fan", "cap", "canopy"], d: "Every litre that goes out has to be replaced. In most houses it slips in through small gaps. If the hood is very strong, or the house is very tight, it needs an inlet of its own." },
  { id: "after", t: "Let it run on", min: [30, 45], air: 50, got: 60, W: 60, on: ["buttons", "fan", "duct"], d: "Leave it on for 10 to 15 minutes after you are done. That clears what is still in the air and dries out the duct." },
  { id: "off", t: "Off, and closed", min: [45, 46], air: 0, got: 0, W: 0, closed: 1, cam: "duct", on: ["damper", "cap"], d: "The fan stops and both flaps drop shut. Cold air stays out. If you feel a draft at the hood in January, one of them is stuck open." }
];
const hooks = [
  { id: "air", name: "Air out", kind: "stale", lead: "This is the hook-up that matters most. The hood is only as good as the path out of the house.",
    chain: [["mesh", "In through the filter", "Grease is caught first, before it can reach the fan."], ["fan", "Pushed by the fan", "It throws the air into the outlet at the top of the hood."], ["damper", "Past the damper", "A flap that opens one way only."], ["duct", "Along a smooth metal duct", "As short and straight as the house allows, and never smaller than the hood's own outlet."], ["cap", "Out through the cap", "On an outside wall or the roof, away from windows and air intakes."]],
    off: "To test it: hold a square of toilet paper to the filter. With the fan on high, it should stick by itself.",
    rules: ["The duct must end outdoors, never in an attic, a wall or a crawl space", "Smooth metal only. No plastic, and no bendy ribbed pipe", "Many hoods hang 60 to 75 cm above the cooktop. The manual has the exact height", "A strong hood may need an inlet for new air"] },
  { id: "power", name: "Electrical", kind: "wire", lead: "A light load at 120 volts. It is either wired in or plugged in inside the cabinet above.",
    chain: [["breaker", "Starts at the panel", "Often shared with lights. A microwave hood needs its own."], ["cable", "Up inside the wall", "It comes out behind the hood."], ["jbox", "Into the wiring box", "Joined under a cover, with the metal body grounded."], ["buttons", "To the buttons", "They choose how fast the motor runs, and turn on the lights."]],
    off: "To make it safe: turn off the breaker, then press every button to be sure that it is dead.", rules: ["The metal body must be grounded", "New wiring needs a permit in most places"] },
  { id: "hang", name: "Held up", kind: "hold", pick: () => null, lead: "It hangs over a hot stove and shakes a little every time it runs. It has to be fixed to solid wood.",
    chain: [["screws", "Screwed to wood", "To the cabinet floor or to the wall studs."], ["canopy", "Level, and centred", "Over the cooktop, and at least as wide as it."], ["joints", "Then joined to the duct", "The duct must not carry the weight of the hood."]],
    off: "If it sags or rattles: stop using it until the screws have been checked.", rules: ["The distance to the cooktop is in both manuals. Use the larger number", "Check for wires and pipes before you drill"] }
];
const setups = [
  { id: "path", cam: "duct", pick: "stale", name: "Where the air goes", opts: [
    { id: "wall", n: "Out the wall", good: "The shortest way out, if the range is on an outside wall. It is quiet and strong.", watch: "Keep the cap away from windows, doors and other intakes.", focus: ["duct", "cap", "fan"] },
    { id: "roof", n: "Out the roof", good: "Works for a range on an inside wall. Straight up is easy for the air.", watch: "The part in the attic needs insulation, or steam turns to water and runs back down. The roof cap needs proper flashing.", focus: ["duct", "cap", "fan"] },
    { id: "around", n: "Back into the kitchen", good: "Can go anywhere, with no holes to cut. Common in condos.", watch: "It catches some grease and smell. Steam, heat and gas exhaust stay in the room. Open a window, and change the charcoal on time.", focus: ["charcoal", "fan", "mesh"] },
    { id: "attic", n: "Into the attic (wrong)", bad: true, good: "Nothing. It is a shortcut that hides a problem.", watch: "Steam freezes on the cold roof, then melts and rots the wood. Grease collects where nobody can see it. If you find this, have the duct run all the way outside.", focus: ["duct"] }] },
  { id: "burner", cam: "run", pick: "smoke", name: "Which burner you use", opts: [
    { id: "back", n: "Back burner", good: "The plume goes straight up into the hood. Handles are out of reach of small children.", watch: "You have to reach over the front burners, so keep those off.", focus: ["canopy", "mesh"] },
    { id: "front", n: "Front burner", good: "Easier to reach and to stir.", watch: "Much of the steam slips out past the front edge. Use a higher speed.", focus: ["canopy", "mesh"] }] },
  { id: "pipe", cam: "duct", pick: "stale", name: "Kind of duct", opts: [
    { id: "smooth", n: "Smooth metal", good: "Air slides through, and grease has nothing to hold on to.", watch: "Seal the joints with foil tape.", focus: ["duct", "joints"] },
    { id: "ribbed", n: "Bendy, ribbed (wrong)", bad: true, good: "Only that it is quick to install.", watch: "The ribs drag on the air and can cut the flow by up to half. They also hold grease. Many hood manuals do not allow it.", focus: ["duct", "joints"] }] },
  { id: "makeup", cam: "wide", pick: "fresh", name: "Where new air comes from", opts: [
    { id: "gaps", n: "Small gaps in the house", good: "Fine for a small hood in an ordinary house. Nothing to install.", watch: "In a tight house, a strong hood can pull exhaust back down a chimney. Watch for it if you have an older gas water heater.", focus: ["fan", "canopy"] },
    { id: "inlet", n: "An inlet of its own", good: "Opens with the hood, so the house stays in balance. The hood works better too.", watch: "Needs its own duct, a flap, and a way to warm the air in winter.", focus: ["inlet", "fan"] }] }
];
const kinds = [["Under the cabinet", "The one drawn here. The most common, and good value."], ["Chimney style", "Hangs on the wall with no cabinet above. Often deeper, so it catches more."], ["Island", "Hangs from the ceiling. Air comes at it from all sides, so it has to be wider and stronger."], ["Microwave hood", "Saves space, but it is shallow and often weak. Check whether it vents outside or just blows back at you."], ["Downdraft", "Pops up behind the cooktop and pulls sideways. It fights against rising air, so it is the weakest with tall pots."]];
const faults = [
  { t: "It is loud but the smoke stays", d: "The fan turns, but the air has no way through.", c: [["mesh", "Wash it. This is the first suspect.", YOU], ["damper", "Is the flap stuck, or still taped from the factory?", YOU], ["cap", "Go outside. Does the flap lift?", YOU], ["duct", "Too small, too long or crushed.", PRO], ["charcoal", "No duct at all? Then this pad may be used up.", YOU, { path: "around" }]] },
  { t: "Cold air comes down through it", d: "A flap is not closing.", c: [["damper", "Clean the flap and its hinge.", YOU], ["cap", "Check for ice, a nest or a bent flap.", YOU]] },
  { t: "It drips", d: "Brown and sticky is grease. Clear is water.", c: [["mesh", "Grease: it is full. Wash it.", YOU], ["duct", "Water: steam is cooling in a duct with no insulation.", PRO], ["joints", "Drips from the cabinet above come from here.", PRO]] },
  { t: "It rattles or shakes", d: "Something is loose or out of balance.", c: [["mesh", "Push it back until it clicks.", YOU], ["fan", "Grease on the wheel throws it off balance.", PRO], ["screws", "Check that it is tight to the cabinet.", YOU]] },
  { t: "The fan does not turn", d: "See if the lights work. That tells you where to look.", c: [["breaker", "No lights either? Reset this once.", YOU], ["buttons", "One speed dead? It is the switch.", PRO], ["fan", "It hums but does not turn? It is stuck or worn out.", PRO]] },
  { t: "The kitchen smells of exhaust when it runs", d: "It may be pulling fumes back down a chimney. Turn it off, open a window, and if a carbon monoxide alarm sounds, get out and call 911.", now: true, c: [["inlet", "The house needs a way to let new air in.", PRO, { makeup: "inlet" }], ["fan", "Use a lower speed until it has been checked.", YOU]] },
  { t: "Flames reach the hood", now: true, d: "Turn off the burner and the fan if you can do it safely. Slide a lid on the pan. Never use water. If the filter or the duct is burning, get out and call 911.", c: [["mesh", "Grease in here is fuel. That is why washing matters.", YOU], ["duct", "A fire inside the duct cannot be seen from the kitchen.", PRO]], sim: [["whatif--oil-fire", "Kitchen: oil on fire"]] }
];
const C = (at, dist, az = 0.45, el = 0.1) => ({ at, dist, az, el });
const M = {
  big: "A range hood is a wide mouth, a grease filter and a fan. It catches what rises from the pan and pushes it out of the house. Cooking is one of the biggest sources of dirty air at home, so this is a health tool as much as a kitchen one.",
  facts: [["Moves", "About 50 to 140 litres of air a second"], ["Best catch", "Back burners, high speed"], ["Duct", "Often a 15 cm smooth metal pipe"], ["Wash the filter", "About once a month"]],
  title: "One meal, start to finish", hud: true, gauges: [["Air moved", "air", 160, " L/s"], ["Smoke caught", "got", 100, "%"], ["Power", "W", 250, " W"]],
  note: "Typical figures, rounded. A real hood depends on its size, its duct and the pan you use.",
  hookLead: "Most of a hood is in places you never see: inside the cabinet above it, in the wall and outside the house.",
  faultNote: "Before you reach inside: turn off the cooktop, let it cool, and turn off the breaker.",
  groups: [["hood", "The hood"], ["duct", "The way out"], ["behind", "Power, screws and new air"]], parts, phases, hooks, setups, kinds, faults,
  cam: { run: C([0, 7.6, -0.4], 14.5), hood: C([0, 8.1, -0.4], 9, 0.45, -0.12), duct: C([0, 9.6, -1.6], 15.5, 0.75, 0.12), wide: C([0.8, 8.4, -1.0], 19, 0.45, 0.14), parts: C([-0.6, 8.6, -1.0], 17.5, 0.55, 0.08), air: C([0, 9.4, -1.6], 15.5, 0.75, 0.1), power: C([-1.8, 8.4, -0.6], 15.5), hang: C([0, 8.8, -0.6], 12), setups: C([0, 9.2, -1.2], 17.5, 0.65, 0.1), faults: C([-0.2, 8.8, -1.0], 17, 0.6, 0.08) },
  state: { tab: "run", phase: 0, setup: { path: "wall", burner: "back", pipe: "smooth", makeup: "gaps" } }
};

function build(b) {
  const s = M.state, run = s.tab === "run", p = run ? phases[s.phase] : { air: 100, plume: 1 }, set = s.setup, path = set.path, around = path === "around", sp = p.air ? 0.4 + p.air / 180 : 0, on = p.air > 0;
  const P = (id, fn, o = {}) => b.part(id, fn, { name: parts[id].name, ...o });
  // ---- the kitchen: cooktop below, wall, ceiling, roof
  b.part("range", () => { b.box([0, 4.3, -0.4], [3.8, 0.2, 3.3], STEEL, { wire: true, edge: STEEL }); b.box([0, 3.7, -0.4], [3.8, 1.0, 3.3], GREY, { wire: true, edge: 0x59636e }); for (const x of [-0.95, 0.95]) for (const z of [-1.15, 0.35]) b.cyl([x, 4.43, z], 0.5, 0.05, DARK, { seg: 20 }); }, { name: "Range", go: "range--gas" });
  const bz = set.burner === "front" ? 0.35 : -1.15; b.cyl([0.95, 4.72, bz], 0.55, 0.55, 0x8a9298, { seg: 22 }); b.box([1.8, 4.86, bz + 0.1], [0.7, 0.1, 0.14], DARK);
  for (let x = -5.4; x <= 5.5; x += 1.35) b.line([[x, 3.2, W], [x, 12, W]], 0x3a4550);
  b.line([[-5.4, 12, W], [5.4, 12, W], [5.4, 12, 2.6], [-5.4, 12, 2.6], [-5.4, 12, W]], 0x6b7b8a); b.line([[-5.4, 3.2, W], [5.4, 3.2, W]], 0x3a4550);
  b.line([[-5.4, 12, W], [-5.4, 14.6, 2.6], [5.4, 14.6, 2.6], [5.4, 12, W]], 0x8a6f52); for (let x = -4.05; x <= 4.1; x += 1.35) b.line([[x, 12, W], [x, 14.6, 2.6]], 0x5a4a3a);
  b.box([0, 10.1, -1.2], [3.8, 2.9, 1.75], WOOD, { wire: true, edge: 0x8d734f });
  for (const x of [-3.3, 3.3]) b.box([x, 9.3, -1.2], [2.6, 4.4, 1.75], WOOD, { wire: true, edge: 0x5c4c36 });

  // ---- the hood
  P("canopy", () => { b.box([0, H + 0.45, -0.55], [3.8, 0.86, 3.0], STEEL, { wire: true, edge: STEEL }); b.slab("body", [0, H + 0.02, -0.55], [3.8, 0.86, 3.0], STEEL, { opacity: 0.12 }); }, { shell: true });
  P("mesh", () => { for (const x of [-0.95, 0.95]) { b.box([x, H + 0.02, -0.5], [1.7, 0.08, 2.0], 0x9aa4ad, { edge: LIME }); for (let k = -5; k <= 5; k++) b.line([[x + k * 0.15, H - 0.03, -1.45], [x + k * 0.15, H - 0.03, 0.45]], 0xe4e7e6); } }, { out: [0, -1.1, 0.8] });
  P("fan", () => { b.cyl([FX, H + 0.42, FZ], 0.62, 0.06, DARK, { seg: 24 }); for (let k = 0; k < 14; k++) { const a = k / 14 * Math.PI * 2; b.box([FX + Math.cos(a) * 0.54, H + 0.3, FZ + Math.sin(a) * 0.54], [0.2, 0.3, 0.03], STEEL, { rot: [0, -a + 0.7, 0] }); } b.cyl([FX, H + 0.32, FZ], 0.22, 0.3, 0x2f6fb0, { seg: 18 }); }, { out: [0, -0.35, 1.4], spin: { at: [FX, H + 0.4, FZ], speed: on ? 3 + p.air / 14 : 0 } });
  P("lights", () => { for (const x of [-1.4, 1.4]) b.cyl([x, H + 0.03, 0.72], 0.16, 0.06, 0xffe6b0, { glow: true, seg: 16 }); }, { out: [0, -0.7, 0.9] });
  P("buttons", () => { for (let k = 0; k < 4; k++) b.box([1.0 + k * 0.2, H + 0.42, 0.98], [0.13, 0.13, 0.06], (p.air > 100 ? k === 3 : k === 1) && on ? LIME : DARK, { edge: STEEL }); }, { out: [0, 0, 1.0] });
  P("jbox", () => { b.box([-1.4, H + 0.6, -1.7], [0.5, 0.36, 0.36], STEEL, { edge: WIRE }); }, { out: [-1.2, 0, 0.5] });
  P("screws", () => { for (const x of [-1.6, 1.6]) for (const z of [-1.7, -0.5]) { b.cyl([x, H + 1.0, z], 0.05, 0.36, WHITE, { edge: LIME }); b.cyl([x, H + 0.82, z], 0.12, 0.04, STEEL); } }, { out: [0, 0.5, 0] });
  if (around) P("charcoal", () => { b.box([0, H + 0.12, FZ], [1.5, 0.1, 1.5], 0x14181c, { edge: GREY }); }, { out: [0, -0.6, 1.2] });

  // ---- the way out
  const flap = (at, open, axis) => b.box(at, axis === "z" ? [0.7, 0.7, 0.04] : [0.7, 0.04, 0.7], LIME, { rot: axis === "z" ? [open ? -1.1 : 0, 0, 0] : [open ? 1.1 : 0, 0, 0], edge: LIME });
  if (!around) {
    P("damper", () => { b.cyl([FX, H + 1.0, FZ], 0.42, 0.26, STEEL, { wire: true, edge: STEEL, seg: 20 }); flap([FX, H + 1.05, FZ], on, "y"); }, { out: [0, 0.35, 0] });
    const end = path === "wall" ? [[FX, H + 1.2, FZ], [FX, 10.7, FZ], [FX, 11.0, FZ - 0.4], [FX, 11.0, W - 1.0]] : path === "roof" ? [[FX, H + 1.2, FZ], [FX, 14.0, FZ]] : [[FX, H + 1.2, FZ], [FX, 12.5, FZ]];
    const rough = set.pipe === "ribbed", bendy = rough ? end.flatMap((q, i) => (i && i < end.length ? [[(q[0] + end[i - 1][0]) / 2 + 0.28, (q[1] + end[i - 1][1]) / 2, (q[2] + end[i - 1][2]) / 2 + 0.12], q] : [q])) : end;
    P("duct", () => { b.pipe("stale", bendy, { r: 0.36, speed: on ? (rough ? sp * 0.45 : sp) : 0 }); if (rough) for (let y = 9.0; y < 10.7; y += 0.17) b.cyl([FX + 0.28 * Math.sin((y - 8.8) / 1.9 * Math.PI), y, FZ + 0.1], 0.41, 0.05, STEEL, { seg: 18 }); });
    P("joints", () => { for (const y of path === "wall" ? [H + 1.25, 10.4] : [H + 1.25, 11.6]) b.cyl([FX, y, FZ], 0.42, 0.16, 0xdfe5e8, { seg: 20, edge: LIME }); });
    if (path === "wall") P("cap", () => { b.box([FX, 11.0, W - 1.05], [1.0, 1.0, 0.1], STEEL); b.box([FX, 11.42, W - 1.35], [1.0, 0.06, 0.6], STEEL); flap([FX, 11.0, W - 1.2], on, "z"); }, { out: [0, 0, -0.9] });
    if (path === "roof") P("cap", () => { b.box([FX, 13.0, FZ], [1.5, 0.05, 1.5], DARK, { rot: [-0.5, 0, 0], edge: STEEL }); b.cyl([FX, 14.25, FZ], 0.62, 0.3, STEEL, { r2: 0.1, seg: 20 }); }, { out: [0, 0.8, 0] });
    if (on) b.emit(path === "attic" ? "leak" : "stale", { at: path === "wall" ? [FX, 11.0, W - 1.3] : path === "roof" ? [FX, 14.2, FZ] : [FX, 12.6, FZ], dir: path === "wall" ? [0, 0.1, -1] : [0, 1, path === "attic" ? 1 : 0.2], len: path === "attic" ? 1.6 : 1.5, spread: path === "attic" ? 1.2 : 0.35, n: path === "attic" ? 130 : 60, speed: 0.5, size: path === "attic" ? 2 : 1.4 });
    if (path === "attic") for (let k = 0; k < 12; k++) b.glow([-2.6 + k * 0.48, 12.9 + (k % 3) * 0.12, -0.7 + (k % 4) * 0.3], [0.3, 0.05, 0.2], 0xdfe9f2);
  } else if (on) for (const x of [-1.2, 0, 1.2]) b.emit("stale", { at: [x, H + 0.75, 0.95], dir: [0, 0.25, 1], len: 2.4, spread: 0.4, n: 40, speed: 0.5, size: 1.5 });

  // ---- the plume: what is caught, and what gets away
  const front = set.burner === "front";
  if (p.plume) { const n = p.plume === 2 ? 130 : 70; b.emit("smoke", { at: [0.95, 5.0, bz], dir: [-0.15, 1, (FZ - bz) * 0.25], len: 2.7, spread: 0.6, n: Math.round(n * (front ? 0.55 : 0.85)), speed: 0.4, size: 1.6 }); b.emit("smoke", { at: [1.2, 5.6, bz + 0.5], dir: [0.1, 1, front ? 0.7 : 0.55], len: front ? 4.0 : 3.6, spread: 0.7, n: Math.round(n * (front ? 0.6 : 0.2)), speed: 0.3, size: 1.6 }); }
  if (p.fresh || set.makeup === "gaps" && s.tab === "setups") for (const x of [-4.6, 4.4]) b.emit("fresh", { at: [x, 5.0, 2.2], dir: [-x, 0.3, -1.4], len: 3.2, spread: 0.4, n: 45, speed: 0.4, size: 1.2 });

  // ---- power and new air
  P("breaker", () => { b.box([-4.7, 6.2, W + 0.12], [1.1, 1.9, 0.22], DARK); for (let k = 0; k < 5; k++) for (const x of [-4.92, -4.48]) { const hot = k === 1 && x > -4.7; b.box([x, 6.8 - k * 0.28, W + 0.26], [0.34, 0.2, 0.06], hot ? WIRE : GREY, hot ? { glow: true } : {}); } });
  P("cable", () => b.wire("wire", [[-4.48, 7.1, W], [-4.48, 11.6, W], [-1.4, 11.6, W], [-1.4, H + 0.65, W], [-1.4, H + 0.6, -1.85]], { r: 0.04 }));
  b.wire("wire", [[-1.2, H + 0.6, -1.6], [-0.3, H + 0.65, -1.2], [FX, H + 0.55, FZ]], { r: 0.026, speed: on ? 1.7 : 0 }); b.wire("wire", [[-1.3, H + 0.55, -1.55], [-1.6, H + 0.55, 0.85], [1.0, H + 0.45, 0.92]], { r: 0.026 });
  if (set.makeup === "inlet") P("inlet", () => { b.duct("fresh", [[4.5, 10.6, W - 1.4], [4.5, 10.6, W + 0.7], [4.5, 9.6, W + 0.9]], { w: 0.6, h: 0.6, speed: 0.8 }); b.box([4.5, 10.6, W - 0.4], [0.7, 0.7, 0.16], RED, { wire: true, edge: LIME }); b.box([4.5, 9.45, W + 0.9], [1.0, 0.08, 0.7], WHITE); });
  if (set.makeup === "inlet") b.emit("fresh", { at: [4.5, 9.4, W + 0.9], dir: [-0.6, -1, 0.5], len: 3.4, spread: 0.5, n: 70, speed: 0.45, size: 1.3 });

  // ---- names to start from
  const at = { canopy: [-1.9, H + 0.88, 0.95], mesh: [-1.3, H, 0.4], fan: [0.3, H + 0.5, FZ], buttons: [1.7, H + 0.36, 1.0], damper: [0.4, H + 1.05, FZ], duct: [0.36, 9.8, FZ], joints: [0.42, path === "wall" ? 10.4 : 11.6, FZ], cap: path === "roof" ? [0.5, 14.3, FZ] : [0.5, 11.3, W - 1.2], breaker: [-4.7, 7.15, W + 0.2] };
  (run ? p.on : s.tab === "parts" ? ["breaker", "mesh", "fan", around ? "canopy" : "duct", around ? "buttons" : "cap"] : []).forEach((id) => { if (at[id]) b.label(parts[id].name, at[id], 0, { key: true, part: id }); });
}
// the same hood in a finished kitchen
function dress(f) {
  const s = M.state, p = s.tab === "run" ? phases[s.phase] : { plume: 1 }, z = W + 0.1, bz = s.setup.burner === "front" ? 0.35 : -1.1, inlet = s.setup.makeup === "inlet";
  shell(f, { x0: -5.45, x1: 5.45, y1: 12, z: W + 0.07, zf: 2.6, tile: [-4.6, 4.6, 4.5, 7.7] }); f.box(3, [0, 12.06, 0.25], [10.9, 0.12, 4.7], "wall", { name: "Ceiling", lit: true });
  for (const x of [-3.28, 3.28]) { cabinet(f, { x, w: 2.62, y0: 0, y1: 4.3, z0: z, z1: 1.1, drawer: true }); cabinet(f, { x, w: 2.62, y0: 7.1, y1: 11.5, z0: z, z1: -0.33, kick: false, upper: true }); }
  counter(f, -4.62, -1.95, 4.44, z, 1.3); counter(f, 1.95, 4.62, 4.44, z, 1.3);
  closedRange(f, { zb: z, zf: 1.2, fuel: "gas", go: "range--gas", parts: false, on: p.plume ? p.plume : 0, steam: !!p.plume, potAt: [0.95, bz] });
  closedHood(f, { y: H, zb: z, zf: 0.95, top: 11.5, cab: 1.67 }); panelDoor(f, -5.0, 6.0, W + 0.3, 0.8); plate(f, -3.2, 5.7, W + 0.18); plate(f, 3.2, 5.7, W + 0.18);
  if (inlet) { f.box(2, [4.5, 9.44, W + 0.9], [1.1, 0.1, 0.9], "white", { part: "inlet", name: "Fresh-air grille" }); }
}
const cam = M.cam.run;
export const HOOD = {
  id: "hood", name: "Range hood", group: "Rooms", icon: "M9 3h6v6l5 5v3H4v-3l5-5zM7 21v-1.5M12 21v-1.5M17 21v-1.5",
  summary: "Open up a range hood. See the filter, the fan and the flap, follow the air out of the house, and find out why yours is loud but weak.",
  care: ["Wash the grease filter about once a month", "Look at the outside cap twice a year, with the fan running", "Change the charcoal two to four times a year, if yours has it", "Use the hood every time you cook, on any kind of range"],
  ask: ["Does this hood vent outdoors, and where?", "What size and kind of duct is it?", "Is the part in the attic insulated and sealed?", "Do I need an inlet for new air with this one?"],
  variants: [{ id: "inside", name: "Inside and out", own: { home: { target: cam.at, az: cam.az, el: cam.el, dist: 17 } }, blurb: M.big, facts: M.facts, watch: faults.map((f) => f.t), machine: M, finish: { stops: KITCHEN_STOPS, unit: 5, cam: { at: [0, 6.6, -0.4], dist: 20, az: 0.42, el: 0.06 }, open: () => M.cam[M.state.tab === "run" ? phases[M.state.phase].cam || "run" : "parts"], build: dress }, steps: phases.map((p) => ({ t: p.t, d: p.d, ...M.cam[p.cam || "run"], st: 0 })), build }]
};
