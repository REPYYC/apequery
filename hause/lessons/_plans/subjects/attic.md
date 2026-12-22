# attic: Inside an attic

Home link: use the vented roof view of the house model (look up its address in `src/model/catalog`), label "Roof".

## What to draw (the setting)
A cut through one side of an attic, from the outside wall and soffit up to the ridge, with the top-floor ceiling below. Three-quarter view.

**Parts:** ceiling drywall, the polyethylene air and vapour barrier above it, the bottom chords of the trusses, loose-fill insulation at a depth the control sets (with a depth ruler stapled to a truss), a foam or cardboard baffle at the eave keeping an air channel open above the insulation, the perforated soffit, a roof vent near the ridge, the attic hatch with weatherstripping and an insulated lid, a recessed ceiling light, a bathroom fan with an insulated duct running to a roof hood, and the plumbing vent stack passing through.

**Variants:** "1970s attic" (starts at 150 mm) and "Modern attic" (starts at 400 mm).

**Flows:** heat rising through the ceiling as heat-map colours, outdoor air entering at the soffit, passing over the insulation and leaving at the roof vent, and warm moist house air leaking up around the hatch and the ceiling light.

## Physics (assumptions in comments; keep them consistent)
- Loose-fill insulation: 0.025 RSI per mm of depth.
- Ceiling drywall and air films together: 0.25 RSI.
- Total RSI = 0.25 + 0.025 x depth in mm. Imperial R-value = RSI x 5.678.
- Heat loss = (21 - outdoor temperature) / total RSI, in W per m2.
- Check: 150 mm gives RSI 4.0 (about R-23) and 12.8 W per m2 at -30 C. 400 mm gives RSI 10.25 (about R-58) and 5.0 W per m2. 350 mm gives RSI 9.0 (about R-51).
- Vent area: 1 m2 of open vent for each 300 m2 of insulated ceiling, split between the soffits and the roof. A 100 m2 ceiling needs about 0.33 m2. Show this as a readout that does not change with the controls, or say it in words.

## Controls, readouts, variants, challenge (suggested)
- Controls: insulation depth (50 to 600 mm, step 25) and outdoor temperature (C).
- Readouts: total RSI, R-value, heat loss (W per m2).
- Challenge: in the 1970s attic, find the least depth that reaches R-50, which is RSI 8.8 (350 mm; test one step either side). narrationByVariant for the modern attic.

## Steps (seven or eight)
1. Overview. 2. The ceiling is the lid: drywall and the air barrier. 3. Insulation depth and the ruler. 4. The layers step: peel from the roof deck down to the ceiling. 5. Air in at the soffit, out at the top, and why the baffle matters. 6. Holes in the lid: the hatch, lights, fans and pipes. 7. What goes wrong: frost on the nails, dark stains on insulation where air leaks, blocked soffits, a bath fan dumping into the attic, low spots, signs of animals. 8. Try it.

## Must say
Step only on the framing, never on the ceiling between it. Older attics can hold vermiculite insulation, which may contain asbestos; do not disturb it, and have it tested. Wear a mask in any attic. Air sealing and adding insulation near old wiring or recessed lights need a qualified contractor.
