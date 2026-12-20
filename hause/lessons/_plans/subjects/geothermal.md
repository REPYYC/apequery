# geothermal: Inside a ground-source heat pump

Home link: `{ href: "../model.html#heating--geothermal", label: "Heating" }`

## What to draw (the setting)
A section through the yard and the basement.

**Outside, in the soil:**
- The ground loop of plastic pipe, shaded soil layers, and a note that depths are squeezed to fit.
- Vertical variant: two or three boreholes, each with a U-bend of pipe at the bottom, sealed with grout.
- Horizontal variant: trenches about 2 m deep, below the frost, with loops of pipe laid in them.
- The two header pipes (supply and return) run to the house and enter the basement through the foundation wall in sealed sleeves.

**Inside the basement:**
- A flow centre: one or two small circulating pumps that push the water and antifreeze mix around the loop.
- The heat pump cabinet (water to air). Remove the front panel as the layers step. Inside it, draw:
  - a coaxial (pipe-in-pipe) heat exchanger where loop water gives its heat to the refrigerant;
  - the compressor;
  - a reversing valve;
  - an expansion valve;
  - the air coil;
  - the blower.
- The supply plenum and duct going up, and the return duct coming in.
- Optional: a desuperheater line to the water heater. If drawn, it must end in fittings.

**Flows:**
- Loop fluid: cold water blue going out to the ground, and warmer water coming back. Use a distinct colour for loop fluid if blue and amber would clash with other meanings.
- Refrigerant: FLOW pink, violet and light blue.
- House air: return violet-blue, supply orange.

## Physics (assumptions in comments; keep them consistent)
- **Ground temperature at depth:** about 7 C in Calgary for vertical bores. For a horizontal loop at 2 m in late winter, about 2 C. These are illustrative.
- **Loop conductance per metre of loop length:** k, about 4 W per metre per degree for vertical bores. Choose a horizontal value that is lower and realistic per metre of trench, and state it.
- **Heat taken from the ground:** Qg = Q x (1 - 1/COP). Q is the house heat load.
- **Loop water temperature:** EWT = Tground - Qg / (k x L). L is the loop length.
- **COP:** COP = 0.5 x Tc / (Tc - Te), with Tc = 45 C + 273.15 and Te = EWT - 5 C + 273.15.
- **Closed form.** These depend on each other, but there is a closed form. Let x = 1/COP and D = Q / (k x L) in kelvin. Then:

  x = (Tc - Tg' + D) / (0.5 x Tc + D), with Tg' = Tground - 5 + 273.15.

  Check: Q = 9000 W, k = 4, L = 150 m gives COP about 3.0 and EWT about -3.0 C. L = 200 m gives COP about 3.14 and EWT about -0.7 C.
- Electricity = Q x x.

## Controls, readouts, variants, challenge (suggested)
- **Controls:** house heat load (kW) and loop length (m, a wide range with step 10, so both variants can reach the answer).
- **Readouts:** loop water temperature (C), COP, electricity (kW).
- **Variants:** "Vertical bores" and "Horizontal loop". The horizontal loop needs far more pipe and yard for the same house.
- **Challenge:** find the shortest loop that keeps the water coming back from the ground at or above -1 C at this load. -1 C is an illustrative design limit; put it in its own illustrative claim. With the numbers above, vertical at 9 kW gives 200 m (190 m fails). Check that the horizontal variant can also reach its answer within the slider range, or add narrationByVariant.

## Steps (seven or eight)
1. Overview.
2. The ground stays mild all winter.
3. The loop and the flow centre.
4. Inside the heat pump. This is the layers step: the cabinet front comes off.
5. Into the ducts.
6. Why loop length matters.
7. What goes wrong:
   - a loop that is too short runs colder every winter and the COP falls;
   - air in the loop, or low pressure, makes pumps noisy;
   - a dirty air filter;
   - the electric backup heat coming on a lot.
8. Try it.

## Must say
Refrigerant work belongs to licensed refrigeration technicians. Drilling and loop work need a licensed driller and the permits the province asks for. Do not dig near the loop without knowing where it runs.
