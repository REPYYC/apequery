# leak-shutoff: Inside a leak sensor and automatic shutoff

Home link: `{ href: "../model.html#luxury--smart-protect", label: "Comforts" }`

## What to draw (the setting)
A section of the basement and the laundry area beside the mechanical room.

**The water service:**
- The water main comes up through the floor or wall.
- The utility meter, with the house's main shutoff valve beside it.
- After the meter, a motorised ball valve: a small actuator box clamped onto the pipe, turning the valve's stem.
- An inline flow sensor.
- A hub or controller on the wall with a status light.

**Wireless leak sensors** (small pucks on the floor):
- beside the water heater;
- behind the washing machine;
- under the kitchen sink (a cut-away cabinet upstairs, or a basement bar sink);
- beside the sump pit.

**The leak:** a washing-machine supply hose bursts. Water sprays at the hose, then spreads across the floor as a growing thin disc. Drive its radius from the model.

**Shutting off:** when the water reaches a sensor, it sends a signal (show it as a pulse or arc to the hub), and the valve turns closed.

**Layers step:** the actuator cover comes off to show the motor, gearbox and the ball valve's bore turning across the pipe.

**Flows:**
- Cold water in the pipes, in cold-water blue.
- The spreading water on the floor, in a distinct translucent blue.
- The signal, in a non-flow accent such as gold.

## Physics (assumptions in comments; keep them consistent)
- **Leak flow:** a control, in L/min. A burst washer hose on a house service is limited by the service; take about 20 to 45 L/min as typical (illustrative).
- **Spreading water:** a flat disc of uniform depth d = 3 mm (illustrative). Radius r(t) = sqrt(Q x t / (pi x d)).
- **Time until the water reaches a sensor** at distance D: t = pi x d x D^2 / Q.
- **Valve closing time:** about 10 s (illustrative).
- **Water released:** Q x (t + 10 s).
- **Check:** at 20 L/min (0.000333 m3/s):
  - D = 1 m gives t about 28 s and about 13 L released;
  - D = 3 m gives t about 254 s and about 88 L released.
- **Without the valve** (sensors only), water runs until someone comes. Say how long you assume, for example 2 hours, or show it as a bound.

## Controls, readouts, variants, challenge (suggested)
- **Controls:** leak size (L/min) and distance from the leak to the nearest sensor (m, step 0.1).
- **Readouts:** time until a sensor gets wet (s), water released (L), floor area wet (m2).
- **Variants:** "Sensors and shutoff valve" and "Sensors only, no valve".
- **Challenge:** find the farthest a sensor can sit from the washer and still stop a 20 L/min leak before 100 litres escape. Work it out by hand; test one step either side. For the sensors-only variant, add narrationByVariant saying why no placement is enough on its own.

## Steps (seven or eight)
1. Overview.
2. Where water comes in: meter and main shutoff.
3. The automatic valve. This is the layers step: inside the actuator.
4. Sensors where leaks start.
5. A hose bursts: water spreads.
6. Detect, signal, close.
7. What goes wrong and what helps:
   - sensor batteries;
   - a sensor placed where water never reaches;
   - a valve that has not been exercised and sticks;
   - small hidden drips that some systems find by watching the pressure overnight;
   - knowing where the main shutoff is, by hand.
8. Try it.

## Must say
Everyone in the house should know where the main water shutoff is and how to close it. Installing a valve on the main is plumbing work for a licensed plumber; the meter belongs to the water utility.
