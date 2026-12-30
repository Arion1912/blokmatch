// Saves and loads the data of the app in localStorage.
// The storage is a parameter, so that tests can use a fake one.

import { findAccountErrors } from "./logic/account-rules.js";
import { findLocationErrors } from "./logic/location-rules.js";
import { upgradeProfile } from "./logic/older-profile.js";
import { findPreferenceErrors } from "./logic/preference-rules.js";
import { SWIPE_RESULTS } from "./logic/ranking.js";
import { findStudyErrors } from "./logic/study-rules.js";

const KEY = "blokmatch";

function emptyData() {
  return { profile: null, loggedIn: false, swipes: {} };
}

// A part of the profile is null until the user fills it in.
function isPart(part, findErrors) {
  return part === null || Object.keys(findErrors(part)).length === 0;
}

// Wrong types can make a rule throw an error. loadData catches that.
function isProfile(profile) {
  const { username, age, profilePicture, pictures, studies, preferences, location } = profile;
  const hasRightTypes =
    typeof username === "string" &&
    typeof age === "string" &&
    (profilePicture === null || typeof profilePicture === "string") &&
    Array.isArray(pictures) &&
    pictures.every((picture) => typeof picture === "string");
  return (
    hasRightTypes &&
    Object.keys(findAccountErrors(profile)).length === 0 &&
    isPart(studies, findStudyErrors) &&
    isPart(preferences, findPreferenceErrors) &&
    isPart(location, findLocationErrors)
  );
}

function isSwipes(swipes) {
  const isObject = typeof swipes === "object" && swipes !== null && !Array.isArray(swipes);
  return isObject && Object.values(swipes).every((result) => SWIPE_RESULTS.includes(result));
}

// Returns the saved data. If it is damaged, returns empty data and damaged: true.
export function loadData(storage = window.localStorage) {
  const text = storage.getItem(KEY);
  if (text === null) return { ...emptyData(), damaged: false };

  try {
    // Data from an older version has no swipes yet.
    const { profile: savedProfile, loggedIn, swipes = {} } = JSON.parse(text);
    const profile = upgradeProfile(savedProfile);
    if (isProfile(profile) && typeof loggedIn === "boolean" && isSwipes(swipes)) {
      return { profile, loggedIn, swipes, damaged: false };
    }
  } catch {
    // The text is not JSON, or the profile has wrong types: treated as damaged below.
  }
  return { ...emptyData(), damaged: true };
}

// Returns false if the browser refuses, for example because the storage is full.
// The browser then keeps the data that was already saved.
export function saveData({ profile, loggedIn, swipes }, storage = window.localStorage) {
  try {
    storage.setItem(KEY, JSON.stringify({ profile, loggedIn, swipes }));
    return true;
  } catch {
    return false;
  }
}

export function deleteData(storage = window.localStorage) {
  storage.removeItem(KEY);
}
