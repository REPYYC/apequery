#!/usr/bin/env node
// Builds the "solar-battery" lesson page into hause/public/lessons/.
//
//   node build.mjs [--out <page.html>] [--no-voice]
//
import { dirname } from "node:path";
import { fileURLToPath } from "node:url";
import { buildLesson } from "../_shared/build-lesson.mjs";

const HERE = dirname(fileURLToPath(import.meta.url));

// Everything except the snow, which only the step on what goes wrong shows.
const ALL_PARTS = [
  "ground", "house", "roof", "racking", "modules", "module_lift", "jbox", "rsd", "dc_conduit", "inverter", "battery",
  "gateway", "panel", "meter", "wiring", "circuits", "string_flow", "dc_flow", "ac_flow", "batt_flow", "grid_flow", "sunlight",
];
// The cells step: a detail of the roof alone.
const ROOF_PARTS = ["roof", "racking", "modules", "module_lift", "jbox", "rsd", "string_flow", "sunlight"];
// The layers step: one module is lifted away, so what lies under it shows.
const LIFTED = ALL_PARTS.filter((id) => id !== "module_lift");
const WINTER = [...ALL_PARTS, "snow"];

const STEPS = [
  {
    step: 0,
    tab: "Overview",
    title: "Panels on the roof and a battery in the garage",
    narration:
      "Solar panels on the roof turn sunlight into electricity. An inverter in the garage changes it into the kind the house uses. A battery stores some for later, and the grid takes the rest or makes up what is missing. This section cuts through the yard, the outside wall, the garage and its roof. Heights are squeezed, small roof parts are drawn larger than life, and only 4 of the 20 panels are shown.",
    narrationByVariant: {
      outage:
        "Solar panels on the roof turn sunlight into electricity. An inverter in the garage changes it into the kind the house uses, and a battery stores some for later. Here the grid is down on a winter evening. A backup switch has cut the house off from the grid, there is no sun, and the battery runs the house. This section cuts through the yard, the outside wall, the garage and its roof. Heights are squeezed, small roof parts are drawn larger than life, and only 4 of the 20 panels are shown.",
    },
    focus: null,
    reveal: ALL_PARTS,
    camera: { preset: "hero", zoom: 0.62 },
    callouts: [
      { target: "modules", label: "Solar panels", place: "left" },
      { target: "battery", label: "Battery", place: "right" },
    ],
    tryOut: null,
  },
  {
    step: 1,
    tab: "Cells",
    title: "Light makes electricity in the cells",
    narration:
      "Each panel, also called a module, is a sheet of glass over rows of dark silicon cells, with a white backing and an aluminium frame. Light frees electrons in the cells and pushes them one way, so the panel makes direct current, or DC. Panels make DC whenever light falls on them. The box on the back, the junction box, holds bypass diodes. Warm cells make a little less. In this model full sun of 1000 watts per square metre warms the cells to about 51 °C from 20 °C air, and the 20 panels make 7.3 kilowatts of DC.",
    narrationByVariant: {
      outage:
        "Each panel, also called a module, is a sheet of glass over rows of dark silicon cells, with a white backing and an aluminium frame. Light frees electrons in the cells and pushes them one way, so the panel makes direct current, or DC. Panels make DC whenever light falls on them. The box on the back, the junction box, holds bypass diodes. At the Power outage preset it is night, so the panels make nothing. Raise Sunlight in Tune to see them work.",
    },
    focus: ["modules", "module_lift", "jbox", "sunlight"],
    accents: { modules: "orange", module_lift: "orange", jbox: "teal", sunlight: "gold" },
    reveal: ROOF_PARTS,
    camera: { preset: "cells", zoom: 1.0 },
    callouts: [
      { target: "modules", label: "Cells under glass", place: "left" },
      { target: "jbox", label: "Junction box with bypass diodes", place: "bottom" },
    ],
    tryOut: null,
  },
  {
    step: 2,
    tab: "Under a panel",
    title: "One panel lifted away shows the wiring under it",
    narration:
      "One panel is lifted away. Under it, aluminium rails sit on feet screwed through metal flashing into the rafters. The panel plugs into a rapid shutdown device clipped to the rail. A cable joins the devices to a box on the roof, and DC runs from there in metal conduit through the attic to the inverter. The shutdown switch, often beside the meter or the inverter, makes these devices lower the roof voltage within 30 seconds, but the inverter and the battery still hold energy. Only electricians and qualified solar installers work on these systems.",
    narrationByVariant: {
      outage:
        "One panel is lifted away. Under it, aluminium rails sit on feet screwed through metal flashing into the rafters. The panel plugs into a rapid shutdown device clipped to the rail. A cable joins the devices to a box on the roof, and DC runs from there in metal conduit through the attic to the inverter. At night no DC flows. The shutdown switch, often beside the meter or the inverter, makes these devices lower the roof voltage within 30 seconds, but the inverter and the battery still hold energy. Only electricians and qualified solar installers work on these systems.",
    },
    focus: ["rsd", "racking", "dc_conduit", "string_flow", "dc_flow"],
    accents: { rsd: "orange", racking: "teal", dc_conduit: "orange", string_flow: "orange", dc_flow: "orange" },
    reveal: LIFTED,
    camera: { preset: "dc", zoom: 0.55 },
    callouts: [
      { target: "rsd", label: "Rapid shutdown device", place: "bottom" },
      { target: "dc_conduit", label: "DC conduit", place: "right" },
    ],
    tryOut: null,
  },
  {
    step: 3,
    tab: "Inverter",
    title: "The inverter turns DC into AC for the house",
    narration:
      "The inverter turns DC into alternating current, or AC, the kind the lights and outlets use. In this model 96 percent of the DC comes out as AC, whether the DC comes from the panels or the battery. The AC goes to a breaker in the main panel, and the panel sends it out on the house circuits. At the Grid up preset the panels make 7.3 kilowatts of DC, worth 7.0 kilowatts of AC after the inverter. The house uses 1.0, the battery takes 5.0 and 1.0 goes out to the grid. Only 2.0 kilowatts leaves the inverter as AC; the battery's share stays DC.",
    narrationByVariant: {
      outage:
        "The inverter turns DC into alternating current, or AC, the kind the lights and outlets use. In this model 96 percent of the DC comes out as AC, whether the DC comes from the panels or the battery. The AC goes to a breaker in the main panel, and the panel sends it out on the house circuits. At the Power outage preset there is no sun, so the inverter takes DC from the battery instead and turns it into AC for the house, 2.0 kilowatts here. To give 2.0 kilowatts of AC, it draws about 2.08 kilowatts of DC from the battery.",
    },
    focus: ["inverter", "panel", "ac_flow", "dc_flow", "circuits"],
    accents: { inverter: "orange", panel: "teal", ac_flow: "orange", dc_flow: "orange", circuits: "teal" },
    reveal: ALL_PARTS,
    camera: { preset: "equipment", zoom: 0.62 },
    callouts: [
      { target: "inverter", label: "Inverter", place: "right" },
      { target: "panel", label: "Main panel", place: "bottom" },
    ],
    tryOut: null,
  },
  {
    step: 4,
    tab: "Battery",
    title: "The battery stores energy and the backup switch guards the grid",
    narration:
      "The battery cabinet holds 10 kilowatt hours that can be used, and it can take in or give the house up to 5 kilowatts. A steel post in front of it guards it from cars. When the panels make more than the house uses, the extra charges the battery. When they make less, the battery covers the gap, and the grid covers anything beyond 5 kilowatts. Here the battery is taken to be part full, so it can do either. The backup switch sits between the meter and the main panel. While the grid is up it stays closed, and the two-way meter counts the energy coming in and going out.",
    narrationByVariant: {
      outage:
        "The battery cabinet holds 10 kilowatt hours that can be used, and it can take in or give the house up to 5 kilowatts. A steel post in front of it guards it from cars. When the panels make more than the house uses, the extra charges the battery. When they make less, the battery covers the gap. The backup switch sits between the meter and the main panel. While the grid is up it stays closed. At the Power outage preset the grid is down, so the switch is open and the battery gives the house 2.0 kilowatts.",
    },
    focus: ["battery", "gateway", "batt_flow", "grid_flow", "meter", "dc_flow"],
    accents: { battery: "orange", gateway: "teal", batt_flow: "teal", grid_flow: "cobalt", meter: "gold", dc_flow: "orange" },
    reveal: ALL_PARTS,
    camera: { preset: "backup", zoom: 0.62 },
    callouts: [
      { target: "battery", label: "Battery", place: "right" },
      { target: "gateway", label: "Backup switch", place: "top" },
    ],
    tryOut: null,
  },
  {
    step: 5,
    tab: "Grid down",
    title: "The house runs on its own when the grid fails",
    narration:
      "When the grid fails, the backup switch opens and cuts the house off from the grid. The inverter and the battery then run the house alone. In daylight, sun beyond what the house and the battery can take is turned down. If the house asks for more than the sun plus 5 kilowatts, the system shuts off. Without a battery, a grid-tied inverter must shut off in an outage so no power flows onto the lines where crews work, and the house usually goes dark. At the Power outage preset the house uses 2.0 kilowatts at night. Through the inverter, about 9.6 of the battery's 10 kilowatt hours reach the house, so a full battery lasts 4.8 hours.",
    narrationByVariant: {
      grid:
        "When the grid fails, the backup switch opens and cuts the house off from the grid. The inverter and the battery then run the house alone. In daylight, sun beyond what the house and the battery can take is turned down. If the house asks for more than the sun plus 5 kilowatts, the system shuts off. Without a battery, a grid-tied inverter must shut off in an outage so no power flows onto the lines where crews work, and the house usually goes dark. At the Grid up preset the grid is up and the switch stays closed. Switch to Power outage to see it open.",
    },
    variant: "outage",
    focus: ["gateway", "battery", "batt_flow", "ac_flow", "meter"],
    accents: { gateway: "orange", battery: "teal", batt_flow: "teal", ac_flow: "orange", meter: "gold" },
    reveal: ALL_PARTS,
    camera: { preset: "outage", zoom: 0.62 },
    callouts: [
      { target: "gateway", label: "Backup switch", place: "top" },
      { target: "meter", label: "Two-way meter", place: "left" },
    ],
    tryOut: null,
  },
  {
    step: 6,
    tab: "Problems",
    title: "Snow, shade, hail and cold",
    narration:
      "In winter, snow can sit on the panels and block most of the light, then slide off all at once onto whatever is below the eave. When one panel is shaded by a chimney or a tree, the panels wired with it make less too, and the bypass diodes limit that loss by letting current go around the shaded cells. Large hail can crack the glass. A battery in an unheated garage cannot charge below freezing unless it can warm itself. Deep cold, often below about minus 20 °C, can also stop it giving power and cuts how much it can give. And panels without a battery usually give no power in an outage.",
    focus: ["snow", "modules", "jbox", "battery"],
    accents: { snow: "cobalt", modules: "orange", jbox: "teal", battery: "cobalt" },
    reveal: WINTER,
    camera: { preset: "problems", zoom: 0.55 },
    callouts: [
      { target: "snow", label: "Snow on the panels", place: "left" },
      { target: "battery", label: "Battery in a cold garage", place: "right" },
    ],
    tryOut: null,
  },
  {
    step: 7,
    tab: "Try it",
    title: "Make the battery last a December night",
    narration:
      "In an outage at night the battery is the only source, and how long it lasts depends on how much the house draws. A December night in Calgary is about 16 hours long. The furnace fan, the fridge, the sump pump and a few lights need much less than the whole house. The model takes the battery to be warm enough to give all 10 kilowatt hours, and about 9.6 of them reach the house. A cold battery may give less. Open Tune, keep Sunlight at 0, and lower House load until a full battery lasts at least 16.5 hours, the night with a little to spare.",
    narrationByVariant: {
      grid:
        "In an outage at night the battery is the only source, and how long it lasts depends on how much the house draws. A December night in Calgary is about 16 hours long. The furnace fan, the fridge, the sump pump and a few lights need much less than the whole house. The model takes the battery to be warm enough to give all 10 kilowatt hours, and about 9.6 of them reach the house. A cold battery may give less. This challenge needs the Power outage preset, because while the grid is up it fills any gap. Switch to Power outage, keep Sunlight at 0, and lower House load until a full battery lasts at least 16.5 hours, the night with a little to spare.",
    },
    variant: "outage",
    focus: ["battery", "batt_flow", "circuits", "ac_flow"],
    accents: { battery: "orange", batt_flow: "teal", circuits: "teal", ac_flow: "orange" },
    reveal: ALL_PARTS,
    camera: { preset: "tryit", zoom: 0.62 },
    callouts: [
      { target: "battery", label: "Battery", place: "right" },
      { target: "circuits", label: "House circuits", place: "bottom" },
    ],
    tryOut: {
      prompt: "In Power outage, keep Sunlight at 0 W/m² and lower House load until a full battery lasts at least 16.5 hours.",
      checkSrc: "(sim) => sim.outage === true && sim.sunWm2 === 0 && sim.backupH >= 16.5",
      successText: "In this model, with the grid down and no sun, a full 10 kWh battery lasts 16.5 hours or more at this load.",
    },
  },
];

await buildLesson({
  here: HERE,
  id: "solar-battery",
  title: "Rooftop Solar and a Home Battery",
  about: "Solar panels, inverter and battery · section cutaway",
  description: "An interactive 3D lesson on how rooftop solar panels, an inverter and a home battery power a house, with the grid up and in an outage.",
  home: { href: "../model.html#electrical--solar-battery", label: "Electrical" },
  variants: [
    { name: "grid", label: "Grid up", defaults: { sunWm2: 1000, loadKW: 1.0 } },
    { name: "outage", label: "Power outage", defaults: { sunWm2: 0, loadKW: 2.0 } },
  ],
  controls: [
    { id: "sunWm2", label: "Sunlight", min: 0, max: 1000, step: 10, unit: "W/m²" },
    { id: "loadKW", label: "House load", min: 0.2, max: 8, step: 0.1, unit: "kW" },
  ],
  telemetry: [
    { id: "solarKW", label: "Solar (AC)", formatSrc: "(s) => s.overloaded ? `0 kW · off` : s.curtailed ? `${s.solarKW.toFixed(1)} of ${s.solarAvailKW.toFixed(1)} kW` : `${s.solarKW.toFixed(1)} kW`" },
    { id: "batteryKW", label: "Battery", formatSrc: "(s) => s.charging ? `charging ${s.batteryKW.toFixed(1)} kW` : s.discharging ? `giving ${(-s.batteryKW).toFixed(1)} kW` : `idle`" },
    { id: "gridKW", label: "Grid", formatSrc: "(s) => s.outage ? (s.overloaded ? `down · load too big` : s.backupCapped ? `down · over 24 h backup` : `down · ${s.backupH.toFixed(1)} h backup`) : s.importing ? `taking ${s.gridKW.toFixed(1)} kW` : s.exporting ? `sending ${(-s.gridKW).toFixed(1)} kW` : `0 kW`" },
  ],
  steps: STEPS,
});
