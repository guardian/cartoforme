import { writeFile } from 'node:fs/promises';
import { defineConfig } from 'tsdown';

export default defineConfig([
	{
		entry: {
			core: 'src/core.ts',
			theme: 'src/theme.ts',
			interactives: 'src/interactives/index.ts',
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

				for (const [mode, theme] of Object.entries(themes)) {
					const style = maplibre.style(interactives.basemap, theme);
					await writeFile(
						`dist/interactives.${mode}.json`,
						JSON.stringify(style),
					);
				}
			},
		},
	},
	// The graphics basemap isn't published. It's bundled separately so that none of its code is
	// shared with the published bundles, and `files` in package.json leaves its folder out.
	{
		entry: {
			graphics: 'src/graphics/index.ts',
			theme: 'src/theme.ts',
			'printer/maplibre': 'src/printer/maplibre.ts',
		},
		outDir: 'dist/graphics',
		dts: false,
		tsconfig: 'tsconfig.build.json',
		hooks: {
			'build:done': async () => {
				const { maplibre } =
					await import('./dist/graphics/printer/maplibre.mjs');
				const { themes } = await import('./dist/graphics/theme.mjs');
				const graphics = await import('./dist/graphics/graphics.mjs');

				for (const [mode, theme] of Object.entries(themes)) {
					const style = graphics.prepareForDatawrapper(
						maplibre.style(graphics.basemap, theme),
					);
					await writeFile(
						`dist/graphics/graphics.${mode}.json`,
						JSON.stringify(style),
					);
				}
			},
		},
	},
]);
