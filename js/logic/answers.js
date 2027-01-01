// The other student does not answer a swipe at once (specification, matching
// rule 4). waiting has the time of the answer, in milliseconds, for each student
// id. Only students who will say yes are in it: the others stay silent.

const SHORTEST_WAIT = 5000;
const LONGEST_WAIT = 20000;

// random gives a number from 0 to 1, such as Math.random. Tests choose their own.
export function getAnswerTime(now, random) {
  return now + Math.round(SHORTEST_WAIT + random() * (LONGEST_WAIT - SHORTEST_WAIT));
}

// The ids of the students who have answered by now, the first answer first.
export function getAnswered(waiting, now) {
  return Object.keys(waiting)
    .filter((id) => waiting[id] <= now)
    .sort((a, b) => waiting[a] - waiting[b]);
}

// The students with these ids, in the same order. A student who is not in the
// app (any more) is left out.
export function findStudents(ids, students) {
  return ids.map((id) => students.find((student) => student.id === id)).filter((student) => student !== undefined);
}

// Turns the answered swipes into matches and stops waiting for them.
export function acceptAnswers({ swipes, waiting }, answeredIds) {
  const matches = Object.fromEntries(answeredIds.map((id) => [id, "match"]));
  const stillWaiting = Object.entries(waiting).filter(([id]) => !answeredIds.includes(id));
  return { swipes: { ...swipes, ...matches }, waiting: Object.fromEntries(stillWaiting) };
}

// The time of the first answer that is still to come, or null.
export function getNextAnswerTime(waiting) {
  const times = Object.values(waiting);
  return times.length === 0 ? null : Math.min(...times);
}

// Checks saved data.
export function isWaiting(waiting) {
  const isObject = typeof waiting === "object" && waiting !== null && !Array.isArray(waiting);
  return isObject && Object.values(waiting).every(Number.isFinite);
}
