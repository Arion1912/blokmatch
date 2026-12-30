import test from "node:test";
import assert from "node:assert/strict";
import { upgradeProfile } from "../js/logic/older-profile.js";

test("missing parts become null, and the age counts as confirmed", () => {
  assert.deepEqual(upgradeProfile({ username: "noor" }), {
    username: "noor",
    studies: null,
    preferences: null,
    isAdult: true,
  });
});

test("a value that is already there stays", () => {
  assert.equal(upgradeProfile({ isAdult: false }).isAdult, false);
});
