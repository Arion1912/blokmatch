import test from "node:test";
import assert from "node:assert/strict";
import {
  findSessionErrors,
  getCourseOptions,
  getMomentAt,
  getNextId,
  getSpotOptions,
  hasStarted,
  isDate,
  isPast,
  isTime,
  sortSessions,
  toNowText,
} from "../js/logic/session-rules.js";
import { findShared } from "../js/logic/shared.js";
import { createCourse, createStudent } from "./student-fixture.js";

// 4 January 2027 is a Monday.
const MONDAY = "2027-01-04";
const NOW = "2027-01-02T12:00";

const preferences = { moments: ["monday-afternoon", "monday-evening"] };
const me = createStudent({ preferences, studies: { courses: [createCourse("Databases")] } });
const student = createStudent({ id: "noor", preferences, studies: { courses: [createCourse("Statistics")] } });
const match = { student, shared: findShared(me, student) };

function createSession(changes) {
  return {
    id: 1, matchId: "noor", date: MONDAY, start: "18:00", end: "20:00",
    course: "Databases", spot: "app:Discord", note: "", ...changes,
  };
}

function findErrors(changes, sessions = [], now = NOW) {
  return findSessionErrors(createSession(changes), { me, match, sessions, now });
}

function assertValid(changes, sessions, now) {
  assert.deepEqual(findErrors(changes, sessions, now), {});
}

function assertOnlyError(field, changes, sessions, now) {
  assert.deepEqual(Object.keys(findErrors(changes, sessions, now)), [field]);
}

test("a complete session is valid", () => {
  assertValid({});
});

test("every empty field gives a message", () => {
  const empty = { date: "", start: "", end: "", course: "", spot: "" };
  assert.deepEqual(Object.keys(findErrors(empty)), ["date", "start", "end", "course", "spot"]);
});

test("a match is required", () => {
  const errors = findSessionErrors(createSession(), { me, match: undefined, sessions: [], now: NOW });
  assert.deepEqual(Object.keys(errors), ["match"]);
});

test("a match without a shared moment gives a message", () => {
  const other = createStudent({ preferences: { moments: ["friday-morning"] } });
  const errors = findSessionErrors(createSession(), {
    me, match: { student: other, shared: findShared(me, other) }, sessions: [], now: NOW,
  });
  assert.deepEqual(Object.keys(errors), ["match"]);
});

test("the start may be now, but not in the past", () => {
  assertValid({}, [], `${MONDAY}T18:00`);
  assertOnlyError("start", {}, [], `${MONDAY}T18:01`);
});

test("the end is after the start", () => {
  assertOnlyError("end", { end: "18:00" });
  assertOnlyError("end", { end: "17:00" });
  assertValid({ end: "18:01" });
});

test("the session ends at 22:00 at the latest", () => {
  assertValid({ end: "22:00" });
  assertOnlyError("end", { end: "22:01" });
});

test("12:00 belongs to the afternoon, 17:00 to the evening", () => {
  assert.equal(getMomentAt(MONDAY, "11:59"), "monday-morning");
  assert.equal(getMomentAt(MONDAY, "12:00"), "monday-afternoon");
  assert.equal(getMomentAt(MONDAY, "17:00"), "monday-evening");
  assert.equal(getMomentAt("2027-01-03", "08:00"), "sunday-morning");
  assert.equal(getMomentAt(MONDAY, "07:59"), null);
  assert.equal(getMomentAt(MONDAY, "22:00"), null);
});

test("the start falls inside a shared moment", () => {
  assertValid({ start: "12:00", end: "13:00" });
  assertOnlyError("start", { start: "11:59", end: "13:00" });
  assertOnlyError("start", { date: "2027-01-05" });
});

test("two sessions may not overlap, but may follow each other", () => {
  const other = createSession({ id: 2, start: "18:00", end: "20:00" });
  assertOnlyError("start", { start: "19:59", end: "21:00" }, [other]);
  assertOnlyError("start", { start: "17:00", end: "21:00" }, [other]);
  assertValid({ start: "20:00", end: "21:00" }, [other]);
  assertValid({ start: "17:00", end: "18:00" }, [other]);
  assertValid({}, [{ ...other, date: "2027-01-11" }]);
});

test("a session does not overlap with itself while editing", () => {
  assertValid({ end: "21:00" }, [createSession()]);
});

test("course and place or app: only the shown choices", () => {
  assertValid({ course: "Statistics" });
  assertOnlyError("course", { course: "Anatomy" });
  assertOnlyError("spot", { spot: "app:Zoom" });
  assertOnlyError("spot", { spot: "place:muntpunt" });
});

test("note: at most 200 characters", () => {
  assertValid({ note: "a".repeat(200) });
  assertOnlyError("note", { note: "a".repeat(201) });
});

test("the courses of both students, each name once", () => {
  const other = createStudent({ studies: { courses: [createCourse("databases"), createCourse("Statistics")] } });
  assert.deepEqual(getCourseOptions(me, other), ["Databases", "Statistics"]);
});

test("places and apps have a readable name", () => {
  assert.deepEqual(getSpotOptions({ places: ["muntpunt"], apps: ["My: app"] }), [
    { id: "place:muntpunt", label: "Muntpunt, Brussels" },
    { id: "app:My: app", label: "My: app" },
  ]);
});

test("a session is past when its end is over", () => {
  assert.equal(isPast(createSession(), `${MONDAY}T19:59`), false);
  assert.equal(isPast(createSession(), `${MONDAY}T20:00`), true);
});

test("a session can be edited until its start, that minute included", () => {
  assert.equal(hasStarted(createSession(), `${MONDAY}T17:59`), false);
  assert.equal(hasStarted(createSession(), `${MONDAY}T18:00`), false);
  assert.equal(hasStarted(createSession(), `${MONDAY}T18:01`), true);
});

test("sessions are ordered by date and start", () => {
  const sessions = [
    createSession({ id: 1, date: "2027-02-01" }),
    createSession({ id: 2, start: "19:00" }),
    createSession({ id: 3, start: "09:00" }),
  ];
  assert.deepEqual(sortSessions(sessions).map(({ id }) => id), [3, 2, 1]);
});

test("a new id is higher than all others", () => {
  assert.equal(getNextId([]), 1);
  assert.equal(getNextId([createSession({ id: 7 }), createSession({ id: 3 })]), 8);
});

test("dates and times that do not exist are refused", () => {
  assert.deepEqual(["2028-02-29", "2027-02-29", "2027-13-01", "", "4/1/2027"].map(isDate), [true, false, false, false, false]);
  assert.deepEqual(["00:00", "23:59", "24:00", "9:00", ""].map(isTime), [true, true, false, false, false]);
});

test("the current time as text", () => {
  assert.equal(toNowText(new Date(2027, 0, 4, 9, 5)), "2027-01-04T09:05");
});
