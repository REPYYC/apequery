// HAUSE site search: synonym expansion, emergency triage, and a never-empty fallback.
// Used by the browser (search.html, homepage) and by Node tests.

export const STOP = new Set([
  "a", "an", "the", "my", "our", "your", "is", "are", "was", "were", "be", "been",
  "i", "me", "we", "you", "it", "its", "of", "to", "for", "in", "on", "at", "from",
  "and", "or", "but", "with", "this", "that", "there", "here", "do", "does", "did",
  "can", "could", "should", "would", "will", "just", "now", "please", "help", "going",
  "what", "when", "where", "why", "how", "who", "which", "off", "keeps", "like"
]);

export const SYNONYMS = {
  co: ["carbon", "monoxide", "alarm"],
  "carbon monoxide": ["co", "alarm", "detector"],
  monoxide: ["carbon", "co"],
  alarm: ["detector", "warning"],
  gas: ["natural", "leak", "smell", "furnace"],
  smell: ["odour", "odor", "gas", "burning"],
  leak: ["leaking", "drip", "flood"],
  furnace: ["heater", "heat", "heating"],
  smoke: ["smoking", "burning", "fire"],
  sparking: ["sparks", "spark", "arcing"],
  outlet: ["receptacle", "plug", "socket"],
  burning: ["smoke", "scorch", "electrical"],
  homeowner: ["owner", "moved", "new"],
  "first time": ["new", "homeowner", "moved"],
  start: ["begin", "first", "moved"],
  basement: ["cellar", "foundation"],
  water: ["wet", "flood", "leak", "damp"],
  flood: ["flooding", "flooded", "water"],
  flooding: ["flood", "water", "basement"],
  burst: ["broken", "split", "pipe"],
  pipe: ["pipes", "plumbing", "water"],
  heat: ["heating", "furnace", "warm"],
  winter: ["cold", "freeze"],
  breaker: ["breakers", "panel", "trip"],
  tripping: ["trips", "trip", "breaker"],
  sump: ["pump", "pit"],
  hail: ["storm", "roof"],
  ice: ["dam", "icicle", "roof"],
  dam: ["ice", "eave"],
  grading: ["grade", "slope", "downspout"],
  downspout: ["eavestrough", "gutter", "extension"],
  ac: ["air", "conditioner", "cooling"],
  "air conditioner": ["ac", "cooling"],
  cooling: ["ac", "conditioner"],
  "heat pump": ["minisplit", "mini", "split"],
  minisplit: ["mini", "split", "ductless"],
  hrv: ["ventilator", "ventilation", "fresh"],
  ventilator: ["hrv", "erv"],
  radon: ["mitigation", "fan", "slab"],
  septic: ["tank", "field", "sewage"],
  sewer: ["sewage", "backup", "backwater", "drain"],
  toilet: ["drain", "vent", "gurgle"],
  gurgle: ["drain", "vent", "trap"],
  mould: ["mold", "damp", "humidity"],
  mold: ["mould", "damp", "humidity"],
  condensation: ["window", "humidity", "damp"],
  window: ["windows", "glass", "condensation"],
  insulation: ["insulate", "wall", "attic"],
  solar: ["panels", "battery", "inverter"],
  generator: ["outage", "backup", "transfer"],
  outage: ["generator", "battery", "power"],
  fireplace: ["pilot", "glass", "gas"],
  humidifier: ["humidity", "dry"],
  boiler: ["radiator", "hydronic"],
  tankless: ["water", "heater", "demand"],
  "hot water": ["water", "heater", "tank", "tankless"],
  well: ["pump", "pressure", "tank"],
  fan: ["exhaust", "bathroom"],
  geothermal: ["ground", "loop", "heat"],
  meter: ["gas", "regulator"],
  frozen: ["freeze", "pipe", "thaw"]
};

export const EMERGENCIES = [
  {
    id: "gas",
    test: (q) => /\b(gas leak|smell(?:s|ing)? gas|gas smell|furnace smells? like gas|rotten egg|sulphur|sulfur)\b/.test(q) || (/\bgas\b/.test(q) && /\b(smell|leak|furnace)\b/.test(q)),
    title: "Possible gas leak. Leave now.",
    steps: [
      "Get everyone, including pets, out of the house. Leave the door open behind you.",
      "Do not use light switches, phones, appliances, or anything that could spark while you are still inside.",
      "Call 911 from outside, then the gas utility emergency line.",
      "Do not go back in until emergency responders say it is safe."
    ],
    utility: "Alberta: call 911 first. Then, still outside, call the 24-hour emergency line of your gas utility. The number is printed on the gas bill."
  },
  {
    id: "co",
    test: (q) => /\b(carbon monoxide|co alarm|co detector|monoxide)\b/.test(q) || (/\bco\b/.test(q) && /\b(alarm|detector|going off)\b/.test(q)),
    title: "Carbon monoxide alarm. Get to fresh air.",
    steps: [
      "Get everyone, including pets, outside into fresh air at once.",
      "Call 911 from outside. Tell them a carbon monoxide alarm is sounding.",
      "Do not go back in until responders say it is safe.",
      "Have the fuel-burning appliance found to be the source inspected before it is used again."
    ],
    utility: "Alberta: call 911. A CO alarm is an emergency even if nobody feels ill yet."
  },
  {
    id: "electrical",
    test: (q) => /\b(smoke coming from outlet|sparking outlet|burning smell outlet|outlet.*(smoke|spark|burning)|smoke.*outlet|spark.*outlet)\b/.test(q) || (/\b(outlet|receptacle|plug)\b/.test(q) && /\b(smoke|spark|burning|fire)\b/.test(q)),
    title: "Electrical smoke or sparks. Treat it as a fire risk.",
    steps: [
      "Keep away from the outlet. Do not touch it or throw water on it.",
      "If there is smoke or fire, get everyone out and call 911.",
      "If you can reach the panel while standing on a dry floor, switch off the main breaker.",
      "Do not reset a breaker that trips again, and do not use the circuit until an electrician has checked it."
    ],
    utility: "Alberta: call 911 for smoke or fire. For a utility outage or downed line, stay back and call the electric utility after 911."
  },
  {
    id: "flood",
    test: (q) => /\b(burst pipe|pipe burst|major leak|actively flooding|basement flood(?:ing)?|water pouring|flooded basement)\b/.test(q) || (/\b(flood|flooding|burst)\b/.test(q) && /\b(basement|pipe|water)\b/.test(q)),
    title: "Active water emergency. Stop the water and stay safe.",
    steps: [
      "If water is near outlets, the panel, or appliances, stay out of the water. Cut power only from a dry spot.",
      "Close the main water shut-off if a pipe has burst and you can reach the valve safely.",
      "Call 911 if anyone is in danger, or if water is in contact with electricity.",
      "Photograph the damage, then call your insurer and a restoration pro for anything beyond a small clean-up."
    ],
    utility: "Alberta: call 911 if people are in danger or water is touching electrical equipment."
  }
];

export function normalize(s) {
  return String(s || "")
    .toLowerCase()
    .normalize("NFKD")
    .replace(/['’]/g, "")
    .replace(/[^a-z0-9 ]+/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

export function detectEmergency(query) {
  const q = normalize(query);
  return EMERGENCIES.find((e) => e.test(q)) || null;
}

function expand(words) {
  const out = new Set(words);
  const joined = " " + words.join(" ") + " ";
  for (const [key, syns] of Object.entries(SYNONYMS)) {
    if (joined.includes(" " + key + " ")) syns.forEach((s) => out.add(s));
  }
  for (const w of words) {
    const syns = SYNONYMS[w];
    if (syns) syns.forEach((s) => out.add(s));
  }
  return [...out];
}

function tokens(query) {
  return normalize(query).split(" ").filter((w) => w && !STOP.has(w));
}

function hasTerm(hay, w) {
  if (!w) return false;
  if (w.length <= 2) return new RegExp("(^| )" + w + "( |$)").test(hay);
  return hay.includes(w);
}

function scoreItem(item, words, expanded, emergency) {
  const title = normalize(item.title);
  const hay = normalize([item.title, item.sub, item.text, (item.tags || []).join(" ")].join(" "));
  let score = 0;
  let matched = 0;
  for (const w of words) {
    if (title === w) { score += 14; matched++; }
    else if (title.startsWith(w) || title.includes(" " + w)) { score += 9; matched++; }
    else if (hasTerm(title, w)) { score += 6; matched++; }
    else if (hasTerm(hay, w)) { score += 2.5; matched++; }
  }
  for (const w of expanded) {
    if (words.includes(w)) continue;
    if (hasTerm(title, w)) score += 3;
    else if (hasTerm(hay, w)) score += 1.2;
  }
  if (item.tags) {
    for (const tag of item.tags) {
      if (expanded.includes(normalize(tag)) || words.includes(normalize(tag))) score += 4;
    }
  }
  const need = words.length >= 2 ? 2 : 1;
  if (matched < need && !(emergency && item.emergency === emergency.id)) return 0;
  if (emergency && item.emergency === emergency.id) score += 20;
  if (item.boost) score += item.boost;
  return score;
}

const FALLBACK = [
  { id: "start-here", kind: "Start here", title: "Where do I start?", sub: "Find shut-offs, then pick the path that matches why you are here.", href: "learn.html", text: "start here new homeowner first time where do i start", boost: 2 },
  { id: "wrong", kind: "Intention", title: "Something is wrong", sub: "Urgent triage, symptoms, safety checks and shut-offs.", href: "wrong.html", text: "something is wrong emergency urgent", boost: 1 },
  { id: "model", kind: "3D model", title: "How a house works", sub: "Open the interactive 3D house and search a part, a symptom or a term.", href: "model.html", text: "model 3d house systems", boost: 1 },
  { id: "help", kind: "Pro help", title: "Get Pro Help", sub: "Send one request and HAUSE will match a vetted local pro.", href: "./#request", text: "pro help service request", boost: 0 }
];

export function search(query, index) {
  const q = normalize(query);
  const emergency = detectEmergency(query);
  const words = tokens(query);
  const expanded = expand(words.length ? words : q.split(" ").filter(Boolean));
  const items = Array.isArray(index) ? index : [];

  if (!q) {
    return { query: "", emergency: null, results: FALLBACK.slice(), fallback: false };
  }

  const ranked = items
    .map((item) => ({ item, score: scoreItem(item, words.length ? words : expanded, expanded, emergency) }))
    .filter((x) => x.score > 0)
    .sort((a, b) => b.score - a.score)
    .map((x) => x.item);

  const seen = new Set();
  const results = [];
  for (const item of ranked) {
    const key = item.kind + "|" + item.title;
    if (seen.has(key)) continue;
    seen.add(key);
    results.push(item);
    if (results.length >= 24) break;
  }

  if (!results.length) {
    return { query, emergency, results: FALLBACK.slice(), fallback: true };
  }
  return { query, emergency, results, fallback: false };
}

export const REQUIRED_QUERIES = [
  "CO alarm going off",
  "carbon monoxide",
  "My furnace smells like gas",
  "smell gas",
  "gas leak",
  "Smoke coming from outlet",
  "sparking outlet",
  "burning smell outlet",
  "New homeowner",
  "first time homeowner",
  "Where do I start?",
  "start here",
  "basement water",
  "basement flooding",
  "burst pipe",
  "no heat in winter",
  "breaker keeps tripping",
  "sump pump failed",
  "hail damage",
  "ice dam"
];
