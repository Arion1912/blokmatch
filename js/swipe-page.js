// The Discover screen: one student at a time, to swipe left or right.

import { makeDraggable, resetCard, throwCard } from "./card-drag.js";
import { getSwipeResult, rankStudents } from "./logic/ranking.js";
import { createStudentCard } from "./student-card.js";
import { students } from "./students.js";

const PARTS = { studies: "your studies", preferences: "how you study", location: "where you study" };
const NOBODY_LEFT = "There is nobody left who fits you. Try a larger radius or more study moments.";

const screen = document.querySelector("#screen-discover");
const area = document.querySelector("#swipe-area");
const cardPlace = document.querySelector("#swipe-card");
const message = document.querySelector("#swipe-message");
const messageText = document.querySelector("#swipe-message-text");
const status = document.querySelector("#swipe-status");
const matchDialog = document.querySelector("#match-dialog");
const matchText = document.querySelector("#match-text");
const matchPicture = document.querySelector("#match-picture");

let candidates = [];
let saveSwipe = null;
// True while a card leaves, so that a second click does not swipe the next one.
let isBusy = false;

function showMessage(text) {
  area.hidden = true;
  message.hidden = false;
  messageText.textContent = text;
}

function showNextCard() {
  if (candidates.length === 0) {
    cardPlace.replaceChildren();
    showMessage(NOBODY_LEFT);
    return;
  }
  area.hidden = false;
  message.hidden = true;
  const card = createStudentCard(candidates[0]);
  makeDraggable(card, swipe);
  cardPlace.replaceChildren(card);
}

function showMatch({ username, profilePicture }) {
  matchText.textContent = `You and ${username} want to study together.`;
  matchPicture.src = profilePicture;
  // Closing with Escape keeps the empty value, so the user stays here.
  matchDialog.returnValue = "";
  matchDialog.showModal();
}

async function swipe(isRight) {
  if (isBusy || candidates.length === 0) return;
  const card = cardPlace.firstElementChild;
  const { student, score } = candidates[0];
  const result = getSwipeResult(isRight, score.total);
  if (!saveSwipe(student.id, result)) {
    status.textContent = "Your browser cannot save this swipe. Its storage is full.";
    resetCard(card);
    return;
  }

  isBusy = true;
  await throwCard(card, isRight);
  isBusy = false;
  candidates = candidates.slice(1);
  window.scrollTo(0, 0);
  showNextCard();
  status.textContent = result === "right" ? `${student.username} is not interested this time.` : "";
  if (result === "match") showMatch(student);
}

// Only on this screen, and not together with keys such as Alt (back in the browser).
function swipeWithKeys(event) {
  const isKey = event.key === "ArrowLeft" || event.key === "ArrowRight";
  const hasOtherKey = event.altKey || event.ctrlKey || event.metaKey || event.shiftKey;
  if (!isKey || hasOtherKey || event.repeat) return;
  if (screen.hidden || area.hidden || matchDialog.open) return;
  event.preventDefault();
  swipe(event.key === "ArrowRight");
}

// Calculates the list again. Used when the profile or the swipes change.
export function showSwipePage(profile, swipes) {
  status.textContent = "";
  const missing = Object.keys(PARTS).filter((part) => profile[part] === null);
  if (missing.length > 0) {
    candidates = [];
    showMessage(`Complete your profile first. Still missing: ${missing.map((part) => PARTS[part]).join(", ")}.`);
    return;
  }
  candidates = rankStudents(profile, students, swipes);
  showNextCard();
}

// onSwipe gets the id of the student and the result. It returns false if the
// browser cannot save it.
export function startSwipePage(onSwipe) {
  saveSwipe = onSwipe;
  document.querySelector("#swipe-left").addEventListener("click", () => swipe(false));
  document.querySelector("#swipe-right").addEventListener("click", () => swipe(true));
  document.addEventListener("keydown", swipeWithKeys);
  matchDialog.addEventListener("close", () => {
    if (matchDialog.returnValue === "matches") window.location.hash = "matches";
  });
}
