// Small checks that several rule files use.

const MIN_NAME_LENGTH = 2;
const MAX_NAME_LENGTH = 60;

// Keeps only the fields that have a message.
export function onlyErrors(messages) {
  return Object.fromEntries(Object.entries(messages).filter(([, message]) => message !== null));
}

// Returns the message if no option has this id, or null if the choice is right.
export function checkChoice(options, id, message) {
  return options.some((option) => option.id === id) ? null : message;
}

// For short names that the user types, such as a course.
export function checkName(name) {
  const { length } = name.trim();
  if (length < MIN_NAME_LENGTH || length > MAX_NAME_LENGTH) {
    return `Use ${MIN_NAME_LENGTH} to ${MAX_NAME_LENGTH} characters.`;
  }
  return null;
}

// "Databases" and " databases " are the same text.
export function isSameText(textA, textB) {
  return textA.trim().toLowerCase() === textB.trim().toLowerCase();
}

export function hasDoubles(texts) {
  return texts.some((text, index) => texts.slice(index + 1).some((other) => isSameText(text, other)));
}
