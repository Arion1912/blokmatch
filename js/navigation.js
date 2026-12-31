// Shows one screen at a time, based on the part of the address after the #.
// Example: index.html#matches shows the screen with id "screen-matches".
// The id differs from the address on purpose: with the same name, the browser
// scrolls to the screen by itself and the navigation moves out of view.

const DEFAULT_SCREEN = "discover";
const ID_PREFIX = "screen-";

const screens = document.querySelectorAll(".screen");
const nav = document.querySelector(".site-nav");
const links = document.querySelectorAll(".site-nav a");

// While a screen is locked, the address is ignored and the links are hidden.
// Used before the user has a profile.
let lockedScreen = null;

// Returns the name of the screen to show. Only screens with a link can be
// reached through the address. An unknown address gives the default.
function getRequestedScreen() {
  if (lockedScreen !== null) return lockedScreen;
  const { hash } = window.location;
  const hasLink = Array.from(links).some((link) => link.hash === hash);
  return hasLink ? hash.slice(1) : DEFAULT_SCREEN;
}

// Shows the requested screen, hides the others and marks the active link.
function showRequestedScreen() {
  const name = getRequestedScreen();
  nav.hidden = lockedScreen !== null;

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

// Starts at the top and moves the focus to the new title,
// so that a screen reader reads it.
function openRequestedScreen() {
  showRequestedScreen();
  window.scrollTo(0, 0);
  document.querySelector(".screen:not([hidden]) h1").focus({ preventScroll: true });
}

// Shows one screen until unlockScreens is called.
export function lockScreen(name) {
  lockedScreen = name;
  openRequestedScreen();
}

// Makes all screens reachable again and opens one of them.
export function unlockScreens(name) {
  lockedScreen = null;
  window.location.hash = name;
  openRequestedScreen();
}

export function startNavigation(firstLockedScreen = null) {
  lockedScreen = firstLockedScreen;
  showRequestedScreen();
  window.addEventListener("hashchange", () => {
    // The code can open a screen before the browser reports the new address.
    const isOpen = !document.getElementById(ID_PREFIX + getRequestedScreen()).hidden;
    if (lockedScreen === null && !isOpen) openRequestedScreen();
  });
}
