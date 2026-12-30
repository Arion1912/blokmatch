// The fixed choices for how a student likes to study.

export const LANGUAGES = [
  { id: "dutch", label: "Dutch" },
  { id: "french", label: "French" },
  { id: "english", label: "English" },
];

// From low to high: the sliders use this order.
export const LANGUAGE_LEVELS = [
  { id: "none", label: "None" },
  { id: "little", label: "A little" },
  { id: "medium", label: "Medium" },
  { id: "good", label: "Good" },
  { id: "fluent", label: "Fluent" },
];

export const GOALS = [
  { id: "share-knowledge", label: "Share my knowledge" },
  { id: "study-together", label: "Study together" },
  { id: "own-work", label: "Focus on my own work" },
];

export const DIFFICULTIES = [
  { id: "procrastination", label: "Procrastination" },
  { id: "concentration", label: "Concentration" },
  { id: "planning", label: "Planning" },
  { id: "motivation", label: "Motivation" },
  { id: "exam-stress", label: "Exam stress" },
  { id: "understanding", label: "Understanding the material" },
  { id: "remembering", label: "Remembering the material" },
];

export const HABITS = [
  { id: "music", label: "Music", icon: "music" },
  { id: "talking", label: "Talking", icon: "message-circle" },
  { id: "jokes", label: "Jokes", icon: "laugh" },
  { id: "background-noise", label: "Background noise", icon: "volume-2" },
  { id: "snacks", label: "Snacks", icon: "cookie" },
  { id: "breaks", label: "Frequent breaks", icon: "coffee" },
  { id: "outdoors", label: "Studying outdoors", icon: "trees" },
  { id: "calls", label: "Calls", icon: "phone" },
];

export const HABIT_CHOICES = [
  { id: "neutral", label: "No preference" },
  { id: "need", label: "I need this" },
  { id: "bothers", label: "This bothers me" },
];

// The habits that bother someone who needs silence.
export const SILENCE_HABITS = ["music", "talking", "background-noise"];

export const CONTACT_CHOICES = [
  { id: "call", label: "Call", icon: "phone" },
  { id: "text", label: "Text", icon: "message-square" },
  { id: "questions", label: "Only when there is a question", icon: "circle-question-mark" },
];

export const DAYS = [
  { id: "monday", label: "Monday" },
  { id: "tuesday", label: "Tuesday" },
  { id: "wednesday", label: "Wednesday" },
  { id: "thursday", label: "Thursday" },
  { id: "friday", label: "Friday" },
  { id: "saturday", label: "Saturday" },
  { id: "sunday", label: "Sunday" },
];

export const DAY_PARTS = [
  { id: "morning", label: "Morning", startHour: 8, endHour: 12 },
  { id: "afternoon", label: "Afternoon", startHour: 12, endHour: 17 },
  { id: "evening", label: "Evening", startHour: 17, endHour: 22 },
];

// The id of a study moment, for example "monday-evening".
export function getMomentId(dayId, partId) {
  return `${dayId}-${partId}`;
}

// The text of a study moment, for example "Monday evening".
export function getMomentLabel(momentId) {
  const [dayId, partId] = momentId.split("-");
  const day = DAYS.find(({ id }) => id === dayId);
  const part = DAY_PARTS.find(({ id }) => id === partId);
  return `${day.label} ${part.label.toLowerCase()}`;
}

export const MOMENT_IDS = DAYS.flatMap((day) =>
  DAY_PARTS.map((part) => getMomentId(day.id, part.id))
);
