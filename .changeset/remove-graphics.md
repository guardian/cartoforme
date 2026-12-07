---
'@guardian/cartoforme': minor
---

Remove the graphics basemap, `@guardian/cartoforme/graphics` and `@guardian/cartoforme/graphics.light.json`, from the package.

It loads its tiles and sprites from Datawrapper, so it isn't for use outside the Guardian. It stays in the repo, where `npm run graphics` outputs its style instead.
