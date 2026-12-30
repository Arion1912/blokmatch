import test from "node:test";
import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import { demoProfile } from "../js/demo-profile.js";
import { findAccountErrors } from "../js/logic/account-rules.js";
import { findLocationErrors } from "../js/logic/location-rules.js";
import { findPreferenceErrors } from "../js/logic/preference-rules.js";
import { rankStudents } from "../js/logic/ranking.js";
import { findStudyErrors } from "../js/logic/study-rules.js";
import { students } from "../js/students.js";

test("there are 30 students, each with its own id", () => {
  assert.equal(students.length, 30);
  assert.equal(new Set(students.map(({ id }) => id)).size, 30);
});

for (const student of students) {
  test(`${student.username} follows the rules of a real profile, and the pictures exist`, () => {
    assert.deepEqual(findAccountErrors(student), {});
    assert.deepEqual(findStudyErrors(student.studies), {});
    assert.deepEqual(findPreferenceErrors(student.preferences), {});
    assert.deepEqual(findLocationErrors(student.location), {});
    for (const picture of [student.profilePicture, ...student.pictures]) {
      assert.ok(existsSync(new URL(`../${picture}`, import.meta.url)), `${picture} is missing`);
    }
  });
}

test("the demo profile finds students with and without a match", () => {
  const totals = rankStudents(demoProfile, students, {}).map(({ score }) => score.total);
  assert.ok(totals.some((total) => total >= 50));
  assert.ok(totals.some((total) => total < 50));
});
