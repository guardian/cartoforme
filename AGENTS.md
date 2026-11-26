# AGENTS.md

Cartoforme is a toolkit for authoring MapLibre/Mapbox GL basemaps and styles. It is
a ground-up rewrite of `interactive-map-library` (`../interactive-map-library`).

## Why a rewrite

The predecessor was designed before it was used. In real projects, the stock layers almost always
need adjusting for the map at hand: labels especially, but also zoom behaviour, opacity ramps and
filters everywhere.

The old library made this so awkward that a simple map ended up leaving the library behind and
editing the raw GL document, like this.

```js
const style = Basemap.pick("Land", "Boundaries", "Roads").render.glStyle()

style.layers.unshift({ id: "land-mass-fill", type: "fill", source: "protomaps", ... })

style.layers.push(
  ...LabelPlaceCityMajor.apply({ source: "protomaps", sourceLayer: "places", filter: cityFilter })
    .patchAll({
      minzoom: 0,
      layout: {
        "text-field": ["coalesce", ["get", "name:en"], ["get", "name"]],
        "text-size": 13,
        "text-font": ["Gdn Text Sans TS3Bold"],
      },
    })
    .build(),
)
```

Find a complete example of this awkward code here: `../interactive-mobile-network-speed/src/atoms/network-speed-map/app.prerender.js`.

## Principles

### Every tier stands alone and composes freely

Each tier is usable on its own, and mixes with the others, with the consumer's own pieces and with
raw GL, without leaving the library.

### Customisation is the common case

Any stock piece can be adjusted where it sits, without restating what didn't change and without
affecting anyone else's copy.

### GL, made convenient

Consumers know the GL style spec. The library builds on it in the open rather than hiding it, and
what goes in is recognisably what comes out. Abstractions are heaviest where GL is most awkward:
expressions, filters, the paint/layout split. There, changing a property of one layer or style
should be quick to write and easy to read, while still looking like GL.

### Features, not layers

The units are map features (a road with its casing, a place label), not single GL layers. A
feature's look is kept separate from the data it draws.

## Vocabulary

- **spec**: the declared values of the tokens, and their shape.
- **theme**: a resolved spec. Light and dark are two themes of one spec.
- **design**: a look with no data.
- **plate**: a design bound to a source.
- **group**: a nestable collection of plates, raw layers and other groups.
- **printer**: the top tier. It is not a class: it is a module for one map tool, such as `maplibre`,
  that turns a plate or a group into something the tool can use. `style` makes a document and
  `mount` adds layers to a live map. After that, consumers change the map with the map tool's own
  API. `maplibre` is built in. Other printers are separate modules with the same shape.
- **resources**: plates carry their source definitions. The theme gives the glyphs and sprite URLs.
  A printer adds only what the rendered layers use.

## Bundle size

Do not import runtime values from `@maplibre/maplibre-gl-style-spec` in library code. Its
`expression` and `latest` exports bring in the expression engine or the full reference (tens of kB).
Copy the small parts that are needed, as `expressions.ts` and `opacityKeys` do. A test compares each
copy with the reference.

## Repository

- `packages/core` is the toolkit. It is private and has no public name. The published package
  bundles it.
- `packages/guardian` is the Guardian implementer, published as `@guardian/cartoforme`. Its `/core`
  subpath re-exports the toolkit for consumers who customise.
- The `Register` augmentation in `theme.ts` names `@guardian/cartoforme/core`, not `cartoforme-core`.
  Consumers do not have `cartoforme-core`, so TypeScript would ignore the augmentation without
  an error. Colour keys would then be any string.
- tsdown makes the declaration files with `packages/guardian/tsconfig.build.json`. It includes the source of
  core and maps `cartoforme-core` to it, so that the declarations of core are in the bundle. This needs
  TypeScript 7.1 or later: the 7.0 generator uses the folder of the tsconfig as `rootDir`.

## How we work

- One tier at a time. Each tier's API is agreed from the consumer's side, by
  writing the consumer code first, before it is built and before moving on.

- The predecessor is a reference, not a constraint. There is no compatibility
  with its API.

- Keep tests few and high-level. Too many and too specific tests only hold up development.

- Keep code comments to a minimum. Only explain important or non-obvious aspects of code.
  Write comments in ASD-STE100 Simplified Technical English.
