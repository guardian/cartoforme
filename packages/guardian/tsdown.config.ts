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
});
