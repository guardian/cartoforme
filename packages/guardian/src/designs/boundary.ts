import { design, zoom } from 'cartoforme-core';
import { lines, visibility } from '../tools';

export const boundaryState = design(
	{ visibility, lines },
	({ tools, theme }) => [
		{
			type: 'line',
			paint: {
				'line-color': theme.color('boundary.state.line'),
				'line-width': 1,
				'line-dasharray': zoom({ 0: [4, 3], 12: [6, 4] }),
			},
		},
		tools.lines.joins('round'),
		tools.visibility.opacity(zoom({ 2: 0, 4: 0.625 })),
		{ maxzoom: 8 },
	],
);

const country = design({ visibility, lines }, ({ tools, theme }) => [
	{
		type: 'line',
		paint: {
			'line-color': theme.color('boundary.country.line'),
			'line-width': zoom({ 0: 0.5, 5: 0.75, 10: 2 }),
			'line-blur': zoom({ 0: 1, 9: 1.5 }, 'step'),
		},
	},
	tools.lines.joins('round'),
]);

export const boundaryCountry = country;

export const boundaryDisputed = country.redesign(() => ({
	paint: { 'line-dasharray': zoom({ 0: [4, 4], 12: [6, 6] }, 'step') },
}));
