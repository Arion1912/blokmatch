// Shows sessions in a list, with buttons to edit and delete them.

import { createIcon } from "./icons.js";
import { getSpotLabel, toDate } from "./logic/session-rules.js";

function formatDate(dateText) {
  const options = { weekday: "long", day: "numeric", month: "long", year: "numeric" };
  return toDate(dateText).toLocaleDateString("en-GB", options);
}

function createLine(tag, text) {
  const line = document.createElement(tag);
  line.textContent = text;
  return line;
}

function createIconLine(icon, text) {
  const line = createLine("p", text);
  line.className = "icon-line";
  line.prepend(createIcon(icon));
  return line;
}

function createButton(icon, text, label, onClick) {
  const button = createLine("button", ` ${text}`);
  button.prepend(createIcon(icon));
  button.type = "button";
  button.setAttribute("aria-label", label);
  button.addEventListener("click", onClick);
  return button;
}

function createSessionItem(session, { getName, canEdit, onEdit, onDelete }) {
  const name = getName(session.matchId);
  const day = formatDate(session.date);
  const buttons = document.createElement("div");
  buttons.className = "buttons";
  if (canEdit(session)) {
    buttons.append(createButton("pencil", "Edit", `Edit the session with ${name} on ${day}`, () => onEdit(session)));
  }
  const deleteLabel = `Delete the session with ${name} on ${day}`;
  const deleteButton = createButton("trash-2", "Delete", deleteLabel, () => onDelete(session));
  deleteButton.classList.add("danger");
  buttons.append(deleteButton);

  const item = document.createElement("li");
  item.className = "row";
  item.append(
    createLine("h3", day),
    createIconLine("clock", `${session.start} to ${session.end}`),
    createIconLine("book-open", `${session.course} with ${name}`),
    createIconLine("map-pin", getSpotLabel(session.spot))
  );
  if (session.note !== "") item.append(createIconLine("pencil", session.note));
  item.append(buttons);
  return item;
}

// getName turns a student id into a name. canEdit says which sessions get an edit button.
export function showSessionList(list, sessions, actions) {
  list.replaceChildren(...sessions.map((session) => createSessionItem(session, actions)));
}
