# View: fire-safety--garage "The attached garage"
File: `src/model/catalog/x-garage.js`. Push onto `SAFETY` (exported from `catalog/structure.js`; its system id is `fire-safety`).

## Draw
The house model has no garage, so draw one: a single-storey attached garage against one side wall of the house, at grade.
- Check `shell.js` bounds (`X0 X1 Z0 Z1`) and the other views for a clear side.
- Make sure its walls and slab do not clash with anything the house draws, including the house's own windows on that wall (`shell.js` lists them). If a window would open into the garage, choose another side or keep the garage clear of it.
- Keep the garage translucent or cut away, like the house shell, so the inside reads.

Show:
- **The slab,** sloped to the overhead door.
- **The fire separation:** the drywall on the house side wall and the garage ceiling, with taped joints. Fire-rated drywall where there is a room above, if you draw one.
- **The door into the house:** solid or fire-rated, with a self-closer and weatherstripping, a step up into the house, and a gas-proof seal.
- **No supply or return ducts** opening into the garage.
- **A car** as a simple form. Car exhaust (carbon monoxide) is shown building up with the door closed, and blocked from the house by the sealed wall and door. In a what-goes-wrong step, it leaks through a gap.
- **A carbon monoxide alarm** inside the house near the door and on the bedroom level.
- **The overhead door opener** with its two safety eye sensors near the floor.
- **An EV charger** on the wall is optional.
- **Fuel and propane** stored outside, as a note or a small form.

## Teach (five to seven steps)
1. The wall between the garage and the house is a fire separation.
2. The door to the house.
3. Car exhaust and carbon monoxide: never warm up a car with the door closed.
4. No air from the garage into the furnace or ducts.
5. The opener's safety sensors and auto-reverse.
6. What to keep out of the garage.

## Watch
- Holes cut in the garage drywall.
- A door that does not close and latch by itself.
- Ducts or a furnace intake in the garage.
- A dryer vent, or anything else, venting into the garage.
- A CO alarm missing or past its date.
