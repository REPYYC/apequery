# electrical-panel: Inside an electrical panel

Home link: `{ href: "../model.html#electrical--grid", label: "Electrical" }`

## What to draw (the setting)
A slice of an exterior basement wall (concrete foundation with the wood-framed wall above, siding outside, drywall inside), with:
- Outside: the utility service arriving (an underground service cable rising in conduit up the outside wall is typical for newer Calgary homes; you may also hint an overhead mast in the narration), the meter base and the round meter.
- Through the wall: the service conductors in conduit or a sleeve with a sealed fitting, into the top of the panel inside.
- Inside, on a plywood backboard: the panel. Steel box, with the dead front cover as its own layer (shown in the overview, gone in the layers step). Main breaker at the top (two-pole). Two hot bus bars, each fed from one leg of the service, with alternating stabs so a single-pole breaker takes one leg (120 V) and a two-pole breaker takes both (240 V). A neutral bar and a ground bar, bonded together in this main panel only. A grounding conductor runs out to a ground rod in the soil or to the water pipe; draw the rod in the soil section.
- Branch breakers:
  - a 15 A arc-fault breaker for a bedroom outlet circuit;
  - a 20 A breaker for a kitchen counter circuit;
  - a two-pole 40 A breaker for a 240 V load such as a range or an EV charger.
- Plastic-sheathed cables leave through clamps in knockouts. One 15 A circuit runs up the wall to an outlet with a plug and an appliance (a kettle or space heater shape). Show the hot conductor going out and the neutral coming back as two different coloured current ribbons. Use local colours, because FLOW has none for electricity. Pick ones that read in both themes, for example warm amber for the hot going out and pale blue for the neutral returning. The bare ground wire carries no current in normal use, so draw no ribbon on it. When the cable is overloaded, let it glow warmer, driven by the model.

## Physics (state every number as an assumption in comments; check they agree)
- The circuit runs at 120 V.
- **Branch circuit current:** I = P / 120.
- **Heat in the cable:** 14 AWG copper has about 8.3 milliohm per metre per conductor. Two conductors carry current, so the heat per metre of cable is 2 x I^2 x 0.0083 W/m. At 12 A that is about 2.4 W/m; at 25 A it is about 10.4 W/m.
- **Breaker behaviour** (illustrative, thermal and magnetic):
  - at or under its rating it holds;
  - Canadian practice limits a load that runs for hours to 80 per cent of the breaker rating (12 A on a 15 A breaker, 1440 W at 120 V);
  - above its rating it trips after a delay that gets shorter as the overload grows (minutes at a modest overload, seconds at double);
  - a short circuit trips it at once, magnetically.

  Treat the trip times as illustrative. Do not quote a standard's table as if pinned to a source.
- **Service:** the service rating is 200 A at 240 V in the newer house and 100 A in the older house. Service use in per cent = house load W / (240 x rating) x 100. State the assumption that the loads are balanced across the two legs.

## Controls, readouts, variants, challenge (suggested; you may improve them if the result is consistent)
- **Controls:**
  - load plugged into the 15 A circuit, in W (for example 0 to 3000, step 60, so 1440 is reachable);
  - the rest of the house, in kW.
- **Readouts:** circuit current (A), heat in the cable (W per metre), service in use (per cent).
- **Variants:** "Newer house, 200 A service" and "Older house, 100 A service". The same rest-of-house load uses twice the share of the older service, which is why an EV charger or a heat pump can call for a load calculation or an upgrade.
- **Challenge:** a homeowner keeps tripping this breaker with a kettle and a heater on one circuit. Find the most this circuit can carry for hours, 80 per cent of the breaker, and set the load there. Make the check a band from 1400 up to and including 1440 W, or the exact slider value, so it has one clear answer. Test one step either side.

## Steps (seven or eight; this order works)
1. Overview.
2. Power arrives: meter and service.
3. Main breaker and bus bars. This is the layers step: the dead front comes off.
4. A branch circuit out and back.
5. Overload: the cable heats and the breaker's thermal trip.
6. Faults: short circuit; ground fault and the GFCI outlet near water; arc fault and the AFCI breaker.
7. What goes wrong: a breaker that trips again and again; a warm or buzzing breaker; scorch marks; a full panel with doubled-up wires; older aluminum branch wiring; a 100 A service asked to carry an EV charger.
8. Try it.

## Must say (limits and safety)
Never remove the panel's cover. The wires from the meter and the lugs on top of the main breaker stay live even with the main breaker off. Only a licensed electrician works inside a panel, and most changes need a permit.
