# radiant-floor: Inside a heated floor

Home link: `{ href: "../model.html#heating--radiant", label: "Heating" }`

## What to draw (the setting)
A section through a room's floor and the basement below it.

Main variant, hydronic, built up from the bottom:
- a basement concrete slab with rigid foam insulation under it and up its edge;
- loops of 16 mm plastic tubing about 150 to 300 mm apart, tied to wire mesh and set in the concrete (or in a thin gypsum or concrete topping over a wood subfloor on an upper floor; say which you draw);
- a floor covering on top: tile in the overview, and you may show a rug or carpet with pad as a second covering.

The cut face of the slab, foam and covering is shaded as a section. Lift the covering, then the top of the slab, as the layers step, to show the serpentine tubing.

Mechanical side, on the basement wall:
- a heat source (a boiler, or the hot side of a combi boiler);
- a mixing valve that blends boiler water with cooler return water down to about 30 to 45 C;
- a small circulator pump;
- a supply and a return manifold, each loop with its own valve and a little flow gauge, and each tube ending in a fitting on the manifold;
- thermostat and floor sensor wiring.

Flows: FLOW hot water (red-orange) leaving the mixing valve and the manifold, warm return water (amber) coming back, and heat rising from the floor surface as a soft gradient or heat map. Two flows that must not be confused must not share a colour.

Second variant: an electric mat under bathroom tile.
- A thin heating cable laid in thin-set under the tile.
- A floor sensor between two runs of cable.
- A wall thermostat with built-in ground-fault protection, fed by its own circuit.

## Physics (assumptions in comments; keep them consistent)
- **Room heat loss:** L = UA x (21 - Tout) in W. A room of about 20 m2 with UA about 27 W/K needs about 70 W per m2 of floor at -30 C (illustrative).
- **Heat from the floor surface:** q = 11 x (Tfloor - 21) W/m2. 11 W/m2K is a combined radiant and convective coefficient (illustrative). The floor surface is kept at or below about 29 C for comfort in rooms people stand in, so q is at most about 88 W/m2.
- **Hydronic water temperature needed:**

  Twater = Tfloor + q x (Rslab + Rcover + Rspacing)

  with illustrative resistances in m2K/W: slab cover 0.04, tube spacing 0.05, tile 0.01, carpet and pad about 0.25 to 0.35. Carpet can push the water temperature needed up by 15 C or more for the same heat: teach this.
- **Electric variant:**
  - the mat's rated output is about 150 W/m2 when on (illustrative);
  - its thermostat holds the floor at the set temperature by switching on and off;
  - the share of time on = q needed / 150.

  Model honestly what the third readout means here. For example, a "heat source temperature" readout can show the water temperature in the hydronic variant and the cable temperature in the electric variant, but only if both are computed from stated assumptions.
- **Slab lag:** a thick slab stores heat and responds over hours. Say so in words; do not model time unless you can do it simply and honestly.

## Controls, readouts, variants, challenge (suggested)
- **Controls:** outdoor temperature (C) and floor covering (thermal resistance, from bare tile to thick carpet, in steps).
- **Readouts:** heat the floor must give (W per m2), floor surface temperature (C), water temperature needed (C).
- **Variants:** "Hydronic slab" and "Electric mat".
- **Challenge:** a homeowner wants carpet on a heated slab. On the coldest day, find the thickest covering the floor can have while the water stays at or below 45 C. Work the answer out by hand and test one step either side. Put the 45 C limit in its own illustrative claim. If the electric variant cannot do the same challenge, add narrationByVariant saying what it shows instead.

## Steps (seven or eight)
1. Overview.
2. The heat source and the mixing valve: why floors run on cooler water.
3. The manifold and the loops.
4. Inside the floor. This is the layers step: the covering and slab lift away.
5. Warm floor, warm room: radiant heat, and why it feels comfortable at a lower air temperature.
6. Floor coverings matter.
7. What goes wrong:
   - a cold patch from air in a loop or a closed loop valve;
   - a covering too thick for the floor;
   - slow response to setbacks;
   - a damaged cable under tile in the electric variant.
8. Try it.

## Must say
Boiler, gas and electrical work belongs to licensed trades: a gas fitter or plumber for the boiler and piping, an electrician for the electric mat. Never drill or nail into a heated floor without knowing where the tubing or cable runs.
