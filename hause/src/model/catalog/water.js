// Water: hot water heaters, the supply lines, drains and vents, and keeping rain and groundwater out.
import { AT, YB, Y1, Y2, Y3, roofY, TONE, KIND, gasLine, waterLines, tankBody, panel, fromPanel } from "./common.js";

const TANK = [-1.8, -1.45, -3.3], TOP = -0.7;
const FIXTURES = { at: [1.5, 2.2, -2.5], dist: 20, az: 0.9, el: 0.3 };
// the temperature and pressure relief valve and its pipe down the side of a tank
const relief = (b, st) => { b.glow([-1.5, -0.85, -3.3], [0.08, 0.08, 0.08], 0xd9a441); b.pipe("hot", [[-1.5, -0.85, -3.3], [-1.42, -0.85, -3.3], [-1.42, -2.05, -3.3]], { r: 0.018, st, speed: 0, legend: false }); };
const tankLabels = (b, hotSt) => { b.label("Cold in", [-1.66, TOP + 0.3, -3.3], 0); b.label("Hot out", [-1.94, 0.26, -3.3], hotSt); b.label("Kitchen tap", AT.kitchen, hotSt); b.label("Bathroom", AT.bath, hotSt); };

export const HOTWATER = {
  id: "hot-water", name: "Hot water", group: "Water", pick: "Water heater type",
  icon: "M8 3h8a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2zM10 8h4M12 12c1 1.5 2 2.5 2 3.8a2 2 0 0 1-4 0c0-1.3 1-2.3 2-3.8z",
  summary: "Cold water goes in, hot water comes out. The five common heaters differ in the fuel they use, whether they store water, and how they get rid of exhaust.",
  variants: [
    {
      id: "tank-gas", name: "Gas tank",
      blurb: "The standard water heater: an insulated steel tank with a gas burner underneath and a flue running up through the middle. It keeps a tankful hot all day, ready for use.",
      facts: [["Fuel", "Natural gas"], ["Efficiency", "UEF about 0.6"], ["Stores", "150–190 litres"], ["Venting", "Up a chimney, by natural draft"], ["Typical life", "8–12 years"]],
      steps: [
        { inside: true, t: "Cold water enters at the bottom", d: "The cold line connects at the top, but a dip tube inside carries the water down to the bottom of the tank, so it does not cool the hot water waiting at the top.", at: [-1.6, -0.6, -3.2], dist: 6, az: 0.4 },
        { inside: true, t: "A burner heats the tank from below", d: "When the thermostat senses cool water, the gas valve opens and the burner lights under the tank. Heat passes through the tank bottom and through the flue that runs up its centre.", at: [-1.8, -1.9, -3.2], dist: 5.5, az: 0.4 },
        { t: "Exhaust rises up the chimney", d: "Hot exhaust leaves through a draft hood on top and rises up the chimney on its own. The hood is open to the room, which is why this type can spill exhaust if the house is under suction.", at: [-2.2, 3.5, -1.5], dist: 20, az: 0.5, el: 0.3 },
        { t: "Hot water leaves from the top", d: "Heated water rises to the top of the tank. Opening any hot tap lets house pressure push it out along the hot lines, while cold water refills the bottom.", ...FIXTURES },
        { inside: true, t: "Two safety parts", d: "A relief valve opens if temperature or pressure gets too high, with a pipe that ends near the floor. Inside, a sacrificial anode rod corrodes so the steel tank does not. When the anode is used up, the tank starts to rust.", at: [-1.5, -1.3, -3.2], dist: 5, az: 0.3 }
      ],
      watch: ["Rust-coloured hot water, or water on the floor under the tank", "Rumbling or popping (sediment on the tank bottom)", "A tank more than ten years old: replace it before it leaks, not after", "Scorch marks or melted plastic near the draft hood"],
      build(b) {
        tankBody(b, undefined, { inside: "gas", st: 1 }); gasLine(b, 1, { tank: true, furnace: false });
        b.glow([-1.8, -2.1, -3.0], [0.3, 0.06, 0.02], 0xff8a2a); b.cyl([-1.8, -0.62, -3.3], 0.12, 0.12, TONE.steel);
        waterLines(b, { cold: 0, hot: 3, street: false, hose: false });
        const top = roofY(0.2) + 0.9;
        b.pipe("flue", [[-1.8, -0.55, -3.3], [-1.8, -0.1, -3.3], [-2.4, -0.1, -0.2], [-2.4, top, -0.2]], { r: 0.07, st: 2, speed: 0.6, to: "pvc" });
        b.emit("flue", { at: [-2.4, top + 0.1, -0.2], dir: [0.3, 1, 0], len: 1.6, spread: 0.3, n: 12, st: 2, speed: 0.35, size: 1.3 });
        relief(b, 4);
        tankLabels(b, 3); b.label("Burner", [-1.8, -2.1, -3.0], 1); b.label("Gas line", [-1.8, -1.0, -3.7], 1); b.label("Draft hood", [-1.8, -0.55, -3.3], 2); b.label("Relief valve", [-1.5, -0.85, -3.3], 4);
        b.label("Water heater", [-1.8, -0.7, -3.3], 0, { key: true, go: "water-heater" }); b.label("Hot water to the fixtures", [2.18, Y1 + 1.6, -3.84], 0, { key: true });
      }
    },
    {
      id: "tank-pv", name: "Power-vented tank",
      blurb: "The same tank and burner, with a small fan on top that pushes the exhaust out through plastic pipe in the wall. It needs no chimney, which is why it replaced the chimney type in most newer houses.",
      facts: [["Fuel", "Natural gas, plus a little electricity"], ["Efficiency", "UEF about 0.65–0.7"], ["Stores", "150–190 litres"], ["Venting", "Fan-forced through the side wall"], ["Typical life", "8–12 years"]],
      steps: [
        { inside: true, t: "Cold water enters at the bottom", d: "A dip tube carries incoming cold water to the bottom of the tank.", at: [-1.6, -0.6, -3.2], dist: 6, az: 0.4 },
        { inside: true, t: "The burner heats the tank", d: "The burner works the same way as in a chimney-vented tank.", at: [-1.8, -1.9, -3.2], dist: 5.5, az: 0.4 },
        { t: "A fan pushes the exhaust outside", d: "A blower on top of the tank mixes the exhaust with room air to cool it, then forces it out through plastic pipe. Because the fan does the work, the exhaust cannot be pulled back into the house.", at: [-1.8, 0, -3.8], dist: 7, az: 2.7 },
        { t: "Hot water leaves from the top", d: "House pressure pushes hot water out to the taps as cold water refills the tank.", ...FIXTURES },
        { t: "It needs power to run", d: "The fan and controls plug into an outlet. In a power cut the tank stays hot for a while, but it cannot reheat until the power is back.", at: [-1.8, -0.5, -3.2], dist: 5, az: 0.3 }
      ],
      watch: ["A fan that has become loud or rattles", "Snow or ice over the wall vent", "Water under the tank", "A tank more than ten years old"],
      build(b) {
        tankBody(b, undefined, { inside: "gas", st: 1 }); gasLine(b, 1, { tank: true, furnace: false });
        b.glow([-1.8, -2.1, -3.0], [0.3, 0.06, 0.02], 0xff8a2a); b.box([-1.8, -0.58, -3.3], [0.34, 0.22, 0.34], 0x39424d); b.fan([-1.8, -0.46, -3.3], 0.12, "y", 16);
        waterLines(b, { cold: 0, hot: 3, street: false, hose: false });
        b.pipe("pvc", [[-1.8, -0.47, -3.45], [-1.8, 0.42, -3.45], [-1.8, 0.42, -4.3]], { r: 0.06, st: 2, speed: 0.8 });
        b.emit("pvc", { at: [-1.8, 0.42, -4.3], dir: [0, 0.4, -1], len: 1.3, spread: 0.2, n: 12, st: 2, speed: 0.4, size: 1.3 });
        b.emit("fresh", { at: [-1.1, -0.5, -3.0], dir: [-1, 0, -0.4], len: 0.6, spread: 0.1, n: 6, st: 2, speed: 0.3, size: 0.8, legend: false });
        b.wire("wire", [[-1.55, -0.58, -3.3], [-1.3, -0.58, -3.3], [-1.3, -0.58, -3.95]], { st: 4 }); b.glow([-1.3, -0.58, -3.97], [0.12, 0.16, 0.02], KIND.wire.c);
        relief(b, 4);
        tankLabels(b, 3); b.label("Burner", [-1.8, -2.1, -3.0], 1); b.label("Vent fan", [-1.8, -0.46, -3.3], 2); b.label("Exhaust out the wall", [-1.8, 0.42, -4.3], 2); b.label("Plugs into an outlet", [-1.3, -0.58, -3.95], 4);
        b.label("Water heater", [-1.8, -0.7, -3.3], 0, { key: true }); b.label("Wall vent", [-1.8, 0.42, -4.3], 0, { key: true });
      }
    },
    {
      id: "tankless", name: "Tankless (on demand)",
      blurb: "A tankless heater stores nothing. When a hot tap opens, a powerful burner heats the water as it flows through. It never runs out, but it can only heat so many litres a minute.",
      facts: [["Fuel", "Natural gas"], ["Efficiency", "UEF 0.9 or higher"], ["Stores", "Nothing"], ["Venting", "Sealed pipes through the side wall"], ["Typical life", "About 20 years"]],
      steps: [
        { t: "A tap opens and water starts to flow", d: "A flow sensor inside the unit notices water moving and tells the burner to light. With every tap closed, the unit is off and uses no gas.", at: AT.kitchen, dist: 9, az: 0.9 },
        { t: "A large burner fires", d: "The burner is three to four times as powerful as a tank's, because it has seconds rather than an hour to do the job. That often means a larger gas line.", at: [-1.8, -0.9, -3.4], dist: 5.5, az: 0.4 },
        { inside: true, t: "Water is heated as it passes through", d: "Cold water winds through a heat exchanger above the flame and leaves at the set temperature. The burner turns itself up or down to match the flow.", at: [-1.8, -0.7, -3.4], dist: 4.8, az: 0.2 },
        { t: "Hot water for as long as the tap is open", d: "It will run a shower all day, but two showers and a washing machine together may be more than it can heat at once, especially in winter when the incoming water is near freezing.", ...FIXTURES },
        { t: "Sealed venting and yearly flushing", d: "Air comes in and exhaust goes out through pipes in the wall. Minerals in hard water build up in the narrow heat exchanger, so the unit should be flushed with a descaling solution about once a year.", at: [-1.8, 0, -3.9], dist: 7, az: 2.7 }
      ],
      watch: ["A burst of cold water mid-shower (flow dropped below the minimum)", "Less hot water each winter (scale in the heat exchanger)", "An error code on the display: note it for the technician", "A gas line too small for the unit"],
      build(b) {
        b.box([-1.8, -0.9, -3.82], [0.5, 0.75, 0.26], 0xb9beba); b.glow([-1.8, -1.12, -3.68], [0.34, 0.08, 0.012], 0xff8a2a); b.glow([-1.8, -0.72, -3.68], [0.16, 0.07, 0.012], 0x4f6b3a);
        gasLine(b, 1, { furnace: false });
        b.pipe("gas", [[-3.95, 0.45, -3.7], [-1.95, 0.45, -3.7], [-1.95, -0.5, -3.74]], { r: 0.045, st: 1, speed: 0.5 });
        waterLines(b, { cold: 0, hot: 3, street: false, hose: false, toTank: false });
        b.pipe("cold", [[-0.8, 0.32, -3.0], [-1.66, 0.32, -3.0], [-1.66, 0.32, -3.3], [-1.66, -1.5, -3.3], [-1.66, -1.5, -3.7], [-1.66, -1.28, -3.75]], { r: 0.032, st: 0, speed: 0.6 });
        b.pipe("cold", [[-1.66, -1.2, -3.76], [-1.74, -0.7, -3.76], [-1.86, -1.0, -3.76], [-1.94, -1.28, -3.76]], { r: 0.022, st: 2, speed: 0.6, to: "hot" });
        b.pipe("hot", [[-1.94, -1.28, -3.75], [-1.94, -1.5, -3.6], [-1.94, -1.5, -3.3], [-1.94, TOP, -3.3]], { r: 0.03, st: 3, speed: 0.6 });
        b.pipe("pvc", [[-1.7, -0.52, -3.85], [-1.7, 0.42, -3.85], [-1.7, 0.42, -4.3]], { r: 0.05, st: 4, speed: 0.8 });
        b.pipe("fresh", [[-1.9, 0.3, -4.3], [-1.9, 0.3, -3.85], [-1.9, -0.52, -3.85]], { r: 0.05, st: 4, speed: 0.8 });
        b.emit("pvc", { at: [-1.7, 0.42, -4.3], dir: [0, 0.4, -1], len: 1.2, spread: 0.2, n: 10, st: 4, speed: 0.4, size: 1.2 });
        b.label("Flow sensor", [-1.66, -1.28, -3.75], 0); b.label("Open tap", AT.kitchen, 0); b.label("Burner", [-1.8, -1.12, -3.68], 1); b.label("Larger gas line", [-2.8, 0.45, -3.7], 1); b.label("Heat exchanger", [-1.8, -0.8, -3.68], 2);
        b.label("Hot out", [-1.94, 0.26, -3.3], 3); b.label("Bathroom", AT.bath, 3); b.label("Air in, exhaust out", [-1.8, 0.42, -4.3], 4);
        b.label("Tankless heater", [-1.8, -0.5, -3.82], 0, { key: true }); b.label("Hot water to the fixtures", [2.18, Y1 + 1.6, -3.84], 0, { key: true });
      }
    },
    {
      id: "tank-elec", name: "Electric tank",
      blurb: "Two electric elements sit inside the tank, in the water itself. There is no burner, no gas line and no vent, so it can go almost anywhere. It heats more slowly than gas.",
      facts: [["Fuel", "Electricity"], ["Efficiency", "UEF about 0.9"], ["Stores", "150–270 litres"], ["Venting", "None"], ["Typical life", "10–15 years"]],
      steps: [
        { inside: true, t: "Cold water enters at the bottom", d: "A dip tube carries incoming cold water to the bottom of the tank.", at: [-1.6, -0.6, -3.2], dist: 6, az: 0.4 },
        { t: "The panel feeds a 240 volt circuit", d: "The heater has its own 30 amp circuit from the main panel.", at: [1.5, 0, 0], dist: 18, az: 0.9, el: 0.4 },
        { inside: true, t: "Two elements take turns", d: "The upper element heats the top of the tank first, so some hot water is ready quickly. Then it switches off and the lower element heats the rest. Only one runs at a time.", at: [-1.8, -1.4, -3.1], dist: 5, az: 0.3 },
        { t: "Hot water leaves from the top", d: "House pressure pushes hot water out to the taps as cold water refills the bottom.", ...FIXTURES },
        { t: "Relief valve and anode", d: "The same two protections as a gas tank: a relief valve for pressure and temperature, and an anode rod that corrodes in place of the steel.", at: [-1.5, -1.3, -3.2], dist: 5, az: 0.3 }
      ],
      watch: ["Half as much hot water as before (one element has failed)", "A breaker that trips repeatedly", "Rust-coloured water or a damp floor", "Rumbling from sediment over the lower element"],
      build(b) {
        tankBody(b, undefined, { inside: "elec", st: 0 }); panel(b);
        b.glow([-1.8, -1.05, -2.99], [0.3, 0.05, 0.02], 0xff5a2a); b.glow([-1.8, -1.85, -2.99], [0.3, 0.05, 0.02], 0xff5a2a);
        b.box([-1.8, -1.05, -2.98], [0.16, 0.16, 0.03], 0x39424d); b.box([-1.8, -1.85, -2.98], [0.16, 0.16, 0.03], 0x39424d);
        b.wire("wire", [...fromPanel(-1.8, -2.9, -0.7)], { st: 1, r: 0.026 });
        waterLines(b, { cold: 0, hot: 3, street: false, hose: false });
        b.emit("hot", { at: [-1.8, -1.05, -2.95], dir: [0, 1, 0], len: 0.3, spread: 0.12, n: 6, st: 2, speed: 0.4, size: 0.7, legend: false });
        relief(b, 4);
        tankLabels(b, 3); b.label("Main panel", AT.panel, 1); b.label("Upper element", [-1.8, -1.05, -2.98], 2); b.label("Lower element", [-1.8, -1.85, -2.98], 2); b.label("Relief valve", [-1.5, -0.85, -3.3], 4);
        b.label("Water heater", [-1.8, -0.7, -3.3], 0, { key: true }); b.label("Panel", AT.panel, 0, { key: true });
      }
    },
    {
      id: "hpwh", name: "Heat pump water heater",
      blurb: "A small heat pump on top of the tank takes heat from the air in the room and puts it into the water. It uses roughly a third of the electricity of a standard electric tank, and it cools and dries the room it sits in.",
      facts: [["Fuel", "Electricity"], ["Efficiency", "UEF 3 to 4 (300–400%)"], ["Stores", "190–300 litres"], ["Venting", "None, but it needs room air around it"], ["Typical life", "10–15 years"]],
      steps: [
        { inside: true, t: "Cold water enters at the bottom", d: "A dip tube carries incoming cold water to the bottom of the tank.", at: [-1.6, -0.6, -3.2], dist: 6, az: 0.4 },
        { t: "A fan pulls room air across a cold coil", d: "The unit on top draws in basement air. Refrigerant in the coil absorbs heat from that air, even at ordinary room temperature.", at: [-1.8, -0.3, -3.1], dist: 5.5, az: 0.3 },
        { inside: true, t: "The compressor moves the heat into the tank", d: "The compressor raises the refrigerant's temperature and sends it through a coil wrapped around the tank, where it gives its heat to the water.", at: [-1.8, -1.3, -3.1], dist: 5, az: 0.3 },
        { t: "Cool, dry air comes out", d: "The air leaves a few degrees cooler and drier. That helps in a damp basement in summer. In winter the heat it takes was made by your furnace, which is part of the trade-off. Water wrung from the air drains to the floor drain.", at: [-1.2, -0.6, -2.6], dist: 7, az: 0.2 },
        { t: "Hot water out, with backup elements", d: "Hot water leaves from the top as usual. The heat pump recovers more slowly than a burner, so the tank has ordinary elements that help when demand is heavy.", ...FIXTURES }
      ],
      watch: ["A unit shut in a small closet with no airflow", "A blocked air filter on top", "Water under the tank from a blocked condensate line", "Fan and compressor noise, if it sits under a bedroom"],
      build(b) {
        tankBody(b, undefined, { inside: "plain", st: 0, top: -0.26 }); panel(b);
        b.cyl([-1.8, -0.48, -3.3], 0.31, 0.44, 0x2f3a44, { seg: 20 }); b.fan([-1.8, -0.24, -3.3], 0.2, "y", 12);
        b.glow([-1.8, -1.2, -2.99], [0.3, 0.035, 0.02], 0x8a3a1a);
        b.wire("wire", [...fromPanel(-1.8, -2.9, -0.4)], { st: 1, r: 0.022 });
        waterLines(b, { cold: 0, hot: 4, street: false, hose: false, tankTop: -0.26 });
        b.emit("supply", { at: [-0.6, -0.3, -2.4], dir: [-1, 0, -0.8], len: 1.2, spread: 0.25, n: 14, st: 1, speed: 0.35, size: 1.1 });
        for (let i = 0; i < 5; i++) b.pipe("hotgas", [[-1.49, -1.0 - i * 0.22, -3.3], [-1.8, -1.0 - i * 0.22, -2.99], [-2.11, -1.0 - i * 0.22, -3.3]], { r: 0.016, st: 2, speed: 0.7, to: "liquid" });
        b.emit("cool", { at: [-2.1, -0.4, -3.2], dir: [-1, -0.3, 0.8], len: 1.3, spread: 0.25, n: 14, st: 3, speed: 0.35, size: 1.1 });
        b.pipe("melt", [[-1.5, -0.6, -3.1], [-1.4, -2.24, -3.0], [-2.8, -2.24, -1.9]], { r: 0.012, st: 3, speed: 0.3 }); b.cyl([-2.9, YB + 0.01, -1.8], 0.1, 0.02, 0x59636e);
        b.label("Cold in", [-1.66, 0.1, -3.3], 0); b.label("Room air in", [-0.9, -0.3, -2.6], 1); b.label("Heat pump unit", [-1.8, -0.4, -3.0], 1); b.label("Coil around the tank", [-1.8, -1.4, -2.99], 2);
        b.label("Cooler, drier air out", [-2.9, -0.6, -2.6], 3); b.label("Condensate drain", [-2.2, -2.24, -2.4], 3); b.label("Hot out", [-1.94, 0.26, -3.3], 4); b.label("Bathroom", AT.bath, 4);
        b.label("Heat pump water heater", [-1.8, -0.26, -3.3], 0, { key: true }); b.label("Hot water to the fixtures", [2.18, Y1 + 1.6, -3.84], 0, { key: true });
      }
    }
  ]
};

/* ------------------------------------------------------------------ supply */
export const SUPPLY = {
  id: "water-supply", name: "Water supply", group: "Water", pick: "Piping layout",
  icon: "M12 3c3 4.5 6 7.5 6 11a6 6 0 0 1-12 0c0-3.5 3-6.5 6-11z",
  summary: "Water arrives under pressure from the street and is pushed to every tap. Nothing pumps it inside the house: city pressure does all the work.",
  variants: [
    {
      id: "branch", name: "Trunk and branch",
      blurb: "The traditional layout. One larger line runs the length of the house, and smaller branches tee off to each fixture. It is how copper has always been installed and how most houses are plumbed.",
      facts: [["Pressure", "Usually 345–550 kPa (50–80 psi)"], ["Service depth", "Below the frost line, about 2.5 m in Calgary"], ["Pipe", "Copper or PEX; grey poly-B in many 1980s–90s homes"], ["Main shut-off", "Where the line enters, beside the meter"]],
      steps: [
        { t: "A service line from the street", d: "A buried line runs from the city main to the house, deep enough that it never freezes. The city owns the main; the part on your property is usually yours.", at: [-0.5, -2.2, 6.5], dist: 15, az: 0.2, el: 0.2 },
        { t: "The main shut-off and the meter", d: "Just inside the wall is the main shut-off valve, then the meter. This valve stops all water to the house. Everyone who lives there should know where it is before a pipe bursts.", at: AT.watermain, dist: 6.5, az: 0.3 },
        { t: "The cold trunk feeds every fixture", d: "A trunk line runs along the basement ceiling. Branches tee off and rise inside the walls to the kitchen, the bathrooms and the laundry.", at: [1, 1.5, -1.5], dist: 20, az: 0.9, el: 0.35 },
        { t: "One branch feeds the water heater", d: "Part of the cold supply goes into the water heater. A second set of lines carries hot water from there to every fixture that needs it, running alongside the cold.", at: [-0.5, 0, -3.0], dist: 10, az: 0.5 },
        { t: "Outdoor taps need a frost-free valve", d: "A frost-free hose bib has its shut-off deep inside the warm wall, so the part outside drains empty. A hose left attached in autumn traps water in it, and that is how they split.", at: [-0.2, 0.3, -4.0], dist: 7, az: 2.8 }
      ],
      watch: ["Not knowing where the main shut-off is, or finding it seized", "Grey plastic pipe stamped PB (polybutylene), which becomes brittle and fails at the fittings", "Pressure that hammers or bangs when a tap closes", "Green stains or pinhole leaks on copper"],
      build(b) {
        tankBody(b);
        waterLines(b, { svc: 0, cold: 2, hot: 3, hoseSt: 4 });
        b.label("City water main", [3, -2.7, 9.9], 0); b.label("Service line, below frost", [-0.8, -2.7, 6.5], 0); b.label("Main shut-off", [-0.8, -1.9, 3.6], 1); b.label("Meter", [-0.8, -1.55, 3.6], 1);
        b.label("Cold trunk", [-0.8, 0.32, 0], 2); b.label("Kitchen", AT.kitchen, 2); b.label("Bathroom", AT.bath, 2); b.label("Laundry", AT.laundry, 2); b.label("Water heater", [-1.8, -0.7, -3.3], 3); b.label("Hot lines", [0.5, 0.26, -3.15], 3); b.label("Frost-free hose bib", [-0.2, 0.32, -4.16], 4);
        b.label("Main shut-off", [-0.8, -1.9, 3.6], 0, { key: true }); b.label("Water heater", [-1.8, -0.7, -3.3], 0, { key: true }); b.label("From the street", [-0.8, -2.7, 7.5], 0, { key: true });
      }
    },
    {
      id: "manifold", name: "Home-run manifold",
      blurb: "A newer layout made possible by flexible PEX tubing. Every fixture gets its own line, cold and hot, from a central manifold. It works like an electrical panel for water.",
      facts: [["Pressure", "Usually 345–550 kPa (50–80 psi)"], ["Service depth", "Below the frost line"], ["Pipe", "PEX, one unbroken length per fixture"], ["Shut-offs", "One for each line, at the manifold"]],
      steps: [
        { t: "Service line, shut-off and meter", d: "Water arrives the same way: a buried service line, the main shut-off, then the meter.", at: AT.watermain, dist: 8, az: 0.3 },
        { t: "The manifold: a panel for water", d: "The supply enters a manifold with a row of ports. Each port has its own small valve and feeds exactly one fixture.", at: [-0.2, -0.9, 3.4], dist: 5.5, az: 0.2 },
        { t: "One cold line to each fixture", d: "Each line is a single length of tubing from the manifold to the fixture, with no joints hidden inside walls or ceilings. Joints are where leaks start.", at: [1, 1.5, -1], dist: 21, az: 0.9, el: 0.4 },
        { t: "Hot lines from a second manifold", d: "The water heater feeds a hot manifold, which sends a dedicated hot line to each fixture the same way.", at: [-1, 0, -1], dist: 14, az: 0.6, el: 0.4 },
        { t: "What you gain", d: "One fixture can be shut off without touching the others, and a shower holds its temperature when someone else opens a tap. The cost is more tubing and a wall of valves to find space for.", at: [-0.2, -0.9, 3.4], dist: 7, az: 0.5 }
      ],
      watch: ["Unlabelled manifold ports: label them once and they save time for years", "PEX left in sunlight, which breaks it down", "Tubing run tight around corners with no room to expand", "The main shut-off still matters: know where it is"],
      build(b) {
        tankBody(b);
        waterLines(b, { svc: 0, cold: null, hot: null });
        b.box([0.1, -0.95, 3.82], [1.3, 0.2, 0.1], 0x2b4f7a); b.box([0.1, -0.6, 3.82], [1.3, 0.2, 0.1], 0x7a3328);
        b.pipe("cold", [[-0.8, -1.25, 3.6], [-0.8, -0.95, 3.6], [-0.55, -0.95, 3.8]], { r: 0.035, st: 1, speed: 0.6 });
        b.pipe("cold", [[-0.4, -0.95, 3.74], [-0.4, 0.3, 3.74], [-1.2, 0.3, 3.74], [-1.2, 0.3, -3.3], [-1.66, 0.3, -3.3], [-1.66, TOP, -3.3]], { r: 0.032, st: 3, speed: 0.6 });
        b.pipe("hot", [[-1.94, TOP, -3.3], [-1.94, 0.22, -3.3], [-1.05, 0.22, -3.3], [-1.05, 0.22, 3.74], [-0.45, 0.22, 3.74], [-0.45, -0.6, 3.76]], { r: 0.032, st: 3, speed: 0.6 });
        // one line per fixture: [x at the fixture, the wall z it rises in, height it ends at, takes hot?]
        const fix = [[1.3, -3.78, Y1 + 0.95, 1], [1.6, -3.78, Y2 + 0.9, 1], [2.88, -3.78, Y2 + 0.55, 0], [4.84, -3.78, Y2 + 0.75, 1], [3.58, -3.86, YB + 1.15, 1], [-0.2, -4.12, 0.36, 0]];
        fix.forEach(([x, z, y, hot], i) => {
          const mx = -0.3 + i * 0.16, lane = 3.2 - i * 0.12, back = -3.3 - i * 0.06;
          b.glow([mx, -0.95, 3.75], [0.06, 0.1, 0.03], KIND.cold.c);
          b.pipe("cold", [[mx, -0.95, 3.76], [mx, 0.36, 3.76], [mx, 0.36, lane], [4.3 - i * 0.12, 0.36, lane], [4.3 - i * 0.12, 0.36, back], [x, 0.36, back], [x, 0.36, z], [x, y, z]].filter((p, k, a) => !(k === 3 || k === 4) || x > 0.5), { r: 0.02, st: 2, speed: 0.6 });
          if (hot) {
            b.glow([mx + 0.06, -0.6, 3.75], [0.06, 0.1, 0.03], KIND.hot.c);
            b.pipe("hot", [[mx + 0.06, -0.6, 3.76], [mx + 0.06, 0.28, 3.76], [mx + 0.06, 0.28, lane - 0.05], [4.36 - i * 0.12, 0.28, lane - 0.05], [4.36 - i * 0.12, 0.28, back + 0.05], [x - 0.12, 0.28, back + 0.05], [x - 0.12, 0.28, z - 0.04], [x - 0.12, y, z - 0.04]], { r: 0.02, st: 3, speed: 0.6 });
          }
        });
        b.label("Main shut-off and meter", [-0.8, -1.7, 3.6], 0); b.label("Cold manifold", [0.1, -0.95, 3.82], 1); b.label("Hot manifold", [0.1, -0.6, 3.82], 3); b.label("One line per fixture", [4.0, 0.36, 0], 2);
        b.label("Kitchen", AT.kitchen, 2); b.label("Bathroom", AT.bath, 2); b.label("Water heater", [-1.8, -0.7, -3.3], 3); b.label("A valve for every line", [0.6, -0.78, 3.82], 4);
        b.label("Manifolds", [0.1, -0.6, 3.82], 0, { key: true }); b.label("Water heater", [-1.8, -0.7, -3.3], 0, { key: true });
      }
    }
  ]
};

/* ------------------------------------------------------------------ drains */
// drain, waste and vent piping. st: stages for { trap, branch, stack, vent, out }
export function dwv(b, st) {
  const S = typeof st === "number" ? { trap: st, branch: st, stack: st, vent: st, out: st } : st;
  const br = { r: 0.035, st: S.branch, speed: 0.5 }, yb = Y2 - 0.2;
  // water seals in the traps
  [[4.2, Y2 - 0.12, -3.5], [2.88, Y2 + 0.1, -3.6], [1.6, Y2 + 0.5, -3.8], [1.3, Y1 + 0.55, -3.8], [3.6, YB + 0.85, -3.82], [-2.9, YB - 0.1, -1.8]].forEach((p) => b.glow(p, [0.13, 0.1, 0.1], KIND.cold.c));
  b.pipe("drain", [[4.2, Y2 - 0.05, -3.5], [4.2, yb, -3.5], [4.2, yb, -3.8], [2.3, yb - 0.06, -3.8]], br);
  b.pipe("drain", [[2.88, Y2, -3.6], [2.88, yb - 0.02, -3.6], [2.88, yb - 0.03, -3.8]], { ...br, r: 0.05 });
  b.pipe("drain", [[1.6, Y2 + 0.5, -3.8], [1.6, yb, -3.8], [2.3, yb - 0.04, -3.8]], br);
  b.pipe("drain", [[1.3, Y1 + 0.55, -3.8], [1.3, Y1 + 0.28, -3.8], [2.3, Y1 + 0.2, -3.8]], br);
  b.pipe("drain", [[3.6, YB + 0.95, -3.82], [3.6, -2.55, -3.82], [2.3, -2.6, -3.82]], br);
  b.cyl([-2.9, YB + 0.01, -1.8], 0.1, 0.02, 0x59636e);
  b.pipe("drain", [[-2.9, YB, -1.8], [-2.9, -2.6, -1.8], [1.9, -2.72, 1.2]], br);
  // the stack, then the building drain under the slab
  b.pipe("drain", [[2.3, yb, -3.8], [2.3, -2.6, -3.8]], { r: 0.055, st: S.stack, speed: 0.7 });
  b.pipe("drain", [[2.3, -2.6, -3.8], [2.3, -2.62, -3.2], [1.8, -2.75, 1.5], [1.8, -2.82, 3.9]], { r: 0.055, st: S.stack, speed: 0.5 });
  // vents: air comes down from the roof behind the water
  const vt = Y2 + 1.5, top = roofY(-3.8) + 0.5, v = { r: 0.03, st: S.vent, speed: 0.4 };
  b.pipe("vent", [[2.3, top, -3.8], [2.3, yb, -3.8]], { ...v, r: 0.045 });
  b.pipe("vent", [[2.3, vt, -3.8], [1.0, vt, -3.8], [1.0, Y1 + 0.6, -3.8], [1.3, Y1 + 0.6, -3.8]], v);
  b.pipe("vent", [[1.6, vt, -3.8], [1.6, Y2 + 0.55, -3.8]], v);
  b.pipe("vent", [[2.3, vt, -3.8], [4.2, vt, -3.8], [4.2, Y2, -3.62]], v);
  b.emit("vent", { at: [2.3, top + 0.9, -3.8], dir: [0, -1, 0], len: 0.9, spread: 0.12, n: 8, st: S.vent, speed: 0.4, size: 0.9 });
  // cleanout, lateral and the city main
  b.pipe("drain", [[1.8, -2.8, 3.4], [1.8, YB, 3.4]], { r: 0.05, st: S.out, speed: 0 }); b.cyl([1.8, YB + 0.02, 3.4], 0.09, 0.04, 0xb9beba);
  b.pipe("drain", [[1.8, -2.82, 3.9], [1.8, -3.15, 9.0]], { r: 0.06, st: S.out, speed: 0.5 });
  b.pipe("drain", [[-9.5, -3.2, 9.0], [9.5, -3.2, 9.0]], { r: 0.14, st: S.out, speed: 0.35 });
}

export const DRAINS = {
  id: "drains", name: "Drains and vents", group: "Water", pick: "View",
  icon: "M4 4h16M8 4v5a4 4 0 0 0 8 0V4M12 13v8M9 21h6",
  summary: "Supply water is pushed by pressure. Waste water has only gravity. Every drain pipe slopes downhill, and a second set of pipes lets air in so the water can flow.",
  variants: [
    {
      id: "gravity", name: "How it drains",
      blurb: "Used water falls through sloped pipes to a vertical stack, then runs under the basement floor and out to the city sewer. Traps and vents keep sewer gas out of the house along the way.",
      facts: [["Slope", "About 2 cm per metre (¼ inch per foot)"], ["Stack", "75–100 mm pipe; cast iron or ABS plastic"], ["Lateral", "Yours to maintain to the property line"], ["Older lines", "Clay tile before about 1980, prone to roots"]],
      steps: [
        { t: "Every fixture has a trap", d: "The bend under each sink, tub and floor drain stays full of water. That plug of water is all that stops sewer gas rising into the room. A drain that is never used can dry out and start to smell.", at: [2.6, Y2 + 0.3, -3.5], dist: 8, az: 0.6 },
        { t: "Branch drains slope to the stack", d: "From each trap, a pipe slopes gently downhill inside the floor to the main stack. Too little slope and solids settle; too much and the water outruns them.", at: [2.6, 2.4, -3.6], dist: 13, az: 0.5, el: 0.2 },
        { t: "The stack and the building drain", d: "Waste drops down the vertical stack to below the basement floor, then runs along the building drain, still sloping, toward the street.", at: [2.0, -1.5, -0.5], dist: 15, az: 0.9, el: 0.25 },
        { t: "Vents let air in behind the water", d: "Water moving down a pipe pushes air ahead of it and pulls air behind it. Without a vent it would suck the traps dry, the way a finger over a straw holds liquid in. Vent pipes join the stack and end open above the roof.", at: [2.5, Y2 + 1.8, -3.7], dist: 14, az: 0.5, el: 0.15 },
        { t: "The cleanout and the lateral", d: "A capped cleanout in the basement floor gives access to the line. Beyond the wall, the sewer lateral carries everything to the city main. Tree roots, grease and sagging sections in the lateral cause most backups.", at: [1.6, -2.4, 5.5], dist: 15, az: 0.4, el: 0.2 }
      ],
      watch: ["Gurgling drains or a toilet that bubbles when the washer drains (a blocked vent or a line starting to clog)", "Several fixtures backing up at once: that is the main line, not one drain", "A sewer smell near a floor drain (the trap has dried out: pour in water)", "Mature trees over the line, or a house built before 1980 that has never had a camera inspection"],
      build(b) {
        dwv(b, { trap: 0, branch: 1, stack: 2, vent: 3, out: 4 });
        b.label("Trap: a water seal", [1.6, Y2 + 0.5, -3.8], 0); b.label("Tub trap", [4.2, Y2 - 0.12, -3.5], 0); b.label("Kitchen trap", [1.3, Y1 + 0.55, -3.8], 0); b.label("Branch drain", [3.4, Y2 - 0.2, -3.8], 1);
        b.label("Main stack", [2.3, 1.2, -3.8], 2); b.label("Building drain under the slab", [1.9, -2.7, 0.5], 2); b.label("Vent through the roof", [2.3, roofY(-3.8) + 0.5, -3.8], 3); b.label("Vent pipes", [3.4, Y2 + 1.5, -3.8], 3);
        b.label("Cleanout", [1.8, YB, 3.4], 4); b.label("Sewer lateral", [1.8, -3.0, 6.5], 4); b.label("City sewer main", [-3, -3.2, 9.0], 4);
        b.label("Main stack", [2.3, 1.2, -3.8], 0, { key: true }); b.label("Roof vent", [2.3, roofY(-3.8) + 0.5, -3.8], 0, { key: true }); b.label("To the city sewer", [1.8, -3.0, 7.5], 0, { key: true });
      }
    },
    {
      id: "backwater", name: "Backwater valve",
      blurb: "In a severe storm the city sewer can fill faster than it drains. A backwater valve is a one-way flap in your line that lets waste out and closes if anything tries to come back.",
      facts: [["Where", "In the main line, under the basement floor near the front wall"], ["Works by", "A flap that floats shut on reverse flow"], ["Upkeep", "Open the access lid and clean the flap once a year"], ["While closed", "Nothing in the house can drain"]],
      steps: [
        { t: "Normally everything flows out", d: "Day to day the flap lies open and waste passes straight through to the city main.", at: [1.8, -2.2, 4], dist: 13, az: 0.4, el: 0.2 },
        { t: "A big storm fills the main", d: "In older areas, rain and sewage can share pipes, and in any area a blocked or overloaded main can fill. The level in the main rises above the level of your basement floor.", at: [1, -2.4, 8.5], dist: 15, az: 0.3, el: 0.2 },
        { t: "Sewage tries to come back", d: "Water finds its own level. Without a valve, it runs back up your lateral and comes out of the lowest opening in the house, which is the basement floor drain.", at: [1.8, -2.6, 5.5], dist: 11, az: 0.5, el: 0.2 },
        { t: "The flap closes", d: "Reverse flow lifts the flap and holds it shut against its seal. The harder the main pushes, the tighter it closes.", at: [1.8, -2.6, 3.0], dist: 6.5, az: 0.5 },
        { t: "Wait before you use water", d: "While the flap is closed, nothing can leave the house either. Running a shower or the washing machine during the storm fills your own pipes and floods the basement from inside.", at: [0, -1, 0], dist: 22, az: 0.62, el: 0.3 }
      ],
      watch: ["A valve nobody has opened in years: debris can hold the flap open", "No access lid in the floor, or one that has been carpeted or tiled over", "Insurers often ask whether one is fitted before they offer sewer-backup cover", "Downspouts wired into the sewer line, which add to the problem"],
      build(b) {
        dwv(b, 0);
        b.box([1.8, -2.74, 3.0], [0.34, 0.3, 0.5], 0x2f3a44); b.box([1.8, YB + 0.02, 3.0], [0.4, 0.04, 0.4], 0xb9beba);
        b.line([[1.8, -2.58, 3.0], [1.8, YB, 3.0]], 0xb9beba);
        b.emit("storm", { at: [0, 5, 9.2], dir: [0, -1, 0], len: 5, spread: 0.2, n: 70, st: 1, speed: 0.7, size: 0.8, area: [18, 0, 2.4] });
        b.pipe("storm", [[-9.5, -3.2, 9.0], [9.5, -3.2, 9.0]], { r: 0.17, st: 1, speed: 0.6 });
        b.pipe("storm", [[1.8, -3.15, 9.0], [1.8, -2.84, 3.3]], { r: 0.075, st: 2, speed: 0.5, to: "drain" });
        b.glow([1.8, -2.74, 3.26], [0.26, 0.24, 0.03], 0xc6f24e);
        b.label("Flap open", [1.8, -2.74, 3.0], 0); b.label("City main, running full", [-3, -3.2, 9.0], 1); b.label("Reverse flow", [1.8, -3.0, 6.0], 2); b.label("Floor drain: the lowest opening", [-2.9, YB, -1.8], 2);
        b.label("Flap closed", [1.8, -2.74, 3.26], 3); b.label("Access lid", [1.8, YB, 3.0], 3); b.label("Nothing can drain until it reopens", [2.3, 0.5, -3.8], 4);
        b.label("Backwater valve", [1.8, YB, 3.0], 0, { key: true }); b.label("City sewer main", [-3, -3.2, 9.0], 0, { key: true });
      }
    }
  ]
};

/* ------------------------------------------------------------------ rain and groundwater */
export const DRAINAGE = {
  id: "drainage", name: "Rain and groundwater", group: "Water",
  icon: "M7 14a4 4 0 1 1 1.2-7.8A5 5 0 0 1 18 8a3 3 0 0 1 0 6M8 18v2M12 17v3M16 18v2",
  summary: "A basement stays dry because water is led away from it at every level: off the roof, across the ground, and out from around the footing.",
  variants: [
    {
      id: "rain", name: "A rainy day",
      blurb: "Most wet basements start at the roof. A modest house roof sheds thousands of litres in one storm, and where that water lands decides how hard everything below ground has to work.",
      facts: [["Downspouts", "Discharge about 2 m from the foundation"], ["Grading", "Ground should fall away from the house on every side"], ["Sump pump life", "About 7–10 years"], ["Test", "Pour a bucket of water into the pit each spring"]],
      steps: [
        { t: "The roof collects it, the eavestroughs catch it", d: "Rain runs down the shingles into the eavestroughs. A trough clogged with leaves overflows and drops the whole roof's water beside the foundation.", at: [0, 6.2, 2], dist: 20, az: 0.5, el: 0.3 },
        { t: "Downspouts carry it away from the wall", d: "Each downspout needs an extension that lets the water go about two metres out, onto ground that slopes away. A downspout that ends at the wall undoes everything else.", at: [5.3, 1.5, 5.2], dist: 11, az: 0.9, el: 0.2 },
        { t: "The ground slopes away from the house", d: "Soil settles beside a foundation over the years and starts to tip water back toward the wall. Topping up the grade is the cheapest basement repair there is.", at: [0, 0.2, 5.5], dist: 18, az: 0.3, el: 0.35 },
        { t: "Weeping tile drains the footing", d: "Water that still soaks down meets a perforated pipe laid in gravel around the base of the foundation. It collects groundwater before the level can rise against the wall.", at: [2, -2.4, 3], dist: 16, az: 0.8, el: 0.2 },
        { t: "The sump pump lifts it out", d: "The weeping tile empties into a pit in the basement floor. When the water reaches a float switch, the pump sends it up and out through a pipe, discharging on your own lot well clear of the house.", at: [4.6, -1.2, 0.8], dist: 9, az: 1.2, el: 0.2 },
        { t: "When it fails", d: "Storms are when pumps are needed and when power goes out. A battery backup, a high-water alarm and a discharge line that cannot freeze shut are what stand between a storm and a flooded basement.", at: [4.4, -2.0, 0.6], dist: 6, az: 1.0 }
      ],
      watch: ["Eavestroughs overflowing in rain, or stains down the siding below them", "Soil, mulch or a flower bed sloping toward the wall", "White powdery deposits or damp patches on basement walls", "A sump pump that has not run in years: test it", "A discharge hose frozen solid, or one that ends at the wall"],
      build(b) {
        const ey = roofY(4.55) - 0.05, wy = -2.78;
        b.emit("storm", { at: [0, 13, 0], dir: [0.12, -1, 0], len: 6.5, spread: 0.1, n: 150, st: 0, speed: 0.75, size: 0.8, area: [15, 0, 13] });
        [1, -1].forEach((s) => {
          b.pipe("storm", [[-5.35 * s, ey, 4.6 * s], [5.3 * s, ey, 4.6 * s]], { r: 0.07, st: 0, speed: 0.5 });
          for (let x = -4; x <= 4; x += 2) b.pipe("storm", [[x, roofY(0.6) + 0.03, 0.6 * s], [x, ey + 0.08, 4.5 * s]], { r: 0.014, st: 0, speed: 0.9 });
          b.pipe("storm", [[5.3 * s, ey, 4.6 * s], [5.3 * s, 0.22, 4.6 * s], [5.3 * s, 0.1, 6.7 * s]], { r: 0.055, st: 1, speed: 0.9 });
          b.emit("storm", { at: [5.3 * s, 0.1, 6.7 * s], dir: [0.3 * s, -0.1, s], len: 1.6, spread: 0.3, n: 12, st: 1, speed: 0.5 });
          [-3, 0, 3].forEach((x) => b.emit("storm", { at: [x, 0.05, 4.3 * s], dir: [0, 0, s], len: 2.6, spread: 0.02, n: 7, st: 2, speed: 0.3, size: 0.8, area: [2.4, 0, 0] }));
          [-3, 3].forEach((x) => b.emit("storm", { at: [x, -0.1, 4.45 * s], dir: [0, -1, 0], len: 2.5, spread: 0.08, n: 9, st: 3, speed: 0.25, size: 0.8, area: [3.5, 0, 0.3] }));
        });
        b.line([[-5, 0.02, 4.02], [-5, 0.3, 4.02], [-5, 0.3, 4.02]], 0x58b7ff);
        // weeping tile loop to the sump, the pit, the pump and its discharge
        b.pipe("storm", [[-5.35, wy, -4.35], [-5.35, wy, 4.35], [5.35, wy, 4.35], [5.35, wy, 0.6], [4.5, wy, 0.6]], { r: 0.05, st: 3, speed: 0.45 });
        b.pipe("storm", [[-5.35, wy, -4.35], [5.35, wy, -4.35], [5.35, wy, 0.6]], { r: 0.05, st: 3, speed: 0.45 });
        b.cyl([4.4, YB - 0.38, 0.6], 0.3, 0.76, 0x27323a, { seg: 18 }); b.cyl([4.4, YB - 0.5, 0.6], 0.12, 0.3, 0x3f8f5a); b.glow([4.4, YB - 0.22, 0.6], [0.5, 0.02, 0.5], KIND.storm.c);
        b.pipe("storm", [[4.4, -2.6, 0.6], [4.4, 0.42, 0.6], [5.6, 0.42, 0.6], [5.6, 0.15, 0.6], [7.7, 0.08, 0.6]], { r: 0.04, st: 4, speed: 0.9 });
        b.emit("storm", { at: [7.7, 0.08, 0.6], dir: [1, -0.05, 0.2], len: 1.5, spread: 0.3, n: 12, st: 4, speed: 0.5 });
        b.box([4.85, YB + 0.5, 1.1], [0.2, 0.3, 0.4], 0x39424d); b.glow([4.74, YB + 0.55, 1.1], [0.012, 0.08, 0.08], 0xc6f24e);
        b.wire("wire", [[4.75, YB + 0.4, 1.1], [4.4, YB + 0.1, 0.9], [4.4, YB - 0.2, 0.7]], { st: 5 });
        b.label("Eavestrough", [0, ey, 4.6], 0); b.label("Downspout", [5.3, 3, 4.6], 1); b.label("Extension: about 2 m out", [5.3, 0.1, 6.7], 1); b.label("Ground slopes away", [0, 0.05, 5.6], 2);
        b.label("Weeping tile at the footing", [0, wy, 4.35], 3); b.label("Water soaking down", [3, -1.2, 4.45], 3); b.label("Sump pit and pump", [4.4, YB, 0.6], 4); b.label("Discharge on your own lot", [7.7, 0.08, 0.6], 4);
        b.label("Battery backup and alarm", [4.85, YB + 0.5, 1.1], 5);
        b.label("Eavestroughs", [0, ey, 4.6], 0, { key: true }); b.label("Weeping tile", [-5.35, wy, 0], 0, { key: true }); b.label("Sump pump", [4.4, YB, 0.6], 0, { key: true, go: "sump" });
      }
    }
  ]
};
