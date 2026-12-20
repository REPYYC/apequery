# central-ac: Inside a central air conditioner

Home link: `{ href: "../model.html#cooling--central-ac", label: "Cooling" }`

## What to draw (the setting)
A section through the side yard, the outside wall and the basement mechanical room, with the duct trunk rising to the main floor.

**Outdoor condensing unit:** on a pad beside the house, with an electrical disconnect box on the wall beside it. Draw:
- a fan grille on top, with the fan blowing up and out;
- a condenser coil wrapping three or four sides, with fins as merged geometry;
- the compressor inside;
- two service valves where the line set connects.

Remove the top and one side as the layers step.

**Line set:** through a sealed hole in the wall. The larger suction line is insulated; the smaller liquid line is bare. It runs to the indoor coil.

**Indoor coil:** an A-shaped coil in a cased box sitting on top of the furnace. Draw it cut open, with:
- an expansion device at its inlet;
- a drain pan under it;
- a condensate line with a trap running to a floor drain or a small pump.

**Furnace:** the furnace's blower pushes return air through the filter and the coil, then up the supply trunk to the rooms.

**Thermostat:** on the main floor wall.

**Flows:**
- Refrigerant: FLOW pink hot gas to the outdoor coil, warm liquid back, light blue cold liquid and gas in the indoor coil.
- Air: return air violet-blue in, cooled air light blue out of the coil into the supply.
- Outdoor air through the condenser: mint in, and the hot air leaving the top in a warm tint.
- Condensate: drain colour.

## Physics (assumptions in comments; keep them consistent)
- **Rated capacity:** about 10.5 kW (3 tons) at 35 C outdoors.
  - Capacity falls about 1 per cent per degree above 35 C and rises a little below it (illustrative).
- **Design airflow:** about 190 L/s per 3.5 kW, so about 570 L/s here (the common rule of 400 cubic feet per minute per ton, in metric).
- **Sensible cooling:** 1.21 x airflow (L/s) x (return temp - supply temp) in W. With 24 C return air and a 70 per cent sensible share, the supply air is about 13 C at full airflow.
- **Coil temperature:**
  - as airflow falls (a dirty filter, closed registers), less heat reaches the coil, so it runs colder;
  - model the coil surface temperature falling as airflow drops, with a clear, hand-checkable formula. For example, coil temperature = supply temperature minus a fixed approach, with the supply temperature from the sensible equation at the reduced airflow and a capacity that falls more slowly than airflow (state the exponent);
  - below 0 C the coil starts to ice, and ice blocks more air: say so.
- **Low refrigerant charge** (a leak): lowers the coil temperature and the capacity (illustrative factor).
- **House heat gain:** a load that rises with outdoor temperature. When capacity falls below it, the house warms through the afternoon.

## Controls, readouts, variants, challenge (suggested)
- **Controls:** outdoor temperature (C) and airflow (per cent of design, for example 40 to 110, step 5).
- **Readouts:** cooling delivered (kW), supply air temperature (C), coil temperature (C).
- **Variants:** "Full refrigerant charge" and "Low on refrigerant".
- **Challenge:** a homeowner's air conditioner blows weak and the coil keeps icing. Find the lowest airflow the coil can take on a 30 C day before its surface drops below 0 C. Test one step either side. Make sure the low-charge variant has narration that is true, for example that it ices sooner.

## Steps (seven or eight)
1. Overview.
2. Heat picked up indoors: the coil on the furnace.
3. The refrigerant loop and the compressor.
4. Heat dumped outdoors. This is the layers step: the condenser's top comes off.
5. Drying the air: condensate.
6. Airflow matters.
7. What goes wrong:
   - a dirty filter or a blocked coil;
   - an iced coil;
   - a clogged condensate line that drips or trips a float switch;
   - a dirty outdoor coil on a hot day;
   - a refrigerant leak;
   - an upstairs that stays hot.
8. Try it.

## Must say
Refrigerant work belongs to licensed refrigeration technicians; refrigerant must not be vented. Turn the system off at the thermostat if the coil is iced and let it thaw before running it again; have a technician find the cause.
