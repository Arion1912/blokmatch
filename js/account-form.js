// The form for the account part of the profile. Used to create and to edit.

import { fillAge, startAgeSlider } from "./age-slider.js";
import { showFieldError } from "./form-fields.js";
import { MAX_PICTURES, findAccountErrors } from "./logic/account-rules.js";
import { findFileError } from "./logic/picture-rules.js";
import { readPicture } from "./picture-file.js";

const form = document.querySelector("#account-form");
const status = document.querySelector("#account-status");
const saveButton = document.querySelector("#save-account");
const profilePictureInput = document.querySelector("#profile-picture");
const picturesInput = document.querySelector("#pictures");
const profilePictureList = document.querySelector("#profile-picture-list");
const pictureList = document.querySelector("#picture-list");

// The chosen pictures. A file input cannot hold pictures that were saved before.
let profilePicture = null;
let pictures = [];

function showErrors(errors) {
  for (const field of ["username", "age", "isAdult", "gender", "studyWith", "profilePicture", "pictures"]) {
    showFieldError(field, errors[field] ?? "");
  }
}

function createPictureItem(source, label, onRemove) {
  const image = document.createElement("img");
  image.src = source;
  image.alt = label;

  const button = document.createElement("button");
  button.type = "button";
  button.textContent = "Remove";
  button.setAttribute("aria-label", `Remove ${label.toLowerCase()}`);
  button.addEventListener("click", onRemove);

  const item = document.createElement("li");
  item.append(image, button);
  return item;
}

function showPictures() {
  profilePictureList.replaceChildren();
  if (profilePicture !== null) {
    const item = createPictureItem(profilePicture, "Profile picture", () => {
      profilePicture = null;
      showPictures();
      profilePictureInput.focus();
    });
    profilePictureList.append(item);
  }

  const items = pictures.map((source, index) =>
    createPictureItem(source, `Picture ${index + 1}`, () => {
      pictures = pictures.filter((_, other) => other !== index);
      showPictures();
      picturesInput.focus();
    })
  );
  pictureList.replaceChildren(...items);
}

// Returns the usable pictures, and a message for each file that is not usable.
async function readFiles(files) {
  const sources = [];
  const problems = [];
  for (const file of files) {
    const problem = findFileError(file);
    if (problem !== null) {
      problems.push(problem);
      continue;
    }
    try {
      sources.push(await readPicture(file));
    } catch {
      problems.push(`"${file.name}" cannot be opened as a picture.`);
    }
  }
  return { sources, problems };
}

// Nothing can be saved or added while pictures are being read.
function setBusy(isBusy) {
  saveButton.disabled = isBusy;
  profilePictureInput.disabled = isBusy;
  picturesInput.disabled = isBusy;
  status.textContent = isBusy ? "Reading pictures..." : "";
}

async function addProfilePicture() {
  setBusy(true);
  const { sources, problems } = await readFiles(profilePictureInput.files);
  profilePictureInput.value = "";
  setBusy(false);

  if (sources.length > 0) profilePicture = sources[0];
  showPictures();
  showFieldError("profilePicture", problems.join(" "));
}

async function addPictures() {
  const files = Array.from(picturesInput.files);
  const free = MAX_PICTURES - pictures.length;

  setBusy(true);
  const { sources, problems } = await readFiles(files.slice(0, free));
  picturesInput.value = "";
  setBusy(false);

  if (files.length > free) {
    problems.push(`You can add at most ${MAX_PICTURES} pictures. The others were skipped.`);
  }
  pictures = [...pictures, ...sources];
  showPictures();
  showFieldError("pictures", problems.join(" "));
}

function readAccount() {
  const values = new FormData(form);
  return {
    username: values.get("username").trim(),
    age: values.get("age"),
    isAdult: form.elements.isAdult.checked,
    gender: values.get("gender") ?? "",
    studyWith: values.get("studyWith"),
    profilePicture,
    pictures,
  };
}

// Fills the form with a profile, or makes it empty for a new one.
export function fillAccountForm(profile) {
  form.reset();
  fillAge(profile?.age);
  profilePicture = profile?.profilePicture ?? null;
  pictures = profile?.pictures ?? [];
  if (profile !== null) {
    form.elements.username.value = profile.username;
    form.elements.isAdult.checked = profile.isAdult;
    form.elements.gender.value = profile.gender;
    form.elements.studyWith.value = profile.studyWith;
  }
  status.textContent = "";
  showErrors({});
  showPictures();
}

export function showAccountStatus(text) {
  status.textContent = text;
}

// onSave gets the account, only if everything in it is right.
export function startAccountForm(onSave) {
  startAgeSlider();
  profilePictureInput.addEventListener("change", addProfilePicture);
  picturesInput.addEventListener("change", addPictures);
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const account = readAccount();
    const errors = findAccountErrors(account);
    showErrors(errors);
    status.textContent = "";

    const [firstWrongField] = Object.keys(errors);
    if (firstWrongField === undefined) {
      onSave(account);
    } else {
      document.querySelector(`[data-field="${firstWrongField}"]`).focus();
    }
  });
}
