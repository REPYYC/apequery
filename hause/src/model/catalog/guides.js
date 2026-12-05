// Guides: a question answered by walking through steps that belong to several systems. Each stop names a system,
// a type and one of its steps (by the step's title), plus a line on why this stop is in this guide.
const stop = (sys, v, t, why) => ({ sys, v, t, why });

export const GUIDES = [
  {
    id: "moved-in", name: "Just moved in: eight things to find", time: "8 stops",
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
    id: "emergency", name: "In an emergency: what to shut off", time: "5 stops",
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
    id: "cold-room", name: "Why is one room always cold?", time: "6 stops",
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
    id: "before-winter", name: "Before winter: an autumn check", time: "7 stops",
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
    id: "storm", name: "Before a big storm or the spring melt", time: "6 stops",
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
    id: "older-home", name: "Buying an older home: what to look at", time: "9 stops",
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
    id: "go-electric", name: "Going electric: what changes in the house", time: "7 stops",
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
    id: "water-journey", name: "Follow a drop of water through the house", time: "8 stops",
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
    id: "open-plan", name: "Thinking of removing a wall", time: "6 stops",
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
  }
];
