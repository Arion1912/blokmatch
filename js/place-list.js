// The list of study places inside the radius, next to the map.

import { MAX_PLACES } from "./logic/location-rules.js";

const list = document.querySelector("#place-list");

function createPlaceItem({ id, name, town, distance }, chosenIds, onChange) {
  const checkbox = document.createElement("input");
  checkbox.type = "checkbox";
  checkbox.value = id;
  checkbox.checked = chosenIds.includes(id);
  checkbox.disabled = !checkbox.checked && chosenIds.length >= MAX_PLACES;
  checkbox.addEventListener("change", () => onChange(id));

  const label = document.createElement("label");
  label.append(checkbox, ` ${name}, ${town} (${distance.toFixed(1)} km)`);
  const item = document.createElement("li");
  item.append(label);
  return item;
}

// Making the list again removes the focus, so the same checkbox gets it back.
export function showPlaceList(nearbyPlaces, chosenIds, onChange) {
  const focusedId = list.contains(document.activeElement) ? document.activeElement.value : null;
  list.replaceChildren(...nearbyPlaces.map((place) => createPlaceItem(place, chosenIds, onChange)));
  if (focusedId !== null) list.querySelector(`[value="${focusedId}"]`)?.focus();
}
