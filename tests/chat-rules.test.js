import test from "node:test";
import assert from "node:assert/strict";
import { addMessage, checkMessage } from "../js/logic/chat-rules.js";

test("a message has 1 to 200 characters, and not only spaces", () => {
  assert.equal(checkMessage("a"), null);
  assert.equal(checkMessage("a".repeat(200)), null);
  assert.notEqual(checkMessage("a".repeat(201)), null);
  assert.notEqual(checkMessage(""), null);
  assert.notEqual(checkMessage("   "), null);
});

test("a message is added with a reply, and the old list does not change", () => {
  const old = [];
  const messages = addMessage(old, " Hello ");
  assert.deepEqual(old, []);
  assert.deepEqual(messages.map(({ from }) => from), ["me", "them"]);
  assert.equal(messages[0].text, "Hello");
});

test("a second message gets another reply", () => {
  const messages = addMessage(addMessage([], "Hello"), "Monday is fine");
  assert.equal(messages.length, 4);
  assert.notEqual(messages[1].text, messages[3].text);
});

test("a question gets its own reply", () => {
  assert.match(addMessage([], "Can you explain joins?")[1].text, /question/);
});
