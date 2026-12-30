import test from "node:test";
import assert from "node:assert/strict";
import { getDistance, isWithinRadius } from "../js/logic/distance.js";

const home = { lat: 50.8, lon: 4.3 };

// One degree to the north is 111.195 km everywhere on the earth.
function northOfHome(km) {
  return { lat: home.lat + km / 111.195, lon: home.lon };
}

test("the distance to the same point is 0", () => {
  assert.equal(getDistance(home, home), 0);
});

test("one degree north is 111.2 km", () => {
  assert.equal(getDistance({ lat: 0, lon: 0 }, { lat: 1, lon: 0 }), 111.2);
});

test("one degree east is half as far at 60 degrees north as at the equator", () => {
  assert.equal(getDistance({ lat: 0, lon: 0 }, { lat: 0, lon: 1 }), 111.2);
  assert.equal(getDistance({ lat: 60, lon: 0 }, { lat: 60, lon: 1 }), 55.6);
});

test("the distance is the same in both directions", () => {
  const other = { lat: 51.05, lon: 3.73 };
  assert.equal(getDistance(home, other), getDistance(other, home));
});

test("5.0 km is inside a radius of 5 km, 5.1 km is not", () => {
  assert.equal(isWithinRadius(home, northOfHome(5.0), 5), true);
  assert.equal(isWithinRadius(home, northOfHome(5.1), 5), false);
});
