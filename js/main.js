// Starts the app and connects its parts. Each part has its own file.

import { fillAccountForm, showAccountStatus, startAccountForm } from "./account-form.js";
import { showAvatar } from "./avatar.js";
import { demoProfile } from "./demo-profile.js";
import { fillLocationForm, showLocationStatus, startLocationForm } from "./location-form.js";
import { acceptAnswers, findStudents, getAnswered, getAnswerTime, getNextAnswerTime } from "./logic/answers.js";
import { getNextStep } from "./logic/profile-steps.js";
import { hideMatchNotice, showMatchNotice, startMatchNotice } from "./match-notice.js";
import { chooseMatch, showMatchesPage, showMatchList, startMatchesPage } from "./matches-page.js";
import { lockScreen, startNavigation, unlockScreens } from "./navigation.js";
import {
  fillPreferenceForm,
  showPreferenceStatus,
  startPreferenceForm,
} from "./preference-form.js";
import { goToStep, showSteps } from "./profile-steps.js";
import { planSessionWith, showNewMatches, showSessionsPage, startSessionsPage } from "./sessions-page.js";
import { fillStartScreen, startStartScreen } from "./start-screen.js";
import { deleteData, loadData, saveData } from "./storage.js";
import { students } from "./students.js";
import { showSwipePage, showWelcome, startSwipePage } from "./swipe-page.js";
import { fillStudyForm, showStudyStatus, startStudyForm } from "./study-form.js";

const STORAGE_FULL = "This does not fit in the storage of your browser. Nothing was saved. Try fewer pictures.";

const profileTitle = document.querySelector("#profile-title");
const cancelButton = document.querySelector("#cancel-create");
const nextSteps = document.querySelector("#profile-next-steps");

let answerTimer = null;

// data has everything that is saved: profile, loggedIn, swipes, waiting, sessions and chats.
let { damaged, ...data } = loadData();

// Returns false if the browser cannot save the changes. The old data then stays.
function save(changes) {
  const changedData = { ...data, ...changes };
  const isSaved = saveData(changedData);
  if (isSaved) data = changedData;
  return isSaved;
}

// Shows the screens that depend on the profile and the swipes.
function showPages() {
  showAvatar(data.profile);
  showSwipePage(data.profile, data.swipes);
  showMatchesPage(data);
  showSessionsPage(data);
}

// The profile screen has two uses: creating a new profile and editing your own.
function prepareProfileScreen() {
  const { profile } = data;
  const isNew = profile === null;
  profileTitle.textContent = isNew ? "Create your profile" : "Your profile";
  cancelButton.hidden = !isNew;
  nextSteps.hidden = isNew;
  showSteps(profile);
  fillAccountForm(profile);
  fillStudyForm(profile?.studies ?? null);
  fillPreferenceForm(profile?.preferences ?? null);
  fillLocationForm(profile?.location ?? null);
}

function openStart() {
  hideMatchNotice();
  fillStartScreen(data.profile);
  lockScreen("start");
}

function openCreate() {
  prepareProfileScreen();
  lockScreen("profile");
}

function openApp(screen) {
  showPages();
  prepareProfileScreen();
  unlockScreens(screen);
  checkAnswers();
}

function useDemo() {
  if (saveProfile(demoProfile)) {
    openApp("discover");
  } else {
    fillStartScreen(null, STORAGE_FULL);
  }
}

// Returns false if the browser cannot save it. The old profile then stays.
function saveProfile(profile) {
  const isSaved = save({ profile, loggedIn: true });
  if (isSaved) showPages();
  return isSaved;
}

// Saves one step of the profile and goes to the next empty one. The user stays
// here if the profile was already complete.
function saveStep(changes, showStatus, savedText) {
  const oldProfile = data.profile;
  if (!saveProfile({ ...oldProfile, ...changes })) {
    showStatus(STORAGE_FULL);
    return;
  }
  if (oldProfile === null) openApp("profile");
  showStatus(savedText);
  showSteps(data.profile);
  if (getNextStep(oldProfile) === null) return;

  const nextStep = getNextStep(data.profile);
  if (nextStep !== null) {
    goToStep(nextStep, `${savedText} This is the next step.`);
    return;
  }
  showWelcome(data.profile.username);
  window.location.hash = "discover";
}

function saveAccount(account) {
  const emptySteps = { studies: null, preferences: null, location: null };
  const changes = data.profile === null ? { ...emptySteps, ...account } : account;
  saveStep(changes, showAccountStatus, "Your account is saved.");
}

function saveStudies(studies) {
  saveStep({ studies }, showStudyStatus, "Your studies are saved.");
}

function savePreferences(preferences) {
  saveStep({ preferences }, showPreferenceStatus, "Your preferences are saved.");
}

function saveLocation(location) {
  saveStep({ location }, showLocationStatus, "Your study places are saved.");
}

// A match is only shown when the other student has answered.
function saveSwipe(studentId, result) {
  const isMatch = result === "match";
  const waiting = isMatch
    ? { ...data.waiting, [studentId]: getAnswerTime(Date.now(), Math.random) }
    : data.waiting;
  const isSaved = save({ swipes: { ...data.swipes, [studentId]: isMatch ? "right" : result }, waiting });
  if (isSaved) checkAnswers();
  return isSaved;
}

// Shows the answers that came in, and waits for the next one.
function checkAnswers() {
  clearTimeout(answerTimer);
  if (!data.loggedIn) return;
  const answeredIds = getAnswered(data.waiting, Date.now());
  if (answeredIds.length > 0) {
    // If the storage is full, the answers wait until the next swipe or visit.
    if (!save(acceptAnswers(data, answeredIds))) return;
    showMatchList(data);
    showNewMatches(data);
    const newMatches = findStudents(answeredIds, students);
    if (newMatches.length > 0) showMatchNotice(newMatches);
  }
  const nextTime = getNextAnswerTime(data.waiting);
  if (nextTime !== null) answerTimer = setTimeout(checkAnswers, nextTime - Date.now());
}

function openMatch(studentId) {
  chooseMatch(studentId);
  window.location.hash = "matches";
}

function saveMessages(studentId, messages) {
  return save({ chats: { ...data.chats, [studentId]: messages } });
}

function saveSessions(sessions) {
  const isSaved = save({ sessions });
  if (isSaved) showSessionsPage(data);
  return isSaved;
}

function planSession(studentId) {
  planSessionWith(studentId);
  window.location.hash = "sessions";
}

function continueWithProfile() {
  save({ loggedIn: true });
  openApp("discover");
}

function logOut() {
  save({ loggedIn: false });
  openStart();
}

function deleteProfile() {
  if (!window.confirm("Delete your profile, matches, sessions and messages? You cannot undo this.")) return;
  deleteData();
  ({ damaged, ...data } = loadData());
  openStart();
}

startStartScreen({ onCreate: openCreate, onDemo: useDemo, onContinue: continueWithProfile });
startAccountForm(saveAccount);
startStudyForm(saveStudies);
startPreferenceForm(savePreferences);
startLocationForm(saveLocation);
startSwipePage(saveSwipe);
startMatchesPage({ onMessages: saveMessages, onPlan: planSession });
startSessionsPage(saveSessions);
startMatchNotice(openMatch);
cancelButton.addEventListener("click", openStart);
document.querySelector("#log-out").addEventListener("click", logOut);
document.querySelector("#delete-profile").addEventListener("click", deleteProfile);

if (data.loggedIn) {
  showPages();
  prepareProfileScreen();
  startNavigation();
  checkAnswers();
} else {
  fillStartScreen(data.profile, damaged ? "Your saved data was damaged, so you start again." : "");
  startNavigation("start");
}
