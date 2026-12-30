// Calculates the square around the circle that is cut out of a picture.
// All numbers are pixels of the picture. A crop is { x, y, size }, where x and y
// are the left and top side. The square always stays inside the picture.

const SMALLEST_PART = 0.2;
const FIRST_PART = 0.8;

function keepBetween(value, min, max) {
  return Math.min(Math.max(value, min), max);
}

function keepInside(crop, picture) {
  return {
    x: keepBetween(crop.x, 0, picture.width - crop.size),
    y: keepBetween(crop.y, 0, picture.height - crop.size),
    size: crop.size,
  };
}

export function getSizeLimits(picture) {
  const max = Math.min(picture.width, picture.height);
  return { min: max * SMALLEST_PART, max };
}

// The first circle is in the middle, and leaves some room to move.
export function createCrop(picture) {
  const size = getSizeLimits(picture).max * FIRST_PART;
  return { x: (picture.width - size) / 2, y: (picture.height - size) / 2, size };
}

export function moveCrop(crop, right, down, picture) {
  return keepInside({ ...crop, x: crop.x + right, y: crop.y + down }, picture);
}

// The middle of the circle stays in place, unless it gets too close to a side.
export function resizeCrop(crop, newSize, picture) {
  const { min, max } = getSizeLimits(picture);
  const size = keepBetween(newSize, min, max);
  const shift = (crop.size - size) / 2;
  return keepInside({ x: crop.x + shift, y: crop.y + shift, size }, picture);
}
