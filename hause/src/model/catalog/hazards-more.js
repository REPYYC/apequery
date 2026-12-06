// The hazards added in round four. Each one is a scene file (hz-*.js, the 3D demonstration with draft step text)
// joined here with its checked text (hazard-text.js: blurb, step descriptions, signs, prevention, what to do,
// myths, who to call, related pages and sources). A hazard without checked text is left out.
import { NEW_HAZARDS as WILDFIRE } from "./hz-wildfire.js";
import { NEW_HAZARDS as FLOOD } from "./hz-overland-flood.js";
import { NEW_HAZARDS as POWER } from "./hz-power.js";
import { NEW_HAZARDS as BATTERY } from "./hz-battery-fire.js";
import { NEW_HAZARDS as CHIMNEY } from "./hz-chimney-fire.js";
import { NEW_HAZARDS as FOUNDATION } from "./hz-foundation.js";
import { NEW_HAZARDS as WIND } from "./hz-wind.js";
import { NEW_HAZARDS as SNOW } from "./hz-snow-load.js";
import { NEW_HAZARDS as PESTS } from "./hz-pests.js";
import { NEW_HAZARDS as FALLS } from "./hz-falls.js";
import { NEW_HAZARDS as SCALDS } from "./hz-scalds.js";
import { NEW_HAZARDS as PIPES } from "./hz-failing-pipes.js";
import { HAZARD_TEXT } from "./hazard-text.js";

const FIELDS = ["name", "when", "blurb", "signs", "prevent", "act", "myths", "call", "related", "sources"];

export const MORE_HAZARDS = [WATER(), FIRE(), WEATHER(), STRUCTURE(), HEALTH()].flat();

// in the order each group lists them
function WATER() { return join([FLOOD, PIPES]); }
function FIRE() { return join([WILDFIRE, BATTERY, CHIMNEY]); }
function WEATHER() { return join([POWER, WIND, SNOW]); }
function STRUCTURE() { return join([FOUNDATION]); }
function HEALTH() { return join([FALLS, SCALDS, PESTS]); }

function join(lists) {
  return lists.flat().map((h) => {
    const t = HAZARD_TEXT[h.id];
    if (!t || !t.blurb) return null;
    FIELDS.forEach((k) => { if (t[k] != null && !(Array.isArray(t[k]) && !t[k].length && h[k] && h[k].length)) h[k] = t[k]; });
    h.view.steps.forEach((s) => { const d = t.steps && t.steps[s.t]; if (d) s.d = d; });
    return h;
  }).filter(Boolean);
}
