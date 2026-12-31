// The fictional students that the user can swipe on. Nobody here is a real person.
// Each one has the same data as a real profile, so the same rules can check it.

import { getPlace } from "./logic/location-rules.js";
import { HABITS } from "./logic/preference-options.js";

// The help functions keep the list below short.

function course(name, needsHelp = false, from = null, to = null) {
  return { name, needsHelp, chapters: from === null ? null : { from, to } };
}

function topic(title, level = "high", description = "") {
  return { title, level, description };
}

function speaks(dutch, french, english) {
  return { dutch, french, english };
}

// Habits that are not in the list have no preference.
function fillHabits(habits) {
  return Object.fromEntries(HABITS.map(({ id }) => [id, habits[id] ?? "neutral"]));
}

// A point about 1 km from a library, so that it is nobody's real address.
function homeNear(placeId) {
  const { lat, lon } = getPlace(placeId);
  return { lat: lat + 0.007, lon: lon + 0.008 };
}

function createStudent(data) {
  const { username, near, scenes } = data;
  return {
    id: username,
    username,
    age: data.age,
    isAdult: true,
    gender: data.gender,
    studyWith: data.studyWith ?? "everyone",
    profilePicture: `assets/students/${username}.svg`,
    pictures: scenes.map((scene) => `assets/demo/${scene}.svg`),
    studies: {
      level: data.level,
      year: data.year,
      field: data.field,
      school: "Example School",
      campus: getPlace(near).town,
      programme: data.programme,
      courses: data.courses,
      knowledge: data.knowledge,
    },
    preferences: {
      languages: data.languages,
      goal: data.goal ?? "study-together",
      difficulties: data.difficulties,
      habits: fillHabits(data.habits),
      contact: data.contact ?? "text",
      moments: data.moments,
      bio: data.bio,
    },
    location: {
      way: data.way ?? "both",
      apps: data.apps ?? [],
      home: data.way === "online" ? null : homeNear(near),
      radius: data.radius ?? 10,
      places: data.way === "online" ? [] : data.places ?? [near],
    },
  };
}

const STUDENTS = [
  // Brussels
  {
    username: "noor_codes", age: "20", gender: "woman", near: "muntpunt", scenes: ["laptop", "coffee", "books", "park"],
    level: "professional-bachelor", year: "year-2", field: "it", programme: "Applied Computer Science",
    courses: [course("Databases", false, 1, 5), course("Web Development", true, 3, 6), course("Statistics", true)],
    knowledge: [topic("Databases", "high", "SQL and data models."), topic("English")],
    languages: speaks("medium", "fluent", "good"), difficulties: ["procrastination", "exam-stress"],
    habits: { snacks: "need", calls: "bothers" }, apps: ["discord", "teams"], places: ["muntpunt", "de-boekenmolen"],
    moments: ["monday-evening", "wednesday-afternoon", "saturday-morning"],
    bio: "I explain databases with drawings of pizza.",
  },
  {
    username: "yassin.net", age: "22", gender: "man", near: "de-boekenmolen", scenes: ["laptop", "music", "bike", "notes"],
    level: "professional-bachelor", year: "year-3", field: "it", programme: "Applied Computer Science",
    courses: [course("Computer Networks", false, 1, 8), course("Cybersecurity", true, 1, 3)],
    knowledge: [topic("Programming", "high", "JavaScript and Python."), topic("Web Development")],
    languages: speaks("good", "fluent", "good"), goal: "share-knowledge", difficulties: ["planning"],
    habits: { music: "need", talking: "need" }, contact: "call", apps: ["discord"], places: ["de-boekenmolen", "boekelberg"],
    moments: ["monday-evening", "tuesday-evening", "thursday-evening", "saturday-morning"],
    bio: "Teaching others is how I learn. Bring your worst bug.",
  },
  {
    username: "lina-b", age: "19", gender: "woman", near: "anderlecht", scenes: ["books", "plant", "coffee", "notes"],
    level: "professional-bachelor", year: "year-1", field: "health", programme: "Nursing",
    courses: [course("Anatomy", true, 1, 4), course("Physiology", true, 1, 2)],
    knowledge: [topic("Biology"), topic("French")],
    languages: speaks("good", "fluent", "medium"), studyWith: "women", difficulties: ["remembering", "exam-stress"],
    habits: { breaks: "need", "background-noise": "bothers" }, apps: ["whatsapp", "teams"], places: ["anderlecht", "muntpunt"],
    moments: ["tuesday-afternoon", "wednesday-afternoon", "sunday-afternoon"],
    bio: "Flashcards, tea and a quiet corner.",
  },
  {
    username: "thomas_eco", age: "21", gender: "man", near: "sint-gillis", scenes: ["coffee", "bike", "park", "laptop"],
    level: "academic-bachelor", year: "year-2", field: "business", programme: "Applied Economics",
    courses: [course("Microeconomics", false, 1, 6), course("Statistics", true, 1, 4), course("Accounting", true)],
    knowledge: [topic("Mathematics"), topic("Microeconomics", "medium")],
    languages: speaks("medium", "fluent", "good"), difficulties: ["motivation", "procrastination"],
    habits: { jokes: "need", snacks: "need" }, contact: "call", apps: ["teams", "zoom"], places: ["sint-gillis", "muntpunt"],
    moments: ["monday-evening", "thursday-afternoon", "saturday-morning", "saturday-afternoon"],
    bio: "First the hard chapter, then a waffle.",
  },
  {
    username: "aya.draws", age: "23", gender: "woman", near: "jette", scenes: ["notes", "plant", "music", "park"],
    level: "academic-bachelor", year: "year-3", field: "arts", programme: "Visual Arts",
    courses: [course("Art History", true, 5, 9), course("Graphic Design")],
    knowledge: [topic("Drawing"), topic("Photography", "medium"), topic("Typography")],
    languages: speaks("good", "fluent", "fluent"), difficulties: ["planning", "concentration"],
    habits: { music: "need", outdoors: "need" }, apps: ["discord", "Signal"], places: ["jette", "boekelberg"],
    moments: ["wednesday-afternoon", "friday-afternoon", "sunday-morning"],
    bio: "I draw my summaries. You can have a copy.",
  },
  {
    username: "simon-law", age: "24", gender: "man", near: "muntpunt", scenes: ["books", "coffee", "notes", "bike"],
    level: "master", year: "year-1", field: "law", programme: "Law",
    courses: [course("European Law", false, 1, 10), course("Contract Law")],
    knowledge: [topic("Constitutional Law"), topic("Criminal Law"), topic("Dutch")],
    languages: speaks("good", "fluent", "good"), goal: "share-knowledge", difficulties: ["concentration"],
    habits: { talking: "bothers", music: "bothers", "background-noise": "bothers" }, contact: "questions", way: "in-person",
    places: ["muntpunt", "jette", "sint-gillis"], moments: ["monday-morning", "monday-evening", "friday-morning"],
    bio: "Quiet library, clear plan, coffee afterwards.",
  },
  {
    username: "emma_care", age: "20", gender: "woman", near: "dilbeek", scenes: ["park", "books", "plant", "music"],
    level: "professional-bachelor", year: "year-2", field: "health", programme: "Midwifery",
    courses: [course("Anatomy", false, 3, 7), course("Pharmacology", true, 1, 5)],
    knowledge: [topic("Anatomy", "high", "Bones and muscles."), topic("Dutch")],
    languages: speaks("fluent", "good", "medium"), difficulties: ["exam-stress"],
    habits: { talking: "need", breaks: "need" }, apps: ["whatsapp", "google-meet"], radius: 15, places: ["dilbeek", "anderlecht"],
    moments: ["monday-evening", "wednesday-afternoon", "sunday-afternoon"],
    bio: "I say everything out loud. It really helps.",
  },
  // Flemish Brabant
  {
    username: "jonas.data", age: "25", gender: "man", near: "tweebronnen", scenes: ["laptop", "notes", "coffee", "bike"],
    level: "master", year: "year-2", field: "sciences", programme: "Statistics and Data Science",
    courses: [course("Research Methods", false, 1, 4), course("Linear Algebra", false, 6, 9)],
    knowledge: [topic("Statistics", "high", "From averages to regression."), topic("Mathematics"), topic("Programming", "medium")],
    languages: speaks("fluent", "little", "fluent"), goal: "share-knowledge", difficulties: ["motivation"],
    habits: { jokes: "need" }, apps: ["discord", "teams", "zoom"], radius: 20,
    moments: ["monday-evening", "tuesday-evening", "wednesday-afternoon", "saturday-morning"],
    bio: "Statistics is less scary with cat pictures.",
  },
  {
    username: "sara_psy", age: "21", gender: "woman", near: "tweebronnen", scenes: ["plant", "coffee", "books", "park"],
    level: "academic-bachelor", year: "year-3", field: "social", programme: "Psychology",
    courses: [course("Statistics", true, 2, 6), course("Developmental Psychology", false, 1, 8)],
    knowledge: [topic("Psychology"), topic("Sociology", "medium")],
    languages: speaks("fluent", "medium", "good"), difficulties: ["Reading long texts", "procrastination"],
    habits: { snacks: "need", calls: "bothers" }, apps: ["teams", "whatsapp"],
    moments: ["wednesday-afternoon", "thursday-evening", "saturday-morning"],
    bio: "Looking for someone who survives statistics with me.",
  },
  {
    username: "wout-bouwt", age: "19", gender: "man", near: "halle", scenes: ["bike", "notes", "laptop", "park"],
    level: "professional-bachelor", year: "year-1", field: "engineering", programme: "Electromechanics",
    courses: [course("Mathematics", true, 1, 3), course("Mechanics", true, 1, 2)],
    knowledge: [topic("Electronics", "medium")],
    languages: speaks("fluent", "good", "medium"), difficulties: ["understanding", "planning"],
    habits: { outdoors: "need", music: "need" }, contact: "call", apps: ["discord", "whatsapp"], radius: 20,
    moments: ["monday-evening", "tuesday-evening", "saturday-afternoon"],
    bio: "I can fix your bike if you fix my integrals.",
  },
  {
    username: "mila.vt", age: "18", gender: "woman", near: "aarschot", scenes: ["music", "park", "books", "coffee"],
    level: "secondary", year: "grade-3", field: "so-stem", programme: "Sciences and Mathematics",
    courses: [course("Mathematics", false, 4, 8), course("Physics", true, 1, 5), course("Chemistry")],
    knowledge: [topic("Biology"), topic("Mathematics", "medium")],
    languages: speaks("fluent", "medium", "good"), difficulties: ["exam-stress", "planning"],
    habits: { music: "need", snacks: "need" }, apps: ["discord", "whatsapp"], radius: 15,
    moments: ["wednesday-afternoon", "saturday-morning", "sunday-morning"],
    bio: "Final year, final stress. Let us plan it together.",
  },
  // Antwerp
  {
    username: "karim_ui", age: "21", gender: "man", near: "permeke", scenes: ["laptop", "music", "coffee", "notes"],
    level: "professional-bachelor", year: "year-3", field: "it", programme: "Multimedia Technology",
    courses: [course("Web Development", false, 1, 9), course("Databases", true, 1, 3)],
    knowledge: [topic("Web Development", "high", "HTML, CSS and accessibility."), topic("Graphic Design", "medium")],
    languages: speaks("fluent", "medium", "good"), difficulties: ["procrastination"],
    habits: { music: "need", breaks: "need" }, apps: ["discord", "google-meet"],
    moments: ["monday-evening", "wednesday-afternoon", "friday-evening"],
    bio: "One more pixel and then I stop. Promise.",
  },
  {
    username: "julie-mkt", age: "20", gender: "woman", near: "permeke", scenes: ["coffee", "park", "laptop", "plant"],
    level: "professional-bachelor", year: "year-2", field: "business", programme: "Business Management",
    courses: [course("Marketing", false, 1, 6), course("Accounting", true, 2, 5), course("Business Law", true)],
    knowledge: [topic("Marketing"), topic("French", "high", "I lived in Lille for a year.")],
    languages: speaks("fluent", "fluent", "good"), difficulties: ["concentration", "motivation"],
    habits: { talking: "need", jokes: "need" }, contact: "call", apps: ["teams", "whatsapp"],
    moments: ["tuesday-afternoon", "thursday-evening", "saturday-morning"],
    bio: "I trade French lessons for accounting help.",
  },
  {
    username: "lucas.lab", age: "22", gender: "man", near: "het-predikheren", scenes: ["books", "bike", "notes", "music"],
    level: "academic-bachelor", year: "year-3", field: "sciences", programme: "Chemistry",
    courses: [course("Organic Chemistry", false, 5, 12), course("Statistics", false, 1, 6)],
    knowledge: [topic("Chemistry"), topic("Physics", "medium"), topic("Calculus")],
    languages: speaks("fluent", "little", "good"), difficulties: ["remembering"],
    habits: { talking: "bothers", "background-noise": "bothers" }, contact: "questions", apps: ["zoom", "teams"], radius: 25,
    moments: ["monday-evening", "friday-morning", "saturday-morning"],
    bio: "Silent studying, loud chemistry jokes in the break.",
  },
  {
    username: "fatima_leest", age: "26", gender: "woman", near: "lier", scenes: ["books", "plant", "coffee", "music"],
    level: "adult", year: "year-2", field: "languages", programme: "Translation",
    courses: [course("Translation", false, 1, 5), course("Linguistics", true, 1, 3)],
    knowledge: [topic("Dutch"), topic("French"), topic("English")],
    languages: speaks("fluent", "fluent", "fluent"), goal: "share-knowledge", difficulties: ["Finding time next to work"],
    habits: { calls: "need" }, contact: "call", apps: ["whatsapp", "zoom"], way: "online",
    moments: ["monday-evening", "tuesday-evening", "wednesday-evening", "thursday-evening"],
    bio: "Evenings only, but then with full energy.",
  },
  {
    username: "arne-turnhout", age: "19", gender: "man", near: "turnhout", scenes: ["park", "laptop", "bike", "coffee"],
    level: "associate-degree", year: "year-1", field: "tourism", programme: "Event Management",
    courses: [course("Event Management", false, 1, 4), course("Tourism Management", true)],
    knowledge: [topic("English", "medium")],
    languages: speaks("fluent", "medium", "good"), difficulties: ["planning", "motivation"],
    habits: { jokes: "need", breaks: "need" }, apps: ["whatsapp", "discord"], radius: 25, places: ["turnhout", "geel"],
    moments: ["tuesday-afternoon", "wednesday-afternoon", "sunday-afternoon"],
    bio: "I plan parties better than exams.",
  },
  // Limburg
  {
    username: "elif_teach", age: "21", gender: "woman", near: "genk", scenes: ["notes", "plant", "park", "books"],
    level: "professional-bachelor", year: "year-3", field: "education", programme: "Teacher Training, Primary School",
    courses: [course("Didactics", false, 1, 8), course("Educational Psychology", true, 3, 5)],
    knowledge: [topic("Didactics"), topic("Mathematics", "medium"), topic("Dutch")],
    languages: speaks("fluent", "medium", "medium"), difficulties: ["exam-stress"],
    habits: { talking: "need", snacks: "need" }, apps: ["teams", "whatsapp"], radius: 20, places: ["genk", "hasselt"],
    moments: ["monday-evening", "wednesday-afternoon", "sunday-morning"],
    bio: "I explain things until they are fun.",
  },
  {
    username: "bram.sys", age: "23", gender: "man", near: "hasselt", scenes: ["laptop", "bike", "music", "coffee"],
    level: "associate-degree", year: "year-2", field: "it", programme: "Systems and Networks",
    courses: [course("Operating Systems", false, 1, 6), course("Computer Networks", true, 4, 7)],
    knowledge: [topic("Computer Networks", "medium"), topic("Cybersecurity")],
    languages: speaks("fluent", "none", "good"), difficulties: ["Reading long texts"],
    habits: { music: "need", calls: "need" }, contact: "call", apps: ["discord"], radius: 20,
    moments: ["tuesday-evening", "thursday-evening", "saturday-morning"],
    bio: "Headphones on, terminal open.",
  },
  {
    username: "hanne-farm", age: "20", gender: "woman", near: "sint-truiden", scenes: ["park", "plant", "bike", "books"],
    level: "professional-bachelor", year: "year-2", field: "agriculture", programme: "Agro and Biotechnology",
    courses: [course("Plant Science", false, 1, 7), course("Chemistry", true, 1, 4), course("Statistics", true)],
    knowledge: [topic("Biology"), topic("Ecology")],
    languages: speaks("fluent", "medium", "medium"), difficulties: ["understanding", "concentration"],
    habits: { outdoors: "need", breaks: "need" }, apps: ["whatsapp", "teams"], radius: 30, places: ["sint-truiden", "tongeren"],
    moments: ["wednesday-afternoon", "friday-afternoon", "saturday-morning"],
    bio: "I study best next to a field of pears.",
  },
  {
    username: "daan_sport", age: "18", gender: "man", near: "bree", scenes: ["bike", "park", "music", "notes"],
    level: "secondary", year: "year-7", field: "so-sports", programme: "Sports Coaching",
    courses: [course("Anatomy", true, 1, 3), course("Sports Theory", false, 1, 5)],
    knowledge: [topic("Physical Education")],
    languages: speaks("fluent", "little", "medium"), difficulties: ["concentration", "motivation"],
    habits: { breaks: "need", outdoors: "need" }, apps: ["discord", "whatsapp"], radius: 25, places: ["bree", "genk"],
    moments: ["monday-evening", "wednesday-afternoon", "saturday-afternoon"],
    bio: "Ten minutes of study, ten push-ups.",
  },
  // East Flanders
  {
    username: "amber.arch", age: "22", gender: "woman", near: "de-krook", scenes: ["notes", "coffee", "laptop", "plant"],
    level: "academic-bachelor", year: "year-3", field: "architecture", programme: "Architecture",
    courses: [course("Structural Design", true, 2, 6), course("Architectural History")],
    knowledge: [topic("Technical Drawing"), topic("Art History", "medium")],
    languages: speaks("fluent", "medium", "good"), difficulties: ["planning", "procrastination"],
    habits: { music: "need", snacks: "need" }, apps: ["discord", "google-meet"],
    moments: ["monday-evening", "thursday-afternoon", "sunday-afternoon"],
    bio: "My desk is a scale model of chaos.",
  },
  {
    username: "mehdi_med", age: "24", gender: "man", near: "de-krook", scenes: ["books", "coffee", "park", "notes"],
    level: "master", year: "year-1", field: "health", programme: "Medicine",
    courses: [course("Pathology", false, 1, 9), course("Pharmacology", false, 1, 12)],
    knowledge: [topic("Anatomy"), topic("Physiology"), topic("Pharmacology", "medium")],
    languages: speaks("fluent", "medium", "fluent"), goal: "share-knowledge", difficulties: ["remembering"],
    habits: { talking: "need", music: "bothers" }, contact: "questions", apps: ["teams", "zoom", "whatsapp"], radius: 15,
    moments: ["tuesday-evening", "wednesday-afternoon", "sunday-afternoon"],
    bio: "Ask me about bones. Please.",
  },
  {
    username: "lotte-media", age: "20", gender: "woman", near: "aalst", scenes: ["music", "laptop", "coffee", "bike"],
    level: "professional-bachelor", year: "year-2", field: "media", programme: "Journalism",
    courses: [course("Journalism", false, 1, 5), course("Video Production", true)],
    knowledge: [topic("Photography"), topic("English")],
    languages: speaks("fluent", "medium", "good"), difficulties: ["procrastination", "concentration"],
    habits: { "background-noise": "need", talking: "need" }, contact: "call", apps: ["whatsapp", "google-meet"], radius: 30,
    places: ["aalst", "muntpunt"], moments: ["monday-evening", "wednesday-afternoon", "friday-morning"],
    bio: "Deadlines are my cardio.",
  },
  {
    username: "ruben.reken", age: "21", gender: "man", near: "sint-niklaas", scenes: ["notes", "books", "laptop", "music"],
    level: "professional-bachelor", year: "year-3", field: "business", programme: "Accountancy and Tax",
    courses: [course("Accounting", false, 1, 10), course("Financial Management", false, 1, 4)],
    knowledge: [topic("Accounting", "high", "Balance sheets without tears."), topic("Business Law", "medium")],
    languages: speaks("fluent", "medium", "medium"), goal: "share-knowledge", difficulties: ["motivation"],
    habits: { jokes: "bothers", talking: "bothers" }, contact: "questions", apps: ["teams", "zoom"], radius: 25,
    moments: ["monday-evening", "tuesday-afternoon", "thursday-evening", "saturday-morning"],
    bio: "Everything has to balance, also my snacks.",
  },
  {
    username: "ines_social", age: "23", gender: "woman", near: "dendermonde", scenes: ["plant", "park", "coffee", "books"],
    level: "bridging", year: "year-1", field: "social", programme: "Social Work",
    courses: [course("Sociology", false, 1, 6), course("Research Methods", true, 1, 3), course("Statistics", true, 1, 2)],
    knowledge: [topic("Social Policy"), topic("Psychology", "medium")],
    languages: speaks("fluent", "little", "medium"), studyWith: "women", difficulties: ["understanding", "exam-stress"],
    habits: { breaks: "need", jokes: "need" }, apps: ["whatsapp", "teams"], radius: 20, places: ["dendermonde", "aalst"],
    moments: ["tuesday-afternoon", "wednesday-afternoon", "saturday-morning"],
    bio: "I listen well, also to complaints about statistics.",
  },
  // West Flanders
  {
    username: "victor-kust", age: "22", gender: "man", near: "kris-lambert", scenes: ["bike", "coffee", "books", "park"],
    level: "professional-bachelor", year: "graduation", field: "education", programme: "Teacher Training, Secondary School",
    courses: [course("Classroom Management", false, 1, 5), course("Didactics", false, 4, 9)],
    knowledge: [topic("History"), topic("French"), topic("Geography", "medium")],
    languages: speaks("fluent", "good", "good"), difficulties: ["Writing my thesis", "procrastination"],
    habits: { outdoors: "need" }, apps: ["zoom", "google-meet", "whatsapp"], radius: 25, places: ["kris-lambert", "de-biekorf"],
    moments: ["monday-evening", "friday-afternoon", "sunday-morning"],
    bio: "Thesis by day, sea by night.",
  },
  {
    username: "charlotte.eng", age: "21", gender: "woman", near: "kortrijk", scenes: ["laptop", "notes", "plant", "bike"],
    level: "academic-bachelor", year: "year-2", field: "engineering", programme: "Industrial Engineering",
    courses: [course("Thermodynamics", true, 1, 5), course("Mathematics", false, 1, 9), course("Materials Science")],
    knowledge: [topic("Mathematics"), topic("Mechanics"), topic("Programming", "medium")],
    languages: speaks("fluent", "good", "good"), difficulties: ["concentration"],
    habits: { "background-noise": "bothers", snacks: "need" }, apps: ["teams", "discord"], radius: 20, places: ["kortrijk", "waregem"],
    moments: ["monday-evening", "wednesday-afternoon", "thursday-evening", "saturday-morning"],
    bio: "I like problems that have an answer.",
  },
  {
    username: "sander_schrijft", age: "20", gender: "man", near: "de-biekorf", scenes: ["books", "music", "coffee", "notes"],
    level: "academic-bachelor", year: "year-1", field: "languages", programme: "Linguistics and Literature",
    courses: [course("Literature", false, 1, 7), course("Linguistics", false, 1, 4)],
    knowledge: [topic("English"), topic("Dutch"), topic("Philosophy", "medium")],
    languages: speaks("fluent", "medium", "fluent"), difficulties: ["planning"],
    habits: { talking: "bothers", music: "bothers", "background-noise": "bothers" }, contact: "questions", way: "in-person",
    radius: 20, places: ["de-biekorf", "blankenberge"], moments: ["tuesday-afternoon", "friday-morning", "saturday-morning"],
    bio: "Reading together in silence is also together.",
  },
  {
    username: "nele-crim", age: "19", gender: "woman", near: "arhus", scenes: ["coffee", "books", "park", "laptop"],
    level: "academic-bachelor", year: "year-1", field: "law", programme: "Criminology",
    courses: [course("Criminology", false, 1, 5), course("Criminal Law", true, 1, 4), course("Statistics", true, 1, 3)],
    knowledge: [topic("History", "medium"), topic("Dutch")],
    languages: speaks("fluent", "medium", "good"), difficulties: ["remembering", "exam-stress"],
    habits: { talking: "need", snacks: "need" }, contact: "call", apps: ["discord", "whatsapp", "teams"], radius: 20,
    moments: ["monday-evening", "wednesday-afternoon", "saturday-morning"],
    bio: "I watch crime series as homework.",
  },
  {
    username: "tibo.plays", age: "20", gender: "man", near: "ieper", scenes: ["music", "laptop", "notes", "bike"],
    level: "professional-bachelor", year: "year-1", field: "it", programme: "Applied Computer Science",
    courses: [course("Programming", true, 1, 4), course("Databases", true, 1, 2), course("Web Development", true)],
    knowledge: [topic("Music")],
    languages: speaks("fluent", "little", "good"), difficulties: ["procrastination", "understanding"],
    habits: { music: "need", jokes: "need", calls: "need" }, contact: "call", apps: ["discord"], radius: 25, places: ["ieper", "arhus"],
    moments: ["monday-evening", "wednesday-evening", "saturday-morning"],
    bio: "Looking for someone who explains loops with patience.",
  },
];

export const students = STUDENTS.map(createStudent);
