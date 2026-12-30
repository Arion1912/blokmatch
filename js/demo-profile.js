// A fictional profile, to try the app without filling in the form.
export const demoProfile = {
  username: "demo_student",
  age: "20",
  isAdult: true,
  gender: "woman",
  studyWith: "everyone",
  profilePicture: "assets/demo/avatar.svg",
  pictures: [
    "assets/demo/books.svg",
    "assets/demo/laptop.svg",
    "assets/demo/park.svg",
    "assets/demo/music.svg",
  ],
  studies: {
    level: "professional-bachelor",
    year: "year-2",
    field: "it",
    school: "Example University College",
    campus: "Brussels",
    programme: "Applied Computer Science",
    courses: [
      { name: "Databases", needsHelp: true, chapters: { from: 1, to: 4 } },
      { name: "Statistics", needsHelp: false, chapters: null },
    ],
    knowledge: [
      { title: "Web Development", description: "HTML, CSS and JavaScript.", level: "high" },
      { title: "French", description: "", level: "medium" },
    ],
  },
  preferences: {
    languages: { dutch: "fluent", french: "medium", english: "good" },
    goal: "study-together",
    difficulties: ["procrastination", "Reading long texts"],
    habits: {
      music: "neutral",
      talking: "need",
      jokes: "neutral",
      "background-noise": "bothers",
      snacks: "need",
      breaks: "neutral",
      outdoors: "neutral",
      calls: "bothers",
    },
    contact: "questions",
    moments: ["monday-evening", "wednesday-afternoon", "saturday-morning"],
    bio: "I study best with a clear plan and good snacks.",
  },
  location: {
    way: "both",
    apps: ["discord", "teams"],
    // A public square in the middle of Brussels.
    home: { lat: 50.8467, lon: 4.3525 },
    radius: 10,
    places: ["muntpunt", "de-boekenmolen"],
  },
};
