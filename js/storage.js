// Saves and loads the data of the app in localStorage.
// The storage is a parameter, so that tests can use a fake one.

import { findAccountErrors } from "./logic/account-rules.js";
import { isWaiting } from "./logic/answers.js";
import { isChats } from "./logic/chat-rules.js";
import { findLocationErrors } from "./logic/location-rules.js";
import { upgradeProfile } from "./logic/older-profile.js";
import { findPreferenceErrors } from "./logic/preference-rules.js";
import { getNextStep } from "./logic/profile-steps.js";
import { SWIPE_RESULTS } from "./logic/ranking.js";
import { isSessionList } from "./logic/session-rules.js";
import { findStudyErrors } from "./logic/study-rules.js";

const KEY = "blokmatch";

function emptyData() {
  return { profile: null, loggedIn: false, swipes: {}, waiting: {}, sessions: [], chats: {} };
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

// Matches are compared with the whole profile, so they need a complete one.
function hasPossibleMatches(profile, { swipes, waiting }) {
  const hasMatches = Object.values(swipes).includes("match") || Object.keys(waiting).length > 0;
  return !hasMatches || getNextStep(profile) === null;
}

function hasRightParts({ loggedIn, swipes, waiting, sessions, chats }) {
  return (
    typeof loggedIn === "boolean" &&
    isSwipes(swipes) &&
    isWaiting(waiting) &&
    isSessionList(sessions) &&
    isChats(chats)
  );
}

// Returns the saved data. If it is damaged, returns empty data and damaged: true.
export function loadData(storage = window.localStorage) {
  const text = storage.getItem(KEY);
  if (text === null) return { ...emptyData(), damaged: false };

  try {
    // Data from an older version does not have all parts yet.
    const data = { ...emptyData(), ...JSON.parse(text) };
    const profile = upgradeProfile(data.profile);
    if (isProfile(profile) && hasRightParts(data) && hasPossibleMatches(profile, data)) {
      return { ...data, profile, damaged: false };
    }
  } catch {
    // The text is not JSON, or the profile has wrong types: treated as damaged below.
  }
  return { ...emptyData(), damaged: true };
}

// Returns false if the browser refuses, for example because the storage is full.
// The browser then keeps the data that was already saved.
export function saveData(data, storage = window.localStorage) {
  const { profile, loggedIn, swipes, waiting, sessions, chats } = data;
  try {
    storage.setItem(KEY, JSON.stringify({ profile, loggedIn, swipes, waiting, sessions, chats }));
    return true;
  } catch {
    return false;
  }
}

export function deleteData(storage = window.localStorage) {
  storage.removeItem(KEY);
}
