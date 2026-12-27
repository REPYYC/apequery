// The toilet, cut in half from front to back. One unit is about 10 cm. The wall behind it is at the left (x = -4), the bowl
// points right, and the floor is open below, so the ring, the flange and the drain show. What is drawn follows M.state.
import { WHITE, WOOD } from "./room-kit.js";
import { toiletRoom } from "./finish-toilet.js";

const STEEL = 0xb9c0c4, DARK = 0x39424d, GREY = 0x6b7684, LIME = 0xc6f24e, RED = 0xc93a2a, BRASS = 0xc9a24a, BLUE = 0x2f6fb0, WATER = 0x3fa9ff, MURK = 0x8a7a4a, WAX = 0xe0b860, PAPER = 0xf4f1e6, BROWN = 0x6a4a2a;
// XW the wall behind, W the wall at the side, D the drain, FT/FZ the inlet, WEIR the water line in the bowl, FULL the line in the tank
const XW = -4, W = -3.2, D = -0.95, FT = -2.85, FZ = 1.35, WEIR = 1.95, FULL = 6.3;
const YOU = "you", PRO = "pro";
const parts = {
  valve: { g: "in", name: "Shut-off valve", what: "Stops the water to this toilet only.", how: "Turn it clockwise, as far as it goes. Some need only a quarter turn.", fails: "It seizes when nobody touches it for years. Then it drips when you do.", check: "Close it and open it once a year. Everyone at home should know where it is.", who: YOU },
  hose: { g: "in", name: "Supply hose", what: "Brings cold water up to the tank.", how: "It is under full pressure all day and all night, even when nobody flushes.", fails: "A plastic nut cracks or the hose bursts, and it does not stop by itself.", check: "Look for a plastic nut, rust or a bulge. Choose braided steel, and change it about every ten years.", who: YOU },
  fill: { g: "tank", name: "Fill valve", what: "Fills the tank after a flush, then shuts itself off.", how: "The float below tells it when to stop.", fails: "Grit gets in. It hisses, fills slowly or never quite stops.", check: "Lift the float with a finger. The water should stop at once.", who: YOU },
  float: { g: "tank", name: "Float", what: "Rides on the water and closes the fill valve.", how: "A screw or a clip sets how high the water may go.", fails: "Set too high, water runs into the overflow tube all day. Set too low, the flush is weak.", check: "The water should stop about two fingers below the top of the overflow tube.", who: YOU },
  over: { g: "tank", name: "Overflow tube", what: "Keeps the tank from flooding your floor.", how: "If the water gets too high, it falls down this tube into the bowl.", fails: "It does its job so quietly that you may not notice the waste.", check: "Look inside the tank. No water should run into the top.", who: YOU },
  refill: { g: "tank", name: "Refill tube", what: "Sends a little water down the overflow tube while the tank fills.", how: "This is what brings the water in the bowl back up after a flush.", fails: "It slips off, and the bowl stays low and smelly.", check: "It should clip on above the tube, not hang down inside it.", who: YOU },
  flapper: { g: "tank", name: "Flapper", what: "The rubber lid over the big hole in the tank.", how: "It floats up when you flush, then drops when the tank is nearly empty.", fails: "Rubber gets stiff and slimy. Then water sneaks past it, day and night.", check: "Put food colouring in the tank. If it reaches the bowl within 15 minutes, change the flapper. It is a small job.", who: YOU },
  chain: { g: "tank", name: "Handle and chain", what: "Lift the flapper when you press.", how: "The handle tips an arm, and the arm pulls the chain.", fails: "Too long, and nothing lifts. Too short, and the flapper never closes.", check: "Leave about one centimetre of slack.", who: YOU },
  lid: { g: "tank", name: "Tank lid", what: "Covers the tank. The water under it is clean.", how: "It just sits there. Lift it straight up with both hands.", fails: "It chips or breaks when someone drops it.", check: "Lay it flat on a towel, never on the edge of the sink.", who: YOU },
  gasket: { g: "tank", name: "Tank bolts and gasket", what: "Hold the tank on the bowl and seal the big hole between them.", how: "A thick rubber ring squeezes flat under the weight of the tank.", fails: "The rubber hardens. It leaks at every flush, or from a bolt all the time.", check: "Run a dry tissue under the tank, right after a flush. Never force the bolts. The tank can crack.", who: YOU },
  rim: { g: "bowl", name: "Rim holes", what: "Send water down the sides to wash the bowl.", how: "A hidden channel runs around under the edge.", fails: "Hard water clogs the holes with stone, and the flush gets lazy.", check: "Hold a small mirror under the rim. Scrub the holes with vinegar and an old brush.", who: YOU },
  jet: { g: "bowl", name: "Jet", what: "A bigger hole at the bottom that shoots water into the channel.", how: "It gives the flush its push.", fails: "Stone narrows it.", check: "Feel it with a gloved finger. The edge should be smooth.", who: YOU },
  water: { g: "bowl", name: "Water in the bowl", what: "A plug of water that keeps sewer gas out of your home.", how: "It always stays at the same height, because any extra spills over the hump.", fails: "It dries out if nobody flushes for a few weeks.", check: "Flush the guest toilet once a month.", who: YOU },
  trap: { g: "bowl", name: "Hidden S-channel", what: "The path out. It goes up, over a hump and down, inside the porcelain.", how: "When water fills it all the way, it sucks the bowl empty.", fails: "This narrow bend is where things get stuck.", check: "Plunge it first, slowly. Then try a toilet auger, which has a sleeve so that it does not scratch.", who: YOU },
  seat: { g: "bowl", name: "Seat", what: "Two bolts at the back hold it.", how: "Small caps hide the bolts.", fails: "The bolts come loose and it slides.", check: "Tighten them by hand from below.", who: YOU },
  bidet: { g: "bowl", name: "Bidet seat", what: "Washes with warm water from a small arm.", how: "It takes cold water from the same valve and heats it with electricity.", fails: "A cheap joint leaks where the hose splits.", check: "It needs its own GFCI outlet nearby. Never run a cord across a bathroom floor.", who: YOU },
  wax: { g: "floor", name: "Wax ring", what: "The only seal between the toilet and the drain.", how: "The toilet squashes soft wax into the exact shape of the gap.", fails: "Once it moves, it does not spring back. A rocking toilet breaks it.", check: "Use a new one every time the toilet is lifted, even if the old one looks fine.", who: YOU },
  flange: { g: "floor", name: "Flange", what: "The ring that joins the toilet to the pipe and holds the bolts.", how: "It should sit on top of the finished floor, not below it.", fails: "It rusts or cracks. After new tile it often ends up too low.", check: "Rocking that comes back after you tighten the bolts often means a broken flange.", who: PRO },
  bolts: { g: "floor", name: "Floor bolts", what: "Two bolts under the caps at the base.", how: "They keep the toilet still, so that the wax stays sealed.", fails: "They rust through or work loose.", check: "Snug them a little on each side, in turn. Too tight will crack the base.", who: YOU },
  floor: { g: "floor", name: "Floor under it", what: "Wood that has to stay dry.", how: "Tile on top, wood panels below, then the joists.", fails: "A slow leak can rot it for years before you see it.", check: "Press with your foot all around the base. It should feel solid.", who: YOU },
  bend: { g: "pipe", name: "Bend under the floor", what: "Turns the pipe toward the main drain.", how: "It is about as wide as a fist, and it slopes gently.", fails: "Wipes, floss and pads catch here and build a plug.", check: "Only paper and what comes out of people. Nothing else, even if the package says flushable.", who: YOU },
  stack: { g: "pipe", name: "Main drain pipe", what: "Carries everything down to the sewer.", how: "Sinks, tubs and other toilets join it.", fails: "If it plugs, the lowest drain in the house overflows first.", check: "Two drains slow at the same time? Then it is this pipe, not the toilet.", who: PRO },
  vent: { g: "pipe", name: "Vent", what: "Lets air in behind the water.", how: "It is the same pipe, going up and out through the roof.", fails: "Leaves, a nest or frost block it, and the drains gulp for air.", check: "Gurgling in the tub or sink when you flush is the sign. Do not go up on the roof yourself.", who: PRO },
  sensor: { g: "floor", name: "Leak alarm", what: "Beeps when the floor gets wet.", how: "Two small metal feet notice water.", fails: "The battery dies.", check: "Touch the feet with a wet finger twice a year.", who: YOU }
};
const phases = [
  { id: "wait", t: "Two pools of water, waiting", min: [0, 1], t1: 4.8, b1: 14, f1: 0, on: ["water", "flapper", "trap"], cam: "side", d: "Clean water sits in the tank. A second pool sits in the bowl, and it blocks smells from the sewer. Follow the channel at the back of the bowl: it goes up, over a hump, then down. The water cannot leave until something pushes it over." },
  { id: "press", t: "You press the handle", min: [1, 2], t1: 4.6, b1: 14, f1: 0, open: 1, lvl: 6.15, on: ["chain", "flapper"], cam: "tank", d: "The handle tips an arm, the arm pulls a chain, and the chain lifts a rubber lid called the flapper. Now it floats, so you can let go. No motor and no electricity. The weight of the water does all the work." },
  { id: "rush", t: "The tank drops into the bowl", min: [2, 4], t1: 2.5, b1: 19, f1: 8, open: 1, rush: 1, fill: 1, lvl: 5.3, bowl: 2.45, on: ["rim", "jet"], cam: "side", d: "Several litres fall in about two seconds. Some of it swirls out from under the rim and washes the sides. The rest shoots out of the jet at the bottom. The water in the bowl rises quickly." },
  { id: "pull", t: "The bowl empties itself", min: [4, 6], t1: 0.6, b1: 9, f1: 8, open: 1, rush: 1, fill: 1, siph: 1, lvl: 4.55, bowl: 1.5, on: ["trap", "bend"], cam: "side", d: "Water now fills the whole channel, with no air in it. The water falling down the far side pulls the rest along behind it, like a drink through a bent straw. This is called a siphon, and it is why a toilet needs a big, fast rush. A slow trickle never starts it." },
  { id: "gulp", t: "The gurgle", min: [6, 8], t1: 0.2, b1: 5, f1: 8, fill: 1, gulp: 1, lvl: 4.45, bowl: 1.1, on: ["trap", "vent", "flapper"], cam: "side", d: "Air gets into the channel and breaks the pull. That is the sound at the end of a flush. Up in the tank, the flapper drops back over the hole. The vent pipe lets air in behind the water, so that it does not suck other drains dry." },
  { id: "fill", t: "Two things fill at once", min: [8, 45], t1: 2.6, b1: 11, f1: 8, fill: 1, top: 1, lvl: 5.35, bowl: 1.6, on: ["fill", "refill", "over"], cam: "tank", d: "Fresh water fills the tank. A thin tube sends a little of it down the overflow and into the bowl, so that the plug of water comes back. If your bowl stays low after a flush, look at this tube first." },
  { id: "stop", t: "The float says stop", min: [45, 50], t1: 4.8, b1: 14, f1: 0, on: ["float", "over"], cam: "tank", d: "The float rises with the water and closes the valve. It should go silent now. If you still hear water, it is going somewhere: past the flapper, or down the overflow tube." },
  { id: "leak", t: "The leak you cannot hear", min: [50, 55], t1: 4.5, b1: 14, f1: 1, leak: 1, lvl: 6.1, on: ["flapper", "water"], cam: "both", d: "An old flapper lets a thin stream slip through. The floor stays dry and the bowl looks normal, but it can waste hundreds of litres a day. Colour in the tank shows it. If the bowl turns the same colour before you flush, you have found it." },
  { id: "clog", t: "Stuck, and somebody flushes again", min: [55, 60], t1: 0.6, b1: 33, f1: 8, open: 1, rush: 1, fill: 1, clog: 1, lvl: 4.6, bowl: 3.85, on: ["trap", "valve", "flapper"], cam: "clog", d: "A plug sits in the narrow bend. The second flush has nowhere to go but up. Take off the tank lid and push the flapper down with your hand. The water stops at once. Then close the valve at the wall. The water in the tank is clean." }
];
const hooks = [
  { id: "in", name: "Clean water in", kind: "cold", lead: "Only cold water, and only one small hose. It is the hose that floods houses, not the flush.",
    chain: [["valve", "Starts at the wall", "Its own small valve."], ["hose", "Up the hose", "Always under pressure."], ["fill", "Through the fill valve", "Opens after each flush."], ["float", "Until the float says stop", "Two fingers below the tube."], ["refill", "And a little into the bowl", "Through the thin tube."]],
    off: "To shut it off: turn the valve at the wall clockwise. If it is stuck, do not force it. Use the main valve of the house.", rules: ["Braided steel hose with a metal nut", "Hand tight, then a small turn more", "A valve you can reach without moving anything"] },
  { id: "flush", name: "Down and out", kind: "drain", lead: "From the tank to the sewer there is no pump. Everything falls.",
    chain: [["flapper", "Out of the tank", "Through the big hole."], ["rim", "Around the rim", "And out of the jet."], ["trap", "Over the hump", "Pulled by the siphon."], ["wax", "Through the wax ring", "The hidden seal."], ["bend", "Around the bend", "Wipes stop here."], ["stack", "Into the main pipe", "Down to the sewer."]],
    off: "To empty it for a repair: close the valve, flush and hold the handle down. Then sponge out the rest.", rules: ["A pipe about 75 mm wide or more", "A gentle slope all the way", "The hole is usually 305 mm from the wall. Measure before you buy"] },
  { id: "air", name: "Air behind it", kind: "vent", lead: "Falling water pulls air after it. If that air cannot come from the roof, it comes from your sink or tub.",
    chain: [["vent", "In from the roof", "An open pipe."], ["stack", "Down the main pipe", "Air above, water below."], ["bend", "Behind each flush", "It breaks the pull."]],
    off: "Listen to the sink and the tub while someone flushes. They should be silent.", rules: ["Every drain needs air", "Pouring cleaner down the toilet does not fix a blocked vent", "Roof work is for someone with fall protection"] }
];
const setups = [
  { id: "kind", cam: "tank", name: "How it flushes", opts: [
    { id: "one", n: "One flush", good: "Simple, with cheap parts. New ones use 4.8 litres or less.", watch: "Hold the handle only as long as you need to.", focus: ["flapper", "chain", "over"] },
    { id: "dual", n: "Two buttons", good: "A small flush for liquids and a big one for the rest.", watch: "It has a tower instead of a flapper. Its seal wears out too, and then it leaks just as quietly.", focus: ["flapper", "lid"] },
    { id: "old", n: "Older, big tank", good: "It may still work well.", watch: "Many from before the mid-1990s use 13 litres or more each time. Look for a date inside the tank or under the lid.", focus: ["flapper", "float"] }] },
  { id: "seal", cam: "base", pick: (s) => (s.setup.seal === "ok" ? null : "drain"), name: "Seal at the floor", opts: [
    { id: "ok", n: "Tight and level", good: "The flange sits on top of the floor and the wax is squashed evenly.", watch: "Change the ring each time the toilet comes up.", focus: ["wax", "flange", "bolts"] },
    { id: "low", n: "New tile, low flange", bad: true, good: "None. The wax hardly reaches.", watch: "Very common after a renovation. Two stacked rings are a weak fix. Ask for a spacer that raises the flange.", focus: ["flange", "wax"] },
    { id: "rock", n: "It rocks (leaking)", bad: true, good: "None.", watch: "Each time you sit down, the wax gives a little. Dirty water gets into the floor. Do not wait with this one.", focus: ["wax", "floor"] }] },
  { id: "line", cam: "wall", name: "Supply hose", opts: [
    { id: "steel", n: "Braided steel", good: "Flexible and strong.", watch: "It ages too. Look for rust or loose strands.", focus: ["hose", "valve"] },
    { id: "plastic", n: "Plastic nut (old)", bad: true, good: "None.", watch: "The nut can crack without warning, often because someone made it too tight. Changing it is a small job.", focus: ["hose"] }] },
  { id: "seat", cam: "seat", name: "Seat", opts: [
    { id: "plain", n: "Ordinary", good: "Nothing to plug in.", watch: "Loose bolts.", focus: ["seat"] },
    { id: "bidet", n: "Bidet seat", good: "Less paper, and helpful for people with sore hands or stiff backs.", watch: "Many bathrooms have no outlet beside the toilet. An electrician can add one with GFCI protection.", focus: ["bidet"] }] },
  { id: "down", cam: "low", name: "What goes down", opts: [
    { id: "paper", n: "Paper only", good: "It falls apart in water within minutes.", watch: "A large wad can still get stuck. Flush twice.", focus: ["bend", "trap"] },
    { id: "wipes", n: "Wipes and pads", bad: true, good: "None.", watch: "They stay whole, even the ones that say flushable. They catch on every rough spot. Put a small bin with a lid beside the toilet.", focus: ["bend", "stack"] }] },
  { id: "vent", cam: "air", pick: (s) => (s.setup.vent === "blocked" ? "bubbles" : "vent"), to: "vent", name: "Vent", opts: [
    { id: "roof", n: "Open to the roof", good: "Quiet drains, and no smell.", watch: "Frost can narrow it in a cold snap.", focus: ["vent"] },
    { id: "blocked", n: "Blocked", bad: true, good: "None.", watch: "The flush is slow and the tub gurgles. Water gets sucked out of other traps, and then it smells.", focus: ["vent", "water"] }] }
];
const kinds = [["Two-piece", "A tank bolted to a bowl. The most common kind, and the easiest to carry up the stairs."], ["One-piece", "No joint to leak and easy to clean, but heavy."], ["Wall-hung", "The tank hides in the wall. The flush plate comes off, so that you can reach the parts."], ["Pressure-assisted", "Uses squeezed air for a strong, loud flush. Never open the inner tank yourself."], ["Upflush", "Grinds and pumps the waste up. Useful in a basement without a drain, but it does not work in a power cut."], ["Comfort height", "The seat is a few centimetres higher. Easier on the knees, harder for small children."]];
const faults = [
  { t: "It keeps running", d: "Take off the lid and look. The water tells you where it goes.", c: [["over", "Is water running into the top of the tube? Then the level is too high.", YOU], ["float", "Lift the float. If the hissing stops, set it lower.", YOU], ["chain", "Is the chain caught under the flapper?", YOU], ["flapper", "Level is low, but it still runs? The flapper leaks.", YOU], ["fill", "Float up and still hissing? The fill valve is worn.", YOU]] },
  { t: "It refills by itself at night", d: "Some call it a ghost flush. Water leaks out slowly until the float drops.", c: [["flapper", "Do the colour test: colour in the tank, wait 15 minutes, look in the bowl.", YOU], ["refill", "Does the thin tube hang down inside the overflow tube? It can pull water out.", YOU]] },
  { t: "I press the handle and nothing happens", d: "Lift the lid and press again while you watch.", c: [["chain", "Has it come off, or is it too long?", YOU], ["valve", "Is the tank empty? The valve may be closed.", YOU], ["flapper", "Torn at the hinge?", YOU]] },
  { t: "The flush is weak", d: "A siphon needs a lot of water, quickly. Find out what slows it down.", c: [["float", "Is the water in the tank below its line? Set the float higher.", YOU], ["chain", "Does the flapper drop too soon? Take out some slack.", YOU], ["rim", "Are the holes full of white stone?", YOU], ["trap", "Pour in a bucket of water quickly. If it still drains slowly, something is stuck.", YOU], ["vent", "Do other drains gurgle too?", PRO]] },
  { t: "It clogs again and again", d: "Once is bad luck. Every week is a clue.", set: { down: "wipes" }, c: [["bend", "Is anyone flushing wipes, pads, floss or cotton swabs?", YOU], ["trap", "A toy or a toothbrush may sit in the channel and catch paper. Use a toilet auger.", YOU], ["stack", "Are other drains slow as well?", PRO]] },
  { t: "Water around the base", d: "Dry the floor well. Then find out when it comes back.", c: [["lid", "Humid day, and the tank feels wet outside? It is only sweat. Run the fan.", YOU], ["hose", "Follow the hose from the wall with a dry tissue.", YOU], ["gasket", "Only after a flush? Feel under the tank.", YOU], ["wax", "It comes from under the toilet. The ring has failed. Stop using it.", PRO, { seal: "rock" }]] },
  { t: "It rocks", d: "Fix this soon. Each move breaks the seal a little more.", set: { seal: "rock" }, c: [["bolts", "Lift the caps. Snug each nut a little, in turn.", YOU], ["floor", "Uneven floor? Slide in plastic shims until it is still.", YOU], ["flange", "Bolts just spin, or it rocks again? The flange is broken.", PRO], ["wax", "It rocked for a long time? Have it lifted and a new ring put in.", PRO]] },
  { t: "The tank drips in summer", d: "Cold water in the tank makes warm, damp air turn to drops on the outside.", c: [["lid", "Run the bathroom fan, and open the door after a shower.", YOU], ["flapper", "A leak keeps new cold water coming in all day. Do the colour test.", YOU]] },
  { t: "It takes forever to fill", d: "The water gets through, but not quickly.", c: [["valve", "Is it open all the way?", YOU], ["fill", "Grit under the cap? Close the valve first, then open and rinse the cap.", YOU], ["hose", "Is it kinked?", YOU]] },
  { t: "It smells like sewer", d: "Something that should block the gas does not.", c: [["water", "Is the bowl low, or was it not used for weeks? Flush it.", YOU], ["wax", "Does it rock, or is the smell strongest at the floor?", PRO, { seal: "rock" }], ["vent", "Do the drains gurgle too?", PRO, { vent: "blocked" }]] },
  { t: "The tub or sink gurgles when I flush", d: "The water is pulling air from the wrong place.", set: { vent: "blocked" }, c: [["vent", "Blocked by leaves, a nest or frost.", PRO], ["stack", "Are the drains slow as well? The main pipe is starting to plug.", PRO]] },
  { t: "Something fell in", d: "Do not flush. Most things are still in the bowl, or just past the first bend.", c: [["water", "Put on long gloves and reach in.", YOU], ["trap", "Not in reach? Do not plunge, because that pushes it deeper. A plumber may have to lift the toilet.", PRO]] },
  { t: "The water is rising to the rim", now: true, d: "Do not flush again. Take off the tank lid and push the flapper down with your hand. Close the valve at the wall. Wait ten minutes until the level drops, then plunge slowly. If you used drain cleaner, do not plunge. It can splash and burn your eyes.", c: [["flapper", "Push it down.", YOU], ["valve", "Clockwise until it stops.", YOU], ["trap", "The plug is usually here.", YOU]] },
  { t: "Water sprays from behind it", now: true, d: "Close the valve at the wall. If it is stuck or broken, close the main valve of the house. Keep away from wet outlets and cords. Then open a tap downstairs to let the pressure out, and call a plumber.", set: { line: "plastic" }, c: [["valve", "First try this.", YOU], ["hose", "It is most often the nut at the top.", PRO]] },
  { t: "Dirty water comes up in the tub or the basement when I flush", now: true, d: "The main drain is blocked. Stop all water in the house: taps, toilets, washer and dishwasher. Keep children and pets away, because this water can make you ill. Do not step into water near outlets or cords. Call a plumber.", c: [["stack", "The blockage is in this pipe, or farther out.", PRO]] },
  { t: "There is a stain or a drip on the ceiling below", now: true, d: "Stop using this toilet and close its valve. If the water is near a light, do not touch the light or its switch. Turn off its breaker if the panel is dry. If the ceiling sags, keep everyone out of that room. Call a plumber.", set: { seal: "rock" }, c: [["wax", "Drips after a flush? The ring under the toilet.", PRO], ["hose", "Drips all the time? The hose or the valve.", PRO]] },
  { t: "The tank or the bowl is cracked", now: true, d: "Close the valve, flush once to empty the tank and stop using it. Do not sit on it. Broken porcelain is as sharp as a knife, and it can give way without warning. It cannot be glued safely.", c: [["lid", "Look for a thin line with drops on it.", YOU], ["bolts", "Bolts that were too tight often start it at the base.", PRO]] }
];
const C = (at, dist, az = 0.3, el = 0.12) => ({ at, dist, az, el });
const M = {
  big: "A toilet has no motor. It drops a few litres of water very fast, and the shape of the channel at the back does the rest. Most repairs happen in the tank, where the water is clean and the parts are cheap.",
  facts: [["New toilets", "4.8 litres a flush or less"], ["Before the mid-1990s", "Often 13 litres or more"], ["A silent leak", "Can waste hundreds of litres a day"], ["Power", "None, except for a bidet seat"], ["Wears out first", "The flapper"]],
  title: "One flush, second by second", hud: true, clock: (m) => m + " s", room: "bathroom", gauges: [["Tank", "t1", 5, " L"], ["Bowl", "b1", 35, " cm"], ["Coming in", "f1", 10, " L/min"]],
  note: "Typical figures, rounded, for a 4.8 litre toilet. Tank is the water ready to flush. Bowl is how deep the water is. The last two stages show things that go wrong.",
  hookLead: "Clean water comes in at the wall, dirty water leaves through the floor, and air comes down from the roof.",
  faultNote: "Wear gloves and wash your hands. Never mix cleaners, above all bleach with anything that has acid or ammonia in it. The gas can kill.",
  groups: [["in", "Water in"], ["tank", "In the tank"], ["bowl", "The bowl"], ["floor", "At the floor"], ["pipe", "In the wall and under the floor"]], parts, phases, hooks, setups, kinds, faults,
  cam: { run: C([-0.6, 3.0, 0], 17), side: C([-0.4, 3.5, 0], 18, 0.2, 0.08), tank: C([-2.4, 5.5, 0], 10.5, 0.95, 0.3), both: C([-0.9, 4.6, 0], 15.5, 0.4, 0.14), clog: C([-0.2, 3.9, 0], 17, 0.3, 0.16), base: C([-0.6, 0.5, 0], 9, 0.45, 0.26), low: C([-1.4, 0.3, 0], 13, 0.25, 0.08), wall: C([-3.0, 3.0, 1.0], 11, 0.6, 0.14), seat: C([0, 3.8, 0], 16, 0.55, 0.3), air: C([-1.6, 3.6, 0], 22, 0.25, 0.08), parts: C([-0.6, 3.0, 0], 21, 0.35, 0.14), in: C([-2.8, 4.0, 0.6], 13, 0.6, 0.14), flush: C([-1.0, 2.0, 0], 18, 0.2, 0.08), setups: C([-0.6, 3.0, 0], 18), faults: C([-0.6, 3.0, 0], 18) },
  state: { tab: "run", phase: 0, setup: { kind: "one", seal: "ok", line: "steel", seat: "plain", down: "paper", vent: "roof" } }
};

// the cut: the porcelain between the bowl and the channel, the outside of the bowl, and the channel itself
const TONGUE = [[-1.0, 3.5], [-0.75, 3.1], [-0.05, 2.7], [0.42, 1.9], [0.55, 1.35], [0.3, 1.3], [0.08, 1.75], [-0.1, 2.35], [-0.5, 2.62], [-0.95, 2.45], [-1.25, 2.0], [-1.25, 0.12]];
const LOWER = [[2.95, 3.75], [2.8, 3.1], [2.3, 2.0], [1.75, 1.05], [1.1, 0.6], [0.35, 0.5], [-0.12, 0.95], [-0.36, 1.6], [-0.52, 1.95], [-0.66, 1.7], [-0.66, 0.12]];
const PATH = [[1.0, 0.95], [0.4, 0.9], [0.02, 1.4], [-0.28, 2.15], [-0.62, 2.28], [-0.95, 1.8], [-0.95, 0.1]];
const cross = (line, y, from, to) => { for (let i = from + 1; i <= to; i++) { const [a, b] = [line[i - 1], line[i]]; if ((a[1] - y) * (b[1] - y) <= 0 && a[1] !== b[1]) return a[0] + (b[0] - a[0]) * (y - a[1]) / (b[1] - a[1]); } return null; };
const oval = (cx, a, c, y, n = 40) => Array.from({ length: n + 1 }, (_, k) => { const g = k / n * Math.PI * 2; return [cx + Math.cos(g) * a, y, Math.sin(g) * c]; });

function build(b) {
  const s = M.state, run = s.tab === "run", hooked = s.tab === "hook", p = run ? phases[s.phase] : hooked ? { open: 1, rush: 1, fill: 1, siph: 1, top: 1, lvl: 5.6 } : {}, set = s.setup, dual = set.kind === "dual", old = set.kind === "old", low = set.seal === "low", rock = set.seal === "rock", bidet = set.seat === "bidet", wipes = set.down === "wipes", choke = set.vent === "blocked", burst = s.tab === "faults" && set.line === "plastic";
  const P = (id, fn, o = {}) => b.part(id, fn, { name: parts[id].name, ...o }), v = (on, x) => (on ? x : 0), lvl = p.lvl || FULL, bl = p.bowl || (choke ? 1.5 : WEIR);
  const cut = (pts, t, z = 0, d = 0.14, col = WHITE) => { for (let i = 1; i < pts.length; i++) { const [x0, y0] = pts[i - 1], [x1, y1] = pts[i], L = Math.hypot(x1 - x0, y1 - y0); b.box([(x0 + x1) / 2, (y0 + y1) / 2, z], [L + t * 0.6, t, d], col, { rot: [0, 0, Math.atan2(y1 - y0, x1 - x0)], edge: false }); } };

  // ---- the room, opened at the front and under the floor
  b.slab("fin", [1.3, -0.12, 0], [10.6, 0.12, 6.2], 0x8a96a2, { opacity: 0.2 }); if (low) b.slab("fin2", [1.3, 0, 0], [10.6, 0.16, 6.2], 0x9fb0ba, { opacity: 0.3 });
  b.line([[XW, 0, W], [6.6, 0, W]], 0x59636e); b.line([[XW, 0, W], [XW, 10.4, W], [6.6, 10.4, W]], 0x3a4550); b.slab("wall", [XW - 0.05, 0, 0], [0.1, 10.4, 6.2], 0x59636e, { opacity: 0.18 }); for (const z of [-2.7, -0.9, 0.9, 2.7]) b.line([[XW - 0.9, 0, z], [XW - 0.9, 10.4, z]], 0x3a4550);
  P("floor", () => {
    b.slab("sub", [1.3, -0.34, 0], [10.6, 0.2, 6.2], WOOD, { opacity: 0.35 }); for (const z of [-2.4, 1.9]) b.box([1.3, -1.5, z], [10.6, 2.2, 0.38], WOOD, { wire: true, edge: 0x6a563c });
    if (rock) { b.slab("rot", [D + 0.2, -0.1, 0.1], [3.2, 0.03, 2.8], 0x7a4a22, { opacity: 0.7 }); for (let k = 0; k < 40; k++) { const g = k * 2.4, r = 0.8 + (k % 6) * 0.14; b.cyl([D + 0.2 + Math.cos(g) * r * 1.15, -0.05, 0.1 + Math.sin(g) * r], 0.05 + (k % 3) * 0.03, 0.03, k % 2 ? 0x6f8a3a : 0x4a2c14, { edge: false, seg: 8 }); } }
  }, { out: [0, -0.9, 0] });

  // ---- clean water: valve, hose, fill valve
  P("valve", () => { b.cyl([XW + 0.1, 1.6, FZ + 0.35], 0.32, 0.08, STEEL, { axis: "x" }); b.cyl([XW + 0.45, 1.6, FZ + 0.35], 0.13, 0.6, BRASS, { axis: "x", edge: LIME }); b.cyl([XW + 0.7, 1.6, FZ + 0.35], 0.19, 0.34, BRASS); b.cyl([XW + 0.7, 1.6, FZ + 0.72], 0.26, 0.12, STEEL, { axis: "z", edge: LIME, seg: 16 }); }, { out: [-0.2, -0.4, 1.4] });
  b.wire("cold", [[XW - 0.5, -2.6, FZ + 0.35], [XW - 0.5, 1.6, FZ + 0.35], [XW + 0.3, 1.6, FZ + 0.35]], { r: 0.1, speed: v(p.fill, 1) });
  const plastic = set.line === "plastic";
  P("hose", () => { b.pipe("cold", [[XW + 0.7, 1.8, FZ + 0.35], [XW + 0.72, 2.5, FZ + 0.35], [FT - 0.1, 3.0, FZ + 0.1], [FT, 3.6, FZ], [FT, 4.05, FZ]], { r: 0.085, speed: v(p.fill, 1.2) }); b.cyl([FT, 3.85, FZ], 0.23, 0.26, plastic ? 0xe8dcb8 : STEEL, { seg: 8, edge: plastic ? RED : LIME }); if (plastic) b.line([[FT - 0.05, 3.98, FZ + 0.24], [FT + 0.04, 3.86, FZ + 0.25], [FT - 0.02, 3.74, FZ + 0.24]], RED); }, { out: [-0.2, -0.2, 1.6] });
  if (burst) b.emit("cold", { at: [FT, 3.85, FZ + 0.2], dir: [0.5, 0.3, 1], len: 3.2, spread: 0.7, n: 240, speed: 1.4, size: 1.7, legend: false });

  // ---- the tank, its water and what is in it
  const tw = old ? 2.5 : 2.2, top = old ? 8.4 : 7.4, ln = lvl + (old ? 0.8 : 0);
  b.box([-2.85, (4.1 + top) / 2, 0], [1.9, top - 4.1, tw * 2], WHITE, { wire: true, edge: 0xdfe6ea }); b.slab("tbk", [-3.78, 4.1, 0], [0.06, top - 4.1, tw * 2], WHITE, { opacity: 0.22 }); b.slab("tbt", [-2.85, 4.06, 0], [1.9, 0.1, tw * 2], WHITE, { opacity: 0.35 });
  b.slab("tw", [-2.85, 4.18, 0], [1.8, ln - 4.18, tw * 2 - 0.12], p.leak ? 0x3f7fff : WATER, { opacity: p.leak ? 0.42 : 0.24 });
  P("lid", () => { b.box([-2.85, top + 0.12, 0], [2.1, 0.22, tw * 2 + 0.2], WHITE, { wire: true, edge: LIME }); if (dual) for (const [z, r] of [[-0.14, 0.2], [0.22, 0.13]]) b.cyl([-2.85, top + 0.26, z], r, 0.08, STEEL, { edge: LIME, seg: 20 }); }, { shell: true, out: [0, 1.8, 0] });
  P("fill", () => { const h = old ? 0.8 : 0; b.cyl([FT, 5.3 + h / 2, FZ], 0.14, 2.3 + h, GREY); b.cyl([FT, 6.75 + h, FZ], 0.3, 0.42, DARK, { edge: LIME, seg: 20 }); b.cyl([FT, 4.24, FZ], 0.25, 0.14, DARK, { seg: 10 }); }, { out: [0, 0.9, 1.3] });
  P("float", () => { b.cyl([FT, ln - 0.22, FZ], 0.4, 0.56, BLUE, { edge: LIME, seg: 22 }); b.line([[FT + 0.42, ln, FZ], [FT + 0.42, 6.6 + (old ? 0.8 : 0), FZ]], STEEL); }, { out: [0.8, 0.4, 1.7] });
  if (p.fill) b.emit("cold", { at: [FT, 4.5, FZ], dir: [0.3, -0.5, 0.2], len: 0.7, spread: 0.9, n: 70, speed: 0.8, size: 1.4, legend: false });
  const ot = 6.62 + (old ? 0.8 : 0), hz = -0.62, up = p.open ? 0.95 : 0, HX = -2.6;
  if (!dual) P("over", () => b.cyl([HX - 0.35, (4.2 + ot) / 2, hz], 0.17, ot - 4.2, 0xd8dee2, { edge: LIME, seg: 18 }), { out: [-0.2, 1.0, -0.9] });
  P("refill", () => { b.wire("cold", [[FT, 6.7 + (old ? 0.8 : 0), FZ - 0.3], [FT, 6.95 + (old ? 0.8 : 0), 0.7], [HX - 0.35, 6.95 + (old ? 0.8 : 0), hz + 0.25], [HX - 0.35, dual ? 6.5 : ot + 0.02, hz]], { r: 0.04, speed: v(p.top, 1.2) }); }, { out: [0.2, 1.6, 0] });
  if (p.top) b.emit("cold", { at: [HX - 0.35, ot, hz], dir: [0, -1, 0], len: 2.2, spread: 0.05, n: 40, speed: 1, size: 1.4, legend: false });
  P("flapper", () => {
    b.cyl([HX, 4.22, 0], 0.44, 0.16, DARK, { seg: 26 });
    if (dual) { b.cyl([HX, 5.45, 0], 0.42, 1.7, BLUE, { wire: true, edge: LIME, seg: 20 }); b.cyl([HX, 5.4 + up * 0.3, 0], 0.18, 2.2, WHITE, { edge: LIME }); b.cyl([HX, 4.36 + up * 0.3, 0], 0.4, 0.1, RED, { seg: 24 }); }
    else { const a = p.open ? -0.85 : 0; b.cyl([HX, 4.38 + up * 0.32, hz * 0.0 + (p.open ? -0.16 : 0)], 0.42, 0.1, RED, { rot: [a, 0, 0], seg: 26, edge: LIME }); b.cyl([HX, 4.5 + up * 0.42, p.open ? -0.02 : 0], 0.2, 0.2, RED, { rot: [a, 0, 0], r2: 0.1 }); b.line([[HX, 4.36, -0.4], [HX - 0.2, 4.4, hz]], DARK); }
  }, { out: [0.3, 0.3, 0.7] });
  if (!dual) P("chain", () => { const y = top - 0.55, d = p.open ? 0.4 : 0; b.cyl([-1.82, y, 1.6], 0.17, 0.12, STEEL, { axis: "x", edge: LIME }); b.box([-1.72, y - 0.05 - d * 0.4, 1.25], [0.1, 0.16, 0.95], STEEL, { rot: [d * 0.9, 0, 0], edge: LIME }); b.box([-2.05, y + 0.08 + d * 0.5, 0.75], [0.07, 0.1, 1.75], BRASS, { rot: [d * 0.55, 0, 0] }); const x0 = -2.1, y0 = y + 0.1 + d; b.line([[x0, y0, 0.0], [HX + (p.open ? 0 : 0.18), (y0 + 4.6) / 2, 0.03], [HX, 4.62 + up * 0.35, 0]], 0xe8eef2); for (let k = 1; k < 8; k++) { const q = k / 8; b.box([x0 + (HX - x0) * q, y0 + (4.62 + up * 0.35 - y0) * q, 0], [0.07, 0.1, 0.07], STEEL, { edge: false }); } }, { out: [1.2, 0.9, 0.9] });
  P("gasket", () => { b.cyl([HX, 3.93, 0], 0.62, 0.24, DARK, { edge: LIME, seg: 26 }); for (const z of [-1.1, 1.1]) { b.cyl([-2.6, 3.95, z], 0.08, 0.7, BRASS); b.cyl([-2.6, 3.6, z], 0.18, 0.12, BRASS, { seg: 6 }); } }, { out: [-0.3, -0.5, 1.2] });

  // ---- the porcelain: ovals behind the cut, the cut itself in white
  const E = 0xcfd9df; for (const [cx, a, c, y] of [[1.0, 2.15, 1.8, 3.95], [1.0, 1.95, 1.6, 3.5], [0.95, 1.85, 1.5, 3.0], [0.8, 1.55, 1.2, 2.1], [0.5, 1.35, 0.95, 1.1], [0.3, 1.8, 1.05, 0.12]]) b.line(oval(cx, a, c, y), E);
  for (const z of [-1.5, 1.5]) b.line([[-3.7, 3.9, z], [-1.0, 3.9, z], [-0.6, 3.95, z * 0.9]], E); for (const z of [-0.7, 0.7]) b.line([[-3.5, 3.8, z], [-2.0, 2.3, z], [-1.5, 0.12, z]], E);
  cut([[-3.7, 3.82], [-3.05, 3.82]], 0.2); cut([[-2.15, 3.82], [-1.0, 3.82]], 0.2); cut([[-3.5, 3.72], [-2.1, 2.3], [-1.6, 0.12]], 0.17); cut(TONGUE, 0.17); cut(LOWER, 0.17); cut([[3.05, 3.7], [2.58, 2.4], [2.1, 1.3], [1.98, 0.12]], 0.13); cut([[-1.7, 0.1], [-1.3, 0.1]], 0.16); cut([[-0.62, 0.1], [2.0, 0.1]], 0.12);
  P("rim", () => { cut([[2.65, 3.98], [3.15, 3.98], [3.15, 3.55]], 0.14); cut([[2.65, 3.98], [2.65, 3.6]], 0.12); b.line(oval(1.0, 1.8, 1.42, 3.55), LIME); for (let k = 0; k < 22; k++) { const g = k / 22 * Math.PI * 2; b.cyl([1.0 + Math.cos(g) * 1.8, 3.55, Math.sin(g) * 1.42], 0.05, 0.05, DARK, { seg: 8, edge: false }); } }, { out: [0.6, 1.2, 0] });
  P("jet", () => { b.cyl([1.52, 0.98, 0], 0.17, 0.12, DARK, { axis: "x", edge: LIME }); b.pipe("cold", [[-1.2, 3.6, -0.5], [0.6, 3.1, -1.5], [1.9, 1.5, -1.05], [2.05, 1.05, -0.4], [1.55, 0.95, 0]], { r: 0.09, speed: v(p.rush, 1.8), legend: false }); }, { out: [0.8, -0.5, 0.9] });
  const ro = oval(1.0, 1.97, 1.6, 3.72); if (p.rush) { b.pipe("cold", [[HX, 4.5, 0], [HX, 3.75, 0], [-1.0, 3.68, 0]], { r: 0.2, speed: 2 }); b.pipe("cold", ro.slice(0, 21).reverse(), { r: 0.07, speed: 2, legend: false }); b.pipe("cold", ro.slice(20), { r: 0.07, speed: 2, legend: false }); for (let k = 0; k < 8; k++) { const g = k / 8 * Math.PI * 2; b.emit("cold", { at: [1 + Math.cos(g) * 1.7, 3.5, Math.sin(g) * 1.35], dir: [-Math.cos(g) * 0.55, -1, -Math.sin(g) * 0.5], len: Math.max(0.3, 3.4 - bl), spread: 0.1, n: 22, speed: 1.2, size: 1.3, legend: false }); } }
  if (p.leak) { b.pipe("dye", [[HX, 4.3, 0.2], [HX, 3.75, 0], [-1.0, 3.62, 0], [-0.7, 3.3, 0]], { r: 0.05, speed: 0.6 }); b.emit("dye", { at: [-0.62, 3.1, 0], dir: [0.75, -0.75, 0], len: 1.5, spread: 0.07, n: 60, speed: 0.5, size: 1.4 }); }

  // ---- the water in the bowl and in the channel, drawn in thin layers that follow the porcelain
  const tint = p.leak ? 0x3f7fff : p.clog ? MURK : WATER;
  P("water", () => {
    const h = 0.13; for (let y = 0.62; y < bl - 0.02; y += h) {
      const m = y + h / 2, x1 = cross(LOWER, m, 0, 5) - 0.08, deep = Math.min(1.35, 0.35 + (m - 0.5) * 0.3), hy = Math.min(h, bl - y);
      if (m < 1.32) { const x0 = cross(LOWER, m, 5, 7); b.slab("w" + y, [(x0 + x1) / 2 + 0.04, y, 0], [x1 - x0 - 0.08, hy, deep * 2], tint, { opacity: 0.38 }); }
      else { const x0 = m > 2.7 ? Math.min(-0.05, cross(TONGUE, Math.min(m, 3.45), 0, 2)) : cross(TONGUE, m, 2, 4); b.slab("w" + y, [(x0 + x1) / 2 + 0.05, y, 0], [x1 - x0 - 0.1, hy, deep * 2], tint, { opacity: 0.38 }); if (m < (p.siph ? 2.4 : WEIR)) { const a = cross(LOWER, m, 5, 8), c = cross(TONGUE, m, 5, 7); if (a != null && c != null) b.slab("t" + y, [(a + c) / 2, y, 0], [Math.max(0.1, c - a - 0.08), hy, 0.6], tint, { opacity: 0.42 }); } }
    }
    b.line(oval((cross(LOWER, Math.min(bl, 3.7), 0, 5) + (bl > 2.7 ? -0.3 : cross(TONGUE, Math.max(1.36, bl), 2, 4))) / 2, bl > 2.7 ? 1.55 : 0.85, Math.min(1.35, 0.35 + (bl - 0.5) * 0.3), bl), LIME);
  }, { out: [0.5, 0.5, 1.6] });
  P("trap", () => { if (p.siph) b.pipe("drain", PATH.map(([x, y]) => [x, y, 0]), { r: 0.25, speed: 2 }); else b.line(PATH.map(([x, y]) => [x, y, 0.12]), LIME); for (const z of [-0.34, 0.34]) b.line(PATH.map(([x, y]) => [x, y, z]), 0x9aa6b0); }, { out: [0, 0, 2.0] });
  if (p.gulp || choke) { b.emit("bubbles", { at: [0.1, 1.1, 0], dir: [0.6, 0.8, 0], len: 1.0, spread: 0.35, n: 60, speed: 0.9, size: 2 }); }
  if (choke) b.emit("sewer", { at: [1.0, 1.7, 0], dir: [0.1, 1, 0], len: 2.6, spread: 0.4, n: 80, speed: 0.35, size: 2 });
  if (p.clog) { for (let k = 0; k < 26; k++) { const g = k * 2.4; b.box([0.1 + Math.cos(g) * 0.24 - (k % 4) * 0.04, 1.2 + (k % 6) * 0.13, Math.sin(g) * 0.2], [0.2, 0.13, 0.18], k % 4 ? PAPER : BROWN, { rot: [g, g * 0.7, 0], edge: false }); } b.emit("drain", { at: [3.0, 4.05, 0], dir: [0.5, -1, 0.2], len: 3.6, spread: 0.2, n: 70, speed: 0.8, size: 1.7 }); b.slab("spill", [3.2, 0.02, 0.4], [3.4, 0.04, 3.2], MURK, { opacity: 0.45 }); }

  // ---- seat
  const seat = (fn) => (bidet ? P("bidet", fn, { out: [0.6, 1.6, 0] }) : P("seat", fn, { shell: true, out: [0.6, 1.6, 0] }));
  seat(() => {
    for (const y of [4.1, 4.26]) { b.line(oval(1.05, 2.15, 1.82, y), LIME); if (y < 4.2) b.line(oval(1.15, 1.35, 1.1, y), STEEL); }
    for (const z of [-0.7, 0.7]) { b.cyl([-1.25, 4.12, z], 0.16, 0.2, WHITE); b.cyl([-1.25, 3.7, z], 0.06, 0.6, STEEL); }
    if (bidet) { b.box([-1.15, 4.35, 0], [1.0, 0.6, 3.6], WHITE, { edge: LIME }); b.glow([-0.7, 4.5, 1.5], [0.3, 0.06, 0.3], 0x5fe07a); b.cyl([0.0, 3.85, 0.12], 0.07, 1.4, STEEL, { axis: "x", edge: LIME }); b.emit("warmw", { at: [0.7, 3.9, 0.12], dir: [0.5, 1, 0], len: 0.9, spread: 0.08, n: 50, speed: 0.9, size: 1.4 }); b.wire("cold", [[XW + 0.7, 2.0, FZ + 0.35], [-2.3, 2.5, 1.9], [-1.3, 3.6, 1.85], [-1.2, 4.2, 1.6]], { r: 0.05, speed: 0.5, legend: false }); b.box([XW + 0.72, 2.05, FZ + 0.35], [0.3, 0.26, 0.3], BRASS, { edge: LIME }); b.box([XW + 0.06, 2.9, -2.5], [0.08, 1.0, 0.65], WHITE, { edge: LIME }); b.box([XW + 0.12, 2.9, -2.5], [0.05, 0.12, 0.26], RED); b.wire("wire", [[XW + 0.15, 2.7, -2.5], [-3.0, 1.6, -2.4], [-1.5, 2.6, -1.95], [-1.2, 4.2, -1.7]], { r: 0.045, speed: 1 }); }
  });

  // ---- at the floor: wax, flange, bolts
  const fy = low ? -0.2 : 0.02, wob = rock ? 0.12 : 0;
  P("flange", () => { b.cyl([D, fy, 0], 0.92, 0.1, STEEL, { edge: LIME, seg: 32 }); b.cyl([D, fy - 0.3, 0], 0.42, 0.5, 0xd8dee2, { wire: true, edge: STEEL, seg: 24 }); }, { out: [0, -1.1, 0.9] });
  P("wax", () => { for (let k = 0; k < 18; k++) { const g = k / 18 * Math.PI * 2, gap = rock && Math.cos(g - 0.4) > 0.55; if (gap) continue; b.cyl([D + Math.cos(g) * 0.55, fy + 0.13 + (low ? -0.02 : 0), Math.sin(g) * 0.55], 0.15, low ? 0.12 : 0.16 + wob * (Math.cos(g) > 0 ? 0.6 : 0), WAX, { seg: 10, edge: k % 3 ? false : LIME }); } }, { out: [0, -0.6, 1.5] });
  P("bolts", () => { for (const z of [-0.78, 0.78]) { b.cyl([D, 0.3, z], 0.05, 0.75, BRASS); b.cyl([D, 0.42 + (rock ? 0.12 : 0), z], 0.14, 0.1, BRASS, { seg: 6, edge: LIME }); b.cyl([D, 0.62 + (rock ? 0.12 : 0), z], 0.17, 0.16, WHITE, { r2: 0.1 }); } }, { out: [0, 0.3, 1.9] });
  if (rock || low) b.emit("drain", { at: [D + 0.5, 0.05, 0.3], dir: [0.7, -0.35, 0.6], len: 1.7, spread: 0.3, n: 60, speed: 0.4, size: 1.6, legend: false });
  if (rock) b.emit("drain", { at: [D + 0.3, -0.4, 0.3], dir: [0, -1, 0], len: 2.4, spread: 0.1, n: 26, speed: 0.7, size: 1.7, legend: false });
  P("sensor", () => { b.cyl([-2.9, 0.1, 2.3], 0.34, 0.18, WHITE, { seg: 22, edge: LIME }); b.glow([-2.9, 0.21, 2.3], [0.1, 0.03, 0.1], rock || p.clog || burst ? 0xff5a4d : 0x5fe07a); }, { out: [-0.2, 0.2, 1.4] });

  // ---- the drain under the floor, the main pipe and the vent
  const dn = v(p.siph || p.gulp, 1.8), SX = XW - 0.95;
  P("bend", () => {
    b.pipe("drain", [[D, -0.1, 0], [D, -1.15, 0], [D - 0.35, -1.55, 0], [SX + 0.4, -1.85, 0]], { r: 0.4, speed: dn });
    if (wipes) for (let k = 0; k < 34; k++) { const q = k / 34, g = k * 2.1; b.box([D - 0.05 - q * 2.2, -1.45 - q * 0.25 + Math.sin(g) * 0.2, 0.12 + Math.cos(g) * 0.3], [0.42, 0.07, 0.3], k % 3 ? PAPER : 0xb8a888, { rot: [g, g * 0.6, g * 0.3], edge: false }); }
  }, { out: [0.2, -1.0, 0.6] });
  P("stack", () => { b.pipe("drain", [[SX, -1.7, 0], [SX, -4.0, 0]], { r: 0.46, speed: dn }); b.cyl([SX, -1.8, 0], 0.56, 0.7, GREY, { wire: true, edge: LIME, seg: 22 }); }, { out: [-0.6, -0.8, 0] });
  P("vent", () => { b.pipe("vent", [[SX, 10.8, 0], [SX, -1.4, 0]], { r: 0.34, speed: v((p.siph || p.gulp || !run) && !choke, 1) }); if (choke) for (let k = 0; k < 22; k++) { const g = k * 2.4; b.box([SX + Math.cos(g) * 0.24, 10.0 + (k % 6) * 0.12, Math.sin(g) * 0.24], [0.34, 0.05, 0.16], k % 3 ? 0x8a6a3a : 0x6f8a3a, { rot: [g, g, 0.4], edge: false }); } }, { out: [-0.6, 0.8, 0] });

  // ---- names to start from
  const at = { water: [1.7, bl - 0.75, 0.7], flapper: [HX + 0.2, 4.55 + up * 0.4, 0.3], trap: [-0.35, 2.35, 0.3], chain: [-1.8, top - 0.6, 1.0], rim: [2.7, 3.7, 0.9], jet: [1.6, 0.95, 0.2], bend: [D - 0.2, -1.4, 0.4], vent: [SX, 6.2, 0.35], fill: [FT, 6.9, FZ + 0.2], refill: [HX - 0.3, 6.95, 0.3], over: [HX - 0.35, 5.9, hz], float: [FT + 0.3, ln - 0.2, FZ + 0.3], valve: [XW + 0.7, 1.6, FZ + 0.8], wax: [D + 0.6, 0.15, 0.3], stack: [SX, -3.0, 0.4] };
  (run ? p.on : s.tab === "parts" ? ["fill", "trap", "wax", "valve", "bend"] : []).forEach((id) => { if (at[id]) b.label(parts[id].name, at[id], 0, { key: true, part: id }); });
}

const cam = M.cam.run;
export const TOILET = {
  id: "toilet", name: "Toilet", group: "Rooms", icon: "M5 3h5v8H5zM10 11h9a5.5 5.5 0 0 1-5.5 5.5H13l1 4.5H7l.6-5A6 6 0 0 1 5 11zM7 5.5h1.2",
  summary: "Cut a toilet in half and watch one flush, second by second. Find out why yours runs, clogs, rocks or leaks, and what to do when the water keeps rising.",
  care: ["Put colour in the tank twice a year, to find a silent leak", "Close and open the valve once a year", "Flush the toilets you rarely use once a month", "Keep a small bin with a lid beside it for wipes and pads", "Do not hang cleaning tablets in the tank. They can harden the rubber"],
  ask: ["Will you put in a new wax ring, a new hose and a new valve?", "How high does the flange sit above the finished floor?", "Will you look at the floor under it before the new one goes on?", "How far is my drain from the wall, and does this model fit?", "Can I buy the inside parts at any hardware store?"],
  variants: [{ id: "inside", name: "Cut in half", own: { home: { target: cam.at, az: cam.az, el: cam.el, dist: 17 } }, blurb: M.big, facts: M.facts, watch: faults.map((x) => x.t), machine: M,
    finish: { stops: ["Finished", "Lids off", "Toilet off", "See inside"], unit: 6, cam: { at: [0.6, 4.2, 0], dist: 21, az: 0.6, el: 0.2 }, open: () => M.cam[M.state.tab === "run" ? phases[M.state.phase].cam || "run" : "parts"], build: (f) => toiletRoom(f, M.state) },
    steps: phases.map((x) => ({ t: x.t, d: x.d, ...M.cam[x.cam || "run"], st: 0 })), build }]
};
