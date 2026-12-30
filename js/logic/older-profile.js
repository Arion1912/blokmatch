// Changes a profile that was saved by an older version of the app, so that it
// fits the rules of today (specification, "Saved profiles from an older version").

export function upgradeProfile(profile) {
  return { studies: null, preferences: null, isAdult: true, ...profile };
}
