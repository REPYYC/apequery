# ice-dam: Inside an attic in winter

Home link: `{ href: "../model.html#roof--ice-dam", label: "Roof" }`

## What to draw (the setting)
A section through the top of an outside wall, the eave and the lower half of a sloped roof, with the attic above the top-floor ceiling.

**The structure:**
- Wall top plate and ceiling drywall.
- Blown insulation on the attic floor, thinning toward the eave where the roof comes down.
- A baffle at the eave keeping an air channel open from the soffit vent.
- Rafters or trusses.
- Roof sheathing and shingles, with an ice-and-water membrane along the eave.
- A gutter.
- About 200 mm of snow on the roof.
- A roof vent near the top.

The cut faces are shaded.

**Warm-air leaks:** a pot light and an attic hatch (or a bath fan duct) leaking warm house air into the attic.

**The ice dam:** the snow melts on the upper roof over the warm attic and the water runs down under the snow. It refreezes over the cold eave into a ridge of ice with icicles. A small pool of water backs up behind the ice and creeps under the shingles. Draw it as a cut-open detail.

**The layers step:** remove the snow and shingles, or the insulation, to show what lies under.

**Flows:**
- Heat through the ceiling as a heat map gradient (warm to cool).
- Warm house air leaking up, in the stale-air tan or a warm tint.
- Outdoor air in at the soffit and out at the roof vent, in the outdoor-air mint.
- Meltwater, in the drain or cold-water colour, running down under the snow.

## Physics (assumptions in comments; keep them consistent)
- **Attic air temperature Ta**, from a steady heat balance:

  (21 - Ta) x (Aceiling / Rceiling + 1.21 x Leak) = (Ta - Tout) x (Aroof / Rroof + 1.21 x Vent)

  where:
  - Aceiling is 100 m2 and Aroof is 115 m2;
  - Rceiling is the attic insulation RSI (a control);
  - Leak is warm air leaking into the attic in L/s;
  - Vent is outdoor air through the vents in L/s;
  - Rroof is about 1.63 m2K/W in total. That is the inside air film 0.12, plus deck and shingles 0.15, plus 200 mm of snow 1.33, plus the outside film 0.03.
- **Shingle surface under the snow:**

  Ti = Tout + (Ta - Tout) x (Rsnow + Rout) / Rroof

  The snow melts where Ti is above 0 C, and the water refreezes over the eave, which sits at the outdoor temperature.
- **Check:** at Tout = -10 C, Leak = 40 L/s and Vent = 30 L/s:
  - RSI 3.5 gives Ta about 3.0 C and Ti about 0.8 C, so the snow melts;
  - RSI 5.3 gives Ti about 0.0 C;
  - RSI 7.0 gives Ti about -0.4 C.
- **Attic frost:** moist house air leaking in condenses as frost on the underside of the cold sheathing. A warm spell or chinook melts it, and it drips as attic rain. Say this in words.

## Controls, readouts, variants, challenge (suggested)
- **Controls:** attic insulation (RSI, for example 1.0 to 10.6) and outdoor temperature (C).
- **Readouts:** attic air temperature (C), shingle surface under the snow (C), heat lost through the ceiling (W).
- **Variants:** "Leaky ceiling" (pot lights and hatch leaking, 40 L/s) and "Sealed ceiling" (5 L/s). Ventilation is the same in both, or set it as part of each variant.
- **Challenge:** at -10 C with the leaky ceiling, find the least attic insulation that keeps the roof surface under the snow below freezing. Choose the slider step so the answer is a clean value, and test one step either side. The sealed variant reaches the goal with far less insulation: that is the lesson. Air sealing comes first.

## Steps (seven or eight)
1. Overview.
2. Heat escapes through the ceiling.
3. Warm air leaks: the bigger culprit.
4. Under the snow. This is the layers step: snow and shingles peel back.
5. Melt above, freeze at the eave: the ice dam grows.
6. Water backs up under the shingles.
7. What goes wrong:
   - icicles and ice ridges;
   - stains on top-floor ceilings and walls;
   - frost on nail tips in the attic and attic rain in a chinook;
   - why heating cables and roof raking treat the symptom, and air sealing and insulation treat the cause.
8. Try it.

## Must say
Do not climb onto an icy roof or chip ice off shingles; falls and roof damage are common. Roofing and attic work belongs to qualified roofers and insulation contractors.
