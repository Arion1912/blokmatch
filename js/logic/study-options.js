// The fixed choices for the studies part of a profile, and course suggestions.
// The levels, years and fields come from the specification, under "Studies".

const YEAR_1 = { id: "year-1", label: "Year 1" };
const YEAR_2 = { id: "year-2", label: "Year 2" };
const YEAR_3 = { id: "year-3", label: "Year 3" };
const GRADUATION = { id: "graduation", label: "Graduation year or thesis" };

const SECONDARY_FIELDS = [
  { id: "so-language-culture", label: "Language and culture (Taal en cultuur)", icon: "languages" },
  { id: "so-stem", label: "STEM", icon: "atom" },
  { id: "so-arts", label: "Arts and creation (Kunst en creatie)", icon: "palette" },
  { id: "so-agriculture", label: "Agriculture and horticulture (Land- en tuinbouw)", icon: "sprout" },
  { id: "so-economics", label: "Economics and organisation (Economie en organisatie)", icon: "chart-line" },
  { id: "so-society", label: "Society and welfare (Maatschappij en welzijn)", icon: "users" },
  { id: "so-sports", label: "Sports (Sport)", icon: "dumbbell" },
  { id: "so-food", label: "Food and catering (Voeding en horeca)", icon: "utensils" },
  { id: "so-cross-domain", label: "Cross-domain (Domeinoverschrijdend)", icon: "shapes" },
];

const GENERAL_FIELDS = [
  { id: "agriculture", label: "Agriculture, food and environment", icon: "sprout" },
  { id: "architecture", label: "Architecture and construction", icon: "building-2" },
  { id: "arts", label: "Arts and design", icon: "palette" },
  { id: "business", label: "Business and economics", icon: "chart-line" },
  { id: "education", label: "Education", icon: "graduation-cap" },
  { id: "engineering", label: "Engineering and technology", icon: "cog" },
  { id: "health", label: "Health and care", icon: "heart-pulse" },
  { id: "it", label: "IT", icon: "laptop" },
  { id: "languages", label: "Languages and humanities", icon: "languages" },
  { id: "law", label: "Law and criminology", icon: "scale" },
  { id: "media", label: "Media and communication", icon: "megaphone" },
  { id: "sciences", label: "Sciences and mathematics", icon: "flask-conical" },
  { id: "social", label: "Social work and psychology", icon: "users" },
  { id: "tourism", label: "Tourism, hospitality and sports", icon: "plane" },
];

export const LEVELS = [
  {
    id: "secondary",
    label: "Secondary education (SO)",
    years: [{ id: "grade-3", label: "3rd grade" }, { id: "year-7", label: "7th year" }],
    fields: SECONDARY_FIELDS,
  },
  {
    id: "associate-degree",
    label: "Associate degree (graduaat)",
    years: [YEAR_1, YEAR_2, GRADUATION],
    fields: GENERAL_FIELDS,
  },
  {
    id: "professional-bachelor",
    label: "Professional bachelor (PBA)",
    years: [YEAR_1, YEAR_2, YEAR_3, GRADUATION],
    fields: GENERAL_FIELDS,
  },
  {
    id: "academic-bachelor",
    label: "Academic bachelor (ABA)",
    years: [YEAR_1, YEAR_2, YEAR_3, GRADUATION],
    fields: GENERAL_FIELDS,
  },
  {
    id: "bridging",
    label: "Bridging or preparatory programme",
    years: [YEAR_1, YEAR_2],
    fields: GENERAL_FIELDS,
  },
  {
    id: "master",
    label: "Master (MA)",
    years: [YEAR_1, YEAR_2, YEAR_3, GRADUATION],
    fields: GENERAL_FIELDS,
  },
  {
    id: "advanced",
    label: "Advanced programme (banaba, manama, postgraduate)",
    years: [YEAR_1, YEAR_2, GRADUATION],
    fields: GENERAL_FIELDS,
  },
  {
    id: "adult",
    label: "Adult education (CVO, Syntra)",
    years: [YEAR_1, YEAR_2, YEAR_3],
    fields: GENERAL_FIELDS,
  },
];

export const KNOWLEDGE_LEVELS = [
  { id: "low", label: "Low" },
  { id: "medium", label: "Medium" },
  { id: "high", label: "High" },
];

// Full names, because abbreviations do not match with other students.
const COURSE_SUGGESTIONS = {
  "so-language-culture": ["Dutch", "French", "English", "German", "Latin", "History"],
  "so-stem": ["Mathematics", "Physics", "Chemistry", "Biology", "Computer Science"],
  "so-arts": ["Art History", "Drawing", "Music", "Drama", "Photography"],
  "so-agriculture": ["Plant Science", "Animal Care", "Biology", "Chemistry"],
  "so-economics": ["Economics", "Accounting", "Business Administration", "Mathematics", "French"],
  "so-society": ["Psychology", "Sociology", "Health Care", "Biology"],
  "so-sports": ["Sports Theory", "Anatomy", "Biology", "Physical Education"],
  "so-food": ["Nutrition", "Food Safety", "Cooking Techniques", "Hospitality"],
  "so-cross-domain": ["Mathematics", "Dutch", "French", "English", "History", "Geography"],
  agriculture: ["Plant Science", "Animal Science", "Food Technology", "Ecology", "Chemistry"],
  architecture: ["Structural Design", "Building Materials", "Architectural History", "Technical Drawing"],
  arts: ["Art History", "Graphic Design", "Drawing", "Photography", "Typography"],
  business: ["Accounting", "Marketing", "Statistics", "Microeconomics", "Business Law", "Financial Management"],
  education: ["Didactics", "Educational Psychology", "Classroom Management", "Inclusive Education"],
  engineering: ["Mathematics", "Mechanics", "Thermodynamics", "Electronics", "Materials Science"],
  health: ["Anatomy", "Physiology", "Pharmacology", "Pathology", "Nursing Skills"],
  it: ["Programming", "Databases", "Web Development", "Computer Networks", "Operating Systems", "Cybersecurity"],
  languages: ["Linguistics", "Literature", "Translation", "History", "Philosophy"],
  law: ["Constitutional Law", "Criminal Law", "Contract Law", "Criminology", "European Law"],
  media: ["Communication Theory", "Journalism", "Video Production", "Public Relations"],
  sciences: ["Linear Algebra", "Calculus", "Statistics", "Physics", "Organic Chemistry", "Cell Biology"],
  social: ["Developmental Psychology", "Sociology", "Research Methods", "Social Policy", "Statistics"],
  tourism: ["Tourism Management", "Event Management", "Hospitality Management", "Sports Science"],
};

function findLevel(levelId) {
  return LEVELS.find((level) => level.id === levelId);
}

// The years and fields that fit the level. An unknown level gives an empty list.
export function getYears(levelId) {
  return findLevel(levelId)?.years ?? [];
}

export function getFields(levelId) {
  return findLevel(levelId)?.fields ?? [];
}

// An unknown or empty field gives an empty list.
export function getCourseSuggestions(fieldId) {
  return COURSE_SUGGESTIONS[fieldId] ?? [];
}
