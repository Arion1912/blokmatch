import test from "node:test";
import assert from "node:assert/strict";
import { findPreferenceErrors, getDifficultyLabel, isGoodLevel } from "../js/logic/preference-rules.js";

const neutralHabits = {
  music: "neutral",
  talking: "neutral",
  jokes: "neutral",
  "background-noise": "neutral",
  snacks: "neutral",
  breaks: "neutral",
  outdoors: "neutral",
  calls: "neutral",
};

// Valid preferences. Each test changes only the field it is about.
function preferences(changes = {}) {
  return {
    languages: { dutch: "fluent", french: "little", english: "medium" },
    goal: "study-together",
    difficulties: ["procrastination"],
    habits: neutralHabits,
    contact: "text",
    moments: ["monday-evening"],
    bio: "",
    ...changes,
  };
}

function assertValid(changes) {
  assert.deepEqual(findPreferenceErrors(preferences(changes)), {});
}

function assertOnlyError(field, changes) {
  assert.deepEqual(Object.keys(findPreferenceErrors(preferences(changes))), [field]);
}

test("complete preferences have no errors", () => {
  assertValid({});
});

test("languages: one at medium is enough, only low or none is not", () => {
  assertValid({ languages: { dutch: "none", french: "none", english: "medium" } });
  assertOnlyError("languages", { languages: { dutch: "little", french: "little", english: "little" } });
  assertOnlyError("languages", { languages: { dutch: "none", french: "none", english: "none" } });
});

test("languages: a missing or unknown level is refused", () => {
  assertOnlyError("languages", { languages: { dutch: "good" } });
  assertOnlyError("languages", { languages: { dutch: "good", french: "none", english: "native" } });
});

test("a good level is medium or high", () => {
  assert.deepEqual(["none", "little", "medium", "good", "fluent"].map(isGoodLevel), [false, false, true, true, true]);
});

test("goal and contact must be chosen", () => {
  assertOnlyError("goal", { goal: "" });
  assertOnlyError("contact", { contact: "" });
});

test("difficulties: 0 and 5 are allowed, 6 are not", () => {
  const five = ["procrastination", "concentration", "planning", "motivation", "exam-stress"];
  assertValid({ difficulties: [] });
  assertValid({ difficulties: five });
  assertOnlyError("difficulties", { difficulties: [...five, "understanding"] });
});

test("typed difficulties: 2 and 60 characters are allowed, 1 and 61 are not", () => {
  assertValid({ difficulties: ["a".repeat(2)] });
  assertValid({ difficulties: ["a".repeat(60)] });
  assertOnlyError("difficulties", { difficulties: ["a"] });
  assertOnlyError("difficulties", { difficulties: ["a".repeat(61)] });
});

test("a typed difficulty that is also a fixed choice counts as a double", () => {
  assertOnlyError("difficulties", { difficulties: ["exam-stress", " exam STRESS "] });
});

test("a difficulty shows its label, or the typed text", () => {
  assert.equal(getDifficultyLabel("exam-stress"), "Exam stress");
  assert.equal(getDifficultyLabel("Reading long texts"), "Reading long texts");
});

test("every habit needs a known answer", () => {
  assertValid({ habits: { ...neutralHabits, music: "need", talking: "bothers" } });
  assertOnlyError("habits", { habits: { ...neutralHabits, music: "love" } });
  assertOnlyError("habits", { habits: { music: "need" } });
});

test("moments: 1 is enough, 0 or an unknown moment is not", () => {
  assertValid({ moments: ["sunday-morning"] });
  assertOnlyError("moments", { moments: [] });
  assertOnlyError("moments", { moments: ["monday-night"] });
});

test("bio: 200 characters are allowed, 201 are not", () => {
  assertValid({ bio: "a".repeat(200) });
  assertOnlyError("bio", { bio: "a".repeat(201) });
});
