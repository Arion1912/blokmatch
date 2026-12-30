// The form for how the user likes to study.

import { difficultyList } from "./difficulty-list.js";
import { createField, fillSelect, showFieldError } from "./form-fields.js";
import {
  CONTACT_CHOICES,
  DIFFICULTIES,
  GOALS,
  HABITS,
  HABIT_CHOICES,
  LANGUAGES,
  LANGUAGE_LEVELS,
  SILENCE_HABITS,
} from "./logic/preference-options.js";
import { findPreferenceErrors } from "./logic/preference-rules.js";
import { createMomentTable, fillMoments, readMoments } from "./moment-table.js";

const FIELDS = ["languages", "goal", "difficulties", "habits", "contact", "moments", "bio"];

const form = document.querySelector("#preference-form");
const status = document.querySelector("#preference-status");
const difficultyChoices = document.querySelector("#difficulty-choices");
const { goal, contact, bio } = form.elements;

// Makes a select for each item, for example one for each language.
// Returns an object with the selects, by the id of the item.
function createSelects(items, choices, container, fieldName) {
  const selects = {};
  for (const { id, label } of items) {
    const select = document.createElement("select");
    select.replaceChildren(...choices.map((choice) => new Option(choice.label, choice.id)));
    selects[id] = select;
    container.append(createField(label, select).element);
  }
  selects[items[0].id].dataset.field = fieldName;
  return selects;
}

// Without a saved value, a select gets its first choice: "None" or "No preference".
function fillSelects(selects, choices, values) {
  for (const [id, select] of Object.entries(selects)) {
    select.value = values?.[id] ?? choices[0].id;
  }
}

function readSelects(selects) {
  return Object.fromEntries(Object.entries(selects).map(([id, select]) => [id, select.value]));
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

const languageSelects = createSelects(
  LANGUAGES,
  LANGUAGE_LEVELS,
  document.querySelector("#language-choices"),
  "languages"
);
const habitSelects = createSelects(
  HABITS,
  HABIT_CHOICES,
  document.querySelector("#habit-choices"),
  "habits"
);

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
    languages: readSelects(languageSelects),
    goal: goal.value,
    difficulties: readDifficulties(),
    habits: readSelects(habitSelects),
    contact: contact.value,
    moments: readMoments(),
    bio: bio.value.trim(),
  };
}

// Fills the form with saved preferences, or makes it empty if there are none.
export function fillPreferenceForm(preferences) {
  fillSelects(languageSelects, LANGUAGE_LEVELS, preferences?.languages);
  fillSelect(goal, GOALS, preferences?.goal ?? "", "Choose a goal");
  fillDifficulties(preferences?.difficulties ?? []);
  fillSelects(habitSelects, HABIT_CHOICES, preferences?.habits);
  fillSelect(contact, CONTACT_CHOICES, preferences?.contact ?? "", "Choose the contact");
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
  createDifficultyChoices();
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
