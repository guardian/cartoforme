import { type LayerPart, type Theme, design, tool, zoom } from '#core';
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
					'line-width': zoom({ 0: 0.5, 9: 1, 13: 1.5 }),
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
				'line-width': zoom({ 0: 0.5, 7: 1, 11: 2 }),
			},
		}),
		fill: ({ theme }) => fill(theme),
	},
);

const waterwayEmphasis = tool({
	highlight: () => () => [
		lines.color('waterway.line.highlight'),
		lines.widen(1.4),
		{ minzoom: 0 },
	],
});

export const waterWaterway = design(
	{ visibility, lines, emphasis: waterwayEmphasis },
	({ theme }) => [
		{
			type: 'line',
			paint: {
				'line-color': theme.color('waterway.line'),
				'line-width': zoom({ 0: 0.5, 9: 1, 14: 2.0 }),
			},
		},
		{ minzoom: 8 },
	],
);
