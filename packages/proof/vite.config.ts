import { fileURLToPath } from 'node:url';
import { defineConfig } from 'vite';

const guardian = (path: string) =>
	fileURLToPath(new URL(`../guardian/src/${path}`, import.meta.url));
const core = (path: string) =>
	fileURLToPath(new URL(`../core/src/${path}`, import.meta.url));

export default defineConfig({
	resolve: {
		// Proof reads the source of the basemaps, so a change shows without a build.
		alias: [
			{ find: /^#core$/, replacement: core('index.ts') },
			{ find: /^#core\//, replacement: core('') },
			{ find: /^#guardian\//, replacement: guardian('') },
			{
				find: '@guardian/cartoforme/printer/maplibre',
				replacement: guardian('printer/maplibre.ts'),
			},
			{ find: '@guardian/cartoforme/theme', replacement: guardian('theme.ts') },
			{ find: '@guardian/cartoforme/core', replacement: guardian('core.ts') },
			{
				find: '@guardian/cartoforme/graphics',
				replacement: guardian('graphics/index.ts'),
			},
			{
				find: '@guardian/cartoforme/interactives',
				replacement: guardian('interactives/index.ts'),
			},
		],
	},
	server: {
		// www.abc.net.au sends no CORS headers, so the dev server gets the files of the ABC style.
		proxy: {
			'/abc': {
				target: 'https://www.abc.net.au',
				changeOrigin: true,
				rewrite: (path) => path.replace(/^\/abc/, ''),
			},
		},
	},
});
