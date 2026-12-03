import { type LayerPart, type Theme, design, zoom } from '#core';
import { fills, lines, outline, visibility } from '#guardian/tools';

const fill = ({ color }: Theme): LayerPart<'fill'> => ({
	type: 'fill',
	paint: { 'fill-color': color('water.fill'), 'fill-antialias': true },
});

export const waterBody = design(
	{ visibility, fills, outline },
	{
		outline: ({ theme }) => [
			{
				type: 'line',
				paint: {
					'line-color': theme.color('water.stroke'),
					'line-width': zoom({ 0: 0.5, 9: 1, 13: 1.5 }, 'step'),
				},
			},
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
			paint: {
				'line-color': theme.color('water.stroke'),
				'line-width': zoom({ 0: 0.5, 7: 1, 11: 2 }, 'step'),
			},
		}),
		fill: ({ theme }) => fill(theme),
	},
);

export const waterWaterway = design({ visibility, lines }, ({ theme }) => [
	{
		type: 'line',
		paint: {
			'line-color': theme.color('water.stroke'),
			'line-width': zoom({ 0: 0.5, 9: 1, 13: 1.5 }, 'step'),
		},
	},
	{ minzoom: 8 },
]);
