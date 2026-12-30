// Changes a profile that was saved by an older version of the app, so that it
// fits the rules of today (specification, "Saved profiles from an older version").

const NEW_LANGUAGE_LEVELS = { low: "little", high: "good" };

function upgradeLanguages(languages) {
  const levels = Object.entries(languages).map(([id, level]) => [id, NEW_LANGUAGE_LEVELS[level] ?? level]);
  return Object.fromEntries(levels);
}

export function upgradeProfile(savedProfile) {
  const profile = { studies: null, preferences: null, isAdult: true, ...savedProfile };
  const languages = profile.preferences?.languages;
  if (!languages) return profile;
  return { ...profile, preferences: { ...profile.preferences, languages: upgradeLanguages(languages) } };
}
