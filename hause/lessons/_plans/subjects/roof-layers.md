# roof-layers: Inside a shingle roof

Home link: use the vented roof view of the house model (look up its address in `src/model/catalog`), label "Roof".

## What to draw (the setting)
The lower part of one roof slope, from the eavestrough up about two metres, with a plumbing vent pipe coming through and a short piece of wall below. Three-quarter view from above, layers in a stair-step cutaway.

**Layers, from the top down:** asphalt shingles in overlapping rows (show the sealant strip and the nail line), a starter strip at the edge, underlayment, a self-sticking ice and water membrane along the eave, the metal drip edge, the wood roof deck, the trusses, then the attic insulation and a vent baffle at the eave. Also: the rubber boot flashing around the vent pipe, and step flashing where the roof meets a wall if there is room.

**Variants:** "Low slope, 4 in 12" and "Steep slope, 8 in 12".

**Flows:** rain running down and off the shingles into the eavestrough, wind-driven rain pushed up under a shingle edge and stopped by the underlayment, meltwater backing up behind ice at the eave and stopped by the membrane.

## Physics (assumptions in comments; keep them consistent)
Geometry of the eave membrane. The membrane must run from the roof edge to a point 300 mm inside the warm face of the outside wall, measured horizontally, then converted to distance along the slope.
- Horizontal run = eave overhang + wall thickness (0.15 m) + 0.30 m.
- Slope angle = atan(rise / 12). 4 in 12 is 18.4 degrees, 8 in 12 is 33.7 degrees.
- Width along the slope = horizontal run / cos(angle).
- Rolls are 0.91 m wide and overlap 0.09 m, so each extra row adds 0.82 m. Rows needed = 1 if width <= 0.91, else 1 + ceil((width - 0.91) / 0.82).
- Check: 0.40 m overhang at 4 in 12: run 0.85, width 0.896, 1 row. 0.60 m overhang at 4 in 12: run 1.05, width 1.107, 2 rows. 0.60 m at 8 in 12: width 1.262, 2 rows.
- Also show shingle coverage: with 143 mm exposure on a 336 mm shingle, every point has at least two layers.

## Controls, readouts, variants, challenge (suggested)
- Controls: eave overhang (0.2 to 0.9 m, step 0.05) and a rain or melt toggle if it helps the picture.
- Readouts: membrane width needed along the slope (m), rows of membrane, slope in degrees.
- Challenge: on the low-slope roof, find the widest overhang one row of membrane still covers (about 0.40 m; test one step either side). narrationByVariant for the steep roof (about 0.30 m).

## Steps (seven or eight)
1. Overview. 2. Shingles shed water, they do not seal it out. 3. Under the shingles: underlayment and the deck. 4. The layers step: the stair-step peel down to the truss. 5. The eave: drip edge, membrane, and why ice needs it. 6. Holes in the roof: vent boots, flashing, valleys. 7. What goes wrong: curled or bald shingles, lifted tabs after wind, hail bruises, cracked vent boots, missing drip edge, stains on the ceiling below. 8. Try it.

## Must say
Do not walk on the roof to inspect it; look from the ground with binoculars or from a ladder at the eave. After hail or wind, have a qualified roofer inspect before making a claim. Roofing work needs fall protection and is a job for qualified contractors.
