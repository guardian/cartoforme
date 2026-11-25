import { defineConfig } from 'tsdown';

export default defineConfig({
	entry: { index: 'src/index.ts', tokens: 'src/tokens/index.ts', protomaps: 'src/protomaps/index.ts' },
	dts: true,
});
