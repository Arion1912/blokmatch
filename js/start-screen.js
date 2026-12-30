// The first screen: create a profile, try the demo, or continue.

import { students } from "./students.js";

const PREVIEW_COUNT = 3;

const message = document.querySelector("#start-message");
const newUser = document.querySelector("#start-new");
const knownUser = document.querySelector("#start-known");
const continueButton = document.querySelector("#continue-button");

// Without a profile the user can create one. With a profile, only continue.
export function fillStartScreen(profile, text = "") {
  message.textContent = text;
  newUser.hidden = profile !== null;
  knownUser.hidden = profile === null;
  if (profile !== null) {
    continueButton.textContent = `Continue as ${profile.username}`;
  }
}

function createPreview({ username, profilePicture, studies }) {
  const image = document.createElement("img");
  image.src = profilePicture;
  image.alt = "";
  const text = document.createElement("span");
  text.textContent = `${username}, ${studies.programme}`;
  const item = document.createElement("li");
  item.append(image, text);
  return item;
}

export function startStartScreen({ onCreate, onDemo, onContinue }) {
  const previews = students.slice(0, PREVIEW_COUNT).map(createPreview);
  document.querySelector("#start-students").append(...previews);
  document.querySelector("#create-button").addEventListener("click", onCreate);
  document.querySelector("#demo-button").addEventListener("click", onDemo);
  continueButton.addEventListener("click", onContinue);
}
