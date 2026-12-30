// Calculates distances between points on the earth. A point is { lat, lon }, in degrees.

const EARTH_RADIUS_KM = 6371;

function toRadians(degrees) {
  return (degrees * Math.PI) / 180;
}

// The straight line over the earth in km, rounded to 0.1 km (haversine formula).
export function getDistance(pointA, pointB) {
  const latA = toRadians(pointA.lat);
  const latB = toRadians(pointB.lat);
  const halfLat = (latB - latA) / 2;
  const halfLon = toRadians(pointB.lon - pointA.lon) / 2;
  const a = Math.sin(halfLat) ** 2 + Math.cos(latA) * Math.cos(latB) * Math.sin(halfLon) ** 2;
  const distance = 2 * EARTH_RADIUS_KM * Math.asin(Math.sqrt(a));
  return Math.round(distance * 10) / 10;
}

// A distance exactly equal to the radius counts as inside.
export function isWithinRadius(pointA, pointB, radius) {
  return getDistance(pointA, pointB) <= radius;
}
