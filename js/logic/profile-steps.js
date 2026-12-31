// The steps to fill in a profile (specification, section 3). A step is empty
// until the user saves it.

export const PROFILE_STEPS = ["account", "studies", "preferences", "location"];

export function isStepDone(profile, step) {
  if (profile === null) return false;
  // Without an account there is no profile.
  return step === "account" || profile[step] !== null;
}

// The first step that is still empty, or null if the profile is complete.
export function getNextStep(profile) {
  return PROFILE_STEPS.find((step) => !isStepDone(profile, step)) ?? null;
}
