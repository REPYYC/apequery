// The lesson engine, with one HAUSE change. Scenes import "lesson-engine" and get this file.
//
// The engine's darkest tones (graphite pipes, black cords and sleeves) sit almost on top of the near-black
// ground the lessons open on, so a reviewer could not see them. Every dark solid surface is therefore given a
// lighter tint for the dark theme only (the engine's own darkTintHex hook, which the stage applies each frame
// in place of the base colour). The light theme keeps the original tone. A part that must stay black can opt
// out with userData.keepDark on its mesh or material.
import * as THREE from "three";
import { createStudioStage as createRawStage } from "lesson-engine-raw";

export * from "lesson-engine-raw";

const FLOOR = 0.5;  // HSL lightness below which a surface counts as dark (graphite is about 0.31)
const LIFT = 0.66;  // lightness of its dark-theme tint
const hsl = { h: 0, s: 0, l: 0 };
const tint = new THREE.Color();
let tinted = [];

function liftDark(root) {
  root.traverse((obj) => {
    if (!obj.isMesh || obj.userData.keepDark) return;
    for (const m of Array.isArray(obj.material) ? obj.material : [obj.material]) {
      if (!m || !m.color || !(m.isMeshStandardMaterial || m.isMeshPhysicalMaterial)) continue;
      if (m.userData.lifted || m.userData.keepDark || (m.transparent && m.opacity < 0.5)) continue;
      m.color.getHSL(hsl, THREE.SRGBColorSpace);
      if (hsl.l < FLOOR && typeof m.userData.darkTintHex !== "number") {
        tint.setHSL(hsl.h, hsl.s * 0.7, LIFT + hsl.l * 0.1, THREE.SRGBColorSpace);
        m.userData.darkTintHex = tint.getHex();
        tinted.push([m, m.color.getHex()]);
      }
      m.userData.lifted = true;
    }
  });
}

// The stage re-applies darkTintHex every frame for registered parts. Parts added to the scene without being
// registered are not managed by the stage, so their colour is switched here whenever the theme changes.
function applyTheme(theme) {
  for (const [m, base] of tinted) m.color.setHex(theme === "dark" ? m.userData.darkTintHex : base);
}

export function createStudioStage(...args) {
  tinted = [];
  const stage = createRawStage(...args);
  const register = stage.registerPart, render = stage.render, setTheme = stage.setTheme;
  let theme = "dark"; // lesson pages open in the dark theme
  stage.registerPart = (id, obj, opts) => { liftDark(obj); return register(id, obj, opts); };
  stage.setTheme = (t) => { theme = t; setTheme(t); applyTheme(t); };
  // anything added to the scene without being registered is caught on the first frame
  let swept = false;
  stage.render = (dt) => {
    if (!swept) { swept = true; liftDark(stage.root); applyTheme(theme); }
    return render(dt);
  };
  return stage;
}
