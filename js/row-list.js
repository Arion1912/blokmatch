// A list of rows in a form, where the user can add and remove rows.
// Used for the courses, the knowledge topics and the typed choices.
//
// createRow gets a value (or null for an empty row) and a function to remove the
// row. It returns an object with: element, focus, read and showErrors.

export function createRowList({ list, addButton, maxRows, createRow }) {
  let rows = [];

  function updateAddButton() {
    addButton.disabled = rows.length >= maxRows;
  }

  function removeRow(row) {
    rows = rows.filter((other) => other !== row);
    row.element.remove();
    updateAddButton();
    addButton.focus();
  }

  function addRow(value) {
    const row = createRow(value, () => removeRow(row));
    rows.push(row);
    list.append(row.element);
    updateAddButton();
    return row;
  }

  addButton.addEventListener("click", () => addRow(null).focus());

  return {
    fill(values) {
      rows = [];
      list.replaceChildren();
      for (const value of values) addRow(value);
      updateAddButton();
    },
    read() {
      return rows.map((row) => row.read());
    },
    showErrors() {
      for (const row of rows) row.showErrors();
    },
  };
}

// The frame of one row: the fields, and a button to remove the row.
export function createRowElement(fields, removeLabel, onRemove) {
  const button = document.createElement("button");
  button.type = "button";
  button.textContent = removeLabel;
  button.addEventListener("click", onRemove);

  const element = document.createElement("li");
  element.className = "row";
  element.append(...fields, button);
  return element;
}
