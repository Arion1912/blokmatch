// Fixed choices with checkboxes, plus a list where the user types other ones.
// Used for the difficulties and for the apps.

import { createField, createTextInput } from "./form-fields.js";
import { checkName } from "./logic/checks.js";
import { createRowElement, createRowList } from "./row-list.js";

function createTypedRow(name, text, onRemove) {
  const input = createTextInput(text ?? "");
  const field = createField(`Other ${name}`, input);

  function read() {
    return input.value.trim();
  }

  function showErrors() {
    field.showError(checkName(read()) ?? "");
  }

  const element = createRowElement([field.element], `Remove ${name}`, onRemove);
  return { element, focus: () => input.focus(), read, showErrors };
}

function createCheckbox({ id, label }) {
  const checkbox = document.createElement("input");
  checkbox.type = "checkbox";
  checkbox.value = id;
  const element = document.createElement("label");
  element.append(checkbox, ` ${label}`);
  return element;
}

// name is the word for one item, for example "difficulty". The page has the
// elements "difficulty-choices", "difficulty-list" and "add-difficulty".
// A value is the id of a fixed choice, or the text that the user typed.
export function createChoiceList({ name, choices, max }) {
  const container = document.querySelector(`#${name}-choices`);
  container.append(...choices.map(createCheckbox));
  const typedList = createRowList({
    list: document.querySelector(`#${name}-list`),
    addButton: document.querySelector(`#add-${name}`),
    maxRows: max,
    createRow: (text, onRemove) => createTypedRow(name, text, onRemove),
  });

  return {
    fill(values) {
      for (const checkbox of container.querySelectorAll("input")) {
        checkbox.checked = values.includes(checkbox.value);
      }
      typedList.fill(values.filter((value) => !choices.some(({ id }) => id === value)));
    },
    read() {
      const checked = Array.from(container.querySelectorAll("input:checked"));
      return [...checked.map((checkbox) => checkbox.value), ...typedList.read()];
    },
    showErrors: typedList.showErrors,
  };
}
