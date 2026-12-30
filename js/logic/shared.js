// Finds what two students have in common. The exclusion, the score and the
// explanation on the card all use this, so they can never disagree.

import { getLabel, isSameText } from "./checks.js";
import { isWithinRadius } from "./distance.js";
import { APPS, getPlace, usesApps, usesPlaces } from "./location-rules.js";
import { DIFFICULTIES, HABITS, LANGUAGES } from "./preference-options.js";
import { isGoodLevel } from "./preference-rules.js";
import { isTitleMatch } from "./title-match.js";

const HELPING_LEVELS = ["medium", "high"];

function hasOverlap(chaptersA, chaptersB) {
  if (chaptersA === null || chaptersB === null) return false;
  return chaptersA.from <= chaptersB.to && chaptersB.from <= chaptersA.to;
}

// The courses that both study, and if their chapters overlap.
function findCourses(studentA, studentB) {
  return studentA.studies.courses.flatMap((course) => {
    const same = studentB.studies.courses.find((other) => isSameText(course.name, other.name));
    if (same === undefined) return [];
    return [{ name: course.name, hasOverlap: hasOverlap(course.chapters, same.chapters) }];
  });
}

// The names of the courses where the helper can help the learner.
function findHelp(helper, learner) {
  if (helper.preferences.goal === "own-work") return [];
  const topics = helper.studies.knowledge.filter(({ level }) => HELPING_LEVELS.includes(level));
  return learner.studies.courses
    .filter(({ name, needsHelp }) => needsHelp && topics.some(({ title }) => isTitleMatch(title, name)))
    .map(({ name }) => name);
}

// Values are ids of fixed options or typed texts. Returns the texts that both have.
function findLabels(options, valuesA, valuesB) {
  const labelsB = valuesB.map((value) => getLabel(options, value));
  return valuesA
    .map((value) => getLabel(options, value))
    .filter((label) => labelsB.some((other) => isSameText(label, other)));
}

function findApps(locationA, locationB) {
  if (!usesApps(locationA.way) || !usesApps(locationB.way)) return [];
  return findLabels(APPS, locationA.apps, locationB.apps);
}

// The ids of places that at least one picked and that both can reach.
function findReachablePlaces(locationA, locationB) {
  if (!usesPlaces(locationA.way) || !usesPlaces(locationB.way)) return [];
  const picked = [...new Set([...locationA.places, ...locationB.places])];
  return picked.filter((id) =>
    [locationA, locationB].every(({ home, radius }) => isWithinRadius(home, getPlace(id), radius))
  );
}

// A clash is a habit that one student needs and that bothers the other.
function findClashes(habitsA, habitsB) {
  return HABITS.filter(({ id }) => {
    const answers = [habitsA[id], habitsB[id]];
    return answers.includes("need") && answers.includes("bothers");
  }).map(({ label }) => label);
}

// "I" is the first student and "they" the second one, for the two kinds of help.
export function findShared(me, they) {
  const [mine, theirs] = [me.preferences, they.preferences];
  const places = findReachablePlaces(me.location, they.location);
  const isPickedByBoth = (id) => me.location.places.includes(id) && they.location.places.includes(id);
  return {
    languages: LANGUAGES.filter(
      ({ id }) => isGoodLevel(mine.languages[id]) && isGoodLevel(theirs.languages[id])
    ).map(({ label }) => label),
    moments: mine.moments.filter((moment) => theirs.moments.includes(moment)),
    isSameField: me.studies.field === they.studies.field,
    courses: findCourses(me, they),
    iCanHelpWith: findHelp(me, they),
    theyCanHelpWith: findHelp(they, me),
    places,
    pickedByBoth: places.filter(isPickedByBoth),
    apps: findApps(me.location, they.location),
    difficulties: findLabels(DIFFICULTIES, mine.difficulties, theirs.difficulties),
    clashes: findClashes(mine.habits, theirs.habits),
  };
}
