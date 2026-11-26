import { defineConfig } from 'tsdown';

export default defineConfig({
	entry: { index: 'src/index.ts', core: 'src/core.ts' },
	tsconfig: 'tsconfig.build.json',
	dts: true,
});
