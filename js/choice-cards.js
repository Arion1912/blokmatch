// Cards with an icon, to choose one option. Each card is a radio button.

import { createIcon } from "./icons.js";

function createCard(name, { id, label, icon }, isChosen) {
  const radio = document.createElement("input");
  radio.type = "radio";
  radio.name = name;
  radio.value = id;
  radio.checked = isChosen;

  const text = document.createElement("span");
  text.textContent = label;
  const card = document.createElement("label");
  card.className = "card";
  card.append(radio, createIcon(icon), text);
  return card;
}

export function fillCards(container, name, options, chosenId) {
  container.replaceChildren(...options.map((option) => createCard(name, option, option.id === chosenId)));
}

// Returns the id of the chosen card, or empty text if there is none.
export function readCards(container) {
  return container.querySelector("input:checked")?.value ?? "";
}
