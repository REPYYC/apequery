// Structure (how the house stands up, opening a wall, what a wall is made of) and fire safety.
import { AT, X0, X1, Z0, Z1, YB, Y1, Y2, Y3, roofY, KIND } from "./common.js";
import { YR } from "../shell.js";

const WOOD = 0xd9b46a, STEEL = 0x8a94a0, CONC = 0x4a4f55, BY = Y1 - 0.43; // BY: centre height of the main beam

// the frame of the house as outline: footings, beam and posts, joists, studs, the bearing wall, roof trusses.
// o.opening: [x0, x1] leaves a gap in the main-floor bearing wall; o.light draws less (for use as a background layer)
export function frame(b, o = {}) {
  const step = o.light ? 0.8 : 0.4, gap = o.opening;
  // strip footings under the walls, pads under the posts
  b.box([0, YB - 0.13, Z1], [10.7, 0.26, 0.6], CONC, { wire: true, edge: 0x7f8891 }); b.box([0, YB - 0.13, Z0], [10.7, 0.26, 0.6], CONC, { wire: true, edge: 0x7f8891 });
  b.box([X0, YB - 0.13, 0], [0.6, 0.26, 8], CONC, { wire: true, edge: 0x7f8891 }); b.box([X1, YB - 0.13, 0], [0.6, 0.26, 8], CONC, { wire: true, edge: 0x7f8891 });
  [-2.6, 2.6].forEach((x) => { b.box([x, YB - 0.1, -0.2], [0.75, 0.2, 0.75], CONC); b.cyl([x, (YB + BY - 0.13) / 2, -0.2], 0.07, BY - 0.13 - YB, STEEL, { seg: 10 }); });
  b.box([0, BY, -0.2], [10, 0.26, 0.16], 0x59636e, { edge: 0xc9d0d6 });
  // joists under both floors, studs in the outside walls of both storeys
  for (let x = X0 + 0.2; x < X1; x += step) { b.line([[x, Y1 - 0.16, Z0], [x, Y1 - 0.16, Z1]], WOOD); b.line([[x, Y2 - 0.16, Z0], [x, Y2 - 0.16, Z1]], WOOD); }
  [[Y1, Y2 - 0.3], [Y2, Y3 - 0.3]].forEach(([y0, y1]) => {
    for (let x = X0 + 0.2; x < X1; x += step) { b.line([[x, y0, Z1], [x, y1, Z1]], WOOD); b.line([[x, y0, Z0], [x, y1, Z0]], WOOD); }
    for (let z = Z0 + 0.2; z < Z1; z += step) { b.line([[X0, y0, z], [X0, y1, z]], WOOD); b.line([[X1, y0, z], [X1, y1, z]], WOOD); }
  });
  // the bearing wall on the main floor, over the beam
  for (let x = X0 + 0.2; x < X1; x += step) { if (gap && x > gap[0] && x < gap[1]) continue; b.line([[x, Y1, -0.2], [x, Y2 - 0.3, -0.2]], 0xffb347); }
  b.line([[X0, Y2 - 0.3, -0.2], [X1, Y2 - 0.3, -0.2]], 0xffb347);
  // roof trusses: bottom chord, two top chords, king post and two webs
  for (let x = X0; x <= X1 + 0.01; x += o.light ? 1.2 : 0.6) {
    b.line([[x, Y3, Z0], [x, Y3, Z1]], WOOD); b.line([[x, Y3, Z0], [x, YR, 0]], WOOD); b.line([[x, Y3, Z1], [x, YR, 0]], WOOD);
    if (!o.light) { b.line([[x, Y3, 0], [x, YR, 0]], WOOD); b.line([[x, Y3, 0], [x, roofY(2), 2]], WOOD); b.line([[x, Y3, 0], [x, roofY(2), -2]], WOOD); }
  }
}
const load = (b, pts, st, r = 0.035) => b.pipe("load", pts, { r, st, speed: 0.45 });

export const STRUCTURE = {
  id: "structure", name: "Structure", group: "Shell", pick: "View",
  icon: "M3 21h18M5 21V10l7-6 7 6v11M9 21v-6h6v6M5 13h14",
  summary: "Everything a house weighs, plus the snow on its roof and the people in it, has to reach the ground. The frame is the route that weight takes.",
  care: ["Look at the basement posts and beam once a year: nothing should be rusting through, leaning or sitting on a crumbling pad", "Watch cracks instead of worrying about them: mark the ends with a pencil and a date, and see whether they grow", "Keep soil and water away from the foundation, since most structural repairs start as drainage problems", "Never cut or notch a joist, stud or truss for a pipe or duct without checking the allowed size and place"],
  ask: ["Is this wall load-bearing, and how do you know?", "Does this change need an engineer's stamp and a permit?", "Where does the new load end up, and what is under that point in the basement?", "Is this crack from settling, from frost, or from something still moving?"],
  variants: [
    {
      id: "load-path", name: "How it stands up", shell: 0.5,
      blurb: "A wood-frame house is a stack. The roof sits on the outside walls, the floors sit on the walls and on a beam down the middle, and everything ends up on the concrete footings. Follow the weight from the top.",
      facts: [["Frame", "Wood studs and joists, spaced about 400 mm apart"], ["Roof", "Engineered trusses, about 600 mm apart"], ["Middle support", "A steel or wood beam on posts"], ["Footings", "Below the frost line, on undisturbed soil"]],
      steps: [
        { t: "Trusses carry the roof to the outside walls", d: "Each truss is a rigid triangle that spans the whole house. Snow and shingles push down on the sloped top, and the truss delivers that weight to its two ends. Trusses need no support in the middle, which is why cutting one is so serious.", at: [0, Y3 + 1, 0], dist: 20, az: 0.62, el: 0.4 },
        { t: "The outside walls carry it down", d: "Studs act as closely spaced columns. Over every window and door a header picks up the load from the studs that are missing and passes it to the studs on either side.", at: [0, 3.4, 3], dist: 22, az: 0.4, el: 0.25 },
        { t: "Floor joists span from wall to beam", d: "Joists run front to back. They rest on the outside walls at one end and on a line of support down the middle of the house at the other, so they only have to span half the depth of the house.", at: [0, Y1, 0], dist: 20, az: 0.62, el: 0.6 },
        { t: "The beam and posts hold up the middle", d: "In the basement, a beam runs the length of the house under the joists. Steel posts carry it, usually two or three of them, and its ends sit in pockets in the foundation wall. On the main floor a bearing wall stands directly above it and carries the floor above.", at: [0, -0.8, -0.2], dist: 14, az: 0.5, el: 0.25 },
        { t: "Footings spread it into the ground", d: "A wall concentrates load on a narrow line, more than soil can take. A footing is a wider strip of concrete that spreads it out. Posts get their own square pads. Footings sit below the depth frost reaches, so freezing ground cannot lift them.", at: [0, YB, 2], dist: 17, az: 0.5, el: 0.15 },
        { t: "Which walls are holding something up", d: "Outside walls always are. Inside, look for a wall that runs across the joists, sits over the basement beam, or has another wall directly above it. A wall that runs the same direction as the joists is usually just dividing rooms. If you are not sure, treat it as bearing until someone qualified says otherwise.", at: [0, Y1 + 1.3, -0.2], dist: 13, az: 0.3, el: 0.3, st: 3 }
      ],
      watch: ["Doors that start to stick, or new diagonal cracks at the corners of openings", "A basement post that is rusted at the base or has been moved or removed", "Sagging or bouncy floors, especially after a renovation above", "Horizontal cracks or bowing in a foundation wall", "Trusses or joists cut for ducts, pot lights or an attic hatch"],
      build(b) {
        frame(b);
        [-3.2, 0.4, 3.4].forEach((x) => { [1, -1].forEach((s) => { load(b, [[x, YR, 0], [x, Y3, 4 * s]], 0); load(b, [[x, Y3, 4 * s], [x, YB, 4 * s]], 1); }); });
        [-4, -1.2, 1.6, 4].forEach((x) => {
          [Y1, Y2].forEach((y) => { load(b, [[x, y - 0.16, 1.9], [x, y - 0.16, 4]], 2, 0.028); load(b, [[x, y - 0.16, 1.9], [x, y - 0.16, -0.2]], 2, 0.028); load(b, [[x, y - 0.16, -2.1], [x, y - 0.16, -4]], 2, 0.028); load(b, [[x, y - 0.16, -2.1], [x, y - 0.16, -0.2]], 2, 0.028); });
          load(b, [[x, Y2 - 0.3, -0.2], [x, BY + 0.13, -0.2]], 3, 0.03);
        });
        [[0, -2.6], [0, 2.6], [-3.8, -2.6], [3.8, 2.6]].forEach(([a, z]) => load(b, [[a, BY, -0.2], [z, BY, -0.2]], 3, 0.045));
        [-3.8, 3.8].forEach((a) => load(b, [[a, BY, -0.2], [a < 0 ? X0 : X1, BY, -0.2], [a < 0 ? X0 : X1, YB, -0.2]], 3, 0.04));
        [-2.6, 2.6].forEach((x) => { load(b, [[x, BY, -0.2], [x, YB, -0.2]], 3, 0.05); b.emit("load", { at: [x, YB - 0.2, -0.2], dir: [0, -1, 0], len: 0.9, spread: 0.35, n: 12, st: 4, speed: 0.3 }); });
        [Z1, Z0].forEach((z) => b.emit("load", { at: [0, YB - 0.26, z], dir: [0, -1, 0], len: 0.9, spread: 0.2, n: 40, st: 4, speed: 0.3, area: [10, 0, 0.5] }));
        [X0, X1].forEach((x) => b.emit("load", { at: [x, YB - 0.26, 0], dir: [0, -1, 0], len: 0.9, spread: 0.2, n: 30, st: 4, speed: 0.3, area: [0.5, 0, 7.5] }));
        b.label("Roof truss", [0.4, roofY(2), 2], 0); b.label("Snow and roof load", [-3.2, YR, 0], 0); b.label("Wall studs", [3.4, Y2 + 1.4, Z1], 1); b.label("Header over the window", [-3, Y1 + 2.3, Z1], 1);
        b.label("Floor joists", [1.6, Y1 - 0.16, 2], 2); b.label("Joists rest on the middle support", [1.6, Y2 - 0.16, -0.2], 2); b.label("Main beam", [1, BY, -0.2], 3); b.label("Steel post", [2.6, -1.2, -0.2], 3); b.label("Bearing wall", [-4, Y1 + 1.4, -0.2], 3);
        b.label("Strip footing", [2, YB - 0.13, Z1], 4); b.label("Post pad", [-2.6, YB - 0.1, -0.2], 4);
        b.label("Roof trusses", [0.4, roofY(2), 2], 0, { key: true }); b.label("Bearing wall", [-4, Y1 + 1.4, -0.2], 0, { key: true }); b.label("Beam and posts", [1, BY, -0.2], 0, { key: true }); b.label("Footings", [2, YB - 0.13, Z1], 0, { key: true });
      }
    },
    {
      id: "open-wall", name: "Opening up a wall", shell: 0.5,
      blurb: "Taking out a bearing wall is routine work when it is planned. The wall's job is handed to a beam, the beam hands it to two posts, and those two points have to be supported all the way down to the footings.",
      facts: [["Needs", "An engineer's design and a building permit"], ["New beam", "Engineered wood or steel, sized for the span and the load"], ["Hidden in the wall", "Often ducts, pipes and wiring that must be rerouted"], ["Order", "Support, cut, beam, posts, then finishes"]],
      steps: [
        { t: "Find out what the wall is carrying", d: "This wall holds up the upper floor, and through it the bedroom walls and part of the ceiling above. An engineer adds up that load and works out the beam and posts that can replace the wall.", at: [-2.8, Y1 + 1.6, -0.2], dist: 12, az: 0.3, el: 0.3 },
        { t: "Hold the floor up while you work", d: "Before a single stud comes out, temporary walls go up on both sides of the wall to carry the joists. They stay until the new beam is in and loaded.", at: [-2.8, Y1 + 1.3, -0.2], dist: 11, az: 0.9, el: 0.25 },
        { t: "A beam takes over from the studs", d: "The new beam goes in tight under the joists, either below the ceiling or recessed into the floor above so the ceiling stays flat. It now collects everything the studs used to carry along its whole length.", at: [-2.8, Y2 - 0.5, -0.2], dist: 9, az: 0.4, el: 0.2 },
        { t: "All of it lands on two points", d: "The studs spread the load along the whole wall. The beam delivers the same load to just its two ends. Each end needs a built-up post, and solid blocking through the floor so the load is not resting on subfloor.", at: [-2.8, Y1 + 0.8, -0.2], dist: 10, az: 0.4, el: 0.25 },
        { t: "Follow it all the way down", d: "Under each post, something has to be there in the basement. One end here lands near the foundation wall. The other lands in the middle of the main beam's span, so it gets a new steel post and a new concrete pad beneath it.", at: [-2.2, -1, -0.2], dist: 11, az: 0.5, el: 0.2 },
        { t: "Check what else is in the wall", d: "Central walls are where the ducts, drain stacks and wiring run between floors. Finding a duct riser or a plumbing stack inside the wall is common, and moving it is often the larger part of the job. Open a small inspection hole first.", at: [0, Y1 + 1.4, -0.2], dist: 12, az: 0.3, el: 0.3, st: 4 }
      ],
      watch: ["A contractor who says no permit or engineer is needed for a bearing wall", "Posts that end on the subfloor with nothing solid beneath them", "No new support in the basement under a new point load", "Cracks in the ceiling above the opening in the first year (the beam is deflecting more than planned)"],
      build(b) {
        const x0 = -4.2, x1 = -1.4, yb = Y2 - 0.46;
        frame(b, { opening: [x0, x1] });
        // load from the floor above, coming down onto the wall line
        [-3.8, -3.0, -2.2, -1.6].forEach((x) => { load(b, [[x, Y2 - 0.16, 1.9], [x, Y2 - 0.16, -0.2]], 0, 0.028); load(b, [[x, Y2 - 0.16, -2.1], [x, Y2 - 0.16, -0.2]], 0, 0.028); });
        // temporary walls either side
        [0.5, -0.9].forEach((z) => { for (let x = x0; x <= x1 + 0.01; x += 0.56) b.line([[x, Y1, z], [x, Y2 - 0.3, z]], 0xffe08a); b.line([[x0, Y2 - 0.3, z], [x1, Y2 - 0.3, z]], 0xffe08a); b.line([[x0, Y1, z], [x1, Y1, z]], 0xffe08a); [-3.6, -2.2].forEach((x) => load(b, [[x, Y2 - 0.3, z], [x, Y1, z]], 1, 0.028)); });
        // the new beam, its two posts, blocking in the floor, and the new post and pad below
        b.box([(x0 + x1) / 2, yb, -0.2], [x1 - x0 + 0.3, 0.3, 0.13], 0x9a7848, { edge: 0xffb347 });
        load(b, [[(x0 + x1) / 2, yb, -0.2], [x0, yb, -0.2]], 2, 0.045); load(b, [[(x0 + x1) / 2, yb, -0.2], [x1, yb, -0.2]], 2, 0.045);
        [x0, x1].forEach((x) => { b.box([x, (Y1 + yb - 0.15) / 2, -0.2], [0.13, yb - 0.15 - Y1, 0.13], 0x9a7848, { edge: 0xffb347 }); b.box([x, Y1 - 0.16, -0.2], [0.16, 0.3, 0.16], 0x9a7848, { edge: 0xffb347 }); load(b, [[x, yb, -0.2], [x, BY + 0.13, -0.2]], 3, 0.05); });
        load(b, [[x0, BY, -0.2], [X0, BY, -0.2], [X0, YB, -0.2]], 4, 0.045);
        b.box([x1, YB - 0.1, -0.2], [0.75, 0.2, 0.75], CONC, { edge: 0xc6f24e }); b.cyl([x1, (YB + BY - 0.13) / 2, -0.2], 0.07, BY - 0.13 - YB, 0xc6f24e, { seg: 10 });
        load(b, [[x1, BY, -0.2], [x1, YB, -0.2]], 4, 0.05); b.emit("load", { at: [x1, YB - 0.2, -0.2], dir: [0, -1, 0], len: 0.9, spread: 0.35, n: 12, st: 4, speed: 0.3 });
        // what tends to be in a central wall: a duct riser and a drain stack
        b.duct("supply", [[0.5, 0.22, -0.2], [0.5, Y2 - 0.36, -0.2]], { w: 0.34, h: 0.16, st: 4, speed: 0.6, legend: false });
        b.label("Joists resting on the wall", [-3, Y2 - 0.16, -0.2], 0); b.label("Temporary wall", [-2.8, Y1 + 1.4, 0.5], 1); b.label("New beam", [-2.8, yb, -0.2], 2); b.label("Post", [x0, Y1 + 1.2, -0.2], 3); b.label("Blocking through the floor", [x1, Y1 - 0.16, -0.2], 3);
        b.label("New post and pad", [x1, -1.2, -0.2], 4); b.label("This end lands near the foundation wall", [X0, -0.6, -0.2], 4); b.label("Duct riser in the same wall", [0.5, Y1 + 1.4, -0.2], 4);
        b.label("New beam", [-2.8, yb, -0.2], 0, { key: true }); b.label("New post and pad", [x1, -1.2, -0.2], 0, { key: true });
      }
    },
    {
      id: "wall-layers", name: "Inside a wall", shell: 0.5,
      blurb: "An outside wall is six layers, each with one job: shed rain, stop wind, hold the frame square, slow heat, stop indoor moisture, and give you something to paint. Here one section of the front wall is pulled apart.",
      facts: [["Order, outside in", "Siding, weather barrier, sheathing, studs and insulation, vapour barrier, drywall"], ["Insulation", "About R-20 to R-24 in a new 2×6 wall"], ["Weak points", "Studs, and every window, outlet and pipe that passes through"], ["Rule of thumb", "Water out, air stopped, vapour slowed on the warm side"]],
      steps: [
        { t: "Siding sheds the rain", d: "Siding, stucco or brick takes the weather and throws most of the water off. It is not waterproof and is not meant to be. Some water always gets behind it, which is why a gap and a drainage layer sit behind the siding.", at: [-0.5, Y1 + 1.3, 4.6], dist: 8, az: 1.05, el: 0.2 },
        { t: "The weather barrier stops wind and water", d: "House wrap or building paper covers the whole wall behind the siding. It stops liquid water and wind, but lets water vapour escape outward so the wall can dry. Its seams and the flashing around windows matter more than the sheet itself.", at: [-0.5, Y1 + 1.3, 4.5], dist: 8, az: 1.05, el: 0.2 },
        { t: "Sheathing holds the frame square", d: "Panels of plywood or strand board are nailed across the studs. They stop the wall from folding sideways in the wind, and give the siding something to fasten to.", at: [-0.5, Y1 + 1.3, 4.3], dist: 8, az: 1.05, el: 0.2 },
        { t: "Studs carry the load, insulation fills between", d: "The studs hold the house up. The spaces between them are packed with insulation. Wood insulates far less than the batts beside it, so each stud is a small cold stripe through the wall. That is what shows as lines on a thermal camera.", at: [-0.5, Y1 + 1.3, 4.0], dist: 8, az: 1.05, el: 0.2 },
        { t: "The vapour barrier keeps indoor moisture out of the wall", d: "Warm indoor air holds a lot of water vapour. If it reaches the cold sheathing it condenses there and the wall rots from inside. In a cold climate a plastic sheet on the warm side, sealed at every outlet and seam, stops it.", at: [-0.5, Y1 + 1.3, 3.7], dist: 8, az: 1.05, el: 0.2 },
        { t: "Drywall finishes it", d: "Gypsum board gives the room its surface, and slows a fire for long enough to matter. Every hole cut in it for an outlet, a pot light or a pipe is also a hole in the air and vapour layer behind it.", at: [-0.5, Y1 + 1.3, 3.4], dist: 8, az: 1.05, el: 0.2 }
      ],
      watch: ["Stains or soft drywall under a window (water getting past the flashing)", "Frost or dampness inside a closet on an outside wall", "Cold drafts from outlets on outside walls", "Siding or stucco carried right down to the soil, with no gap to dry"],
      build(b) {
        const xa = -1.6, xb = 0.6, w = xb - xa, xm = (xa + xb) / 2, h = Y2 - 0.3 - Y1, ym = Y1 + h / 2;
        // outside in: siding, wrap, sheathing, frame, vapour barrier, drywall
        for (let i = 0; i < 8; i++) b.box([xm, Y1 + 0.16 + i * (h / 8), 5.0 - 0.0], [w, h / 8 - 0.02, 0.04], 0x5a6470, { rot: [0.12, 0, 0], edge: 0x9aa5b1 });
        b.box([xm, ym, 4.72], [w, h, 0.015], 0xdfe4e8, { edge: 0xffffff });
        b.box([xm, ym, 4.44], [w, h, 0.04], 0x8a6a3a, { edge: 0xd9b46a });
        for (let x = xa; x <= xb + 0.01; x += 0.44) b.box([x, ym, 4.0], [0.05, h, 0.16], 0x9a7848, { edge: WOOD });
        for (let x = xa + 0.22; x < xb; x += 0.44) b.box([x, ym, 4.0], [0.36, h - 0.04, 0.13], 0x9a5068, { edge: 0xd98aa6 });
        b.box([xm, Y1 + 0.02, 4.0], [w + 0.05, 0.05, 0.16], 0x9a7848, { edge: WOOD }); b.box([xm, Y2 - 0.32, 4.0], [w + 0.05, 0.05, 0.16], 0x9a7848, { edge: WOOD });
        b.box([xm, ym, 3.66], [w, h, 0.012], 0x4f9fd0, { edge: 0x9fd8ff });
        b.box([xm, ym, 3.38], [w, h, 0.035], 0xc9cdc8, { edge: 0xffffff });
        // what each layer is dealing with
        b.emit("storm", { at: [xm, Y2 + 0.6, 6.2], dir: [0, -1, -0.42], len: 3.2, spread: 0.05, n: 40, st: 0, speed: 0.7, size: 0.8, area: [w, 0.2, 0.6] });
        b.emit("fresh", { at: [xm, ym, 6.4], dir: [0, 0, -1], len: 1.55, spread: 0.05, n: 22, st: 1, speed: 0.5, area: [w, h * 0.8, 0] });
        b.emit("leak", { at: [xm, ym + 0.3, 4.73], dir: [0, 0.2, 1], len: 0.9, spread: 0.05, n: 10, st: 1, speed: 0.2, size: 0.8, area: [w, h * 0.6, 0], legend: false });
        for (let x = xa; x <= xb + 0.01; x += 0.44) b.emit("heat", { at: [x, ym, 3.9], dir: [0, 0, 1], len: 0.5, spread: 0.02, n: 7, st: 3, speed: 0.3, size: 0.9, area: [0, h * 0.8, 0] });
        b.emit("leak", { at: [xm, ym, 2.6], dir: [0, 0, 1], len: 1.0, spread: 0.05, n: 30, st: 4, speed: 0.3, area: [w, h * 0.8, 0] });
        b.glow([-0.3, Y1 + 0.4, 3.36], [0.12, 0.18, 0.02], 0xffc94a);
        b.label("Siding", [xb, Y1 + 2.0, 5.0], 0); b.label("Rain", [xm, Y2 + 0.3, 5.9], 0); b.label("Weather barrier (house wrap)", [xb, Y1 + 1.7, 4.72], 1); b.label("Wind", [xm, ym, 5.9], 1); b.label("Sheathing", [xb, Y1 + 1.4, 4.44], 2);
        b.label("Stud", [xa, Y1 + 1.1, 4.0], 3); b.label("Insulation", [xa + 0.22, Y1 + 1.8, 4.0], 3); b.label("Heat follows the studs", [xa + 0.88, Y1 + 0.7, 4.2], 3); b.label("Vapour barrier", [xb, Y1 + 0.8, 3.66], 4); b.label("Indoor moisture", [xm, ym, 3.0], 4);
        b.label("Drywall", [xb, Y1 + 0.5, 3.38], 5); b.label("Outlet: a hole in the barrier", [-0.3, Y1 + 0.4, 3.36], 5);
        b.label("Outside", [xm, Y2 - 0.1, 5.3], 0, { key: true }); b.label("Inside", [xm, Y2 - 0.1, 3.1], 0, { key: true }); b.label("Six layers of one wall", [xb, ym, 4.2], 0, { key: true });
      }
    }
  ]
};

/* ------------------------------------------------------------------ fire and carbon monoxide */
const SMOKE_AL = [[-3.6, Y3 - 0.05, 2.1], [2.8, Y3 - 0.05, 2.2], [-3.6, Y3 - 0.05, -2.3], [0.1, Y3 - 0.05, 0.9], [0.1, Y2 - 0.05, 0.9], [0.1, Y1 - 0.35, 0.9]];
const CO_AL = [[0.9, Y3 - 0.05, 0.4], [0.9, Y2 - 0.05, 0.4], [-2.2, Y1 - 0.35, -1.2]];
export const SAFETY = {
  id: "fire-safety", name: "Fire and CO safety", group: "Shell",
  icon: "M12 3c1.5 3 5 5 5 9.5a5 5 0 0 1-10 0c0-2 1-3.3 2-4.5.4 1.7 1 2.5 2 2.5 0-2.5.3-4.8 1-7.5zM4 21h16",
  summary: "In a house fire, smoke does the harm, and it moves faster than most people expect. The house's defences are early warning, a way out, and doors that are shut.",
  care: ["Press the test button on every alarm once a month", "Replace smoke alarms at 10 years and carbon monoxide alarms at the date printed on them, usually 7 to 10 years", "Change batteries once a year unless the alarm has a sealed 10-year battery", "Vacuum dust from alarm vents once a year", "Walk the escape plan with everyone who lives in the house, including the second way out"],
  ask: ["Are these alarms interconnected, so that all of them sound together?", "Is there a smoke alarm in every bedroom, not just in the hall?", "Is this basement bedroom window big enough and low enough to climb out of?", "Where should carbon monoxide alarms go for the appliances this house has?"],
  variants: [
    {
      id: "alarms", name: "Warning and a way out",
      blurb: "Alarms buy the minutes it takes to get out, and they only work if there are enough of them, they are linked, and they are not expired. Every bedroom then needs two ways out: the door, and a window you can actually fit through.",
      facts: [["Smoke alarms", "Every level, every bedroom, and the hall outside bedrooms"], ["Carbon monoxide alarms", "Near bedrooms, on any level with a fuel-burning appliance"], ["Replace", "Smoke alarms at 10 years; CO alarms at 7–10"], ["Test", "Monthly"]],
      steps: [
        { t: "Smoke rises, then spreads along the ceiling", d: "A kitchen fire fills the ceiling of that room with hot smoke within a minute or two. The smoke then spills through doorways and up the stairs, which act as a chimney. The top floor, where people sleep, fills first.", at: [1.5, Y2 - 0.3, -0.8], dist: 16, az: 0.9, el: 0.3 },
        { t: "An alarm on every level and in every bedroom", d: "Smoke alarms go on the ceiling, where the smoke arrives first: one on each storey including the basement, one in each bedroom, and one in the hall outside the bedrooms. A closed bedroom door blocks the sound of a hall alarm as well as the smoke.", at: [0, Y2 + 1.5, 0.5], dist: 20, az: 0.62, el: 0.4 },
        { t: "Linked, so one sounds them all", d: "Interconnected alarms are wired or paired by radio. When the basement alarm detects smoke, the one beside your bed sounds too. In a fire that starts two floors away, that link is most of your warning time.", at: [0.1, 2.8, 0.9], dist: 17, az: 0.9, el: 0.3 },
        { t: "Carbon monoxide alarms near where people sleep", d: "Carbon monoxide comes from a furnace, water heater, fireplace or attached garage that is not venting properly. It has no smell and it makes people drowsy, so the alarm belongs near the bedrooms and on each level that has a fuel-burning appliance.", at: [0.6, Y2 + 1.4, 0.2], dist: 15, az: 0.4, el: 0.35 },
        { t: "Two ways out of every bedroom", d: "The first way out is the door and the stairs. If the hall is full of smoke, the second is the window, so it has to open fully, without tools, and be large enough for an adult. A basement bedroom needs the same, with a window well you can climb out of.", at: [-2, Y2 + 0.8, 2.6], dist: 14, az: 0.3, el: 0.35 },
        { t: "Close the door, and agree where to meet", d: "A closed bedroom door holds back smoke and heat for many minutes. Sleep with doors shut. Keep an extinguisher near the kitchen exit, pick one spot outside where everyone gathers, and never go back in.", at: [0, 2.6, 2], dist: 23, az: 0.5, el: 0.34, st: 4 }
      ],
      watch: ["An alarm with a manufacture date more than 10 years old", "Alarms taken down or unplugged because they chirped or went off while cooking", "Bedroom windows that are painted shut, barred, or blocked by furniture", "A basement bedroom with only a small, high window", "No carbon monoxide alarm in a house with gas appliances"],
      build(b) {
        // a pan fire on the range, and where the smoke goes
        b.glow([3.2, Y1 + 1.05, -3.6], [0.3, 0.16, 0.3], 0xff6a2a);
        b.emit("smoke", { at: [3.2, Y1 + 1.1, -3.6], dir: [0, 1, 0], len: 1.7, spread: 0.3, n: 18, st: 0, speed: 0.4, size: 1.6 });
        b.emit("smoke", { at: [3.0, Y2 - 0.22, -3.2], dir: [-1, 0, 1.25], len: 4.6, spread: 0.5, n: 60, st: 0, speed: 0.16, size: 2.0, area: [2.5, 0.1, 1.2] });
        b.emit("smoke", { at: [0, Y1 + 1.6, 1.8], dir: [0, 1, 0.5], len: 3.4, spread: 0.3, n: 34, st: 0, speed: 0.2, size: 1.8, area: [0.8, 0, 1.6] });
        b.emit("smoke", { at: [0, Y3 - 0.25, 1.2], dir: [0, 0, -1], len: 0.2, spread: 2.6, n: 60, st: 0, speed: 0.1, size: 1.9, area: [7, 0.15, 5] });
        SMOKE_AL.forEach((p) => { b.cyl(p, 0.16, 0.06, 0xf2f4f0, { glow: true, edge: false, seg: 14 }); b.cyl([p[0], p[1] - 0.04, p[2]], 0.04, 0.02, 0xff4a3a, { glow: true, edge: false, seg: 8 }); });
        // the link between alarms: across each ceiling and down the stair wall
        b.wire("ctrl", [SMOKE_AL[5], [-0.62, Y1 - 0.35, 0.9], [-0.62, Y2 - 0.05, 0.9], SMOKE_AL[4]], { st: 2, speed: 2.2 });
        b.wire("ctrl", [SMOKE_AL[4], [-0.62, Y2 - 0.05, 0.9], [-0.62, Y3 - 0.05, 0.9], SMOKE_AL[3]], { st: 2, speed: 2.2 });
        [0, 1, 2].forEach((i) => b.wire("ctrl", [SMOKE_AL[3], [SMOKE_AL[i][0], Y3 - 0.05, 0.9], SMOKE_AL[i]], { st: 2, speed: 2.2 }));
        CO_AL.forEach((p) => b.box(p, [0.22, 0.05, 0.16], 0x7df9c0, { glow: true, edge: false }));
        b.emit("flue", { at: [-3.5, -0.6, -1.9], dir: [1, 0.5, 0.6], len: 1.6, spread: 0.3, n: 12, st: 3, speed: 0.2, size: 1.3, legend: false });
        // ways out: down the stairs and out the front door, and through each bedroom window
        const out = { r: 0.04, st: 4, speed: 0.9 };
        b.pipe("exit", [[-3.6, Y2 + 0.25, 2.1], [-0.9, Y2 + 0.25, 3.7], [-0.05, Y2 + 0.25, 3.5], [-0.05, Y1 + 0.25, 0.4], [1.6, Y1 + 0.25, 0.4], [1.6, Y1 + 0.25, 4.6]], out);
        b.pipe("exit", [[2.8, Y2 + 0.25, 2.2], [1.2, Y2 + 0.25, 3.7], [0.3, Y2 + 0.25, 3.5]], out);
        [[-3, Y2 + 1.5, Z1, 0.8, 0.65], [3, Y2 + 1.5, Z1, 0.8, 0.65], [-3, Y2 + 1.5, Z0, 0.8, 0.65]].forEach(([x, y, z, hw, hh]) => {
          const s = Math.sign(z); b.line([[x - hw, y - hh, z], [x + hw, y - hh, z], [x + hw, y + hh, z], [x - hw, y + hh, z], [x - hw, y - hh, z]], 0x5fe07a);
          b.pipe("exit", [[x, Y2 + 0.5, z - s * 1.6], [x, y, z - s * 0.2], [x, y, z + s * 0.7]], { r: 0.03, st: 4, speed: 0.9 });
        });
        b.box([0.35, Y1 + 1.1, -0.05], [0.12, 0.4, 0.12], 0xd93a2a, { edge: 0xff8a7a });
        [[-0.62, Y2 + 1.0, 2.6], [-2.4, Y2 + 1.0, -0.2]].forEach((p, i) => b.box(p, i ? [0.8, 2.0, 0.04] : [0.04, 2.0, 0.8], 0x4a525d, { edge: 0xc6f24e }));
        b.glow([1.6, 0.05, 6.2], [0.5, 0.02, 0.5], 0x5fe07a);
        b.label("Pan fire", [3.2, Y1 + 1.1, -3.6], 0); b.label("Smoke along the ceiling", [1.4, Y2 - 0.2, -1.4], 0); b.label("The stairs act as a chimney", [0, Y2 + 0.4, 2.4], 0);
        b.label("Bedroom alarm", SMOKE_AL[0], 1); b.label("Hall alarm", SMOKE_AL[3], 1); b.label("Basement alarm", SMOKE_AL[5], 1); b.label("Interconnect", [-0.62, Y2 + 1.4, 0.9], 2);
        b.label("CO alarm near the bedrooms", CO_AL[0], 3); b.label("CO alarm near the furnace", CO_AL[2], 3); b.label("Way out 1: stairs and front door", [-0.05, Y1 + 1.6, 1.6], 4); b.label("Way out 2: the window", [-3, Y2 + 1.5, Z1], 4);
        b.label("Closed door", [-0.62, Y2 + 1.6, 2.6], 4); b.label("Extinguisher", [0.35, Y1 + 1.3, -0.05], 4); b.label("Meeting place", [1.6, 0.05, 6.2], 4);
        b.label("Smoke alarms", SMOKE_AL[3], 0, { key: true }); b.label("Escape window", [-3, Y2 + 1.5, Z1], 0, { key: true }); b.label("Front door", [1.6, Y1 + 1.2, Z1], 0, { key: true });
      }
    }
  ]
};
