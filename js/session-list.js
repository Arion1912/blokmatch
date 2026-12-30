// Shows sessions in a list, with buttons to edit and delete them.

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

function createButton(text, label, onClick) {
  const button = createLine("button", text);
  button.type = "button";
  button.setAttribute("aria-label", label);
  button.addEventListener("click", onClick);
  return button;
}

function createSessionItem(session, { getName, onEdit, onDelete }) {
  const name = getName(session.matchId);
  const day = formatDate(session.date);
  const buttons = document.createElement("div");
  buttons.className = "buttons";
  if (onEdit !== undefined) {
    buttons.append(createButton("Edit", `Edit the session with ${name} on ${day}`, () => onEdit(session)));
  }
  buttons.append(createButton("Delete", `Delete the session with ${name} on ${day}`, () => onDelete(session)));

  const item = document.createElement("li");
  item.className = "row";
  item.append(
    createLine("h3", `${day}, ${session.start} to ${session.end}`),
    createLine("p", `${session.course} with ${name}`),
    createLine("p", `Where: ${getSpotLabel(session.spot)}`)
  );
  if (session.note !== "") item.append(createLine("p", session.note));
  item.append(buttons);
  return item;
}

// getName turns a student id into a name. Without onEdit there is no edit button.
export function showSessionList(list, sessions, actions) {
  list.replaceChildren(...sessions.map((session) => createSessionItem(session, actions)));
}
