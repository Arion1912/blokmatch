import test from "node:test";
import assert from "node:assert/strict";
import { getNextStep, isStepDone } from "../js/logic/profile-steps.js";

const empty = { studies: null, preferences: null, location: null };

test("the next step is the first one that is still empty", () => {
  assert.equal(getNextStep(null), "account");
  assert.equal(getNextStep(empty), "studies");
  assert.equal(getNextStep({ ...empty, studies: {} }), "preferences");
  assert.equal(getNextStep({ ...empty, studies: {}, preferences: {} }), "location");
});

test("a skipped step comes back", () => {
  assert.equal(getNextStep({ studies: null, preferences: {}, location: {} }), "studies");
});

test("a complete profile has no next step", () => {
  assert.equal(getNextStep({ studies: {}, preferences: {}, location: {} }), null);
});

test("a step is done when it is saved", () => {
  assert.equal(isStepDone(null, "account"), false);
  assert.equal(isStepDone(empty, "account"), true);
  assert.equal(isStepDone(empty, "studies"), false);
});
