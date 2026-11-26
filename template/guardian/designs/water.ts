import { zoom, type LayerPart } from '../../../src/core';
import { design } from '../theme';
import type { GuardianTheme as Theme } from '../theme';
import { fills, lines, outline, visibility } from '../tools';

const fill = ({ color }: Theme): LayerPart<'fill'> => ({
	type: 'fill',
	paint: { 'fill-color': color('water.fill'), 'fill-antialias': true },
});

export const waterBody = design(
	{ visibility, fills, outline },
	{
		outline: ({ tools: { visibility }, theme: { color } }) => [
			{
				type: 'line',
				paint: {
					'line-color': color('water.stroke'),
					'line-width': zoom({ 0: 1, 13: 2 }, 'step'),
				},
			},
			visibility.opacity(zoom({ 4: 0.5, 10: 1 })),
			{ minzoom: 4 },
		],
		fill: ({ theme }) => fill(theme),
	},
);

export const waterOcean = design(
	{ visibility, fills, outline },
	{
		outline: ({ theme: { color } }) => ({
			type: 'line',
			paint: { 'line-color': color('water.stroke'), 'line-width': 2 },
		}),
		fill: ({ theme }) => fill(theme),
	},
);

export const waterWaterway = design(
	{ visibility, lines },
	({ tools: { visibility }, theme: { color } }) => [
		{
			type: 'line',
			paint: { 'line-color': color('water.stroke'), 'line-width': 1 },
		},
		visibility.opacity(zoom({ 8: 0.5, 10: 1 })),
		{ minzoom: 8 },
	],
);
