# 0001: Use Leaflet for the map

Date: 29 December 2026. Status: accepted.

## Context

Users pick a home point, a radius and study places on a map. We need a map that works on a phone and on a laptop.

## Options

| Criterion | Leaflet with OpenStreetMap | Our own drawn map |
|---|---|---|
| Real places and zooming | yes | no |
| Showing a radius | built in | we write it ourselves |
| Work | little | a lot |
| Works without internet | no | yes |
| Depends on others | a library and a tile server | nothing |

## Decision

We use Leaflet 1.9.4 with map tiles from OpenStreetMap. Real places make the radius easier to understand, and the time we save goes to the matching logic.

We calculate distances in our own file, with tests. Leaflet only draws the map, so the matching rules do not depend on it.

## Consequences

- The map needs an internet connection. The rest of the app must keep working if the map does not load.
- The browser loads map tiles from OpenStreetMap, so that service sees the user's IP address and which area is viewed.
- We follow the tile usage policy: "© OpenStreetMap contributors" stays visible on the map, and we do not download tiles in bulk.
- OpenStreetMap gives no guarantee that the tiles are always available. That is acceptable for a demo.

## Sources

- Leaflet, BSD 2-Clause license: https://github.com/Leaflet/Leaflet/blob/v1.9.4/LICENSE
- Tile usage policy: https://operations.osmfoundation.org/policies/tiles/
