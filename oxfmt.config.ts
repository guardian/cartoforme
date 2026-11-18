import guardian from '@guardian/prettier';

export default {
	...guardian,
	sortImports: {
		groups: [
			'builtin',
			'external',
			['internal', 'subpath'],
			'parent',
			'sibling',
			'index',
			'unknown',
		],
		newlinesBetween: false,
	},
	sortPackageJson: true,
};
