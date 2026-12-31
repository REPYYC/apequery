// Three ranges taken apart: electric, induction and gas. One unit is about 20 cm. The oven door is folded down and
// everything the range is connected to stands behind it. What is drawn follows each machine's own state.
import { WHITE, GLASS, WOOD } from "./room-kit.js";
import { KITCHEN_STOPS, cabinet, counter, hood, outlet as plate, panelDoor, range as closedRange, shell } from "./finish-kit.js";

const STEEL = 0xb9c0c4, DARK = 0x39424d, GREY = 0x6b7684, LIME = 0xc6f24e, RED = 0xc93a2a, HOT = 0xff5a2a, BLUE = 0x4aa8ff, BRASS = 0xc9a24a, WIRE = 0xffc94a, COPPER = 0xd08a4a;
const W = -2.1, T = 4.4, BX = 0.95, BZ = 0.75; // the wall, the cooktop, and how far the burners sit from the middle
const YOU = "you", PRO = "pro";

/* ------------------------------------------------------------------ parts that all three share */
const shared = {
  cavity: { g: "oven", name: "Oven box", what: "A steel box with a baked-on enamel lining and thick insulation around it.", how: "The insulation keeps the heat in, so the cabinets beside it stay safe. The enamel is a kind of glass, and that is why it wipes clean.", fails: "Foil or a liner on the bottom traps heat. It can melt onto the enamel and block the heat from rising.", check: "Keep foil off the bottom. Put a tray on the rack below to catch drips.", who: YOU, view: { dist: 13 } },
  rack: { g: "oven", name: "Oven racks", what: "Shelves that let hot air move around the food.", how: "The middle position is the most even. Higher is closer to the broiler. Lower browns the bottom more.", fails: "A rack that sticks usually lost its shine in a self-clean cycle.", check: "Take the racks out before a self-clean, unless the manual says to leave them. Rub a little cooking oil on the sides.", who: YOU },
  sensor: { g: "oven", name: "Temperature sensor", what: "A thin metal probe that tells the oven how hot it is.", how: "Its electrical resistance rises as it warms up. The control board reads that and turns the heat on and off. The air swings up and down around the number you set. That is normal.", fails: "A bad or bent sensor makes an oven run too hot, too cold, or stop with an error code.", check: "Put an oven thermometer on the middle rack for 30 minutes. If it is off by a steady amount, many ovens let you correct it in the settings.", who: YOU },
  ovent: { g: "oven", name: "Oven vent", what: "Lets steam and hot air out of the oven.", how: "It comes out at the back of the cooktop, or under the control panel. An oven that is sealed tight would not brown food well.", fails: "If a pan or foil covers it, heat builds up and can harm the controls.", check: "Know where yours is. Keep plastic and towels away from it. Hot air comes out whenever the oven is on.", who: YOU },
  conv: { g: "oven", name: "Convection fan", what: "Blows the hot air around, so that food cooks faster and more evenly.", how: "Moving air strips away the cool layer around the food. Most recipes need about 15 °C less, or a little less time. Better models have a heater around the fan as well.", fails: "A rattle or a squeal is the fan or its bearing.", check: "Listen with the oven cool and the fan on. Noise means a technician, but the oven still works without it.", who: PRO },
  board: { g: "door", name: "Control board", what: "The clock, the timer and the brain of the oven.", how: "It reads the sensor and switches the oven heat on and off with small relays. That is the click you hear while it bakes.", fails: "Dead display, or a letter and a number that flash. Heat and power bumps are hard on it.", check: "Turn the breaker off for a minute, then on again. If a code comes back, look it up in the manual.", who: YOU },
  door: { g: "door", name: "Oven door", what: "Two or more panes of glass with air between them.", how: "The air gaps keep the outside cool enough to touch by accident. We drew it open and see-through. Most doors lift off for cleaning.", fails: "Weak hinges let heat out at the top. A chip in the glass can make the whole pane shatter later.", check: "Close it on a slip of paper. The paper should drag when you pull it. Never stand or sit on an open door.", who: YOU, view: { dist: 13 } },
  gasket: { g: "door", name: "Door seal", what: "A woven rope around the opening that keeps the heat in.", how: "It is made to take the heat, and it has a gap or two on purpose so that air can get in.", fails: "If it is torn or flat, the oven heats slowly and the knobs get hot.", check: "Look for tears. Do not scrub it or use oven cleaner on it.", who: YOU },
  drawer: { g: "door", name: "Bottom drawer", what: "Storage, a warming drawer or, on some gas ranges, the broiler.", how: "Pull it right out and you can see the floor behind the range, the bracket and often the hook-ups.", fails: "Paper, plastic or oil stored here can heat up under the oven.", check: "Store only metal and glass here. Shine a light in once a year, and clear out the dust.", who: YOU },
  bracket: { g: "behind", name: "Anti-tip bracket", what: "A small piece of steel that stops the range from falling forward.", how: "It is screwed to the floor or the wall. One back foot slides under it. Without it, weight on the open door can tip the whole range over, with hot pots on top.", fails: "It is often left in the box, or the range was pushed back and missed it.", check: "Take the pots off. Hold the back edge and gently try to tip the range forward. It should stop almost at once. If not, get the bracket fixed before you cook again.", who: YOU, view: { az: 0.7, el: 0.2, dist: 8 } },
  feet: { g: "behind", name: "Levelling feet", what: "Four feet that screw up and down.", how: "If the range is level, oil lies flat in the pan and cakes rise evenly. A back foot also hooks into the bracket.", fails: "Rocking, or a cake that is thick on one side.", check: "Put a level on an oven rack. Turn the feet with a wrench.", who: YOU },
};
const breaker = (big) => big
  ? { g: "behind", name: "Double breaker", what: "Two breakers joined together that feed the range alone.", how: "Each half gives 120 volts. Together they give the 240 volts that the heaters need. For most ranges this is a 40 amp pair. The label on the range says what it needs.", fails: "If only half of it fails, you can get a lit clock and an oven that barely heats.", check: "Turn it fully off, then on, one time. If it trips again, leave it off and call an electrician.", who: YOU, view: { az: 0.35, el: 0.12, dist: 7 } }
  : { g: "behind", name: "Breaker", what: "Protects the small circuit that runs the clock, the sparks and the oven igniter.", how: "A gas range needs only a normal 120 volt outlet. The heat comes from the gas.", fails: "If it trips, the oven will not light. Many top burners can still be lit with a match, if the manual allows it.", check: "Reset it once. If it trips again, leave it off.", who: YOU, view: { az: 0.35, el: 0.12, dist: 7 } };
const heavy = {
  outlet: { g: "behind", name: "Range outlet", what: "A large outlet with four slots, behind the range near the floor.", how: "Two slots carry power, one carries it back, and one is the ground. Ordinary plugs do not fit, and that is the point.", fails: "A loose plug gets very hot. Look for brown marks or a burnt smell.", check: "If you ever slide the range out, look at it. Do not pull a plug that looks burnt. Turn the breaker off first.", who: PRO, view: { az: 0.5, el: 0.15, dist: 8 } },
  cord: { g: "behind", name: "Range cord", what: "A cord as thick as a thumb, because it carries a lot of power.", how: "It has four wires inside. It needs a little slack so that the range can slide out for cleaning.", fails: "It can be crushed when the range is pushed back.", check: "Look at it when the range is out. Never run a range on an extension cord.", who: PRO, view: { az: 0.6, el: 0.2, dist: 8 } },
  block: { g: "behind", name: "Terminal block", what: "Where the cord joins the range, behind a small steel cover.", how: "Large screws clamp each wire. From here thinner wires go to the top, the oven and the clock.", fails: "A screw that works loose heats up and can melt the block. The oven may work on and off.", check: "Nothing here for you to open. It is live even when the range is off.", who: PRO, view: { az: 0.6, el: 0.2, dist: 8 } }
};
const ovenElec = {
  bake: { g: "oven", name: "Bottom element", what: "The heater that does most of the baking.", how: "It is a wire inside a metal tube, packed with powder that passes heat but not electricity. In many new ovens it is hidden under the floor.", fails: "A blister, a bright spot or a break. The oven is then very slow, or burns the top of the food.", check: "Set the oven to bake and look after a few minutes. It should glow evenly. If you see sparks, turn off the breaker.", who: YOU },
  broil: { g: "oven", name: "Top element", what: "The broiler. It browns food from above.", how: "It heats food mostly by glowing at it, the way the sun warms your face. It also helps the oven warm up faster.", fails: "If it is dead, broiling does nothing and warming up takes longer.", check: "Set it to broil and look. It should turn bright orange in a few minutes.", who: YOU }
};
const lock = { g: "door", name: "Door lock", what: "A motor-driven hook that holds the door shut during self-clean.", how: "Self-clean heats the oven to about 450 °C or more to burn spills to ash. The door cannot open until it has cooled down.", fails: "It can stay locked after a power cut, or after a self-clean.", check: "Wait until it is cold, then turn the breaker off for five minutes. Never force it. Run the hood during a self-clean, and keep pet birds out of the area.", who: YOU };

/* ------------------------------------------------------------------ what is different on top */
const topParts = {
  electric: {
    glass: { g: "top", name: "Glass top", what: "A sheet of tough ceramic glass that lets heat pass straight up.", how: "Heat goes up through it easily, but spreads sideways very little. That is why your hand can be safe beside a burner that is red hot.", fails: "A dropped pan can crack it. Sugar that boils over can pit it.", check: "If it is cracked, stop using it and turn off the breaker. Water can reach live parts. Lift pans, do not slide them.", who: YOU },
    element: { g: "top", name: "Burner elements", what: "Thin metal ribbons that glow under the glass.", how: "Electricity meets resistance in the ribbon, and that makes heat. The ribbon glows in seconds, but the glass and pan take minutes to catch up.", fails: "One ring stays dark, or half of a double ring does.", check: "Try each burner on high. If one stays cold, the element or its switch has failed.", who: PRO },
    limiter: { g: "top", name: "Heat limiter", what: "A rod across each burner that keeps the glass from getting too hot.", how: "The rod grows as it warms. At its limit it opens a switch, and the glow stops for a moment. So a burner that blinks on high is not broken.", fails: "If it sticks, the burner stays off, or the hot-surface light never goes out.", check: "Use flat pans that cover the ring. A small or bent pan makes it cut out far more often.", who: PRO },
    hotlight: { g: "top", name: "Hot surface light", what: "Warns you that the glass can still burn you.", how: "It stays on after the burner is off, until the glass has cooled.", fails: "If it is on all the time, the limiter is stuck.", check: "Trust it. Glass looks the same hot or cold.", who: YOU },
    coils: { g: "top", name: "Open coils", what: "Burners you can see and lift out. The older style.", how: "The coil plugs into a small socket. It touches the pan, so it takes a dented pan better than glass does. Newer ones have a sensor in the middle that limits the heat, to help prevent oil fires.", fails: "A loose socket sparks or heats on and off.", check: "With the breaker off and the coil cold, lift it and pull it out. Try it in another socket of the same size.", who: YOU },
    knobs: { g: "top", name: "Knobs and heat switches", what: "Each knob turns a switch that pulses the power.", how: "A burner has only one strength: full. On medium, the switch turns it on for a few seconds and then off for a few. The pan smooths it out.", fails: "A burner that is stuck on high, whatever the setting, has a bad switch.", check: "If a burner will not turn down or off, turn off the breaker. Do not use that burner.", who: PRO }
  },
  induction: {
    glass: { g: "top", name: "Glass top", what: "Tough ceramic glass. It is a shelf for the pan, not the heater.", how: "The magnetic field passes through it as if it were not there. The glass gets hot only from the pan sitting on it, so spills seldom burn on.", fails: "A dropped pan can crack it.", check: "If it is cracked, turn off the breaker and stop using it.", who: YOU },
    pan: { g: "top", name: "The pan", what: "On this range, the pan is the heater.", how: "The field makes small swirls of electric current in the bottom of the pan. Iron resists them, so it heats up. The handle and the glass do not.", fails: "Copper, glass and plain aluminium do not work. Neither does a bent bottom. The display flashes or shows a pan sign.", check: "Hold a fridge magnet to the bottom. If it grabs firmly, the pan will work.", who: YOU },
    coil: { g: "top", name: "Copper coils", what: "Flat spirals of copper wire under each cooking spot.", how: "Current rushes back and forth in the copper about 25,000 times or more each second. That makes a fast-changing magnetic field just above it. The coil itself is not meant to get hot.", fails: "One zone goes dead while the others work.", check: "Try the same pan on another zone. If it works there, the coil or its board is at fault.", who: PRO },
    inverter: { g: "top", name: "Power boards", what: "Turn house power into very fast power for the coils.", how: "Wall power changes direction 60 times a second. That is far too slow to heat a pan. Electronic switches on this board chop it into fast pulses. More pulse means more heat, with no waiting.", fails: "The most costly part to lose. It shows an error code, or half of the top stops.", check: "Turn the breaker off for a few minutes. If the code comes back, call. A surge protector for the house can help protect it.", who: PRO },
    coolfan: { g: "top", name: "Cooling fan", what: "Keeps the power boards from overheating.", how: "It pulls air in from below or behind, over the boards and out. It often runs on for a few minutes after you finish. That is normal.", fails: "If it is blocked or worn out, the top turns itself down or shuts off.", check: "Keep the air slots clear, front and back. Do not stuff the drawer under a cooktop.", who: YOU },
    tsensor: { g: "top", name: "Heat sensors", what: "Feel the glass under each pan.", how: "A small button in the middle of each coil touches the glass from below. If an empty pan gets too hot, it cuts the power.", fails: "A wrong reading makes a zone shut off too early.", check: "Never heat an empty pan on high. It gets hot faster than the sensor can feel.", who: PRO },
    touch: { g: "top", name: "Touch controls", what: "Buttons that feel your finger through the glass.", how: "They sense the tiny electric change that a finger makes. Water on the glass can look like a finger.", fails: "If they are wet or greasy, they beep, switch off or do nothing.", check: "Wipe them dry. Look for a small lock sign. Hold it for a few seconds to unlock.", who: YOU }
  },
  gas: {
    grate: { g: "top", name: "Grates", what: "Heavy iron frames that hold the pan above the flame.", how: "The gap matters. It leaves the flame the air it needs and room to spread.", fails: "Missing rubber feet let a grate rock.", check: "Set each one flat. A pan should not wobble.", who: YOU },
    burner: { g: "top", name: "Burner heads and caps", what: "Rings with small holes where the gas burns.", how: "Gas rushes in through a tiny jet and pulls air along with it. The mix comes out of the holes and burns. It should be blue and steady, with a sharp shape.", fails: "Yellow, tall or lazy flames mean dirt, a crooked cap or too little air. That can make carbon monoxide.", check: "When cold, lift off the cap, clear the holes with a pin, dry it well and set it back flat. If it is still yellow, stop using it and call.", who: YOU },
    spark: { g: "top", name: "Spark tips", what: "Small white posts that click and light the gas.", how: "A spark jumps from the tip to the burner, several times a second. On most ranges all of them click at once, whichever knob you turn.", fails: "Clicking without end usually means water or food on a tip.", check: "Let it dry, and brush the tip gently. If there is no click, check the plug. Turn the knob off if it does not light in a few seconds, and let the gas clear.", who: YOU },
    knobs: { g: "top", name: "Knobs and gas valves", what: "Each knob opens a small gas valve.", how: "Push and turn. The push is a safety, so that a bump does not turn on the gas. High comes first and low is at the far end.", fails: "A stiff knob, or a flame that does not go down.", check: "Pull off the knob to clean it. Never oil or open the valve. If you have small children, use knob covers.", who: PRO },
    manifold: { g: "top", name: "Gas manifold", what: "The pipe inside the range that feeds every valve.", how: "Gas waits here at a low, steady pressure. Thin tubes run from each valve to its burner.", fails: "A leak at a joint. You smell it near the front.", check: "Never look for a leak with a flame. If you smell gas, leave and call from outside.", who: PRO }
  }
};
const gasOven = {
  oburner: { g: "oven", name: "Oven burner", what: "A steel tube with holes, under the oven floor.", how: "It works like the burners on top, but far bigger. The flame is hidden, and the heat comes up through slots at the sides.", fails: "Rust or a blocked hole gives an uneven or yellow flame, soot, or a bad smell.", check: "Look through the slots while it is lit. The flame should be blue and even. If it is not, stop using it.", who: PRO },
  glow: { g: "oven", name: "Glow igniter", what: "A small bar that glows orange and lights the oven.", how: "It heats for about 30 to 90 seconds. No gas flows until it is hot enough to light it. That wait is a safety feature.", fails: "The most common reason a gas oven will not heat. It gets weak with age, so it may glow but never open the valve.", check: "Look in from the bottom drawer. If it glows for more than two minutes and nothing lights, turn the oven off and call.", who: PRO },
  safety: { g: "oven", name: "Oven safety valve", what: "Keeps gas out of the oven until it can burn.", how: "It opens only when enough current flows through the igniter. If the igniter dies, the valve shuts by itself. No glow means no gas.", fails: "It seldom fails. The weak igniter usually gets the blame, and should.", check: "Nothing for you to open here.", who: PRO },
  broilb: { g: "oven", name: "Broiler burner", what: "A burner at the top of the oven for browning.", how: "Its flame heats a metal screen until it glows. In some older ranges the broiler is in the bottom drawer instead, right under the oven burner.", fails: "Slow to light, or lights with a thump.", check: "A thump means that gas gathered before it lit. Turn it off and call.", who: PRO }
};
const gasBack = {
  shutoff: { g: "behind", name: "Gas shut-off valve", what: "Stops the gas to the range only.", how: "It is on the pipe behind the range or in the next cabinet. A quarter turn closes it. When the handle lies across the pipe, it is off.", fails: "It seizes, or nobody knows where it is.", check: "Find yours today. Look with the bottom drawer out. But if you smell gas, do not stop to look for it. Leave first.", who: YOU, view: { az: 0.5, el: 0.15, dist: 8 } },
  flex: { g: "behind", name: "Flexible connector", what: "A ribbed metal hose between the wall valve and the range.", how: "It bends so that the range can slide out. It is made to be used once, for one range.", fails: "It can crack from being bent again and again, or be crushed. Very old uncoated brass ones are known to fail.", check: "Use a new one with every new range. In most places this hook-up must be done by a licensed gas fitter.", who: PRO, view: { az: 0.6, el: 0.2, dist: 8 } },
  regulator: { g: "behind", name: "Pressure regulator", what: "Holds the gas at a low, steady pressure.", how: "A soft disc and a spring open and close a small gap. The flame stays the same when the furnace starts up or the pressure in the street changes.", fails: "All the flames are too low, too high or change by themselves.", check: "If every burner is weak, call. This is also changed over when a range is set up for propane.", who: PRO, view: { az: 0.6, el: 0.2, dist: 8 } },
  outlet: { g: "behind", name: "Wall outlet", what: "An ordinary 120 volt outlet for the clock, light, sparks and oven igniter.", how: "A gas range still needs power. In a power cut the oven will not light.", fails: "If it is dead, there is no clicking and no clock.", check: "Do not use an extension cord. The ground pin must stay on the plug.", who: YOU, view: { az: 0.5, el: 0.15, dist: 8 } },
  cord: { g: "behind", name: "Power cord", what: "A plain cord with a three-pin plug.", how: "It should hang clear of the oven vent and the gas connector.", fails: "It can melt if it touches the hot back of the range.", check: "Look at it when the range is out.", who: YOU, view: { az: 0.6, el: 0.2, dist: 8 } }
};

/* ------------------------------------------------------------------ what happens, stage by stage */
// top: how hard the front burner works (0 off, 1 low, 2 high); pan and oven are temperatures in °C
const PH = {
  electric: [
    { id: "on", t: "Turn on a burner", min: [0, 1], pan: 25, oven: 20, W: 2400, top: 2, cam: "top", on: ["knobs", "element", "glass", "cord"], d: "The knob closes a switch, and 240 volts goes to one ring. The ribbon glows orange in a few seconds. The pan does not feel much yet. The heat has to get through the glass first." },
    { id: "boil", t: "Bring to a boil", min: [1, 9], pan: 100, oven: 20, W: 2400, top: 2, cam: "top", on: ["element", "limiter", "glass", "hotlight"], d: "The glow heats the glass, and the glass heats the pan where they touch. If the glass gets too hot, the limiter blinks the ring off for a moment. A flat pan with a lid saves the most time." },
    { id: "low", t: "Turn it down", min: [9, 20], pan: 95, oven: 20, W: 700, top: 1, cam: "top", on: ["knobs", "element", "hotlight"], d: "On low, the ring is not weaker. The switch turns it on for a few seconds and then off for longer. The glass stays hot, so the pan cools down slowly. Lift the pan off if it is about to boil over." },
    { id: "pre", t: "Warm up the oven", min: [20, 32], pan: 60, oven: 120, W: 3400, bake: 1, broil: 1, cam: "oven", on: ["board", "bake", "broil", "sensor", "cavity"], d: "The board sends power to the bottom element, and often the top one too. The sensor climbs. The beep often comes before the walls are fully hot, so give it a few more minutes for baking." },
    { id: "bake", t: "Bake", min: [32, 62], pan: 30, oven: 180, W: 1000, bake: 1, cam: "oven", on: ["sensor", "board", "bake", "rack", "ovent"], d: "The oven does not hold one exact heat. The board clicks the element on when the sensor drops, and off when it rises. Each time you open the door, a lot of the hot air falls out." },
    { id: "broil", t: "Broil", min: [62, 67], pan: 25, oven: 230, W: 3000, broil: 1, cam: "oven", on: ["broil", "door", "ovent"], d: "Now only the top element is on, at full power. It glows right at the food and browns the surface in minutes. Stay with it. Broiling is where a forgotten dinner turns into a fire." },
    { id: "off", t: "Off, but still hot", min: [67, 97], pan: 25, oven: 120, W: 5, on: ["hotlight", "glass", "ovent"], d: "The power is off, but the glass can burn you for a good half hour. The hot surface light is there for that. The oven stays hot for even longer." }
  ],
  induction: [
    { id: "find", t: "Looks for a pan", min: [0, 1], pan: 20, oven: 20, W: 20, field: 1, cam: "top", on: ["touch", "coil", "pan"], d: "When you turn on a zone, the coil sends out short, weak pulses to feel for iron. No pan, or the wrong kind, and nothing happens. It will not heat a hand, a spoon or an empty spot." },
    { id: "boil", t: "Boil, fast", min: [1, 5], pan: 100, oven: 20, W: 3000, top: 2, cam: "top", on: ["inverter", "coil", "pan", "coolfan"], d: "The power boards drive the coil hard. The bottom of the pan heats up by itself, right where the food is. Very little is wasted, so water boils in about half the time. A buzz or a hum from the pan is normal." },
    { id: "low", t: "Turn it down", min: [5, 16], pan: 92, oven: 20, W: 300, top: 1, cam: "top", on: ["touch", "inverter", "tsensor", "pan"], d: "The change is instant, as it is with gas. There is no red-hot ring underneath, so the bubbles drop at once. On very low settings many models pulse on and off." },
    { id: "lift", t: "Lift the pan", min: [16, 17], pan: 85, oven: 20, W: 5, lift: 1, cam: "top", on: ["pan", "coil", "glass"], d: "Take the pan away and the heating stops by itself within a second or two. The glass is still hot where the pan was, but only as hot as the pan made it. This removes one common cause of kitchen fires." },
    { id: "pre", t: "Warm up the oven", min: [17, 29], pan: 50, oven: 120, W: 3400, bake: 1, broil: 1, cam: "oven", on: ["board", "bake", "broil", "sensor", "cavity"], d: "The oven has no magnets. It is a normal electric oven with glowing elements, the same as in any electric range. Any pan works in here." },
    { id: "bake", t: "Bake", min: [29, 59], pan: 25, oven: 180, W: 1000, bake: 1, cam: "oven", on: ["sensor", "board", "bake", "rack", "ovent"], d: "The board clicks the element on and off to stay near the number you set. The heat swings up and down a little. Good recipes allow for that." },
    { id: "off", t: "Off, and cooling itself", min: [59, 69], pan: 25, oven: 120, W: 30, cool: 1, on: ["coolfan", "inverter", "glass"], d: "You may hear a fan for a few minutes after everything is off. It is cooling the electronics. Do not turn off the breaker to stop it." }
  ],
  gas: [
    { id: "spark", t: "Click, then flame", min: [0, 1], pan: 20, oven: 20, G: 3.5, W: 10, top: 2, sparks: 1, cam: "top", on: ["knobs", "manifold", "spark", "burner"], d: "Push and turn the knob. The valve opens, gas reaches the ring, and sparks light it within a second or two. If it does not light in a few seconds, turn it off. Let the gas clear before you try again." },
    { id: "boil", t: "Bring to a boil", min: [1, 10], pan: 100, oven: 20, G: 3.5, W: 5, top: 2, cam: "top", on: ["burner", "grate", "manifold"], d: "The flame heats the pan at once, but more than half of the heat slips past the sides and into your kitchen. Keep the flame under the pan, not up its sides. It also makes exhaust, so turn on the hood first." },
    { id: "low", t: "Turn it down", min: [10, 22], pan: 95, oven: 20, G: 0.4, W: 5, top: 1, cam: "top", on: ["knobs", "burner"], d: "Less gas means a smaller flame, right away. On the lowest setting, check that a draft has not blown it out. Many ranges sold here will not shut off the gas by themselves if that happens." },
    { id: "glow", t: "The oven waits", min: [22, 23], pan: 60, oven: 20, G: 0, W: 380, glow: 1, cam: "oven", on: ["board", "glow", "safety"], d: "You turn on the oven and nothing seems to happen. The glow bar is heating up. The safety valve stays shut until the bar is hot enough to light the gas. It takes about a minute." },
    { id: "pre", t: "Warm up the oven", min: [23, 35], pan: 40, oven: 120, G: 5, W: 380, glow: 1, bake: 1, cam: "oven", on: ["safety", "oburner", "glow", "sensor", "ovent"], d: "The valve opens and the burner lights with a soft whoosh. The igniter stays on as long as the gas flows. Water vapour from the flame makes a gas oven a bit more moist than an electric one." },
    { id: "bake", t: "Bake", min: [35, 65], pan: 25, oven: 180, G: 1.8, W: 150, glow: 1, bake: 1, cam: "oven", on: ["sensor", "board", "oburner", "rack", "ovent"], d: "The board shuts the flame off when it is hot enough, then lights it again when it cools. You hear a click, a pause and a whoosh. All the exhaust comes out of the oven vent into the kitchen, so keep the hood on." },
    { id: "off", t: "Off, and one last look", min: [65, 75], pan: 25, oven: 110, G: 0, W: 5, on: ["knobs", "grate", "shutoff"], d: "Every knob should point to off, with no flame and no smell. Grates stay hot for a long time. If you ever smell gas when everything is off, leave the house and call from outside." }
  ]
};

/* ------------------------------------------------------------------ hook-ups */
const holdDown = { id: "hold", name: "Held in place", kind: "hold", pick: () => null, lead: "A range is heavy, but it is not steady. An open oven door is a long lever.",
  chain: [["feet", "Stands on four feet", "They are set so that the cooktop is level with the counter."], ["bracket", "Hooks under the bracket", "A back foot slides into it when the range is pushed home."], ["drawer", "You can check it from here", "Pull out the bottom drawer and shine a light at the back corner."]],
  off: "To test it: clear the top, hold the back edge and gently tip the range forward. It should stop almost at once.", rules: ["Every freestanding and slide-in range comes with a bracket", "Hook it up again each time the range is moved", "Never let a child climb on the door"] };
const bigPower = (last) => ({ id: "power", name: "Electrical", kind: "wire", lead: "A heavy circuit of its own, at 240 volts. Most ranges need a 40 amp breaker. Some large ones need 50.",
  chain: [["breaker", "Starts at a double breaker", "Two breakers tied together, for this range only."], ["outlet", "Goes to a big outlet", "A thick cable runs inside the wall to a four-slot outlet, low down behind the range."], ["cord", "Through the cord", "Short, thick, and with enough slack to slide the range out."], ["block", "To the terminal block", "Two live wires, a neutral and a ground, each under its own screw."], last],
  off: "To make it safe: turn off the double breaker, then check that both the burners and the clock are dead.",
  rules: ["Nothing else may share this circuit", "The size of the wire, breaker and outlet must match the label on the range", "Changing from gas usually means a new circuit, and maybe a bigger panel. Ask before you buy", "New wiring needs a permit in most places"] });
const HOOK = {
  electric: [bigPower(["element", "Out to the heaters", "Thinner wires go to each burner, the oven and the clock."]), holdDown],
  induction: [bigPower(["inverter", "Into the power boards", "They turn it into fast power for the coils. The oven is fed directly."]), holdDown],
  gas: [
    { id: "gas", name: "Gas", kind: "gas", lead: "A steel or copper pipe from the meter, a valve you can turn by hand, and a short flexible hose.",
      chain: [["shutoff", "Starts at the shut-off", "On the pipe behind the range. Handle across the pipe means off."], ["flex", "Through the flexible connector", "New for every range, with no sharp bends."], ["regulator", "Into the regulator", "It steps the pressure down and holds it steady."], ["manifold", "Along the manifold", "The pipe behind the knobs, where gas waits for you to turn one."], ["burner", "Out at the burners", "It mixes with air and burns. The oven has its own branch and its own safety valve."]],
      off: "If you smell gas: do not touch a switch or look for the valve. Get everyone out, then call the gas emergency line or 911 from outside.",
      rules: ["In most places only a licensed gas fitter may do this work", "Joints are tested with soapy water, never with a flame", "Put a carbon monoxide alarm near the bedrooms", "Turn on the hood every time, as burning gas makes exhaust"] },
    { id: "power", name: "Electrical", kind: "wire", lead: "Just a normal 120 volt outlet. It runs the clock, the light, the sparks and the oven igniter.",
      chain: [["breaker", "Starts at the panel", "An ordinary single breaker."], ["outlet", "Goes to the wall outlet", "Low down behind the range, clear of the gas pipe."], ["cord", "Up the cord", "Away from the hot back and from the connector."], ["board", "To the clock and controls", "They send power to the sparks and the glow igniter."]],
      off: "To make it safe: pull the plug, or turn off the breaker. This does not stop the gas.", rules: ["The metal of the range must be grounded through this plug", "No power means no oven. Many top burners can be lit by hand"] },
    holdDown]
};

/* ------------------------------------------------------------------ set-ups */
const FIX = { id: "fix", cam: "hold", name: "Is it held down?", opts: [
  { id: "yes", n: "Bracket hooked on", good: "The range cannot tip, even with weight on the open door.", watch: "It comes loose if the range is pulled out and not pushed fully back.", focus: ["bracket", "feet"] },
  { id: "no", n: "No bracket (wrong)", bad: true, good: "Nothing. It is a common mistake, and an easy one to fix.", watch: "A child who steps on the open door, or a heavy roast, can bring the whole range down with boiling pots on it. The bracket costs little and takes a few screws.", focus: ["door", "feet"] }] };
const AIR = { id: "air", cam: "oven", name: "Kind of oven", opts: [
  { id: "still", n: "Regular", good: "Simple, quiet and good for cakes and custards that a breeze would upset.", watch: "The back and the top are hotter. Turn the pan halfway through.", focus: ["cavity", "rack"] },
  { id: "conv", n: "Convection", good: "A fan moves the heat, so two trays can brown evenly, and faster.", watch: "Lower the heat by about 15 °C, or check early. Use low trays so the air can move.", focus: ["cavity", "conv"] }] };
const SET = {
  electric: [{ id: "top", cam: "top", name: "Kind of top", opts: [
    { id: "glass", n: "Glass top", good: "Flat and easy to wipe. Heat stays under the pan.", watch: "Needs flat pans. A crack means it is finished. No sliding iron pans.", focus: ["glass", "element"] },
    { id: "coils", n: "Open coils", good: "Tough and cheap to fix. You can change a coil yourself.", watch: "Spills fall through to the drip bowls. Clean those, as old grease smokes and burns.", focus: ["coils"] }] }, AIR, FIX],
  induction: [{ id: "pan", cam: "top", pick: "magnet", name: "What is the pan made of?", opts: [
    { id: "iron", n: "Iron or magnetic steel", good: "Works right away. Cast iron, enamelled iron and most steel pans are fine.", watch: "Lift heavy iron pans. Do not drag them over the glass.", focus: ["pan", "coil"] },
    { id: "alu", n: "Copper, glass or aluminium", bad: true, good: "Nothing on this range, unless the pan has a steel plate built into the bottom.", watch: "The magnet test fails, and the zone will not start. Budget for new pans when you switch, or check the ones you have first.", focus: ["pan", "coil"] }] }, AIR, FIX],
  gas: [{ id: "valve", cam: "gas", pick: "gas", name: "Where the shut-off is", opts: [
    { id: "back", n: "Behind the range", good: "Common. The pipe is short and out of sight.", watch: "You may have to pull out the drawer to reach it. Know that before you need it.", focus: ["shutoff", "flex"] },
    { id: "side", n: "In the next cabinet", good: "You can reach it without moving anything.", watch: "Keep that cabinet clear. The connector must not run through a wall or a floor, and the hole through the cabinet must be allowed by local rules.", focus: ["shutoff", "flex"] }] },
    { id: "fuel", cam: "gas", pick: "gas", name: "Which gas", opts: [
      { id: "nat", n: "Natural gas", good: "Comes by pipe from the street. It never runs out.", watch: "It is lighter than air and rises. A leak can still fill a room.", focus: ["regulator", "burner"] },
      { id: "lp", n: "Propane", good: "Works where there is no gas line. It comes from a tank outside.", watch: "It is heavier than air and pools near the floor and in basements. The range needs smaller jets and a changed regulator, set up by a licensed fitter.", focus: ["regulator", "burner"] }] }, AIR, FIX]
};

/* ------------------------------------------------------------------ what is wrong */
const tipFault = { t: "It rocks, or tips when the door is open", d: "Treat this as urgent, most of all if there are children in the home.", c: [["bracket", "Is there one, and is the foot in it?", YOU], ["feet", "Turn them until all four touch the floor.", YOU], ["door", "Never lean, sit or stand on it.", YOU]] };
const ovenFault = (gas) => ({ t: "The oven is too hot or too cold", d: "A swing of 10 or 15 °C is normal. A steady error is not.", c: [["sensor", "Test it with an oven thermometer, then correct it in the settings.", YOU], ["gasket", "Look for tears or gaps.", YOU], ...(gas ? [["glow", "Slow to heat? The igniter may be weak.", PRO]] : [["bake", "Is it glowing evenly from end to end?", YOU], ["broil", "If this one is dead, warming up is slow.", YOU]]), ["board", "If the rest is fine, it may be the board.", PRO]] });
const fire = (off) => ({ t: "A fire in the oven or in a pan", now: true, d: "Oven: keep the door shut and turn it off. Pan: slide a lid over it and turn off the heat. Never use water on oil. If it grows, get out and call 911.", c: [["door", "Leave it closed. The fire runs out of air.", YOU], [off, "Turn off the heat only if you can reach it safely.", YOU]], sim: [["whatif--oil-fire", "Kitchen: oil on fire"], ["whatif--oven-fire", "Kitchen: oven or microwave fire"], ["whatif--wrong-burner", "Kitchen: the wrong burner"]] });
const FAULT = {
  electric: [
    { t: "One burner does not heat", d: "The others work, so the power is fine.", c: [["element", "The ring may have burned out.", PRO], ["knobs", "Or the switch behind its knob.", PRO], ["limiter", "Or the limiter is stuck open.", PRO]] },
    { t: "A burner is stuck on high", d: "Stop using it. Turn off the breaker if it will not go off.", now: true, c: [["knobs", "The switch has welded itself shut.", PRO], ["breaker", "Turn this off to stop it.", YOU]] },
    { t: "The clock works but nothing gets hot", d: "Half of the power is missing.", c: [["breaker", "Turn the double breaker fully off, then on.", YOU], ["block", "A burnt wire at the terminal block.", PRO], ["outlet", "A burnt slot in the outlet.", PRO]] },
    { t: "The burner blinks on and off", d: "That is how it is meant to work, both on low and on high.", c: [["limiter", "On high, the limiter is guarding the glass.", YOU], ["knobs", "On low, the switch pulses the power.", YOU]] },
    { t: "The glass is cracked", d: "Turn off the breaker and stop cooking on it.", now: true, c: [["glass", "It must be replaced. Glue does not work.", PRO]] },
    ovenFault(false), tipFault, fire("knobs")],
  induction: [
    { t: "It will not heat my pan", d: "It flashes, beeps or shows a pan sign.", c: [["pan", "Try a magnet on the bottom.", YOU], ["pan", "Is it too small for the ring, or off centre?", YOU], ["touch", "Look for the lock sign.", YOU]] },
    { t: "It buzzes or hums", d: "Mostly normal. You are hearing the pan shake very fast.", c: [["pan", "Layered pans sing the most. A heavy one-piece pan is quieter.", YOU], ["coolfan", "A whirr is the cooling fan.", YOU]] },
    { t: "It turns itself down or off", d: "It is protecting itself from heat or from a wrong signal.", c: [["coolfan", "Are the air slots blocked?", YOU], ["touch", "Wipe up any water on the controls.", YOU], ["tsensor", "An empty or very hot pan trips this.", YOU], ["inverter", "If it goes on, it may be the board.", PRO]] },
    { t: "Half of the top is dead", d: "Two zones often share one power board.", c: [["breaker", "Reset the double breaker once.", YOU], ["inverter", "One board has failed.", PRO], ["block", "Or half of the power is missing.", PRO]] },
    { t: "The glass is cracked", d: "Turn off the breaker and stop cooking on it.", now: true, c: [["glass", "It must be replaced.", PRO]] },
    ovenFault(false), tipFault, fire("touch")],
  gas: [
    { t: "I smell gas", d: "Do not touch switches, light anything or look for the leak. Get everyone out. Call the gas emergency line or 911 from outside.", now: true, c: [["shutoff", "Only for later. A professional will close and test it.", PRO], ["knobs", "Sometimes a knob was bumped. Still leave first if the smell is strong.", PRO], ["flex", "An old or bent connector is a common source.", PRO]] },
    { t: "A burner clicks but will not light", d: "There is a spark, but no gas is getting to it.", c: [["burner", "Is the cap on straight? Are the holes clear and dry?", YOU], ["spark", "Clean the tip gently.", YOU], ["shutoff", "Is no burner working? The valve may be closed.", PRO]] },
    { t: "It never stops clicking", d: "Annoying, but usually just water.", c: [["spark", "Dry it. Give it a few hours after a spill.", YOU], ["knobs", "A knob that is stuck halfway keeps the switch on.", YOU]] },
    { t: "The flame is yellow or sooty", d: "It is not burning cleanly, and can make carbon monoxide. Stop using it.", now: true, c: [["burner", "When cold, clean it, dry it and set it back. Test it once.", YOU], ["regulator", "If all of them are yellow, the pressure or the jets are wrong.", PRO]] },
    { t: "The oven does not light", d: "The top works, but the oven stays cold.", c: [["glow", "Glows but no flame? It is weak. This is the usual cause.", PRO], ["outlet", "No glow at all? Check the power.", YOU], ["safety", "Seldom the valve itself.", PRO]] },
    { t: "The oven lights with a thump", d: "Gas gathers before it catches fire. Stop using the oven.", now: true, c: [["glow", "It is lighting the gas too late.", PRO], ["oburner", "Or the holes next to it are blocked.", PRO]] },
    ovenFault(true), tipFault, fire("knobs")]
};
const KINDS = [["Slide-in, 76 cm", "The one drawn here. The knobs are on the front, and the counter shows behind it."], ["Freestanding", "Finished on both sides, with a panel at the back. Fits almost anywhere."], ["Cooktop and wall oven", "Two separate machines, often wired in without a plug. Easier on the back, but each needs its own hook-up."], ["Dual fuel", "Gas on top and an electric oven. It needs both a gas pipe and a heavy circuit."], ["Portable induction plate", "One zone that plugs into a normal outlet. A cheap way to try induction."]];
const BIG = {
  electric: "An electric range is a set of big, simple heaters. Power goes through a metal ribbon that glows, the glow heats the glass, and the glass heats the pan. The oven works the same way, with one heater at the bottom and one at the top.",
  induction: "An induction range heats the pan, not the top. Copper coils under the glass make a fast-changing magnetic field, and that makes an iron pan get hot by itself. The oven below is a normal electric oven.",
  gas: "A gas range mixes gas with air and burns it, right where you need it. Up top, a spark lights the flame. In the oven, a glow bar has to get hot before a safety valve will let any gas through."
};
const FACTS = {
  electric: [["Power", "240 volts, usually 40 amps"], ["Heat into the food", "About 7 parts in 10"], ["Changes heat", "Slowly"], ["Often lasts", "13 to 15 years"]],
  induction: [["Power", "240 volts, usually 40 amps"], ["Heat into the food", "About 8 or 9 parts in 10"], ["Changes heat", "At once"], ["Pans", "Must hold a magnet"]],
  gas: [["Power", "Gas, and a 120 volt plug"], ["Heat into the food", "About 4 parts in 10"], ["Changes heat", "At once"], ["Makes exhaust", "Yes, so run the hood"]]
};
const V = (at, dist, az = 0.5, el = 0.28) => ({ at, dist, az, el });
const CAM = { run: V([-0.2, 2.9, 1.0], 14), top: V([-0.2, 4.3, 0.6], 9.5, 0.45, 0.42), oven: V([0, 2.7, 0.9], 11, 0.42, 0.16), parts: V([-0.8, 3.1, 0.8], 16.5, 0.5, 0.3), power: V([-1.6, 3.6, 0], 17, 0.45, 0.18), gas: V([0.6, 2.4, 0], 13.5, 0.6, 0.22), hold: V([0, 1.6, 0.6], 12, 0.7, 0.22), setups: V([-0.2, 3.0, 0.8], 14.5), faults: V([-0.8, 3.1, 0.8], 16.5, 0.5, 0.3) };

/* ------------------------------------------------------------------ the drawing */
function draw(b, M, fuel) {
  const s = M.state, run = s.tab === "run", p = run ? M.phases[s.phase] : {}, set = s.setup, gas = fuel === "gas", ind = fuel === "induction", coil = set.top === "coils", loose = set.fix === "no", bad = set.pan === "alu";
  const flow = (on) => (!run || on ? 0.8 : 0);
  const P = (id, fn, o = {}) => b.part(id, fn, { name: M.parts[id].name, ...o });
  const ring = (x, y, z, r, c, o = {}) => { const n = o.n || 18; for (let k = 0; k < n; k++) { const a = (k + 0.5) / n * Math.PI * 2; b.box([x + Math.cos(a) * r, y, z + Math.sin(a) * r], [o.w || 0.06, o.h || 0.05, 2 * Math.PI * r / n * 1.02], c, { rot: [0, -a, 0], glow: !!o.glow, edge: o.glow ? c : o.edge || 0x59636e }); } };
  const spots = [[-BX, BZ, 0.62], [BX, BZ, 0.5], [-BX, -BZ, 0.45], [BX, -BZ, 0.62]];

  // ---- the kitchen around it
  b.slab("floor", [-0.9, -0.12, 0.8], [10.6, 0.1, 6.2], 0x2c343c, { opacity: 0.6 }); b.line([[-6.2, 0, 3.9], [4.4, 0, 3.9], [4.4, 0, W], [-6.2, 0, W], [-6.2, 0, 3.9]], 0x59636e);
  for (let x = -6.2; x <= 4.5; x += 1.45) b.line([[x, 0, W], [x, 7.4, W]], 0x3a4550); b.line([[-6.2, 7.4, W], [4.4, 7.4, W]], 0x3a4550);
  for (const [x, w] of [[-3.4, 2.7], [3.2, 2.3]]) { b.box([x, 2.2, -0.3], [w, 4.2, 3.4], WOOD, { wire: true, edge: 0x7d6746 }); b.box([x, 4.44, -0.25], [w, 0.16, 3.6], WHITE, { wire: true, edge: 0x9aa4ad }); b.slab("counter" + x, [x, 4.36, -0.25], [w, 0.16, 3.6], WHITE, { opacity: 0.1 }); }
  b.part("hood", () => { b.box([0, 7.9, -0.55], [3.8, 0.6, 3.0], STEEL, { wire: true, edge: 0x7d8a96 }); }, { name: "Range hood", go: "hood", shell: true });

  // ---- the oven
  P("cavity", () => { b.box([0, 2.65, -0.1], [3.0, 2.1, 2.8], STEEL, { wire: true, edge: STEEL }); b.box([0, 2.6, -0.1], [3.76, 3.3, 3.2], GREY, { wire: true, edge: 0x59636e }); b.slab("cav", [0, 1.6, -0.1], [3.0, 2.1, 2.8], p.oven > 60 ? HOT : STEEL, { opacity: p.oven > 60 ? 0.1 + p.oven / 1600 : 0.08 }); }, { shell: true });
  P("rack", () => { b.box([0, 2.4, -0.1], [2.8, 0.05, 2.5], WHITE, { wire: true, edge: 0xdfe5e8 }); for (let k = -6; k <= 6; k++) b.line([[k * 0.21, 2.4, -1.35], [k * 0.21, 2.4, 1.15]], 0xaab4bb); b.box([0, 2.52, -0.1], [1.7, 0.22, 1.2], GREY, { edge: STEEL }); b.cyl([-0.1, 2.75, -0.1], 0.36, 1.0, p.oven > 150 ? 0xb5743a : 0xd9a880, { axis: "x" }); }, { out: [0, 0.2, 2.6] });
  P("sensor", () => { b.cyl([1.0, 3.35, -1.15], 0.045, 0.7, 0xe4e7e6, { axis: "z", edge: LIME }); b.box([1.0, 3.35, -1.5], [0.3, 0.2, 0.04], STEEL); }, { out: [0.6, 0.2, 1.2] });
  P("ovent", () => { b.cyl([0, 4.05, -1.35], 0.16, 0.7, GREY); b.box([0, T + 0.12, -1.42], [1.5, 0.06, 0.2], DARK, { edge: STEEL }); }, { out: [0, 0.8, -0.2] });
  if (set.air === "conv") { P("conv", () => { b.cyl([0, 2.75, -1.42], 0.5, 0.1, DARK, { axis: "z", edge: STEEL }); for (let k = 0; k < 6; k++) { const a = k * Math.PI / 3; b.box([Math.cos(a) * 0.24, 2.75 + Math.sin(a) * 0.24, -1.34], [0.36, 0.08, 0.06], STEEL, { rot: [0, 0, a] }); } }, { out: [0, 0, 1.4] }); b.fan([0, 2.75, -1.3], 0.44, "z", 9); b.emit("heat", { at: [0, 2.75, -1.1], dir: [0, 0, 1], len: 2.0, spread: 0.7, n: 50, speed: 0.5, size: 1, legend: false }); }
  const bar = (y, on) => { for (const x of [-1.0, -0.35, 0.35, 1.0]) b.box([x, y, -0.05], [0.09, 0.09, 2.0], on ? HOT : 0x7c5a4e, { glow: on, edge: on ? 0xff8a4a : 0x59636e }); for (const [x, z] of [[-0.68, 0.95], [0.68, 0.95], [0, -1.05]]) b.box([x, y, z], [0.72, 0.09, 0.09], on ? HOT : 0x7c5a4e, { glow: on, edge: on ? 0xff8a4a : 0x59636e }); };
  const flames = (pts, h, c = BLUE) => pts.forEach(([x, y, z]) => b.cyl([x, y + h / 2, z], 0.045, h, c, { r2: 0.008, seg: 6, glow: true, edge: false }));
  if (!gas) {
    P("bake", () => bar(1.72, !!p.bake), { out: [0, 0, 1.9] }); P("broil", () => bar(3.58, !!p.broil), { out: [0, 0.15, 1.6] });
  } else {
    P("oburner", () => { b.cyl([0, 1.7, -0.1], 0.1, 2.3, GREY, { axis: "z", edge: STEEL }); if (p.bake) flames(Array.from({ length: 18 }, (_, k) => [k % 2 ? 0.14 : -0.14, 1.7, -1.1 + Math.floor(k / 2) * 0.25]), 0.26); }, { out: [0, 0, 1.9] });
    P("broilb", () => { b.cyl([0, 3.55, -0.1], 0.09, 2.1, GREY, { axis: "z", edge: STEEL }); b.box([0, 3.62, -0.1], [1.3, 0.03, 2.1], DARK, { wire: true, edge: GREY }); }, { out: [0, 0.15, 1.6] });
    P("glow", () => { b.box([0.34, 1.72, -0.85], [0.14, 0.12, 0.5], p.glow ? 0xffa040 : 0x8a7a6a, { glow: !!p.glow, edge: p.glow ? 0xffc070 : STEEL }); b.box([0.34, 1.72, -1.16], [0.2, 0.18, 0.14], WHITE); }, { out: [0.7, 0, 1.9] });
    P("safety", () => { b.box([0.6, 1.3, -1.3], [0.36, 0.3, 0.34], 0x2f6fb0); b.cyl([0.6, 1.52, -1.3], 0.1, 0.16, BRASS); }, { out: [0.9, -0.1, 0.8] });
  }
  if (!run || p.oven > 60) b.emit("heat", { at: [0, 1.9, -0.1], dir: [0, 1, 0], len: 1.5, spread: 0.2, n: run ? 60 : 20, speed: 0.35, size: 1, area: [2.4, 0, 2.2], legend: false });
  if (p.oven > 100) b.emit(gas ? "flue" : "steam", { at: [0, T + 0.2, -1.4], dir: [0, 1, 0.1], len: 1.6, spread: 0.3, n: 36, speed: 0.35, size: 1.1 });

  // ---- the door, the drawer and the controls
  P("door", () => { b.box([0, 1.42, 2.95], [3.7, 0.3, 2.3], WHITE, { wire: true, edge: WHITE }); b.slab("doorglass", [0, 1.36, 2.95], [2.5, 0.12, 1.4], GLASS, { opacity: 0.2 }); b.box([0, 1.42, 2.95], [2.5, 0.12, 1.4], GLASS, { wire: true, edge: GLASS }); b.cyl([0, 1.16, 3.8], 0.07, 3.0, STEEL, { axis: "x" }); }, { shell: true, out: [0, 0, 1.0] });
  P("gasket", () => { for (const x of [-1.62, 1.62]) b.box([x, 2.65, 1.52], [0.1, 2.3, 0.08], 0x8d8574, { edge: 0xb9ae96 }); for (const y of [1.55, 3.76]) b.box([0, y, 1.52], [3.3, 0.1, 0.08], 0x8d8574, { edge: 0xb9ae96 }); }, { out: [0, 0, 0.9] });
  P("drawer", () => { b.box([0, 0.66, 0.05], [3.5, 0.66, 3.0], STEEL, { wire: true, edge: 0x8a96a2 }); b.box([0, 0.66, 1.62], [3.7, 0.74, 0.1], STEEL, { wire: true, edge: STEEL }); b.slab("dface", [0, 0.29, 1.62], [3.7, 0.74, 0.1], STEEL, { opacity: 0.12 }); }, { shell: true, out: [0, 0, 1.4] });
  if (M.parts.lock) P("lock", () => { b.box([0, 3.92, 1.35], [0.4, 0.14, 0.3], STEEL, { edge: LIME }); b.box([0, 3.86, 1.56], [0.1, 0.1, 0.24], RED); }, { out: [0, 0.3, 1.0] });
  b.box([0, 4.12, 1.72], [3.8, 0.44, 0.16], STEEL, { wire: true, edge: STEEL });
  P("board", () => { b.box([0, 4.12, 1.6], [1.1, 0.34, 0.05], 0x2f7a4a); b.glow([0, 4.16, 1.82], [0.5, 0.14, 0.02], 0x5fe07a); }, { out: [0, 0.1, 1.2] });
  if (!ind) P("knobs", () => { [-1.6, -1.0, 1.0, 1.6].forEach((x, k) => { b.cyl([x, 4.12, 1.9], 0.18, 0.2, k === 0 && p.top ? LIME : DARK, { axis: "z", edge: STEEL }); b.box([x, 4.12, 1.52], [0.26, 0.26, 0.24], gas ? BRASS : GREY); }); }, { out: [0, 0, 1.3] });

  // ---- the top
  b.box([0, T, 0], [3.84, 0.08, 3.3], DARK, { wire: true, edge: STEEL });
  const lift = p.lift ? 1.1 : 0, py = T + (gas ? 0.42 : coil ? 0.2 : 0.1) + lift;
  const pot = () => { const c = bad ? 0xc98a5a : 0x8a9298; b.cyl([-BX, py + 0.36, BZ], 0.58, 0.7, c, { wire: true, seg: 24, edge: 0xdfe5e8 }); b.cyl([-BX, py + 0.03, BZ], 0.58, 0.07, ind && p.top === 2 ? HOT : c, { seg: 24, glow: ind && p.top === 2 }); b.box([-BX - 0.95, py + 0.55, BZ + 0.1], [0.8, 0.1, 0.14], DARK); b.cyl([-BX, py + 0.3, BZ], 0.54, 0.44, 0x3fa9ff, { seg: 24, edge: 0x7cc4ff }); };
  if (ind) P("pan", pot, { out: [0, 1.6, 0] }); else pot();
  if (p.pan >= 85 && !p.lift) b.emit("steam", { at: [-BX, py + 0.7, BZ], dir: [0.05, 1, -0.1], len: p.top === 2 ? 2.4 : 1.2, spread: 0.3, n: p.top === 2 ? 90 : 30, speed: 0.4, size: 1.4 });
  if (!gas && !coil) P("glass", () => { b.box([0, T + 0.07, 0], [3.7, 0.05, 3.1], GLASS, { wire: true, edge: GLASS }); b.slab("glass", [0, T + 0.045, 0], [3.7, 0.05, 3.1], GLASS, { opacity: 0.14 }); spots.forEach(([x, z, r]) => ring(x, T + 0.11, z, r + 0.05, 0x9aa4ad, { h: 0.012, w: 0.02, n: 24, edge: 0x9aa4ad })); }, { shell: true, out: [0, 0.8, 0] });
  if (fuel === "electric") {
    const lit = p.top, each = (x, z, r, k, y) => [0.25, 0.5, 0.75, 1].forEach((f) => ring(x, y, z, r * f, lit && k === 0 ? (lit === 2 ? HOT : 0xb8462a) : 0x6a5850, { glow: !!(lit && k === 0), h: 0.05, w: 0.05 }));
    if (coil) P("coils", () => spots.forEach(([x, z, r], k) => { each(x, z, r, k, T + 0.14); b.cyl([x, T + 0.02, z], r + 0.12, 0.04, STEEL, { seg: 24 }); }), { out: [0, 0.7, 0] });
    else {
      P("element", () => spots.forEach(([x, z, r], k) => { each(x, z, r, k, T - 0.12); b.cyl([x, T - 0.2, z], r + 0.08, 0.06, 0xcfc6b4, { seg: 24 }); }), { out: [0, 0.35, 0] });
      P("limiter", () => spots.forEach(([x, z, r]) => { b.cyl([x + 0.1, T - 0.04, z], 0.03, r * 2 + 0.2, 0xe4e7e6, { axis: "x", edge: LIME }); b.box([x + r + 0.24, T - 0.08, z], [0.16, 0.14, 0.18], WHITE); }), { out: [0, 0.55, 0] });
      P("hotlight", () => [-0.24, -0.08, 0.08, 0.24].forEach((x, k) => b.glow([x, T + 0.12, 1.4], [0.1, 0.03, 0.06], k === 0 && run ? 0xff3a2a : 0x59636e)), { out: [0, 0.95, 0.2] });
    }
  }
  if (ind) {
    P("coil", () => spots.forEach(([x, z, r]) => { [0.3, 0.45, 0.6, 0.75, 0.9, 1].forEach((f) => ring(x, T - 0.1, z, r * f, COPPER, { h: 0.05, w: 0.045, edge: 0xf0b070 })); }), { out: [0, 0.4, 0] });
    P("tsensor", () => spots.forEach(([x, z]) => b.cyl([x, T - 0.06, z], 0.07, 0.14, WHITE, { seg: 12, edge: LIME })), { out: [0, 0.6, 0] });
    P("inverter", () => { for (const x of [-0.95, 0.95]) { b.box([x, 4.0, -0.2], [1.3, 0.05, 1.7], 0x2f7a4a); b.box([x, 4.09, -0.6], [0.8, 0.14, 0.4], STEEL); b.cyl([x + 0.35, 4.1, 0.2], 0.12, 0.18, 0x2f6fb0); b.box([x - 0.3, 4.08, 0.25], [0.3, 0.12, 0.3], DARK); } }, { out: [0, 0.1, -0.3] });
    P("coolfan", () => { b.cyl([0, 4.0, -1.0], 0.3, 0.12, DARK, { seg: 18, edge: LIME }); for (let k = 0; k < 5; k++) { const a = k * Math.PI * 0.4; b.box([Math.cos(a) * 0.15, 4.08, -1.0 + Math.sin(a) * 0.15], [0.24, 0.03, 0.08], STEEL, { rot: [0, -a, 0] }); } }, { out: [0, 0.2, -1.2], spin: { at: [0, 4.0, -1.0], speed: p.top || p.cool ? 9 : 0 } });
    P("touch", () => { b.box([0, T + 0.11, 1.38], [1.9, 0.02, 0.24], DARK); for (let k = -4; k <= 4; k++) b.glow([k * 0.2, T + 0.13, 1.38], [0.08, 0.02, 0.08], k === -4 && run && !p.lift ? LIME : 0x9fd8ff); }, { out: [0, 0.95, 0.2] });
    if ((p.top || p.field || s.tab === "setups")) b.emit("magnet", { at: [-BX, T - 0.05, BZ], dir: [0, 1, 0], len: p.top === 2 ? 0.55 : 0.3, spread: 0.3, n: p.top === 2 ? 130 : 45, speed: 1.4, size: 1.1, area: [1.0, 0, 1.0] });
    if (p.top || p.cool) b.emit("fresh", { at: [0, 3.95, -1.6], dir: [0, 0.05, 1], len: 2.6, spread: 0.5, n: 40, speed: 0.7, size: 0.8 });
  }
  if (gas) {
    P("grate", () => { for (const x of [-BX, BX]) { b.box([x, T + 0.34, 0], [1.75, 0.08, 3.0], DARK, { wire: true, edge: 0x9aa4ad }); for (const z of [-BZ, BZ]) { b.box([x, T + 0.34, z], [1.75, 0.08, 0.08], 0x2a3038, { edge: GREY }); b.box([x, T + 0.34, z], [0.08, 0.08, 1.45], 0x2a3038, { edge: GREY }); } } }, { out: [0, 1.0, 0] });
    P("burner", () => spots.forEach(([x, z, r], k) => { b.cyl([x, T + 0.08, z], r * 0.62, 0.12, STEEL, { seg: 24 }); b.cyl([x, T + 0.17, z], r * 0.56, 0.06, DARK, { seg: 24 }); if (p.top && k === 0) flames(Array.from({ length: 20 }, (_, i) => { const a = i / 20 * Math.PI * 2; return [x + Math.cos(a) * r * 0.7, T + 0.08, z + Math.sin(a) * r * 0.7]; }), p.top === 2 ? 0.3 : 0.12); }), { out: [0, 0.55, 0] });
    P("spark", () => spots.forEach(([x, z, r]) => { b.cyl([x + r * 0.75, T + 0.08, z - 0.12], 0.04, 0.2, WHITE, { seg: 10 }); b.glow([x + r * 0.75, T + 0.2, z - 0.12], [0.05, 0.05, 0.05], p.sparks ? 0xffffff : 0x9aa4ad); }), { out: [0, 0.35, 0] });
    P("manifold", () => { b.pipe("gas", [[1.7, 1.25, -1.5], [1.74, 3.96, -1.5], [1.74, 3.96, 1.4], [-1.7, 3.96, 1.4]], { r: 0.055, speed: flow(p.top) }); [[-1.6, 0], [1.0, 1], [-1.0, 2], [1.6, 3]].forEach(([x, k]) => b.pipe("gas", [[x, 4.05, 1.4], [x, 4.15, 1.1], [spots[k][0], 4.2, spots[k][1]], [spots[k][0], T, spots[k][1]]], { r: 0.026, speed: run ? (p.top && k === 0 ? 0.9 : 0) : 0.5 })); }, { out: [0, 0.1, 0] });
    b.pipe("gas", [[0.9, 1.25, -1.5], [0.6, 1.3, -1.45], [0.6, 1.45, -1.3], [0, 1.6, -1.2]], { r: 0.035, speed: flow(p.bake) });
    P("regulator", () => { b.cyl([1.15, 1.25, -1.5], 0.24, 0.16, 0x8a9298, { axis: "z" }); b.box([1.15, 1.25, -1.5], [0.6, 0.18, 0.2], STEEL); if (set.fuel === "lp") b.glow([1.15, 1.25, -1.39], [0.14, 0.14, 0.03], 0x4aa8ff); }, { out: [0.9, 0, -0.1] });
    const side = set.valve === "side", sx = side ? 2.6 : 1.1, sy = side ? 1.6 : 0.8;
    b.pipe("gas", [[4.2, -0.7, W], [sx, -0.7, W], [sx, sy, W], [sx, sy, W + 0.25]], { r: 0.065, speed: 0.5 });
    P("shutoff", () => { b.box([sx, sy, W + 0.3], [0.22, 0.22, 0.24], BRASS); b.box([sx, sy + 0.2, W + 0.34], [0.09, 0.36, 0.09], RED); });
    P("flex", () => b.pipe("gas", side ? [[2.6, 1.6, W + 0.4], [2.3, 0.9, W + 0.45], [1.7, 0.75, W + 0.4], [1.44, 1.0, -1.65], [1.44, 1.25, -1.5]] : [[1.1, 0.8, W + 0.42], [0.6, 0.6, W + 0.4], [0.5, 0.95, W + 0.35], [0.6, 1.2, -1.6], [0.86, 1.25, -1.5]], { r: 0.075, speed: flow(p.top || p.bake) }));
    if (set.fuel === "lp") b.emit("gas", { at: [3.4, 0.1, 1.0], dir: [0, 0, 1], len: 0.7, spread: 0.7, n: 50, speed: 0.15, size: 1.2, area: [1.2, 0.05, 1.0] });
  }

  // ---- behind it: power, and what holds it down
  const px = -5.4, ox = gas ? -1.0 : 0.1, oy = gas ? 1.1 : 0.7;
  P("breaker", () => { b.box([px, 5.6, W + 0.12], [1.1, 1.9, 0.22], DARK); for (let k = 0; k < 5; k++) for (const x of [px - 0.22, px + 0.22]) { const on = x > px && (k === 2 || (!gas && k === 3)); b.box([x, 6.2 - k * 0.28, W + 0.26], [0.34, 0.2, 0.06], on ? WIRE : GREY, on ? { glow: true } : {}); } if (!gas) b.glow([px + 0.22, 5.5, W + 0.3], [0.08, 0.36, 0.03], 0xffffff); });
  b.wire("wire", [[px + 0.22, 6.5, W], [px + 0.22, 7.1, W], [ox, 7.1, W], [ox, oy + 0.3, W]], { r: gas ? 0.035 : 0.075 });
  P("outlet", () => { b.box([ox, oy, W + 0.06], gas ? [0.36, 0.56, 0.08] : [0.7, 0.7, 0.1], gas ? WHITE : DARK, { edge: STEEL }); if (gas) b.box([ox, oy, W + 0.13], [0.18, 0.2, 0.06], DARK); else { for (const x of [-0.16, 0.16]) b.box([ox + x, oy, W + 0.12], [0.05, 0.2, 0.03], WHITE); b.box([ox, oy + 0.18, W + 0.12], [0.1, 0.05, 0.03], WHITE); b.cyl([ox, oy - 0.18, W + 0.12], 0.05, 0.03, 0x5fe07a, { axis: "z" }); } });
  P("cord", () => b.wire("wire", gas ? [[ox, oy, W + 0.16], [-1.3, 0.8, W + 0.35], [-1.5, 1.4, -1.65], [-1.5, 3.9, -1.55]] : [[ox, oy, W + 0.18], [-0.3, 0.45, W + 0.4], [-1.0, 0.6, W + 0.4], [-1.2, 1.1, -1.62]], { r: gas ? 0.04 : 0.095 }), {});
  if (!gas) { P("block", () => { b.box([-1.2, 1.32, -1.58], [0.66, 0.36, 0.14], DARK, { edge: WIRE }); [-0.2, 0, 0.2].forEach((x, k) => b.cyl([-1.2 + x, 1.32, -1.49], 0.06, 0.08, [RED, WHITE, 0x20262c][k], { axis: "z" })); }, { out: [-1.0, 0, -0.1] });
    b.wire("wire", [[-1.2, 1.5, -1.55], [-1.7, 2.0, -1.5], [-1.7, 3.9, -1.5], [-1.7, 3.95, 0.4], [-BX, ind ? 4.0 : T - 0.2, ind ? 0.2 : BZ]], { r: 0.04, speed: run && !p.top ? 0 : 1.7 }); b.wire("wire", [[-1.2, 1.5, -1.55], [-0.6, 1.72, -1.4], [-0.35, 1.72, -1.05]], { r: 0.04, speed: run && !p.bake ? 0 : 1.7 }); }
  b.wire("wire", gas ? [[-1.5, 3.9, -1.55], [-1.75, 3.9, -1.3], [-1.75, 3.9, 1.5], [-0.5, 4.1, 1.55]] : [[-1.7, 3.95, 0.4], [-1.75, 3.95, 1.5], [-0.5, 4.1, 1.55]], { r: 0.024 });
  if (gas) b.wire("wire", [[-1.5, 1.5, -1.6], [-0.4, 1.5, -1.5], [0.34, 1.6, -1.25]], { r: 0.022, speed: run && !p.glow ? 0 : 1.7 });
  P("feet", () => { for (const x of [-1.6, 1.6]) for (const z of [-1.4, 1.4]) { b.cyl([x, 0.16, z], 0.06, 0.32, STEEL); b.cyl([x, 0.03, z], 0.15, 0.06, DARK); } });
  if (!loose) P("bracket", () => { b.box([1.6, 0.04, -1.55], [0.7, 0.05, 0.7], 0xffb347); b.box([1.6, 0.16, -1.86], [0.7, 0.28, 0.05], 0xffb347); b.box([1.6, 0.13, -1.4], [0.5, 0.05, 0.3], 0xffb347); b.cyl([1.4, 0.09, -1.72], 0.05, 0.06, WHITE); b.cyl([1.8, 0.09, -1.72], 0.05, 0.06, WHITE); });
  else { b.emit("load", { at: [0, 3.0, 3.5], dir: [0, -1, 0], len: 1.4, spread: 0.3, n: 50, speed: 0.6, size: 1.6, area: [1.6, 0, 0.6] }); b.glow([1.6, 0.03, -1.5], [0.7, 0.02, 0.7], RED); const tip = (x, y, z) => [x, y * 0.87 - (z - 1.7) * 0.5, 1.7 + (z - 1.7) * 0.87 + y * 0.5], edge = (...q) => b.line(q.map((v) => tip(...v)), RED); // the whole range, turned 30 degrees over its front feet
    for (const x of [-1.9, 1.9]) edge([x, 0, -1.7], [x, 4.4, -1.7], [x, 4.4, 1.7], [x, 0, 1.7], [x, 0, -1.7]); for (const [y, z] of [[0, -1.7], [4.4, -1.7], [4.4, 1.7], [0, 1.7]]) edge([-1.9, y, z], [1.9, y, z]); }

  // ---- names to start from
  const at = { knobs: [-1.6, 4.3, 1.95], element: [BX, T - 0.05, BZ], glass: [1.7, T + 0.1, -1.2], cord: [-1.0, 0.7, W + 0.4], limiter: [BX, T, -BZ], hotlight: [0, T + 0.15, 1.4], board: [0.2, 4.3, 1.7], bake: [1.0, 1.75, 0.6], broil: [1.0, 3.6, 0.4], sensor: [1.0, 3.4, -0.9], cavity: [-1.5, 3.7, 1.2], rack: [-1.3, 2.45, 1.0], ovent: [0.6, T + 0.16, -1.42], door: [1.7, 1.5, 3.4], coils: [BX, T + 0.15, BZ], touch: [0.7, T + 0.13, 1.4], coil: [BX, T - 0.05, BZ], pan: [-BX, py + 0.72, BZ], inverter: [1.4, 4.05, 0.3], coolfan: [0, 4.1, -1.0], tsensor: [BX, T, -BZ], manifold: [0.3, 3.96, 1.4], spark: [BX + 0.4, T + 0.2, BZ], burner: [BX, T + 0.2, -BZ], grate: [1.6, T + 0.4, -1.3], glow: [0.4, 1.8, -0.8], safety: [0.7, 1.4, -1.3], oburner: [0, 1.75, 0.9], breaker: [px, 6.55, W + 0.2], bracket: [1.6, 0.2, -1.5], outlet: [ox, oy, W + 0.15] };
  const names = run ? p.on.filter((id) => at[id]).slice(0, 4) : s.tab === "parts" ? ["breaker", "rack", "door", gas ? "burner" : ind ? "pan" : coil ? "coils" : "element", "board"] : [];
  names.forEach((id) => b.label(M.parts[id].name, at[id], 0, { key: true, part: id }));
}

/* ------------------------------------------------------------------ the same range in a finished kitchen */
function dress(f, M, fuel) {
  const s = M.state, p = s.tab === "run" ? M.phases[s.phase] : {}, z = W + 0.1;
  shell(f, { x0: -6.25, x1: 4.45, y1: 10.2, z: W + 0.07, zf: 3.95, tile: [-4.75, 4.35, 4.5, 7.7] });
  for (const [x, w, n] of [[-3.38, 2.76, 2], [3.17, 2.36, 2]]) { cabinet(f, { x, w, y0: 0, y1: 4.3, z0: z, z1: 1.38, n, drawer: true }); cabinet(f, { x, w, y0: 6.7, y1: 9.9, z0: z, z1: -0.35, n, kick: false, upper: true }); }
  counter(f, -4.8, -1.97, 4.44, z, 1.6); counter(f, 1.97, 4.4, 4.44, z, 1.6);
  closedRange(f, { fuel, coils: s.setup.top === "coils", on: p.top || 0, steam: p.pan >= 85 });
  hood(f, { y: 7.6, zb: z, zf: 0.95, top: 9.9, go: "hood", parts: false, cab: 1.65 });
  panelDoor(f, -5.4, 5.6, W + 0.3); plate(f, -3.4, 5.6, W + 0.18); plate(f, 3.2, 5.6, W + 0.18);
  f.cyl(2, [-4.2, 4.95, -1.1], 0.3, 0.8, "ceramic", { name: "Utensil jar" }); [-0.12, 0.02, 0.14].forEach((d, k) => f.cyl(2, [-4.2 + d, 5.6 + k * 0.1, -1.1 + d / 2], 0.045, 1.1, "oak", { name: "Utensil jar", rot: [0.05, 0, -d] })); f.box(2, [3.6, 4.6, 0.1], [1.2, 0.1, 1.7], "oak", { name: "Cutting board" });
}
/* ------------------------------------------------------------------ put together */
function make(fuel, name) {
  const gas = fuel === "gas", all = { ...topParts[fuel], ...(gas ? gasOven : ovenElec), ...shared, ...(gas ? {} : { lock }), ...(gas ? gasBack : heavy), breaker: breaker(!gas) };
  const M = {
    big: BIG[fuel], facts: FACTS[fuel], groups: [["top", "The cooktop"], ["oven", "Inside the oven"], ["door", "Door and controls"], ["behind", "Behind and below it"]],
    title: "One dinner, start to finish", hud: true, gauges: gas ? [["Pan", "pan", 120, " °C"], ["Oven", "oven", 260, " °C"], ["Heat from gas", "G", 6, " kW"], ["Electric power", "W", 1000, " W"]] : [["Pan", "pan", 120, " °C"], ["Oven", "oven", 260, " °C"], ["Power", "W", 4000, " W"]],
    note: "Typical figures, rounded. Yours will differ. The oven door is drawn open and the walls are clear so that you can see in.",
    hookLead: gas ? "A gas range has three connections: gas, a normal outlet and a bracket. All three are behind it, out of sight." : "One very heavy wire does all the work. The other thing that matters is a small bracket that most people have never seen.",
    faultNote: gas ? "If you smell gas, leave first and call from outside. For anything else, let it cool and turn off the power before you reach in." : "Before you reach in: let it cool and turn off the double breaker.",
    parts: all, phases: PH[fuel], hooks: HOOK[fuel], setups: SET[fuel], kinds: KINDS, faults: FAULT[fuel], cam: CAM, state: { tab: "run", phase: 0, setup: {} }
  };
  M.setups.forEach((l) => { M.state.setup[l.id] = l.opts[0].id; });
  const c = CAM.run;
  return { id: fuel, name, own: { home: { target: c.at, az: c.az, el: c.el, dist: 16 } }, blurb: M.big, facts: M.facts, watch: M.faults.map((f) => f.t), machine: M, finish: { stops: KITCHEN_STOPS, unit: 5, cam: V([-0.4, 4.4, 0], 20.5, 0.42, 0.16), open: () => CAM[M.state.tab === "run" ? M.phases[M.state.phase].cam || "run" : "parts"], build: (f) => dress(f, M, fuel) }, steps: M.phases.map((p) => ({ t: p.t, d: p.d, ...CAM[p.cam || "run"], st: 0 })), build: (b) => draw(b, M, fuel) };
}
export const RANGE = {
  id: "range", name: "Range", group: "Rooms", pick: "What it cooks with", icon: "M4 4h16v17H4zM4 9h16M7 6.5h.01M10.5 6.5h.01M14 6.5h.01M17 6.5h.01M7 12h10v6H7z",
  summary: "Open up an electric, an induction and a gas range. See every part, cook a dinner, look behind it at the power and the gas, and find out what is wrong with yours.",
  care: ["Test the anti-tip bracket each time the range is moved", "Wipe spills once the top is cool", "Keep the oven vent and the air slots clear", "Pull out the bottom drawer once a year and clean the floor behind it", "Keep a lid and an extinguisher within reach, near the way out"],
  ask: ["Is the anti-tip bracket hooked on?", "What breaker and wire size does this model need?", "Does my panel have room if I change from gas?", "Is the gas connector new?", "Does the hood vent outdoors?"],
  variants: [make("electric", "Electric"), make("induction", "Induction"), make("gas", "Gas")]
};
