// The table with a checkbox for each study moment of the week.

import { DAYS, DAY_PARTS, getMomentId } from "./logic/preference-options.js";

const table = document.querySelector("#moment-table");

function createHeading(text, scope) {
  const heading = document.createElement("th");
  heading.scope = scope;
  heading.textContent = text;
  return heading;
}

function createMomentCell(day, part) {
  const checkbox = document.createElement("input");
  checkbox.type = "checkbox";
  checkbox.value = getMomentId(day.id, part.id);
  checkbox.setAttribute("aria-label", `${day.label} ${part.label.toLowerCase()}`);

  // The label makes the whole cell clickable, which is easier on a phone.
  const label = document.createElement("label");
  label.append(checkbox);
  const cell = document.createElement("td");
  cell.append(label);
  return cell;
}

function getCheckboxes() {
  return Array.from(table.querySelectorAll("input"));
}

export function createMomentTable() {
  const head = table.createTHead().insertRow();
  head.append(createHeading("Day", "col"));
  for (const part of DAY_PARTS) {
    head.append(createHeading(`${part.label} ${part.startHour}-${part.endHour}`, "col"));
  }

  const body = table.createTBody();
  for (const day of DAYS) {
    const cells = DAY_PARTS.map((part) => createMomentCell(day, part));
    body.insertRow().append(createHeading(day.label, "row"), ...cells);
  }
  getCheckboxes()[0].dataset.field = "moments";
}

export function fillMoments(moments) {
  for (const checkbox of getCheckboxes()) {
    checkbox.checked = moments.includes(checkbox.value);
  }
}

export function readMoments() {
  return getCheckboxes().filter((checkbox) => checkbox.checked).map((checkbox) => checkbox.value);
}
