// The difficulties that the user types, inside the preferences form.

import { createField, createTextInput } from "./form-fields.js";
import { checkName } from "./logic/checks.js";
import { MAX_DIFFICULTIES } from "./logic/preference-rules.js";
import { createRowElement, createRowList } from "./row-list.js";

function createDifficultyRow(text, onRemove) {
  const input = createTextInput(text ?? "");
  const field = createField("Other difficulty", input);

  function read() {
    return input.value.trim();
  }

  function showErrors() {
    field.showError(checkName(read()) ?? "");
  }

  const element = createRowElement([field.element], "Remove difficulty", onRemove);
  return { element, focus: () => input.focus(), read, showErrors };
}

export const difficultyList = createRowList({
  list: document.querySelector("#difficulty-list"),
  addButton: document.querySelector("#add-difficulty"),
  maxRows: MAX_DIFFICULTIES,
  createRow: createDifficultyRow,
});
