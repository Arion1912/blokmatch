// Decides who appears on the swipe page, in which order, and what a swipe gives
// (specification, matching rules 3 and 4).

import { findExclusions } from "./exclusion.js";
import { getScore } from "./score.js";
import { findShared } from "./shared.js";

export const MATCH_SCORE = 50;
export const SWIPE_RESULTS = ["left", "right", "match"];

// Compares character by character, so the order is the same in every browser.
function compareText(textA, textB) {
  if (textA === textB) return 0;
  return textA < textB ? -1 : 1;
}

function compareCandidates(a, b) {
  return (
    b.score.total - a.score.total ||
    compareText(a.student.username, b.student.username) ||
    compareText(a.student.id, b.student.id)
  );
}

function createCandidate(me, student) {
  const shared = findShared(me, student);
  return { student, shared, score: getScore(shared) };
}

// swipes has the result of each earlier swipe, by the id of the student.
// Returns the students that are left, with what they share with me and their score.
export function rankStudents(me, students, swipes) {
  return students
    .filter(({ id }) => !Object.hasOwn(swipes, id))
    .map((student) => createCandidate(me, student))
    .filter(({ student, shared }) => findExclusions(me, student, shared).length === 0)
    .sort(compareCandidates);
}

// A match stays a match, also if the user changed the profile and no longer fits.
export function getMatches(me, students, swipes) {
  return students
    .filter(({ id }) => swipes[id] === "match")
    .map((student) => createCandidate(me, student))
    .sort(compareCandidates);
}

// The other students are simulated: they are interested from a score of 50.
export function getSwipeResult(isInterested, totalScore) {
  if (!isInterested) return "left";
  return totalScore >= MATCH_SCORE ? "match" : "right";
}
