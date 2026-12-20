# Addendum: the deeper series

This lesson belongs to a new, deeper and bigger series. Everything in `lesson-brief.md` still applies, except where this page says otherwise. Where they differ, this page wins.

## Bigger and deeper

- **Seven or eight steps** (the brief says five or six). In order:
  1. an overview that shows the whole setting;
  2. one step per stage of how the equipment works, in the order things really happen;
  3. one "layers" step where an outer layer comes away to show what is inside (use each step's `reveal` list, as the boiler and furnace lessons do, so a cover, a panel, a layer of soil or a wall face is shown in one step and gone in the next);
  4. one step on what goes wrong or wears out: what a homeowner sees, hears or smells, and why it happens (no repair instructions);
  5. the final `Try it` step.
- **Draw the setting, not just the box.** Show the slice of the house the equipment lives in: the wall, floor, roof, yard or soil around it, and what it connects to at both ends. Shade the cut faces of walls, slabs and soil as a section, the way an architect's cut drawing does, so the learner can tell what is cut and what is whole. Keep the house context in calm clay tones and give the equipment fuller colour, so the equipment stands out.
- **At least ten registered teachable parts**, each with its anchor on a visible surface on the camera side.
- **Exactly three telemetry readouts**, with units. Not more: the readout bar wraps at 1280 px. Two controls at most, as before.
- **Two variants.** Each must change the physics, not just the words. Use three only if the third teaches something new and every step's narration is true for it. Every variant needs narration that is true on every step (`narrationByVariant`, covered in the evidence under `variant.<name>`).
- **Keep it light enough to render.**
  - Reuse geometries and materials.
  - Stay under about 400 meshes.
  - Use merged or instanced geometry for repeated items such as fins, gravel, shingles, bricks and studs.
  - `check-studio` should finish in under about three minutes.

## Lessons from the last eight reviews (mandatory)

Reviewers blocked each of these in an earlier lesson.

- **Every pipe, duct, cable and conduit must end visibly.** It ends at a fitting, a collar, an elbow, or a cut face at the edge of the drawn section. A pipe that stops in mid-air, or a flow ribbon that bursts out of a pipe end, is a blocker.
- **Flows stay visible when a step focuses a part.** The focus tint must not hide a flow ribbon that the narration talks about. Check the steps where a part is in focus.
- **A flow must not fade into the background before it leaves the scene.** For example, hot exhaust must not turn to grey at the elbow. If a flow uses `colorStops`, its last colour must still read on both grounds.
- **Thin dark cables and conduits:** in the dark theme the engine lifts dark materials toward grey, and that can make a thin black cable pale and faint. Use a mid tone that reads on both grounds, or set `userData.keepDark = true` and check the contrast. Aim for at least 3 to 1 against the ground in both themes.
- **No label may cover the part it names**, any other hardware, or another label. Look at every step in both variants.
- **The challenge predicate must match the prompt exactly, conditions included.** For example, if the prompt says "in a 20 degree room", then `checkSrc` must test that too.
- **A flow must not spray out of a stub.** Water and air run inside drawn pipes and ducts, from fitting to fitting.
- **Draw each part where it really is.** For example, a well pump sits below the water, under the screen and not inside it. The narration and the drawing must agree on what is where.
- **A claim that something is sealed, closed or safe must name everything it depends on.** For example, a sealed fireplace also needs its vent pipe joints to be sealed.
- **If the drawing compresses depth or distance, say so in the narration once.** For example: "Depths under the house are squeezed to fit."

## Reference lessons

Read the furnace example the brief names. Also look at two recent lessons that passed every review:

- `/home/user/apequery/hause/lessons/boiler/` shows how to use `reveal` and keep close-ups clear of the caption bar.
- `/home/user/apequery/hause/lessons/radon-fan/` shows a soil and slab section with flows.

Learn from them. Do not copy their wording.
