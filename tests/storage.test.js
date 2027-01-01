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

const session = {
  id: 1, matchId: "noor_codes", date: "2027-01-04", start: "18:00", end: "20:00",
  course: "Databases", spot: "app:Discord", note: "",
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
  assert.deepEqual(loadData(fakeStorage()), { profile: null, loggedIn: false, swipes: {}, waiting: {}, sessions: [], chats: {}, damaged: false });
});

test("saved data comes back", () => {
  const storage = fakeStorage();
  const swipes = { noor_codes: "match", "lina-b": "left" };
  const chats = { noor_codes: [{ from: "me", text: "Hello" }] };
  const data = { profile, loggedIn: true, swipes, waiting: { "yassin.net": 5000 }, sessions: [session], chats };
  assert.equal(saveData(data, storage), true);
  assert.deepEqual(loadData(storage), { ...data, damaged: false });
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

test("older data without swipes, waiting, sessions and chats gets empty ones", () => {
  const loaded = loadData(fakeStorage(JSON.stringify({ profile, loggedIn: true })));
  assert.equal(loaded.damaged, false);
  assert.deepEqual([loaded.swipes, loaded.waiting, loaded.sessions, loaded.chats], [{}, {}, [], {}]);
});

test("damaged data gives no profile and says so", () => {
  const damagedTexts = [
    "no json",
    "null",
    "{}",
    JSON.stringify({ profile, loggedIn: "yes" }),
    JSON.stringify({ profile, loggedIn: true, sessions: {} }),
    JSON.stringify({ profile, loggedIn: true, sessions: [{ ...session, date: "2027-02-30" }] }),
    JSON.stringify({ profile, loggedIn: true, sessions: [{ ...session, note: 5 }] }),
    JSON.stringify({ profile, loggedIn: true, chats: [] }),
    JSON.stringify({ profile, loggedIn: true, chats: { noor_codes: [{ from: "you", text: "Hello" }] } }),
    JSON.stringify({ profile, loggedIn: true, waiting: { noor_codes: "soon" } }),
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
    const expected = { profile: null, loggedIn: false, swipes: {}, waiting: {}, sessions: [], chats: {}, damaged: true };
    assert.deepEqual(loadData(fakeStorage(text)), expected, text);
  }
});

// Regression test: this data gave an empty page, because a match was compared
// with a part of the profile that was not there.
test("a match with an incomplete profile is damaged data", () => {
  for (const part of ["studies", "preferences", "location"]) {
    const incomplete = { ...profile, [part]: null };
    const match = { profile: incomplete, loggedIn: true, swipes: { noor_codes: "match" } };
    const waiting = { profile: incomplete, loggedIn: true, swipes: { noor_codes: "right" }, waiting: { noor_codes: 5000 } };
    assert.equal(loadData(fakeStorage(JSON.stringify(match))).damaged, true, `match without ${part}`);
    assert.equal(loadData(fakeStorage(JSON.stringify(waiting))).damaged, true, `waiting without ${part}`);
  }
});

test("an incomplete profile with only a swipe to the left is valid", () => {
  const data = { profile: { ...profile, studies: null }, loggedIn: true, swipes: { noor_codes: "left" } };
  assert.equal(loadData(fakeStorage(JSON.stringify(data))).damaged, false);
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
