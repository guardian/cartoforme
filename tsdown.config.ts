import { defineConfig } from 'tsdown';

export default defineConfig({
	entry: { tokens: 'src/tokens/index.ts' },
	dts: true,
});
