import test from "node:test";
import assert from "node:assert/strict";
import { upgradeProfile } from "../js/logic/older-profile.js";

test("missing parts become null, and the age counts as confirmed", () => {
  assert.deepEqual(upgradeProfile({ username: "noor" }), {
    username: "noor",
    studies: null,
    preferences: null,
    location: null,
    isAdult: true,
  });
});

test("a value that is already there stays", () => {
  assert.equal(upgradeProfile({ isAdult: false }).isAdult, false);
});

test("old language levels change, and the other preferences stay", () => {
  const languages = { dutch: "high", french: "low", english: "medium" };
  const { preferences } = upgradeProfile({ preferences: { languages, bio: "Hi" } });
  assert.deepEqual(preferences, {
    languages: { dutch: "good", french: "little", english: "medium" },
    bio: "Hi",
  });
});

test("new language levels do not change", () => {
  const languages = { dutch: "fluent", french: "none", english: "good" };
  assert.deepEqual(upgradeProfile({ preferences: { languages } }).preferences.languages, languages);
});
