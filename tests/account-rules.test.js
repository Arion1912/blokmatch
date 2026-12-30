import test from "node:test";
import assert from "node:assert/strict";
import { findAccountErrors } from "../js/logic/account-rules.js";

// A valid account. Each test changes only the field it is about.
function account(changes = {}) {
  return {
    username: "noor_studies",
    age: "20",
    isAdult: true,
    gender: "woman",
    studyWith: "everyone",
    pictures: ["1", "2", "3", "4"],
    ...changes,
  };
}

function assertValid(changes) {
  assert.deepEqual(findAccountErrors(account(changes)), {});
}

function assertOnlyError(field, changes) {
  assert.deepEqual(Object.keys(findAccountErrors(account(changes))), [field]);
}

test("a complete account has no errors", () => {
  assertValid({});
});

test("username: 3 and 20 characters are allowed, 2 and 21 are not", () => {
  assertOnlyError("username", { username: "a".repeat(2) });
  assertValid({ username: "a".repeat(3) });
  assertValid({ username: "a".repeat(20) });
  assertOnlyError("username", { username: "a".repeat(21) });
});

test("username: empty, spaces and other signs are refused", () => {
  for (const username of ["", "   ", "two words", "<b>noor</b>"]) {
    assertOnlyError("username", { username });
  }
});

test("username: dot, hyphen, underscore and digits are allowed", () => {
  assertValid({ username: "n.o-o_r1" });
});

test("age: 18 and 99 are allowed, 17 and 100 are not", () => {
  assertOnlyError("age", { age: "17" });
  assertValid({ age: "18" });
  assertValid({ age: "99" });
  assertOnlyError("age", { age: "100" });
});

test("age: empty, text, negative and decimal numbers are refused", () => {
  for (const age of ["", "abc", "-20", "20.5", "2e1"]) {
    assertOnlyError("age", { age });
  }
});

test("the user must confirm being 18 or older", () => {
  assertOnlyError("isAdult", { isAdult: false });
  assertOnlyError("isAdult", { isAdult: undefined });
});

test("gender: only woman and man", () => {
  assertValid({ gender: "man" });
  assertOnlyError("gender", { gender: "" });
  assertOnlyError("gender", { gender: "robot" });
});

test("study with: everyone, women or men", () => {
  assertValid({ studyWith: "women" });
  assertValid({ studyWith: "men" });
  assertOnlyError("studyWith", { studyWith: "" });
});

test("pictures: 4 and 6 are allowed, 3 and 7 are not", () => {
  assertOnlyError("pictures", { pictures: Array(3).fill("picture") });
  assertValid({ pictures: Array(4).fill("picture") });
  assertValid({ pictures: Array(6).fill("picture") });
  assertOnlyError("pictures", { pictures: Array(7).fill("picture") });
});

test("several wrong fields each get a message", () => {
  const errors = findAccountErrors(account({ username: "", age: "17", pictures: [] }));
  assert.deepEqual(Object.keys(errors), ["username", "age", "pictures"]);
});
