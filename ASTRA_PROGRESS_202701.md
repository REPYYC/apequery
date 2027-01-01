# HAUSE model and inspection preview

Only `codex/astra-hause-3d-202701` is in scope. No deployment, DNS, Cloudflare or webhook changes.

## Branch comparison

The checkout started at `86fbcbf` from `claude/peaceful-volta-3vrwhg`. The fetched main (`c06ec29`) is a direct ancestor, 130 commits behind with 468 added files. Main contains the original Express app. HAUSE builds independently under `hause/` with one bundle for the scrolling homepage and one for the teaching model. The inherited workflow deploys on pushes to main and the Claude branch. The feature branch is outside those triggers.

## What changed

- Overview labels connect the bathroom, kitchen, furnace and panel to their own 3D cutaways. Their lines track the projected anchors when the camera turns or floors separate. The intro offers an optional tour and an inspection link. Deep links including `#tour` remain available.
- The Explore shortcut for problems used to call a missing method on the tour. It now enters the guides. The tour releases its input handlers on exit.
- Resizing previously recalculated fit without adjusting camera distance. The model now rescales the orbit and active camera transitions, caps coarse-pointer resolution at 1.5x and disposes replaced siding and roof textures. Shadow filtering matches the homepage PCF setting. Model fonts no longer block startup. A bundle-load failure offers reload and a link to the lesson library.
- The homepage, buying page and model open a dedicated inspection planner. Choose a service and optional tests, enter a location, timing, name and email, and review the local routing summary. Back retains edits. Reset clears details and restores defaults. Use sample details only. No booking, storage, email or delivery. The planner blocks connections and form submission via CSP and does not load the general lead handler.

## Local preview

From the feature branch checkout with Node 22 and Python 3, rebuild before reviewing.

```powershell
Set-Location hause
npm.cmd ci --no-audit --no-fund
npm.cmd run build
npm.cmd run lint
npm.cmd run typecheck
npm.cmd test
node --test "lessons/*/model.test.mjs"
python -m http.server 4173 --bind 127.0.0.1 --directory public
```

Open [the model](http://127.0.0.1:4173/model.html), [the tour](http://127.0.0.1:4173/model.html#tour), [the home stage](http://127.0.0.1:4173/) or [the planner](http://127.0.0.1:4173/inspection.html).

## Feeder behaviour

First recognized source wins in order of `source`, `utm_source`, then HTTP(S) referrer hostname. The planner accepts www and case variants. Unknown sources use the HAUSE home inspection default. Visitors can override all service and add-on defaults. The summary lists team names for review only.

| Local entry | Inspection | Initial add-on |
| --- | --- | --- |
| [condoinspections.ca](http://127.0.0.1:4173/inspection.html?source=condoinspections.ca) | Condo | None |
| [homecheckup.ca](http://127.0.0.1:4173/inspection.html?source=homecheckup.ca) | Home checkup | None |
| [sewerscope.ca](http://127.0.0.1:4173/inspection.html?source=sewerscope.ca) | Home | Sewer scope |
| [electricalinspections.ca](http://127.0.0.1:4173/inspection.html?source=electricalinspections.ca) | Home | Electrical inspection |

Radon and asbestos testing are opt-in for every entry. Verify that removing a suggested extra removes its team, and that preview sends no request.

## Verification

- The full HAUSE build passed on Windows with Node 22.12.0. Both Three.js bundles, the search index, checks and all seven shelves were regenerated. Repeated npm installs stalled during extraction. The required Three.js files were unpacked directly from the npm archive after checking its SHA-512 against the lockfile. The locked Three.js and esbuild versions are unchanged.
- Fixed duplicate material keys in the stage while retaining their effective values. Declared the existing ES modules in package.json and extended the syntax checker to include the renderers and inspection modules.
- All 60 site tests and 437 lesson tests passed. Lint and typecheck passed across 119 files. Both commands run the same syntax checker.
- Headless Chromium with software WebGL rendered the home stage and teaching model. Reviewed the model at 1440 × 900 and 390 × 844, checked a resize to 844 × 390, exercised the four destinations, tour and issue guide, and checked for missing local assets and shader errors. No errors observed in the paths tested. Physical phones and frame rates on mobile GPUs have not been tested.
- On desktop and phone-sized Chromium, the planner preselected a sewer scope, allowed deselection and other add-ons, rejected blank details, retained edits, cleared the form and issued zero requests during the interaction. Automated tests cover all four referral sources and unknown origins. No external lead was generated.
