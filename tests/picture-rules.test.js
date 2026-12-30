import test from "node:test";
import assert from "node:assert/strict";
import { findFileError, fitInside } from "../js/logic/picture-rules.js";

const TEN_MEGABYTES = 10 * 1024 * 1024;

test("JPEG, PNG and WebP are allowed", () => {
  for (const type of ["image/jpeg", "image/png", "image/webp"]) {
    assert.equal(findFileError({ name: "picture", type, size: 1000 }), null);
  }
});

test("other files are refused", () => {
  for (const type of ["image/gif", "image/svg+xml", "application/pdf", ""]) {
    assert.match(findFileError({ name: "file", type, size: 1000 }), /not a JPEG/);
  }
});

test("exactly 10 MB is allowed, 1 byte more is not", () => {
  const file = { name: "big.jpg", type: "image/jpeg" };
  assert.equal(findFileError({ ...file, size: TEN_MEGABYTES }), null);
  assert.match(findFileError({ ...file, size: TEN_MEGABYTES + 1 }), /larger than 10 MB/);
});

test("a large picture gets smaller and keeps its proportions", () => {
  assert.deepEqual(fitInside(2000, 1000, 500), { width: 500, height: 250 });
  assert.deepEqual(fitInside(1000, 2000, 500), { width: 250, height: 500 });
});

test("a small picture keeps its size", () => {
  assert.deepEqual(fitInside(500, 300, 500), { width: 500, height: 300 });
});

test("a very narrow picture keeps at least 1 pixel", () => {
  assert.deepEqual(fitInside(10000, 1, 500), { width: 500, height: 1 });
});
