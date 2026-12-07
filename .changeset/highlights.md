---
'@guardian/cartoforme': minor
---

Add the `@guardian/cartoforme/designs` subpath. It exports every design of the basemaps, to use with your own data, such as `waterBody.id('lakes').source(mySource)`. It also exports new `highlights` designs:

- `highlights.area` highlights polygons. Pick a style with `tools.area.red()` (the default), `tools.area.turquoise()` or `tools.area.solidRed()`.
- `highlights.callout` draws a dot with a bold header and a regular body, from the `header` and `body` properties of each point. `tools.callout.side()` moves the text around the dot.
