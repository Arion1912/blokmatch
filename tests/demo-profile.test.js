import test from "node:test";
import assert from "node:assert/strict";
import { demoProfile } from "../js/demo-profile.js";
import { findAccountErrors } from "../js/logic/account-rules.js";
import { findLocationErrors } from "../js/logic/location-rules.js";
import { findPreferenceErrors } from "../js/logic/preference-rules.js";
import { findStudyErrors } from "../js/logic/study-rules.js";

test("the demo profile follows all rules", () => {
  assert.deepEqual(findAccountErrors(demoProfile), {});
  assert.deepEqual(findStudyErrors(demoProfile.studies), {});
  assert.deepEqual(findPreferenceErrors(demoProfile.preferences), {});
  assert.deepEqual(findLocationErrors(demoProfile.location), {});
});
