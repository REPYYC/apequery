// Small helpers shared by the "What if?" simulations.
import { X0, X1, Z0, Z1 } from "./common.js";
export const defaults = (levers) => Object.fromEntries(levers.map((l) => [l.id, l.def]));
export const num = (n) => Math.round(n).toLocaleString("en-CA");
export const hour12 = (h) => { const m = Math.round(h * 60), hh = Math.floor(m / 60) % 24, mm = m % 60, ap = hh < 12 ? "am" : "pm"; return ((hh + 11) % 12) + 1 + ":" + String(mm).padStart(2, "0") + " " + ap; };
export const mix = (a, b, t) => { const k = Math.max(0, Math.min(1, t)), ch = (s) => Math.round(((a >> s) & 255) + (((b >> s) & 255) - ((a >> s) & 255)) * k); return (ch(16) << 16) | (ch(8) << 8) | ch(0); };
// the inside of the house, wall to wall
export const W = X1 - X0 - 0.1, D = Z1 - Z0 - 0.1;
// logs each event once, the first time it happens
export const tracker = (events) => { const was = {}; return (key, i, text, tone) => { if (!was[key]) { was[key] = 1; events.push({ i, text, tone }); } }; };
