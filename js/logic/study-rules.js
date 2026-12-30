// The rules for the studies part of a profile (specification, section 3).
// Only checks values: this file does not know the page or the storage.

import { KNOWLEDGE_LEVELS, LEVELS, getFields, getYears } from "./study-options.js";

export const MAX_COURSES = 8;
export const MAX_KNOWLEDGE = 8;
export const MAX_CHAPTER = 50;

const MIN_NAME_LENGTH = 2;
const MAX_NAME_LENGTH = 60;
const MAX_TEXT_LENGTH = 80;
const MAX_DESCRIPTION_LENGTH = 300;

// Keeps only the fields that have a message.
function onlyErrors(messages) {
  return Object.fromEntries(Object.entries(messages).filter(([, message]) => message !== null));
}

function hasErrors(errors) {
  return Object.keys(errors).length > 0;
}

function checkChoice(options, id, message) {
  return options.some((option) => option.id === id) ? null : message;
}

function checkRequiredText(text, name) {
  if (text.trim() === "") return `Enter your ${name}.`;
  if (text.trim().length > MAX_TEXT_LENGTH) return `Use at most ${MAX_TEXT_LENGTH} characters.`;
  return null;
}

function checkName(name) {
  const { length } = name.trim();
  if (length < MIN_NAME_LENGTH || length > MAX_NAME_LENGTH) {
    return `Use ${MIN_NAME_LENGTH} to ${MAX_NAME_LENGTH} characters.`;
  }
  return null;
}

function isChapter(number) {
  return Number.isInteger(number) && number >= 1 && number <= MAX_CHAPTER;
}

function checkChapters(chapters) {
  if (chapters === null) return null;
  if (!isChapter(chapters.from) || !isChapter(chapters.to)) {
    return `Enter two whole numbers from 1 to ${MAX_CHAPTER}, or leave both empty.`;
  }
  if (chapters.from > chapters.to) return "The first chapter cannot come after the last one.";
  return null;
}

// Turns the text of the two chapter fields into numbers. Two empty fields give
// null. Text that is not a whole number gives NaN, which checkChapters refuses.
export function parseChapters(fromText, toText) {
  if (fromText.trim() === "" && toText.trim() === "") return null;
  const toNumber = (text) => (/^\d+$/.test(text.trim()) ? Number(text) : NaN);
  return { from: toNumber(fromText), to: toNumber(toText) };
}

// "Databases" and " databases " are the same course.
export function isSameCourse(nameA, nameB) {
  return nameA.trim().toLowerCase() === nameB.trim().toLowerCase();
}

export function findCourseErrors(course) {
  return onlyErrors({
    name: checkName(course.name),
    needsHelp: typeof course.needsHelp === "boolean" ? null : "Choose yes or no.",
    chapters: checkChapters(course.chapters),
  });
}

export function findKnowledgeErrors(topic) {
  const isTooLong = topic.description.trim().length > MAX_DESCRIPTION_LENGTH;
  return onlyErrors({
    title: checkName(topic.title),
    description: isTooLong ? `Use at most ${MAX_DESCRIPTION_LENGTH} characters.` : null,
    level: checkChoice(KNOWLEDGE_LEVELS, topic.level, "Choose a level."),
  });
}

function hasDoubleCourse(courses) {
  return courses.some((course, index) =>
    courses.slice(index + 1).some((other) => isSameCourse(course.name, other.name))
  );
}

function checkCourses(courses) {
  if (courses.length === 0) return "Add at least 1 course.";
  if (courses.length > MAX_COURSES) return `Use at most ${MAX_COURSES} courses.`;
  if (courses.some((course) => hasErrors(findCourseErrors(course)))) return "Check the courses above.";
  if (hasDoubleCourse(courses)) return "You added the same course twice.";
  return null;
}

function checkKnowledge(topics) {
  if (topics.length > MAX_KNOWLEDGE) return `Use at most ${MAX_KNOWLEDGE} topics.`;
  if (topics.some((topic) => hasErrors(findKnowledgeErrors(topic)))) return "Check the topics above.";
  return null;
}

// Returns an object with a message for each wrong field.
// An empty object means that everything is right.
export function findStudyErrors(studies) {
  return onlyErrors({
    level: checkChoice(LEVELS, studies.level, "Choose your level."),
    year: checkChoice(getYears(studies.level), studies.year, "Choose your year."),
    field: checkChoice(getFields(studies.level), studies.field, "Choose your field of study."),
    school: checkRequiredText(studies.school, "school"),
    campus: checkRequiredText(studies.campus, "campus"),
    programme: checkRequiredText(studies.programme, "programme"),
    courses: checkCourses(studies.courses),
    knowledge: checkKnowledge(studies.knowledge),
  });
}
