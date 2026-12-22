// 3D lessons: a close look inside one piece of equipment, opened from the matching system in the model.
// Each lesson is its own page under /lessons/ (built from hause/lessons/). Here it opens in a full-screen
// layer over the model, so the learner never leaves the house. #lesson-<id> in the address opens one directly.
const $ = (id) => document.getElementById(id);
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const icon = (d) => `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${d}"/></svg>`;
const CUBE = "M12 3l8 4.5v9L12 21l-8-4.5v-9L12 3zM12 12l8-4.5M12 12v9M12 12L4 7.5";

// `for` lists the system views (system--type) a lesson belongs to; the first is where its Back link returns.
// `guides` and `hazards` list the guides and hazards that offer it, and `words` are extra search terms.
export const LESSONS = [
  {
    id: "furnace-he", name: "Inside a condensing furnace", kind: "Heating", steps: 6,
    blurb: "Open the cabinet, follow the house air and the flame, then find out why a clogged filter shuts a furnace off.",
    for: ["heating--furnace-he", "heating--dual-fuel"],
    guides: ["no-heat", "cold-room", "before-winter", "diy-filter"], hazards: ["carbon-monoxide"],
    words: "furnace burner heat exchanger filter blower inducer condensate limit switch flame gas",
  },
  {
    id: "water-heater-tank", name: "Inside a tank water heater", kind: "Hot water", steps: 6,
    blurb: "Cut the tank open, watch cold water go in at the bottom and hot leave at the top, then find out why the second shower runs cold.",
    for: ["hot-water--tank-gas", "hot-water--tank-pv"],
    guides: ["no-hot-water", "diy-tank-flush"], hazards: ["scalds"],
    words: "water heater tank dip tube flue burner anode relief valve thermostat recovery shower runs out cold",
  },
  {
    id: "hrv", name: "Inside a heat recovery ventilator", kind: "Ventilation", steps: 6,
    blurb: "Take the cover off, follow stale air out and fresh air in through the core, then find out what the unit does when it gets very cold outside.",
    for: ["ventilation--hrv", "ventilation--erv"],
    guides: ["damp-air", "diy-hrv"], hazards: ["mould"],
    words: "hrv erv heat recovery ventilator core fresh air stale air defrost filter fan condensation humidity",
  },
  {
    id: "heat-pump", name: "Inside a heat pump", kind: "Heating and cooling", steps: 6,
    blurb: "Follow the refrigerant around the loop between the outdoor unit and the indoor coil, switch it to cooling, then find out why it needs backup heat in deep cold.",
    for: ["heating--heat-pump", "cooling--hp-cool", "cooling--central-ac", "heating--dual-fuel"],
    guides: ["heat-pump-fit", "go-electric", "ac-weak", "diy-ac-spring"], hazards: [],
    words: "heat pump air conditioner ac compressor refrigerant coil condenser evaporator expansion reversing valve outdoor unit backup heat cold cooling",
  },
  {
    id: "boiler", name: "Inside a hot water boiler", kind: "Heating", steps: 6,
    blurb: "Open the case, follow the water around the loop to the radiators and back, then find out why cooler return water makes a condensing boiler more efficient.",
    for: ["heating--boiler", "heating--radiant"],
    guides: ["diy-radiators", "no-heat", "before-winter"], hazards: ["carbon-monoxide"],
    words: "boiler hydronic radiator in-floor radiant circulator pump expansion tank relief valve condensing return water supply loop",
  },
  {
    id: "tankless", name: "Inside a tankless water heater", kind: "Hot water", steps: 6,
    blurb: "Take the front cover off, watch the burner light when a tap opens, then find out why the water turns lukewarm when too many taps run at once.",
    for: ["hot-water--tankless"],
    guides: ["no-hot-water"], hazards: [],
    words: "tankless on demand water heater instant heat exchanger burner flow sensor lukewarm cold water inlet winter",
  },
  {
    id: "sump-pump", name: "Inside a sump pit", kind: "Drainage", steps: 10,
    blurb: "Cut through the yard, the wall and the floor and follow ground water to the pit. See what a blocked line or a power cut does, watch the pump wear as it ages, and learn the upkeep that adds years.",
    for: ["drainage--rain", "drainage--wet-basement"],
    guides: ["water-on-floor", "basement", "diy-sump"], hazards: ["basement-flood", "power"],
    words: "sump pump pit weeping tile float switch check valve discharge backup battery high water alarm basement flood ground water storm power cut how long does a sump pump last test clean silt rust maintenance signs of failure runs constantly",
  },
  {
    id: "humidifier", name: "Inside a furnace humidifier", kind: "Ventilation", steps: 6,
    blurb: "Take the cover off a humidifier on the ductwork, follow warm air through the wet pad, then find out why the setting has to come down when it gets colder outside.",
    for: ["ventilation--air-quality"],
    guides: ["damp-air"], hazards: ["mould"],
    words: "humidifier furnace bypass water panel pad humidistat dry air humidity dew point condensation frost window solenoid valve",
  },
  {
    id: "backwater-valve", name: "Inside a backwater valve", kind: "Drains", steps: 6,
    blurb: "Cut through the basement floor, watch waste flow out past the open flap, then raise the sewer and find out how fast the house can flood its own floor drain.",
    for: ["drains--backwater", "drains--gravity"],
    guides: ["diy-backwater"], hazards: ["sewer-backup"],
    words: "backwater valve sewer backup flap float seat building drain floor drain trap storm flood main drain",
  },
  {
    id: "hpwh", name: "Inside a heat pump water heater", kind: "Hot water", steps: 6,
    blurb: "Take the top cover off, follow heat out of the room air and into the tank, then find out when the backup element has to take over.",
    for: ["hot-water--hpwh"],
    guides: ["no-hot-water", "go-electric"], hazards: [],
    words: "heat pump water heater hybrid electric tank compressor evaporator fan condenser coil element cop condensate room air cool basement",
  },
  {
    id: "gas-fireplace", name: "Inside a gas fireplace", kind: "Comfort", steps: 6,
    blurb: "Cut through the wall, follow outdoor air in and exhaust out through one sealed pipe, then find out how much heat the fan adds and how hot the glass gets.",
    for: ["luxury--fireplace"],
    guides: [], hazards: ["carbon-monoxide"],
    words: "gas fireplace direct vent firebox glass pilot igniter flame sensor burner logs fan blower coaxial vent hot glass screen",
  },
  {
    id: "well-pump", name: "Inside a well pump and pressure tank", kind: "Water", steps: 6,
    blurb: "Cut through the yard and the basement wall, follow water up from the well, then find out why a tank that loses its air makes the pump start over and over.",
    for: ["water-supply--well"],
    guides: ["water-journey"], hazards: ["frozen-pipes"],
    words: "well pump private well pressure tank bladder air charge pressure switch cut in cut out short cycling waterlogged pitless adapter frost line acreage",
  },
  {
    id: "radon-fan", name: "Inside a radon fan system", kind: "Air quality", steps: 10,
    blurb: "Cut through the basement floor, watch winter pull soil gas in through the cracks, then see how a small fan turns the flow around, how the fan and the seals wear with age, and the habits that keep it working.",
    for: ["radon--mitigated", "radon--unmitigated"],
    guides: [], hazards: ["radon"],
    words: "radon fan mitigation sub slab depressurization suction pit pipe manometer gauge stack effect soil gas cracks basement lung cancer test how long does a radon fan last fan noise gauge level sealed sump lid caulk retest maintenance signs of failure",
  },
  {
    id: "radiant-floor", name: "Inside a heated floor", kind: "Heating", steps: 8,
    blurb: "Cut through a heated basement slab and a tiled bathroom floor, peel back the layers to the tubing or cable, then see why a thicker rug needs hotter water.",
    for: ["heating--radiant", "luxury--heated-floor"],
    guides: ["cold-room"], hazards: [],
    words: "radiant in-floor heated floor hydronic slab tubing pex manifold mixing valve boiler electric mat cable thermostat floor sensor tile carpet rug covering warm floor comfort",
  },
  {
    id: "central-ac", name: "Inside a central air conditioner", kind: "Cooling", steps: 8,
    blurb: "Follow heat from the house air into the cold indoor coil and out to the hot coil outside, then find the airflow that keeps the coil from icing.",
    for: ["cooling--central-ac"],
    guides: ["ac-weak", "high-bills"], hazards: [],
    words: "central air conditioner ac cooling condenser outdoor unit compressor indoor coil evaporator refrigerant line set expansion valve drain pan condensate trap filter airflow blower ice frozen coil low refrigerant humidity",
  },
  {
    id: "frozen-pipe", name: "Inside a frozen pipe", kind: "Water supply", steps: 8,
    blurb: "Follow a cold water pipe along the coldest edge of a basement, watch a winter draft freeze it shut, then see why the flood comes when the ice melts.",
    for: ["water-supply--frozen"],
    guides: ["before-winter", "going-away", "water-on-floor"], hazards: ["frozen-pipes"],
    words: "frozen pipe freeze ice plug burst pipe split copper pex rim joist sill draft insulation hose bib outdoor tap water meter shutoff valve thaw flood leak cold snap chinook drip tap",
  },
  {
    id: "electrical-panel", name: "Inside an electrical panel", kind: "Electrical", steps: 8,
    blurb: "Follow power from the street through the meter into the panel and out to a heater, then load the circuit until the breaker trips.",
    for: ["electrical--grid", "electrical--old-wiring", "electrical--ev"],
    guides: ["breaker-trips", "older-home"], hazards: ["house-fire", "power"],
    words: "electrical panel breaker box service meter main breaker bus bar neutral ground rod circuit breaker trip overload amps watts gfci afci 100 amp 200 amp upgrade ev charger space heater wire cable heat",
  },
  {
    id: "mini-split", name: "Inside a ductless mini-split", kind: "Heating", steps: 8,
    blurb: "Follow refrigerant from the outdoor unit through a small hole in the wall to a head high in the room, then find the coldest day one head can heat on its own.",
    for: ["heating--mini-split", "cooling--ductless-cool"],
    guides: ["heat-pump-fit", "ac-weak", "cold-room"], hazards: [],
    words: "ductless mini-split heat pump indoor head wall unit outdoor unit inverter compressor refrigerant line set wall sleeve drain hose defrost frost cop zone heating cooling air conditioner cold climate",
  },
  {
    id: "septic", name: "Inside a septic system", kind: "Drains", steps: 8,
    blurb: "Follow waste water from the house into a buried tank, through a pump chamber and out to a drain field, then find how long the tank can go between pump-outs.",
    for: ["drains--septic"],
    guides: ["slow-drains", "moved-in"], hazards: ["sewer-backup"],
    words: "septic tank septic system drain field leach field weeping bed sludge scum effluent baffle effluent filter pump chamber float alarm pump out pumping riser lid biomat rural acreage no sewer",
  },
  {
    id: "drain-vent", name: "Inside a house drain and vent", kind: "Drains", steps: 8,
    blurb: "Follow water from a sink through its trap and down the stack, see how the roof vent lets air in, then find how far a blocked vent can close before the trap seal runs low.",
    for: ["drains--gravity"],
    guides: ["slow-drains", "strange-smell"], hazards: [],
    words: "drain vent plumbing vent stack roof vent p-trap trap seal sewer gas gurgle gurgling slow drain air admittance valve cheater vent floor drain cleanout building drain frost vent blocked vent siphon",
  },
  {
    id: "generator", name: "Inside a standby generator", kind: "Electrical", steps: 8,
    blurb: "Watch the grid go down, a gas generator start by itself and a transfer switch move the house over, then find the smallest generator that can still start the air conditioner.",
    for: ["electrical--generator"],
    guides: ["storm", "emergency"], hazards: ["power", "carbon-monoxide"],
    words: "generator standby generator backup generator transfer switch automatic transfer switch power outage blackout natural gas propane exhaust carbon monoxide kilowatt kW surge starting current air conditioner sump pump essential circuits whole house load shed",
  },
  {
    id: "solar-battery", name: "Inside rooftop solar and a home battery", kind: "Electrical", steps: 8,
    blurb: "Follow sunlight from the roof panels through the inverter to the house, the battery and the grid, then find how small a load lets the battery last a December night.",
    for: ["electrical--solar", "electrical--solar-battery"],
    guides: ["go-electric", "storm"], hazards: ["battery-fire", "power"],
    words: "solar panels solar pv photovoltaic rooftop solar inverter home battery battery backup net metering export grid tied power outage rapid shutdown kilowatt kWh backup switch microgeneration lithium battery essential loads winter night",
  },
  {
    id: "ice-dam", name: "Inside an ice dam", kind: "Roof", steps: 8,
    blurb: "See how heat and air leaking from the house warm the roof, melt the snow and build a ridge of ice at the eave, then find how much attic insulation keeps the shingles frozen.",
    for: ["roof--ice-dam", "roof--vented"],
    guides: ["ice-on-roof", "before-winter"], hazards: ["ice-dams", "attic-rain"],
    words: "ice dam ice dams icicles eaves eave gutter roof leak attic insulation air leaks air sealing pot light recessed light attic hatch soffit vent roof vent baffle ice and water membrane shingles snow melt attic frost attic rain",
  },
  {
    id: "window", name: "Inside a window in winter", kind: "Structure", steps: 8,
    blurb: "Pull a window apart pane by pane, see why the bottom edge of the glass is coldest, then find how much indoor humidity a double-pane or triple-pane window can take on a cold night before water forms.",
    for: ["structure--window"],
    guides: ["windows", "damp-air"], hazards: ["mould"],
    words: "window windows glass pane double pane triple pane argon low-e coating spacer sealed unit seal failure fog between panes condensation frost on windows humidity dew point window frame vinyl sill stool heat register drafty window energy rating u-factor",
  },
  {
    id: "wall-insulation", name: "Inside an outside wall", kind: "Structure", steps: 8,
    blurb: "Peel an outside wall apart layer by layer, see heat slip through the studs and damp air leak in at an outlet, then find how much outside foam lets a 1970s wall match a modern one.",
    for: ["structure--wall-layers", "envelope--original", "envelope--upgraded"],
    guides: ["older-home", "high-bills"], hazards: ["mould"],
    words: "wall insulation outside wall exterior wall batts fibreglass studs thermal bridge sheathing house wrap building paper rainscreen siding vapour barrier poly air barrier drywall outlet air leak dew point condensation rot exterior foam rigid insulation 2x4 2x6 rsi r-value retrofit",
  },
  {
    id: "bath-fan", name: "Inside a bathroom fan", kind: "Ventilation", steps: 8,
    blurb: "Follow steam from the shower into the fan, through the attic duct and out the wall hood, then find how long a duct can get before the fan stops clearing the steam in time.",
    for: ["ventilation--exhaust"],
    guides: ["damp-air"], hazards: ["mould"],
    words: "bathroom fan exhaust fan bath fan vent fan steam shower humidity mould mildew foggy mirror duct flex duct attic wall hood roof vent backdraft damper fan timer air changes make-up air door undercut attic frost condensation",
  },
  {
    id: "geothermal", name: "Inside a ground-source heat pump", kind: "Heating", steps: 8,
    blurb: "Follow water down a ground loop, through the heat pump and back, see how refrigerant lifts the ground's warmth into the house, then find the shortest loop that keeps the water coming back above its limit.",
    for: ["heating--geothermal"],
    guides: ["go-electric", "high-bills"], hazards: [],
    words: "geothermal ground source heat pump ground loop vertical bore horizontal loop trench antifreeze flow centre loop pump coaxial heat exchanger refrigerant compressor reversing valve expansion valve air coil blower cop coefficient of performance frost line loop length heat load",
  },
  {
    id: "gas-meter", name: "Inside a gas meter and house gas piping", kind: "Gas", steps: 8,
    blurb: "Follow natural gas from the street main through the regulator and meter to the furnace and water heater, then find how much gas a house pipe can carry before the far appliance runs short of pressure.",
    for: ["gas--gas"],
    guides: ["strange-smell", "emergency"], hazards: ["gas-leak"],
    words: "natural gas gas meter regulator service line gas main riser shutoff valve house gas pipe black steel drip leg sediment trap gas pressure kpa pipe size gas range gas fireplace furnace water heater gas smell gas leak call before you dig locate meter ice snow",
  },
  {
    id: "leak-shutoff", name: "Inside a leak shutoff system", kind: "Water", steps: 8,
    blurb: "Watch a washer hose burst, a floor sensor get wet and a motorised valve shut off the main, then find how far a sensor can sit from a leak and still keep the spill under 100 litres.",
    for: ["luxury--smart-protect"],
    guides: ["water-on-floor", "going-away"], hazards: ["leaks", "basement-flood"],
    words: "leak sensor water sensor leak detector automatic shutoff valve motorised valve smart water valve hub flow sensor burst hose washer hose water main main shutoff meter flood basement flood water damage going away vacation sump pressure test",
  },
  {
    id: "attic", name: "Inside an attic", kind: "Roof", steps: 8,
    blurb: "Cut an attic open from eave to ridge: the ceiling lid, loose-fill insulation and its depth, the air path from soffit to roof vent, and the holes that leak house air.",
    for: ["roof--vented", "envelope--original", "envelope--upgraded"],
    guides: ["moved-in", "cold-room", "high-bills", "before-winter"], hazards: ["attic-rain", "ice-dams", "mould", "hidden-materials"],
    words: "attic insulation loose fill blown insulation r-value rsi depth ruler baffle soffit roof vent ridge attic hatch weatherstripping pot light recessed light bathroom fan duct plumbing vent stack vapour barrier poly air sealing air leaks frost on nails vermiculite asbestos trusses roof deck underlay shingles",
  },
  {
    id: "attic-rain", name: "Inside attic rain", kind: "Roof", steps: 8,
    blurb: "How house air leaks into a cold attic, turns to frost under the roof, and drips through the ceiling at the thaw.",
    for: ["roof--ice-dam", "roof--vented"],
    guides: ["damp-air", "before-winter", "ice-on-roof"], hazards: ["attic-rain", "mould"],
    words: "attic rain attic frost frost under roof deck nail points ceiling stain after cold snap thaw drip air leak attic hatch recessed light bathroom fan duct humidity air sealing poly water stain no roof leak chinook",
  },
  {
    id: "roof-layers", name: "Inside a shingle roof", kind: "Roof", steps: 8,
    blurb: "Peel a shingle roof back layer by layer, see where rain, wind and ice get in, then find how far up the eave the ice membrane must go.",
    for: ["roof--roof-layers", "roof--vented", "roof--hail"],
    guides: ["new-roof", "storm"], hazards: ["hail", "wind", "ice-dams", "leaks"],
    words: "shingle shingles asphalt roof layers underlayment membrane ice and water drip edge deck sheathing truss flashing vent boot step flashing eave eavestrough overhang slope pitch hail wind curling leak re-roof",
  },
  {
    id: "roof-types", name: "Roof types, side by side", kind: "Roof", steps: 8,
    blurb: "Asphalt shingles, metal panels, concrete tile and a flat roof membrane on the same cutaway. See how each one sheds rain, how it wears with age, what hail does to it and what upkeep adds.",
    for: ["roof--vented", "roof--roof-layers", "roof--hail"],
    guides: ["new-roof", "storm"], hazards: ["hail", "wind", "leaks"],
    words: "roof roofing roof types shingles asphalt metal roof standing seam tile concrete tile flat roof membrane underlayment deck eavestrough gutter downspout scupper parapet flashing pipe boot hail wind granules moss rust blister ponding upkeep maintenance lifespan how long does a roof last replace",
  },
  {
    id: "stucco-wall", name: "Inside a stucco wall", kind: "Structure", steps: 8,
    blurb: "Peel a stucco wall back coat by coat, follow rain through a hairline crack down to the weep screed, then find how wide a crack the wall can still dry from.",
    for: ["structure--wall-layers"],
    guides: ["older-home", "built-1960-1980"], hazards: ["mould", "hidden-materials"],
    words: "stucco exterior stucco three-coat stucco scratch coat brown coat finish coat metal lath building paper tar paper sheathing weep screed drainage gap rainscreen strapping head flashing window sill control joint hairline crack stucco crack caulk stain bulge soft spot rot wet wall asbestos cladding outside wall siding exterior",
  },
  {
    id: "foundation-wall", name: "Inside a basement wall", kind: "Drainage", steps: 8,
    blurb: "Cut through a basement wall and the soil beside it: footing, dampproofing, drainage sheet, weeping tile and sump. Clog the drain and watch water pressure build on the wall.",
    for: ["drainage--rain", "drainage--wet-basement"],
    guides: ["water-on-floor", "basement", "older-home"], hazards: ["basement-flood", "mould"],
    words: "foundation foundation wall basement wall footing concrete dampproofing waterproofing membrane dimpled drainage sheet weeping tile perforated drain pipe gravel filter cloth backfill grading slope downspout extension window well sump pit pump hydrostatic water pressure efflorescence white powder crack horizontal crack seepage leak damp sill gasket slab",
  },
  {
    id: "sewer-line", name: "Inside the sewer line to the street", kind: "Drains", steps: 8,
    blurb: "Follow the one pipe that carries everything from the basement to the city main. See the slope, the trench, the cleanout, and how roots, a belly and grease lead to a backup.",
    for: ["drains--gravity", "drains--backwater"],
    guides: ["slow-drains", "older-home"], hazards: ["sewer-backup"],
    words: "sewer sewers sewer line sewer lateral building drain main stack clay tile plastic pipe joints tree roots belly sag grease cleanout camera inspection sewer scope slope fall trench sand bed backfill property line city main floor drain backup sewage backwater valve slow drains gurgle",
  },
];

export function mountLessons({ ui, engine }) {
  if (!ui) return null;
  const { systems, state } = ui;
  const panel = $("mdlPanel");
  const here = () => { const s = systems[state.sys], v = s && s.variants[state.variant]; return s ? s.id + (v ? "--" + v.id : "") : ""; };
  const forView = (addr) => LESSONS.filter((l) => l.for.includes(addr));
  // the lessons that belong to whatever the panel is showing: a system view, a guide or a hazard
  const forNow = () => {
    if (state.mode === "system") return forView(here());
    if (state.mode === "guide") { const g = ui.guides[state.guide]; return g ? LESSONS.filter((l) => (l.guides || []).includes(g.id)) : []; }
    if (state.mode === "hazard") { const h = ui.hazards[state.hazard]; return h ? LESSONS.filter((l) => (l.hazards || []).includes(h.id)) : []; }
    return [];
  };
  // a rendered picture of the lesson's opening view; the cube icon shows through if it is missing
  const pic = (l) => `<img src="media/lessons/${esc(l.id)}.webp" alt="" width="720" height="450" loading="lazy" decoding="async" onerror="this.remove()">`;
  const card = (l) => `<button type="button" class="mdl-lsn" data-lesson="${esc(l.id)}"><span class="mdl-lsn__ico">${icon(CUBE)}${pic(l)}</span><span class="mdl-lsn__txt"><em>3D lesson · ${l.steps} steps</em><strong>${esc(l.name)}</strong><small>${esc(l.blurb)}</small></span><i aria-hidden="true">Open</i></button>`;

  /* ---------------------------------------------------------------- the layer a lesson opens in */
  const lv = document.createElement("div");
  lv.className = "mdl-lv"; lv.id = "mdlLesson"; lv.hidden = true;
  lv.setAttribute("role", "dialog"); lv.setAttribute("aria-modal", "true");
  lv.innerHTML = `<header class="mdl-lv__bar"><button type="button" class="mdl-lv__back" data-lv="close">${icon("M15 6l-6 6 6 6")}<span>Back to the house</span></button><p><em>3D lesson</em><strong id="mdlLessonName"></strong></p><kbd>Esc</kbd></header><div class="mdl-lv__frame" id="mdlLessonFrame"></div>`;
  document.body.appendChild(lv);
  const frameBox = lv.querySelector("#mdlLessonFrame"), nameEl = lv.querySelector("#mdlLessonName");
  let open = null, lastFocus = null, returnTo = "";

  function show(id, from) {
    const l = LESSONS.find((x) => x.id === id); if (!l) return false;
    if (open === id) return true;
    lastFocus = document.activeElement; returnTo = from || (state.mode === "system" && l.for.includes(here()) ? here() : l.for[0]);
    open = id; nameEl.textContent = l.name; lv.setAttribute("aria-label", l.name);
    // a fresh frame each time, so a closed lesson stops drawing
    frameBox.innerHTML = `<iframe name="hause-lesson" title="${esc(l.name)}" src="lessons/${esc(l.id)}.html" allow="fullscreen"></iframe>`;
    lv.hidden = false; document.documentElement.classList.add("mdl-lv-open");
    requestAnimationFrame(() => lv.classList.add("is-in"));
    if (engine && engine.setPaused) engine.setPaused(true);
    if (ui.stop) ui.stop();
    try { history.replaceState(null, "", "#lesson-" + l.id); } catch (e) { /* ignore */ }
    lv.querySelector(".mdl-lv__back").focus();
    return true;
  }
  function close() {
    if (!open) return;
    open = null; lv.classList.remove("is-in"); document.documentElement.classList.remove("mdl-lv-open");
    lv.hidden = true; frameBox.innerHTML = "";
    if (engine && engine.setPaused) engine.setPaused(false);
    try { history.replaceState(null, "", "#" + returnTo); } catch (e) { /* ignore */ }
    if (lastFocus && lastFocus.focus) lastFocus.focus();
  }
  lv.addEventListener("click", (e) => { if (e.target.closest('[data-lv="close"]')) close(); });
  document.addEventListener("keydown", (e) => { if (open && e.key === "Escape") { e.preventDefault(); e.stopPropagation(); close(); } }, true);
  // the lesson page asks to close when Escape is pressed inside it
  window.addEventListener("message", (e) => { if (open && e.data && e.data.hause === "lesson-close") close(); });

  /* ---------------------------------------------------------------- a card in the panel of each matching system view */
  function paint() {
    if (!panel) return;
    const list = forNow(), want = state.mode + ":" + list.map((l) => l.id).join(",");
    // on the 3D view: the lesson for the view in front of the learner, which in a guide changes stop by stop
    const near = state.mode === "system" ? list[0] : state.mode === "guide" && state.stop != null ? forView(here())[0] || null : list[0];
    chip.hidden = !near;
    if (near) { chip.dataset.lesson = near.id; chip.querySelector("span").textContent = "Look inside"; chip.setAttribute("aria-label", "Open the 3D lesson: " + near.name); }
    const old = panel.querySelector(".mdl-lsns");
    if (old && old.dataset.for === want) return;
    if (old) old.remove();
    if (!list.length) return;
    const html = `<div class="mdl-lsns${state.mode === "system" ? "" : " mdl-lsns--in"}" data-for="${esc(want)}">${list.map(card).join("")}</div>`;
    if (state.mode === "system") { const at = panel.querySelector(".mdl-card"); if (at) at.insertAdjacentHTML("beforebegin", html); }
    else { const at = panel.querySelector(".mdl-sum"); if (at) at.insertAdjacentHTML("afterend", html); }
  }
  // and a chip on the 3D view itself
  const stage = $("mdlStage"), chip = document.createElement("button");
  chip.type = "button"; chip.className = "mdl-lsn-chip"; chip.hidden = true;
  chip.innerHTML = icon(CUBE) + "<span></span><em>3D lesson</em>";
  if (stage) stage.appendChild(chip);
  // where the address returns to when a lesson opened from here closes
  const back = () => (state.mode === "guide" ? "guide-" + ui.guides[state.guide].id : state.mode === "hazard" ? "hazard-" + ui.hazards[state.hazard].id : here());
  chip.addEventListener("click", () => show(chip.dataset.lesson, back()));
  document.addEventListener("hause:state", paint);
  if (panel) panel.addEventListener("click", (e) => { const b = e.target.closest("[data-lesson]"); if (b) show(b.dataset.lesson, back()); });
  paint();

  // open a lesson from outside any view (search, the launcher, the list below the model): go to its system first
  const openFresh = (id) => { const l = LESSONS.find((x) => x.id === id); if (!l) return; if (ui.jumpTo) ui.jumpTo(l.for[0]); show(l.id, l.for[0]); };

  /* ---------------------------------------------------------------- in the search */
  if (ui.addSearch) ui.addSearch(LESSONS.map((l) => ({ kind: "Lesson", title: l.name, sub: l.blurb, text: l.name + " " + l.blurb + " " + (l.words || "") + " 3d lesson look inside", run: () => openFresh(l.id) })));

  /* ---------------------------------------------------------------- and in a section of their own below the model */
  const grid = $("mdlLessons");
  if (grid) {
    grid.innerHTML = LESSONS.map((l) => `<li><button type="button" class="is-lesson" data-lesson="${esc(l.id)}"><span class="mdl-lsn__shot">${icon(CUBE)}${pic(l)}</span><strong>${esc(l.name)}</strong><span>${esc(l.blurb)}</span><em>${esc(l.kind)} · ${l.steps} steps →</em></button></li>`).join("");
    grid.addEventListener("click", (e) => { const b = e.target.closest("[data-lesson]"); if (b) openFresh(b.dataset.lesson); });
    const n = $("mdlLessonCount"); if (n) n.textContent = String(LESSONS.length);
  }

  /* ---------------------------------------------------------------- every lesson, in the Explore launcher */
  const ex = $("mdlEx"), starts = ex && ex.querySelector(".mdl-ex__starts");
  if (starts) {
    starts.insertAdjacentHTML("afterend", `<section class="mdl-ex__lsn" aria-labelledby="exL"><h3 id="exL"><b>${LESSONS.length}</b> 3D lessons <small>Open one piece of equipment and see inside it</small></h3><div>${LESSONS.map(card).join("")}</div></section>`);
    ex.addEventListener("click", (e) => {
      const b = e.target.closest("[data-lesson]"); if (!b) return;
      const x = ex.querySelector('[data-x="close"]');
      if (x) x.click();
      openFresh(b.dataset.lesson);
    });
  }

  /* ---------------------------------------------------------------- #lesson-<id> in the address */
  const fromHash = () => { const h = location.hash.replace(/^#/, ""); if (h.startsWith("lesson-")) openFresh(h.slice(7)); };
  window.addEventListener("hashchange", fromHash);
  fromHash();

  return { show, close, list: LESSONS, isOpen: () => open };
}
