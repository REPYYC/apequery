# foundation-wall: Inside a basement foundation wall

Home link: use the house model view that shows the weeping tile or foundation drainage (look up its address in `src/model/catalog`), label "Rain and groundwater".

## What to draw (the setting)
A cut through one basement wall and the soil beside it, from below the footing up to the main floor framing. Three-quarter view, with the soil cut away in steps.

**Parts:** the concrete footing, the concrete wall on top of it, dampproofing on the outside face, a dimpled drainage sheet, the weeping tile (a perforated pipe) beside the footing in clean gravel under a filter cloth, backfill soil, the ground sloping away from the wall, a window well if there is room, the sill gasket and sill plate on top, the floor joists, the basement slab with gravel and polyethylene under it, and inside the wall a framed and insulated finish wall. Show the pipe leading to the sump pit.

**Variants:** "Weeping tile working" and "Weeping tile clogged".

**Flows:** rain soaking down through the backfill, water running down the drainage sheet into the gravel and pipe and away to the sump, and in the clogged variant water building up against the wall and seeping in at the joint between the wall and the footing.

## Physics (assumptions in comments; keep them consistent)
Water pressure against the wall when the soil beside it is saturated to a height h above the top of the footing.
- Pressure at the base = 9.81 kPa per metre of water height.
- Sideways force on each metre length of wall = 0.5 x 9.81 x h squared, in kN.
- With the weeping tile working, water height stays near 0 whatever the rain; say so and show 0.
- With it clogged, the control sets the water height directly (0 to 2.2 m).
- Check: h = 1.0 m gives 9.8 kPa and 4.9 kN per metre. h = 2.0 m gives 19.6 kPa and 19.6 kN per metre. Compare the force to a familiar weight (1 kN is about the weight of 100 kg).
- The grade slope control only changes how much surface water reaches the wall in words and in the picture; do not invent numbers for it.

## Controls, readouts, variants, challenge (suggested)
- Controls: height of water in the soil (m), and ground slope (toward or away from the wall).
- Readouts: pressure at the base of the wall (kPa), force on each metre of wall (kN), and the same force as a weight in kg.
- Challenge: with the weeping tile clogged, find the water height at which each metre of wall carries the weight of a small car, about 1000 kg, which is about 9.8 kN (about 1.4 m; test one step either side). narrationByVariant for the working variant.

## Steps (seven or eight)
1. Overview. 2. The footing spreads the load. 3. The wall and its coating: dampproofing is not waterproofing. 4. The layers step: peel the soil, drainage sheet and coating back in steps. 5. The weeping tile and where the water goes. 6. The ground above: slope, downspouts and window wells. 7. What goes wrong: white powder on the wall, a damp line at the base, horizontal or stair-step cracks, a wall that bows in, a sump that never runs or never stops. 8. Try it.

## Must say
Thin vertical cracks are common and often harmless. A horizontal crack, a crack that is wider at one end, or a wall that leans needs a structural engineer. Never dig beside a foundation without locating buried lines first, and digging deeper than the waist needs shoring. Foundation repair is a job for qualified contractors.
