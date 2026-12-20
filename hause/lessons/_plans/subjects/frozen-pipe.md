# frozen-pipe: Inside a frozen pipe

Home link: `{ href: "../model.html#water-supply--frozen", label: "Water supply" }`

## What to draw (the setting)
A section through the edge of the house where most pipes freeze: the basement rim joist and the outside wall above it.

**The cut:**
- Concrete foundation top.
- Sill plate with a gap or a sill gasket.
- Rim joist and floor joists.
- Insulation in the joist bays: batts that may not fill the bay, or spray foam.
- Siding and sheathing outside, drywall or open basement ceiling inside.

  The cut faces are shaded. The insulation batt in the bay is the layers step: show it, then take it away to reveal the pipe.

**The pipe:**
- A 13 mm copper (or PEX) cold-water line runs from the basement across the joist bay, close to the rim joist, to an outdoor hose bib on the wall.
- An inside shutoff valve is on the pipe.
- The main shutoff and meter are inside, further along. A short stub is enough if it ends in a fitting or a cut face.

**Freezing:**
- Cold outside air leaks in at the sill gap (outdoor-air mint ribbon).
- An ice plug forms where the pipe is coldest, drawn as a white, frosted section inside a cut-open part of the pipe.
- The water trapped between the ice plug and the closed tap is highlighted. When the variant and state call for it, a split in the pipe wall appears at a weak point away from the ice.
- Inside the house: a tap that can be opened a little.

## Physics (assumptions in comments; keep them consistent)
- **Air at the pipe:** Tp = 20 - f x (20 - Tout), where f grows with the draft d (0 to 1): f = 0.35 + 0.55 d, illustrative.
- **Heat transfer:** h = 8 + 17 d W/m2K (still air to drafty).
- **Pipe:** outside diameter 15.9 mm, so the perimeter is about 0.050 m. Inside diameter about 14.4 mm, so water per metre is about 0.164 kg.
- **Hours until an ice plug forms:**

  t = 0.164 x (4186 x 10 + 334000) / (h x 0.050 x (0 - Tp)),

  for water starting at 10 C, only when Tp is below 0. Otherwise it does not freeze: show a bound, for example "no ice", never a number.
- **Heat lost from the pipe:** W per metre.
- **Pressure** (only if you model it):
  - water expands about 9 per cent as it freezes;
  - in the trapped section, freezing a small part raises the pressure sharply because water barely compresses (bulk modulus about 2.2 GPa);
  - a tap opened a little relieves it.

  Mark these as illustrative and keep the claims general if you do not model them.

## Controls, readouts, variants, challenge (suggested)
- **Controls:** outdoor temperature (C, step 1) and draft at the sill (per cent).
- **Readouts:** air at the pipe (C), heat lost (W per metre), time until an ice plug forms (h, with a bound when none forms).
- **Variants:** two that change the physics. For example:
  - "Copper pipe" against "PEX pipe": PEX's wall adds a little insulation, and PEX stretches more before it splits; model only what you can state.
  - "Standard hose bib" against "Frost-free hose bib": the frost-free valve's seat sits inside the heated house, so no water stays in the cold wall unless a hose is left on.
- **Challenge:** at -30 C outside, find the most draft this pipe can take and still last a 12 hour night without an ice plug. Work the answer out by hand and test one step either side. Choose the draft step so the answer is not trivial; you may change the coefficients if they stay realistic and consistent.

  With the numbers above and a draft step of 5 per cent:
  - 15 per cent lasts about 20 h and passes;
  - 20 per cent freezes in about 10 h and fails.

## Steps (seven or eight)
1. Overview.
2. Where the cold gets in.
3. The pipe in the joist bay. This is the layers step: the insulation comes away.
4. Cooling, then freezing: the ice plug.
5. Pressure in the trapped water, and why the pipe splits away from the ice.
6. Thaw: the flood comes later.
7. What goes wrong and what helps:
   - a garden hose left on a frost-free bib;
   - a chinook thaw followed by a hard freeze;
   - leaving for winter.

   What helps, in general terms: keep the heat at 15 C or more, seal and insulate the rim joist, open a tap a little in deep cold, shut the main if a pipe bursts.
8. Try it.

## Must say
Never thaw a pipe with a flame. If a pipe bursts, shut off the main water valve first, and keep away from electrical outlets and panels near the water. Repairs belong to a licensed plumber.
