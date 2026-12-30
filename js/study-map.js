// Draws the map with the home point, the radius and the study places.
// Leaflet (lib/leaflet) comes from a script in index.html, as window.L.

import { PLACES } from "./logic/places.js";

const BELGIUM = [50.85, 4.35];
const START_ZOOM = 8;
const TILES = "https://tile.openstreetmap.org/{z}/{x}/{y}.png";
const CREDITS = '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors';

const COLORS = { home: "#c8553d", chosen: "#335c49", near: "#7d9b84", far: "#999999" };

const container = document.querySelector("#study-map");

function getPlaceColor(id, nearbyIds, chosenIds) {
  if (chosenIds.includes(id)) return COLORS.chosen;
  return nearbyIds.includes(id) ? COLORS.near : COLORS.far;
}

// onHome gets the point that the user clicks, onPlace the id of a place.
// onProblem is called if the map cannot load.
export function createStudyMap({ onHome, onPlace, onProblem }) {
  const { L } = window;
  if (L === undefined) {
    onProblem();
    return { show() {}, showRadius() {}, zoomToRadius() {}, getMiddle: () => null };
  }

  // Without scrollWheelZoom, scrolling the page does not zoom the map by accident.
  const map = L.map(container, { scrollWheelZoom: false }).setView(BELGIUM, START_ZOOM);
  L.tileLayer(TILES, { maxZoom: 19, attribution: CREDITS }).on("tileerror", onProblem).addTo(map);
  map.on("click", ({ latlng }) => onHome({ lat: latlng.lat, lon: latlng.lng }));

  const circle = L.circle(BELGIUM, { radius: 0, color: COLORS.home, weight: 2, fillOpacity: 0.08, interactive: false });
  const homeMarker = L.circleMarker(BELGIUM, { radius: 9, color: "white", weight: 3, fillColor: COLORS.home, fillOpacity: 1 });
  homeMarker.bindTooltip("Your home point");

  const placeMarkers = PLACES.map(({ id, name, town, lat, lon }) => {
    const marker = L.circleMarker([lat, lon], { radius: 8, color: "white", weight: 2, fillOpacity: 1, bubblingMouseEvents: false });
    marker.bindTooltip(`${name}, ${town}`).on("click", () => onPlace(id)).addTo(map);
    return { id, marker };
  });

  // The map has no size while its screen is hidden. Zooming then gives a wrong
  // result, so it waits until the map appears.
  let isZoomWaiting = false;

  // Without a home point, the map shows Belgium again.
  function zoomToRadius() {
    isZoomWaiting = container.clientWidth === 0;
    if (isZoomWaiting) return;
    if (map.hasLayer(circle)) map.fitBounds(circle.getBounds());
    else map.setView(BELGIUM, START_ZOOM);
  }

  new ResizeObserver(() => {
    map.invalidateSize();
    if (isZoomWaiting) zoomToRadius();
  }).observe(container);

  return {
    show({ home, nearbyIds, chosenIds }) {
      for (const { id, marker } of placeMarkers) {
        marker.setStyle({ fillColor: getPlaceColor(id, nearbyIds, chosenIds) });
      }
      if (home === null) {
        circle.remove();
        homeMarker.remove();
        return;
      }
      circle.setLatLng([home.lat, home.lon]).addTo(map);
      homeMarker.setLatLng([home.lat, home.lon]).addTo(map);
    },
    showRadius(radius) {
      circle.setRadius(radius * 1000);
    },
    zoomToRadius,
    getMiddle() {
      const { lat, lng } = map.getCenter();
      return { lat, lon: lng };
    },
  };
}
