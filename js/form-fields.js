// Small helpers for form fields, shared by the forms of the profile.

// Shows a message at a field of the page, or removes it if the text is empty.
// The field has data-field="name", and its message has the id "name-error".
export function showFieldError(name, text) {
  document.querySelector(`#${name}-error`).textContent = text;
  const input = document.querySelector(`[data-field="${name}"]`);
  input.setAttribute("aria-invalid", String(text !== ""));
}
