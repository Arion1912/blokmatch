import test from "node:test";
import assert from "node:assert/strict";
import { createCrop, getSizeLimits, moveCrop, resizeCrop } from "../js/logic/crop-rules.js";

const picture = { width: 1000, height: 500 };

test("the largest circle is the shortest side, the smallest is 20% of it", () => {
  assert.deepEqual(getSizeLimits(picture), { min: 100, max: 500 });
});

test("the first circle is in the middle", () => {
  assert.deepEqual(createCrop(picture), { x: 300, y: 50, size: 400 });
});

test("the circle moves with the user", () => {
  assert.deepEqual(moveCrop({ x: 300, y: 50, size: 400 }, 20, -10, picture), { x: 320, y: 40, size: 400 });
});

test("the circle stops at every side of the picture", () => {
  const crop = { x: 300, y: 50, size: 400 };
  assert.deepEqual(moveCrop(crop, -9999, -9999, picture), { x: 0, y: 0, size: 400 });
  assert.deepEqual(moveCrop(crop, 9999, 9999, picture), { x: 600, y: 100, size: 400 });
});

test("a new size keeps the middle in place", () => {
  assert.deepEqual(resizeCrop({ x: 300, y: 50, size: 400 }, 200, picture), { x: 400, y: 150, size: 200 });
});

test("a circle that grows near a side moves inside", () => {
  assert.deepEqual(resizeCrop({ x: 0, y: 0, size: 100 }, 300, picture), { x: 0, y: 0, size: 300 });
  assert.deepEqual(resizeCrop({ x: 900, y: 400, size: 100 }, 300, picture), { x: 700, y: 200, size: 300 });
});

test("a size outside the limits becomes the limit", () => {
  const crop = { x: 300, y: 50, size: 400 };
  assert.equal(resizeCrop(crop, 1, picture).size, 100);
  assert.equal(resizeCrop(crop, 9999, picture).size, 500);
});
