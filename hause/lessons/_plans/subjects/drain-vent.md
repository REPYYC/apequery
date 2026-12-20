# drain-vent: Inside drains and vents

Home link: `{ href: "../model.html#drains--gravity", label: "Drains" }`

## What to draw (the setting)
A tall section of the house, from the roof down to below the basement slab. Inside walls are cut open; the cut faces are shaded. Heights are squeezed to fit; say so once.

**Main floor bathroom:**
- A sink in a vanity.
- The tailpiece and a P-trap holding its water seal. Make the trap clear or cut so the water in it shows.
- A trap arm sloping gently (about 2 per cent) into the wall to a sanitary tee on the main stack.
- Optional: a toilet joining the stack lower down.

**Main stack:**
- A vertical drain pipe in the wall.
- Up: through the attic, through the roof with a flashed boot, ending in a vent terminal above the shingles. In cold climates it is enlarged before it passes through the roof so frost cannot close it.
- Down: through the basement to a long-radius fitting under the slab, with a cleanout at the base.
- The building drain under the slab slopes to the foundation wall and out to the city sewer.

**Basement:** a floor drain with its own trap. It can dry out when unused, which links to the "strange smell" guide.

**Flows:**
- Drain water uses the FLOW drain colour, falling down the stack as a slug.
- Air drawn in at the roof vent and down the stack behind the water uses the outdoor-air mint.
- Sewer gas (stale-air tan) appears only when a trap seal is broken, coming up into the room.

  Two flows that must not be confused must not share a colour.

## Physics (assumptions in comments; keep them consistent)
- **Trap seal:** 50 mm of water, illustrative. In Canada a trap seal must be at least about 38 mm; do not pin a code number.
- **Suction:** falling water drags air down the stack. Air demand Qa = 10 x the water flow, illustrative.
- **Vent pressure drop:** the vent supplies that air through its open area. Vent 38 mm across, area about 1.13 x 10^-3 m2, discharge coefficient 0.6, air density 1.2 kg/m3:

  dp = 0.5 x 1.2 x (Qa / (0.6 x A x f))^2,

  where f is the fraction of the vent left open (frost or a nest can close it). At 1.0 L/s of water and f = 1 that is about 130 Pa.
- **Seal lost:** the suction pulls the trap's inlet side down by dp / (1000 x 9.81) metres; extra water spills over the weir. Seal left = 50 mm minus that. Zero or less means air breaks through and sewer gas can enter.
- **Design target** (illustrative): keep at least 25 mm of seal (pressure swings within about 250 Pa).

## Controls, readouts, variants, challenge (suggested)
- **Controls:** water draining down the stack (L/s, 0 to 2, step 0.1) and vent open (per cent, step 5).
- **Readouts:** suction at the trap (Pa), trap seal left (mm), air drawn down the vent (L/s).
- **Variants:** two that change the physics. Suggested:
  - "Roof vent": the stack open to the roof as above.
  - "Air admittance valve": a one-way valve under the sink that opens under a small suction and lets room air in locally. It limits the suction but cannot let sewer gas out or relieve pressure. Describe it generally; codes limit where it may be used.

  Alternatively an unvented S-trap that siphons itself. Choose one and model it honestly.
- **Challenge:** a cold snap has frosted the roof vent. With 1.0 L/s draining, find how far the vent can close before the trap keeps less than 25 mm of seal. With the numbers above, 75 per cent open passes and 70 per cent fails. Check your own arithmetic. If the second variant cannot fail or pass as set, add narrationByVariant.

## Steps (seven or eight)
1. Overview.
2. Water leaves the sink through the trap.
3. The trap's water seal keeps sewer gas out.
4. Down the stack and out under the slab.
5. Air in from the roof: why every trap needs a vent. This is the layers step: the wall face comes away to show the stack and the vent.
6. When the vent is blocked: suction pulls the seal.
7. What goes wrong:
   - gurgling;
   - a slow drain from hair or grease;
   - a sewer smell from a dry floor drain or a frosted vent;
   - a drain that empties with a loud glug.
8. Try it.

## Must say
Sewer gas contains gases that are harmful to breathe; a sewer smell that does not go away needs a licensed plumber. Do not mix drain cleaners. Changes to drains and vents need a licensed plumber and a permit.
