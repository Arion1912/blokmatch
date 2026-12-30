// The courses that the user is studying, inside the studies form.

import { createField, createTextInput, fillSelect } from "./form-fields.js";
import { MAX_COURSES, findCourseErrors, parseChapters } from "./logic/study-rules.js";
import { createRowElement, createRowList } from "./row-list.js";

const HELP_OPTIONS = [
  { id: "yes", label: "Yes" },
  { id: "no", label: "No" },
];

// The select holds text. The data holds true, false, or null for no choice yet.
function toHelpId(needsHelp) {
  if (needsHelp === null) return "";
  return needsHelp ? "yes" : "no";
}

function toNeedsHelp(helpId) {
  return helpId === "" ? null : helpId === "yes";
}

function createChapterInput(chapter) {
  const input = createTextInput(chapter ?? "");
  input.inputMode = "numeric";
  return input;
}

function createCourseRow(course, onRemove) {
  const name = createTextInput(course?.name ?? "");
  name.setAttribute("list", "course-suggestions");
  const help = document.createElement("select");
  fillSelect(help, HELP_OPTIONS, toHelpId(course?.needsHelp ?? null), "Choose yes or no");
  const from = createChapterInput(course?.chapters?.from);
  const to = createChapterInput(course?.chapters?.to);

  const nameField = createField("Course", name);
  const helpField = createField("I need help", help);
  const fromField = createField("From chapter (optional)", from);
  const toField = createField("To chapter (optional)", to);

  function read() {
    return {
      name: name.value.trim(),
      needsHelp: toNeedsHelp(help.value),
      chapters: parseChapters(from.value, to.value),
    };
  }

  function showErrors() {
    const errors = findCourseErrors(read());
    nameField.showError(errors.name);
    helpField.showError(errors.needsHelp);
    fromField.showError(errors.chapters);
  }

  const fields = [nameField, helpField, fromField, toField].map((field) => field.element);
  const element = createRowElement(fields, "Remove course", onRemove);
  return { element, focus: () => name.focus(), read, showErrors };
}

export const courseList = createRowList({
  list: document.querySelector("#course-list"),
  addButton: document.querySelector("#add-course"),
  maxRows: MAX_COURSES,
  createRow: createCourseRow,
});
