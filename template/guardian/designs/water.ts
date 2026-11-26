import { type LayerPart, type Theme, design, zoom } from '../../../src/core';
import { fills, lines, outline, visibility } from '../tools';

const fill = ({ color }: Theme): LayerPart<'fill'> => ({
	type: 'fill',
	paint: { 'fill-color': color('water.fill'), 'fill-antialias': true },
});

export const waterBody = design(
	{ visibility, fills, outline },
	{
		outline: ({ tools, theme }) => [
			{
				type: 'line',
				paint: {
					'line-color': theme.color('water.stroke'),
					'line-width': zoom({ 0: 1, 13: 2 }, 'step'),
				},
			},
			tools.visibility.opacity(zoom({ 4: 0.5, 10: 1 })),
			{ minzoom: 4 },
		],
		fill: ({ theme }) => fill(theme),
	},
);

export const waterOcean = design(
	{ visibility, fills, outline },
	{
		outline: ({ theme }) => ({
			type: 'line',
			paint: { 'line-color': theme.color('water.stroke'), 'line-width': 2 },
		}),
		fill: ({ theme }) => fill(theme),
	},
);

export const waterWaterway = design(
	{ visibility, lines },
	({ tools, theme }) => [
		{
			type: 'line',
			paint: { 'line-color': theme.color('water.stroke'), 'line-width': 1 },
		},
		tools.visibility.opacity(zoom({ 8: 0.5, 10: 1 })),
		{ minzoom: 8 },
	],
);
