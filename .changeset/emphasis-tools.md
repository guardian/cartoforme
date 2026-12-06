---
'@guardian/cartoforme': minor
---

Add an `emphasis` tool to various designs that applies a more prominent style: darker text, thicker
strokes, etc. These styles are based on the "main", "other" and "highlight" styles in Graphics' map style guide.

Call `tools.emphasis.subject()` on place, country, state and water labels and on boundaries, and `tools.emphasis.highlight()` on roads, tunnels and waterways.

Apply it to chosen features with the new `Group.fork`, which copies a plate and, with `exclusive`, removes the copied features from the original. Plates also get `theme()`.

**Breaking:** the colour role `place.label.strong` is renamed `place.label.subject`, and waterways use the new `waterway.line` role in place of `water.stroke`.
