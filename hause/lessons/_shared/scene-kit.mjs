// Shared pieces for HAUSE lesson scenes: the flow colours used across the site, a few solid-geometry helpers
// and the handle every scene returns from mount().
import * as THREE from "three";
import { addArchitecturalEdges, boxPlate, createClayMaterial } from "lesson-engine";

// Flow colours. These match the legend in the house model, so a learner sees the same colour for the same thing.
export const FLOW = {
  returnAir: 0x8c9cff,   // house air coming back, cool
  supplyAir: 0xff9a4d,   // house air leaving, warmed
  coolAir: 0x6fd6ff,     // house air leaving, cooled
  freshAir: 0x7df9c0,    // outdoor air
  staleAir: 0xc9a27a,    // indoor air on its way out
  gas: 0xffd84d,         // natural gas
  flueHot: 0xe5484d,     // hot exhaust
  flueCool: 0xc8ccd2,    // exhaust after it has given up its heat
  hotWater: 0xff5a3c,
  coldWater: 0x3fa9ff,
  warmWater: 0xffa040,   // water coming back from radiators or floors
  drain: 0x58b7ff,       // condensate, groundwater, meltwater
  waste: 0x9fb48a,       // drain and sewer flow
  power: 0xffc94a,       // electricity
  refHotGas: 0xff7ad1,   // refrigerant, hot high-pressure gas
  refLiquid: 0xa98cff,   // refrigerant, liquid
  refCoolGas: 0x74c7ff,  // refrigerant, cool low-pressure gas
};

export const clay = (tone, o) => createClayMaterial(tone, o);

// a mesh in a clay tone, with shadow and fine edge lines
export function solid(geo, tone = "clayMid", o = {}, edge = 26) {
  const m = new THREE.Mesh(geo, clay(tone, o));
  m.castShadow = true; m.receiveShadow = true;
  addArchitecturalEdges(m, edge);
  return m;
}

// a bevelled box, w (X) by h (Y) by d (Z), centred at `at`
export function plate(w, h, d, at, tone = "clayLight", extra = {}) {
  const g = boxPlate({ w, h, d, tone, bevel: 0.008, ...extra });
  g.position.set(at[0], at[1], at[2]);
  return g;
}

// a cylinder of radius r and length len, lying along the X, Y or Z axis, centred at `at`
export function rod(r, len, at, axis = "x", tone = "graphite", o = {}) {
  const geo = new THREE.CylinderGeometry(r, r, len, 28);
  if (axis === "x") geo.rotateZ(Math.PI / 2);
  if (axis === "z") geo.rotateX(Math.PI / 2);
  const m = solid(geo, tone, o);
  m.position.set(at[0], at[1], at[2]);
  return m;
}

// a glowing, unlit shape (flames, indicator lamps, heating elements that are on)
export function glow(geo, color, opacity = 1) {
  return new THREE.Mesh(geo, new THREE.MeshBasicMaterial({ color, transparent: opacity < 1, opacity, depthWrite: opacity >= 1, side: THREE.DoubleSide }));
}

// The object mount() must return. `tick(dt, sim, t)` animates the scene from the model's numbers each frame.
export function sceneHandle(stage, tick) {
  let t = 0;
  return {
    engineKind: "A",
    getRegisteredIds() { return stage.getRegisteredIds(); },
    getCameraPresets() { return stage.getCameraPresets(); },
    setFocus(ids, accents) { stage.setFocus(ids ?? null, accents || undefined); },
    setReveal(ids) { stage.setReveal(ids ?? null); },
    setCamera(preset, zoom) { stage.goToCamera(preset || "hero", zoom); },
    resetCamera() { stage.resetCamera(); },
    setTheme(theme) { stage.setTheme(theme === "dark" ? "dark" : "light"); },
    resize() { stage.resize(); },
    getCalloutPos(id) { return stage.projectAnchor(id); },
    update(dt, sim = {}) {
      const d = Number.isFinite(dt) ? Math.max(0, Math.min(dt, 0.1)) : 0.016;
      t += d;
      tick(d, sim, t);
      stage.render(d);
    },
  };
}
