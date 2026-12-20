# Planned lessons and model views (not built yet)

This folder holds the specs for the next batch of HAUSE 3D lessons and new house-model views. It is not part of the site. Nothing here is served.

## Status

All builds stopped before any work was finished. The building agents ran out of usage.

The well pump lesson is committed. It passed the round 2 concept review. Its round 2 picture fixes are in. The round 3 review packet is prepared but not yet reviewed.

## Files

| File | What it is |
|---|---|
| `lesson-brief.md` | The builder brief every lesson follows |
| `deep-addendum.md` | Extra rules for the deeper series. These are mandatory. |
| `subjects/<id>.md` | One spec per lesson. Each covers the setting to draw, a physics model with checked starting numbers, the controls, the variants, the challenge and the steps. |
| `model-view-brief.md` | The brief for adding a view to the house model |
| `views/<address>.md` | One spec per new house-model view |

Some paths in the briefs point to a session scratch folder. Adjust them when you resume.

## Lesson queue

Each lesson is linked into the model only after it passes two independent reviews and the toolkit gate.

| id | for (model views) | guides | hazards |
|---|---|---|---|
| electrical-panel | electrical--grid, electrical--old-wiring, electrical--ev | breaker-trips, older-home | house-fire, power |
| mini-split | heating--mini-split, cooling--ductless-cool | heat-pump-fit, ac-weak, cold-room | |
| septic | drains--septic | slow-drains, moved-in | sewer-backup |
| drain-vent | drains--gravity | slow-drains, strange-smell | |
| solar-battery | electrical--solar, electrical--solar-battery | go-electric, storm | battery-fire, power |
| generator | electrical--generator | storm, emergency | power, carbon-monoxide |
| geothermal | heating--geothermal | go-electric, high-bills | |
| frozen-pipe | water-supply--frozen | before-winter, going-away, water-on-floor | frozen-pipes |
| radiant-floor | heating--radiant, luxury--heated-floor | cold-room | |
| central-ac | cooling--central-ac | ac-weak, high-bills | |
| ice-dam | roof--ice-dam, roof--vented | ice-on-roof, before-winter | ice-dams, attic-rain |
| window | structure--window | windows, damp-air | mould |
| wall-insulation | structure--wall-layers, envelope--original, envelope--upgraded | older-home, high-bills | mould |
| bath-fan | ventilation--exhaust | damp-air | mould |
| gas-meter | gas--gas | strange-smell, emergency | gas-leak |
| leak-shutoff | luxury--smart-protect | water-on-floor, going-away | leaks, basement-flood |

## House-model view queue

Each view goes in its own file in `src/model/catalog/`, imported from `catalog/index.js` after `more.js`.

| Address | File | Pushed onto |
|---|---|---|
| water-supply--treatment | x-treatment.js | SUPPLY |
| ventilation--kitchen-laundry | x-appliance-exhaust.js | VENTILATION |
| fire-safety--garage | x-garage.js | SAFETY |
| cooling--zoned | x-zoned.js | COOLING |

## When a lesson passes

1. Add its entry to `src/model/lessons.js`.
2. Make its thumbnail.
3. Add its URL to `public/sitemap.xml` and a row to the README table.
4. Rebuild the model with `node scripts/build.mjs --model`.
5. Run the lesson QA check.
6. Commit.
