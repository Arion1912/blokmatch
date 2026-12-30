import test from "node:test";
import assert from "node:assert/strict";
import { LEVELS, getCourseSuggestions, getFields, getYears } from "../js/logic/study-options.js";

function ids(options) {
  return options.map((option) => option.id);
}

test("there are 8 levels, each with years and fields", () => {
  assert.equal(LEVELS.length, 8);
  for (const { id } of LEVELS) {
    assert.ok(getYears(id).length > 0, id);
    assert.ok(getFields(id).length > 0, id);
  }
});

test("the years depend on the level", () => {
  const expected = {
    secondary: ["grade-3", "year-7"],
    "associate-degree": ["year-1", "year-2", "graduation"],
    "professional-bachelor": ["year-1", "year-2", "year-3", "graduation"],
    "academic-bachelor": ["year-1", "year-2", "year-3", "graduation"],
    bridging: ["year-1", "year-2"],
    master: ["year-1", "year-2", "year-3", "graduation"],
    advanced: ["year-1", "year-2", "graduation"],
    adult: ["year-1", "year-2", "year-3"],
  };
  for (const [level, years] of Object.entries(expected)) {
    assert.deepEqual(ids(getYears(level)), years, level);
  }
});

test("secondary education has 8 domains plus cross-domain, the rest 14 groups", () => {
  assert.equal(getFields("secondary").length, 9);
  assert.equal(getFields("master").length, 14);
  assert.ok(!ids(getFields("secondary")).includes("it"));
  assert.ok(!ids(getFields("master")).includes("so-stem"));
});

test("every field has course suggestions, without doubles", () => {
  for (const field of [...getFields("secondary"), ...getFields("master")]) {
    const suggestions = getCourseSuggestions(field.id);
    assert.ok(suggestions.length > 0, field.id);
    assert.equal(new Set(suggestions).size, suggestions.length, field.id);
  }
});

test("an unknown or empty choice gives empty lists", () => {
  for (const id of ["", "unknown"]) {
    assert.deepEqual(getYears(id), []);
    assert.deepEqual(getFields(id), []);
    assert.deepEqual(getCourseSuggestions(id), []);
  }
});
