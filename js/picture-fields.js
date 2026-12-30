// The profile picture and the other pictures, inside the account form.

import { cropPicture } from "./crop-dialog.js";
import { showFieldError } from "./form-fields.js";
import { MAX_PICTURES } from "./logic/account-rules.js";
import { findFileError } from "./logic/picture-rules.js";
import { readPicture } from "./picture-file.js";

const profileInput = document.querySelector("#profile-picture");
const profilePreview = document.querySelector("#profile-picture-preview");
const removeProfileButton = document.querySelector("#remove-profile-picture");
const picturesInput = document.querySelector("#pictures");
const pictureList = document.querySelector("#picture-list");
const addTile = document.querySelector("#add-pictures");

// The chosen pictures. A file input cannot hold pictures that were saved before.
let profilePicture = null;
let pictures = [];

function createImage(source, label) {
  const image = document.createElement("img");
  image.src = source;
  image.alt = label;
  return image;
}

function showProfilePicture() {
  const hasPicture = profilePicture !== null;
  profilePreview.replaceChildren(hasPicture ? createImage(profilePicture, "Profile picture") : "+");
  removeProfileButton.hidden = !hasPicture;
}

function removePicture(index) {
  pictures = pictures.filter((_, other) => other !== index);
  showPictures();
  picturesInput.focus();
}

function createPictureItem(source, index) {
  const label = `Picture ${index + 1}`;
  const button = document.createElement("button");
  button.type = "button";
  button.textContent = "×";
  button.setAttribute("aria-label", `Remove ${label.toLowerCase()}`);
  button.addEventListener("click", () => removePicture(index));

  const item = document.createElement("li");
  item.append(createImage(source, label), button);
  return item;
}

// The tile to add pictures disappears when there is no room left.
function showPictures() {
  pictureList.replaceChildren(...pictures.map(createPictureItem));
  addTile.hidden = pictures.length >= MAX_PICTURES;
}

// Reads a file with the given function. Returns the picture (null if there is
// none) and a message if the file cannot be used.
async function readFile(file, read) {
  const problem = findFileError(file);
  if (problem !== null) return { picture: null, problem };
  try {
    return { picture: await read(file), problem: null };
  } catch {
    return { picture: null, problem: `"${file.name}" cannot be opened as a picture.` };
  }
}

async function addProfilePicture() {
  const [file] = profileInput.files;
  profileInput.value = "";
  if (file === undefined) return;

  const { picture, problem } = await readFile(file, cropPicture);
  if (picture !== null) profilePicture = picture;
  showProfilePicture();
  showFieldError("profilePicture", problem ?? "");
}

async function addPictures(onBusy) {
  const files = Array.from(picturesInput.files);
  const free = MAX_PICTURES - pictures.length;
  const problems = [];

  onBusy(true);
  for (const file of files.slice(0, free)) {
    const { picture, problem } = await readFile(file, readPicture);
    if (picture !== null) pictures = [...pictures, picture];
    if (problem !== null) problems.push(problem);
  }
  picturesInput.value = "";
  onBusy(false);

  if (files.length > free) {
    problems.push(`You can add at most ${MAX_PICTURES} pictures. The others were skipped.`);
  }
  showPictures();
  showFieldError("pictures", problems.join(" "));
}

export function fillPictures(profile) {
  profilePicture = profile?.profilePicture ?? null;
  pictures = profile?.pictures ?? [];
  showProfilePicture();
  showPictures();
}

export function readPictures() {
  return { profilePicture, pictures };
}

// onBusy gets true while pictures are being read, and false when that is done.
export function startPictureFields(onBusy) {
  profileInput.addEventListener("change", addProfilePicture);
  removeProfileButton.addEventListener("click", () => {
    profilePicture = null;
    showProfilePicture();
    profileInput.focus();
  });
  picturesInput.addEventListener("change", () => {
    picturesInput.disabled = true;
    addPictures(onBusy).finally(() => {
      picturesInput.disabled = false;
    });
  });
}
