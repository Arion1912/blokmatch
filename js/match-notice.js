// The message about new matches. It is above every screen and stays until the
// user closes it, so that nobody misses a match.

const notice = document.querySelector("#match-notice");
const picture = document.querySelector("#match-notice-picture");
const text = document.querySelector("#match-notice-text");

let newMatches = [];

export function hideMatchNotice() {
  newMatches = [];
  notice.hidden = true;
}

// Matches that come while the message is open are added to it.
export function showMatchNotice(students) {
  newMatches = [...newMatches, ...students];
  const names = newMatches.map(({ username }) => username).join(", ");
  picture.src = newMatches.at(-1).profilePicture;
  notice.hidden = false;
  text.textContent =
    newMatches.length === 1
      ? `It is a match! ${names} wants to study with you too.`
      : `You have ${newMatches.length} new matches: ${names}.`;
}

// onOpen gets the id of the newest match.
export function startMatchNotice(onOpen) {
  document.querySelector("#match-notice-close").addEventListener("click", hideMatchNotice);
  document.querySelector("#match-notice-open").addEventListener("click", () => {
    const { id } = newMatches.at(-1);
    hideMatchNotice();
    onOpen(id);
  });
}
