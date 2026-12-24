// Cooling and ventilation.
import { AT, YB, Y1, Y2, Y3, YT, roofY, KIND, ductwork, cabinet, outdoorUnit, condensate, HEADS, ductlessHeads } from "./common.js";

const WIDE = { at: [0, 1.6, 0], dist: 22, az: 0.62, el: 0.36 };

export const COOLING = {
  id: "cooling", name: "Cooling", group: "Comfort", pick: "Cooling type",
  icon: "M12 2v20M4.2 6.5l15.6 11M19.8 6.5 4.2 17.5M12 6l-2-2M12 6l2-2M12 18l-2 2M12 18l2 2",
  summary: "Cooling does not add cold. It picks heat up indoors and carries it outside, using the same refrigerant loop as a heat pump.",
  variants: [
    {
      id: "central-ac", name: "Central air conditioner",
      blurb: "A central air conditioner adds a cold coil on top of the furnace and a condensing unit outdoors. It uses the furnace's blower and ducts to move the air.",
      facts: [["Uses", "Electricity"], ["Efficiency", "Rated in SEER2; a higher number uses less power"], ["Shares", "The furnace blower, filter and ducts"], ["Also heats", "No"], ["Typical life", "About 15 years"]],
      steps: [
        { t: "Warm house air is pulled back", d: "The furnace blower draws warm room air through the return grilles and the filter, the same path it takes in winter.", at: [-1.6, 0.6, -0.6], dist: 11, az: 0.2 },
        { inside: true, t: "The cold coil absorbs heat and moisture", d: "Cold liquid refrigerant boils inside the coil above the furnace, soaking up heat from the air passing over it. Water vapour in that air condenses on the coil and drains away, which is why air conditioning also dries the house.", at: [-3.6, -0.5, -2.3], dist: 6, az: 0.4 },
        { inside: true, t: "The outdoor unit gets rid of the heat", d: "The refrigerant, now a gas carrying the house's heat, runs outside. The compressor squeezes it hot, and the outdoor coil and fan release that heat to the outdoor air.", at: AT.outdoor, dist: 8, az: -0.7 },
        { t: "Cool, drier air goes to the rooms", d: "The blower sends the cooled air through the same supply ducts. A ten-degree drop between return and supply air is typical.", ...WIDE },
        { t: "Why upstairs stays warmer", d: "Cold air is heavy and settles downstairs, while the sun heats the roof above. Ducts sized for heating often carry too little air upstairs for cooling. Partly closing basement registers in summer sends more of it up.", at: [0, Y2 + 1, 0], dist: 16, az: 0.62, el: 0.3 }
      ],
      watch: ["Ice on the indoor coil or the copper lines (low airflow or low refrigerant)", "Water at the base of the furnace (a blocked condensate drain)", "An outdoor coil clogged with cottonwood fluff, leaves or grass", "Warm air from the registers while the outdoor unit runs"],
      build(b) {
        cabinet(b, { type: "gas", coil: true, st: { fire: false, air: 3 } });
        outdoorUnit(b, { st: 2, lines: 2, liquid: 1, mode: "cool" });
        condensate(b, 1);
        b.glow([-3.5, -0.47, -2.01], [0.5, 0.3, 0.012], 0x2d6f8f);
        ductwork(b, { kind: "cool", sup: 3, ret: 0 });
        b.label("Return grille", AT.mainhall, 0); b.label("Filter", AT.filter, 0); b.label("Cold coil", [-3.5, -0.47, -2.02], 1); b.label("Liquid refrigerant in", [-4.4, 0.39, -2.4], 1); b.label("Condensate drain", [-2.9, YB, -1.8], 1);
        b.label("Heat leaves here", [-5.95, 1.6, -2.6], 2); b.label("Compressor and outdoor coil", [-5.95, 0.6, -2.1], 2); b.label("Cooled supply air", [1.5, YT, -2.4], 3); b.label("Warmest rooms", [3, Y2 + 0.9, 2.5], 4);
        b.label("Outdoor unit", [-5.95, 1.1, -2.6], 0, { key: true, go: "aircon" }); b.label("Coil on the furnace", [-3.5, -0.3, -2.4], 0, { key: true, go: "aircon" });
      }
    },
    {
      id: "hp-cool", name: "Heat pump · cooling mode",
      blurb: "A heat pump cools exactly the way an air conditioner does. The only difference is a reversing valve, which lets the same equipment run the loop the other way in winter.",
      facts: [["Uses", "Electricity"], ["Efficiency", "Rated in SEER2 for cooling"], ["Shares", "Its own air handler and the ducts"], ["Also heats", "Yes"], ["Typical life", "About 15 years"]],
      steps: [
        { t: "A valve swaps the two coils", d: "In summer the reversing valve sends the refrigerant the opposite way round the loop. The indoor coil becomes the cold one and the outdoor coil becomes the hot one.", at: AT.outdoor, dist: 7, az: -0.4 },
        { inside: true, t: "The indoor coil absorbs heat", d: "Refrigerant boils in the indoor coil and takes heat and moisture out of the house air.", at: [-3.6, -0.5, -2.3], dist: 6, az: 0.4 },
        { inside: true, t: "The outdoor unit rejects it", d: "The compressor raises the refrigerant's temperature above the outdoor air, and the outdoor coil gives the heat away.", at: AT.outdoor, dist: 8, az: -0.7 },
        { t: "Cool air through the ducts", d: "The air handler delivers cooled air to every room, and return air comes back through the filter.", ...WIDE }
      ],
      watch: ["A unit stuck in one mode (a failed reversing valve)", "Ice on the lines in summer", "Water at the air handler (a blocked condensate drain)", "Grass and fluff on the outdoor coil"],
      build(b) {
        cabinet(b, { type: "ah", coil: true, st: { air: 3 } });
        outdoorUnit(b, { st: 2, lines: 2, liquid: 1, mode: "cool" });
        condensate(b, 1);
        b.box([-5.95, 0.82, -2.11], [0.22, 0.12, 0.02], 0x7a5a8f, { glow: true });
        ductwork(b, { kind: "cool", sup: 3, ret: 3 });
        b.label("Reversing valve", [-5.95, 0.82, -2.1], 0); b.label("Cold coil", [-3.5, -0.47, -2.02], 1); b.label("Condensate drain", [-2.9, YB, -1.8], 1); b.label("Heat leaves here", [-5.95, 1.6, -2.6], 2); b.label("Cooled supply air", [1.5, YT, -2.4], 3);
        b.label("Outdoor unit", [-5.95, 1.1, -2.6], 0, { key: true }); b.label("Air handler and coil", [-3.5, -0.3, -2.4], 0, { key: true });
      }
    },
    {
      id: "ductless-cool", name: "Ductless mini-split",
      blurb: "Each wall-mounted head cools the room it is in. There are no ducts to lose cooling along the way, and rooms that are not in use can be left off.",
      facts: [["Uses", "Electricity"], ["Efficiency", "Among the highest SEER2 ratings"], ["Shares", "Nothing: no ducts needed"], ["Also heats", "Yes"], ["Typical life", "About 15 years"]],
      steps: [
        { t: "The head pulls in warm room air", d: "A fan in each head draws room air in at the top and across a cold coil.", at: [-3.6, Y1 + 1.9, 0.6], dist: 9, az: 0.5 },
        { t: "Heat and water leave through the wall", d: "Refrigerant carries the heat out through small copper lines. Water that condenses on the coil runs outside through a drain hose.", at: [-5.1, 3.4, -0.8], dist: 15, az: -1.0, el: 0.2 },
        { t: "The outdoor unit rejects the heat", d: "One outdoor unit serves every head, and its compressor slows down or speeds up to match however many are running.", at: AT.outdoor, dist: 8, az: -0.7 },
        { t: "Each room sets its own temperature", d: "Every head has its own remote. Cooling only reaches rooms with a head, or rooms open to one.", at: [0, 3, 0], dist: 23, az: 0.62, el: 0.36 }
      ],
      watch: ["Water dripping down the inside wall (a blocked or badly sloped drain hose)", "Musty smell from a head (the coil and filters need cleaning)", "Rooms without a head staying hot"],
      build(b) {
        outdoorUnit(b, { st: 2, lines: null, mode: "cool" });
        ductlessHeads(b, { mode: "cool", lines: 1, air: 0 });
        HEADS.forEach(([x, y, z]) => { b.pipe("melt", [[-4.98, y - 0.16, z + 0.3], [-5.2, y - 0.3, z + 0.3], [-5.2, 0.15, z + 0.3]], { r: 0.012, st: 1, speed: 0.4 }); });
        b.label("Indoor head", HEADS[0], 0); b.label("Cooled air", [-3.2, Y1 + 1.7, 0.6], 0); b.label("Refrigerant lines", [-5.12, 3.4, -2.6], 1); b.label("Condensate hose", [-5.2, 1.6, 0.9], 1); b.label("Heat leaves here", [-5.95, 1.6, -2.6], 2);
        b.label("Outdoor unit", [-5.95, 1.1, -2.6], 0, { key: true }); b.label("Indoor heads", HEADS[1], 0, { key: true });
      }
    }
  ]
};

/* ------------------------------------------------------------------ ventilation */
// the box, its four ducts and the points it serves; shared by the HRV and the ERV
function recoveryVentilator(b) {
  b.box([-0.9, -0.35, -2.9], [0.9, 0.55, 0.5], 0x2f3a44);
  b.glow([-0.9, -0.35, -2.64], [0.42, 0.42, 0.012], 0x24505a); b.line([[-1.11, -0.56, -2.63], [-0.69, -0.14, -2.63]], 0x7df9c0); b.line([[-1.11, -0.14, -2.63], [-0.69, -0.56, -2.63]], 0xc9a27a);
  // stale air collected from the bathroom and the kitchen ceiling, down to the unit
  b.pipe("stale", [[3.0, Y3 - 0.1, -2.6], [1.0, Y3 - 0.1, -2.6], [1.0, 0.08, -2.6], [-1.15, 0.08, -2.78], [-1.15, -0.08, -2.78]], { r: 0.07, st: 0, speed: 0.7 });
  b.pipe("stale", [[1.0, Y2 - 0.12, -1.3], [1.0, Y2 - 0.12, -2.6]], { r: 0.06, st: 0, speed: 0.7 });
  b.glow([3.0, Y3 - 0.04, -2.6], [0.3, 0.02, 0.3], KIND.stale.c); b.glow([1.0, Y2 - 0.04, -1.3], [0.3, 0.02, 0.3], KIND.stale.c);
  b.emit("stale", { at: [3.0, Y3 - 1.2, -2.6], dir: [0, 1, 0], len: 1.1, spread: 0.3, n: 12, st: 0, speed: 0.35 });
  b.emit("stale", { at: [1.0, Y2 - 1.2, -1.3], dir: [0, 1, 0], len: 1.1, spread: 0.3, n: 10, st: 0, speed: 0.35 });
  // fresh air in from the back wall
  b.pipe("fresh", [[0.3, 0.42, -4.3], [0.3, 0.42, -3.1], [0.3, -0.2, -3.1], [-0.45, -0.2, -3.1]], { r: 0.07, st: 1, speed: 0.7 });
  b.box([0.3, 0.42, -4.2], [0.3, 0.26, 0.14], 0x59636e);
  b.emit("fresh", { at: [0.3, 0.8, -5.6], dir: [0, -0.3, 1], len: 1.3, spread: 0.25, n: 12, st: 1, speed: 0.4 });
  // fresh air on to the furnace return, stale air out through a second hood well away from the intake
  b.pipe("fresh", [[-1.35, -0.5, -2.8], [-1.6, -0.5, -2.8], [-1.6, -0.5, -1.3], [-1.6, YT - 0.1, -1.3]], { r: 0.07, st: 3, speed: 0.7, to: "supply" });
  // inside the box: the core, set on its corner, and the two streams crossing through it without mixing
  b.box([-0.9, -0.35, -2.9], [0.33, 0.33, 0.42], 0x5c7a86, { rot: [0, 0, Math.PI / 4], edge: 0x9fd8ff });
  b.pipe("fresh", [[-0.47, -0.2, -3.08], [-0.66, -0.2, -2.9], [-1.14, -0.5, -2.9], [-1.33, -0.5, -2.82]], { r: 0.05, st: 2, speed: 0.7, to: "supply", legend: false });
  b.pipe("stale", [[-1.15, -0.1, -2.8], [-1.14, -0.2, -2.9], [-0.66, -0.5, -2.9], [-0.47, -0.5, -2.82]], { r: 0.05, st: 2, speed: 0.7, to: "pvc", legend: false });
  b.fan([-0.6, -0.5, -2.86], 0.09, "x", 14); b.fan([-1.2, -0.5, -2.86], 0.09, "x", 14);
  b.pipe("stale", [[-0.45, -0.5, -2.8], [2.9, -0.5, -2.8], [2.9, 0.42, -2.8], [2.9, 0.42, -4.3]], { r: 0.07, st: 4, speed: 0.7, to: "pvc" });
  b.box([2.9, 0.42, -4.2], [0.3, 0.26, 0.14], 0x59636e);
  b.emit("pvc", { at: [2.9, 0.42, -4.35], dir: [0, 0.4, -1], len: 1.4, spread: 0.25, n: 12, st: 4, speed: 0.4, size: 1.2 });
  b.pipe("drain", [[-0.9, -0.62, -2.9], [-0.9, -2.24, -2.9], [-2.8, -2.24, -1.9]], { r: 0.014, st: 4, speed: 0.3 });
  b.cyl([-2.9, YB + 0.01, -1.8], 0.1, 0.02, 0x59636e);
  cabinet(b, { type: "gas" }); ductwork(b, { kind: "fresh", sup: 3, ret: 3, puffs: true });
}
const HRV_STEPS = (core) => [
  { t: "Stale air is collected where it is made", d: "Grilles in the bathrooms and near the kitchen pull out the dampest, most used air in the house and duct it down to the ventilator.", at: [2, Y2 + 1.2, -2.2], dist: 13, az: 0.9, el: 0.3 },
  { t: "Fresh air is drawn in from outside", d: "A second, separate fan pulls outdoor air in through a hood on the wall and a filter.", at: [0.3, 0.2, -4.0], dist: 8, az: 2.6 },
  { inside: true, t: "The core trades heat, not air", d: core, at: [-0.9, -0.35, -2.7], dist: 5.5, az: 0.3 },
  { t: "Fresh air is spread through the ducts", d: "The tempered fresh air feeds into the furnace return, and the furnace fan carries it to every room. Some houses give the ventilator its own small ducts to the bedrooms instead.", at: [0, 1.6, 0], dist: 22, az: 0.62, el: 0.36 },
  { t: "Stale air leaves, already cooled", d: "The exhaust goes out through a second hood, kept about two metres from the intake so the two streams do not mix. Water wrung out of the outgoing air drains away, and in deep cold the unit pauses now and then to defrost its core.", at: [2.9, 0.2, -4.0], dist: 8, az: 2.4 }
];

export const VENTILATION = {
  id: "ventilation", name: "Ventilation", group: "Comfort", pick: "Ventilation type",
  icon: "M3 8h10a3 3 0 1 0-3-3M3 12h15a3 3 0 1 1-3 3M3 16h7a2.5 2.5 0 1 1-2.5 2.5",
  summary: "A tight house keeps heat in, and keeps moisture, cooking fumes and stale air in with it. Ventilation swaps indoor air for outdoor air on purpose, instead of leaving it to leaks.",
  variants: [
    {
      id: "hrv", name: "HRV · heat recovery ventilator",
      blurb: "Two small fans run all the time: one brings fresh air in, the other sends stale air out. The two streams pass through a core where the outgoing air warms the incoming air, so most of the heat stays in the house.",
      facts: [["Heat kept", "About 60–85% of the heat in the outgoing air"], ["Moisture", "Leaves with the stale air, so it dries the house in winter"], ["Runs", "Continuously, at low speed"], ["Upkeep", "Rinse the filters every 2–3 months, clean the core yearly"], ["Typical life", "15–20 years"]],
      steps: HRV_STEPS("Inside the core, the two streams pass in thin alternating channels separated by plates. Heat moves through the plates from the warm outgoing air to the cold incoming air. The air itself never mixes."),
      watch: ["Windows that stay wet in winter (the unit is off, undersized or clogged)", "Filters nobody has rinsed in a year", "Outdoor hoods blocked by snow, lint or a wasp nest", "A unit that was switched off because it felt drafty"],
      build(b) {
        recoveryVentilator(b);
        b.label("Bathroom exhaust grille", [3.0, Y3 - 0.1, -2.6], 0); b.label("Kitchen-area grille", [1.0, Y2 - 0.12, -1.3], 0); b.label("Fresh air hood", [0.3, 0.42, -4.3], 1); b.label("Heat-exchange core", [-0.9, -0.35, -2.64], 2);
        b.label("Into the furnace return", [-1.6, YT, -1.3], 3); b.label("Exhaust hood", [2.9, 0.42, -4.3], 4); b.label("Condensate drain", [-0.9, -1.4, -2.9], 4);
        b.label("HRV", [-0.9, -0.08, -2.9], 0, { key: true }); b.label("Fresh air in", [0.3, 0.42, -4.3], 0, { key: true }); b.label("Stale air out", [2.9, 0.42, -4.3], 0, { key: true });
      }
    },
    {
      id: "erv", name: "ERV · energy recovery ventilator",
      blurb: "An ERV does everything an HRV does, and its core also lets some water vapour cross between the two air streams. In a dry prairie winter that keeps some humidity indoors, and in humid summer weather it keeps some out.",
      facts: [["Heat kept", "About 60–80%"], ["Moisture", "Part of it is passed back to the incoming air"], ["Runs", "Continuously, at low speed"], ["Upkeep", "Rinse the filters every 2–3 months; follow the maker's advice for the core"], ["Typical life", "15–20 years"]],
      steps: HRV_STEPS("The core's plates are made of a membrane that passes heat and water vapour, but not air. In winter, warmth and some moisture move from the outgoing air into the dry incoming air, so the house does not dry out as fast."),
      watch: ["A house that is already too humid in winter may do better with an HRV", "Filters nobody has rinsed in a year", "Outdoor hoods blocked by snow or lint", "A core washed in a way the maker does not allow (some membranes cannot be soaked)"],
      build(b) {
        recoveryVentilator(b);
        b.emit("melt", { at: [-0.9, -0.35, -2.6], dir: [0, 0, 0.01], len: 0.1, spread: 0.2, n: 14, st: 2, speed: 0.3, size: 0.6, legend: false });
        b.label("Bathroom exhaust grille", [3.0, Y3 - 0.1, -2.6], 0); b.label("Fresh air hood", [0.3, 0.42, -4.3], 1); b.label("Core passes heat and moisture", [-0.9, -0.35, -2.64], 2);
        b.label("Into the furnace return", [-1.6, YT, -1.3], 3); b.label("Exhaust hood", [2.9, 0.42, -4.3], 4);
        b.label("ERV", [-0.9, -0.08, -2.9], 0, { key: true }); b.label("Fresh air in", [0.3, 0.42, -4.3], 0, { key: true }); b.label("Stale air out", [2.9, 0.42, -4.3], 0, { key: true });
      }
    },
    {
      id: "exhaust", name: "Exhaust fans only",
      blurb: "Many older houses have no ventilator. Bathroom fans, the range hood and the dryer push air out, and replacement air finds its own way in through gaps, an open window or a simple fresh-air duct.",
      facts: [["Heat kept", "None: the warm air is simply thrown away"], ["Moisture", "Removed only while a fan is running"], ["Runs", "When someone switches a fan on"], ["Upkeep", "Clean fan grilles and the dryer vent"], ["Typical life", "Fans 10–15 years"]],
      steps: [
        { t: "Fans push stale air out", d: "A bathroom fan, the range hood and the dryer each send indoor air outside through their own duct. A bath fan should run for 20 minutes after a shower to clear the moisture.", at: [3, Y2 + 0.8, -2.8], dist: 14, az: 0.9, el: 0.3 },
        { t: "Replacement air has to come from somewhere", d: "Every litre pushed out is replaced by a litre pulled in. With no planned inlet, it comes through gaps around windows, the sill plate and the attic hatch: cold, unfiltered, and wherever the leaks happen to be.", at: [0, 2.5, 2], dist: 22, az: 0.3, el: 0.3 },
        { t: "A fresh-air duct gives it a path", d: "Many houses have a duct from outdoors into the furnace return. When the furnace fan runs, it draws in outside air, mixes it with house air and warms it before it reaches the rooms.", at: [-3.6, 0.2, -1.0], dist: 9, az: -0.4 },
        { t: "The risk: pulling exhaust back in", d: "Several fans running at once can lower the pressure in the house enough to pull flue gases back down the chimney of an older furnace or water heater. Sealed-combustion appliances are not affected.", at: [-2.4, 0.5, -1.6], dist: 10, az: 0.5 }
      ],
      watch: ["Bath fans that vent into the attic instead of outdoors", "A fan that is running but cannot hold a tissue to its grille", "Lint packed into the dryer vent or its outside flap", "Soot or scorching at a water heater's draft hood"],
      build(b) {
        cabinet(b, { type: "gas" });
        const ry = roofY(-2.6);
        b.box([3.0, Y3 - 0.12, -2.6], [0.34, 0.2, 0.34], 0x4a525d); b.fan([3.0, Y3 - 0.24, -2.6], 0.13, "y", 14);
        b.pipe("stale", [[3.0, Y3, -2.6], [3.0, Y3 + 0.35, -2.6], [3.0, ry + 0.05, -2.6]], { r: 0.06, st: 0, speed: 0.8 });
        b.emit("stale", { at: [3.0, ry + 0.1, -2.6], dir: [0.2, 1, 0], len: 1.2, spread: 0.2, n: 10, st: 0, speed: 0.4 });
        b.emit("stale", { at: [3.0, Y3 - 1.3, -2.6], dir: [0, 1, 0], len: 1.0, spread: 0.3, n: 10, st: 0, speed: 0.35 });
        b.box([3.2, Y1 + 1.95, -3.6], [0.7, 0.14, 0.5], 0x4a525d);
        b.pipe("stale", [[3.2, Y1 + 2.0, -3.6], [3.2, Y1 + 2.35, -3.6], [3.2, Y1 + 2.35, -4.3]], { r: 0.07, st: 0, speed: 0.8 });
        b.emit("stale", { at: [3.2, Y1 + 1.0, -3.5], dir: [0, 1, 0], len: 0.9, spread: 0.2, n: 8, st: 0, speed: 0.4 });
        b.pipe("stale", [[4.4, YB + 0.6, -3.9], [4.4, 0.42, -3.9], [4.4, 0.42, -4.3]], { r: 0.06, st: 0, speed: 0.8 });
        [[3.2, Y1 + 2.35, -4.3], [4.4, 0.42, -4.3]].forEach((p) => b.emit("stale", { at: p, dir: [0, 0.3, -1], len: 1.0, spread: 0.2, n: 8, st: 0, speed: 0.4 }));
        // air leaking in around windows and the sill
        [[-3, Y1 + 1.5, 4.7, 0, 0, -1], [3.6, Y1 + 1.5, 4.7, 0, 0, -1], [-3, Y2 + 1.5, 4.7, 0, 0, -1], [5.7, Y1 + 1.5, -1.6, -1, 0, 0], [-5.7, Y2 + 1.5, 0.6, 1, 0, 0], [0, Y1 - 0.15, 4.7, 0, 0, -1], [-5.7, Y1 - 0.15, 1, 1, 0, 0]].forEach(([x, y, z, dx, dy, dz]) => b.emit("fresh", { at: [x, y, z], dir: [dx, dy, dz], len: 1.5, spread: 0.12, n: 8, st: 1, speed: 0.3, size: 0.9, area: [dx ? 0 : 1.4, 0.2, dz ? 0 : 1.4] }));
        b.pipe("fresh", [[-5.3, 0.42, -0.8], [-2.2, 0.42, -0.8], [-2.2, YT + 0.1, -1.2]], { r: 0.07, st: 2, speed: 0.6 });
        b.box([-5.12, 0.42, -0.8], [0.14, 0.26, 0.3], 0x59636e);
        ductwork(b, { kind: "fresh", sup: 2, ret: 2, puffs: false });
        // an older water heater and its flue: where back-drafting shows up
        b.cyl([-1.8, -1.45, -3.3], 0.3, 1.5, 0xb9beba, { seg: 20 });
        b.pipe("flue", [[-2.4, roofY(0.2) + 0.9, -0.2], [-2.4, -0.1, -0.2], [-1.8, -0.1, -3.3], [-1.8, -0.6, -3.3]], { r: 0.07, st: 3, speed: 0.5 });
        b.emit("flue", { at: [-1.8, -0.62, -3.3], dir: [0.4, -0.2, 1], len: 0.9, spread: 0.25, n: 12, st: 3, speed: 0.3, size: 1.2 });
        b.label("Bath fan", [3.0, Y3 - 0.12, -2.6], 0); b.label("Range hood", [3.2, Y1 + 1.95, -3.6], 0); b.label("Dryer vent", [4.4, 0.42, -4.3], 0);
        b.label("Leaks around windows", [-3, Y1 + 1.5, 4.0], 1); b.label("Leaks at the sill", [0, Y1 - 0.15, 4.0], 1); b.label("Fresh-air duct to the return", [-3.8, 0.42, -0.8], 2);
        b.label("Flue gas pulled back down", [-2.4, 2.5, -0.2], 3); b.label("Spilling at the draft hood", [-1.8, -0.6, -3.3], 3);
        b.label("Bath fan", [3.0, Y3 - 0.12, -2.6], 0, { key: true }); b.label("Range hood", [3.2, Y1 + 1.95, -3.6], 0, { key: true });
      }
    }
  ]
};
