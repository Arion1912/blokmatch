// Lets the user drag a card to the left or the right, with a finger or a mouse.

const SWIPE_DISTANCE = 100;
const LEAVE_TIME = 250;

function moveCard(card, x) {
  card.style.transform = `translateX(${x}px) rotate(${x / 25}deg)`;
}

export function resetCard(card) {
  card.classList.remove("is-dragging");
  card.style.transform = "";
}

// Moves the card out of view. The promise is done when the card is gone.
export function throwCard(card, isRight) {
  card.classList.remove("is-dragging");
  moveCard(card, isRight ? window.innerWidth : -window.innerWidth);
  return new Promise((resolve) => setTimeout(resolve, LEAVE_TIME));
}

// onSwipe gets true for right and false for left. A short drag does nothing.
export function makeDraggable(card, onSwipe) {
  let startX = null;

  card.addEventListener("pointerdown", (event) => {
    if (event.button !== 0 || event.target.closest("button, summary")) return;
    startX = event.clientX;
    card.setPointerCapture(event.pointerId);
    card.classList.add("is-dragging");
  });
  card.addEventListener("pointermove", (event) => {
    if (startX !== null) moveCard(card, event.clientX - startX);
  });
  card.addEventListener("pointerup", (event) => {
    if (startX === null) return;
    const distance = event.clientX - startX;
    startX = null;
    if (Math.abs(distance) < SWIPE_DISTANCE) resetCard(card);
    else onSwipe(distance > 0);
  });
  // The browser takes over, for example because the user scrolls the page.
  card.addEventListener("pointercancel", () => {
    startX = null;
    resetCard(card);
  });
}
