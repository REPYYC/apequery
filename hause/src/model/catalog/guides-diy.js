// Hands-on guides (group diy): jobs most owners can do with simple tools, step by step, with what to watch for and
// when to stop. Written by research agents and checked by a second agent for safety. Each stop flies the model to
// the step that shows the part (sys, v, t), and adds its own title and instruction.
export const DIY_GUIDES = [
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
   "You smell gas or a carbon monoxide alarm sounds. Get everyone out, then call 911 from outside.",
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
    "do": "MERV is a rating from 1 to 16 on the filter or its box, and higher numbers catch finer particles. For wildfire smoke, Health Canada suggests MERV 13 or higher. Denser filters slow the airflow, though, so go higher only if the furnace's manual or a technician says the system can take it.",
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
    "do": "Once a month, with the furnace switched off, slide the filter out and look at it. If it looks grey and clogged, or a thin filter no longer lets light through, change it early. A central air conditioner pulls air through the same filter, so keep checking all summer, and more often in smoky spells.",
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
   },
   {
    "publisher": "Bryant (furnace user manual)",
    "url": "https://www.manualsdir.com/manuals/55557/bryant-359bav.html?page=3"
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
   "You smell gas or a carbon monoxide alarm sounds. Get everyone out, then call 911 from outside."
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
    "careful": true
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
    "url": "https://www.canada.ca/en/health-canada.html"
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
    "do": "Outside, find the two hoods, one bringing air in and one letting air out. Clear away leaves, lint, snow or frost, and brush off the mesh screen over the intake. Keep snowbanks, shrubs and anything stored well clear of both.",
    "careful": false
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
    "do": "Once everything is dry, refit the core and filters the way they came out, latch the door, and plug it in or switch its breaker back on. Leave it on at its usual speed, since most ventilators are designed to run all the time. During wildfire smoke, switch it off or set it to recirculate if health officials advise.",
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
    "publisher": "MyHealth Alberta (Alberta Health Services)",
    "url": "https://myhealth.alberta.ca/Alberta/Pages/wildfire-smoke-health.aspx"
   },
   {
    "publisher": "Health Canada",
    "url": "https://www.canada.ca/en/health-canada/services/publications/healthy-living/guidance-cleaner-air-spaces-during-wildfire-smoke-events.html"
   },
   {
    "publisher": "Canadian Centre for Occupational Health and Safety",
    "url": "https://www.ccohs.ca/"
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
   "Ice coats the lines or coil, or a joint looks oily. Switch it off and call an air conditioning technician.",
   "The fan will not spin, the unit hums without starting, or the breaker trips. Call an air conditioning technician.",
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
    "do": "Water from the cold coil above the furnace drains through a small hose or pipe to the floor drain, sometimes through a little pump. Check the line is attached, unkinked and clear. If there is a pump, pour water slowly into its tank, away from its plug, until it switches on and empties.",
    "careful": true
   },
   {
    "sys": "cooling",
    "v": null,
    "t": "The outdoor unit gets rid of the heat",
    "title": "Switch off the power outdoors",
    "do": "Set the thermostat to off so it cannot call for cooling. Then, with dry hands, switch off the disconnect, a small box on the wall near the outdoor unit, or pull out its block. If the box is cracked, rusted or scorched, leave it alone and call an electrician.",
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
    "do": "With dry hands, turn the disconnect back on. Some makers ask for the power to be on for some hours before the season's first start, so check the manual. On a warm day, set the thermostat to cool; once it has run a while, the air from the registers should feel clearly cooler.",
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
 }
];
