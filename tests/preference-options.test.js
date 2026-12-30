import test from "node:test";
import assert from "node:assert/strict";
import { HABITS, LANGUAGES, MOMENT_IDS, SILENCE_HABITS } from "../js/logic/preference-options.js";

test("there are 3 languages and 8 habits", () => {
  assert.equal(LANGUAGES.length, 3);
  assert.equal(HABITS.length, 8);
});

test("a week has 21 different study moments", () => {
  assert.equal(new Set(MOMENT_IDS).size, 21);
  assert.equal(MOMENT_IDS[0], "monday-morning");
  assert.equal(MOMENT_IDS[20], "sunday-evening");
});

test("silence is about three habits that exist", () => {
  assert.deepEqual(SILENCE_HABITS, ["music", "talking", "background-noise"]);
  const habitIds = HABITS.map((habit) => habit.id);
  assert.ok(SILENCE_HABITS.every((id) => habitIds.includes(id)));
});
