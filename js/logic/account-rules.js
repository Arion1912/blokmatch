// The rules for the account part of a profile (specification, section 3).
// Only checks values: this file does not know the page or the storage.

export const MIN_AGE = 18;
export const MAX_AGE = 99;
export const MIN_PICTURES = 4;
export const MAX_PICTURES = 6;

const GENDERS = ["woman", "man"];
const STUDY_WITH = ["everyone", "women", "men"];
const USERNAME_PATTERN = /^[A-Za-z0-9._-]{3,20}$/;

function checkUsername(username) {
  if (username === "") return "Enter a username.";
  if (!USERNAME_PATTERN.test(username)) {
    return "Use 3 to 20 characters: letters, digits, dot, hyphen or underscore.";
  }
  return null;
}

// The age is text, because it comes from an input field.
function checkAge(age) {
  if (age === "") return "Enter your age.";
  if (!/^\d+$/.test(age)) return "Enter your age as a whole number.";
  if (Number(age) < MIN_AGE) return `You must be at least ${MIN_AGE} to use Blokmatch.`;
  if (Number(age) > MAX_AGE) return `Enter an age up to ${MAX_AGE}.`;
  return null;
}

function checkPictures(pictures) {
  if (pictures.length < MIN_PICTURES) {
    return `Add at least ${MIN_PICTURES} pictures. You have ${pictures.length}.`;
  }
  if (pictures.length > MAX_PICTURES) {
    return `Use at most ${MAX_PICTURES} pictures. You have ${pictures.length}.`;
  }
  return null;
}

// Returns an object with a message for each wrong field.
// An empty object means that everything is right.
export function findAccountErrors(account) {
  const messages = {
    username: checkUsername(account.username),
    age: checkAge(account.age),
    gender: GENDERS.includes(account.gender) ? null : "Choose your gender.",
    studyWith: STUDY_WITH.includes(account.studyWith) ? null : "Choose who you want to study with.",
    pictures: checkPictures(account.pictures),
  };

  const wrongFields = Object.entries(messages).filter(([, message]) => message !== null);
  return Object.fromEntries(wrongFields);
}
