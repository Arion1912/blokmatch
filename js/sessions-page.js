// The Sessions screen: planned sessions, past sessions and the form.

import { getMatches } from "./logic/ranking.js";
import { hasStarted, isPast, sortSessions, toNowText } from "./logic/session-rules.js";
import {
  addMatchChoices,
  isEditing,
  openNewSession,
  openSession,
  setSessionData,
  setSessions,
  showSessionStatus,
  startSessionForm,
} from "./session-form.js";
import { showSessionList } from "./session-list.js";
import { students } from "./students.js";

const STORAGE_FULL = "Your browser cannot save this. Its storage is full.";

const plannedList = document.querySelector("#planned-sessions");
const plannedEmpty = document.querySelector("#planned-empty");
const pastPart = document.querySelector("#past-part");
const pastList = document.querySelector("#past-sessions");
const formPart = document.querySelector("#session-form-part");
const noMatches = document.querySelector("#sessions-no-matches");

let sessions = [];
let saveSessions = null;

function getName(studentId) {
  return students.find(({ id }) => id === studentId)?.username ?? "a former student";
}

// Returns false if the browser cannot save the changed sessions.
function changeSessions(changedSessions) {
  if (!saveSessions(changedSessions)) return false;
  sessions = changedSessions;
  setSessions(sessions);
  showLists();
  return true;
}

// The form only becomes empty if it was open for the deleted session.
function deleteSession(session) {
  if (!window.confirm("Delete this session? You cannot undo this.")) return;
  const isSaved = changeSessions(sessions.filter(({ id }) => id !== session.id));
  if (isSaved && isEditing(session.id)) openNewSession();
  showSessionStatus(isSaved ? "The session is deleted." : STORAGE_FULL);
}

function saveSession(session) {
  const others = sessions.filter(({ id }) => id !== session.id);
  const isSaved = changeSessions([...others, session]);
  if (isSaved) openNewSession();
  showSessionStatus(isSaved ? "Your session is saved." : STORAGE_FULL);
}

function showLists() {
  const now = toNowText(new Date());
  const sorted = sortSessions(sessions);
  const planned = sorted.filter((session) => !isPast(session, now));
  const past = sorted.filter((session) => isPast(session, now)).reverse();
  plannedEmpty.hidden = planned.length > 0;
  pastPart.hidden = past.length === 0;
  const canEdit = (session) => !hasStarted(session, now);
  const actions = { getName, canEdit, onEdit: openSession, onDelete: deleteSession };
  showSessionList(plannedList, planned, actions);
  showSessionList(pastList, past, actions);
}

function showFormPart(matches) {
  formPart.hidden = matches.length === 0;
  noMatches.hidden = matches.length > 0;
}

// Used when a match comes in, maybe while the user fills in the form.
export function showNewMatches({ profile, swipes }) {
  const matches = getMatches(profile, students, swipes);
  showFormPart(matches);
  addMatchChoices(matches);
}

// Shows everything again and makes the form empty.
export function showSessionsPage({ profile, swipes, sessions: changedSessions }) {
  sessions = changedSessions;
  const matches = getMatches(profile, students, swipes);
  showFormPart(matches);
  setSessionData(profile, matches, sessions);
  openNewSession();
  showLists();
}

export function planSessionWith(studentId) {
  openNewSession(studentId);
}

// onChange gets all sessions and saves them. It returns false if the browser
// cannot do that.
export function startSessionsPage(onChange) {
  saveSessions = onChange;
  startSessionForm(saveSession);
}
