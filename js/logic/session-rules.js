// The rules for a study session (specification, matching rule 5).
//
// Dates are texts such as "2027-01-04" and times such as "18:00". In this form
// the alphabetical order is also the order in time, so texts can be compared.
// "now" is a parameter such as "2027-01-04T18:00", so that tests can choose it.

import { isSameText, onlyErrors } from "./checks.js";
import { getPlace } from "./location-rules.js";
import { DAY_PARTS, getMomentId, getMomentLabel } from "./preference-options.js";

const LATEST_END = "22:00";
const MAX_NOTE_LENGTH = 200;

// In the order of getDay(), which starts on Sunday.
const WEEKDAYS = ["sunday", "monday", "tuesday", "wednesday", "thursday", "friday", "saturday"];

function twoDigits(number) {
  return String(number).padStart(2, "0");
}

export function toDateText(date) {
  return `${date.getFullYear()}-${twoDigits(date.getMonth() + 1)}-${twoDigits(date.getDate())}`;
}

export function toNowText(date) {
  return `${toDateText(date)}T${twoDigits(date.getHours())}:${twoDigits(date.getMinutes())}`;
}

export function toDate(dateText) {
  const [year, month, day] = dateText.split("-").map(Number);
  return new Date(year, month - 1, day);
}

// JavaScript turns 30 February into 2 March, so the text must stay the same.
export function isDate(text) {
  return /^\d{4}-\d{2}-\d{2}$/.test(text) && toDateText(toDate(text)) === text;
}

export function isTime(text) {
  return /^([01]\d|2[0-3]):[0-5]\d$/.test(text);
}

// The start of a study moment is included, the end is not. Returns null for a
// time outside all moments, such as 07:00.
export function getMomentAt(dateText, time) {
  const hour = Number(time.slice(0, 2));
  const part = DAY_PARTS.find(({ startHour, endHour }) => hour >= startHour && hour < endHour);
  if (part === undefined) return null;
  return getMomentId(WEEKDAYS[toDate(dateText).getDay()], part.id);
}

// The courses of both students, each name once.
export function getCourseOptions(me, they) {
  const names = [...me.studies.courses, ...they.studies.courses].map(({ name }) => name);
  return names.filter((name, index) => !names.slice(0, index).some((other) => isSameText(name, other)));
}

// The places and apps for a session. A place has an id such as "place:muntpunt",
// an app one such as "app:Discord". shared comes from findShared.
export function getSpotOptions(shared) {
  const ids = [...shared.places.map((id) => `place:${id}`), ...shared.apps.map((app) => `app:${app}`)];
  return ids.map((id) => ({ id, label: getSpotLabel(id) }));
}

export function getSpotLabel(spotId) {
  const [kind, ...rest] = spotId.split(":");
  const value = rest.join(":");
  if (kind !== "place") return value;
  const place = getPlace(value);
  return place === undefined ? value : `${place.name}, ${place.town}`;
}

// A session that has started can no longer be edited.
export function hasStarted({ date, start }, now) {
  return `${date}T${start}` < now;
}

export function isPast(session, now) {
  return `${session.date}T${session.end}` <= now;
}

export function sortSessions(sessions) {
  const getStart = ({ date, start }) => `${date}T${start}`;
  return [...sessions].sort((a, b) => (getStart(a) < getStart(b) ? -1 : 1));
}

export function getNextId(sessions) {
  return Math.max(0, ...sessions.map(({ id }) => id)) + 1;
}

// A session may start at the moment that another one ends.
function findOverlap(session, sessions) {
  return sessions.find(
    (other) =>
      other.id !== session.id &&
      other.date === session.date &&
      session.start < other.end &&
      other.start < session.end
  );
}

function checkDate(date) {
  return isDate(date) ? null : "Choose a date.";
}

function checkStart(session, sessions, moments, now) {
  const { date, start, end } = session;
  if (!isTime(start)) return "Choose a start time.";
  if (!isDate(date)) return null;
  if (hasStarted(session, now)) return "The start is in the past.";
  if (!moments.includes(getMomentAt(date, start))) {
    return `You are not both free then. You are both free on: ${moments.map(getMomentLabel).join(", ")}.`;
  }
  const overlap = isTime(end) ? findOverlap(session, sessions) : undefined;
  if (overlap === undefined) return null;
  return `You already have a session from ${overlap.start} to ${overlap.end} on this day.`;
}

function checkEnd({ start, end }) {
  if (!isTime(end)) return "Choose an end time.";
  if (isTime(start) && end <= start) return "The end must be after the start.";
  return end > LATEST_END ? `A session ends at ${LATEST_END} at the latest.` : null;
}

// match is { student, shared } from getMatches, or undefined if none is chosen.
// me is the profile of the user, and sessions are all saved sessions.
export function findSessionErrors(session, { me, match, sessions, now }) {
  if (match === undefined) return { match: "Choose a match." };
  const { student, shared } = match;
  if (shared.moments.length === 0) {
    return { match: "You and this match no longer have a shared study moment." };
  }
  const courses = getCourseOptions(me, student);
  const spots = getSpotOptions(shared).map(({ id }) => id);
  const noteLength = session.note.trim().length;
  return onlyErrors({
    date: checkDate(session.date),
    start: checkStart(session, sessions, shared.moments, now),
    end: checkEnd(session),
    course: courses.includes(session.course) ? null : "Choose a course.",
    spot: spots.includes(session.spot) ? null : "Choose a place or an app.",
    note: noteLength > MAX_NOTE_LENGTH ? `Use at most ${MAX_NOTE_LENGTH} characters. You have ${noteLength}.` : null,
  });
}

// Checks saved data: only the form of the values, because an old session may
// break the rules of today.
export function isSessionList(sessions) {
  const isSession = ({ id, matchId, date, start, end, course, spot, note }) =>
    Number.isInteger(id) &&
    isDate(date) &&
    isTime(start) &&
    isTime(end) &&
    [matchId, course, spot, note].every((text) => typeof text === "string");
  return Array.isArray(sessions) && sessions.every(isSession);
}
