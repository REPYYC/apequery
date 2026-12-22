// Writes the 3D lesson shelves into the intention pages, the learning path and the home page.
// Each page holds a pair of markers; everything between them is rebuilt from the lesson registry, so the
// cards, counts and posters never drift from src/model/lessons.js. Run by `npm run build`.
import { readFileSync, writeFileSync } from "node:fs";
import { LESSONS } from "../src/model/lessons.js";

const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const byId = new Map(LESSONS.map((l) => [l.id, l]));
// The registry has sixteen kinds; the library filter folds them into six groups a homeowner would name.
const GROUPS = {
  "Heating and cooling": ["Heating", "Heating and cooling", "Cooling", "Comfort"],
  "Water": ["Hot water", "Water", "Water supply"],
  "Drains": ["Drains", "Drainage"],
  "Air": ["Ventilation", "Air quality"],
  "Power and gas": ["Electrical", "Gas"],
  "Walls and roof": ["Structure", "Roof"]
};
const groupOf = (l) => { const g = Object.keys(GROUPS).find((k) => GROUPS[k].includes(l.kind)); if (!g) throw new Error("no filter group for kind " + l.kind); return g; };
const KINDS = Object.keys(GROUPS);

const card = (l, root) => `<a class="shelf__card" href="${root}lessons/${l.id}.html" data-kind="${esc(groupOf(l))}"><img src="${root}media/lessons/${l.id}.webp" alt="" width="720" height="450" loading="lazy" decoding="async"><span class="p1-k">${esc(l.kind)} · ${l.steps} steps</span><b>${esc(l.name)}</b><small>${esc(l.blurb)}</small></a>`;

const shelf = ({ title, lead, ids, root = "", more = true }) => {
  const list = ids.map((id) => { const l = byId.get(id); if (!l) throw new Error("unknown lesson " + id); return l; });
  return `<section class="shelf" aria-label="${esc(title)}"><h2>${esc(title)}</h2><p class="p1-lead">${esc(lead)}</p><div class="shelf__grid">${list.map((l) => card(l, root)).join("")}</div>${more ? `<p class="shelf__more"><a href="${root}learn.html#library">All ${LESSONS.length} 3D lessons <span aria-hidden="true">→</span></a></p>` : ""}</section>`;
};

const library = () => `<section class="shelf shelf--library" id="library" aria-label="Lesson library"><h2>The 3D lesson library</h2><p class="p1-lead">${LESSONS.length} machines and details, each cut open so you can see inside. Every lesson has a live model you can change and a short challenge at the end.</p><div class="shelf__filter" role="group" aria-label="Filter lessons by system"><button type="button" class="p1-chip is-on" data-kind="" aria-pressed="true">All ${LESSONS.length}</button>${KINDS.map((k) => `<button type="button" class="p1-chip" data-kind="${esc(k)}" aria-pressed="false">${esc(k)} ${LESSONS.filter((l) => groupOf(l) === k).length}</button>`).join("")}</div><div class="shelf__grid">${LESSONS.map((l) => card(l, "")).join("")}</div></section>`;

const PAGES = {
  "wrong.html": shelf({ title: "See what failed, in 3D", lead: "Once everyone is safe, these lessons open up the part that usually causes the trouble.", ids: ["sump-pump", "backwater-valve", "frozen-pipe", "leak-shutoff", "electrical-panel", "gas-meter", "furnace-he", "ice-dam"] }),
  "buying.html": shelf({ title: "Know what you are looking at", lead: "Eight things an inspector checks, opened up so the report makes sense.", ids: ["electrical-panel", "drain-vent", "furnace-he", "water-heater-tank", "window", "wall-insulation", "radon-fan", "septic"] }),
  "building.html": shelf({ title: "Choices to make before the drywall", lead: "The systems that are easy to pick now and hard to change later.", ids: ["wall-insulation", "window", "hrv", "radiant-floor", "heat-pump", "geothermal", "solar-battery", "drain-vent"] }),
  "own.html": shelf({ title: "The machines you live with", lead: "A few minutes on each one makes the seasonal jobs make sense.", ids: ["furnace-he", "humidifier", "hrv", "bath-fan", "central-ac", "water-heater-tank", "generator", "ice-dam"] }),
  "learn.html": library(),
  "learn/basement-water.html": shelf({ title: "Go deeper in 3D", lead: "Four lessons on the equipment that keeps water out of a basement.", ids: ["sump-pump", "backwater-valve", "leak-shutoff", "drain-vent"], root: "../" }),
  "index.html": shelf({ title: "Open one up", lead: `${LESSONS.length} machines and details, each cut open in 3D with a model you can change.`, ids: ["furnace-he", "heat-pump", "sump-pump", "electrical-panel", "hrv", "window", "water-heater-tank", "radiant-floor"] })
};

const A = "<!-- lessons:start -->", B = "<!-- lessons:end -->";
for (const [page, html] of Object.entries(PAGES)) {
  const url = new URL("../public/" + page, import.meta.url);
  const src = readFileSync(url, "utf8");
  const a = src.indexOf(A), b = src.indexOf(B);
  if (a < 0 || b < a) throw new Error(page + " is missing the lessons markers");
  writeFileSync(url, src.slice(0, a + A.length) + "\n" + html + "\n" + src.slice(b));
}
console.log("wrote lesson shelves into", Object.keys(PAGES).length, "pages");
