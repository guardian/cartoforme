# Cartoforme

Configurable MapLibre basemaps from the Guardian Visuals team.

This repository is a monorepo of the following packages.

<!-- prettier-ignore -->
| | |
|-|-| 
| [`packages/guardian`](packages/guardian) | The published basemaps, theme and MapLibre integration, published to NPM as `@guardian/cartoforme` |
| [`packages/core`](packages/core) | The toolkit used to build the Guardian basemaps. `@guardian/cartoforme` bundles this package, it isn't published by itself. |
| [`packages/proof`](packages/proof) | A work-in-progress Vite app for inspecting basemap styles. Also unpublished. |

> 🚧 **Work in progress**
>
> Cartoforme is in early development. Expect bugs and breaking changes until version `1.0` of `@guardian/cartoforme`.

## Contributing

### Package scripts

Interact with the project with the following package scripts.

```bash
npm run build # build the package
npm run check # typecheck
npm test      # run tests
npm run proof # start the proof app
```

The build also writes the graphics basemap style to `packages/guardian/dist/graphics`. It is left out of
the NPM package.

### Releasing

Add a changeset document to every pull request that changes what consumers of `@guardian/cartoforme` get.

```bash
npm run changeset
```

Merging to `main` makes the release workflow open a "Release package updates" pull request. Merging
that pull request publishes to NPM and creates a GitHub release, with every basemap style attached
as a JSON file.

To publish a canary version from a pull request, a maintainer adds the `canary` label to it. Only
pull requests from branches in this repository are published.
