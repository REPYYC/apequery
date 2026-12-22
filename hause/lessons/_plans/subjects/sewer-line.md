# sewer-line: Inside the sewer line to the street

Home link: use the house model view for how the house drains (look up its address in `src/model/catalog`), label "Drains and vents".

## What to draw (the setting)
A long cut through the ground from the basement to the middle of the street. Show the basement floor drain and the main stack coming down, the building drain under the slab, the main cleanout, the foundation wall, the sewer pipe sloping down under the front yard past a tree, the property line marked on the surface, and the larger city main under the street. Mark where a backwater valve sits.

**Variants:** "Clay tile, 1950s" (short lengths with a joint about every 0.6 to 1 m, roots growing in at the joints) and "Plastic pipe, modern" (long lengths with sealed joints).

**Trouble to show, driven by the blockage control:** tree roots growing in at a joint, a sag in the pipe (a belly) holding water and solids, and grease narrowing the pipe. Show a camera on a cable going in at the cleanout.

**Flows:** wastewater from the house running to the main in the drain colour, and in a backup the water rising at the lowest opening in the house, the basement floor drain.

## Physics (assumptions in comments; keep them consistent)
- Slope: a 100 mm pipe wants about 2 per cent, which is 20 mm of fall for each metre. Fall = 0.02 x length. A 15 m run falls 0.30 m.
- Clear capacity at that slope: about 300 L per minute (an illustration).
- A blockage that closes b per cent of the pipe leaves capacity = 300 x (1 - b / 100) squared.
- House flow comes from what is running: a shower 8 L per minute, a clothes washer draining 40 L per minute, a toilet flush taken as 20 L per minute while it lasts. Offer these as toggles or one control.
- The line backs up when house flow is more than the capacity left.
- Check: 50 per cent blocked leaves 75 L per minute. 60 per cent leaves 48. 70 per cent leaves 27. Washer and shower together are 48 L per minute, so they back up at just over 60 per cent blocked.

## Controls, readouts, variants, challenge (suggested)
- Controls: blockage (0 to 95 per cent, step 5) and what is running.
- Readouts: capacity left (L per minute), house flow (L per minute), result (drains or backs up).
- Challenge: with the washer draining and a shower running, find the smallest blockage that makes the line back up (65 per cent; 60 per cent is exactly equal and still drains; test one step either side). narrationByVariant for the plastic pipe.

## Steps (eight)
1. Overview: one pipe carries everything. 2. From the stack to the street, and who looks after which part. 3. Slope does the work. 4. The layers step: peel the yard back in steps to show the pipe, its bedding and the joints. 5. The cleanout and a camera inspection. 6. Roots, bellies and grease. 7. What goes wrong and the early signs: gurgling, the lowest drain slow first, water at the floor drain when the washer drains, a wet or sunken strip in the yard. 8. Try it, and where a backwater valve fits.

## Must say
Sewage is a health hazard; stay out of the water and keep children and pets away. Who is responsible for which part of the line differs by place, so check with the local utility. Before any digging, have buried lines located. Clearing and repairing a sewer line is a job for a licensed plumber or drain contractor. Do not name any utility.
