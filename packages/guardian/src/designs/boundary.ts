import { design, zoom } from '#core';
import { lines, visibility } from '#guardian/tools';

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
		tools.visibility.opacity(zoom({ 4: 0, 5: 1 })),
		{ maxzoom: 8 },
	],
);

export const boundaryCountry = design(
	{ visibility, lines },
	({ tools, theme }) => [
		{
			type: 'line',
			paint: {
				'line-color': theme.color('boundary.country.line'),
				'line-width': zoom({ 0: 0.5, 3: 0.75, 5: 1, 7: 1.5, 9: 2 }, 'step'),
				'line-blur': zoom({ 0: 1, 9: 1.5 }, 'step'),
			},
		},
		tools.lines.joins('round'),
	],
);

export const boundaryDisputed = design(
	{ visibility, lines },
	({ tools, theme }) => [
		{
			type: 'line',
			paint: {
				'line-color': theme.color('boundary.country.line'),
				'line-width': zoom({ 0: 0.5, 3: 0.75, 5: 1, 7: 1.5, 9: 2 }, 'step'),
				'line-blur': zoom({ 0: 1, 9: 1.5 }, 'step'),
				'line-dasharray': zoom({ 0: [4, 4], 12: [6, 6] }, 'step'),
			},
		},
		tools.lines.joins('round'),
	],
);
