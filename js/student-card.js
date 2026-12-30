// Makes the card of a student: pictures, who it is, the score and why you fit.

import { createIcon } from "./icons.js";
import { getReasons } from "./logic/reasons.js";
import { MAX_POINTS } from "./logic/score.js";
import { LEVELS, getYears } from "./logic/study-options.js";

const PART_NAMES = { subject: "Subject", way: "Place or app", habits: "Habits", time: "Time" };

function createElement(tag, className, ...content) {
  const element = document.createElement(tag);
  element.className = className;
  element.append(...content);
  return element;
}

function createPictureButton(icon, label, onClick) {
  const button = createElement("button", "card-arrow", createIcon(icon));
  button.type = "button";
  button.setAttribute("aria-label", label);
  button.addEventListener("click", onClick);
  return button;
}

// One picture at a time, with buttons to browse.
function createPictures({ username, profilePicture, pictures }) {
  const sources = [profilePicture, ...pictures].filter((source) => source !== null);
  const image = createElement("img", "card-picture");
  image.draggable = false;
  const counter = createElement("span", "card-counter");
  let current = 0;

  function showPicture(index) {
    current = (index + sources.length) % sources.length;
    image.src = sources[current];
    image.alt = `Picture ${current + 1} of ${username}`;
    counter.textContent = `${current + 1} / ${sources.length}`;
  }

  showPicture(0);
  return createElement(
    "div",
    "card-pictures",
    image,
    createPictureButton("chevron-left", "Previous picture", () => showPicture(current - 1)),
    createPictureButton("chevron-right", "Next picture", () => showPicture(current + 1)),
    counter
  );
}

function createStudyLine({ level, year, school, campus }) {
  const levelLabel = LEVELS.find(({ id }) => id === level).label;
  const yearLabel = getYears(level).find(({ id }) => id === year).label;
  return createElement("p", "card-study", `${levelLabel}, ${yearLabel}. ${school}, ${campus}.`);
}

function createReasonList(shared) {
  const items = getReasons(shared).map(({ icon, text }) => {
    const label = createElement("span", "", text);
    return createElement("li", "", createIcon(icon), label);
  });
  return createElement("ul", "card-reasons", ...items);
}

// Shows how the score is made, so that the user can check it.
function createScoreDetails(score) {
  const items = Object.entries(PART_NAMES).map(([part, name]) =>
    createElement("li", "", `${name}: ${score[part]} of ${MAX_POINTS[part]}`)
  );
  return createElement(
    "details",
    "card-score-details",
    createElement("summary", "", "How is the score made?"),
    createElement("ul", "", ...items)
  );
}

// student, shared and score come from rankStudents.
export function createStudentCard({ student, shared, score }) {
  const gender = student.gender === "woman" ? "Woman" : "Man";
  const text = createElement(
    "div",
    "card-text",
    createElement("p", "card-score", `Score ${score.total}`),
    createElement("h2", "", `${student.username}, ${student.age}`),
    createElement("p", "card-programme", `${student.studies.programme} · ${gender}`),
    createStudyLine(student.studies),
    createElement("p", "card-bio", student.preferences.bio),
    createElement("h3", "", "Why you fit"),
    createReasonList(shared),
    createScoreDetails(score)
  );
  return createElement("article", "student-card", createPictures(student), text);
}
