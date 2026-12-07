---
'@guardian/cartoforme': minor
---

Restructure the groups of both basemaps. Every key is singular, and layer IDs now follow the group keys, eg. `transport-road-motorway`.

- `roads` becomes `transport`, with `airport`, `tunnel`, `road`, `rail` and `bridge` inside it. The surface roads, paths and pedestrian areas are all in `transport.road`, such as `transport.road.motorway`.
- `labels` becomes `label`, with `water`, `road` and `place` inside it. City and country labels are grouped, such as `label.place.city.major` and `label.place.country.minor`. Water labels are `river`, `canal` and `body`.
- `buildings` and `boundaries` become `building` and `boundary`. `land.grassPark` becomes `land.park`.
- In the Interactives basemap, `railTransit` is removed, because `rail` already draws transit lines.
- In the Graphics basemap, all tunnels draw below the roads, and `prepareForDatawrapper` now puts the layers into the order of the map style of Datawrapper.
