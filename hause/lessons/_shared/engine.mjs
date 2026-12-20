// The lesson engine, with one HAUSE change. Scenes import "lesson-engine" and get this file.
//
// The engine's darkest tones (graphite pipes, black cords and sleeves) sit almost on top of the near-black
// ground the lessons open on, so a reviewer could not see them. Every solid surface is therefore given a floor
// on how dark it may be. The floor is applied before the stage records a part's base colour, so focus tints
// and reveals still work, and it is the same in both themes so a part never changes tone when the theme flips.
import * as THREE from "three";
import { createStudioStage as createRawStage } from "lesson-engine-raw";

export * from "lesson-engine-raw";

const FLOOR = 0.46; // HSL lightness; graphite is about 0.31, the clayDark tone about 0.59
const hsl = { h: 0, s: 0, l: 0 };

function liftDark(root) {
  root.traverse((obj) => {
    if (!obj.isMesh || obj.userData.keepDark) return;
    for (const m of Array.isArray(obj.material) ? obj.material : [obj.material]) {
      if (!m || !m.color || !(m.isMeshStandardMaterial || m.isMeshPhysicalMaterial)) continue;
      if (m.userData.lifted || m.userData.keepDark || (m.transparent && m.opacity < 0.5)) continue;
      m.color.getHSL(hsl, THREE.SRGBColorSpace);
      if (hsl.l < FLOOR) m.color.setHSL(hsl.h, hsl.s * 0.8, FLOOR + hsl.l * 0.12, THREE.SRGBColorSpace);
      m.userData.lifted = true;
    }
  });
}

export function createStudioStage(...args) {
  const stage = createRawStage(...args);
  const register = stage.registerPart, render = stage.render;
  stage.registerPart = (id, obj, opts) => { liftDark(obj); return register(id, obj, opts); };
  // anything added to the scene without being registered is caught on the first frame
  let swept = false;
  stage.render = (dt) => { if (!swept) { swept = true; liftDark(stage.root); } return render(dt); };
  return stage;
}
