import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { WAYS } from "../js/logic/location-rules.js";
import { CONTACT_CHOICES, HABITS } from "../js/logic/preference-options.js";
import { LEVELS } from "../js/logic/study-options.js";

const sprite = readFileSync(new URL("../assets/icons/icons.svg", import.meta.url), "utf8");

test("every field of study, habit, contact choice and way of studying has an icon that exists", () => {
  const options = [...LEVELS.flatMap((level) => level.fields), ...HABITS, ...CONTACT_CHOICES, ...WAYS];
  for (const { id, icon } of options) {
    assert.ok(sprite.includes(`<symbol id="${icon}"`), `${id} has no icon`);
  }
});
