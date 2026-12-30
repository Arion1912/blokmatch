import test from "node:test";
import assert from "node:assert/strict";
import { deleteData, loadData, saveData } from "../js/storage.js";

const profile = {
  username: "noor_studies",
  age: "20",
  gender: "woman",
  studyWith: "everyone",
  profilePicture: null,
  pictures: ["1", "2", "3", "4"],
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
  assert.deepEqual(loadData(fakeStorage()), { profile: null, loggedIn: false, damaged: false });
});

test("saved data comes back", () => {
  const storage = fakeStorage();
  assert.equal(saveData({ profile, loggedIn: true }, storage), true);
  assert.deepEqual(loadData(storage), { profile, loggedIn: true, damaged: false });
});

test("damaged data gives no profile and says so", () => {
  const damagedTexts = [
    "no json",
    "null",
    "{}",
    JSON.stringify({ profile, loggedIn: "yes" }),
    JSON.stringify({ profile: { ...profile, age: "17" }, loggedIn: true }),
    JSON.stringify({ profile: { ...profile, age: 20 }, loggedIn: true }),
    JSON.stringify({ profile: { ...profile, pictures: "1234" }, loggedIn: true }),
    JSON.stringify({ profile: { ...profile, pictures: [1, 2, 3, 4] }, loggedIn: true }),
  ];
  for (const text of damagedTexts) {
    const expected = { profile: null, loggedIn: false, damaged: true };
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
