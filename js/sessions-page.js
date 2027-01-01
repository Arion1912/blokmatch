// The Sessions screen: planned sessions, past sessions and the form.

import { getMatches } from "./logic/ranking.js";
import { hasStarted, isPast, sortSessions, toNowText } from "./logic/session-rules.js";
import {
  addMatchChoices,
  openNewSession,
  openSession,
  setSessionData,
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

function deleteSession(session) {
  if (!window.confirm("Delete this session? You cannot undo this.")) return;
  const isSaved = saveSessions(sessions.filter(({ id }) => id !== session.id));
  showSessionStatus(isSaved ? "The session is deleted." : STORAGE_FULL);
}

function saveSession(session) {
  const others = sessions.filter(({ id }) => id !== session.id);
  const isSaved = saveSessions([...others, session]);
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

// onChange gets all sessions. It saves them, shows the page again and returns
// false if the browser cannot save them.
export function startSessionsPage(onChange) {
  saveSessions = onChange;
  startSessionForm(saveSession);
}
