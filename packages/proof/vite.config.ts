import { fileURLToPath } from 'node:url';
import { defineConfig } from 'vite';

const guardian = (path: string) =>
	fileURLToPath(new URL(`../guardian/src/${path}`, import.meta.url));

export default defineConfig({
	resolve: {
		// Proof reads the source of the basemaps, so a change shows without a build.
		alias: [
			{ find: /^@guardian\/cartoforme$/, replacement: guardian('index.ts') },
			{ find: '@guardian/cartoforme/core', replacement: guardian('core.ts') },
			{
				find: '@guardian/cartoforme/graphics',
				replacement: guardian('graphics/index.ts'),
			},
			{
				find: '@guardian/cartoforme/protomaps',
				replacement: guardian('protomaps/index.ts'),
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
