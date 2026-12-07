// Hands-on guides (group diy): jobs most owners can do with simple tools, step by step, with what to watch for and
// when to stop. Written by research agents and checked by a second agent for safety. Each stop flies the model to
// the step that shows the part (sys, v, t), and adds its own title and instruction.
export const DIY_GUIDES = [
 {
  "id": "diy-shutoffs",
  "name": "Turn off the water, gas and power",
  "time": "30 minutes",
  "often": "Once a year, and when someone new moves in",
  "group": "diy",
  "icon": "M12 3v4M12 17v4M3 12h4M17 12h4M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8z",
  "blurb": "When a pipe bursts or wiring sparks, every minute spent hunting for the shut-off makes it worse. Find each one now, while nothing is wrong, and show everyone who lives here where they are.",
  "tools": [
   "A flashlight",
   "Tags or masking tape and a marker",
   "A phone, to photograph each shut-off"
  ],
  "safety": [
   "If you smell gas at any point, stop. Do not touch any switch. Get everyone out and call from outside.",
   "Touch the panel and its breakers only with dry hands, standing on a dry floor. If there is water nearby, stay away.",
   "Never take the cover off the electrical panel. Parts inside stay live even with the main breaker off.",
   "Tell everyone at home before you practise, since the water will be off for a few minutes."
  ],
  "stopIf": [
   "The main water valve will not turn, will not stop the flow, or drips at the stem. Call a plumber.",
   "You smell gas or hear hissing near a gas line. Leave, then call the gas utility or 911.",
   "Water is near the panel or above the basement outlets. Stay out and call your electric utility.",
   "The main breaker trips again as soon as you switch it back on. Leave it off and call an electrician.",
   "The panel has fuses, or no single main breaker. Ask an electrician to show you how to cut the power."
  ],
  "stops": [
   {
    "sys": "house",
    "v": null,
    "t": "It all meets in the mechanical room",
    "title": "Bring everyone to the mechanical room",
    "do": "Most shut-offs are in the basement, near where the water, power and gas come in. Bring everyone who lives here, with a flashlight and some tags. Whoever is home when something fails is the one who needs to know.",
    "careful": false
   },
   {
    "sys": "water-supply",
    "v": null,
    "t": "The main shut-off and the meter",
    "title": "Find the main water valve",
    "do": "Find where the water line from the street enters the basement, through the wall or the floor. The main shut-off is on that pipe, usually below or beside the meter. Hang a tag on it so anyone can find it.",
    "careful": false
   },
   {
    "sys": "water-supply",
    "v": null,
    "t": "The main shut-off and the meter",
    "title": "Close it, check it, open it",
    "do": "Turn a round handle clockwise until it stops, or turn a lever a quarter turn so it sits across the pipe. Open a cold tap and check the flow slows to a stop, then open the valve fully again. Never force a stiff valve.",
    "careful": true
   },
   {
    "sys": "electrical",
    "v": null,
    "t": "The main breaker and the panel",
    "title": "Find and label the main breaker",
    "do": "Open the panel door and find the main breaker, which switches off the whole house at once. Make sure it and every circuit are labelled. To use it, push the handle fully to off, standing on a dry floor with a flashlight in hand. If the panel has fuses or no single main, ask an electrician to show you how to cut the power.",
    "careful": true
   },
   {
    "sys": "heating",
    "v": null,
    "t": "Return air comes back through the filter",
    "title": "Find the furnace switch",
    "do": "It looks like a light switch, on the side of the furnace or on a wall or joist nearby, and it cuts power to the furnace alone. Label it so nobody turns it off by mistake. Switch it off before you open the furnace or change the filter, and put the door back before you switch it on again.",
    "careful": true
   },
   {
    "sys": "gas",
    "v": null,
    "t": "The regulator and the meter",
    "title": "Find the gas valve, and leave it",
    "do": "Outside, find the gas meter and the valve on the pipe beside it. Its handle lines up with the pipe when gas is on, and a quarter turn across the pipe shuts off the whole house. Do not turn it to practise, because once it is off only a qualified gas technician should turn it back on.",
    "careful": true
   },
   {
    "sys": "gas",
    "v": null,
    "t": "If you smell gas",
    "title": "Agree on what to do about gas",
    "do": "If anyone smells rotten eggs or hears hissing, everyone leaves at once, without touching switches or phones. Call 911 or the gas utility's emergency line from outside. Turn the meter valve only if the utility or responders tell you to.",
    "careful": true
   }
  ],
  "related": [
   "emergency",
   "moved-in",
   "gas-leak",
   "leaks"
  ],
  "sources": [
   {
    "publisher": "City of Calgary",
    "url": "https://www.calgary.ca/water/customer-service/service-valves.html"
   },
   {
    "publisher": "City of Toronto",
    "url": "https://www.toronto.ca/services-payments/water-environment/pipe-leak-or-burst/"
   },
   {
    "publisher": "EPCOR",
    "url": "https://www.epcor.com/ca/en/ab/edmonton/safety/home/pipes-lines-cables/water-shutoff-valve.html"
   },
   {
    "publisher": "Bob Vila",
    "url": "https://bobvila.com/articles/turn-off-water/"
   },
   {
    "publisher": "City of Vancouver",
    "url": "https://vancouver.ca/home-property-development/how-to-use-the-water-shut-off-key.aspx"
   },
   {
    "publisher": "Government of Canada (Get Prepared)",
    "url": "https://www.canada.ca/en/services/policing/emergencies/preparedness/get-prepared/make-plan/emergency-plan-form.html"
   },
   {
    "publisher": "Public Health Agency of Canada",
    "url": "https://www.canada.ca/en/public-health/services/emergency-preparedness/making-emergency-plan.html"
   },
   {
    "publisher": "Public Safety Canada (Get Prepared)",
    "url": "https://www.getprepared.gc.ca/cnt/hzd/flds-prp-en.aspx"
   },
   {
    "publisher": "Government of Alberta",
    "url": "https://www.alberta.ca/flood-preparedness"
   },
   {
    "publisher": "Government of Alberta",
    "url": "https://www.alberta.ca/prepare-to-evacuate"
   }
  ]
 },
 {
  "id": "diy-breaker",
  "name": "Reset a tripped breaker or GFCI",
  "time": "15 minutes, or an hour to map every circuit",
  "often": "When it happens; test GFCIs and AFCIs monthly",
  "group": "diy",
  "icon": "M7 4h10v16H7zM10 8h4v4h-4z",
  "blurb": "A tripped breaker or GFCI has cut the power because something on that circuit drew too much current, leaked it or sparked. Reset it once, properly, and if it trips again, find the cause before a small fault becomes a fire.",
  "tools": [
   "A flashlight",
   "A small lamp or radio that plugs in",
   "A helper, for mapping circuits",
   "A pen and the panel's directory card",
   "Masking tape for temporary labels"
  ],
  "safety": [
   "Open only the panel's door. Keep its inner metal cover on, and touch nothing but the breaker handles.",
   "Reset only with dry hands, on a dry floor. If water is near the panel, keep away and call your electric utility.",
   "Stand to one side of the panel and move the handle with one hand.",
   "Never replace a breaker yourself, and never fit a bigger fuse or breaker to stop trips."
  ],
  "stopIf": [
   "It trips again right away with everything on the circuit unplugged. Call a licensed electrician.",
   "It keeps tripping in normal daily use, or fuses keep blowing. Call a licensed electrician to find the cause.",
   "A GFCI will not reset with its breaker on, or pressing test leaves the power on. Call an electrician.",
   "An outlet, switch or panel is warm, buzzing, scorched or smells of burning. Turn that circuit off; call an electrician."
  ],
  "stops": [
   {
    "sys": "electrical",
    "v": null,
    "t": "120 volt circuits: lights and plugs",
    "title": "Switch off what was running",
    "do": "Note which lights and outlets went dead and what was running when they did. Switch off or unplug those things, especially heaters, kettles, hair dryers and vacuums, so nothing is drawing power when you reset it.",
    "careful": false
   },
   {
    "sys": "electrical",
    "v": null,
    "t": "The main breaker and the panel",
    "title": "Find the tripped breaker",
    "do": "Open the panel door, standing to one side on a dry floor. A tripped breaker's handle usually rests in the middle, between on and off, out of line with the others. If none has moved, look for a tripped GFCI outlet instead.",
    "careful": true
   },
   {
    "sys": "electrical",
    "v": null,
    "t": "The main breaker and the panel",
    "title": "Push it fully off, then on",
    "do": "Push the handle firmly all the way to off, then back to on. A handle left in the middle is still tripped. Reset it once, and if it trips again right away, leave it off and call an electrician.",
    "careful": true
   },
   {
    "sys": "electrical",
    "v": "old-wiring",
    "t": "A small service and a fuse box",
    "title": "Match a blown fuse exactly",
    "do": "If the house has fuses instead of breakers, switch off the main first and replace a blown fuse only with one of the same amp rating. A bigger fuse stops the blowing but lets the wire overheat. If you are unsure how, or fuses keep blowing, call an electrician.",
    "careful": true
   },
   {
    "sys": "electrical",
    "v": null,
    "t": "Three layers of protection",
    "title": "Reset a tripped GFCI",
    "do": "Dead outlets in a bathroom, kitchen, garage, basement or outdoors may be protected by a GFCI outlet elsewhere on the circuit. Find the outlet with test and reset buttons and press reset; a GFCI breaker resets like any other breaker. If it will not reset, check that its breaker is on.",
    "careful": false
   },
   {
    "sys": "electrical",
    "v": null,
    "t": "120 volt circuits: lights and plugs",
    "title": "Plug things back in one at a time",
    "do": "Plug things back in and switch them on one at a time. If it trips only when everything runs together, the circuit is overloaded, so move a heater or kettle to an outlet on another circuit. If one cord or appliance trips it on its own, stop using it.",
    "careful": false
   },
   {
    "sys": "electrical",
    "v": null,
    "t": "120 volt circuits: lights and plugs",
    "title": "Map which outlets share a circuit",
    "do": "With a helper and a plug-in lamp or radio, switch off one breaker at a time, note which lights and outlets go dead, then switch it back on. Circuits often cross between rooms, and the furnace, fridge or sump pump may stop while one is off. Write each result on the panel's directory.",
    "careful": true
   },
   {
    "sys": "electrical",
    "v": null,
    "t": "Three layers of protection",
    "title": "Test GFCIs and AFCIs every month",
    "do": "Plug a lamp into each GFCI outlet and press test; the lamp should go off, and reset should bring it back. For GFCI and AFCI breakers, press the breaker's test button, then push the handle fully off and back on. Any device that fails the test needs an electrician.",
    "careful": false
   }
  ],
  "related": [
   "breaker-trips",
   "emergency",
   "older-home",
   "house-fire"
  ],
  "sources": [
   {
    "publisher": "City of Calgary",
    "url": "https://www.calgary.ca/property-owners/home-maintenance.html"
   },
   {
    "publisher": "City of Calgary (Calgary Fire Department)",
    "url": "https://www.calgary.ca/safety/electrical-appliances.html"
   },
   {
    "publisher": "EPCOR (Alberta electric utility)",
    "url": "https://www.epcor.com/ca/en/ab/edmonton/outages/understand/reset-breaker-panel.html"
   },
   {
    "publisher": "Newfoundland and Labrador Hydro",
    "url": "https://nlhydro.com/?p=64463"
   },
   {
    "publisher": "Electrical Safety Authority (Ontario)",
    "url": "https://esasafe.com/safety/storm-safety/flood-safety/"
   },
   {
    "publisher": "Technical Safety BC",
    "url": "https://www.technicalsafetybc.ca/technologies/electrical/electrical-assessments"
   },
   {
    "publisher": "Electrical Safety Foundation International",
    "url": "https://www.esfi.org/understanding-your-home-electrical-system/"
   },
   {
    "publisher": "US Consumer Product Safety Commission",
    "url": "https://www.cpsc.gov/s3fs-public/518.pdf"
   },
   {
    "publisher": "National Fire Protection Association",
    "url": "https://www.nfpa.org/education-and-research/home-fire-safety/electrical-safety-in-the-home"
   },
   {
    "publisher": "US Consumer Product Safety Commission",
    "url": "https://www.cpsc.gov/s3fs-public/099_0.pdf"
   }
  ]
 },
 {
  "id": "diy-filter",
  "name": "Change the furnace filter",
  "time": "10 minutes",
  "often": "Check monthly; change a thin filter at least every 3 months",
  "group": "diy",
  "icon": "M4 5h16v14H4zM8 5v14M12 5v14M16 5v14",
  "blurb": "All the air the furnace heats, or a central air conditioner cools, passes through this filter. It keeps dust off the fan and coil, and a clogged one starves the furnace of air, which can make it overheat and shut itself off.",
  "tools": [
   "A new filter of the same size and type",
   "A marker",
   "A flashlight",
   "A garbage bag for the old filter",
   "A dust mask if dust bothers you",
   "The furnace's manual, if you have it"
  ],
  "safety": [
   "Have the new filter in hand before you pull the old one, so the furnace never runs without a filter.",
   "Never run the furnace with its door or the filter slot cover off.",
   "If dust bothers your breathing, wear a dust mask. A used filter can shed dust when you move it.",
   "Touch only the filter and its cover. The fan, wiring and burner inside the furnace are for a technician."
  ],
  "stopIf": [
   "You smell gas or a carbon monoxide alarm sounds. Get everyone out, then call 911 or the gas emergency line from outside.",
   "The old filter is wet or mouldy, or water pools under the furnace. Call a heating technician.",
   "The furnace will not restart, cycles on and off quickly, or makes a new noise. Call a heating technician.",
   "Airflow drops after you switch to a finer filter. Go back to the old grade and ask a heating technician."
  ],
  "stops": [
   {
    "sys": "heating",
    "v": null,
    "t": "The thermostat calls for heat",
    "title": "Switch the furnace off",
    "do": "Set the thermostat to off, with its fan on auto. Then find the furnace's service switch, which looks like a light switch on the furnace or on the wall beside it, and turn it off. This stops the fan starting while the filter is out.",
    "careful": true
   },
   {
    "sys": "ventilation",
    "v": "air-quality",
    "t": "All the air in the house passes one filter",
    "title": "Find the filter slot",
    "do": "The filter sits where the large return duct joins the furnace, often in a slot with a removable cover. Some furnaces hold it inside, behind the lower door, and some houses have it behind a large grille in a wall or ceiling. Slide it out without tipping it, so the dust stays on it.",
    "careful": false
   },
   {
    "sys": "ventilation",
    "v": "air-quality",
    "t": "What a filter is for",
    "title": "Read the size and the arrow",
    "do": "The size is printed on the frame as three numbers in inches, such as 16 x 25 x 1, with the thickness last. Check that the new filter matches it exactly, and note the arrow, which shows which way the air flows. If the sizes differ, slide the old filter back in until you have the right one.",
    "careful": false
   },
   {
    "sys": "ventilation",
    "v": "air-quality",
    "t": "Finer is not always better",
    "title": "Pick the right MERV number",
    "do": "MERV is a rating from 1 to 16 on the filter or its box, and higher numbers catch finer particles. For wildfire smoke, Health Canada suggests MERV 13 or higher. Denser filters slow the airflow, so go higher only if the furnace's manual or a technician says the system can take it.",
    "careful": false
   },
   {
    "sys": "heating",
    "v": null,
    "t": "Return air comes back through the filter",
    "title": "Insert it with the arrow toward the furnace",
    "do": "Bag the old filter and write today's date on the new one's frame. Slide the new filter in with the arrow pointing the way the air flows, toward the furnace, and check that it sits square with no gaps at the edges. Air that slips around a filter carries its dust straight into the fan.",
    "careful": false
   },
   {
    "sys": "heating",
    "v": null,
    "t": "The blower sends warm air to every room",
    "title": "Close it up and switch back on",
    "do": "Refit the slot cover or the furnace door firmly. Many furnaces will not run while the door is loose, because a safety switch cuts the power. Turn the service switch back on, set the thermostat back to its usual setting, and check that air flows from the registers.",
    "careful": true
   },
   {
    "sys": "cooling",
    "v": null,
    "t": "Warm house air is pulled back",
    "title": "Check it every month, summer too",
    "do": "Once a month, with the furnace switched off, slide the filter out and look at it. If it looks grey and clogged, change it early, even before 3 months. A central air conditioner pulls air through the same filter, so keep checking all summer, and more often in smoky spells.",
    "careful": false
   }
  ],
  "related": [
   "no-heat",
   "ac-weak",
   "high-bills",
   "before-winter",
   "carbon-monoxide"
  ],
  "sources": [
   {
    "publisher": "Health Canada",
    "url": "https://www.canada.ca/en/health-canada/services/publications/healthy-living/guidance-cleaner-air-spaces-during-wildfire-smoke-events.html"
   },
   {
    "publisher": "Alberta Health Services",
    "url": "https://www.albertahealthservices.ca/news/air.aspx"
   },
   {
    "publisher": "US Environmental Protection Agency",
    "url": "https://www.epa.gov/indoor-air-quality-iaq/what-merv-rating"
   },
   {
    "publisher": "ENERGY STAR (US EPA and US Department of Energy)",
    "url": "https://www.energystar.gov/saveathome/heating-cooling/maintenance-checklist"
   },
   {
    "publisher": "Canada Mortgage and Housing Corporation",
    "url": "https://www.cmhc-schl.gc.ca/"
   }
  ]
 },
 {
  "id": "diy-alarms",
  "name": "Test and replace smoke and CO alarms",
  "time": "20 minutes",
  "often": "Test every month; change batteries once a year",
  "group": "diy",
  "icon": "M12 4a7 7 0 1 0 0 14 7 7 0 0 0 0-14zM12 8v4M12 15h.01",
  "blurb": "Alarms give you the minutes you need to get out of a fire, and they are how you find out about carbon monoxide, which has no colour or smell. A monthly test, yearly batteries and replacement by each alarm's date keep them working.",
  "tools": [
   "A sturdy step ladder",
   "Fresh batteries of the type printed on each alarm",
   "A helper to listen on other floors",
   "A pen to write dates on alarms",
   "New certified alarms, for any past their date"
  ],
  "safety": [
   "Use a sturdy step ladder, never a chair, and ask someone to steady it while you reach the ceiling.",
   "If a carbon monoxide alarm sounds and nobody pressed test, get everyone outside and call 911 from there.",
   "Never pull a battery to stop a nuisance smoke alarm from cooking. Press the hush button and open a window instead.",
   "Buy only alarms certified for Canada, with the certification mark on both the alarm and its package."
  ],
  "stopIf": [
   "A wired alarm fails testing, chirps after a new backup battery, or is past its date. Call an electrician.",
   "Linking alarms would mean new wiring in walls or ceilings. Hire an electrician for that.",
   "A CO alarm has gone off. After the fire department says it is safe, have a gas fitter check appliances.",
   "A smoke alarm keeps sounding with no smoke, heat or steam. Call the fire department's non-emergency line for advice."
  ],
  "stops": [
   {
    "sys": "fire-safety",
    "v": null,
    "t": "An alarm on every level and in every bedroom",
    "title": "Find every smoke alarm",
    "do": "Walk every level, including the basement, and look on each ceiling and high on the walls. Aim for a smoke alarm on every level, in every bedroom and in the hall outside the bedrooms, at least 3 m (10 ft) from the stove.",
    "careful": false
   },
   {
    "sys": "fire-safety",
    "v": null,
    "t": "Carbon monoxide alarms near where people sleep",
    "title": "Check for carbon monoxide alarms",
    "do": "Any home with a fuel-burning appliance, a wood or gas fireplace, or an attached garage should have carbon monoxide alarms. Put one in the hall outside the bedrooms and one on each level, following the maker's instructions for height and placement.",
    "careful": false
   },
   {
    "sys": "fire-safety",
    "v": null,
    "t": "An alarm on every level and in every bedroom",
    "title": "Press each test button",
    "do": "From the step ladder, press and hold each alarm's test button until it sounds, smoke and carbon monoxide alarms alike. If one stays silent or sounds weak, fit a fresh battery and test again.",
    "careful": true
   },
   {
    "sys": "fire-safety",
    "v": null,
    "t": "Linked, so one sounds them all",
    "title": "Check that linked alarms sound together",
    "do": "Press test on one linked alarm and have a helper check that every other alarm sounds too. If yours are not linked, consider replacing them with linked ones; wireless models pair by radio, with no new wiring.",
    "careful": false
   },
   {
    "sys": "fire-safety",
    "v": null,
    "t": "An alarm on every level and in every bedroom",
    "title": "Change batteries once a year",
    "do": "Replace batteries at least once a year, or as soon as an alarm chirps, using the type printed on the alarm. Most wired alarms have a backup battery, changed as the maker's instructions describe. A sealed 10-year alarm has no battery to change, so when it chirps, replace the whole alarm.",
    "careful": true
   },
   {
    "sys": "fire-safety",
    "v": null,
    "t": "Carbon monoxide alarms near where people sleep",
    "title": "Read the date on each alarm",
    "do": "Find the manufacture date on the back or side of each alarm. Replace smoke alarms 10 years after that date, or at once if there is none, and carbon monoxide alarms by the maker's date, often 5 to 10 years. Write the install date on each new alarm.",
    "careful": true
   }
  ],
  "related": [
   "house-fire",
   "carbon-monoxide",
   "emergency",
   "strange-smell"
  ],
  "sources": [
   {
    "publisher": "City of Calgary (Calgary Fire Department)",
    "url": "https://www.calgary.ca/safety/smoke-alarms.html"
   },
   {
    "publisher": "City of Calgary (Calgary Fire Department)",
    "url": "https://newsroom.calgary.ca/calgary-fire-department-encourages-calgarians-to-check-their-smoke-and-carbon-monoxide-alarms-this-weekend/"
   },
   {
    "publisher": "City of Calgary",
    "url": "https://www.calgary.ca/council/ward-2/articles/carbon-monoxide-safety.html"
   },
   {
    "publisher": "City of Calgary (Calgary Fire Department)",
    "url": "https://www.calgary.ca/content/dam/www/programs-services/public-and-personal-safety/fire-safety/fire-safety-in-your-home/cfd-home-safety-program.pdf"
   },
   {
    "publisher": "Health Canada",
    "url": "https://www.canada.ca/en/health-canada/services/home-safety/fire-safety.html"
   },
   {
    "publisher": "Health Canada",
    "url": "https://www.canada.ca/en/health-canada/services/air-quality/pollutants/carbon-monoxide/preventing-exposure.html"
   },
   {
    "publisher": "Health Canada",
    "url": "https://www.canada.ca/content/dam/hc-sc/documents/services/healthy-home/guide/healthy-home-guide.pdf"
   },
   {
    "publisher": "National Fire Protection Association",
    "url": "https://www.nfpa.org/education-and-research/home-fire-safety/smoke-alarms/installing-and-maintaining-smoke-alarms"
   },
   {
    "publisher": "National Fire Protection Association",
    "url": "https://www.nfpa.org/-/media/project/storefront/catalog/files/home-fire-safety/emac/educationalmessagesdeskreference.pdf"
   },
   {
    "publisher": "US Fire Administration",
    "url": "https://www.usfa.fema.gov/prevention/home-fires/prepare-for-fire/smoke-alarms/"
   }
  ]
 },
 {
  "id": "diy-trap",
  "name": "Clear a slow sink drain",
  "time": "45 minutes",
  "often": "When it happens",
  "group": "diy",
  "icon": "M8 3v8a4 4 0 0 0 8 0V9h4",
  "blurb": "A single slow sink is usually held up by hair, soap or grease close to the drain, in the stopper or the trap. Clearing it by hand is safer than chemical cleaners, which can burn skin and damage pipes.",
  "tools": [
   "A cup-style sink plunger",
   "A bucket and old towels",
   "Rubber gloves and eye protection",
   "Pliers, only if a nut is stiff",
   "An old toothbrush"
  ],
  "safety": [
   "If anyone has poured in a chemical drain cleaner, do not plunge or open the trap. Call a plumber and say so.",
   "Never mix drain products or use one after another. Some combinations give off toxic gas or react violently.",
   "Wear rubber gloves and eye protection. The trap holds dirty water that can splash when it comes apart.",
   "If the kitchen sink has a food disposer, cut its power before you start, and never reach into it."
  ],
  "stopIf": [
   "Several drains are slow, or a floor drain backs up. That points to the main line. Call a plumber.",
   "The trap is clean but the sink is still slow. The blockage is further along; call a plumber.",
   "The trap or its nuts are corroded metal that crumbles or will not loosen. A plumber can replace it.",
   "Chemical drain cleaner is already in the pipe. Leave the sink alone and tell the plumber what was used."
  ],
  "stops": [
   {
    "sys": "drains",
    "v": null,
    "t": "The stack and the building drain",
    "title": "Check that only one sink is slow",
    "do": "Run a little water in the other sinks and the tub. If they drain normally, the clog is close to this sink. If several are slow or gurgle, the blockage is in the shared pipes shown here, and that is a job for a plumber.",
    "careful": false
   },
   {
    "sys": "drains",
    "v": null,
    "t": "Every fixture has a trap",
    "title": "Clean the stopper or strainer",
    "do": "Lift or twist out the bathroom stopper. If it is held, unscrew the nut on the rod behind the drain under the sink, pull the rod out and lift the stopper free. Clean off the hair and sludge and run the tap; in a kitchen sink, empty and wash the strainer basket instead.",
    "careful": false
   },
   {
    "sys": "drains",
    "v": null,
    "t": "Every fixture has a trap",
    "title": "Plunge with a cup plunger",
    "do": "If it is still slow, leave the stopper out and plug the overflow hole with a wet cloth, or block the second drain of a double sink. Run enough water to cover the cup of a sink plunger, then plunge hard several times and lift off to check.",
    "careful": false
   },
   {
    "sys": "drains",
    "v": null,
    "t": "Every fixture has a trap",
    "title": "Take off and clean the trap",
    "do": "Empty the cabinet and set a bucket under the U-shaped trap. Unscrew the two large nuts by hand, using pliers only if they are stiff, and let the water drain out. Clean the trap and its washers, and look into the pipe toward the wall for more buildup. Do not run the tap while the trap is off.",
    "careful": true
   },
   {
    "sys": "drains",
    "v": null,
    "t": "Every fixture has a trap",
    "title": "Refit the trap and test it",
    "do": "Seat each washer, refit the trap, and tighten the nuts by hand, then a little more without forcing them. Refit the stopper, then run water for a minute or two with a dry towel under the trap. If a joint drips, tighten that nut a little or reseat its washer.",
    "careful": false
   },
   {
    "sys": "drains",
    "v": null,
    "t": "Branch drains slope to the stack",
    "title": "Keep grease and hair out",
    "do": "Grease poured down a sink cools and hardens on the pipe walls further along. Wipe pans and scrape plates into the garbage or compost before washing, keep a strainer in the kitchen sink, and clean the bathroom stopper whenever hair collects.",
    "careful": false
   }
  ],
  "related": [
   "slow-drains",
   "strange-smell",
   "sewer-backup"
  ],
  "sources": [
   {
    "publisher": "Health Canada",
    "url": "https://www.canada.ca/en/health-canada/services/home-safety/household-chemical-safety.html"
   },
   {
    "publisher": "Workers Compensation Board of Manitoba (SAFE Work Manitoba)",
    "url": "https://www.wcb.mb.ca/hazard-alerts/hazard-alert-safe-use-of-drain-cleaning-products/"
   },
   {
    "publisher": "Swedish Chemicals Agency (KemI)",
    "url": "https://www.kemi.se/en/chemicals-in-our-everyday-lives/advice-on-chemicals-in-your-home/drain-cleaners"
   },
   {
    "publisher": "SC Johnson (drain opener maker's directions)",
    "url": "https://drano.com/en-us/products/clogs/liquid-drain-cleaner"
   },
   {
    "publisher": "Oregon Metro",
    "url": "https://OregonMetro.gov/tools-living/healthy-home/common-hazardous-products/drain-cleaners"
   },
   {
    "publisher": "Rocky View County",
    "url": "https://www.rockyview.ca/water-utilities/wastewater/fats-oils-grease"
   },
   {
    "publisher": "City of Calgary",
    "url": "https://www.calgary.ca/water/water-utility/managing-fats-oils-grease.html"
   },
   {
    "publisher": "The Home Depot (how-to guide)",
    "url": "https://www.homedepot.com/c/ah/how-to-remove-a-sink-stopper/9ba683603be9fa5395fab90112b01e44"
   },
   {
    "publisher": "The Home Depot (how-to guide)",
    "url": "https://www.homedepot.com/c/ah/how-to-clear-sink-drains-with-a-plunger/9ba683603be9fa5395fab908566771c"
   },
   {
    "publisher": "Bob Vila",
    "url": "https://www.bobvila.com/articles/clogged-kitchen-sink/"
   }
  ]
 },
 {
  "id": "diy-sump",
  "name": "Test the sump pump",
  "time": "20 minutes",
  "often": "Each spring before the melt, and as the maker advises",
  "group": "diy",
  "icon": "M6 10v10h12V10M12 17V4M9 7l3-3 3 3",
  "blurb": "A sump pump can sit idle for months, then have to work hard through a storm or a fast melt, sometimes with the power out. A short test tells you whether it starts, empties the pit and sends the water away from the house.",
  "tools": [
   "One or two large buckets of water",
   "A flashlight",
   "Rubber gloves",
   "The pump's manual, or the maker's instructions online"
  ],
  "safety": [
   "Unplug the pump before you reach into the pit or touch the float, and keep the cord and outlet dry.",
   "Plug the pump straight into its outlet. Pump makers warn against extension cords."
  ],
  "stopIf": [
   "The pump hums without pumping, runs nonstop in dry weather, or trips its breaker. Call a plumber or electrician.",
   "Water is up to the outlets or furnace, or near the electrical panel. Stay out of the basement and call your electric utility.",
   "The discharge pipe is frozen where you cannot reach it. Call a plumber.",
   "The pump is 10 years old or more. Have a plumber replace it before it fails."
  ],
  "stops": [
   {
    "sys": "drainage",
    "v": null,
    "t": "When it fails",
    "title": "Check the pump has power",
    "do": "Follow the pump's cord to its outlet. It should plug straight into a working outlet, with no extension cord, and stay plugged in all year, winter included. If the outlet has a reset button that has tripped, press it once. If it trips again, call an electrician.",
    "careful": true
   },
   {
    "sys": "drainage",
    "v": null,
    "t": "The sump pump lifts it out",
    "title": "Clear the pit and free the float",
    "do": "Unplug the pump, lift the lid and shine a light in. Pick out any debris from the bottom, and check the float can rise and fall freely without catching on the pit wall or the cord. Plug the pump back in.",
    "careful": true
   },
   {
    "sys": "drainage",
    "v": null,
    "t": "The sump pump lifts it out",
    "title": "Check the outdoor end of the pipe",
    "do": "Find where the pump's pipe leaves the house. The end should be open and free of ice, snow and soil, and a hose or extension should carry the water at least 2 m (6 ft) from the foundation. Keep it off sidewalks, lanes and your neighbour's yard, and check your city's rules.",
    "careful": false
   },
   {
    "sys": "drainage",
    "v": null,
    "t": "The sump pump lifts it out",
    "title": "Take the hose off before a freeze",
    "do": "A flexible hose left on in winter can freeze solid and leave the pump nowhere to send water. Before freezing weather, some cities advise taking it off so water leaves the pipe onto a splash pad aimed away from the wall. Put it back in spring.",
    "careful": false
   },
   {
    "sys": "drainage",
    "v": null,
    "t": "The sump pump lifts it out",
    "title": "Pour in water and watch it start",
    "do": "With the pump plugged in, pour water slowly into the pit, keeping the cord and outlet dry. When the water lifts the float, the pump should start on its own and empty the pit quickly. Ask a helper outside to confirm water comes out of the pipe.",
    "careful": true
   },
   {
    "sys": "drainage",
    "v": null,
    "t": "When it fails",
    "title": "Check that it stops and stays off",
    "do": "The pump should shut off once the water drops, and water should not rush back into the pit from the pipe. If it does, the check valve may be missing or failed, so have a plumber fit or replace it. If the pump keeps running in an empty pit, unplug it and check the float.",
    "careful": true
   },
   {
    "sys": "drainage",
    "v": null,
    "t": "When it fails",
    "title": "Test the battery backup",
    "do": "If there is a backup pump, test it the way its manual says. Usually you unplug the main pump and pour in water until the backup starts, or press a test button. Plug the main pump back in when you finish.",
    "careful": true
   },
   {
    "sys": "drainage",
    "v": null,
    "t": "When it fails",
    "title": "Test the alarm and close the pit",
    "do": "If there is a high-water alarm, press its test button, or follow the maker's test. Refit the pit lid, and reseal it if it was sealed for radon. If you have no backup or alarm, ask a plumber about adding them.",
    "careful": false
   }
  ],
  "related": [
   "basement-flood",
   "storm",
   "water-on-floor",
   "going-away"
  ],
  "sources": [
   {
    "publisher": "City of Calgary",
    "url": "https://www.calgary.ca/environment/resources/climate-ready-measures-drainage-and-water-management.html"
   },
   {
    "publisher": "City of Calgary",
    "url": "https://calgary.ca/stormdrains"
   },
   {
    "publisher": "City of Edmonton",
    "url": "https://www.edmonton.ca/city_government/documents/PDF/flood_tips1.pdf"
   },
   {
    "publisher": "EPCOR (Edmonton drainage utility)",
    "url": "https://www.epcor.com/products-services/drainage/flooding-flood-prevention/flood-prevention-homeowner-maintenance/Pages/weeping-tile-and-sump-pumps.aspx"
   },
   {
    "publisher": "EPCOR (Edmonton drainage utility)",
    "url": "https://epcor.com/ca/en/ab/edmonton/safety/home/flood-prevention-at-home/weeping-tile-sump-pump.html"
   },
   {
    "publisher": "EPCOR (Edmonton drainage utility)",
    "url": "https://www.epcor.com/products-services/drainage/flooding-flood-prevention/Documents/weeping-tile.pdf"
   },
   {
    "publisher": "City of Winnipeg",
    "url": "https://legacy.winnipeg.ca/waterandwaste/drainageFlooding/lotGrading/sumpPumpDischargeViolationQA.stm"
   },
   {
    "publisher": "Liberty Pumps (installation manual)",
    "url": "https://libertypumps.com/Portals/0/Files/Install%20Manuals/English/7387000_EN.pdf"
   },
   {
    "publisher": "Pentair (sump pump troubleshooting FAQ)",
    "url": "https://www.pentair.com/en-us/education-support/frequently-asked-questions/troubleshooting-faq.html"
   },
   {
    "publisher": "Pentair",
    "url": "https://www.pentair.com/en-us/education-support/water-education-center/flood-awareness-and-prevention/sump-pump-troubleshooting.html"
   }
  ]
 },
 {
  "id": "diy-backwater",
  "name": "Inspect and clean a backwater valve",
  "time": "30 minutes",
  "often": "Once a year, on a dry day",
  "group": "diy",
  "icon": "M3 12h7l4-5M14 12h7M10 12v5",
  "blurb": "A backwater valve keeps sewage out of the basement only if its flap can close. Debris caught in the valve can hold it open, so a valve nobody has looked at in years may fail in the next big storm.",
  "tools": [
   "Rubber gloves and safety glasses",
   "A flashlight",
   "A bucket of water or a garden hose",
   "Rags or paper towels",
   "A spare cover seal, if the maker sells one",
   "The maker's instructions for your valve"
  ],
  "safety": [
   "Work on a dry day. Never open it in heavy rain or a fast melt, when it may be holding sewage back.",
   "Wear rubber gloves and safety glasses. Sewage carries bacteria, so wash your hands and tools well afterwards.",
   "Ask everyone not to flush, shower or run water while the cover is off.",
   "Designs differ. Read the maker's instructions for your valve before you open it."
  ],
  "stopIf": [
   "The valve is full of standing sewage on a dry day. The line beyond may be blocked; call a plumber.",
   "The flap is cracked, warped or missing, or still sticks after cleaning. A licensed plumber can repair or replace it.",
   "The cover will not come off, or its threads or seal are damaged. Call a plumber rather than forcing it.",
   "You cannot find the valve, or flooring covers it. A plumber can locate it and make it reachable."
  ],
  "stops": [
   {
    "sys": "drains",
    "v": "backwater",
    "t": "Normally everything flows out",
    "title": "Find the access cover",
    "do": "The valve sits in the main drain under the basement floor, near where the drain leaves the house. Look for an access cover set in the floor, often with a clear lid, and clear off anything stored on it. Small valves fitted to a single floor drain need less care; follow their maker's instructions.",
    "careful": false
   },
   {
    "sys": "drains",
    "v": "backwater",
    "t": "A big storm fills the main",
    "title": "Choose a dry, settled day",
    "do": "Open it only in dry weather, after the sewers have had time to drain. In heavy rain or a fast melt the city main can run full, and the flap may be the only thing holding sewage out of the basement.",
    "careful": true
   },
   {
    "sys": "drains",
    "v": "backwater",
    "t": "The flap closes",
    "title": "Look in, then open the cover",
    "do": "Shine a flashlight through the clear lid first and note where the flap sits and whether anything is caught on it. With gloves and glasses on, open the cover the way the maker describes and set it on a rag, seal side up.",
    "careful": true
   },
   {
    "sys": "drains",
    "v": "backwater",
    "t": "The flap closes",
    "title": "Clear debris and check the flap",
    "do": "Pick out any paper, grease or debris, and rinse the flap and its seat with a bucket of water or a hose. Lift the flap gently with a gloved hand and let go. It should swing freely and fall back to where it rests.",
    "careful": false
   },
   {
    "sys": "drains",
    "v": "backwater",
    "t": "The flap closes",
    "title": "Check the seal and close up",
    "do": "Wipe the cover's rubber ring and the groove it sits in. Replace the ring if it is cracked, flattened or missing, using the maker's part, then refit the cover as the maker describes so it seals tight.",
    "careful": true
   },
   {
    "sys": "drains",
    "v": "backwater",
    "t": "Normally everything flows out",
    "title": "Test it and wash up",
    "do": "Run a tap and flush a toilet, and watch through the clear lid as the water passes. Check that the cover stays dry. Wash your hands, gloves and tools, and note the date for next year.",
    "careful": false
   }
  ],
  "related": [
   "sewer-backup",
   "storm",
   "basement-flood",
   "slow-drains"
  ],
  "sources": [
   {
    "publisher": "City of Calgary",
    "url": "https://calgary.ca/property-owners/home-maintenance.html"
   },
   {
    "publisher": "EPCOR",
    "url": "https://epcor.com/ca/en/ab/edmonton/safety/home/flood-prevention-at-home/backwater-valve.html"
   },
   {
    "publisher": "EPCOR",
    "url": "https://www.epcor.com:443/products-services/drainage/flooding-flood-prevention/Documents/exterior-backwatervalve.pdf"
   },
   {
    "publisher": "City of Hamilton",
    "url": "https://hamilton.ca/home-neighbourhood/house-home/basement-flooding/protective-plumbing-devices"
   },
   {
    "publisher": "City of Ann Arbor",
    "url": "https://www.a2gov.org/media/hslbffku/whole-house-check-valve-maintenance.pdf"
   },
   {
    "publisher": "City of Cambridge, Massachusetts",
    "url": "https://www.cambridgema.gov:443/-/media/Files/publicworksdepartment/Brochures/BackflowBrochure_032013.pdf"
   },
   {
    "publisher": "City of Windsor",
    "url": "https://citywindsor.ca/residents/environment/climate-change-adaptation/climate-resilient-home/Backwater-Valve"
   },
   {
    "publisher": "City of Ottawa",
    "url": "https://documents.ottawa.ca/sites/default/files/rppp_faq_en.pdf"
   },
   {
    "publisher": "City of Winnipeg",
    "url": "https://www.winnipeg.ca/people-culture/our-city-our-stories/5-tips-keeping-your-basement-dry-during-spring-melt"
   },
   {
    "publisher": "City of Fort Saskatchewan",
    "url": "https://www.fortsask.ca/residents/utilities/drainage-sewer-services/sewer-education/"
   }
  ]
 },
 {
  "id": "diy-grading",
  "name": "Check the grading and downspouts",
  "time": "1 hour to check, longer to regrade",
  "often": "Every spring once the snow is gone, and after heavy rain",
  "group": "diy",
  "icon": "M3 18 21 12M5 8h4v6M14 6l4 4",
  "blurb": "Much of the water that reaches a basement starts as rain or snowmelt landing beside the wall. An hour each spring spent on the downspouts, the slope of the soil and the window wells keeps that water moving away from the house.",
  "tools": [
   "A tape measure",
   "A straight board about 2 m long, and a level",
   "Stakes or flags to mark low spots",
   "A shovel, rake and wheelbarrow if you regrade"
  ],
  "safety": [
   "Before you dig or drive in stakes, book a free utility locate through your province's one-call service. In Alberta, ask at least three full working days ahead.",
   "Do not bury the gas meter, its pipe or its shut-off valve with soil, stones or mulch.",
   "Keep added soil well below any wall vents for the furnace, water heater or dryer."
  ],
  "stopIf": [
   "Water still gets in after the downspouts and slope are fixed. Call a basement waterproofing contractor.",
   "A crack is wider at the top than the bottom, or a wall bows inward. Call a structural engineer.",
   "Water flows toward your house from a neighbour's lot or a shared swale. Call your city before regrading.",
   "Getting the slope would bury the siding or a window sill. Call a landscaper or grading contractor."
  ],
  "stops": [
   {
    "sys": "drainage",
    "v": null,
    "t": "The roof collects it, the eavestroughs catch it",
    "title": "Watch the eavestroughs in a steady rain",
    "do": "In a steady rain, watch from the ground as you walk around the house. Water should flow into every downspout, with none spilling over the eavestrough or dripping from joints. On a dry day, stains on the siding or holes worn in the soil below show where it spills.",
    "careful": false
   },
   {
    "sys": "drainage",
    "v": null,
    "t": "Downspouts carry it away from the wall",
    "title": "Extend every downspout 2 m from the wall",
    "do": "Each downspout needs an extension or splash pad that carries water at least 2 m (6 ft) from the foundation, onto ground that slopes away. Point it toward the front or back of the lot, away from neighbours. Calgary also requires it to end at least 2 m from any sidewalk or lane.",
    "careful": false
   },
   {
    "sys": "drainage",
    "v": null,
    "t": "The ground slopes away from the house",
    "title": "Measure the slope beside the wall",
    "do": "Rest one end of a straight 2 m board on the soil at the wall, hold it level, and measure down from the far end to the ground. Calgary prefers a drop of 10 to 20 cm over those 2 m, a slope of 5 to 10%; check your own city's rule.",
    "careful": false
   },
   {
    "sys": "drainage",
    "v": "wet-basement",
    "t": "Surface water, over the top",
    "title": "Mark low spots and sunken paving",
    "do": "After rain or melt, look for puddles within 2 m of the wall, and for soil that has sunk along the foundation, beside steps and under decks. Walks, patios and driveways that have settled toward the house send water to the wall too. Mark each spot with a stake or flag.",
    "careful": false
   },
   {
    "sys": "drainage",
    "v": "wet-basement",
    "t": "Surface water, over the top",
    "title": "Clear and check each window well",
    "do": "Clear leaves, snow and litter from each window well. Its rim should stand 10 to 15 cm above the soil, with the ground sloping away from it. A cover helps keep out rain and snow; over a bedroom window, use one that opens easily from inside and meets local escape rules.",
    "careful": false
   },
   {
    "sys": "drainage",
    "v": null,
    "t": "The ground slopes away from the house",
    "title": "Top up low spots with clay-rich soil",
    "do": "Fill settled spots with clay-rich soil, which sheds water better than topsoil. Add it in thin layers, firming each one down so it settles less, and shape it to fall away from the wall. Keep it clear of the gas meter, its pipe and any wall vents.",
    "careful": true
   },
   {
    "sys": "structure",
    "v": "wall-layers",
    "t": "Siding sheds the rain",
    "title": "Keep the soil below the siding",
    "do": "Never raise the soil onto the siding. Codes call for at least 200 mm (8 in) between the ground and siding that moisture can damage, such as wood, so leave the foundation showing. If you cannot get the slope without burying siding or a sill, stop.",
    "careful": false
   },
   {
    "sys": "drainage",
    "v": "wet-basement",
    "t": "Through a crack in the wall",
    "title": "Check inside after the next big rain",
    "do": "After the next heavy rain or fast thaw, look at the basement walls and the edge of the floor for damp lines, drips or a white crust. If water still gets in, note where and when; those two clues point to the source.",
    "careful": false
   }
  ],
  "related": [
   "basement-flood",
   "storm",
   "water-on-floor",
   "sewer-backup"
  ],
  "sources": [
   {
    "publisher": "Public Safety Canada (Get Prepared)",
    "url": "https://www.canada.ca/en/services/policing/emergencies/preparedness/get-prepared/hazards-emergencies/floods/how-prepare.html"
   },
   {
    "publisher": "Government of Canada (#FloodReady)",
    "url": "https://www.canada.ca/en/campaign/flood-ready/infographic-04.html"
   },
   {
    "publisher": "CMHC, Avoiding Basement Flooding (hosted by the City of Saskatoon)",
    "url": "https://www.saskatoon.ca/sites/default/files/documents/avoiding_basement_flooding.pdf"
   },
   {
    "publisher": "City of Calgary",
    "url": "https://www.calgary.ca/UEP/Water/Documents/Water-Documents/2016-04-29%20Lot%20Drainage%20Flowchart.pdf"
   },
   {
    "publisher": "City of Calgary",
    "url": "https://www.calgary.ca/water/stormwater/drainage-information-for-homeowners.html"
   },
   {
    "publisher": "City of Edmonton",
    "url": "https://www.edmonton.ca/residential_neighbourhoods/documents/LotGradingMaintenance.pdf"
   },
   {
    "publisher": "Pacific Northwest National Laboratory (US DOE Building America Solution Center)",
    "url": "https://basc.pnnl.gov/resource-guides/final-grade-slopes-away-foundation"
   },
   {
    "publisher": "Vancouver Building By-law 2014, Division B 9.27 (based on the National Building Code of Canada)",
    "url": "https://free.bcpublications.ca/civix/document/id/public/vbbl2014/ep001029.27"
   },
   {
    "publisher": "Intact Centre on Climate Adaptation, University of Waterloo (hosted by Halifax Regional Municipality)",
    "url": "https://cdn.halifax.ca/sites/default/files/documents/about-the-city/energy-environment/aoda-intactcenter_homefloodprotection-v2.pdf"
   },
   {
    "publisher": "Government of Prince Edward Island",
    "url": "https://princeedwardisland.ca/en/information/environment-energy-and-climate-action/flooding-and-home-resilience"
   }
  ]
 },
 {
  "id": "diy-outdoor-taps",
  "name": "Winterize outdoor taps and hoses",
  "time": "30 minutes",
  "often": "Every autumn, before the first frost",
  "group": "diy",
  "icon": "M4 8h9a3 3 0 0 1 3 3v2M13 5v3M16 16v3",
  "blurb": "Water left in an outdoor tap, its pipe or a hose can freeze and split the pipe inside the wall. The damage often stays hidden until the tap is turned on in spring.",
  "tools": [
   "A bucket and an old towel",
   "A flashlight",
   "Tags or masking tape and a marker",
   "A dry place indoors to store hoses"
  ],
  "safety": [
   "Know where the main water shut-off is before you start, in case a valve or pipe begins to leak.",
   "Do not force a stiff indoor valve. Old valves can snap and flood the basement.",
   "Never thaw a frozen tap or pipe with a flame. It can start a fire or burst the pipe."
  ],
  "stopIf": [
   "A tap or its pipe is already frozen. Call a plumber; never thaw it with a flame.",
   "The indoor valve will not close fully, or water keeps running out of the tap. Call a plumber.",
   "A tap leaks inside the wall or drips into the basement when used. A plumber can replace it.",
   "You have an underground sprinkler system. Book a qualified irrigation contractor to blow out the lines."
  ],
  "stops": [
   {
    "sys": "water-supply",
    "v": null,
    "t": "Outdoor taps need a frost-free valve",
    "title": "Disconnect and drain every hose",
    "do": "Unscrew every hose from its tap, along with any splitter, timer or nozzle. Drain the hoses and store them out of the cold. A hose left on holds water in the tap, which is how frost-free taps freeze and split.",
    "careful": false
   },
   {
    "sys": "water-supply",
    "v": "frozen",
    "t": "Where pipes freeze",
    "title": "Work out which kind of tap",
    "do": "Inside, find where each tap's pipe comes through the wall. A frost-free tap has a long body that reaches into the heated house, with its valve at the inner end. A plain tap has a short body and usually its own shut-off valve on the pipe inside; if unsure, treat it as plain.",
    "careful": false
   },
   {
    "sys": "water-supply",
    "v": null,
    "t": "Outdoor taps need a frost-free valve",
    "title": "Check that frost-free taps drain",
    "do": "Do this before you close any indoor valve. With the hose off, open each frost-free tap for a moment, then close it. A little water should run out of the spout and then stop. If it keeps dripping, or water shows up indoors, call a plumber before the cold arrives.",
    "careful": false
   },
   {
    "sys": "water-supply",
    "v": null,
    "t": "Outdoor taps need a frost-free valve",
    "title": "Close the indoor valve",
    "do": "Follow the pipe back from each plain tap to its shut-off valve, close it, and tag it. Do the same for a frost-free tap that has its own indoor valve. In a house with a water manifold, the tap may have its own valve there. Then open the outdoor tap and leave it open.",
    "careful": true
   },
   {
    "sys": "water-supply",
    "v": null,
    "t": "Outdoor taps need a frost-free valve",
    "title": "Drain what is left in the pipe",
    "do": "If the indoor valve has a small cap on its side, hold a bucket under it and unscrew the cap. Water left between the valve and the open tap drains out. When it stops, put the cap back on.",
    "careful": false
   },
   {
    "sys": "water-supply",
    "v": null,
    "t": "A service line from the street",
    "title": "Have sprinkler lines blown out",
    "do": "Sprinkler lines are usually buried shallow, so water left in them can freeze and split them. If you have a system, book a qualified irrigation contractor to shut it down and clear the lines with compressed air before the ground freezes.",
    "careful": false
   }
  ],
  "related": [
   "frozen-pipes",
   "before-winter",
   "going-away",
   "leaks"
  ],
  "sources": [
   {
    "publisher": "City of Calgary",
    "url": "https://www.calgary.ca/water/customer-service/service-valves.html"
   },
   {
    "publisher": "City of Toronto",
    "url": "https://www.toronto.ca/services-payments/water-environment/pipe-leak-or-burst/"
   },
   {
    "publisher": "Bob Vila",
    "url": "https://bobvila.com/articles/turn-off-water/"
   },
   {
    "publisher": "City of Calgary",
    "url": "https://calgary.ca/property-owners/home-maintenance.html"
   },
   {
    "publisher": "City of Toronto",
    "url": "https://www.toronto.ca/services-payments/water-environment/your-water-pipes-meter/water-related-help-advice/prevent-or-thaw-frozen-pipes/"
   },
   {
    "publisher": "City of Winnipeg",
    "url": "https://winnipeg.ca/services-programs/water-wastewater/water/frozen-water-pipes/prevention"
   },
   {
    "publisher": "City of Hamilton",
    "url": "https://hamilton.ca/node/3005"
   },
   {
    "publisher": "Salmon Plumbing (London, Ontario plumber)",
    "url": "https://salmonplumbing.com/shutting-down-outdoor-taps/"
   },
   {
    "publisher": "Inspect and Test (home inspection guide)",
    "url": "https://inspectandtest.net/guides/frost-free-hose-bib/"
   },
   {
    "publisher": "Kansas State University Research and Extension",
    "url": "https://www.ksre.k-state.edu/news/stories/2022/10/horticulture-garden-equipment-maintenance.html"
   }
  ]
 },
 {
  "id": "diy-tank-flush",
  "name": "Flush a tank water heater",
  "time": "1 to 2 hours, plus time to cool",
  "often": "Once a year, or as the maker advises",
  "group": "diy",
  "icon": "M7 4h10v15H7zM12 19v2M7 9h10",
  "blurb": "Minerals settle on the bottom of the tank as sediment, which can lower its efficiency and may shorten its life. A yearly flush removes loose sediment, and a quick test of the relief valve checks the part that guards against too much heat or pressure.",
  "tools": [
   "A garden hose long enough to reach a floor drain",
   "A bucket",
   "Work gloves and safety glasses",
   "A flashlight",
   "The heater's manual, or the instructions on its label"
  ],
  "safety": [
   "Tank water is often stored near 60 °C, hot enough to burn skin in seconds. Let it cool and wear gloves.",
   "Never turn the heat back on, gas or electric, until the tank is full of water again, as makers instruct.",
   "Anyone with a weakened immune system should stay away while the tank drains, as the spray can carry bacteria.",
   "Follow the maker's steps on the tank's label or in its manual. Models differ."
  ],
  "stopIf": [
   "You smell gas. Leave the house and call the gas emergency line or 911 from outside.",
   "A valve keeps dripping after you close it, or water pools under the tank. Call a plumber.",
   "The relief valve lets out no water when lifted, or its pipe is missing or capped. Call a plumber.",
   "The pilot or burner will not light by following the label. Call a licensed gas fitter."
  ],
  "stops": [
   {
    "sys": "house",
    "v": null,
    "t": "It all meets in the mechanical room",
    "title": "Find the heater's valves and floor drain",
    "do": "Find the cold water valve on the pipe at the top of the tank, the drain valve near the bottom, and the nearest floor drain. A gas pipe means a gas heater; a heavy cable and no gas pipe means electric. Tankless heaters are cleaned differently, so follow their maker's steps instead.",
    "careful": false
   },
   {
    "sys": "hot-water",
    "v": null,
    "t": "A burner heats the tank from below",
    "title": "Turn off a gas heater at its control",
    "do": "Turn the gas control on the heater to off, as the maker's draining steps say, and note its settings so you can restore them. Touch nothing else on the gas line.",
    "careful": true
   },
   {
    "sys": "hot-water",
    "v": "tank-elec",
    "t": "The panel feeds a 240 volt circuit",
    "title": "Switch off an electric heater's breaker",
    "do": "Switch off the heater's breaker at the panel. It is usually a double breaker and should be labelled; if you cannot tell which it is, call an electrician. Never remove the panel's cover, and leave the breaker off until the tank is full again.",
    "careful": true
   },
   {
    "sys": "hot-water",
    "v": null,
    "t": "Cold water enters at the bottom",
    "title": "Let it cool, then drain a little",
    "do": "Let the water cool. Attach a hose to the drain valve and run it to the floor drain, keeping the far end lower than the valve. For a quick clean, open the valve with the cold supply on, let a few litres run out, close it and skip to the relief valve step.",
    "careful": true
   },
   {
    "sys": "water-supply",
    "v": null,
    "t": "One branch feeds the water heater",
    "title": "Empty the tank for a full flush",
    "do": "Close the cold water valve at the top of the tank, open a hot tap on a floor above to help it drain, and open the drain valve. Once the tank is empty, open the cold valve to send fresh water through until it runs clear from the hose.",
    "careful": true
   },
   {
    "sys": "hot-water",
    "v": null,
    "t": "Hot water leaves from the top",
    "title": "Close the drain and refill the tank",
    "do": "Close the drain valve and take off the hose. Open the cold valve fully, and leave the hot tap upstairs running until water flows steadily with no spurts of air. Then the tank is full, and you can close the tap.",
    "careful": false
   },
   {
    "sys": "hot-water",
    "v": null,
    "t": "Two safety parts",
    "title": "Test the relief valve",
    "do": "Check that a pipe runs from the relief valve down toward the floor, and put a bucket under its end. Keep your hands and feet clear, as the water can be hot. Lift the lever partway for a moment so water flows, then let it snap back. If it keeps dripping or nothing came out, call a plumber.",
    "careful": true
   },
   {
    "sys": "hot-water",
    "v": "tank-elec",
    "t": "Two elements take turns",
    "title": "Turn the heat back on",
    "do": "For gas, turn the control back to the settings you noted, relighting the pilot only by following the label. For electric, switch the breaker back on now that the tank is full. Check the drain valve for drips over the next day.",
    "careful": true
   }
  ],
  "related": [
   "no-hot-water",
   "leaks",
   "gas-leak",
   "carbon-monoxide"
  ],
  "sources": [
   {
    "publisher": "GE Appliances",
    "url": "https://products.geappliances.com/appliance/gea-support-search-content?contentId=39723"
   },
   {
    "publisher": "GE Appliances (electric water heater use and care manual)",
    "url": "https://www.manualsdir.com/manuals/109255/ge-geh50dxsrga.html?page=12"
   },
   {
    "publisher": "Kenmore (gas water heater owner's manual)",
    "url": "https://www.manualslib.com/manual/85795/Kenmore-153.html?page=14"
   },
   {
    "publisher": "A. O. Smith (gas water heater owner's manual)",
    "url": "https://www.manualsdir.com/manuals/32847/ao-smith-185874-001.html?page=27"
   },
   {
    "publisher": "The Home Depot (how-to guide)",
    "url": "https://www.homedepot.com/c/ah/how-to-flush-a-water-heater/9ba683603be9fa5395fab901d7efffcd"
   },
   {
    "publisher": "Alberta Health Services (MyHealth.Alberta.ca)",
    "url": "https://myhealth.alberta.ca/Alberta/Pages/Flushing-Your-Water-Heater.aspx"
   },
   {
    "publisher": "City of Thornton, Colorado",
    "url": "https://www.thorntonco.gov/media/file/water-heater-flush-guidance"
   },
   {
    "publisher": "Pacific Northwest National Laboratory (US DOE Building America Solution Center)",
    "url": "https://basc.pnnl.gov/diy-guides/flush-water-heater-tank"
   },
   {
    "publisher": "Government of Canada (Public Health Agency of Canada)",
    "url": "https://www.canada.ca/en/public-health/services/water-temperature-burns-scalds.html"
   },
   {
    "publisher": "Canada Safety Council",
    "url": "https://canadasafetycouncil.org/heated-debate-about-hot-water/"
   }
  ]
 },
 {
  "id": "diy-rating-plate",
  "name": "Find the age of your furnace and water heater",
  "time": "30 minutes",
  "often": "Once, then whenever equipment is replaced",
  "group": "diy",
  "icon": "M4 6h16v12H4zM7 10h10M7 14h6",
  "blurb": "Every furnace, water heater and air conditioner carries a plate with its model, serial number and size. The serial number usually holds the year it was made, and knowing each age lets you plan a replacement before a breakdown forces one.",
  "tools": [
   "A flashlight",
   "A phone to photograph each plate",
   "A notebook or your home records file"
  ],
  "safety": [
   "Switch the furnace off at its service switch before removing any panel. Never touch wiring, gas parts or the burner.",
   "Put each panel back the way it came off. A safety switch stops the furnace running with its door off.",
   "Read the outdoor unit's plate from outside the cabinet. Do not remove its panels; live wiring sits behind them."
  ],
  "stopIf": [
   "You smell gas. Leave the house and call the gas emergency line or 911 from outside.",
   "You see soot, scorch marks or melted plastic near the furnace or water heater. Call a licensed gas fitter.",
   "Water pools under the water heater, or rust shows at its base. Call a plumber.",
   "A panel will not go back on properly, or the furnace will not restart. Call a heating technician."
  ],
  "stops": [
   {
    "sys": "heating",
    "v": null,
    "t": "Gas burns in a sealed chamber",
    "title": "Find the furnace's rating plate",
    "do": "Look on the outside of the cabinet first. If the plate is not there, switch the furnace off at its service switch, which looks like a light switch, and lift off the furnace's front panel. The plate is often inside a panel or on the cabinet wall.",
    "careful": true
   },
   {
    "sys": "heating",
    "v": null,
    "t": "The blower sends warm air to every room",
    "title": "Photograph the plate, then close up",
    "do": "Photograph the whole plate, and note the model number, serial number and input rating in BTU per hour. Put the panel back the way it came off, switch the furnace on, and check it starts at the next call for heat.",
    "careful": true
   },
   {
    "sys": "hot-water",
    "v": null,
    "t": "Two safety parts",
    "title": "Read the water heater's label",
    "do": "The water heater's rating plate is a label on the side of the tank. Note the model, the serial number, the capacity in litres or gallons, and the fuel. Read it without touching the gas control or the vent pipe.",
    "careful": false
   },
   {
    "sys": "cooling",
    "v": null,
    "t": "The outdoor unit gets rid of the heat",
    "title": "Read the outdoor unit's plate",
    "do": "Go outside to the air conditioner or heat pump, where the plate sits on the cabinet in a spot that varies by maker. Without opening any panel, note the model, serial number and refrigerant type. The maker can tell you the cooling size from the model number.",
    "careful": false
   },
   {
    "sys": "house",
    "v": null,
    "t": "It all meets in the mechanical room",
    "title": "Decode the date from the serial number",
    "do": "Some units carry a printed date. More often the date is coded in the serial number, and each maker uses its own code, so check the maker's website or call its customer line with both numbers. If the serial holds no date, the maker may still have a record.",
    "careful": false
   },
   {
    "sys": "house",
    "v": null,
    "t": "It all meets in the mechanical room",
    "title": "Keep a record with the photos",
    "do": "Keep the photos and a note of each unit's model, serial number and year in your home records, and add the date of each service. A technician or a warranty claim will need them.",
    "careful": false
   },
   {
    "sys": "heating",
    "v": "furnace-mid",
    "t": "One heat exchanger, hot exhaust",
    "title": "Compare each age with a typical life",
    "do": "As a rough guide, start planning a replacement once a furnace passes about 15 years, or an air conditioner, heat pump or tank water heater passes about 10. A unit past that age can keep working, so have it checked at each service.",
    "careful": false
   }
  ],
  "related": [
   "moved-in",
   "older-home",
   "leaks",
   "carbon-monoxide"
  ],
  "sources": [
   {
    "publisher": "Lennox (manufacturer FAQ)",
    "url": "https://www.lennox.com/residential/support/faqs/model-serial-numbers-heating"
   },
   {
    "publisher": "Goodman (manufacturer FAQ)",
    "url": "https://www.goodmanmfg.com/resources/faq/registration/how-can-i-confirm-the-model-and-serial-numbers-for-my-heating-system"
   },
   {
    "publisher": "Bryant (furnace user manual)",
    "url": "https://www.manualsdir.com/manuals/55557/bryant-359bav.html?page=3"
   },
   {
    "publisher": "Carrier (furnace user manual)",
    "url": "https://www.manualslib.com/manual/635447/Carrier-58uvb.html?page=8"
   },
   {
    "publisher": "Goodman (manufacturer FAQ)",
    "url": "https://www.goodmanmfg.com/resources/faq/registration/how-can-i-confirm-the-model-and-serial-numbers-for-my-cooling-system"
   },
   {
    "publisher": "Fujitsu General (support article)",
    "url": "https://assist.fujitsugeneral.com.au/support/solutions/articles/6000285881-where-to-find-the-outdoor-unit-model-and-serial-number"
   },
   {
    "publisher": "HVACDirect (equipment guide)",
    "url": "https://hvacdirect.com/how-to-read-ac-unit-model-number.html"
   },
   {
    "publisher": "InspectApedia",
    "url": "https://inspectapedia.com/plumbing/Water_Heater_Age.php"
   },
   {
    "publisher": "Building Center (water heater age guide)",
    "url": "https://www.building-center.org/ecosmart/"
   },
   {
    "publisher": "ENERGY STAR (US Environmental Protection Agency)",
    "url": "https://www.energystar.gov/saveathome/heating-cooling/replace"
   }
  ]
 },
 {
  "id": "diy-radiators",
  "name": "Bleed radiators and check boiler pressure",
  "time": "30 minutes, plus time for the radiators to cool",
  "often": "Each autumn, and when a radiator is cold at the top",
  "group": "diy",
  "icon": "M5 7v10M9 7v10M13 7v10M17 7v10M3 17h18",
  "blurb": "Air collects at the top of radiators in a hot-water system and stops them heating fully. Letting it out takes minutes, and a look at the boiler's pressure gauge before and after tells you whether the system is holding its water.",
  "tools": [
   "A radiator key, or a flat screwdriver for slotted valves",
   "An old towel",
   "A small cup or container",
   "Paper and a pen for the gauge readings",
   "A flashlight",
   "The boiler's manual"
  ],
  "safety": [
   "Work on cool radiators only. Water from a hot system can scald.",
   "Open a bleed valve only about a quarter turn. Opened too far, the screw can come right out.",
   "Protect the floor with a towel. The water that comes out can be dark and stain carpet or wood.",
   "In an older house, leave any white or grey wrap on the boiler or its pipes alone. It may contain asbestos."
  ],
  "stopIf": [
   "The boiler has a glass tube showing the water level. That is a steam system; call a heating technician.",
   "The pressure stays low after bleeding, or keeps dropping over the next few days. Call a heating technician.",
   "Water drips from the relief valve, or pressure nears the rating on its tag. Call a heating technician.",
   "You smell gas or a carbon monoxide alarm sounds. Get everyone out, then call 911 or the gas emergency line from outside."
  ],
  "stops": [
   {
    "sys": "heating",
    "v": "boiler",
    "t": "Cooler water returns",
    "title": "Find the radiators that need it",
    "do": "With the heat on, touch each radiator lightly and briefly, since it may be hot. One that is warm at the bottom and cool at the top has trapped air. Its bleed valve sits at a top corner, with a square end for a key or a slot for a screwdriver; if there is none, call a heating technician.",
    "careful": true
   },
   {
    "sys": "heating",
    "v": "boiler",
    "t": "A pump circulates it",
    "title": "Turn the heat off and let it cool",
    "do": "Turn every thermostat all the way down, or switch the boiler off at its service switch, so the pump stops. Wait until the radiators are cool to the touch. Air settles at the top once the water is still, and cool water cannot scald you.",
    "careful": true
   },
   {
    "sys": "heating",
    "v": "boiler",
    "t": "The boiler heats water",
    "title": "Read the pressure gauge cold",
    "do": "Find the pressure gauge on the boiler, which may read in psi, bar or kPa, and write down the reading while the system is cold. The boiler's manual or label gives its normal cold range. A reading well below that means the system is short of water.",
    "careful": false
   },
   {
    "sys": "heating",
    "v": "boiler",
    "t": "Radiators warm the room",
    "title": "Bleed each radiator in turn",
    "do": "Hold the towel and cup under the valve, and turn the key or screwdriver about a quarter turn counterclockwise. Air will hiss out; close the valve as soon as water runs steadily with no spitting, and wipe it dry. If a valve will not turn with gentle pressure, leave it for a heating technician.",
    "careful": true
   },
   {
    "sys": "heating",
    "v": "boiler",
    "t": "The boiler heats water",
    "title": "Read the gauge again",
    "do": "Go back to the boiler and read the gauge again. Many systems top themselves up through an automatic fill valve, so the reading should return close to where it started. If it stays low, call a heating technician, unless the manual shows owners how to top it up.",
    "careful": true
   },
   {
    "sys": "heating",
    "v": "boiler",
    "t": "The expansion tank absorbs pressure",
    "title": "Turn the heat on and check",
    "do": "Switch the boiler back on if you turned it off, and turn the thermostats up. Once the system is hot, check that each radiator is warm from top to bottom and that the gauge has risen a little, which is normal as the water expands. Look at the relief valve's outlet pipe for drips.",
    "careful": false
   }
  ],
  "related": [
   "no-heat",
   "cold-room",
   "before-winter",
   "built-before-1960",
   "carbon-monoxide",
   "hidden-materials"
  ],
  "sources": [
   {
    "publisher": "US Department of Energy, Energy Saver",
    "url": "https://www.energy.gov/energysaver/furnaces-and-boilers"
   },
   {
    "publisher": "Health Canada",
    "url": "https://www.canada.ca/en/health-canada/services/air-quality/indoor-air-contaminants/health-risks-asbestos.html"
   }
  ]
 },
 {
  "id": "diy-hrv",
  "name": "Clean the ventilator (HRV or ERV)",
  "time": "45 minutes, plus drying time",
  "often": "Filters every 2 to 3 months; the core once a year",
  "group": "diy",
  "icon": "M4 8h16l-3-3M20 16H4l3 3",
  "blurb": "A ventilator swaps stale indoor air for fresh outdoor air all day, but only if air can get through it. Clogged filters or a blocked hood cut the fresh air, and the house can turn stuffy and damp, with wet windows in winter.",
  "tools": [
   "The ventilator's manual",
   "A vacuum with a soft brush",
   "Mild dish soap",
   "A laundry tub or bathtub",
   "Towels",
   "A flashlight",
   "A cup of water",
   "A long-handled brush for the outdoor hoods"
  ],
  "safety": [
   "Switch the unit off and unplug it before opening it. The fans can restart by themselves on a timer.",
   "Read the maker's manual first. Filters, cores and drains differ from one unit to the next.",
   "Handle the core gently. Its thin plates bend easily, and a damaged core may need replacing.",
   "Never climb a ladder on snow or ice to reach a hood. Clear it from the ground or call a ventilation contractor."
  ],
  "stopIf": [
   "Water leaks from the unit, or ice builds up inside it or on its ducts. Call a ventilation contractor.",
   "A fan rattles or will not run, or the unit smells of burning. Unplug it and call a ventilation contractor.",
   "Windows stay wet in winter even with clean filters. Have a ventilation contractor measure the airflow.",
   "Wasps are nesting in a hood. Leave it alone and call a pest control service."
  ],
  "stops": [
   {
    "sys": "ventilation",
    "v": null,
    "t": "The core trades heat, not air",
    "title": "Switch it off and unplug it",
    "do": "Turn the ventilator off at its wall control, then unplug the unit from its outlet nearby. If it is wired in with no plug, switch off its breaker and check that the wall control can no longer start it. Then unlatch the access door and look inside.",
    "careful": true
   },
   {
    "sys": "ventilation",
    "v": null,
    "t": "The core trades heat, not air",
    "title": "Wash the filters",
    "do": "Slide out the filters, noting which way each one goes. Vacuum off the loose dust, then wash them in warm water with a little mild soap, rinse, and let them dry completely. If yours are paper or pleated, replace them as the manual says.",
    "careful": false
   },
   {
    "sys": "ventilation",
    "v": "erv",
    "t": "The core trades heat, not air",
    "title": "Clean the core only if allowed",
    "do": "Slide the core out carefully and vacuum its faces gently with a soft brush. Many HRV cores can then be rinsed in lukewarm water, but many ERV cores must never get wet. Follow the manual exactly, and if it says nothing, vacuum only.",
    "careful": false
   },
   {
    "sys": "ventilation",
    "v": null,
    "t": "Stale air leaves, already cooled",
    "title": "Check the condensate drain",
    "do": "HRVs and some ERVs have a drain pan inside with a hose to the floor drain. Wipe the pan clean, then pour a cup of water into it and watch it run out at the floor drain. The hose should have a loop that holds water, with no kinks or clogs.",
    "careful": false
   },
   {
    "sys": "ventilation",
    "v": null,
    "t": "Fresh air is drawn in from outside",
    "title": "Clear both outdoor hoods",
    "do": "Outside, find the two hoods, one bringing air in and one letting air out. From the ground, clear away leaves, lint, snow or frost, and brush off the mesh screen over the intake. Keep snowbanks, shrubs and anything stored well clear of both.",
    "careful": true
   },
   {
    "sys": "ventilation",
    "v": null,
    "t": "Stale air is collected where it is made",
    "title": "Dust the grilles indoors",
    "do": "Vacuum or wipe the ventilator's grilles in the bathrooms and near the kitchen. Many have an adjustable centre that was set when the system was balanced, so clean them without turning it.",
    "careful": false
   },
   {
    "sys": "ventilation",
    "v": null,
    "t": "Fresh air is spread through the ducts",
    "title": "Put it back together and restart",
    "do": "Once everything is dry, refit the core and filters the way they came out, latch the door, and plug it in or switch its breaker back on. Leave it on at its usual speed, since most ventilators are designed to run all the time. During wildfire smoke, follow health officials' advice on switching it off or to recirculate.",
    "careful": false
   }
  ],
  "related": [
   "damp-air",
   "before-winter",
   "built-after-2000",
   "mould"
  ],
  "sources": [
   {
    "publisher": "Canada Mortgage and Housing Corporation",
    "url": "https://www.cmhc-schl.gc.ca/"
   },
   {
    "publisher": "Natural Resources Canada",
    "url": "https://natural-resources.canada.ca/"
   },
   {
    "publisher": "Health Canada",
    "url": "https://www.canada.ca/en/health-canada/services/publications/healthy-living/guidance-cleaner-air-spaces-during-wildfire-smoke-events.html"
   }
  ]
 },
 {
  "id": "diy-ac-spring",
  "name": "Get the air conditioner ready for summer",
  "time": "1 hour",
  "often": "Each spring, before the first hot spell",
  "group": "diy",
  "icon": "M12 4a8 8 0 1 0 0 16 8 8 0 0 0 0-16zM12 4v16M4 12h16",
  "blurb": "The outdoor unit sheds the house's heat through a finned coil, and leaves, grass and seed fluff on it make the system cool less and work harder. A clean coil, a clear drain and a fresh filter are the parts you can look after yourself.",
  "tools": [
   "A new furnace filter",
   "Work gloves",
   "A garden hose with a gentle spray nozzle",
   "A soft brush",
   "Pruning shears",
   "A jug of water",
   "A flashlight",
   "The air conditioner's manual"
  ],
  "safety": [
   "Never remove the unit's metal panels or the fan grille. Parts inside can hold an electrical charge even with the power off.",
   "Wear work gloves. The thin metal fins on the coil have sharp edges.",
   "Use only a garden hose on a gentle setting. A pressure washer can flatten the fins and drive water into the wiring.",
   "Check for wasp nests around the unit before you start, and leave any you find for a pest control service."
  ],
  "stopIf": [
   "Ice coats the lines or coil, or a joint looks oily. Switch the system off and call an air conditioning technician.",
   "The fan will not spin, the unit hums without starting, or the breaker trips. Call an air conditioning technician.",
   "The disconnect box is cracked, rusted, scorched or wet inside. Leave it alone and call an electrician.",
   "Hail has flattened patches of fins. Photograph them for your insurer and call an air conditioning technician.",
   "Water pools around the furnace, or the condensate pump will not run. Call a heating and cooling technician."
  ],
  "stops": [
   {
    "sys": "cooling",
    "v": null,
    "t": "Warm house air is pulled back",
    "title": "Start with a fresh furnace filter",
    "do": "The air conditioner uses the furnace's fan, filter and ducts. With the system switched off, put in a new filter of the right size, arrow toward the furnace. Low airflow through a clogged filter is a common reason a coil ices up.",
    "careful": false
   },
   {
    "sys": "cooling",
    "v": null,
    "t": "The cold coil absorbs heat and moisture",
    "title": "Check the indoor coil's drain",
    "do": "Water from the cold coil above the furnace drains through a small hose or pipe to the floor drain, sometimes through a little pump. Check the line is attached, unkinked and clear. If there is a pump, pour water slowly into its tank, away from its plug and cord, until it switches on and empties.",
    "careful": true
   },
   {
    "sys": "cooling",
    "v": null,
    "t": "The outdoor unit gets rid of the heat",
    "title": "Switch off the power outdoors",
    "do": "Set the thermostat to off so it cannot call for cooling. Then, with dry hands and dry feet, switch off the disconnect, a small box on the wall near the outdoor unit, or pull out its block. Keep it off until you have finished outside.",
    "careful": true
   },
   {
    "sys": "cooling",
    "v": null,
    "t": "The outdoor unit gets rid of the heat",
    "title": "Clear debris and give it room",
    "do": "Take off any winter cover. Pull leaves, grass and seed fluff off the fins by hand or with a soft brush, and clear the top grille without reaching through it. Trim plants back at least 60 cm (2 ft) on every side, and keep the space above the unit open.",
    "careful": false
   },
   {
    "sys": "cooling",
    "v": null,
    "t": "The outdoor unit gets rid of the heat",
    "title": "Rinse the coil gently",
    "do": "With the power still off, spray the coil gently from the outside, aiming straight at it so the fins do not bend. Keep the spray off the electrical box. Rinsing from the inside out pushes dirt back the way it came, but it means lifting off the fan, a job for your technician.",
    "careful": true
   },
   {
    "sys": "cooling",
    "v": null,
    "t": "Cool, drier air goes to the rooms",
    "title": "Power up and test on a warm day",
    "do": "With dry hands, turn the disconnect back on. Some makers ask for the power to be on for some hours before the season's first start, so check the manual. On a warm day, set the thermostat to cool, and once it has run a while the air from the registers should feel clearly cooler.",
    "careful": true
   },
   {
    "sys": "cooling",
    "v": null,
    "t": "The cold coil absorbs heat and moisture",
    "title": "Book a technician for refrigerant work",
    "do": "Checking refrigerant, finding leaks, testing the electrical parts and cleaning the indoor coil are jobs for a certified technician. Never add or release refrigerant yourself. Book the visit before the first heat wave, when everyone else calls.",
    "careful": false
   }
  ],
  "related": [
   "ac-weak",
   "water-on-floor",
   "hail",
   "leaks"
  ],
  "sources": [
   {
    "publisher": "US Department of Energy, Energy Saver",
    "url": "https://www.energy.gov/energysaver/maintaining-your-air-conditioner"
   },
   {
    "publisher": "ENERGY STAR (US EPA and US Department of Energy)",
    "url": "https://www.energystar.gov/saveathome/heating-cooling/maintenance-checklist"
   },
   {
    "publisher": "Natural Resources Canada",
    "url": "https://natural-resources.canada.ca/"
   },
   {
    "publisher": "Government of Canada (Federal Halocarbon Regulations, 2003)",
    "url": "https://laws-lois.justice.gc.ca/eng/regulations/SOR-2003-289/"
   }
  ]
 },
 {
  "id": "diy-dryer-vent",
  "name": "Clean the dryer vent",
  "time": "1 hour",
  "often": "Lint filter every load; the vent once a year, or sooner if drying slows",
  "group": "diy",
  "icon": "M5 3h14v18H5zM12 10a4 4 0 1 0 0 8 4 4 0 0 0 0-8z",
  "blurb": "Lint that slips past the filter builds up in the duct and at the outside flap. It makes the dryer run hot and can catch fire, and on a gas dryer a blocked vent can leak carbon monoxide indoors.",
  "tools": [
   "A dryer vent brush kit with flexible rods",
   "A vacuum with a hose and crevice tool",
   "A screwdriver or nut driver for the duct clamps",
   "Foil tape",
   "Work gloves and a flashlight",
   "Rigid or semi-rigid metal duct and clamps, if the old duct is plastic or foil"
  ],
  "safety": [
   "Unplug the dryer before you touch the duct, and never run it with the duct off or the filter out.",
   "If you smell gas, leave without touching switches and call the gas emergency line or 911 from outside.",
   "Move a gas dryer gently, so the flexible gas connector does not kink, twist or stretch."
  ],
  "stopIf": [
   "The gas connector is kinked, cracked or too short to pull the dryer out. Call a licensed gas fitter.",
   "The duct runs through walls, the hood is out of reach, or the brush jams. Call a vent cleaning service.",
   "The duct ends indoors, in the attic or a crawl space. Have a ventilation contractor run it outside.",
   "Drying is still slow, the dryer smells hot, or lint is inside the cabinet. Call an appliance technician."
  ],
  "stops": [
   {
    "sys": "electrical",
    "v": null,
    "t": "240 volt circuits: the big loads",
    "title": "Clean the lint filter every load",
    "do": "Pull out the lint filter and clear it before or after every load. Never run the dryer without it in place.",
    "careful": false
   },
   {
    "sys": "electrical",
    "v": null,
    "t": "240 volt circuits: the big loads",
    "title": "Unplug the dryer",
    "do": "Unplug the dryer from the wall before you touch the duct. If you cannot reach the plug, switch off the dryer's breaker at the panel instead.",
    "careful": true
   },
   {
    "sys": "gas",
    "v": null,
    "t": "Branch lines to each appliance",
    "title": "On a gas dryer, close its valve",
    "do": "Find the shut-off valve on the gas pipe behind the dryer and turn the handle a quarter turn, so it sits across the pipe. Leave every fitting and the flexible connector attached, since only a licensed gas fitter should disconnect gas lines. Book one to service a gas dryer once a year.",
    "careful": true
   },
   {
    "sys": "ventilation",
    "v": "exhaust",
    "t": "Fans push stale air out",
    "title": "Pull it out and clean the short duct",
    "do": "Slide the dryer out gently, watching that the power cord and any gas connector do not kink or stretch. Loosen the clamps, take the short transition duct off the dryer and the wall, and empty it. Vacuum lint from the dryer's outlet and the floor behind.",
    "careful": true
   },
   {
    "sys": "ventilation",
    "v": "exhaust",
    "t": "Fans push stale air out",
    "title": "Brush out the vent run",
    "do": "Feed a dryer vent brush into the duct in the wall and work it through in short sections, pulling lint back out as you go. Brush from the outside end too if you can reach it from the ground.",
    "careful": false
   },
   {
    "sys": "ventilation",
    "v": "exhaust",
    "t": "Fans push stale air out",
    "title": "Clear the outside hood",
    "do": "Working from the ground, remove lint, nests, snow and ice from the outside hood, and check that the flap swings open and falls shut freely. A screen or cage over the opening traps lint, so it should not have one. Check it again after heavy snow.",
    "careful": false
   },
   {
    "sys": "ventilation",
    "v": "exhaust",
    "t": "Fans push stale air out",
    "title": "Use metal duct only",
    "do": "Replace any plastic or foil accordion duct with rigid or semi-rigid metal duct. Keep the run as short and straight as you can, within the maker's limits for length and bends, and seal the joints with foil tape.",
    "careful": true
   },
   {
    "sys": "ventilation",
    "v": "exhaust",
    "t": "Fans push stale air out",
    "title": "Reconnect it and check the flap",
    "do": "Clamp the duct back on, then slide the dryer back without crushing it. On a gas dryer, turn the valve handle back in line with the pipe, and if you then smell gas, leave and call from outside. Plug it in, run it, and check outside that air blows out and the flap opens.",
    "careful": true
   }
  ],
  "related": [
   "house-fire",
   "carbon-monoxide",
   "gas-leak",
   "damp-air"
  ],
  "sources": [
   {
    "publisher": "National Fire Protection Association",
    "url": "https://www.nfpa.org/-/media/project/storefront/catalog/files/safety-tip-sheets/dryersafetytips.pdf"
   },
   {
    "publisher": "Government of Ontario (Office of the Fire Marshal)",
    "url": "https://www.ontario.ca/document/fire-safety-guidebook/dryer-fire-safety"
   },
   {
    "publisher": "City of Toronto (Toronto Fire Services)",
    "url": "https://www.toronto.ca/community-people/public-safety-alerts/safety-tips-prevention/home-high-rise-school-workplace-safety/clothes-dryers-fire-safety/"
   },
   {
    "publisher": "US Consumer Product Safety Commission",
    "url": "https://www.cpsc.gov/s3fs-public/5022.pdf"
   },
   {
    "publisher": "Health Canada",
    "url": "https://www.canada.ca/en/health-canada/services/publications/healthy-living/addressing-moisture-mould-your-home.html"
   },
   {
    "publisher": "Health Canada",
    "url": "https://www.canada.ca/en/health-canada/services/home-safety/electrical-products.html"
   },
   {
    "publisher": "Technical Safety BC",
    "url": "https://www.technicalsafetybc.ca/regulatory-resources/regulatory-notices/information-bulletin-gas-dryer-venting-system-maintenance"
   },
   {
    "publisher": "City of Calgary",
    "url": "https://www.calgary.ca/property-owners/home-maintenance.html"
   },
   {
    "publisher": "San Diego Gas and Electric",
    "url": "https://www.sdge.com/safety/gas-safety/emergency-shut-off"
   },
   {
    "publisher": "Dryer maker's use and care manual",
    "url": "https://manuals.online/maytag/dryer/mle24pdayw/user-manual/2d5rr"
   }
  ]
 },
 {
  "id": "diy-radon-test",
  "name": "Run a long-term radon test",
  "time": "20 minutes to set up, then at least 3 months",
  "often": "Once in a heating season; again after renovations or mitigation",
  "group": "diy",
  "icon": "M8 4h8v16H8zM12 8v3M12 14h.01",
  "blurb": "Radon is the number one cause of lung cancer in people who do not smoke, and any house can have high levels. A three-month test in the heating season is the only way to know your own house's number.",
  "tools": [
   "A long-term radon test kit, such as an alpha-track detector, with lab analysis included",
   "A pen and the kit's record form",
   "A calendar reminder for day 91",
   "The kit's return envelope and postage"
  ],
  "safety": [
   "A test of a few days cannot tell you whether to fix the house. Plan on at least 91 days.",
   "Keep the detector out of reach of children and pets.",
   "Finish the test and mail the detector before the expiry date printed on the kit."
  ],
  "stopIf": [
   "The result is above 200 Bq/m³. Have a C-NRPP certified mitigation professional reduce it within a year.",
   "You plan to fix high radon yourself. Health Canada recommends a certified mitigation professional for the work.",
   "You would rather not run the test yourself. Hire a certified radon measurement professional for a 3-month test."
  ],
  "stops": [
   {
    "sys": "radon",
    "v": null,
    "t": "Only a test tells you",
    "title": "Buy a long-term detector",
    "do": "Buy a long-term radon test kit, such as an alpha-track detector, with the lab analysis included. Choose a device approved by C-NRPP, Canada's national radon proficiency program, and check its expiry date.",
    "careful": false
   },
   {
    "sys": "radon",
    "v": null,
    "t": "It gets in through gaps",
    "title": "Pick a room on the lowest lived-in level",
    "do": "Choose a room on the lowest level that people use, such as a family room, bedroom, playroom or finished basement. Skip kitchens, bathrooms, laundry rooms, closets and unfinished basements.",
    "careful": false
   },
   {
    "sys": "radon",
    "v": null,
    "t": "Only a test tells you",
    "title": "Place it at breathing height",
    "do": "Set it 0.5 to 2 m (20 in to 6.5 ft) off the floor on a shelf or table, at least 50 cm (20 in) from walls and the ceiling. Keep it away from windows, doors, vents, fireplaces, direct sun and electronics.",
    "careful": false
   },
   {
    "sys": "radon",
    "v": null,
    "t": "The house pulls it in and holds it",
    "title": "Start it in the heating season",
    "do": "Start the test as the kit's instructions describe, and write the start date, time and room on its form. Start in autumn or early winter, so at least 91 days fall in the heating season, when radon is usually highest. Leave it in place the whole time.",
    "careful": false
   },
   {
    "sys": "radon",
    "v": null,
    "t": "Only a test tells you",
    "title": "End the test and mail it",
    "do": "After at least 91 days, or the length printed on your kit, write the end date and time, seal the detector as instructed and mail it to the lab right away. Results usually arrive in 3 to 6 weeks.",
    "careful": false
   },
   {
    "sys": "radon",
    "v": "mitigated",
    "t": "A suction point under the slab",
    "title": "Compare the result with 200 Bq/m³",
    "do": "Health Canada's guideline is 200 Bq/m³. Above it, have a C-NRPP certified professional reduce the level within a year, sooner if it is much higher, usually with a pipe and fan that draw soil gas from under the floor. Below it, keep the report; no level is risk-free, so lower is still better.",
    "careful": false
   },
   {
    "sys": "radon",
    "v": "mitigated",
    "t": "A gauge, then a new test",
    "title": "Test again after big changes",
    "do": "Retest after a mitigation system goes in, after renovations that change the structure or ventilation, and after energy upgrades. Run each retest for 3 months in the first heating season after the work, and with a system in place, retest every five years.",
    "careful": false
   }
  ],
  "related": [
   "radon",
   "moved-in",
   "basement",
   "older-home"
  ],
  "sources": [
   {
    "publisher": "Health Canada",
    "url": "https://www.canada.ca/en/health-canada/services/environmental-workplace-health/reports-publications/radon-what-you-need-to-know.html"
   },
   {
    "publisher": "Health Canada",
    "url": "https://www.canada.ca/en/health-canada/services/environmental-workplace-health/reports-publications/radiation/radon-your-home-health-canada-2009.html"
   },
   {
    "publisher": "Health Canada",
    "url": "https://www.canada.ca/en/health-canada/services/health-risks-safety/radiation/radon/testing-your-home.html"
   },
   {
    "publisher": "Health Canada",
    "url": "https://www.canada.ca/en/health-canada/services/publications/health-risks-safety/using-electronic-radon-monitor-long-term-detector.html"
   },
   {
    "publisher": "Health Canada",
    "url": "https://www.canada.ca/en/health-canada/services/publications/health-risks-safety/guide-radon-measurements-residential-dwellings.html"
   },
   {
    "publisher": "Health Canada",
    "url": "https://www.canada.ca/content/dam/hc-sc/documents/services/publications/health-risks-safety/guide-radon-measurements-residential-dwellings/radon-measurements-homes-eng.pdf"
   },
   {
    "publisher": "Health Canada",
    "url": "https://www.canada.ca/en/health-canada/services/health-risks-safety/radiation/radon/government-canada-radon-guideline.html"
   },
   {
    "publisher": "Health Canada",
    "url": "https://www.canada.ca/en/health-canada/services/environmental-workplace-health/reports-publications/radiation/reduce-radon-home.html"
   },
   {
    "publisher": "Health Canada",
    "url": "https://www.canada.ca/en/health-canada/services/environmental-workplace-health/reports-publications/making-sense-electronic-radon-monitor-results-factsheet.html"
   },
   {
    "publisher": "Take Action on Radon",
    "url": "https://takeactiononradon.ca/test-for-radon/"
   }
  ]
 }
];
