// The rules for a picture file (specification, section 3).

const ALLOWED_TYPES = ["image/jpeg", "image/png", "image/webp"];
const MAX_MEGABYTES = 10;
const MAX_BYTES = MAX_MEGABYTES * 1024 * 1024;

// Returns a message if the file cannot be used, or null if it is fine.
export function findFileError(file) {
  if (!ALLOWED_TYPES.includes(file.type)) {
    return `"${file.name}" is not a JPEG, PNG or WebP picture.`;
  }
  if (file.size > MAX_BYTES) {
    return `"${file.name}" is larger than ${MAX_MEGABYTES} MB.`;
  }
  return null;
}

// Returns the size that fits in a square of maxSide, with the same proportions.
// A picture that already fits keeps its size.
export function fitInside(width, height, maxSide) {
  const scale = Math.min(1, maxSide / Math.max(width, height));
  return {
    width: Math.max(1, Math.round(width * scale)),
    height: Math.max(1, Math.round(height * scale)),
  };
}
