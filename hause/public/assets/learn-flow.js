(function () {
  "use strict";
  const $ = (id) => document.getElementById(id);
  const KEY = "hause.plan.basement-water";

  const slope = $("slope"), extend = $("extend");
  function paintGrade() {
    if (!slope || !extend) return;
    const s = Number(slope.value), e = Number(extend.value);
    $("slopeOut").textContent = s + "%";
    $("extendOut").textContent = e + " m";
    const soil = $("gradeSoil");
    if (soil) soil.style.transform = "skewY(" + (-s * 0.6) + "deg)";
    const drop = $("gradeDrop");
    if (drop) {
      drop.style.left = (e >= 2 ? 62 : 38 + e * 8) + "%";
      drop.style.bottom = (s >= 5 ? 18 : 36) + "%";
    }
    const away = s >= 5 && e >= 2;
    const mixed = s >= 2 && e >= 1;
    $("gradeReadout").textContent = away
      ? "Water is running away from the wall. This is the target: about 5–10% slope and a 2 m downspout discharge."
      : mixed
        ? "Some water still reaches the wall. Increase the slope and extend the downspout to about 2 m."
        : "Water is running toward the wall. A short downspout or reverse slope is a common cause of basement damp.";
  }
  if (slope) slope.addEventListener("input", paintGrade);
  if (extend) extend.addEventListener("input", paintGrade);
  paintGrade();

  const narrateBtn = $("narrateBtn");
  let audio = null;
  let narrating = false;
  if (narrateBtn) narrateBtn.addEventListener("click", () => {
    const wrap = narrateBtn.closest("[data-audio-src]");
    const src = wrap && wrap.getAttribute("data-audio-src");
    const text = ($("narrateText") || {}).textContent || "";
    const status = $("narrateStatus");
    if (narrating || audio) {
      if (audio) { audio.pause(); audio = null; }
      if (window.speechSynthesis) window.speechSynthesis.cancel();
      narrating = false;
      if (status) status.textContent = "Stopped";
      narrateBtn.textContent = "Play narration";
      return;
    }
    const playVoice = () => {
      if (!window.speechSynthesis) { if (status) status.textContent = "Narration text is below."; return; }
      const u = new SpeechSynthesisUtterance(text);
      u.rate = 0.95;
      narrating = true;
      window.speechSynthesis.speak(u);
      narrateBtn.textContent = "Stop narration";
      if (status) status.textContent = "Playing browser voice · ready for an ElevenLabs clip";
      u.onend = () => { narrating = false; if (status) status.textContent = "Finished"; narrateBtn.textContent = "Play narration"; };
    };
    if (!src || wrap.getAttribute("data-audio-ready") !== "true") { playVoice(); return; }
    audio = new Audio(src);
    audio.play().then(() => {
      narrating = true;
      narrateBtn.textContent = "Stop narration";
      if (status) status.textContent = "Playing recorded narration";
      audio.onended = () => { narrating = false; if (status) status.textContent = "Finished"; narrateBtn.textContent = "Play narration"; audio = null; };
    }).catch(() => { audio = null; playVoice(); });
  });

  const quiz = $("quizForm");
  if (quiz) quiz.addEventListener("submit", (e) => {
    e.preventDefault();
    const data = new FormData(quiz);
    let n = 0;
    if (data.get("q1") === "away") n++;
    if (data.get("q2") === "2m") n++;
    if (data.get("q3") === "safe") n++;
    $("quizOut").textContent = n === 3 ? "All three are right. Save the action plan next." : n + " of 3. Recheck the slope, the 2 m downspout, and electrical safety.";
  });

  const save = $("savePlan"), printBtn = $("printPlan"), status = $("planStatus");
  if (save) save.addEventListener("click", () => {
    const items = Array.from(document.querySelectorAll("#planList li")).map((li) => li.textContent);
    try { localStorage.setItem(KEY, JSON.stringify({ savedAt: new Date().toISOString(), items })); } catch (err) { /* blocked */ }
    if (status) status.textContent = "Action plan saved on this device.";
  });
  if (printBtn) printBtn.addEventListener("click", () => window.print());
  try {
    const saved = JSON.parse(localStorage.getItem(KEY) || "null");
    if (saved && status) status.textContent = "A saved action plan is already on this device.";
  } catch (err) { /* ignore */ }
})();
