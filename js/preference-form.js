// The form for how the user likes to study.

import { fillCards, readCards } from "./choice-cards.js";
import { difficultyList } from "./difficulty-list.js";
import { createField, fillSelect, showFieldError } from "./form-fields.js";
import { createIcon } from "./icons.js";
import { createLanguageSliders, fillLanguages, readLanguages } from "./language-sliders.js";
import {
  CONTACT_CHOICES,
  DIFFICULTIES,
  GOALS,
  HABITS,
  HABIT_CHOICES,
  SILENCE_HABITS,
} from "./logic/preference-options.js";
import { findPreferenceErrors } from "./logic/preference-rules.js";
import { createMomentTable, fillMoments, readMoments } from "./moment-table.js";

const FIELDS = ["languages", "goal", "difficulties", "habits", "contact", "moments", "bio"];

const form = document.querySelector("#preference-form");
const status = document.querySelector("#preference-status");
const difficultyChoices = document.querySelector("#difficulty-choices");
const contactCards = document.querySelector("#contact-cards");
const { goal, bio } = form.elements;

// The select of each habit, by the id of the habit.
const habitSelects = {};

function createHabitSelects() {
  for (const { id, label, icon } of HABITS) {
    const select = document.createElement("select");
    select.append(...HABIT_CHOICES.map((choice) => new Option(choice.label, choice.id)));
    habitSelects[id] = select;
    const { element } = createField(label, select);
    element.querySelector("label").prepend(createIcon(icon));
    document.querySelector("#habit-choices").append(element);
  }
  // The message about the habits belongs to the first select.
  habitSelects[HABITS[0].id].dataset.field = "habits";
}

// Without a saved value, a habit gets the first choice: "No preference".
function fillHabits(habits) {
  for (const [id, select] of Object.entries(habitSelects)) {
    select.value = habits?.[id] ?? HABIT_CHOICES[0].id;
  }
}

function readHabits() {
  return Object.fromEntries(Object.entries(habitSelects).map(([id, select]) => [id, select.value]));
}

function createDifficultyChoices() {
  for (const { id, label } of DIFFICULTIES) {
    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.value = id;
    const element = document.createElement("label");
    element.append(checkbox, ` ${label}`);
    difficultyChoices.append(element);
  }
}

function fillDifficulties(difficulties) {
  const fixedIds = DIFFICULTIES.map(({ id }) => id);
  for (const checkbox of difficultyChoices.querySelectorAll("input")) {
    checkbox.checked = difficulties.includes(checkbox.value);
  }
  difficultyList.fill(difficulties.filter((difficulty) => !fixedIds.includes(difficulty)));
}

function readDifficulties() {
  const checked = Array.from(difficultyChoices.querySelectorAll("input:checked"));
  return [...checked.map((checkbox) => checkbox.value), ...difficultyList.read()];
}

function chooseSilence() {
  for (const id of SILENCE_HABITS) {
    habitSelects[id].value = "bothers";
  }
}

function showErrors(errors) {
  for (const name of FIELDS) {
    showFieldError(name, errors[name] ?? "");
  }
}

function readPreferences() {
  return {
    languages: readLanguages(),
    goal: goal.value,
    difficulties: readDifficulties(),
    habits: readHabits(),
    contact: readCards(contactCards),
    moments: readMoments(),
    bio: bio.value.trim(),
  };
}

// Fills the form with saved preferences, or makes it empty if there are none.
export function fillPreferenceForm(preferences) {
  fillLanguages(preferences?.languages);
  fillSelect(goal, GOALS, preferences?.goal ?? "", "Choose a goal");
  fillDifficulties(preferences?.difficulties ?? []);
  fillHabits(preferences?.habits);
  fillCards(contactCards, "contact", CONTACT_CHOICES, preferences?.contact);
  fillMoments(preferences?.moments ?? []);
  bio.value = preferences?.bio ?? "";
  status.textContent = "";
  showErrors({});
}

export function showPreferenceStatus(text) {
  status.textContent = text;
}

// onSave gets the preferences, only if everything in them is right.
export function startPreferenceForm(onSave) {
  createLanguageSliders();
  createDifficultyChoices();
  createHabitSelects();
  createMomentTable();
  document.querySelector("#choose-silence").addEventListener("click", chooseSilence);
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const preferences = readPreferences();
    const errors = findPreferenceErrors(preferences);
    showErrors(errors);
    difficultyList.showErrors();
    status.textContent = "";

    if (Object.keys(errors).length === 0) {
      onSave(preferences);
    } else {
      form.querySelector('[aria-invalid="true"]').focus();
    }
  });
}
