// Explains in short sentences what two students have in common. The swipe card
// shows them next to an icon. shared comes from findShared.

import { getPlace } from "./location-rules.js";
import { getMomentLabel } from "./preference-options.js";

const MAX_ITEMS = 3;

// "Discord, Zoom, Signal and 2 more"
function toList(texts) {
  const list = texts.slice(0, MAX_ITEMS).join(", ");
  const rest = texts.length - MAX_ITEMS;
  return rest > 0 ? `${list} and ${rest} more` : list;
}

function getPlaceNames(ids) {
  return ids.map((id) => getPlace(id).name);
}

// Each line has: the icon, the start of the sentence and the shared things.
// Lines without shared things are left out.
export function getReasons(shared) {
  const otherPlaces = shared.places.filter((id) => !shared.pickedByBoth.includes(id));
  const lines = [
    ["map-pin", "You picked the same place!", getPlaceNames(shared.pickedByBoth)],
    ["book-open", "Same course:", shared.courses.map(({ name }) => name)],
    ["handshake", "Can help you with:", shared.theyCanHelpWith],
    ["handshake", "You can help with:", shared.iCanHelpWith],
    ["calendar", "Both free:", shared.moments.map(getMomentLabel)],
    ["map-pin", "You can both reach:", getPlaceNames(otherPlaces)],
    ["laptop", "Both use:", shared.apps],
    ["languages", "Both speak:", shared.languages],
    ["puzzle", "Both find difficult:", shared.difficulties],
    ["triangle-alert", "Different habits:", shared.clashes],
  ];
  const reasons = lines
    .filter(([, , items]) => items.length > 0)
    .map(([icon, start, items]) => ({ icon, text: `${start} ${toList(items)}` }));
  return shared.isSameField ? [...reasons, { icon: "graduation-cap", text: "Same field of study" }] : reasons;
}
