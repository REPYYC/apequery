// Search catalogue built from existing HAUSE guides, hazards, lessons, photos and journeys.
// Ask Dusko entries are plain-language questions that open the matching HAUSE guide or hazard.

import { LESSONS } from "../model/lessons.js";
import { SYSTEMS, HAZARDS } from "../model/catalog/index.js";
import { GUIDES } from "../model/catalog/guides.js";

// Extra plain-language phrases for lessons that answer an urgent search.
const LESSON_EXTRA = {
  "sump-pump": { text: "sump pump failed basement water flood", boost: 5 },
  "furnace-he": { text: "furnace heat no heat winter gas" },
  "gas-meter": { text: "gas leak smell gas meter" },
  "electrical-panel": { text: "breaker tripping outlet smoke panel" },
  "frozen-pipe": { text: "burst pipe frozen winter" },
  "ice-dam": { text: "ice dam icicles" },
  "leak-shutoff": { text: "burst pipe leak shutoff" },
  "backwater-valve": { text: "basement flood sewer backup" },
  "drain-vent": { text: "toilet gurgles gurgling slow drain sewer smell sink bubbles" },
  "central-ac": { text: "air conditioner not cooling ac warm air" },
  "water-heater-tank": { text: "no hot water runs out cold shower" },
  "window": { text: "window condensation fogged glass frost" },
  "bath-fan": { text: "bathroom fan steam mirror mould" },
  "generator": { text: "power outage backup power" },
  "solar-battery": { text: "solar panels power outage battery" },
  "humidifier": { text: "dry air static nosebleeds humidity" },
  "radon-fan": { text: "radon test high radon gas basement" }
};
const clip = (s, n = 120) => (s.length > n ? s.slice(0, n - 1).replace(/\s+\S*$/, "") + "…" : s);

// Every 3D lesson, straight from the lesson registry, so a new lesson is searchable the day it lands.
const lessonItems = LESSONS.map((l) => {
  const x = LESSON_EXTRA[l.id] || {};
  return {
    id: "lesson-" + l.id, kind: "3D lesson", title: l.name, sub: clip(l.blurb), href: "lessons/" + l.id + ".html",
    img: "media/lessons/" + l.id + ".webp", text: [l.kind, l.words, x.text || ""].join(" "),
    tags: [l.id.replace(/-/g, " ")], boost: x.boost || 2
  };
});

const CURATED = [
  { id: "learn-basement", kind: "Learning path", title: "Basement water and foundation grading", sub: "Nine-step path: triage, 3D, photos, grading simulator, narration, costs, quiz, action plan.", href: "learn/basement-water.html", text: "basement water wet basement grading downspout foundation flood flooding sump slope drainage", tags: ["basement", "water", "grading", "flood", "flooding", "downspout"], boost: 6 },
  { id: "start-here", kind: "Start here", title: "Where do I start?", sub: "New owners: find shut-offs, then choose a path.", href: "learn.html", text: "start here where do i start new homeowner first time homeowner just moved in", tags: ["start", "homeowner", "new"], boost: 5 },
  { id: "moved-in", kind: "Guide", title: "Just moved in: eight things to find", sub: "Shut-offs, panel, filter, sump, attic hatch, radon test.", href: "model.html#guide-moved-in", text: "new homeowner first time homeowner just moved in start here shut off", tags: ["homeowner", "start"], boost: 4 },
  { id: "emergency-guide", kind: "Guide", title: "In an emergency: what to shut off", sub: "Water, gas, electricity and sewage.", href: "model.html#guide-emergency", text: "emergency shut off gas water electrical sewage", tags: ["emergency", "shutoff"], boost: 4 },
  { id: "wrong-page", kind: "Intention", title: "Something is wrong", sub: "Urgent triage, symptom search, safety checks and shut-offs.", href: "wrong.html", text: "something is wrong emergency urgent symptom", boost: 3 },
  { id: "buying-page", kind: "Intention", title: "I'm buying a home", sub: "Pre-purchase walkthroughs, inspection stops, red flags.", href: "buying.html", text: "buying home inspection older home", boost: 2 },
  { id: "building-page", kind: "Intention", title: "I'm building a home", sub: "Foundations, framing, grading and new-build craft.", href: "building.html", text: "building new home construction foundation framing grading", boost: 2 },
  { id: "own-page", kind: "Intention", title: "I own a home", sub: "Seasonal Calgary maintenance, systems, 3D tour, repairs.", href: "own.html", text: "own homeowner maintenance calgary seasonal", boost: 2 },
  { id: "learn-page", kind: "Intention", title: "Teach me about homes", sub: "Lessons, 3D anatomy, glossary.", href: "learn.html", text: "teach learn courses lessons glossary experiments", boost: 2 },

  { id: "hz-co", kind: "Hazard", title: "Carbon monoxide", sub: "A CO alarm, headaches that ease outside, or a lazy yellow flame.", href: "model.html#hazard-carbon-monoxide", text: "carbon monoxide co alarm detector going off furnace", tags: ["co", "carbon", "monoxide", "alarm"], emergency: "co", boost: 8 },
  { id: "hz-gas", kind: "Hazard", title: "Gas leaks", sub: "Rotten-egg smell, hissing, or a furnace that smells like gas.", href: "model.html#hazard-gas-leak", text: "gas leak smell gas furnace smells like gas rotten egg", tags: ["gas", "leak", "smell"], emergency: "gas", boost: 8 },
  { id: "hz-fire", kind: "Hazard", title: "House fires", sub: "Smoke, sparks, warm outlets, burning smell.", href: "model.html#hazard-house-fire", text: "smoke outlet sparking outlet burning smell electrical fire", tags: ["smoke", "spark", "outlet", "burning"], emergency: "electrical", boost: 7 },
  { id: "hz-flood", kind: "Hazard", title: "Basement flooding", sub: "Water through the foundation, window wells or floor-wall joint.", href: "model.html#hazard-basement-flood", text: "basement flooding flood water basement wet", tags: ["basement", "flood", "water"], emergency: "flood", boost: 6 },
  { id: "hz-leaks", kind: "Hazard", title: "Leaks and burst hoses", sub: "Washer hose, water heater, supply line.", href: "model.html#hazard-leaks", text: "burst pipe leak leaking water major leak", tags: ["leak", "burst", "pipe"], emergency: "flood", boost: 5 },
  { id: "hz-frozen", kind: "Hazard", title: "Frozen and burst pipes", sub: "A pipe freezes, then splits when it thaws.", href: "model.html#hazard-frozen-pipes", text: "burst pipe frozen pipe no water winter", tags: ["burst", "pipe", "frozen"], boost: 5 },
  { id: "hz-ice", kind: "Hazard", title: "Ice dams", sub: "Ice at the roof edge that backs meltwater under the shingles.", href: "model.html#hazard-ice-dams", text: "ice dam icicles roof edge", tags: ["ice", "dam"], boost: 6 },
  { id: "hz-hail", kind: "Hazard", title: "Hail damage", sub: "Dented vents, granules at the downspouts, bruised shingles.", href: "model.html#hazard-hail", text: "hail damage storm roof", tags: ["hail"], boost: 6 },
  { id: "hz-overland", kind: "Hazard", title: "Overland flooding", sub: "Surface water from melt or storms entering the house.", href: "model.html#hazard-overland-flood", text: "flooding overland flood basement water", tags: ["flood"], boost: 4 },
  { id: "hz-foundation", kind: "Hazard", title: "Foundation cracks and movement", sub: "Cracks, bowing walls, water at the foundation.", href: "model.html#hazard-foundation", text: "foundation crack grading basement water", tags: ["foundation"], boost: 3 },

  { id: "g-water", kind: "Guide", title: "Water on the basement floor", sub: "Six checks: drain, plumbing, surface water, crack, joint, condensation.", href: "model.html#guide-water-on-floor", text: "basement water wet basement flood sump", tags: ["basement", "water"], boost: 6 },
  { id: "g-noheat", kind: "Guide", title: "The furnace is not heating", sub: "Seven checks when the house has no heat.", href: "model.html#guide-no-heat", text: "no heat winter furnace not heating cold house", tags: ["heat", "furnace", "winter"], boost: 6 },
  { id: "g-breaker", kind: "Guide", title: "A breaker keeps tripping", sub: "Overload, GFCI, old wiring, burning smell.", href: "model.html#guide-breaker-trips", text: "breaker keeps tripping trip panel electrical", tags: ["breaker", "trip"], boost: 6 },
  { id: "g-ice", kind: "Guide", title: "Icicles and ice at the roof edge", sub: "Ice dams and attic heat loss.", href: "model.html#guide-ice-on-roof", text: "ice dam icicles roof", tags: ["ice"], boost: 4 },
  { id: "g-smell", kind: "Guide", title: "A smell you cannot place", sub: "Gas, sewer, mould, electrical burning.", href: "model.html#guide-strange-smell", text: "smell gas burning smell outlet", tags: ["smell"], boost: 4 },
  { id: "g-storm", kind: "Guide", title: "Before a big storm or the spring melt", sub: "Downspouts, grading, sump, backwater valve.", href: "model.html#guide-storm", text: "storm melt basement water grading downspout sump", tags: ["storm"], boost: 3 },
  { id: "g-grading", kind: "Guide", title: "Check the grading and downspouts", sub: "DIY: extend downspouts 2 m, slope soil away from the wall.", href: "model.html#guide-diy-grading", text: "grading downspout slope foundation basement water", tags: ["grading", "downspout"], boost: 5 },
  { id: "g-older", kind: "Guide", title: "Buying an older home: what to look at", sub: "Inspection stops and red flags on houses built before about 1990.", href: "model.html#guide-older-home", text: "buying inspection older home first time homeowner", tags: ["buying"], boost: 3 },
  { id: "g-winter", kind: "Guide", title: "Before winter: an autumn check", sub: "Filter, vents, hoses, eavestroughs, CO alarms.", href: "model.html#guide-before-winter", text: "winter no heat maintenance calgary", tags: ["winter"], boost: 2 },

  { id: "m-wet", kind: "3D model", title: "Wet basement in the 3D house", sub: "See surface water, cracks and the floor-wall joint.", href: "model.html#drainage--wet-basement", text: "basement water 3d model wet basement grading", tags: ["basement", "3d"], boost: 4 },
  { id: "m-sump", kind: "3D model", title: "Sump pump and drainage", sub: "How groundwater is collected and pumped out.", href: "model.html#drainage--rain", text: "sump pump failed drainage rain", tags: ["sump"], boost: 5 },
  { id: "m-gas", kind: "3D model", title: "Gas meter and house piping", sub: "Where gas enters and where the shut-off sits.", href: "model.html#gas--gas", text: "gas meter shut off smell gas gas leak", tags: ["gas", "leak"], boost: 3 },
  { id: "m-panel", kind: "3D model", title: "Electrical panel, every part", sub: "Why a breaker trips, and when to call at once.", href: "model.html#panel", text: "electrical panel breaker box fuse main breaker tripping trips gfci afci arc outlet dead smoke half the house dark lights flicker dim generator surge aluminum wiring knob and tube two prong ground neutral ev charger", tags: ["electrical", "breaker", "panel"], boost: 4 },
  { id: "m-shower", kind: "3D model", title: "Shower and tub, every part", sub: "Why it turns hot, drips, drains slowly or leaks below.", href: "model.html#shower", text: "shower tub bathtub bath valve cartridge handle drips dripping scald burn hot cold flush pressure balance thermostatic head weak spray diverter spout drain hair clog slow stopper overflow trap smell caulk silicone grout tile loose waterproof membrane mould black walk-in curtain glass door grab bar leak ceiling below", tags: ["shower", "bathroom", "tub"], boost: 5 },
  { id: "m-wood-stove", kind: "3D model", title: "Wood stove, every part", sub: "Watch it burn its own smoke, and learn what the lever does.", href: "model.html#wood-stove", text: "wood stove woodstove wood burning stove heater cast iron steel pellet insert air tubes secondary burn catalyst catalytic combustor baffle fire brick door gasket rope glass black air lever damper stove pipe thermometer creosote tar chimney sweep clearance distance label heat shield floor pad permit insurance overfire glowing red smoulder overnight power failure backup heat ash bucket", tags: ["stove", "chimney", "wood"], boost: 5 },
  { id: "m-wood-fireplace", kind: "3D model", title: "Wood fireplace and chimney, every part", sub: "Light a clean fire, and see why tar in the pipe is dangerous.", href: "model.html#wood-fireplace", text: "wood burning fireplace chimney smoke comes into room damper flue liner creosote tar sweep inspection cap crown flashing brick firebox ash bucket hot ashes firewood wet dry seasoned chimney fire roar sparks screen glass doors draft downdraft smell campfire animals birds nest carbon monoxide", tags: ["fireplace", "chimney", "wood"], boost: 5 },
  { id: "m-fireplace-parts", kind: "3D model", title: "Gas fireplace, every part", sub: "Why it will not light, goes out, smells or turns black.", href: "model.html#fireplace", text: "gas fireplace pilot light out will not light goes out thermocouple thermopile hot glass burn safety screen barrier soot white film boom bang smell fan blower remote batteries power outage direct vent hood snow mantel tv above carbon monoxide logs service", tags: ["fireplace", "gas", "heating"], boost: 5 },
  { id: "m-fresh-air", kind: "3D model", title: "Fresh air unit, every part", sub: "The box that lets a tight house breathe, opened up.", href: "model.html#fresh-air", text: "fresh air unit air exchanger hrv erv heat recovery ventilator energy recovery ventilation core filter clean defrost ice frozen condensate drain hose dripping leaking intake hood exhaust hood blocked snow windows wet condensation stale air stuffy bedroom humidity dehumidistat wildfire smoke turn off balance noisy hum", tags: ["ventilation", "air", "filter"], boost: 5 },
  { id: "m-bath-fan", kind: "3D model", title: "Bathroom fan, every part", sub: "Why it is loud, drips, hums or does not pull.", href: "model.html#bath-fan", text: "bathroom fan bath fan exhaust fan vent not working loud noisy rattles hums does not turn drips water winter condensation duct attic frost mould mold mirror foggy steam humidity moisture timer switch sensor toilet paper test cold draft flap damper grille cover clean dust fire smell hood roof", tags: ["bathroom", "fan", "ventilation"], boost: 5 },
  { id: "m-garage-door", kind: "3D model", title: "Garage door, every part", sub: "Why it turns back, sticks, sinks or will not open.", href: "model.html#garage-door", text: "garage door opener will not close open reverses goes back up spring broken snapped loud bang torsion extension cable roller off track hinge noisy squeak lubricate safety eyes sensor photo eye beam misaligned auto reverse test remote not working red release cord power outage manual frozen to floor weather seal rubber balance heavy stuck crooked chain belt", tags: ["garage", "door", "opener"], boost: 5 },
  { id: "m-sump-parts", kind: "3D model", title: "Sump pump, every part", sub: "Why it is silent, hums, never stops or floods.", href: "model.html#sump", text: "sump pump pit failed not working silent hums runs constantly never stops short cycling float switch stuck check valve bang thump weep hole air lock discharge hose frozen ice battery backup water powered alarm beeping weeping tile iron ochre orange slime basement flood power outage lid radon smell", tags: ["sump", "basement", "flood"], boost: 5 },
  { id: "m-toilet", kind: "3D model", title: "Toilet, every part", sub: "Why it runs, clogs, rocks, smells or leaks.", href: "model.html#toilet", text: "toilet running runs hissing flapper float fill valve handle chain weak flush clogged clog overflow overflowing plunger auger rocks wobbles wax ring flange base leak bowl tank sweating bidet seat dual flush high water bill sewer smell wipes", tags: ["toilet", "bathroom"], boost: 5 },
  { id: "m-sink", kind: "3D model", title: "Kitchen sink, every part", sub: "Why it drips, smells, gurgles or backs up.", href: "model.html#sink", text: "kitchen sink tap faucet drip aerator cartridge trap p-trap disposer garburator garbage disposal clog slow drain grease fat vent gurgle leak under sink water filter reverse osmosis shut-off valve", tags: ["sink", "tap", "disposer", "clog"], boost: 4 },
  { id: "m-aircon", kind: "3D model", title: "Air conditioner, every part", sub: "Why it freezes, leaks, hums or cannot keep up.", href: "model.html#aircon", text: "air conditioner ac central cooling outdoor unit condenser compressor not cooling ice frozen coil water leak hums capacitor clammy heat pump", tags: ["air conditioner", "ac", "cooling"], boost: 4 },
  { id: "m-washer", kind: "3D model", title: "Washing machine, every part", sub: "Why it shakes, smells, leaks or will not drain.", href: "model.html#washer", text: "washing machine washer laundry room hose burst will not drain shakes bangs smells spin pump filter door seal", tags: ["washer", "washing machine", "laundry"], boost: 4 },
  { id: "m-dryer", kind: "3D model", title: "Clothes dryer, every part", sub: "Why it takes two cycles, where lint hides and how fires start.", href: "model.html#dryer", text: "clothes dryer laundry room lint duct vent two cycles no heat not drying fire thermal fuse heat pump gas dryer", tags: ["dryer", "lint", "laundry"], boost: 4 },
  { id: "m-heater", kind: "3D model", title: "Water heater, every part", sub: "Why it runs cold, rumbles or leaks, and what to check.", href: "model.html#water-heater", text: "water heater hot water tank no hot water pilot leak rumble anode relief valve", tags: ["water heater", "hot water"], boost: 4 },
  { id: "m-furnace-in", kind: "3D model", title: "Furnace, every part", sub: "Why it stops, bangs or blows cold, and what to check.", href: "model.html#furnace", text: "furnace no heat filter igniter flame sensor blower short cycle limit switch", tags: ["furnace", "heat"], boost: 4 },
  { id: "m-furnace", kind: "3D model", title: "High-efficiency furnace", sub: "How the furnace heats the house.", href: "model.html#heating--furnace-he", text: "furnace heat winter no heat", tags: ["furnace"], boost: 3 },

  { id: "ask-co", kind: "Ask Dusko", title: "The CO alarm is going off. What do I do first?", sub: "Get out, call 911 from outside, do not go back in.", href: "model.html#hazard-carbon-monoxide", text: "co alarm going off carbon monoxide ask dusko", tags: ["co", "alarm"], emergency: "co", boost: 7 },
  { id: "ask-gas", kind: "Ask Dusko", title: "The furnace smells like gas. Should I look for the leak?", sub: "No. Leave, do not spark anything, call from outside.", href: "model.html#hazard-gas-leak", text: "furnace smells like gas smell gas gas leak ask dusko", tags: ["gas"], emergency: "gas", boost: 7 },
  { id: "ask-outlet", kind: "Ask Dusko", title: "There is smoke or a burning smell at an outlet.", sub: "Keep away, cut power from a dry place if you can, call for help if there is smoke or fire.", href: "model.html#guide-breaker-trips", text: "smoke outlet sparking burning smell ask dusko", tags: ["outlet"], emergency: "electrical", boost: 6 },
  { id: "ask-start", kind: "Ask Dusko", title: "I just bought my first house. Where do I start?", sub: "Find the water, gas and electrical shut-offs this week.", href: "model.html#guide-moved-in", text: "new homeowner first time start here ask dusko", tags: ["homeowner", "start"], boost: 5 },
  { id: "ask-basement", kind: "Ask Dusko", title: "Why does water show up in the basement after rain?", sub: "Most of it is roof and surface water that was never led away from the wall.", href: "learn/basement-water.html", text: "basement water grading downspout ask dusko", tags: ["basement"], boost: 5 },
  { id: "ask-sump", kind: "Ask Dusko", title: "The sump pump failed in a storm. What now?", sub: "Stay out of water near electricity, then check power, float and discharge.", href: "lessons/sump-pump.html", text: "sump pump failed ask dusko", tags: ["sump"], boost: 4 },
  { id: "ask-heat", kind: "Ask Dusko", title: "There is no heat and it is winter.", sub: "Check the thermostat, filter, switch and breaker before calling.", href: "model.html#guide-no-heat", text: "no heat winter furnace ask dusko", tags: ["heat"], boost: 4 },
  { id: "ask-hail", kind: "Ask Dusko", title: "Hail hit the roof. Do I climb up to look?", sub: "No. Photograph from the ground and call the insurer before a contractor.", href: "model.html#hazard-hail", text: "hail damage ask dusko", tags: ["hail"], boost: 4 },

  { id: "calgary", kind: "Calgary", title: "Calgary houses, decade by decade", sub: "What the year built, chinooks, hail and melt mean for this house.", href: "calgary.html", text: "calgary maintenance hail chinook new homeowner", boost: 1 },
  { id: "model", kind: "3D model", title: "How a house works", sub: "Interactive 3D model, guides, hazards, glossary.", href: "model.html", text: "3d model house tour anatomy glossary", boost: 1 },
  { id: "help", kind: "Pro help", title: "Get Pro Help", sub: "One request, matched with a vetted local pro.", href: "./#request", text: "get pro help service request matched", boost: 0 }
];

// Everything else in the model: each guide, hazard and system view that has no hand-written row above.
const taken = new Set(CURATED.map((x) => x.href));
const fresh = (x) => !taken.has(x.href) && taken.add(x.href);
const guideItems = GUIDES.map((g) => ({
  id: "guide-" + g.id, kind: g.group === "diy" ? "DIY guide" : "Guide", title: g.name, sub: clip(g.blurb),
  href: "model.html#guide-" + g.id, text: [g.time || "", g.often || ""].join(" "), boost: 1
})).filter(fresh);
const hazardItems = HAZARDS.map((h) => ({
  id: "hazard-" + h.id, kind: "Hazard", title: h.name, sub: clip(h.blurb),
  href: "model.html#hazard-" + h.id, text: [h.when || "", (h.signs || []).join(" ")].join(" "), boost: 1
})).filter(fresh);
const viewItems = SYSTEMS.flatMap((s) => s.variants.length < 2 && s.id === "house" ? [] : s.variants.map((v) => ({
  id: "view-" + s.id + "-" + v.id, kind: "3D model", title: v.name, sub: clip(v.blurb || s.summary || ""),
  href: "model.html#" + s.id + "--" + v.id, text: s.name + " " + s.group, boost: 0
}))).filter(fresh);

export const SEARCH_INDEX = [...CURATED, ...lessonItems, ...guideItems, ...hazardItems, ...viewItems];
