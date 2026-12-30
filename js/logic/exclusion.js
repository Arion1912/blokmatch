// Decides if two students can study together at all (specification, matching rule 1).

function fitsPreference(studyWith, gender) {
  if (studyWith === "women") return gender === "woman";
  if (studyWith === "men") return gender === "man";
  return true;
}

function hasSubject({ isSameField, courses, iCanHelpWith, theyCanHelpWith }) {
  return isSameField || courses.length + iCanHelpWith.length + theyCanHelpWith.length > 0;
}

// shared comes from findShared. Returns the reasons why the two students do not
// fit, such as ["time", "way"]. An empty list means that they fit.
export function findExclusions(me, they, shared) {
  const fits = {
    language: shared.languages.length > 0,
    time: shared.moments.length > 0,
    subject: hasSubject(shared),
    way: shared.places.length > 0 || shared.apps.length > 0,
    gender: fitsPreference(me.studyWith, they.gender) && fitsPreference(they.studyWith, me.gender),
  };
  return Object.keys(fits).filter((reason) => !fits[reason]);
}
