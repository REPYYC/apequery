// Shared pieces for views that draw one room on its own, larger than life (one metre is about 1.6 units; the floor is
// at F, the ceiling at C).
export const F = 1, C = 5.3, WHITE = 0xe4e7e6, GLASS = 0x9fd8ff, TILE = 0x4a5a66, WOOD = 0x8a6a48;
export const own = (dist = 17, az = 0.55, el = 0.42, target = [0, 2.6, 0]) => ({ home: { target, az, el, dist } });

// floor, joists, back wall and left wall; the other two sides are left open so you can see in
export function room(b, x0, x1, z0, z1, { joists = true } = {}) {
  // the floor is glass, so the traps and drains under it can be seen
  b.box([(x0 + x1) / 2, F - 0.05, (z0 + z1) / 2], [x1 - x0, 0.1, z1 - z0], 0x2c343c, { wire: true, edge: 0x8a9aa8 }); b.slab("floor", [(x0 + x1) / 2, F - 0.1, (z0 + z1) / 2], [x1 - x0, 0.1, z1 - z0], 0x5c7488, { opacity: 0.3 });
  if (joists) for (let x = x0 + 0.3; x < x1; x += 0.65) b.box([x, F - 0.36, (z0 + z1) / 2], [0.08, 0.5, z1 - z0], WOOD, { wire: true, edge: 0x6a563c });
  for (let x = x0; x <= x1 + 0.01; x += 0.65) b.line([[x, F, z0], [x, C, z0]], 0x46525e);
  for (let z = z0; z <= z1 + 0.01; z += 0.65) b.line([[x0, F, z], [x0, C, z]], 0x46525e);
  b.line([[x0, C, z1], [x0, C, z0], [x1, C, z0], [x1, C, z1], [x0, C, z1]], 0x6b7b8a); b.line([[x1, F, z0], [x1, C, z0]], 0x6b7b8a); b.line([[x1, F, z1], [x1, C, z1]], 0x38424c); b.line([[x0, F, z1], [x0, C, z1]], 0x6b7b8a);
}
// a P-trap under a fixture and its run to the stack
export const trap = (b, x, y, z, st, r = 0.05) => b.pipe("drain", [[x, y, z], [x, y - 0.3, z], [x + 0.07, y - 0.42, z], [x + 0.17, y - 0.42, z], [x + 0.24, y - 0.3, z], [x + 0.24, y - 0.3, z - 0.3]], { r, st, speed: 0.5 });
