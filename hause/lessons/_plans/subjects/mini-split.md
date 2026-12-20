# mini-split: Inside a ductless mini-split

Home link: `{ href: "../model.html#heating--mini-split", label: "Heating" }`

## What to draw (the setting)
A slice of an exterior wall of a main-floor room, with the yard outside and the room inside.
- **Outdoor unit:** on a stand or wall bracket, raised well above the snow and out from under the roof's drip line. Draw it as a cabinet with:
  - a large propeller fan behind a grille;
  - a coil wrapped around the back and one side, with many thin fins (use merged geometry);
  - an inverter-driven compressor (a vertical cylinder);
  - a reversing valve;
  - an electronic expansion valve;
  - two service valves on the side where the line set connects with flare nuts.

  Remove the top and front panel as layers.
- **Line set:** a smaller liquid line and a larger vapour line, each in black foam insulation, plus the power and control cable and the condensate drain. They are bundled in a line-set cover up the outside wall, through a sleeved hole of about 65 mm in the wall (sloped down to the outside) into the back of the indoor head.
- **Indoor head:** high on the wall. Show:
  - a hinged front panel with filter screens;
  - a curved finned coil;
  - a long crossflow fan (a long drum of small curved blades);
  - a drain pan under the coil;
  - a motorised vane that aims the air.

  The condensate hose runs from the drain pan, sloping down through the same wall hole to the outside.
- **Flows:** refrigerant in the line set, using FLOW refrigerant colours (pink hot gas, violet, light blue for the cold liquid); room air through the head (return in, supply out); outdoor air through the outdoor coil.

## Physics (assumptions in comments; keep them consistent)
- **Zone heat loss:** L = UA x (21 - Tout) in W, where UA is the zone's heat loss in W per degree. This is a control, for example 60 to 200 W/K.
- **Capacity of a cold-climate head**, illustrative:
  - full output about 5.0 kW from +8 C down to -15 C;
  - falling in a straight line to about 3.5 kW at -25 C;
  - shutting off below about -30 C;
  - the inverter can turn down to about 1.0 kW and no lower.
- **COP** as a fraction of the ideal (Carnot): COP = 0.45 x Tc / (Tc - Te), with Tc = 45 C + 273.15 and Te = Tout - 6 C + 273.15. At -10 C that gives about 2.35; at +5 C about 3.1.
- Electricity = heat delivered / COP.
- **When the zone needs less than the minimum 1.0 kW**, the unit cannot turn down further, so it runs and stops (cycles). Model the delivered heat as the zone's need, and flag cycling.
- **Cooling variant:** heat removed from the room, with a COP from the same formula reversed (Tc = Tout + 12 C, Te = 6 C). Condensate in litres per hour = latent heat removed / 0.68 kWh per litre. You must state the latent share as an assumption.

## Controls, readouts, variants, challenge (suggested)
- **Controls:** outdoor temperature (for example -30 to +40 C, step 1) and zone heat loss (W/K).
- **Readouts:** heat moved (kW), COP, electricity (kW).
- **Variants:** "Heating" and "Cooling".
- **Challenge:** the existing heat pump lesson already teaches the cold-day balance point, so do not repeat it. Teach why an oversized unit cycles on mild days. On a mild day, find the warmest outdoor temperature at which this head can still run steadily without cycling for the zone as set. At UA = 120 W/K the answer is about 12 C, because the zone needs at least 1.0 kW. Test one step either side. If the cooling variant cannot do it as set, add narrationByVariant saying what to change.

## Steps (seven or eight)
1. Overview.
2. The outdoor unit gathers heat from cold air.
3. The compressor and line set carry it inside.
4. The indoor head: coil and crossflow fan. This is the layers step: the front panel lifts away.
5. Modulation: why the inverter slows down instead of stopping.
6. What goes wrong:
   - defrost cycles in winter (the outdoor coil frosts; the unit reverses briefly, the fan stops, and meltwater drips, which is why the unit sits up off the ground);
   - snow or ice blocking the coil;
   - a dirty filter;
   - a condensate line that freezes or clogs and drips inside.
7. Cooling and dehumidifying (if not already covered by the variant narration).
8. Try it.

## Must say
Refrigerant work belongs to licensed refrigeration technicians. Keep the outdoor unit clear of snow and ice; never chip ice off the coil.
