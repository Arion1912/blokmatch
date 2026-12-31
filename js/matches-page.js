// The Matches screen: the list of matches, and the chosen one with its chat.

import { focusChat, showChat, startChat } from "./chat.js";
import { getMatches } from "./logic/ranking.js";
import { createStudentCard } from "./student-card.js";
import { students } from "./students.js";

const emptyMessage = document.querySelector("#matches-empty");
const list = document.querySelector("#match-list");
const detail = document.querySelector("#match-detail");
const cardPlace = document.querySelector("#match-card");

let data = null;
let matches = [];
let chosenId = null;

function createListItem({ student, score }) {
  const image = document.createElement("img");
  image.src = student.profilePicture;
  image.alt = "";
  const text = document.createElement("span");
  text.textContent = `${student.username} (${score.total})`;

  const button = document.createElement("button");
  button.type = "button";
  button.dataset.id = student.id;
  button.append(image, text);
  button.addEventListener("click", () => {
    chooseMatch(student.id);
    detail.scrollIntoView();
  });
  const item = document.createElement("li");
  item.append(button);
  return item;
}

function markChosen() {
  for (const button of list.querySelectorAll("button")) {
    button.setAttribute("aria-pressed", String(button.dataset.id === chosenId));
  }
}

export function chooseMatch(id) {
  const match = matches.find(({ student }) => student.id === id);
  chosenId = match === undefined ? null : id;
  detail.hidden = match === undefined;
  markChosen();
  if (match === undefined) return;
  cardPlace.replaceChildren(createStudentCard(match));
  showChat(match.student, data.chats[id] ?? []);
}

// Shows only the list again, so that a message the user is typing stays.
export function showMatchList(changedData) {
  data = changedData;
  matches = getMatches(data.profile, students, data.swipes);
  emptyMessage.hidden = matches.length > 0;
  list.replaceChildren(...matches.map(createListItem));
  markChosen();
}

// The chosen match stays chosen.
export function showMatchesPage(changedData) {
  showMatchList(changedData);
  chooseMatch(chosenId);
}

// onMessages gets a student id and the messages, onPlan the id of the student.
export function startMatchesPage({ onMessages, onPlan }) {
  startChat((studentId, messages) => {
    const isSaved = onMessages(studentId, messages);
    if (isSaved) data = { ...data, chats: { ...data.chats, [studentId]: messages } };
    return isSaved;
  });
  document.querySelector("#plan-session").addEventListener("click", () => onPlan(chosenId));
  document.querySelector("#open-chat").addEventListener("click", focusChat);
}
