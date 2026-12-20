# generator: Inside a standby generator

Home link: `{ href: "../model.html#electrical--generator", label: "Electrical" }`

## What to draw (the setting)
A slice of the side yard and the outside wall, with the basement or garage inside.

**Outside:**
- A standby generator on a pad, set out from the wall, away from windows, doors and air intakes.
- The enclosure's lid and one side are the layers step. Inside, draw:
  - an engine;
  - an alternator on the same shaft;
  - a controller with a small display;
  - a 12 V starting battery;
  - air intake louvres;
  - a muffler with the exhaust outlet pointing away from the house.
- The gas meter on the same wall, with a branch line to the generator. The branch has its own shutoff valve, a sediment trap, and a short flexible connector into the enclosure.
- The utility meter.

**Through the wall:**
- The generator's power cable in conduit, through a sealed fitting, to an automatic transfer switch beside the main panel.
- The utility feed also enters the transfer switch. Inside it, draw two sets of contacts, a utility side and a generator side, that can never both be closed. This is the break-before-make interlock.
- The transfer switch feeds the main panel.

**Flows:**
- Gas: a local colour, or the FLOW colour the gas fireplace lesson uses. Check it.
- Utility power and generator power: two distinct local colours.
- Exhaust: hot exhaust red fading, but it must stay visible until it leaves the scene.

## Physics (assumptions in comments; keep them consistent)
- **Rating:** a generator rated about 20 kW on natural gas. This is a common size, not a product.
- **Gas energy:** about 37.5 MJ per cubic metre, which is about 10.4 kWh per cubic metre.
- **Fuel use:** a straight line, illustrative. Fuel power in kW = 12 + 3.4 x load kW. That gives about 1.15 m3/h idling and about 7.7 m3/h at 20 kW (25 per cent efficiency at full load). You may choose better-justified numbers, but keep them consistent.
- **Motor starting:**
  - a central air conditioner or heat pump compressor draws several times its running power for a moment when it starts;
  - model a start surge (for example 3 times a 3.5 kW running load) that must fit within a short-term surge capacity of the generator (for example 1.5 times its rating);
  - otherwise the voltage sags and the start fails or the generator's breaker trips.

  All of these are illustrative.
- **Load management:** an optional load-shed module turns off a big load (the air conditioner or an EV charger) when the generator is near its limit. You may use it as a variant.

## Controls, readouts, variants, challenge (suggested)
- **Controls:** running household load (kW) and generator size (kW, step 2).
- **Readouts:** generator load (per cent of rating), gas use (m3/h), and starting headroom (kW) or voltage dip.
- **Variants:** "Whole house" (the transfer switch at the service, all loads) and "Essential circuits" (a smaller subpanel: furnace fan, fridge, sump pump, some lights).
- **Challenge:** pick the smallest generator that can carry this running load and still start the air conditioner. The answer must be a single slider value with a hand calculation. Do not open with it met.

## Steps (seven or eight)
1. Overview.
2. The grid goes down: the transfer switch senses it.
3. The engine starts on natural gas.
4. Inside the enclosure. This is the layers step.
5. Power through the transfer switch to the panel.
6. The grid returns: switching back and cool-down; the weekly self-test run.
7. What goes wrong:
   - a dead starting battery;
   - snow drifting over the intake or exhaust;
   - overload when the air conditioner starts;
   - low oil.

   Also say why the exhaust must stay clear of windows, and why carbon monoxide alarms matter.
8. Try it.

## Must say
- The transfer switch keeps the generator from feeding power back into the street lines, where it could kill a line worker.
- Never plug a portable generator into a house outlet, and never run one in a garage or near a window.
- Generator and transfer switch installation needs a licensed electrician and gas fitter, and permits.
