// Light that settles. While the picture moves, the house is lit the quick way: a sun with a shadow and an even sky. When
// it stops, the same view is drawn again and again, each time with the light standing somewhere else, in the disc of
// the sun or at some point of the sky, and the pictures are averaged. Corners darken, shadows soften with distance and
// edges turn smooth, as in a photograph. Once it has settled nothing is drawn at all until something moves.
import * as THREE from "three";
import { FullScreenQuad } from "three/addons/postprocessing/Pass.js";

export function createStill({ renderer, scene, camera, sun, sky, shade }) {
  const size = new THREE.Vector2(), last = new Float32Array(33); let base = null, one = null, sum = null, n = 0, rest = 0, shown = false, key = "", plan = null;
  const avg = new FullScreenQuad(new THREE.ShaderMaterial({ uniforms: { t: { value: null }, a: { value: 1 } }, transparent: true, depthTest: false, depthWrite: false, vertexShader: "varying vec2 v; void main(){ v = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }", fragmentShader: "varying vec2 v; uniform sampler2D t; uniform float a; void main(){ gl_FragColor = vec4(min(texture2D(t, v).rgb, vec3(12.0)), a); }" }));
  const out = new FullScreenQuad(new THREE.ShaderMaterial({ uniforms: { a: { value: null }, b: { value: null }, k: { value: 0 } }, depthTest: false, depthWrite: false, vertexShader: "varying vec2 v; void main(){ v = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }", fragmentShader: `varying vec2 v; uniform sampler2D a; uniform sampler2D b; uniform float k;
    void main(){ vec3 c = k > 0.0 ? mix(texture2D(a, v).rgb, texture2D(b, v).rgb, k) : texture2D(a, v).rgb; vec2 q = v - 0.5; c *= 1.0 - 0.2 * dot(q, q); gl_FragColor = vec4(c, 1.0);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
    }` }));
  const pos = new THREE.Vector3(), up = new THREE.Vector3(), side = new THREE.Vector3(), warm = new THREE.Color(0xf3dcc0), blue = new THREE.Color(0x9fc2ee), P = new THREE.Matrix4();
  function room() {
    renderer.getDrawingBufferSize(size); if (base && base.width === size.x && base.height === size.y) return;
    [base, one, sum].forEach((t) => t && t.dispose()); const o = { type: THREE.HalfFloatType, generateMipmaps: false };
    base = new THREE.WebGLRenderTarget(size.x, size.y, { ...o, samples: 4 }); one = new THREE.WebGLRenderTarget(size.x, size.y, o); sum = new THREE.WebGLRenderTarget(size.x, size.y, { ...o, depthBuffer: false }); n = 0;
  }
  function show(k) { out.material.uniforms.a.value = base.texture; out.material.uniforms.b.value = sum.texture; out.material.uniforms.k.value = k; renderer.setRenderTarget(null); out.render(renderer); }
  // one picture with the light in one place
  function sample(i) {
    const { N, suns } = plan, isSun = Math.floor((i + 1) * suns / N) > Math.floor(i * suns / N), keep = [sun.intensity, sky.intensity, scene.environmentIntensity, shade.ao.value]; pos.copy(sun.position); const was = sun.color.getHex(), j = i * 0.7549 % 1, q = (i * 0.5698 + 0.5) % 1;
    if (isSun) { const a = j * 6.283, r = 0.028 * Math.sqrt(q) * pos.length(); up.set(0, 1, 0); side.crossVectors(pos, up).normalize(); up.crossVectors(side, pos).normalize(); sun.position.addScaledVector(side, Math.cos(a) * r).addScaledVector(up, Math.sin(a) * r); sun.intensity = keep[0] * N / suns; }
    else { const k = i - Math.floor(i * suns / N), y = 0.05 + 0.95 * ((k * 0.618034 + 0.31) % 1), a = k * 2.399963 + 0.7, r = Math.sqrt(1 - y * y); sun.position.set(Math.cos(a) * r, y, Math.sin(a) * r).multiplyScalar(26); sun.color.copy(warm).lerp(blue, Math.min(1, y * 1.7)); sun.intensity = plan.dome * N / (N - suns); }
    sky.intensity = keep[1] * plan.fill; scene.environmentIntensity = keep[2] * plan.fill; shade.ao.value = 0; renderer.shadowMap.needsUpdate = true;
    // a hair of movement between pictures smooths every edge
    P.copy(camera.projectionMatrix); camera.projectionMatrix.elements[8] += (j - 0.5) * 2 / size.x; camera.projectionMatrix.elements[9] += (q - 0.5) * 2 / size.y; camera.projectionMatrixInverse.copy(camera.projectionMatrix).invert();
    renderer.setRenderTarget(one); renderer.render(scene, camera); camera.projectionMatrix.copy(P); camera.projectionMatrixInverse.copy(P).invert();
    sun.position.copy(pos); sun.color.setHex(was); sun.intensity = keep[0]; sky.intensity = keep[1]; scene.environmentIntensity = keep[2]; shade.ao.value = keep[3];
    const auto = renderer.autoClear; renderer.autoClear = false; avg.material.uniforms.t.value = one.texture; avg.material.uniforms.a.value = 1 / (i + 1); renderer.setRenderTarget(sum); avg.render(renderer); renderer.setRenderTarget(null); renderer.autoClear = auto;
  }
  const moved = () => { let d = false; const a = camera.matrixWorld.elements, b = camera.projectionMatrix.elements; for (let i = 0; i < 16; i++) { if (Math.abs(a[i] - last[i]) > 1e-4) d = true; if (Math.abs(b[i] - last[16 + i]) > 1e-4) d = true; last[i] = a[i]; last[16 + i] = b[i]; } return d; };
  return {
    // draw the house for this frame. busy: something other than the camera is moving. p: how many pictures, how much light
    draw(busy, p, allow) {
      room(); camera.updateMatrixWorld(); const k = `${size.x}x${size.y}`, m = moved() || busy || k !== key || plan !== p; key = k; plan = p;
      if (m) { n = 0; rest = 0; renderer.setRenderTarget(base); renderer.render(scene, camera); show(0); shown = true; return; }
      if (!allow || ++rest < 5) { if (!shown) { renderer.setRenderTarget(base); renderer.render(scene, camera); } show(0); shown = true; return; }
      if (n >= plan.N) return; if (!n) renderer.shadowMap.needsUpdate = true; sample(n); n++;
      const t = Math.min(1, Math.max(0, (n - 6) / 30)); show(t * t * (3 - 2 * t)); if (n >= plan.N) renderer.shadowMap.needsUpdate = true;
    },
    // all the pictures at once, for a poster or a test
    photo(p) { room(); plan = p; camera.updateMatrixWorld(); moved(); renderer.setRenderTarget(base); renderer.render(scene, camera); for (n = 0; n < p.N; n++) sample(n); rest = 9; key = `${size.x}x${size.y}`; show(1); renderer.shadowMap.needsUpdate = true; },
    reset() { n = 0; rest = 0; shown = false; }, get done() { return !!plan && n >= plan.N; }, get count() { return n; }
  };
}
