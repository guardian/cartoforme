import { zoom } from '../../../src/core';
import { design } from '../theme';
import { lines, visibility } from '../tools';

export const boundaryState = design(
	{ visibility, lines },
	({ tools: { lines, visibility }, theme: { color } }) => [
		{
			type: 'line',
			paint: {
				'line-color': color('boundary.state.line'),
				'line-width': 1,
				'line-dasharray': zoom({ 0: [4, 3], 12: [6, 4] }),
			},
		},
		lines.joins('round'),
		visibility.opacity(zoom({ 2: 0, 4: 0.625 })),
		{ maxzoom: 8 },
	],
);

const country = design(
	{ visibility, lines },
	({ tools: { lines }, theme: { color } }) => [
		{
			type: 'line',
			paint: {
				'line-color': color('boundary.country.line'),
				'line-width': zoom({ 0: 0.5, 5: 0.75, 10: 2 }),
				'line-blur': zoom({ 0: 1, 9: 1.5 }, 'step'),
			},
		},
		lines.joins('round'),
	],
);

export const boundaryCountry = country;

export const boundaryDisputed = country.style(() => ({
	paint: { 'line-dasharray': zoom({ 0: [4, 4], 12: [6, 6] }, 'step') },
}));
