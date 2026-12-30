// Small helpers for form fields, shared by the forms of the profile.

let fieldCount = 0;

// Shows a message at a field of the page, or removes it if the text is empty.
// The field has data-field="name", and its message has the id "name-error".
export function showFieldError(name, text) {
  document.querySelector(`#${name}-error`).textContent = text;
  const input = document.querySelector(`[data-field="${name}"]`);
  input.setAttribute("aria-invalid", String(text !== ""));
}

// Makes a label, a control (input, select or textarea) and room for a message.
export function createField(labelText, control) {
  fieldCount += 1;
  control.id = `field-${fieldCount}`;

  const label = document.createElement("label");
  label.htmlFor = control.id;
  label.textContent = labelText;

  const error = document.createElement("p");
  error.id = `${control.id}-error`;
  error.className = "error";
  control.setAttribute("aria-describedby", error.id);

  const element = document.createElement("div");
  element.className = "field";
  element.append(label, control, error);

  function showError(text = "") {
    error.textContent = text;
    control.setAttribute("aria-invalid", String(text !== ""));
  }

  return { element, showError };
}

export function createTextInput(value) {
  const input = document.createElement("input");
  input.autocomplete = "off";
  input.value = value;
  return input;
}

// Fills a select with options. The first one is empty and asks for a choice.
// A chosen value that is not in the options becomes empty.
export function fillSelect(select, options, chosenId, emptyLabel) {
  const items = [{ id: "", label: emptyLabel }, ...options].map(
    ({ id, label }) => new Option(label, id)
  );
  select.replaceChildren(...items);
  const isAvailable = options.some((option) => option.id === chosenId);
  select.value = isAvailable ? chosenId : "";
}
