// A slider for each language, with a flag above it and a face below it.
// The face changes with the level: css/languages.css moves its parts with --mood.

import { LANGUAGES, LANGUAGE_LEVELS } from "./logic/preference-options.js";

const container = document.querySelector("#language-choices");
const template = document.querySelector("#language-slider");
const sliders = {};

function getLevel(slider) {
  return LANGUAGE_LEVELS[Number(slider.value)];
}

// The mood goes from -1 (embarrassed) to 1 (smiling).
function showLevel(slider) {
  const { label } = getLevel(slider);
  const element = slider.closest(".language");
  const highest = LANGUAGE_LEVELS.length - 1;
  element.style.setProperty("--mood", (Number(slider.value) / highest) * 2 - 1);
  element.querySelector(".language-level").textContent = label;
  slider.setAttribute("aria-valuetext", label);
}

function createSlider({ id, label }) {
  const element = template.content.firstElementChild.cloneNode(true);
  element.querySelector("img").src = `assets/flags/${id}.svg`;
  element.querySelector(".language-name").textContent = label;

  const slider = element.querySelector("input");
  slider.max = LANGUAGE_LEVELS.length - 1;
  slider.setAttribute("aria-label", label);
  slider.addEventListener("input", () => showLevel(slider));
  sliders[id] = slider;
  return element;
}

export function createLanguageSliders() {
  container.append(...LANGUAGES.map(createSlider));
  // The message about the languages belongs to the first slider.
  sliders[LANGUAGES[0].id].dataset.field = "languages";
}

// Without a saved level, a slider starts at the first level: "None".
export function fillLanguages(languages) {
  for (const [id, slider] of Object.entries(sliders)) {
    const index = LANGUAGE_LEVELS.findIndex((level) => level.id === languages?.[id]);
    slider.value = Math.max(index, 0);
    showLevel(slider);
  }
}

export function readLanguages() {
  return Object.fromEntries(Object.entries(sliders).map(([id, slider]) => [id, getLevel(slider).id]));
}
