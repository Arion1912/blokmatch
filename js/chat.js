// The small chat with one match. The replies are simulated.

import { fillSelect, showFieldError } from "./form-fields.js";
import { getLabel } from "./logic/checks.js";
import { addMessage, checkContactName, checkMessage, createContactText } from "./logic/chat-rules.js";
import { APPS } from "./logic/location-rules.js";

const title = document.querySelector("#chat-title");
const list = document.querySelector("#chat-messages");
const messageForm = document.querySelector("#message-form");
const messageInput = document.querySelector("#message");
const contactForm = document.querySelector("#contact-form");
const contactApp = document.querySelector("#contact-app");
const contactName = document.querySelector("#contact-name");

let student = null;
let messages = [];
let saveMessages = null;

function createMessage({ from, text }) {
  const item = document.createElement("li");
  item.className = from === "me" ? "message from-me" : "message";
  const sender = document.createElement("span");
  sender.className = "visually-hidden";
  sender.textContent = from === "me" ? "You: " : `${student.username}: `;
  item.append(sender, text);
  return item;
}

function showMessages() {
  list.replaceChildren(...messages.map(createMessage));
  list.scrollTop = list.scrollHeight;
}

// Returns false if the browser cannot save the message.
function send(text, isContact) {
  const changed = addMessage(messages, text, isContact);
  if (!saveMessages(student.id, changed)) {
    showFieldError("message", "Your browser cannot save this message. Its storage is full.");
    return false;
  }
  messages = changed;
  showMessages();
  return true;
}

function sendMessage(event) {
  event.preventDefault();
  const problem = checkMessage(messageInput.value);
  showFieldError("message", problem ?? "");
  if (problem === null && send(messageInput.value, false)) messageInput.value = "";
  messageInput.focus();
}

function shareContact(event) {
  event.preventDefault();
  const appProblem = contactApp.value === "" ? "Choose an app." : null;
  const nameProblem = checkContactName(contactName.value);
  showFieldError("contactApp", appProblem ?? "");
  showFieldError("contactName", nameProblem ?? "");
  if (appProblem !== null) contactApp.focus();
  else if (nameProblem !== null) contactName.focus();
  else if (send(createContactText(contactApp.value, contactName.value), true)) contactName.value = "";
}

// myApps are the apps in the profile of the user. They come first in the list.
export function showChat(chosenStudent, savedMessages, myApps) {
  student = chosenStudent;
  messages = savedMessages;
  title.textContent = `Chat with ${student.username}`;
  const labels = [...myApps.map((app) => getLabel(APPS, app)), ...APPS.map(({ label }) => label)];
  const options = [...new Set(labels)].map((label) => ({ id: label, label }));
  fillSelect(contactApp, options, "", "Choose an app");
  messageInput.value = "";
  contactName.value = "";
  for (const field of ["message", "contactApp", "contactName"]) showFieldError(field, "");
  showMessages();
}

export function focusChat() {
  messageInput.focus();
}

// onChange gets the id of the student and all messages. It returns false if the
// browser cannot save them.
export function startChat(onChange) {
  saveMessages = onChange;
  messageForm.addEventListener("submit", sendMessage);
  contactForm.addEventListener("submit", shareContact);
}
