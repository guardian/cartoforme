# Cartoforme

Configurable MapLibre basemaps from the Guardian Visuals team.

Grab the complete recommended basemap style, pick and customise specific features, or use specific design tokens for custom maps. Cartoforme offers resources for every level of use.

> 🚧 **Work in progress**
>
> Cartoforme is in early development. Expect bugs and breaking changes until version `1.0`.
>
> Coming soon...
>
> - real documentation
> - Graphics-approved improvements to the default styles
> - an OpenLayers printer
> - much more!

## What does it do?

Cartoforme provides a complete basemap style that can be "printed" into a usable MapLibre GL style object.

Before it's printed, features can be removed or modified, like so.

```js
import { basemap } from '@guardian/cartoforme/interactives';
import { maplibre } from '@guardian/cartoforme/printer/maplibre';
import { light } from '@guardian/cartoforme/theme';

const map = basemap
	.pick('background', 'land', 'water', 'labels.places.cityMajor')
	.edit('labels.places.cityMajor', (plate) =>
		plate
			.filter((f) => f.drop('capital').is('name', 'Reading', 'Basingstoke'))
			.redesign(({ tools }) => [tools.label.size(13), { minzoom: 0 }]),
	);

const style = maplibre.style(map, light); // a GL style document
```

Cartoforme's resources are arranged into tiers.

At the top is the complete basemap, that can be customised as above. But feature styles can be used
individually, as can tokens and typography primitives.

> [!NOTE]
> Complete documentation for using all of Cartoforme's tiers is coming soon.

## Installing

Install the NPM package.

```bash
npm install @guardian/cartoforme
```

## How it's put together

Cartoforme works in tiers. Each one can be used alone, and mixed with your own pieces or raw GL.

- **spec** and **theme**: the declared values of the tokens (colours, fonts, sizes), and a resolved spec. Light and dark are two themes of one spec.
- **design**: a look with no data.
- **plate**: a design bound to a source.
- **group**: a nestable collection of plates, raw layers and other groups.
- **printer**: turns a plate or a group into something a map tool can use. `maplibre` is built in.

## What's in the box

Cartoforme's resources are arranged into various subpaths.

<!-- prettier-ignore -->
| Subpath                                        | What it is                                                                           |
| ---------------------------------------------- | ------------------------------------------------------------------------------------ |
| `@guardian/cartoforme/theme`                   | Guardian's theme (currently light only)                                              |
| `@guardian/cartoforme/interactives`            | The interactives basemap, its plates, and the Protomaps source                       |
| `@guardian/cartoforme/interactives.light.json` | Prebuilt GL styles, for when you don't need to customise                             |
| `@guardian/cartoforme/graphics`                | The graphics basemap (made from Datawrapper's map style), and its plates             |
| `@guardian/cartoforme/graphics.light.json`     | Prebuilt GL styles, for when you don't need to customise                             |
| `@guardian/cartoforme/designs`                 | Every design of the basemaps, and `highlights`, to use with your own data            |
| `@guardian/cartoforme/printer/maplibre`        | The MapLibre printer: `style` makes a GL document, `mount` adds layers to a live map |
| `@guardian/cartoforme/core`                    | The toolkit used to build the two basemaps above                                     |
