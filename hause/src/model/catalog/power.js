// Electrical (grid, solar, solar + battery) and natural gas.
import { AT, YB, Y1, Y2, Y3, roofY, TONE, KIND, gasLine, cabinet, tankBody, panel, fromPanel, PANEL_TOP } from "./common.js";

const SLOPE = Math.atan(0.6);
// service from the street transformer to the meter and on to the panel. out: true draws the flow leaving the house
export function service(b, { st = 0, meter = st, out = false } = {}) {
  b.box([8.6, 0.38, 7.2], [0.95, 0.76, 0.75], 0x2f4a3a);
  b.wire("wire", [[-9.5, -0.9, 7.2], [9.5, -0.9, 7.2]], { st, r: 0.035, speed: 1.2 });
  const run = [[8.6, 0.0, 7.2], [8.6, -0.9, 7.2], [8.6, -0.9, 2.5], [5.26, -0.9, 2.5], [5.26, 1.5, 2.5]];
  b.wire("wire", out ? run.slice().reverse() : run, { st, r: 0.03 });
  b.cyl([5.14, 1.5, 2.5], 0.15, 0.14, 0xb9beba, { axis: "x" }); b.box([5.08, 1.25, 2.5], [0.1, 0.3, 0.24], TONE.steel);
  const drop = [[5.14, 1.3, 2.5], [5.14, 0.42, 2.5], [4.9, 0.42, 2.5], [4.9, -0.45, 2.5]];
  b.wire("wire", out ? drop.slice().reverse() : drop, { st: meter, r: 0.03 });
}
// branch circuits: lights and receptacles (st), the 240 V loads (big), grounding and the protected outlets (safe)
export function circuits(b, { st = 0, big = st, safe = st } = {}) {
  const lamp = (p) => { b.cyl(p, 0.14, 0.03, 0xfff0c4, { glow: true, edge: false }); }, plug = (p) => b.glow(p, [0.09, 0.13, 0.03], KIND.wire.c);
  // kitchen counter circuit
  b.wire("wire", [PANEL_TOP, [4.6, 0.42, 2.5], [4.6, 0.42, -3.92], [4.6, Y1 + 1.1, -3.92], [0.8, Y1 + 1.1, -3.92]], { st });
  [3.9, 2.4, 0.8].forEach((x) => plug([x, Y1 + 1.1, -3.94]));
  // living room receptacles along the front wall
  b.wire("wire", [PANEL_TOP, [4.75, 0.4, 2.5], [4.75, 0.4, 3.9], [-4.8, 0.4, 3.9], [-4.8, Y1 + 0.35, 3.9]], { st });
  [-4.8, -1.4, 2.6, 4.4].forEach((x) => { b.wire("wire", [[x, 0.4, 3.9], [x, Y1 + 0.35, 3.9]], { st }); plug([x, Y1 + 0.35, 3.93]); });
  // lighting: up the side wall to the main ceiling, then on to the upper ceiling
  const c1 = Y2 - 0.06, c2 = Y3 - 0.06;
  b.wire("wire", [PANEL_TOP, [4.93, 0.42, 2.3], [4.93, 0.42, 0.6], [4.93, c1, 0.6], [2.4, c1, 0.6], [2.4, c1, -1.9]], { st });
  b.wire("wire", [[2.4, c1, 0.6], [-2.6, c1, 0.6], [-2.6, c1, 2.0]], { st }); b.wire("wire", [[-2.6, c1, 0.6], [-3.0, c1, -2.0]], { st });
  [[2.4, c1, -1.9], [-2.6, c1, 2.0], [-3.0, c1, -2.0], [2.4, c1, 0.6]].forEach(lamp);
  b.wire("wire", [[4.93, c1, 0.6], [4.93, c2, 0.6], [2.8, c2, 0.6], [2.8, c2, 2.2]], { st });
  b.wire("wire", [[2.8, c2, 0.6], [-3.4, c2, 0.6], [-3.4, c2, 2.2]], { st }); b.wire("wire", [[-3.4, c2, 0.6], [-3.4, c2, -2.2]], { st }); b.wire("wire", [[2.8, c2, 0.6], [3.0, c2, -2.6]], { st });
  [[2.8, c2, 2.2], [-3.4, c2, 2.2], [-3.4, c2, -2.2], [3.0, c2, -2.6]].forEach(lamp);
  // 240 V: range, dryer, EV charger
  const o = { st: big, r: 0.03 };
  b.wire("wire", [PANEL_TOP, [4.45, 0.36, 2.5], [4.45, 0.36, -3.5], [3.2, 0.36, -3.5], [3.2, Y1 + 0.4, -3.5]], o);
  b.wire("wire", [[4.45, 0.36, -3.5], [4.45, 0.36, -3.92], [4.45, YB + 0.7, -3.92]], o);
  b.wire("wire", [PANEL_TOP, [4.93, 0.36, 2.7], [4.93, 0.36, 3.5], [5.14, 0.36, 3.5], [5.14, 1.15, 3.5]], o);
  b.box([5.14, 1.35, 3.5], [0.12, 0.44, 0.3], 0x2f3a44); b.glow([5.21, 1.42, 3.5], [0.012, 0.08, 0.14], 0x7df9c0);
  b.pipe("wire", [[5.2, 1.2, 3.5], [5.5, 0.5, 3.8], [6.05, 0.7, 4.4]], { r: 0.022, st: big, speed: 1.7 });
  // an electric car at the side of the house, outline only
  b.box([6.9, 0.62, 4.9], [1.7, 0.7, 4.0], 0x1b2026, { edge: 0x7f8a96, wire: true }); b.box([6.9, 1.2, 4.7], [1.5, 0.5, 2.0], 0x1b2026, { edge: 0x7f8a96, wire: true });
  // grounding: panel to a ground rod outside and a bond to the water pipe
  b.wire("ground", [[4.9, -1.35, 2.5], [4.9, -1.7, 2.5], [5.5, -1.7, 2.5], [5.5, -3.4, 2.5]], { st: safe, speed: 0.4 });
  b.wire("ground", [[4.9, -1.35, 2.5], [4.9, -2.0, 2.5], [4.9, -2.0, 3.7], [-0.8, -2.0, 3.7]], { st: safe, speed: 0.4 });
  b.glow([3.9, Y1 + 1.24, -3.94], [0.06, 0.06, 0.03], KIND.ground.c); b.glow([2.4, Y1 + 1.24, -3.94], [0.06, 0.06, 0.03], KIND.ground.c);
  b.glow([1.9, Y2 + 1.2, -3.94], [0.09, 0.13, 0.03], KIND.ground.c);
}
// roof array on the street-side slope, the inverter beside the panel and the DC run between them
function solar(b, { st = 0, dc = st, ac = st } = {}) {
  [1.25, 2.6].forEach((z) => { for (let x = -3.25; x <= 3.3; x += 1.3) { b.box([x, roofY(z) + 0.09, z], [1.2, 0.05, 1.2], 0x16263d, { rot: [SLOPE, 0, 0], edge: 0x5f8fd0 }); } });
  b.emit("sun", { at: [2, roofY(1.9) + 4.5, 5.2], dir: [-0.35, -1, -0.72], len: 5.2, spread: 0.03, n: 70, st, speed: 0.5, size: 0.9, area: [7.6, 0, 2.6] });
  b.wire("dc", [[-3.25, roofY(1.9) + 0.02, 1.9], [3.9, roofY(1.9) + 0.02, 1.9], [4.93, roofY(1.9) - 0.1, 1.7], [4.93, -0.55, 1.7]], { st: dc, r: 0.022 });
  b.box([4.9, -0.9, 1.7], [0.16, 0.6, 0.44], 0xb9beba); b.glow([4.81, -0.8, 1.7], [0.012, 0.1, 0.2], 0x7df9c0);
  b.wire("wire", [[4.88, -1.1, 1.92], [4.88, -1.1, 2.26]], { st: ac, r: 0.026 });
}

const FACT_GRID = [["Service", "100 A in older homes, 200 A in most newer ones"], ["Voltage", "120 V for lights and plugs, 240 V for large loads"], ["Panel life", "25–40 years"], ["Known issues", "Aluminum wiring (about 1965–1978), fuse panels, 60 A services"]];

export const ELECTRICAL = {
  id: "electrical", name: "Electrical", group: "Power", pick: "Power source",
  icon: "M13 2 5 13h6l-1 9 9-12h-6z",
  summary: "Power comes in on one cable, passes one meter and one main breaker, and then splits into circuits. Each circuit is sized and protected for the wire it runs on.",
  variants: [
    {
      id: "grid", name: "Grid power",
      blurb: "The standard arrangement: a utility transformer on the street feeds the house through a meter and a main panel. From the panel, separate circuits run to lights, plugs and large appliances.",
      facts: FACT_GRID,
      steps: [
        { t: "Power arrives at 240 volts", d: "A transformer near the street steps the neighbourhood's high voltage down to 240 volts and sends it to the house on a buried or overhead cable with two live wires and a neutral.", at: [6.2, 0, 5], dist: 13, az: 0.9, el: 0.25 },
        { t: "The meter counts what you use", d: "Everything the house draws passes through the meter on the outside wall. The utility's responsibility ends here and yours begins.", at: AT.meter, dist: 7, az: 1.2 },
        { t: "The main breaker and the panel", d: "Inside, the main breaker can shut the whole house off and limits its total draw. Below it, rows of smaller breakers each protect one circuit. A breaker protects the wire in the wall from overheating; it does not protect the appliance.", at: AT.panel, dist: 5.5, az: 1.0 },
        { t: "120 volt circuits: lights and plugs", d: "Each ordinary circuit uses one live wire and the neutral for 120 volts, usually on a 15 amp breaker. A circuit loops through several lights or outlets, which is why one tripped breaker can darken half a floor.", at: [0, 2.6, 0], dist: 23, az: 0.62, el: 0.36 },
        { t: "240 volt circuits: the big loads", d: "The range, dryer, air conditioner, electric heat and an EV charger use both live wires for 240 volts, each on its own heavier circuit. Adding one of these is what usually uses up a panel's capacity.", at: [4.5, 0.4, 0.5], dist: 15, az: 1.2, el: 0.3 },
        { t: "Three layers of protection", d: "Grounding gives stray current a safe path to earth. GFCI outlets near water cut power in a fraction of a second if current leaks through a person. AFCI breakers on bedroom circuits trip on the sparking that starts wiring fires.", at: [4.6, -1.2, 2.6], dist: 9, az: 1.0 }
      ],
      watch: ["Breakers that trip repeatedly, or feel warm", "Lights that dim when an appliance starts", "Two-prong outlets, or outlets near water with no test and reset buttons", "A panel with no free spaces before you add an EV charger or heat pump", "Scorch marks, buzzing or a burning smell at an outlet or the panel: stop using it and call"],
      build(b) {
        service(b, { st: 0, meter: 1 }); panel(b); circuits(b, { st: 3, big: 4, safe: 5 });
        b.label("Street transformer", [8.6, 0.76, 7.2], 0); b.label("Service cable", [8.6, -0.9, 4.5], 0); b.label("Meter", AT.meter, 1); b.label("Main panel", AT.panel, 2); b.label("Main breaker", [4.82, -0.5, 2.5], 2);
        b.label("Ceiling light", [-2.6, Y2 - 0.06, 2.0], 3); b.label("Receptacle", [-1.4, Y1 + 0.35, 3.93], 3); b.label("Kitchen counter circuit", [2.4, Y1 + 1.1, -3.94], 3);
        b.label("Range", [3.2, Y1 + 0.4, -3.5], 4); b.label("Dryer", [4.45, YB + 0.7, -3.92], 4); b.label("EV charger", [5.14, 1.35, 3.5], 4);
        b.label("Ground rod", [5.5, -3.2, 2.5], 5); b.label("Bond to the water pipe", [1.5, -2.0, 3.7], 5); b.label("GFCI outlets near water", [3.9, Y1 + 1.24, -3.94], 5);
        b.label("Meter", AT.meter, 0, { key: true }); b.label("Main panel", AT.panel, 0, { key: true, go: "panel" }); b.label("Street transformer", [8.6, 0.76, 7.2], 0, { key: true });
      }
    },
    {
      id: "solar", name: "Solar, grid-tied",
      blurb: "Panels on the roof make electricity whenever the sun is on them. The house uses it first and any surplus flows out to the grid for credit. The grid still covers nights and dull days.",
      facts: [["Makes", "DC power, converted to AC for the house"], ["Typical size", "5–10 kW on a house"], ["Best roof", "South-facing and unshaded; east and west still work"], ["In a power cut", "Shuts off, unless there is a battery"], ["Typical life", "Panels 25–30 years, inverter 10–15"]],
      steps: [
        { t: "Sunlight frees electrons in the panels", d: "Each panel is a set of silicon cells. Light striking a cell knocks electrons loose and they flow as direct current. More light means more current, and a cold, clear day is ideal.", at: [0, roofY(1.9), 2.2], dist: 16, az: 0.3, el: 0.5 },
        { t: "DC runs down to the inverter", d: "The panels are wired together and the direct current runs down through the house to an inverter. Some systems put a small inverter under every panel instead.", at: [4.6, 3, 1.8], dist: 16, az: 1.3, el: 0.2 },
        { t: "The inverter matches the grid", d: "The inverter turns DC into 240 volt alternating current, timed exactly with the grid, and feeds it into the panel through its own breaker. From there it is ordinary power.", at: [4.7, -0.9, 2.0], dist: 5.5, az: 1.0 },
        { t: "The house uses solar first", d: "Anything running in the house draws on the solar power before it draws on the grid. On a bright day the meter slows, then stops.", at: [0, 2.6, 0], dist: 23, az: 0.62, el: 0.36 },
        { t: "Surplus flows out through the meter", d: "When the panels make more than the house needs, the extra runs backward through a two-way meter to the grid, and the retailer credits it on your bill.", at: [6, 0.3, 4.5], dist: 13, az: 1.0, el: 0.25 },
        { t: "At night, and in a power cut", d: "After dark the grid supplies the house as usual. If the grid goes down, a grid-tied system switches itself off within a fraction of a second so it cannot energise lines that crews are working on.", at: AT.meter, dist: 9, az: 1.1 }
      ],
      watch: ["Shade from trees or a neighbour's roof, which cuts output far more than its size suggests", "A roof due for new shingles: replace it first, since the array has to come off to do it later", "An inverter showing a fault light", "Output dropping year over year faster than the maker's warranty curve"],
      build(b) {
        solar(b, { st: 0, dc: 1, ac: 2 }); panel(b); circuits(b, { st: 3 }); service(b, { st: 4, meter: 4, out: true });
        b.label("Solar panels", [0, roofY(1.25) + 0.2, 1.25], 0); b.label("DC cable", [4.93, 4, 1.7], 1); b.label("Inverter", [4.9, -0.6, 1.7], 2); b.label("Solar breaker", [4.82, -1.1, 2.4], 2);
        b.label("House loads run on solar", [-2.6, Y2 - 0.06, 2.0], 3); b.label("Two-way meter", AT.meter, 4); b.label("Surplus to the grid", [8.6, -0.9, 4.8], 4); b.label("Shuts off if the grid fails", [4.9, -0.2, 1.7], 5);
        b.label("Solar array", [0, roofY(1.25) + 0.2, 1.25], 0, { key: true }); b.label("Inverter", [4.9, -0.6, 1.7], 0, { key: true }); b.label("Meter", AT.meter, 0, { key: true });
      }
    },
    {
      id: "solar-battery", name: "Solar + battery",
      blurb: "A battery stores the solar power the house does not use at midday and gives it back in the evening. With a transfer switch, it can also keep chosen circuits running when the grid is down.",
      facts: [["Stores", "About 10–15 kWh in a typical home battery"], ["Runs", "Chosen circuits for hours, not the whole house for days"], ["In a power cut", "Isolates the house and keeps running"], ["Recharges from", "Solar, or the grid"], ["Typical life", "10–15 years"]],
      steps: [
        { t: "Midday: solar charges the battery", d: "When the panels make more than the house is using, the surplus fills the battery before any is exported to the grid.", at: [4.5, 2.5, 1.2], dist: 17, az: 1.2, el: 0.3 },
        { t: "Evening: the battery runs the house", d: "After sunset the battery discharges through the inverter, and the house draws on it before it draws on the grid.", at: [4.7, -1.1, 1.4], dist: 6.5, az: 1.0 },
        { t: "Grid failure: the gateway opens", d: "A transfer switch between the meter and the panel senses the grid drop out and disconnects the house from it in an instant. The house becomes its own small island and nothing feeds back to the street.", at: [4.8, -0.2, 2.9], dist: 6, az: 1.2 },
        { t: "Backed-up circuits stay on", d: "The battery carries the circuits chosen in advance, usually the fridge, the furnace fan, the sump pump, some lights and outlets. Heavy loads like the range and dryer are normally left off.", at: [0, 1.5, 0], dist: 23, az: 0.62, el: 0.36 },
        { t: "The sun recharges it next day", d: "Unlike a generator, the system refuels itself. As long as there is daylight on the panels the battery recovers, and a long outage becomes a matter of managing loads.", at: [0, roofY(1.9), 2.2], dist: 17, az: 0.4, el: 0.45 }
      ],
      watch: ["Expecting whole-house backup from one battery: list the circuits that matter", "A battery installed where it gets very cold or very hot", "Not knowing which circuits are backed up until the power is out", "Sump pump and furnace fan left off the backed-up panel"],
      build(b) {
        solar(b, { st: 0, dc: 0, ac: 1 }); panel(b); service(b, { st: 2, meter: 2 });
        b.box([4.88, -1.2, 0.75], [0.2, 1.1, 0.75], 0xd9dcd6); b.glow([4.77, -0.8, 0.75], [0.012, 0.05, 0.4], 0x7df9c0); [0, 1, 2, 3].forEach((i) => b.glow([4.77, -1.0 - i * 0.16, 0.75], [0.012, 0.1, 0.5], i < 3 ? 0x4fbf7a : 0x25352c));
        b.wire("dc", [[4.9, -1.2, 1.48], [4.9, -1.2, 1.13]], { st: 0, r: 0.026 });
        b.wire("dc", [[4.86, -1.4, 1.13], [4.86, -1.4, 1.48]], { st: 1, r: 0.026 });
        b.box([4.9, -0.1, 3.0], [0.14, 0.4, 0.34], 0x39424d); b.glow([4.82, -0.1, 3.0], [0.012, 0.12, 0.12], 0xc6f24e);
        b.line([[4.9, 0.42, 2.5], [4.9, 0.1, 3.0]], 0xffc94a);
        circuits(b, { st: 3 });
        b.label("Solar panels", [0, roofY(1.25) + 0.2, 1.25], 0); b.label("Battery charging", [4.88, -0.65, 0.75], 0); b.label("Battery to inverter", [4.86, -1.4, 1.3], 1); b.label("Inverter", [4.9, -0.6, 1.7], 1);
        b.label("Gateway (transfer switch)", [4.9, -0.1, 3.0], 2); b.label("Grid, disconnected", AT.meter, 2); b.label("Backed-up circuits", [2.4, Y2 - 0.06, 0.6], 3); b.label("Sun recharges the battery", [0, roofY(1.25) + 0.2, 1.25], 4);
        b.label("Solar array", [0, roofY(1.25) + 0.2, 1.25], 0, { key: true }); b.label("Battery", [4.88, -0.65, 0.75], 0, { key: true }); b.label("Gateway", [4.9, -0.1, 3.0], 0, { key: true });
      }
    }
  ]
};

/* ------------------------------------------------------------------ gas */
export const GAS = {
  id: "gas", name: "Natural gas", group: "Power",
  icon: "M4 12h4M16 12h4M8 8h8v8H8zM12 4v4M10 4h4M12 16v4",
  summary: "Gas arrives under the street, is reduced to a very low pressure at the meter, and runs in its own pipes to each appliance that burns it.",
  variants: [
    {
      id: "gas", name: "From the street to the flame",
      blurb: "A gas system is simple: one pipe in, a regulator and meter, then a branch to each appliance. What matters is that every joint is tight, every appliance gets air to burn with, and every flame has somewhere to send its exhaust.",
      facts: [["House pressure", "About 1.75 kPa, a quarter of one psi"], ["Pipe", "Black steel, or flexible yellow-jacketed tubing"], ["Shut-off", "A valve at the meter, and one at each appliance"], ["Smell", "Added on purpose: sulphur, like rotten eggs"]],
      steps: [
        { t: "Gas arrives under the street", d: "A main runs under the street or the lane, and a smaller service line branches to each house. Both are shallow enough to hit with a shovel, which is why you call for a line locate before you dig.", at: [-5.4, -0.8, 4], dist: 17, az: -0.5, el: 0.25 },
        { t: "The regulator and the meter", d: "At the outside wall a regulator drops the pressure to a very low, steady level, and the meter measures the volume passing through. The valve on the riser shuts off the whole house: a quarter turn, so the handle sits across the pipe.", at: AT.gasmeter, dist: 6, az: -2.3 },
        { t: "Branch lines to each appliance", d: "Inside, the pipe runs along the basement ceiling and branches to each appliance. Every branch ends in its own shut-off valve within reach of the appliance.", at: [-1, 0.4, -2.5], dist: 15, az: 0.4, el: 0.4 },
        { t: "Each appliance burns it and vents it", d: "Burning gas with enough air makes heat, carbon dioxide and water vapour. Starve the flame of air and it makes carbon monoxide instead. That is why each appliance needs its air supply and its vent kept clear.", at: [-2.5, -0.8, -2.8], dist: 9, az: 0.4 },
        { t: "If you smell gas", d: "Leave the house and leave the door open. Do not touch light switches, phones or anything else that could spark. Call the gas emergency line or 911 from outside. A carbon monoxide alarm on every level covers the danger you cannot smell.", at: [0, 2.6, 0], dist: 24, az: 0.62, el: 0.34 }
      ],
      watch: ["A rotten-egg smell, even a faint or passing one", "A yellow or flickering flame where it should be blue", "Soot around an appliance or its vent", "Carbon monoxide alarms older than their marked expiry", "Anything stored against the furnace or water heater"],
      build(b) {
        gasLine(b, 2, { all: true, street: true, svc: 0, meter: 1 });
        cabinet(b, { type: "gas" }); tankBody(b);
        b.glow([-1.8, -2.1, -3.0], [0.3, 0.06, 0.02], 0xff8a2a); b.cyl([-1.8, -0.62, -3.3], 0.12, 0.12, TONE.steel);
        [[3.0, -3.75], [3.4, -3.75], [3.0, -3.45], [3.4, -3.45]].forEach(([x, z]) => b.cyl([x, Y1 + 0.97, z], 0.09, 0.02, 0x4aa3ff, { glow: true, edge: false, seg: 12 }));
        b.glow([-4.72, Y1 + 0.35, 2.1], [0.05, 0.3, 0.8], 0xff8a2a); b.glow([-4.7, Y1 + 0.2, 2.1], [0.05, 0.1, 0.8], 0x4aa3ff);
        const top = roofY(0.2) + 0.9;
        b.pipe("flue", [[-3.5, -0.95, -2.02], [-3.5, -0.95, -1.75], [-3.5, -0.1, -1.75], [-2.4, -0.1, -0.2], [-2.4, top, -0.2]], { r: 0.08, st: 3, speed: 0.7, to: "pvc" });
        b.pipe("flue", [[-1.8, -0.55, -3.3], [-1.8, -0.1, -3.3], [-2.4, -0.1, -0.2]], { r: 0.07, st: 3, speed: 0.6 });
        b.emit("flue", { at: [-2.4, top + 0.1, -0.2], dir: [0.3, 1, 0], len: 1.7, spread: 0.3, n: 14, st: 3, speed: 0.35, size: 1.3 });
        b.emit("fresh", { at: [-2.7, -1.6, -1.6], dir: [-0.4, 0.1, -1], len: 0.9, spread: 0.3, n: 12, st: 3, speed: 0.3 });
        [[0, Y1 + 2.6, 0.9], [0, Y2 + 2.6, 0.9], [0, YB + 2.5, 0.9]].forEach((p) => b.cyl(p, 0.13, 0.05, 0xc6f24e, { glow: true, edge: false, seg: 14 }));
        b.label("Gas main", [-2, -1.0, 9.4], 0); b.label("Service line", [-5.6, -1.0, 3], 0); b.label("Regulator and meter", AT.gasmeter, 1); b.label("Main shut-off", [-5.6, 0.3, -3.7], 1);
        b.label("Furnace", [-3.5, -0.7, -2.4], 2); b.label("Water heater", [-1.8, -0.7, -3.3], 2); b.label("Range", [3.2, Y1 + 0.97, -3.6], 2); b.label("Fireplace", [-4.72, Y1 + 0.5, 2.1], 2);
        b.label("Air for the flame", [-2.9, -1.5, -2.0], 3); b.label("Exhaust up the chimney", [-2.4, 4, -0.2], 3); b.label("CO alarm on every level", [0, Y1 + 2.6, 0.9], 4);
        b.label("Gas meter", AT.gasmeter, 0, { key: true }); b.label("Furnace", [-3.5, -0.7, -2.4], 0, { key: true }); b.label("Range", [3.2, Y1 + 0.97, -3.6], 0, { key: true }); b.label("Fireplace", [-4.72, Y1 + 0.5, 2.1], 0, { key: true, go: "fireplace" });
      }
    }
  ]
};
