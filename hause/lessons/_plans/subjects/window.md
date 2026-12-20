# window: Inside a window in winter

Home link: `{ href: "../model.html#structure--window", label: "Structure" }`

## What to draw (the setting)
A section through an outside wall with a window in it.

**The wall:**
- Siding, sheathing membrane, sheathing.
- Studs with insulation.
- Air and vapour barrier, drywall.

**The rough opening:**
- A sloped sill pan with flashing.
- Low-expansion spray foam in the gap between the frame and the opening.
- Air-barrier tape connecting the frame to the wall's air barrier.
- Interior trim and a sill.

**The window:**
- A frame (vinyl or fibreglass) with its chambers.
- The sash.
- A sealed insulated glass unit, with two panes in one variant and three in the other.
- Argon in the gaps (a faint tint).
- A low-e coating drawn as a thin shimmering layer on one surface.
- A warm-edge spacer around the edge.

**Condensation:** frost and condensation on the inside of the glass, strongest along the bottom edge where the glass is coldest. Show it only when the model says it forms.

**The layers step:** cut the glass unit open, or pull it out, to show the spacer and gaps.

**Flows:**
- Heat leaving through the glass as a heat-map gradient.
- Cold air washing down the inside of the glass and pooling at the sill. This is cool air from the glass, not outdoor air, so pick a distinct colour.
- Warm room air rising from a heat register under the window, in supply orange.

## Physics (assumptions in comments; keep them consistent)
- **Inside glass surface:**

  Ts = 21 - U x (21 - Tout) / hin

  with hin = 8 W/m2K (illustrative; lower behind closed blinds).
- **Edge of glass** (illustrative U values):

  | Variant | Edge U (W/m2K) | Centre U (W/m2K) |
  |---|---|---|
  | Double-pane low-e with argon | about 2.8 | about 1.6 |
  | Triple-pane low-e with argon | about 1.8 | about 0.8 |

- **Dew point** of room air at 21 C, from relative humidity, using the Magnus formula with a = 17.62 and b = 243.12 C. At 30 per cent it is about 2.8 C; at 40 per cent about 6.9 C; at 50 per cent about 10.2 C.
- **Condensation** forms where Ts is below the dew point. Below 0 C it is frost.
- **Check:** at -25 C:
  - the double-pane edge is about 4.9 C, so it stays dry up to about 34 per cent humidity;
  - the triple-pane edge is about 10.7 C, so it stays dry up to about 51 per cent.
- **Heat loss:** U x (21 - Tout) in W per m2 of glass.

## Controls, readouts, variants, challenge (suggested)
- **Controls:** outdoor temperature (C) and indoor humidity (per cent, step 1).
- **Readouts:** glass edge temperature (C), dew point (C), heat loss (W per m2).
- **Variants:** "Double-pane" and "Triple-pane".
- **Challenge:** on a -25 C night, find the highest indoor humidity that keeps the bottom edge of the glass dry. The answer is about 34 per cent for double-pane and about 51 per cent for triple-pane; check your arithmetic. Test one step either side. This teaches why humidity must come down in deep cold.

## Steps (seven or eight)
1. Overview.
2. Glass, gas and coatings: how a sealed unit slows heat.
3. The frame and the gap around it.
4. Inside the sealed unit. This is the layers step.
5. The coldest spot: the bottom edge.
6. Humidity and the dew point.
7. What goes wrong:
   - frost or water on the inside of the glass;
   - fog between the panes (a failed seal, which cannot be wiped off);
   - mould on sills and trim;
   - drafts from a gap that was never sealed;
   - water getting in at the sill from outside without a sill pan.
8. Try it.

## Must say
Water dripping from windows can rot sills and grow mould; lowering humidity and keeping air moving across the glass helps, and a failed sealed unit needs replacing by a window installer. This lesson is not a repair guide.
