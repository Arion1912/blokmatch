// The small chat with one match. The replies are simulated.

import { showFieldError } from "./form-fields.js";
import { addMessage, checkMessage } from "./logic/chat-rules.js";

const title = document.querySelector("#chat-title");
const list = document.querySelector("#chat-messages");
const messageForm = document.querySelector("#message-form");
const messageInput = document.querySelector("#message");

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
function send(text) {
  const changed = addMessage(messages, text);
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
  if (problem === null && send(messageInput.value)) messageInput.value = "";
  messageInput.focus();
}

export function showChat(chosenStudent, savedMessages) {
  student = chosenStudent;
  messages = savedMessages;
  title.textContent = `Chat with ${student.username}`;
  messageInput.value = "";
  showFieldError("message", "");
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
}
