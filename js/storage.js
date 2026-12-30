// Saves and loads the data of the app in localStorage.
// The storage is a parameter, so that tests can use a fake one.

import { findAccountErrors } from "./logic/account-rules.js";

const KEY = "blokmatch";

function emptyData() {
  return { profile: null, loggedIn: false };
}

function isProfile(profile) {
  const { username, age, profilePicture, pictures } = profile;
  const hasRightTypes =
    typeof username === "string" &&
    typeof age === "string" &&
    (profilePicture === null || typeof profilePicture === "string") &&
    Array.isArray(pictures) &&
    pictures.every((picture) => typeof picture === "string");
  return hasRightTypes && Object.keys(findAccountErrors(profile)).length === 0;
}

// Returns the saved data. If it is damaged, returns empty data and damaged: true.
export function loadData(storage = window.localStorage) {
  const text = storage.getItem(KEY);
  if (text === null) return { ...emptyData(), damaged: false };

  try {
    const { profile, loggedIn } = JSON.parse(text);
    if (isProfile(profile) && typeof loggedIn === "boolean") {
      return { profile, loggedIn, damaged: false };
    }
  } catch {
    // The text is not JSON, or it holds no profile: treated as damaged below.
  }
  return { ...emptyData(), damaged: true };
}

// Returns false if the browser refuses, for example because the storage is full.
// The browser then keeps the data that was already saved.
export function saveData({ profile, loggedIn }, storage = window.localStorage) {
  try {
    storage.setItem(KEY, JSON.stringify({ profile, loggedIn }));
    return true;
  } catch {
    return false;
  }
}

export function deleteData(storage = window.localStorage) {
  storage.removeItem(KEY);
}
