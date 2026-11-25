import { defineConfig } from 'tsdown';

export default defineConfig({
	entry: { index: 'src/index.ts', protomaps: 'src/protomaps/index.ts' },
	dts: true,
});
