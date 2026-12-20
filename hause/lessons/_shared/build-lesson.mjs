// Shared builder for HAUSE lessons. Each lesson's build.mjs calls buildLesson() with its steps, controls
// and readouts; this bundles the 3D scene, builds the page with the lesson toolkit and applies the HAUSE look.
//
// The toolkit is not committed. Clone it to hause/lessons/.toolkit (or point LESSON_TOOLKIT at it); see README.
import { createRequire } from "node:module";
import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const SHARED = dirname(fileURLToPath(import.meta.url));
export const TOOLKIT = resolve(process.env.LESSON_TOOLKIT || join(SHARED, "..", ".toolkit"));
export const PUBLIC_LESSONS = resolve(SHARED, "..", "..", "public", "lessons");

// "orange" is the toolkit's general highlight colour. HAUSE uses lime for that, so it is swapped at bundle time.
const LIME = "0xb7e23a";
const retint = {
  name: "hause-retint",
  setup(build) {
    build.onLoad({ filter: /engines[\\/]spatial[\\/]materials\.ts$/ }, (args) => ({
      contents: readFileSync(args.path, "utf8").replace(/orange:\s*0x[0-9a-fA-F]{6}/, "orange: " + LIME),
      loader: "ts",
    }));
  },
};

const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/"/g, "&quot;");

export async function buildLesson(def) {
  const { here, id } = def;
  if (!existsSync(join(TOOLKIT, "package.json"))) throw new Error("Lesson toolkit not found at " + TOOLKIT);
  const manifest = pathToFileURL(join(TOOLKIT, "package.json"));
  const { build } = createRequire(manifest)("esbuild");
  const { studioPage } = await import(pathToFileURL(join(TOOLKIT, "src/studio/director.mjs")).href);
  const { buildMode } = await import(pathToFileURL(join(TOOLKIT, "scripts/lib/presentation.mjs")).href);

  const outArg = process.argv.indexOf("--out");
  const out = outArg > 0 ? resolve(process.argv[outArg + 1]) : join(PUBLIC_LESSONS, id + ".html");

  const evidence = JSON.parse(readFileSync(join(here, "evidence.json"), "utf8"));
  const voicePath = join(here, "voice.json");
  const voice = !process.argv.includes("--no-voice") && existsSync(voicePath) ? JSON.parse(readFileSync(voicePath, "utf8")) : null;

  const bundle = await build({
    entryPoints: [join(here, "scene.mjs")],
    bundle: true,
    write: false,
    format: "iife",
    platform: "browser",
    target: ["es2022"],
    minify: true,
    nodePaths: [join(TOOLKIT, "node_modules")],
    // scenes get the engine through _shared/engine.mjs, which keeps dark parts visible on the dark ground.
    // one copy of three.js: the scene must use the engine's, not the site's (hause/node_modules), or two get bundled
    alias: { "lesson-engine": join(SHARED, "engine.mjs"), "lesson-engine-raw": join(TOOLKIT, "src/studio/engine-a.ts"), three: join(TOOLKIT, "node_modules/three") },
    plugins: [retint],
  });

  let html = studioPage({
    title: (evidence.draft === true ? "Draft · " : "") + def.title,
    about: def.about,
    hint: def.hint || "Drag to orbit · Scroll to zoom",
    sceneId: id,
    engine: "A",
    mode: buildMode(process.argv, "studio"),
    themeDefault: "dark",
    variants: def.variants,
    // a space between a slider value and its unit (20 L/min, 21 °C), except for per cent
    controls: def.controls && def.controls.map((c) => (c && c.unit && c.unit !== "%" && !/^\s/.test(c.unit) ? { ...c, unit: " " + c.unit } : c)),
    telemetry: def.telemetry,
    evidence: evidence.draft === true ? null : evidence,
    steps: def.steps,
    voice,
    modelSrc: readFileSync(join(here, "model.mjs"), "utf8"),
    engineBundle: bundle.outputFiles[0].text,
  });

  // HAUSE look: colour tokens and a link back to the matching part of the house model.
  // The page must stay self-contained (the toolkit's checker rejects outside requests), so no web fonts are linked.
  const css = readFileSync(join(SHARED, "hause-lesson.css"), "utf8");
  const home = def.home || { href: "../model.html", label: "House model" };
  const head =
    '<meta name="description" content="' + esc(def.description || def.about) + '">\n' +
    '<link rel="icon" href="data:image/svg+xml;base64,' + readFileSync(join(SHARED, "..", "..", "public", "assets", "mark.svg")).toString("base64") + '">\n' +
    "<style>" + css + "</style>\n" +
    // opened inside the house model (an iframe named hause-lesson): hide the link home, the model has its own Close
    '<script>if(window.name==="hause-lesson"||window.self!==window.top){document.documentElement.setAttribute("data-embed","");addEventListener("keydown",function(e){if(e.key==="Escape"&&!document.querySelector("dialog[open]"))parent.postMessage({hause:"lesson-close"},"*")})}</script>\n';
  const crumb = '<a class="hz-home" href="' + esc(home.href) + '"><b>HAUSE</b><span>' + esc(home.label) + "</span></a>";
  if (!html.includes("</head>") || !html.includes('<div class="sd-brand">')) throw new Error("Lesson page layout changed; update build-lesson.mjs");
  html = html.replace("</head>", head + "</head>").replace('<div class="sd-brand">', '<div class="sd-brand">\n      ' + crumb);

  mkdirSync(dirname(out), { recursive: true });
  writeFileSync(out, html);
  console.log("Built " + out + " (" + (Buffer.byteLength(html) / 1024).toFixed(1) + " KB)");
  return out;
}
