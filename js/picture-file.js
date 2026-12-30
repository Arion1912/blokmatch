// Turns a picture file into a small JPEG, as text that fits in localStorage.

import { fitInside } from "./logic/picture-rules.js";

const MAX_SIDE = 640;
const JPEG_QUALITY = 0.7;

export async function readPicture(file) {
  const address = URL.createObjectURL(file);
  try {
    const image = new Image();
    image.src = address;
    await image.decode();

    const size = fitInside(image.naturalWidth, image.naturalHeight, MAX_SIDE);
    const canvas = document.createElement("canvas");
    canvas.width = size.width;
    canvas.height = size.height;

    // JPEG has no transparency: without white, transparent parts turn black.
    const context = canvas.getContext("2d");
    context.fillStyle = "white";
    context.fillRect(0, 0, size.width, size.height);
    context.drawImage(image, 0, 0, size.width, size.height);
    return canvas.toDataURL("image/jpeg", JPEG_QUALITY);
  } finally {
    URL.revokeObjectURL(address);
  }
}
