import test from "node:test";
import assert from "node:assert/strict";
import { getSwipeResult, rankStudents } from "../js/logic/ranking.js";
import { createCourse, createStudent } from "./student-fixture.js";

const courses = [createCourse("Databases")];
const me = createStudent({ id: "me", studies: { courses } });

function getOrder(students, swipes = {}) {
  return rankStudents(me, students, swipes).map(({ student }) => student.id);
}

test("the highest score comes first", () => {
  const low = createStudent({ id: "low", username: "aaa" });
  const high = createStudent({ id: "high", username: "zzz", studies: { courses } });
  assert.deepEqual(getOrder([low, high]), ["high", "low"]);
});

test("equal scores are ordered by username, then by id", () => {
  const students = [
    createStudent({ id: "2", username: "bo" }),
    createStudent({ id: "3", username: "an" }),
    createStudent({ id: "1", username: "bo" }),
  ];
  assert.deepEqual(getOrder(students), ["3", "1", "2"]);
});

test("excluded and already swiped students are not in the list", () => {
  const students = [
    createStudent({ id: "excluded", preferences: { moments: ["friday-morning"] } }),
    createStudent({ id: "passed" }),
    createStudent({ id: "matched" }),
    createStudent({ id: "new" }),
  ];
  assert.deepEqual(getOrder(students, { passed: "left", matched: "match" }), ["new"]);
});

test("nobody left gives an empty list", () => {
  assert.deepEqual(getOrder([]), []);
});

test("a right swipe is a match from a score of 50", () => {
  assert.equal(getSwipeResult(true, 49), "right");
  assert.equal(getSwipeResult(true, 50), "match");
  assert.equal(getSwipeResult(false, 100), "left");
});
