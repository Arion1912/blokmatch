import test from "node:test";
import assert from "node:assert/strict";
import { getScore } from "../js/logic/score.js";
import { findShared } from "../js/logic/shared.js";
import { createCourse, createStudent, createTopic } from "./student-fixture.js";

const brussels = { lat: 50.8466, lon: 4.3528 };
const inPerson = { way: "in-person", apps: [], home: brussels, radius: 10 };

// Also checks the other direction: both students must get the same score.
function getScores(changesA, changesB) {
  const a = createStudent(changesA);
  const b = createStudent(changesB);
  const score = getScore(findShared(a, b));
  assert.deepEqual(getScore(findShared(b, a)), score);
  return score;
}

test("example 1 of the specification: 86", () => {
  const moments = ["monday-evening", "tuesday-evening", "friday-morning"];
  const score = getScores(
    {
      studies: { courses: [createCourse("Databases", { needsHelp: true, chapters: { from: 1, to: 3 } })] },
      preferences: { moments, habits: { music: "need" } },
      location: { ...inPerson, places: ["muntpunt"] },
    },
    {
      studies: {
        courses: [createCourse("databases", { chapters: { from: 3, to: 5 } })],
        knowledge: [createTopic("Databases")],
      },
      preferences: { moments, habits: { music: "bothers" } },
      location: { ...inPerson, places: ["muntpunt", "jette"] },
    }
  );
  assert.deepEqual(score, { subject: 40, way: 20, habits: 20, time: 6, total: 86 });
});

test("example 2 of the specification: 52", () => {
  const score = getScores(
    { studies: { courses: [createCourse("Statistics", { needsHelp: true })] } },
    { studies: { field: "health", knowledge: [createTopic("Statistics")] } }
  );
  assert.deepEqual(score, { subject: 10, way: 10, habits: 30, time: 2, total: 52 });
});

test("example 3 of the specification: 27", () => {
  const score = getScores(
    { preferences: { habits: { music: "need", jokes: "bothers" } } },
    { preferences: { habits: { music: "bothers", jokes: "need" } } }
  );
  assert.deepEqual(score, { subject: 5, way: 10, habits: 10, time: 2, total: 27 });
});

function getSubjectPoints(coursesA, coursesB) {
  return getScores({ studies: { courses: coursesA } }, { studies: { courses: coursesB } }).subject;
}

test("chapters 1 to 3 and 4 to 5 do not overlap, and no chapters give no points", () => {
  const first = createCourse("Databases", { chapters: { from: 1, to: 3 } });
  const last = createCourse("Databases", { chapters: { from: 4, to: 5 } });
  assert.equal(getSubjectPoints([first], [last]), 25);
  assert.equal(getSubjectPoints([first], [createCourse("Databases")]), 25);
  assert.equal(getSubjectPoints([first], [first]), 30);
});

test("two shared courses count once", () => {
  const courses = [createCourse("Databases"), createCourse("Statistics")];
  assert.equal(getSubjectPoints(courses, courses), 25);
});

test("a reachable place that only one picked gives 10 points, not 20", () => {
  const score = getScores(
    { location: { ...inPerson, places: ["muntpunt"] } },
    { location: { ...inPerson, places: ["jette"] } }
  );
  assert.equal(score.way, 10);
});

test("four clashes give 0 points, never less", () => {
  const all = (answer) => ({ music: answer, jokes: answer, calls: answer, snacks: answer });
  const score = getScores({ preferences: { habits: all("need") } }, { preferences: { habits: all("bothers") } });
  assert.equal(score.habits, 0);
});

test("a habit that both need, or that bothers both, is no clash", () => {
  const habits = { music: "need", jokes: "bothers" };
  assert.equal(getScores({ preferences: { habits } }, { preferences: { habits } }).habits, 30);
});

test("six shared moments give 10 points, never more", () => {
  const moments = ["monday", "tuesday", "wednesday", "thursday", "friday", "saturday"].map((day) => `${day}-evening`);
  assert.equal(getScores({ preferences: { moments } }, { preferences: { moments } }).time, 10);
});
