// The graphics basemap isn't published, so it isn't in the build. This runs its source with Vite,
// with the same aliases as the tests.
import { writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { runnerImport } from 'vite';
import config from '../vitest.config.ts';

const { module } = await runnerImport(
	fileURLToPath(new URL('./graphics.ts', import.meta.url)),
	{ resolve: config.resolve },
);

for (const { mode, style } of module.styles) {
	const file = new URL(`../graphics.${mode}.json`, import.meta.url);
	await writeFile(file, JSON.stringify(style));
	console.log(`Wrote ${fileURLToPath(file)}`);
}
