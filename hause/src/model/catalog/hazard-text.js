// Text for the hazards added in round four, keyed by hazard id. Written by research agents against the sources
// listed with each one, then checked by a second agent. The scenes are in hz-*.js; hazards.js joins the two.
export const HAZARD_TEXT = {
 "wildfire": {
  "name": "Wildfire smoke and embers",
  "when": "Wildfire season, spring to autumn",
  "blurb": "Most houses lost to wildfire are lit by embers blown far ahead of the flames, landing in dry debris on and around the house. The smoke travels much farther, and can reach a city house hundreds of kilometres from any fire.",
  "steps": {
   "Embers travel ahead of the fire": "Wind lifts burning bits of bark, wood and needles out of a wildfire and carries them ahead of it. Here they stream in from the left and reach the house well before any flames. On average embers travel about 2 km before they land, and they can go much farther.",
   "Where embers catch": "An ember needs something dry to land in. Here they glow in dead needles packed in the eavestrough, in debris under the wooden deck, in a woodpile stacked against the back wall, and in bark mulch and dry shrubs at the foundation. A small fire in any of these sits right against the house, and can spread to the roof edge, the siding or the deck.",
   "Through the vents into the attic": "Attic vents are there to let outside air in. With no fine mesh over them, the wind blows embers in through the gable vent and the soffit vents as well, and they settle on the insulation, out of sight. Non-combustible mesh with 3 mm (1/8 in) openings, or ember-resistant vents, limits how many get in.",
   "The first 1.5 metres": "The ring marks the first 1.5 m around the house, the zone wildfire agencies ask you to keep non-combustible. Gravel, rock or concrete takes the place of bark mulch and plants, nothing is stored under the deck, and the woodpile has moved well away from the house. An ember that lands here falls on stone, with nothing beside the wall for it to light.",
   "Smoke gets in through every gap": "Wildfire smoke can travel thousands of kilometres, so houses far from any fire sit in it too. Its fine particles drift in around windows and doors and back through the dryer and bath fan vents, and the ventilator's fresh-air intake draws it in on purpose. Exhaust fans pull in more while they run, because the air they push out is replaced through the same gaps.",
   "A clean-air room inside": "Windows and doors are shut, and the ventilator is off or set to recirculate so it stops pulling smoke in. The furnace fan runs on low, drawing the house air through a MERV 13 filter, if the system can take one. A portable HEPA air cleaner runs in a bedroom with the door closed. Air the house out once the smoke clears."
  },
  "signs": [
   "Haze or a smoke smell outside, even when the nearest fire is far away",
   "An Air Quality Health Index of 7 or more, which means high or very high risk",
   "Stinging eyes, a scratchy throat, headache or cough on smoky days",
   "Dry leaves and needles in the eavestroughs, on the roof or under the deck",
   "Firewood, bark mulch, shrubs or junk piled against the walls or under the deck",
   "Attic or soffit vents with no fine metal mesh over them"
  ],
  "prevent": [
   {
    "text": "Keep 1.5 m of gravel, rock or concrete around the house and deck, and firewood at least 10 m away",
    "go": ""
   },
   {
    "text": "Keep leaves and needles out of the eavestroughs and off the roof, and store nothing under the deck",
    "go": "drainage"
   },
   {
    "text": "Screen attic vents with 3 mm (1/8 in) metal mesh; keep the dryer vent unscreened, with a working flap",
    "go": "roof"
   },
   {
    "text": "Close in the open sides under the deck with 3 mm metal mesh or non-combustible skirting",
    "go": ""
   },
   {
    "text": "At the next re-roof, choose a Class A fire-rated roof",
    "go": "roof--roof-layers"
   },
   {
    "text": "Fit a MERV 13 furnace filter if the system can take it, and keep spares for smoky spells",
    "go": "ventilation--air-quality"
   },
   {
    "text": "Learn your ventilator's off or recirculate setting, and have a portable HEPA air cleaner for a bedroom",
    "go": "ventilation"
   }
  ],
  "act": [
   "Watch local alerts. On an evacuation alert, put your kit, documents, medicines and pet supplies in the car",
   "If there is time, move firewood, propane tanks and patio cushions away from the house, and shut every window and door",
   "On an evacuation order, leave at once by the route officials give, even if you cannot see flames",
   "In smoke, stay in your clean-air room with windows shut. If it gets too hot, go to an air-conditioned public place",
   "Call 911 for chest pain, chest tightness or shortness of breath"
  ],
  "myths": [
   {
    "myth": "The fire is kilometres away, so the house is safe for now.",
    "truth": "Embers carried on the wind travel about 2 km on average, and sometimes much farther. They light most of the houses that burn in a wildfire."
   },
   {
    "myth": "A wet bandana or scarf over your face filters out the smoke.",
    "truth": "A bandana or scarf does not protect you from wildfire smoke. Staying indoors in cleaner air is best, and a well-fitted N95 respirator helps if you must be outside."
   },
   {
    "myth": "Leave sprinklers running on the roof when you evacuate.",
    "truth": "Wildfire agencies advise against running your own sprinklers. Water left running can lower the hydrant pressure crews need. Follow local instructions; firefighters turn sprinklers on when the time is right."
   }
  ],
  "call": "Ask your local fire department whether it offers FireSmart home assessments, and a heating contractor to confirm your furnace can take a MERV 13 filter.",
  "related": [
   "house-fire",
   "emergency",
   "power"
  ],
  "sources": [
   {
    "publisher": "FireSmart BC",
    "url": "https://firesmartbc.ca/why-we-focus-on-embers/"
   },
   {
    "publisher": "Government of Alberta (FireSmart Begins at Home Guide, 2023)",
    "url": "https://open.alberta.ca/dataset/261fca31-617e-45b4-aa26-d85556514914/resource/36f5a15b-b67d-44a0-b17f-836fb4ad9c3f/download/fp-firesmart-begins-at-home-guide-2023.pdf"
   },
   {
    "publisher": "Government of Alberta",
    "url": "https://www.alberta.ca/agri-news-firesmart-your-spring-cleaning-around-your-home"
   },
   {
    "publisher": "City of Red Deer (FireSmart self-assessment)",
    "url": "https://reddeer.ca/media/reddeerca/city-services/ambulance-fire-public-safety/fire-prevention/FireSmart-Self-Assessment.pdf"
   },
   {
    "publisher": "FireSmart BC",
    "url": "https://firesmartbc.ca/wp-content/uploads/2021/10/HPP_Assesment.pdf"
   },
   {
    "publisher": "US Department of Energy, Building America Solution Center (PNNL)",
    "url": "https://basc.pnnl.gov/resource-guides/roof-vents"
   },
   {
    "publisher": "FireSmart BC",
    "url": "https://firesmartbc.ca/wp-content/uploads/2025/07/FSBC_DeckGuidance_6B.pdf"
   },
   {
    "publisher": "FireSmart BC",
    "url": "https://firesmartbc.ca/wp-content/uploads/2023/07/06.08.23_FSBC_PlantChartBooklet.pdf"
   },
   {
    "publisher": "Health Canada",
    "url": "https://www.canada.ca/en/health-canada/services/publications/healthy-living/wildfire-smoke-health.html"
   },
   {
    "publisher": "Health Canada",
    "url": "https://www.canada.ca/en/health-canada/services/publications/healthy-living/guidance-cleaner-air-spaces-during-wildfire-smoke-events.html"
   }
  ]
 },
 "overland-flood": {
  "name": "Overland and river flooding",
  "when": "Spring melt and heavy summer rain",
  "blurb": "Water from a river over its banks or a heavy downpour, running across the land and into the basement through windows and walls. Many home policies cover it only as an add-on.",
  "steps": {
   "Water comes across the ground": "Overland flooding is water running across land, from a river or creek over its banks or from rain falling faster than the ground and storm sewers can take it. Here it comes off the street and the back lane, spreads across the lot and pools against the walls.",
   "It finds the lowest openings": "Water runs to the lowest way in. It overflows the window wells and pours through the basement windows, runs over the side door's threshold and down the stairs, and pushes through a crack in the foundation wall.",
   "The basement fills from every direction": "Water pours in at the windows, the door and the crack at once, and the level rises across the whole floor. The city sewer, overloaded by the same storm, pushes sewage up through the floor drain. Floodwater mixed with sewage carries bacteria, so anything porous it soaks usually has to go.",
   "Water and electricity": "Here the outlets are under water and the panel sits just above it. Water touching live wiring can carry current, so wading in with the power on can kill. Switch off the panel yourself only from a dry floor; with water this deep, stay out and have the electric utility cut the power. An electrician checks everything before it comes back on.",
   "Gas appliances after a flood": "The water heater's burner and gas valve are under water, and so are the furnace's blower and controls. Water and silt damage these parts in ways you cannot see, so a flooded gas appliance can be unsafe to run. It stays off until a licensed gas fitter inspects it, and parts that were under water are usually replaced, sometimes the whole unit.",
   "What protects a house": "Ground that slopes away from the walls and covers on the window wells keep shallow water out. A backwater valve stops sewage coming up the floor drain, and a sump pump with a battery backup keeps running for a while when the power fails. The furnace and water heater sit on stands above the likely water line, and valuables are stored up high."
  },
  "signs": [
   "Your lot is near a river or creek, or inside a mapped flood hazard area",
   "A flood watch or warning for your river, or a rainfall warning",
   "Water pooling in the street while the storm drains are already full",
   "A house lower than the street, or at the bottom of a slope",
   "Basement windows at or near ground level, with uncovered window wells",
   "Gurgling drains, or water rising in the floor drain during heavy rain"
  ],
  "prevent": [
   {
    "text": "Check your area's flood maps and sign up for local emergency alerts before the season",
    "go": ""
   },
   {
    "text": "Set window well rims 10 to 15 cm above ground; fit covers that leave bedroom windows usable as exits",
    "go": "drainage--wet-basement"
   },
   {
    "text": "Have a backwater valve installed in the main drain, and clean its flap once a year",
    "go": "drains--backwater"
   },
   {
    "text": "Test the sump pump each spring, and add a battery backup and a high-water alarm",
    "go": "drainage"
   },
   {
    "text": "Have licensed trades raise the furnace and water heater onto stands above likely flood levels",
    "go": "house"
   },
   {
    "text": "If your area has flooded before, keep sandbags or a temporary barrier ready for the low side",
    "go": ""
   },
   {
    "text": "Check your policy for overland flood and sewer backup coverage; both are usually optional",
    "go": ""
   }
  ],
  "act": [
   "On an evacuation order, leave at once. Never walk or drive through floodwater",
   "Stay out of a flooded basement until the utility has cut the power. Never touch the panel while standing in water",
   "If you smell gas, leave the house and call the gas emergency line from outside",
   "Keep flooded gas appliances and electrical equipment off until a licensed gas fitter and an electrician have checked them",
   "Wear boots and gloves, photograph the damage, call your insurer, and remove soaked drywall and carpet within 48 hours"
  ],
  "myths": [
   {
    "myth": "Home insurance covers any water that gets into the basement.",
    "truth": "Overland flood and sewer backup coverage are usually optional add-ons, separate from each other. Read your policy, or ask your insurer, well before flood season."
   },
   {
    "myth": "After a 1-in-100-year flood, there will not be another for a century.",
    "truth": "The term means a 1% chance of a flood that size in any given year. Two can happen a few years apart."
   },
   {
    "myth": "Once the water is pumped out, the furnace can go back on.",
    "truth": "Water damages gas valves, burners and controls in ways you cannot see. A licensed gas fitter must check any flooded gas appliance before it runs again."
   }
  ],
  "call": "Call a licensed electrician and a licensed gas fitter before power and gas come back on, then a flood restoration contractor to clean and dry the house.",
  "related": [
   "basement-flood",
   "sewer-backup",
   "storm",
   "emergency",
   "mould",
   "power"
  ],
  "sources": [
   {
    "publisher": "Government of Alberta",
    "url": "https://www.alberta.ca/evacuation"
   },
   {
    "publisher": "Electrical Safety Authority (Ontario)",
    "url": "https://esasafe.com/safety/storm-safety/flood-safety/"
   },
   {
    "publisher": "Intact Centre on Climate Adaptation, University of Waterloo (hosted by Halifax Regional Municipality)",
    "url": "https://cdn.halifax.ca/sites/default/files/documents/about-the-city/energy-environment/aoda-intactcenter_homefloodprotection-v2.pdf"
   },
   {
    "publisher": "Government of Prince Edward Island",
    "url": "https://princeedwardisland.ca/en/information/environment-energy-and-climate-action/flooding-and-home-resilience"
   },
   {
    "publisher": "Public Safety Canada (Get Prepared)",
    "url": "https://www.canada.ca/en/services/policing/emergencies/preparedness/get-prepared/hazards-emergencies/floods/how-prepare.html"
   },
   {
    "publisher": "City of Calgary",
    "url": "https://www.calgary.ca/environment/resources/climate-ready-measures-drainage-and-water-management.html"
   },
   {
    "publisher": "Partners for Action, University of Waterloo",
    "url": "https://uwaterloo.ca/partners-for-action/sites/default/files/uploads/documents/fsc-be-flood-smart-this-spring-infographic-en.pdf"
   },
   {
    "publisher": "Insurance Bureau of Canada",
    "url": "https://www.ibc.ca/"
   },
   {
    "publisher": "Technical Safety BC",
    "url": "https://www.technicalsafetybc.ca/"
   },
   {
    "publisher": "Canadian Red Cross",
    "url": "https://www.redcross.ca/how-we-help/emergencies-and-disasters-in-canada/types-of-emergencies/floods"
   }
  ]
 },
 "power": {
  "name": "Power surges and outages",
  "when": "Thunderstorms, windstorms and grid faults, any season",
  "blurb": "A surge is a brief spike in voltage that can ruin electronics in an instant. A long outage does slower damage, as the furnace, sump pump and fridge all stop.",
  "steps": {
   "Where surges come from": "A surge is a brief spike in voltage. The most powerful come from lightning, like this strike beside the buried power line. Smaller ones start inside the house when large motors, such as the air conditioner or furnace fan, switch on and off. Over time, these smaller surges can wear down electronics.",
   "In through the service": "A surge from outside comes in on the service cable, passes through the meter and the panel, and travels out along every circuit. Breakers do not stop it, because they guard against overloads and cannot detect a surge. Anything connected can be hit, from the TV to the control boards in the fridge and furnace.",
   "A whole-home surge protector at the panel": "An electrician mounts a whole-home surge protector at the main panel. When a surge arrives, it limits the spike by sending the excess to ground through the ground rod. It helps protect everything wired to the panel, including large appliances like the stove and fridge. No surge protector can handle a direct lightning strike.",
   "Protection at the outlet": "Behind the TV and computer in the living room, a surge-protecting power bar adds a second layer. It limits what gets past the panel, and the smaller surges made inside the house. Not every power bar has surge protection, so check the label for it and for a Canadian certification mark. Replace it when its indicator shows it no longer protects.",
   "When the power goes out": "When the grid fails, every circuit in the house goes dead. Most gas furnaces need electricity to run, so the house slowly cools, and in deep cold the pipes are at risk. The sump pump stops while groundwater keeps filling the pit. With the doors shut, a fridge keeps food cold about 4 hours and a full freezer about 48 hours.",
   "Plan for outages": "Give the sump pump a battery backup and an alarm, and keep flashlights and supplies for at least 72 hours. Run a generator outdoors only, at least 6 m (20 ft) from the house and its windows, and connect it to house wiring only through a transfer switch an electrician installs. Leave appliances off until power has been steady for about 15 minutes."
  },
  "signs": [
   "Electronics that restart on their own, or fail after a thunderstorm",
   "Power bars with no surge protection, or a surge protector whose indicator shows it no longer protects",
   "A sump pump with no backup power or high-water alarm",
   "Hard-wired smoke or carbon monoxide alarms with no battery backup",
   "A generator wired into the house without a transfer switch, or one run in the garage"
  ],
  "prevent": [
   {
    "text": "Have a licensed electrician install a whole-home surge protector at the main panel",
    "go": "electrical"
   },
   {
    "text": "Plug TVs and computers into certified surge protectors, and replace one when its indicator shows it no longer protects",
    "go": "electrical"
   },
   {
    "text": "Unplug computers and TVs before a thunderstorm arrives, and do not touch them during the storm",
    "go": ""
   },
   {
    "text": "Give the sump pump a battery backup and a high-water alarm",
    "go": "drainage"
   },
   {
    "text": "Connect a backup generator to house wiring only through a transfer switch installed by an electrician",
    "go": "electrical--generator"
   },
   {
    "text": "Make sure hard-wired smoke and carbon monoxide alarms have battery backup",
    "go": "fire-safety"
   },
   {
    "text": "Keep flashlights, spare batteries, water and food to last your household at least 72 hours",
    "go": ""
   }
  ],
  "act": [
   "Keep at least 10 m (33 ft) from a downed line, and report it. Call 911 if it threatens people or property",
   "If neighbours have power, check your panel for a tripped breaker. If not, report the outage to your utility",
   "Switch off or unplug appliances and electronics, turn the thermostat down, and leave one light on inside and one outside",
   "Use a generator only outdoors, at least 6 m (20 ft) from the house. Never use a barbecue or camp stove inside",
   "When power returns, wait about 15 minutes, then turn on the heat, fridge and freezer first"
  ],
  "myths": [
   {
    "myth": "Any power bar will protect my TV from lightning.",
    "truth": "Not every power bar has surge protection, and a lightning strike can overwhelm a home surge protector. Unplug computers and TVs before a thunderstorm arrives."
   },
   {
    "myth": "My gas furnace will keep the house warm in a power outage.",
    "truth": "Most gas furnaces need electricity to run. Without power the house slowly cools, and in a long winter outage the main threat to the house is frozen pipes."
   },
   {
    "myth": "A generator can power the house through a wall outlet.",
    "truth": "That sends power back out along the lines, where it can electrocute line workers and neighbours. A generator may only connect through a transfer switch installed by an electrician."
   }
  ],
  "call": "Call a licensed electrician to install a whole-home surge protector or a generator transfer switch, or to check wiring damaged in a storm.",
  "related": [
   "storm",
   "no-heat",
   "carbon-monoxide",
   "frozen-pipes",
   "basement-flood",
   "wind"
  ],
  "sources": [
   {
    "publisher": "Public Safety Canada (Get Prepared, Canada.ca)",
    "url": "https://www.canada.ca/en/services/policing/emergencies/preparedness/get-prepared/hazards-emergencies/power-outages/how-prepare.html"
   },
   {
    "publisher": "Canadian Red Cross",
    "url": "https://www.redcross.ca/how-we-help/emergencies-and-disasters-in-canada/types-of-emergencies/power-outages"
   },
   {
    "publisher": "Government of Alberta",
    "url": "https://www.alberta.ca/power-outages"
   },
   {
    "publisher": "City of Calgary",
    "url": "https://www.calgary.ca/emergencies/gas-outage-leak.html"
   },
   {
    "publisher": "Health Canada",
    "url": "https://www.canada.ca/en/health-canada/services/air-quality/pollutants/carbon-monoxide/preventing-exposure.html"
   },
   {
    "publisher": "Health Canada",
    "url": "https://www.canada.ca/en/health-canada/services/food-drinking-water-safe-emergency.html"
   },
   {
    "publisher": "Public Safety Canada (Get Prepared, Canada.ca)",
    "url": "https://www.canada.ca/en/services/policing/emergencies/preparedness/get-prepared/hazards-emergencies/floods/flood-risk/prevent-flood-damage/sump-pumps.html"
   },
   {
    "publisher": "Insurance Bureau of Canada",
    "url": "https://www.ibc.ca/news-insights/in-focus/good-better-best-basement-flood-protection-learn-the-most-effective-resilience-strategies-for-your-home"
   },
   {
    "publisher": "City of Calgary",
    "url": "https://www.calgary.ca/environment/resources/climate-ready-measures-drainage-and-water-management.html"
   },
   {
    "publisher": "Environment and Climate Change Canada",
    "url": "https://www.canada.ca/en/environment-climate-change/services/lightning/safety/overview.html"
   }
  ]
 },
 "battery-fire": {
  "name": "Lithium-ion battery fires",
  "when": "Any time, especially while charging",
  "blurb": "A damaged, overcharged or modified lithium-ion battery can overheat and burst into flame. E-bike and e-scooter fires can be more severe and harder to put out, and one by a door can block the way out.",
  "steps": {
   "Where batteries live in a house": "Most phones, laptops, power tools, e-bikes and e-scooters run on lithium-ion batteries. Here an e-bike sits in the front hall, tool batteries wait on a basement shelf, and a laptop and a phone sit upstairs, the phone by the bed. A bed or couch traps the heat a charging device gives off. Bigger batteries store more energy, so e-bike and e-scooter fires can be more severe.",
   "Charging is when most fires start": "Charging makes heat even when everything works. Overcharging, the wrong charger or a damaged battery can make it overheat. Here the e-bike is plugged in by the front door, and its battery is getting warm. Fire officials advise against charging overnight or leaving a battery charging unattended.",
   "Thermal runaway": "A damaged, faulty or overcharged cell can start heating itself, and the heat spreads to the cells beside it. This chain reaction is called thermal runaway. The battery vents white or grey smoke, then flames jet out and spread into the hall.",
   "Blocking the way out": "With the e-bike by the front door, the way down the stairs leads straight into the fire, and smoke rises up the open stairwell to the bedrooms. People upstairs need another way out, like this bedroom window. Charge and park e-bikes away from exits, hallways and stairs.",
   "Safer charging": "Here the e-bike charges on a hard, clear floor away from the exits and bedrooms, under a smoke alarm. Outdoors and away from the house, out of direct sun and above 0 °C, is safer still. Use the charger that came with it, stay nearby, and unplug it when it is full. Never charge it overnight.",
   "If one catches fire": "When the alarms sound, everyone leaves by the side door, away from the fire, closing the door behind them. Do not try to put out a battery fire yourself. Call 911 from outside and stay out. A battery fire can flare up again after it seems to be out, so leave it to firefighters."
  },
  "signs": [
   "A battery that is swollen, bulging, dented or leaking",
   "A battery or charger that gets very hot, or a strange smell while charging",
   "Hissing or popping sounds, or white or grey smoke, coming from a battery",
   "A battery that has been in a crash or got wet",
   "A replacement charger that is not from the maker and has no Canadian certification mark",
   "An e-bike or scooter charging in a hallway, by an exit, or overnight"
  ],
  "prevent": [
   {
    "text": "Charge e-bikes and scooters on a hard, clear floor, or outdoors away from the house and out of direct sun",
    "go": ""
   },
   {
    "text": "Park and charge them away from doors, hallways and stairs, so a fire cannot block the way out",
    "go": "fire-safety"
   },
   {
    "text": "Never charge on a bed or couch, under a pillow, or overnight. Stay nearby and unplug it when full",
    "go": ""
   },
   {
    "text": "Use the charger that came with the device, or a maker-approved replacement with a Canadian certification mark",
    "go": ""
   },
   {
    "text": "Bring a cold battery inside to warm to room temperature before charging; never charge it below 0 °C",
    "go": ""
   },
   {
    "text": "Keep working smoke alarms on every level and outside bedrooms, and practise your way out",
    "go": "fire-safety"
   },
   {
    "text": "Take damaged and old batteries to a drop-off, and keep them out of garbage and recycling carts. Check local rules",
    "go": ""
   }
  ],
  "act": [
   "If a battery is hot, swelling or smells odd, stop using it, unplug it only if safe, and call 911",
   "If it smokes, hisses, sparks or catches fire, get everyone out at once and close doors behind you",
   "Do not touch it or try to put it out. Call 911 from outside, and do not go back in",
   "Never charge or revive a damaged battery. Take it to a drop-off that accepts damaged batteries; check local rules"
  ],
  "myths": [
   {
    "myth": "A fire extinguisher will put out a burning battery.",
    "truth": "A battery fire can flare up again and again as heat spreads from cell to cell. Get out, close the door and call 911. Do not try to fight it."
   },
   {
    "myth": "Charging overnight is fine, because the charger stops when the battery is full.",
    "truth": "Fire departments advise against overnight and unattended charging. Stay nearby while it charges and unplug it at 100%, because overcharging can make a battery overheat."
   },
   {
    "myth": "A damaged battery can be brought back by recharging it.",
    "truth": "Fire officials warn that damaged batteries should stay dead, because trying to revive one is highly unsafe. Take it to a drop-off that accepts damaged batteries."
   }
  ],
  "call": "Call the fire department on 911 for any battery that is smoking, hissing, sparking or burning; for a damaged battery, ask the maker or seller, and never repair it yourself.",
  "related": [
   "house-fire",
   "power"
  ],
  "sources": [
   {
    "publisher": "Health Canada",
    "url": "https://www.canada.ca/en/health-canada/services/household-products/battery-safety/lithium-ion.html"
   },
   {
    "publisher": "Health Canada",
    "url": "https://recalls-rappels.canada.ca/en/alert-recall/misuse-or-modification-lithium-ion-batteries-e-mobility-devices-can-be-extremely"
   },
   {
    "publisher": "Health Canada",
    "url": "https://www.canada.ca/en/health-canada/services/household-products/battery-safety/resources/factsheet-dont-go-up-smoke.html"
   },
   {
    "publisher": "National Defence, Government of Canada",
    "url": "https://www.canada.ca/en/department-national-defence/maple-leaf/defence/2025/10/charge-into-fire-safety.html"
   },
   {
    "publisher": "Transport Canada",
    "url": "https://tc.canada.ca/en/aviation/reference-centre/advisory-circulars/advisory-circular-ac-no-700-065"
   },
   {
    "publisher": "City of Calgary (Calgary Fire Department)",
    "url": "https://www.calgary.ca/safety/lithium-battery.html"
   },
   {
    "publisher": "City of Calgary (Calgary Fire Department)",
    "url": "https://newsroom.calgary.ca/damaged-batteries-should-stay-dead--calgary-fire-department-launches-awareness-campaign-about-lithium-ion-battery-safety/"
   },
   {
    "publisher": "City of Calgary (Calgary Fire Department)",
    "url": "https://www.calgary.ca/content/dam/www/programs-services/public-and-personal-safety/fire-safety/calgary-fire-lithium-ion-battery-decision-tree.pdf"
   },
   {
    "publisher": "City of Calgary",
    "url": "https://www.calgary.ca/waste/residential/safe-battery-disposal.html"
   },
   {
    "publisher": "National Fire Protection Association",
    "url": "https://www.nfpa.org/education-and-research/energy-transition/lithium-ion-batteries"
   }
  ]
 },
 "chimney-fire": {
  "name": "Chimney fires",
  "when": "Wood-burning season",
  "blurb": "Wood smoke coats the inside of a chimney with creosote, a black, tarry deposit that burns easily. When it catches, the fire can crack the flue and reach the wood framing of the house, often without anyone seeing it.",
  "steps": {
   "How a wood fire vents": "A wood fire burns in the living-room fireplace, and its smoke rises up a brick chimney built against the outside wall. Hot gases are lighter than the cold air outside, so they rise on their own and draw room air into the fire. Inside the brick, a clay tile liner keeps the smoke and heat in the flue, away from the wood frame of the house.",
   "Creosote builds up inside the flue": "Smoke carries tar, unburned gases and water vapour. As the smoke cools on its way up, these condense on the flue walls as creosote, a black or brown deposit that can be flaky, sticky or hard and shiny. It builds up most where the flue is coolest, here near the top, and fastest with wet wood or a smouldering fire. Every form of it burns.",
   "A chimney fire": "Once enough creosote has built up and the flue gets hot enough, it catches fire. It burns fast and fiercely, at around 1100 °C, with a roar, loud cracking and popping, and flames and sparks shooting out of the top onto the roof. Some chimney fires burn slowly and quietly instead, and can do just as much damage without anyone noticing.",
   "Hidden damage": "The sudden heat can crack the clay liner and damage the mortar. Through the crack, heat and flames reach the wood framing beside the chimney, which can char and catch fire inside the wall or attic, out of sight. A damaged flue can also leak smoke and carbon monoxide into the house, so do not use it until it has been inspected and repaired.",
   "Prevent it": "A cap with a metal mesh screen keeps out rain, birds and animals, and stops larger sparks from reaching the roof. Once a year a certified sweep inspects the chimney and brushes it clean when deposits have built up. The wood by the hearth was split, stacked and left to dry for at least six months, and it burns in a small, hot fire.",
   "If you hear the roar": "A roar or loud popping from the chimney, or sparks from the top, is the signal to get out at once. If it takes only a moment, close the stove's door and air controls or a fireplace's glass doors on the way. Here everyone gets out, and someone calls 911 from outside, even if the noise dies down. Have the chimney inspected before the next fire."
  },
  "signs": [
   "Black, flaky or tar-like deposits on the damper or around the fireplace opening",
   "Smoke spilling into the room when the fire is going",
   "Firewood that hisses or steams in the fire, or feels heavy for its size",
   "Cracked mortar, loose bricks, or a chimney cap that is missing, rusted or bent",
   "Puffy creosote, a warped damper or creosote flakes on the roof, left by a past fire",
   "A roar, loud cracking or popping from the chimney, or sparks from the top"
  ],
  "prevent": [
   {
    "text": "Have the chimney inspected every year by a certified sweep, and cleaned when deposits build up",
    "go": ""
   },
   {
    "text": "Burn only dry wood, split and stacked for at least six months, at 20% moisture or less",
    "go": ""
   },
   {
    "text": "Burn small, hot fires with plenty of air; a fire turned down to smoulder builds creosote fast",
    "go": ""
   },
   {
    "text": "Never burn garbage, cardboard, wrapping paper, painted or treated wood, or a Christmas tree",
    "go": ""
   },
   {
    "text": "Fit a chimney cap with a spark screen, and have it checked and cleaned with the chimney",
    "go": ""
   },
   {
    "text": "Stack firewood off the ground, away from the house; near grass or forest, at least 10 m away",
    "go": ""
   },
   {
    "text": "Interconnected smoke alarms on every level and in every bedroom, plus a CO alarm near the bedrooms; test monthly",
    "go": "fire-safety"
   }
  ],
  "act": [
   "If it takes only a moment, close the stove's door and air controls, or a fireplace's glass doors",
   "Get everyone out, closing doors behind you, and call 911 from outside, even if the roar dies down",
   "Stay out until firefighters say it is safe, and never climb onto the roof",
   "Do not light another fire until a certified inspector has checked the whole chimney and any repairs are done"
  ],
  "myths": [
   {
    "myth": "A chimney fire burns off the creosote and cleans the chimney.",
    "truth": "It may burn some deposits, but the heat can crack liners and mortar and reach the wood framing. Have the chimney inspected before the next fire."
   },
   {
    "myth": "A creosote-removing log does the same job as a sweep.",
    "truth": "These products can loosen some deposits. They do not replace a yearly inspection, which also finds cracks, blockages and nests."
   },
   {
    "myth": "A chimney you seldom use does not need checking.",
    "truth": "Nests and debris can block a chimney, and weather wears it down, whether you burn or not. Fire safety standards call for an inspection once a year."
   }
  ],
  "call": "Call a certified chimney sweep or wood-heat inspector, such as one with WETT certification, for the yearly check and before using the fireplace again after a chimney fire.",
  "related": [
   "house-fire",
   "carbon-monoxide",
   "before-winter",
   "wildfire",
   "older-home"
  ],
  "sources": [
   {
    "publisher": "Chimney Safety Institute of America (Chimney Fires: Causes, Effects, Evaluation)",
    "url": "https://www.csia.org/"
   },
   {
    "publisher": "National Fire Protection Association (NFPA 211, as quoted by CSIA)",
    "url": "https://www.nfpa.org/"
   },
   {
    "publisher": "US Environmental Protection Agency (Burn Wise, best wood-burning practices)",
    "url": "https://www.epa.gov/burnwise"
   },
   {
    "publisher": "Natural Resources Canada (A Guide to Residential Wood Heating)",
    "url": "https://natural-resources.canada.ca/"
   },
   {
    "publisher": "WETT Inc.",
    "url": "https://www.wettinc.ca/"
   },
   {
    "publisher": "Government of Alberta (FireSmart)",
    "url": "https://www.alberta.ca/agri-news-firesmart-your-spring-cleaning-around-your-home"
   }
  ]
 },
 "foundation": {
  "name": "Foundation movement",
  "when": "Over years; worse after very wet or very dry seasons",
  "blurb": "Every house moves a little, and thin cracks from concrete shrinking as it cures are common and rarely structural. Cracks that grow, run sideways or come with sticking doors point to moving ground, often driven by water, and need an engineer's eye.",
  "steps": {
   "Concrete cracks as it cures": "Concrete shrinks slightly as it cures and dries, and a long basement wall relieves the strain by cracking. These are the thin vertical cracks shown here, often starting at the corner of a window or partway along a wall. Most houses have a few, and they rarely affect the structure. Water and radon can still get through them, so seal any that leak.",
   "Soil that swells and shrinks": "Clay soil swells as it takes up water and shrinks as it dries. In a wet spell it presses against the walls, and in a dry one it pulls away and leaves a gap. Here a downspout empties beside the wall and soaks one corner, while farther along the dry clay has pulled away, so the push on the walls is uneven.",
   "Settlement": "When one part of the footing sinks more than the rest, the walls above must bend. Here a corner has dropped, and a crack runs diagonally from a basement window corner, wider at one end. Upstairs, the door frame is pulled out of square, so the door sticks. Soft fill, soil washed out by water and drying clay are common causes.",
   "Pressure from outside": "Soil always presses sideways on a basement wall, and much harder when it is soaked with water or frozen. Here one wall cannot resist, so it bends inward and cracks along its length. A long horizontal crack, a bulge or a wall leaning in at the top is a structural problem, and sealing the crack will not stop the movement. It needs a structural engineer.",
   "Floors and slabs": "The basement floor is a thin concrete slab poured inside the walls. In most houses it carries none of the house's weight, since the walls and posts stand on their own footings, and it shrinks and cracks much like the walls. A section that lifts, as one does here, can mean the soil beneath is swelling as it gets wet. Sealing slab cracks also helps limit radon.",
   "Watch, measure, and when to call an engineer": "Draw a short pencil line across each end of a crack, write the date beside it, and photograph it next to a ruler. A crack gauge fixed across it shows even a small shift. Check both every few months. A crack that keeps growing, runs sideways, is wider at one end or has one side pushed out past the other needs a structural engineer."
  },
  "signs": [
   "A crack that gets longer or wider over a few months",
   "A horizontal crack, or a basement wall that bulges or leans inward",
   "New diagonal or stair-step cracks running from the corners of windows and doors",
   "Doors and windows that start to stick, or new gaps above door frames",
   "Floors that slope or hump, or a section of basement floor that has lifted",
   "Soil pulling away from the walls in dry weather, or water pooling against them"
  ],
  "prevent": [
   {
    "text": "Extend every downspout at least 2 m from the foundation, and keep the eavestroughs clear",
    "go": "drainage"
   },
   {
    "text": "Keep the soil sloping away from the house on every side, and fill low spots that hold water",
    "go": "drainage"
   },
   {
    "text": "Test the sump pump each spring, so water collected at the footing cannot build up against the walls",
    "go": "drainage"
   },
   {
    "text": "Plant large trees well away from the house, especially on clay soil",
    "go": ""
   },
   {
    "text": "Mark and date the ends of each crack, and check them every few months",
    "go": "drainage--wet-basement"
   },
   {
    "text": "Have leaking wall cracks sealed, usually by injection from inside",
    "go": "drainage--wet-basement"
   },
   {
    "text": "Have horizontal cracks, bowing walls or growing cracks assessed by a structural engineer",
    "go": "structure"
   }
  ],
  "act": [
   "If a wall moves visibly or a crack opens within days, keep away from that wall and call an engineer at once",
   "Mark the ends of the crack with a pencil, write the date, and photograph it beside a ruler",
   "For a horizontal crack, a bowing wall or a crack that keeps growing, call a structural engineer before any repair contractor",
   "Fix the water around the house. Clear eavestroughs, extend downspouts and regrade low spots",
   "Check the crack every few months, and note any change in length, width, or one side shifting past the other"
  ],
  "myths": [
   {
    "myth": "Any crack in the foundation means the house is failing.",
    "truth": "Thin vertical cracks from concrete shrinking as it cures are common and rarely structural. Horizontal cracks, bowing walls and cracks that keep growing are the ones that need an engineer."
   },
   {
    "myth": "Sealing a crack fixes the foundation.",
    "truth": "Sealing keeps out water and some soil gas. If the wall is still moving, the crack can reopen, so find and fix the cause first, often poor drainage."
   },
   {
    "myth": "A tree near the house only matters if its roots hit the wall.",
    "truth": "On clay soil, a large tree can draw out enough water in a dry summer to shrink the soil under the footing, so that part of the house settles."
   }
  ],
  "call": "Call a structural engineer, a professional engineer licensed in your province or territory, for horizontal cracks, bowing walls or cracks that keep growing, before you hire a repair contractor.",
  "related": [
   "basement-flood",
   "radon",
   "storm",
   "water-on-floor",
   "older-home",
   "basement"
  ],
  "sources": [
   {
    "publisher": "Portland Cement Association (concrete basement walls)",
    "url": "https://www.cement.org/"
   },
   {
    "publisher": "National Research Council Canada (Canadian Building Digest 62, Trees and Buildings)",
    "url": "https://nrc-publications.canada.ca/"
   },
   {
    "publisher": "Canada Mortgage and Housing Corporation (Canadian Wood-Frame House Construction)",
    "url": "https://www.cmhc-schl.gc.ca/"
   },
   {
    "publisher": "US Department of Housing and Urban Development (Residential Structural Design Guide)",
    "url": "https://www.huduser.gov/"
   },
   {
    "publisher": "Public Safety Canada (Get Prepared)",
    "url": "https://www.canada.ca/en/services/policing/emergencies/preparedness/get-prepared/hazards-emergencies/floods/how-prepare.html"
   },
   {
    "publisher": "City of Calgary (lot drainage)",
    "url": "https://www.calgary.ca/UEP/Water/Documents/Water-Documents/2016-04-29%20Lot%20Drainage%20Flowchart.pdf"
   },
   {
    "publisher": "Health Canada (radon)",
    "url": "https://www.canada.ca/en/health-canada.html"
   },
   {
    "publisher": "Engineers Canada",
    "url": "https://engineerscanada.ca/"
   },
   {
    "publisher": "BRE (Digest 343, Simple measuring and monitoring of movement in low-rise buildings)",
    "url": "https://www.bregroup.com/"
   }
  ]
 },
 "wind": {
  "name": "Wind damage and falling trees",
  "when": "Windstorms, chinook gusts and summer thunderstorms",
  "blurb": "Strong gusts from chinooks and summer thunderstorms pull hardest at the edges and corners of a house, tearing off shingles, siding and soffits. Dead branches and loose yard items become projectiles, and downed power lines can kill.",
  "steps": {
   "Wind pulls at edges and corners": "Wind blowing across the house pushes on the wall it hits and pulls up on much of the roof, the way moving air lifts a wing. The pull is strongest where the air breaks away from the house, along the roof edges, at the corners and along the ridge, all highlighted here. Wind damage to a roof usually starts in these places.",
   "Shingles lift and tear": "Each shingle is held by nails and a strip of adhesive that bonds it to the one below. Along the roof edge here, gusts have broken that bond, and the shingles lift like flaps. Once the wind gets under one, it can tear it and its neighbours off, and the pieces blow away. Where shingles are gone, only the thin underlayment keeps rain off the roof deck.",
   "Siding, soffits and flashing": "Near a corner of the house, a section of siding has peeled off, and a soffit panel under the overhang has blown in. Vinyl siding and soffit panels lock together, so once one piece is loose the wind can peel off the next. The gaps let wind-driven rain and snow into the wall and attic. Flashing lifted at a roof edge or chimney leaks the same way.",
   "Trees and branches": "Behind the house, a large tree has a dead limb hanging over the roof. Dead wood is dry and brittle, so it tends to snap in a gust while living branches bend. A broken branch has already landed on the roof here, where it can crack shingles, dent the eavestroughs or punch a hole. A tree weakened by rot or cracks can come down whole.",
   "Loose things become projectiles": "Anything loose in the yard can take off in a strong gust. Here patio furniture, a trampoline and garbage bins tumble across the yard toward the windows. Flying objects can break glass, dent siding and hurt people. Once a window breaks, wind rushes inside and pushes up on the roof from below, adding to the pull on top.",
   "After the storm": "A power line is down in the street. The ring marks the keep-away zone, at least 10 m (33 ft) from the wire and anything it touches, because the ground around it can be live. Report it to the electric utility, and call 911 if it threatens people or property. From the ground, a homeowner checks for lifted or missing shingles and photographs the damage for the insurer."
  },
  "signs": [
   "A wind warning or severe thunderstorm warning for your area",
   "Shingles that are lifted, creased or missing, especially along the edges and ridge",
   "Pieces of shingle, siding or soffit in the yard after a storm",
   "Siding, soffit panels or flashing that rattle, bulge or hang loose",
   "A big tree near the house with dead limbs, deep cracks or mushrooms at its base",
   "Branches that rub on the roof or touch the power line to the house"
  ],
  "prevent": [
   {
    "text": "Have the roof checked after a major windstorm, and fix lifted or missing shingles before the next one",
    "go": "roof--roof-layers"
   },
   {
    "text": "At the next re-roof, choose shingles with a high wind rating, installed with the maker's high-wind nailing pattern",
    "go": "roof--roof-layers"
   },
   {
    "text": "Have loose siding, soffit panels and flashing fastened back in place before the next storm",
    "go": "structure--wall-layers"
   },
   {
    "text": "Have a certified arborist check big trees near the house and take out dead limbs over the roof",
    "go": ""
   },
   {
    "text": "Never trim branches near a power line yourself; call the electric utility first",
    "go": "electrical"
   },
   {
    "text": "When wind is forecast, tie down or put away patio furniture, trampolines, bins and anything else loose",
    "go": ""
   },
   {
    "text": "Close and latch windows, doors and the garage door when a wind warning is issued",
    "go": ""
   }
  ],
  "act": [
   "During the storm, stay inside and away from windows. Do not go out to chase things that blow away",
   "Keep at least 10 m from a downed line and anything it touches. Report it; call 911 if anyone is in danger",
   "If a tree has hit the house, keep everyone out of the damaged rooms until the structure has been checked",
   "Check for damage from the ground and stay off the roof. Photograph the damage and call your insurer",
   "Make only safe temporary repairs, keep receipts, and be wary of contractors knocking on doors after the storm"
  ],
  "myths": [
   {
    "myth": "Opening a window in a windstorm takes pressure off the house.",
    "truth": "It does not help. Wind that gets inside pushes up on the roof from below, adding to the pull on top. Keep windows and doors shut, and stay away from them."
   },
   {
    "myth": "A downed power line that is not sparking is safe to go near.",
    "truth": "Treat every downed line as live. It can carry power without sparking or buzzing, and the ground around it can be live too. Stay at least 10 m (33 ft) away and report it."
   },
   {
    "myth": "If the neighbour's tree falls on my house, their insurance pays.",
    "truth": "Usually you claim on your own home insurance, whoever owns the tree. A neighbour who knew the tree was dangerous and did nothing may be held responsible."
   }
  ],
  "call": "Call a roofer or siding contractor for repairs to the roof and walls, a certified arborist for damaged or risky trees, and the electric utility for a downed or damaged power line, or 911 if it threatens people or property.",
  "related": [
   "hail",
   "storm",
   "power",
   "new-roof",
   "falls",
   "snow-load"
  ],
  "sources": [
   {
    "publisher": "Government of Alberta",
    "url": "https://www.alberta.ca/power-outages"
   },
   {
    "publisher": "Electrical Safety Authority (Ontario)",
    "url": "https://esasafe.com/"
   },
   {
    "publisher": "BC Hydro",
    "url": "https://www.bchydro.com/"
   },
   {
    "publisher": "ENMAX (Calgary electric distribution utility)",
    "url": "https://www.enmax.com/"
   },
   {
    "publisher": "Public Safety Canada (Get Prepared)",
    "url": "https://www.getprepared.gc.ca/cnt/hzd/svrstrms-en.aspx"
   },
   {
    "publisher": "Environment and Climate Change Canada",
    "url": "https://www.canada.ca/en/environment-climate-change/services/types-weather-forecasts-use/public/criteria-alerts.html"
   },
   {
    "publisher": "Institute for Catastrophic Loss Reduction",
    "url": "https://www.iclr.org/"
   },
   {
    "publisher": "US Federal Emergency Management Agency",
    "url": "https://www.fema.gov/"
   },
   {
    "publisher": "Insurance Institute for Business and Home Safety",
    "url": "https://ibhs.org/"
   },
   {
    "publisher": "Insurance Bureau of Canada",
    "url": "https://www.ibc.ca/"
   }
  ]
 },
 "snow-load": {
  "name": "Snow load and falling ice",
  "when": "Heavy snow years and spring thaws",
  "blurb": "Wet, packed snow, ice and wind-blown drifts can load a roof beyond what it was built for. Snow and ice sliding off can hurt people below, and snow over the furnace vents can stop the heat or let carbon monoxide build up.",
  "steps": {
   "Snow is heavy": "Snow covers both slopes of the roof here, and more is falling. Fresh snow is light, but it settles and packs down, and rain soaking in makes it heavier still. Packed snow and ice weigh far more than the same depth of fresh snow. The weight travels down the rafters to the outside walls, and down the walls to the footings.",
   "Drifts load one side": "Wind strips snow off the slope it hits and drops it where the air slows, just past the ridge on the sheltered side. Here that slope carries a much deeper layer than the slope facing the wind. Snow also piles up on the lower garage roof, against the taller house wall. The drifted side carries the heavier load.",
   "Signs a roof is overloaded": "A roof under too much weight can show warning signs. Here the ridge line sags, cracks open in the upstairs ceilings and walls, and an upstairs door sticks at the top. Creaking or popping from the attic is another warning. If you see or hear these signs, get everyone out and have a structural engineer check the roof.",
   "Snow and ice sliding off": "On a sunny afternoon or in a chinook, snow on the front roof loosens and slides off in a heavy sheet. Here it comes down with the icicles over the front door, right where people walk. A slide like this can knock someone down and injure them badly. Keep out of the marked danger zone until the roof has shed its load.",
   "Buried vents": "A drift beside the house has buried the plastic vent pipes of the furnace and water heater, and the ventilator's two hoods. With the pipes blocked, the furnace and water heater may shut off, leaving no heat or hot water. Exhaust that cannot escape can let carbon monoxide build up inside. The ventilator can no longer bring in fresh air.",
   "Clearing it safely": "From the ground, a person pulls snow off the roof's lower edge with a long-handled roof rake, standing clear of what falls and keeping the rake away from power lines. A thin layer stays on so the rake does not scrape the shingles. The vents are dug out by hand, with a clear zone around them. The rest is a job for a crew with fall protection."
  },
  "signs": [
   "Deep snow on the roof that has drifted to one side or been soaked by rain",
   "A ridge or roofline that dips, or upstairs ceilings that bow or crack",
   "Upstairs doors that suddenly stick or will not latch",
   "Creaking, popping or cracking sounds from the attic or roof",
   "Big icicles or overhanging snow above steps, walkways or the gas meter",
   "Vents buried in a drift, or a furnace that keeps shutting off in a snowstorm"
  ],
  "prevent": [
   {
    "text": "After heavy snow, rake the roof's lower edge from the ground, keeping the rake clear of power lines",
    "go": "roof--ice-dam"
   },
   {
    "text": "Keep furnace, water heater and ventilator vents free of snow, and clear them gently by hand",
    "go": "heating"
   },
   {
    "text": "Gently brush snow off the gas meter, never chipping at ice; call the gas utility if it is iced over",
    "go": "gas"
   },
   {
    "text": "Rake drifts off a low roof, like an attached garage, if you can reach it from the ground",
    "go": ""
   },
   {
    "text": "Keep people, pets and cars out from under the eaves during a thaw",
    "go": ""
   },
   {
    "text": "Seal air leaks into the attic so less roof snow melts into icicles",
    "go": "roof--ice-dam"
   },
   {
    "text": "Have sagging, cracked or altered roof framing checked by a structural engineer before winter",
    "go": "structure"
   }
  ],
  "act": [
   "If the roof sags, ceilings crack or you hear cracking, get everyone out and stay out until a structural engineer checks it",
   "If a CO alarm sounds or people feel unwell, get everyone out and call 911. Otherwise clear buried vents by hand",
   "Keep everyone away from the eaves, steps and walkway until hanging snow and ice have come down or been cleared",
   "Stay off the roof. Have a structural engineer or roofer decide how to take the weight off safely",
   "Photograph any damage inside and out, and call your insurer"
  ],
  "myths": [
   {
    "myth": "To get snow off the roof, you have to climb up and shovel it.",
    "truth": "Snowy roofs are slippery, and falls from them cause serious injuries. Rake the lower edge from the ground, and hire an insured crew with fall protection for anything more."
   },
   {
    "myth": "Any snow on the roof should come off right away.",
    "truth": "A sound roof is built to carry the heavy snow expected where you live. Watch for deep drifts, rain-soaked snow, ice and the warning signs, and clear only what you safely can."
   },
   {
    "myth": "A roof that held up last winter will hold up this one.",
    "truth": "Every winter is different. Rain soaking into snow adds weight fast, wind can pile drifts in new places, and rot or past alterations can weaken a roof over the years."
   }
  ],
  "call": "Call a structural engineer if the roof sags or ceilings crack, an insured roofing or snow removal crew with fall protection to clear the roof, and a heating contractor if the furnace keeps shutting off.",
  "related": [
   "ice-dams",
   "ice-on-roof",
   "carbon-monoxide",
   "falls",
   "wind",
   "before-winter"
  ],
  "sources": [
   {
    "publisher": "Insurance Institute for Business and Home Safety",
    "url": "https://ibhs.org/"
   },
   {
    "publisher": "US Federal Emergency Management Agency",
    "url": "https://www.fema.gov/"
   },
   {
    "publisher": "Regie du batiment du Quebec",
    "url": "https://www.rbq.gouv.qc.ca/"
   },
   {
    "publisher": "National Research Council Canada (National Building Code of Canada)",
    "url": "https://nrc.canada.ca/en/certifications-evaluations-standards/codes-canada"
   },
   {
    "publisher": "Health Canada",
    "url": "https://www.canada.ca/en/health-canada.html"
   },
   {
    "publisher": "Manitoba Hydro",
    "url": "https://www.hydro.mb.ca/safety/home/meters/"
   },
   {
    "publisher": "FortisBC",
    "url": "https://fortisbc.com/safety-outages/meter-safety"
   },
   {
    "publisher": "Enbridge Gas",
    "url": "https://www.enbridgegas.com/"
   },
   {
    "publisher": "Canada Mortgage and Housing Corporation",
    "url": "https://www.cmhc-schl.gc.ca/"
   },
   {
    "publisher": "Electrical Safety Authority (Ontario)",
    "url": "https://esasafe.com/"
   }
  ]
 },
 "pests": {
  "name": "Pests and wildlife",
  "when": "Autumn for mice; spring and summer for nesting animals and wasps",
  "blurb": "Mice, squirrels, birds and wasps get into houses through small gaps, torn vents and vent hoods with no working flap. Inside, they chew wiring, ruin insulation, block exhaust vents and leave droppings that can carry disease.",
  "steps": {
   "A gap the size of a pencil": "Mice squeeze in through gaps about 6 mm (1/4 in) wide, roughly the width of a pencil. Here they slip in where a pipe and a cable pass through the wall near the ground. They often move in during autumn, as the nights turn cold.",
   "Into the walls and insulation": "Once inside, mice travel out of sight. Here their paths run along the sill plate, where the wood frame sits on top of the foundation, and up inside the walls to nests in the insulation. They leave droppings and urine on the surfaces they cross, including counters and stored food. Mice breed fast, so a few soon become many.",
   "Chewed wires": "The front teeth of mice and squirrels never stop growing, so they gnaw on almost anything, electrical cable included. Here the plastic jacket has been chewed off a cable in the wall and one in the attic. The spark marks bare wire that can short out or overheat behind the drywall or under the insulation, where a fire can start unseen.",
   "Larger animals in the attic": "Squirrels, and in many parts of Canada raccoons, tear open soffit vents, roof vents and loose fascia to reach the warm, sheltered attic. Here one has torn through a soffit vent and made a nest in the insulation. They flatten and soil the insulation and chew wood and wiring, and in spring a mother often has young up there.",
   "Nests in vents": "Birds like the shelter of vent hoods whose flaps are stuck open or missing. Here nests block the dryer vent and the bath fan hood, so lint and damp air have nowhere to go, and a blocked dryer vent is a fire risk. Under the eave, wasps have built a paper nest that grows all summer.",
   "Cleaning up droppings safely": "Droppings, urine and nests can carry germs, and deer mice can carry hantavirus, which causes a rare but serious lung disease. Here the window is open and the area has aired out for at least 30 minutes before anyone starts. Wearing rubber gloves, you soak the droppings with disinfectant, let it sit, then wipe them up with paper towels and bag them. Never sweep or vacuum them."
  },
  "signs": [
   "Small dark droppings along walls, in drawers and cupboards, or under sinks",
   "Chewed food packages, shredded paper or insulation, and gnaw marks on wood or wiring",
   "Scratching in walls or ceilings at night, or thumping overhead in the early morning",
   "A torn soffit vent, a gap at the roof edge, or flattened, soiled attic insulation",
   "Birds flying in and out of a vent hood, or a vent flap that stays open",
   "Wasps going in and out of one spot under the eaves or in a wall"
  ],
  "prevent": [
   {
    "text": "Seal gaps at pipes, wires and the sill with steel wool and caulk or metal mesh, and fit door sweeps",
    "go": "envelope"
   },
   {
    "text": "Repair torn soffits, and cover attic and soffit vents with sturdy metal mesh",
    "go": "roof"
   },
   {
    "text": "Fit dryer and fan vents with hoods whose flaps close; never screen a dryer vent, as lint clogs it",
    "go": "ventilation--exhaust"
   },
   {
    "text": "Keep food, pet food and birdseed sealed, and garbage and compost bins lidded",
    "go": ""
   },
   {
    "text": "Trim branches back from the roof, and stack firewood off the ground and away from the house",
    "go": "roof"
   },
   {
    "text": "Each autumn and spring, check the attic, basement corners, eaves and vent hoods for droppings and nests",
    "go": ""
   }
  ],
  "act": [
   "If a nest blocks a dryer, fan or furnace vent, stop using that appliance and have a pro clear it",
   "If wiring has been chewed, stop using that circuit and have an electrician check it",
   "Trap mice with snap traps along the walls, out of reach of children and pets, then seal the gaps",
   "Call a pro for animals in the attic or a large wasp nest; seal the entry only once every animal is out",
   "Clean up droppings wet, never by sweeping or vacuuming, and wash your hands well afterwards"
  ],
  "myths": [
   {
    "myth": "A clean, tidy house will not get mice.",
    "truth": "Mice come in for warmth and shelter as well as food. Any house with gaps can get them, so sealing the ways in matters as much as keeping food put away."
   },
   {
    "myth": "Sweeping or vacuuming is the quickest way to clean up droppings.",
    "truth": "Sweeping or vacuuming dry droppings puts dust that can carry germs, including hantavirus, into the air you breathe. Air the area out, soak the droppings with disinfectant, then wipe them up."
   },
   {
    "myth": "Blocking the hole will get rid of a squirrel in the attic.",
    "truth": "It can trap the animal, or its young, inside, where it chews a new way out or dies in the attic. Make sure every animal has left, often with a one-way door, before sealing."
   }
  ],
  "call": "Call a licensed pest control professional for mice or wasps, a wildlife control professional for animals in the attic, and an electrician for chewed wiring.",
  "related": [
   "before-winter",
   "house-fire",
   "carbon-monoxide",
   "strange-smell"
  ],
  "sources": [
   {
    "publisher": "Public Health Agency of Canada",
    "url": "https://www.canada.ca/en/public-health/services/diseases/hantaviruses.html"
   },
   {
    "publisher": "Health Canada (Pest Management Regulatory Agency)",
    "url": "https://www.canada.ca/en/health-canada/services/pest-control-tips.html"
   },
   {
    "publisher": "US Centers for Disease Control and Prevention",
    "url": "https://www.cdc.gov/hantavirus/prevention/index.html"
   },
   {
    "publisher": "City of Red Deer (FireSmart self-assessment)",
    "url": "https://reddeer.ca/media/reddeerca/city-services/ambulance-fire-public-safety/fire-prevention/FireSmart-Self-Assessment.pdf"
   },
   {
    "publisher": "FireSmart BC",
    "url": "https://firesmartbc.ca/wp-content/uploads/2021/10/HPP_Assesment.pdf"
   },
   {
    "publisher": "Government of Ontario",
    "url": "https://www.ontario.ca/page/preventing-and-managing-conflicts-raccoons"
   }
  ]
 },
 "falls": {
  "name": "Slips, trips and falls",
  "when": "Every day; icy steps in winter",
  "blurb": "A slip on an icy step, a missed stair or a fall from a ladder can mean a broken hip or a head injury. Home falls tend to happen in the same few places, and simple fixes prevent many of them.",
  "steps": {
   "Most falls happen at home": "The highlighted spots mark where falls at home often happen. They are the stairs, the front steps and walk, the bathroom, an upstairs window and the ladder at the eave. For older adults, falls are the leading cause of injury hospitalization, and half of those falls happen at home. Many falls have a cause you can fix.",
   "Stairs": "These stairs have a sturdy handrail on each side, lights at the top and bottom with a switch at each end, and nothing left on the steps. In poor light it is easy to miss a step or trip on clutter, and with nothing to grab, a slip becomes a fall.",
   "Icy steps and walkways": "Snow on the roof melts in the sun or, around Calgary, in a chinook. Here the water runs out of the downspout and across the front walk, and after dark it freezes into a thin glaze that is hard to see. Extend the downspout away from the walk, keep the steps clear, spread grit or ice melt, and use the handrail.",
   "Bathrooms": "Wet tile and the step over the tub edge make the bathroom a common place to fall. Here grab bars, fixed into the wall framing, give a firm hold getting in and out, and a non-slip mat lies in the tub. A night light in the hall lights the way from the bedroom at night.",
   "Windows and children": "A window screen keeps insects out. It will not hold a child who leans on it. This upstairs bedroom window has a stop that limits the opening to 10 cm (4 in), and furniture is kept away from it so a child cannot climb up. Choose stops an adult can release quickly, since a bedroom window may be a way out in a fire.",
   "Ladders and roofs": "The ladder stands on firm, level ground, its feet 1 m out from the wall for every 4 m of height, the 1 in 4 rule. It reaches 1 m (3 ft) past the roof edge to give you a handhold. Climb facing it with three points of contact, such as two hands and a foot. Keep it clear of power lines, and stay off the roof in winter."
  },
  "signs": [
   "Dim stairs, a light switch at only one end, or a handrail on one side only",
   "Shoes, boxes or laundry left on the steps, or loose rugs at the top or bottom",
   "Roof water dripping or draining onto the front steps or walk, and ice there after cold nights",
   "No grab bars by the tub or toilet, or a towel bar used for support",
   "A bed, chair or dresser a child could climb, under a window that opens wide",
   "Someone at home who has fallen in the past year, or feels unsteady on their feet"
  ],
  "prevent": [
   {
    "text": "Fit sturdy handrails on both sides of the stairs, and lights you can switch on at the top and bottom",
    "go": ""
   },
   {
    "text": "Keep the steps clear; for toddlers, use a gate screwed to the wall at the top of the stairs",
    "go": ""
   },
   {
    "text": "Point downspouts away from steps and walks, and fix eavestroughs that overflow or drip onto them",
    "go": "drainage"
   },
   {
    "text": "Clear snow and ice from steps and walks early, spread grit or ice melt, and add an outdoor handrail",
    "go": ""
   },
   {
    "text": "Install grab bars by the tub and toilet, use a non-slip mat, and light the way with night lights",
    "go": ""
   },
   {
    "text": "Fit window stops that limit the opening to 10 cm (4 in), and keep furniture away from windows",
    "go": "structure--window"
   },
   {
    "text": "Set ladders on firm, level ground, 1 m out per 4 m up, and stay off the roof in winter",
    "go": "roof"
   }
  ],
  "act": [
   "If someone is badly hurt, hit their head hard, or cannot get up, call 911 and keep them still and warm",
   "If you fall and are not hurt, roll onto your side, crawl to a sturdy chair, and get up slowly",
   "Tell your doctor about any fall, even without injury; medicines, eyesight or a health problem may be part of the cause",
   "Find what caused the fall, such as ice, clutter, poor light or a loose rug, and fix it"
  ],
  "myths": [
   {
    "myth": "Falls are just part of getting older.",
    "truth": "Many falls have causes you can fix, like poor lighting, clutter, missing handrails and grab bars, and icy steps. Exercise that builds strength and balance also lowers the risk."
   },
   {
    "myth": "A window screen will stop a child from falling out.",
    "truth": "Screens are made to keep insects out and can push out under a child's weight. Use window stops or guards that limit the opening to 10 cm (4 in)."
   },
   {
    "myth": "A towel bar will hold you if you slip in the tub.",
    "truth": "Towel bars and soap dishes are not built to take a person's weight and can pull out of the wall. Use grab bars anchored into the wall framing."
   }
  ],
  "call": "Ask your doctor or local health services about a home safety check by an occupational therapist, have a qualified contractor install grab bars and handrails, and hire a roofer for roof work.",
  "related": [
   "ice-dams",
   "ice-on-roof",
   "snow-load",
   "scalds"
  ],
  "sources": [
   {
    "publisher": "Public Health Agency of Canada (Seniors' Falls in Canada, Second Report, 2014)",
    "url": "https://www.canada.ca/en/public-health/services/health-promotion/aging-seniors/publications/publications-general-public/seniors-falls-canada-second-report.html"
   },
   {
    "publisher": "Public Health Agency of Canada (The Safe Living Guide)",
    "url": "https://www.canada.ca/en/public-health/services/health-promotion/aging-seniors/publications/publications-general-public/safe-living-guide-a-guide-home-safety-seniors.html"
   },
   {
    "publisher": "Public Health Agency of Canada (You CAN prevent falls.)",
    "url": "https://www.canada.ca/en/public-health/services/health-promotion/aging-seniors/publications/publications-general-public/you-can-prevent-falls.html"
   },
   {
    "publisher": "Health Canada (consumer product and child safety)",
    "url": "https://www.canada.ca/en/health-canada/services/consumer-product-safety.html"
   },
   {
    "publisher": "Canadian Centre for Occupational Health and Safety (OSH Answers)",
    "url": "https://www.ccohs.ca/oshanswers/safety_haz/ladders/extension.html"
   },
   {
    "publisher": "City of Calgary (drainage bylaw, information for homeowners)",
    "url": "https://www.calgary.ca/uep/water/water-and-wastewater-systems/storm-drainage-system/drainage-bylaw/information-for-homeowners.html"
   }
  ]
 },
 "scalds": {
  "name": "Scalds and water heater safety",
  "when": "Any time",
  "blurb": "Water hot enough to limit bacteria in the tank can burn skin in seconds, and young children and older adults are hurt most. A mixing valve, a steady shower valve and a working relief valve make a hot tank much safer to live with.",
  "steps": {
   "Hot enough to limit bacteria in the tank": "The water heater's thermostat keeps the stored water at about 60 °C. Public health advice is to keep it that hot, because bacteria such as Legionella can grow in a cooler tank. Water this hot also burns skin fast, so it needs to be cooled before it reaches a tap.",
   "Too hot at the tap": "With nothing to cool it, the 60 °C water from the tank runs straight to the bathroom tub and sink. At that temperature, water can give most adults a third-degree burn in six seconds. Young children and older adults are most at risk.",
   "A mixing valve tempers it": "A thermostatic mixing valve sits on the hot outlet at the top of the tank. It blends in cold water from the supply line, so water leaves for the fixtures at its set temperature, usually 49 °C or less, while the tank stays at 60 °C. A plumber installs and sets it, and a thermometer at a tap shows whether it still works.",
   "Showers that hold their temperature": "A flushing toilet pulls cold water away from the shower, and an older valve lets the shower turn suddenly hot. The pressure-balancing valve in this shower wall senses the drop and holds back hot water to match, so the temperature stays steady. Most also have a stop that limits how hot the handle turns. Plumbing codes call for this kind of valve, or a thermostatic one, in new showers.",
   "The relief valve is a safety device": "The temperature and pressure relief valve near the top of the tank opens if the water gets close to boiling or the pressure climbs too high. That keeps an overheated tank from bursting. Its discharge pipe runs down the side of the tank to just above the floor, aiming any scalding release at the floor, away from people. Never cap, plug or remove it.",
   "Expansion and pressure": "Water expands as it heats. If a check valve or pressure-reducing valve on the main keeps that extra water from flowing back to the street, house pressure climbs each time the heater runs. The small expansion tank on the cold line above the heater holds an air cushion that absorbs it. A relief valve that drips after the heater runs is a common clue."
  },
  "signs": [
   "Water at the tub or sink that reads above 49 °C after running a few minutes",
   "A shower that turns suddenly hot when someone flushes a toilet",
   "An older two-handle shower valve with no pressure-balancing or anti-scald control",
   "A relief valve that drips, especially just after the heater has run",
   "A relief valve pipe that is missing, capped, plugged or ends far above the floor",
   "A young child, an older adult or someone who cannot feel heat well in the home"
  ],
  "prevent": [
   {
    "text": "Keep the tank near 60 °C to limit bacteria, with anti-scald protection between it and the taps",
    "go": "hot-water"
   },
   {
    "text": "Have a plumber fit a thermostatic mixing valve at the heater so taps run no hotter than 49 °C",
    "go": "hot-water"
   },
   {
    "text": "Run the tub's hot tap a few minutes, then check it reads 49 °C or less on a cooking thermometer",
    "go": "water-supply"
   },
   {
    "text": "Choose a pressure-balancing or thermostatic valve for any shower you replace, and have its hot limit set",
    "go": "water-supply"
   },
   {
    "text": "Never cap, plug or shorten the relief valve pipe, and test the valve yearly as the maker directs",
    "go": "hot-water"
   },
   {
    "text": "If the main has a check valve or pressure-reducing valve, ask a plumber whether you need an expansion tank",
    "go": "water-supply"
   },
   {
    "text": "Stay within arm's reach of a young child in the bath, and test the water with your wrist or elbow",
    "go": ""
   }
  ],
  "act": [
   "Get the person away from the hot water, and cool the burn under cool running water for at least 10 minutes",
   "Meanwhile, call 911 for a large or deep burn, or a burn to the face, hands, feet or genitals",
   "Remove wet clothing and jewellery near the burn unless it is stuck to the skin. Do not use ice, butter or creams",
   "Cover the burn loosely with a clean, dry cloth, and leave any blisters alone",
   "Afterwards, find out why the water was so hot, and have a plumber check the heater and mixing valve"
  ],
  "myths": [
   {
    "myth": "Water has to be near boiling to scald.",
    "truth": "Water at 60 °C, a normal tank setting, can give most adults a third-degree burn in six seconds. Young children and older adults are most at risk."
   },
   {
    "myth": "Turning the water heater down is the simple fix for scalds.",
    "truth": "A tank kept below 60 °C can let bacteria such as Legionella grow. Canadian public health advice is to keep the tank at 60 °C and use anti-scald devices at the taps."
   },
   {
    "myth": "A dripping relief valve should be capped or plugged.",
    "truth": "Never cap or plug it. The valve keeps an overheated tank from bursting. A drip can mean the pressure is too high or the valve is worn, so call a plumber."
   }
  ],
  "call": "Call a licensed plumber to check the water heater's temperature, fit a mixing valve or expansion tank, test the relief valve, or replace a shower valve.",
  "related": [
   "no-hot-water",
   "leaks",
   "carbon-monoxide",
   "falls"
  ],
  "sources": [
   {
    "publisher": "Government of Canada (Public Health Agency of Canada)",
    "url": "https://www.canada.ca/en/public-health/services/water-temperature-burns-scalds.html"
   },
   {
    "publisher": "Canada Safety Council",
    "url": "https://canadasafetycouncil.org/heated-debate-about-hot-water/"
   },
   {
    "publisher": "US Consumer Product Safety Commission (Avoiding Tap Water Scalds)",
    "url": "https://www.cpsc.gov/s3fs-public/5098.pdf"
   },
   {
    "publisher": "National Research Council Canada (National Plumbing Code of Canada 2020)",
    "url": "https://nrc.canada.ca/en/certifications-evaluations-standards/codes-canada/codes-canada-publications/national-plumbing-code-canada-2020"
   },
   {
    "publisher": "Relief valve maker's installation and maintenance manual",
    "url": "https://res.cloudinary.com/consolidated-supply/resource/raw/watts_0011086_manual.pdf"
   },
   {
    "publisher": "National Board of Boiler and Pressure Vessel Inspectors",
    "url": "https://www.nationalboard.org/PrintPage.aspx?pageID=247"
   },
   {
    "publisher": "This Old House",
    "url": "https://www.thisoldhouse.com/plumbing/how-and-why-to-maintain-a-temperature-and-pressure-valve"
   },
   {
    "publisher": "International Code Council (International Plumbing Code, section 607.3)",
    "url": "https://codes.iccsafe.org/content/IPC2021P1/chapter-6-water-supply-and-distribution"
   },
   {
    "publisher": "Canadian Red Cross (first aid for burns)",
    "url": "https://www.redcross.ca/"
   },
   {
    "publisher": "Health Canada (Is Your Child Safe? Bath time)",
    "url": "https://www.canada.ca/en/health-canada.html"
   }
  ]
 },
 "failing-pipes": {
  "name": "Failing pipe materials",
  "when": "Houses built before about 2010",
  "blurb": "Several pipe materials common in Canadian houses fail with age, often at a fitting and with little warning. Knowing which ones your house has lets you plan a replacement before a flood, and answer your insurer's questions.",
  "steps": {
   "Every era had its pipe": "Here the water and drain pipes are coloured by what they are made of. Houses built before about 1960 often have galvanized steel water pipes and cast iron drains. Grey polybutylene was common from the late 1970s to the mid-1990s, and orange and blue layered pipe from about 1995 to 2007. Repairs over the years often leave a mix of materials in one house.",
   "Polybutylene": "Grey polybutylene, often called Poly-B, runs along the basement ceiling. It went into many houses built from the late 1970s to the mid-1990s and is often stamped PB. Leaks tend to start at the fittings and crimp rings, highlighted here, and the pipe itself can turn brittle with age. Many insurers ask about it.",
   "Kitec": "This layered pipe, plastic with a thin aluminum core, orange for hot and blue for cold, was installed from about 1995 to 2007. Its brass fittings, shown corroding here, can lose zinc to the water, then crack, clog or leak. A white or green crust on a fitting is a warning sign, and hot water and high pressure can speed the damage.",
   "Galvanized steel": "Galvanized pipe is steel coated in zinc, common for water lines until about 1960. Over decades the zinc wears away and rust builds up inside, narrowing the pipe as shown here. Taps give a weak flow, and brown water after sitting. Leaks often start at the threaded joints, and the rust can hold lead from older lines upstream.",
   "Cast iron drains": "Many houses built before about the 1970s have cast iron drain stacks, and cast iron drains under the basement floor. The iron rusts from the inside, and horizontal pipes wear thinnest along the bottom, where the water runs. The crack along the bottom of this drain can leak waste water and sewer gas. Rust stains, slow drains and a sewer smell are the usual clues.",
   "Planning a replacement": "New PEX plastic or copper lines take the place of the old pipe, usually installed by a licensed plumber under a permit; check local rules. Leak sensors sit where leaks are likeliest, and the main has a shut-off valve, which can be one that closes itself when a sensor gets wet. Keep the permit and invoice, because insurers may ask for proof."
  },
  "signs": [
   "Grey plastic water pipe stamped PB, often in the basement ceiling or by the water heater",
   "Orange or blue plastic pipe with brass fittings, especially a fitting with a white or green crust",
   "Weak flow and brown or rusty water, worst after the taps have sat unused",
   "Rust, flaking or damp spots on black iron drain pipes in the basement",
   "Slow drains or a sewer smell in the basement with no blockage found",
   "Drips or stains below pipe fittings, or a water bill that climbs with no new use"
  ],
  "prevent": [
   {
    "text": "Find out what your water and drain pipes are made of, starting where the main enters the house",
    "go": "water-supply"
   },
   {
    "text": "Check Poly-B and orange-and-blue pipe fittings often for drips or crust",
    "go": "water-supply"
   },
   {
    "text": "Know where the main shut-off is, and test that it turns",
    "go": "water-supply"
   },
   {
    "text": "Fit leak sensors and an automatic shut-off valve on the main",
    "go": "luxury--smart-protect"
   },
   {
    "text": "Have old cast iron drains camera-inspected before you finish the basement, or when drains slow",
    "go": "drains"
   },
   {
    "text": "Tell your insurer what pipe you have, and ask how it affects your coverage",
    "go": ""
   },
   {
    "text": "Plan to replace Poly-B, orange-and-blue layered pipe or galvanized lines before they fail",
    "go": "water-supply--manifold"
   }
  ],
  "act": [
   "Shut off the water at the main, then open the lowest tap to drain the lines",
   "Turn off power to any area where water is near outlets, but only from a dry spot",
   "For a leaking drain, stop running water anywhere in the house until it is repaired",
   "Photograph the damage, keep the failed fitting or pipe, and call your insurer",
   "Have a plumber repair it, and ask whether the rest of that pipe should be replaced"
  ],
  "myths": [
   {
    "myth": "Our Poly-B has never leaked, so it will be fine.",
    "truth": "The pipe and its fittings keep ageing, and they can fail with no warning. A clean record so far does not change that, and insurers will still ask."
   },
   {
    "myth": "Brown water from old pipes is only a looks problem.",
    "truth": "Brown water often means rust is building inside the pipe, narrowing it and weakening the joints. Rusty galvanized pipe can also hold lead, so have the water tested."
   },
   {
    "myth": "Cast iron drains last forever.",
    "truth": "Cast iron often lasts many decades, then rusts through from the inside, usually along the bottom of horizontal runs. A camera inspection shows its condition before it leaks."
   }
  ],
  "call": "Call a licensed plumber to identify your pipes, camera-inspect old drains and plan a replacement under a permit.",
  "related": [
   "leaks",
   "hidden-materials",
   "slow-drains",
   "older-home"
  ],
  "sources": [
   {
    "publisher": "City of Calgary",
    "url": "https://www.calgary.ca/water/drinking-water/water-pressure.html"
   },
   {
    "publisher": "International Association of Certified Home Inspectors",
    "url": "https://www.nachi.org/polybutylene.htm"
   },
   {
    "publisher": "Class action settlement administrator (Kitec plumbing systems)",
    "url": "https://www.kitecsettlement.com/"
   },
   {
    "publisher": "Health Canada (Guidelines for Canadian Drinking Water Quality, Lead)",
    "url": "https://www.canada.ca/en/health-canada/services/publications/healthy-living/guidelines-canadian-drinking-water-quality-guideline-technical-document-lead.html"
   },
   {
    "publisher": "International Association of Certified Home Inspectors",
    "url": "https://www.nachi.org/"
   },
   {
    "publisher": "City of Calgary",
    "url": "https://www.calgary.ca/"
   }
  ]
 }
};
