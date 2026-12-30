// Starts the app and connects its parts. Each part has its own file.

import { fillAccountForm, showAccountStatus, startAccountForm } from "./account-form.js";
import { demoProfile } from "./demo-profile.js";
import { lockScreen, startNavigation, unlockScreens } from "./navigation.js";
import { fillStartScreen, startStartScreen } from "./start-screen.js";
import { deleteData, loadData, saveData } from "./storage.js";

const STORAGE_FULL = "This does not fit in the storage of your browser. Nothing was saved. Try fewer pictures.";

const profileTitle = document.querySelector("#profile-title");
const cancelButton = document.querySelector("#cancel-create");
const accountActions = document.querySelector("#account-actions");

let { profile, loggedIn, damaged } = loadData();

// The profile screen has two uses: creating a new profile and editing your own.
function prepareProfileScreen() {
  const isNew = profile === null;
  profileTitle.textContent = isNew ? "Create your profile" : "Your profile";
  cancelButton.hidden = !isNew;
  accountActions.hidden = isNew;
  fillAccountForm(profile);
}

function openStart() {
  fillStartScreen(profile);
  lockScreen("start");
}

function openCreate() {
  prepareProfileScreen();
  lockScreen("profile");
}

function openApp() {
  prepareProfileScreen();
  unlockScreens("discover");
}

function useDemo() {
  if (saveData({ profile: demoProfile, loggedIn: true })) {
    profile = demoProfile;
    openApp();
  } else {
    fillStartScreen(null, STORAGE_FULL);
  }
}

function saveAccount(account) {
  const isNew = profile === null;
  const changed = { ...profile, ...account };
  if (!saveData({ profile: changed, loggedIn: true })) {
    showAccountStatus(STORAGE_FULL);
    return;
  }
  profile = changed;
  if (isNew) {
    openApp();
  } else {
    showAccountStatus("Your profile is saved.");
  }
}

function continueWithProfile() {
  saveData({ profile, loggedIn: true });
  openApp();
}

function logOut() {
  saveData({ profile, loggedIn: false });
  openStart();
}

function deleteProfile() {
  if (!window.confirm("Delete your profile? You cannot undo this.")) return;
  deleteData();
  profile = null;
  openStart();
}

startStartScreen({ onCreate: openCreate, onDemo: useDemo, onContinue: continueWithProfile });
startAccountForm(saveAccount);
cancelButton.addEventListener("click", openStart);
document.querySelector("#log-out").addEventListener("click", logOut);
document.querySelector("#delete-profile").addEventListener("click", deleteProfile);

if (loggedIn) {
  prepareProfileScreen();
  startNavigation();
} else {
  fillStartScreen(profile, damaged ? "Your saved data was damaged, so you start again." : "");
  startNavigation("start");
}
