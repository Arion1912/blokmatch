// The form for the studies part of the profile.

import { fillCards, readCards } from "./choice-cards.js";
import { courseList } from "./course-list.js";
import { fillSelect, showFieldError } from "./form-fields.js";
import { knowledgeList } from "./knowledge-list.js";
import { LEVELS, getCourseSuggestions, getFields, getYears } from "./logic/study-options.js";
import { findStudyErrors } from "./logic/study-rules.js";

const TEXT_FIELDS = ["school", "campus", "programme"];
const ALL_FIELDS = ["level", "year", "field", ...TEXT_FIELDS, "courses", "knowledge"];

const form = document.querySelector("#study-form");
const status = document.querySelector("#study-status");
const suggestions = document.querySelector("#course-suggestions");
const fieldCards = document.querySelector("#field-cards");
const fieldHint = document.querySelector("#field-hint");
const { level, year } = form.elements;

function showSuggestions() {
  const options = getCourseSuggestions(readCards(fieldCards)).map((name) => new Option(name, name));
  suggestions.replaceChildren(...options);
}

// Shows the years and fields of the chosen level. A year or field that does not
// fit the level becomes empty.
function showLevelOptions(yearId, fieldId) {
  const hasLevel = level.value !== "";
  fillSelect(year, getYears(level.value), yearId, hasLevel ? "Choose a year" : "Choose a level first");
  fillCards(fieldCards, "field", getFields(level.value), fieldId);
  fieldHint.hidden = hasLevel;
  showSuggestions();
}

function showErrors(errors) {
  for (const name of ALL_FIELDS) {
    showFieldError(name, errors[name] ?? "");
  }
}

function readStudies() {
  const studies = {
    level: level.value,
    year: year.value,
    field: readCards(fieldCards),
    courses: courseList.read(),
    knowledge: knowledgeList.read(),
  };
  for (const name of TEXT_FIELDS) {
    studies[name] = form.elements[name].value.trim();
  }
  return studies;
}

// Fills the form with saved studies, or makes it empty if there are none.
export function fillStudyForm(studies) {
  fillSelect(level, LEVELS, studies?.level ?? "", "Choose a level");
  showLevelOptions(studies?.year ?? "", studies?.field ?? "");
  for (const name of TEXT_FIELDS) {
    form.elements[name].value = studies?.[name] ?? "";
  }
  courseList.fill(studies?.courses ?? []);
  knowledgeList.fill(studies?.knowledge ?? []);
  status.textContent = "";
  showErrors({});
}

export function showStudyStatus(text) {
  status.textContent = text;
}

// onSave gets the studies, only if everything in them is right.
export function startStudyForm(onSave) {
  level.addEventListener("change", () => showLevelOptions(year.value, readCards(fieldCards)));
  fieldCards.addEventListener("change", showSuggestions);
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const studies = readStudies();
    const errors = findStudyErrors(studies);
    showErrors(errors);
    courseList.showErrors();
    knowledgeList.showErrors();
    status.textContent = "";

    if (Object.keys(errors).length === 0) {
      onSave(studies);
    } else {
      form.querySelector('[aria-invalid="true"]').focus();
    }
  });
}
