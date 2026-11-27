import { writeFile } from 'node:fs/promises';
import { defineConfig } from 'tsdown';

export default defineConfig({
	entry: {
		index: 'src/index.ts',
		core: 'src/core.ts',
		protomaps: 'src/protomaps/index.ts',
		graphics: 'src/graphics/index.ts',
	},
	tsconfig: 'tsconfig.build.json',
	dts: true,
	hooks: {
		// The style files come from the built bundles, so they match what consumers import.
		'build:done': async () => {
			const { maplibre, themes } = await import('./dist/index.mjs');
			const protomaps = await import('./dist/protomaps.mjs');
			const graphics = await import('./dist/graphics.mjs');

			for (const [mode, theme] of Object.entries(themes)) {
				const styles = {
					protomaps: maplibre.style(protomaps.basemap, theme),
					graphics: graphics.datawrapper(
						maplibre.style(graphics.basemap, theme),
					),
				};

				for (const [name, style] of Object.entries(styles)) {
					await writeFile(`dist/${name}.${mode}.json`, JSON.stringify(style));
				}
			}
		},
	},
});
