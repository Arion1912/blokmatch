import test from "node:test";
import assert from "node:assert/strict";
import { getSimilarity, isTitleMatch } from "../js/logic/title-match.js";

// The rows of the table in the specification.
const EXAMPLES = [
  ["Statistics", "statistcs", 9 / 10, true],
  ["Databases", "Database", 8 / 9, true],
  ["Statistics", "Statics", 7 / 10, false],
  ["Java", "JavaScript", 4 / 10, false],
  ["Mathematics", "Math", 4 / 11, false],
  ["Microeconomics", "Macroeconomics", 13 / 14, true],
];

for (const [titleA, titleB, similarity, isMatch] of EXAMPLES) {
  test(`"${titleA}" and "${titleB}": ${isMatch ? "match" : "no match"}`, () => {
    assert.equal(getSimilarity(titleA, titleB), similarity);
    assert.equal(getSimilarity(titleB, titleA), similarity);
    assert.equal(isTitleMatch(titleA, titleB), isMatch);
  });
}

test("exactly 80% is a match, just below is not", () => {
  assert.equal(isTitleMatch("abcde", "abcdx"), true);
  assert.equal(isTitleMatch("abcdefghi", "abcdefgxy"), false);
});

test("capitals and spaces at the start and end do not count", () => {
  assert.equal(getSimilarity("  Web Development ", "web development"), 1);
});

test("the order of the characters counts", () => {
  assert.equal(getSimilarity("abc", "cba"), 1 / 3);
});
