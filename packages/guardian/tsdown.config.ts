import { writeFile } from 'node:fs/promises';
import { defineConfig } from 'tsdown';

export default defineConfig({
	entry: {
		core: 'src/core.ts',
		theme: 'src/theme.ts',
		interactives: 'src/interactives/index.ts',
		graphics: 'src/graphics/index.ts',
		designs: 'src/designs/public.ts',
		'printer/maplibre': 'src/printer/maplibre.ts',
	},
	tsconfig: 'tsconfig.build.json',
	dts: true,
	hooks: {
		// The style files come from the built bundles, so they match what consumers import.
		'build:done': async () => {
			const { maplibre } = await import('./dist/printer/maplibre.mjs');
			const { themes } = await import('./dist/theme.mjs');
			const interactives = await import('./dist/interactives.mjs');
			const graphics = await import('./dist/graphics.mjs');

			for (const [mode, theme] of Object.entries(themes)) {
				const styles = {
					interactives: maplibre.style(interactives.basemap, theme),
					graphics: graphics.prepareForDatawrapper(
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
