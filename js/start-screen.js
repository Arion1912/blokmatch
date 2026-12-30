// The first screen: create a profile, try the demo, or continue.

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

export function startStartScreen({ onCreate, onDemo, onContinue }) {
  document.querySelector("#create-button").addEventListener("click", onCreate);
  document.querySelector("#demo-button").addEventListener("click", onDemo);
  continueButton.addEventListener("click", onContinue);
}
