# bath-fan: Inside a bathroom fan

Home link: `{ href: "../model.html#ventilation--exhaust", label: "Ventilation" }`

## What to draw (the setting)
A section through a top-floor bathroom and the attic above it.

**The bathroom:**
- A shower or tub with an enclosure.
- A vanity and mirror.
- A door with a gap under it (the undercut), so make-up air can come in from the hall.

**The ceiling fan:**
- The grille, the housing with its motor and blower wheel, and a backdraft damper at the duct collar.
- The housing is sealed to the ceiling's air barrier.
- The grille and housing come away as the layers step.

**The duct:**
- An insulated 100 mm duct runs through the attic over the insulation.
- It slopes slightly down toward the outlet, so condensation drains out and not back into the fan.
- It has one or two elbows.
- It ends at a roof cap or wall hood with a damper. It must never end at the soffit or in the attic.
- Every duct end must sit in a collar.

**The switch:** a timer or humidity-sensing switch on the wall.

**Flows:**
- Moist shower air, in the stale-air tan, rising to the fan and out the duct.
- Make-up air, in the return-air violet-blue, coming in under the door.

**What goes wrong:** a detail of a disconnected duct dumping moist air into the attic, where it frosts on the sheathing. Show this in the what-goes-wrong step only.

## Physics (assumptions in comments; keep them consistent)
- **Fan curve** (illustrative, a straight line): Q = Q0 x (1 - P / Pmax), with Q0 = 35 L/s free air and Pmax = 100 Pa.
- **Duct pressure:** P = k x Leq x Q^2, with k = 0.00762 Pa per m per (L/s)^2. Leq is the equivalent duct length: the straight length plus about 3 m per elbow, plus the cap (illustrative).
- **Solve for airflow** with the quadratic:

  Q = (-B + sqrt(B^2 + 4 A Pmax)) / (2 A), where A = k x Leq and B = Pmax / Q0.

  Check: Leq = 6 m gives about 25 L/s; 12 m gives about 20.9; 20 m gives about 17.9.
- **Clearing the steam:**
  - the bathroom is 12 m3;
  - after a shower the air holds about 21.8 g/m3 of water vapour;
  - the hall air holds about 7.3 g/m3 (40 per cent at 21 C);
  - the target is about 11 g/m3 (60 per cent at 21 C).

  The excess decays with time constant tau = V / Q, so the time to the target is tau x ln((21.8 - 7.3) / (11 - 7.3)), which is 1.366 tau. Check: at 25 L/s that is about 10.9 minutes.

## Controls, readouts, variants, challenge (suggested)
- **Controls:** equivalent duct length (m) and fan run time after the shower (minutes). Or choose a second control that works better, for example the number of elbows.
- **Readouts:** airflow (L/s), air changes per hour, minutes to clear the steam.
- **Variants:** two that change the physics. For example:
  - "Insulated duct to a roof cap", against "Uninsulated duct in a cold attic", where moisture condenses in the duct. Model this only if you can state it simply.
  - A quieter fan with a flatter curve.
- **Challenge:** find the longest equivalent duct run that still clears the steam within 12 minutes. Work it out by hand; test one step either side.

## Steps (seven or eight)
1. Overview.
2. Steam rises: where the moisture goes.
3. The fan and its damper. This is the layers step.
4. The duct through the attic.
5. Out the roof cap; make-up air under the door.
6. Duct length and elbows cut the airflow.
7. What goes wrong:
   - a duct that comes loose or ends in the attic;
   - frost and attic rain;
   - mould on the bathroom ceiling;
   - a fan run for only a minute or two;
   - a noisy fan nobody uses;
   - a lint-clogged grille.
8. Try it.

## Must say
Fan and duct wiring belongs to an electrician; work in an attic is cramped and hot or cold, with insulation that should not be disturbed without protection. This lesson is not a repair guide.
