import test from "node:test";
import assert from "node:assert/strict";
import { demoProfile } from "../js/demo-profile.js";
import { deleteData, loadData, saveData } from "../js/storage.js";

const profile = {
  username: "noor_studies",
  age: "20",
  isAdult: true,
  gender: "woman",
  studyWith: "everyone",
  profilePicture: null,
  pictures: ["1", "2", "3", "4"],
  studies: {
    level: "master",
    year: "year-1",
    field: "health",
    school: "Example University",
    campus: "Ghent",
    programme: "Medicine",
    courses: [{ name: "Anatomy", needsHelp: true, chapters: null }],
    knowledge: [],
  },
  preferences: demoProfile.preferences,
  location: demoProfile.location,
};

// Behaves like localStorage, but lives only in memory.
function fakeStorage(text = null) {
  return {
    text,
    getItem() { return this.text; },
    setItem(key, value) { this.text = value; },
    removeItem() { this.text = null; },
  };
}

test("the first visit gives no profile and is not damaged", () => {
  assert.deepEqual(loadData(fakeStorage()), { profile: null, loggedIn: false, swipes: {}, damaged: false });
});

test("saved data comes back", () => {
  const storage = fakeStorage();
  const swipes = { noor_codes: "match", "lina-b": "left" };
  assert.equal(saveData({ profile, loggedIn: true, swipes }, storage), true);
  assert.deepEqual(loadData(storage), { profile, loggedIn: true, swipes, damaged: false });
});

test("a profile without studies and preferences is valid", () => {
  const storage = fakeStorage();
  saveData({ profile: { ...profile, studies: null, preferences: null }, loggedIn: true }, storage);
  assert.equal(loadData(storage).damaged, false);
});

test("an older profile gets null for the missing parts", () => {
  const { studies, preferences, location, isAdult, ...oldProfile } = profile;
  const { profile: loaded, damaged } = loadData(fakeStorage(JSON.stringify({ profile: oldProfile, loggedIn: true })));
  assert.equal(damaged, false);
  assert.equal(loaded.studies, null);
  assert.equal(loaded.preferences, null);
  assert.equal(loaded.location, null);
});

test("older data without swipes gets an empty object", () => {
  const loaded = loadData(fakeStorage(JSON.stringify({ profile, loggedIn: true })));
  assert.equal(loaded.damaged, false);
  assert.deepEqual(loaded.swipes, {});
});

test("damaged data gives no profile and says so", () => {
  const damagedTexts = [
    "no json",
    "null",
    "{}",
    JSON.stringify({ profile, loggedIn: "yes" }),
    JSON.stringify({ profile, loggedIn: true, swipes: null }),
    JSON.stringify({ profile, loggedIn: true, swipes: ["match"] }),
    JSON.stringify({ profile, loggedIn: true, swipes: { noor_codes: "maybe" } }),
    JSON.stringify({ profile: { ...profile, age: "17" }, loggedIn: true }),
    JSON.stringify({ profile: { ...profile, age: 20 }, loggedIn: true }),
    JSON.stringify({ profile: { ...profile, pictures: "1234" }, loggedIn: true }),
    JSON.stringify({ profile: { ...profile, pictures: [1, 2, 3, 4] }, loggedIn: true }),
    JSON.stringify({ profile: { ...profile, studies: {} }, loggedIn: true }),
    JSON.stringify({ profile: { ...profile, preferences: {} }, loggedIn: true }),
    JSON.stringify({ profile: { ...profile, preferences: { ...profile.preferences, moments: "monday" } }, loggedIn: true }),
    JSON.stringify({ profile: { ...profile, location: {} }, loggedIn: true }),
    JSON.stringify({ profile: { ...profile, location: { ...profile.location, places: "x" } }, loggedIn: true }),
    JSON.stringify({ profile: { ...profile, location: { ...profile.location, home: "x" } }, loggedIn: true }),
    JSON.stringify({ profile: { ...profile, studies: { ...profile.studies, courses: "x" } }, loggedIn: true }),
    JSON.stringify({ profile: { ...profile, studies: { ...profile.studies, knowledge: [null] } }, loggedIn: true }),
  ];
  for (const text of damagedTexts) {
    const expected = { profile: null, loggedIn: false, swipes: {}, damaged: true };
    assert.deepEqual(loadData(fakeStorage(text)), expected, text);
  }
});

test("a full storage returns false and keeps the old data", () => {
  const storage = fakeStorage();
  saveData({ profile, loggedIn: true }, storage);
  storage.setItem = () => { throw new Error("full"); };

  assert.equal(saveData({ profile: { ...profile, age: "30" }, loggedIn: true }, storage), false);
  assert.equal(loadData(storage).profile.age, "20");
});

test("deleted data is gone", () => {
  const storage = fakeStorage();
  saveData({ profile, loggedIn: true }, storage);
  deleteData(storage);
  assert.equal(loadData(storage).profile, null);
});
