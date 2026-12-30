// The window where the user cuts a circle out of a picture.

import { createCrop, getSizeLimits, moveCrop, resizeCrop } from "./logic/crop-rules.js";
import { createJpeg, openImage } from "./picture-file.js";

const RESULT_SIDE = 320;
const KEY_STEPS = {
  ArrowLeft: [-1, 0],
  ArrowRight: [1, 0],
  ArrowUp: [0, -1],
  ArrowDown: [0, 1],
};

const dialog = document.querySelector("#crop-dialog");
const stage = document.querySelector("#crop-stage");
const circle = document.querySelector("#crop-circle");
const sizeSlider = document.querySelector("#crop-size");

let image = null;
let picture = null;
let crop = null;
let pointer = null;

function toPercent(part, whole) {
  return `${(part / whole) * 100}%`;
}

function showCrop(changedCrop) {
  crop = changedCrop;
  circle.style.left = toPercent(crop.x, picture.width);
  circle.style.top = toPercent(crop.y, picture.height);
  circle.style.width = toPercent(crop.size, picture.width);
}

function startDrag(event) {
  stage.setPointerCapture(event.pointerId);
  pointer = { x: event.clientX, y: event.clientY };
}

function dragCircle(event) {
  if (!stage.hasPointerCapture(event.pointerId)) return;
  // The picture is not shown in its real size, so a screen pixel is not a picture pixel.
  const scale = picture.width / stage.clientWidth;
  const right = (event.clientX - pointer.x) * scale;
  const down = (event.clientY - pointer.y) * scale;
  pointer = { x: event.clientX, y: event.clientY };
  showCrop(moveCrop(crop, right, down, picture));
}

function moveWithKeys(event) {
  const step = KEY_STEPS[event.key];
  if (step === undefined) return;
  event.preventDefault();
  const distance = picture.width / 50;
  showCrop(moveCrop(crop, step[0] * distance, step[1] * distance, picture));
}

function openDialog() {
  const limits = getSizeLimits(picture);
  sizeSlider.min = limits.min;
  sizeSlider.max = limits.max;
  stage.querySelector("img")?.remove();
  stage.prepend(image);
  showCrop(createCrop(picture));
  sizeSlider.value = crop.size;

  // Closing with Escape keeps the empty value, so that counts as cancelled.
  dialog.returnValue = "";
  dialog.showModal();
  circle.focus();
}

// Returns the round part as a square JPEG, or null if the user cancels.
// Gives an error if the file is not a real picture.
export async function cropPicture(file) {
  image = await openImage(file);
  image.alt = "";
  picture = { width: image.naturalWidth, height: image.naturalHeight };
  openDialog();

  await new Promise((resolve) => dialog.addEventListener("close", resolve, { once: true }));
  if (dialog.returnValue !== "use") return null;
  const part = { x: crop.x, y: crop.y, width: crop.size, height: crop.size };
  return createJpeg(image, part, { width: RESULT_SIDE, height: RESULT_SIDE });
}

export function startCropDialog() {
  stage.addEventListener("pointerdown", startDrag);
  stage.addEventListener("pointermove", dragCircle);
  circle.addEventListener("keydown", moveWithKeys);
  sizeSlider.addEventListener("input", () => {
    showCrop(resizeCrop(crop, Number(sizeSlider.value), picture));
  });
}
