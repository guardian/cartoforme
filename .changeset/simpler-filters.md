---
'@guardian/cartoforme': minor
---

Simpler filters.

- Add `name()` and `nameNot()` to the sources. `name()` matches local or English names, and keeps only the kind of feature from the plate's filter
- `drop()` becomes `omit()`. Add `pick()`. Remove `or()` and `map()`
- `isNot()` adds to the values that it hid before, instead of replacing them
- `minZoomLte()`, `minZoomGte()`, `rankLte()` and `rankGte()` replace an earlier zoom or rank
- Interactives city.minor no longer also draws the cities of city.major
