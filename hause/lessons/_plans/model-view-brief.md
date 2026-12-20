# Brief: add one new view to the HAUSE house model

HAUSE is a homeowner education site about how a house works (Calgary, Canada). Its main page is an interactive 3D teaching model of a whole house, `model.html`. You are adding ONE new view to it. A view is a variant of a system, shown in the house with:
- a short blurb;
- facts;
- five to seven narrated steps, each with its own camera;
- a "watch for" list;
- a `build(b)` function that draws the equipment into the house with flows and labels.

## Where things are
- Repo: `/home/user/apequery/hause`. The model's source is in `src/model/`.
- **Builder API:** `src/model/kit.js`. Read it all. It covers solids, flows (pipes, ducts and wires whose colour bands move), panels (the heat map), labels, stages `st`, and flow kinds `KIND`.
- **Shared house geometry and helpers:** `src/model/shell.js` (house bounds `X0 X1 Z0 Z1`, floor levels `YB Y1 Y2 Y3`, windows) and `src/model/catalog/common.js` (`AT` positions, `TONE`, `KIND`, `ductwork`, `cabinet`, `panel`, `fromPanel`, `waterLines`, `tankBody`, `gasLine`, `outdoorUnit`, `condensate` ...).
- **Worked examples:** read at least these, then any others that are close to your subject:
  - `catalog/luxury.js`: `heated-floor`, `smart-protect`;
  - `catalog/extras.js`: `well`, `septic`, `generator`;
  - `catalog/more.js`: `frozen`, `ev`;
  - `catalog/air.js`: `central-ac`, `exhaust`;
  - `catalog/structure.js`: `alarms`.

  Match their structure, depth, camera style and tone exactly.
- **Your file:** `src/model/catalog/<file>` (named in your task). It already exists as an empty placeholder, and `catalog/index.js` already imports it. Write your view there: import what you need, then push ONE variant onto the system named in your task (for example `SUPPLY.variants.push({...})`). Do not edit any other source file. If you think another file needs a change (for example a guide or hazard that should link to your view), say so in your report.

## Build and look (both are required)
- **Build:**

  ```
  cd /home/user/apequery/hause && flock /tmp/claude-0/s/592262128440/scratchpad/model-build.lock node scripts/build.mjs --model
  ```

  It writes `public/assets/model.js`. Other agents build the same bundle; the lock keeps builds apart. Never build without it.
- **Server:** a web server already serves `hause/public` at `http://127.0.0.1:8765`. Open `http://127.0.0.1:8765/model.html#<address>`, for example `#water-supply--treatment`.
  - The page exposes `window.HAUSE_MODEL` (systems, ui, engine). `window.HAUSE_MODEL.ui.jumpTo(address)` opens a view.
  - Find in `src/model/ui.js` how steps are advanced and how the light and dark themes are switched, and drive them from Playwright. Chromium and Playwright are preinstalled: `require('playwright')` works.
  - Launch with `args: ["--use-angle=swiftshader", "--enable-unsafe-swiftshader"]` and wait about 4 s after each change.
- **Screenshots:** take them at 1440x900 and at 390x800, in BOTH themes, for EVERY step. Save them under `/tmp/claude-0/s/592262128440/views/<address>/shots/`. Look at every one with the Read tool. Crop and enlarge where needed (Python with PIL is available).
- **Iterate until:**
  - the equipment is clearly recognisable and sits where it really goes in a house;
  - nothing floats or pokes through a wall, floor or another part;
  - every pipe, duct and wire visibly ends at a fitting, a part, or a cut face;
  - flows run the right way in the right colour kind;
  - labels sit on the parts they name and do not overlap;
  - each step's camera frames its subject clear of the page's panels;
  - there are no console errors.

## Writing style (all learner text and comments)
- Canadian spelling, metric units, degrees Celsius.
- Grade 8 reading level; explain a trade word the first time.
- No brand, company or product names. No prices or costs.
- No exclamation marks. No dashes used for asides. No double quotes inside JavaScript strings.
- Say what the equipment does and what a homeowner should watch for. Do not give repair instructions. Gas, electrical, plumbing and refrigerant work belong to licensed trades; say so where it applies.
- Facts must be true and general. Use typical ranges, never one maker's numbers. Where something varies by code or region, say that it varies.

## Boundaries
- Edit only your own catalog file. No git. No installs or downloads. No other agents. Never kill processes you did not start. Do not touch `hause/lessons` or `public/lessons`.

## Report
Finish with a short report:
- what you drew and where;
- the steps;
- screenshot paths for every step in both themes at both widths;
- any console errors;
- anything you are unsure about;
- suggested links from guides or hazards.
