// The rules for how a student likes to study (specification, section 3).
// Only checks values: this file does not know the page or the storage.

import { checkChoice, checkName, hasDoubles, onlyErrors } from "./checks.js";
import {
  CONTACT_CHOICES,
  DIFFICULTIES,
  GOALS,
  HABITS,
  HABIT_CHOICES,
  LANGUAGES,
  LANGUAGE_LEVELS,
  MOMENT_IDS,
} from "./preference-options.js";

export const MAX_DIFFICULTIES = 5;
const MAX_BIO_LENGTH = 200;
const GOOD_LEVELS = ["medium", "good", "fluent"];

// Only from this level can two students study in a language.
export function isGoodLevel(level) {
  return GOOD_LEVELS.includes(level);
}

function checkLanguages(languages) {
  for (const { id } of LANGUAGES) {
    const problem = checkChoice(LANGUAGE_LEVELS, languages[id], "Choose a level for each language.");
    if (problem !== null) return problem;
  }
  const hasGoodLanguage = LANGUAGES.some(({ id }) => isGoodLevel(languages[id]));
  return hasGoodLanguage ? null : "Choose medium or better for at least 1 language.";
}

// A difficulty is the id of a fixed choice, or text that the user typed.
// Returns the text to show.
export function getDifficultyLabel(difficulty) {
  return DIFFICULTIES.find(({ id }) => id === difficulty)?.label ?? difficulty;
}

function checkDifficulties(difficulties) {
  if (difficulties.length > MAX_DIFFICULTIES) {
    return `Choose at most ${MAX_DIFFICULTIES} difficulties. You have ${difficulties.length}.`;
  }
  const labels = difficulties.map(getDifficultyLabel);
  if (labels.some((label) => checkName(label) !== null)) return "Check the difficulties above.";
  if (hasDoubles(labels)) return "You added the same difficulty twice.";
  return null;
}

function checkHabits(habits) {
  const isComplete = HABITS.every(({ id }) => HABIT_CHOICES.some((choice) => choice.id === habits[id]));
  return isComplete ? null : "Choose an answer for each habit.";
}

function checkMoments(moments) {
  if (moments.length === 0) return "Choose at least 1 study moment.";
  return moments.every((moment) => MOMENT_IDS.includes(moment)) ? null : "Choose moments from the list.";
}

function checkBio(bio) {
  const { length } = bio.trim();
  return length > MAX_BIO_LENGTH ? `Use at most ${MAX_BIO_LENGTH} characters. You have ${length}.` : null;
}

// Returns an object with a message for each wrong field.
// An empty object means that everything is right.
export function findPreferenceErrors(preferences) {
  return onlyErrors({
    languages: checkLanguages(preferences.languages),
    goal: checkChoice(GOALS, preferences.goal, "Choose your goal."),
    difficulties: checkDifficulties(preferences.difficulties),
    habits: checkHabits(preferences.habits),
    contact: checkChoice(CONTACT_CHOICES, preferences.contact, "Choose how you want contact."),
    moments: checkMoments(preferences.moments),
    bio: checkBio(preferences.bio),
  });
}
