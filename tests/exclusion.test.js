import test from "node:test";
import assert from "node:assert/strict";
import { findExclusions } from "../js/logic/exclusion.js";
import { getPlace } from "../js/logic/location-rules.js";
import { findShared } from "../js/logic/shared.js";
import { createCourse, createStudent, createTopic } from "./student-fixture.js";

// Also checks the other direction: a rule must give both students the same answer.
function assertExclusions(changesA, changesB, expected) {
  const a = createStudent(changesA);
  const b = createStudent(changesB);
  assert.deepEqual(findExclusions(a, b, findShared(a, b)), expected);
  assert.deepEqual(findExclusions(b, a, findShared(b, a)), expected);
}

function assertFits(changesA, changesB) {
  assertExclusions(changesA, changesB, []);
}

const helper = { studies: { field: "it", knowledge: [createTopic("Statistics")] } };
const learner = { studies: { field: "health", courses: [createCourse("statistcs", { needsHelp: true })] } };

test("subject: the same field is enough", () => {
  assertFits({}, {});
});

test("subject: a different field, but one can help the other", () => {
  assertFits(helper, learner);
});

test("subject: a different field, but a shared course", () => {
  const courses = [createCourse("Statistics")];
  assertFits({ studies: { courses } }, { studies: { field: "health", courses } });
});

test("subject: nothing in common", () => {
  assertExclusions({}, { studies: { field: "health" } }, ["subject"]);
});

test("help: not without a question for help, at a low level, or with the goal own work", () => {
  const noQuestion = { studies: { field: "health", courses: [createCourse("Statistics")] } };
  assertExclusions(helper, noQuestion, ["subject"]);
  assertExclusions({ studies: { knowledge: [createTopic("Statistics", "low")] } }, learner, ["subject"]);
  assertExclusions({ ...helper, preferences: { goal: "own-work" } }, learner, ["subject"]);
  assertFits({ studies: { knowledge: [createTopic("Statistics", "medium")] } }, learner);
});

test("time: the same course, but no shared moment", () => {
  const studies = { courses: [createCourse("Databases")] };
  assertExclusions({ studies }, { studies, preferences: { moments: ["friday-morning"] } }, ["time"]);
});

test("language: medium for both is enough, a little is not", () => {
  const onlyEnglish = { preferences: { languages: { dutch: "none", french: "none", english: "fluent" } } };
  assertFits({}, {});
  assertExclusions(
    { preferences: { languages: { dutch: "fluent", french: "none", english: "little" } } },
    onlyEnglish,
    ["language"]
  );
});

function atDistance(km, radius) {
  const place = getPlace("muntpunt");
  const home = { lat: place.lat + km / 111.195, lon: place.lon };
  return { location: { way: "in-person", apps: [], home, radius, places: [] } };
}

function withPlace(changes) {
  return { location: { ...changes.location, places: ["muntpunt"] } };
}

test("way: a place at 5.0 km is reachable with radiuses 5 and 10, at 5.1 km it is not", () => {
  assertFits(atDistance(5.0, 5), withPlace(atDistance(1, 10)));
  assertExclusions(atDistance(5.1, 5), withPlace(atDistance(1, 10)), ["way"]);
});

test("way: a place that nobody picked does not count", () => {
  assertExclusions(atDistance(1, 10), atDistance(1, 10), ["way"]);
});

test("way: no reachable place, but both use Discord and want online", () => {
  const far = atDistance(40, 5).location;
  const near = withPlace(atDistance(1, 5)).location;
  assertFits(
    { location: { ...far, way: "both", apps: ["discord"] } },
    { location: { ...near, way: "both", apps: ["discord"] } }
  );
});

test("way: online and in person only do not fit", () => {
  assertExclusions({}, withPlace(atDistance(1, 10)), ["way"]);
});

test("way: typed apps are compared without capitals", () => {
  assertFits({ location: { apps: ["Signal"] } }, { location: { apps: [" signal"] } });
  assertExclusions({ location: { apps: ["Signal"] } }, {}, ["way"]);
});

test("gender: the preference of one student counts for both", () => {
  assertExclusions({ gender: "man" }, { studyWith: "women" }, ["gender"]);
  assertExclusions({ gender: "woman" }, { studyWith: "men" }, ["gender"]);
  assertFits({ gender: "man" }, { studyWith: "men" });
  assertFits({ gender: "man" }, {});
});

test("age never excludes", () => {
  assertFits({ age: "18" }, { age: "45" });
});

test("several reasons are all in the list", () => {
  assertExclusions({ gender: "man" }, { studyWith: "women", studies: { field: "law" } }, ["subject", "gender"]);
});
