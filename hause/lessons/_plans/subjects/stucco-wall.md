# stucco-wall: Inside a stucco wall

Home link: `{ href: "../model.html#structure--wall-layers", label: "Structure" }`

## What to draw (the setting)
A section of a stucco outside wall from the top of the foundation up past a window sill, in a three-quarter view. Every layer steps back in a stair-step cutaway so all of them show at once.

**Layers, from outside in:** finish coat (colour and texture), brown coat, scratch coat, metal lath (a diamond mesh), two layers of building paper, wood sheathing, studs with batts, polyethylene, drywall. At the bottom: a weep screed (a metal strip with holes) that stops 150 mm or more above the soil. At the window: head flashing above it and a sloped sill below. One control joint.

**Variant differences:**
- "Stucco on two layers of paper": the stucco is tight to the paper. Water that gets in drains slowly between the two papers.
- "Stucco over a drainage gap": a 10 mm gap (strapping or a drainage mat) sits between the stucco and the membrane, open at the weep screed.

**Flows:** rain soaking into the stucco face, water entering at a hairline crack at the window corner, water draining down behind the stucco and out at the weep screed, and drying air moving up the gap in the gap variant.

## Physics (assumptions in comments; keep them consistent)
A simple wetting and drying balance for the sheathing behind a crack, per metre of crack, per rainy day.
- Water entering: 0.5 litres per day for each 0.1 mm of crack width (so a 0.3 mm crack lets in 1.5 L per rainy day). State this as an illustration.
- Share that reaches the sheathing: 20 per cent on two layers of paper, 3 per cent with a drainage gap.
- Drying of the sheathing between rains: 0.05 L per dry day on paper, 0.25 L per dry day with a gap.
- Controls set crack width and rainy days per month (30-day month). Net water stored per month = max(0, wetting - drying). Sheathing "stays wet" when net is above 0.
- Check: 0.3 mm crack, 10 rainy days, paper: in 1.5 x 10 x 0.2 = 3.0 L, out 20 x 0.05 = 1.0 L, net 2.0 L (stays wet). Same with a gap: in 0.45 L, out 5.0 L, net 0 (dries).

## Controls, readouts, variants, challenge (suggested)
- Controls: crack width (0 to 1.0 mm, step 0.1) and rainy days per month (0 to 20).
- Readouts: water reaching the sheathing (L per month), drying (L per month), result (dries out or stays wet).
- Challenge: on the paper wall with 10 rainy days, find the widest crack the wall can still dry from (about 0.1 mm; test one step either side). Add narrationByVariant for the gap wall.

## Steps (seven or eight)
1. Overview. 2. Three coats on a metal mesh. 3. The paper behind it: stucco is not waterproof. 4. The layers step: the stair-step peel through to the drywall. 5. Where the water leaves: the weep screed and the clearance to the soil. 6. Windows, flashing and control joints. 7. What goes wrong: stucco buried in soil or a patio, caulked weep holes, cracks at window corners, stains under windows, soft wall behind sound-looking stucco. 8. Try it.

## Must say
Hairline cracks are normal. Stains, bulges or soft spots are not, and what is behind them cannot be judged from outside. Older stucco and the materials behind it can contain asbestos; have it tested before cutting or sanding. Repairs and re-cladding are jobs for qualified contractors.
