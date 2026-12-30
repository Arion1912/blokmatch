// Calculates how well two students fit, from 0 to 100 (specification, matching rule 2).

export const MAX_POINTS = { subject: 40, way: 20, habits: 30, time: 10 };

const POINTS_PER_CLASH = 10;
const POINTS_PER_MOMENT = 2;

// Each line counts once, even with several shared courses.
function getSubjectPoints({ courses, iCanHelpWith, theyCanHelpWith, isSameField }) {
  let points = 0;
  if (courses.length > 0) points += 20;
  if (courses.some(({ hasOverlap }) => hasOverlap)) points += 5;
  if (iCanHelpWith.length > 0 || theyCanHelpWith.length > 0) points += 10;
  if (isSameField) points += 5;
  return points;
}

// Only the best option counts.
function getWayPoints({ pickedByBoth, places, apps }) {
  if (pickedByBoth.length > 0) return 20;
  return places.length > 0 || apps.length > 0 ? 10 : 0;
}

// shared comes from findShared.
export function getScore(shared) {
  const parts = {
    subject: getSubjectPoints(shared),
    way: getWayPoints(shared),
    habits: Math.max(MAX_POINTS.habits - shared.clashes.length * POINTS_PER_CLASH, 0),
    time: Math.min(shared.moments.length * POINTS_PER_MOMENT, MAX_POINTS.time),
  };
  return { ...parts, total: parts.subject + parts.way + parts.habits + parts.time };
}
