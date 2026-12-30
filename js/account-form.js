// The form for the account part of the profile. Used to create and to edit.

import { fillAge, startAgeSlider } from "./age-slider.js";
import { startCropDialog } from "./crop-dialog.js";
import { showFieldError } from "./form-fields.js";
import { findAccountErrors } from "./logic/account-rules.js";
import { fillPictures, readPictures, startPictureFields } from "./picture-fields.js";

const FIELDS = ["username", "age", "isAdult", "gender", "studyWith", "profilePicture", "pictures"];

const form = document.querySelector("#account-form");
const status = document.querySelector("#account-status");
const saveButton = document.querySelector("#save-account");

function showErrors(errors) {
  for (const field of FIELDS) {
    showFieldError(field, errors[field] ?? "");
  }
}

// Nothing can be saved while pictures are being read.
function setBusy(isBusy) {
  saveButton.disabled = isBusy;
  status.textContent = isBusy ? "Reading pictures..." : "";
}

function readAccount() {
  const values = new FormData(form);
  return {
    username: values.get("username").trim(),
    age: values.get("age"),
    isAdult: form.elements.isAdult.checked,
    gender: values.get("gender") ?? "",
    studyWith: values.get("studyWith"),
    ...readPictures(),
  };
}

// Fills the form with a profile, or makes it empty for a new one.
export function fillAccountForm(profile) {
  form.reset();
  fillAge(profile?.age);
  fillPictures(profile);
  if (profile !== null) {
    form.elements.username.value = profile.username;
    form.elements.isAdult.checked = profile.isAdult;
    form.elements.gender.value = profile.gender;
    form.elements.studyWith.value = profile.studyWith;
  }
  status.textContent = "";
  showErrors({});
}

export function showAccountStatus(text) {
  status.textContent = text;
}

// onSave gets the account, only if everything in it is right.
export function startAccountForm(onSave) {
  startAgeSlider();
  startCropDialog();
  startPictureFields(setBusy);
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
