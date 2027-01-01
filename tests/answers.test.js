import test from "node:test";
import assert from "node:assert/strict";
import {
  acceptAnswers,
  findStudents,
  getAnswered,
  getAnswerTime,
  getNextAnswerTime,
  isWaiting,
} from "../js/logic/answers.js";

test("the answer comes after 5 to 20 seconds", () => {
  assert.equal(getAnswerTime(1000, () => 0), 6000);
  assert.equal(getAnswerTime(1000, () => 0.5), 13500);
  assert.equal(getAnswerTime(1000, () => 1), 21000);
});

test("a student has answered from the exact moment, the first answer first", () => {
  const waiting = { late: 3000, exact: 2000, early: 1000 };
  assert.deepEqual(getAnswered(waiting, 999), []);
  assert.deepEqual(getAnswered(waiting, 2000), ["early", "exact"]);
});

test("an answer makes a match, and the others keep waiting", () => {
  const data = { swipes: { noor: "right", karim: "right", lina: "left" }, waiting: { noor: 1000, karim: 2000 } };
  assert.deepEqual(acceptAnswers(data, ["noor"]), {
    swipes: { noor: "match", karim: "right", lina: "left" },
    waiting: { karim: 2000 },
  });
});

test("an answer from a student who is not in the app is left out", () => {
  const [noor, karim] = [{ id: "noor" }, { id: "karim" }];
  assert.deepEqual(findStudents(["karim", "nobody", "noor"], [noor, karim]), [karim, noor]);
  assert.deepEqual(findStudents(["nobody"], [noor, karim]), []);
});

test("the next answer is the earliest one", () => {
  assert.equal(getNextAnswerTime({ noor: 3000, karim: 2000 }), 2000);
  assert.equal(getNextAnswerTime({}), null);
});

test("saved data with a wrong form is refused", () => {
  assert.deepEqual([{}, { noor: 1000 }].map(isWaiting), [true, true]);
  assert.deepEqual([null, [], { noor: "soon" }, { noor: null }].map(isWaiting), [false, false, false, false]);
});
