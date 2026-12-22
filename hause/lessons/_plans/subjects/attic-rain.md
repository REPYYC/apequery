# attic-rain: Inside attic rain

Home link: use the house model view that covers ice dams and attic frost (look up its address in `src/model/catalog`), label "Roof".

## What to draw (the setting)
A cut through an attic above a bathroom and hallway in deep winter: the top-floor ceiling, insulation, trusses, the underside of the roof deck with nail points coming through, a soffit and a roof vent. In the ceiling: an attic hatch, a recessed light, and a bathroom fan whose duct has come loose and ends in the attic.

**The sequence to show:** warm moist house air leaks up through the gaps; it meets the cold deck and freezes as white frost on the deck and nails (frost thickness driven by the model); a warm spell arrives; the frost melts all at once and drips onto the insulation and through the ceiling as a stain. A control or step switches between the cold snap and the thaw.

**Variants:** "Leaky ceiling" (unsealed hatch, loose fan duct, gaps at the light) and "Sealed ceiling" (weatherstripped hatch, fan ducted outside, sealed light).

**Flows:** moist air leaking up in a warm tint, outdoor air moving from soffit to roof vent, frost as a white layer that grows, meltwater dripping in the drain colour.

## Physics (assumptions in comments; keep them consistent)
An illustrative frost balance for the whole attic of a small house.
- Frost added per cold day (kg) = base x (indoor humidity / 40) squared. Base is 0.6 for the leaky ceiling and 0.05 for the sealed one.
- Attic ventilation removes 0.1 kg per cold day.
- Frost stored = days x max(0, added - 0.1).
- When the thaw comes it all melts. Above 3 kg, water drips through the ceiling.
- Check: leaky, 40 per cent, 10 days: (0.6 - 0.1) x 10 = 5.0 kg, drips. Leaky, 30 per cent, 10 days: 0.6 x 0.5625 = 0.3375, less 0.1 = 0.2375, x 10 = 2.4 kg, no drip. Sealed, 40 per cent: added 0.05, stored 0.

## Controls, readouts, variants, challenge (suggested)
- Controls: indoor humidity (20 to 60 per cent, step 5) and length of the cold snap (1 to 21 days). A cold or thaw switch if it helps.
- Readouts: frost added per day (kg), frost stored (kg), result at the thaw (dries out or drips).
- Challenge: with the leaky ceiling and a 10-day cold snap, find the highest indoor humidity that does not drip at the thaw (30 per cent; test one step either side). narrationByVariant for the sealed ceiling.

## Steps (eight)
1. Overview: rain with no hole in the roof. 2. Where the moisture comes from. 3. How it gets up there: the hatch, the light, the fan duct. 4. The layers step: peel from the roof deck down to the ceiling. 5. The cold snap: frost on the deck and nails. 6. The thaw: it all comes down at once. 7. What goes wrong and how to tell it from a roof leak: stains after a warm spell with no rain, rusty nail tips, matted insulation, mould on the deck. 8. Try it.

## Must say
Step only on the framing in an attic. Older attics can hold vermiculite insulation that may contain asbestos; do not disturb it. Lowering humidity helps, and the lasting fix is sealing the ceiling and ducting fans outside, which is a job for a qualified contractor. Wet insulation and stained drywall need to dry fully before repair.
