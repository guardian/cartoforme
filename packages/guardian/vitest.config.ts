import { fileURLToPath } from 'node:url';
import { defineConfig } from 'vitest/config';

const path = (relative: string) =>
	fileURLToPath(new URL(relative, import.meta.url));

export default defineConfig({
	resolve: {
		alias: [
			{ find: /^#core$/, replacement: path('../core/src/index.ts') },
			{ find: /^#core\//, replacement: path('../core/src/') },
			{ find: /^#guardian\//, replacement: path('./src/') },
		],
	},
	test: {
		include: ['test/**/*.test.ts'],
		typecheck: { enabled: true, include: ['test/**/*.test-d.ts'] },
	},
});
