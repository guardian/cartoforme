# @guardian/cartoforme

## 0.5.1

### Patch Changes

- 850258b: Attach the basemap styles, including the graphics basemap, to each GitHub release.

## 0.5.0

### Minor Changes

- 3d86ad1: Add the `tier` tool to place labels: `set()`, `promote()` and `demote()`. Capitals step up in size sooner.
- 646f392: Simpler filters.

  - Add `name()` and `nameNot()` to the sources. `name()` matches local or English names, and keeps only the kind of feature from the plate's filter
  - `drop()` becomes `omit()`. Add `pick()`. Remove `or()` and `map()`
  - `isNot()` adds to the values that it hid before, instead of replacing them
  - `minZoomLte()`, `minZoomGte()`, `rankLte()` and `rankGte()` replace an earlier zoom or rank
  - Interactives city.minor no longer also draws the cities of city.major

- 72db727: Rework the design tools.

  - Tool names are singular: `marker`, `fill`, `line`, `road`, `tunnel`
  - `'none'` removes things: `label.halo('none')`, `marker.none()`, `outline.none()`
  - `tools.emphasis('subject')` replaces `tools.emphasis.subject()`
  - Add `marker.circle()`, `marker.square()`, `marker.side()`, `label.weight()` and `label.style()`

### Patch Changes

- 9437f3b: Tweak blues (water, river, water labels) and greens (grass, park, woods)
- 9722ac2: Smaller bundles. Theme colours can no longer be `hsl()`.
- 89423c5: Make greens (parks, woods, etc) slightly less visually strong

## 0.4.0

### Minor Changes

- e8a5572: Rework themes and colour changes.

  - `Spec` becomes `Tokens`, `Register` takes `tokens`, and themes no longer have `spec`
  - `theme.extend()` becomes `theme.with()`, and it can't change the palette
  - Add `theme.palette()` for palette colours, with an optional change
  - Colour changes combine `lightness`, `chroma` and `hue` (OKLCH), `mix` and `opacity`; `mix: ['background', 0.5]` replaces `fainter: 0.5`
  - Colour roles no longer accept keys like `'gray.0-2'`

### Patch Changes

- 32aff24: Interactives basemap labels use `name:en`, falling back to `name`.

## 0.3.0

### Minor Changes

- 6fa2ce7: Remove the graphics basemap, `@guardian/cartoforme/graphics` and `@guardian/cartoforme/graphics.light.json`, from the package.

  It loads its tiles and sprites from Datawrapper, so it isn't for use outside the Guardian. It stays in the repo, where `npm run graphics` outputs its style instead.

### Patch Changes

- caaac77: Stop using Datawrapper's sprites in the interactives basemap. Use our own copies instead.
- 26cc39f: Add a NOTICE covering the tiles, fonts and icons used by the basemap.
- 6d6fbba: Load the interactives basemap tiles through the Guardian CDN instead of directly from S3.

## 0.2.0

### Minor Changes

- 79608de: Restructure the groups of both basemaps. Every key is singular, and layer IDs now follow the group keys, eg. `transport-road-motorway`.

  - `roads` becomes `transport`, with `airport`, `tunnel`, `road`, `rail` and `bridge` inside it. The surface roads, paths and pedestrian areas are all in `transport.road`, such as `transport.road.motorway`.
  - `labels` becomes `label`, with `water`, `road` and `place` inside it. City and country labels are grouped, such as `label.place.city.major` and `label.place.country.minor`. Water labels are `river`, `canal` and `body`.
  - `buildings` and `boundaries` become `building` and `boundary`. `land.grassPark` becomes `land.park`.
  - In the Interactives basemap, `railTransit` is removed, because `rail` already draws transit lines.
  - In the Graphics basemap, all tunnels draw below the roads, and `prepareForDatawrapper` now puts the layers into the order of the map style of Datawrapper.

- 5751f88: Add an `emphasis` tool to various designs that applies a more prominent style: darker text, thicker
  strokes, etc. These styles are based on the "main", "other" and "highlight" styles in Graphics' map style guide.

  Call `tools.emphasis.subject()` on place, country, state and water labels and on boundaries, and `tools.emphasis.highlight()` on roads, tunnels and waterways.

  Apply it to chosen features with the new `Group.fork`, which copies a plate and, with `exclusive`, removes the copied features from the original. Plates also get `theme()`.

  **Breaking:** the colour role `place.label.strong` is renamed `place.label.subject`, and waterways use the new `waterway.line` role in place of `water.stroke`.

- 19a2a0e: Add the `@guardian/cartoforme/designs` subpath. It exports every design of the basemaps, to use with your own data, such as `waterBody.id('lakes').source(mySource)`. It also exports new `highlights` designs:

  - `highlights.area` highlights polygons. Pick a style with `tools.area.red()` (the default), `tools.area.turquoise()` or `tools.area.solidRed()`.
  - `highlights.callout` draws a dot with a bold header and a regular body, from the `header` and `body` properties of each point. `tools.callout.side()` moves the text around the dot.

### Patch Changes

- e4d5f83: Make types faster to check and smaller to publish. `zoom` and `mapOutputs` return narrower expression types, and `Tool` now takes the arguments of each method.

## 0.1.0

### Minor Changes

- ccfc835: First release: the interactives and graphics basemaps, the Guardian theme, the MapLibre printer, and the core toolkit.
