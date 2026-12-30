// The slider for the age, with the chosen age above it.

import { MAX_AGE, MIN_AGE } from "./logic/account-rules.js";

const DEFAULT_AGE = "20";

const slider = document.querySelector("#age");
const value = document.querySelector("#age-value");

function showAge() {
  value.textContent = slider.value;
}

// The browser keeps the slider between the lowest and the highest age.
function changeAge(years) {
  slider.value = Number(slider.value) + years;
  showAge();
}

export function fillAge(age = DEFAULT_AGE) {
  slider.value = age;
  showAge();
}

export function startAgeSlider() {
  slider.min = MIN_AGE;
  slider.max = MAX_AGE;
  slider.addEventListener("input", showAge);
  document.querySelector("#age-down").addEventListener("click", () => changeAge(-1));
  document.querySelector("#age-up").addEventListener("click", () => changeAge(1));
}
