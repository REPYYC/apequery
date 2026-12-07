/* HAUSE.ca — the Calgary portal (calgary.html): growth-ring hero, the year-built decoder, the weather and ground
   figures, and the month-by-month calendar. Plain script, no dependencies. Everything on the page is readable
   without it; this adds the drawings and the interaction. */
(function () {
  "use strict";
  var $ = function (id) { return document.getElementById(id); };
  var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var esc = function (s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); };
  var NS = "http://www.w3.org/2000/svg";

  /* ================================================================== hero: growth rings */
  // An illustration of a city growing outward a decade at a time: irregular rings, oldest at the centre, drawn on
  // one after another like the rings of a tree. Not a map.
  (function rings() {
    var cv = $("cgRings"); if (!cv || !cv.getContext) return;
    var ctx = cv.getContext("2d"), W = 0, H = 0, dpr = 1, t0 = performance.now(), on = true, raf = 0;
    var DEC = ["1900s", "1910s", "1920s", "1940s", "1950s", "1960s", "1970s", "1980s", "1990s", "2000s", "2010s", "2020s"];
    // heat scale from the oldest (deep ember) to the newest (lime)
    var COL = ["#ff5a3c", "#ff6a3d", "#ff7d3f", "#ff9142", "#ffa646", "#ffbb4a", "#f2cc4c", "#dfd84d", "#cfe24e", "#c6f24e", "#a9e86a", "#8fd88a"];
    var seed = function (n) { var x = Math.sin(n * 127.1) * 43758.5453; return x - Math.floor(x); };
    var harm = DEC.map(function (_, i) { return [0, 1, 2, 3].map(function (k) { return { a: 0.05 + seed(i * 9 + k) * 0.07 / (k + 1), f: 2 + k + Math.floor(seed(i + k * 3) * 3), p: seed(i * 7 + k * 13) * 6.28 }; }); });
    function size() {
      var r = cv.getBoundingClientRect(); dpr = Math.min(2, window.devicePixelRatio || 1);
      W = Math.max(1, r.width); H = Math.max(1, r.height); cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr);
    }
    function radius(i, a, t) {
      var base = (i + 1) / DEC.length, h = harm[i], r = 1;
      for (var k = 0; k < h.length; k++) r += h[k].a * Math.sin(a * h[k].f + h[k].p + t * 0.05 * (k + 1));
      return base * r;
    }
    function draw(now) {
      var t = reduce ? 40 : (now - t0) / 1000, grow = reduce ? 99 : t * 1.6;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0); ctx.clearRect(0, 0, W, H);
      var cx = W * (W > 900 ? 0.7 : 0.62), cy = H * 0.5, R = Math.max(W, H) * (W > 900 ? 0.52 : 0.7);
      // a river line through the rings, to hint at a city in a valley
      ctx.lineWidth = 1.2; ctx.strokeStyle = "rgba(111, 214, 255, 0.28)"; ctx.beginPath();
      for (var x = -0.1; x <= 1.1; x += 0.01) { var px = W * x, py = cy + Math.sin(x * 5.2 + 0.6) * H * 0.07 + (x - 0.5) * H * 0.16; if (x <= -0.099) ctx.moveTo(px, py); else ctx.lineTo(px, py); }
      ctx.stroke();
      for (var i = 0; i < DEC.length; i++) {
        var p = Math.max(0, Math.min(1, grow - i * 0.55)); if (p <= 0) break;
        var steps = 220, end = Math.floor(steps * p);
        ctx.beginPath();
        for (var s = 0; s <= end; s++) {
          var a = (s / steps) * Math.PI * 2, rr = radius(i, a, t) * R, X = cx + Math.cos(a) * rr, Y = cy + Math.sin(a) * rr * 0.78;
          if (s === 0) ctx.moveTo(X, Y); else ctx.lineTo(X, Y);
        }
        ctx.strokeStyle = COL[i]; ctx.globalAlpha = 0.18 + 0.5 * (1 - i / DEC.length) * 0.6 + (i === DEC.length - 1 ? 0.25 : 0); ctx.lineWidth = i === DEC.length - 1 ? 1.6 : 1.1;
        ctx.shadowColor = COL[i]; ctx.shadowBlur = 8; ctx.stroke(); ctx.shadowBlur = 0;
        // a few houses (dots) scattered along the ring once it is drawn
        if (p >= 1) {
          ctx.globalAlpha = 0.55; ctx.fillStyle = COL[i];
          for (var d = 0; d < 9 + i * 2; d++) { var aa = seed(i * 31 + d) * 6.283, r2 = (radius(i, aa, t) - seed(d + i) * 0.06) * R; ctx.fillRect(cx + Math.cos(aa) * r2 - 1, cy + Math.sin(aa) * r2 * 0.78 - 1, 2, 2); }
          ctx.globalAlpha = 0.55; ctx.fillStyle = "rgba(238, 240, 234, 0.55)"; ctx.font = "500 10px 'Geist Mono', monospace";
          var la = -0.95 + i * 0.045, lr = radius(i, la, t) * R; ctx.fillText(DEC[i], cx + Math.cos(la) * lr + 6, cy + Math.sin(la) * lr * 0.78);
        }
        ctx.globalAlpha = 1;
      }
      if (!reduce && on) raf = requestAnimationFrame(draw);
    }
    size(); draw(performance.now());
    window.addEventListener("resize", function () { size(); if (reduce || !on) draw(performance.now()); }, { passive: true });
    if ("IntersectionObserver" in window && !reduce) new IntersectionObserver(function (e) { on = e[0].isIntersecting; cancelAnimationFrame(raf); if (on) raf = requestAnimationFrame(draw); }).observe(cv);
  })();

  /* ================================================================== 01 the year-built decoder */
  // what was standard for each part of a house, by the year it was built. st: ok, check (worth a look), risk (a known
  // problem material). Years are approximate and overlap; a house may have been updated since.
  var M = "model.html#";
  var PARTS = [
    { id: "service", name: "Water service line", where: "Street to the main shut-off", tag: [586, 378], eras: [
      [1905, 1939, "Steel or copper", "check", "Older water services may be galvanized steel, which rusts inside and can hold lead from old fittings. Find out what yours is made of; the City can tell you about the public part of the line.", "water-supply", "The water service"],
      [1939, 1948, "Lead possible", "risk", "The City says lead water service lines were used in Calgary mainly in houses built from 1939 to 1947, when copper was scarce. Call 311 if you think you have one; the City runs a free yearly lead test for homes with lead lines.", "water-supply", "The water service"],
      [1948, 2026, "Copper or plastic", "ok", "Copper, and later plastic, water services last a long time. Know where the main shut-off is, and check that it turns.", "water-supply", "The water service"]] },
    { id: "supply", name: "Water pipes", where: "Inside the house", tag: [452, 304], eras: [
      [1905, 1955, "Galvanized steel", "risk", "Steel pipe rusts from the inside until the pressure drops and the threads leak. Many have been replaced; look at the pipes near the main shut-off and the water heater.", "water-supply", "The supply lines"],
      [1955, 1978, "Copper", "ok", "Copper is durable. In older runs, look for green crust at the joints and pinhole leaks.", "water-supply", "The supply lines"],
      [1978, 1998, "Poly-B possible", "risk", "Grey plastic pipe stamped PB was common in houses of this period. It tends to fail at the fittings, and insurers ask about it.", "water-supply", "The supply lines"],
      [1995, 2008, "Kitec possible", "risk", "Orange and blue flexible pipe with brass fittings was installed in some houses of this period. The fittings can corrode, and insurers ask about it.", "water-supply", "The supply lines"],
      [2000, 2026, "PEX or copper", "ok", "Flexible PEX plastic, or copper. Newer houses often have a labelled manifold near the main shut-off.", "water-supply--manifold", "A manifold"]] },
    { id: "drains", name: "Drains and vent stack", where: "Inside the house", tag: [392, 64], eras: [
      [1905, 1975, "Cast iron", "check", "Heavy cast iron drains last for decades, but rust and crack along the bottom of horizontal runs. Slow drains and a sewer smell are the clues.", "drains", "Drains and vents"],
      [1965, 2026, "Plastic (ABS)", "ok", "Black plastic drain pipe with glued joints. Keep grease and wipes out of it.", "drains", "Drains and vents"]] },
    { id: "lateral", name: "Sewer line to the street", where: "Under the yard", tag: [616, 452], eras: [
      [1905, 1980, "Clay tile", "check", "Clay pipe in short lengths, with a joint every metre or so where tree roots get in. A camera inspection shows its condition, and is worth doing before you buy.", "drains--gravity", "The sewer line"],
      [1980, 2026, "Plastic", "ok", "Plastic sewer pipe with few joints. Settling soil and roots can still cause trouble.", "drains--gravity", "The sewer line"]] },
    { id: "wiring", name: "Branch wiring", where: "In the walls and ceilings", tag: [214, 196], eras: [
      [1905, 1950, "Knob-and-tube possible", "risk", "Single wires on porcelain knobs, with no ground. Some may still be live after a partial rewire. Insurers ask about it.", "electrical--old-wiring", "Older wiring"],
      [1950, 1965, "Copper, older cable", "check", "Copper wiring, often without a ground wire on older circuits. Two-prong outlets are the clue.", "electrical--old-wiring", "Older wiring"],
      [1965, 1979, "Aluminum possible", "risk", "Aluminum branch wiring was used in many houses of this period. Its connections can loosen and overheat unless an electrician has remediated them.", "electrical--old-wiring", "Older wiring"],
      [1979, 2026, "Copper", "ok", "Copper wiring with a ground. Newer houses add arc-fault and ground-fault protection.", "electrical", "Electrical"]] },
    { id: "panel", name: "Electrical service and panel", where: "Basement wall", tag: [470, 350], eras: [
      [1905, 1960, "Fuses, small service", "check", "Fuse boxes and small services were common. Many have been replaced; insurers and lenders ask.", "electrical--old-wiring", "A small service and a fuse box"],
      [1960, 2026, "Breaker panel", "ok", "A breaker panel. Know which breaker is the main, and keep the space in front of the panel clear.", "electrical", "Electrical"]] },
    { id: "heating", name: "Heating", where: "Mechanical room", tag: [120, 318], eras: [
      [1905, 1955, "Old furnace or boiler", "check", "Many early systems were converted from coal. Old boilers and heating pipes were often wrapped in asbestos insulation: leave it alone and have it tested.", "heating--boiler", "A boiler"],
      [1955, 2000, "Furnace, chimney vented", "check", "A furnace that vents up a chimney. An original from these years is past its expected life.", "heating--furnace-mid", "A mid-efficiency furnace"],
      [2000, 2026, "High-efficiency furnace", "ok", "A condensing furnace vents through the wall in plastic pipe. Keep the vents clear of snow, and the drain line clear.", "heating", "A high-efficiency furnace"]] },
    { id: "attic", name: "Attic insulation", where: "Attic floor", tag: [214, 92], eras: [
      [1905, 1990, "Vermiculite possible", "check", "Grey-gold pebbly insulation may be vermiculite, which can contain asbestos. Have it tested before anyone disturbs it.", "hazard-hidden-materials", "Asbestos and lead"],
      [1990, 2026, "Fibreglass or cellulose", "ok", "Modern insulation. Older houses may have had more added over an original layer, so look before adding more.", "roof", "Roof and attic"]] },
    { id: "air", name: "Fresh air", where: "Mechanical room", tag: [236, 372], eras: [
      [1905, 2000, "No ventilator", "check", "Older houses relied on air leaks for fresh air. As they are sealed up, bath and kitchen fans matter more.", "ventilation--exhaust", "Exhaust fans"],
      [2000, 2026, "Ventilator likely", "check", "Newer, tighter houses usually have a heat recovery ventilator. It has to run, and its filters need cleaning.", "ventilation", "Ventilation"]] },
    { id: "tile", name: "Weeping tile", where: "Around the footing", tag: [140, 446], eras: [
      [1905, 1980, "May drain to the sewer", "check", "In some older houses the weeping tile or the downspouts drain into the sanitary sewer, which adds to a sewer backup in a storm.", "drains--backwater", "The backwater valve"],
      [1980, 2026, "Drains to a sump", "check", "Water from around the footing collects in a sump pit and is pumped out. Test the pump each spring.", "drainage", "Rain and groundwater"]] },
    { id: "radon", name: "Radon", where: "From the ground", tag: [300, 470], eras: [
      [1905, 2026, "Test for it", "check", "Any house can have high radon, old or new, and neighbours can differ. The only way to know is a long-term test in the heating season.", "radon", "Radon"]] }
  ];
  var RANK = { ok: 0, check: 1, risk: 2 };
  var ERAS = [[1905, 1945, "The early city: brick and frame houses near the centre, most since renovated in parts."], [1945, 1960, "The postwar years: bungalows on new suburban streets."], [1960, 1980, "Bungalows and split-levels, built in large numbers."], [1980, 2000, "Two-storey houses with plastic drains and better insulation."], [2000, 2026, "Tighter, more efficient houses full of equipment that needs looking after."]];
  var JUMPS = [1920, 1950, 1970, 1985, 2000, 2015];

  function partState(p, y) {
    var on = p.eras.filter(function (e) { return y >= e[0] && y < e[1] + (e[1] === 2026 ? 1 : 0); });
    if (!on.length) on = [p.eras[p.eras.length - 1]];
    var worst = on.reduce(function (a, e) { return RANK[e[3]] > RANK[a[3]] ? e : a; }, on[0]);
    // "Poly-B possible" and "Kitec possible" read as "Poly-B or Kitec possible"
    var mats = on.map(function (e) { return e[2]; }), all = mats.length > 1 && mats.every(function (m) { return / possible$/.test(m); });
    return { eras: on, st: worst[3], mat: all ? mats.map(function (m) { return m.replace(/ possible$/, ""); }).join(" or ") + " possible" : mats.join(" or ") };
  }

  // the drawing: a cut through a two-storey house on a basement, the street on the right
  function svgHouse() {
    var s = [];
    s.push('<defs><linearGradient id="decSoil" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3a332b" stop-opacity="0.55"/><stop offset="1" stop-color="#3a332b" stop-opacity="0.12"/></linearGradient>');
    s.push('<pattern id="decIns" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><line x1="0" y1="0" x2="0" y2="8" stroke="currentColor" stroke-width="2"/></pattern></defs>');
    s.push('<rect class="soil" x="0" y="300" width="820" height="220"/>');
    s.push('<line class="gr" x1="0" y1="300" x2="820" y2="300"/>');
    // street, mains
    s.push('<rect class="hs-f" x="680" y="292" width="140" height="8"/><text class="tx" x="700" y="286">STREET</text>');
    s.push('<circle class="hs" cx="760" cy="392" r="11"/><text class="tx" x="700" y="418">WATER MAIN</text>');
    s.push('<circle class="hs" cx="742" cy="446" r="14"/><text class="tx" x="690" y="482">SEWER MAIN</text>');
    // house shell
    s.push('<path class="hs-f" d="M110 404 L560 404 L560 106 L335 40 L110 106 Z"/>');
    s.push('<path class="hs" d="M110 404 L110 106 L335 40 L560 106 L560 404 Z M86 112 L335 38 L584 112 M110 300 L560 300 M110 196 L560 196 M110 106 L560 106 M96 404 L574 404"/>');
    s.push('<text class="tx" x="120" y="292">MAIN FLOOR</text><text class="tx" x="120" y="188">UPPER FLOOR</text><text class="tx" x="120" y="396">BASEMENT</text><text class="tx" x="300" y="100">ATTIC</text>');
    // fixtures as faint outlines: kitchen sink, bath tub and toilet, water heater
    s.push('<path class="hs" d="M450 262 h40 v-8 h-40 z M410 182 h40 v-14 h-40 z M470 186 h18 v-18 h-18 z"/>');
    // parts
    s.push('<g class="p" data-part="service"><path class="ln" d="M749 392 L560 386 L536 386"/><path class="fl" d="M749 392 L560 386 L536 386"/><rect class="bx" x="522" y="374" width="14" height="22" rx="2"/></g>');
    s.push('<g class="p" data-part="supply"><path class="ln" d="M529 374 L529 292 L196 292 M470 292 L470 254 M430 292 L430 168 L410 168"/><path class="fl" d="M529 374 L529 292 L196 292 M470 292 L470 254 M430 292 L430 168 L410 168"/><rect class="bx" x="182" y="330" width="28" height="64" rx="10"/></g>');
    s.push('<g class="p" data-part="drains"><path class="ln" d="M380 30 L380 398 L560 401 M410 186 L380 192 M450 262 L380 270"/><path class="fl" d="M410 186 L380 192 M450 262 L380 270 M380 120 L380 398 L560 401"/></g>');
    s.push('<g class="p" data-part="lateral"><path class="ln" d="M560 401 L730 442"/><path class="fl" d="M560 401 L730 442"/></g>');
    s.push('<g class="p" data-part="wiring"><path class="ln" d="M508 320 L508 202 L150 202 M508 202 L508 112 L150 112 M200 202 L200 262 M300 202 L300 262 M240 112 L240 172 M330 112 L330 172"/></g>');
    s.push('<g class="p" data-part="panel"><rect class="bx" x="497" y="322" width="22" height="36" rx="2"/><path class="ln" d="M680 346 L568 334 L519 334"/><rect class="bx" x="562" y="318" width="10" height="18" rx="1"/></g>');
    s.push('<g class="p" data-part="heating"><rect class="bx" x="128" y="330" width="40" height="66" rx="3"/><path class="ln" d="M148 330 L148 292 L300 292 M250 292 L250 270"/><path class="ln is-chim" d="M160 330 L160 24"/><path class="ln is-side" d="M128 352 L96 352"/></g>');
    s.push('<g class="p" data-part="attic"><rect x="112" y="96" width="446" height="10" fill="url(#decIns)" stroke="none" style="color:currentColor"/><path class="ln" d="M112 96 L558 96" stroke-width="1.5"/></g>');
    s.push('<g class="p" data-part="air"><rect class="bx" x="214" y="346" width="34" height="22" rx="3"/><path class="ln" d="M231 346 L231 300 M248 357 L104 357" stroke-dasharray="6 5"/></g>');
    s.push('<g class="p" data-part="tile"><path class="dt" d="M112 410 L558 410"/><path class="ln is-old" d="M558 410 L566 403"/><g class="is-new"><rect class="bx" x="520" y="384" width="22" height="22" rx="3"/><path class="ln" d="M531 384 L531 312 L600 312 L620 300"/></g></g>');
    s.push('<g class="p" data-part="radon"><path class="dt" d="M170 470 L170 408 M300 480 L300 408 M430 470 L430 408"/><path class="fl" d="M170 470 L170 408 M300 480 L300 408 M430 470 L430 408"/></g>');
    PARTS.forEach(function (p) { s.push('<text class="dtag" data-tag="' + p.id + '" x="' + p.tag[0] + '" y="' + p.tag[1] + '"></text>'); });
    return s.join("");
  }

  (function decoder() {
    var svg = $("decSvg"), range = $("decYear"), out = $("decYearOut"), yT = $("decYearT"), era = $("decEra"), cards = $("decCards"), jump = $("decJump");
    if (!svg || !range || !cards) return;
    svg.insertAdjacentHTML("beforeend", svgHouse());
    jump.innerHTML = JUMPS.map(function (y) { return '<button type="button" data-y="' + y + '" aria-pressed="false">' + y + "</button>"; }).join("");
    var groups = {}, tags = {};
    PARTS.forEach(function (p) { groups[p.id] = svg.querySelector('[data-part="' + p.id + '"]'); tags[p.id] = svg.querySelector('[data-tag="' + p.id + '"]'); });
    var last = -1;
    function paint(y) {
      if (y === last) return; last = y;
      out.textContent = y; yT.textContent = y; range.setAttribute("aria-valuetext", "Built in " + y);
      var e = ERAS.filter(function (x) { return y >= x[0] && y <= x[1]; })[0]; era.textContent = e ? e[2] : "";
      jump.querySelectorAll("button").forEach(function (b) { b.setAttribute("aria-pressed", String(+b.dataset.y === y)); });
      var list = PARTS.map(function (p) { return { p: p, s: partState(p, y) }; });
      list.forEach(function (x) {
        var g = groups[x.p.id], t = tags[x.p.id];
        if (g) { g.setAttribute("class", "p is-" + x.s.st); }
        if (t) { t.setAttribute("class", "dtag is-" + x.s.st); t.textContent = x.s.mat; }
      });
      // heating: a chimney before about 2000, a side-wall vent after; weeping tile: to the sewer, or to a sump
      var h = groups.heating; if (h) { h.querySelector(".is-chim").style.display = y < 2000 ? "" : "none"; h.querySelector(".is-side").style.display = y < 2000 ? "none" : ""; }
      var tl = groups.tile; if (tl) { tl.querySelector(".is-old").style.display = y < 1980 ? "" : "none"; tl.querySelector(".is-new").style.display = y < 1980 ? "none" : ""; }
      var order = list.slice().sort(function (a, b) { return RANK[b.s.st] - RANK[a.s.st]; });
      cards.innerHTML = order.map(function (x) {
        var e0 = x.s.eras, txt = e0.map(function (e) { return esc(e[4]); }).join(" "), link = e0[e0.length - 1];
        var label = { ok: "Standard", check: "Worth a look", risk: "Known problem" }[x.s.st];
        return '<li class="cg-card" data-part="' + x.p.id + '"><div class="cg-card__h"><span class="cg-chip is-' + x.s.st + '">' + label + '</span><span class="cg-card__part">' + esc(x.p.name) + "</span></div>" +
          "<strong>" + esc(x.s.mat) + "</strong><p>" + txt + '</p><a href="' + M + esc(link[5]) + '">See it in the 3D model: ' + esc(link[6]) + " →</a></li>";
      }).join("");
    }
    var queued = 0;
    range.addEventListener("input", function () { if (queued) return; queued = requestAnimationFrame(function () { queued = 0; paint(+range.value); }); });
    jump.addEventListener("click", function (e) { var b = e.target.closest("button"); if (!b) return; range.value = b.dataset.y; paint(+b.dataset.y); });
    // a card and its part light up together
    function hot(id, on) { var g = groups[id]; if (g) g.classList.toggle("is-hot", on); var c = cards.querySelector('[data-part="' + id + '"]'); if (c) c.classList.toggle("is-hot", on); }
    cards.addEventListener("pointerover", function (e) { var c = e.target.closest("[data-part]"); if (c) hot(c.dataset.part, true); });
    cards.addEventListener("pointerout", function (e) { var c = e.target.closest("[data-part]"); if (c) hot(c.dataset.part, false); });
    svg.addEventListener("pointerover", function (e) { var g = e.target.closest("[data-part]"); if (g) hot(g.dataset.part, true); });
    svg.addEventListener("pointerout", function (e) { var g = e.target.closest("[data-part]"); if (g) hot(g.dataset.part, false); });
    // links elsewhere on the page can set the year: <a href="#decoder" data-year="1972">
    document.addEventListener("click", function (e) { var a = e.target.closest("a[data-year]"); if (!a) return; range.value = a.dataset.year; paint(+a.dataset.year); });
    // the address can carry a year: calgary.html?year=1972#decoder
    var q = /[?&]year=(\d{4})/.exec(location.search), y0 = q ? Math.max(1905, Math.min(2025, +q[1])) : 1975;
    range.value = y0; paint(y0);
  })();

  /* ================================================================== 02 figures for the weather and the ground */
  var FIG = {
    chinook: function () {
      // an illustrative temperature trace: a cold week, then a warm wind lifts it within hours
      var pts = [[30, 210], [80, 214], [130, 222], [180, 230], [230, 226], [270, 232], [300, 228], [320, 150], [345, 96], [380, 92], [430, 98], [470, 104]];
      var d = pts.map(function (p, i) { return (i ? "L" : "M") + p[0] + " " + p[1]; }).join(" ");
      return '<svg viewBox="0 0 500 375"><path class="fx-soft" d="M30 80 H470 M30 150 H470 M30 220 H470 M30 290 H470"/>' +
        '<path class="fx-line" d="M140 52 Q300 6 470 46" stroke-width="10" stroke="rgba(238,240,234,0.08)"/><text class="fx-txt" x="300" y="34">CHINOOK ARCH</text>' +
        '<path class="fx-cold" d="' + d.split(" L320")[0] + '"/><path class="fx-hot fx-flow" d="M300 228 L320 150 L345 96 L380 92 L430 98 L470 104"/>' +
        '<path class="fx-line fx-dash" d="M318 230 V92"/><text class="fx-big" x="330" y="200">+20 °C</text><text class="fx-txt" x="330" y="220">IN A FEW HOURS</text>' +
        '<text class="fx-txt" x="30" y="330">A COLD WEEK</text><text class="fx-txt" x="330" y="330">A WARM WIND</text><text class="fx-txt" x="30" y="360">ILLUSTRATION</text></svg>';
    },
    hail: function () {
      var stones = ""; for (var i = 0; i < 16; i++) { var x = 40 + ((i * 97) % 420), dl = (i * 0.37) % 2, r = 3 + (i % 4); stones += '<circle cx="' + x + '" cy="-10" r="' + r + '" fill="#eaf2fa" opacity="0.85"><animate attributeName="cy" from="-10" to="' + (250 - x * 0.18) + '" dur="1.4s" begin="' + dl.toFixed(2) + 's" repeatCount="indefinite"/></circle>'; }
      var sh = ""; for (var k = 0; k < 9; k++) { var x0 = 60 + k * 44; sh += '<path class="fx-line" d="M' + x0 + " " + (262 - x0 * 0.18) + " l40 -7.2 l0 10 l-40 7.2 z" + '"/>'; }
      return '<svg viewBox="0 0 500 375">' + (reduce ? "" : stones) + '<path class="fx-line" d="M40 270 L470 192" stroke-width="2"/>' + sh +
        '<circle cx="236" cy="230" r="9" class="fx-hot"/><circle cx="330" cy="212" r="6" class="fx-hot"/><text class="fx-txt" x="250" y="262">BRUISED MAT, LOST GRANULES</text>' +
        '<path class="fx-line" d="M40 300 H470"/><circle cx="420" cy="318" r="3" fill="#c8ccd2"/><circle cx="430" cy="320" r="2" fill="#c8ccd2"/><circle cx="440" cy="317" r="2.5" fill="#c8ccd2"/><text class="fx-txt" x="300" y="345">GRANULES AT THE DOWNSPOUT</text></svg>';
    },
    cold: function () {
      return '<svg viewBox="0 0 500 375"><rect x="60" y="40" width="70" height="300" class="fx-line"/><text class="fx-txt" x="44" y="30">OUTSIDE WALL</text>' +
        '<path class="fx-cold" d="M130 190 H400" stroke-width="10" stroke="rgba(111,214,255,0.25)"/><path class="fx-cold fx-flow" d="M400 190 H130"/>' +
        '<path class="fx-hot" d="M186 176 l10 14 l-10 14 M196 176 l10 14 l-10 14"/><text class="fx-txt" x="160" y="236">ICE PLUG, PRESSURE BUILDS</text>' +
        '<path class="fx-cold" d="M20 110 l20 0 M30 100 l0 20 M23 103 l14 14 M37 103 l-14 14"/><path class="fx-cold" d="M24 260 l16 0 M32 252 l0 16 M26 254 l12 12 M38 254 l-12 12"/>' +
        '<rect x="420" y="60" width="18" height="200" rx="9" class="fx-line"/><rect x="424" y="200" width="10" height="56" rx="5" fill="#6fd6ff"/><text class="fx-big" x="380" y="300">−30 °C</text><text class="fx-txt" x="160" y="330">A PIPE IN A COLD SPOT</text></svg>';
    },
    melt: function () {
      return '<svg viewBox="0 0 500 375"><path class="fx-line" d="M120 230 V90 L230 40 L340 90 V230"/><path class="fx-line" d="M20 230 H480"/><path class="fx-line" d="M120 230 V320 H340 V230"/>' +
        '<path class="fx-cold" d="M340 96 H362 V226"/><path class="fx-cold fx-flow" d="M362 226 L470 240" /><text class="fx-txt" x="372" y="268">DOWNSPOUT LED AWAY</text>' +
        '<path class="fx-cold fx-flow" d="M60 222 L118 232"/><text class="fx-txt" x="20" y="212">SOIL SLOPES AWAY</text>' +
        '<path class="fx-line" d="M250 320 L250 350 L470 360"/><circle cx="470" cy="360" r="10" class="fx-line"/><path class="fx-hot fx-flow" d="M470 360 L250 350 L250 324"/><text class="fx-txt" x="280" y="342">SEWER BACKUP</text>' +
        '<rect x="234" y="300" width="14" height="14" class="fx-acc"/><text class="fx-txt" x="140" y="300">BACKWATER VALVE</text></svg>';
    },
    ground: function () {
      var arrows = ""; for (var y = 250; y <= 330; y += 40) arrows += '<path class="fx-acc" d="M60 ' + y + " H110 m-10 -6 l10 6 l-10 6" + '"/>';
      return '<svg viewBox="0 0 500 375"><path class="fx-line" d="M0 200 H500"/><rect x="0" y="200" width="500" height="175" fill="rgba(160,122,74,0.14)"/>' +
        '<path class="fx-line" d="M120 120 V340 H400 V120" stroke-width="2.5"/>' + arrows +
        '<path class="fx-hot" d="M260 220 l-8 22 l10 16 l-6 22 l8 18"/><text class="fx-txt" x="272" y="262">SHRINKAGE CRACK: WATCH IT</text>' +
        '<path class="fx-hot" d="M128 300 H230" stroke-dasharray="4 3"/><text class="fx-txt" x="132" y="294">HORIZONTAL: CALL AN ENGINEER</text>' +
        '<text class="fx-txt" x="16" y="232">CLAY SWELLS</text><text class="fx-txt" x="16" y="246">WHEN WET</text><path class="fx-cold fx-flow" d="M430 120 V196"/><text class="fx-txt" x="410" y="110">WATER AT THE WALL</text></svg>';
    },
    radon: function () {
      var dots = ""; for (var i = 0; i < 18; i++) { var x = 90 + (i * 53) % 320, y0 = 360 - (i * 29) % 60, dl = (i * 0.41) % 3; dots += '<circle cx="' + x + '" cy="' + y0 + '" r="2.4" fill="#d98cff"' + (reduce ? "" : '><animate attributeName="cy" from="' + y0 + '" to="' + (150 + (i % 5) * 12) + '" dur="4s" begin="' + dl.toFixed(2) + 's" repeatCount="indefinite"/><animate attributeName="opacity" values="0;1;0.9;0" dur="4s" begin="' + dl.toFixed(2) + 's" repeatCount="indefinite"/></circle>') + (reduce ? "/>" : ""); }
      return '<svg viewBox="0 0 500 375"><path class="fx-line" d="M0 120 H500"/><path class="fx-line" d="M70 120 V280 H430 V120" stroke-width="2.5"/><path class="fx-line" d="M70 280 H430" stroke-width="5" stroke="rgba(238,240,234,0.18)"/>' +
        '<path class="fx-hot" d="M200 278 l6 4 l6 -4 M300 278 l4 4"/>' + dots + '<text class="fx-txt" x="90" y="200">SOIL GAS IN THROUGH CRACKS AND GAPS</text><text class="fx-txt" x="160" y="350">URANIUM IN SOIL AND ROCK</text></svg>';
    },
    smoke: function () {
      var puffs = ""; for (var i = 0; i < 14; i++) { var x = 20 + (i * 61) % 140, y = 60 + (i * 37) % 240, r = 10 + (i % 4) * 5; puffs += '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="#a8b0ba" opacity="0.13"' + (reduce ? "/>" : '><animate attributeName="cx" values="' + x + ";" + (x + 30) + ";" + x + '" dur="' + (6 + (i % 3)) + 's" repeatCount="indefinite"/></circle>'); }
      return '<svg viewBox="0 0 500 375">' + puffs + '<path class="fx-line" d="M180 330 V120 L320 50 L460 120 V330 Z"/><rect x="250" y="200" width="70" height="70" class="fx-acc"/><path class="fx-acc fx-flow" d="M285 200 V160 M265 182 L240 160 M305 182 L330 160"/>' +
        '<text class="fx-txt" x="236" y="290">CLEAN-AIR ROOM</text><text class="fx-txt" x="20" y="350">SMOKE OUTSIDE</text><text class="fx-txt" x="330" y="350">WINDOWS SHUT</text></svg>';
    }
  };
  document.querySelectorAll(".cg-force__fig[data-fig]").forEach(function (el) { var f = FIG[el.dataset.fig]; if (f) el.innerHTML = f(); });

  /* ================================================================== 04 a Calgary year */
  var MONTHS = [
    ["Jan", "Deep cold", "#6fd6ff", "The coldest stretch of the year. The house depends on its furnace, its vents and its pipes all at once.", [["Clear snow and frost from furnace and water heater vents after every storm", "heating"], ["In a cold snap, open cabinet doors under sinks on outside walls", "water-supply--frozen"], ["Watch for frost on window glass, and lower the humidity if it builds up", "ventilation--air-quality"], ["Test smoke and carbon monoxide alarms", "fire-safety"]]],
    ["Feb", "Chinook thaws", "#8fd8ff", "Warm winds can melt roof snow and attic frost in a few hours, then the cold returns.", [["After a chinook, look for drips or stains on top-floor ceilings", "hazard-attic-rain"], ["Pull snow off the lower roof with a roof rake, from the ground", "hazard-ice-dams"], ["Keep downspout outlets clear of ice so meltwater can get away", "drainage"], ["Change or check the furnace filter", "heating"]]],
    ["Mar", "Spring snow", "#b8e2f2", "Spring storms can bring heavy, wet snow, and the melt is not far behind.", [["Shovel snow away from the foundation before it melts", "drainage--wet-basement"], ["Make sure the sump pit is clear and the pump runs", "drainage"], ["Book the air conditioner check before the busy season", "cooling"]]],
    ["Apr", "Spring melt", "#58b7ff", "Snowmelt and the first rains test the drainage around the house.", [["Extend every downspout well away from the foundation", "drainage"], ["Check the soil slopes away from the house on every side", "drainage"], ["Test the sump pump by pouring water into the pit", "drainage"], ["Look for new cracks or damp spots on basement walls", "drainage--wet-basement"]]],
    ["May", "Spring check", "#7df9c0", "The house has come through the winter. Look for what it left behind.", [["Clean the eavestroughs and downspouts", "drainage"], ["Look over the roof from the ground for winter damage", "roof--roof-layers"], ["Clean the ventilator filters", "ventilation"], ["Check the backwater valve flap moves freely", "drains--backwater"]]],
    ["Jun", "Storm season", "#c6f24e", "Summer thunderstorms can bring hail and sudden heavy rain.", [["Know where the main water shut-off and the electrical panel are", "guide-emergency"], ["Keep valuables up off the basement floor", "hazard-basement-flood"], ["After hail, photograph damage from the ground, with the date", "hazard-hail"], ["Check your insurance for sewer backup and overland flood", "hazard-sewer-backup"]]],
    ["Jul", "Heat and smoke", "#ffd84d", "Hot spells and, some summers, wildfire smoke.", [["Change the furnace filter; the air conditioner uses it too", "cooling"], ["Keep the outdoor unit clear of grass, leaves and stored things", "cooling"], ["Plan a clean-air room for smoky days", "ventilation--air-quality"]]],
    ["Aug", "Late summer", "#ffb347", "The last easy weeks for outside work.", [["Check caulking and weatherstripping before the cold", "envelope"], ["Look at the deck, steps and railings for rot and loose parts", "structure"], ["Clean the dryer vent", "fire-safety"]]],
    ["Sep", "Autumn prep", "#ff9142", "Get the heating ready before you need it.", [["Have the furnace or boiler serviced", "heating"], ["Have a wood-burning chimney swept and inspected", "luxury--fireplace"], ["Clean the eavestroughs after the leaves fall", "drainage"]]],
    ["Oct", "First frost", "#ff6a3d", "The first hard frost can arrive early.", [["Disconnect hoses and drain outdoor taps", "water-supply"], ["Start a long-term radon test for the heating season", "radon"], ["Set the humidifier for winter", "ventilation--air-quality"]]],
    ["Nov", "Winter ready", "#c98cff", "Snow arrives to stay.", [["Check the attic hatch is sealed and insulated", "roof"], ["Keep vents clear as the snow piles up", "heating"], ["Know how to shut off the water before you go away", "guide-going-away"]]],
    ["Dec", "Holidays", "#9fb0ff", "Lights, guests and travel.", [["Do not overload circuits or power bars with lights", "electrical"], ["If you travel, leave the heat at 15 °C or more and arrange a check", "guide-going-away"], ["Test smoke and carbon monoxide alarms", "fire-safety"]]]
  ];
  (function year() {
    var box = $("cgYear"); if (!box) return;
    var m0 = new Date().getMonth();
    box.innerHTML = '<div class="cg-year__months" role="tablist" aria-label="Month">' + MONTHS.map(function (m, i) { return '<button type="button" role="tab" id="cgm' + i + '" aria-controls="cgYearPanel" aria-selected="' + (i === m0) + '" tabindex="' + (i === m0 ? 0 : -1) + '" style="--c:' + m[2] + '">' + m[0] + "<i></i></button>"; }).join("") + '</div><div class="cg-year__panel" id="cgYearPanel" role="tabpanel" tabindex="0"></div>';
    var panel = $("cgYearPanel");
    function show(i) {
      var m = MONTHS[i];
      box.querySelectorAll("[role=tab]").forEach(function (b, k) { b.setAttribute("aria-selected", String(k === i)); b.tabIndex = k === i ? 0 : -1; });
      panel.setAttribute("aria-labelledby", "cgm" + i);
      panel.innerHTML = '<div><p class="eyebrow"><span class="code">' + m[0] + "</span></p><h3>" + esc(m[1]) + "</h3><p>" + esc(m[3]) + "</p></div><ul>" + m[4].map(function (t) { return "<li><span>" + esc(t[0]) + '</span><a href="' + M + esc(t[1]) + '">See it →</a></li>'; }).join("") + "</ul>";
    }
    box.addEventListener("click", function (e) { var b = e.target.closest("[role=tab]"); if (b) show(+b.id.slice(3)); });
    box.addEventListener("keydown", function (e) {
      var b = e.target.closest("[role=tab]"); if (!b) return; var i = +b.id.slice(3), n = e.key === "ArrowRight" ? i + 1 : e.key === "ArrowLeft" ? i - 1 : null;
      if (n == null) return; e.preventDefault(); n = (n + 12) % 12; show(n); $("cgm" + n).focus();
    });
    show(m0);
  })();

  /* ================================================================== reveal on scroll */
  if ("IntersectionObserver" in window && !reduce) {
    var io = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add("is-in"); io.unobserve(e.target); } }); }, { rootMargin: "0px 0px -8% 0px" });
    document.querySelectorAll(".cg-force, .cg-mat, .cg-dec__app, .cg-era, .cg-rule").forEach(function (el) { el.setAttribute("data-reveal", ""); io.observe(el); });
  }
})();
