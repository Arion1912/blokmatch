import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { getReasons } from "../js/logic/reasons.js";

const NOTHING = {
  languages: [], moments: [], isSameField: false, courses: [], iCanHelpWith: [], theyCanHelpWith: [],
  places: [], pickedByBoth: [], apps: [], difficulties: [], clashes: [],
};

const EVERYTHING = {
  languages: ["Dutch"],
  moments: ["monday-evening"],
  isSameField: true,
  courses: [{ name: "Databases", hasOverlap: true }],
  iCanHelpWith: ["Statistics"],
  theyCanHelpWith: ["French"],
  places: ["muntpunt", "jette"],
  pickedByBoth: ["muntpunt"],
  apps: ["Discord"],
  difficulties: ["Exam stress"],
  clashes: ["Music"],
};

test("nothing in common gives no reasons", () => {
  assert.deepEqual(getReasons(NOTHING), []);
});

test("everything in common gives one line for each thing", () => {
  assert.deepEqual(getReasons(EVERYTHING).map(({ text }) => text), [
    "You picked the same place! Muntpunt",
    "Same course: Databases",
    "Can help you with: French",
    "You can help with: Statistics",
    "Both free: Monday evening",
    "You can both reach: Bibliotheek Jette",
    "Both use: Discord",
    "Both speak: Dutch",
    "Both find difficult: Exam stress",
    "Different habits: Music",
    "Same field of study",
  ]);
});

test("a long list shows three things and the number of others", () => {
  const [reason] = getReasons({ ...NOTHING, apps: ["A1", "B2", "C3", "D4", "E5"] });
  assert.equal(reason.text, "Both use: A1, B2, C3 and 2 more");
});

test("every reason has an icon that exists", () => {
  const sprite = readFileSync(new URL("../assets/icons/icons.svg", import.meta.url), "utf8");
  for (const { icon } of getReasons(EVERYTHING)) {
    assert.ok(sprite.includes(`<symbol id="${icon}"`), icon);
  }
});
