# wall-insulation: Inside a wall

Home link: `{ href: "../model.html#structure--wall-layers", label: "Structure" }`

## What to draw (the setting)
A tall section of an outside wall from the foundation top to the second-floor rim. Show it in a three-quarter view, so the layers step back like a cutaway drawing.

**Layers, from outside in:**
- siding;
- a rainscreen gap with strapping;
- sheathing membrane (house wrap);
- wood sheathing;
- studs at 400 mm with insulation batts between them;
- a polyethylene air and vapour barrier;
- drywall.

**Variant differences:**
- In the "1970s 2x4" variant, the studs are 89 mm deep with thinner batts.
- In the "Modern 2x6" variant, they are 140 mm deep.
- The exterior insulation control adds a layer of rigid foam outside the sheathing.

**Layers step:** peel the layers back one by one across the width of the wall, in a stair-step cutaway, so every layer shows at once.

**Leak point:** an electrical outlet box in the wall, with a gap in the vapour barrier around it, showing warm moist air leaking into the cavity.

**Thermal-camera view:** a heat-map overlay on the inside face, showing the studs as cooler stripes (thermal bridges) between warmer insulated bays. Drive it from the model.

**Flows:**
- Heat leaving through the wall, as heat-map colours.
- Warm moist air leaking at the outlet box, in a warm tint.
- Rain running down the siding and draining out of the rainscreen gap, in drain colour.

## Physics (assumptions in comments; keep them consistent)
Use RSI (m2K/W) and the parallel-path method.
- **Air films:** outside 0.03, inside 0.12.
- **Layers:** siding 0.11, sheathing 0.10, drywall 0.08.
- **Cavity insulation:**
  - 2x4 wall: RSI 2.11 (R-12), 89 mm;
  - 2x6 wall: RSI 3.52 (R-20), 140 mm.
- **Wood studs:** 0.0085 RSI per mm of depth.
- **Framing fraction:** 23 per cent.
- **Exterior rigid foam:** 0.035 RSI per mm (25 mm is about 0.88).
- **Effective RSI:** 1 / (0.77 / Rcavitypath + 0.23 / Rstudpath).
- **Check:**
  - 2x4 R-12 gives about 2.02 RSI;
  - 2x6 R-20 gives about 2.98;
  - 2x4 with 25 mm of foam gives about 2.98;
  - 2x4 with 50 mm gives about 3.90.
- **Heat loss:** (21 - Tout) / Reff in W/m2. At -30 C: about 25 for the old wall and about 17 for the modern one.
- **Sheathing temperature:** linear along the resistances, through the insulated bay. Exterior foam warms the sheathing, which keeps it above the dew point more often. Say this in words, and compute the sheathing temperature honestly.

## Controls, readouts, variants, challenge (suggested)
- **Controls:** outdoor temperature (C) and exterior foam thickness (mm, for example 0 to 100, step 5).
- **Readouts:** heat loss (W per m2), effective RSI, sheathing temperature (C).
- **Variants:** "1970s 2x4 wall" and "Modern 2x6 wall".
- **Challenge:** a homeowner is re-siding a 1970s house. Find the least exterior foam that makes the old 2x4 wall lose no more heat than a modern 2x6 wall. The answer is about 25 mm; mind rounding, and test one step either side. Add narrationByVariant for the modern wall (for example, how much further foam takes it).

## Steps (seven or eight)
1. Overview.
2. Keeping water out: siding, gap and membrane.
3. The sheathing and the frame.
4. Insulation and the air and vapour barrier. This is the layers step: the stair-step peel.
5. Studs are thermal bridges: the thermal camera view.
6. Warm moist air that leaks into the wall.
7. What goes wrong:
   - cold walls in older houses;
   - frost or mould on the back of the sheathing from air leaks;
   - wet sheathing behind siding with no gap;
   - insulation that slumped or was never installed in a bay (it shows on a thermal camera).
8. Try it.

## Must say
Older walls can hide materials that need care before opening, such as vermiculite or asbestos-containing products in some older homes. Opening walls, re-siding and adding exterior insulation are jobs for qualified contractors, and some need permits.
