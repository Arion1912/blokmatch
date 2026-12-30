// The rules for where a student likes to study (specification, "Location and privacy").
// Only checks and calculates values: this file does not know the page or the storage.

import { checkChoice, checkMixedList, onlyErrors } from "./checks.js";
import { getDistance, isWithinRadius } from "./distance.js";
import { PLACES } from "./places.js";

export const WAYS = [
  { id: "online", label: "Online", icon: "laptop" },
  { id: "in-person", label: "In person", icon: "library" },
  { id: "both", label: "Both", icon: "combine" },
];

export const APPS = [
  { id: "discord", label: "Discord" },
  { id: "teams", label: "Microsoft Teams" },
  { id: "zoom", label: "Zoom" },
  { id: "google-meet", label: "Google Meet" },
  { id: "whatsapp", label: "WhatsApp" },
];

export const MAX_APPS = 5;
export const MAX_PLACES = 5;
export const MIN_RADIUS = 1;
export const MAX_RADIUS = 50;
export const DEFAULT_RADIUS = 10;

export function usesApps(way) {
  return way === "online" || way === "both";
}

export function usesPlaces(way) {
  return way === "in-person" || way === "both";
}

export function getPlace(placeId) {
  return PLACES.find(({ id }) => id === placeId);
}

// All places with their distance to home, the nearest one first.
function sortByDistance(home) {
  return PLACES.map((place) => ({ ...place, distance: getDistance(home, place) })).sort(
    (placeA, placeB) => placeA.distance - placeB.distance
  );
}

export function getNearbyPlaces(home, radius) {
  return sortByDistance(home).filter(({ distance }) => distance <= radius);
}

// Splits the chosen places: which ones stay, and which ones are now too far away.
export function splitByRadius(placeIds, home, radius) {
  const isNear = (placeId) => isWithinRadius(home, getPlace(placeId), radius);
  return {
    near: placeIds.filter(isNear),
    far: placeIds.filter((placeId) => !isNear(placeId)),
  };
}

// For when there is no place inside the radius.
export function getRadiusAdvice(home) {
  const [nearest] = sortByDistance(home);
  if (nearest.distance > MAX_RADIUS) {
    return `There is no library within ${MAX_RADIUS} km of this point. Choose another point.`;
  }
  const radius = Math.ceil(nearest.distance);
  return `The nearest library is ${nearest.name} in ${nearest.town}. Make your radius at least ${radius} km.`;
}

function checkApps(apps) {
  if (apps.length === 0) return "Choose at least 1 app.";
  return checkMixedList(APPS, apps, { max: MAX_APPS, one: "app", many: "apps" });
}

function checkHome(home) {
  const isPoint = Number.isFinite(home?.lat) && Number.isFinite(home?.lon);
  return isPoint ? null : "Choose your home point on the map.";
}

function checkRadius(radius) {
  const isRight = Number.isInteger(radius) && radius >= MIN_RADIUS && radius <= MAX_RADIUS;
  return isRight ? null : `Choose a radius from ${MIN_RADIUS} to ${MAX_RADIUS} km.`;
}

function checkPlaces({ home, radius, places }) {
  if (places.length === 0) return "Choose at least 1 study place.";
  if (places.length > MAX_PLACES) return `Choose at most ${MAX_PLACES} study places.`;
  if (new Set(places).size < places.length) return "You chose the same place twice.";
  if (!places.every(getPlace)) return "Choose places from the list.";
  // Without a right home point there is another message, and no distance.
  if (checkHome(home) !== null) return null;
  const { far } = splitByRadius(places, home, radius);
  return far.length === 0 ? null : "Choose places inside your radius.";
}

// Returns an object with a message for each wrong field.
// An empty object means that everything is right.
export function findLocationErrors(location) {
  const { way, apps, home, radius } = location;
  const inPerson = usesPlaces(way);
  return onlyErrors({
    way: checkChoice(WAYS, way, "Choose how you want to study."),
    apps: usesApps(way) ? checkApps(apps) : null,
    home: inPerson ? checkHome(home) : null,
    radius: inPerson ? checkRadius(radius) : null,
    places: inPerson ? checkPlaces(location) : null,
  });
}
