# Brief: build one HAUSE lesson

You are building ONE interactive 3D lesson page for HAUSE, a homeowner education site about how a house works
(Calgary, Canada). A lesson is a single self-contained HTML page: a 3D cutaway of one piece of home equipment,
five or six narrated steps, live readouts driven by a small physics model, and a final challenge.

One finished lesson already exists and is your template. Match its structure, quality and tone.

## Where things are

- Repo: `/home/user/apequery`. Lessons live in `/home/user/apequery/hause/lessons/`.
- Worked example (read all five files first): `/home/user/apequery/hause/lessons/furnace-he/`
  - `model.mjs` physics model, `model.test.mjs` tests, `scene.mjs` 3D scene, `build.mjs` steps and page, `evidence.json` claims.
- Shared code you must use (read both): `/home/user/apequery/hause/lessons/_shared/scene-kit.mjs` and `build-lesson.mjs`.
- Lesson toolkit (third-party, read-only): `/home/user/apequery/hause/lessons/.toolkit/` (a symlink).
  - Read `references/studio-engines.md` (Engine A parts: pipe, boxPlate, finArray, cutawayCylinder, flowRibbon, glassVessel, liquidVolume, shaft, gear, spring, mistCone ...),
    `references/evidence.md` (Evidence V2 format) and `references/studio-director.md` (steps, callouts, try-out). Read `references/studio-qa.md` if a check fails.
  - The engine's exports are listed in `src/studio/engine-a.ts`; option types are in `src/engines/spatial/*.ts`. Import them from `"lesson-engine"` (an alias), never by path.
- Your lesson folder: `/home/user/apequery/hause/lessons/<id>/` (the id is given in your task). Create only files in that folder.
  The built page is written to `/home/user/apequery/hause/public/lessons/<id>.html` by the build.

## Commands (Node 24 is required)

```
export PATH=/tmp/claude-0/s/592262128440/scratchpad/node24/node_modules/.bin:$PATH
cd /home/user/apequery/hause/lessons/<id>
node --test model.test.mjs
node build.mjs --no-voice
TK=$(realpath ../.toolkit)      # the checker must be run through its real path, not the symlink
node $TK/scripts/check-studio.mjs ../../public/lessons/<id>.html --evidence --shots shots
```

The checker prints `studio: passed (...)` on success and writes four screenshots into `shots/`:
`step0-light.png`, `step0-dark.png`, `mid-focus.png`, `final-step.png`. It takes one to three minutes; give the command a long timeout.
Other builders are running the same checker at the same time, so it may be slow. Do not kill processes you did not start.

## What to deliver

Five files in your lesson folder (`model.mjs`, `model.test.mjs`, `scene.mjs`, `build.mjs`, `evidence.json`), a built page,
all tests passing, and `check-studio` passing with `--evidence --shots`. Then LOOK at all four screenshots with the Read tool
and fix what is wrong. Expect to iterate on the scene several times. Also capture and look at the steps the checker does not shoot, so every step's framing and labels are checked. Stop when the equipment is clearly recognisable,
nothing floats or pokes through a panel, the flows read correctly, and the labels land on the right parts.

Finish with a short report: files written, test and check status, remaining lint advisories, the physics assumptions,
and anything you are unsure about. Do not review your own work for sign-off; independent reviewers do that later.

## Rules for the model (`model.mjs`)

- Export `VARIANTS`, `BASE_VARIANT`, `SPEC` and `simModel(params, variant)`, shaped like the furnace example.
  `simModel` is a pure, steady-state function: same input, same output, never NaN or Infinity, inputs clamped to the slider range.
- Real physics with real units (kW, C, L/min, kg/s, kPa). Show the arithmetic in comments. Every number must be recomputable by hand.
- Sizing must be typical for a detached house in a cold Canadian climate. It must not describe any maker's product.
- Assumptions must agree with each other. (The furnace's first draft assumed an exhaust temperature and a condensate
  share that could not both be true. A reviewer caught it. Check yours.)
- Include any normalised 0..1 values the scene needs for animation (fan speed, flame size, flow speed).
- Tests: a hand calculation for each variant preset, monotonic behaviour for each control, the challenge condition at its
  exact threshold (one slider step either side), and clamping of bad input.

## Rules for the scene (`scene.mjs`)

- `import * as THREE from "three"`, engine parts from `"lesson-engine"`, helpers from `"../_shared/scene-kit.mjs"`
  (`FLOW`, `clay`, `solid`, `plate`, `rod`, `glow`, `sceneHandle`). End with `globalThis.STUDIO_SCENE = { mount };`.
- Start the file with a comment block that states the real layout you are drawing and the coordinate convention, as the furnace does.
  Get the layout right first: where each part really sits, what connects to what, which way each flow goes.
- Draw a cutaway: remove a side panel or cut a tank open so the inside shows. Keep the outer shape recognisable.
- Register each teachable part with `stage.registerPart(id, group, { anchor, accent })`. The anchor is where the label's dot lands,
  so put it on a visible surface of that part, on the camera side.
- Accents: `"orange"` is the general highlight and renders as HAUSE lime. Use it for the part in focus.
  `"ember"` red for hot or burning things, `"cobalt"` blue for cold things, `"teal"`, `"gold"` sparingly.
- Flows are `flowRibbon`s coloured from `FLOW` so they match the legend in the house model:
  return air violet-blue, supply air orange, cooled air light blue, outdoor air mint, stale air tan, hot exhaust red fading to pale grey,
  hot water red-orange, cold water blue, warm return water amber, drain water light blue, refrigerant pink / violet / light blue.
  A flow that changes temperature uses `colorStops`. Two flows that must not be confused must not share a colour.
- Pipes and wires enter through a visible hole, grommet or fitting. Nothing passes through a door or a solid panel.
- Animate from the model in the tick function passed to `sceneHandle` (fan speed, flame size, water level, ribbon speed and opacity).
  When something is off in the model it must look off in the scene.
- Every pipe, duct and tube must visibly end in a fitting, collar or socket on the part it serves. An open pipe mouth
  beside a part reads as disconnected and a reviewer will block it.
- Camera presets: one `hero` that shows everything, plus one per step. Keep zoom at 1.1 or less and aim so the subject
  stays clear of the caption bar at the bottom and the title at the top left. The checker's lint advisories tell you when it does not.
- The page opens in the dark theme. Check that both `step0-dark.png` and `step0-light.png` read well.

## Rules for the steps (`build.mjs`)

- Call `buildLesson({...})` exactly as the furnace does. Set `home` to the link given in your task.
- Five or six steps: an overview, one step per stage of how the equipment works in the order things actually happen,
  and a final `Try it` step with a `tryOut` challenge.
- The challenge must teach something a homeowner actually runs into (why it stops, why it runs short, why it struggles in the cold).
  Its `checkSrc` must agree exactly with the prompt and the success text. If a variant cannot complete it as set, add
  `narrationByVariant` that says what else to change, and cover it in the evidence under the key `variant.<name>`.
- At most two callouts per step. Tabs are one or two words. Titles are one plain sentence fragment.
- Two or three telemetry readouts, with units. Two controls at most. One or two variants.

## Rules for the evidence (`evidence.json`)

- Version 2, `"sources": []`. Every title, narration, callout, prompt and success text of every step must be covered by claims.
- Claim kinds: `simulated` only for numbers that are pure arithmetic from stated inputs. Anything that rests on an assumed
  value (a set point, an efficiency, a share) is `illustrative`. General statements about how the equipment works are `estimated`.
  A reviewer will mark assumption-based claims as qualified, so label them honestly.
- The claim that covers the challenge's success text must be kind `simulated` (the toolkit refuses any other kind there).
  Word that claim and the success text as a statement about the model ("In this model ..."), and put the assumed
  threshold in its own `illustrative` claim. A reviewer marks simulated claims supported or blocked, never qualified,
  so a simulated claim must assert only what the model computes.
- No variant may open with the challenge already met; the checker flags it.
- `cases`: one per variant preset and two around the challenge threshold, each with the hand calculation in `basis`.
- `limits` must include: that this is one common layout and makers differ; that the numbers are an illustrative steady-state
  model; which values are assumptions; this sentence, verbatim: "General statements about how this equipment works are not pinned to source texts yet. Have a licensed technician review this lesson before relying on it.";
  that nothing here is a repair instruction and which licensed trade does the work; and one practical safety line.

## Writing style (all text a learner can read, and all comments)

- Canadian spelling (colour, vapour, centre, litre). Metric units. Temperatures in degrees Celsius.
- Grade 8 reading level. Short, plain sentences. Explain a trade word the first time you use it.
- No brand, company or product names anywhere, including comments and file names. No prices or costs.
- No exclamation marks. No dashes used for asides. No double quotes inside JavaScript strings.
- Say what the equipment does. Do not tell the reader how to repair it. Gas, refrigerant and electrical work belong to licensed trades.

## Boundaries

- Work only inside your lesson folder (plus the built page the build writes). Do not edit `_shared`, the toolkit, the furnace lesson or anything else.
  If you think the shared code needs a change, say so in your report.
- Do not use git. Do not commit. Do not start other agents. Do not publish anything.
- Do not install packages or download anything.

## Rules added after reviews of earlier lessons (mandatory)

- No close-up may push parts behind the caption bar, the step tabs, the bottom dock or the challenge card. Finish with zero lint advisories.
- Dark parts (tone `graphite`) vanish on the dark background. Use `clayDark` or lighter for anything a learner must see.
- A label must not cover the part it names or other hardware. Look at every step.
- Every variant needs narration that is true for that variant on every step (`narrationByVariant`, covered in the evidence under `variant.<name>`).
- If a readout is capped or clipped, show it as a bound ("over 16 hours"), never as a plain number.
- A `simulated` or `derived` claim must say only what the model computes, including its conditions.
