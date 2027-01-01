import { entry, inspections, extras, previewRequest } from "./inspection-routing.mjs";

const start = entry(location.search, document.referrer);
const form = document.querySelector("form");
const steps = [...form.querySelectorAll("section")];
const review = document.querySelector("#review");
let step = 0;

function choices(container, options, name, selected) {
  for (const [key, title] of Object.entries(options)) {
    const label = document.createElement("label");
    const input = document.createElement("input");
    input.type = name === "service" ? "radio" : "checkbox";
    input.name = name;
    input.value = key;
    input.defaultChecked = selected.includes(key);
    label.append(input, title);
    container.append(label);
  }
}

function show(index, focus = true) {
  step = index;
  steps.forEach((section, i) => {
    section.hidden = i !== index;
    section.querySelectorAll("input,select,button").forEach(control => { control.disabled = section.hidden; });
  });
  document.querySelectorAll(".progress span").forEach((bar, i) => bar.classList.toggle("active", i <= step));
  if (focus) steps[index].querySelector("h2").focus();
}

function summarize(request) {
  review.replaceChildren();
  for (const [label, value] of [
    ["Inspection", request.routes[0]],
    ["Additional teams", request.routes.slice(1).join(", ") || "None"],
    ["Location", request.city],
    ["Timing", request.timing],
    ["Contact", request.name],
    ["Email", request.email],
    ["Source", request.source],
  ]) {
    const term = document.createElement("dt");
    const detail = document.createElement("dd");
    term.textContent = label;
    detail.textContent = value;
    review.append(term, detail);
  }
}

document.querySelector("#source").textContent = start.source;
choices(document.querySelector("#services"), inspections, "service", [start.service]);
choices(document.querySelector("#extras"), extras, "addon", start.addons);
form.addEventListener("submit", event => {
  event.preventDefault();
  if (step === 2) return;
  // Include both stages in the local snapshot, validating only the active one.
  form.querySelectorAll("input,select").forEach(control => { control.disabled = false; });
  const request = previewRequest(start.source, new FormData(form));
  if (step === 0) document.querySelector("#selection").textContent = request.routes.join(" · ");
  else summarize(request);
  show(step + 1);
});
form.querySelectorAll("[data-back]").forEach(button => button.addEventListener("click", () => show(step - 1)));
form.addEventListener("reset", () => {
  review.replaceChildren();
  show(0);
});
form.hidden = false;
show(0, false);
