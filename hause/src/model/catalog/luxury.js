// Comfort and luxury: the things people add to a house once the basics work. Each one draws on a system that is
// already there (the panel, the boiler, the gas line, the water supply), which is the point of showing them here.
// Also a combi boiler for the heating list.
import { AT, X0, X1, Z0, Z1, YB, Y1, Y2, Y3, YT, roofY, TONE, KIND, panel, fromPanel, PANEL_TOP, waterLines, gasLine, tankBody } from "./common.js";
import { HEATING, boiler, radiators, serpentine } from "./heating.js";

/* ------------------------------------------------------------------ combi boiler */
HEATING.variants.push({
  id: "combi", name: "Combi boiler (heat and hot water)",
  blurb: "One wall-hung condensing boiler does two jobs: it heats water for the radiators, and it heats the taps' water on demand as it flows through, like a tankless heater. There is no separate water heater and no tank.",
  facts: [["Fuel", "Natural gas"], ["Efficiency", "About 90–95% AFUE"], ["Moves heat by", "Hot water in pipes"], ["Also cools", "No"], ["Typical life", "15–20 years"], ["Hot water", "On demand; priority over heating while a tap runs"]],
  steps: [
    { inside: true, t: "One burner, two circuits", d: "Inside the boiler is one gas burner and one main heat exchanger. A diverter valve decides where the heat goes: round the heating loop to the radiators, or to a small plate heat exchanger that warms tap water.", at: [-3.5, -0.9, -3.6], dist: 6, az: 0.4 },
    { t: "Heating: water round the radiators", d: "When the thermostat calls, the pump sends heated water out through the supply main to every radiator, and the cooled water returns to be heated again. It is a sealed loop; the same water goes round for years.", at: [0, 1.2, 1], dist: 20, az: 0.62, el: 0.4 },
    { inside: true, t: "A tap opens: hot water takes priority", d: "As soon as a hot tap opens, a flow sensor swings the diverter valve. The heating pauses for a few minutes and the full burner goes to the tap water passing through the plate heat exchanger. Nobody notices the radiators cooling for that long.", at: [-3.3, -0.8, -3.5], dist: 5.5, az: 0.3 },
    { t: "Hot water to the fixtures", d: "The water leaves the boiler hot and runs to the taps like any other system. There is no tank to run out, but there is a limit on how many taps it can serve at once, worst in winter when the incoming water is near freezing.", at: [1.5, 2.2, -2.5], dist: 20, az: 0.9, el: 0.3 },
    { t: "Sealed venting, and a condensate drain", d: "Air comes in and cool exhaust goes out through a plastic pipe in the wall. As in a condensing furnace, the exhaust makes water, which drains to the floor drain.", at: [-3.5, 0.2, -4.2], dist: 8, az: 2.8 }
  ],
  watch: ["Hot water that turns lukewarm when two taps run (the unit is at its limit)", "Boiler pressure that keeps dropping (a leak in the heating loop)", "Error codes on the display: note them for the technician", "A frozen or blocked condensate drain in deep cold"],
  build(b) {
    boiler(b, 1); gasLine(b, 0, { furnace: false });
    b.pipe("gas", [[-3.95, 0.45, -3.7], [-3.75, 0.45, -3.7], [-3.75, -0.5, -3.75]], { r: 0.035, st: 0, speed: 0.5 });
    b.box([-3.25, -0.82, -3.66], [0.14, 0.22, 0.14], 0x5c7a86, { edge: 0x9fd8ff }); b.glow([-3.38, -1.1, -3.55], [0.08, 0.08, 0.06], 0xc6f24e);
    radiators(b, { sup: 1, ret: 1, emitSt: 1 });
    waterLines(b, { cold: 2, hot: 3, street: false, hose: false, toTank: false });
    b.pipe("cold", [[-0.8, 0.32, -3.0], [-0.8, 0.1, -3.0], [-3.15, 0.1, -3.4], [-3.15, -0.95, -3.6]], { r: 0.026, st: 2, speed: 0.6 });
    b.pipe("hot", [[-3.3, -0.7, -3.55], [-2.4, -0.7, -3.4], [-1.94, -0.7, -3.3]], { r: 0.026, st: 2, speed: 0.6 });
    b.pipe("pvc", [[-3.6, -0.5, -3.8], [-3.6, 0.42, -3.8], [-3.6, 0.42, -4.3]], { r: 0.05, st: 4, speed: 0.6 });
    b.emit("pvc", { at: [-3.6, 0.42, -4.35], dir: [0, 0.4, -1], len: 1.1, spread: 0.2, n: 10, st: 4, speed: 0.4, size: 1.2 });
    b.pipe("melt", [[-3.5, -1.42, -3.6], [-3.4, -2.24, -3.0], [-2.9, -2.24, -1.8]], { r: 0.012, st: 4, speed: 0.3 }); b.cyl([-2.9, YB + 0.01, -1.8], 0.1, 0.02, 0x59636e);
    b.label("Combi boiler", [-3.5, -0.5, -3.72], 0); b.label("Burner and main heat exchanger", [-3.5, -1.05, -3.51], 0); b.label("Radiator", [-3, Y1 + 0.75, 3.7], 1); b.label("Supply main", [-4.6, 0.42, 0], 1);
    b.label("Plate heat exchanger for tap water", [-3.25, -0.82, -3.66], 2); b.label("Diverter valve", [-3.38, -1.1, -3.55], 2); b.label("Hot to the kitchen", AT.kitchen, 3); b.label("Bathroom", AT.bath, 3); b.label("Vent through the wall", [-3.6, 0.42, -4.3], 4);
    b.label("Combi boiler", [-3.5, -0.5, -3.72], 0, { key: true }); b.label("Radiators", [3, Y2 + 0.75, 3.7], 0, { key: true }); b.label("Hot water, no tank", [2.18, Y1 + 1.6, -3.84], 0, { key: true });
  }
});

/* ------------------------------------------------------------------ comfort and luxury */
const BATH = [1.3, 3.3, -3.0, -0.6]; // the upstairs bathroom floor, clear of the tub and vanity
export const LUXURY = {
  id: "luxury", name: "Comfort and luxury", group: "Extras", pick: "Feature",
  icon: "M12 3l2.6 5.3 5.9.9-4.3 4.1 1 5.8L12 16.4 6.8 19.1l1-5.8L3.5 9.2l5.9-.9z",
  summary: "The things people add once the house works: warm floors, a driveway that clears itself, a hot tub, a sauna, a fireplace, a house that watches for leaks. Each one leans on a system the house already has, which is what decides whether it is a simple add or a project.",
  care: ["Keep the manual and the installer's details for each feature with the house's other records", "Have the gas fireplace serviced every year, like the furnace", "Test the hot tub's ground-fault breaker monthly with its test button", "Check the snowmelt system's glycol strength each autumn", "Replace leak-sensor batteries yearly, and test the shutoff valve twice a year"],
  ask: ["What does this need from my panel, my boiler or my gas line, and is there room?", "Does this need a permit and an inspection?", "What does it cost to run for a season at my rates?", "What maintenance does the warranty require?", "Where will the controls, disconnects and shutoffs be?"],
  variants: [
    {
      id: "heated-floor", name: "Heated bathroom floor",
      blurb: "A thin electric mat or cable laid under the tile turns a cold bathroom floor into the warmest surface in the house. It is for comfort more than heating: the room's main heat still comes from the furnace or a radiator.",
      facts: [["Uses", "Electricity, about 10–15 W per square foot"], ["Installed", "In the thin-set under tile or stone"], ["Control", "A thermostat that reads a sensor in the floor"], ["Protection", "A ground-fault breaker or thermostat"], ["Typical life", "As long as the floor; it cannot be repaired without lifting tile"]],
      steps: [
        { t: "A circuit from the panel", d: "A small floor usually runs on its own 120 or 240 volt circuit. It is a wet location, so the circuit is protected by a ground-fault device, often built into the thermostat.", at: [2.5, 2.2, -1], dist: 18, az: 1.1, el: 0.35 },
        { t: "The mat goes under the tile", d: "Fine heating cable, on a mesh or in grooved membrane, is laid out across the open floor, avoiding where the vanity and toilet will sit. It is set in the tile adhesive, millimetres under the surface.", at: [2.3, Y2, -1.8], dist: 7.5, az: 0.6, el: 0.75 },
        { t: "A sensor in the floor", d: "A temperature probe is set between two runs of cable. The thermostat on the wall reads the floor, not the air, and keeps the tile at the set temperature. Many are programmed to warm the floor before the morning rush.", at: [1.6, Y2 + 1.3, -0.4], dist: 6.5, az: 0.4, el: 0.3 },
        { t: "Warmth from below", d: "The floor warms your feet directly and the room slowly. A tiled bathroom is where people feel the difference most, because tile under bare feet feels far colder than it is.", at: [2.3, Y2 + 0.6, -1.8], dist: 9, az: 0.6, el: 0.4 },
        { t: "Test it before the tile goes on", d: "Once tiled over, the cable cannot be reached. Installers test its resistance when it comes out of the box, after it is laid, and after the tile is set. A damaged cable caught early costs nothing; caught late, it costs the floor.", at: [2.3, Y2, -1.8], dist: 8, az: 0.9, el: 0.6, st: 1 }
      ],
      watch: ["A floor that stays cold: check the ground-fault device has not tripped", "A thermostat with no floor sensor reading", "New tile being laid without the cable being tested first"],
      build(b) {
        panel(b);
        b.wire("wire", [...fromPanel(4.93, 0.3, 0.42).slice(0, 3), [4.93, 0.42, 0.3], [4.93, Y2 - 0.1, 0.3], [1.1, Y2 - 0.1, 0.3], [1.1, Y2 + 1.25, -0.35]], { st: 0 });
        b.box([1.1, Y2 + 1.3, -0.35], [0.05, 0.2, 0.16], 0xd9dcd6); b.glow([1.13, Y2 + 1.32, -0.35], [0.012, 0.08, 0.1], KIND.ctrl.c);
        const loop = serpentine(BATH[0], BATH[1], BATH[2], BATH[3], Y2 + 0.015, 0.22);
        b.wire("wire", [[1.1, Y2 + 1.2, -0.35], [1.1, Y2 + 0.02, -0.4], [BATH[0], Y2 + 0.015, -0.5], ...loop], { st: 1, r: 0.012, speed: 0.9 });
        b.heat([BATH[0], Y2 + 0.02, BATH[2]], [BATH[1], Y2 + 0.02, BATH[2]], [BATH[1], Y2 + 0.02, BATH[3]], [BATH[0], Y2 + 0.02, BATH[3]], 0.86, { gain: 0.75 });
        b.wire("ctrl", [[1.12, Y2 + 1.2, -0.38], [1.12, Y2 + 0.02, -0.9], [1.9, Y2 + 0.02, -1.3]], { st: 2 }); b.glow([1.9, Y2 + 0.03, -1.3], [0.06, 0.03, 0.06], KIND.ctrl.c);
        b.emit("supply", { at: [2.3, Y2 + 0.1, -1.8], dir: [0, 1, 0], len: 1.4, spread: 0.05, n: 34, st: 3, speed: 0.14, size: 1.0, area: [2, 0, 2.4] });
        b.label("Circuit from the panel", [4.93, 2, 0.3], 0); b.label("Heating cable under the tile", [2.3, Y2, -2.4], 1); b.label("Floor sensor", [1.9, Y2 + 0.03, -1.3], 2); b.label("Thermostat", [1.1, Y2 + 1.45, -0.35], 2); b.label("Warm tile", [2.8, Y2 + 0.6, -1.2], 3);
        b.label("Heated floor", [2.3, Y2, -2.4], 0, { key: true }); b.label("Thermostat", [1.1, Y2 + 1.45, -0.35], 0, { key: true });
      }
    },
    {
      id: "snowmelt", name: "Snowmelt driveway",
      blurb: "Loops of tubing in the driveway slab carry warm antifreeze from a boiler. When a sensor sees snow, the system starts, and the driveway melts itself clear. It is the hydronic floor idea, turned outward.",
      facts: [["Heat source", "A boiler, often a dedicated one"], ["Fluid", "A water and glycol mix that will not freeze"], ["Control", "A sensor that detects both moisture and cold"], ["Running cost", "Significant: it heats outdoors"], ["Best installed", "When the driveway is poured; it cannot be added to an old slab"]],
      steps: [
        { t: "A boiler heats the loop", d: "A boiler warms a separate loop filled with water and glycol, so nothing in the driveway can freeze if the system is off. A heat exchanger keeps that fluid apart from the house's own heating water.", at: [-3.2, -0.9, -3.4], dist: 7, az: 0.4 },
        { t: "Supply and return run out to the slab", d: "Insulated lines leave the house below the frost line and come up under the driveway, the same way a ground loop would.", at: [5.3, -0.8, 2], dist: 12, az: 1.1, el: 0.25 },
        { t: "Tubing in the concrete", d: "The tubing is tied to the reinforcing steel before the concrete is poured, at about the spacing of an in-floor heating system. Insulation under the slab keeps the heat going up, not into the ground.", at: [7.1, 0, 4.8], dist: 12, az: 1.1, el: 0.6 },
        { t: "A sensor watches the sky", d: "A sensor set flush in the driveway detects both moisture and temperature. It starts the system when snow begins to fall in freezing weather, and stops it once the surface is dry.", at: [6.2, 0.05, 6.2], dist: 7, az: 1.0, el: 0.35 },
        { t: "The snow melts from below", d: "The slab is held a few degrees above freezing and melts snow as it lands. Meltwater has to drain somewhere, so the driveway's slope and a drain at its foot matter as much as the heat.", at: [7.1, 0.1, 5], dist: 13, az: 0.9, el: 0.4 }
      ],
      watch: ["Glycol pressure or level warnings on the boiler", "Meltwater refreezing at the bottom of the driveway", "A sensor covered by a mat, salt crust or debris", "Running costs higher than expected: check the idle setting"],
      build(b) {
        boiler(b, 0); gasLine(b, 0, { furnace: false });
        b.box([-2.8, -0.85, -3.75], [0.36, 0.5, 0.2], 0x5c7a86, { edge: 0x9fd8ff });
        const dx0 = 5.9, dx1 = 8.4, dz0 = 1.2, dz1 = 8.2;
        b.box([(dx0 + dx1) / 2, -0.06, (dz0 + dz1) / 2], [dx1 - dx0, 0.12, dz1 - dz0], 0x4a4f55, { wire: true, edge: 0x8f9aa6, lv: 0 });
        b.pipe("hot", [[-2.6, -0.85, -3.7], [-2.6, 0.38, -3.7], [4.6, 0.38, -3.7], [4.6, 0.38, 1.4], [4.6, -0.9, 1.4], [6.0, -0.9, 1.4], [6.0, -0.09, 1.4]], { r: 0.035, st: 1, speed: 0.6 });
        const loop = serpentine(6.1, 8.2, 1.4, 8.0, -0.09, 0.42).map(([x, y, z]) => [x, y, z]);
        b.pipe("hot", loop, { r: 0.024, st: 2, speed: 0.55, to: "warm" });
        const end = loop[loop.length - 1];
        b.pipe("warm", [end, [8.3, -0.09, 8.1], [8.3, -0.95, 8.1], [4.75, -0.95, 1.3], [4.75, 0.3, 1.3], [4.75, 0.3, -3.6], [-2.95, 0.3, -3.6], [-2.95, -0.85, -3.7]], { r: 0.035, st: 1, speed: 0.6 });
        b.glow([6.2, 0.03, 6.2], [0.18, 0.04, 0.18], KIND.ctrl.c); b.wire("ctrl", [[6.2, 0.0, 6.2], [5.4, -0.5, 4], [4.6, 0.42, 1.0], [-2.8, 0.42, -3.2], [-2.8, -0.6, -3.7]], { st: 3 });
        b.emit("snow", { at: [7.1, 4.0, 4.8], dir: [0.05, -1, 0], len: 4.0, spread: 0.08, n: 80, st: 3, speed: 0.45, size: 1.2, area: [3.5, 0, 7.5] });
        b.emit("melt", { at: [7.1, 0.02, 4.8], dir: [0, 0, 1], len: 3.2, spread: 0.05, n: 40, st: 4, speed: 0.18, size: 0.9, area: [2.4, 0, 6.6] });
        b.emit("supply", { at: [7.1, 0.02, 4.8], dir: [0, 1, 0], len: 0.6, spread: 0.08, n: 30, st: 4, speed: 0.2, size: 0.9, area: [2.4, 0, 6.6], legend: false });
        b.label("Boiler", [-3.5, -0.5, -3.72], 0); b.label("Heat exchanger: glycol loop kept separate", [-2.8, -0.6, -3.75], 0); b.label("Supply under the yard, below frost", [5.3, -0.9, 1.4], 1); b.label("Tubing in the driveway slab", [7.6, -0.09, 3], 2);
        b.label("Snow and ice sensor", [6.2, 0.05, 6.2], 3); b.label("Meltwater drains downhill", [7.1, 0.05, 7.6], 4);
        b.label("Snowmelt driveway", [7.6, 0, 3], 0, { key: true }); b.label("Boiler", [-3.5, -0.5, -3.72], 0, { key: true });
      }
    },
    {
      id: "hot-tub", name: "Hot tub",
      blurb: "A hot tub is a large electric heater, a pump and a lot of water a few steps from the house. Most of what makes one safe is the wiring: its own heavy circuit, a ground-fault breaker, and a disconnect you can reach from the tub but not touch from it.",
      facts: [["Circuit", "Usually 40 to 60 amps at 240 V"], ["Protection", "A ground-fault breaker in a disconnect box"], ["Disconnect", "In sight of the tub, at least 1.5 m from the water"], ["Base", "Level, and able to carry several tonnes"], ["Water care", "Test the chemistry weekly; change the water every few months"]],
      steps: [
        { t: "A dedicated 240 volt circuit", d: "The heater and pumps draw as much as an electric range. The tub gets its own breaker in the panel and a cable sized for it, often the first thing that tells you whether a panel has room left.", at: AT.panel, dist: 7, az: 1.0 },
        { t: "A disconnect with a ground-fault breaker", d: "Outside, a box with a ground-fault breaker shuts the tub off in a fraction of a second if current leaks into the water. It has to be close enough to see from the tub, but at least a metre and a half away, so no one in the water can reach it.", at: [-2.5, 0.9, -4.15], dist: 7, az: 2.6, el: 0.2 },
        { t: "The cable runs underground", d: "From the disconnect, the supply runs in buried conduit to the tub's control pack, deep enough not to be hit by a spade.", at: [-2.5, -0.3, -5.2], dist: 8, az: 2.6, el: 0.25 },
        { inside: true, t: "Heater, pump and filter", d: "Under the shell, a pump pulls water through a filter, past an electric heater and back out the jets. A smaller pump or a timed cycle keeps the water moving and filtered between soaks.", at: [-2.5, 0.35, -7], dist: 7, az: 2.4, el: 0.3 },
        { t: "A base that can take the weight", d: "Filled and occupied, a hot tub can weigh several tonnes. It needs a level concrete pad or an engineered deck, not ordinary decking or bare soil that will settle.", at: [-2.5, 0, -7], dist: 9, az: 2.2, el: 0.2, st: 3 },
        { t: "The cover does most of the saving", d: "An insulated, well-fitting cover keeps most of the heat in. In winter a waterlogged or torn cover is the main reason running costs climb.", at: [-2.5, 1.0, -7], dist: 8, az: 2.4, el: 0.45, st: 3 }
      ],
      watch: ["A ground-fault breaker that trips: find out why before resetting it again", "A heavy, waterlogged cover", "Cloudy water or a strong chemical smell (the water chemistry is off)", "A tub on a deck that is starting to sag", "Extension cords to a hot tub, ever"],
      build(b) {
        panel(b);
        b.wire("wire", [...fromPanel(-2.5, -3.9, 0.42).slice(0, 4), [-2.5, 0.42, -4.05], [-2.5, 0.82, -4.12]], { st: 0, r: 0.03 });
        b.box([-2.5, 0.9, -4.12], [0.3, 0.4, 0.12], 0x39424d); b.glow([-2.5, 0.92, -4.19], [0.1, 0.1, 0.01], 0xc6f24e);
        b.wire("wire", [[-2.5, 0.72, -4.15], [-2.5, -0.55, -4.3], [-2.5, -0.55, -5.9], [-2.5, 0.15, -5.95]], { st: 2, r: 0.03 });
        b.box([-2.5, 0.48, -7], [2.2, 0.95, 2.2], 0x2f4a5a, { edge: 0x9fd8ff }); b.box([-2.5, 0.98, -7], [2.24, 0.08, 2.24], 0x5c6672, { edge: 0xc9d0d6 });
        b.heat([-3.5, 0.9, -7.95], [-1.5, 0.9, -7.95], [-1.5, 0.9, -6.05], [-3.5, 0.9, -6.05], 0.75, { gain: 0.8 });
        b.box([-2.5, 0.25, -6.1], [0.6, 0.3, 0.25], 0x39424d); b.cyl([-2.9, 0.25, -6.15], 0.08, 0.2, 0x3f8f5a, { axis: "x" }); b.cyl([-2.1, 0.25, -6.15], 0.05, 0.3, 0xff5a2a, { axis: "x", glow: true, edge: false });
        b.pipe("hot", [[-1.6, 0.6, -6.2], [-1.6, 0.25, -6.2], [-2.9, 0.25, -6.15], [-3.4, 0.25, -6.2], [-3.4, 0.6, -6.2]], { r: 0.03, st: 3, speed: 0.8, to: "warm" });
        b.emit("supply", { at: [-2.5, 1.0, -7], dir: [0, 1, 0], len: 1.4, spread: 0.2, n: 30, st: 3, speed: 0.25, size: 1.3, area: [1.8, 0, 1.8] });
        b.box([-2.5, -0.06, -7], [2.6, 0.12, 2.6], 0x4a4f55, { lv: 0 });
        b.label("Hot tub breaker in the panel", AT.panel, 0); b.label("Disconnect with ground-fault breaker", [-2.5, 1.1, -4.12], 1); b.label("At least 1.5 m from the water", [-2.5, 0.4, -5.2], 1); b.label("Buried conduit", [-2.5, -0.55, -5.2], 2);
        b.label("Pump", [-2.9, 0.25, -6.15], 3); b.label("Heater", [-2.1, 0.25, -6.15], 3); b.label("Concrete pad", [-1.3, -0.06, -7.9], 4); b.label("Insulated cover", [-2.5, 1.05, -7.9], 5);
        b.label("Hot tub", [-2.5, 1.05, -7], 0, { key: true }); b.label("Disconnect", [-2.5, 1.1, -4.12], 0, { key: true });
      }
    },
    {
      id: "sauna", name: "Sauna and steam shower",
      blurb: "Two ways to the same idea. A sauna is a small, dry, very hot wooden room. A steam shower is a sealed shower filled with steam from a generator. Both are high-power electric loads, and both put heat and moisture where houses do not normally have them.",
      facts: [["Sauna heater", "About 4.5 to 9 kW on its own 240 V circuit"], ["Sauna room", "Insulated, foil-lined, ventilated, built of untreated softwood"], ["Steam generator", "Its own circuit, a water line and a drain"], ["Steam enclosure", "Fully waterproofed, sloped ceiling, sealed door"], ["Needs", "Electrical permit; the room's moisture planned for"]],
      steps: [
        { t: "The sauna's heater and its circuit", d: "An electric sauna heater warms a basket of stones, which hold the heat and give off steam when water is ladled on. It needs its own 240 volt circuit, sized for the heater, and a timer that shuts it off.", at: [2.4, -1.4, 2.4], dist: 8, az: 1.0, el: 0.3 },
        { t: "A room built to hold heat and keep moisture out of the walls", d: "The walls are insulated and lined with foil facing inward, which reflects heat and acts as a vapour barrier so steam cannot reach the framing. The panelling is untreated softwood that stays comfortable to touch at high temperatures.", at: [2.4, -1.2, 2.4], dist: 9, az: 0.6, el: 0.35 },
        { t: "Air in low, out high", d: "A vent low near the heater lets fresh air in, and a vent high on the opposite wall lets it out. The air moves slowly through the room so the heat feels even and the air stays fresh.", at: [2.4, -1.0, 2.4], dist: 8, az: 1.2, el: 0.3 },
        { t: "A steam generator, out of sight", d: "For a steam shower, a small electric boiler sits in a vanity, closet or the basement below. It takes cold water in, boils it, and sends steam through a short pipe to a head low in the shower wall.", at: [3.9, Y2 + 0.4, -3.6], dist: 7, az: 0.6, el: 0.3 },
        { t: "A shower sealed like a box", d: "A steam shower is waterproofed on every surface, including the ceiling, which is sloped so condensation runs down the wall instead of dripping. The door seals, and an exhaust fan clears the bathroom afterwards.", at: [4.2, Y2 + 1.0, -3.5], dist: 7, az: 0.6, el: 0.25 }
      ],
      watch: ["Peeling paint or mould on walls next to a sauna or steam room (moisture getting out)", "A sauna heater with no working timer", "A steam shower with a flat ceiling, dripping on you", "Water stains on the ceiling below a steam shower"],
      build(b) {
        panel(b);
        const x0 = 1.4, x1 = 3.4, z0 = 1.4, z1 = 3.6, h = 2.05;
        b.box([(x0 + x1) / 2, YB + h / 2, (z0 + z1) / 2], [x1 - x0, h, z1 - z0], 0x9a7848, { wire: true, edge: 0xd9b46a });
        for (let y = YB + 0.15; y < YB + h; y += 0.16) { b.line([[x0, y, z1], [x1, y, z1]], 0x8a6a3a); b.line([[x1, y, z0], [x1, y, z1]], 0x8a6a3a); }
        b.heat([x0, YB, z0], [x1, YB, z0], [x1, YB + h, z0], [x0, YB + h, z0], 0, { color: 0xc9d0d6, gain: 0.35 });
        b.box([1.9, YB + 0.45, 1.65], [0.42, 0.7, 0.3], 0x39424d); b.box([1.9, YB + 0.88, 1.65], [0.4, 0.16, 0.28], 0x5c6672, { edge: 0xff8a2a }); b.glow([1.9, YB + 0.55, 1.81], [0.3, 0.04, 0.01], 0xff5a2a);
        b.box([2.9, YB + 0.45, 3.3], [0.9, 0.06, 0.4], 0x9a7848, { edge: 0xd9b46a }); b.box([2.9, YB + 0.85, 3.4], [0.9, 0.06, 0.3], 0x9a7848, { edge: 0xd9b46a });
        b.wire("wire", [PANEL_TOP, [4.6, 0.42, 2.5], [4.6, 0.42, 1.5], [1.9, 0.42, 1.5], [1.9, YB + 0.8, 1.55]], { st: 0, r: 0.028 });
        b.emit("supply", { at: [1.9, YB + 1.0, 1.65], dir: [0.5, 1, 0.7], len: 1.3, spread: 0.2, n: 26, st: 0, speed: 0.25, size: 1.3 });
        b.glow([1.6, YB + 0.25, 1.42], [0.25, 0.1, 0.02], KIND.fresh.c); b.glow([3.2, YB + h - 0.2, 3.58], [0.25, 0.1, 0.02], KIND.stale.c);
        b.emit("fresh", { at: [1.6, YB + 0.25, 1.1], dir: [0, 0.2, 1], len: 0.8, spread: 0.06, n: 8, st: 2, speed: 0.3 });
        b.emit("stale", { at: [3.2, YB + h - 0.2, 3.5], dir: [0, 0.1, 1], len: 0.9, spread: 0.06, n: 8, st: 2, speed: 0.3 });
        b.emit("supply", { at: [2.4, YB + 0.6, 2.4], dir: [0.4, 1, 0.5], len: 1.2, spread: 0.3, n: 20, st: 2, speed: 0.15, size: 1.1, area: [1.4, 0, 1.6], legend: false });
        // steam shower in the upstairs bath, generator in the vanity area beside it
        b.box([3.45, Y2 + 0.35, -3.55], [0.3, 0.5, 0.25], 0xb9beba); b.wire("wire", [[4.6, 0.42, -3.92], [4.6, Y2 + 0.2, -3.92], [3.6, Y2 + 0.2, -3.75]], { st: 3, r: 0.022 });
        b.pipe("cold", [[2.05, Y2 + 0.3, -3.78], [3.3, Y2 + 0.3, -3.75]], { r: 0.02, st: 3, speed: 0.6 });
        b.pipe("leak", [[3.6, Y2 + 0.45, -3.55], [4.0, Y2 + 0.45, -3.8], [4.0, Y2 + 0.55, -3.9]], { r: 0.025, st: 3, speed: 0.8 });
        b.emit("leak", { at: [4.2, Y2 + 0.6, -3.6], dir: [0, 1, 0.2], len: 2.2, spread: 0.35, n: 40, st: 4, speed: 0.2, size: 1.4, area: [1.2, 0, 0.6] });
        b.box([4.25, Y2 + 2.45, -3.55], [1.45, 0.04, 0.8], 0x4f9fd0, { rot: [0, 0, 0.12], edge: 0x9fd8ff });
        b.label("Sauna heater and stones", [1.9, YB + 1.0, 1.65], 0); b.label("Dedicated 240 V circuit", [3, 0.42, 1.5], 0); b.label("Foil vapour barrier", [2.4, YB + 1.4, z0], 1); b.label("Softwood benches", [2.9, YB + 0.9, 3.4], 1);
        b.label("Fresh air in, low", [1.6, YB + 0.25, 1.42], 2); b.label("Out, high", [3.2, YB + h - 0.2, 3.58], 2); b.label("Steam generator", [3.45, Y2 + 0.6, -3.55], 3); b.label("Steam head", [4.0, Y2 + 0.55, -3.9], 3); b.label("Sloped, sealed ceiling", [4.25, Y2 + 2.5, -3.55], 4);
        b.label("Sauna", [2.4, YB + h, 2.4], 0, { key: true }); b.label("Steam shower", [4.25, Y2 + 2.5, -3.55], 0, { key: true });
      }
    },
    {
      id: "fireplace", name: "Direct-vent gas fireplace",
      blurb: "A modern gas fireplace is sealed behind a glass front. It takes its combustion air from outdoors and sends its exhaust back out through one pipe inside another, so the fire never shares air with the room. It heats like a small furnace and looks like a fire.",
      facts: [["Fuel", "Natural gas or propane"], ["Efficiency", "About 70–85% for a sealed unit"], ["Vent", "A pipe within a pipe, through the wall or roof"], ["Glass", "Gets hot enough to burn; a safety screen is required on newer units"], ["Service", "Yearly, like the furnace"]],
      steps: [
        { t: "Gas to a sealed firebox", d: "A branch of the gas line runs to a valve inside the fireplace. The burner, the ceramic logs and the flame are all behind a sealed glass panel.", at: [-4.7, Y1 + 0.4, 2.1], dist: 7, az: -0.6, el: 0.25 },
        { t: "Air in, exhaust out, through one vent", d: "The vent is two pipes, one inside the other. Fresh outdoor air comes in through the outer space and feeds the flame; hot exhaust leaves through the inner pipe. The incoming air is warmed by the outgoing pipe on the way.", at: [-5.3, Y1 + 1.4, 2.1], dist: 7, az: -0.9, el: 0.25 },
        { t: "Heat from the glass and a fan", d: "The glass radiates heat into the room, and many units have a fan that blows air around the outside of the firebox and out through a grille. Some can heat a whole open-plan main floor.", at: [-3.9, Y1 + 0.9, 2.1], dist: 8, az: -0.5, el: 0.25 },
        { t: "Control and safety", d: "A wall switch, remote or thermostat turns it on. A sensor shuts the gas off if the flame goes out. The glass reaches burn temperature, which is why newer units come with a fine mesh screen in front.", at: [-4.4, Y1 + 0.6, 2.1], dist: 6.5, az: -0.3, el: 0.2 },
        { t: "Service it like a furnace", d: "Once a year, have the burner, the logs and the vent checked and the glass cleaned. Keep the outdoor vent clear of snow and shrubs, and have a carbon monoxide alarm on the same floor.", at: [-5.3, Y1 + 1.4, 2.1], dist: 9, az: -1.1, el: 0.25, st: 1 }
      ],
      watch: ["Soot or a white film on the inside of the glass", "A yellow, lazy or sooty flame", "The outdoor vent blocked by snow, ice or plants", "Children or pets near hot glass with no screen"],
      build(b) {
        gasLine(b, 0, { all: true });
        b.box([-4.72, Y1 + 0.55, 2.1], [0.45, 1.0, 1.1], 0x2b333c, { edge: 0x9aa5b1 }); b.box([-4.48, Y1 + 0.5, 2.1], [0.02, 0.62, 0.9], 0x3d6f8f, { edge: 0x9fd8ff });
        b.glow([-4.7, Y1 + 0.32, 2.1], [0.3, 0.08, 0.8], 0xff8a2a); b.glow([-4.7, Y1 + 0.25, 2.1], [0.3, 0.03, 0.8], 0x4aa3ff);
        [1.8, 2.1, 2.4].forEach((z) => b.cyl([-4.7, Y1 + 0.42, z], 0.05, 0.3, 0x6a4a3a, { axis: "x", seg: 8 }));
        b.pipe("pvc", [[-4.72, Y1 + 1.05, 2.1], [-4.72, Y1 + 1.4, 2.1], [-5.4, Y1 + 1.4, 2.1]], { r: 0.075, st: 1, speed: 0.6 });
        b.pipe("fresh", [[-5.6, Y1 + 1.52, 2.1], [-4.8, Y1 + 1.52, 2.1], [-4.8, Y1 + 1.05, 2.25]], { r: 0.03, st: 1, speed: 0.7 });
        b.emit("pvc", { at: [-5.45, Y1 + 1.4, 2.1], dir: [-1, 0.5, 0], len: 1.3, spread: 0.2, n: 12, st: 1, speed: 0.4, size: 1.2 });
        b.emit("supply", { at: [-4.4, Y1 + 0.6, 2.1], dir: [1, 0.4, 0], len: 2.2, spread: 0.25, n: 26, st: 2, speed: 0.25, size: 1.2, area: [0, 0.4, 0.8] });
        b.emit("supply", { at: [-4.45, Y1 + 1.1, 2.1], dir: [1, 0.15, 0], len: 1.5, spread: 0.15, n: 14, st: 2, speed: 0.4, area: [0, 0, 0.8], legend: false });
        b.box([-4.43, Y1 + 0.5, 2.1], [0.01, 0.6, 0.88], 0x59636e, { wire: true, edge: 0x8f9aa6 }); b.glow([-0.62, Y1 + 1.45, 1.2], [0.03, 0.14, 0.18], KIND.ctrl.c);
        b.wire("ctrl", [[-0.62, Y1 + 1.4, 1.2], [-0.62, Y1 + 0.1, 1.2], [-4.6, Y1 + 0.1, 2.0]], { st: 3 });
        b.cyl([0, Y1 + 2.6, 0.9], 0.13, 0.05, 0xc6f24e, { glow: true, edge: false, seg: 14 });
        b.label("Gas valve and burner", [-4.7, Y1 + 0.25, 2.1], 0); b.label("Sealed glass front", [-4.48, Y1 + 0.85, 2.1], 0); b.label("Exhaust out, inner pipe", [-5.4, Y1 + 1.4, 2.1], 1); b.label("Outdoor air in, outer pipe", [-5.6, Y1 + 1.55, 2.4], 1);
        b.label("Radiant heat and fan-driven air", [-3.6, Y1 + 0.9, 2.1], 2); b.label("Safety screen", [-4.43, Y1 + 0.3, 2.5], 3); b.label("Wall control or thermostat", [-0.62, Y1 + 1.5, 1.2], 3); b.label("CO alarm on this floor", [0, Y1 + 2.6, 0.9], 4);
        b.label("Gas fireplace", [-4.72, Y1 + 1.1, 2.1], 0, { key: true, go: "fireplace" }); b.label("Direct vent", [-5.4, Y1 + 1.4, 2.1], 0, { key: true });
      }
    },
    {
      id: "smart-protect", name: "Leak sensors and automatic shutoff",
      blurb: "The most valuable smart-home device is the least exciting one: a valve on the main water line that closes itself when a sensor on the floor gets wet. Add sensors where water damage starts, and alarms that reach your phone, and the house can look after itself while you are away.",
      facts: [["Leak sensors", "Small pucks on the floor where water appears first"], ["Shutoff valve", "A motorised valve on the main, after the meter"], ["Reaches you", "Through a hub, by phone notification"], ["Also useful", "A freeze alert, sump high-water alarm, connected smoke and CO alarms"], ["Insurers", "Some offer a discount for an automatic shutoff"]],
      steps: [
        { t: "Sensors where leaks begin", d: "Water damage nearly always starts in the same few places: the water heater, the washing machine, under sinks, behind the toilet, beside the dishwasher and the fridge's water line, and the sump pit. A sensor at each detects water within seconds.", at: [0.5, 0.4, -2], dist: 20, az: 0.8, el: 0.35 },
        { t: "A hub ties them together", d: "The sensors report by radio to a small hub plugged in somewhere central, and the hub talks to your phone and to the shutoff valve.", at: [-0.3, Y1 + 1.0, -0.15], dist: 9, az: 0.5, el: 0.3 },
        { t: "The valve closes itself", d: "A motorised valve fitted on the main line, just after the meter, turns the whole house's water off as soon as any sensor reports water. A slow drip under a sink stays a towel's worth of water instead of a ceiling.", at: AT.watermain, dist: 7, az: 0.3 },
        { t: "Alerts wherever you are", d: "You get a notification of the leak and of the valve closing. The same system can watch for freezing temperatures indoors, a sump pit that is filling, and the smoke and carbon monoxide alarms.", at: [0, 2.6, 0.5], dist: 23, az: 0.62, el: 0.34 },
        { t: "A smart thermostat earns its keep", d: "A connected thermostat learns the household's schedule, shows how long the heat runs, and can warn when the furnace runs constantly or the house is getting cold. It is also one more way to notice a problem from away.", at: AT.stat, dist: 8, az: 1.1 }
      ],
      watch: ["Sensors with dead batteries: they fail silently", "A shutoff valve that has never been tested", "A hub that has gone offline after an internet change", "Sensors moved during cleaning and never put back"],
      build(b) {
        tankBody(b); waterLines(b, { cold: 0, hot: 0 });
        const S = [[-1.8, YB + 0.02, -2.85], [3.6, YB + 0.02, -3.0], [1.3, Y1 + 0.02, -3.5], [2.9, Y2 + 0.02, -3.2], [4.4, YB + 0.02, 1.15], [1.8, Y1 + 0.02, -2.95], [2.2, Y2 + 0.02, -3.5]];
        S.forEach((p) => b.cyl(p, 0.09, 0.04, 0xc6f24e, { glow: true, edge: false, seg: 12 }));
        b.box([-0.3, Y1 + 1.0, -0.15], [0.16, 0.16, 0.06], 0xd9dcd6); b.glow([-0.3, Y1 + 1.0, -0.11], [0.06, 0.06, 0.01], 0x7df9c0);
        S.forEach((p) => b.wire("ctrl", [p, [p[0], p[1] + 0.25, p[2]], [-0.3, Y1 + 1.0, -0.15]], { st: 1, speed: 2.6, r: 0.008 }));
        b.box([-0.8, -1.25, 3.6], [0.18, 0.18, 0.2], 0x39424d); b.glow([-0.8, -1.25, 3.5], [0.08, 0.08, 0.01], 0xc6f24e);
        b.wire("ctrl", [[-0.3, Y1 + 1.0, -0.15], [-0.3, 0.42, 0.2], [-0.8, 0.42, 3.4], [-0.8, -1.15, 3.6]], { st: 2, speed: 2.6 });
        b.emit("cold", { at: [3.6, YB + 0.95, -3.2], dir: [0, -1, 0.3], len: 0.9, spread: 0.1, n: 10, st: 0, speed: 0.5, size: 0.9 });
        b.heat([3.0, YB + 0.03, -3.4], [4.2, YB + 0.03, -3.4], [4.2, YB + 0.03, -2.6], [3.0, YB + 0.03, -2.6], 0, { color: 0x3fa9ff, gain: 1.1 });
        b.glow(AT.stat, [0.03, 0.2, 0.26], KIND.ctrl.c);
        [[0, Y1 + 2.6, 0.9], [0, Y2 + 2.6, 0.9]].forEach((p) => b.cyl(p, 0.13, 0.05, 0xf2f4f0, { glow: true, edge: false, seg: 14 }));
        b.emit("ctrl", { at: [-0.3, Y1 + 1.1, -0.15], dir: [0, 1, 0], len: 3.2, spread: 0.1, n: 12, st: 3, speed: 0.5, size: 1.0, legend: false });
        b.label("Water heater sensor", S[0], 0); b.label("Washer: a hose has burst", [3.6, YB + 0.5, -3.0], 0); b.label("Under the kitchen sink", S[2], 0); b.label("Behind the toilet", S[3], 0); b.label("Sump pit", S[4], 0);
        b.label("Hub", [-0.3, Y1 + 1.15, -0.15], 1); b.label("Automatic shutoff valve", [-0.8, -1.25, 3.6], 2); b.label("Alert to your phone", [-0.3, Y1 + 3.0, -0.15], 3); b.label("Connected alarms", [0, Y2 + 2.6, 0.9], 3); b.label("Smart thermostat", AT.stat, 4);
        b.label("Leak sensors", S[2], 0, { key: true }); b.label("Shutoff valve", [-0.8, -1.25, 3.6], 0, { key: true }); b.label("Hub", [-0.3, Y1 + 1.15, -0.15], 0, { key: true });
      }
    }
  ]
};
