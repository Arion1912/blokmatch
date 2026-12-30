import test from "node:test";
import assert from "node:assert/strict";
import {
  findLocationErrors,
  getNearbyPlaces,
  getPlace,
  getRadiusAdvice,
  splitByRadius,
} from "../js/logic/location-rules.js";
import { PLACES } from "../js/logic/places.js";

const brussels = { lat: 50.8466, lon: 4.3528 };
const paris = { lat: 48.8566, lon: 2.3522 };

function createLocation(changes) {
  return {
    way: "both",
    apps: ["discord", "Signal"],
    home: brussels,
    radius: 10,
    places: ["muntpunt", "jette"],
    ...changes,
  };
}

function assertValid(changes) {
  assert.deepEqual(findLocationErrors(createLocation(changes)), {});
}

function assertOnlyError(field, changes) {
  assert.deepEqual(Object.keys(findLocationErrors(createLocation(changes))), [field]);
}

test("a complete location is valid", () => {
  assertValid({});
});

test("way: one of the three choices is required", () => {
  assertOnlyError("way", { way: "" });
  assertOnlyError("way", { way: "phone" });
});

test("online needs apps, but no home point and places", () => {
  assertValid({ way: "online", home: null, places: [] });
  assertOnlyError("apps", { way: "online", home: null, places: [], apps: [] });
});

test("in person needs a home point and places, but no apps", () => {
  assertValid({ way: "in-person", apps: [] });
  assertOnlyError("home", { way: "in-person", apps: [], home: null });
  assertOnlyError("places", { way: "in-person", apps: [], places: [] });
});

test("both needs everything", () => {
  assert.deepEqual(
    Object.keys(findLocationErrors(createLocation({ apps: [], home: null, places: [] }))),
    ["apps", "home", "places"]
  );
});

test("apps: 1 to 5, none twice, typed ones of 2 to 60 characters", () => {
  assertValid({ apps: ["discord", "teams", "zoom", "whatsapp", "Signal"] });
  assertOnlyError("apps", { apps: ["discord", "teams", "zoom", "whatsapp", "google-meet", "Signal"] });
  assertOnlyError("apps", { apps: ["whatsapp", "WHATSAPP "] });
  assertOnlyError("apps", { apps: ["x"] });
  assertValid({ apps: ["a".repeat(60)] });
  assertOnlyError("apps", { apps: ["a".repeat(61)] });
});

test("radius: a whole number from 1 to 50", () => {
  assertValid({ radius: 50 });
  assertOnlyError("radius", { radius: 51 });
  assertOnlyError("radius", { radius: 10.5 });
  assertOnlyError("radius", { radius: "10" });
  assert.ok("radius" in findLocationErrors(createLocation({ radius: 0 })));
});

test("places: 1 to 5, none twice, only known ones inside the radius", () => {
  const five = ["muntpunt", "jette", "boekelberg", "de-boekenmolen", "anderlecht"];
  assertValid({ places: five });
  assertOnlyError("places", { places: [...five, "sint-gillis"] });
  assertOnlyError("places", { places: ["muntpunt", "muntpunt"] });
  assertOnlyError("places", { places: ["my-house"] });
  assertOnlyError("places", { places: ["muntpunt", "de-krook"] });
});

test("nearby places are inside the radius, the nearest one first", () => {
  const nearby = getNearbyPlaces(brussels, 10);
  assert.equal(nearby[0].id, "muntpunt");
  assert.ok(nearby.every(({ distance }) => distance <= 10));
  assert.ok(nearby.every(({ distance }, index) => index === 0 || nearby[index - 1].distance <= distance));
  assert.ok(!nearby.some(({ id }) => id === "de-krook"));
});

test("a smaller radius separates the places that are too far", () => {
  assert.deepEqual(splitByRadius(["muntpunt", "jette"], brussels, 1), {
    near: ["muntpunt"],
    far: ["jette"],
  });
});

test("the advice names the nearest library, or asks for another point", () => {
  const ghent = getPlace("de-krook");
  const nearGhent = { lat: ghent.lat - 5.5 / 111.195, lon: ghent.lon };
  assert.equal(
    getRadiusAdvice(nearGhent),
    "The nearest library is De Krook in Ghent. Make your radius at least 6 km."
  );
  assert.match(getRadiusAdvice(paris), /Choose another point/);
});

test("there are 6 places in Brussels and 10 in each province, each with its own id", () => {
  assert.equal(PLACES.length, 56);
  assert.equal(new Set(PLACES.map(({ id }) => id)).size, 56);
});
