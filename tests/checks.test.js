import test from "node:test";
import assert from "node:assert/strict";
import { getLabel, hasDoubles, isSameText } from "../js/logic/checks.js";

test("texts are compared without capitals and outer spaces", () => {
  assert.equal(isSameText("Databases", " databases "), true);
  assert.equal(isSameText("Databases", "Database"), false);
});

test("a value shows the label of its choice, or the typed text", () => {
  const options = [{ id: "exam-stress", label: "Exam stress" }];
  assert.equal(getLabel(options, "exam-stress"), "Exam stress");
  assert.equal(getLabel(options, "Reading long texts"), "Reading long texts");
});

test("doubles are found anywhere in the list", () => {
  assert.equal(hasDoubles([]), false);
  assert.equal(hasDoubles(["Databases", "Statistics"]), false);
  assert.equal(hasDoubles(["Databases", "Statistics", " databases "]), true);
});
