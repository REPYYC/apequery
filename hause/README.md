# HAUSE.ca

The front door of the HAUSE home-service network: a calm learning home page, forgiving search, five intention paths, and a real-time 3D house that still leads to one request form. Static site, deployed as Cloudflare Workers static assets (`wrangler.jsonc`, worker name `hause-ca`).

The search catalogue (`src/search/index.mjs`) is built from the lesson registry and the model's guides, hazards and system views, so every lesson, guide and hazard is searchable without a hand-written row. `npm run build` also writes the browser copy of the search engine and the 3D lesson shelves on the intention pages, the learning path and the home page (`scripts/render-shelves.mjs`, between the `lessons:start` and `lessons:end` markers). `npm test` checks that every catalogue row and every link on those pages points at something that exists.

Phase 1 adds safety search (`search.html`), intention pages, and the Basement Water & Grading learning path (`learn/basement-water.html`). Narration plays a browser voice until an ElevenLabs clip is dropped at `public/media/audio/basement-water.mp3`.

## Layout

```
public/                     everything that is served
  index.html                the page (head, story chapters, lower sections, request form)
  model.html                "How a house works": the teaching model (16 systems, 60 switchable types, 28 guides,
                            13 hazards, search, glossary, care calendar). Addresses: model#heating--heat-pump,
                            model#guide-moved-in, model#hazard-sewer-backup
  lessons/<id>.html         3D lessons: one self-contained page per piece of equipment, BUILT from lessons/<id>/
                            (do not edit by hand). The model opens them in a layer: model#lesson-furnace-he
  404.html, robots.txt, sitemap.xml
  assets/
    hause.css / hause.js    base styles, the scroll director that drives the 3D stage, page interactions, lead form
    zoom.css / zoom.js      Act II: the six close-up chapters, their pins, the panel load check, the job finder
    zoom-scenes.js          Act II SVG drawings and step timing (the fallback when WebGL is unavailable)
    platform.css / .js      search palette (Cmd/Ctrl K or /), "Watch the film" autoplay, J / K chapter keys
    netmap.js               the network constellation and the live match card beside the request form
    journeys.js             ten guided journeys (buying, selling, an emergency, a suite, winter, a storm, going
                            electric, a growing family, the first 30 days, insurance renewal) that build one request
    lifespan.js             home age clock: year built → every system on one timeline, era checks, the due list
    form-steps.js           the request form in three steps (validation and sending stay in hause.js)
    theme.css / theme.js    colour palettes (lime is the default; ?palette=<name> or ?swatches to compare)
    stage.js                the 3D stage, BUILT from src/stage (do not edit by hand)
    model.css               the teaching model page
    model.js                the teaching model, BUILT from src/model (do not edit by hand)
  data/jobs.json            637 named jobs (search, job finder)
  media/                    LQIP and poster images
src/stage/                  3D stage source (ES modules + three.js 0.186.1)
  main.js                   boot, state (S / target / KEYS), camera, frame loop, quality governor, public API
  post.js                   post chain: MSAA → ambient occlusion → depth of field → bloom → output → grade
  probe.js                  room light probe: close-ups indoors are lit by the room, not the sky
  house.js, interior.js, world.js, sky.js, systems.js, underground.js, thermal.js, materials.js, textures.js, optimize.js
  sets/                     Act II close-up sets
    index.js                set registry and contract, shared work light
    kit.js                  shared parts kit (materials, primitives, labels, flows, particles, bake)
    panel.js, attic.js, sewer.js, radon.js, restore.js, cycle.js
src/model/                  teaching model source (its own bundle; shares nothing with src/stage but three.js)
  main.js                   renderer, orbit camera, staged reveal, labels, the build context `b` that systems draw with;
                            floors pulled apart (every vertex carries its storey; see kit.js `lift`);
                            glass equipment, floor levels and the slice (clipping planes), background layers,
                            resolution that follows the frame rate
  ui.js                     systems and guides lists, type switcher, steps, layers card, search, glossary, addresses
  kit.js                    drawing kit: Solid (equipment), Flows (pipes, ducts, wires), Emit (particles), Panels (heat map)
  shell.js                  the x-ray house, its dimensions and window list
  catalog/                  one file per group of systems: parts (build) and the text of every step
    common.js               shared anchors and builders (ductwork, furnace cabinet, outdoor unit, water lines, panel)
    heating.js, air.js, water.js, power.js, envelope.js, structure.js
    extras.js               well, septic and generator types; "looking after it" and "what to ask" lists
    more.js                 window, roof layers, hail, wet basement, frozen pipe, older wiring, EV charging, filters
    luxury.js               comfort and luxury (heated floor, snowmelt, hot tub, sauna, fireplace, leak protection);
                            the combi boiler
    hazards.js              hazards: a demonstration, warning signs, prevention, and what to do if it happens
    guides.js               guides: a question answered by stops taken from several systems (matched by step title)
    glossary.js             plain-language terms, each pointing at where it can be seen
    index.js                the list of systems and the background layers
  lessons.js                the 3D lessons registry (which views, guides and hazards offer each lesson) and the layer
                            a lesson opens in; adds lessons to the search, the Explore launcher and the page
lessons/                    3D lesson sources, one folder per lesson (see "3D lessons" below)
  _shared/                  build-lesson.mjs (page builder, HAUSE look), scene-kit.mjs (flow colours, small parts),
                            hause-lesson.css (palette)
  <id>/                     model.mjs (physics), model.test.mjs, scene.mjs (3D cutaway), build.mjs (steps),
                            evidence.json (every claim, its kind and the hand calculation behind it)
scripts/
  build.mjs                 bundles src/stage → public/assets/stage.js
  render-network.mjs        regenerates the network directory block in index.html from data/network.json
data/network.json           the 272 sites by category, live or in build
```

## Commands

```
npm install
npm run build                 # stage + model bundles, then search-index.json
npm test                      # safety search queries never return zero results
npm run lint                  # syntax check for Phase 1 scripts
npm run watch                 # rebuild on change
node scripts/build.mjs --only panel --out /tmp/stage.js   # one close-up set only, to a scratch file
npm run network               # refresh the directory block after editing data/network.json
npx wrangler deploy           # publish (needs Cloudflare credentials)
```

Going live from GitHub (no token needed): in Cloudflare, Workers & Pages → hause-ca → Settings → Build → Connect,
repository REPYYC/apequery, root directory `hause`, build command `npm ci && node scripts/build.mjs`, deploy command
`npx wrangler deploy`. Every push to the connected branch then builds and deploys. The GitHub Actions workflow is the
other route: it deploys only when the repository secret `CLOUDFLARE_API_TOKEN` is set.

Preview locally with any static server from `public/`, e.g. `python3 -m http.server 8080 -d public`.

## 3D lessons

A lesson is a cutaway of one machine with narrated steps, live readouts from a small physics model and a closing
challenge. Lessons are built with a third-party MIT lesson toolkit that is not vendored here. To rebuild one:

```
git clone https://github.com/Aaryan1524/Visualize lessons/.toolkit   # pinned to commit b4811cf (v4.0.0); gitignored
(cd lessons/.toolkit && git checkout b4811cf && npm ci)
cd lessons/furnace-he                                                 # Node 24 or newer
node --test model.test.mjs
node build.mjs --no-voice                                             # writes public/lessons/furnace-he.html
node "$(realpath ../.toolkit)/scripts/check-studio.mjs" ../../public/lessons/furnace-he.html --evidence --shots shots
```

Run the checker through its real path as shown; through the symlink it exits without checking anything. It rejects
any outside request, so lesson pages carry their own fonts and icon. To add a lesson: copy a lesson folder, change its
five files, build it, then add an entry to `LESSONS` in `src/model/lessons.js` (`for` lists the model views that offer
it) and rebuild the model bundle with `node scripts/build.mjs --model`.

The numbers in a lesson are an illustrative steady-state model, and `evidence.json` says which values are assumptions.
Have a licensed technician read a lesson before it is relied on.

There are 36 lessons, covering the major mechanical parts of a house and the main parts of the building itself:

| Lesson | Opens from |
|---|---|
| `furnace-he` high-efficiency furnace | Heating: furnace, dual fuel |
| `heat-pump` air-source heat pump | Heating: heat pump, dual fuel; Cooling: heat pump, central air |
| `boiler` hot-water boiler | Heating: boiler, radiant floor |
| `water-heater-tank` gas tank water heater | Hot water: gas tank, solar-assisted tank |
| `tankless` tankless water heater | Hot water: tankless |
| `hpwh` heat pump water heater | Hot water: heat pump |
| `hrv` heat recovery ventilator | Ventilation: HRV, ERV |
| `humidifier` furnace humidifier | Ventilation: air quality |
| `sump-pump` sump pump | Drainage: rain, wet basement |
| `backwater-valve` backwater valve | Drains: backwater, gravity |
| `well-pump` well pump and pressure tank | Water supply: private well |
| `radon-fan` radon fan system | Radon: with and without mitigation |
| `radiant-floor` heated floor, hydronic or electric | Heating: radiant floor; Luxury: heated bathroom floor |
| `central-ac` central air conditioner | Cooling: central air |
| `frozen-pipe` frozen water pipe | Water supply: frozen pipes |
| `electrical-panel` electrical panel | Electrical: grid service, older wiring, EV charging |
| `mini-split` ductless mini-split | Heating: ductless mini-split; Cooling: ductless mini-split |
| `septic` septic system | Drains: septic system |
| `drain-vent` house drain and vent | Drains: gravity |
| `generator` standby generator | Electrical: backup generator |
| `solar-battery` rooftop solar and battery | Electrical: solar grid-tied, solar and battery |
| `ice-dam` ice dam at the eave | Roof and attic: ice dams and attic frost, working as designed |
| `window` window in winter | Structure: inside a window |
| `wall-insulation` outside wall layers | Structure: inside a wall; Heat loss: 1970s and upgraded |
| `bath-fan` bathroom exhaust fan | Ventilation: exhaust fans only |
| `geothermal` ground-source heat pump | Heating: ground-source heat pump |
| `gas-meter` gas meter and house gas piping | Natural gas: from the street to the flame |
| `leak-shutoff` leak sensors and automatic shutoff | Luxury: leak sensors and automatic shutoff |
| `gas-fireplace` direct-vent gas fireplace | Luxury: fireplace |
| `sewer-line` sewer line from the house to the street | Drains and vents: how it drains, backwater valve |
| `foundation-wall` basement foundation wall, footing and weeping tile | Rain and groundwater: a rainy day, wet basement |
| `stucco-wall` stucco wall layers and drainage | Structure: inside a wall |
| `roof-types` four roof coverings compared: wear, hail and upkeep | Roof and attic: roof layers, working as designed, hail |
| `roof-layers` shingle roof layers | Roof and attic: roof layers, working as designed, hail |
| `attic-rain` attic frost that melts through the ceiling | Roof and attic: ice dams and attic frost, working as designed |
| `attic` attic insulation, air barrier and vents | Roof and attic: working as designed; Heat loss: 1970s and upgraded |

Each lesson was checked by two independent reviewers, one for the physics and wording, one for the drawing, and
passed the toolkit's review gate (`scripts/studio-review.mjs verify`) before it counts as done.

## How the page and the stage talk

`window.HAUSE_STAGE` (from stage.js) exposes `set(state)`, `settle()`, `pause()/resume()`, `projectAnchors()`,
`zoomSets`, `zoomShots(name)`, `zoomInput(name, data)`, `prebuildZoom()` and callbacks `onFrame`, `onPick`, `onThermal`.
`hause.js` measures which chapter is in the middle of the screen and its progress (0–1), then sets the stage state for
it. Act II chapters use the close-up set of the same name: each step has a camera shot defined in the set file, and the
hotspot pins follow the set's anchors. Without WebGL, or with `window.HAUSE_FLAT = true`, Act II falls back to the SVG
drawings.

Debug switches (set before the page scripts run): `window.HAUSE_QUALITY = 0 | 1 | 2` fixes the quality tier,
`window.HAUSE_DEBUG = true` exposes `HAUSE_STAGE.debug`, `window.HAUSE_PREVIEW = true` disables lead submission.

## Lead form

Posts to the HAUSE leads worker (`LEAD_ENDPOINT` at the top of `assets/hause.js`) with brand `HAUSE`. Honeypot field
`website`; consent is required.
