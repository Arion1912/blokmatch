// Makes an icon from assets/icons/icons.svg. The text next to it says what it
// means, so screen readers skip the icon.

const SVG = "http://www.w3.org/2000/svg";

export function createIcon(name) {
  const icon = document.createElementNS(SVG, "svg");
  icon.setAttribute("class", "icon");
  icon.setAttribute("aria-hidden", "true");
  const shape = document.createElementNS(SVG, "use");
  shape.setAttribute("href", `assets/icons/icons.svg#${name}`);
  icon.append(shape);
  return icon;
}
