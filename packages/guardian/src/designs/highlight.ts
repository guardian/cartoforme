import { type ColorKey, type Modify, design, tool } from '#core';
import { label, outline, visibility } from '#guardian/tools';

const tint =
	(fill: ColorKey, line: ColorKey): Modify =>
	({ name, theme }) =>
		name === 'fill'
			? { paint: { 'fill-color': theme.color(fill), 'fill-opacity': 0.5 } }
			: {
					paint: {
						'line-color': theme.color(line),
						'line-width': 0.5,
						'line-dasharray': [4, 4],
					},
				};

const area = tool({
	/**
	 * A pale red tint with a dashed red line. The default.
	 */
	red: () => tint('highlight.red.fill', 'highlight.red.line'),

	/**
	 * A pale turquoise tint with a dashed turquoise line.
	 */
	turquoise: () => tint('highlight.turquoise.fill', 'highlight.turquoise.line'),

	/**
	 * A solid red area with a white line. It hides what is under it.
	 */
	solidRed:
		(): Modify =>
		({ name, theme }) =>
			name === 'fill'
				? {
						paint: {
							'fill-color': theme.color('highlight.solidRed.fill'),
							'fill-opacity': 1,
						},
					}
				: {
						paint: {
							'line-color': theme.color('highlight.solidRed.line'),
							'line-width': 1,
							'line-dasharray': undefined,
						},
					},
});

/**
 * An area of interest, for the consumer's own polygons. Give it data with `source`.
 */
const highlightArea = design(
	{ area, outline, visibility },
	{
		fill: ({ tools }) => [{ type: 'fill' }, tools.area.red()],
		outline: ({ tools }) => [
			{ type: 'line', layout: { 'line-join': 'round' } },
			tools.area.red(),
		],
	},
);

const anchors = {
	right: 'left',
	left: 'right',
	top: 'bottom',
	bottom: 'top',
} as const;

const callout = tool({
	/**
	 * The side of the dot that the text is on. By default, `right`.
	 */
	side:
		(side: keyof typeof anchors): Modify =>
		({ name }) =>
			name === 'text'
				? { layout: { 'text-anchor': anchors[side] } }
				: undefined,
});

/**
 * A dot with a bold header and a regular body beside it, from the `header` and `body`
 * properties of each point.
 */
const highlightCallout = design(
	{ callout, label, visibility },
	{
		dot: ({ theme }) => ({
			type: 'circle',
			paint: {
				'circle-color': theme.color('callout.dot.fill'),
				'circle-radius': 4,
				'circle-stroke-color': theme.color('callout.dot.stroke'),
				'circle-stroke-width': 1,
			},
		}),
		text: ({ tools, theme }) => [
			{
				type: 'symbol',
				layout: {
					'text-field': [
						'format',
						['coalesce', ['get', 'header'], ''],
						{ 'text-font': ['literal', [theme.face('sans.bold').font]] },
						['case', ['has', 'body'], ['concat', '\n', ['get', 'body']], ''],
						{},
					],
					'text-anchor': 'left',
					'text-justify': 'auto',
					'text-radial-offset': 0.8,
					'text-max-width': 12,
					'text-allow-overlap': true,
				},
				paint: { 'text-color': theme.color('callout.text') },
			},
			tools.label.typeface('sans'),
			tools.label.size(13),
			tools.label.halo('thin'),
		],
	},
);

export const highlights = { area: highlightArea, callout: highlightCallout };
