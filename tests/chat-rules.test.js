import test from "node:test";
import assert from "node:assert/strict";
import { addMessage, checkContactName, checkMessage, createContactText } from "../js/logic/chat-rules.js";

test("a message has 1 to 200 characters, and not only spaces", () => {
  assert.equal(checkMessage("a"), null);
  assert.equal(checkMessage("a".repeat(200)), null);
  assert.notEqual(checkMessage("a".repeat(201)), null);
  assert.notEqual(checkMessage(""), null);
  assert.notEqual(checkMessage("   "), null);
});

test("a contact name has 2 to 60 characters", () => {
  assert.equal(checkContactName("ab"), null);
  assert.equal(checkContactName("a".repeat(60)), null);
  assert.notEqual(checkContactName("a"), null);
  assert.notEqual(checkContactName("a".repeat(61)), null);
});

test("the shared contact has the app and the username", () => {
  assert.equal(createContactText("Discord", " noor "), "You can find me on Discord as noor.");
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

test("a question and a contact get their own reply", () => {
  assert.match(addMessage([], "Can you explain joins?")[1].text, /question/);
  assert.match(addMessage([], "You can find me on Zoom as noor.", true)[1].text, /Thanks/);
});
