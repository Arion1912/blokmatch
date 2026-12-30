// The form for where the user likes to study: online, in person or both.

import { fillCards, readCards } from "./choice-cards.js";
import { createChoiceList } from "./choice-list.js";
import { showFieldError } from "./form-fields.js";
import {
  APPS,
  DEFAULT_RADIUS,
  MAX_APPS,
  MAX_PLACES,
  MAX_RADIUS,
  MIN_RADIUS,
  WAYS,
  findLocationErrors,
  getNearbyPlaces,
  getPlace,
  getRadiusAdvice,
  splitByRadius,
  usesApps,
  usesPlaces,
} from "./logic/location-rules.js";
import { showPlaceList } from "./place-list.js";
import { createStudyMap } from "./study-map.js";

const FIELDS = ["way", "apps", "home", "radius", "places"];

const form = document.querySelector("#location-form");
const status = document.querySelector("#location-status");
const wayCards = document.querySelector("#way-cards");
const appPart = document.querySelector("#app-part");
const placePart = document.querySelector("#place-part");
const radiusSlider = document.querySelector("#radius");
const radiusValue = document.querySelector("#radius-value");
const placeNote = document.querySelector("#place-note");

const appList = createChoiceList({ name: "app", choices: APPS, max: MAX_APPS });

let home = null;
let chosenPlaces = [];
let map = null;

function getRadius() {
  return Number(radiusSlider.value);
}

function showRadius() {
  radiusValue.textContent = `${getRadius()} km`;
  map.showRadius(getRadius());
}

function showPlaces() {
  const nearby = home === null ? [] : getNearbyPlaces(home, getRadius());
  map.show({ home, nearbyIds: nearby.map(({ id }) => id), chosenIds: chosenPlaces });
  showPlaceList(nearby, chosenPlaces, togglePlace);
  return nearby;
}

// Runs after a new home point or radius. Places that are now too far away are
// removed, and the user reads which ones.
function updateArea() {
  if (home === null) {
    showPlaces();
    placeNote.textContent = "Click on the map to choose your home point.";
    return;
  }
  const { near, far } = splitByRadius(chosenPlaces, home, getRadius());
  chosenPlaces = near;
  const nearby = showPlaces();

  const notes = [];
  if (far.length > 0) {
    notes.push(`Removed, because it is outside your radius: ${far.map((id) => getPlace(id).name).join(", ")}.`);
  }
  if (nearby.length === 0) notes.push(getRadiusAdvice(home));
  placeNote.textContent = notes.join(" ");
}

function togglePlace(id) {
  if (home === null) {
    // On a small map a place can cover the point that the user wants to click.
    const { lat, lon } = getPlace(id);
    chooseHome({ lat, lon });
    return;
  }
  if (chosenPlaces.includes(id)) {
    chosenPlaces = chosenPlaces.filter((other) => other !== id);
  } else if (splitByRadius([id], home, getRadius()).far.length > 0) {
    placeNote.textContent = `${getPlace(id).name} is outside your radius.`;
    return;
  } else if (chosenPlaces.length >= MAX_PLACES) {
    placeNote.textContent = `You can choose at most ${MAX_PLACES} places.`;
    return;
  } else {
    chosenPlaces = [...chosenPlaces, id];
  }
  placeNote.textContent = "";
  showPlaces();
}

// The first point zooms in, so that the user can place it more exactly.
function chooseHome(point) {
  const isFirst = home === null;
  home = point;
  updateArea();
  if (isFirst) map.zoomToRadius();
}

// Only shows the parts that fit the way of studying.
function showParts() {
  const way = readCards(wayCards);
  appPart.hidden = !usesApps(way);
  placePart.hidden = !usesPlaces(way);
}

function showErrors(errors) {
  for (const name of FIELDS) {
    showFieldError(name, errors[name] ?? "");
  }
}

// What does not fit the way of studying is not saved.
function readLocation() {
  const way = readCards(wayCards);
  const inPerson = usesPlaces(way);
  return {
    way,
    apps: usesApps(way) ? appList.read() : [],
    home: inPerson ? home : null,
    radius: getRadius(),
    places: inPerson ? chosenPlaces : [],
  };
}

// Fills the form with a saved location, or makes it empty if there is none.
export function fillLocationForm(location) {
  fillCards(wayCards, "way", WAYS, location?.way);
  appList.fill(location?.apps ?? []);
  radiusSlider.value = location?.radius ?? DEFAULT_RADIUS;
  home = location?.home ?? null;
  chosenPlaces = location?.places ?? [];
  showParts();
  showRadius();
  updateArea();
  map.zoomToRadius();
  status.textContent = "";
  showErrors({});
}

export function showLocationStatus(text) {
  status.textContent = text;
}

// onSave gets the location, only if everything in it is right.
export function startLocationForm(onSave) {
  radiusSlider.min = MIN_RADIUS;
  radiusSlider.max = MAX_RADIUS;
  map = createStudyMap({
    onHome: chooseHome,
    onPlace: togglePlace,
    onProblem: () => {
      document.querySelector("#map-problem").hidden = false;
    },
  });

  wayCards.addEventListener("change", showParts);
  // While dragging only the circle changes. Places are removed after letting go.
  radiusSlider.addEventListener("input", showRadius);
  radiusSlider.addEventListener("change", () => {
    updateArea();
    if (home !== null) map.zoomToRadius();
  });
  document.querySelector("#home-middle").addEventListener("click", () => chooseHome(map.getMiddle()));

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const location = readLocation();
    const errors = findLocationErrors(location);
    showErrors(errors);
    appList.showErrors();
    status.textContent = "";

    if (Object.keys(errors).length === 0) {
      onSave(location);
    } else {
      form.querySelector('[aria-invalid="true"]').focus();
    }
  });
}
