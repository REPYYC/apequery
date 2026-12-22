# roof-types: Roof types, side by side

Home link: use the vented roof view of the house model (look up its address in `src/model/catalog`), label "Roof".

## What to draw (the setting)
The same piece of roof, from the eave up about two metres, drawn four ways. Each variant swaps the covering and what sits under it. Three-quarter view from above with a stair-step cutaway down to the deck.

**Variants (four):**
- "Asphalt shingles": overlapping shingles with granules, underlayment, deck.
- "Metal panels": long panels with raised seams and hidden clips, underlayment, deck.
- "Concrete tile": heavy overlapping tiles hung on battens, underlayment, deck, and a note that the framing must be built for the weight.
- "Flat roof membrane": a nearly flat deck, tapered insulation, a single welded membrane, a drain or scupper, and a low parapet edge.

**How it protects:** show rain shedding for each (laps for shingles and tile, seams for metal, a sealed sheet to a drain for the flat roof).

**How it wears (drive this from the model's condition value, 100 down to 0):** asphalt loses granules, then tabs curl and crack; metal fades, then fasteners and cut edges rust and sealant at flashings dries out; tile grows moss, cracks, and the underlayment below ages out of sight; membrane seams lift, blisters form and water ponds. The picture must change visibly at about 75, 50 and 25.

**Hail and wind:** a hail toggle or control that shows bruises on shingles, dents on metal, a cracked tile, and a puncture on the membrane.

**Upkeep:** show the tasks as labelled parts: clear the eavestrough and valleys, reseal flashing, replace single damaged pieces, keep drains clear, cut back branches.

## Physics (assumptions in comments; keep them consistent)
An illustrative ageing model. State plainly that real life depends on product, slope, sun, installation and weather.
- Base life in years: asphalt 20, metal 50, tile 50, membrane 25.
- Each severe hail storm removes a share of base life: asphalt 15 per cent, metal 2, tile 8, membrane 5.
- Regular upkeep adds 15 per cent to base life (a toggle).
- Expected life = base x (1 + 0.15 if upkeep) x (1 - hail share x storms), never below 1 year.
- Condition = max(0, 100 x (1 - age / expected life)). Years left = max(0, expected life - age).
- Roofs needed over 50 years = ceil(50 / expected life).
- Check: asphalt, no upkeep, 2 storms: 20 x 0.70 = 14 years; at age 7 condition 50. Asphalt with upkeep, 0 storms: 23 years; 3 roofs in 50 years. Metal, no upkeep, 2 storms: 48 years; 2 roofs in 50 years. Metal with upkeep, 0 storms: 57.5 years; 1 roof.

## Controls, readouts, variants, challenge (suggested)
- Controls: age of the roof (0 to 60 years), severe hail storms (0 to 4), regular upkeep (on or off).
- Readouts: condition (per cent), years left, roofs needed over 50 years.
- Challenge: on the asphalt roof with no upkeep, a house has been through two severe hail storms. Find the age at which the roof reaches the end of its life (14 years; test one step either side). narrationByVariant for the other three.

## Steps (eight)
1. Overview: four coverings, one job. 2. How each one sheds water. 3. The layers step: peel each down to the deck. 4. How it wears: move the age and watch. 5. Hail and wind. 6. Upkeep that adds years. 7. What goes wrong and what to look for from the ground. 8. Try it.

## Must say
Do not walk on a roof to inspect it. Tile and metal are slippery and tile breaks underfoot. A heavier covering needs framing built for it; ask a structural engineer before changing roof types. Roofing is a job for qualified contractors with fall protection.
