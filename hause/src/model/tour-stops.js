// The first-visit tour, in words a ten-year-old could follow. Each stop names a view of the model (system, type and
// step by its title, or no step for the whole view), says one thing, and tells the viewer where to find it at home.
export const TOUR = [
  { sys: "house", v: "all", t: "This house is see-through", d: "The walls are drawn as thin lines, so you can see the parts hidden inside them. Every colour is something moving: air, water, power or gas.", ask: "Your turn: drag the house to turn it.", did: "That is all there is to it. Pinch or scroll to get closer.", act: "turn" },
  { sys: "house", v: "all", step: "Air", t: "Air keeps you warm", d: "The furnace in the basement heats air. A fan pushes it through metal tunnels, called ducts, to every room. Other ducts bring the air back to be warmed again.", home: "Look for metal grilles in the floor or low on the walls. Keep furniture and rugs off them." },
  { sys: "house", v: "all", step: "Water in, water out", t: "Water comes in, then goes out", d: "Clean water is pushed in from the street through small pipes. Used water runs downhill through bigger pipes to the sewer. The two never mix.", home: "Find the tap or lever where the water pipe enters your house. Closing it stops a flood." },
  { sys: "house", v: "all", step: "Power", t: "Power arrives in one place", d: "One thick cable brings power to a metal box called the panel. The panel splits it into many smaller wires. Each has a switch, called a breaker, that shuts off if too much power flows.", home: "Find the panel and open its door. The big switch, often at the top, turns off the whole house." },
  { sys: "house", v: "all", step: "Fuel", t: "Gas makes the heat", d: "In many houses, gas burns to heat the air and the water. It comes in through a meter outside and travels in its own pipe. Some houses use only electricity and have no gas.", home: "Gas has a rotten egg smell added to it. If you smell it, touch no switches, get everyone out, and call for help from outside." },
  { sys: "house", v: "all", step: "It all meets in the mechanical room", t: "It all meets in one room", d: "The furnace, the water heater and the main pipes usually sit close together, often in the basement. Learn this one corner and you know most of the house.", home: "Stand there for a minute. Say out loud what each big thing does, then look up any you do not know." },
  { sys: "spot", v: "roof", step: "Bathroom fan vent", t: "Those things on the roof have jobs", d: "This hood lets out the damp air from your bathroom fan. The pipe near it lets the drains breathe. They look alike, and each does something different.", img: "media/spot/bath-fan-vent.webp", alt: "A low hooded metal vent on a shingled roof", home: "Step outside and count the pipes and hoods. Then open What is that? to name them." },
  { sys: "whatif", v: "storm", t: "See what goes wrong, safely", d: "You can run a problem here and watch it happen. This is a heavy rainstorm on a house with weak spots. Afterward, change the switches and see what would have kept it dry.", ask: "Your turn: start the storm.", did: "Watch the water at the basement floor. The clock is in the corner of the drawing.", act: "run", home: "Before the next big rain, check that the ground slopes away from your walls." }
];
// where to go afterward: "go" is an address in the model
export const TOUR_NEXT = [
  { id: "wrong", t: "Something is wrong at my house", d: "Start from what you see, hear or smell." },
  { id: "moved", t: "Show me what to find first", d: "Eight things to locate this week.", go: "guide-moved-in" },
  { id: "mine", t: "Make it match my house", d: "Add the year it was built and how it is heated." },
  { id: "all", t: "Let me look around", d: "Open the map of everything in here." }
];
