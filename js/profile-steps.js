// Shows which steps of the profile are done, and brings the user to the next one.

import { PROFILE_STEPS, isStepDone } from "./logic/profile-steps.js";

const message = document.querySelector("#step-message");

function getSection(step) {
  return document.querySelector(`[data-step="${step}"]`);
}

export function showSteps(profile) {
  message.textContent = "";
  PROFILE_STEPS.forEach((step, index) => {
    const label = getSection(step).querySelector(".step");
    const isDone = isStepDone(profile, step);
    label.textContent = `Step ${index + 1} of ${PROFILE_STEPS.length}${isDone ? ": done" : ""}`;
    label.classList.toggle("is-done", isDone);
  });
}

// Scrolls to a step and puts the text above it.
export function goToStep(step, text) {
  const section = getSection(step);
  section.before(message);
  message.textContent = text;
  const isCalm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  message.scrollIntoView({ behavior: isCalm ? "auto" : "smooth" });
  section.querySelector("h2").focus({ preventScroll: true });
}
