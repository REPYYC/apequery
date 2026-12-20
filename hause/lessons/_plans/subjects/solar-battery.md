# solar-battery: Inside solar panels and a home battery

Home link: `{ href: "../model.html#electrical--solar-battery", label: "Electrical" }`

## What to draw (the setting)
A slice of the house from the roof down to the garage or basement wall, with the outside wall.

**Roof:**
- Rafters, sheathing and shingles, shaded as a section.
- Flashed roof attachments lagged into the rafters, with rails across them.
- A row of solar modules: dark cells under glass in an aluminium frame. Remove one module as the layers step to show the cells, the bypass diodes in the junction box, and the rapid shutdown device clipped to the rail under it.
- DC wiring in conduit, from the array down through the attic or along the outside wall.

**On the garage wall:**
- The inverter: DC in, AC out.
- A battery cabinet.
- A backup switch or gateway that opens the connection to the grid during an outage.
- The main panel.

**Outside:** the two-way utility meter on the wall.

**Flows:**
- Solar DC (choose a local warm colour).
- AC to the house loads.
- Battery charge and discharge.
- Grid import and export.

Pick distinct local colours that read in both themes, and keep each flow inside a drawn conductor or conduit.

## Physics (assumptions in comments; keep them consistent)
- **Array:** 20 modules of 400 W = 8.0 kW DC. Irradiance G is a control, 0 to 1000 W/m2.
- **Cell temperature:** Tcell = 20 C + G x 25 / 800, with an assumed 20 C air and a nominal operating cell temperature of 45 C.
- **DC output:** 8.0 x G/1000 x (1 - 0.0035 x (Tcell - 25)).
- **AC output:** DC x 0.96 (inverter efficiency).
- Check: at G = 1000, Tcell = 51.25 C and AC is about 6.97 kW.
- **House load:** a control, in kW.
- **Battery:** 10 kWh usable. It charges or discharges at up to 5 kW.
- **Grid up:**
  - if solar covers the load, the surplus charges the battery up to its limit and the rest goes to the grid;
  - if solar falls short, the battery covers the gap up to its limit and the grid covers the rest.

  State the assumption that the battery starts full (or say which state of charge).
- **Power outage:**
  - the backup switch opens and the house runs on solar and the battery alone;
  - solar beyond what the loads and the battery can take is turned down;
  - if the load exceeds solar plus 5 kW, the system cannot carry it;
  - backup time in hours = 10 kWh / (load - solar) when the load exceeds solar. If the battery is not draining, show the readout as a bound, for example "over 24 h", never as a plain number.

  Without a battery, a grid-tied inverter must shut off in an outage (anti-islanding), so a solar-only house goes dark too. Say this in the narration.

## Controls, readouts, variants, challenge (suggested)
- **Controls:** sunlight G (W/m2) and house load (kW, step 0.05).
- **Readouts:** solar output (kW), battery (kW, charging or discharging), backup time (h). Or replace backup time with grid (kW) if you make the variants work better that way.
- **Variants:** "Grid up" and "Power outage".
- **Challenge:** in an outage at night, with sunlight 0, set the house load so the battery lasts a 12 hour night. Load must be at or below 10/12 = 0.833 kW, so 0.80 passes and 0.85 fails. That means running only the essentials: the furnace fan, the fridge, the sump pump and some lights.

## Steps (seven or eight)
1. Overview.
2. Light into electricity: the cells.
3. Down from the roof: DC wiring and rapid shutdown.
4. The inverter and the panel.
5. The battery and the backup switch.
6. When the grid goes down.
7. What goes wrong:
   - snow sliding or sitting on the panels in winter;
   - one shaded module pulling down a string, which bypass diodes limit;
   - hail;
   - a battery in a cold garage that cannot charge below freezing unless it heats itself;
   - why a solar-only system goes dark in an outage.
8. Try it.

## Must say
Panels make DC electricity whenever light falls on them. Rapid shutdown lowers the voltage on the roof, but the inverter and the battery still hold energy. Only electricians and qualified solar installers work on these systems.
