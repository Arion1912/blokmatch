// Opens a picture file, and makes a small JPEG as text that fits in localStorage.

import { fitInside } from "./logic/picture-rules.js";

const MAX_SIDE = 640;
const JPEG_QUALITY = 0.7;

// Gives an error if the file is not a real picture.
export async function openImage(file) {
  const address = URL.createObjectURL(file);
  try {
    const image = new Image();
    image.src = address;
    await image.decode();
    return image;
  } finally {
    URL.revokeObjectURL(address);
  }
}

// Draws a part of the image in the given size. The part is { x, y, width, height }.
export function createJpeg(image, part, size) {
  const canvas = document.createElement("canvas");
  canvas.width = size.width;
  canvas.height = size.height;

  // JPEG has no transparency: without white, transparent parts turn black.
  const context = canvas.getContext("2d");
  context.fillStyle = "white";
  context.fillRect(0, 0, size.width, size.height);
  context.drawImage(image, part.x, part.y, part.width, part.height, 0, 0, size.width, size.height);
  return canvas.toDataURL("image/jpeg", JPEG_QUALITY);
}

export async function readPicture(file) {
  const image = await openImage(file);
  const width = image.naturalWidth;
  const height = image.naturalHeight;
  return createJpeg(image, { x: 0, y: 0, width, height }, fitInside(width, height, MAX_SIDE));
}
