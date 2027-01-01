import test from "node:test";
import assert from "node:assert/strict";
import { entry, previewRequest } from "../public/assets/inspection-routing.mjs";

for (const [source, service, addons] of [
  ["condoinspections.ca", "condo", []],
  ["homecheckup.ca", "checkup", []],
  ["sewerscope.ca", "home", ["sewer"]],
  ["electricalinspections.ca", "home", ["electrical"]],
]) {
  test("editable referral defaults for " + source, () => {
    const expected = { source, service, addons };
    assert.deepEqual(entry("?source=" + source, "https://homecheckup.ca"), expected);
    assert.deepEqual(entry("?utm_source=WWW." + source.toUpperCase(), ""), expected);
    assert.deepEqual(entry("", "https://www." + source + "/path"), expected);
  });
}

test("unknown origins cannot set a destination", () => {
  for (const ref of ["", "invalid", "https://sewerscope.ca.example.org", "https://example.org/?a=sewerscope.ca"]) {
    assert.deepEqual(entry("?source=constructor", ref), { source: "hause.ca", service: "home", addons: [] });
  }
});

test("only the current selections route and duplicates are ignored", () => {
  const data = new FormData();
  for (const [key, value] of Object.entries({
    service: "condo", city: " Calgary ", name: " Alex ", email: "alex@example.com", timing: "This week",
  })) data.set(key, value);
  for (const id of ["electrical", "electrical", "radon", "asbestos", "other"]) data.append("addon", id);
  const request = previewRequest("sewerscope.ca", data);
  assert.equal(request.source, "sewerscope.ca");
  assert.equal(request.name, "Alex");
  assert.equal(request.city, "Calgary");
  assert.deepEqual(request.routes, ["Condo inspection", "Electrical inspection", "Radon testing", "Asbestos testing"]);
  data.delete("addon");
  assert.deepEqual(previewRequest("sewerscope.ca", data).routes, ["Condo inspection"]);
  data.append("addon", "sewer");
  assert.deepEqual(previewRequest("", data).routes, ["Condo inspection", "Sewer scope"]);
});
