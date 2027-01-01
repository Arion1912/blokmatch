// The form to plan a study session, or to edit one.

import { fillSelect, showFieldError } from "./form-fields.js";
import { getMomentLabel } from "./logic/preference-options.js";
import {
  findSessionErrors,
  getCourseOptions,
  getNextId,
  getSpotOptions,
  toDateText,
  toNowText,
} from "./logic/session-rules.js";

const FIELDS = ["match", "date", "start", "end", "course", "spot", "note"];

const title = document.querySelector("#session-form-title");
const form = document.querySelector("#session-form");
const momentHint = document.querySelector("#session-moments");
const status = document.querySelector("#session-status");
const cancelButton = document.querySelector("#cancel-session");
const { match: matchSelect, date, start, end, course, spot, note } = form.elements;

let me = null;
let matches = [];
let sessions = [];
let editedId = null;

function getChosenMatch() {
  return matches.find(({ student }) => student.id === matchSelect.value);
}

function showErrors(errors) {
  for (const field of FIELDS) {
    showFieldError(`session-${field}`, errors[field] ?? "");
  }
}

// The courses, places and apps depend on the chosen match.
function showMatchOptions(courseName, spotId) {
  const match = getChosenMatch();
  const courses = match === undefined ? [] : getCourseOptions(me, match.student);
  const spots = match === undefined ? [] : getSpotOptions(match.shared);
  const emptyLabel = match === undefined ? "Choose a match first" : null;
  fillSelect(course, courses.map((name) => ({ id: name, label: name })), courseName, emptyLabel ?? "Choose a course");
  fillSelect(spot, spots, spotId, emptyLabel ?? "Choose a place or an app");
  const moments = match?.shared.moments.map(getMomentLabel) ?? [];
  momentHint.textContent = moments.length === 0 ? "" : `You are both free on: ${moments.join(", ")}.`;
}

function showMatchChoices(matchId) {
  const options = matches.map(({ student }) => ({ id: student.id, label: student.username }));
  fillSelect(matchSelect, options, matchId, "Choose a match");
}

// session is a saved session, or only { matchId } for a new one.
function fillForm(session) {
  showMatchChoices(session.matchId ?? "");
  showMatchOptions(session.course ?? "", session.spot ?? "");
  date.min = toDateText(new Date());
  date.value = session.date ?? "";
  start.value = session.start ?? "";
  end.value = session.end ?? "";
  note.value = session.note ?? "";
  status.textContent = "";
  showErrors({});
}

export function openNewSession(matchId = "") {
  editedId = null;
  title.textContent = "Plan a session";
  cancelButton.hidden = true;
  fillForm({ matchId });
}

export function openSession(session) {
  editedId = session.id;
  title.textContent = "Edit your session";
  cancelButton.hidden = false;
  fillForm(session);
  title.scrollIntoView();
  date.focus({ preventScroll: true });
}

export function isEditing(sessionId) {
  return editedId === sessionId;
}

// Gives the form the changed sessions. What the user filled in stays.
export function setSessions(changedSessions) {
  sessions = changedSessions;
}

// Gives the form new data. Used before openNewSession or openSession.
export function setSessionData(changedMe, changedMatches, changedSessions) {
  me = changedMe;
  matches = changedMatches;
  sessions = changedSessions;
}

// The form is long, so on a phone the message can be outside the screen.
// Adds new matches to the choices. What the user filled in stays.
export function addMatchChoices(changedMatches) {
  matches = changedMatches;
  showMatchChoices(matchSelect.value);
}

export function showSessionStatus(text) {
  status.textContent = text;
  status.scrollIntoView({ block: "center" });
}

function readSession() {
  return {
    id: editedId ?? getNextId(sessions),
    matchId: matchSelect.value,
    date: date.value,
    start: start.value,
    end: end.value,
    course: course.value,
    spot: spot.value,
    note: note.value.trim(),
  };
}

// onSave gets the session, only if everything in it is right.
export function startSessionForm(onSave) {
  matchSelect.addEventListener("change", () => showMatchOptions(course.value, spot.value));
  cancelButton.addEventListener("click", () => openNewSession());
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const session = readSession();
    const now = toNowText(new Date());
    const errors = findSessionErrors(session, { me, match: getChosenMatch(), sessions, now });
    showErrors(errors);
    status.textContent = "";
    if (Object.keys(errors).length === 0) onSave(session);
    else form.querySelector('[aria-invalid="true"]').focus();
  });
}
