// These keys are internal review destinations. No external addresses or delivery.
export const inspections = {
  home: "Home inspection",
  condo: "Condo inspection",
  checkup: "Home checkup",
};
export const extras = {
  sewer: "Sewer scope",
  electrical: "Electrical inspection",
  radon: "Radon testing",
  asbestos: "Asbestos testing",
};
const feeders = new Map([
  ["condoinspections.ca", ["condo"]],
  ["homecheckup.ca", ["checkup"]],
  ["sewerscope.ca", ["home", "sewer"]],
  ["electricalinspections.ca", ["home", "electrical"]],
]);

export function entry(search, referrer) {
  const query = new URLSearchParams(search);
  let host = "";
  try {
    const url = new URL(referrer);
    if (["http:", "https:"].includes(url.protocol)) host = url.hostname;
  } catch { /* No referring page. */ }
  for (const candidate of [query.get("source"), query.get("utm_source"), host]) {
    const source = candidate?.trim().toLowerCase().replace(/^www\./, "");
    if (!feeders.has(source)) continue;
    const [service, extra] = feeders.get(source);
    return { source, service, addons: extra ? [extra] : [] };
  }
  return { source: "hause.ca", service: "home", addons: [] };
}

export function previewRequest(source, data) {
  const service = data.get("service");
  if (!Object.hasOwn(inspections, service)) throw new Error("Unknown inspection");
  const addons = Object.keys(extras).filter(key => data.getAll("addon").includes(key));
  return {
    source: feeders.has(source) ? source : "hause.ca",
    service, addons,
    city: data.get("city").trim(),
    timing: data.get("timing"),
    name: data.get("name").trim(),
    email: data.get("email").trim(),
    routes: [inspections[service], ...addons.map(key => extras[key])],
  };
}
