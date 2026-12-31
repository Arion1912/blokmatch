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

const BRUSSELS = ["Brussels", "Molenbeek", "Anderlecht", "Sint-Gillis", "Jette"];
const LANGUAGE_BORDER = ["Halle", "Schepdaal", "Kortrijk"];

function assertBrusselsLanguages({ dutch, french }) {
  assert.equal(french, "fluent");
  assert.ok(["medium", "good"].includes(dutch), `Dutch is ${dutch}`);
}

for (const { username, studies, preferences } of [...students, demoProfile]) {
  test(`the languages of ${username} fit a school in ${studies.campus}`, () => {
    const { languages } = preferences;
    if (BRUSSELS.includes(studies.campus)) {
      assertBrusselsLanguages(languages);
      return;
    }
    assert.equal(languages.dutch, "fluent");
    const knowsFrench = studies.knowledge.some(({ title }) => title === "French");
    if (!knowsFrench && !LANGUAGE_BORDER.includes(studies.campus)) {
      assert.ok(["none", "little", "medium"].includes(languages.french), `French is ${languages.french}`);
    }
  });
}

test("the demo profile finds students with and without a match", () => {
  const totals = rankStudents(demoProfile, students, {}).map(({ score }) => score.total);
  assert.ok(totals.some((total) => total >= 50));
  assert.ok(totals.some((total) => total < 50));
});
