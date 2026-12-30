// Makes students for the tests of the matching. Without changes, two of these
// students share only their field of study, an app, a language and one moment.

const NO_HABITS = {
  music: "neutral",
  talking: "neutral",
  jokes: "neutral",
  "background-noise": "neutral",
  snacks: "neutral",
  breaks: "neutral",
  outdoors: "neutral",
  calls: "neutral",
};

export function createCourse(name, changes) {
  return { name, needsHelp: false, chapters: null, ...changes };
}

export function createTopic(title, level = "high") {
  return { title, description: "", level };
}

export function createStudent({ studies, preferences, location, ...account } = {}) {
  return {
    id: "student",
    username: "student",
    age: "20",
    gender: "woman",
    studyWith: "everyone",
    ...account,
    studies: { field: "it", courses: [], knowledge: [], ...studies },
    preferences: {
      languages: { dutch: "none", french: "none", english: "medium" },
      goal: "study-together",
      difficulties: [],
      moments: ["monday-evening"],
      ...preferences,
      habits: { ...NO_HABITS, ...preferences?.habits },
    },
    location: { way: "online", apps: ["discord"], home: null, radius: 10, places: [], ...location },
  };
}
