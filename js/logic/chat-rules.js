// The rules for the small chat (specification, section 5). The other student is
// not real, so the app chooses a reply.

const MAX_MESSAGE_LENGTH = 200;

const REPLIES = [
  "Hi! Nice to match with you. Shall we plan a session?",
  "Sounds good to me!",
  "I will bring my notes.",
  "Great, see you then!",
];
const QUESTION_REPLY = "Good question. Let us look at it together in a session.";

export function checkMessage(text) {
  const { length } = text.trim();
  if (length === 0) return "Type a message.";
  if (length > MAX_MESSAGE_LENGTH) return `Use at most ${MAX_MESSAGE_LENGTH} characters. You have ${length}.`;
  return null;
}

// The replies come in a fixed order, so that a test can check them.
function chooseReply(text, messages) {
  if (text.trim().endsWith("?")) return QUESTION_REPLY;
  const count = messages.filter(({ from }) => from === "me").length;
  return REPLIES[count % REPLIES.length];
}

// Returns the messages with the new one and the simulated reply.
export function addMessage(messages, text) {
  return [
    ...messages,
    { from: "me", text: text.trim() },
    { from: "them", text: chooseReply(text, messages) },
  ];
}

// Checks saved data. chats has a list of messages for each student id.
export function isChats(chats) {
  const isMessage = ({ from, text }) => (from === "me" || from === "them") && typeof text === "string";
  const isObject = typeof chats === "object" && chats !== null && !Array.isArray(chats);
  return isObject && Object.values(chats).every((messages) => Array.isArray(messages) && messages.every(isMessage));
}
