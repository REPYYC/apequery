// Guides: a question answered by walking through steps that belong to several systems. Three groups: "how" (how-to),
// "wrong" (something is wrong: likely causes, most common first) and "age" (what to expect from a house of an era). Each stop names a system,
// a type and one of its steps (by the step's title), plus a line on why this stop is in this guide.
// tag (troubleshooters only): "check" something to look at yourself, "pro" a job for a tradesperson, "now" act at once
import { DIY_GUIDES } from "./guides-diy.js";
const stop = (sys, v, t, why, tag) => ({ sys, v, t, why, tag });

export const GUIDES = [
  {
    id: "moved-in", name: "Just moved in: eight things to find", time: "8 stops", group: "how",
    icon: "M15 7a4 4 0 1 1-3.9 4.9L4 19v2h3v-2h2v-2h2l1.1-1.1A4 4 0 0 1 15 7zM16 9h.01",
    blurb: "The handful of valves, switches and access points that every later repair or emergency starts from. Find each one in your own house this week, while nothing is wrong.",
    stops: [
      stop("water-supply", "branch", "The main shut-off and the meter", "First, because a burst pipe puts out a bathtub of water every few minutes. Turn the valve once so you know it moves."),
      stop("gas", "gas", "The regulator and the meter", "The valve on the pipe beside the meter shuts off gas to the whole house. Note which way the handle sits now: along the pipe means open."),
      stop("electrical", "grid", "The main breaker and the panel", "The main breaker turns everything off at once. Check the breakers are labelled, and fix the labels if they are not."),
      stop("heating", "furnace-he", "Return air comes back through the filter", "Find the filter slot, read the size printed on the filter's edge, and write the date on a new one."),
      stop("drains", "gravity", "The cleanout and the lateral", "The cleanout is a capped pipe in the basement floor. It is where a blocked sewer line gets cleared, so do not build or tile over it."),
      stop("drainage", "rain", "The sump pump lifts it out", "If the house has a sump pit, lift the lid, find the float, and pour in a bucket of water to see the pump start."),
      stop("roof", "vented", "Insulation lies on the attic floor", "Find the attic hatch and look once with a flashlight. You are checking for even insulation and no dark stains on the wood."),
      stop("radon", "unmitigated", "Only a test tells you", "A new house to you is an untested house. Start a long-term radon test in your first heating season.")
    ]
  },
  {
    id: "emergency", name: "In an emergency: what to shut off", time: "5 stops", group: "how",
    icon: "M12 3 2 20h20zM12 9v5M12 17h.01",
    blurb: "Four things can go wrong fast in a house: water, gas, electricity and sewage. For each one there is a single action that stops it getting worse while you wait for help.",
    stops: [
      stop("water-supply", "branch", "The main shut-off and the meter", "A burst pipe or a failed fitting: close this valve, then open a tap at the lowest point of the house to drain what is left in the lines."),
      stop("gas", "gas", "If you smell gas", "Do not look for the leak. Get everyone out, leave the door open behind you, and call from outside."),
      stop("electrical", "grid", "The main breaker and the panel", "Sparks, a burning smell or water near wiring: switch off the main breaker, but only if you can reach the panel while standing on a dry floor."),
      stop("drains", "backwater", "Wait before you use water", "Sewage coming up a floor drain: stop running water anywhere in the house. Every flush and every tap adds to it."),
      stop("fire-safety", "alarms", "Two ways out of every bedroom", "A fire: nothing in the house is worth going back for. Get out by the nearest route, close doors behind you, and call from the meeting place.")
    ]
  },
  {
    id: "cold-room", name: "Why is one room always cold?", time: "6 stops", group: "how",
    icon: "M10 4a2 2 0 0 1 4 0v9.5a4 4 0 1 1-4 0zM12 9v8",
    blurb: "A cold room is either not getting enough heat or losing it too fast. Work through the delivery side first, because those fixes are cheap, then the losses.",
    stops: [
      stop("heating", "furnace-he", "The blower sends warm air to every room", "Rooms at the end of a long duct run get the least air. Hold a tissue over the register: weak flow points to the ducts, not the furnace."),
      stop("heating", "furnace-he", "Return air comes back through the filter", "Air cannot be pushed into a room unless air can leave it. A closed door with no gap under it, or a clogged filter, chokes the whole loop."),
      stop("envelope", "original", "Windows and doors", "A room with more window, or older windows, loses more. Feel around the frame on a windy day for moving air."),
      stop("envelope", "original", "The basement and the rim joist", "Rooms over a garage or at the edge of the house sit above the leakiest band in the building."),
      stop("envelope", "original", "Air leaks and the stack effect", "Cold air is pulled in low and at the windward side. That is why the cold room is so often a ground-floor corner."),
      stop("roof", "vented", "Insulation lies on the attic floor", "For an upstairs room, look above it. Thin or missing insulation over one room is common where it was disturbed for wiring or a fan.")
    ]
  },
  {
    id: "before-winter", name: "Before winter: an autumn check", time: "7 stops", group: "how",
    icon: "M12 2v20M4.2 6.5l15.6 11M19.8 6.5 4.2 17.5",
    blurb: "An hour or two in October that prevents the most common January service calls.",
    stops: [
      stop("heating", "furnace-he", "Return air comes back through the filter", "Put in a fresh filter and book the annual service before the first cold snap, when everyone else calls."),
      stop("heating", "furnace-he", "Cool exhaust leaves through the wall", "Find where the furnace's plastic pipes leave the house, and make sure nothing will drift over or grow in front of them."),
      stop("water-supply", "branch", "Outdoor taps need a frost-free valve", "Disconnect every hose. A hose left on is the usual reason an outdoor tap splits inside the wall."),
      stop("drainage", "rain", "The roof collects it, the eavestroughs catch it", "Clear the eavestroughs after the leaves are down, so meltwater has somewhere to go on the first warm day."),
      stop("roof", "ice-dam", "Warm air leaks into the attic", "Sealing the attic hatch and the gaps around ceiling fixtures now is what prevents ice at the eaves later."),
      stop("ventilation", "hrv", "The core trades heat, not air", "Rinse the ventilator's filters and check the two outdoor hoods are clear. It works hardest in winter."),
      stop("gas", "gas", "If you smell gas", "Test the carbon monoxide alarms on every level. The heating season is when they matter.")
    ]
  },
  {
    id: "storm", name: "Before a big storm or the spring melt", time: "6 stops", group: "how",
    icon: "M7 14a4 4 0 1 1 1.2-7.8A5 5 0 0 1 18 8a3 3 0 0 1 0 6M8 18v2M12 17v3M16 18v2",
    blurb: "Water gets into basements by a short list of routes. Each one has a check you can do the day before.",
    stops: [
      stop("drainage", "rain", "Downspouts carry it away from the wall", "Walk the house and confirm every downspout has its extension attached and pointing downhill."),
      stop("drainage", "rain", "The ground slopes away from the house", "Look for low spots against the foundation where water will pond, especially under decks and beside steps."),
      stop("drainage", "rain", "The sump pump lifts it out", "Pour in a bucket and watch the pump run and the pit empty. Then go outside and check water actually comes out of the discharge."),
      stop("drainage", "rain", "When it fails", "Storms take the power out. If the pump is all that keeps the basement dry, a backup is not optional."),
      stop("drains", "backwater", "The flap closes", "If you have a backwater valve, open the lid and check the flap swings freely. If you do not have one, this is the day you will wish you did."),
      stop("drains", "backwater", "Wait before you use water", "During the worst of it, hold off on laundry, showers and the dishwasher.")
    ]
  },
  {
    id: "older-home", name: "Buying an older home: what to look at", time: "9 stops", group: "how",
    icon: "M3 11 12 4l9 7M5 10v10h14V10M9 20v-6h6v6",
    blurb: "A general inspection looks at everything briefly. These are the parts of a house built before about 1990 where a closer look, sometimes by a specialist, changes what the house is worth.",
    stops: [
      stop("electrical", "grid", "The main breaker and the panel", "Read the number on the main breaker. A 60 or 100 amp service limits what you can add, and some insurers will not cover fuses."),
      stop("electrical", "grid", "Three layers of protection", "Ask about aluminum wiring in houses from the late 1960s and 1970s, and look for outlets with no ground pin."),
      stop("drains", "gravity", "The cleanout and the lateral", "A camera inspection of the sewer line is cheap compared with replacing it. Clay pipe and mature trees are the combination to check."),
      stop("water-supply", "branch", "The cold trunk feeds every fixture", "Look at the pipes in the basement ceiling. Grey plastic stamped PB is polybutylene, which insurers ask about."),
      stop("heating", "furnace-mid", "One heat exchanger, hot exhaust", "A furnace with a metal flue pipe is an older, mid-efficiency unit. Find its age on the rating plate and budget accordingly."),
      stop("hot-water", "tank-gas", "Two safety parts", "The tank's age is in its serial number. Past ten years it is living on borrowed time."),
      stop("roof", "ice-dam", "Frost under the roof deck", "In the attic, dark staining on the underside of the roof boards is the record of past winters' moisture."),
      stop("structure", "load-path", "The beam and posts hold up the middle", "In the basement, look along the main beam for sag, and at each post for rust, shims or signs it has been moved."),
      stop("radon", "unmitigated", "Only a test tells you", "A short test during a sale tells you little. Plan to do a long-term test as soon as you move in, and budget for mitigation in case.")
    ]
  },
  {
    id: "go-electric", name: "Going electric: what changes in the house", time: "7 stops", group: "how",
    icon: "M13 2 5 13h6l-1 9 9-12h-6z",
    blurb: "Replacing gas equipment with electric touches more than the equipment. Looked at as a whole, the order of work becomes clear.",
    stops: [
      stop("envelope", "upgraded", "What changed, and what did not", "Start with the shell. Every unit of heat the house stops losing is one the new system does not have to be sized for."),
      stop("heating", "heat-pump", "The outdoor coil absorbs heat", "The heat pump replaces the furnace's burner. It needs a place outdoors that stays clear of snow and is not under a bedroom window."),
      stop("heating", "heat-pump", "Defrost and backup heat", "In a cold climate, decide what covers the coldest nights: electric elements, or keeping a gas furnace as a hybrid."),
      stop("electrical", "grid", "240 volt circuits: the big loads", "Each new electric appliance is a new large circuit. Add them up before you start, because the panel is usually the limit."),
      stop("hot-water", "hpwh", "A fan pulls room air across a cold coil", "A heat pump water heater needs room around it and a drain nearby. It also cools the room it is in."),
      stop("electrical", "solar", "The house uses solar first", "More electric load is what makes solar pay. Size the array after you know what the house will draw."),
      stop("ventilation", "hrv", "Fresh air is spread through the ducts", "A tighter, all-electric house has no flue pulling air through it any more. Planned ventilation takes over that job.")
    ]
  },
  {
    id: "water-journey", name: "Follow a drop of water through the house", time: "8 stops", group: "how",
    icon: "M12 3c3 4.5 6 7.5 6 11a6 6 0 0 1-12 0c0-3.5 3-6.5 6-11z",
    blurb: "From the street main to the city sewer, in the order the water travels. The clearest way to see how supply and drainage are two separate systems that only meet at the fixture.",
    stops: [
      stop("water-supply", "branch", "A service line from the street", "It starts under pressure, in a pipe buried below the frost."),
      stop("water-supply", "branch", "The main shut-off and the meter", "Everything the house uses passes this one valve and this one meter."),
      stop("hot-water", "tank-gas", "Cold water enters at the bottom", "Some of it turns off to be heated."),
      stop("hot-water", "tank-gas", "Hot water leaves from the top", "It is pushed to the tap by the same street pressure. Nothing in the house pumps it."),
      stop("drains", "gravity", "Every fixture has a trap", "At the drain the pressure ends. From here on it is gravity only, and the trap is the boundary."),
      stop("drains", "gravity", "Vents let air in behind the water", "As it falls, air has to follow it in from the roof."),
      stop("drains", "gravity", "The stack and the building drain", "It drops down the stack and runs under the basement floor."),
      stop("drains", "gravity", "The cleanout and the lateral", "And leaves through the lateral to the city main.")
    ]
  },
  {
    id: "open-plan", name: "Thinking of removing a wall", time: "6 stops", group: "how",
    icon: "M3 21h18M5 21V10l7-6 7 6v11M9 21v-6h6v6M5 13h14",
    blurb: "Before the sledgehammer: what the wall is holding up, what is running through it, and where the weight goes once it is gone.",
    stops: [
      stop("structure", "load-path", "Which walls are holding something up", "Start by working out whether it is a bearing wall. In this house the wall down the middle of the main floor is."),
      stop("structure", "load-path", "Floor joists span from wall to beam", "Look at which way the joists run. A wall that crosses them is probably carrying them."),
      stop("structure", "open-wall", "A beam takes over from the studs", "A bearing wall can still come out. Its job passes to a beam that an engineer sizes."),
      stop("structure", "open-wall", "Follow it all the way down", "The step people miss: the two ends of the new beam need something solid under them all the way to the footing."),
      stop("heating", "furnace-he", "The blower sends warm air to every room", "Central walls carry the ducts between floors. Turn on the air layer and see what passes through the wall you want gone."),
      stop("electrical", "grid", "120 volt circuits: lights and plugs", "Wiring is the easy one to move, but every switch and outlet in that wall needs a new home.")
    ]
  },

  /* ---------------- more how-to ---------------- */
  {
    id: "basement", name: "Finishing the basement, or adding a suite", time: "8 stops", group: "how",
    icon: "M3 21h18M5 21V10l7-6 7 6v11M9 21v-6h6v6",
    blurb: "A basement is the cheapest new floor space a house has, and the place where the most systems meet. These are the things to settle before the first stud goes up, because each one is far harder to fix behind finished walls.",
    stops: [
      stop("drainage", "wet-basement", "Up at the floor-wall joint", "Deal with water first. Live through a spring melt and a heavy rain with the basement bare, and fix whatever shows up before you cover it."),
      stop("radon", "unmitigated", "Only a test tells you", "Test before you finish. A mitigation pipe is easy to run through an open basement and awkward through a finished one."),
      stop("fire-safety", "alarms", "Two ways out of every bedroom", "A basement bedroom needs a window an adult can climb out of. Enlarging one means cutting concrete, so it is decided at the start."),
      stop("structure", "load-path", "The beam and posts hold up the middle", "The posts are holding the house up. Plan the rooms around them: moving one is an engineering job."),
      stop("drains", "backwater", "The flap closes", "A new bathroom below street level is the first place a sewer backup comes out. Fit a backwater valve while the floor is open."),
      stop("heating", "furnace-he", "The blower sends warm air to every room", "Basement rooms need their own supply registers and a path for air to return. Keep the furnace and water heater reachable, with clear space in front."),
      stop("electrical", "grid", "240 volt circuits: the big loads", "A suite with its own range and laundry can use up what is left on the panel. Have the load worked out before the layout is fixed."),
      stop("ventilation", "hrv", "Fresh air is spread through the ducts", "A finished, occupied basement needs fresh air and a bathroom fan that vents outdoors.")
    ]
  },
  {
    id: "going-away", name: "Leaving the house empty in winter", time: "6 stops", group: "how",
    icon: "M12 2v20M4.2 6.5l15.6 11M19.8 6.5 4.2 17.5",
    blurb: "A house left alone in a cold snap fails in a few predictable ways. Half an hour before you leave removes most of the risk.",
    stops: [
      stop("heating", "furnace-he", "The thermostat calls for heat", "Leave the heat on, set no lower than about 15 °C. Put a fresh filter in so the furnace does not shut itself off while you are gone."),
      stop("water-supply", "branch", "The main shut-off and the meter", "For more than a few days away, close the main valve. With the supply off, a split pipe can only leak what is in the lines."),
      stop("water-supply", "frozen", "Keeping it from happening", "Disconnect hoses, open the cabinet doors under sinks on outside walls, and seal any draft you can feel at the sill."),
      stop("hot-water", "tank-gas", "A burner heats the tank from below", "Turn a gas water heater to its vacation or pilot setting. There is no reason to keep a tankful hot for an empty house."),
      stop("drainage", "rain", "When it fails", "If a thaw or rain is possible while you are away, check that the sump pump runs. A water alarm that texts your phone is cheap."),
      stop("fire-safety", "alarms", "An alarm on every level and in every bedroom", "Ask someone to walk through every few days. Many insurance policies require it for a house left empty in the heating season, so read yours.")
    ]
  },
  {
    id: "new-roof", name: "A new roof: what you are paying for", time: "7 stops", group: "how",
    icon: "M2 13 12 4l10 9M5 13h14M8 13v4M12 13v6M16 13v4",
    blurb: "Two quotes for the same roof can differ by thousands because they describe different jobs. These are the layers and details to ask each roofer about, in the order they go on.",
    stops: [
      stop("roof", "roof-layers", "The deck", "Ask whether the old shingles are being stripped off, and what replacing soft or rotted deck boards will cost per sheet."),
      stop("roof", "roof-layers", "A waterproof membrane where ice forms", "Ask how far up from the eaves the membrane goes, and whether valleys and vent pipes get it too."),
      stop("roof", "roof-layers", "Underlayment over the rest", "Synthetic underlayment or felt: either works, but it should be named in the quote."),
      stop("roof", "roof-layers", "Shingles overlap like scales", "Compare the shingle's product line and its wind and impact ratings, not just the brand."),
      stop("roof", "roof-layers", "Metal at every edge and joint", "New flashing, vent boots and drip edge should be in the price. Reusing the old metal is where cheap jobs save money."),
      stop("roof", "vented", "And leaves at the top", "A re-roof is the one chance to fix attic ventilation: enough vents at the peak, and soffits that are actually open."),
      stop("roof", "hail", "Choose the next roof for hail", "In hail country, price the impact-rated shingle as well, and ask your insurer what it does to the premium.")
    ]
  },
  {
    id: "heat-pump-fit", name: "Would a heat pump work in my house?", time: "7 stops", group: "how",
    icon: "M13 2 5 13h6l-1 9 9-12h-6z",
    blurb: "Usually yes. The useful question is which kind, and what else has to change. Work through these with an installer rather than taking a single quote.",
    stops: [
      stop("heating", "heat-pump", "The outdoor coil absorbs heat", "Start with where the outdoor unit can go: clear of drifting snow, off the ground, and not under a bedroom window."),
      stop("heating", "heat-pump", "Defrost and backup heat", "Ask what heats the house on the coldest night of the year, and what that backup costs to run."),
      stop("heating", "dual-fuel", "Deep cold: the furnace takes over", "Keeping a gas furnace as the backup is the common choice on the prairies. Ask how the switch-over temperature will be set."),
      stop("heating", "heat-pump", "Ducts carry gentler, steadier heat", "Heat pump air is cooler than furnace air, so more of it has to move. Have the installer check the ducts are large enough."),
      stop("electrical", "grid", "The main breaker and the panel", "The outdoor unit and any electric backup need room on the panel. A 100 amp service may need load management."),
      stop("heating", "mini-split", "Each head heats its own zone", "No ducts at all? A ductless system heats the main living space, with the old system kept for the rest."),
      stop("envelope", "original", "Where to start", "A leaky house needs a bigger, costlier heat pump. Sealing and attic insulation first can drop a size.")
    ]
  },
  {
    id: "windows", name: "New windows: are they worth it?", time: "6 stops", group: "how",
    icon: "M4 4h16v16H4zM12 4v16M4 12h16",
    blurb: "New windows make a house quieter and more comfortable and end the drafts. They are rarely the upgrade that pays for itself in energy. Know what you are buying, and why.",
    stops: [
      stop("structure", "window", "Glass alone barely insulates", "Stand beside the old window on a cold night. The chill you feel is your body radiating heat to the cold glass, which is the comfort a better window fixes."),
      stop("structure", "window", "Trapped gas is the insulation", "Double or triple is the first decision. In a prairie winter triple-pane is the usual choice for comfort and for dry glass."),
      stop("structure", "window", "The coating you cannot see", "Ask which coating each quote includes, and whether it differs by which way the window faces."),
      stop("structure", "window", "The spacer and the seal", "If the only problem is fog between the panes, the sealed glass unit can often be replaced in the existing frame for much less."),
      stop("structure", "window", "The frame, and the gap around it", "Most of the result depends on the installation. Ask how the gap will be insulated, sealed and flashed, and get it in writing."),
      stop("envelope", "original", "Where to start", "If lower bills are the goal, air sealing and attic insulation come first. Do windows for comfort, noise, or because the old ones have failed.")
    ]
  },

  /* ---------------- something is wrong ---------------- */
  {
    id: "no-heat", name: "The furnace is not heating", time: "7 checks", group: "wrong",
    icon: "M12 3c1 3 4 4.5 4 8.5a4 4 0 0 1-8 0c0-1.5.6-2.6 1.4-3.5C9.8 9.5 11 8 12 3zM7 21h10",
    blurb: "Most no-heat calls in a cold snap come down to four things a homeowner can check in ten minutes. Work down the list in order before you call, and you will either fix it or be able to tell the technician exactly what you found.",
    stops: [
      stop("heating", "furnace-he", "The thermostat calls for heat", "Set to heat, with the temperature above the room's. Replace the thermostat's batteries. Then check the furnace's own switch, which looks like a light switch on or near it, and its breaker.", "check"),
      stop("heating", "furnace-he", "Return air comes back through the filter", "Pull the filter. If you cannot see light through it, replace it, then switch the furnace off and on again. A choked filter makes the furnace overheat and shut itself down.", "check"),
      stop("heating", "furnace-he", "Cool exhaust leaves through the wall", "Go outside and look at the two plastic pipes. Snow, ice or a nest in either one stops the furnace from starting. Clear them gently.", "check"),
      stop("heating", "furnace-he", "Two heat exchangers take the heat", "Look for water around the base of the furnace. A blocked or frozen condensate drain trips a safety switch.", "check"),
      stop("heating", "furnace-he", "Gas burns in a sealed chamber", "If it clicks, lights for a few seconds and goes out, or never lights, the igniter or the flame sensor is the usual cause. That is a service call.", "pro"),
      stop("gas", "gas", "If you smell gas", "A smell of gas at any point changes everything: stop, leave, and call from outside.", "now"),
      stop("water-supply", "frozen", "Keeping it from happening", "While you wait for a repair in deep cold, protect the pipes: open cabinet doors, let taps drip, and use electric heaters safely.", "check")
    ]
  },
  {
    id: "no-hot-water", name: "No hot water, or not enough", time: "6 checks", group: "wrong",
    icon: "M8 3h8a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2zM10 8h4",
    blurb: "The cause depends on the kind of heater, so start by finding out which one you have. Then check the simple things before assuming the tank is finished.",
    stops: [
      stop("hot-water", "tank-gas", "A burner heats the tank from below", "Gas tank: look through the small window at the bottom for a flame or pilot, and check the dial has not been turned to vacation.", "check"),
      stop("hot-water", "tank-pv", "It needs power to run", "Power-vented tank: it will not fire without electricity. Check it is plugged in, the outlet works and the breaker is on.", "check"),
      stop("hot-water", "tank-elec", "Two elements take turns", "Electric tank: lukewarm water or a tank that runs out fast usually means one element or thermostat has failed. Check the breaker, then call.", "pro"),
      stop("hot-water", "tank-gas", "Cold water enters at the bottom", "Water that goes lukewarm within a minute, in an older tank, can be a broken dip tube letting cold water mix in at the top.", "pro"),
      stop("hot-water", "tankless", "Hot water for as long as the tap is open", "Tankless: one tap is fine but two are not. That is the unit's limit, worst in winter. Scale also cuts output, so ask when it was last flushed.", "check"),
      stop("hot-water", "tank-gas", "Two safety parts", "Water on the floor under the tank, or rust at its base, means the tank itself has failed. Turn off its water and gas and replace it.", "pro")
    ]
  },
  {
    id: "water-on-floor", name: "Water on the basement floor", time: "6 checks", group: "wrong",
    icon: "M12 3c3 4.5 6 7.5 6 11a6 6 0 0 1-12 0c0-3.5 3-6.5 6-11z",
    blurb: "Before mopping, look at where the water is and think about when it appeared. Those two things point to one of six sources, and the repair for each is different.",
    stops: [
      stop("drainage", "wet-basement", "Back up the floor drain", "Is it at the floor drain, dirty or smelly? Stop using water in the house. This is a sewer backup.", "now"),
      stop("drainage", "wet-basement", "From the plumbing above", "Is it clean, and near the water heater, the laundry or under a bathroom? Shut off that fixture, or the main.", "check"),
      stop("drainage", "wet-basement", "Surface water, over the top", "Did it follow rain, and does the stain start high on the wall? Look outside at the downspouts and the ground beside that wall.", "check"),
      stop("drainage", "wet-basement", "Through a crack in the wall", "Is it coming from one line on the wall? Mark it, photograph it, and have it assessed for injection.", "pro"),
      stop("drainage", "wet-basement", "Up at the floor-wall joint", "Is the whole edge of the floor wet after a storm or thaw? Check the sump pump is running. The weeping tile may be overwhelmed or blocked.", "pro"),
      stop("drainage", "wet-basement", "Out of the air", "Is it muggy summer weather, with pipes dripping and walls evenly damp? That is condensation. Run a dehumidifier.", "check")
    ]
  },
  {
    id: "breaker-trips", name: "A breaker keeps tripping", time: "6 checks", group: "wrong",
    icon: "M13 2 5 13h6l-1 9 9-12h-6z",
    blurb: "A breaker that trips is doing its job: something on that circuit is drawing too much, or leaking current. Resetting it again and again without finding out why is how wiring gets damaged.",
    stops: [
      stop("electrical", "grid", "The main breaker and the panel", "Reset it properly once: push the handle fully to off, then to on. If it trips again at once with nothing switched on, leave it off and call.", "check"),
      stop("electrical", "grid", "120 volt circuits: lights and plugs", "Trips when a kettle, heater or vacuum starts? That circuit is overloaded. Move the appliance to an outlet on a different breaker.", "check"),
      stop("electrical", "grid", "Three layers of protection", "A GFCI or AFCI device that trips is detecting a leak or sparking. Unplug everything on the circuit, reset, then plug things back in one at a time to find the culprit.", "check"),
      stop("electrical", "old-wiring", "Too few circuits for a modern house", "If it happens in normal daily use, the house has outgrown its wiring. Adding circuits is the fix.", "pro"),
      stop("electrical", "grid", "240 volt circuits: the big loads", "A large appliance breaker that trips points to a fault in the appliance or its wiring. Stop using it until it is checked.", "pro"),
      stop("electrical", "old-wiring", "Aluminum wiring", "Any heat, buzzing, scorch marks or a burning smell at the panel or an outlet: switch the circuit off and call an electrician today.", "now")
    ]
  },
  {
    id: "slow-drains", name: "Drains are slow or gurgling", time: "6 checks", group: "wrong",
    icon: "M4 4h16M8 4v5a4 4 0 0 0 8 0V4M12 13v8M9 21h6",
    blurb: "One slow drain is a local clog. Several slow drains, or gurgling from one fixture when another empties, mean the problem is further down the line and will get worse.",
    stops: [
      stop("drains", "gravity", "Every fixture has a trap", "Only one sink or tub is slow: the clog is in or just past its trap. Clean the trap or use a hand snake. Skip chemical drain cleaners.", "check"),
      stop("drains", "gravity", "Vents let air in behind the water", "Gurgling, or a trap that keeps losing its water, points to a blocked vent. Leaves, a nest or frost can cap the pipe on the roof.", "pro"),
      stop("drains", "gravity", "The stack and the building drain", "The lowest fixtures in the house back up when upstairs ones drain: the main line is partly blocked.", "pro"),
      stop("drains", "gravity", "The cleanout and the lateral", "A camera through the cleanout shows whether it is roots, grease, or a sagging or broken pipe. Ask for the video.", "pro"),
      stop("drains", "backwater", "Wait before you use water", "Sewage coming up a floor drain: stop running water everywhere in the house until the line is cleared.", "now"),
      stop("drains", "septic", "Pump the tank before it is full", "On a septic system, slow drains throughout the house often mean the tank is overdue for pumping.", "pro")
    ]
  },
  {
    id: "high-bills", name: "The heating bill is too high", time: "6 checks", group: "wrong",
    icon: "M10 4a2 2 0 0 1 4 0v9.5a4 4 0 1 1-4 0zM12 9v8",
    blurb: "A high bill has two possible causes: the house loses too much heat, or the equipment wastes too much making it. The cheap fixes are almost all on the first side.",
    stops: [
      stop("envelope", "original", "Air leaks and the stack effect", "Start here. On a cold, windy day, feel for drafts at outlets, baseboards, the attic hatch and where pipes come through. Caulk and foam are the best-value fix there is.", "check"),
      stop("envelope", "original", "The ceiling under the attic", "Look in the attic. If you can see the tops of the ceiling joists, there is not enough insulation.", "check"),
      stop("heating", "furnace-he", "Return air comes back through the filter", "A dirty filter and closed registers make the furnace run longer for the same heat.", "check"),
      stop("heating", "furnace-mid", "One heat exchanger, hot exhaust", "A furnace with a metal flue is losing about a fifth of its fuel up the chimney. When it is due for replacement, the saving is real.", "pro"),
      stop("envelope", "original", "The basement and the rim joist", "Bare concrete walls and an unsealed rim joist are large, fixable losses in most older houses.", "pro"),
      stop("envelope", "upgraded", "What changed, and what did not", "For a plan in the right order, have an energy advisor test the house with a blower door before you spend on anything large.", "pro")
    ]
  },
  {
    id: "ice-on-roof", name: "Icicles and ice at the roof edge", time: "5 checks", group: "wrong",
    icon: "M2 13 12 4l10 9M5 13h14M8 13v4M12 13v6M16 13v4",
    blurb: "Big icicles look like a roofing problem. They are almost always a sign that heat is escaping from the house into the attic.",
    stops: [
      stop("roof", "ice-dam", "It refreezes at the cold eave", "A few small icicles after a sunny day are normal. A thick ridge of ice along the eave, with long icicles, is not.", "check"),
      stop("roof", "ice-dam", "Snow melts from underneath", "Look at the roof from the street after a snowfall. Bare patches while the neighbours' roofs are white show where heat is getting through.", "check"),
      stop("roof", "ice-dam", "Warm air leaks into the attic", "In the attic, find the leaks: around the hatch, light fixtures, fans and plumbing pipes. Sealing these is the real fix.", "pro"),
      stop("roof", "ice-dam", "Water backs up under the shingles", "A stain on a ceiling or wall near the outside edge means water is already getting in. Have the ice removed by steam, not by chipping.", "now"),
      stop("roof", "ice-dam", "The fix is below the roof", "Heating cables and roof rakes manage the symptom. Sealing, then insulation, then ventilation ends it.", "pro")
    ]
  },
  {
    id: "damp-air", name: "Wet windows, damp or a musty smell", time: "6 checks", group: "wrong",
    icon: "M3 8h10a3 3 0 1 0-3-3M3 12h15a3 3 0 1 1-3 3M3 16h7a2.5 2.5 0 1 1-2.5 2.5",
    blurb: "Moisture problems indoors come from too much water being put into the air, too little air being changed, or a cold surface for it to condense on. Usually it is all three.",
    stops: [
      stop("ventilation", "air-quality", "Too much is worse than too little", "If there is a humidifier on the furnace, turn it down first. Water on the windows means the setting is too high for the weather.", "check"),
      stop("ventilation", "exhaust", "Fans push stale air out", "Run the bathroom fan for twenty minutes after every shower, and the range hood while cooking. Check that each fan actually pulls.", "check"),
      stop("ventilation", "hrv", "The core trades heat, not air", "If the house has a ventilator, make sure it is switched on and its filters are clean. Many are turned off and forgotten.", "check"),
      stop("drainage", "wet-basement", "Out of the air", "A musty basement in summer is usually condensation on cool walls and pipes. A dehumidifier set to about 50% handles it.", "check"),
      stop("structure", "window", "The spacer and the seal", "Moisture between the panes is a failed window seal. Moisture on the room side is the house's humidity.", "check"),
      stop("roof", "ice-dam", "Frost under the roof deck", "Stains on an upstairs ceiling in late winter, with no roof leak, point to frost in the attic. That needs air sealing.", "pro")
    ]
  },
  {
    id: "strange-smell", name: "A smell you cannot place", time: "5 checks", group: "wrong",
    icon: "M12 3 2 20h20zM12 9v5M12 17h.01",
    blurb: "Smells are the house's earliest warning. Three of them mean act now. The rest have ordinary explanations.",
    stops: [
      stop("gas", "gas", "If you smell gas", "Rotten eggs or sulphur: leave now, do not touch switches, and call the gas emergency line or 911 from outside.", "now"),
      stop("electrical", "old-wiring", "Aluminum wiring", "Hot plastic, burning, or a fishy smell near an outlet, switch or the panel is overheating wiring. Switch that circuit off and call an electrician.", "now"),
      stop("fire-safety", "alarms", "Carbon monoxide alarms near where people sleep", "Carbon monoxide has no smell at all. Headaches or drowsiness that ease when you go outside, or an alarm sounding: get out and call.", "now"),
      stop("drains", "gravity", "Every fixture has a trap", "A sewer smell near a floor drain or a little-used sink usually means the trap has dried out. Pour in a litre of water.", "check"),
      stop("heating", "furnace-elec", "Elements switch on in stages", "A burning-dust smell the first time the heat runs in autumn is normal and clears within an hour or so.", "check")
    ]
  },
  {
    id: "ac-weak", name: "The air conditioner is not keeping up", time: "5 checks", group: "wrong",
    icon: "M12 2v20M4.2 6.5l15.6 11M19.8 6.5 4.2 17.5M12 6l-2-2M12 6l2-2M12 18l-2 2M12 18l2 2",
    blurb: "Before a service call in a heat wave, when the wait is longest, check the three things that cause most weak cooling.",
    stops: [
      stop("cooling", "central-ac", "Warm house air is pulled back", "Change the furnace filter. The air conditioner depends on the same airflow, and a blocked filter is the most common cause of poor cooling.", "check"),
      stop("cooling", "central-ac", "The outdoor unit gets rid of the heat", "Look at the outdoor unit. Fluff, leaves or grass matted on the coil stop it shedding heat. Switch it off and rinse the coil gently with a hose.", "check"),
      stop("cooling", "central-ac", "The cold coil absorbs heat and moisture", "Ice on the copper lines or on the coil means low airflow or low refrigerant. Switch cooling off, leave the fan running to thaw it, and call.", "pro"),
      stop("cooling", "central-ac", "Why upstairs stays warmer", "If only the top floor is hot, the system may be working as designed. Partly close basement registers and run the fan continuously.", "check"),
      stop("roof", "vented", "Insulation lies on the attic floor", "A top floor that is hot every summer is often under a poorly insulated attic. Insulation works in both directions.", "pro")
    ]
  },

  /* ---------------- by the age of the house ---------------- */
  {
    id: "built-before-1960", name: "A house built before 1960", time: "7 stops", group: "age",
    icon: "M3 11 12 4l9 7M5 10v10h14V10M9 20v-6h6v6",
    blurb: "Solid lumber, thick plaster and real character, with systems that were designed for a different way of living. Most have been updated in parts. The job is to find out which parts.",
    stops: [
      stop("electrical", "old-wiring", "A small service and a fuse box", "Check the size of the service and whether fuses are still in use anywhere, including an old box feeding part of the house."),
      stop("electrical", "old-wiring", "Knob-and-tube", "Look in the attic and along the basement ceiling for single wires on porcelain knobs. Some may still be live even after a partial rewire."),
      stop("drains", "gravity", "The cleanout and the lateral", "The sewer line is probably clay tile, with a joint every metre for roots to find. A camera inspection is essential."),
      stop("water-supply", "branch", "A service line from the street", "Ask what the water service and the pipes are made of. Lead service lines and galvanised steel pipes are both possible at this age."),
      stop("heating", "boiler", "The boiler heats water", "Old boilers and their pipes were often wrapped in asbestos insulation. Leave any white or grey wrap alone and have it tested."),
      stop("envelope", "original", "The walls", "Walls may have little or no insulation. Expect higher heating costs, and plan upgrades around other work."),
      stop("structure", "load-path", "The beam and posts hold up the middle", "Look for wood posts sitting on the floor, added jack posts, and sloping floors above. Some settling is normal; fresh movement is not.")
    ]
  },
  {
    id: "built-1960-1980", name: "A house built 1960 to 1980", time: "7 stops", group: "age",
    icon: "M3 11 12 4l9 7M5 10v10h14V10M9 20v-6h6v6",
    blurb: "The classic bungalow and split-level years. Well built, and now reaching the age where original systems need renewing all at once.",
    stops: [
      stop("electrical", "old-wiring", "Aluminum wiring", "Houses from about 1965 to 1978 often have aluminum branch wiring. Find out before you buy, and whether it has been remediated."),
      stop("electrical", "old-wiring", "The usual fix for aluminum", "If it has been dealt with, there should be paperwork from an electrician. Insurers ask for it."),
      stop("drains", "gravity", "The cleanout and the lateral", "Clay sewer pipe was still standard, and the trees planted when the street was new are now mature."),
      stop("heating", "furnace-mid", "Exhaust rises up the chimney", "An original or second-generation furnace vents up a chimney. Check its age, and whether the water heater shares that chimney."),
      stop("envelope", "original", "The ceiling under the attic", "Attic insulation is thin by today's standard. If it is grey-gold and pebbly, it may be vermiculite, which can contain asbestos: have it tested before anyone disturbs it."),
      stop("structure", "window", "The spacer and the seal", "Any original windows are far past their sealed life. Look for fog between panes and soft wood at the sills."),
      stop("radon", "unmitigated", "It gets in through gaps", "Basements of this era were not built with radon in mind. Test.")
    ]
  },
  {
    id: "built-1980-2000", name: "A house built 1980 to 2000", time: "7 stops", group: "age",
    icon: "M3 11 12 4l9 7M5 10v10h14V10M9 20v-6h6v6",
    blurb: "Copper wiring, plastic drains, better insulation. The problems of this era are particular materials, and equipment reaching the end of its life.",
    stops: [
      stop("water-supply", "branch", "The cold trunk feeds every fixture", "Look at the pipes. Grey plastic stamped PB is polybutylene, common from the late 1970s to the mid 1990s. It fails at the fittings, and insurers ask."),
      stop("heating", "furnace-mid", "One heat exchanger, hot exhaust", "A mid-efficiency furnace from these years is at or past the end of its life. Budget for a replacement."),
      stop("hot-water", "tank-gas", "Exhaust rises up the chimney", "When the furnace is replaced by one that vents through the wall, the water heater is left alone on a chimney that is now too large for it. It may need a liner or a new heater."),
      stop("ventilation", "exhaust", "The risk: pulling exhaust back in", "These houses are tighter than older ones but usually have no ventilator. Fans can pull exhaust back down a chimney."),
      stop("roof", "ice-dam", "Frost under the roof deck", "Tighter walls with leaky ceilings made attic frost common. Look for dark staining on the underside of the roof."),
      stop("structure", "window", "The spacer and the seal", "Original sealed windows from this period are failing now. Count the foggy ones."),
      stop("roof", "roof-layers", "Reading the age of a roof", "The roof is likely on its second set of shingles. Ask when it was done, and whether the old layer was removed.")
    ]
  },
  {
    id: "built-after-2000", name: "A house built since 2000", time: "7 stops", group: "age",
    icon: "M3 11 12 4l9 7M5 10v10h14V10M9 20v-6h6v6",
    blurb: "Tight, efficient and full of equipment that depends on being looked after. Newer houses have fewer hidden hazards and more things with filters.",
    stops: [
      stop("ventilation", "hrv", "Stale air is collected where it is made", "There is probably a ventilator, and it has probably never been cleaned. Find it, rinse the filters and make sure it is switched on."),
      stop("heating", "furnace-he", "Two heat exchangers take the heat", "A condensing furnace makes water. Check the drain line is clear and that nothing is pooling at the base."),
      stop("heating", "furnace-he", "Cool exhaust leaves through the wall", "Find the plastic vent pipes outside, and keep them clear of snow, shrubs and anything stored against the wall."),
      stop("drainage", "rain", "The sump pump lifts it out", "Most newer houses rely on a sump pump. Test it, and consider a backup if the basement is finished."),
      stop("radon", "mitigated", "A suction point under the slab", "Many recent houses have a capped pipe already in the basement floor, ready for a radon fan. Test first, and it is a short job if you need it."),
      stop("structure", "load-path", "Floor joists span from wall to beam", "Floors are often built with engineered I-shaped joists. They must not be notched or drilled except where the maker allows."),
      stop("electrical", "grid", "Three layers of protection", "Arc-fault breakers on bedroom circuits can trip on a worn vacuum or an old lamp. A trip is information: find the device before blaming the breaker.")
    ]
  }
];

// Guide groups, in the order they are listed
export const GUIDE_GROUPS = [
  { id: "wrong", name: "Something is wrong", note: "Likely causes, most common first. Each stop is marked as something to check yourself, a job for a pro, or a reason to act now." },
  { id: "how", name: "How to, and what to know", note: "Questions that come up when you move in, plan work, or get ready for a season." },
  { id: "diy", name: "Do it yourself", note: "Hands-on jobs most owners can do with simple tools, step by step, with the point where you stop and call a pro." },
  { id: "age", name: "By the age of the house", note: "What houses of each era were built with, and what that means now." }
];

// The care calendar: what to do each season, and where in the model each task can be seen
const t = (text, go) => ({ text, go });
export const CALENDAR = [
  { id: "spring", name: "Spring", months: [2, 3, 4], tasks: [
    t("Test the sump pump with a bucket of water before the melt", "drainage"),
    t("Check every downspout extension is attached and pointing downhill", "drainage"),
    t("Clean the eavestroughs once the trees have flowered", "drainage"),
    t("Look at the roof from the ground for winter damage and lifted shingles", "roof--roof-layers"),
    t("Clean the backwater valve's flap", "drains--backwater"),
    t("Rinse the ventilator's filters", "ventilation"),
    t("Turn off the furnace humidifier and close its damper", "ventilation--air-quality"),
    t("Book the air conditioner's service before the first heat wave", "cooling")
  ] },
  { id: "summer", name: "Summer", months: [5, 6, 7], tasks: [
    t("Change the furnace filter: the air conditioner uses it too", "cooling"),
    t("Rinse the outdoor coil and clear a half metre around the unit", "cooling"),
    t("Run a dehumidifier in the basement if walls or pipes sweat", "drainage--wet-basement"),
    t("Check caulking and paint around windows while it is warm and dry", "structure--window"),
    t("Look for granules at the downspouts after any hail", "roof--hail"),
    t("Drain a few litres from the water heater to clear sediment", "hot-water"),
    t("Test the GFCI outlets with their test buttons", "electrical")
  ] },
  { id: "autumn", name: "Autumn", months: [8, 9, 10], tasks: [
    t("Book the furnace or boiler service, and put in a fresh filter", "heating"),
    t("Disconnect garden hoses and shut off any outdoor taps", "water-supply--frozen"),
    t("Clean the eavestroughs once the leaves are down", "drainage"),
    t("Seal drafts at the sill, the attic hatch and around pipes", "envelope"),
    t("Check the furnace's outdoor vent pipes are clear", "heating"),
    t("Test smoke and carbon monoxide alarms; replace batteries", "fire-safety"),
    t("Start a long-term radon test for the heating season", "radon"),
    t("Turn the furnace humidifier back on, with a new pad", "ventilation--air-quality")
  ] },
  { id: "winter", name: "Winter", months: [11, 0, 1], tasks: [
    t("Check the furnace filter every month", "heating"),
    t("Keep vent pipes, the gas meter and the outdoor unit clear of snow", "heating--heat-pump"),
    t("Watch for ice building up at the eaves", "roof--ice-dam"),
    t("Lower the humidifier setting if windows wet or frost", "ventilation--air-quality"),
    t("In a deep cold snap, open cabinet doors under sinks on outside walls", "water-supply--frozen"),
    t("Glance at the radon fan's gauge and listen for the fan", "radon--mitigated"),
    t("Look in the attic once for frost on the nails", "roof--ice-dam")
  ] }
];
GUIDES.push(...DIY_GUIDES);
