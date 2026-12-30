import test from "node:test";
import assert from "node:assert/strict";
import { hasDoubles, isSameText } from "../js/logic/checks.js";

test("texts are compared without capitals and outer spaces", () => {
  assert.equal(isSameText("Databases", " databases "), true);
  assert.equal(isSameText("Databases", "Database"), false);
});

test("doubles are found anywhere in the list", () => {
  assert.equal(hasDoubles([]), false);
  assert.equal(hasDoubles(["Databases", "Statistics"]), false);
  assert.equal(hasDoubles(["Databases", "Statistics", " databases "]), true);
});
