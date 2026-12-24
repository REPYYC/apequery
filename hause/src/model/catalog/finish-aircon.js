// The yard and the furnace room with everything closed up, cut through the outside wall. Layers: 1 covers and doors, 2
// metal, pipes and ducts, 3 walls, lawn and floor.
import { panelDoor } from "./finish-kit.js";
import { room, pipe } from "./finish-mech.js";

const W = -3, G = 4.6, U = -4.4, Z = -0.3, H = 1.7, B = 5.0, T = 9.2, F = 3.6;
export function airconYard(f, s) {
  const set = s.setup, off = { slide: [0, 0, 1.8] }, up = { slide: [0, 1.4, 0] }, D = 1.72;
  // the cut: soil, lawn, siding on the outside wall, a fence behind
  room(f, -0.3, 7.9, false);
  f.box(3, [-4.2, G / 2 - 0.1, -0.1], [6.6, G - 0.2, 6.0], "soil", { name: "Soil" }); f.box(3, [-4.2, G - 0.1, -0.1], [6.6, 0.22, 6.0], "plant", { name: "Lawn" });
  f.box(3, [-0.6, 2.5, -1.0], [0.56, 5.0, 4.0], "quartz", { name: "Foundation wall" }); f.box(3, [-0.55, 7.9, -1.0], [0.46, 5.8, 4.0], "wall", { name: "Outside wall" }); for (let k = 0; k < 11; k++) f.box(3, [-0.85, 5.3 + k * 0.52, -1.0], [0.1, 0.49, 4.0], "white", { name: "Siding" });
  for (let k = 0; k < 11; k++) f.box(3, [-7.2 + k * 0.6, G + 1.9, -2.95], [0.54, 3.8, 0.08], "oak", { name: "Fence" });
  if (set.space === "tight") for (const x of [-1, 1]) { f.box(3, [U + x * 2.25, G + 2.1, Z], [0.7, 4.2, 4.2], "plant", { part: "case", name: "Hedge, too close" }); } else for (const [x, r] of [[-6.8, 0.55], [-2.0, 0.42]]) f.cyl(3, [x, G + r * 0.8, -2.4], r, r * 1.6, "plant", { name: "Shrub", r2: r * 0.5 });

  // the outdoor unit
  f.box(2, [U, G + 0.15, Z], [4.0, 0.3, 4.0], "board", { part: "pad", name: "Pad" }); f.box(2, [U, B + 0.05, Z], [H * 2, 0.14, H * 2], "dark", { part: "case", name: "Outdoor unit" });
  for (const x of [-H, H]) for (const z of [-H, H]) f.box(2, [U + x, (B + T) / 2, Z + z], [0.18, T - B, 0.18], "cloth", { part: "case", name: "Outdoor unit" });
  const mat = set.fins === "fluff" ? "wall" : "steel", say = set.fins === "fluff" ? "Fins full of fluff" : set.fins === "hail" ? "Fins flattened by hail" : "Outdoor coil"; for (const x of [-1, 1]) f.box(2, [U + x * (H - 0.2), 7.05, Z], [0.14, 3.8, 3.1], mat, { part: "ocoil", name: say }); f.box(2, [U, 7.05, Z - H + 0.2], [3.1, 3.8, 0.14], mat, { part: "ocoil", name: say });
  for (let k = 0; k < 15; k++) { const y = 5.35 + k * 0.255; f.box(1, [U - 0.5, y, Z + H + 0.02], [2.3, 0.1, 0.08], "cloth", { part: "case", name: "Outdoor unit", ...off }); for (const e of [-1, 1]) f.box(1, [U + e * (H + 0.02), y, Z], [0.08, 0.1, 3.3], "cloth", { part: "case", name: "Outdoor unit", slide: [e * 1.2, 0, 0] }); }
  f.box(1, [U + 1.15, 7.1, Z + H + 0.03], [0.98, 4.0, 0.1], "cloth", { part: "contact", name: "Wiring cover. Leave it on", ...off }); f.box(1, [U + 1.15, 8.2, Z + H + 0.09], [0.6, 0.8, 0.02], "white", { part: "case", name: "Label with the size and the date", ...off }); f.box(1, [U + 1.15, 8.48, Z + H + 0.105], [0.5, 0.1, 0.02], "dark", { part: "case", name: "Label with the size and the date", ...off });
  f.box(1, [U, T + 0.02, Z - H + 0.12], [H * 2 + 0.1, 0.16, 0.3], "cloth", { part: "case", name: "Outdoor unit", ...up }); f.box(1, [U, T + 0.02, Z + H - 0.12], [H * 2 + 0.1, 0.16, 0.3], "cloth", { part: "case", name: "Outdoor unit", ...up }); for (const e of [-1, 1]) f.box(1, [U + e * (H - 0.12), T + 0.02, Z], [0.3, 0.16, H * 2], "cloth", { part: "case", name: "Outdoor unit", ...up });
  for (const r of [0.35, 0.62, 0.89, 1.16, 1.43]) f.ring(1, [U, T + 0.1, Z], r, 0.035, "dark", { part: "ofan", name: "Fan grille", axis: "y", ...up }); for (const [w, d] of [[3.1, 0.06], [0.06, 3.1]]) f.box(1, [U, T + 0.07, Z], [w, 0.05, d], "dark", { part: "ofan", name: "Fan grille", ...up }); f.box(1, [U, T - 0.1, Z], [3.0, 0.03, 3.0], "black", { part: "ofan", name: "Fan grille", ...up });
  // the shut-off box, and the lines through the wall
  f.box(2, [-1.03, 7.6, -1.8], [0.26, 0.95, 0.66], "steel", { part: "disc", name: "Shut-off box" }); f.box(1, [-1.2, 7.6, -1.8], [0.08, 0.9, 0.6], "steel", { part: "disc", name: "Shut-off box", slide: [-0.8, 0, 0] }); f.box(1, [-1.26, 7.45, -1.8], [0.06, 0.3, 0.16], "red", { part: "disc", name: "Shut-off handle", slide: [-0.8, 0, 0] });
  pipe(f, [[-1.05, 7.1, -1.8], [-1.05, 5.8, -1.8], [-1.9, 5.8, -1.8], [-1.9, 5.8, -0.6], [-2.6, 5.8, -0.6]], 0.08, "dark", { part: "disc", name: "Power for the unit" });
  pipe(f, [[-2.62, 5.6, 0.85], [-1.5, 5.6, 0.85], [-1.5, 6.5, 0.85], [1.5, 6.5, 0.85], [1.5, 5.85, 0.85], [2.25, 5.85, 0.85]], 0.17, set.filter === "clogged" ? "white" : "iron", { part: "suction", name: set.filter === "clogged" ? "Ice on the big line" : "Big cold line in foam" });
  pipe(f, [[-2.62, 5.25, 1.1], [-1.25, 5.25, 1.1], [-1.25, 6.15, 1.1], [1.2, 6.15, 1.1], [1.2, 7.35, 1.1], [2.25, 7.35, 1.1]], 0.07, "brass", { part: "liquid", name: "Small warm line" });

  // the furnace, the coil case and the ducts
  const go = { go: "furnace", name: "Furnace" }; f.box(2, [F, 0.1, -0.1], [3.0, 0.18, 3.9], "dark", go); for (const e of [-1, 1]) f.box(2, [F + e * 1.33, 2.7, -0.1], [0.05, 5.0, 3.6], "cloth", go); f.box(2, [F, 2.7, -1.88], [2.7, 5.0, 0.05], "cloth", go);
  f.box(1, [F, 1.37, D], [2.68, 2.26, 0.1], "cloth", { ...go, ...off }); f.box(1, [F, 3.86, D], [2.68, 2.6, 0.1], "cloth", { ...go, ...off }); f.box(1, [F, 2.2, D + 0.06], [0.9, 0.16, 0.05], "dark", { ...go, ...off }); f.box(1, [F + 0.7, 3.62, D + 0.06], [0.44, 0.34, 0.03], "black", { ...go, ...off });
  for (const e of [-1, 1]) f.box(2, [F + e * 1.33, 6.4, -0.2], [0.05, 2.3, 3.3], "steel", { part: "icoil", name: "Case of the cold coil" }); f.box(2, [F, 6.4, -1.83], [2.7, 2.3, 0.05], "steel", { part: "icoil", name: "Case of the cold coil" }); f.box(1, [F, 6.4, 1.48], [2.66, 2.26, 0.08], "steel", { part: "icoil", name: "Cover of the cold coil", ...off }); f.box(1, [F, 6.4, 1.54], [1.3, 0.7, 0.03], "white", { part: "icoil", name: "Cover of the cold coil", ...off });
  f.box(2, [F, 8.05, -0.2], [2.7, 0.9, 3.3], "steel", { part: "plenum", name: "Supply duct" }); f.box(2, [4.25, 9.2, -0.4], [4.0, 1.4, 2.4], "steel", { part: "plenum", name: "Supply duct" }); for (const x of [2.9, 5.4]) f.cyl(2, [x, 10.3, -0.2], 0.3, 1.0, "steel", { part: "plenum", name: "Branch to a room" }); f.box(2, [5.6, 9.2, -0.4], [0.09, 1.5, 2.5], "steel", { part: "plenum", name: "Duct joint" });
  f.box(2, [7.0, 5.5, -0.3], [1.4, 10.5, 2.6], "steel", { part: "ret", name: "Return duct" }); f.box(2, [5.95, 1.4, -0.3], [0.7, 2.3, 2.64], "steel", { part: "ret", name: "Return duct" }); f.box(2, [5.28, 1.4, -0.35], [0.62, 2.3, 2.6], "steel", { part: "ret", name: "Return duct" }); f.box(1, [5.28, 1.4, 1.02], [0.5, 2.1, 0.08], "cloth", { part: "filter", name: "Filter slot", ...off }); f.box(1, [5.28, 2.1, 1.08], [0.3, 0.1, 0.05], "dark", { part: "filter", name: "Filter slot", ...off });
  // the drain, the panel and the thermostat
  const pump = set.drain === "pump"; pipe(f, [[2.25, 5.42, 1.15], [1.97, 5.42, 1.15], [1.97, 4.9, 1.15], [1.97, 4.9, 1.7], [1.6, 4.9, 1.7], [1.6, pump ? 1 : 0.2, 1.7]], 0.09, "white", { part: "drain", name: "Drain hose" }); f.cyl(2, [1.97, 5.72, 1.15], 0.09, 0.5, "white", { part: "float", name: "Open tee and overflow switch" });
  if (pump) { f.box(2, [1.5, 0.42, 1.7], [1.1, 0.6, 0.6], "dark", { part: "pump", name: "Drain pump" }); f.box(2, [1.3, 0.86, 1.7], [0.5, 0.28, 0.4], "cloth", { part: "pump", name: "Drain pump" }); } else f.cyl(2, [1.6, 0.02, 1.7], 0.42, 0.05, "chrome", { name: "Floor drain" });
  panelDoor(f, 0.7, 4.0, W + 0.12); f.box(2, [1.0, 8.6, W + 0.14], [0.8, 0.6, 0.14], "white", { part: "stat", name: "Thermostat" }); f.box(2, [1.0, 8.64, W + 0.22], [0.42, 0.24, 0.02], "led", { part: "stat", name: "Thermostat" });
}
