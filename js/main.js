// Starts the app and connects its parts. Each part has its own file.

import { fillAccountForm, showAccountStatus, startAccountForm } from "./account-form.js";
import { showAvatar } from "./avatar.js";
import { demoProfile } from "./demo-profile.js";
import { fillLocationForm, showLocationStatus, startLocationForm } from "./location-form.js";
import { lockScreen, startNavigation, unlockScreens } from "./navigation.js";
import {
  fillPreferenceForm,
  showPreferenceStatus,
  startPreferenceForm,
} from "./preference-form.js";
import { fillStartScreen, startStartScreen } from "./start-screen.js";
import { deleteData, loadData, saveData } from "./storage.js";
import { showSwipePage, startSwipePage } from "./swipe-page.js";
import { fillStudyForm, showStudyStatus, startStudyForm } from "./study-form.js";

const STORAGE_FULL = "This does not fit in the storage of your browser. Nothing was saved. Try fewer pictures.";

const profileTitle = document.querySelector("#profile-title");
const cancelButton = document.querySelector("#cancel-create");
const nextSteps = document.querySelector("#profile-next-steps");

let { profile, loggedIn, swipes, damaged } = loadData();

// The profile screen has two uses: creating a new profile and editing your own.
function prepareProfileScreen() {
  const isNew = profile === null;
  profileTitle.textContent = isNew ? "Create your profile" : "Your profile";
  cancelButton.hidden = !isNew;
  nextSteps.hidden = isNew;
  fillAccountForm(profile);
  fillStudyForm(profile?.studies ?? null);
  fillPreferenceForm(profile?.preferences ?? null);
  fillLocationForm(profile?.location ?? null);
}

function openStart() {
  fillStartScreen(profile);
  lockScreen("start");
}

function openCreate() {
  prepareProfileScreen();
  lockScreen("profile");
}

function openApp(screen) {
  showAvatar(profile);
  showSwipePage(profile, swipes);
  prepareProfileScreen();
  unlockScreens(screen);
}

function useDemo() {
  if (saveProfile(demoProfile)) {
    openApp("discover");
  } else {
    fillStartScreen(null, STORAGE_FULL);
  }
}

// Returns false if the browser cannot save it. The old profile then stays.
function saveProfile(changedProfile) {
  const isSaved = saveData({ profile: changedProfile, loggedIn: true, swipes });
  if (isSaved) {
    profile = changedProfile;
    showSwipePage(profile, swipes);
  }
  return isSaved;
}

function saveAccount(account) {
  const isNew = profile === null;
  if (!saveProfile({ studies: null, preferences: null, location: null, ...profile, ...account })) {
    showAccountStatus(STORAGE_FULL);
    return;
  }
  if (isNew) openApp("profile");
  showAvatar(profile);
  showAccountStatus(isNew ? "Your account is saved. Now add your studies below." : "Your profile is saved.");
}

function saveStudies(studies) {
  const isSaved = saveProfile({ ...profile, studies });
  showStudyStatus(isSaved ? "Your studies are saved." : STORAGE_FULL);
}

function savePreferences(preferences) {
  const isSaved = saveProfile({ ...profile, preferences });
  showPreferenceStatus(isSaved ? "Your preferences are saved." : STORAGE_FULL);
}

function saveLocation(location) {
  const isSaved = saveProfile({ ...profile, location });
  showLocationStatus(isSaved ? "Your study places are saved." : STORAGE_FULL);
}

function saveSwipe(studentId, result) {
  const changedSwipes = { ...swipes, [studentId]: result };
  const isSaved = saveData({ profile, loggedIn: true, swipes: changedSwipes });
  if (isSaved) swipes = changedSwipes;
  return isSaved;
}

function continueWithProfile() {
  saveData({ profile, loggedIn: true, swipes });
  openApp("discover");
}

function logOut() {
  saveData({ profile, loggedIn: false, swipes });
  openStart();
}

function deleteProfile() {
  if (!window.confirm("Delete your profile? You cannot undo this.")) return;
  deleteData();
  profile = null;
  swipes = {};
  openStart();
}

startStartScreen({ onCreate: openCreate, onDemo: useDemo, onContinue: continueWithProfile });
startAccountForm(saveAccount);
startStudyForm(saveStudies);
startPreferenceForm(savePreferences);
startLocationForm(saveLocation);
startSwipePage(saveSwipe);
cancelButton.addEventListener("click", openStart);
document.querySelector("#log-out").addEventListener("click", logOut);
document.querySelector("#delete-profile").addEventListener("click", deleteProfile);

if (loggedIn) {
  showAvatar(profile);
  showSwipePage(profile, swipes);
  prepareProfileScreen();
  startNavigation();
} else {
  fillStartScreen(profile, damaged ? "Your saved data was damaged, so you start again." : "");
  startNavigation("start");
}
