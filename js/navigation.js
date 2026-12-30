// Shows one screen at a time, based on the part of the address after the #.
// Example: index.html#matches shows the screen with id "screen-matches".
// The id differs from the address on purpose: with the same name, the browser
// scrolls to the screen by itself and the navigation moves out of view.

const DEFAULT_SCREEN = "discover";
const ID_PREFIX = "screen-";

const screens = document.querySelectorAll(".screen");
const links = document.querySelectorAll(".site-nav a");

// Returns the name of the screen in the address, or the default if it is unknown.
function getRequestedScreen() {
  const name = window.location.hash.slice(1);
  const exists = Array.from(screens).some((screen) => screen.id === ID_PREFIX + name);
  return exists ? name : DEFAULT_SCREEN;
}

// Shows the requested screen, hides the others and marks the active link.
function showRequestedScreen() {
  const name = getRequestedScreen();

  for (const screen of screens) {
    screen.hidden = screen.id !== ID_PREFIX + name;
  }

  for (const link of links) {
    if (link.hash === `#${name}`) {
      link.setAttribute("aria-current", "page");
    } else {
      link.removeAttribute("aria-current");
    }
  }
}

// After a click, start at the top and move the focus to the new title,
// so that a screen reader reads it.
function openRequestedScreen() {
  showRequestedScreen();
  window.scrollTo(0, 0);
  document.querySelector(".screen:not([hidden]) h1").focus({ preventScroll: true });
}

export function startNavigation() {
  showRequestedScreen();
  window.addEventListener("hashchange", openRequestedScreen);
}
