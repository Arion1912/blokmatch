import test from "node:test";
import assert from "node:assert/strict";
import {
  findCourseErrors,
  findKnowledgeErrors,
  findStudyErrors,
  isSameCourse,
  parseChapters,
} from "../js/logic/study-rules.js";

function course(changes = {}) {
  return { name: "Databases", needsHelp: true, chapters: { from: 1, to: 4 }, ...changes };
}

function topic(changes = {}) {
  return { title: "Web Development", description: "", level: "high", ...changes };
}

function studies(changes = {}) {
  return {
    level: "professional-bachelor",
    year: "year-2",
    field: "it",
    school: "Example College",
    campus: "Brussels",
    programme: "Applied Computer Science",
    courses: [course()],
    knowledge: [],
    ...changes,
  };
}

// Makes a number of courses with different names.
function courses(count) {
  return Array.from({ length: count }, (_, index) => course({ name: `Course ${index + 1}` }));
}

function wrongFields(errors) {
  return Object.keys(errors);
}

test("complete studies have no errors", () => {
  assert.deepEqual(findStudyErrors(studies()), {});
  assert.deepEqual(findStudyErrors(studies({ knowledge: [topic()] })), {});
});

test("the year must fit the level", () => {
  assert.deepEqual(wrongFields(findStudyErrors(studies({ year: "year-7" }))), ["year"]);
  assert.deepEqual(wrongFields(findStudyErrors(studies({ year: "" }))), ["year"]);
});

test("the field must fit the level", () => {
  assert.deepEqual(wrongFields(findStudyErrors(studies({ field: "so-stem" }))), ["field"]);
  const secondary = { level: "secondary", year: "grade-3", field: "so-stem" };
  assert.deepEqual(findStudyErrors(studies(secondary)), {});
});

test("without a level, the year and the field are wrong too", () => {
  assert.deepEqual(wrongFields(findStudyErrors(studies({ level: "" }))), ["level", "year", "field"]);
});

test("school, campus and programme: 1 and 80 characters are allowed, empty and 81 are not", () => {
  for (const field of ["school", "campus", "programme"]) {
    assert.deepEqual(wrongFields(findStudyErrors(studies({ [field]: "" }))), [field]);
    assert.deepEqual(wrongFields(findStudyErrors(studies({ [field]: "   " }))), [field]);
    assert.deepEqual(findStudyErrors(studies({ [field]: "a" })), {});
    assert.deepEqual(findStudyErrors(studies({ [field]: "a".repeat(80) })), {});
    assert.deepEqual(wrongFields(findStudyErrors(studies({ [field]: "a".repeat(81) }))), [field]);
  }
});

test("courses: 1 and 8 are allowed, 0 and 9 are not", () => {
  assert.deepEqual(wrongFields(findStudyErrors(studies({ courses: [] }))), ["courses"]);
  assert.deepEqual(findStudyErrors(studies({ courses: courses(1) })), {});
  assert.deepEqual(findStudyErrors(studies({ courses: courses(8) })), {});
  assert.deepEqual(wrongFields(findStudyErrors(studies({ courses: courses(9) }))), ["courses"]);
});

test("the same course twice is refused, also with other capitals and spaces", () => {
  const twice = [course({ name: "Databases" }), course({ name: " databases " })];
  assert.match(findStudyErrors(studies({ courses: twice })).courses, /twice/);
});

test("one wrong course or topic makes the list wrong", () => {
  assert.deepEqual(wrongFields(findStudyErrors(studies({ courses: [course({ name: "" })] }))), ["courses"]);
  assert.deepEqual(wrongFields(findStudyErrors(studies({ knowledge: [topic({ level: "" })] }))), ["knowledge"]);
});

test("knowledge: 0 and 8 topics are allowed, 9 are not", () => {
  assert.deepEqual(findStudyErrors(studies({ knowledge: [] })), {});
  assert.deepEqual(findStudyErrors(studies({ knowledge: Array(8).fill(topic()) })), {});
  assert.deepEqual(wrongFields(findStudyErrors(studies({ knowledge: Array(9).fill(topic()) }))), ["knowledge"]);
});

test("course names and topic titles: 2 and 60 characters are allowed, 1 and 61 are not", () => {
  for (const length of [2, 60]) {
    assert.deepEqual(findCourseErrors(course({ name: "a".repeat(length) })), {});
    assert.deepEqual(findKnowledgeErrors(topic({ title: "a".repeat(length) })), {});
  }
  for (const length of [1, 61]) {
    assert.deepEqual(wrongFields(findCourseErrors(course({ name: "a".repeat(length) }))), ["name"]);
    assert.deepEqual(wrongFields(findKnowledgeErrors(topic({ title: "a".repeat(length) }))), ["title"]);
  }
});

test("a name with only spaces is refused", () => {
  assert.deepEqual(wrongFields(findCourseErrors(course({ name: "    " }))), ["name"]);
});

test("needs help is yes or no", () => {
  assert.deepEqual(findCourseErrors(course({ needsHelp: false })), {});
  assert.deepEqual(wrongFields(findCourseErrors(course({ needsHelp: null }))), ["needsHelp"]);
});

test("chapters: 1 to 50, the same chapter twice, or nothing", () => {
  for (const chapters of [{ from: 1, to: 50 }, { from: 3, to: 3 }, null]) {
    assert.deepEqual(findCourseErrors(course({ chapters })), {});
  }
});

test("chapters: 0, 51, a wrong order, decimals and half filled in are refused", () => {
  const wrong = [
    { from: 0, to: 4 },
    { from: 1, to: 51 },
    { from: 4, to: 3 },
    { from: 1.5, to: 3 },
    { from: 1, to: NaN },
  ];
  for (const chapters of wrong) {
    assert.deepEqual(wrongFields(findCourseErrors(course({ chapters }))), ["chapters"]);
  }
});

test("description: 300 characters are allowed, 301 are not", () => {
  assert.deepEqual(findKnowledgeErrors(topic({ description: "a".repeat(300) })), {});
  assert.deepEqual(wrongFields(findKnowledgeErrors(topic({ description: "a".repeat(301) }))), ["description"]);
});

test("the knowledge level is low, medium or high", () => {
  for (const level of ["low", "medium", "high"]) {
    assert.deepEqual(findKnowledgeErrors(topic({ level })), {});
  }
  assert.deepEqual(wrongFields(findKnowledgeErrors(topic({ level: "expert" }))), ["level"]);
});

test("the text of the chapter fields becomes numbers", () => {
  assert.equal(parseChapters("", " "), null);
  assert.deepEqual(parseChapters("1", " 4 "), { from: 1, to: 4 });
  assert.deepEqual(parseChapters("1", ""), { from: 1, to: NaN });
  assert.deepEqual(parseChapters("Ch. 1", "2.5"), { from: NaN, to: NaN });
});

test("course names are compared without capitals and outer spaces", () => {
  assert.equal(isSameCourse("Databases", " databases "), true);
  assert.equal(isSameCourse("Databases", "Database"), false);
});
