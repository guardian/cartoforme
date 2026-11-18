import { defineConfig } from 'oxlint';

export default defineConfig({
	categories: {
		correctness: 'error',
		suspicious: 'error',
	},
	options: {
		typeAware: true,
		reportUnusedDisableDirectives: 'error',
	},
	ignorePatterns: ['dist'],
	rules: {
		curly: ['error', 'all'],
	},
});
